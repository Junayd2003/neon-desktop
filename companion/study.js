// The study desk (MODE menu, or a PDF picked in the search box): your PDF on the left, questions about the page on show on the right. desk.js holds the PDF and the reader.
const STUDY = (() => {
const el = document.createElement('div'); el.id = 'study'; bubble.append(el);
el.innerHTML = `<div class="sbar"><button data-s="close" title="Back to the chat">‹ CHAT</button><b class="sname"></b><span class="spage"></span><i></i><button data-s="timer" title="Focus mode for 25 minutes: blocked apps stay closed"></button><button data-s="home" title="Open another PDF">PDFS</button></div>
<div class="smain"><div class="spdf"><img alt="" hidden><div class="shome"></div></div><div class="sask"><div class="snote">He sees the page on show and nothing else. Here he can't run commands, save files or send anything. Your question and the page go to Claude.</div><div class="slog" role="log" aria-live="polite"></div><form><textarea rows="2" aria-label="Ask about this page" placeholder="Ask about this page" maxlength="4000"></textarea><button>ASK</button></form></div></div>`;
const $ = q => el.querySelector(q), pane = $('.spdf'), still = $('.spdf img'), log = $('.slog'), ta = $('textarea'), home = $('.shome');
let on = false, doc = null, hist = [], cur = null, covered = false, n = 0;
const place = () => { if (!on || !doc || covered) return; const r = pane.getBoundingClientRect(); if (r.width > 20) cc.call('study', { op: 'place', b: { x: r.x + 1, y: r.y + 1, width: r.width - 2, height: r.height - 2 } }); };
new ResizeObserver(place).observe(pane);
// menus and the search box are drawn under the PDF: a still picture stands in while one is open
const over = () => menuEl.classList.contains('show') || !!window.FIND_OPEN?.();
async function cover() { const c = on && !!doc && over(); if (c === covered) return; covered = c; const me = ++n; if (c) { const u = await cc.call('study', { op: 'cover' }); if (me === n && u) { still.src = u; still.hidden = false; } } else { place(); setTimeout(() => { if (me === n) still.hidden = true; }, 120); } }
new MutationObserver(cover).observe(menuEl, { attributes: true, attributeFilter: ['class'] }); new MutationObserver(cover).observe(document.getElementById('find'), { attributes: true, attributeFilter: ['hidden'] });
function bar() { $('.sname').textContent = doc ? doc.n : 'Study desk'; $('.spage').textContent = doc ? 'page ' + doc.page : ''; const f = cfg.focus, m = f?.until ? Math.max(1, Math.ceil((f.until - Date.now()) / 6e4)) : 0; $('[data-s=timer]').textContent = m ? m + ' MIN LEFT' : f ? 'FOCUS ON' : '25 MIN FOCUS'; ta.disabled = !doc; $('form button').textContent = cur ? 'STOP' : 'ASK'; }
setInterval(() => on && bar(), 15000); cc.on('settings', () => setTimeout(bar));
async function start(msg = '') {
  doc = null; hist = []; cur = null; log.innerHTML = ''; still.hidden = true; await cc.call('study', { op: 'close' }); const l = await cc.call('study', { op: 'list' }) || []; home.hidden = false; bar();
  home.innerHTML = `${msg ? `<p class="serr" role="alert">${esc(msg)}</p>` : ''}<button class="sopen" data-s="pick">Open a PDF</button>${l.length ? '<h3>Carry on</h3>' : '<p>Lecture notes, a problem sheet, or a PDF exported from Goodnotes.</p>'}`;
  for (const x of l) { const b = document.createElement('button'); b.className = 'srec'; b.innerHTML = '<span></span><small></small>'; b.firstChild.textContent = x.n; b.lastChild.textContent = 'page ' + x.p; b.onclick = () => load(cc.call('study', { op: 'open', f: x.f })); home.append(b); }
}
async function load(p) { let r; try { r = await p; } catch { r = { err: 'That PDF could not be opened.' }; } if (!r) return; if (r.err) return start(r.err); show(r); }
function show(r) { doc = r; hist = []; cur = null; log.innerHTML = ''; home.hidden = true; covered = false; bar(); place(); cover(); ta.focus(); }
function add(cls, t) { const d = document.createElement('div'); d.className = cls; d.textContent = t; log.append(d); log.scrollTop = 1e9; return d; }
async function ask() {
  if (cur) return cc.call('study', { op: 'stop' }); const q = ta.value.trim(); if (!q || !doc) return; ta.value = ''; add('sq', q); cur = { q, a: '', d: add('sa', '…') }; bar(); const mine = cur;
  let bad; try { bad = await cc.call('study', { op: 'ask', q, hist }); } catch { bad = 'That did not work. Try again.'; } if (bad && cur === mine) { cur.d.textContent = bad; cur.d.className = 'serr'; cur = null; ta.value = q; bar(); }
}
cc.on('study', m => {
  if ('on' in m) { on = m.on; document.body.classList.toggle('studying', on); if (!on) { doc = null; cur = null; covered = false; still.hidden = true; } else if (m.doc) show(m.doc); else if (m.err || !doc) start(m.err); return; }
  if (m.page && doc) { doc.page = m.page; return bar(); } if (!cur) return;
  if (m.d) { cur.a += m.d; const low = log.scrollHeight - log.scrollTop - log.clientHeight < 60; cur.d.innerHTML = md(cur.a); if (low) log.scrollTop = 1e9; }
  if (m.done) { if (cur.a) hist.push({ q: cur.q, a: cur.a }); if (m.err) add('serr', m.err); else if (!cur.a) cur.d.textContent = 'Stopped.'; cur = null; bar(); }
});
$('form').onsubmit = e => { e.preventDefault(); ask(); };
el.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target === ta) { e.preventDefault(); if (!cur) ask(); } });
el.addEventListener('click', e => { const s = e.target.closest('[data-s]')?.dataset.s; if (s === 'close') cc.call('study', { op: 'off' }); if (s === 'home') start(); if (s === 'pick') load(cc.call('study', { op: 'pick' })); if (s === 'timer') cc.call('cmd', { c: 'FOCUS', arg: cfg.focus ? 'off' : '25' }); });
return { open: a => cc.call('study', { op: 'on', ...a }), isOpen: () => on };
})();
