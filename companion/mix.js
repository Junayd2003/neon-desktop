// Playlist orders (sp.js): sorting, Smart Reorder by tempo and key, and the fewest moves to get there. Tempo and key come from Spotify (main.js spTempo)
(root => {
  const tempoGap = (a, b) => Math.min(...[.5, 1, 2].map(k => Math.abs(Math.log2(a * k / b))));         // 70 and 140 beat together
  function keyGap(a, b) {                      // steps round the wheel; 0 or 1 mixes cleanly
    const n = x => parseInt(x), d = Math.abs(n(a) - n(b)), ring = Math.min(d, 12 - d);
    return ring + (a.at(-1) === b.at(-1) ? 0 : 1);
  }
  const known = x => !!(x && x.bpm && x.key);
  const cost = (a, b) => tempoGap(a.bpm, b.bpm) * 12 + keyGap(a.key, b.key);
  // Smart Reorder: keeps the first song, then the smoothest path by tempo and key (nearest neighbour, tidied by 2-opt). Songs with no reading go last
  function smartOrder(uris, info) {
    const ok = uris.filter(u => known(info[u])), rest = uris.filter(u => !known(info[u])); if (ok.length < 3) return uris.slice();
    const c = (a, b) => cost(info[a], info[b]), out = [ok.shift()];
    while (ok.length) { let best = 0; for (let i = 1; i < ok.length; i++) if (c(out.at(-1), ok[i]) < c(out.at(-1), ok[best])) best = i; out.push(ok.splice(best, 1)[0]); }
    for (let pass = 0, better = true; better && pass < 20; pass++) { better = false;
      for (let i = 1; i < out.length - 1; i++) for (let j = i + 1; j < out.length; j++) {
        const now = c(out[i - 1], out[i]) + (out[j + 1] ? c(out[j], out[j + 1]) : 0), alt = c(out[i - 1], out[j]) + (out[j + 1] ? c(out[i], out[j + 1]) : 0);
        if (alt < now - 1e-9) { out.splice(i, j - i + 1, ...out.slice(i, j + 1).reverse()); better = true; } } }
    return out.concat(rest);
  }

  // a playlist in another order than its own; equal songs keep the playlist's order. A '-' at the end = bottom to top ('-' alone = its own order, turned over). dupes = only songs that are in it more than once, copies together
  const text = (a, b) => (a || '').localeCompare(b || '', undefined, { sensitivity: 'base', numeric: true });
  const ORDERS = { added: ['Recently added', (a, b) => b.added - a.added], name: ['Title', (a, b) => text(a.name, b.name)],
    artist: ['Artist', (a, b) => text(a.sub, b.sub)], album: ['Album', (a, b) => text(a.album, b.album)], dur: ['Duration', (a, b) => a.dur - b.dur], dupes: ['Duplicates'] };
  function arrange(items, how) {
    if (how?.endsWith('-')) return arrange(items, how.slice(0, -1)).slice().reverse();
    if (how !== 'dupes') return ORDERS[how] ? items.slice().sort(ORDERS[how][1]) : items;
    const by = new Map(); for (const t of items) { const k = (t.name + '|' + t.sub).toLowerCase(); by.set(k, [...(by.get(k) || []), t]); }
    return [...by.values()].filter(l => l.length > 1).flat();
  }
  // fewest single moves that turn one order into another (both hold the same unique values): [{ range_start, insert_before }], as Spotify's reorder call takes them
  function moves(now, want) {
    const cur = now.slice(), at = new Map(want.map((x, i) => [x, i])), seq = cur.map(x => at.get(x)), tails = [], prev = [];   // the longest run already in order stays put
    seq.forEach((v, i) => { let lo = 0, hi = tails.length; while (lo < hi) { const m = lo + hi >> 1; if (seq[tails[m]] < v) lo = m + 1; else hi = m; } prev[i] = lo ? tails[lo - 1] : -1; tails[lo] = i; });
    const stay = new Set(); for (let i = tails.at(-1) ?? -1; i >= 0; i = prev[i]) stay.add(cur[i]);
    const out = []; want.forEach((x, i) => { if (stay.has(x)) return; const from = cur.indexOf(x), to = i ? cur.indexOf(want[i - 1]) + 1 : 0; if (from === to) return;
      out.push({ range_start: from, insert_before: to }); cur.splice(from, 1); cur.splice(to > from ? to - 1 : to, 0, x); });
    return out;
  }
  function shuffled(list) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  const api = { tempoGap, keyGap, smartOrder, ORDERS, arrange, moves, shuffled };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MIX = api;
})(globalThis);
