// cli.js: Claude Code's terminal feel for the companion's chat, in its own neon look (cyan = accent, red = alerts).
// Loaded after index.html's script and uses its globals (say, inp, tab(), busy, asks, cur, cfg, ask, line, esc, ...).
// Transcript blocks with markers, markdown, ⏺ tool lines with ⎿ results / diffs / todos, a working line, one dim footer of hints
// that only show when they apply, pickers (/ @ ctrl+r, alt+r rewind), history, paste chips, ! shell mode and Shift+Tab modes.
const $ = id => document.getElementById(id);
const spinEl = $('spin'), footL = $('fl'), footR = $('fr'), queueEl = $('queue'), pickEl = $('pick'), cheatEl = $('cheat'),
  todoEl = $('todo'), pillEl = $('pill'), inrow = $('inrow');
const CP = () => cfg.style === 'cyberpunk';
const HOME_RE = /^C:[\\/]Users[\\/][^\\/]+[\\/]?/i;
const short = p => String(p || '').replace(HOME_RE, '~/').replace(/\\/g, '/');
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(Math.round(n));

// ---------------- markdown (no libraries: headings, lists, quotes, tables, code with light highlighting) ----------------
const KW = 'const|let|var|function|return|if|else|elif|for|while|do|import|from|export|default|class|new|async|await|def|in|of|try|catch|except|finally|throw|raise|true|false|null|undefined|None|True|False|self|this|param|foreach|switch|case|break|continue|lambda|with|as|yield|public|private|static|void|int|string|bool|fn|pub|use|mut|struct|impl|echo|then|fi|done|esac';
function hl(code, lang) {
  const hash = /^(py|python|sh|bash|zsh|ps1?|powershell|pwsh|ya?ml|toml|r|rb|ruby|dockerfile|make|conf|ini)$/i.test(lang || '');
  const re = new RegExp('(' + (hash ? '#[^\\n]*|' : '') + '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|<!--[\\s\\S]*?-->)|("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`\\\\])*`)|\\b(' + KW + ')\\b|\\b(\\d+(?:\\.\\d+)?)\\b', 'g');
  let out = '', i = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(i, m.index)) + `<span class="hl-${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'}">${esc(m[0])}</span>`; i = m.index + m[0].length;
  }
  return out + esc(code.slice(i));
}
function inl(s) {                                         // inline: `code`, **bold**, *em*, [text](url)
  return s.split(/(`[^`\n]+`)/).map((p, i) => i % 2 ? '<code>' + esc(p.slice(1, -1)) + '</code>' : esc(p)
    .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, (_, a, b) => '<strong>' + (a || b) + '</strong>')
    .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)|(^|[^_\w])_([^_\n]+)_(?!\w)/g, (_, a, b, c, d) => (a ?? c ?? '') + '<em>' + (b || d) + '</em>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s"]+)\)/g, '<a href="$2">$1</a>')).join('');
}
function md(src) {
  const L = String(src || '').replace(/\r/g, '').split('\n'), out = []; let para = [], list = null;
  const flushP = () => { if (para.length) out.push('<p>' + inl(para.join('\n')).replace(/\n/g, '<br>') + '</p>'); para = []; };
  const flushL = () => { if (list) out.push(`<${list.t}>` + list.items.map(x => '<li>' + inl(x) + '</li>').join('') + `</${list.t}>`); list = null; };
  for (let i = 0; i < L.length; i++) {
    const l = L[i], f = l.match(/^\s*```\s*([\w+#.-]*)/);
    if (f) { flushP(); flushL(); const code = []; while (++i < L.length && !/^\s*```/.test(L[i])) code.push(L[i]);
      out.push('<pre><code>' + hl(code.join('\n'), f[1]) + '</code></pre>'); continue; }
    let m;
    if ((m = l.match(/^(#{1,4})\s+(.*)/))) { flushP(); flushL(); out.push(`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`); continue; }
    if (/^\s*([-*_])\s*\1\s*\1[\s\1]*$/.test(l)) { flushP(); flushL(); out.push('<hr>'); continue; }
    if ((m = l.match(/^\s*>\s?(.*)/))) { flushP(); flushL(); out.push('<blockquote>' + inl(m[1]) + '</blockquote>'); continue; }
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|?[\s:|-]+\|?\s*$/.test(L[i + 1] || '') && /-/.test(L[i + 1] || '')) {   // table
      flushP(); flushL(); const row = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      let h = '<table><tr>' + row(l).map(c => '<th>' + inl(c) + '</th>').join('') + '</tr>'; i++;
      while (i + 1 < L.length && /^\s*\|.*\|\s*$/.test(L[i + 1])) h += '<tr>' + row(L[++i]).map(c => '<td>' + inl(c) + '</td>').join('') + '</tr>';
      out.push(h + '</table>'); continue; }
    if ((m = l.match(/^\s*(?:([-*+])|(\d+)[.)])\s+(.*)/))) { flushP(); const t = m[1] ? 'ul' : 'ol';
      if (!list || list.t !== t) { flushL(); list = { t, items: [] }; } list.items.push(m[3]); continue; }
    if (!l.trim()) { flushP(); flushL(); continue; }
    if (list && /^\s{2,}\S/.test(l)) { list.items[list.items.length - 1] += ' ' + l.trim(); continue; }   // wrapped list item
    flushL(); para.push(l);
  }
  flushP(); flushL(); return out.join('');
}
function renderMd(el) {
  const stick = atBottom(); el.classList.add('md'); el.innerHTML = md(el.raw ?? el.textContent);
  if (el === cur) shown = target.length; if (stick) say.scrollTop = 1e9;
}
document.addEventListener('click', e => {                 // links open in the browser, never inside the companion
  const a = e.target.closest('a[href]'); if (!a) return; e.preventDefault(); cc.call('open', a.href);
});

// ---------------- tool lines: ⏺ Name(args) · ⎿ result · diffs · todos · agent groups ----------------
const NAMES = { Edit: 'Update', MultiEdit: 'Update', TodoWrite: 'Update Todos', Task: 'Agent', WebFetch: 'Fetch', WebSearch: 'Web Search', NotebookEdit: 'Update' };
function argOf(name, i = {}) {
  if (/^(Read|Write|Edit|MultiEdit|NotebookEdit)$/.test(name)) return short(i.file_path || i.notebook_path);
  if (name === 'Bash' || name === 'PowerShell') return i.command;
  if (name === 'Grep') return i.pattern + (i.path ? '" in ' + short(i.path) : '') ;
  if (name === 'Glob') return i.pattern;
  if (name === 'Agent' || name === 'Task') return i.description || i.prompt;
  if (name === 'TodoWrite') return '';
  const v = i.url || i.query || i.pattern || i.description || i.command || i.file_path || i.action || Object.values(i).find(x => typeof x === 'string');
  return v || '';
}
function toolStart(t) {
  const name = t.name.replace(/^mcp__(claude_ai_)?/, '').replace(/__/g, ' · '), i = t.input || {};
  let el = t.id && toolEls.get(t.id);
  if (!el) {
    el = document.createElement('div'); el.className = 'tl run';
    el.innerHTML = '<div class="hd"><span class="bl">⏺</span><span class="nm"></span><span class="ar"></span></div><div class="rs" hidden></div><div class="more" hidden></div><pre class="full"></pre>' +
      (/^(Agent|Task)$/.test(t.name) ? '<div class="kids"></div>' : '');
    el.querySelector('.hd').addEventListener('click', () => el.classList.toggle('open'));
    const host = t.parent && toolEls.get(t.parent);
    if (host) (host.querySelector(':scope > .kids') || host).appendChild(el);
    else { const stick = atBottom(); actAdd(el); if (stick || bg) say.scrollTop = 1e9; }   // into the activity group; the '...' stays last
    if (t.id) { toolEls.set(t.id, el); if (toolEls.size > 400) toolEls.delete(toolEls.keys().next().value); }   // cap: kept every tool's DOM forever (oldest ones never get children)
  }
  el.tool = t.name; if (!t.early) el.input = i;
  el.querySelector('.nm').textContent = NAMES[t.name] || name;
  const a = argOf(t.name, i); el.querySelector('.ar').textContent = a ? '(' + String(a).replace(/\s+/g, ' ').slice(0, 110) + ')' : '';
  if (t.name === 'TodoWrite' && Array.isArray(i.todos)) { tab().todos = i.todos; drawTodos(); let d = el.querySelector('.todo');
    if (!d) { d = document.createElement('div'); d.className = 'todo'; el.appendChild(d); } d.innerHTML = todoHtml(i.todos); }
  if (!t.early && (t.name === 'Edit' || t.name === 'MultiEdit' || t.name === 'Write')) el.pending = true;
  return el;
}
// ---- activity group: consecutive tool calls / thinking (any provider) share one block showing only the latest; ▾ N opens them all
function actAdd(el) {
  let g = say.lastElementChild; if (g && g === cur && placeholder) g = g.previousElementSibling;
  if (!g || !g.classList.contains('act')) {
    g = document.createElement('div'); g.className = 'act'; g.innerHTML = '<div class="ab"></div><div class="ah"></div>';
    g.querySelector('.ah').addEventListener('click', () => { g.classList.toggle('open'); actCount(g); });
    say.appendChild(g);
  }
  g.querySelector(':scope > .ab').appendChild(el); if (cur && placeholder) say.appendChild(cur); actCount(g);
}
function actCount(g) { const n = g.querySelector(':scope > .ab').children.length; g.classList.toggle('multi', n > 1); g.querySelector(':scope > .ah').textContent = (g.classList.contains('open') ? '▴' : '▾') + (n > 1 ? ' ' + n + ' steps' : ' details'); }   // always there: opens every technical detail
function setRes(el, text, more, full) {
  const rs = el.querySelector('.rs'), mo = el.querySelector('.more');
  rs.hidden = !text; rs.textContent = text || ''; mo.hidden = !more; mo.textContent = more || ''; el.querySelector('.full').textContent = full || '';
}
function toolResult(r) {
  const el = toolEls.get(r.id); if (!el) return;
  const txt = String(r.text || ''), full = el.querySelector('.full');
  if (r.add) { full.textContent += (full.textContent ? '\n' : '') + txt; return; }   // an agent's own words: inside its group
  el.classList.remove('run'); el.classList.add(r.err ? 'err' : 'ok');
  const lines = txt.replace(/\s+$/, '').split('\n'), n = lines.filter(x => x.trim()).length, i = el.input || {}, t = el.tool;
  const preview = k => setRes(el, lines.slice(0, k).join('\n') || '(no output)', lines.length > k ? `… +${lines.length - k} lines (ctrl+o to expand)` : '', txt.slice(0, 20000));
  if (r.err) return preview(3);
  if (t === 'Read') return setRes(el, 'Read ' + plural(lines.length, 'line'), '', txt.slice(0, 20000));
  if (t === 'Grep' || t === 'Glob') return setRes(el, /^No (files|matches)/.test(txt) ? txt.split('\n')[0] : 'Found ' + plural(n, t === 'Glob' ? 'file' : 'line'), n ? '(ctrl+o to expand)' : '', txt.slice(0, 20000));
  if (t === 'TodoWrite') return setRes(el, '', '', '');
  if (t === 'Agent' || t === 'Task') {
    const s = r.stats; full.textContent = txt.slice(0, 20000) + (full.textContent ? '\n\n' + full.textContent : '');
    return setRes(el, s ? `Done (${plural(s.tools || 0, 'tool use')} · ${fmtK(s.tokens || 0)} tokens · ${Math.round((s.ms || 0) / 1000)}s)` : 'Done', '(ctrl+o to expand)', full.textContent);
  }
  if (t === 'Edit' || t === 'MultiEdit' || t === 'Write' || t === 'NotebookEdit') return drawDiff(el, r.patch, i);
  preview(3);
}
// ---- inline diff: numbered lines, red removals, green additions
function lineDiff(a, b) {                                 // tiny LCS line diff for when no patch came with the result
  a = a.split('\n'); b = b.split('\n'); if (a.length * b.length > 60000) return [...a.map(x => '-' + x), ...b.map(x => '+' + x)];
  const T = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let x = a.length - 1; x >= 0; x--) for (let y = b.length - 1; y >= 0; y--) T[x][y] = a[x] === b[y] ? T[x + 1][y + 1] + 1 : Math.max(T[x + 1][y], T[x][y + 1]);
  const o = []; let x = 0, y = 0;
  while (x < a.length || y < b.length) {
    if (x < a.length && y < b.length && a[x] === b[y]) { o.push(' ' + a[x]); x++; y++; }
    else if (x < a.length && (y >= b.length || T[x + 1][y] >= T[x][y + 1])) o.push('-' + a[x++]); else o.push('+' + b[y++]);   // removals first, like the terminal
  }
  return o;
}
function drawDiff(el, patch, i) {
  const file = short(i.file_path || i.notebook_path); let hunks = patch && patch.length ? patch : null;
  if (!hunks) {                                            // no patch: build one from the call itself (no real line numbers)
    const edits = i.edits || (i.old_string != null ? [i] : null);
    hunks = edits ? edits.map(e => ({ lines: lineDiff(e.old_string || '', e.new_string || '') })) : i.content != null ? [{ newStart: 1, lines: String(i.content).split('\n').map(x => '+' + x) }] : [];
  }
  let add = 0, rem = 0, rows = [], cap = 60;
  hunks.forEach((h, k) => {
    let o = h.oldStart, nn = h.newStart; if (k) rows.push('<div class="gap">      ⋮</div>');
    for (const l of h.lines) { const c = l[0], s = esc(l.slice(1)), num = v => `<i>${v ?? ''}</i>`;
      if (c === '-') { rem++; rows.push(`<div class="r">${num(o)}- ${s}</div>`); if (o != null) o++; }
      else if (c === '+') { add++; rows.push(`<div class="a">${num(nn)}+ ${s}</div>`); if (nn != null) nn++; }
      else { rows.push(`<div>${num(nn)}  ${s}</div>`); if (o != null) o++; if (nn != null) nn++; } }
  });
  const created = el.tool === 'Write' && !rem && hunks.length <= 1 && (hunks[0]?.lines || []).every(l => l[0] === '+');
  setRes(el, created ? `Wrote ${plural(add, 'line')} to ${file}` : `Updated ${file} with ${plural(add, 'addition')} and ${plural(rem, 'removal')}`,
    rows.length > cap ? `… +${rows.length - cap} lines (ctrl+o to expand)` : '', '');
  el.querySelector('.df')?.remove();
  const d = document.createElement('div'); d.className = 'df'; d.innerHTML = rows.slice(0, el.classList.contains('open') || document.body.classList.contains('verbose') ? 2000 : cap).join('');
  d.rows = rows; el.insertBefore(d, el.querySelector('.more'));
  el.querySelector('.hd').addEventListener('click', () => d.innerHTML = rows.slice(0, el.classList.contains('open') ? 2000 : cap).join(''));
}
// ---- todos: ☐ pending, ☒ done (struck, dim), in-progress bold. Ctrl+Shift+T shows / hides the pinned list
let todoShow = true;
const todoHtml = ts => ts.map(t => `<div class="${t.status === 'completed' ? 'd' : t.status === 'in_progress' ? 'p' : ''}">${t.status === 'completed' ? '☒' : '☐'} ${esc(t.status === 'in_progress' && t.activeForm || t.content)}</div>`).join('');
function drawTodos() {
  const ts = tab().todos || [], open = ts.some(t => t.status !== 'completed');
  todoEl.classList.toggle('on', todoShow && open);
  if (open) todoEl.innerHTML = `<div class="h">${CP() ? '//GIG LIST' : '//TODOS'} · ${ts.filter(t => t.status === 'completed').length}/${ts.length}</div>` + todoHtml(ts);
}

// ---------------- working line: spinner · shimmering verb · (time · ↓ tokens · .stop to interrupt) ----------------
const GLY = ['✻', '✽', '✶', '✳', '✢', '·', '✢', '✳', '✶', '✽'];
const VERBS = {
  neutral: ['Thinking', 'Pondering', 'Brewing', 'Noodling', 'Percolating', 'Mulling', 'Tinkering', 'Cogitating', 'Simmering', 'Wrangling', 'Untangling', 'Conjuring'],
  cyberpunk: ["Jackin' in", "Breachin' ICE", "Runnin' the Net", "Crunchin' data", "Pingin' the fixer", "Spinnin' up daemons", "Decryptin'", "Scannin' the grid",
    "Netrunnin'", "Slicin' through ICE", "Hustlin' eddies", "Rewirin' chrome", "Ghostin' through firewalls", "Cookin' the gig", "Tracin' the signal", "Overclockin' the deck"],
};
let verb = '', verbAt = 0, gi = 0;
function drawSpin(now) {
  const on = busy && !bg && bubble.classList.contains('show');
  if (spinEl.classList.contains('on') !== on) spinEl.classList.toggle('on', on); if (!on) return;
  if (now - verbAt > 3200 || !verb) { const vs = VERBS[CP() ? 'cyberpunk' : 'neutral']; let v; do v = vs[Math.random() * vs.length | 0]; while (v === verb && vs.length > 1); verb = v; verbAt = now; }
  const t = tab(), s = Math.max(0, Math.round((now - (t.t0 || now)) / 1000)), tok = Math.round((t.down || 0) / 4);
  const g = GLY[gi = (gi + 1) % GLY.length], glitch = CP() && Math.random() < .06 ? ' style="color:#FF2E4D;text-shadow:0 0 6px #FF2E4D"' : '';
  const wait = asks.length ? (CP() ? 'Waitin\' on your call' : 'Waiting for your OK') : verb;
  const h = `<span class="g"${glitch}>${g}</span><span class="v">${esc(wait)}…</span> (${s}s${tok ? ' · ↓ ' + fmtK(tok) + ' tokens' : ''} · <span class="k">.stop to interrupt</span>)`;
  if (h !== drawSpin.last) spinEl.innerHTML = drawSpin.last = h;
}
const INTERRUPTED = () => CP() ? 'Interrupted by user · run flatlined' : 'Interrupted by user';
function turnEnd(d) { if (bg) return; spinEl.classList.remove('on'); verb = '';
  if (!tab().pend?.length && !(d && d.code)) setTimeout(suggestNext, 300);   // nothing queued, ended cleanly: guess the next ask
  const t = tab(), s = t.t0 ? Math.round((performance.now() - t.t0) / 1000) : 0;
  if (s >= 20) toast(CP() ? `gig done in ${s}s` : `done in ${s}s`); }

// ---------------- footer: one dim line of hints (left) + toasts / context / status (right) ----------------
let toastMsg = '', toastAt = 0;
function toast(m) { toastMsg = m; toastAt = performance.now(); }
const MODE_LABEL = { acceptEdits: '⏵⏵ accept edits on (shift+tab to cycle)', plan: '⏸ plan mode on (shift+tab to cycle)', bypassPermissions: '⏵⏵ bypass permissions on (shift+tab to cycle)' };
let statusOn = localStorage.neonStatus === '1';
function drawFoot(now) {
  const v = inp.value, cp = CP(), mode = modesNow().includes(cfg.mode) ? cfg.mode : 'default'; let l = '', cls = '';
  if (asks.length) l = cp ? '1 2 3 or ↑↓ enter to call it' : '1 2 3 or ↑↓ enter to choose';
  else if (picker) l = picker.kind === 'rewind' ? 'enter to rewind here · alt+r to close' : '↑↓ to pick · tab to complete · enter to run';
  else if (bashMode) l = cp ? '! raw shell, straight to the deck · enter runs it · backspace to leave' : '! for bash mode · enter runs it · backspace on empty to leave';
  else if (inrow.classList.contains('big')) l = 'ctrl+g to shrink the editor · enter sends';
  else if (busy && v.trim()) l = cp ? 'enter to queue · ctrl+enter to jack it into this run · .stop to interrupt' : 'enter to queue · ctrl+enter to add it now · .stop to interrupt';
  else if (!v && tab().pend?.length) l = cp ? '↑ to rework queued gigs' : '↑ to edit queued messages';
  else if (mode !== 'default') { l = MODE_LABEL[mode]; cls = 'mode-' + mode; }
  if (footL.className !== cls) footL.className = cls; if (footL.textContent !== l) footL.textContent = l;
  // right: a toast for 4 s, else the context warning when it matters, else the optional status line
  let r = '', rc = '';
  if (toastMsg && now - toastAt < 4000) r = toastMsg;
  else { toastMsg = '';
    const used = tab().ctxTok || 0, left = Math.max(0, Math.round(100 - used / 1670));   // ~167k of 200k: where Claude Code auto-compacts
    if (used && left <= 25) { r = 'Context left until auto-compact: ' + left + '%'; rc = left <= 10 ? 'bad' : 'warn'; }
    else if (statusOn) { const p = cfg.provider || 'claude';
      r = [(p === 'claude' ? modelShort(cfg.model || 'haiku') : (cfg.pmodel || {})[p] || p), cfg.style, cfg.think ? 'thinking ' + cfg.think : '', '~', used ? fmtK(used) + ' ctx' : ''].filter(Boolean).join(' · '); } }
  const op = String(toastMsg ? Math.min(1, (4000 - (now - toastAt)) / 600).toFixed(2) : 1);
  if (footR.className !== rc) footR.className = rc; if (footR.style.opacity !== op) footR.style.opacity = op; if (footR.textContent !== r) footR.textContent = r;
}

// ---------------- queue under the input, message rows with paste chips ----------------
function renderQueue() { const q = tab().pend || []; queueEl.innerHTML = q.length ? `<span class="qh">${CP() ? 'QUEUED GIGS' : 'QUEUED'} · ${q.length} · ↑ to edit</span>` + q.map(p => '<div>' + esc(p[0].replace(/\s+/g, ' ')) + '</div>').join('') : ''; }
const CHIP = /\[(Pasted text #(\d+) \+\d+ lines|Image #(\d+)|File #(\d+): [^\]\n]+)\]/g;
function meEl(q) {
  const d = document.createElement('div'); d.className = 'me'; d.q = q; let i = 0;
  for (const m of q.matchAll(CHIP)) {
    d.append(q.slice(i, m.index)); const c = document.createElement('span'); c.className = 'chip'; c.textContent = m[0];
    const full = m[2] ? pastes.get(+m[2]) : m[3] ? images.get(+m[3]) : attFiles.get(+m[4]);
    if (full) c.addEventListener('click', () => { const o = c.classList.toggle('open'); c.textContent = o ? (m[2] ? full : (m[3] ? '[image: ' : '[file: ') + full + ']') : m[0]; });
    d.append(c); i = m.index + m[0].length;
  }
  d.append(q.slice(i)); return d;
}

// ---------------- paste / drop: big text -> [Pasted text #1 +42 lines], images -> [Image #1] ----------------
const pastes = new Map(), images = new Map(), attFiles = new Map(); let pasteN = 0, imgN = 0, fileN = 0;
function insertText(t) { inp.focus(); inp.setRangeText(t, inp.selectionStart, inp.selectionEnd, 'end'); inp.dispatchEvent(new Event('input')); }
function addImage(file) {
  const r = new FileReader(); r.onload = async () => { const p = await cc.call('image', r.result); const n = ++imgN; images.set(n, p); insertText(`[Image #${n}] `); };
  r.readAsDataURL(file);
}
// any file by its path (drop, paste from Explorer, the + button, the Alt menu): images show as a picture, the rest as a file chip
const IMG = /\.(png|jpe?g|gif|webp|bmp)$/i;
function attachPath(p) { if (IMG.test(p)) { const n = ++imgN; images.set(n, p); insertText(`[Image #${n}] `); } else { const n = ++fileN; attFiles.set(n, p); insertText(`[File #${n}: ${p.split(/[\\/]/).pop()}] `); } }
function attachFiles(list) { let any = false; for (const f of list) { const p = cc.pathOf(f); if (p) attachPath(p); else if (f.type.startsWith('image/')) addImage(f); else continue; any = true; } return any; }
function addQuote(t) { const n = t.split('\n').length; if (t.length > 800 || n > 10) { const k = ++pasteN; pastes.set(k, t); insertText(`[Pasted text #${k} +${n} lines] `); } else insertText('"' + t + '" '); }
// the strip above the input: a thumbnail per attached image, a pill per file, ✕ takes it out (like claude.ai)
const atts = document.createElement('div'); atts.id = 'atts'; document.getElementById('inrow').before(atts); let attsFor = null;
function renderAtts() {
  if (inp.value === attsFor) return; attsFor = inp.value;
  atts.innerHTML = ''; for (const m of inp.value.matchAll(CHIP)) { if (m[2]) continue; const p = m[3] ? images.get(+m[3]) : attFiles.get(+m[4]); if (!p) continue;
    const d = document.createElement('span'); d.className = 'att'; d.title = p;
    if (m[3]) { const im = new Image(); im.src = 'file:///' + p.replace(/\\/g, '/'); d.append(im); } else d.append('▤ ' + p.split(/[\\/]/).pop());
    const x = document.createElement('b'); x.textContent = '✕'; x.title = 'remove'; x.onclick = () => { inp.value = inp.value.replace(m[0] + ' ', '').replace(m[0], ''); inp.dispatchEvent(new Event('input')); };
    d.append(x); atts.append(d); }
}
setInterval(renderAtts, 300);   // shortcut: polls the box (cleared in many places), 300 ms is enough for a strip
const clip = document.createElement('span'); clip.id = 'clip'; clip.textContent = '+'; clip.title = 'attach files or images';
clip.onclick = async () => { (await cc.call('pick-files') || []).forEach(attachPath); inp.focus(); };
document.getElementById('inrow').append(clip);   // right end of the box, level with the > on the left
inp.addEventListener('paste', e => {
  if (e.clipboardData?.files.length && attachFiles(e.clipboardData.files)) return e.preventDefault();   // files copied in Explorer
  const items = [...(e.clipboardData?.items || [])], img = items.find(x => x.type.startsWith('image/'));
  if (img) { e.preventDefault(); return addImage(img.getAsFile()); }
  const t = e.clipboardData?.getData('text/plain') || '', n = t.split('\n').length;
  if (t.length > 800 || n > 10) { e.preventDefault(); const k = ++pasteN; pastes.set(k, t); insertText(`[Pasted text #${k} +${n} lines]`); }
});
bubble.addEventListener('dragover', e => e.preventDefault());
bubble.addEventListener('drop', e => { const f = [...(e.dataTransfer?.files || [])]; if (!f.length) return; e.preventDefault(); openInput(); attachFiles(f); });
const expandInput = q => q.replace(CHIP, (m, _, p, im, fl) => p ? pastes.get(+p) ?? m : im ? (images.has(+im) ? `[image attached at ${images.get(+im)} - read that file to see it]` : m) : attFiles.has(+fl) ? `[file attached at ${attFiles.get(+fl)} - read it]` : m);
function takeContext() {                                  // ! shell output since the last message rides along with the next one
  const c = tab().ctx || []; if (!c.length) return ''; tab().ctx = [];
  return '(For context, I ran these shell commands myself:)\n' + c.join('\n\n') + '\n\n';
}

// ---------------- history (↑↓ on an empty box, Ctrl+R), stash (Ctrl+S) ----------------
let hist = []; try { hist = JSON.parse(localStorage.neonHist || '[]'); } catch {}
let hIdx = -1, hDraft = '', draftStash = '';
function pushHist(q) { if (!q.trim()) return; hist = hist.filter(x => x !== q); hist.push(q); if (hist.length > 300) hist = hist.slice(-300); localStorage.neonHist = JSON.stringify(hist); hIdx = -1; }
function histStep(dir) {
  if (hIdx === -1) { if (dir > 0) return false; hDraft = inp.value; }
  const n = hIdx === -1 ? hist.length - 1 : hIdx + (dir < 0 ? -1 : 1);
  if (n < 0) return true; if (n >= hist.length) { hIdx = -1; setInput(hDraft); return true; }
  hIdx = n; setInput(hist[n]); return true;
}
function setInput(v) { inp.value = v; inp.setSelectionRange(v.length, v.length); inp.dispatchEvent(new Event('input')); }

// ---------------- pickers: / commands · @ files · ctrl+r history · alt+r rewind ----------------
let picker = null;                                         // { kind, items: [{ n, d, v }], sel, title }
function fuzzy(q, s) {                                     // -> score or -1: q's letters in order inside s, tighter = better
  q = q.toLowerCase(); s = s.toLowerCase(); if (!q) return 0; const at = s.indexOf(q); if (at >= 0) return 1000 - at - s.length / 100;
  let i = 0, score = 0, last = -2; for (let k = 0; k < s.length && i < q.length; k++) if (s[k] === q[i]) { score += k === last + 1 ? 5 : 1; last = k; i++; }
  return i === q.length ? score - s.length / 100 : -1;
}
const BUILTIN = [['help', 'list the keys and commands'], ['new', 'new conversation in this tab'], ['clear', 'clear the screen (conversation stays)'], ['stop', "stop this tab's reply"],
  ['tab', 'new tab'], ['model', 'haiku | sonnet | opus, or a version: opus 5.5'], ['mode', 'default | acceptEdits | plan'], ['think', 'on | off (extended thinking)'], ['rewind', 'go back to an earlier message'],
  ['status', 'show / hide the status line'], ['verbose', 'expand every tool output (ctrl+o)'], ['todos', 'show / hide the todo list'], ['stash', 'stash / restore this draft (ctrl+s)']];
let skills = null, files = null;
function openPicker(kind, items, title) { picker = { kind, items, sel: 0, title }; drawPick(); }
function closePicker() { picker = null; pickEl.classList.remove('on'); }
function drawPick() {
  if (!picker || !picker.items.length) { pickEl.classList.remove('on'); return; }
  pickEl.classList.add('on');
  pickEl.innerHTML = (picker.title ? `<div class="h">${esc(picker.title)}</div>` : '') + picker.items.map((x, k) =>
    `<div class="r ${k === picker.sel ? 'on' : ''}" data-k="${k}"><span class="n">${esc(x.n)}</span>${x.d ? `<span class="ds">${esc(x.d)}</span>` : ''}</div>`).join('');
  pickEl.querySelector('.r.on')?.scrollIntoView({ block: 'nearest' });
}
pickEl.addEventListener('mousedown', e => { const r = e.target.closest('.r'); if (!r) return; e.preventDefault(); picker.sel = +r.dataset.k; choose(false); });
async function updateTriggers() {                          // what the box holds decides which picker (if any) is open
  const v = inp.value, c = inp.selectionStart;
  if (picker && (picker.kind === 'history' || picker.kind === 'rewind')) { if (picker.kind === 'history') historyPicker(); return; }
  const sl = v.match(/^\/(\S*)$/);
  if (sl && !bashMode) {
    skills ||= await cc.call('skills').catch(() => []);
    const all = [...BUILTIN.map(([n, d]) => ({ n: '/' + n, d, v: n })), ...skills.map(s => ({ n: '/' + s.name, d: s.desc, v: s.name }))];
    const items = all.map(x => [fuzzy(sl[1], x.v), x]).filter(x => x[0] >= 0).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]);
    picker = { kind: 'slash', items, sel: 0 }; return drawPick();
  }
  const at = v.slice(0, c).match(/(^|\s)@([^\s@]*)$/);
  if (at) {
    if (!files) { files = []; cc.call('files').then(f => { files = f || []; updateTriggers(); }); }
    const q = at[2].toLowerCase(), c0 = q[0];
    const items = (q ? files.filter(f => f.toLowerCase().includes(c0)).map(f => [fuzzy(q, f), f]).filter(x => x[0] >= 0).sort((a, b) => b[0] - a[0]).slice(0, 30) : files.slice(0, 30).map(f => [0, f]))
      .map(x => ({ n: '@' + x[1], v: x[1] }));
    picker = { kind: 'file', items, sel: 0, from: c - at[2].length - 1 }; return drawPick();
  }
  if (picker) closePicker();
}
function historyPicker() {
  const q = inp.value, items = [...hist].reverse().filter(h => h.toLowerCase().includes(q.toLowerCase())).slice(0, 40).map(h => ({ n: h.replace(/\s+/g, ' ').slice(0, 120), v: h }));
  picker = { kind: 'history', items, sel: Math.min(picker?.sel || 0, Math.max(0, items.length - 1)), title: 'search prompts: ' + (q || '…') }; drawPick();
  if (!items.length) { pickEl.classList.add('on'); pickEl.innerHTML = `<div class="h">search prompts: ${esc(q)}</div><div class="r">no match</div>`; }
}
function rewindPicker() {
  const mes = [...say.querySelectorAll(':scope > .me')].filter(m => m.anchor).reverse();
  if (!mes.length) return toast(CP() ? 'nothin\' to rewind yet' : 'nothing to rewind yet');
  openPicker('rewind', mes.map(m => ({ n: m.q.replace(/\s+/g, ' ').slice(0, 120), el: m })), CP() ? '//REWIND · pick where to jack back in' : '//REWIND · fork the conversation from here');
}
function choose(complete) {
  const x = picker?.items[picker.sel]; if (!x) return closePicker();
  if (picker.kind === 'slash') { setInput('/' + x.v + ' '); closePicker(); if (!complete && !/^(model|mode|think)$/.test(x.v)) submit(false); return; }
  if (picker.kind === 'file') { const v = inp.value, f = picker.from; inp.value = v.slice(0, f) + '@' + x.v + ' ' + v.slice(inp.selectionStart); const c = f + x.v.length + 2; inp.setSelectionRange(c, c); closePicker(); return; }
  if (picker.kind === 'history') { closePicker(); setInput(x.v); return; }
  if (picker.kind === 'rewind') {                          // fork: the next message resumes the conversation as it was before this one
    const m = x.el; closePicker(); cc.call('fork', { tab: loaded, sid: m.anchor.sid, at: m.anchor.at });
    tab().sid = m.anchor.sid; tab().at = m.anchor.at;
    for (let n = m; n; ) { const nx = n.nextSibling; n.style.opacity = '.35'; n = nx; }   // what comes after is no longer in the conversation
    line('sys', CP() ? '⟲ rewound · branchin\' off from here' : '⟲ rewound · the next message forks from here'); say.scrollTop = 1e9;
    setInput(m.q);
  }
}

// ---------------- ! bash mode ----------------
let bashMode = false, bashN = 0;
function setBash(on) { bashMode = on; inrow.classList.toggle('bash', on); $('prompt').textContent = on ? '!' : '>'; }
async function runBash(cmd) {
  pushHist('!' + cmd); setInput('');
  const id = 'bash' + ++bashN; toolStart({ id, name: 'Bash', input: { command: cmd } });
  const r = await cc.call('bash', cmd);
  toolResult({ id, text: r.out || '(no output)', err: r.code !== 0 });
  (tab().ctx ||= []).push('$ ' + cmd + '\n' + (r.out || '(no output)').slice(0, 6000));
}

// ---------------- modes, model, thinking ----------------
const MODES = ['default', 'acceptEdits', 'plan', 'bypassPermissions'];
const modesNow = () => (cfg.provider || 'claude') === 'claude' ? MODES : MODES.slice(0, 3);   // bypass: Claude Code (Anthropic) only, for now
function setMode(m) { cfg.mode = m; cc.act('mode', m); if (m === 'bypassPermissions') toast(CP() ? 'ICE down · only destructive commands still ask' : 'bypass on · only destructive commands still ask'); }
function cycleModel() { if ((cfg.provider || 'claude') !== 'claude') return toast('alt+p: Claude models only'); const ms = ['haiku', 'sonnet', 'opus'], n = ms[(ms.indexOf(cfg.model || 'haiku') + 1) % 3]; cc.act('model', n); toast('model · ' + n); }
function toggleThink() { const n = cfg.think === 'on' ? 'off' : 'on'; cfg.think = n; cc.act('think', n); toast('thinking ' + n + (CP() ? (n === 'on' ? ' · deep run' : ' · fast and dirty') : '')); }

// ---------------- cheat sheet ('?' on an empty box) ----------------
const CHEAT = [['enter', 'send · queue if busy'], ['shift+enter', 'new line'], ['ctrl+enter', 'add to the running task'], ['.stop', 'stop this tab'], ['esc', 'close chat (twice if typing)'], ['alt+r', 'rewind'],
  ['↑ ↓', 'history · queued'], ['ctrl+r', 'search prompts'], ['/', 'commands & skills'], ['@', 'mention a file'], ['!', 'bash mode'], ['shift+tab', 'cycle modes'],
  ['ctrl+o', 'verbose output'], ['ctrl+shift+t', 'todo list'], ['ctrl+l', 'clear screen'], ['ctrl+s', 'stash draft'], ['ctrl+g', 'big editor'], ['alt+p', 'switch model'],
  ['alt+t', 'thinking on/off'], ['ctrl+c', 'clear · twice hides'], ['ctrl+t / w', 'new / close tab'], ['→ / tab', 'take the suggestion']];
const CHEAT_PLUS = [['.stop', 'stop this tab'], ['.nc', 'new chat tab'], ['.clear', 'empty this chat'], ['.skip / .next', 'next song'], ['.back / .prev', 'previous song'], ['.replay', 'restart this song'], ['.pause', 'pause music'], ['.play / .resume', 'resume music'], ['.disk / .ram / .cpu', 'PC stats'], ['.battery / .ip / .uptime', 'more PC stats'], ['.open <app or link>', 'open it'], ['.lock', 'lock the PC'], ['.focus / .focus 50 / .focus off', 'mute notifications, block the apps on your list'], ['.bright 40', 'screen brightness 5-100'],
  ['.play "song"', 'play a song'], ['.queue "song"', 'queue a song'], ['.vol 40', 'set volume 0-100']];
const CHEAT_SLASH = [['/help', 'this list'], ['/new', 'new conversation'], ['/stop', "stop this tab's reply"], ['/tab', 'tabs'], ['/clear', 'clear screen'],
  ['/model opus · opus 5.5 …', 'switch model'], ['/mode …', 'default · acceptEdits · plan'], ['/think on|off', 'thinking'], ['/rewind', 'rewind'], ['/stash', 'stash draft'],
  ['/status', 'status'], ['/verbose', 'verbose output'], ['/todos', 'todo list'], ['/anything else', 'goes to Claude Code (skills)']];
const cheatRows = (h, rows) => `<div class="ch">${h}</div>` + rows.map(([k, d]) => `<div><b>${esc(k)}</b> ${esc(d)}</div>`).join('');
function toggleCheat(on = !cheatEl.classList.contains('on')) {
  cheatEl.classList.toggle('on', on);
  if (!on) { bubble.style.minHeight = ''; bubble.style.setProperty('--grow', (sizeInput.g || 0) + 'px'); cc.act('grow', sizeInput.g || 0); }   // back to the chat's own size
  if (on) { cheatEl.innerHTML = '<div class="cx">' + EXIT('', 'Close (? or Esc)') + '//SHORTCUTS</div>' + cheatRows('KEYS', CHEAT) + cheatRows('. COMMANDS · NO AI', CHEAT_PLUS) + cheatRows('/ COMMANDS', CHEAT_SLASH); cheatEl.scrollTop = 0;
    // opens tall (up to ~240 px more than the chat) so most commands show at once; the rest scrolls
    if (!document.body.classList.contains('app')) {
      const need = cheatEl.scrollHeight + 14, base = sizeInput.g || 0, room = 380 + base;
      const g = Math.min(base + Math.max(0, need - room), Math.max(base, 240), Math.round(screen.availHeight * .85) - 560);
      bubble.style.setProperty('--grow', g + 'px'); bubble.style.minHeight = Math.min(need, 380 + g) + 'px'; if (g !== base) cc.act('grow', g);
    } }
}
cheatEl.addEventListener('mousedown', e => { e.preventDefault(); if (e.target.closest('.xit')) toggleCheat(false); });   // focus stays in the box, so Esc closes only the sheet

// ---------------- the input box's keys ----------------
function submit(now) {
  const q = inp.value.trim(); if (!q) return; setSug('');
  if (bashMode) return runBash(q);
  if (q.startsWith('/') && cliSlash(q)) { pushHist(q); return; }
  pushHist(q); hIdx = -1; ask(q, false, null, now);
}
function cliSlash(q) {                                    // the commands index.html's slash() doesn't know
  const [c, a] = [q.split(/\s+/)[0].toLowerCase(), q.split(/\s+/).slice(1).join(' ').trim()], done = () => (setInput(''), true);
  if (c === '/mode' && modesNow().includes(a)) { setMode(a); return done(); }
  if (c === '/think' && /^(on|off)$/.test(a)) { cfg.think = a; cc.act('think', a); toast('thinking ' + a); return done(); }
  if (c === '/status') { statusOn = !statusOn; localStorage.neonStatus = statusOn ? '1' : '0'; return done(); }
  if (c === '/verbose') { document.body.classList.toggle('verbose'); return done(); }
  if (c === '/todos') { todoShow = !todoShow; drawTodos(); return done(); }
  if (c === '/rewind') { setInput(''); rewindPicker(); return true; }
  if (c === '/stash') { setInput(''); stashDraft(); return true; }
  if (c === '/clear') { clearScreen(); return done(); }
  return false;
}
function clearScreen() { say.textContent = ''; cur = null; placeholder = false; toast(CP() ? 'screen wiped · memory intact' : 'screen cleared · conversation kept'); }
function stashDraft() {
  if (inp.value.trim()) { draftStash = inp.value; setInput(''); toast(CP() ? 'draft stashed in the deck · ctrl+s to pull it' : 'draft stashed · ctrl+s to restore'); }
  else if (draftStash) { setInput(draftStash); draftStash = ''; toast('draft restored'); }
}
let lastEsc = 0, lastCC = 0;
function closeChat() { closePicker(); toggleCheat(false); inrow.classList.remove('big'); hideBubble(); }   // Esc never interrupts: only .stop does
inp.addEventListener('keydown', e => {
  const k = e.key, empty = !inp.value;
  if (picker) {
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); const n = picker.items.length; if (n) picker.sel = (picker.sel + (k === 'ArrowDown' ? 1 : -1) + n) % n; return drawPick(); }
    if (k === 'Tab') { e.preventDefault(); return choose(true); }
    if (k === 'Enter' && !e.shiftKey && picker.items.length) { e.preventDefault(); return choose(false); }
  }
  if (asks.length && empty && askKey(e)) return;
  if (empty && sug && ((k === 'Tab' && !e.shiftKey) || k === 'ArrowRight')) { e.preventDefault(); return takeSug(); }
  if (cheatEl.classList.contains('on')) {                // its own pop-up: arrows / page keys scroll it, Esc closes only it, other keys close it and type
    const step = { ArrowDown: 40, ArrowUp: -40, PageDown: cheatEl.clientHeight - 30, PageUp: 30 - cheatEl.clientHeight }[k];
    if (step) { e.preventDefault(); cheatEl.scrollTop += step; return; }
    if (k === 'Escape') { e.preventDefault(); return toggleCheat(false); }
    if (k !== '?') toggleCheat(false);
  }
  if (k === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (/\\$/.test(inp.value.slice(0, inp.selectionStart))) { const c = inp.selectionStart; inp.setRangeText('\n', c - 1, c, 'end'); return; }   // \ then Enter = new line
    if (tab().pick) { finishPicker(tab()); if (!inp.value.trim()) return; }   // new tab: Enter starts it with the highlighted model + style
    return submit(e.ctrlKey);                              // Ctrl+Enter = cut in now (busy) / just send (idle)
  }
  if (k === 'Escape') {                                  // first Esc: out of the box into arrow/WASD navigation (draft kept); the next Esc closes the chat
    e.preventDefault(); e.stopPropagation();
    inrow.classList.remove('big'); inp.blur(); return navStart();
  }
  if (k === 'Backspace' && empty && bashMode) { e.preventDefault(); return setBash(false); }
  if (k === '?' && empty && !bashMode) { e.preventDefault(); return toggleCheat(); }
  if ((k === 'ArrowUp' || k === 'ArrowDown') && !e.shiftKey && !e.altKey) {
    const first = !inp.value.slice(0, inp.selectionStart).includes('\n'), last = !inp.value.slice(inp.selectionEnd).includes('\n');
    if (k === 'ArrowUp' && empty && hIdx === -1 && tab().pend?.length) { e.preventDefault(); const p = tab().pend.pop(); p[2].remove(); renderQueue(); return setInput(p[0]); }   // edit the last queued message
    if ((k === 'ArrowUp' && first && (empty || hIdx !== -1)) || (k === 'ArrowDown' && last && hIdx !== -1)) { if (histStep(k === 'ArrowUp' ? -1 : 1)) e.preventDefault(); }
    return;
  }
  if (k === 'Tab' && e.shiftKey) { e.preventDefault(); const ms = modesNow(); return setMode(ms[(ms.indexOf(cfg.mode || 'default') + 1) % ms.length]); }
  if (e.altKey && !e.ctrlKey) {
    if (k.toLowerCase() === 'p') { e.preventDefault(); return cycleModel(); }
    if (k.toLowerCase() === 'r') { e.preventDefault(); return picker?.kind === 'rewind' ? closePicker() : rewindPicker(); }   // rewind (off Esc, user's call)
    if (k.toLowerCase() === 't') { e.preventDefault(); return toggleThink(); }
  }
  if (!e.ctrlKey) return;
  const kk = k.toLowerCase();
  if (kk === 'r') { e.preventDefault(); return picker?.kind === 'history' ? closePicker() : historyPicker(); }
  if (kk === 'c') {
    if (inp.selectionStart !== inp.selectionEnd || String(getSelection())) return;   // something selected: a normal copy
    e.preventDefault(); const now = performance.now();
    if (now - lastCC < 1500) { lastCC = 0; return hideBubble(); }
    lastCC = now; setInput(''); return toast('Press Ctrl-C again to exit');
  }
  if (kk === 'g') { e.preventDefault(); inrow.classList.toggle('big'); return; }
  if (kk === 'o') { e.preventDefault(); document.body.classList.toggle('verbose'); toast(document.body.classList.contains('verbose') ? 'verbose on' : 'verbose off'); return; }
  if (kk === 'l') { e.preventDefault(); return clearScreen(); }
  if (kk === 's') { e.preventDefault(); return stashDraft(); }
  if (kk === 't' && e.shiftKey) { e.preventDefault(); todoShow = !todoShow; drawTodos(); return; }
});
inp.addEventListener('input', () => {
  if (!bashMode && inp.value.startsWith('!')) { setBash(true); inp.value = inp.value.slice(1); }
  if (hIdx !== -1 && inp.value !== hist[hIdx]) hIdx = -1;
  sugEl.classList.toggle('on', !!sug && !inp.value);
  clearTimeout(trigT); trigT = setTimeout(updateTriggers, inp.value.includes('@') ? 90 : 0);   // the file search waits for a pause in typing
});
let trigT = 0;

// ---------------- permission card ----------------
function askOpts(a) {
  if (a.tool === 'ExitPlanMode') return [['allow', 'Yes, approve the plan'], ['deny', 'No, keep planning']];
  const who = a.tool === 'Bash' || a.tool === 'PowerShell' ? a.tool + ' commands' : a.tool.replace(/^mcp__(claude_ai_)?/, '').replace(/__/g, ' · ');
  if (a.web || a.risky) return [['allow', 'Yes'], ['deny', 'No, and tell Claude what to do differently']];   // guard.js
  return [['allow', 'Yes'], ['always', `Yes, and don't ask again for ${who} this session`], ['deny', 'No, and tell Claude what to do differently']];
}
function askCard(a, sel) {
  const i = a.input || {}, t = a.tool, cp = CP();
  const title = t === 'Bash' || t === 'PowerShell' ? (t === 'Bash' ? 'Bash command' : 'PowerShell command') : /^(Edit|MultiEdit)$/.test(t) ? 'Edit file' : t === 'Write' ? 'Create file'
    : t === 'ExitPlanMode' ? 'Ready to code? Here is the plan' : t === 'WebFetch' ? 'Fetch' : /^mcp__/.test(t) ? 'Tool use · ' + t.replace(/^mcp__(claude_ai_)?/, '').replace(/__/g, ' · ') : t;
  let pv;
  if (t === 'ExitPlanMode') pv = `<div class="pv md">${md(i.plan || '')}</div>`;
  else if (/^(Edit|MultiEdit|Write)$/.test(t)) {
    const edits = i.edits || (i.old_string != null ? [i] : null), rows = edits ? edits.flatMap(e => lineDiff(e.old_string || '', e.new_string || '')) : String(i.content || '').split('\n').map(x => '+' + x);
    pv = `<div class="pv">${esc(short(i.file_path))}</div><div class="df" style="margin:0 0 6px">` + rows.slice(0, 40).map(l => `<div class="${l[0] === '-' ? 'r' : l[0] === '+' ? 'a' : ''}">${esc(l[0] === ' ' ? '  ' + l.slice(1) : l[0] + ' ' + l.slice(1))}</div>`).join('') + (rows.length > 40 ? `<div class="gap">… +${rows.length - 40} lines</div>` : '') + '</div>';
  } else {
    const d = i.command || i.url || i.query || i.file_path || i.pattern || JSON.stringify(i, null, 1);
    pv = `<div class="pv">${esc(String(d).slice(0, 1200))}</div>` + (i.description ? `<div class="pv" style="color:#7fbfd0">${esc(i.description)}</div>` : '');
  }
  return `<div class="t">${cp ? '//ICE CHECK · ' : ''}${esc(title)}</div>${pv}${a.web ? '<div class="pv">This chat has read a web page or an email, so commands and file changes ask first.</div>' : a.risky ? '<div class="pv">This can delete, overwrite or stop something, so it always asks first.</div>' : ''}<div class="q">${cp ? 'Wanna run it, choom?' : 'Do you want to proceed?'}</div>` +
    askOpts(a).map(([how, l], k) => `<div class="o ${k === sel ? 'on' : ''}" data-how="${how}">${k + 1}. ${esc(l)}</div>`).join('');
}
function askKey(e) {                                      // -> true when the card used the key
  const o = askOpts(asks[0]), k = e.key;
  if (/^[1-9]$/.test(k) && +k <= o.length) { e.preventDefault(); answerAsk(o[+k - 1][0]); return true; }
  if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); askSel = (askSel + (k === 'ArrowDown' ? 1 : -1) + o.length) % o.length; showAsk(); return true; }
  if (k === 'Enter') { e.preventDefault(); answerAsk(o[askSel][0]); return true; }
  if (/^[yan]$/i.test(k)) { e.preventDefault(); answerAsk({ y: 'allow', a: 'always', n: 'deny' }[k.toLowerCase()]); return true; }   // the old Y / A / N still work
  return false;
}
addEventListener('keydown', e => { if (asks.length && e.target !== inp && askKey(e)) return; });   // focus elsewhere in the chat

// ---------------- events from main ----------------
const tabById = id => tabList.find(x => x.id === (id ?? tabOn));
cc.on('turn', (d, id) => { const t = tabById(id); if (t) { t.sid = d.sid; t.at = d.at; } });   // rewind points
cc.on('ctx', (n, id) => { const t = tabById(id); if (t) t.ctxTok = n; });

// ---------------- auto-scroll: follow while at the bottom, else a ↓ new output pill ----------------
let pillH = 0, lastSay = null;
pillEl.addEventListener('click', () => { say.scrollTo({ top: say.scrollHeight, behavior: 'smooth' }); pillEl.classList.remove('on'); });
function drawPill() {
  if (say !== lastSay) { lastSay = say; pillH = say.scrollHeight; pillEl.classList.remove('on'); return; }
  if (atBottom()) pillEl.classList.remove('on'); else if (say.scrollHeight > pillH + 4) pillEl.classList.add('on');
  pillH = say.scrollHeight;
}

// ---------------- placeholder: only ever the autocomplete guess ----------------
let phAt = 0;
function drawPlaceholder(now) {
  if (!sug && inp.placeholder) inp.placeholder = '';   // user: the box shows autocomplete and nothing else (tips are his side-lines now)
}

// ---------------- autocomplete: after a reply, a guess at your next message sits in the empty box as grey text ----------------
const sugEl = $('sug'); let sug = '';
function setSug(t) { sug = t || ''; sugEl.classList.toggle('on', !!sug && !inp.value); if (sug) inp.placeholder = sug; else phAt = 0; }
function takeSug() { if (!sug) return false; const t = sug; setSug(''); setInput(t); return true; }
sugEl.addEventListener('mousedown', e => { e.preventDefault(); takeSug(); });
function suggestNext() {
  const t = loaded, q = tab().lastQ, a = [...say.querySelectorAll(':scope > .him')].pop()?.raw;
  if (!q || !a) return;
  const earlier = [...say.querySelectorAll(':scope > .me')].slice(-5, -1).map(m => m.textContent.trim().slice(0, 200));   // this chat only: its own pattern
  cc.call('suggest', { q, a, earlier }).then(g => { if (g && loaded === t && !busy && !inp.value && !bubble.classList.contains('hidden')) setSug(g); }).catch(() => {});
}

// ---------------- one light tick for the lot ----------------
let lastLoaded = null;
let tickN = 0;
setInterval(() => {
  if (!bubble.classList.contains('show')) return;          // hidden: nothing to draw (and no layout work)
  const now = performance.now();
  if (loaded !== lastLoaded) { lastLoaded = loaded; renderQueue(); drawTodos(); setSug(''); }
  drawSpin(now); drawFoot(now); drawPlaceholder(now);
  if (++tickN % 4 === 0 && (busy || pillEl.classList.contains('on'))) drawPill();   // reads layout: only while output can arrive
}, 120);

// ---- keyboard navigation after the first Esc: arrows / WASD move a highlight over the chat's buttons, tabs and links,
// Enter / Space clicks it, W/S scroll the log when nothing is further up/down, any other letter goes back to typing
let navEl = null;
const CTRL = 'a, button, input, textarea, select, [data-act], [data-c], [data-i], [data-l], [data-w], [data-nav], [data-pl], [data-k], [data-play], [data-f], .tb, .chip';
// an open settings menu or Spotify popup keeps the keys inside it until it closes
const spHub = () => document.body.matches('.app.sp') && document.getElementById('spp');
const navScope = () => menuEl.classList.contains('show') ? menuEl : [...document.querySelectorAll('.sppop')].find(p => p.style.display === 'block') || spHub() || document.body;
const spExit = () => navScope().id === 'spp' ? document.querySelector('#win .sptb') : null;
const winRow = () => navScope().id === 'spp' ? [...document.querySelectorAll('#win [data-w]')] : [];   // the hub's way out: the whole title bar row (☰, claude.ai, minimise, close...)
const navItems = () => [...navScope().querySelectorAll('*'), ...winRow()].filter(x => { if (!x) return false;
  if (x.closest('svg') && x.tagName !== 'svg') return false;   // the text box counts too: Enter on it goes back to typing
  const cs = getComputedStyle(x), text = x.matches('input:not([type=range]), textarea');
  if (!text && cs.cursor !== 'pointer') return false;
  if (!text && !x.matches(CTRL) && x.parentElement && getComputedStyle(x.parentElement).cursor === 'pointer') return false;   // inside something already clickable
  if (cs.visibility === 'hidden' || cs.display === 'none') return false;
  const r = x.getBoundingClientRect(), v = clipOf(x), my = (r.top + r.bottom) / 2, mx = (r.left + r.right) / 2;
  return r.width > 2 && r.height > 2 && my > v[1] && my < v[3] && mx > v[0] && mx < v[2];
});
const scrollsY = x => { const o = getComputedStyle(x).overflowY; return (o === 'auto' || o === 'scroll') && x.scrollHeight > x.clientHeight + 1; };
const scroller = x => { for (let p = x?.parentElement; p && p !== document.body; p = p.parentElement) if (scrollsY(p)) return p; return null; };
function clipOf(x) { const v = [0, 0, innerWidth, innerHeight];
  for (let p = x.parentElement; p && p !== document.body; p = p.parentElement) { if (getComputedStyle(p).overflow === 'visible') continue;
    const r = p.getBoundingClientRect(); v[0] = Math.max(v[0], r.left); v[1] = Math.max(v[1], r.top); v[2] = Math.min(v[2], r.right); v[3] = Math.min(v[3], r.bottom); }
  return v; }
function navMark(x) { navEl?.classList.remove('navon'); navEl = x; if (x) { x.classList.add('navon'); const s = scroller(x);
    if (!s) return x.scrollIntoView({ block: 'nearest' });
    const r = x.getBoundingClientRect(), b = s.getBoundingClientRect(), m = Math.min(48, b.height / 4);
    if (r.bottom > b.bottom - m) s.scrollTop += r.bottom - (b.bottom - m); else if (r.top < b.top + m) s.scrollTop -= (b.top + m) - r.top; } }
function navStart() { navMark(null); toast(CP() ? 'arrows/WASD to move · esc to bail' : 'arrows / WASD to move · Enter to click · Esc to close'); }
// left / right: only along the same line (items level with this one), in order. Up / down: to the nearest row above / below,
// landing on the item closest to where you are across; no row that way = scroll the conversation
function navMove(dx, dy) {
  const items = navItems(); if (navScope() !== document.body && !items.includes(navEl)) return items[0] && navMark(items[0]);   // just opened: start at its top
  const cur = navEl && items.includes(navEl) ? navEl : inp, c = cur.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
  const R = x => { const r = x.getBoundingClientRect(); return { x, r, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, all = items.filter(x => x !== cur).map(R);
  const sameRow = o => Math.min(o.r.bottom, c.bottom) - Math.max(o.r.top, c.top) >= Math.min(o.r.height, c.height) * .5;   // overlap at least half the shorter one
  if (dx) { const next = all.filter(o => sameRow(o) && (o.cx - cx) * dx > 2).sort((p, q) => Math.abs(p.cx - cx) - Math.abs(q.cx - cx))[0]; if (next) navMark(next.x); return; }
  const sc = scroller(cur), inSc = o => sc && sc.contains(o.x), more = sc && (dy > 0 ? sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1 : sc.scrollTop > 0);
  let way = all.filter(o => !sameRow(o) && (o.cy - cy) * dy > 0);
  if (sc && !way.some(inSc) && more && !navMove.again) { sc.scrollTop += dy * Math.max(60, sc.clientHeight * .6); navMove.again = true; try { return navMove(dx, dy); } finally { navMove.again = false; } }   // list continues out of sight: scroll it, then look again
  if (sc && way.some(inSc)) way = way.filter(inSc);
  const col = cur.closest('.splib, .spmain, .spqueue');   // Spotify's columns: up/down stays in the one you're in (the player bar below is still reachable)
  if (col) way = way.filter(o => col.contains(o.x) || (dy > 0 && o.x.closest('.spplayer')));
  if (cur.closest('.spplayer') && dy < 0) { const over = way.filter(o => o.x.closest('.splib, .spmain, .spqueue')?.getBoundingClientRect().left <= cx && o.x.closest('.splib, .spmain, .spqueue').getBoundingClientRect().right >= cx); if (over.length) way = over; }
  if (cur.closest('#win') && spExit()) way = way.filter(o => o.x.closest('.spmain'));   // from the title bar, down = back into the hub's main column
  if (!way.length && dy < 0 && spExit() && !cur.closest('#win')) return navMark(spExit());   // very top: up once more = the Spotify button
  if (!way.length) { if (navScope() === document.body && !sc) say.scrollTop += dy * 80; return; }   // inside a menu: stop at its edge
  const rowY = way.reduce((m, o) => Math.abs(o.cy - cy) < Math.abs(m - cy) ? o.cy : m, way[0].cy);   // the nearest level
  const row = way.filter(o => Math.abs(o.cy - rowY) <= Math.max(8, o.r.height / 2));
  navMark(row.sort((p, q) => Math.abs(p.cx - cx) - Math.abs(q.cx - cx))[0].x);
}
addEventListener('keydown', e => {
  if ((!bubble.classList.contains('show') && !menuEl.classList.contains('show')) || e.target.matches?.('input, textarea, select, [contenteditable]') || e.ctrlKey || e.altKey || e.metaKey) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, dir = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[k];
  if (dir) { e.preventDefault(); return navMove(...dir); }
  if ((k === 'Enter' || k === ' ') && navEl) { e.preventDefault(); const x = navEl;
    if (x.matches('input, textarea, select')) { navMark(null); return x.focus(); }
    for (const t of ['mousedown', 'mouseup']) x.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window }));   // some controls act on mousedown
    x.click(); if (!x.isConnected || !navItems().includes(x)) navMark(null); return; }
  if (e.key.length === 1) { navMark(null); inp.focus(); }   // typing again: the letter lands in the box
});
addEventListener('mousedown', e => { if (e.isTrusted) navMark(null); }, true);
inp.addEventListener('focus', () => navMark(null));
// Esc with the focus outside the box (log, a tool line, the stage, the ☰ menu, a permission card): closes the chat at once.
// Capture phase, ahead of index.html's own handlers. Work keeps running; only .stop interrupts
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const stop = () => { e.preventDefault(); e.stopPropagation(); };
  // Esc = back one level, innermost first: equalizer pop-up > drop-down > Models page > settings menu > Spotify popup > ? sheet > a text box > Spotify page > Spotify hub > the chat
  if (window.EQ?.isOpen()) { stop(); return EQ.close(); }
  if (menuEl.classList.contains('show')) { stop(); navMark(null);
    if (ddOpen) { ddOpen = ''; return renderMenu(lastMenu); }
    if (mview === 'focus' || mview === 'night') return menuSwap('modes');
    if (mview === 'models') return menuSwap('');
    return closeMenu(); }
  const pop = document.querySelector('.sppop'); if (pop && pop.style.display === 'block') { stop(); pop.hide(); return; }
  if (cheatEl.classList.contains('on')) { stop(); return toggleCheat(false); }
  if (e.target !== inp && e.target.matches?.('input, textarea, select')) { stop(); e.target.blur(); return; }   // another box (Spotify search...): back to key navigation
  const hub = spHub(); if (hub && e.target !== inp) { stop(); navMark(null);
    if (+hub.dataset.depth > 0) return hub.querySelector('[data-nav="back"]').click();   // an album / artist / search page: back a page
    return PANEL.leave() || cc.app('spotify'); }                                                           // the hub's first page: close the hub
  if (e.target === inp || !bubble.classList.contains('show')) return;                    // the box itself: its own handler leaves typing first
  stop(); navMark(null); closeChat();
}, true);
