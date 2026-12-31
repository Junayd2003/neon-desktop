// Which song, and where in it, the record's needle is. vinyl.exe counts seconds of music: w = taken in from Spotify so far, r = where the needle is in that. A mark says which song a stretch of it is, and off = place in the song - w.
// So it stays right however the record is turned, at any BPM, across skips and seeks, and back into the song before. Times in ms, r / w / off in seconds
module.exports = () => {
  let marks = [], last = null, cutW = -1;
  return {
    get r() { return last?.r; }, get w() { return last?.w; }, get v() { return last?.v; },
    report(r, w, t, v) { if (last && w < last.w) { marks = marks.filter(m => m.from <= w); if (marks.length) marks[marks.length - 1].seen = Math.min(marks[marks.length - 1].seen, w); cutW = Math.min(cutW, w); } last = { r, w, t, v }; },   // less taken in than before: Spotify was sent back into stored music
    now(t, v) { return last && Math.min(last.w, last.r + v * Math.max(0, Math.min(1.2, (t - last.t) / 1000))); },
    mark(x) { return marks.findLast(m => m.from <= x) || marks[0]; },
    land(n, pos, w) { const m = { n, off: pos / 1000 - w, from: w, seen: w, rough: true, cut: true }; marks.push(m); if (marks.length > 40) marks.shift(); return m; },   // Spotify was sent to pos: that is what came in from w on
    // where the music that belongs together begins: back over songs that simply followed each other (or were mixed), up to a skip or a seek
    start(x) { let i = marks.indexOf(this.mark(x)); while (i > 0 && !marks[i].cut) i--; return marks[i]; },
    songs(m0) { return [...(m0.prev ? [m0.prev] : []), ...marks.slice(Math.max(0, marks.indexOf(m0))).map(m => m.n), ...(this.end?.next ? [this.end.next] : [])].filter((n, i, a) => n.uri !== a[i - 1]?.uri); },   // in order, from m0 on
    get end() { return marks[marks.length - 1]; },
    // like at(), for a needle that is held: it can also be before m0, where nothing is stored: earlier in that song, then the end of the one before (m0.prev, once it's known; before = seconds past the start), or past the end of the newest one, in the next (end.next, after)). raw = not kept inside the song
    place(x, m0) {
      const m = x >= m0.from ? this.mark(x) : m0, p = (x + m.off) * 1000; if (m === m0 && p < 0 && m0.prev) return { n: m0.prev, raw: m0.prev.dur + p, pos: Math.max(0, m0.prev.dur + p), before: Math.max(0, -p - m0.prev.dur) / 1000 };
      const over = m === this.end && x > last.w + .3 ? p - m.n.dur : 0; if (over > 0 && m.next) return { n: m.next, raw: over, pos: Math.min(m.next.dur, over), before: 0, after: Math.max(0, over - m.next.dur) / 1000 };
      return { n: m.n, raw: p, pos: Math.max(0, Math.min(m.n.dur, p)), before: m === m0 ? Math.max(0, -p) / 1000 : 0, after: Math.max(0, over) / 1000 };
    },
    cut() { if (last) cutW = last.w; },   // a skip or seek was asked for here
    // what Spotify says: song n is at n.pos at the time n.at. sure = it has been playing for a moment, so that is exact
    song(n, sure, mix) {
      if (!last) return; const w = last.w + (n.playing && sure ? Math.max(-1.5, Math.min(1.5, (n.at - last.t) / 1000)) : 0), off = n.pos / 1000 - w, m = marks[marks.length - 1];
      if (m && m.n.uri === n.uri && Math.abs(off - m.off) < (m.rough ? 3 : 1.5)) { m.n = n; m.seen = w; if (sure && n.playing) { m.off += (off - m.off) * (m.rough ? 1 : .35); m.rough = false; } return; }   // Spotify's servers are a little off every time: evened out
      const from = !m ? -1e9 : m.n.uri === n.uri ? cutW > m.seen ? cutW : w : Math.max(m.seen, cutW, w - n.pos / 1000);   // one that simply came next started at 0:00
      const cut = !!m && (m.n.uri === n.uri || cutW > m.seen || !mix && (from + m.off) * 1000 < m.n.dur - 14e3);   // skipped or sought, not the one after the other (Spotify's crossfade is 12 s at most; a Mix leaves a song whenever it likes)
      marks.push({ n, off, from, seen: w, rough: !(sure && n.playing), cut }); if (marks.length > 40) marks.shift();
    },
    at(x) { const m = this.mark(x); return m && x != null ? { n: m.n, pos: Math.max(0, Math.min(m.n.dur, (x + m.off) * 1000)) } : null; },
  };
};
