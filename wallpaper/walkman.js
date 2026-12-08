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
  can:'#d8202f', cb:'#12152a', cs:'#262d4f', neon:'#2bd4e6', mag:'#ff2e88', chrome:'#a8b3c4'};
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
function headRot(ox, oy) {                             // HEAD turned 90° (face up) for lying down
  HEAD.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch !== '.') r(ch, ox + j, oy + 19 - i); } });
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

// one frame of a pose -> sprite canvas. Returns head centre (for notes) and, when lying, the ball hand.
// o: {pose, n (nod 0/1), k (putting headphones on 0..1), now}
function frame(o) {
  s.clearRect(0, 0, SW, SH);
  const n = o.n, p = o.pose;
  let head = [20, 10], hand = null;
  if (p === 'couch') {
    couch(); const bx = 8, by = 21;
    tvCol = tv(o.now);
    grid(SEAT, bx, by); grid(HEAD, bx - 2, by - 17 + n);
    arm([bx + 5, by + 3], [bx + 7, by + 7], [bx + 9, by + 6]);           // both hands on the controller
    arm([bx + 12, by + 3], [bx + 16, by + 6], [bx + 15, by + 6]);
    r('#505668', bx + 10, by + 6, 6, 2); r('#505668', bx + 9, by + 8, 2, 1); r('#505668', bx + 15, by + 8, 2, 1);
    r('#ff2e4d', bx + 14, by + 6); r('pipe', bx + 12, by + 6); r('#8a90a0', bx + 11, by + 7);   // buttons, d-pad
    head = [bx + 8, by - 9];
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
    if (p !== 'phone') arm([bx + 5, by + 3], [bx + 4, by + 7], [bx + 4, by + 10]);          // back arm hangs
    grid(legs, bx, by + 20 - legs.length); grid(TORSO, bx, by);
    const down = p === 'lean' && o.k >= 1;                                // leaning: head dipped, eyes down, bopping
    grid(down ? HEAD_DOWN : HEAD, down ? bx - 1 : bx - 2, down ? hy + 1 : hy);
    if (p === 'phone') arm([bx + 5, by + 3], [bx + 1, by - 1], [bx + 4, hy + PAD[1]]);       // back hand up holding a headphone
    if (o.k < 1) {                                                        // arriving: both hands settle the headphones
      const yy = hy + PAD[1] - 1;
      arm([bx + 13, by + 3], [bx + 18, by], [bx + 16, yy]); arm([bx + 5, by + 3], [bx + 1, by], [bx + 4, yy]);
    } else if (p === 'lean') arm([bx + 13, by + 3], [bx + 19, by + 1], [bx + 16, hy + 13]); // shoulder on the EQ, hand on his ear
    else if (p === 'soda') {
      const sip = o.now % 4000 < 900, hd = sip ? [bx + 15, hy + 15] : [bx + 15, by + 8];
      arm([bx + 13, by + 3], sip ? [bx + 19, by + 3] : [bx + 15, by + 6], hd);
      r('#eef1f4', hd[0], hd[1] - 3, 2, 3); r('can', hd[0], hd[1] - 2, 2, 1);
    } else arm([bx + 13, by + 3], [bx + 15, by + 7], [bx + 13, by + 10], false); // hand in pocket
    head = [bx + 8, hy + 8];
  }
  outline();
  return { head, hand };
}

// ---- music notes ----
const GLYPH = [['..#..', '..##.', '..#.#', '..#..', '###..', '###..'],
               ['.####', '.#..#', '.#..#', '.#..#', '##.##', '##.##']];
let notes = [];
function note(px, py, S, now) { notes.push({ x: px, y: py, s: S, vx: (Math.random() - .5) * S * 6, g: GLYPH[Math.random() * 2 | 0],
  col: Math.random() < .3 ? '#FF2E4D' : '#00F0FF', born: now, ph: Math.random() * 6 }); }

// ---- scenes: off the EQ he stays in the far half of the floor (horizon .. halfway to the bottom) ----
const POSES = ['lean', 'phone', 'soda', 'couch', 'lay'];
const leanSpot = (S, hz) => ({ pose: 'lean', X: W * .2 - 36 * S, feet: hz, S, flip: false });   // tilted elbow/shoulder meets the EQ
function scene(S, hz, not) {
  const pick = POSES.filter(p => p !== not), pose = FORCE && !not ? (FORCE === 'stand' ? 'phone' : FORCE) : pick[Math.random() * pick.length | 0];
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
let seenGlitch = 0, gEnd = 0, lastW = 0, lastH = 0;
function step(now, hz, draw) {
  const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
  const S0 = Math.max(2, Math.round(H / 450)), live = now - lastAudio < 1500;
  let mx = 0; for (let i = 0; i < 64; i++) mx = Math.max(mx, lvl[i]);
  const active = DEMO || (live && gate > .6 && mx > .08);
  musicT = active ? musicT + dt : Math.max(0, musicT - dt * 2);      // short gaps between songs don't reset it
  quietT = active ? 0 : quietT + dt;
  if (cur && (W !== lastW || H !== lastH)) {                        // resized: keep him on the same spot of the floor
    if (cur.pose === 'lean') cur = leanSpot(S0, hz);
    else { cur.X *= W / lastW; cur.feet = hz + (cur.feet - lastH * .62) * H / lastH; cur.S = S0; }
  }
  lastW = W; lastH = H;
  if (st === 'off') {                                               // glitch in
    box = null;
    if (musicT < NEED) return;
    cur = FORCE && FORCE !== 'lean' ? scene(S0, hz) : leanSpot(S0, hz);
    st = cur.pose === 'lean' ? 'phones' : 'jam'; stT = 0; gEnd = now + 350;
  }
  if (st !== 'blink' && quietT > QUIET) { st = 'blink'; gEnd = now + 350; }   // glitch out
  stT += dt;
  const fresh = typeof glitchUntil !== 'undefined' && glitchUntil !== seenGlitch && now < glitchUntil;
  if (fresh) seenGlitch = glitchUntil;
  if ((fresh || clicked) && st !== 'blink') {                       // teleport on every full-screen glitch, or a click
    cur = scene(S0, hz, cur.pose); st = 'jam'; stT = 0; gEnd = (fresh ? glitchUntil : now) + 300;
  }
  clicked = false;
  // beat: low bins jump above their running average; a steady pulse keeps him nodding on bass-light music
  const bass = (lvl[0] + lvl[1] + lvl[2] + lvl[3]) / 4; bAvg += (bass - bAvg) * .05;
  let hit = false;
  if ((bass > bAvg * 1.25 && bass > .3 && now - lastBeat > 280) || now - lastBeat > (DEMO ? 500 : 1200)) { lastBeat = now; env = 1; hit = true; }
  env = Math.max(0, env - dt * 5);
  if (st === 'blink' && now > gEnd) { st = 'off'; musicT = 0; notes = []; box = null; return; }
  const k = st === 'phones' ? Math.min(1, stT / 1.2) : 1;
  if (st === 'phones' && stT > 1.4) { st = 'jam'; stT = 0; }
  const f = frame({ pose: cur.pose, n: st === 'jam' && env > .5 ? 1 : 0, k, now }), S = cur.S;
  const X = Math.round(cur.X), Y = Math.round(cur.feet - (FOOT + 1) * S);
  const mir = v => cur.flip ? SW - v : v;
  if (st === 'jam' && hit && Math.random() < .7) note(X + (mir(f.head[0]) + (Math.random() < .5 ? -10 : 7)) * S, Y + (f.head[1] - 10) * S, S, now);

  notes = notes.filter(o => now - o.born < 2200);
  for (const o of notes) { o.y -= o.s * 18 * dt; o.x += o.vx * dt; }
  if (!draw) return;
  // draw: ground shadow, rim light (offset cyan silhouette), sprite; glitching = red/cyan split, torn rows, flicker
  box = [X, Y, X + SW * S, Y + SH * S];
  const L = st === 'jam' && cur.pose === 'lean' ? Math.min(9, Math.round(stT * 18)) : 0;   // body tilts into the EQ (art px at the head)
  const g = /glitch/.test(Q) || st === 'blink' || now < gEnd || (typeof glitchUntil !== 'undefined' && now < glitchUntil);
  x.save(); x.imageSmoothingEnabled = false;
  if (!g) { const wide = cur.pose === 'lay' || cur.pose === 'couch'; x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath();
    x.ellipse(X + mir(wide ? 22 : 21) * S, Y + (FOOT + 1) * S, (wide ? 16 : 8) * S, 1.5 * S, 0, 0, 7); x.fill(); }
  for (const [ck, col] of [[tx, '#00F0FF'], [rx, '#FF2E4D']]) {
    ck.clearRect(0, 0, SW, SH); ck.globalCompositeOperation = 'source-over'; ck.drawImage(sc, 0, 0);
    ck.globalCompositeOperation = 'source-in'; ck.fillStyle = col; ck.fillRect(0, 0, SW, SH);
  }
  if (cur.flip) { x.translate(X * 2 + SW * S, 0); x.scale(-1, 1); }
  const tear = g ? Array.from({ length: SH }, () => Math.random() < .25 ? Math.round(Math.random() * 8 - 4) : 0) : null;
  const blit = (img, bx) => { for (let y = 0; y < SH; y++) x.drawImage(img, 0, y, SW, 1,
    bx + (Math.round(L * (FOOT - y) / FOOT) + (tear ? tear[y] : 0)) * S, Y + y * S, SW * S, S); };   // row shear = lean, + tears
  if (g) { x.globalAlpha = .75; blit(rc, X - 3 * S); blit(tc, X + 3 * S); if (Math.random() < .7) { x.globalAlpha = 1; blit(sc, X); } }
  else { x.globalAlpha = .4; blit(tc, X - S); x.globalAlpha = 1; blit(sc, X); }
  if (cur.pose === 'couch' && !g && tvCol) {                         // TV light spilling onto him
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
}
// ?demo&at=N: fast-forward N seconds at 30 fps first (headless screenshots only render a few frames)
let simmed = false;
window.walkman = function (now, hz) {
  if (AT) { if (!simmed) { simmed = true; for (let t = 0; t < AT * 1000; t += 33) step(t, hz, false); } now += AT * 1000; }
  step(now, hz, true);
};
window.walkmanFrame = (o) => (frame(o), sc);           // used by the sprite preview page
})();
