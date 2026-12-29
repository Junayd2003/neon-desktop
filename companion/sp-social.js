// Followers, profiles and friends' listening activity: makes sense of what tools/spsocial.exe reads off the Spotify app's own pages (the Web API has no door to any of them)
const thing = v => { const m = /\/(user|artist|playlist|track|album)\/([^/?#\s]+)$/.exec(v || ''); return m && { kind: m[1], id: m[2], uri: `spotify:${m[1]}:${m[2]}` }; };
function split(out) {                          // "#argument" lines, each followed by "type \t name \t address" lines
  const r = {}; let l = null;
  for (const s of String(out).split(/\r?\n/)) if (s[0] === '#' && !s.includes('\t')) r[s.slice(1)] = l = []; else if (s && l) { const [t, name, v] = s.split('\t'); l.push({ t, name, ...(t === 'Hyperlink' && { link: thing(v) }) }); }
  return r;
}
const people = l => { const m = new Map(); for (const x of l || []) if (x.link?.kind === 'user' && !m.has(x.link.id)) m.set(x.link.id, { ...x.link, name: x.name }); return [...m.values()]; };
// a profile page: a heading is a Group with another Group or "Show all" after it; what it holds are Groups with their own link after them
function profile(l, skip = ['track', 'album']) {
  const secs = [], stats = []; let sec = null, follows = false;
  (l || []).forEach((x, i) => { const n = l[i + 1];
    if (x.t === 'Group' && (n?.t === 'Group' || n?.name === 'Show all')) return secs.push(sec = { title: x.name, items: [] });
    if (!sec) { if (x.name === '(Follows you)') follows = true; else if (/^[\d.,]+[KM]? (Public Playlists?|Followers?|Following)$/i.test(x.name)) stats.push(x.name); return; }
    if (x.link && !skip.includes(x.link.kind) && !sec.items.some(y => y.uri === x.link.uri)) sec.items.push({ ...x.link, name: x.name }); });
  return { stats, follows, secs: secs.filter(s => s.items.length) };
}
// an artist's page: the shelves the Web API doesn't have, and what they pinned
const SHELVES = [/^Fans also like$/, /^Featuring /, /^Artist Playlists$/, /^Discovered on$/, /^Appears On$/];
function artist(l, id) {
  const all = profile(l, ['track', 'user']).secs, secs = SHELVES.map(re => all.find(s => re.test(s.title))).filter(Boolean).map(s => ({ ...s, items: s.items.filter(x => x.id !== id) })).filter(s => s.items.length);
  const i = (l || []).findIndex(x => x.name === 'Artist pick'), p = i < 0 ? null : l.slice(i, i + 8).find(x => ['album', 'playlist', 'track'].includes(x.link?.kind));
  return { secs, pick: p ? { ...p.link, name: p.name } : null };
}
function activity(l) {                         // each friend: their link, how long ago ("now", "12 min"), the song, its artist, and what it plays from
  const out = []; let a = null;
  for (const x of l || []) {
    if (x.link?.kind === 'user') out.push(a = { ...x.link, name: x.name, when: '' });
    else if (!a) continue;
    else if ((x.t === 'Text' || x.t === 'Image') && !a.track && /^(now|\d+ ?\w+)$/.test(x.name)) a.when = x.name;
    else if (x.link?.kind === 'track' && !a.track) a.track = { ...x.link, name: x.name };
    else if (x.link?.kind === 'artist' && !a.artist) a.artist = { ...x.link, name: x.name };
    else if (x.link && a.track && !a.from) a.from = { ...x.link, name: x.name };
  }
  return out.filter(x => x.track);
}
// pictures come with the app's own command-line tool; it hands out small ones, the same picture has a larger address
const big = u => (u || '').replace('ab67757000003b82', 'ab6775700000ee85').replace('ab6761610000f178', 'ab67616100005174');
async function pictures(items, cli) {
  const uris = [...new Set(items.map(x => x.uri))], art = {};
  for (let i = 0; i < uris.length; i += 40) try { for (const e of JSON.parse(await cli('lookup', ...uris.slice(i, i + 40), '--format', 'json')).entities || []) art[e.uri] = big(e.image_url); } catch {}
  for (const x of items) x.art = art[x.uri] || '';
}
module.exports = { split, people, profile, artist, activity, pictures };
