// node needle.test.js : a pretend Spotify and record, compared with the place that is really under the needle
const assert = require('assert'), needle = require('./needle');
let T = 1e6, w = 100, r = 94, pos = 60, song = 'a', playing = true, worst = 0, began = 0; const DUR = { a: 200, b: 180, c: 240 }, tape = [];   // tape: what really was taken in, every 10 ms
const N = needle(), near = (a, b, d, why) => assert(Math.abs(a - b) < d, why + ': ' + a + ' is not ' + b);
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const run = (secs, rate, { poll = 1, sure = true, check = .15 } = {}) => { for (let i = 0; i < secs * 100; i++) {
  T += 10; if (playing) { w += .01; pos += .01; if (pos > DUR[song]) { song = song === 'a' ? 'b' : 'c'; pos = 0; began = w; } tape[Math.round(w * 100)] = [song, pos]; } r = Math.min(w, r + rate * .01);
  if (i % 5 === 0) N.report(r, w, T, rate); if (poll && i % (poll * 100) === 50) N.song({ uri: song, dur: DUR[song] * 1000, pos: (pos + (rnd() - .5) * .16) * 1000, at: T, playing }, sure);
  const real = tape[Math.round(r * 100)], h = N.at(r); if (check && real && h && i % 5 === 0 && !(real[0] === song && w - began < 1.1)) {   // Spotify only says so up to a second later
     if (h.n.uri !== real[0]) { const edge = Math.min(real[1], DUR[real[0]] - real[1]); assert(edge < .1, 'the wrong song, ' + edge.toFixed(2) + ' s from where one ends'); continue; }   // Spotify's own times are that far off
    worst = Math.max(worst, Math.abs(h.pos / 1000 - real[1])); near(h.pos / 1000, real[1], check, 'place'); } } };
run(20, 1); run(3, -3); run(4, 1); run(2, 3); run(5, .5); run(8, 1.5); assert(worst < .15);
playing = false; const still = N.at(r).pos; run(3, 0); near(N.at(r).pos, still, 1, 'paused: stays'); playing = true; run(5, 1, { sure: false }); run(5, 1);
run(100, 1); assert.equal(song, 'b'); run(6, -3); assert.equal(N.at(r).n.uri, 'a', 'back in the song before'); run(12, 2);   // over the end of a song, back and forth
assert.equal(N.at(r).n.uri, 'b');
N.cut(); pos = 120; r = w; run(1, 1, { check: 0 }); run(6, 1); assert.equal(N.at(r).n.uri, 'b'); near(N.at(r).pos / 1000, pos, .15, 'after a seek'); run(4, -3);   // and back over the seek: the older place again
assert.equal(N.at(-1e6).pos, 0);
assert.equal(needle().at(1), null, 'a new record starts clean');
const was = N.at(w - 8).pos; r = w - 10; w -= 8; pos -= 8; N.report(r, w, T, 1); near(N.at(w).pos, was, 1, 'sent back into stored music: same places'); run(12, 1); N.land({ uri: 'b', dur: 180e3, playing: true }, 30e3, w); near(N.at(w).pos, 30e3, 60, 'landed'); pos = 30.4; r = w; run(5, 1, { check: 0 }); near(N.at(w).pos / 1000, pos, .15, 'and evened out by what Spotify says');
// held: back over a song that simply came before, past a skip, and into the song before that
{ const n = (uri, dur, pos, at, playing = true) => ({ uri, dur: dur * 1e3, pos: pos * 1e3, at, playing }), K = needle(); K.report(5, 5, 5e3, 1); K.song(n('x', 100, 95, 5e3), true); K.report(20, 20, 2e4, 1); K.song(n('y', 200, 10, 2e4), true); assert.equal(K.start(20).n.uri, 'x', 'y simply followed x'); assert.equal(K.place(7, K.start(20)).n.uri, 'x'); near(K.place(7, K.start(20)).pos, 97e3, 1, 'the end of x');
  K.cut(); K.report(30, 30, 3e4, 1); K.song(n('z', 150, 10, 3e4), true); const m0 = K.start(30); assert.equal(m0.n.uri, 'z', 'skipped: z begins on its own'); let p = K.place(15, m0); assert(p.n.uri === 'z' && p.pos === 0 && Math.abs(p.before - 5) < .01, 'before the start of z'); m0.prev = { uri: 'q', dur: 60e3 }; p = K.place(15, m0); assert(p.n.uri === 'q' && Math.abs(p.pos - 55e3) < 1, 'the end of the song before'); near(K.place(-50, m0).before, 10, .01, 'and past the start of that one'); assert.deepEqual(K.songs(m0).map(s => s.uri), ['q', 'z']);
  p = K.place(171, m0); assert(p.n.uri === 'z' && Math.abs(p.after - 1) < .01, 'past the end of z'); K.end.next = { uri: 'r', dur: 70e3 }; p = K.place(175, m0); assert(p.n.uri === 'r' && Math.abs(p.pos - 5e3) < 1 && !p.after, 'the start of the next song'); near(K.place(250, m0).after, 10, .01, 'and past the end of that one'); assert.deepEqual(K.songs(m0).map(s => s.uri), ['q', 'z', 'r']);
  const M = needle(); M.report(5, 5, 5e3, 1); M.song(n('x', 100, 60, 5e3), true); M.report(6, 6, 6e3, 1); M.song(n('y', 200, 20, 6e3), true, true); assert.equal(M.start(6).n.uri, 'x', 'a Mix left x early: still one piece'); const O = needle(); O.report(5, 5, 5e3, 1); O.song(n('x', 100, 60, 5e3), true); O.report(6, 6, 6e3, 1); O.song(n('y', 200, 1, 6e3), true); assert.equal(O.start(6).n.uri, 'y', 'without Mix that was a skip'); }
// the cover is of the song under the needle, not of the one Spotify is in already (main.js)
{ const src = require('fs').readFileSync(require('path').join(__dirname, 'main.js'), 'utf8'), line = n => src.match(new RegExp('^const ' + n + ' = .*$', 'm'))[0], K = needle(), now = Date.now(), n = (uri, dur, pos, at, playing = true) => ({ uri, big: uri + '.jpg', dur: dur * 1e3, pos: pos * 1e3, at, playing, local: true }), vin = { run: {}, nd: K };
  const go = new Function('vin', 'vinSlip', 'vinReal', `let lastNp; ${line('vinAt')}\n${line('vinHeard')}\n${line('artUrl')}\nreturn v => { lastNp = v; return artUrl(); }`)(vin, () => false, () => 1);
  const x = n('x', 100, 95, now - 15e3), y = n('y', 200, 10, now); K.report(5, 5, now - 15e3, 1); K.song(x, true); K.report(16, 20, now, 1); K.song(y, true); assert.equal(go(y), 'y.jpg', 'six seconds into y');
  K.report(8, 20, now, 0); assert.equal(go(y), 'x.jpg', 'turned back into x, Spotify is in y'); assert.equal(go({ ...y, playing: false }), 'x.jpg', 'also paused there'); vin.held = true; vin.m0 = K.start(8); assert.equal(go(y), 'x.jpg', 'held there'); vin.held = false; K.report(12, 20, now, 0); assert.equal(go(y), 'y.jpg', 'and over the join again');
  vin.run = null; assert.equal(go(y), 'y.jpg', 'no record: Spotify\'s own song'); assert.equal(go({ ...y, playing: false }), null); assert.equal(go({ ...y, local: false }), null); assert.equal(go(null), null); }
console.log('needle ok, never more than', worst.toFixed(2), 's off');
