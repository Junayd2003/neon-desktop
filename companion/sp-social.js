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
    if (x.t === 'Group' && x.name === 'Duration') { if (!sec || sec.items.length) secs.push(sec = { title: 'Top tracks this month', items: [] }); sec.songs = true; return; }   // not a heading: the last column label above their top songs
    if (x.t === 'Group' && (n?.t === 'Group' || n?.name === 'Show all')) return secs.push(sec = { title: x.name, items: [] });
    if (!sec) { if (x.name === '(Follows you)') follows = true; else if (/^[\d.,]+[KM]? (Public Playlists?|Followers?|Following)$/i.test(x.name)) stats.push(x.name); return; }
    if (x.link && (sec.songs ? x.link.kind === 'track' : !skip.includes(x.link.kind)) && !sec.items.some(y => y.uri === x.link.uri)) sec.items.push({ ...x.link, name: x.name }); });
  return { stats, follows, secs: secs.filter(s => s.items.length) };
}
// the pages behind "Show all" ("#<page>:<which>" in the reading) fill up the shelves the first page only starts
const FULL = [[/^Public Playlists?$/, 'playlists', ['playlist']], [/^Following$/, 'following', ['user', 'artist']], [/^Followers$/, 'followers', ['user']], [/^Recently played artists$/i, 'recently-played-artists', ['artist']], [/^Top tracks this month$/, 'top:tracks', ['track']],
  [/^Artist Playlists$/, 'playlists', ['playlist']], [/^Discovered on$/, 'discovered-on', ['playlist']]];
function fill(p, got, page) {
  const self = page.split(':')[2];
  for (const s of p.secs) { const f = FULL.find(x => x[0].test(s.title)), l = f && got[page + ':' + f[1]]; if (!l) continue;
    const m = new Map(); for (const x of [...l.filter(x => x.link && x.name && x.name !== 'Show all' && f[2].includes(x.link.kind) && x.link.id !== self).map(x => ({ ...x.link, name: x.name })), ...s.items]) if (!m.has(x.uri)) m.set(x.uri, x); s.items = [...m.values()]; }
  return p;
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
// what the command-line tool's lookup says about a song or release, in the Web API's own shape, so sp.js draws both alike
const val = (e, k) => e?.metadata?.find(m => m.field === k)?.value, idOf = u => (u || '').split(':')[2];
const images = u => u ? (u.includes('ab67616d00004851') ? ['b273', '1e02', '4851'].map(s => ({ url: u.replace('ab67616d00004851', 'ab67616d0000' + s) })) : [{ url: u }]) : [];
const artists = e => (e.contributors || []).map(c => ({ id: idOf(c.uri), name: c.name }));
const webTrack = e => ({ uri: e.uri, name: e.name, artists: artists(e), duration_ms: +val(e, 'duration') || 0, plays: +val(e, 'total_plays') || 0, explicit: val(e, 'content_ratings') === 'CONTENT_RATING_EXPLICIT', album: { id: idOf(e.parent?.uri), name: e.parent?.name, images: images(e.image_url) } });
const webAlbum = e => ({ uri: e.uri, id: idOf(e.uri), name: e.name, artists: artists(e), images: images(e.image_url), release_date: (val(e, 'release_date') || '').replace(/-(\d)(?!\d)/g, '-0$1'),
  album_type: { Compilation: 'compilation', Single: 'single', EP: 'single' }[e.type] || 'album', total_tracks: e.type === 'EP' ? 4 : 1 });   // 4 = how sp.js tells an EP from a single
// most played first; the same recording on several releases shares one play count, so it's listed once
const popular = l => { const seen = new Set(); return [...l].sort((a, b) => b.plays - a.plays).filter(t => !t.plays || !seen.has(t.plays) && seen.add(t.plays)).slice(0, 10); };
// every song: here two different songs can share a small play count, so the name (without "- Remastered", "(Live)") has to match too
const allSongs = l => { const seen = new Set(); return [...l].sort((a, b) => b.plays - a.plays).filter(t => { const k = t.plays ? t.plays + t.name.toLowerCase().replace(/\s+[-([].*/, '') : t.uri; return !seen.has(k) && seen.add(k); }); };
// your own listens: the rows of the app's page, matched to the playlist's songs by number and name (the tool can leave out songs the page shows, so the numbers may drift by a few)
const heard = (out, songs) => { const o = {}, flat = s => s.replace(/\s+/g, ' ').trim();
  for (const l of out.split('\n')) { const m = /^(\d+)\t(\d+)\t(.*)$/.exec(l.trimEnd()); if (!m) continue;
    for (const d of [0, -1, -2, -3, -4, -5, 1, 2, 3, 4, 5]) { const s = songs[m[1] - 1 + d]; if (s && !(s.uri in o) && flat(m[3]).includes(' ' + flat(s.name) + ' by ')) { o[s.uri] = +m[2]; break; } } }
  return o; };
module.exports = { heard, split, people, profile, fill, artist, activity, pictures, val, webTrack, webAlbum, popular, allSongs };
