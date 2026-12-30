// Quick notes into the Obsidian vault. Only ever adds to the end of its own file; never changes or removes anything
const fs = require('fs'), path = require('path');
module.exports = function notes({ vaults }) {
  return async function add({ text }) {
    const t = String(text || '').replace(/\r/g, '').trim().slice(0, 20000), v = vaults().find(p => fs.existsSync(p)); if (!t) return { err: 'There is nothing to save.' }; if (!v) return { err: 'No Obsidian vault was found on this PC.' };
    const box = fs.readdirSync(v, { withFileTypes: true }).find(e => e.isDirectory() && /\binbox$/i.test(e.name)), name = 'Quick notes.md', f = path.join(v, box ? box.name : '', name), d = new Date(), p = n => String(n).padStart(2, '0');
    let nl = ''; try { const s = fs.readFileSync(f, 'utf8'); if (s && !s.endsWith('\n')) nl = '\n'; } catch {}
    await fs.promises.appendFile(f, `${nl}- ${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())} ${t.replace(/\n+/g, '\n  ')}\n`); return { ok: name };
  };
};
