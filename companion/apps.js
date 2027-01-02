// The Apps menu (panel.js opens it): every app as a neon hexagon in a honeycomb, laid out like a smartwatch's. The ones near the pointer grow; a click dives into the icon.
// A new app = one line here; and its place in AT (x, y in cells)
window.APPS = (el, launch) => {
  const S = (d, solid) => `<svg viewBox="0 0 ${solid ? 24 : 16} ${solid ? 24 : 16}"${solid ? ' class="solid"' : ''} aria-hidden="true">${d}</svg>`, mark = q => document.querySelector(q + ' svg')?.querySelector('path')?.getAttribute('d') || '', AT = [[-.5, -.43], [.5, -.43], [-1, .43], [0, .43], [1, .43]];
  const LIST = [['spotify', 'Spotify', '#1ED760', document.querySelector('#np .splogo svg')?.outerHTML || ''],
    ['claude', 'claude.ai', '#FF8A5C', S(`<path d="${mark('#win .cllogo')}"/>`, true)],
    ['vis', 'Graphics', '#00F0FF', S('<path d="M2 6.5v3M5 3.5v9M8 5.5v5M11 2v12M14 6v4"/>')],
    ['stage', 'Sound stage', '#A78BFF', S('<circle cx="8" cy="10" r="2.2"/><path d="M3.6 8.2a5 5 0 0 1 8.8 0M1.4 5.6a8 8 0 0 1 13.2 0"/>')],
    ['pc', 'PC health', '#FF2E4D', S('<path d="M1 8.5h3.2l1.6-4.5 3 8.5 2-6 1 2H15"/>')]];
  el.innerHTML = `<div class="agrid">${LIST.map(([k, n, c, i], j) => `<button data-app="${k}" aria-label="${n}" style="--c:${c};--x:${AT[j][0]};--y:${AT[j][1]};--d:${Math.hypot(...AT[j]).toFixed(2)}">${i}</button>`).join('')}</div><div class="aname"><span></span><time></time></div>`;
  const grid = el.firstChild, all = [...grid.children], name = el.querySelector('.aname span'), clock = el.querySelector('time'); let goT = 0;
  const tick = () => { clock.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }, tickT = setInterval(tick, 5000); tick();
  const say = b => { name.textContent = b ? b.getAttribute('aria-label') : ''; }, held = () => grid.contains(document.activeElement) ? document.activeElement : null;
  // near the pointer = bigger, the far side = smaller
  const size = e => { const r = grid.getBoundingClientRect(), u = Math.min(104, r.width * .31, r.height * .35); all.forEach((b, j) => b.style.setProperty('--s', e ? (1.16 - .34 * Math.min(1, Math.hypot(e.clientX - r.left - r.width / 2 - AT[j][0] * u, e.clientY - r.top - r.height / 2 - AT[j][1] * u) / (2 * u))).toFixed(3) : 1)); }; size();
  grid.onpointermove = e => { size(e); say(e.target.closest('button') || held()); }; grid.onpointerleave = () => { size(); say(held()); }; grid.addEventListener('focusin', e => say(e.target));
  grid.onclick = e => { const b = e.target.closest('button'); if (!b || goT) return; grid.classList.add('going'); b.classList.add('go'); goT = setTimeout(() => launch(b.dataset.app), 180); };
  return { stop() { clearInterval(tickT); clearTimeout(goT); }, key(k) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (!d) return false; const at = held(); if (!at) { all[0].focus(); return true; }
    const p = AT[all.indexOf(at)], near = all.map((b, j) => [b, (AT[j][0] - p[0]) * d[0] + (AT[j][1] - p[1]) * d[1], Math.abs((AT[j][0] - p[0]) * d[1]) + Math.abs((AT[j][1] - p[1]) * d[0])]).filter(x => x[1] > .2).sort((a, b) => a[1] + a[2] * 1.5 - b[1] - b[2] * 1.5)[0]; near?.[0].focus(); return true; } };
};
