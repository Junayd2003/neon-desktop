// Music visualisers for the wallpaper, the companion's panel, its full-screen view and the hologram. Built into ../vis.js (npm run build)
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import butterchurn from 'butterchurn';
import { ears, N } from './core.js';
import { SCENES, uniforms } from './three-scenes.js';
import { FLAT } from './flat-scenes.js';
import { hologram } from './hologram.js';
import { MILK } from 'neon:picks';                 // put in by build.mjs
import { LIST, HOLOS, CALM } from './list.js';

const canvas = (w = 2, h = 2) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const line = (data, w, h = 1) => { const t = new THREE.DataTexture(data, w, h, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; };

// what stands in for the cover while there is none: a neon record
function record() { const c = canvas(512, 512), x = c.getContext('2d'), ring = (r, s, w = 1) => { x.beginPath(); x.arc(256, 256, r, 0, 7); x.strokeStyle = s; x.lineWidth = w; x.stroke(); }; x.fillStyle = '#071838'; x.fillRect(0, 0, 512, 512); x.beginPath(); x.arc(256, 256, 226, 0, 7); x.fillStyle = '#020713'; x.fill(); for (let r = 96; r < 222; r += 6) ring(r, 'rgba(0,240,255,' + (.12 + .1 * Math.sin(r)) + ')'); ring(226, '#00f0ff', 4); x.beginPath(); x.arc(256, 256, 78, 0, 7); x.fillStyle = '#ff2e6a'; x.fill(); x.beginPath(); x.arc(256, 256, 11, 0, 7); x.fillStyle = '#020713'; x.fill(); return c; }

// a cover's two strongest colours, at full brightness: what lights the scene where the cover is dark or grey. One colour only: the second is a paler one. None at all (black and white): soft white
export function keys(im) {
  const white = [[.8, .87, 1], [1, .93, .84]], n = 32, B = 24, bin = Array.from({ length: B }, () => [0, 0, 0, 0]); let d;
  try { const x = canvas(n, n).getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n); d = x.getImageData(0, 0, n, n).data; } catch { return white; }
  for (let i = 0; i < d.length; i += 4) { const c = [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255], hi = Math.max(...c), lo = Math.min(...c), w = Math.max(0, (hi - lo) / (hi || 1) - .18) * Math.max(0, hi - .06); if (!w) continue;
    const [r, g, b] = c, q = hi - lo, h = ((hi === r ? (g - b) / q : hi === g ? 2 + (b - r) / q : 4 + (r - g) / q) + 6) % 6, k = bin[Math.floor(h / 6 * B) % B]; k[3] += w; for (let j = 0; j < 3; j++) k[j] += c[j] * w; }
  const near = i => [-1, 0, 1].map(j => bin[(i + j + B) % B]), sum = bin.map((_, i) => near(i).reduce((s, k) => s + k[3], 0)), top = ok => sum.reduce((a, v, i) => ok(i) && (a < 0 || v > sum[a]) ? i : a, -1);
  const colour = i => { const c = [0, 1, 2].map(j => (near(i).reduce((s, k) => s + k[j], 0) / sum[i]) ** 2.2), m = Math.max(...c); return c.map(v => v / m); };
  const a = top(() => true); if (sum[a] < n * n * .004) return white; const one = colour(a), b = top(i => Math.min((i - a + B) % B, (a - i + B) % B) >= 3); return [one, sum[b] > sum[a] * .15 ? colour(b) : one.map(v => v * .65 + .35)];
}

// MilkDrop: Butterchurn (MIT, github.com/jberg/butterchurn) runs the presets
function milk() {
  const c = canvas(1280, 720), v = (butterchurn.default || butterchurn).createVisualizer(null, c, { width: 1280, height: 720, pixelRatio: 1, textureRatio: 1 }); let now = null;
  return { c, size(w, h) { c.width = w; c.height = h; v.setRendererSize(w, h); }, show(id) { if (now !== id) v.loadPreset(structuredCloneish(MILK[id]), now ? 1.2 : 0); now = id; },
    step(dt, A) { v.render({ elapsedTime: dt * (CALM[now]?.[2] ?? 1), audioLevels: { timeByteArray: A.wave, timeByteArrayL: A.wave, timeByteArrayR: A.wave } }); }, end() { c.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
const structuredCloneish = p => ({ ...p, baseVals: { ...p.baseVals }, shapes: p.shapes.map(s => ({ ...s })), waves: p.waves.map(s => ({ ...s })) });   // Butterchurn writes into the preset it's given

// three.js: the 3D scenes
function three({ clear = false } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: !clear ? false : true, alpha: clear, powerPreference: 'high-performance' }), U = uniforms(), cam = new THREE.PerspectiveCamera(52, 16 / 9, .1, 400), scene = new THREE.Scene();
  const spec = new Uint8Array(N * 4), specT = line(spec, N * 4), hist = new Uint8Array(N * 128), histT = line(hist, N, 128), waveB = new Uint8Array(1024), waveT = line(waveB, 1024); U.uSpec.value = specT; U.uHist.value = histT; U.uWave.value = waveT; U.uLin = { value: clear ? 0 : 1 };   // 1: the picture still goes from linear light to the screen's colours (OutputPass)
  r.setPixelRatio(1); r.debug.checkShaderErrors = false;   // asking for errors makes the page wait for every program
  const comp = new EffectComposer(r), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .75, .55, .22); comp.addPass(new RenderPass(scene, cam)); comp.addPass(bloom); const out = new OutputPass(); comp.addPass(out);
  // the glow's own programs, made in the background along with the first scene's
  const extra = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2).deleteAttribute('normal'); if (!clear) for (const m of [bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial]) extra.add(new THREE.Mesh(quad, m));
  let now = null, S = null, ready = false, W = 2, H = 2, row = 0, rowT = 0; const at = { yaw: 0, pitch: 0, vy: 0, vp: 0, far: 1, z: 1 };   // where you've turned the scene to, and how fast it still turns; far: how far out you've scrolled (1 = as made), z: on its way there
  const drop = () => { if (S) { scene.remove(S.group); S.group.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); S = null; } };
  const RPM = 1.25, ray = new THREE.Vector3(); let hand = null, pend = 0, loose = 0;   // how fast a record turns by itself (radians a second); hand: where it's held; loose: seconds since it was let go, while it still finds its speed
  const under = (u, v) => { ray.set(u * 2 - 1, 1 - v * 2, .5).unproject(cam).sub(cam.position); const [y, R] = S.disc, t = (y - cam.position.y) / ray.y; if (!(t > 0)) return null; const x = cam.position.x + ray.x * t, z = cam.position.z + ray.z * t, w = Math.sin(U.uTime.value * .23) * .42, c = Math.cos(w), s = Math.sin(w), q = -(cam.position.x * s + cam.position.z * c) / (ray.x * s + ray.z * c), px = cam.position.x + ray.x * q, pz = cam.position.z + ray.z * q;
    return { r: Math.hypot(x, z) / R, a: Math.atan2(z, x), hid: q > 0 && q < t && Math.abs(px * c - pz * s) < 2.7 && Math.abs(cam.position.y + ray.y * q - .35) < 2.7 }; };   // where the mouse is on the record, and whether the cover is in front of it there
  const met = new WeakSet(); let asked = null, next = null, rpm = 0, key = null, keyWas = null;
  const put = (im, turn) => { U.uWas.value?.dispose(); U.uWas.value = null; if (turn) U.uWas.value = U.uArt.value; else U.uArt.value?.dispose(); U.uTurn.value = turn ? 0 : 1;
    im ||= record(); keyWas = turn ? [U.uK1.value.toArray(), U.uK2.value.toArray()] : null; key = keys(im);
    const t = U.uArt.value = new THREE.Texture(im); t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; };
  const E = { c: r.domElement, U, cam, r, get ready() { return ready; },
    size(w, h) { W = w; H = h; const k = S?.scale || 1; w = Math.round(w * k); h = Math.round(h * k); r.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); U.uPR.value = h / 720; U.uAspect.value = w / h; },
    show(id) {
      if (now === id) return; now = id; hand = null; loose = 0; drop(); E.size(W, H);
      const shape = /^holo-(.+)/.exec(id)?.[1]; S = shape ? hologram(U, shape) : (FLAT[id] || SCENES[id])(U); if (shape) U.uOpen.value = 0; at.yaw = at.pitch = at.vy = at.vp = 0; cam.fov = 52; scene.background = S.bg ? new THREE.Color(S.bg) : clear ? null : new THREE.Color(0); scene.add(S.group); cam.updateProjectionMatrix(); cam.position.set(0, 2, 14); cam.rotation.set(0, 0, 0); bloom.strength = S.bloom ?? .75; for (const t of [comp.renderTarget1, comp.renderTarget2]) if (t.samples !== (S.edges || 0)) { t.samples = S.edges || 0; t.dispose(); } E.size(W, H);
      // its programs are made in the background: all at once they froze the page for up to 0.9 s. Until then there is nothing to draw
      // each program's first use makes the page wait a little: one a frame, not all in one
      ready = false; const mine = S, done = async () => { for (const p of [...r.info.programs]) { if (S !== mine) return; if (met.has(p)) continue; met.add(p); try { p.getUniforms(); p.getAttributes(); } catch {} await new Promise(r => setTimeout(r, 16)); } if (S === mine) ready = true; };
      r.setRenderTarget(clear ? null : comp.renderTarget1); Promise.all([r.compileAsync(scene, cam), ...(extra.children.length ? [r.compileAsync(extra, cam)] : [])]).then(done, done); r.setRenderTarget(null);
    },
    // a scene with `swap` turns from the old cover into the new one. A song skipped meanwhile waits its turn (only the last one), and "no cover" waits 1.5 s: Windows often says so between two songs
    // a big cover is made smaller away from the page's own thread first: as it comes (up to 2000 px) it held everything up for over 0.1 s
    art(im) { asked = im; const big = im && (im.naturalWidth || im.width) > 1024; if (!big) return E.cover(im);
      (im.decode?.() ?? Promise.resolve()).then(() => { if (asked !== im) return; const c = canvas(1024, 1024), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 1024, 1024); setTimeout(() => asked === im && E.cover(c), 80); }).catch(() => asked === im && E.cover(im)); },
    cover(im) { if (S?.swap && U.uArt.value) next = { im, wait: im ? 0 : 1.5 }; else { next = null; put(im); } },
    grab(u, v) { const p = S?.disc && under(u, v); if (!p || p.r > 1 || p.hid) return false; hand = p; pend = 0; return true; },
    drag(u, v) { const p = hand && S?.disc && under(u, v); if (!p) return; if (p.r > .06 && p.r < 4) pend += Math.atan2(Math.sin(p.a - hand.a), Math.cos(p.a - hand.a)); hand = p; },   // clockwise is forwards
    drop() { if (hand) { hand = null; loose = .001; } },
    get hand() { return hand ? rpm / RPM / turnAt : null; },   // how fast it's being turned (1 = as usual), or null: it runs by itself
    turn(dx, dy) { at.vy = -dx * .3; at.vp = dy * .3; at.yaw -= dx * .006; at.pitch += dy * .006; },
    zoom(d) { at.far = Math.max(1, Math.min(S?.most ?? 2.2, at.far * Math.exp(d / 1200))); },
    step(dt, A) {
      if (!ready) return;
      at.z += (Math.min(at.far, S?.most ?? 2.2) - at.z) * (1 - Math.exp(-dt * 7));
      for (let i = 0; i < N * 4; i++) { const p = i / 4, k = p | 0, f = p - k; spec[i] = 255 * (A.spec[k] * (1 - f) + (A.spec[k + 1] ?? A.spec[k]) * f); } specT.needsUpdate = true;
      U.uTime.value += dt; U.uBass.value = A.bass; U.uMid.value = A.mid; U.uTreble.value = A.treble; U.uBeat.value = A.pulse; U.uDrop.value = A.drop; U.uFlow.value = A.flow; U.uSwell.value = A.swell; waveB.set(A.wave); waveT.needsUpdate = true; if (U.uOpen && !clear) U.uOpen.value = Math.min(1, U.uOpen.value + dt / 1.1);
      rowT += dt; let n = Math.min(8, Math.floor(rowT / .024)); rowT -= n * .024; for (; n > 0; n--) { row = (row + 1) % 128; for (let i = 0; i < N; i++) hist[row * N + i] = 255 * A.spec[i]; histT.needsUpdate = true; } U.uRow.value = (row + .5) / 128;
      if (hand) { rpm += (Math.max(-9 * RPM, Math.min(9 * RPM, pend / dt)) - rpm) * (1 - Math.exp(-dt * 16)); U.uSpin.value += pend; pend = 0; }
      else { if (loose) { loose += dt; if (loose > .5 && Math.abs(rpm / RPM / turnAt - 1) < .02 || loose > 8) loose = 0; } rpm += ((loose || A.level > .03 ? RPM * turnAt : 0) - rpm) * (1 - Math.exp(-dt * (loose ? 3.1 : 1.2))); U.uSpin.value += dt * rpm; } U.uSpin.value %= 2 * Math.PI;   // the records: up to speed with the music, slowly to a stop without
      if (U.uTurn.value < 1) { U.uTurn.value = S?.swap ? Math.min(1, U.uTurn.value + dt / S.swap) : 1; if (U.uTurn.value === 1) { U.uWas.value?.dispose(); U.uWas.value = null; } }
      else if (next && (next.wait -= dt) <= 0) { const { im } = next; next = null; put(im, !!S?.swap); }
      if (key) { const k = U.uTurn.value, e = k * k * (3 - 2 * k); [U.uK1, U.uK2].forEach((u, i) => u.value.setRGB(...key[i].map((v, j) => keyWas ? keyWas[i][j] * (1 - e) + v * e : v))); }
      if (!S) return; if (S.cam) S.cam(cam, U.uTime.value, A); else if (S.orbit) { const [d, h, v] = S.orbit, k = Math.exp(-dt * 2.2); at.yaw += dt * (v * (1 + A.level) + at.vy); at.pitch += dt * at.vp; at.vy *= k; at.vp *= k;
        const rest = Math.asin(h / Math.hypot(d, h)) + Math.sin(U.uTime.value * .13) * .04, p = Math.max(-1.45, Math.min(1.45, rest + at.pitch)), R = Math.hypot(d, h) * at.z; at.pitch = p - rest; cam.position.set(Math.sin(at.yaw) * Math.cos(p) * R, Math.sin(p) * R, Math.cos(at.yaw) * Math.cos(p) * R); cam.lookAt(0, 0, 0); }
      if (S.rides) { const f = 52 + (at.z - 1) * 34; if (Math.abs(cam.fov - f) > .01) { cam.fov = f; cam.updateProjectionMatrix(); } }   // it comes along with the camera: a wider lens instead
      cam.updateMatrixWorld(); U.uInvProj.value.copy(cam.projectionMatrixInverse); U.uCamWorld.value.copy(cam.matrixWorld); S.update?.(dt, A, U, cam); if (S.dust) { S.dust.visible = dusty > 0; S.dust.geometry.setDrawRange(0, Math.round(5200 * dusty)); } if (clear) r.render(scene, cam); else comp.render(dt);
    },
    end() { drop(); U.uArt.value?.dispose(); U.uWas.value?.dispose(); comp.dispose(); r.dispose(); r.forceContextLoss(); } };
  return E;
}

const ALL = new Set([...LIST.map(x => x.id), ...HOLOS.map(x => 'holo-' + x.id)]);
// one visualiser at a time, drawn wherever asked; a change fades from the last picture into the new one
export function create({ w = 1280, h = 720 } = {}) {
  const A = ears(), eng = {}; let id = null, W = w, H = h, still = null, fade = 1, bad = null, pic = null;
  const kind = i => MILK[i] ? 'milk' : 'three', get = k => { if (!eng[k]) { eng[k] = (k === 'milk' ? milk : three)(); eng[k].size(W, H); eng[k].art?.(pic); eng[k].c.addEventListener('webglcontextlost', () => { delete eng[k]; }, { once: true }); } return eng[k]; };
  const V = { A, get id() { return id; }, get error() { return bad; }, get fading() { return fade < 1; },
    size(a, b) { a = Math.max(2, Math.round(a)); b = Math.max(2, Math.round(b)); if (a === W && b === H) return; W = a; H = b; for (const k in eng) eng[k].size(W, H); },
    set(i) { i ??= null; if (i === id || i && !ALL.has(i)) return; const c = id && eng[kind(id)]?.c; if (c && !bad && fade > .5) { still = canvas(W, H); try { V.draw(still.getContext('2d'), 0, 0, W, H); } catch { still = null; } } id = i; bad = null; fade = 0; },
    art(im) { im ||= null; if (im === pic) return; pic = im; eng.three?.art(pic); },   // the playing cover: a picture or canvas, null = none
    turn(dx, dy) { if (LIST.find(x => x.id === id)?.spin) eng.three?.turn(dx, dy); },   // pixels the mouse moved while it held the scene
    zoom(d) { if (LIST.find(x => x.id === id)?.dim === 3) eng.three?.zoom(d); },   // the scroll wheel: 120 a notch, + = further away
    // the record in a scene that has one, at (u, v) = 0 to 1 across the picture
    grab: (u, v) => id && !MILK[id] && eng.three?.grab(u, v) || false, drag(u, v) { eng.three?.drag(u, v); }, drop() { eng.three?.drop(); }, get hand() { return eng.three?.hand ?? null; },
    step(dt, spec, wave) { A.hear(spec, wave, dt); fade = Math.min(1, fade + dt / .8); if (fade === 1) still = null; if (!id || bad) return; const k = kind(id); try { const e = get(k); e.show(id); if (e.ready === false) fade = 0; e.step(dt, A); } catch (e) { bad = String(e?.message || e); console.log('[vis]', id, bad); } },
    draw(x, l, t, a, b) { const c = id && eng[kind(id)]?.c; if (c && !bad && eng[kind(id)].ready !== false) { const s = CALM[id], g = x.globalAlpha; if (!still) x.globalAlpha = g * fade; if (s) x.filter = `brightness(${s[0]}) saturate(${s[1]})`; x.drawImage(c, l, t, a, b); if (s) x.filter = 'none'; x.globalAlpha = g; } if (still) { const g = x.globalAlpha; x.globalAlpha = g * (1 - fade * fade * (3 - 2 * fade)); x.drawImage(still, l, t, a, b); x.globalAlpha = g; } },
    end() { for (const k in eng) { eng[k].end(); delete eng[k]; } still = null; id = null; } };
  return V;
}
let dusty = 1; export const dustAt = n => { dusty = n === false ? 0 : n > 1 ? Math.min(2, n / 100) : 1; };   // the specks flying round Cover Sculpture: how many, in % (100 unless told, 200 at most), or false
let turnAt = 1; export const spinAt = r => { turnAt = r > 0 ? r : 1; };   // the records turn as fast as the song plays (the companion's BPM setter)
// the little bar: where in the song the needle is, and so where it goes on. It comes up while the record is held and when the mouse is over its place, and can be dragged itself.
// o = { at, dur (ms), rate, done, idle } from the companion, about 20 a second while held
let nd = null, tug = null; const clock = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
export function needle(o) {
  if (!o || !(o.dur > 0) || tug && o.idle) return;
  if (!nd) { const el = document.createElement('div'), put = (p, css) => { const e = document.createElement('div'); e.style.cssText = css; p.append(e); return e; };
    el.style.cssText = "position:fixed;left:50%;bottom:7vh;transform:translateX(-50%);width:min(300px,70vw);display:grid;grid-template-columns:38px 1fr 38px;align-items:center;gap:10px;font:12px 'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 0 4px #000,0 1px 2px #000;opacity:0;transition:opacity .25s;pointer-events:none;user-select:none;z-index:5";
    const t = put(el, 'text-align:right'), bar = put(el, 'position:relative;height:3px;border-radius:2px;background:rgba(255,255,255,.3);box-shadow:0 0 4px rgba(0,0,0,.6)'), fill = put(bar, 'position:absolute;inset:0;border-radius:2px;transform-origin:0 0;background:#fff'), dot = put(bar, 'position:absolute;top:-3px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#fff;transition:transform .15s'), all = put(el, 'opacity:.75');
    document.body.append(el); nd = { el, t, bar, fill, dot, all, gone: 0, on: false }; }
  const now = performance.now(), say = (e, s) => { if (e.textContent !== s) e.textContent = s; }; if (tug) o = { ...o, at: tug.k * o.dur, rate: 0 }; nd.o = o; nd.at = now; nd.gone = Math.max(nd.gone, now + (o.idle ? 1500 : 2500)); say(nd.all, clock(o.dur));
  if (nd.on) return; nd.on = true; nd.el.style.opacity = 1;
  const draw = () => { const t = performance.now(), p = Math.max(0, Math.min(nd.o.dur, nd.o.at + (t - nd.at) * nd.o.rate)), k = p / nd.o.dur; say(nd.t, clock(p)); nd.fill.style.transform = `scaleX(${k})`; nd.dot.style.left = k * 100 + '%'; if (tug || t < nd.gone) return requestAnimationFrame(draw); nd.on = false; nd.el.style.opacity = 0; }; draw();
}
// the mouse on it, from the page. post(k) = 0 to 1 while it's dragged (said again and again, or the record thinks you let go), null = let go, 'show' = what time is it?
export const bar = { get held() { return !!tug; },
  over: (x, y) => Math.abs(x - innerWidth / 2) < Math.min(170, innerWidth * .37) && Math.abs(y - innerHeight * .93 + 8) < 22,
  hover(x, y, post) { const on = bar.over(x, y), t = performance.now(); if (nd) nd.dot.style.transform = on ? 'scale(1.35)' : ''; if (!on) return; if (nd?.on) nd.gone = Math.max(nd.gone, t + 1500); if (t - (bar.t || 0) > 900) { bar.t = t; post('show'); } },
  down(x, y, post) { if (!nd?.on || !bar.over(x, y)) return false; tug = { post, k: 0, T: setInterval(() => post(tug.k), 150) }; bar.drag(x); return true; },
  drag(x) { if (!tug) return; const r = nd.bar.getBoundingClientRect(), t = performance.now(); tug.k = Math.max(0, Math.min(1, (x - r.left) / r.width)); nd.o = { ...nd.o, at: tug.k * nd.o.dur, rate: 0 }; nd.at = t; if (t - (tug.at || 0) > 40) { tug.at = t; tug.post(tug.k); } },
  up() { if (!tug) return; const { post, k, T } = tug; clearInterval(T); tug = null; nd.gone = performance.now() + 2500; post(k); post(null); } };
// tells the companion how the record is being turned, one message at a time. post(speed or null) may return a promise
export function handOff(V, post) { let busy = false, was = null, at = 0; return () => { const h = V.hand, t = performance.now(); if (busy || h === null && was === null || t - at < 24) return; busy = true; was = h; at = t; Promise.resolve(post(h === null ? null : +h.toFixed(3))).catch(() => {}).then(() => { busy = false; }); }; }
// keeps V's cover up to date in the companion's pages while a scene that shows it is on. ask: gives the cover's address
const ARTY = new Set([...LIST.filter(x => x.art).map(x => x.id), ...HOLOS.filter(x => x.art).map(x => 'holo-' + x.id)]);
export function covers(V, ask) { let url, id = null, at = 0; const T = setInterval(async () => { if (!ARTY.has(V.id)) { id = V.id; return; } if (V.id === id && Date.now() - at < 1000) return; id = V.id; at = Date.now(); const u = await Promise.resolve(ask()).catch(() => url) || null; if (u === url) return; url = u; if (!u) return V.art(null); const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => u === url && V.art(im); im.onerror = () => { if (u === url) url = undefined; }; im.src = u; }, 300); return () => clearInterval(T); }
// the hologram: see-through, one of HOLOS
export function holo(c, w, h) { const A = ears(), e = three({ clear: true }); let id = null; e.size(w, h); e.art(null); return { A, get id() { return id; }, art: e.art, show: k => e.show(id = 'holo-' + (HOLOS.some(x => x.id === k) ? k : 'globe')), U: e.U, step(dt, spec, wave) { A.hear(spec, wave, dt); e.step(dt, A); }, draw(x, l, t, a, b) { x.drawImage(e.c, l, t, a, b); }, end: () => e.end() }; }

// this PC's own sound (companion only). Chromium gives it only together with a screen: the picture is dropped at once and never used
export async function listen() {
  const s = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); s.getVideoTracks().forEach(x => x.stop()); const off = () => s.getTracks().forEach(x => x.stop()); if (!s.getAudioTracks().length) { off(); throw Error('no sound track'); }
  const ctx = new AudioContext(), an = ctx.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = .5; ctx.createMediaStreamSource(new MediaStream(s.getAudioTracks())).connect(an);
  const buf = new Uint8Array(an.frequencyBinCount), wave = new Uint8Array(1024), all = new Uint8Array(an.fftSize), spec = new Float32Array(N), hz = ctx.sampleRate / an.fftSize, edge = i => 32 * 2 ** (i * 9 / N) / hz;
  return { spec, wave, read() { an.getByteFrequencyData(buf); an.getByteTimeDomainData(all); wave.set(all.subarray(0, 1024)); let top = 0; for (let i = 0; i < N; i++) { const a = Math.floor(edge(i)), b = Math.max(a + 1, Math.floor(edge(i + 1))); let v = 0; for (let k = a; k < b && k < buf.length; k++) v = Math.max(v, buf[k]); spec[i] = (v / 255) ** 1.8; top = Math.max(top, spec[i]); } return top; }, stop() { off(); ctx.close(); } };
}
export { LIST as list, HOLOS as holos };
