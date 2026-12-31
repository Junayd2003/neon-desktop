// Which song, and where in it, the record's needle is. vinyl.exe counts seconds of music: w = taken in from Spotify so far, r = where the needle is in that. A mark says which song a stretch of it is, and off = place in the song - w.
// So it stays right however the record is turned, at any BPM, across skips and seeks, and back into the song before. Times in ms, r / w / off in seconds
module.exports = () => {
  let marks = [], last = null, cutW = -1;
  return {
    get r() { return last?.r; }, get w() { return last?.w; }, get v() { return last?.v; },
    report(r, w, t, v) { if (last && w < last.w) { marks = marks.filter(m => m.from <= w); if (marks.length) marks[marks.length - 1].seen = Math.min(marks[marks.length - 1].seen, w); cutW = Math.min(cutW, w); } last = { r, w, t, v }; },   // less taken in than before: Spotify was sent back into stored music
    now(t, v) { return last && Math.min(last.w, last.r + v * Math.max(0, Math.min(1.2, (t - last.t) / 1000))); },
    mark(x) { return marks.findLast(m => m.from <= x) || marks[0]; },
    land(n, pos) { if (!last) return; marks.push({ n, off: pos / 1000 - last.w, from: last.w, seen: last.w, rough: true }); if (marks.length > 12) marks.shift(); },   // Spotify goes on from pos: what comes in next
    cut() { if (last) cutW = last.w; },   // a skip or seek was asked for here
    // what Spotify says: song n is at n.pos at the time n.at. sure = it has been playing for a moment, so that is exact
    song(n, sure) {
      if (!last) return; const w = last.w + (n.playing && sure ? Math.max(-1.5, Math.min(1.5, (n.at - last.t) / 1000)) : 0), off = n.pos / 1000 - w, m = marks[marks.length - 1];
      if (m && m.n.uri === n.uri && Math.abs(off - m.off) < (m.rough ? 3 : 1.5)) { m.n = n; m.seen = w; if (sure && n.playing) { m.off += (off - m.off) * (m.rough ? 1 : .35); m.rough = false; } return; }   // Spotify's servers are a little off every time: evened out
      const from = !m ? -1e9 : m.n.uri === n.uri ? cutW > m.seen ? cutW : w : Math.max(m.seen, cutW, w - n.pos / 1000);   // one that simply came next started at 0:00
      marks.push({ n, off, from, seen: w, rough: !(sure && n.playing) }); if (marks.length > 12) marks.shift();
    },
    at(x) { const m = this.mark(x); return m && x != null ? { n: m.n, pos: Math.max(0, Math.min(m.n.dur, (x + m.off) * 1000)) } : null; },
  };
};
