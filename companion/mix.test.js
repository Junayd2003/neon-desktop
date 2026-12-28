// node mix.test.js
const assert = require('assert'), { CAM, keyGap, tempoGap, autoPick, smartOrder, arrange, moves, shuffled, analyse, startMix, MIX_RATE } = require('./mix');
assert.deepEqual([CAM(0, true), CAM(9, false), CAM(7, true), CAM(5, true), CAM(11, false)], ['8B', '8A', '9B', '7B', '10A']);
assert.deepEqual([keyGap('8A', '8A'), keyGap('12A', '1A'), keyGap('8A', '8B'), keyGap('8A', '2A')], [0, 1, 1, 6]);
assert(tempoGap(70, 140) < 1e-9);
assert.equal(autoPick({ bpm: 120, key: '8A' }, { bpm: 122, key: '9A' }), 'blend'); assert.equal(autoPick({ bpm: 90, key: '8A' }, { bpm: 125, key: '8A' }), 'rise'); assert.equal(autoPick(null, { bpm: 90, key: '8A' }), 'fade');
const info = { a: { bpm: 100, key: '8A' }, b: { bpm: 140, key: '3A' }, c: { bpm: 102, key: '9A' }, d: { bpm: 138, key: '4A' } };
assert.deepEqual(smartOrder(['x', 'a', 'b', 'c', 'd'], info).sort(), ['a', 'b', 'c', 'd', 'x']); const o = smartOrder(['x', 'a', 'b', 'c', 'd'], info); assert.equal(o[0], 'a'); assert.equal(o[1], 'c'); assert.equal(o[4], 'x');

const pl = [{ name: 'b', sub: 'X', added: 1, dur: 3 }, { name: 'A', sub: 'Y', added: 5, dur: 1 }, { name: 'B', sub: 'x', added: 5, dur: 2 }], names = l => l.map(t => t.name).join('');
assert.equal(names(arrange(pl, 'added')), 'ABb'); assert.equal(names(arrange(pl, 'added-')), 'bBA'); assert.equal(names(arrange(pl, '-')), 'BAb'); assert.equal(names(arrange(pl, 'name')), 'AbB'); assert.equal(names(arrange(pl, 'dupes')), 'bB'); assert.equal(arrange(pl, ''), pl); assert.equal(names(pl), 'bAB', 'the list itself is left alone');
assert.deepEqual(shuffled([1, 2, 3, 4]).sort(), [1, 2, 3, 4]);

const replay = (l, ms) => { l = l.slice(); for (const { range_start: f, insert_before: t } of ms) { const [x] = l.splice(f, 1); l.splice(t > f ? t - 1 : t, 0, x); } return l; };
for (let n = 0; n < 300; n++) { const a = [...Array(n % 25).keys()], b = shuffled(a); assert.deepEqual(replay(a, moves(a, b)), b); }
assert.equal(moves([0, 1, 2, 3, 4], [1, 2, 3, 0, 4]).length, 1, 'one dragged song = one call'); assert.deepEqual(moves([1, 2], [1, 2]), []);

// a made-up song: clicks at a tempo over an A minor chord
const song = bpm => { const n = MIX_RATE * 20, x = new Float32Array(n), beat = MIX_RATE * 60 / bpm;
  for (let i = 0; i < n; i++) { const t = i / MIX_RATE, k = i % beat; x[i] = .08 * [220, 261.63, 329.63, 440].reduce((s, f) => s + Math.sin(2 * Math.PI * f * t), 0) + (k < 300 ? .8 * Math.sin(k * 1.9) * (1 - k / 300) : 0); } return x; };

// the engine on a pretend player with a pretend clock
async function play(tr, meddle) {
  let t = 0, i = 0, pos = 180000, vol = 1; const U = ['a', 'b', 'c'], log = [], p = { playing: true };
  const wait = async ms => { t += ms; if (p.playing) pos += ms; while (pos >= 200000 && i < 2) { pos -= 200000; i++; log.push('end>' + U[i]); } if (i === 2 && pos > 60000) p.over = 1; meddle?.(p, { t, skip: () => { i++; pos = 0; } }); };
  const m = startMix({ wait, end: () => log.push('stopped'), next: async () => { i++; pos = 0; log.push('next>' + U[i]); }, fade: (v, ms) => { vol = v; log.push(`fade${v}/${ms}@${Math.round((200000 - pos) / 1000)}`); },
    poll: async () => p.over ? null : { uri: U[i], playing: p.playing, pos, dur: 200000, local: true } }, U, tr);
  await m.done; return { log, vol };
}
(async () => {
  for (const b of [92, 124, 150]) { const r = await analyse(song(b), async () => {}); assert(tempoGap(r.bpm, b) < .02, b + ' read as ' + r.bpm); assert.equal(r.key, '8A'); }
  assert.equal(await analyse(new Float32Array(MIX_RATE * 5), async () => {}), null);
  let r = await play({ a: 'fade', b: 'none' }); assert.deepEqual(r.log.slice(0, 3), ['fade0/4000@4', 'end>b', r.log[2]]); assert(r.log[2].startsWith('fade1/4000')); assert.equal(r.vol, 1);
  r = await play({ a: 'blend', b: 'none' }); assert.deepEqual(r.log.slice(0, 2), ['fade0/1800@11', 'next>b']); assert(r.log[2].startsWith('fade1/1800')); assert.equal(r.vol, 1);
  r = await play({ a: 'fade' }, (p, { t }) => { if (t > 17000 && !p.done) { p.playing = false; p.done = 1; } if (t > 90000) p.playing = true; }); assert.equal(r.vol, 1, 'paused mid-fade must come back up');
  let sk = 0; r = await play({ a: 'fade', b: 'none' }, (p, x) => { if (!sk && x.t > 5000) { sk = 1; x.skip(); } }); assert(!r.log.some(l => l.startsWith('fade0')), 'skipped by hand: no fade'); assert.equal(r.log.at(-1), 'stopped');
  console.log('ok');
})();
