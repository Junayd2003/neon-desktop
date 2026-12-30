// node core.test.mjs
import a from 'node:assert'; import { ears, N } from './core.js';
const run = (A, s, f) => { for (let i = 0; i < s * 60; i++) A.hear(f(i / 60), null, 1 / 60); };
let A = ears(); run(A, 2, () => undefined); a.equal(A.level, 0); a.equal(A.beats, 0, 'no sound yet: still, no beats');
const kick = v => t => Float32Array.from({ length: N }, (_, i) => i < 6 ? v * Math.exp(-(t * 2 % 1) * 8) : 0);
for (const v of [.9, .2]) { A = ears(); run(A, 6.05, kick(v)); a(A.beats >= 9 && A.beats <= 13, `2 kicks a second at volume ${v}: ${A.beats} beats in 6 s`); }
a(A.wave.some(x => Math.abs(x - 128) > 5), 'levels alone still give a wave');
let f = A.flow; run(A, 1, () => undefined); a(A.flow > f, 'flow only runs forward');
console.log('ok');
