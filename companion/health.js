// PC health for the search box: CPU, memory, disks, and the open apps using the most memory. Closing asks the app nicely, as its X button does; nothing is ever forced
const os = require('os'), fs = require('fs');
const KEEP = /^(electron|explorer|textinputhost|applicationframehost|shellexperiencehost|searchhost|startmenuexperiencehost|systemsettings|wallpaper\d*)$/i;
function apps(out) { const by = {}; for (const l of String(out).split(/\r?\n/)) { const m = /^([^|]+)\|(\d+)\|([01])$/.exec(l.trim()); if (!m) continue; const a = by[m[1]] ||= { n: m[1], mem: 0, win: false }; a.mem += +m[2]; a.win ||= m[3] === '1'; } return Object.values(by).filter(a => a.win && !KEEP.test(a.n)).sort((a, b) => b.mem - a.mem).slice(0, 8).map(({ n, mem }) => ({ n, mem })); }
const times = () => os.cpus().reduce((s, c) => { const t = Object.values(c.times).reduce((a, b) => a + b); return [s[0] + t - c.times.idle, s[1] + t]; }, [0, 0]);
module.exports = function health({ sh }) {
  let seen = [], was = times(), at = 0; const ps = c => sh('powershell', ['-NoProfile', '-NonInteractive', '-Command', c], 15e3);
  return async function call(a = {}) {
    if (a?.close) { if (!seen.includes(a.close)) return { err: 'That app is no longer in the list.' }; const r = await ps(`Get-Process -Name '${a.close.replace(/'/g, "''").replace(/[[\]*?]/g, '`$&')}' -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | ForEach-Object { [void]$_.CloseMainWindow() }`); if (!r.ok) return { err: 'That app could not be closed.' }; await new Promise(r => setTimeout(r, 1200)); }
    if (Date.now() - at > 60e3) { was = times(); await new Promise(r => setTimeout(r, 400)); } const now = times(), d = now[1] - was[1], cpu = d ? Math.round((now[0] - was[0]) / d * 100) : 0; was = now; at = Date.now();
    const r = await ps(`Get-Process | ForEach-Object { $_.ProcessName + '|' + $_.PrivateMemorySize64 + '|' + [int]($_.MainWindowHandle -ne 0) }`); if (!r.ok) return { err: 'PC health could not be read.' };
    const l = apps(r.out); seen = l.map(a => a.n); const disks = []; for (const n of ['C:', 'D:', 'E:']) try { const s = await fs.promises.statfs(n + '\\'); if (s.blocks) disks.push({ n, free: s.bavail * s.bsize, total: s.blocks * s.bsize }); } catch {}
    return { cpu, used: os.totalmem() - os.freemem(), total: os.totalmem(), disks, apps: l };
  };
};
module.exports.apps = apps;
