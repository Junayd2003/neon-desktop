// node mix.test.js
const assert = require('assert'), { keyGap, tempoGap, smartOrder, arrange, moves, shuffled } = require('./mix');
assert.deepEqual([keyGap('8A', '8A'), keyGap('12A', '1A'), keyGap('8A', '8B'), keyGap('8A', '2A')], [0, 1, 1, 6]);
assert(tempoGap(70, 140) < 1e-9);
const info = { a: { bpm: 100, key: '8A' }, b: { bpm: 140, key: '3A' }, c: { bpm: 102, key: '9A' }, d: { bpm: 138, key: '4A' } };
assert.deepEqual(smartOrder(['x', 'a', 'b', 'c', 'd'], info).sort(), ['a', 'b', 'c', 'd', 'x']); const o = smartOrder(['x', 'a', 'b', 'c', 'd'], info); assert.equal(o[0], 'a'); assert.equal(o[1], 'c'); assert.equal(o[4], 'x');

const pl = [{ name: 'b', sub: 'X', added: 1, dur: 3 }, { name: 'A', sub: 'Y', added: 5, dur: 1 }, { name: 'B', sub: 'x', added: 5, dur: 2 }], names = l => l.map(t => t.name).join('');
assert.equal(names(arrange(pl, 'added')), 'ABb'); assert.equal(names(arrange(pl, 'added-')), 'bBA'); assert.equal(names(arrange(pl, '-')), 'BAb'); assert.equal(names(arrange(pl, 'name')), 'AbB'); assert.equal(names(arrange(pl, 'dupes')), 'bB'); assert.equal(arrange(pl, ''), pl); assert.equal(names(pl), 'bAB', 'the list itself is left alone');
assert.deepEqual(shuffled([1, 2, 3, 4]).sort(), [1, 2, 3, 4]);

const replay = (l, ms) => { l = l.slice(); for (const { range_start: f, insert_before: t } of ms) { const [x] = l.splice(f, 1); l.splice(t > f ? t - 1 : t, 0, x); } return l; };
for (let n = 0; n < 300; n++) { const a = [...Array(n % 25).keys()], b = shuffled(a); assert.deepEqual(replay(a, moves(a, b)), b); }
assert.equal(moves([0, 1, 2, 3, 4], [1, 2, 3, 0, 4]).length, 1, 'one dragged song = one call'); assert.deepEqual(moves([1, 2], [1, 2]), []);

console.log('ok');
