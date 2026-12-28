// Mix for playlists: tempo + key of a song (worked out here from a 30 s clip), Smart Reorder, and the transitions between songs.
// Used by the page (sp.js: analysis, order, picking a transition) and by main.js (startMix: runs the transitions while music plays).
// There is one Spotify stream, so songs can't overlap: a transition is a volume move plus, for some, leaving the song early.
(root => {
  // out / in = fade lengths in ms; cut = how long before its end a song is left (0 = it plays to the end)
  const TRANS = {
    fade: { name: 'Fade', out: 4000, in: 4000, cut: 0, about: 'Fades out to the end, the next song fades in' },
    rise: { name: 'Rise', out: 1500, in: 9000, cut: 0, about: 'Quick fade out, the next song climbs slowly' },
    blend: { name: 'Blend', out: 1800, in: 1800, cut: 9000, about: 'Leaves before the outro with a short dip' },
    slam: { name: 'Slam', out: 120, in: 0, cut: 14000, about: 'Cuts straight into the next song' },
    none: { name: 'None', out: 0, in: 0, cut: 0, about: 'No transition' },
  };

  // ---- tempo and key
  const CAM = (pc, major) => (((major ? pc : pc + 3) * 7) % 12 + 7) % 12 + 1 + (major ? 'B' : 'A');   // Camelot wheel: C major = 8B, A minor = 8A
  const tempoGap = (a, b) => Math.min(...[.5, 1, 2].map(k => Math.abs(Math.log2(a * k / b))));         // 70 and 140 beat together
  function keyGap(a, b) {                      // steps round the wheel; 0 or 1 mixes cleanly
    const n = x => parseInt(x), d = Math.abs(n(a) - n(b)), ring = Math.min(d, 12 - d);
    return ring + (a.at(-1) === b.at(-1) ? 0 : 1);
  }
  const known = x => !!(x && x.bpm && x.key);
  function autoPick(a, b) {
    if (!known(a) || !known(b)) return 'fade';
    if (tempoGap(a.bpm, b.bpm) < .085) return keyGap(a.key, b.key) <= 1 ? 'blend' : 'fade';
    return b.bpm > a.bpm ? 'rise' : 'fade';
  }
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

  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) { const h = len >> 1, wr = Math.cos(2 * Math.PI / len), wi = -Math.sin(2 * Math.PI / len);
      for (let i = 0; i < n; i += len) { let r = 1, m = 0;
        for (let k = i; k < i + h; k++) { const x = re[k + h] * r - im[k + h] * m, y = re[k + h] * m + im[k + h] * r;
          re[k + h] = re[k] - x; im[k + h] = im[k] - y; re[k] += x; im[k] += y; const t = r * wr - m * wi; m = r * wi + m * wr; r = t; } } }
  }
  const MAJ = [6.6, 2, 3.5, 2.3, 4.6, 4, 2.5, 5.2, 2.4, 3.7, 2.3, 3.4], MIN = [6.5, 2.7, 3.5, 5.4, 2.6, 3.5, 2.5, 5.2, 4, 2.7, 4.3, 3.2];
  const corr = (x, y) => { const mx = x.reduce((s, v) => s + v) / 12, my = y.reduce((s, v) => s + v) / 12; let a = 0, b = 0, c = 0;
    for (let i = 0; i < 12; i++) { a += (x[i] - mx) * (y[i] - my); b += (x[i] - mx) ** 2; c += (y[i] - my) ** 2; } return a / (Math.sqrt(b * c) || 1); };
  const RATE = 11025;
  // pcm: mono samples at RATE. Works in slices of a few ms with a breather between them, so scrolling stays smooth meanwhile
  async function analyse(pcm, breathe = () => new Promise(r => setTimeout(r))) {
    let t0 = performance.now(); const rest = async () => { if (performance.now() - t0 > 5) { await breathe(); t0 = performance.now(); } };
    const hann = n => Float64Array.from({ length: n }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / n));
    // key: the peaks of each slice's spectrum added up per pitch class, matched against the 24 key profiles.
    // Checked on 24 well-known songs: 10 exact, 18 exact or one step off on the wheel (which still mixes)
    const K = 8192, wk = hann(K), chroma = new Array(12).fill(0), re = new Float64Array(K), im = new Float64Array(K);
    for (let p = 0; p + K <= pcm.length; p += K / 2) { for (let i = 0; i < K; i++) { re[i] = pcm[p + i] * wk[i]; im[i] = 0; } fft(re, im);
      const m = b => Math.hypot(re[b], im[b]), f = new Array(12).fill(0);
      for (let b = Math.ceil(55 * K / RATE); b < 1000 * K / RATE; b++) { const v = m(b), l = m(b - 1), r = m(b + 1); if (!(v > l && v >= r && v > m(b - 3) + m(b + 3))) continue;
        const hz = (b + .5 * (l - r) / (l - 2 * v + r)) * RATE / K; f[((Math.round(12 * Math.log2(hz / 440)) + 9) % 12 + 12) % 12] += Math.sqrt(v); }   // between-bin position, so low notes land on the right key
      const sum = f.reduce((s, v) => s + v); if (sum > 1e-3) f.forEach((v, i) => chroma[i] += v / sum);
      await rest(); }
    if (!(Math.max(...chroma) > 1e-3)) return null;          // silence
    let key = '', top = -2;
    for (let pc = 0; pc < 12; pc++) for (const major of [true, false]) { const s = corr(chroma.map((_, i) => chroma[(i + pc) % 12]), major ? MAJ : MIN); if (s > top) { top = s; key = CAM(pc, major); } }
    // tempo: how strongly the onsets repeat at each beat length
    const N = 512, H = 128, wn = hann(N), r2 = new Float64Array(N), i2 = new Float64Array(N), prev = new Float64Array(N / 2), on = [];
    for (let p = 0; p + N <= pcm.length; p += H) { for (let i = 0; i < N; i++) { r2[i] = pcm[p + i] * wn[i]; i2[i] = 0; } fft(r2, i2); let f = 0;
      for (let b = 1; b < N / 2; b++) { const m = Math.log1p(100 * Math.hypot(r2[b], i2[b])); if (m > prev[b]) f += m - prev[b]; prev[b] = m; } on.push(f); await rest(); }
    on[0] = on[1] || 0; const W = 43, flat = on.map((v, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - W); j <= Math.min(on.length - 1, i + W); j++) { s += on[j]; n++; } return Math.max(0, v - s / n); });
    const fps = RATE / H, ac = []; for (let lag = 0; lag < fps * 4.2; lag++) { let s = 0; for (let i = lag; i < flat.length; i++) s += flat[i] * flat[i - lag]; ac.push(s / Math.max(1, flat.length - lag)); if (!(lag % 16)) await rest(); }
    const at = x => { const i = Math.floor(x); return (ac[i] || 0) * (1 - x + i) + (ac[i + 1] || 0) * (x - i); };
    let bpm = 0, best = 0;
    for (let b = 60; b < 200; b += .25) { const lag = fps * 60 / b, s = (at(lag) + .6 * at(2 * lag) + .4 * at(3 * lag) + .6 * at(4 * lag)) * Math.exp(-.5 * (Math.log2(b / 120) / .8) ** 2); if (s > best) { best = s; bpm = b; } }
    return bpm ? { bpm: Math.round(bpm), key } : null;
  }

  // ---- the engine (main.js). d: poll() -> the player now ({ uri, playing, pos, dur, shuffle, repeat, local }) or null, next(), fade(level 0-1, ms), wait(ms), end()
  function startMix(d, uris, tr) {
    let on = true, low = false; const set = new Set(uris);
    const fade = (v, ms) => { low = v < 1; d.fade(v, ms); };
    const stop = () => { if (!on) return; on = false; if (low) fade(1, 250); d.end?.(); };
    const run = async () => { let miss = 0;
      while (on) {
        const s = await d.poll(); if (!on) break;
        if (!s || !set.has(s.uri)) { if (++miss > 3) break; await d.wait(2000); continue; }   // playing something else (or stopped): the mix is over
        miss = 0;
        const last = s.uri === uris.at(-1), T = TRANS[last ? 'none' : tr[s.uri]] || TRANS.none;
        if (!s.playing || !s.local || s.shuffle || s.repeat === 'track' || !(T.out || T.cut)) { await d.wait(4000); continue; }
        const until = s.dur - s.pos - T.cut - T.out;          // ms to go before the fade out
        if (until > 5000) { await d.wait(Math.min(until - 3000, 5000)); continue; }
        if (until < -800) { await d.wait(Math.min(Math.max(s.dur - s.pos + 300, 300), 2000)); continue; }   // you skipped past the point: let it end by itself
        await d.wait(Math.max(0, until)); const c = await d.poll(); if (!on) break;
        if (!c || c.uri !== s.uri || !c.playing || Math.abs(c.dur - c.pos - T.cut - T.out) > 2500) continue;   // paused, skipped or moved meanwhile
        fade(0, T.out); await d.wait(T.out); if (!on) break;
        if (T.cut) await d.next();
        let n = c; for (let i = 0; on && i < 24 && (!n || n.uri === s.uri); i++) { await d.wait(250); n = await d.poll(); if (n?.uri === s.uri && (!n.playing || n.dur - n.pos > T.cut + T.out + 1500)) break; }
        if (on) fade(1, n && n.uri !== s.uri ? T.in : 250);   // always comes back up, whatever happened
      }
      stop(); };
    const done = run().catch(stop);
    return { stop, done, set: t => { tr = t; }, has: u => set.has(u) };
  }

  const api = { TRANS, CAM, tempoGap, keyGap, autoPick, smartOrder, ORDERS, arrange, moves, shuffled, analyse, startMix, MIX_RATE: RATE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MIX = api;
})(globalThis);
