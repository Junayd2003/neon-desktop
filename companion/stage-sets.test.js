// node companion/stage-sets.test.js: every preset and every throw of the dice stays inside the limits, and no two presets are the same
const assert = require('assert'), S = require('./stage-sets'), seen = new Map();
for (const [id, [name, p]] of Object.entries(S.SETS)) {
  for (const [k, v] of Object.entries(p)) { const d = S.DEF[k]; assert(d, `${id}: no setting called ${k}`); assert(v >= d[1] && v <= d[2], `${id}: ${k} = ${v} is outside ${d[1]}..${d[2]}`); }
  const l = S.line(p, 'phones'); assert(!seen.has(l), `${id} is the same as ${seen.get(l)}`); seen.set(l, id); assert(name.length <= 24, `${id}: name too long`);
}
for (let i = 0; i < 2000; i++) { const p = S.dice(); assert(Object.keys(p).length > 0); assert.deepStrictEqual(S.clean(p), p); }
console.log('ok', seen.size, 'presets');
