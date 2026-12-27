// node sp-watch.test.js
const assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path'), { create, CAPS, plain, link } = require('./sp-watch');
assert.equal(plain('<![CDATA[A &amp; B]]> &lt;img src=x&gt; <b>c</b>&#8217;&#x1F600;'), 'A & B img src=x c ’😀');
assert.equal(link('https://newsroom.spotify.com/a/?x=1'), 'https://newsroom.spotify.com/a/');
for (const u of ['http://spotify.com/a', 'https://spotify.com.evil.io/', 'https://evilspotify.com/', 'https://a@spotify.com/', 'javascript:alert(1)', undefined]) assert.equal(link(u), null, u);
for (const [, p] of Object.values(CAPS)) assert(/^\/[\w\/?=&%.,:+'()!*~-]*$/.test(p), 'the main process would refuse ' + p);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'spw-')), file = path.join(dir, 's.json'), H = 36e5;
let t = Date.parse('2026-12-20'), ver = '1.0', calls = 0, most = 0, live = 0, posts = '', down = false, answer = () => ({ status: 403, json: { error: { message: 'Forbidden' } } });
const rss = (title, url, cat) => `<item><title>${title}</title><link>${url}</link><pubDate>Thu, 17 Dec 2026 14:00:00 +0000</pubDate><category><![CDATA[${cat}]]></category></item>`;
const pages = { '/community/news': () => '<a class="x" href="/blog/2026-12-08-updates"><span>December 8</span><h3 class="y">Updates &amp; more</h3><p>z</p></a>' + posts,
  '/documentation/web-api': () => '<a href="/personal/documentation/web-api/references/changes/december-2026">D</a>'.repeat(2),
  '/tag/product/feed/': () => rss('Bring Your Audio', 'https://newsroom.spotify.com/audio/', 'product') + rss('Elton', 'https://newsroom.spotify.com/elton/', 'Music') + rss('Hola', 'https://newsroom.spotify.com/es/', 'translated') + rss('Bad', 'https://evil.io/', 'product') };
const make = () => create({ file, now: () => t, version: async () => ver, fetch: async u => { if (down) throw Error('offline'); return { ok: true, url: u, text: async () => pages[new URL(u).pathname]() }; },
  api: async p => { calls++; most = Math.max(most, ++live); await null; live--; return answer(p); } });
(async () => {
  let w = make(), g = await w.check();
  assert.equal(calls, Object.keys(CAPS).length); assert.equal(g.caps.related, 'no'); assert.equal(g.version, '1.0');
  assert.deepEqual(g.news.map(n => n.title), ['Bring Your Audio', 'Updates & more', 'Web API changes, December 2026']); assert(g.news.every(n => n.found <= g.seenAt), 'day one is not new');

  calls = 0; t += 11 * H; await w.check(); assert.equal(calls, 0, 'quiet inside 12 h');
  t += 2 * H; await Promise.all([w.check(), w.check()]); assert.equal(calls, Object.keys(CAPS).length, 'one check at a time'); assert.equal(most, 1);

  // Spotify updates: a door opens, one only wants permission, one 200 proves nothing, a post appears
  ver = '1.1'; t += H; posts = '<a href="/blog/2026-12-21-new"><h3>New thing</h3></a>';
  answer = p => /related/.test(p) ? { status: 200, json: {} } : /top\/artists/.test(p) ? { status: 403, json: { error: { message: 'Insufficient client scope' } } } : p === '/me' ? { status: 200, json: { id: 'x' } } : { status: 404 };
  g = await w.check(); assert.equal(g.caps.related, 'yes'); assert.equal(g.caps.topArtists, 'scope'); assert.equal(g.caps.plan, 'no');
  assert.deepEqual(g.news.filter(n => n.found > g.seenAt).map(n => n.kind).sort(), ['api', 'cap', 'version']); g = w.markSeen(); assert(!g.news.some(n => n.found > g.seenAt));

  // a busy or dead network changes nothing it knew, stops at the first 429 and tries again after an hour
  calls = 0; t += 13 * H; down = true; answer = () => ({ status: 429 }); g = await w.check(); assert.equal(calls, 1); assert.equal(g.caps.related, 'yes'); assert.equal(g.news.length, 6);
  answer = () => { throw Error('x'); }; g = await w.check(true); assert.equal(g.caps.related, 'yes');
  calls = 0; await w.check(); assert.equal(calls, 0); t += 2 * H; await w.check(); assert(calls > 0);

  assert.deepEqual(make().get(), w.get(), 'survives a restart'); fs.writeFileSync(file, '{oops'); assert.deepEqual(make().get().news, []);
  down = false; posts = Array.from({ length: 30 }, (_, i) => `<a href="/blog/2025-01-${10 + i % 15}-p${i}"><h3>p${i}</h3></a>`).join(''); assert.equal((await make().check()).news.length, 20);
  fs.rmSync(dir, { recursive: true }); console.log('ok');
})().catch(e => { console.error(e); process.exit(1); });
