// Your deadlines: reads a private calendar link (Canvas: Calendar > Calendar feed). The link is a secret, since anyone who has it can read the calendar: it is stored encrypted, and never logged, shown or given to him.
const DAY = 864e5;
const unesc = s => s.replace(/\\([nN,;\\])/g, (_, c) => c === 'n' || c === 'N' ? ' ' : c).replace(/\s+/g, ' ').trim();
// an .ics date -> { at: ms, day: true for a whole day }
function when(v, zone) {
  const m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/.exec(v); if (!m) return null; const [y, mo, d, h, mi, s] = m.slice(1, 7).map(x => +x || 0);
  if (!m[4]) return { at: new Date(y, mo - 1, d).getTime(), day: true }; const utc = Date.UTC(y, mo - 1, d, h, mi, s); if (m[7]) return { at: utc, day: false };
  if (zone) try { const f = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }), off = t => { const p = Object.fromEntries(f.formatToParts(t).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - t; }; return { at: utc - off(utc - off(utc)), day: false }; } catch {}   // a zone name Windows made up: taken as this PC's time
  return { at: new Date(y, mo - 1, d, h, mi, s).getTime(), day: false };
}
// shortcut: a repeating event counts once, on its first date (Canvas doesn't send any). Read RRULE when an Outlook or Google calendar is added
function parse(text) {
  const out = []; let e = null, sub = 0;
  for (const l of String(text).replace(/\r?\n[ \t]/g, '').split(/\r?\n/)) {
    if (l === 'BEGIN:VEVENT') { e = {}; sub = 0; continue; } if (!e) continue; if (l === 'END:VEVENT') { if (e.t && e.n && !e.off) out.push({ n: e.n, at: e.t.at, day: e.t.day, due: /assignment/i.test(e.id || ''), url: e.url || '' }); e = null; continue; }
    if (l.startsWith('BEGIN:')) { sub++; continue; } if (l.startsWith('END:')) { sub--; continue; } if (sub) continue;   // an alarm inside the event has its own fields
    const m = /^([A-Z-]+)((?:;[^:;=]+=(?:"[^"]*"|[^:;]*))*):(.*)$/.exec(l); if (!m) continue; const [, k, p, v] = m;
    if (k === 'DTSTART') e.t = when(v, (/;TZID="?([^;:"]+)/.exec(p) || [])[1]); else if (k === 'SUMMARY') e.n = unesc(v).slice(0, 200); else if (k === 'UID') e.id = v; else if (k === 'URL' && /^https:\/\//i.test(v)) e.url = v; else if (k === 'STATUS') e.off = v === 'CANCELLED';
  }
  return out.sort((a, b) => a.at - b.at);
}
const upcoming = (l, now = Date.now(), days = 14) => { const d = new Date(now); d.setHours(0, 0, 0, 0); return l.filter(e => e.at >= d.getTime() && e.at < d.getTime() + (days + 1) * DAY).slice(0, 12); };
function address(s) { try { const u = new URL(String(s).trim().replace(/^webcal:/i, 'https:')); return u.protocol === 'https:' && !u.username ? u.href : null; } catch { return null; } }

module.exports = function calendar({ st, save, lock, unlock, fetch = globalThis.fetch, open }) {
  let list = null, at = 0, busy = null, bad = '';
  async function read(url) {
    let r; try { r = await fetch(url, { signal: AbortSignal.timeout(15e3), headers: { Accept: 'text/calendar' } }); } catch { throw Error('The calendar could not be reached.'); }
    if (!r.ok) throw Error(r.status === 404 || r.status === 401 || r.status === 403 ? 'That calendar link no longer works.' : 'The calendar answered with an error (' + r.status + ').');
    const t = await r.text(); if (t.length > 2e7 || !/^\uFEFF?\s*BEGIN:VCALENDAR/.test(t)) throw Error('That link is not a calendar feed.'); return parse(t);
  }
  const view = () => ({ on: !!st.cal, l: list ? upcoming(list) : null, at, bad });
  const refresh = () => busy ||= (async () => { try { list = await read(unlock(st.cal)); at = Date.now(); bad = ''; } catch (e) { bad = e.message; } finally { busy = null; } })();
  return async function call(a = {}) {
    if (a.op === 'link') { const u = address(a.url); if (!u) return { err: 'Paste the whole link. It starts with https://' }; let l; try { l = await read(u); } catch (e) { return { err: e.message }; } st.cal = lock(u); list = l; at = Date.now(); bad = ''; save(); return view(); }
    if (a.op === 'forget') { st.cal = null; list = null; at = 0; bad = ''; save(); return view(); }
    if (a.op === 'open') { const e = list?.find(e => e.url && e.url === a.url); if (e) await open(e.url); return ''; }
    if (st.cal && Date.now() - at > 15 * 60e3) { const p = refresh(); if (!list) await p; }   // an older list shows at once, the new one the next time
    return view();
  };
};
Object.assign(module.exports, { parse, when, upcoming, address });
