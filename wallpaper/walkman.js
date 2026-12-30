// Walkman: the channel host as a 16-bit "FF chibi" sprite (rough spiky black hair, sharp jaw, red moto jacket with a
// popped collar over a black tee + tooth pendant, belt chain, skinny black jeans, boots, orange-pad headphones,
// walkman on the hip). Body parts are hand-authored pixel grids, arms are drawn in code so they can move.
// After ~5 s of steady music he glitches in, leaning on the EQ's left edge. Only his head nods to the beat.
// Every full-screen glitch (glitchUntil, from the main script) or a click on him = glitch + teleport to another pose:
// lean on the EQ, stand holding one headphone (looks around), soda, couch (ankle on knee, gaming on a little glowing TV),
// lying on his back tossing a ball up and catching it. When the music stops he glitches out.
// Reads the main script's globals: x (2d context), W, H, lvl, gate, lastAudio, glitchUntil.
// Test without audio: index.html?demo (appears after 1 s, never leaves); &at=N fast-forwards N seconds;
// &pose=lean|stand|soda|couch|lay starts in that pose; &glitch forces the glitch look.
(function () {
const Q = location.search, DEMO = /demo/.test(Q), AT = +(Q.match(/at=([\d.]+)/) || [0, 0])[1], FORCE = (Q.match(/pose=(\w+)/) || [])[1];
const NEED = DEMO ? 1 : 5, QUIET = 4;                  // seconds of music to appear / of silence to leave
const SW = 48, SH = 40, FOOT = 38;                     // sprite canvas in art pixels; soles on row 38
const PAL = {
  o:'#140b12', q:'#0e0e13', h:'#23242e', H:'#3a3c4c', g:'#5a5f76', j:'#6f768c',
  s:'#d39a72', S:'#a96d4f', k:'#f2c39b', d:'#7a4632', e:'#1b1012', w:'#f6f0e6', i:'#8a4a26', m:'#5a2218',
  r:'#b3202e', R:'#6e1220', l:'#e8505e', c:'#3c0a14', t:'#1c1c24', T:'#3a3a48', x:'#e8dfc8', z:'#d8dee8', y:'#80889a',
  n:'#1b1c24', N:'#3a3f54', b:'#0c0c11', B:'#2b2d35', L:'#5c6372', u:'#08080b', p:'#ff7a1a', P:'#c24c18', v:'#3a5f9e',
  can:'#d8202f', f:'#ff5fae', cb:'#12152a', cs:'#262d4f', neon:'#2bd4e6', mag:'#ff2e88', chrome:'#a8b3c4'};
// head, 3/4 facing right, 20 x 19 (pointed jaw added below the trace), traced from the Ichigo sprite the user picked (hair recoloured black): messy Ichigo-style mop (jagged chunks out to the sides, fringe to the eyes), square jaw
const HEAD = [
  "........q...q.......",
  ".....q.qhq.hhq......",
  ".....qqHhqqHHq.q....",
  "...qqhhHHhHHHhqh....",
  ".qqqhHggHHHHhHHqq...",
  "..qHggHHHHHHHHHHhq..",
  ".qhHHHHHHHHHHHHhq...",
  ".qHHhHhHHHHHHhHHhhq.",
  "qhhhhqHHhHhHHhHhqq..",
  ".qqhqqHhqHqhHhqhh...",
  ".qhqqqHhqhdqhqdhhq..",
  "qqqqqhhqsqkSqsSqq...",
  ".qppqhqSSskkSsedq...",
  ".qppPqqseedSssesd...",
  ".qppPqdseweSskidd...",
  "..qPPqsSskkSskksd...",
  "....qdSssmmSsskd....",
  "......dSssssskd.....",
  "........dSsssd......"];
// eyes cast down (lean pose): lids where the eyes were, dark pupils on the lower row
const HEAD_DOWN = HEAD.map((row, j) => j === 13 ? row.replace(/e/g, 'S') : j === 14 ? row.replace(/[wi]/g, 'e') : row);
// mouth open (talking, via the companion link): the 2px mouth goes dark and drops a row
const openMouth = h => h.map((row, j) => j === 16 ? row.replace(/mm/, 'ee') : j === 17 ? row.slice(0, 9) + 'mm' + row.slice(11) : row);
const HEAD_OPEN = openMouth(HEAD), HEAD_DOWN_OPEN = openMouth(HEAD_DOWN);
// eyes shut (happy ^^ when patted, asleep when lying): the upper eye row stays as a lid line, the lower one becomes skin
const HEAD_SHUT = HEAD.map((row, j) => j === 14 ? row.replace(/[wie]/g, 'S') : row);
const PAD = [3, 14];                                   // headphone pad centre in HEAD
// standing torso (no arms), 22 x 12; neck at cols 8-9; shoulders back (5,3) front (13,3)
const TORSO = [
  ".......oSSo...........",
  ".....ocRccRco.........",
  "....oclrttxRro........",
  "....orlrtTxtrzo.......",
  "....orlrTtttrRo.......",
  "....orlrttztrRo.......",
  "....orrrttztrRo.......",
  "....orrRttztrRo.......",
  "....oRrRtttzrRo.......",
  "....oRRoyyzyyRo.......",
  ".....ovvnnnnyno.......",
  ".....ovvnnNnnyo......."];
const LEGS_STAND = [                                   // weight on the back leg, front leg kicked out
  "......onNnnoNnnno.....",
  "......onNnno.oNnno....",
  ".....onNnno...oNnno...",
  ".....onNno....oNnnno..",
  ".....onnno.....onnno..",
  "....oBLLBo.....oBLLBo.",
  "....oBBBBBo...oBBBBBBo",
  "....ouuuuuo...ouuuuuuo"];
// seated on the couch, 3/4 facing right: slouched torso, thighs forward, ankle on the other knee. 24 x 18
const SEAT = [
  ".......oSSo.............",
  ".....ocRccRco...........",
  "....oclrtxtRro..........",
  "....orlrtTxtrzo.........",
  "....orlrTtttrRo.........",
  "....orrrttztrRo.........",
  "....oRrRttztrRo.........",
  "....oRRoyyzyyRo.........",
  "....onvvnnnnnnnnnnoBLBo.",
  "....onNNNNNNNNNNNnnoBBBo",
  "....onnnnnnnnnnnnnnouuo.",
  ".....oooooooooonNnnoo...",
  "..............onNno.....",
  "..............onNno.....",
  "..............onnno.....",
  ".............oBLLBo.....",
  ".............oBBBBBo....",
  ".............ouuuuuo...."];
// lying on his back (side view, head to the left, chest up), 26 x 9; one knee bent up
const LAY = [
  "..................oo......",
  ".oooooooooo......onno.....",
  "ocRrrrrrrrRo....onNno.....",
  "oclrrrrrrrrRo..onNnno.....",
  "oRxttTtttrrRRoonNo.onno...",
  "oRtTtttzttyRRnnNo...onno..",
  "oRrrRRRRRyyyRnNno...oBLLo.",
  "orrRRRRRRRRRRnNNnnnnoBBBBo",
  ".oRRRRRRRRRRonnnnNNNoBBBBo",
  "..ooooooooooooooooooouuuuo"];

const mk = () => { const k = document.createElement('canvas'); k.width = SW; k.height = SH; return [k, k.getContext('2d', { willReadFrequently: true })]; };
const [sc, s] = mk(), [tc, tx] = mk(), [rc, rx] = mk();   // sprite, cyan silhouette (rim light), red silhouette (glitch split)
const r = (col, x0, y0, w = 1, h = 1) => { s.fillStyle = PAL[col] || col; s.fillRect(x0, y0, w, h); };
function grid(g, ox, oy, mirror) {
  const w = g[0].length;
  g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch !== '.') r(ch, ox + (mirror ? w - 1 - i : i), oy + j); } });
}
function headRot(ox, oy, h = HEAD) {                   // a head turned 90° (face up) for lying down
  h.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch !== '.') r(ch, ox + j, oy + 19 - i); } });
}
function limb(a, b, w, col) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.max(Math.abs(dx), Math.abs(dy), 1);
  for (let i = 0; i <= n; i++) r(col, Math.round(a[0] + dx * i / n), Math.round(a[1] + dy * i / n), w, w);
}
function arm(sh, el, hand, skin = true) {             // jacket sleeve with a darker underside, silver ring on the hand
  limb(sh, el, 2, 'r'); limb(el, hand, 2, 'r'); limb([sh[0], sh[1] + 1], [el[0], el[1] + 1], 1, 'R'); limb([el[0], el[1] + 1], [hand[0], hand[1] + 1], 1, 'R');
  if (skin) { r('c', hand[0], hand[1], 2, 1); r('s', hand[0], hand[1] + 1, 2, 2); r('k', hand[0], hand[1] + 1); r('z', hand[0] + 1, hand[1] + 2); }
}
function outline() {                                   // 1 px dark outline around anything the grids didn't outline
  const im = s.getImageData(0, 0, SW, SH), d = im.data, add = [];
  const A = i => d[i * 4 + 3] > 0 && !(d[i * 4] === 20 && d[i * 4 + 1] === 11);   // opaque and not already outline
  const E = i => d[i * 4 + 3] === 0;
  for (let y = 0; y < SH; y++) for (let x0 = 0; x0 < SW; x0++) { const i = y * SW + x0;
    if (E(i) && ((x0 > 0 && A(i - 1)) || (x0 < SW - 1 && A(i + 1)) || (y > 0 && A(i - SW)) || (y < SH - 1 && A(i + SW)))) add.push(i); }
  for (const i of add) { d[i * 4] = 20; d[i * 4 + 1] = 11; d[i * 4 + 2] = 18; d[i * 4 + 3] = 255; }
  s.putImageData(im, 0, 0);
}
let tvCol = null;
function tv(now) {                                     // little retro TV in front of the couch, screen flickers like a game
  const cols = ['#3df2ff', '#ff4fa3', '#8b7bff', '#7dff9a'], c = cols[Math.floor(now / 700) % 4];
  r('chrome', 41, 35, 1, 3); r('chrome', 39, 37, 5, 1);                            // stand
  r('cb', 36, 25, 11, 10); r('neon', 36, 25, 11, 1); r('cs', 37, 34, 9, 1);         // body, top trim
  r(c, 37, 26, 9, 7);
  for (let y = 27; y < 33; y += 2) r('rgba(0,0,0,.25)', 37, y, 9, 1);              // scanlines
  r('#ffffff', 38 + Math.floor(now / 150) % 7, 30); r('#ffffff', 42, 27 + Math.floor(now / 300) % 4);   // "game" sprites
  r('mag', 45, 34);                                                                 // power LED
  return c;
}
function couch() {                                     // low modern couch facing right: slanted back, neon trim, underglow
  for (let y = 13; y < 30; y++) { const x0 = 1 + Math.round((y - 13) * .15);      // backrest leans back
    r('cb', x0, y, 10, 1); r('cs', x0 + 3, y, 6, 1); r('neon', x0 + 9, y, 1, 1); }
  r('neon', 1, 13, 10, 1); r('mag', 2, 15, 1, 10); r('cb', 4, 21, 6, 1);
  r('cs', 6, 29, 27, 4); r('neon', 6, 29, 27, 1); r('cb', 6, 32, 27, 1); r('mag', 30, 30, 2, 1);
  r('cb', 4, 33, 30, 2); r('mag', 6, 35, 26, 1);                                   // base + magenta underglow
  r('chrome', 7, 36, 1, 2); r('chrome', 6, 37, 2, 1); r('chrome', 30, 36, 1, 2); r('chrome', 30, 37, 2, 1);
}

// bedtime (the companion's reminder), t = ms since it started: he stretches and yawns, sits down on his bed, lies back, pulls the blanket up, eyes shut, asleep
function bedtime(o) {
  const t = o.t || 0, by = 21;
  r('cb', 0, 16, 3, 20); r('neon', 0, 16, 3, 1); r('mag', 1, 19, 1, 13); r('cb', 45, 25, 3, 11); r('neon', 45, 25, 3, 1);   // head and foot board
  r('w', 3, 31, 42, 1); r('x', 3, 32, 42, 2); r('cb', 2, 34, 44, 2); r('neon', 2, 34, 44, 1); r('mag', 5, 36, 38, 1);         // mattress, base, underglow
  r('chrome', 3, 36, 1, 3); r('chrome', 44, 36, 1, 3); r('w', 4, 27, 14, 3); r('z', 4, 30, 14, 1);                             // legs, pillow
  const cover = (x0, up) => { for (let x1 = x0; x1 < 45; x1++) { const y = (x1 < 30 ? 23 - up : x1 < 38 ? 21 : x1 < 41 ? 24 : 26); r(x1 < x0 + 2 ? 'z' : (x1 - y) % 8 ? 'cs' : 'cb', x1, y, 1, 34 - y); r(x1 < x0 + 2 ? 'w' : 'neon', x1, y); } };
  if (t < 1700) {                                                        // on his feet: arms up, a yawn
    const bx = 13, b = FOOT - 19, hy = b - 17, yawn = t > 450 && t < 1500, a = yawn ? 0 : 5; cover(41, 0);
    grid(LEGS_STAND, bx, b + 12); grid(TORSO, bx, b); grid(yawn ? openMouth(HEAD_SHUT) : HEAD, bx - 2, hy);
    arm([bx + 4, b + 3], [bx - 2, b - 3 + a], [bx - 1, b - 12 + a * 3]); arm([bx + 13, b + 3], [bx + 19, b - 3 + a], [bx + 18, b - 12 + a * 3]);
    return [bx + 8, hy + 8];
  }
  if (t < 3000) { const bx = 15, n = t > 2300 ? 1 : 0; cover(41, 0);       // sitting on the edge, getting heavy
    grid(SEAT, bx, by); grid(n ? HEAD_SHUT : HEAD, bx - 2, by - 17 + n); arm([bx + 5, by + 3], [bx + 7, by + 7], [bx + 9, by + 7]); arm([bx + 12, by + 3], [bx + 15, by + 6], [bx + 14, by + 7]); return [bx + 8, by - 9]; }
  const p = Math.max(0, Math.min(1, (t - 3400) / 900)), out = t > 4700;     // lying down, the blanket comes up, then he's gone
  headRot(0, by - 10, out ? HEAD_SHUT : HEAD); grid(LAY, 17, by); arm([21, by + 3], [24, by + 4], [27, by + 3]);
  cover(Math.round(41 - 16 * p), out && (o.now / 1100 | 0) % 2);
  return [10, by - 4];
}
// one frame of a pose -> sprite canvas. Returns head centre (for notes) and, when lying, the ball hand.
// o: {pose, n (nod 0/1), k (putting headphones on 0..1), now}
function frame(o) {
  s.clearRect(0, 0, SW, SH);
  const n = o.n, p = o.pose;
  let head = [20, 10], hand = null;
  if (p === 'couch') {
    couch(); const bx = 8, by = 21;
    tvCol = tv(o.now);
    grid(SEAT, bx, by); grid(o.mouth ? HEAD_OPEN : HEAD, bx - 2, by - 17 + n);
    arm([bx + 5, by + 3], [bx + 7, by + 7], [bx + 9, by + 6]);           // both hands on the controller
    arm([bx + 12, by + 3], [bx + 16, by + 6], [bx + 15, by + 6]);
    r('#505668', bx + 10, by + 6, 6, 2); r('#505668', bx + 9, by + 8, 2, 1); r('#505668', bx + 15, by + 8, 2, 1);
    r('#ff2e4d', bx + 14, by + 6); r('pipe', bx + 12, by + 6); r('#8a90a0', bx + 11, by + 7);   // buttons, d-pad
    head = [bx + 8, by - 9];
  } else if (p === 'bed') { head = bedtime(o);
  } else if (p === 'sleep') {                                            // asleep on his back, eyes shut, hand on his chest
    const by = FOOT - 9;
    headRot(0, by - 10, HEAD_SHUT); grid(LAY, 17, by);
    arm([21, by + 3], [24, by + 4], [27, by + 3]);
    head = [10, by - 4];
  } else if (p === 'lay') {
    const by = FOOT - 9, u = (o.now % 2600) / 2600;                       // throw / catch cycle
    headRot(0, by - 10 - n); grid(LAY, 17, by);
    const sh = [21, by + 3], up = u < .7 ? Math.min(1, u / .12) : Math.max(0, 1 - (u - .7) / .12);
    const hd = [sh[0] + Math.round(4 - 3 * up), sh[1] - Math.round(1 + 10 * up)];
    arm(sh, [sh[0] + Math.round(4 - 2 * up), sh[1] - Math.round(1 + 5 * up)], hd);
    hand = { at: [hd[0], hd[1] - 2], fly: u > .12 && u < .62 ? (u - .12) / .5 : -1 };
    head = [10, by - 4];
  } else {                                                                // standing poses
    const bx = 11, by = FOOT - 19, legs = LEGS_STAND, hy = by - 17 + n;
    if (p !== 'phone') arm([bx + 5, by + 3], [bx + 4, by + 7], [bx + 4, by + 10]);   // back arm hangs
    grid(legs, bx, by + 20 - legs.length); grid(TORSO, bx, by);
    const down = p === 'lean' && o.k >= 1;                                // leaning: head dipped, eyes down, bopping
    grid(down ? (o.mouth ? HEAD_DOWN_OPEN : HEAD_DOWN) : o.mouth ? HEAD_OPEN : HEAD, down ? bx - 1 : bx - 2, down ? hy + 1 : hy);
    if (p === 'phone') arm([bx + 5, by + 3], [bx + 1, by - 1], [bx + 4, hy + PAD[1]]);       // back hand up holding a headphone
    if (o.k < 1) {                                                        // arriving: both hands settle the headphones
      const yy = hy + PAD[1] - 1;
      arm([bx + 13, by + 3], [bx + 18, by], [bx + 16, yy]); arm([bx + 5, by + 3], [bx + 1, by], [bx + 4, yy]);
    } else if (p === 'wave') {                                            // hello: front hand up, waving
      const w = (o.now / 180 | 0) % 2;
      arm([bx + 13, by + 3], [bx + 17, by - 1], [bx + 16 + w * 2, hy + 6]);
    } else if (p === 'lean') arm([bx + 13, by + 3], [bx + 19, by + 1], [bx + 16, hy + 13]); // shoulder on the EQ, hand on his ear
    else if (p === 'soda') {
      const sip = o.now % 4000 < 900, hd = sip ? [bx + 15, hy + 15] : [bx + 15, by + 8];
      arm([bx + 13, by + 3], sip ? [bx + 19, by + 3] : [bx + 15, by + 6], hd);
      r('#eef1f4', hd[0], hd[1] - 3, 2, 3); r('can', hd[0], hd[1] - 2, 2, 1);
    } else arm([bx + 13, by + 3], [bx + 15, by + 7], [bx + 13, by + 10], false); // hand in pocket
    head = [bx + 8, hy + 8];
  }
  outline();
  if (p === 'bed' && o.t > 5000) for (let i = 0; i < 3; i++) { const u = ((o.t - 5000) / 2600 + i / 3) % 1; if (o.t - 5000 > i * 860) { s.globalAlpha = Math.min(1, 3 * (1 - u)); Z_G.forEach((row, j) => { for (let k = 0; k < 3; k++) if (row[k] === '#') r('#9fdcff', 17 + Math.round(u * 9) + k, 13 - Math.round(u * 13) + j); }); s.globalAlpha = 1; } }   // z z z
  return { head, hand };
}

// ---- music notes ----
const GLYPH = [['..#..', '..##.', '..#.#', '..#..', '###..', '###..'],
               ['.####', '.#..#', '.#..#', '.#..#', '##.##', '##.##']];
let notes = [];
const Z_G = ['###', '..#', '.#.', '###'];
function note(px, py, S, now, g, col) { notes.push({ x: px, y: py, s: S, vx: (Math.random() - .5) * S * 6, g: g || GLYPH[Math.random() * 2 | 0],
  col: col || (Math.random() < .3 ? '#FF2E4D' : '#00F0FF'), born: now, ph: Math.random() * 6 }); }

// ---- quips: tiny speech bubble drawn above him on the wallpaper (greeting, song comments, waking up) ----
let quipText = '', quipUntil = 0, lastQuip = -1e9;
const quip = (t, ms = 5000) => { quipText = t; quipUntil = performance.now() + ms; lastQuip = performance.now(); };
// pool of lines written by the local model in the companion (time/day aware, recent work, suggestions); used now and then on teleports
let quipPool = [];
const poolLine = () => quipPool.length ? quipPool.splice(Math.random() * quipPool.length | 0, 1)[0] : null;
const pick = a => a[Math.random() * a.length | 0];
// round pixel-art shadow under his feet: stepped oval rows, darker core, faint cyan floor glow so it reads on the dark wallpaper
function footShadow(c, cx, cy, S, rx, ry) {
  for (const [kx, ky, col] of [[1.12, 1.2, 'rgba(0,240,255,.10)'], [1, 1, 'rgba(0,0,0,.5)'], [.62, .6, 'rgba(0,0,0,.4)']]) {
    const RX = rx * kx, RY = Math.max(1, ry * ky); c.fillStyle = col;
    for (let dy = -Math.floor(RY); dy <= Math.floor(RY); dy++) {
      const w = Math.round(RX * Math.sqrt(Math.max(0, 1 - (dy / (RY + .5)) ** 2)));
      if (w > 0) c.fillRect(Math.round(cx - w * S), Math.round(cy + dy * S), 2 * w * S, S);
    }
  }
}
window.footShadow = footShadow;
// chilling lines: mostly jokes, now and then a feature tip from the companion (tips carry the real chat hotkey)
const WITTY = [
  // music production
  'that mix needs less low end. trust me.', 'sidechain everything. no exceptions.', 'bounce it before fl crashes again.',
  'one more 808 slide and it\'s done. surely.', 'the master is clipping. i can feel it.', 'unsaved project at 2am? brave.',
  'mono-check your bass. i\'ll wait.', 'your hi-hats could use a little swing.', 'loop the 8 bars for 4 hours. classic.',
  'producer tag goes hard. who is it?', 'leave some headroom for the mastering, yeah?', 'reference track on. ears reset.',
  // bleach
  'bankai? nah. i\'m on standby mode.', 'all according to aizen\'s plan.', 'my zanpakuto is a usb cable.',
  'getsuga tensho! ...sorry, reflex.', 'kenpachi would just walk through this.', 'hollow mask: off. headphones: on.',
  'soul society can wait. vibes first.', 'gotta train for a bankai in 3 days.', 'urahara definitely planned this.',
  'zangetsu would hate this wallpaper.', 'i\'d use flash step but i teleport anyway.',
  // devil may cry
  'smokin\' sexy style. rank: d. for now.', 'jackpot.', 'i need more power. and a nap.', 'devils never cry. i just lag.',
  'bury the light deep within. ok, that\'s enough.', 'sss rank vibes today.', 'dante would order pizza first.',
  'vergil\'s motivation is unmatched.', 'stylish rank dropping. say something.', 'this party\'s getting crazy.',
  'nero would just punch it.', 'motivated. like vergil. but sitting.',
  // the originals
  "i'm not idle. i'm buffering.", 'professional wallpaper. unpaid.', 'just vibing at 15 fps.', 'my legs are 8 pixels. i manage.',
  'pretty sure that icon moved.', 'i could alt-tab. i choose not to.', 'cable management? never heard of her.', 'reboot me gently.',
  "i'd stretch, but i'm one sprite.", 'this jacket is load-bearing.', 'the taskbar and i have beef.', "i've read your desktop icons. no comment.",
  "i'm 90% headphones, 10% attitude.", 'shh. the recycle bin is sleeping.', 'still faster than windows update.',
  "i don't have a pulse. i have a refresh rate.", 'low poly, high spirits.', 'i peaked at 640x480.', 'that fan noise is a vibe.',
  'error 404: worries not found.', 'mouse cursor, my old rival.', 'small sprite. big dreams.', 'you look productive. suspicious.',
  'the wallpaper is my studio apartment.', 'rent here is zero. 10/10.', 'stand back. i might teleport.', "i saw that typo. i won't tell.",
  'tabs open: too many. i respect it.', "i don't do mornings. i do frames.",
  // cyberpunk / him
  'night city never sleeps. neither do i.', 'no chrome, just headphones.', 'jacked in since boot.', 'my ram is 90% vibes.',
  'pretty sure the corps are watching that tab.', 'netrunning is just alt-tab with extra steps.', 'standing here at 15 fps. iconic.',
  'tiny sprite, big aura.', 'running on caffeine and refresh rate.', 'if i glitch, that\'s a feature.',
  'xxtremegoku. the double x is silent.', 'xxtremegoku: est. xbox live lobby era.',
];
const WITTY_CP = [
  'preem view from down here, choom.', 'eddies? never heard of em.', "don't flatline on me.", 'nova tunes in this sector.',
  "i'd jack in, but i'm already in.", 'gonks everywhere. not you though.', 'got any spare ram?', 'wake up, samurai. we got a beat to finish.',
  'quiet night. too quiet.', "no gigs yet. i'm on standby.", 'chrome looks clean today.', "if it gets hot, we delta. simple.",
  'that tab? corpo energy. close it.', "afterlife's got nothin' on this desktop.", "¿qué pasa, mano?", 'scanning... nah, all clear.',
  "runnin' on synth-caff and spite.", 'netrunner hours, huh.', 'keep your ICE up.', "you're a gato, you know that?",
  "this beat's preem. who's the producer?", "trauma team ain't comin' for a crashed plugin.", 'every legend starts small. like me.', 'stay frosty.',
];
// not every line is a joke: plain, easy-going ones in between
const CALM = ['nice and quiet today.', 'good session so far.', "i'm here if you need me.", 'just keeping you company.',
  'take a break when you can.', 'the city looks good tonight.', 'nothing much. just hanging.', 'listening along.',
  'all systems normal.', 'steady pace. i like it.', 'stretch your legs at some point.', 'decent day for it.'];
let chillStyle = 'neutral', tips = [], recent = [];
function chillLine() {
  const r = Math.random();
  if (r < .15 && tips.length) return pick(tips);
  if (r < .35 && quipPool.length) return poolLine();
  if (r < .6) return pick(CALM);
  const all = chillStyle === 'cyberpunk' ? WITTY.concat(WITTY_CP) : WITTY;
  let l; do l = pick(all); while (recent.includes(l));
  recent.push(l); if (recent.length > 20) recent.shift();
  return l;
}
function greeting() {                                  // local clock, so it's always the right time and day
  const d = new Date(), h = d.getHours(), day = d.toLocaleDateString('en-GB', { weekday: 'long' }).toLowerCase(), we = d.getDay() % 6 === 0;
  if (h < 5) return pick(['still up? respect.', `${day}, ${h} am. bold.`, 'night shift again?']);
  if (h < 12) return we ? pick([`${day} morning. no alarms.`, 'weekend. take it slow.', `slow ${day} start?`]) : pick([`${day} morning. let's go.`, `morning. ${day} again.`, 'morning. coffee first?']);
  if (h < 18) return we ? pick([`lazy ${day} afternoon?`, 'weekend afternoon. nice.']) : pick([`${day} afternoon. what's the job?`, 'afternoon. how we doing?']);
  return we ? pick([`${day} evening. no work, right?`, 'weekend night. systems online.']) : pick([`${day} evening. long day?`, 'evening. systems online.']);
}
let songTitle = '', songArtist = '', songNew = false;
function songLine() { const t = songTitle.length > 26 ? songTitle.slice(0, 25) + '…' : songTitle;
  return pick([`"${t}"... good pick.`, songArtist ? `oh, ${songArtist.slice(0, 22)}. nice.` : 'oh this one. nice.', 'this one slaps.',
    'turning this up in my head.', `"${t}" again? fine.`]); }

// ---- Neon Companion link (~/neon-companion): the desktop app streams his mood over localhost (SSE) and the overlay
// catches clicks where he stands, so he reports his box. While linked he stays on screen even without music.
const IN_WALL = !window.cc;                            // window.cc exists only in the companion's own page
let comp = { mood: 'idle', mouth: false, t: -1e9 }, teleportReq = false, everLinked = false, handBack = false;   // handBack: the chat just stopped drawing him on top
if (IN_WALL && !/still/.test(Q)) try { const es = new EventSource('http://127.0.0.1:8766/events');
  es.onmessage = e => { const d = JSON.parse(e.data); window.coverOn = !!d.cover; window.lyMsg?.(d); if (d.teleport) teleportReq = true;
    if (d.quips) quipPool = d.quips.slice(); if (d.tips) tips = d.tips; if (d.style) chillStyle = d.style; if (d.quip && st !== 'off' && !comp.engaged) quip(d.quip, 6500);
    if (!everLinked) { everLinked = true; quip(greeting(), 6000); }
    if (comp.copy && !d.copy) handBack = true;
    comp = { mood: d.mood || 'idle', mouth: !!d.mouth, engaged: !!d.engaged, copy: !!d.copy, t: performance.now() }; };
} catch (e) {}
if (IN_WALL && window.wallpaperRegisterMediaPropertiesListener) wallpaperRegisterMediaPropertiesListener(p => {   // WE media integration
  if (p) window.songAlbum = p.albumTitle || '';   // for the cover behind the EQ (index.html); empty for videos
  if (p && p.title && p.title !== songTitle) { songTitle = p.title; songArtist = p.artist || ''; songNew = true; window.lyAsk?.(); } });
const linked = now => now - comp.t < 4000;
const MOOD_POSE = { listen: 'phone', think: 'lay', work: 'couch' };
const wanted = () => linked(performance.now()) && MOOD_POSE[comp.mood] || null;
const WID = Math.random().toString(36).slice(2);   // this page instance (WE can run a second one, e.g. its preview)
let boxSent = '', boxSentT = 0;                        // send his box only when it changes (or every 2 s as a keepalive)
if (IN_WALL) setInterval(() => {
  const now = performance.now(), b = JSON.stringify({ id: WID, box, art: window.artBox || null, W, H, pose: shownPose, flip: cur && cur.flip });   // pose/flip: for the overlay's on-top copy
  if (!linked(now) || (b === boxSent && now - boxSentT < 2000)) return;
  boxSent = b; boxSentT = now;
  fetch('http://127.0.0.1:8766/box', { method: 'POST', body: b }).catch(() => {});
}, 300);

// ---- scenes: off the EQ he stays in the far half of the floor (horizon .. halfway to the bottom) ----
const POSES = ['lean', 'phone', 'soda', 'couch', 'lay'];
const leanSpot = (S, hz) => ({ pose: 'lean', X: W * .2 - 36 * S, feet: hz, S, flip: false });   // tilted elbow/shoulder meets the EQ
function scene(S, hz, not) {
  const pick = POSES.filter(p => p !== not), pose = wanted() || (FORCE && !not ? (FORCE === 'stand' ? 'phone' : FORCE) : pick[Math.random() * pick.length | 0]);
  if (pose === 'lean') return leanSpot(S, hz);
  const left = Math.random() < .5, lo = left ? W * .02 : W * .8, hi = left ? W * .2 - SW * S : W * .97 - SW * S;
  return { pose, X: lo + Math.random() * Math.max(0, hi - lo), feet: hz + H * (.015 + .1 * Math.random()), S,
    flip: pose === 'phone' ? Math.random() < .5 : !left };              // standing: any way; seated/lying: toward the EQ
}

// ---- clicking him teleports him (Wallpaper Engine passes desktop clicks to the page) ----
let box = null, clicked = false;
addEventListener('mousedown', e => { if (box && e.clientX >= box[0] && e.clientX <= box[2] && e.clientY >= box[1] && e.clientY <= box[3]) clicked = true; });

// ---- state ----
let st = 'off', cur = null, musicT = 0, quietT = 0, stT = 0, last = 0, bAvg = 0, lastBeat = 0, env = 0;
let bqAvg = 0, bqLast = 0;
let seenGlitch = 0, gEnd = 0, lastW = 0, lastH = 0, fKey = '', fLast = null;
// character life: a wave when you open the chat, asleep after a long quiet spell (companion running)
const SLEEP_AFTER = 6 * 60e3;
let waveUntil = 0, lastMood = 'idle', lastAct = 0, sleeping = false, shownPose = null, lastPart = 0;
function step(now, hz, draw) {
  const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
  const S0 = Math.max(2, Math.round(H / 450)), live = now - lastAudio < 1500;
  let mx = 0; for (let i = 0; i < 64; i++) mx = Math.max(mx, lvl[i]);
  const musicOn = DEMO || (live && gate > .6 && mx > .08), active = musicOn || (linked(now) && (comp.engaged || comp.copy));   // no music: he leaves, unless you're chatting with him or he's pinned on top
  musicT = active ? musicT + dt : Math.max(0, musicT - dt * 2);      // short gaps between songs don't reset it
  // the companion's app window nods along: real beats only (bass is ~.03-.06 on real audio, so judge it against its own average) (runs before any early return, whatever he's doing here)
  const bq = (lvl[0] + lvl[1] + lvl[2] + lvl[3]) / 4; bqAvg += (bq - bqAvg) * .05;
  if (musicOn && IN_WALL && linked(now) && bq > bqAvg * 1.3 && bq > .015 && now - bqLast > 280) { bqLast = now; fetch('http://127.0.0.1:8766/beat', { method: 'POST' }).catch(() => {}); }
  quietT = active ? 0 : quietT + dt;
  if (cur && (W !== lastW || H !== lastH)) {                        // resized: keep him on the same spot of the floor
    if (cur.pose === 'lean') cur = leanSpot(S0, hz);
    else { cur.X *= W / lastW; cur.feet = hz + (cur.feet - lastH * .62) * H / lastH; cur.S = S0; }
  }
  lastW = W; lastH = H;
  if (st === 'off') {                                               // glitch in
    box = null;
    if (musicT < (linked(now) && comp.engaged ? .3 : linked(now) ? 2.5 : NEED)) return;   // chat open: right away; music: give it a couple of seconds
    cur = (FORCE && FORCE !== 'lean') || wanted() ? scene(S0, hz) : leanSpot(S0, hz);
    st = cur.pose === 'lean' ? 'phones' : 'jam'; stT = 0; gEnd = now + 350;
  }
  if (st !== 'blink' && quietT > QUIET) { st = 'blink'; gEnd = now + 350; }   // glitch out
  stT += dt;
  const fresh = typeof glitchUntil !== 'undefined' && glitchUntil !== seenGlitch && now < glitchUntil;
  if (fresh) seenGlitch = glitchUntil;
  // life: hello wave, sleep / wake
  if (linked(now) && comp.mood === 'listen' && lastMood === 'idle') waveUntil = now + 1500;
  lastMood = linked(now) ? comp.mood : 'idle';
  if (!lastAct || musicOn || comp.engaged || clicked || teleportReq) lastAct = now;
  const sleepy = linked(now) && now - lastAct > SLEEP_AFTER;
  if (sleeping && !sleepy) quip(pick(["huh? i'm up.", "wasn't sleeping.", 'five more minutes...']), 3500);
  sleeping = sleepy;
  const op = now < waveUntil ? 'wave' : sleeping ? 'sleep' : null;   // shown on the spot, no teleport
  if (songNew && st === 'jam' && !comp.engaged && !sleeping) {    // linked: the local model writes a line about the actual song; else a canned one
    songNew = false;
    if (linked(now)) fetch('http://127.0.0.1:8766/song', { method: 'POST', body: JSON.stringify({ title: songTitle, artist: songArtist }) }).catch(() => {});
    else if (Math.random() < .4) quip(songLine(), 5000);
  }
  const want = wanted(), still = (linked(now) && (comp.engaged || comp.copy)) || !!op;   // frozen while the chat is open or he's dragged/locked on top, and during life poses
  if (still && want && cur.pose !== want && st !== 'blink') { cur = { ...cur, pose: want }; st = 'jam'; stT = 0; gEnd = now + 300; }
  else if (!still && (fresh || clicked || teleportReq || (want && cur.pose !== want)) && st !== 'blink') {                       // teleport on every full-screen glitch, or a click
    cur = scene(S0, hz, cur.pose); st = 'jam'; stT = 0; gEnd = (fresh ? glitchUntil : now) + 300;
    if (!want && now - lastQuip > 50e3 && Math.random() < .55) quip(chillLine(), 6000);   // now and then a line as he lands
  }
  clicked = false; teleportReq = false;
  if (handBack) { gEnd = Math.max(gEnd, now + 300); handBack = false; }   // the chat handed him back: he glitches in where he stands (it no longer glitches out first)
  // beat: low bins jump above their running average; a steady pulse keeps him nodding on bass-light music
  const bass = (lvl[0] + lvl[1] + lvl[2] + lvl[3]) / 4; bAvg += (bass - bAvg) * .05;
  let hit = false;
  if ((bass > bAvg * 1.25 && bass > .3 && now - lastBeat > 280) || now - lastBeat > (DEMO ? 500 : 1200)) { lastBeat = now; env = 1; hit = true; }
  env = Math.max(0, env - dt * 5);
  if (st === 'blink' && now > gEnd) { st = 'off'; musicT = 0; notes = []; box = null; return; }
  const k = st === 'phones' ? Math.min(1, stT / 1.2) : 1;
  if (st === 'phones' && stT > 1.4) { st = 'jam'; stT = 0; }
  // rebuild the sprite only when something visible changed (he is on screen all the time while linked)
  const pose = op || cur.pose; shownPose = pose;
  const fo = { pose, n: st === 'jam' && env > .5 && !op ? 1 : 0, k, now, mouth: linked(now) && comp.mouth };
  const tick = pose === 'couch' ? now / 150 | 0 : pose === 'lay' ? now / 40 | 0 : pose === 'soda' ? +(now % 4000 < 900) : pose === 'wave' ? now / 180 | 0 : 0;
  const key = [fo.pose, fo.n, Math.round(k * 10), fo.mouth, tick].join();
  const fresh2 = key !== fKey; if (fresh2) { fKey = key; fLast = frame(fo); }
  const f = fLast, S = cur.S;
  const X = Math.round(cur.X), Y = Math.round(cur.feet - (FOOT + 1) * S);
  const mir = v => cur.flip ? SW - v : v;
  if (op === 'sleep' && now - lastPart > 1400) { lastPart = now; note(X + mir(f.head[0] + 4) * S, Y + (f.head[1] - 8) * S, S, now, Z_G, '#9fdcff'); }
  if (st === 'jam' && hit && musicOn && !op && Math.random() < .7) note(X + (mir(f.head[0]) + (Math.random() < .5 ? -10 : 7)) * S, Y + (f.head[1] - 10) * S, S, now);

  notes = notes.filter(o => now - o.born < 2200);
  for (const o of notes) { o.y -= o.s * 18 * dt; o.x += o.vx * dt; }
  if (!draw) return;
  // draw: ground shadow, rim light (offset cyan silhouette), sprite; glitching = red/cyan split, torn rows, flicker
  box = [X, Y, X + SW * S, Y + SH * S];
  if (linked(now) && comp.copy) return;        // the companion is drawing him on top of the apps: don't show two of him
  const L = st === 'jam' && pose === 'lean' ? Math.min(9, Math.round(stT * 18)) : 0;   // body tilts into the EQ (art px at the head)
  const g = /glitch/.test(Q) || st === 'blink' || now < gEnd || (typeof glitchUntil !== 'undefined' && now < glitchUntil);
  x.save(); x.imageSmoothingEnabled = false;
  if (!g) { const wide = pose === 'lay' || pose === 'couch' || pose === 'sleep';
    footShadow(x, X + mir(wide ? 22 : 21) * S, Y + (FOOT + 1) * S, S, wide ? 17 : 11, wide ? 2 : 3); }
  if (fresh2) for (const [ck, col] of [[tx, '#00F0FF'], [rx, '#FF2E4D']]) {
    ck.clearRect(0, 0, SW, SH); ck.globalCompositeOperation = 'source-over'; ck.drawImage(sc, 0, 0);
    ck.globalCompositeOperation = 'source-in'; ck.fillStyle = col; ck.fillRect(0, 0, SW, SH);
  }
  if (cur.flip) { x.translate(X * 2 + SW * S, 0); x.scale(-1, 1); }
  const tear = g ? Array.from({ length: SH }, () => Math.random() < .25 ? Math.round(Math.random() * 8 - 4) : 0) : null;
  const blit = (img, bx) => { for (let y = 0; y < SH; y++) x.drawImage(img, 0, y, SW, 1,
    bx + (Math.round(L * (FOOT - y) / FOOT) + (tear ? tear[y] : 0)) * S, Y + y * S, SW * S, S); };   // row shear = lean, + tears
  if (g) { x.globalAlpha = .75; blit(rc, X - 3 * S); blit(tc, X + 3 * S); if (Math.random() < .7) { x.globalAlpha = 1; blit(sc, X); } }
  else { x.globalAlpha = .4; blit(tc, X - S); x.globalAlpha = 1; blit(sc, X); }
  if (pose === 'couch' && !g && tvCol) {                         // TV light spilling onto him
    const gx = X + 37 * S, gy = Y + 29 * S, gr = x.createRadialGradient(gx, gy, 0, gx, gy, 30 * S);
    gr.addColorStop(0, tvCol + '55'); gr.addColorStop(1, tvCol + '00');
    x.globalCompositeOperation = 'lighter'; x.fillStyle = gr; x.fillRect(gx - 30 * S, gy - 30 * S, 60 * S, 60 * S);
    x.globalCompositeOperation = 'source-over';
  }
  if (f.hand && !g) {                                               // the ball: rides in his hand, flies up and drops back
    const u = f.hand.fly, bx = X + f.hand.at[0] * S, by = Y + Math.round(f.hand.at[1] - (u < 0 ? 0 : 26 * 4 * u * (1 - u))) * S;
    x.fillStyle = PAL.o; x.fillRect(bx - S, by - S, 4 * S, 4 * S); x.fillStyle = '#FF2E4D'; x.fillRect(bx, by, 2 * S, 2 * S);
    x.fillStyle = '#ffffff'; x.fillRect(bx, by, S, S);
  }
  x.restore();
  for (const o of notes) {
    const a = (now - o.born) / 2200, ny = Math.round(o.y), nx = Math.round(o.x + Math.sin(now / 300 + o.ph) * o.s * 2);
    x.globalAlpha = Math.min(1, (1 - a) * 1.6); x.fillStyle = o.col;
    o.g.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] === '#') x.fillRect(nx + i * o.s, ny + j * o.s, o.s, o.s); });
  }
  x.globalAlpha = 1;
  if (quipText && now < quipUntil && !comp.engaged) {               // quip bubble above his head (hidden while the chat bubble is open)
    x.font = '12px Consolas, monospace'; const tw = x.measureText(quipText).width + 14;
    const qx = Math.round(Math.max(4, Math.min(W - tw - 4, X + mir(f.head[0]) * S - tw / 2))), qy = Math.round(Y + (f.head[1] - 16) * S - 22);
    x.globalAlpha = Math.min(1, (quipUntil - now) / 400);
    x.fillStyle = 'rgba(6,18,46,.85)'; x.fillRect(qx, qy, tw, 20); x.strokeStyle = 'rgba(0,240,255,.6)'; x.strokeRect(qx + .5, qy + .5, tw - 1, 19);
    x.fillStyle = '#cfefff'; x.fillText(quipText, qx + 7, qy + 14); x.globalAlpha = 1;
  }
}
// ?demo&at=N: fast-forward N seconds at 30 fps first (headless screenshots only render a few frames)
let simmed = false;
window.walkman = function (now, hz) {
  if (AT) { if (!simmed) { simmed = true; for (let t = 0; t < AT * 1000; t += 33) step(t, hz, false); } now += AT * 1000; }
  step(now, hz, true);
};
window.walkmanFrame = (o) => (sc.info = frame(o), sc);   // used by the companion overlay; .info = { head, hand } (the ball)
})();
