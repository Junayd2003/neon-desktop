// node night.test.js
const a = require('assert'), N = require('./night.js'), at = (h, m = 0, d = 30) => new Date(2026, 11, d, h, m), n = N.clean();
a.deepEqual([n.from, n.to, n.tint, n.remind], [1320, 420, true, true]);
a(N.isNight(n, at(22)) && N.isNight(n, at(3)) && N.isNight(n, at(6, 59)) && !N.isNight(n, at(7)) && !N.isNight(n, at(21, 59)));
const day = N.clean({ from: 540, to: 1020 }); a(N.isNight(day, at(12)) && !N.isNight(day, at(20)));
a.equal(N.clean({ from: 420 }, n).from, 1320); a.equal(N.clean({ from: 'x', warm: 500, tint: 1 }, n).from, 1320); a.equal(N.clean({ warm: 500 }, n).warm, 50); a.equal(N.clean({ from: 1410, to: 390 }, n).to, 390);
a.equal(N.due(n, at(21, 59)), ''); a.equal(N.due(n, at(22)), '2026-12-30'); a.equal(N.due({ ...n, said: '2026-12-30' }, at(22, 10)), ''); a.equal(N.due({ ...n, said: '2026-12-30' }, at(22, 0, 31)), '2026-12-31'); a.equal(N.due(n, at(22, 30)), '');
const late = N.clean({ from: 1430 }); a.equal(N.due(late, at(0, 5, 31)), '2026-12-30');   // past midnight it still belongs to the evening before
a.deepEqual([0, 720, 1320, 425].map(N.clock), ['12:00 AM', '12:00 PM', '10:00 PM', '7:05 AM']); console.log('ok');
// by hand
const by = (x, d, on) => ({ ...x, now: N.flip(x, d, on) }), lit = by(n, at(14), true), off = by(n, at(23), false);
a(N.lit(lit, at(14)) && N.lit(lit, at(23)) && N.lit(lit, at(6, 59, 31)) && !N.lit(lit, at(7, 0, 31)), 'on by day lasts until waking up');
a(!N.lit(off, at(23)) && !N.lit(off, at(3, 0, 31)) && N.lit(off, at(22, 0, 31)), 'off at night lasts until the next bedtime');
a.equal(N.flip(n, at(23), true), null); a.equal(N.flip(n, at(14), false), null);
a(N.lit(by({ ...n, tint: false }, at(23), true), at(23)), 'works with the schedule off');
a.deepEqual(N.clean({ warm: 60 }, lit).now, lit.now); a.equal(N.clean({ now: 'x' }, { now: { on: 1 } }).now, null);
