// What the search box can show in place of its list: PC health, the visualiser, the mini game. Each takes an element and returns { stop, key }.
const PLAY = (() => {
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// draws until stopped, and costs nothing once the chat is hidden
function loop(step) { let id = 0, last = 0; const f = t => { id = 0; if (!bubble.classList.contains('show') || document.hidden) return l.hid?.(); step(Math.min(.05, (t - last) / 1000 || .016)); last = t; if (l.on) id = requestAnimationFrame(f); }, l = { on: false, start() { l.on = true; last = performance.now(); id ||= requestAnimationFrame(f); }, stop() { l.on = false; cancelAnimationFrame(id); id = 0; } }; return l; }
function canvas(el, bar) { el.innerHTML = `<div class="pv"><canvas tabindex="0"></canvas><div class="pbar">${bar}</div></div>`; const c = el.querySelector('canvas'), r = c.getBoundingClientRect(); c.width = Math.max(1, Math.min(960, r.width)); c.height = Math.max(1, Math.round(c.width * r.height / (r.width || 1))); c.focus(); return [c, c.getContext('2d'), el.querySelector('.pbar')]; }

function health(el) {
  let ask = '', dead = false, timer = 0, v = null; const gb = b => (b / 2 ** 30).toFixed(1), m = (n, p, t) => `<div class="pm"><b>${n}</b><i style="--v:${Math.min(100, p)}%"></i><span>${t}</span></div>`;
  const paint = () => { if (!v || dead) return; const had = document.activeElement?.dataset?.c; el.innerHTML = m('CPU', v.cpu, v.cpu + '%') + m('MEMORY', v.used / v.total * 100, `${gb(v.used)} of ${gb(v.total)} GB`) + v.disks.map(d => m(esc(d.n), (1 - d.free / d.total) * 100, gb(d.free) + ' GB free')).join('') + '<div class="ph">Open apps using the most memory</div>' + v.apps.map(a => `<div class="pr"><span>${esc(a.n)}</span><small>${gb(a.mem)} GB</small>${ask === a.n ? '<em>Save your work first</em><button data-y>Close it</button><button data-no>Keep</button>' : `<button data-c="${esc(a.n)}">Close</button>`}</div>`).join(''); if (ask) el.querySelector('[data-no]')?.focus(); else if (had) [...el.querySelectorAll('[data-c]')].find(b => b.dataset.c === had)?.focus(); };
  const read = async a => { clearTimeout(timer); try { const r = await cc.call('health', a); if (dead) return; if (r.err) return r.err; v = r; paint(); } catch { return 'PC health could not be read.'; } finally { if (!dead) timer = setTimeout(read, 5000); } };
  el.innerHTML = '<div class="ph">Reading…</div>'; const say = async p => { const e = await p; if (e && !dead) el.insertAdjacentHTML('afterbegin', `<div class="ph" role="status">${esc(e)}</div>`); }; say(read());
  el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.c) ask = d.c; else if ('no' in d) ask = ''; else { const n = ask; ask = ''; say(read({ close: n })); } paint(); };
  return { stop() { dead = true; clearTimeout(timer); el.onclick = null; } };
}

const SC = ['Orbit', 'Tunnel', 'Skyline']; let scene = 0;
function visual(el) {
  const [c, g, bar] = canvas(el, '<button data-d="-1" aria-label="Previous scene">◂</button><b></b><button data-d="1" aria-label="Next scene">▸</button><span role="status">Listening to this PC…</span>'), msg = bar.querySelector('span'), W = c.width, H = c.height, R = Math.min(W, H) / 2, col = (h, l, o) => `hsla(${h},100%,${l}%,${o})`;
  let t = 0, quiet = 0, dead = false, stream, ctx, an, buf; const b = new Float32Array(24), slow = still() ? .3 : 1, off = () => { stream?.getTracks().forEach(x => x.stop()); ctx?.close(); stream = ctx = an = null; };
  function hear(dt) { if (an) { an.getByteFrequencyData(buf); const hz = ctx.sampleRate / an.fftSize; let max = 0; for (let i = 0; i < 24; i++) { const lo = Math.floor(40 * 2 ** (i * .36) / hz), hi = Math.max(lo + 1, Math.floor(40 * 2 ** ((i + 1) * .36) / hz)); let v = 0; for (let k = lo; k < hi && k < buf.length; k++) v = Math.max(v, buf[k]); v = (v / 255) ** 1.6; max = Math.max(max, v); b[i] = Math.max(v, b[i] - dt * 1.8); } quiet = max > .02 ? 0 : quiet + dt; const s = quiet > 2 ? 'Nothing is playing' : ''; if (msg.textContent !== s) msg.textContent = s; } }
  function step(dt) {
    t += dt * slow; hear(dt);
    if (scene === 2) { g.fillStyle = 'rgba(2,7,19,.35)'; g.fillRect(0, 0, W, H); const w = W / 24; b.forEach((v, i) => { g.fillStyle = col(185 + i * 6, 55, 1); for (let y = 0; y <= v * H * .8; y += 7) g.fillRect(i * w + 2, H * .92 - y, w - 4, 5); }); return; }
    g.save(); g.translate(W / 2, H / 2); g.rotate((scene ? -.006 : .012) * slow); const z = 1 + (.025 + b[1] * .02) * slow; g.scale(z, z); g.globalAlpha = .955; g.drawImage(c, -W / 2, -H / 2); g.restore(); g.fillStyle = 'rgba(2,7,19,.055)'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2, H / 2); g.globalCompositeOperation = 'lighter'; g.lineWidth = 1.6;
    if (!scene) for (let k = 0; k < 12; k++) { g.save(); g.rotate((k >> 1) * Math.PI / 3 + t * .15); if (k & 1) g.scale(1, -1); g.beginPath(); for (let i = 0; i < 24; i++) { const r = R * (.08 + i * .03), a = b[i] * .9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.strokeStyle = col(180 + 150 * Math.abs(Math.sin(t * .12)), 58, .55); g.stroke(); g.restore(); }
    else { g.beginPath(); for (let i = 0; i <= 96; i++) { const j = i % 48, r = R * (.14 + b[j < 24 ? j : 47 - j] * .5), a = i / 48 * Math.PI; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.strokeStyle = col(180 + t * 6 % 150, 60, .8); g.stroke(); } g.restore();
  }
  const l = loop(step), go = d => { scene = (scene + d + 3) % 3; bar.querySelector('b').textContent = SC[scene]; g.clearRect(0, 0, W, H); }; l.hid = () => FIND.close(false); go(0); l.start();
  // Chromium only gives the PC's sound together with a screen: the picture is dropped at once and never used
  navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }).then(s => { s.getVideoTracks().forEach(x => x.stop()); stream = s; if (dead) return off(); if (!s.getAudioTracks().length) throw 0; ctx = new AudioContext(); an = ctx.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = .6; buf = new Uint8Array(an.frequencyBinCount); ctx.createMediaStreamSource(new MediaStream(s.getAudioTracks())).connect(an); }).catch(() => { off(); msg.textContent = "The PC's sound could not be read"; });
  bar.onclick = e => { const d = e.target.dataset.d; if (d) go(+d); };
  return { stop() { dead = true; l.stop(); off(); }, key: k => k === 'ArrowRight' ? (go(1), true) : k === 'ArrowLeft' && (go(-1), true) };
}

// Ice Runner: rules apart from drawing, so they can be tested
const fresh = () => ({ score: 0, lane: 2, obs: [], t: 0, next: 0, over: false });
function tick(G, dt, rnd = Math.random) {
  G.t += dt; if ((G.next -= dt) < 0) { G.next = Math.max(.28, .75 - G.t * .008); G.obs.push({ l: rnd() * 5 | 0, y: -.1, d: rnd() < .3 }); }
  for (const o of G.obs) { o.y += (.42 + Math.min(.5, G.t * .012)) * dt; if (o.y > .82 && o.y < .93 && o.l === G.lane) { if (o.d) { G.score += 5; o.gone = true; } else G.over = true; } else if (o.y > 1.1) { o.gone = true; if (!o.d) G.score++; } } G.obs = G.obs.filter(o => !o.gone); return G;
}
function game(el) {
  const [c, g, bar] = canvas(el, '<button data-go>Start</button><span role="status">Dodge red, grab green. Arrow keys, or click a side.</span>'), W = c.width, H = c.height, F = Math.min(W, H * .95), x0 = (W - F) / 2, L = F / 5, btn = bar.querySelector('button'), msg = bar.querySelector('span'); let G = fresh(), best = +localStorage.iceBest || 0;
  const l = loop(dt => { tick(G, dt); paint(); if (G.over) { l.stop(); best = Math.max(best, G.score); localStorage.iceBest = best; btn.textContent = 'Run again'; msg.textContent = `FLATLINED. Score ${G.score}, best ${best}.`; } }), pause = () => { if (l.on) { l.stop(); btn.textContent = 'Carry on'; msg.textContent = 'Paused.'; } }; l.hid = pause;
  const go = () => { if (l.on) return pause(); if (G.over) G = fresh(); l.start(); btn.textContent = 'Pause'; msg.textContent = best ? 'Best ' + best : ''; c.focus(); }, mv = d => { if (l.on) G.lane = Math.max(0, Math.min(4, G.lane + d)); };
  function paint() { g.fillStyle = '#020713'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,240,255,.22)'; for (let i = 0; i <= 5; i++) g.fillRect(x0 + i * L, 0, 1, H); for (const o of G.obs) { g.fillStyle = o.d ? '#1ED760' : '#FF2E4D'; const w = o.d ? .3 : .76; g.fillRect(x0 + (o.l + .5 - w / 2) * L, o.y * H - H * .025, L * w, H * .05); }
    const px = x0 + (G.lane + .5) * L, py = H * .88; g.fillStyle = '#00F0FF'; g.beginPath(); g.moveTo(px, py - H * .045); g.lineTo(px + L * .26, py + H * .035); g.lineTo(px - L * .26, py + H * .035); g.fill(); g.font = '14px Consolas'; g.fillStyle = '#cfefff'; g.fillText('SCORE ' + G.score, 10, 20); }
  paint(); btn.onclick = go; c.onpointerdown = e => mv(e.offsetX < c.clientWidth / 2 ? -1 : 1); addEventListener('blur', pause);
  return { stop() { l.stop(); removeEventListener('blur', pause); }, key: k => { k = k.toLowerCase(); if (k === 'arrowleft' || k === 'a') return mv(-1), true; if (k === 'arrowright' || k === 'd') return mv(1), true; if ((k === ' ' || k === 'enter') && document.activeElement === c) return go(), true; } };
}
return { health, visual, game, tick, fresh };
})();
if (typeof module !== 'undefined') module.exports = PLAY;
