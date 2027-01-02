// The sound stage's settings and ready-made sound systems, for main.js and stage.js. tools/stage.cs explains what each setting does
(() => {
  const PARTS = { voice: 'Voice', drums: 'Drums', bass: 'Bass', rest: 'The rest' }, BANDS = { low: 'Lows', lowmid: 'Low mids', highmid: 'High mids', high: 'Highs' };
  const DEF = { x1: [150, 60, 400], x2: [800, 400, 2000], x3: [4000, 2000, 10000], room: [0, 0, 1], size: [.3, 0, 1], damp: [.5, 0, 1], xfeed: [0, 0, 1], sub: [0, -24, 16], tilt: [0, -12, 12], lo: [20, 20, 400], hi: [20000, 2000, 20000], drive: [0, 0, 1], mono: [0, 0, 1000], angle: [60, 20, 90] };   // value to start with, least, most
  for (const k in PARTS) Object.assign(DEF, { [k + '.az']: [0, -180, 180], [k + '.dist']: [.3, 0, 1], [k + '.width']: [1, 0, 2], [k + '.gain']: [0, -60, 16], [k + '.spin']: [0, -1, 1] });
  for (const k in BANDS) Object.assign(DEF, { [k + '.az']: [0, -90, 90], [k + '.width']: [1, 0, 2], [k + '.gain']: [0, -60, 16] });
  // Each has its own room, range and balance: how much bass and where it sits, how far forward voices are, how the top falls off. Rooms and ranges follow measurements where there are any; the balances are made to be told apart at once
  const each = (k, v) => Object.fromEntries(Object.keys(PARTS).map(p => [p + '.' + k, v]));
  const SETS = { flat: ['As recorded', {}],
    // dry, tight and very clear
    studio: ['Studio monitors', { xfeed: .67, room: .1, size: .12, damp: .85, x1: 120, x2: 500, 'lowmid.gain': -4, 'highmid.gain': 2, 'high.gain': 3, 'drums.gain': 1.5 }],
    // warm and soft, full bass, nothing sharp
    living: ['Living room hi-fi', { xfeed: .8, room: .45, size: .4, damp: .75, x1: 180, x2: 700, sub: 3, 'low.gain': 4, 'lowmid.gain': 2, 'high.gain': -4, lo: 35, ...each('dist', .4) }],
    // the kick in your chest, a hole in the middle, sizzling hats
    club: ['Nightclub', { xfeed: .8, room: .3, size: .5, x1: 110, x2: 600, x3: 5000, sub: 9, 'low.gain': 6, 'lowmid.gain': -7, 'highmid.gain': -3, 'high.gain': 3, 'drums.gain': 3, 'voice.gain': -2, lo: 30, drive: .35, mono: 150, ...each('dist', .45) }],
    // a wall of bass and a whistling top, little between
    soundsystem: ['Reggae sound system', { xfeed: .9, room: .25, size: .5, x1: 100, x2: 400, x3: 3500, sub: 14, 'low.gain': 9, 'lowmid.gain': -2, 'highmid.gain': -7, 'high.gain': 6, 'bass.gain': 5, 'voice.gain': -2, hi: 14000, drive: .6, mono: 250, ...each('dist', .4) }],
    // huge and far off: big lows, shouting mids, the air takes the top
    festival: ['Festival main stage', { xfeed: 1, room: .4, size: .72, damp: .9, x1: 120, x2: 500, x3: 3500, sub: 5, 'low.gain': 3, 'highmid.gain': 6, 'high.gain': -8, 'drums.gain': 2, lo: 35, hi: 11000, drive: .25, mono: 100, ...each('dist', .8), 'rest.width': 1.6 }],
    // long echo, light bass, drums at the back
    hall: ['Concert hall', { xfeed: .9, room: .95, size: .88, damp: .3, sub: -6, 'low.gain': -3, 'highmid.gain': 1, 'high.gain': -3, 'drums.gain': -5, 'bass.gain': -3, lo: 40, ...each('dist', .75), 'rest.dist': .6, 'rest.width': 1.8 }],
    // close, woody, all in the mids
    jazz: ['Small jazz club', { xfeed: .8, room: .5, size: .42, damp: .65, x1: 90, x2: 600, sub: -8, 'low.gain': -2, 'lowmid.gain': 5, 'high.gain': -5, 'bass.gain': 3, 'drums.gain': -3, lo: 50, hi: 13000, drive: .15, 'drums.az': 30, 'bass.az': -30 }],
    // rumble underneath, voices in front, the rest all round you
    cinema: ['Cinema', { xfeed: .9, room: .25, size: .45, damp: .85, x1: 80, sub: 12, 'lowmid.gain': -3, 'high.gain': -4, 'voice.gain': 5, hi: 13000, 'voice.dist': .35, 'drums.dist': .5, 'bass.dist': .5, 'rest.dist': .45, 'rest.width': 2, 'drums.width': 1.6 }],
    // a small box that booms
    car: ['Car', { xfeed: .5, room: .4, size: 0, damp: .6, x1: 110, x2: 400, x3: 3000, sub: 7, 'low.gain': 9, 'lowmid.gain': 5, 'highmid.gain': -3, 'high.gain': -2, drive: .15, mono: 120, lo: 35, ...each('dist', .15), ...each('width', .8) }],
    // no deep bass but a fat bump above it, loud mids, overdriven
    boombox: ['Boombox', { xfeed: 1, room: .2, size: .35, x1: 220, x2: 700, x3: 3500, 'low.gain': 7, 'lowmid.gain': -3, 'highmid.gain': 5, 'high.gain': 1, sub: -16, lo: 90, hi: 11000, drive: .6, mono: 200, ...each('width', .35), ...each('dist', .4) }],
    // thin, tiny and buzzing, all from one point
    phone: ['Phone speaker', { xfeed: 1, room: .06, x2: 900, x3: 4500, sub: -24, 'low.gain': -40, 'lowmid.gain': -8, 'highmid.gain': 6, 'high.gain': -2, lo: 400, hi: 7000, drive: .5, mono: 1000, ...each('width', 0), ...each('dist', .35) }] };
  // and places among the instruments
  const SCENES = { band: ['On stage with the band', { room: .25, size: .5, 'voice.az': 0, 'voice.dist': .25, 'drums.az': 150, 'drums.dist': .45, 'bass.az': -60, 'bass.dist': .4, 'rest.az': 45, 'rest.width': 1.4 }], round: ['Music all round you', { room: .15, 'rest.width': 2, 'rest.dist': .4, 'drums.width': 1.5, 'high.width': 1.5 }],
    close: ['Voice close, band far', { room: .35, size: .55, 'voice.dist': .05, 'voice.gain': 1, 'drums.dist': .65, 'bass.dist': .5, 'rest.dist': .7, 'rest.width': 1.5 }], orbit: ['The rest circles you', { room: .15, 'rest.spin': .08, 'rest.dist': .4 }] };
  // played with for fun. The splitter isn't perfect: a voice that is turned off can still be heard a little
  const spin = (...v) => Object.fromEntries(Object.keys(PARTS).map((p, i) => [p + '.spin', v[i]])), az = (...v) => Object.fromEntries(Object.keys(PARTS).map((p, i) => [p + '.az', v[i]]));
  const WILD = { underwater: ['Underwater', { room: .6, size: .6, damp: .9, x1: 140, x2: 500, x3: 2500, sub: 7, 'lowmid.gain': 2, 'highmid.gain': -14, 'high.gain': -40, hi: 2000, ...each('width', 1.9), ...spin(.02, 0, 0, -.05) }],
    nextdoor: ['Party next door', { room: .3, size: .2, damp: .8, x1: 130, x2: 500, sub: 9, 'low.gain': 7, 'lowmid.gain': -9, 'highmid.gain': -28, 'high.gain': -60, hi: 2000, mono: 1000, ...each('width', .1), ...each('dist', .5), ...az(75, 75, 75, 75) }],
    toilets: ['The club toilets', { room: 1, size: .06, damp: 0, x1: 120, x2: 400, x3: 2500, sub: 8, 'low.gain': 3, 'lowmid.gain': -4, 'highmid.gain': -13, 'high.gain': -26, hi: 3500, drive: .2, ...each('dist', .9), ...az(160, 160, 160, -150) }],
    wireless: ['1940s wireless', { room: .12, size: .15, x1: 400, x2: 900, x3: 2500, sub: -24, 'low.gain': -24, 'lowmid.gain': 2, 'highmid.gain': 7, 'high.gain': -12, lo: 380, hi: 3400, drive: .9, mono: 1000, ...each('width', 0), ...each('dist', .3) }],
    station: ['Train station tannoy', { room: 1, size: 1, damp: .15, x1: 400, x2: 900, x3: 3000, sub: -24, 'low.gain': -30, 'highmid.gain': 9, 'high.gain': -6, 'voice.gain': 5, lo: 400, hi: 5000, drive: .8, mono: 1000, ...each('width', 0), ...each('dist', 1) }],
    haunted: ['Haunted cathedral', { room: 1, size: 1, damp: 0, sub: 5, 'highmid.gain': -3, 'drums.gain': -14, 'bass.gain': -4, 'voice.width': 1.8, 'rest.width': 2, ...each('dist', 1), ...az(180, 180, 0, 90), ...spin(.03, 0, 0, -.04) }],
    space: ['Drifting in space', { room: .9, size: 1, damp: .7, sub: 6, 'lowmid.gain': -3, 'high.gain': -4, ...each('width', 2), ...each('dist', .7), ...az(0, 90, 180, -90), ...spin(.015, -.03, .02, -.045) }],
    carousel: ['Carousel', { room: .2, size: .5, ...each('dist', .2), ...each('width', .5), ...az(0, 90, 180, -90), ...spin(.1, .1, .1, .1) }],
    tornado: ['Inside a tornado', { room: .25, size: .7, sub: 6, 'high.gain': 3, drive: .2, ...each('width', 2), ...each('dist', .1), ...spin(.15, -.45, .3, .7) }],
    helicopter: ['Helicopter', { sub: 5, 'high.gain': 2, 'voice.dist': .2, 'rest.dist': .05, 'drums.dist': .1, ...each('width', .2), ...spin(0, -1, 0, 1) }],
    split: ['Split brain', { 'voice.gain': 2, ...each('width', 0), ...each('dist', .1), ...az(-90, 90, 90, 90) }],
    prism: ['Prism', { x1: 200, x2: 800, x3: 3500, 'low.az': -90, 'lowmid.az': -35, 'highmid.az': 35, 'high.az': 90, 'low.width': .2, 'lowmid.width': .2, 'highmid.width': .2, 'high.width': .2, 'high.gain': 4 }],
    behind: ['They are behind you', { room: .3, size: .4, damp: .8, 'voice.dist': 0, 'voice.width': 0, 'voice.gain': 4, ...az(165, 180, 180, -140), 'drums.dist': .7, 'rest.dist': .6 }],
    kick: ['Inside the kick drum', { room: .5, size: 0, damp: .3, x1: 110, x2: 400, sub: 16, 'low.gain': 10, 'lowmid.gain': -8, 'drums.gain': 12, 'drums.dist': 0, 'drums.width': 2, 'voice.gain': -14, 'rest.gain': -14, drive: .5 }],
    ants: ['Ant orchestra', { x1: 400, x2: 1200, sub: -24, 'low.gain': -50, 'lowmid.gain': -18, 'high.gain': 10, tilt: 10, lo: 400, ...each('width', 2), ...each('dist', 0), ...spin(.05, -.3, 0, .2) }],
    sugar: ['Sugar rush', { sub: 8, 'lowmid.gain': -7, 'high.gain': 9, tilt: 5, drive: .8, ...each('width', 2), ...each('dist', .05), ...spin(0, .5, 0, -.25) }],
    karaoke: ['Karaoke', { 'voice.gain': -60, room: .15, size: .4, 'rest.width': 1.4 }],
    acapella: ['Only the voice', { 'drums.gain': -60, 'bass.gain': -60, 'rest.gain': -60, 'voice.gain': 4, room: .35, size: .6, damp: .4 }] };
  // a throw of the dice: two to five odd choices on top of each other. r: a random number from 0 to 1
  const dice = (r = Math.random) => { const p = {}, of = a => a[Math.floor(r() * a.length)], P = Object.keys(PARTS), to = (a, b) => a + (b - a) * r();
    const odd = [() => { for (const k of P) { p[k + '.az'] = to(-180, 180); p[k + '.dist'] = to(0, .8); } }, () => { for (const k of P) if (r() < .6) p[k + '.spin'] = to(.02, .5) * of([1, -1]); }, () => { p.room = to(.2, 1); p.size = r(); p.damp = r(); },
      () => { for (const k of Object.keys(BANDS)) p[k + '.gain'] = to(-14, 10); }, () => { p.drive = to(.3, 1); p.sub = to(-10, 14); }, () => { for (const k of Object.keys(BANDS)) p[k + '.az'] = to(-90, 90); }, () => { for (const k of P) p[k + '.width'] = to(0, 2); }, () => { p[of(P) + '.gain'] = of([-60, 10]); }];
    for (let n = 2 + Math.floor(r() * 4); n--;) odd.splice(Math.floor(r() * odd.length), 1)[0](); return clean(p); };
  // only known names, as numbers inside their range, and nothing that is at its start value anyway
  const clean = p => { const o = {}; for (const k in DEF) { const v = p?.[k], [d, a, b] = DEF[k]; if (typeof v === 'number' && Number.isFinite(v)) { const x = Math.round(Math.max(a, Math.min(b, v)) * 1000) / 1000; if (x !== d) o[k] = x; } } return o; };
  const line = (p, out) => { const c = clean(p), sp = out === 'speakers'; if (sp) { c.xfeed = 0; if (c.room) c.room /= 2; } return `out=${sp ? 'speakers' : 'phones'} ` + Object.keys(DEF).map(k => `${k}=${c[k] ?? DEF[k][0]}`).join(' '); };   // on speakers the real room adds its own
  const all = { PARTS, BANDS, DEF, SETS: { ...SETS, ...SCENES, ...WILD }, SCENES, WILD, dice, clean, line }; if (typeof module === 'object' && module.exports) module.exports = all; else window.STAGE = all;
})();
