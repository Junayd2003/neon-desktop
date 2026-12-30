// The two panels over the chat, opened from the tab row: PC health and the music visualiser. The same button, × or Esc closes
window.PANEL = (() => {
let pcOut = false; cc.on('pc-out', v => { pcOut = v; look(); }); cc.call('pc-win', 'state')?.then?.(s => { pcOut = !!s; look(); });   // PC health is in its own window
const box = document.createElement('div'); box.id = 'panel'; box.hidden = true; box.setAttribute('role', 'dialog'); bubble.append(box);
let on = '', view = null, from = null, outT = 0;

// vis.js is 850 KB: read the first time it's wanted
let js = null; const need = () => js ||= new Promise((r, no) => { if (window.NeonVis) return r(); const s = document.createElement('script'); s.src = 'vis.js'; s.onload = r; s.onerror = () => { js = null; no(); }; document.head.append(s); });
const LYR = { '': ['Off', ''], road: ['Road', 'Typed onto the grid, moving toward you'], box: ['Free', 'Only the words. Drag them anywhere on the wallpaper'] }, INK = ['#00F0FF', '#FFFFFF', '#FF2E4D', '#FF5FAE', '#FFD166', '#7DFF9A', '#A78BFF'];
let st = { id: null, on: false, shape: 'globe' }, tab = 'vis'; cc.on('vis', s => { st = s; view?.show?.(); });
// two tabs: the scenes and the hologram's shapes. Picking a scene only shows it here; ON puts it on the wallpaper, Full screen puts it on and fills the screen
function visual(el) {
  let V = null, ear = null, dead = false, raf = 0, last = 0, quiet = 0, bad = '', grab = null, unart = null, from1 = null; const slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? .3 : 1, $ = q => el.querySelector(q);
  el.innerHTML = '<div class="ph" role="status">Loading…</div>'; cc.call('vis-menu', true);
  const holo = () => tab === 'holo', L = () => holo() ? NeonVis.holos : NeonVis.list, cur = () => holo() ? L().find(x => x.id === st.shape) || L()[0] : L().find(x => x.id === st.id) || L()[0], lit = () => !!(holo() ? st.holo : st.on), menu = TMENU(el.parentElement, () => (from1?.isConnected ? from1 : $('[data-sw]'))?.focus());
  const press = (b, on) => { b.classList.toggle('on', !!on); b.setAttribute(b.getAttribute('role') === 'switch' ? 'aria-checked' : 'aria-pressed', !!on); }, put = (e, h) => { if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } };
  const show = () => { if (!V || dead) return; const x = cur(); V.set((holo() ? 'holo-' : '') + x.id); $('.prow b').textContent = x.name; put($('.vdd'), (holo() ? [['', 'Shape']] : [[2, '2D'], [3, '3D']]).map(([k, n]) => `<button data-pick="${k}" aria-haspopup="menu">${n} ▾</button>`).join('')); el.querySelectorAll('[data-pick]').forEach(b => b.classList.toggle('has', +b.dataset.pick === x.dim)); note(); $('canvas').classList.toggle('spin', !!turns());
    el.querySelectorAll('.vtabs [data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-selected', b.dataset.tab === tab); });
    const sw = $('[data-sw]'); press(sw, lit()); sw.textContent = lit() ? 'ON' : 'OFF'; sw.setAttribute('aria-label', holo() ? 'Hologram' : 'Visualiser on the wallpaper'); sw.title = holo() ? 'On: xxtremegoku puts a projector down in the middle of your screen' : 'On: it plays on the wallpaper';
    put($('.pout'), holo() ? (cfg.noAvatar ? '' : `<button data-k="solo" title="On: the hologram runs by itself and he stays on the wallpaper, where you can click him">Keep him on the wallpaper</button>`) : '<button data-k="full" title="Switches it on and fills the screen. You can still call xxtremegoku over it. Esc shows its buttons, Esc again closes it">Full screen</button>'); const b = $('[data-k=solo]'); if (b) press(b, st.solo);
    put($('.vset'), holo() ? '' : '<b>ON THE WALLPAPER</b>' + [['cover', 'Album cover', "The playing album's cover, see-through behind the EQ. A visualiser starts without it"], ['eq', 'EQ bars', 'The bars on the horizon. The two cover scenes play without them'], ...(typeof st.hud === 'boolean' ? [['hud', 'PC stats', 'The clock and CPU, memory and GPU bars in the corner']] : [])].map(([k, n, t]) => `<button data-s="${k}" role="switch" title="${t}">${n}<i></i></button>`).join('') + '<button data-ly aria-haspopup="menu" title="The song\'s words. Looked up on lrclib.net by title, artist, album and length">Lyrics<i></i></button>');
    el.querySelectorAll('[data-s]').forEach(b => { press(b, st[b.dataset.s]); b.lastChild.textContent = st[b.dataset.s] ? 'ON' : 'OFF'; }); const ly = $('[data-ly]'); if (ly) { ly.classList.toggle('on', !!st.lyrics); ly.lastChild.textContent = (LYR[st.lyrics] || LYR[''])[0] + ' ▾'; } const col = (st.lyCol || INK[0]).toUpperCase();
    if ($('.vink')) { put($('.vink'), holo() || st.lyrics !== 'box' ? '' : `<span>Lyrics colour</span>${INK.map(c => `<button data-ink="${c}" aria-label="${c}" style="--c:${c}"></button>`).join('')}<input type="color" aria-label="Any colour" title="Any colour"><button data-glow role="switch">Glow<i></i></button>`);
      el.querySelectorAll('[data-ink]').forEach(b => press(b, b.dataset.ink === col)); const g = $('[data-glow]'); if (g) { press(g, st.lyGlow); g.lastChild.textContent = st.lyGlow ? 'ON' : 'OFF'; $('.vink input').value = col.toLowerCase(); } } };
  const turns = () => !holo() && cur().spin;
  const note = () => { const x = cur(), s = bad || (holo() ? (st.holo ? 'In the middle of your screen' : 'Preview only') : [quiet > 2 && 'Nothing is playing', !st.on && 'Preview only', x.by, x.spin && 'drag to turn it'].filter(Boolean).slice(0, 2).join(' · ')), e = $('.prow small'); if (e.textContent !== s) e.textContent = s; };
  const set = a => { Object.assign(st, a); show(); cc.call('vis', a).then(s => { if (s) { st = s; show(); } }); }, pick = id => set(holo() ? { shape: id } : { id });
  const step = d => { const l = L(); pick(l[(l.indexOf(cur()) + d + l.length) % l.length].id); }, flip = () => set(holo() ? { shape: cur().id, holo: !st.holo } : { id: cur().id, on: !st.on });
  const under = (b, items) => { from1 = b; const r = b.getBoundingClientRect(); menu.open(r.left, r.bottom + 3, items); };
  const scenes = dim => { const x = cur(), row = v => [v.name, () => pick(v.id), v === x], l = L().filter(v => holo() || v.dim === dim); return [['AROUND THE ALBUM COVER'], ...l.filter(v => v.art).map(row), '-', [holo() ? 'SHAPES' : dim === 2 ? 'PATTERNS' : 'SPACE AND SHAPES'], ...l.filter(v => !v.art).map(row)]; };
  function frame(t) {
    raf = 0; if (dead) return; if (!bubble.classList.contains('show') || document.hidden) return close(false); raf = requestAnimationFrame(frame); if (t - last < 15) return; const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (ear) { quiet = ear.read() > .02 ? 0 : quiet + dt; note(); } const c = $('canvas'), w = Math.min(960, c.clientWidth), h = Math.round(w * c.clientHeight / (c.clientWidth || 1)); if (!w || !h) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; V.size(w, h); }
    V.step(dt * slow, ear?.spec, ear?.wave); const x = c.getContext('2d'); x.clearRect(0, 0, w, h); V.draw(x, 0, 0, w, h);
  }
  Promise.all([need(), cc.call('vis', {})]).then(([, now]) => { if (dead) return; if (now) st = now; if (st.holo) tab = 'holo';
    el.innerHTML = `<div class="vtabs"><div role="tablist"><button role="tab" data-tab="vis">Visualiser</button><button role="tab" data-tab="holo">Hologram</button></div><button data-sw role="switch"></button></div><canvas></canvas><div class="prow"><button data-d="-1" aria-label="Previous">◂</button><div><b></b><small role="status"></small></div><button data-d="1" aria-label="Next">▸</button></div><div class="vdd"></div><div class="pout"></div><div class="vset"></div><div class="vink"></div>`;
    V = NeonVis.create({ w: 480, h: 270 }); unart = NeonVis.covers(V, () => cc.call('vis-art')); show(); last = performance.now(); raf = requestAnimationFrame(frame); const c = $('canvas');
    c.addEventListener('pointerdown', e => { if (e.button || !turns()) return; grab = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); c.classList.add('held'); }); c.addEventListener('pointermove', e => { if (!grab) return; V.turn(e.clientX - grab[0], e.clientY - grab[1]); grab = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(n, () => { grab = null; c.classList.remove('held'); });
    NeonVis.listen().then(e => { if (dead) return e.stop(); ear = e; }, () => { bad = "The PC's sound could not be read"; if (!dead) note(); });
  }, () => { if (!dead) el.innerHTML = '<div class="ph" role="status">The visualiser could not be loaded.</div>'; });
  el.onclick = e => { const b = e.target.closest('button'), d = b?.dataset; if (!d || !V) return; if (d.d) step(+d.d); else if (d.tab) { tab = d.tab; show(); } else if ('sw' in d) flip(); else if ('pick' in d) under(b, scenes(+d.pick)); else if ('ly' in d) under(b, Object.entries(LYR).map(([k, [n, t]]) => [t ? `${n}: ${t[0].toLowerCase() + t.slice(1)}` : n, () => set({ lyrics: k }), (st.lyrics || '') === k])); else if (d.ink) set({ lyCol: d.ink }); else if ('glow' in d) set({ lyGlow: !st.lyGlow }); else if (d.s) set({ [d.s]: !st[d.s] }); else if (d.k === 'full') set({ id: cur().id, full: true }); else if (d.k === 'solo') set({ solo: !st.solo }); };
  el.onchange = e => { if (e.target.type === 'color') set({ lyCol: e.target.value }); };
  return { show, stop() { dead = true; cc.call('vis-menu', false); cancelAnimationFrame(raf); ear?.stop(); V?.end(); unart?.(); menu.end(); el.onclick = el.onchange = null; }, esc: () => menu.shut(true), key: k => menu.on ? menu.key(k) : V && (k === 'ArrowRight' ? (step(1), true) : k === 'ArrowLeft' && (step(-1), true)) };
}

const VIEWS = { pc: ['PC HEALTH', el => PCPANEL(el)], vis: ['MUSIC VISUALISER', visual] };
const look = () => tabsEl.querySelectorAll('.chips button').forEach(b => { const v = b.dataset.p === on || b.dataset.p === 'pc' && pcOut; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); });
function open(k) {
  if (k === 'pc' && pcOut) return cc.call('pc-win', 'open');
  if (on === k) return close(); if (!on) from = document.activeElement; view?.stop(); closeMenu(); clearTimeout(outT); on = k; look();
  box.className = ''; box.hidden = false; box.setAttribute('aria-label', VIEWS[k][0].toLowerCase()); bubble.classList.add('paneled'); void box.offsetWidth;
  box.innerHTML = `<div class="ptop"><span>${VIEWS[k][0]}</span>${k === 'pc' ? '<button data-pop aria-label="Open in its own window" title="Open in its own window" style="margin-left:auto">⧉</button>' : ''}<button data-x aria-label="Close" title="Close (Esc)">×</button></div><div class="pbody"></div>`; view = VIEWS[k][1](box.lastChild); bubble.classList.toggle('tall', !!view.tall); place(); box.querySelector('[data-x]').focus({ focusVisible: false });
}
function close(back = true) { if (!on) return; on = ''; look(); view.stop(); view = null; bubble.classList.remove('paneled', 'tall'); place(); box.classList.add('out'); outT = setTimeout(() => { box.hidden = true; box.innerHTML = ''; }, 180); if (back) (from?.isConnected && from !== document.body ? from : inp).focus(); }
box.addEventListener('click', e => { if (e.target.closest('[data-x]')) close(); else if (e.target.closest('[data-pop]')) { close(false); cc.call('pc-win', 'open'); } });
tabsEl.addEventListener('click', e => { const b = e.target.closest('.chips button'); if (b) { e.stopImmediatePropagation(); open(b.dataset.p); } }, true);
// ahead of the chat's own keys (this file loads before cli.js)
addEventListener('keydown', e => { if (!on || e.isComposing) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return view.esc?.() || close(); }
  if (!box.contains(e.target)) return; e.stopImmediatePropagation(); if (!e.ctrlKey && !e.altKey && view.key?.(e.key, e)) e.preventDefault(); }, true);
cc.on('vis-menu', () => { if (document.body.classList.contains('game') && !appMode) return; tab = 'holo'; openInput(); on === 'vis' ? view.show() : open('vis'); });   // the hologram was put away: back to its menu
return { open, close, look, isOpen: () => !!on };
})();
