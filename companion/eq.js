// Equalizer: Spotify's own presets plus your own curves. Right-click the volume knob = the list; "Create your own" = the editor, drawn like the wallpaper's EQ;
// the big window's Spotify panel has a page for it (sp.js). main.js 'sp-eq' moves the sliders inside the Spotify app.
// Uses index.html globals: cc, bubble, appMode, volSay.
window.EQ = (() => {     // on window: index.html asks EQ?.isOpen() before this file has loaded
  const HZ = ['60', '150', '400', '1K', '2.4K', '15K'], FULL = ['60 Hz', '150 Hz', '400 Hz', '1 kHz', '2.4 kHz', '15 kHz'];
  // names and values from the Spotify desktop app 1.314
  const LIST = { flat: ['Flat', 0, 0, 0, 0, 0, 0], acoustic: ['Acoustic', 4.9, 3.95, 2.15, 1.75, 3.5, 2.15], bassBooster: ['Bass booster', 4.25, 3.5, 1.25, 0, 0, 0], bassReducer: ['Bass reducer', -4.25, -3.5, -1.25, 0, 0, 0],
    classical: ['Classical', 3.75, 3, -1.5, -1.5, 0, 3.75], dance: ['Dance', 6.55, 4.99, 1.92, 3.65, 5.15, 0], deep: ['Deep', 3.55, 1.75, 2.85, 2.5, 1.45, -2.15], electronic: ['Electronic', 3.8, 1.2, -2.15, 2.25, .85, 4.8],
    hiphop: ['Hip-hop', 4.25, 1.5, -1, -1, 1.5, 3], jazz: ['Jazz', 3, 1.5, -1.5, -1.5, 0, 3.75], latin: ['Latin', 3, 0, -1.5, -1.5, -1.5, 4.5], loudness: ['Loudness', 4, 0, -2, 0, -1, 1], lounge: ['Lounge', -1.5, -.5, 4, 2.5, 0, 1],
    piano: ['Piano', 2, 0, 3, 1.5, 3.5, 3.5], pop: ['Pop', -1, 0, 4, 4, 2, -1.5], rnb: ['R&B', 6.92, 5.65, -2.19, -1.5, 2.32, 3.75], rock: ['Rock', 4, 3, -.5, -1, .5, 4.5], smallSpeakers: ['Small speakers', 4.25, 3.5, 1.25, 0, -1.25, -4.25],
    spokenWord: ['Spoken word', -.47, 0, 3.46, 4.61, 4.84, 0], trebleBooster: ['Treble booster', 0, 0, 0, 1.25, 2.5, 5.5], trebleReducer: ['Treble reducer', 0, 0, 0, -1.25, -2.5, -5.5], vocalBooster: ['Vocal booster', -3, -3, 3.75, 3.75, 3, -1.5] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let st = { cur: null, mine: [] }; try { st = { ...st, ...JSON.parse(localStorage.spEq) }; } catch {}
  const keep = () => { localStorage.spEq = JSON.stringify(st); }, subs = [], changed = () => { keep(); [...subs].forEach(f => f()); };   // a copy: a page that's gone takes itself off the list
  const gains = k => k?.startsWith('my:') ? st.mine.find(m => m.name === k.slice(3))?.g : LIST[k]?.slice(1);
  const label = k => k === 'off' ? 'Off' : k?.startsWith('my:') ? k.slice(3) : LIST[k]?.[0] || 'your own curve, not saved';
  const same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < .06);
  // first time: whatever you had set in Spotify is kept as one of yours, so picking a preset never loses it
  let seeded = null;
  const seed = () => seeded ||= (async () => { if (st.seeded) return; const now = await cc.call('sp-eq-now').catch(() => null); if (!now) return;
    const hit = Object.keys(LIST).find(k => same(LIST[k].slice(1), now.g)); if (!hit) st.mine.push({ name: 'My Spotify curve', g: now.g });
    st.cur ??= now.on ? hit || 'my:My Spotify curve' : 'off'; st.seeded = 1; changed(); })();

  // ---- putting one on: one at a time, and only the newest pick if you click through several. going = the pick Spotify hasn't confirmed yet: drawn at once, undone if refused
  let say = t => volSay(t, 3000), busy = false, next = null, going = null; const ZERO = [0, 0, 0, 0, 0, 0], actual = () => ({ k: st.cur, g: st.cur === 'off' ? ZERO : gains(st.cur) || st.g || ZERO });
  const WHY = { closed: "Spotify didn't start", remote: 'music is playing on another device', game: 'game mode is on. Turn it off to change this', none: "couldn't find Spotify's equalizer", stuck: "Spotify didn't take it, try again" };
  async function put(k, g = gains(k)) {
    if (k !== 'off' && !g) return false; going = { k, g: g || ZERO }; changed(); if (busy) { next?.res(false); return new Promise(res => { next = { k, g, res }; }); }
    busy = true; say('EQ ' + (k ? label(k) : 'custom') + '…'); let r = 'stuck';
    const asked = (async () => { try { await seed(); r = await cc.call('sp-eq', k === 'off' ? null : g) || r; } catch {} return r === 'ok'; })(); ack(asked, appMode ? document.querySelector('.speqbtn') : volEl); await asked;
    busy = false; const n = next; next = null; if (r === 'ok') { st.cur = k; if (g) st.g = g; } if (!n) going = null; changed(); if (!n && r === 'ok') document.querySelectorAll('.eqcard.on, .eqnow').forEach(e => ack(asked, e));
    if (n) put(n.k, n.g).then(n.res); else say(r === 'ok' ? '✓ EQ ' + (k ? label(k) : 'custom') + ' is on in Spotify' : 'EQ: ' + (WHY[r] || WHY.stuck));
    return r === 'ok';
  }

  // ---- the board: the wallpaper's EQ (cyan bars on the horizon, red caps, reflection in the grid) with a handle on each of the six bands
  const smooth = (g, x) => { const p = Math.max(0, Math.min(5, x * 6 - .5)), i = Math.min(4, p | 0), f = p - i, e = f * f * (3 - 2 * f); return g[i] + (g[i + 1] - g[i]) * e; };
  function board(box, g, onEdit) {
    g = [...g]; box.classList.add('eqb'); box.innerHTML = '<canvas></canvas><div class="eqcols">' + HZ.map((h, i) => `<div role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="-12" aria-valuemax="12" aria-label="${FULL[i]}"><b></b><span>${h}</span></div>`).join('') + '</div>';
    const cv = box.querySelector('canvas'), x = cv.getContext('2d'), cols = [...box.querySelectorAll('.eqcols > div')], TOP = 24, LOW = .7;   // LOW: where the horizon sits
    const shown = [...g]; let fr = 0;
    const draw = () => { fr = 0; const W = box.clientWidth, H = box.clientHeight, D = devicePixelRatio || 1; if (!W) return; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
      let more = false; for (let i = 0; i < 6; i++) { const d = g[i] - shown[i]; if (Math.abs(d) > .03) { shown[i] += d * .35; more = true; } else shown[i] = g[i]; }
      x.setTransform(D, 0, 0, D, 0, 0); const hz = Math.round(H * LOW), bg = x.createRadialGradient(W / 2, H * .38, 0, W / 2, H / 2, Math.max(W, H) * .75);
      bg.addColorStop(0, '#0B1E4A'); bg.addColorStop(.55, '#06122E'); bg.addColorStop(1, '#020713'); x.fillStyle = bg; x.fillRect(0, 0, W, H); x.lineWidth = 1;
      for (let i = 0; i < 9; i++) { const f = (i / 9) ** 2.2, y = hz + (H - hz) * f; x.strokeStyle = `rgba(30, 79, 216, ${.12 + .4 * f})`; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
      x.strokeStyle = 'rgba(30, 79, 216, .28)'; for (let i = -14; i <= 14; i++) { x.beginPath(); x.moveTo(W / 2 + i * W * .036, hz); x.lineTo(W / 2 + i * W * .13, H); x.stroke(); }
      const at = v => (v + 12) / 24 * (hz - TOP), N = Math.max(36, Math.round(W / 10 / 6) * 6), px = i => Math.round(i * W / N * D) / D;   // whole screen pixels: a bar on half a pixel would be a paler blue
      x.setLineDash([3, 4]); x.strokeStyle = 'rgba(0, 240, 255, .25)'; x.beginPath(); x.moveTo(0, hz - at(0)); x.lineTo(W, hz - at(0)); x.stroke(); x.setLineDash([]);   // 0 dB
      for (let i = 0; i < N; i++) { const h = Math.round(Math.max(2, at(smooth(shown, (i + .5) / N)))), bx = px(i), bw = px(i + 1) - bx - 2;   // same colours, gaps and caps as the wallpaper's
        x.fillStyle = 'rgba(0, 240, 255, .75)'; x.fillRect(bx, hz - h, bw, h); x.fillStyle = 'rgba(0, 240, 255, .12)'; x.fillRect(bx, hz + 2, bw, Math.min(H - hz, h * .5));
        x.fillStyle = '#FF2E4D'; x.fillRect(bx, hz - h - 4, bw, 2); }
      x.fillStyle = 'rgba(0, 240, 255, .55)'; x.fillRect(0, hz - 1, W, 2); x.fillStyle = 'rgba(0, 0, 0, .18)'; for (let y = 0; y < H; y += 3) x.fillRect(0, y, W, 1);
      if (more) fr = requestAnimationFrame(draw); };
    const paint = () => { cols.forEach((c, i) => { const v = Math.round(g[i] * 10) / 10 || 0, t = (v > 0 ? '+' : '') + v; c.firstChild.textContent = t; c.setAttribute('aria-valuenow', v); c.setAttribute('aria-valuetext', t + ' dB'); }); fr ||= requestAnimationFrame(draw); };
    const set = (i, v) => { g[i] = Math.round(Math.max(-12, Math.min(12, v)) * 10) / 10; paint(); onEdit?.([...g]); };
    cols.forEach((c, i) => {
      const from = e => { const r = box.getBoundingClientRect(), v = (r.top + r.height * LOW - e.clientY) / (r.height * LOW - TOP) * 24 - 12; set(i, Math.abs(v) < .5 ? 0 : v); };   // catches on 0
      c.addEventListener('pointerdown', e => { if (e.button) return; c.setPointerCapture(e.pointerId); c.classList.add('drag'); from(e); }); c.addEventListener('pointermove', e => c.classList.contains('drag') && from(e));
      for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => c.classList.remove('drag')); c.addEventListener('dblclick', () => set(i, 0));
      c.addEventListener('wheel', e => { e.preventDefault(); set(i, g[i] - Math.sign(e.deltaY) * .5); }, { passive: false });
      c.addEventListener('keydown', e => { const d = { ArrowUp: .5, ArrowDown: -.5, PageUp: 3, PageDown: -3 }[e.key]; if (d) { e.preventDefault(); set(i, g[i] + d); } if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); cols[i + (e.key === 'ArrowRight' ? 1 : -1)]?.focus(); } });
    });
    new ResizeObserver(() => { fr ||= requestAnimationFrame(draw); }).observe(box); paint();
    return { get: () => [...g], load: v => { g = [...v]; paint(); } };
  }

  // ---- the two pop-ups (list and editor) share one box, in the look of the ☰ menu
  const box = document.createElement('div'); box.id = 'eqbox'; document.body.append(box); let outT = 0;
  const isOpen = () => box.matches('.show:not(.out)');
  function close() { if (!isOpen()) return; box.classList.add('out'); outT = setTimeout(() => { box.classList.remove('show', 'out'); box.innerHTML = ''; }, 160); }
  function place(at) { solo('eq'); clearTimeout(outT); box.classList.remove('out'); box.classList.add('show'); const w = box.offsetWidth, h = box.offsetHeight, r = at.getBoundingClientRect();
    box.style.left = Math.max(4, Math.min(innerWidth - w - 4, r.right - w + 4)) + 'px'; box.style.top = Math.max(4, Math.min(innerHeight - h - 4, r.bottom + 6 + h < innerHeight ? r.bottom + 6 : r.top - h - 6)) + 'px'; }
  async function menu(at) {
    if (isOpen()) return close(); await seed();
    const it = k => `<a role="button" tabindex="0" data-k="${esc(k)}" class="${k === st.cur ? 'on' : ''}">${esc(label(k))}</a>`;
    box.className = 'list'; box.innerHTML = `<div class="hd">${EXIT()}//EQUALIZER</div><div class="eqgrid">${['off', ...Object.keys(LIST)].map(it).join('')}</div>` +
      (st.mine.length ? `<div class="sec">YOURS</div><div class="eqgrid mine">${st.mine.map(m => `<span>${it('my:' + m.name)}<a role="button" tabindex="0" data-edit="${esc(m.name)}" title="edit" aria-label="Edit ${esc(m.name)}">✎</a></span>`).join('')}</div>` : '') +
      '<a role="button" tabindex="0" class="new" data-new="1">+ Create your own</a>';
    place(at); box.onclick = e => { const d = e.target.closest('a')?.dataset; if (!d) return; if (d.k) { close(); put(d.k); } else editor(at, d.edit); };
  }
  function editor(at, name, start) {            // name = one of yours to change; start = gains to begin from
    const old = st.mine.find(m => m.name === name);
    box.className = 'edit'; box.innerHTML = `<div class="hd">${EXIT()}//${old ? 'EDIT' : 'NEW'} EQ</div><div class="eqboard"></div><p class="eqhint">Drag the bars. Double-click one for 0.</p><form><input maxlength="40" spellcheck="false" placeholder="Name it" aria-label="Name"><p class="eqerr" role="alert"></p>
      <div class="eqbtns">${old ? '<button type="button" data-b="del" class="del">Delete</button>' : ''}<button type="button" data-b="flat">Flat</button><button type="button" data-b="try">Try it</button><button class="ok">Save</button></div></form>`;
    const f = box.querySelector('input'), err = box.querySelector('.eqerr'), b = board(box.querySelector('.eqboard'), old?.g || start || [0, 0, 0, 0, 0, 0]); place(at); f.value = old?.name || ''; f.focus(); f.oninput = () => { err.textContent = ''; }; let sure = false;
    box.onclick = e => { const a = e.target.closest('[data-b]'); if (!a) return; const w = a.dataset.b;
      if (w === 'flat') b.load([0, 0, 0, 0, 0, 0]); if (w === 'try') put(null, b.get());
      if (w === 'del') { if (!sure) { sure = true; a.textContent = 'Really?'; return; } st.mine = st.mine.filter(m => m !== old); if (st.cur === 'my:' + old.name) st.cur = null; changed(); close(); } };
    box.querySelector('form').onsubmit = e => { e.preventDefault(); const n = f.value.trim(); if (!n) { err.textContent = 'Give it a name first.'; return f.focus(); }
      if (st.mine.some(m => m !== old && m.name.toLowerCase() === n.toLowerCase())) { err.textContent = 'You already have one called that.'; return f.focus(); }
      const m = { name: n, g: b.get() }; if (old) { if (st.cur === 'my:' + old.name) st.cur = 'my:' + n; st.mine[st.mine.indexOf(old)] = m; } else st.mine.push(m); changed(); close(); put('my:' + n); };
  }
  box.addEventListener('click', e => { if (e.target.closest('.xit')) close(); });
  box.addEventListener('keydown', e => { e.stopPropagation(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('a')) { e.preventDefault(); e.target.click(); } });   // typing a name must not reach the chat; Esc: cli.js
  addEventListener('mousedown', e => { if (box.classList.contains('list') && !box.contains(e.target)) close(); }, true);   // the editor only closes by its exit button, Save or Esc

  // ---- the page in the Spotify panel
  const mini = g => { const p = Array.from({ length: 25 }, (_, i) => `${i * 4},${(20 - smooth(g, i / 24) * 1.5).toFixed(1)}`).join(' '); return `<svg viewBox="0 0 96 40" preserveAspectRatio="none"><path d="M0 20h96" stroke="rgba(0,240,255,.2)" stroke-dasharray="2 3"/><polyline points="${p}" fill="none" stroke="#00F0FF" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`; };
  function page(el) {
    el.innerHTML = '<h1 class="sphi">Equalizer</h1><p class="eqnow"></p><div class="eqboard"></div><div class="eqbtns"><button data-b="use" class="ok">Use this curve</button><button data-b="save">Save as my own</button><button data-b="off">Turn off</button></div><div class="eqcards"></div>';
    const b = board(el.querySelector('.eqboard'), (going || actual()).g, () => touched(true)), use = el.querySelector('[data-b=use]'), touched = on => { use.disabled = !on; }; touched(false);
    const card = k => `<div class="eqcard${going ? k === going.k ? ' wait' : '' : k === st.cur ? ' on' : ''}" role="button" tabindex="0" data-k="${esc(k)}">${mini(gains(k))}<b>${esc(label(k))}</b>${k.startsWith('my:') ? `<a role="button" tabindex="0" data-edit="${esc(k.slice(3))}" title="edit" aria-label="Edit ${esc(k.slice(3))}">✎</a>` : ''}</div>`;
    let was = JSON.stringify(going || actual()); const cards = () => { el.querySelector('.eqnow').textContent = going ? 'Setting in Spotify: ' + label(going.k) + '…' : 'On now: ' + label(st.cur);
      el.querySelector('.eqcards').innerHTML = `<h2>Yours</h2><div>${st.mine.map(m => card('my:' + m.name)).join('')}<div class="eqcard new" role="button" tabindex="0" data-new="1"><i>+</i><b>Create your own</b></div></div><h2>Spotify presets</h2><div>${Object.keys(LIST).map(card).join('')}</div>`; };
    const sync = () => { if (!el.isConnected) return subs.splice(subs.indexOf(sync), 1); cards(); const t = going || actual(), now = JSON.stringify(t); if (now !== was) { b.load(t.g); touched(false); was = now; } }; subs.push(sync); cards(); seed();
    el.onclick = e => { const n = e.target.closest('[data-b], [data-edit], [data-new], [data-k]'), d = n?.dataset; if (!d) return; e.stopPropagation();
      if (d.b === 'use') { const g = b.get(); put(null, g).then(ok => { if (!ok && !going && el.isConnected) { b.load(g); touched(true); } }); }   // refused: your curve stays, to try again
      else if (d.b === 'save') editor(n, null, b.get()); else if (d.b === 'off') put('off'); else if (d.edit) editor(n, d.edit); else if (d.new) editor(n); else put(d.k); };
    el.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.stopPropagation(); e.target.click(); } };
  }
  return { menu, page, label, watch: f => { const g = () => f(st.cur); subs.push(g); g(); }, close, isOpen, box, LIST, sayWith: f => { const was = say; say = t => f(t) || was(t); } };
})();
volEl.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); appMode ? EQ.open() : EQ.menu(volEl); });   // big window: its own page there (claude.ai's view would cover a pop-up)
