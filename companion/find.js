// The search box (Ctrl+Space, or FIND in the tab row): apps, files, vault notes, switches, sums and plots. finder.js in the main process does the looking.
const FIND = (() => {
// sums and plots: a small parser, never eval. Grammar: sum > product (2x, 3(x+1) allowed) > minus > power > value
const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs }, num = v => Number.isFinite(v) ? String(+v.toPrecision(12)) : 'not defined';
function calc(src) {
  const t = src.toLowerCase().replace(/^\s*(y\s*=|=)/, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').match(/\d+\.?\d*|\.\d+|[a-z]+|\S/g) || []; let i = 0, plot = false, ops = 0; if (src.length > 200) return null;
  const bin = (op, a, b) => (ops++, { '+': x => a(x) + b(x), '-': x => a(x) - b(x), '*': x => a(x) * b(x), '/': x => a(x) / b(x), '^': x => a(x) ** b(x) })[op];
  const sum = () => { let a = prod(); while (t[i] === '+' || t[i] === '-') a = bin(t[i++], a, prod()); return a; };
  const prod = () => { let a = neg(); for (;;) { if (t[i] === '*' || t[i] === '/') a = bin(t[i++], a, neg()); else if (t[i] === '(' || /^[a-z]/.test(t[i] || '')) a = bin('*', a, pow()); else return a; } };
  const neg = () => { if (t[i] !== '-') return pow(); i++; const a = neg(); return x => -a(x); };
  const pow = () => { const a = val(); return t[i] === '^' ? (i++, bin('^', a, neg())) : a; };
  const val = () => { const k = t[i++]; if (k === '(') { const a = sum(); if (t[i++] !== ')') throw 0; return a; } if (/^[\d.]*\d\.?$/.test(k || '')) { const n = +k; return () => n; } if (k === 'x') { plot = true; return x => x; } if (k === 'pi') return () => Math.PI; if (k === 'e') return () => Math.E;
    if (Object.hasOwn(FN, k || '') && t[i] === '(') { i++; const a = sum(); if (t[i++] !== ')') throw 0; ops++; return x => FN[k](a(x)); } throw 0; };
  try { const f = sum(); return i === t.length && ops ? { f, plot } : null; } catch { return null; }   // not a sum: treated as an ordinary search
}
function plot(f) {
  const N = 400, ys = Array.from({ length: N + 1 }, (_, i) => f(-10 + i / 20)), ok = ys.filter(Number.isFinite).sort((a, b) => a - b); if (!ok.length) return '<div class="none">Nothing to draw between -10 and 10.</div>';
  let lo = ok[ok.length * .04 | 0], hi = ok[ok.length * .96 | 0]; if (hi - lo < 1e-9) { lo--; hi++; } const p = (hi - lo) * .1, Y = v => (150 - (v - lo + p) / (hi - lo + 2 * p) * 150).toFixed(1); let d = '', pen = 0, last = 0;
  ys.forEach((v, i) => { const ok = Number.isFinite(v) && v > lo - 3 * p && v < hi + 3 * p && !(pen && Math.abs(v - last) > (hi - lo) * .8); if (ok) d += (pen ? 'L' : 'M') + i + ' ' + Y(v); pen = ok; last = v; });
  return `<svg class="plot" viewBox="0 0 400 150" preserveAspectRatio="none" role="img" aria-label="Plot, y from ${num(+lo.toPrecision(3))} to ${num(+hi.toPrecision(3))}"><path d="M200 0V150M0 ${Y(0)}H400" stroke="rgba(0,240,255,.3)" vector-effect="non-scaling-stroke"/><path d="${d}" stroke="#00F0FF" vector-effect="non-scaling-stroke"/></svg><div class="fy">y from about ${num(+lo.toPrecision(3))} to ${num(+hi.toPrecision(3))}</div>`;
}


const box = document.createElement('div'); box.id = 'find'; box.hidden = true; bubble.append(box);
const ACT = [['Focus mode', () => cfg.focus ? 'on' : 'off', () => cc.call('mode', cfg.focus ? 'off' : 'focus')], ['Game mode', () => cfg.game === 'on' ? 'on' : 'off', () => cc.call('mode', cfg.game === 'on' ? 'off' : 'game')],
  ['Vignette', () => cfg.vignette ? 'on' : 'off', () => cc.call('vignette', !cfg.vignette)], ['New chat', () => '', () => newTab()],
  ['PC health', () => 'memory, CPU, disk', PLAY.health, 'PC'], ['Music visualiser', () => "moves to this PC's sound", PLAY.visual, 'PLAY'], ['Ice Runner', () => cfg.focus ? 'off in Focus mode' : 'mini game', PLAY.game, 'PLAY']];
let cal = null, view = null, on = false, list = [], sel = 0, n = 0, timer = 0, from = null, q, res, msg;
function open() {
  if (on) { if (view) back(); return q.select(); } closeMenu(); on = true; from = document.activeElement; bubble.classList.add('finding'); box.hidden = false;
  box.innerHTML = '<input role="combobox" aria-expanded="true" aria-controls="fres" aria-label="Find an app, file or note, or do a sum" placeholder="Find an app, file or note, or do a sum" spellcheck="false" autocomplete="off" maxlength="200"><div id="fres" role="listbox" aria-label="Results"></div><div class="fmsg" role="status"></div>';
  [q, res, msg] = box.children; q.oninput = look; cc.call('find', ''); look(); q.focus(); cc.call('today').then(v => { cal = v; if (on && !view && q.isConnected && !q.value.trim()) look(); }, () => {});
}
// the empty box: what's due. The date is the row's label
const day = e => { const d = new Date(e.at), n = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5); return n < 1 ? 'TODAY' : n === 1 ? 'TMRW' : n < 7 ? d.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase() : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase(); };
const due = () => !cal ? [] : !cal.on ? [{ k: 'link', n: 'Add your Canvas calendar', s: 'shows deadlines here' }] : [...(cal.l || []).map(e => ({ k: 'due', b: day(e), n: e.n, url: e.url, late: e.due && e.at < Date.now(), s: (e.due ? 'due ' : '') + (e.day ? 'all day' : new Date(e.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })) })), ...(cal.l && !cal.l.length ? [{ k: 'due', b: '', n: 'Nothing in your calendar for the next 14 days', s: '' }] : [])];
function linkForm() {                     // the link is a secret: typed as a password, never shown again
  n++; clearTimeout(timer); list = []; res.innerHTML = `<form class="fcal"><p>In Canvas, open Calendar, then Calendar feed, and copy the link. It is stored encrypted on this PC. Don't share it: anyone who has it can read your calendar.</p><input type="password" aria-label="Canvas calendar link" placeholder="https://" autocomplete="off" spellcheck="false"><button>Save</button>${cal?.on ? '<button type="button">Remove calendar</button>' : ''}</form>`;
  const f = res.firstChild, i = f.querySelector('input'), [go, rm] = f.querySelectorAll('button'); i.focus();
  const done = async a => { go.disabled = true; msg.textContent = 'One moment…'; let v; try { v = await cc.call('today', a); } catch { v = { err: 'That could not be saved.' }; } if (!f.isConnected) return; go.disabled = false; msg.textContent = v.err || ''; if (!v.err) { cal = v; look(); q.focus(); } };
  f.onsubmit = e => { e.preventDefault(); done({ op: 'link', url: i.value }); }; if (rm) rm.onclick = () => done({ op: 'forget' });
}
// a view (play.js) takes the place of the list; Esc or typing in the box goes back
function show(go) { n++; clearTimeout(timer); list = []; q.value = ''; msg.innerHTML = '<button>‹ Back (Esc)</button>'; box.classList.add('view'); view = go(res) || {}; }
function back() { view.stop?.(); view = null; box.classList.remove('view'); res.innerHTML = ''; look(); q.focus(); }
function close(back = true) { if (!on) return; view?.stop?.(); view = null; box.classList.remove('view'); on = false; n++; clearTimeout(timer); box.hidden = true; box.innerHTML = ''; bubble.classList.remove('finding'); if (back) (from?.isConnected && from !== document.body ? from : inp).focus(); }
function look() {
  if (view) { view.stop?.(); view = null; box.classList.remove('view'); }
  const t = q.value.trim(), c = t && calc(t), me = ++n, hit = x => (' ' + x.toLowerCase()).includes(' ' + t.toLowerCase()); clearTimeout(timer); msg.textContent = '';
  const first = [...(c ? [{ k: 'calc', n: c.plot ? 'Plot of ' + t : '= ' + num(c.f(0)), s: c.plot ? 'x from -10 to 10' : 'Enter keeps the answer', c }] : [])], acts = ACT.filter(a => hit(a[0])).map(a => ({ k: 'act', n: a[0], s: a[1](), go: a[2], v: a[3] }));
  const last = t && !c ? [{ k: 'ask', n: 'Ask him: ' + t }, { k: 'web', n: 'Search the web: ' + t, s: 'opens your browser' }, { k: 'save', n: 'Save as a note: ' + t, s: 'to your vault' }] : [];
  sel = 0; const keep = list.filter(x => x.id && t && x.n.toLowerCase().includes(t.toLowerCase())); draw([...first, ...(t ? [] : due()), ...keep, ...acts, ...(!t && cal?.on ? [{ k: 'link', n: 'Calendar', s: cal.at ? 'read at ' + new Date(cal.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + ' · change' : 'change' }] : []), ...last]); if (!t && cal?.bad) msg.textContent = cal.bad;   // what still fits stays until the answer is in, so the list doesn't flicker
  if (!t) return; const ask = async () => { let l; try { l = await cc.call('find', t); } catch { l = null; } if (me !== n) return; const more = l?.more; l = l?.l; if (more) timer = setTimeout(ask, 600); if (!l) msg.textContent = 'Searching this PC failed. Try again.'; const was = list[sel]; draw([...first, ...(l || []), ...acts, ...last]); if (sel && was) { sel = Math.max(0, list.findIndex(x => x.n === was.n && x.k === was.k)); mark(); } if (more) msg.textContent = 'Still reading your files…'; else if (l) msg.textContent = ''; }; timer = setTimeout(ask, 60);
}
function draw(l) {
  list = l; const g = l[0]?.c?.plot ? plot(l[0].c.f) : '';
  res.innerHTML = g + l.map((x, i) => `<div class="fr${x.off || x.late ? ' off' : ''}" id="fo${i}" data-i="${i}" role="option"><b>${{ app: 'APP', file: 'FILE', note: 'NOTE', act: x.v || 'SWITCH', calc: 'SUM', ask: 'ASK', web: 'WEB', link: 'SETUP', save: 'NOTE' }[x.k] ?? esc(x.b)}</b><span>${esc(x.n)}</span><small>${esc(x.s || '')}</small></div>`).join(''); mark();
}
function mark() { sel = Math.max(0, Math.min(sel, list.length - 1)); res.querySelectorAll('.fr').forEach((d, i) => { d.classList.toggle('sel', i === sel); d.setAttribute('aria-selected', i === sel); }); q.setAttribute('aria-activedescendant', list.length ? 'fo' + sel : ''); res.querySelector('.sel')?.scrollIntoView({ block: 'nearest' }); }
async function pick(i) {
  const x = list[i], t = q.value.trim(); if (!x) return;
  if (x.k === 'calc') { if (!x.c.plot && x.n !== '= not defined') { q.value = x.n.slice(2); look(); } return; }
  if (x.k === 'link') return linkForm(); if (x.k === 'due') { if (x.url) { close(); cc.call('today', { op: 'open', url: x.url }); } return; }
  if (x.k === 'save') { let v; try { v = await cc.call('note', t); } catch { v = { err: 'That could not be saved.' }; } if (!on) return; if (v.err) { msg.textContent = v.err; return; } q.value = ''; look(); msg.textContent = 'Saved to ' + v.ok; return; }
  if (x.k === 'act') { if (x.v) { if (x.go === PLAY.game && cfg.focus) { msg.textContent = 'Games are off in Focus mode.'; return; } return show(x.go); } close(); return x.go(); }
  if (x.k === 'ask') { close(false); if (inp.value.trim()) { inp.value += ' ' + t; return inp.focus(); } inp.value = t; inp.focus(); return submit(); }   // a half-written message is never sent by accident
  const me = n; let bad; try { bad = await cc.call('find-open', x.k === 'web' ? { web: t } : { id: x.id }); } catch { bad = 'That could not be opened.'; } if (me !== n || !on) return; if (bad) msg.textContent = bad; else close();
}
box.addEventListener('click', e => { if (view && msg.contains(e.target)) return back(); const r = e.target.closest('.fr'); if (r) pick(+r.dataset.i); });
// ahead of the chat's own keys (this file loads before cli.js)
addEventListener('keydown', e => {
  if (e.key === ' ' && e.ctrlKey && !e.altKey && !e.shiftKey && bubble.classList.contains('show')) { e.preventDefault(); e.stopImmediatePropagation(); return on ? close() : open(); }
  if (!on || e.isComposing) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return view ? back() : close(); }
  if (view && e.target !== q) { e.stopImmediatePropagation(); if (!e.ctrlKey && !e.altKey && view.key?.(e.key)) e.preventDefault(); return; }
  if (e.target !== q) return; e.stopImmediatePropagation();
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); sel = (sel + d + list.length) % (list.length || 1); mark(); } else if (e.key === 'Enter') { e.preventDefault(); pick(sel); } else if (e.key === 'Tab') e.preventDefault();
}, true);
tabsEl.addEventListener('click', e => { if (e.target.closest('.fnd')) { e.stopImmediatePropagation(); open(); } }, true);
return { open, close, isOpen: () => on, calc };
})();
