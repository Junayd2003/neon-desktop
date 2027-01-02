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
const LEGS_KNEEL = [                                   // one knee on the floor, putting something down
  "....onNNnnnNNNno......",
  "...onNNnooonNNNno.....",
  "...onNNno..oonNNno....",
  "..oBLnnnoo..oBLLBo....",
  "..oBBBoonnnooBBBBBo...",
  "..ouuuo.ooo.ouuuuuuo.."];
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
// weightless ("Float in space" in the companion's menu). o.act: drift (arms and legs trailing), swim (long strokes), tumble (curled up), rest (hands behind his head), wave, sleep. The page turns and moves him
function leg(hip, knee, foot) { limb(hip, knee, 4, 'n'); limb(knee, foot, 3, 'n'); limb([hip[0] + 2, hip[1]], [knee[0] + 2, knee[1]], 1, 'N'); const [a, b] = foot; r('B', a - 1, b, 5, 3); r('L', a, b, 2, 1); r('b', a - 1, b + 2, 5, 1); }
// looking at his watch: the front arm comes up across him, o.w = how far (0 hanging .. 1 up)
function watchArm(sh, o) {
  const w = o.w ?? 1, m = (a, b) => Math.round(a + (b - a) * w), el = [sh[0] + m(2, 5), sh[1] + m(4, 4)], hd = [sh[0] + m(1, 1), sh[1] + m(8, -1)];
  arm(sh, el, hd); const x0 = m(hd[0], hd[0] + 2), y0 = m(hd[1] - 2, hd[1] + 1); r('q', x0 - 1, y0 - 1, 4, 4); r('neon', x0, y0, 2, 2); if (w > .9) r('#ffffff', x0 + (o.now / 400 | 0) % 2, y0 + (o.now / 800 | 0) % 2);
}
function weightless(o) {
  const t = o.now / 1000, a = o.act || 'drift', bx = 11, by = 17, w = Math.sin(t * 1.3), v = Math.sin(t * 1.3 + 1.1), I = Math.round, sh = [bx + 5, by + 3], sf = [bx + 13, by + 3], shut = a === 'sleep' || a === 'rest' && t % 9 < 5, face = shut ? HEAD_SHUT : a === 'watch' && (o.w ?? 1) > .5 ? HEAD_DOWN : o.mouth ? HEAD_OPEN : HEAD;
  const c = (t * .55) % 1, pull = a === 'swim' ? c < .35 ? c / .35 : 1 - (c - .35) / .65 : 0, kick = a === 'swim' ? Math.sin(c * 6.283) : 0;   // a stroke: a quick pull, a long glide back
  if (a === 'tumble') { arm(sh, [bx + 8, by + 8], [bx + 14, by + 11], false); leg([bx + 6, by + 11], [bx + 12, by + 9], [bx + 11, by + 16]); grid(TORSO, bx, by); leg([bx + 9, by + 11], [bx + 16, by + 8], [bx + 15, by + 15]); grid(face, bx, by - 15); arm(sf, [bx + 18, by + 6], [bx + 17, by + 11]); return [bx + 9, by - 6]; }
  if (a === 'swim') { arm(sh, [bx + 1 - I(pull * 3), by - 2 + I(pull * 7)], [bx + 2 - I(pull * 6), by - 9 + I(pull * 18)]); leg([bx + 5, by + 12], [bx + 4 - I(kick * 2), by + 15], [bx + 4 - I(kick * 3), by + 19]); leg([bx + 9, by + 12], [bx + 10 + I(kick * 2), by + 15], [bx + 11 + I(kick * 3), by + 19]); }
  else if (a === 'rest' || a === 'sleep') { arm(sh, [bx - 1, by - 2], [bx + 2, by - 6]); leg([bx + 5, by + 12], [bx + 6, by + 15], [bx + 8, by + 19]); leg([bx + 9, by + 12], [bx + 13, by + 14 + I(w * .6)], [bx + 9, by + 17]); arm(sf, [bx + 20, by - 2], [bx + 17, by - 6]); }
  else { arm(sh, [bx + I(w), by + 2 + I(v)], [bx - 4 + I(w), by - I(v * 2)]); leg([bx + 5, by + 12], [bx + 3 + I(v), by + 15], [bx - 1 + I(v * 2), by + 17]); leg([bx + 9, by + 12], [bx + 12, by + 14 + I(w)], [bx + 12 - I(w * 2), by + 19]); }
  grid(TORSO, bx, by); grid(face, bx - 2, by - 17 + (o.n || 0));
  if (a === 'swim') arm(sf, [bx + 18 + I(pull * 2), by - 2 + I(pull * 7)], [bx + 17 + I(pull * 5), by - 9 + I(pull * 18)]);
  else if (a === 'wave') arm(sf, [bx + 18, by - 1], [bx + 17 + (o.now / 180 | 0) % 2 * 2, by - 9]);
  else if (a === 'watch') watchArm(sf, o);
  else if (a === 'drift') arm(sf, [bx + 18, by + 3 - I(w)], [bx + 23, by + 1 + I(w * 2)]);
  return [bx + 8, by - 9];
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
  } else if (p === 'float') { head = weightless(o);
  } else if (p === 'bed') { head = bedtime(o);
  } else if (p === 'sleep') {                                            // asleep on his back, eyes shut, hand on his chest
    const by = FOOT - 9;
    headRot(0, by - 10, HEAD_SHUT); grid(LAY, 17, by);
    arm([21, by + 3], [24, by + 4], [27, by + 3]);
    head = [10, by - 4];
  } else if (p === 'kneel') {                                            // o.t: 0 = hand on the floor .. 1 = about to stand
    const bx = 11, by = FOOT - 17, up = Math.round((o.t || 0) * 4);
    arm([bx + 5, by + 3], [bx + 4, by + 7], [bx + 6, by + 10]); grid(LEGS_KNEEL, bx, by + 12); grid(TORSO, bx, by); grid(HEAD_DOWN, bx, by - 16);
    arm([bx + 13, by + 4], [bx + 19, by + 7 - up], [bx + 22, by + 13 - up * 2]);
    head = [bx + 10, by - 7]; hand = null;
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
    const down = p === 'lean' && o.k >= 1 || p === 'watch' && (o.w ?? 1) > .5;                                // leaning: head dipped, eyes down, bopping
    grid(down ? (o.mouth ? HEAD_DOWN_OPEN : HEAD_DOWN) : o.mouth ? HEAD_OPEN : HEAD, down ? bx - 1 : bx - 2, down ? hy + 1 : hy);
    if (p === 'phone') arm([bx + 5, by + 3], [bx + 1, by - 1], [bx + 4, hy + PAD[1]]);       // back hand up holding a headphone
    if (o.k < 1) {                                                        // arriving: both hands settle the headphones
      const yy = hy + PAD[1] - 1;
      arm([bx + 13, by + 3], [bx + 18, by], [bx + 16, yy]); arm([bx + 5, by + 3], [bx + 1, by], [bx + 4, yy]);
    } else if (p === 'watch') watchArm([bx + 13, by + 3], o);
    else if (p === 'wave') {                                            // hello: front hand up, waving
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

// ---- the ice block: thrown about, then the chat is opened = he freezes, slides until the ice has lost its speed, and breaks out. Drawn on a coarse grid in steps of 70 ms, like stop motion
// e = ms since he froze. Both the wallpaper and the chat's copy of him draw it from the same clock, so he can change hands in the middle
const ICE = { slide: 850, crack: 2450, burst: 2900, end: 3530 }, IB = 46, IC = 104, ik = document.createElement('canvas'), ix = ik.getContext('2d'), ip = document.createElement('canvas'), iy = ip.getContext('2d'); ik.width = ik.height = ip.width = ip.height = IC;
const rnd = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
const SHARD = Array.from({ length: 20 }, (_, i) => [(i % 5 + .2 + .6 * rnd(i, 1)) * IB / 5, ((i / 5 | 0) + .2 + .6 * rnd(i, 2)) * IB / 4]);
let icePix = null, iceKey = '', iceHim = null;
function iceBlock() {                                    // every pixel of the block: colour, and which shard it goes with
  const id = (a, b) => { let m = 1e9, k = 0; SHARD.forEach(([p, q], i) => { const d = (a - p) ** 2 + (b - q) ** 2; if (d < m) { m = d; k = i; } }); return k; }, out = [];
  for (let b = 0; b < IB; b++) for (let a = 0; a < IB; a++) { const u = Math.min(a, IB - 1 - a), v = Math.min(b, IB - 1 - b); if (u + v < 5) continue;
    const rim = u < 1 || v < 1 || u + v < 6, lit = a + b < IB, top = Math.min(a, b) < Math.min(IB - 1 - a, IB - 1 - b), in_ = Math.min(u, v, (u + v - 5) / 1.4), band = (a - b + 60) % 34, k = id(a, b), deep = (a + b) / (2 * IB);
    const frost = in_ < 13 && rnd(a >> 1, b >> 1) * .6 + rnd(a, b) * .4 > .36 + in_ * .055, vein = Math.abs((a * 7 + b * 3 + 5 * Math.sin(b / 4)) % 61 - 30) < 1.6 && rnd(a >> 2, b >> 2) < .5;
    out.push({ a, b, k, edge: id(a + 1, b) !== k || id(a, b + 1) !== k, c: rim ? lit ? [214, 244, 255, 255] : [22, 92, 214, 255] : in_ < 4 ? top ? [124, 200, 255, 215] : [30, 122, 226, 215]   // the bevel: lit sides, dark sides
      : in_ < 5 ? top ? [226, 247, 255, 190] : [92, 176, 255, 170] : band < 5 || band === 7 ? [104, 200, 255, 120] : frost ? [170, 224, 255, 150] : rnd(a, b) < .016 ? [240, 251, 255, 220] : vein ? [170, 220, 255, 120] : [Math.round(70 - 46 * deep), Math.round(168 - 72 * deep), 255, 74 + Math.round(52 * deep)] }); }
  return out;
}
function iceDraw(c, cx, cy, S, o, e) {                  // cx, cy: his middle. o: { ang, flip }
  const q = Math.floor(e / 70), key = [q, o.ang, o.flip, o.at].join(); c.imageSmoothingEnabled = false;
  if (key !== iceKey) { iceKey = key; icePix ||= iceBlock(); ix.clearRect(0, 0, IC, IC); const M = (IC - IB) / 2, im = iy.createImageData(IC, IC), d = im.data, put = (x0, y0, r0, g0, b0, a0) => { if (x0 < 0 || y0 < 0 || x0 >= IC || y0 >= IC) return; const i = (y0 * IC + x0) * 4; d[i] = r0; d[i + 1] = g0; d[i + 2] = b0; d[i + 3] = a0; };
    const n = Math.floor((e - ICE.burst) / 70), cracks = e < ICE.crack ? 0 : e < ICE.crack + 210 ? 1 : 2, shake = cracks === 2 && n < 0 ? q % 2 * 2 - 1 : 0;
    if (n < 0) { if (iceHim?.at !== o.at) { frame({ pose: 'float', act: 'tumble', n: 0, k: 1, now: 0 }); const h = document.createElement('canvas'); h.width = SW; h.height = SH; h.getContext('2d').drawImage(sc, 0, 0); iceHim = { at: o.at, h }; fKey = ''; }
      ix.imageSmoothingEnabled = false; ix.save(); ix.translate(IC / 2 + shake, IC / 2); if (o.flip) ix.scale(-1, 1); ix.rotate(o.ang); ix.drawImage(iceHim.h, -24, -20); ix.restore(); ix.globalCompositeOperation = 'source-atop'; ix.fillStyle = 'rgba(40, 140, 255, .26)'; ix.fillRect(0, 0, IC, IC); ix.globalCompositeOperation = 'source-over';
      for (const p of icePix) { if (e < 140 && rnd(p.a, p.b + 9) > .3 + e / 200) continue; const crack = p.edge && cracks && (cracks === 2 || rnd(p.k, 5) < .45); crack ? put(M + p.a + shake, M + p.b, 226, 246, 255, 245) : put(M + p.a + shake, M + p.b, ...p.c); }
      for (let i = 0; i < 3; i++) { const t = q + i * 5, j = t / 7 | 0, f = t % 7, X = M + 7 + Math.floor(rnd(j, i + 40) * (IB - 14)), Y = M + 7 + Math.floor(rnd(j, i + 60) * (IB - 14)), r = [0, 1, 2, 1, 0][f]; if (e < ICE.crack && r !== undefined) for (let d = -r; d <= r; d++) { put(X + d, Y, 255, 255, 255, 255); put(X, Y + d, 255, 255, 255, 255); } }   // glints
      for (let i = 0; i < 16; i++) { const t = (q + rnd(i, 21) * 20) % 20, X = M - 5 + rnd(i, 22) * (IB + 10) + Math.sin(t / 3 + i) * 1.5, Y = M + IB - 5 + t * .9; if (rnd(i, q >> 1) < 1 - t / 22) put(Math.round(X), Math.round(Y), 190, 228, 255, Math.round(215 - t * 9)); } }   // cold coming off it
    else { const far = [0, 5, 10, 15, 19, 22, 24, 25, 26][n] ?? 26;   // out fast, then slower, crumbling away
      for (const p of icePix) { const [u, v] = SHARD[p.k], x0 = u - IB / 2, y0 = v - IB / 2, l = Math.hypot(x0, y0) || 1, s = far * (.55 + .6 * rnd(p.k, 7)); if (n > 2 && rnd(p.a, p.b) < (n - 2) / 6.5) continue;
        const X = Math.round(M + p.a + x0 / l * s), Y = Math.round(M + p.b + y0 / l * s + n * n * .28); n === 0 ? put(X, Y, 214, 242, 255, 240) : put(X, Y, p.edge ? 206 : p.c[0], p.edge ? 238 : p.c[1], 255, Math.min(255, p.c[3] + 60)); }
      for (let i = 0; i < 22 && n < 8; i++) { const a = rnd(i, 3) * 6.283, s = 20 + far * (.7 + .8 * rnd(i, 4)); if (rnd(i, n) < .7) put(Math.round(IC / 2 + Math.cos(a) * s), Math.round(IC / 2 + Math.sin(a) * s), i % 3 ? 220 : 40, i % 3 ? 244 : 140, 255, 255); } }
    iy.putImageData(im, 0, 0); ix.drawImage(ip, 0, 0); }
  c.drawImage(ik, Math.round(cx - IC / 2 * S), Math.round(cy - IC / 2 * S), IC * S, IC * S);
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
  es.addEventListener('hand', e => window.locked || far(e.data));
  es.addEventListener('spin', e => window.NeonVis?.needle(JSON.parse(e.data)));   // where the record's needle is, while you hold it
  es.addEventListener('ice', () => { if (cur?.pose !== 'float' || st !== 'jam' || fl.ice) return; freeze(); sendBox(); });   // the chat is about to open while he flies: he freezes, and says where he'll come to rest
  es.addEventListener('zoom', e => window.locked || window.visZoom?.(+e.data)); es.onerror = () => window.visLock?.(false);
  es.onmessage = e => { const d = JSON.parse(e.data); window.coverOn = !!d.cover; window.visId = d.vis || null; window.eqOn = d.eq !== false; window.visDust = d.dust; window.NeonVis?.spinAt(d.turn); if (window.tagOn !== (d.tag !== false)) { window.tagOn = d.tag !== false; try { localStorage.tag = window.tagOn ? 'on' : 'off'; } catch {} } window.lyMsg?.(d); window.visLock?.(!!d.lock); window.spArt = d.art || null; window.artPick?.(); if (d.teleport) teleportReq = true;
    if (d.quips) quipPool = d.quips.slice(); if (d.tips) tips = d.tips; if (d.style) chillStyle = d.style; if (d.quip && st !== 'off' && !comp.engaged) quip(d.quip, 6500);
    if (!everLinked) { everLinked = true; quip(greeting(), 6000); }
    if (comp.copy && !d.copy) handBack = true;
    comp = { mood: d.mood || 'idle', mouth: !!d.mouth, engaged: !!d.engaged, copy: !!d.copy, hold: d.hold || false, stay: !!d.stay, float: !!d.float, away: d.away || '', t: performance.now() }; };
} catch (e) {}
if (IN_WALL && window.wallpaperRegisterMediaPropertiesListener) wallpaperRegisterMediaPropertiesListener(p => {   // WE media integration
  if (p) window.songAlbum = p.albumTitle || '';   // for the cover behind the EQ (index.html); empty for videos
  if (p && p.title && p.title !== songTitle) { songTitle = p.title; songArtist = p.artist || ''; songNew = true; window.lyAsk?.(); fetch('http://127.0.0.1:8766/vis', { method: 'POST', body: JSON.stringify({ song: p.title.slice(0, 90) }) }).catch(() => {}); } });
const linked = now => now - comp.t < 4000;
const away = now => comp.away === 'off' || (!!comp.away && linked(now));   // switched off in the companion (stays so when it quits), or out with the hologram
const MOOD_POSE = { listen: 'phone', think: 'lay', work: 'couch' };
const wanted = () => linked(performance.now()) && MOOD_POSE[comp.mood] || null;
const WID = Math.random().toString(36).slice(2);   // this page instance (WE can run a second one, e.g. its preview)
let boxSent = '', boxSentT = 0;                        // send his box only when it changes (or every 2 s as a keepalive)
const sendBox = () => {
  const now = performance.now(); if (!fl.ice && now - boxSentT < 290 && !(cur?.pose === 'float' && !hand && Math.hypot(fl.vx, fl.vy) > 10 * cur.S)) return;   // quicker while he moves, so he can be caught
  const b = JSON.stringify({ id: WID, box: fl.ice ? fl.ice.box : box, ice: fl.ice && { at: fl.ice.at, ang: fl.ice.ang, flip: fl.ice.flip }, art: window.artBox || null, W, H, pose: shownPose, flip: cur && cur.flip, toss: loose(), wild: cur?.pose === 'float' && (!!hand || fl.wild || Math.hypot(fl.vx, fl.vy) > 26 * cur.S) });   // wild: thrown, pushed or in your hand   // pose/flip: for the overlay's on-top copy
  if (!linked(now) || (b === boxSent && now - boxSentT < 2000)) return;
  boxSent = b; boxSentT = now;
  fetch('http://127.0.0.1:8766/box', { method: 'POST', body: b }).catch(() => {});
}; if (IN_WALL) setInterval(sendBox, 75);

// ---- scenes: off the EQ he stays in the far half of the floor (horizon .. halfway to the bottom) ----
const POSES = ['lean', 'phone', 'soda', 'couch', 'lay'];
const leanSpot = (S, hz) => ({ pose: 'lean', X: W * .2 - 36 * S, feet: hz, S, flip: false });   // tilted elbow/shoulder meets the EQ
function scene(S, hz, not) {
  if (comp.float && linked(performance.now())) return { pose: 'float', X: W * (.1 + .7 * Math.random()), feet: H * (.25 + .5 * Math.random()), S, flip: Math.random() < .5 };
  const pick = POSES.filter(p => p !== not && (p !== 'lean' || window.eqOn !== false)), pose = wanted() || (FORCE && !not ? (FORCE === 'stand' ? 'phone' : FORCE) : pick[Math.random() * pick.length | 0]);
  if (pose === 'lean') return leanSpot(S, hz);
  const left = Math.random() < .5, lo = left ? W * .02 : W * .8, hi = left ? W * .2 - SW * S : W * .97 - SW * S;
  return { pose, X: lo + Math.random() * Math.max(0, hi - lo), feet: hz + H * (.015 + .1 * Math.random()), S,
    flip: pose === 'phone' ? Math.random() < .5 : !left };              // standing: any way; seated/lying: toward the EQ
}

// ---- clicking him teleports him (Wallpaper Engine passes desktop clicks to the page) ----
let box = null, clicked = false;
// While he floats, holding the left button down drags him instead, and letting go throws him; a press that doesn't move is still a click
// The companion's mouse helper says where the button is (far: true): Wallpaper Engine leaves out presses, moves and releases. Without the companion its own events have to do
let hand = null;   // { dx, dy: where on him he's held, x, y: the mouse, x0, y0: where it went down, moved, log: [time, x, y] of the last moves, far, t: last heard of, seen: the page has said the button is down }
const loose = () => !window.locked && cur?.pose === 'float' && st === 'jam' && !comp.copy && !comp.engaged && comp.hold !== true;
const take = (x, y, far) => { hand = { dx: Math.max(0, Math.min(SW * cur.S, x - cur.X)), dy: Math.max(-SH * cur.S, Math.min(0, y - cur.feet)), x, y, x0: x, y0: y, moved: false, far, seen: false, log: [], t: performance.now() }; };
const pull = (x, y) => { const t = performance.now(), h = hand; h.t = t; if (x === h.x && y === h.y) return; h.x = x; h.y = y; h.log.push([t, x, y]); if (h.log.length > 40) h.log.shift(); if (Math.hypot(x - h.x0, y - h.y0) > 6) h.moved = true; };
const letGo = () => { const h = hand; hand = null; if (!h) return; if (!h.moved) return clicked = true; const now = performance.now(), l = h.log.filter(p => now - p[0] < 140), a = l[0], b = l[l.length - 1]; fl.vx = fl.vy = 0;   // as fast as the hand was over the last moment; held still before letting go: just put down
  if (l.length > 1 && now - b[0] < 90) { const s = Math.max(.03, (b[0] - a[0]) / 1000); fl.vx = (b[1] - a[1]) / s; fl.vy = (b[2] - a[2]) / s; }
  const v = Math.hypot(fl.vx, fl.vy), k = Math.min(1, W * 1.6 / (v || 1)); fl.vx *= k; fl.vy *= k; fl.fling = fl.wild = v > 45 * cur.S; fl.spin = Math.max(-7, Math.min(7, fl.vx / (70 * cur.S))); fl.act = 'drift'; fl.to = null; };
const far = s => { const [k, a, b] = s.split(' '), x = +a, y = +b; if (k === 'd') { if (loose()) take(x, y, true); else clicked = true; } else if (hand?.far) { pull(x, y); if (k === 'u') letGo(); } };
addEventListener('mousedown', e => { const m = cur?.pose === 'float' ? 14 : 0; if (!box || e.clientX < box[0] - m || e.clientX > box[2] + m || e.clientY < box[1] - m || e.clientY > box[3] + m) return; if (e.button || !loose() || e.target.closest?.('#vbar i')) return clicked = true;
  e.stopImmediatePropagation(); if (!hand?.far) take(e.clientX, e.clientY, false); }, true);   // not also the scene or the lyrics behind him
addEventListener('mousemove', e => { if (!hand) return; e.stopImmediatePropagation(); if (hand.far) return; if (e.buttons & 1) hand.seen = true; else if (hand.seen) return letGo(); pull(e.clientX, e.clientY); }, true);
addEventListener('mouseup', () => { if (!hand?.far) letGo(); }, true);

// ---- weightless: he glides toward one far-off spot after another, on any part of the screen, never fast and never bouncing, unless you throw him. A click gives him a push
const fl = { vx: 0, vy: 0, fling: false, wild: false, spin: 0, ang: 0, act: 'drift', until: 0, to: null }, TILT = { drift: 0, wave: 0, swim: 1.05, rest: -1.05, sleep: -1.25 };
// the ice slides on at the speed he had and loses it evenly, like friction does, and comes back off the screen's edges
const SLIP = 2.3, fold = (v, lo, hi) => { const w = Math.max(1, hi - lo), m = ((v - lo) % (2 * w) + 2 * w) % (2 * w); return lo + (m > w ? 2 * w - m : m); };
const slideAt = (i, e) => { const k = 1 - Math.max(0, 1 - e / ICE.slide) ** SLIP; return [fold(i.X0 + i.DX * k, 0, W - SW * i.S), fold(i.Y0 + i.DY * k, SH * i.S, H * .95)]; };
const freeze = () => { const S = cur.S, X0 = cur.X, Y0 = cur.feet, far = Math.min(1, 1500 / (Math.hypot(fl.vx, fl.vy) || 1)) * ICE.slide / 1000 / SLIP, go = { S, X0, Y0, DX: fl.vx * far, DY: fl.vy * far }, [X, Y] = slideAt(go, ICE.slide).map(Math.round), y = Math.round(Y - (FOOT + 1) * S);
  hand = null; fl.wild = fl.fling = false; fl.ice = { t: performance.now(), at: Date.now(), ...go, X, Y, ang: Math.round(fl.ang / .2618) * .2618 % 6.2832, flip: !!cur.flip, box: [X, y, X + SW * S, y + SH * S] }; };
function space(now, dt, S, stay, push, op) {
  if (fl.ice) { const i = fl.ice, e = now - i.t, [X, Y] = e > ICE.slide ? [i.X, i.Y] : slideAt(i, e); cur.X = X; cur.feet = Y; fl.vx = fl.vy = fl.spin = 0; fl.ang = e > ICE.burst ? 0 : i.ang; if (e > ICE.end) { fl.ice = null; fl.act = 'drift'; fl.until = now + 8000; fl.to = null; } return 'drift'; }
  const spot = () => [W * .03 + Math.random() * (W * .94 - SW * S), H * .1 + SH * S + Math.random() * (H * .82 - SH * S)], R = W - SW * S, T = SH * S, B = H * .95;
  if (hand && !loose()) hand = null; if (hand?.far && now - hand.t > 1500) letGo();   // the companion went quiet
  if (hand?.moved) {   // he hangs from your hand and swings behind it
    const k = 1 - Math.exp(-dt * 22), X = cur.X, Y = cur.feet; cur.X = Math.max(0, Math.min(R, X + (hand.x - hand.dx - X) * k)); cur.feet = Math.max(T, Math.min(B, Y + (hand.y - hand.dy - Y) * k));
    if (dt > 0) { const m = 1 - Math.exp(-dt * 14); fl.vx += ((cur.X - X) / dt - fl.vx) * m; fl.vy += ((cur.feet - Y) / dt - fl.vy) * m; }
    fl.fling = false; fl.ang = Math.atan2(Math.sin(fl.ang), Math.cos(fl.ang)); fl.ang += (Math.max(-1, Math.min(1, fl.vx / (260 * S))) - fl.ang) * (1 - Math.exp(-dt * 7)); return 'drift';
  }
  if (push || stay) fl.fling = false;
  if (fl.fling) {   // thrown: he keeps going, turns, comes softly off the edges and slows down until he floats again
    const k = Math.exp(-dt * .55); fl.vx *= k; fl.vy *= k; fl.spin *= k; cur.X += fl.vx * dt; cur.feet += fl.vy * dt; fl.ang += fl.spin * dt;
    if (cur.X < 0 || cur.X > R) { cur.X = Math.max(0, Math.min(R, cur.X)); fl.vx *= -.72; fl.spin = -fl.spin * .8 + fl.vy / (160 * S); } if (cur.feet < T || cur.feet > B) { cur.feet = Math.max(T, Math.min(B, cur.feet)); fl.vy *= -.72; fl.spin = fl.spin * .8 + fl.vx / (160 * S); }
    fl.spin = Math.max(-7, Math.min(7, fl.spin)); if (Math.hypot(fl.vx, fl.vy) > 26 * S) return 'tumble'; fl.fling = false; fl.act = 'drift'; fl.until = now + 8000; fl.to = [Math.max(0, Math.min(R, cur.X + fl.vx * 6)), Math.max(T, Math.min(B, cur.feet + fl.vy * 6))];
  }
  if (push) { const a = Math.random() * 6.283; fl.vx = Math.cos(a) * 95 * S; fl.vy = Math.sin(a) * 70 * S; fl.act = 'tumble'; fl.until = now + 5500; fl.to = spot(); }
  if (now > fl.until || !fl.to) { const r = Math.random(); fl.act = r < .42 ? 'drift' : r < .64 ? 'swim' : r < .8 ? 'tumble' : 'rest'; fl.until = now + (fl.act === 'swim' || fl.act === 'tumble' ? 6000 : 11000) + Math.random() * 5000; fl.to = spot(); }
  const act = op || fl.act, dx = fl.to[0] - cur.X, dy = fl.to[1] - cur.feet, d = Math.hypot(dx, dy) || 1, sp = stay ? 0 : (act === 'swim' ? 34 : act === 'rest' || act === 'sleep' ? 7 : 13) * S * Math.min(1, d / (50 * S)), k = 1 - Math.exp(-dt * (stay ? 5 : .7));
  fl.vx += (dx / d * sp - fl.vx) * k; fl.vy += (dy / d * sp - fl.vy) * k; cur.X = Math.max(0, Math.min(W - SW * S, cur.X + fl.vx * dt)); cur.feet = Math.max(SH * S, Math.min(H * .95, cur.feet + fl.vy * dt)); if (d < 12 * S && !stay) fl.to = spot();
  if (act !== 'tumble' && Math.abs(fl.vx) > 6 * S) cur.flip = fl.vx < 0;
  if (act === 'tumble') fl.ang += dt * .95; else { const up = Math.max(-.5, Math.min(.5, fl.vy / (40 * S))), want = act === 'swim' ? TILT.swim + up : TILT[act] + Math.sin(now / 1900) * .24; fl.ang = Math.atan2(Math.sin(fl.ang), Math.cos(fl.ang)); let e = want - fl.ang; if (e > Math.PI) e -= 6.2832; if (e < -Math.PI) e += 6.2832; fl.ang += e * (1 - Math.exp(-dt * 1.3)); }
  return act;
}

// ---- state ----
let st = 'off', cur = null, musicT = 0, quietT = 0, stT = 0, last = 0, bAvg = 0, lastBeat = 0, env = 0;
let bqAvg = 0, bqLast = 0;
const held = now => !!comp.hold && linked(now);   // main.js stage(): he doesn't move by himself; 'click' = only when you click him
let seenGlitch = 0, gEnd = 0, lastW = 0, lastH = 0, fKey = '', fLast = null;
// character life: a wave when you open the chat, asleep after a long quiet spell (companion running)
const SLEEP_AFTER = 6 * 60e3;
let waveUntil = 0, lastMood = 'idle', lastAct = 0, sleeping = false, shownPose = null, lastPart = 0;
function step(now, hz, draw) {
  const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
  const S0 = Math.max(2, Math.round(H / 450)), live = now - lastAudio < 1500;
  let mx = 0; for (let i = 0; i < 64; i++) mx = Math.max(mx, lvl[i]);
  const musicOn = DEMO || (live && gate > .6 && mx > .08), active = !away(now) && (musicOn || (linked(now) && (comp.engaged || comp.copy || comp.stay || comp.float)));   // no music: he leaves, unless you're chatting with him, he's pinned on top, or you sent him here from the hologram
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
  if (st !== 'off' && away(now) && (comp.copy || handBack)) { st = 'off'; musicT = 0; notes = []; quipText = ''; box = null; handBack = false; return; }   // he left from the chat, on top of the apps: nothing to see here
  if (st === 'off') {                                               // glitch in
    box = null;
    if (away(now) || musicT < (linked(now) && comp.engaged ? .3 : linked(now) ? 2.5 : NEED)) return;   // chat open: right away; music: give it a couple of seconds
    if (!(cur && linked(now) && comp.copy && !(cur.pose === 'lean' && window.eqOn === false))) cur = (FORCE && FORCE !== 'lean') || wanted() || window.eqOn === false ? scene(S0, hz) : leanSpot(S0, hz);
    if (comp.float && linked(now) && !comp.copy) cur = scene(S0, hz);   // the chat is open where he last stood: he comes back there, or it would jump after him
    st = cur.pose === 'lean' ? 'phones' : 'jam'; stT = 0; gEnd = now + 350;
  }
  const fall = window.eqOn === false && cur.pose === 'lean' && st !== 'blink'; if (fall) teleportReq = true;   // nothing left to lean on
  if (st !== 'blink' && (quietT > QUIET || away(now))) { quipText = ''; st = 'blink'; gEnd = now + 350; }   // glitch out
  stT += dt;
  const fresh = typeof glitchUntil !== 'undefined' && glitchUntil !== seenGlitch && now < glitchUntil;
  if (fresh) seenGlitch = glitchUntil;
  // life: hello wave, sleep / wake
  if (linked(now) && comp.mood === 'listen' && lastMood === 'idle') waveUntil = now + 1500;
  lastMood = linked(now) ? comp.mood : 'idle';
  if (!lastAct || musicOn || comp.engaged || clicked || teleportReq || hand) lastAct = now;
  const sleepy = linked(now) && now - lastAct > SLEEP_AFTER;
  if (sleeping && !sleepy) quip(pick(["huh? i'm up.", "wasn't sleeping.", 'five more minutes...']), 3500);
  sleeping = sleepy;
  const op = now < waveUntil ? 'wave' : sleeping ? 'sleep' : null;   // shown on the spot, no teleport
  if (songNew && st === 'jam' && !comp.engaged && !sleeping) {    // linked: the local model writes a line about the actual song; else a canned one
    songNew = false;
    if (linked(now)) fetch('http://127.0.0.1:8766/song', { method: 'POST', body: JSON.stringify({ title: songTitle, artist: songArtist }) }).catch(() => {});
    else if (Math.random() < .4) quip(songLine(), 5000);
  }
  const free = !!comp.float && linked(now); if (st !== 'blink' && free !== (cur.pose === 'float')) { cur = free ? { ...cur, pose: 'float' } : scene(S0, hz); if (free) { fl.vx = 0; fl.vy = -22 * S0; fl.ang = 0; fl.act = 'drift'; fl.until = now + 6000; fl.to = [cur.X, H * .45]; } st = 'jam'; stT = 0; gEnd = now + 300; }   // switched on: he lifts off from where he stands
  const want = held(now) || free ? null : wanted(), poke = held(now) && comp.hold === 'click' && (clicked || teleportReq), still = (held(now) && !fall && !poke) || (linked(now) && (comp.engaged || comp.copy)) || !!op;   // frozen while the chat is open or he's dragged/locked on top, and during life poses
  if (still && want && cur.pose !== want && st !== 'blink') { cur = { ...cur, pose: want }; st = 'jam'; stT = 0; gEnd = now + 300; }
  else if (!free && !still && ((fresh && !held(now)) || clicked || teleportReq || (want && cur.pose !== want)) && st !== 'blink') {                       // teleport on every full-screen glitch, or a click
    cur = scene(S0, hz, cur.pose); st = 'jam'; stT = 0; gEnd = (fresh ? glitchUntil : now) + 300;
    if (!want && now - lastQuip > 50e3 && Math.random() < .55) quip(chillLine(), 6000);   // now and then a line as he lands
  }
  const act = free && st !== 'blink' ? space(now, dt, cur.S, still && op !== 'sleep' || held(now), (clicked || teleportReq) && !still, op) : 'drift';
  clicked = false; teleportReq = false;
  if (handBack) { if (!held(now)) gEnd = Math.max(gEnd, now + 300); handBack = false; }   // the chat handed him back: he glitches in where he stands (it no longer glitches out first)
  // beat: low bins jump above their running average; a steady pulse keeps him nodding on bass-light music
  const bass = (lvl[0] + lvl[1] + lvl[2] + lvl[3]) / 4; bAvg += (bass - bAvg) * .05;
  let hit = false;
  if ((bass > bAvg * 1.25 && bass > .3 && now - lastBeat > 280) || now - lastBeat > (DEMO ? 500 : 1200)) { lastBeat = now; env = 1; hit = true; }
  env = Math.max(0, env - dt * 5);
  if (st === 'blink' && now > gEnd) { st = 'off'; musicT = 0; notes = []; box = null; return; }
  const k = st === 'phones' ? Math.min(1, stT / 1.2) : 1;
  if (st === 'phones' && stT > 1.4) { st = 'jam'; stT = 0; }
  // rebuild the sprite only when something visible changed (he is on screen all the time while linked)
  const pose = cur.pose === 'float' ? 'float' : op || cur.pose; shownPose = pose;
  const fo = { pose, act, n: st === 'jam' && env > .5 && !op ? 1 : 0, k, now, mouth: linked(now) && comp.mouth };
  const tick = pose === 'couch' ? now / 150 | 0 : pose === 'lay' ? now / 40 | 0 : pose === 'float' ? act + (now / 70 | 0) : pose === 'soda' ? +(now % 4000 < 900) : pose === 'wave' ? now / 180 | 0 : 0;
  const key = [fo.pose, fo.n, Math.round(k * 10), fo.mouth, tick].join();
  const fresh2 = key !== fKey; if (fresh2) { fKey = key; fLast = frame(fo); }
  let f = fLast; const S = cur.S;
  if (pose === 'float') { const [a, b] = f.head, c = Math.cos(fl.ang), s = Math.sin(fl.ang); f = { head: [24 + (a - 24) * c - (b - 20) * s, 20 + (a - 24) * s + (b - 20) * c], hand: null }; }   // where his head is once he's turned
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
  const iced = fl.ice ? now - fl.ice.t : -1; if (iced >= 0 && iced < ICE.burst) return iceDraw(x, X + 24 * S, Y + 20 * S, S, fl.ice, iced);
  const L = st === 'jam' && pose === 'lean' ? Math.min(9, Math.round(stT * 18)) : 0;   // body tilts into the EQ (art px at the head)
  const g = /glitch/.test(Q) || st === 'blink' || now < gEnd || (typeof glitchUntil !== 'undefined' && now < glitchUntil && !held(now));
  x.save(); x.imageSmoothingEnabled = false;
  if (!g && pose !== 'float') { const wide = pose === 'lay' || pose === 'couch' || pose === 'sleep';
    footShadow(x, X + mir(wide ? 22 : 21) * S, Y + (FOOT + 1) * S, S, wide ? 17 : 11, wide ? 2 : 3); }
  if (fresh2) for (const [ck, col] of [[tx, '#00F0FF'], [rx, '#FF2E4D']]) {
    ck.clearRect(0, 0, SW, SH); ck.globalCompositeOperation = 'source-over'; ck.drawImage(sc, 0, 0);
    ck.globalCompositeOperation = 'source-in'; ck.fillStyle = col; ck.fillRect(0, 0, SW, SH);
  }
  if (cur.flip) { x.translate(X * 2 + SW * S, 0); x.scale(-1, 1); }
  if (pose === 'float') { x.translate(X + 24 * S, Y + 20 * S); x.rotate(fl.ang); x.translate(-X - 24 * S, -Y - 20 * S); }
  const tear = g ? Array.from({ length: SH }, () => Math.random() < .25 ? Math.round(Math.random() * 8 - 4) : 0) : null;
  const blit = (img, bx) => { if (pose === 'float' && !tear) return x.drawImage(img, bx, Y, SW * S, SH * S); for (let y = 0; y < SH; y++) x.drawImage(img, 0, y, SW, 1,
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
  x.restore(); if (iced >= 0) iceDraw(x, X + 24 * S, Y + 20 * S, S, fl.ice, iced);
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
window.iceDraw = iceDraw; window.ICE = ICE;
window.walkmanFrame = (o) => (sc.info = frame(o), sc);   // used by the companion overlay; .info = { head, hand } (the ball)
})();
