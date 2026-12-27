// Notices when Spotify changes: a new app version, API doors that open or close, and official news.
// It only records plain data (caps + news). It never downloads or runs code: features light up through caps the panel already knows.
const fs = require('fs');
const HOURS = 36e5, EVERY = 12 * HOURS, RETRY = HOURS, KEEP = 20;
const DEV = 'https://developer.spotify.com', ROOM = 'https://newsroom.spotify.com';

// name: [what the panel can say, GET path, extra proof when a 200 alone proves nothing]
const CAPS = {
  topArtists: ['Your top artists', '/me/top/artists?limit=1'],
  topTracks: ['Your top songs', '/me/top/tracks?limit=1'],
  following: ['Artists you follow', '/me/following?type=artist&limit=1'],
  recent: ['Recently played', '/me/player/recently-played?limit=1'],
  shows: ['Your podcasts', '/me/shows?limit=1'],
  episodes: ['Your episodes', '/me/episodes?limit=1'],
  audiobooks: ['Your audiobooks', '/me/audiobooks?limit=1'],
  plan: ['Your plan', '/me', j => !!j.product],
  recommend: ['Song recommendations', '/recommendations?seed_genres=rock&limit=1'],
  newReleases: ['New releases', '/browse/new-releases?limit=1'],
  newAlbums: ['New album search', '/search?type=album&limit=1&q=tag:new', j => !!j.albums?.items?.length],
  bestMatch: ['Best match in search', '/search?type=track,artist&limit=1&best_match=true&q=queen', j => !!j.best_match],
  categories: ['Browse categories', '/browse/categories?limit=1'],
  featured: ['Featured playlists', '/browse/featured-playlists?limit=1'],
  madeForYou: ['Songs inside Spotify-made playlists', '/playlists/37i9dQZF1DXcBWIGoYBM5M/items?limit=1'],
  related: ['Fans also like', '/artists/1dfeR4HaWDbWqFHLkxsg1d/related-artists'],
  artistTop: ['Popular songs by an artist', '/artists/1dfeR4HaWDbWqFHLkxsg1d/top-tracks'],
  audioFeatures: ['Song tempo and key', '/audio-features/4u7EnebtmKWzUH433cf5Qv'],
  batch: ['Loading many albums at once', '/albums?ids=1GbtB4zTqAsyfZEsm1RZfx']
};

// null = no real answer (busy, offline, token trouble), so the old value stands
function verdict({ status, json } = {}, proof) {
  if (status === 200) return !proof || (json && proof(json)) ? 'yes' : 'no';
  if (status === 403) return /scope/i.test(json?.error?.message || '') ? 'scope' : 'no';
  return status === 404 || status === 410 ? 'no' : null;
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const chr = n => n > 31 && n < 0x110000 ? String.fromCodePoint(n) : ' ';
const plain = s => String(s ?? '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&(?:#x([\da-f]{1,6})|#(\d{1,7})|(\w+));/gi, (m, h, d, n) => h ? chr(parseInt(h, 16)) : d ? chr(+d) : ENT[n] ?? m)
  .replace(/[<>\x00-\x1f\x7f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
function link(u, base) {
  try { const x = new URL(plain(u), base); return x.protocol === 'https:' && !x.username && !x.port && /(^|\.)spotify\.com$/.test(x.hostname) ? x.origin + x.pathname : null; } catch { return null; }
}
const item = (kind, title, url, at) => ({ id: url, at, title: plain(title), url, kind });
const good = n => n && n.url && n.title && Number.isFinite(n.at);

// each source: page, then page text -> news items
const SOURCES = [
  [DEV + '/community/news', h => [...h.matchAll(/<a\b[^>]*href="(\/blog\/(\d{4}-\d\d-\d\d)-[\w-]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map(m => item('api', m[3].match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/)?.[1], link(m[1], DEV), Date.parse(m[2])))],
  [DEV + '/documentation/web-api', h => [...h.matchAll(/href="([\w/-]*\/references\/changes\/([a-z]+)-(\d{4}))"/g)]
    .map(m => item('api', `Web API changes, ${m[2][0].toUpperCase() + m[2].slice(1)} ${m[3]}`, link(m[1], DEV), Date.parse(`1 ${m[2]} ${m[3]} UTC`)))],
  [ROOM + '/tag/product/feed/', x => [...x.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => m[1])
    .filter(b => { const c = [...b.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(m => plain(m[1])); return c.includes('product') && !c.some(x => /translated/i.test(x)); })
    .map(b => { const g = t => b.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`))?.[1]; return item('app', g('title'), link(g('link')), Date.parse(g('pubDate'))); })]
];

function create({ file, api, fetch, version, now = Date.now }) {
  let s = { version: '', caps: {}, news: [], checkedAt: 0, nextAt: 0, seenAt: 0 }, busy = null;
  try { const o = JSON.parse(fs.readFileSync(file, 'utf8')); if (o && o.caps && Array.isArray(o.news)) s = { ...s, ...o, news: o.news.filter(good) }; } catch {}
  const save = () => { try { fs.writeFileSync(file + '.tmp', JSON.stringify(s), { flush: true }); fs.renameSync(file + '.tmp', file); } catch {} };
  const get = () => ({ version: s.version, caps: { ...s.caps }, news: s.news.map(n => ({ ...n })), checkedAt: s.checkedAt, seenAt: s.seenAt });

  async function run(force) {
    const t = now(), first = !s.checkedAt, v = plain(await Promise.resolve().then(version).catch(() => '')), moved = v && v !== s.version;
    if (!force && !moved && t < s.nextAt) return;
    const found = []; let whole = true;
    if (moved) { if (s.version) found.push({ ...item('version', `Spotify updated to ${v}`, ROOM + '/', t), id: 'version:' + v }); s.version = v; }
    for (const [name, [label, path, proof]] of Object.entries(CAPS)) {
      const r = await Promise.resolve().then(() => api(path)).catch(() => ({})), c = verdict(r || {}, proof);
      if (!c) { whole = false; if (r?.status === 429) break; continue; }   // 429: leave the rest for next time
      if (c === 'yes' && s.caps[name] === 'no') found.push({ ...item('cap', `Now open to this panel: ${label}`, DEV + '/documentation/web-api', t), id: `cap:${name}:${t}` });
      s.caps[name] = c;
    }
    for (const [url, read] of SOURCES) try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (r.ok && link(r.url || url)) found.push(...read((await r.text()).slice(0, 4e6)).filter(good)); else whole = false;
    } catch { whole = false; }
    const have = new Set(s.news.map(n => n.id));
    for (const n of found) if (!have.has(n.id)) { have.add(n.id); s.news.push({ ...n, found: t }); }
    s.news = s.news.sort((a, b) => b.at - a.at).slice(0, KEEP);
    s.checkedAt = t; s.nextAt = t + (whole ? EVERY : RETRY); if (first) s.seenAt = t;   // the backlog on day one is not "new"
    save();
  }
  return {
    get,
    check: force => busy ||= run(force).catch(() => {}).then(() => { busy = null; return get(); }),
    markSeen() { s.seenAt = now(); save(); return get(); }
  };
}
module.exports = { create, CAPS, plain, link };
