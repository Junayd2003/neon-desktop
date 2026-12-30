// The search box's finder: apps from the Start menu, your files, and the notes in your Obsidian vault. Only looks when asked; reads, never writes.
const fs = require('fs'), path = require('path'), os = require('os');
const RUNS = /\.(exe|com|bat|cmd|ps1|psm1|vbs|vbe|js|jse|wsf|hta|msi|reg|scr|lnk|url|jar|pif|cpl|msc|py|pyw)$/i;   // a file that would run something is shown in its folder, not started
const JUNK = /uninstall|read ?me|release notes|licen[cs]e|documentation|website|^help$/i;
// how well a name fits: every word has to be in it. 0 = no
function score(name, words) {
  const n = name.toLowerCase(); let s = 0;
  for (const w of words) { const i = n.indexOf(w); if (i < 0) return 0; s += i === 0 ? 4 : /[^a-z0-9]/.test(n[i - 1]) ? 3 : 1; }
  return s / words.length + (n === words.join(' ') ? 4 : 0) + 1 / (n.length + 1);
}
const words = q => String(q).toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8);
const top = (list, ws, name, n) => list.map(x => [score(name(x), ws), x]).filter(a => a[0]).sort((a, b) => b[0] - a[0]).slice(0, n).map(a => a[1]);

module.exports = function finder({ walk, listFiles, storeApps, open, show, url, blocked = () => false, home = os.homedir(), menus, vaults }) {
  let apps = null, appsAt = 0, notes = null, notesAt = 0, files = null, filesAt = 0, reading = null; const text = new Map(), known = new Map();
  menus ||= [process.env.ProgramData, process.env.APPDATA].filter(Boolean).map(d => path.join(d, 'Microsoft', 'Windows', 'Start Menu', 'Programs'));
  vaults ||= () => { try { return Object.values(JSON.parse(fs.readFileSync(path.join(process.env.APPDATA, 'obsidian', 'obsidian.json'), 'utf8')).vaults).map(v => v.path); } catch { return []; } };
  async function getApps() {
    if (apps && Date.now() - appsAt < 10 * 60e3) return apps;
    const m = new Map(); for (const d of menus) for (const f of await walk(d, 4, n => /\.(lnk|url)$/i.test(n), () => false)) { const n = path.basename(f).replace(/\.\w+$/, ''); if (!JUNK.test(n) && !m.has(n.toLowerCase())) m.set(n.toLowerCase(), { n, f }); }
    apps = [...m.values()]; appsAt = Date.now();
    storeApps?.().then(l => { for (const a of l || []) if (!m.has(a.n.toLowerCase()) && !JUNK.test(a.n)) { m.set(a.n.toLowerCase(), a); apps.push(a); } }).catch(() => {});   // Microsoft Store apps come a moment later: Windows only lists them through PowerShell
    return apps;
  }
  async function getNotes() {
    if (notes && Date.now() - notesAt < 60e3) return notes;
    const l = []; for (const v of vaults()) for (const f of await walk(v, 8, n => /\.md$/i.test(n), n => n.startsWith('.'))) l.push({ n: path.basename(f, '.md'), f, d: path.relative(v, path.dirname(f)).replace(/\\/g, '/') });
    await Promise.all(l.map(async x => { try { const s = await fs.promises.stat(x.f), old = text.get(x.f);
      if (old?.m === s.mtimeMs) return; if (s.size > 4096 && s.blocks === 0) return;   // only in the cloud: reading it would download it
      text.set(x.f, { m: s.mtimeMs, t: s.size > 1e6 ? '' : (await fs.promises.readFile(x.f, 'utf8')).replace(/\s+/g, ' ') }); } catch {} }));
    notes = l; notesAt = Date.now(); return l;
  }
  // reading every folder takes seconds: the last list answers while a new one is read
  const getFiles = () => { if (!reading && (!files || Date.now() - filesAt > 5 * 60e3)) reading = listFiles().then(l => { files = l; filesAt = Date.now(); }, () => {}).finally(() => { reading = null; }); return files; };
  const inside = (l, ws, not) => { const o = []; for (const x of l) { if (o.length === 3) break; const t = text.get(x.f)?.t; if (!t || not.includes(x)) continue; const low = t.toLowerCase(); if (!ws.every(w => low.includes(w))) continue;
    const i = Math.max(0, low.indexOf(ws[0]) - 30); o.push({ x, s: (i ? '…' : '') + t.slice(i, i + 90) }); } return o; };
  async function search(q) {
    const ws = words(q); if (!ws.length) { getApps(); getNotes(); getFiles(); return { l: [], more: false }; }   // the box just opened: get ready
    const had = getFiles(), [A, N] = await Promise.all([getApps(), getNotes()]), F = had || files || [];
    const nt = top(N, ws, x => x.n, 3), vs = vaults().map(v => v.replace(/\\/g, '/').toLowerCase() + '/'), out = [];
    for (const a of top(A, ws, x => x.n, 4)) out.push({ k: 'app', n: a.n, s: blocked(a.n) ? 'blocked by Focus' : 'app', id: 'a' + (a.f || a.id), off: blocked(a.n), x: a });
    for (const x of nt) out.push({ k: 'note', n: x.n, s: 'note' + (x.d ? ' · ' + x.d : ''), id: 'n' + x.f, x });
    if (ws.join('').length > 2) for (const { x, s } of inside(N, ws, nt).slice(0, 3 - nt.length + 1)) out.push({ k: 'note', n: x.n, s, id: 'n' + x.f, x });
    for (const f of top(F.filter(f => !(/\.md$/i.test(f) && vs.some(v => (home.replace(/\\/g, '/') + '/' + f).toLowerCase().startsWith(v)))), ws, f => path.basename(f), 4)) out.push({ k: 'file', n: path.basename(f), s: path.dirname(f) === '.' ? 'home folder' : path.dirname(f), id: 'f' + f, x: { f: path.join(home, f) } });
    for (const o of out) known.set(o.id, o);
    return { l: out.map(({ x, ...o }) => o), more: !files };   // more: the files are still being read, ask again
  }
  async function go(id) {                       // -> what went wrong, or ''. Only things the box itself has listed can be opened
    const o = known.get(id); if (!o) return 'That result is gone. Search again.'; if (o.k === 'app' && blocked(o.n)) return o.n + ' is blocked by Focus mode.';
    if (o.k === 'note') { await url('obsidian://open?path=' + encodeURIComponent(path.resolve(o.x.f))); return ''; }
    if (o.k === 'app') return o.x.id ? (await url('shell:AppsFolder\\' + o.x.id), '') : await open(path.resolve(o.x.f)) || '';
    if (RUNS.test(o.x.f)) { show(o.x.f); return ''; } return await open(o.x.f) || '';
  }
  return { search, open: go, fileOf: id => known.get(id)?.k === 'file' ? known.get(id).x.f : null };
};
module.exports.score = score;
