const assert = require('assert'), { parse, plain, best, find } = require('./lyrics');
assert.deepEqual(parse('[ar:X]\n[00:10.50] Hi  there\n[00:02.00][01:00.00]Chorus\n[00:12.00]\n[00:13.0]♪\nno time'), [[2000, 'Chorus'], [10500, 'Hi there'], [12000, ''], [13000, ''], [60000, 'Chorus']]);
assert.deepEqual(parse(null), []); assert.equal(parse('[00:01.00]' + 'a'.repeat(999))[0][1].length, 140);
assert.equal(plain('Song (feat. Someone) - Remastered 2011'), 'Song'); assert.equal(plain('Stay - Live'), 'Stay - Live');
assert.equal(best([{ syncedLyrics: 'x', duration: 190 }, { duration: 200 }, { syncedLyrics: 'y', duration: 201 }], 200).syncedLyrics, 'y');
(async () => {
  const n = { uri: 'spotify:track:1', title: 'T', artistName: 'A', dur: 2e5 }, asked = [], res = (status, j) => ({ status, json: async () => j });
  const get = async p => { asked.push(p); return p === 'get' ? res(404) : res(200, [{ syncedLyrics: '[00:01.00] a', duration: 200 }]); };
  assert.deepEqual(await find(n, get), [[1000, 'a']]); await find(n, get); assert.deepEqual(asked, ['get', 'search']);   // the second time from memory
  assert.equal(await find({ uri: 'spotify:episode:1', title: 'P' }, get), null);
  await assert.rejects(find({ ...n, uri: 'spotify:track:2' }, async () => res(500)));   // not remembered as "no lyrics"
  console.log('lyrics ok');
})().catch(e => { console.error(e); process.exit(1); });
