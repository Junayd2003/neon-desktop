// Night: your sleep and wake-up times. They drive the warm screen (Night Shift) and the bedtime reminder. Times are minutes since midnight
const DAY = 1440, int = (v, lo, hi, d) => Number.isInteger(v) && v >= lo && v <= hi ? v : d, bool = (v, d) => typeof v === 'boolean' ? v : d;
const BASE = { tint: true, remind: true, from: 22 * 60, to: 7 * 60, warm: 50, said: '' };
function clean(p, cur) {                         // cur with the good parts of p; the two times stay at least 15 minutes apart
  const c = { ...BASE, ...cur }, n = { tint: bool(p?.tint, c.tint), remind: bool(p?.remind, c.remind), from: int(p?.from, 0, DAY - 1, c.from), to: int(p?.to, 0, DAY - 1, c.to), warm: int(p?.warm, 5, 100, c.warm), said: String(c.said || ''), now: typeof c.now?.on === 'boolean' && Number.isFinite(c.now.until) ? c.now : null };
  const gap = (n.to - n.from + DAY) % DAY; if (gap < 15 || gap > DAY - 15) { n.from = c.from; n.to = c.to; } return n;
}
const mins = d => d.getHours() * 60 + d.getMinutes();
const isNight = (n, d) => (mins(d) - n.from + DAY) % DAY < (n.to - n.from + DAY) % DAY;
// the reminder comes once a night, and up to 30 minutes late if the PC was off or asleep at bedtime. Returns tonight's mark (kept in n.said once shown), or ''
function due(n, d) { const late = (mins(d) - n.from + DAY) % DAY; if (late >= 30) return ''; const s = new Date(d - late * 6e4), key = `${s.getFullYear()}-${s.getMonth() + 1}-${s.getDate()}`; return n.said === key ? '' : key; }
// switched by hand, outside the times or inside them: on lasts until you wake up, off until bedtime. now = { on, until: ms } or null = the schedule decides
const lit = (n, d) => n.now && n.now.until > d ? n.now.on : n.tint && isNight(n, d);
function flip(n, d, on) { if (on === (n.tint && isNight(n, d))) return null; const u = new Date(d), t = on ? n.to : n.from; u.setHours(t / 60 | 0, t % 60, 0, 0); if (u <= d) u.setDate(u.getDate() + 1); return { on, until: +u }; }
const clock = m => `${(m / 60 | 0) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'AM' : 'PM'}`;
module.exports = { clean, isNight, due, clock, lit, flip };
