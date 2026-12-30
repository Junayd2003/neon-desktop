// The PC panel's other half (pc.js draws it): keeps tools/pcstat.exe running while the panel is open, hands it the panel's commands, and asks Windows for an administrator when one needs it
const { spawn, execFile } = require('child_process'), path = require('path');
const ok = v => typeof v === 'string' && v.length < 4000 && !/[\t\r\n\0]/.test(v), num = v => /^\d{1,20}$/.test(String(v));
module.exports = function pc({ built, send, shell }) {
  let p = null, exe = null, n = 0, want = false; const wait = new Map(), files = new Set();
  const stop = () => { want = false; const q = p; p = null; q?.stdin.end(); for (const r of wait.values()) r('PC health was closed.'); wait.clear(); };
  async function start() {
    want = true; exe ||= await built('pcstat', ['System.Management', 'System.ServiceProcess', 'System.Drawing'].map(d => `-r:${d}.dll`)); if (!exe) return 'PC health could not be started.'; if (p || !want) return '';
    const q = p = spawn(exe, [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); q.stdin.on('error', () => {}); q.on('error', () => {}); q.stdout.setEncoding('utf8'); let buf = '';
    q.stdout.on('data', d => { buf += d; const l = buf.split('\n'); buf = l.pop(); if (p !== q) return; for (const x of l) { let m; try { m = JSON.parse(x); } catch { continue; } if (m.t === 're') { wait.get(m.id)?.(m.r); wait.delete(m.id); } else { if (m.f) files.add(m.f); send('pc', m); } } });
    q.on('exit', () => { if (p !== q) return; p = null; send('pc', { t: 'gone' }); }); return '';
  }
  const tell = (...a) => new Promise(r => { if (!p) return r('PC health is not running.'); const id = String(++n); wait.set(id, r); p.stdin.write([id, ...a].join('\t') + '\n'); setTimeout(() => { if (wait.delete(id)) r('No answer.'); }, 50e3); });
  const asAdmin = a => new Promise(r => execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', "try { exit (Start-Process -FilePath $env:NC_EXE -ArgumentList 'do', $env:NC_DO -Verb RunAs -WindowStyle Hidden -Wait -PassThru).ExitCode } catch { exit 9 }"], { windowsHide: true, timeout: 120e3, env: { ...process.env, NC_EXE: exe, NC_DO: Buffer.from(a.join('\t')).toString('base64') } }, e => r(!e ? '' : e.code === 9 ? 'Windows did not get the permission it asked for.' : 'Windows would not do that, even as administrator.')));
  const one = (a, ...more) => num(a.pid) && num(a.born) ? act(a.op, String(a.pid), String(a.born), ...more) : '?', said = r => typeof r === 'string' && r.startsWith('file:') ? (shell.showItemInFolder(r.slice(5)), '') : r;
  const act = async (...a) => { const r = await tell(...a); return r === 'admin' ? asAdmin(a) : r; };
  async function call(a = {}) {
    switch (a.op) {
      case 'start': return start();
      case 'stop': return stop();
      case 'end': return num(a.pid) && num(a.born) ? act('end', String(a.pid), String(a.born), a.tree ? 'tree' : '') : '?';
      case 'close': return num(a.pid) ? tell('close', String(a.pid)) : '?';
      case 'prio': return num(a.pid) && num(a.born) && /^[0-5]$/.test(a.v) ? act('prio', String(a.pid), String(a.born), String(a.v)) : '?';
      case 'eco': return one(a, a.on ? '1' : '0');
      case 'aff': return num(a.mask) ? one(a, String(a.mask)) : '?';
      case 'affget': case 'chain': return one(a);
      case 'dump': return said(await one(a));
      case 'user': return /^(msg|disc|off)$/.test(a.v) && num(a.id) && (a.v !== 'msg' || ok(a.text)) ? act('user', a.v, String(a.id), a.text || '') : '?';
      case 'rate': return [0, 500, 1000, 4000].includes(a.ms) ? tell('rate', String(a.ms)) : '?';
      case 'now': return tell('now');
      case 'props': return files.has(a.f) ? tell('props', a.f) : '?';
      case 'open': if (['resmon.exe', 'services.msc'].includes(a.v)) shell.openPath(path.join(process.env.WINDIR || 'C:\\Windows', 'System32', a.v)); return '';
      case 'history': return new Promise(r => execFile('powershell', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'tools', 'app-usage.ps1')], { windowsHide: true, timeout: 45e3, encoding: 'utf8', maxBuffer: 1 << 24 }, (e, o) => { try { r(JSON.parse(o)); } catch { r('Windows did not give its app history.'); } }));
      case 'startups': case 'services': return tell(a.op);
      case 'startup': return ok(a.w) && ok(a.id) ? act('startup', a.w, a.id, a.on ? '1' : '0') : '?';
      case 'service': return /^(start|stop|restart)$/.test(a.v) && ok(a.id) ? act('service', a.v, a.id) : '?';
      case 'where': if (files.has(a.f)) shell.showItemInFolder(a.f); return '';
      case 'search': if (ok(a.n)) shell.openExternal('https://www.google.com/search?q=' + encodeURIComponent(a.n + ' process')); return '';
      case 'run': {                                            // what you type, as Win+R would take it
        const m = ok(a.cmd) && /^\s*(?:"([^"]+)"|(\S+))\s*(.*)$/.exec(a.cmd); if (!m) return 'Type a program, folder or address.';
        return new Promise(r => execFile('powershell', ['-NoProfile', '-NonInteractive', '-Command', "$p = @{ FilePath = $env:NC_F }; if ($env:NC_A) { $p.ArgumentList = $env:NC_A }; if ($env:NC_R) { $p.Verb = 'RunAs' }; try { Start-Process @p -ErrorAction Stop } catch { exit 9 }"], { windowsHide: true, timeout: 120e3, env: { ...process.env, NC_F: m[1] || m[2], NC_A: m[3], NC_R: a.admin ? '1' : '' } }, e => r(e ? `Windows could not open "${m[1] || m[2]}".` : '')));
      }
    }
  }
  return { call, stop };
};
