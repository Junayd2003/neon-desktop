// Timed lyrics for the wallpaper (☰ › Lyrics on wallpaper), from LRCLIB: free, no account. It gets the song's title, artist, album and length, nothing else
const API = 'https://lrclib.net/api/';
// "[01:23.45] words" -> [[83450, 'words'], ...] in time order; an empty line is a pause. Someone else's text: capped, and only ever drawn, never HTML
function parse(lrc) {
  const out = [];
  for (const row of String(lrc || '').slice(0, 60000).split('\n')) {
    const tags = [...row.matchAll(/\[(\d{1,3}):(\d{1,2}(?:\.\d{1,3})?)\]/g)], text = row.replace(/\[[^\]]*\]|<[\d:.]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 140);
    for (const t of tags) out.push([Math.round(t[1] * 60e3 + t[2] * 1e3), text === '♪' ? '' : text]);   // a chorus can carry several times
  }
  return out.sort((a, b) => a[0] - b[0]).slice(0, 400);
}
const plain = s => s.replace(/\s*[([](feat|ft|with)\b.*?[)\]]/i, '').replace(/\s+-\s+.*(remaster|version|edit|mix|mono|stereo).*$/i, '').trim();
// closest length among the timed ones; over 3 s off is another recording, whose timing would drift
const best = (list, dur) => (Array.isArray(list) ? list : []).filter(l => l && l.syncedLyrics && Math.abs(l.duration - dur) <= 3).sort((a, b) => Math.abs(a.duration - dur) - Math.abs(b.duration - dur))[0];
const cache = new Map();
// n: { uri, title, artistName, album, dur (ms) } -> lines, or null if there are no timed ones. Throws if the site can't be reached
async function find(n, get = (p, q) => fetch(API + p + '?' + new URLSearchParams(q), { headers: { 'User-Agent': 'neon-desktop' }, signal: AbortSignal.timeout(12e3) })) {
  if (!/^spotify:track:/.test(n.uri || '') || !n.artistName) return null;
  if (cache.has(n.uri)) return cache.get(n.uri);
  const dur = n.dur / 1000, ask = async (p, q) => { const r = await get(p, q); if (r.status === 404) return null; if (r.status !== 200) throw Error('lyrics ' + r.status); return r.json(); };
  let hit = await ask('get', { track_name: n.title, artist_name: n.artistName, album_name: n.album || '', duration: Math.round(dur) });
  if (!hit?.syncedLyrics && !hit?.instrumental) hit = best(await ask('search', { track_name: plain(n.title), artist_name: n.artistName }), dur);
  const lines = parse(hit?.syncedLyrics), out = lines.some(l => l[1]) ? lines : null;
  cache.set(n.uri, out); if (cache.size > 50) cache.delete(cache.keys().next().value); return out;
}
module.exports = { parse, plain, best, find };
