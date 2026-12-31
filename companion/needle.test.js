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
const was = N.at(w - 8).pos; r = w - 10; w -= 8; pos -= 8; N.report(r, w, T, 1); near(N.at(w).pos, was, 1, 'sent back into stored music: same places'); run(12, 1); N.land({ uri: 'b', dur: 180e3, playing: true }, 30e3); near(N.at(w).pos, 30e3, 60, 'landed'); pos = 30.4; r = w; run(5, 1, { check: 0 }); near(N.at(w).pos / 1000, pos, .15, 'and evened out by what Spotify says');
console.log('needle ok, never more than', worst.toFixed(2), 's off');
