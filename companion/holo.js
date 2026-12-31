// xxtremegoku and his projector: he teleports in, puts it down, it throws the hologram up above his head. Closing plays it backwards.
// Sizes are in his art pixels (P = px each): sprite 48 x 40, soles on row 38. The projector stands where his hand reaches in the kneeling pose
const S = Math.max(2, Math.min(4, +new URLSearchParams(location.search).get('s') || 2)), c = document.querySelector('canvas'), x = c.getContext('2d'), btns = [...document.querySelectorAll('button')], tag = document.querySelector('b'), slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? .3 : 1;
const HOLO = 330, DEV = 34, hx = innerWidth / 2 - DEV * S, hy = innerHeight - 42 * S, floor = hy + 38 * S;   // his left and top; the floor
const ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, span = (t, a, b) => ease((t - a) / (b - a));
// what each moment looks like. open: seconds since start; shut: seconds since closing began. k = kneeling 0..1, drop = projector in his hand 1 .. on the floor 0
function pose(open, shut, him) {
  if (shut >= 0) return him ? { in: shut < 1.55, k: span(shut, .65, .9) * (1 - span(shut, 1.15, 1.35)), dev: shut < 1.3, drop: span(shut, .95, 1.2), open: 1 - span(shut, 0, .6), end: shut > 1.95 } : { in: false, k: 0, dev: shut < .75, drop: 0, open: 1 - span(shut, 0, .6), end: shut > 1.05 };
  return him ? { in: open > .35, k: span(open, .8, 1.05) * (1 - span(open, 1.4, 1.65)), dev: open > .85, drop: 1 - span(open, .95, 1.2), open: span(open, 1.5, 2.6) } : { in: false, k: 0, dev: open > .2, drop: 0, open: span(open, .6, 1.7) };
}
const H = NeonVis.holo(null, HOLO * devicePixelRatio, HOLO * devicePixelRatio); let kind = new URLSearchParams(location.search).get('k') || 'globe', next = kind, unfold = 1; H.show(kind); NeonVis.covers(H, () => cc.call('vis-art')); let ear = null, him = true, cast = true, t0 = 0, tShut = 0, last = 0, seen = false, glitch = 0, devSeen = false, devGlitch = 0, beat = 0;
cc.on('him', v => { him = v; }); const show = k => { next = k; tag.textContent = NeonVis.holos.find(h => h.id === k)?.name || ''; }; show(kind); cc.call('vis').then(s => NeonVis.spinAt(s?.turn), () => {}); cc.on('vis', s => { NeonVis.spinAt(s.turn); if (s.shape) show(s.shape); solo = !!s.solo; const h = btns[3]; h.hidden = s.avatar === false; h.textContent = solo ? '↩' : '⌂'; h.title = solo ? 'Call him to the hologram' : 'Send him to the wallpaper'; h.setAttribute('aria-label', h.title); }); cc.on('holo-out', () => { if (!tShut) { tShut = performance.now(); cast = him; over = drag = false; document.body.classList.remove('near'); } }); let solo = false; btns[3].onclick = () => { if (!tShut) cc.call('vis', { solo: !solo }); }; btns[0].onclick = () => cc.call('holo-off');
for (const b of btns.slice(1, 3)) b.onclick = () => { if (tShut) return; const L = NeonVis.holos; show(L[(L.findIndex(h => h.id === next) + +b.dataset.d + L.length) % L.length].id); cc.call('vis', { shape: next }); };
const tint = document.createElement('canvas'); tint.width = 48; tint.height = 40; const tx = tint.getContext('2d');
const flat = (spr, col) => { tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, 48, 40); tx.drawImage(spr, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = col; tx.fillRect(0, 0, 48, 40); return tint; };
function device(y, on, now) {                    // 13 x 5: dark case, a lens that lights up
  const X = hx + (DEV - 6) * S, r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(X + a * S, y + b * S, w * S, h * S); }; const g = now < devGlitch;
  if (g && Math.random() < .35) return; x.save(); if (g) x.translate((Math.random() * 4 - 2) * S, 0);
  r(0, 2, 13, 3, '#0a1020'); r(1, 1, 11, 3, '#1c2c4a'); r(1, 1, 11, 1, '#3a5a86'); r(4, 0, 5, 1, on ? '#dffcff' : '#0d5a66'); r(2, 3, 1, 1, on ? '#00F0FF' : '#FF2E4D'); r(10, 3, 1, 1, '#FF2E4D'); x.restore();
}
function beam(o, now) {                          // from the lens up into the hologram's foot
  if (!o) return; const X = innerWidth / 2, y0 = floor - 5 * S, y1 = HOLO * .84, top = y0 + (y1 - y0) * Math.min(1, o * 2), w = 6 + 88 * Math.min(1, o * 1.4), a = (.75 + .1 * Math.sin(now / 47) + H.A.pulse * .15) * Math.min(1, o * 3);
  x.save(); x.globalCompositeOperation = 'lighter'; for (const [k, al] of [[1, .16], [.55, .2], [.16, .3]]) { const g = x.createLinearGradient(0, y0, 0, top); g.addColorStop(0, `rgba(120,250,255,${al * a})`); g.addColorStop(1, 'rgba(0,240,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(X - 2 * S * k, y0); x.lineTo(X + 2 * S * k, y0); x.lineTo(X + w * k, top); x.lineTo(X - w * k, top); x.fill(); }
  const g = x.createRadialGradient(X, floor, 0, X, floor, 26 * S); g.addColorStop(0, `rgba(0,240,255,${.28 * a})`); g.addColorStop(1, 'rgba(0,240,255,0)'); x.save(); x.translate(0, floor * .8); x.scale(1, .2); x.fillStyle = g; x.fillRect(0, floor - 26 * S, innerWidth, 52 * S); x.restore(); x.restore();
}
function man(p, now) {
  if (p.in !== seen) { seen = p.in; glitch = now + 300; } const g = now < glitch; if (!seen && !g) return;
  const kneel = p.k > .5, spr = walkmanFrame(kneel ? { pose: 'kneel', t: p.drop, n: 0, k: 1, now, mouth: false } : { pose: 'phone', n: now - beat < 110 ? 1 : 0, k: 1, now, mouth: false });
  const w = 48 * S, h = 40 * S; if (!g) { x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.ellipse(hx + 21 * S, floor + S, 11 * S, 2 * S, 0, 0, 7); x.fill(); }
  if (g) { x.globalAlpha = .75; x.drawImage(flat(spr, '#FF2E4D'), hx - 3 * S, hy, w, h); x.drawImage(flat(spr, '#00F0FF'), hx + 3 * S, hy, w, h); x.globalAlpha = 1; if (Math.random() < .7) x.drawImage(spr, hx, hy, w, h); }
  else { x.globalAlpha = .4; x.drawImage(flat(spr, '#00F0FF'), hx - S, hy, w, h); x.globalAlpha = 1; x.drawImage(spr, hx, hy, w, h); }
}
function frame(now) {
  requestAnimationFrame(frame); if (now - last < 15) return; const dt = Math.min(.05, (now - last) / 1000); last = now; ear?.read(); const D = devicePixelRatio || 1, W = Math.round(innerWidth * D), Hh = Math.round(innerHeight * D); if (c.width !== W || c.height !== Hh) { c.width = W; c.height = Hh; }
  const p = pose((now - t0) / 1000, tShut ? (now - tShut) / 1000 : -1, cast); if (p.end) { ear?.stop(); H.end(); cc.call('vis-close'); return last = Infinity; }
  if (p.dev !== devSeen) { devSeen = p.dev; if (!cast) devGlitch = now + 250; }
  if (next !== kind) { unfold = Math.max(0, unfold - dt / .35); if (!unfold) H.show(kind = next); } else unfold = Math.min(1, unfold + dt / .8);   // another shape: this one folds up, then the new one unfolds
  H.U.uOpen.value = p.open * ease(unfold); if (p.open || ear) H.step(dt * slow, ear?.spec, ear?.wave); if (H.A.beat) beat = now;
  x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight); x.imageSmoothingEnabled = true;
  if (p.open) { const X = innerWidth / 2, Y = HOLO / 2, g = x.createRadialGradient(X, Y, 40, X, Y, HOLO * .5); g.addColorStop(0, `rgba(2,6,18,${.5 * p.open})`); g.addColorStop(1, 'rgba(2,6,18,0)'); x.fillStyle = g; x.fillRect(0, 0, innerWidth, HOLO); }   // a soft shade, so it reads over a white window too
  beam(p.open, now); if (p.open) { const X = (innerWidth - HOLO) / 2; x.save(); x.globalCompositeOperation = 'lighter'; x.filter = `blur(${5 * D}px)`; H.draw(x, X, 0, HOLO, HOLO); H.draw(x, X, 0, HOLO, HOLO); x.restore(); x.globalAlpha = .92 + .08 * Math.sin(now / 31); H.draw(x, X, 0, HOLO, HOLO); x.globalAlpha = 1; }
  x.imageSmoothingEnabled = false; man({ ...p, in: p.in && him }, now); if (p.dev || now < devGlitch) device(floor - 5 * S - Math.round(p.drop * 5) * S, p.open > 0, now);
}
function start(h) { him = cast = h; t0 = last = performance.now(); requestAnimationFrame(frame); NeonVis.listen().then(e => { ear = e; }, () => {}); }
// the mouse goes through it, except on the hologram, him and the projector: drag there to move it, × to close, ◂ ▸ for another shape. main.js says where the mouse is ('at'), ten times a second or more
const grip = (X, Y) => Math.hypot(X - innerWidth / 2, Y - HOLO / 2) < 105 || X > hx + 4 * S && X < hx + 46 * S && Y > hy; let over = false, drag = false;
for (const [b, X, Y] of [[btns[0], 0, 0], [btns[3], 26, 0], [btns[1], 0, 26], [btns[2], 26, 26], [tag, 56, 26]]) { b.style.left = hx + 46 * S + X + 'px'; b.style.top = floor - 48 + Y + 'px'; }
cc.on('at', (X, Y) => { if (tShut) return; const k = X > hx + 46 * S - 4 && X < hx + 46 * S + 52 && Y > floor - 52 && Y < floor + 4, o = drag || grip(X, Y) || k || over && X > 90 && X < innerWidth - 90 && Y > 60 && Y < innerHeight;   // once lit, the way from the hologram down to the buttons counts too
  if (o !== over) { over = o; document.body.classList.toggle('near', o); cc.mouse(o); } });
const drop = () => { if (drag) { drag = false; cc.drag(false); } };
addEventListener('pointerdown', e => { if (e.button || btns.includes(e.target)) return; drag = true; c.setPointerCapture?.(e.pointerId); cc.drag(true); }); for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, drop);
