// Dates are shown in Malaysia time (UTC+8) for everyone, like the old site.
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MYT = 8 * 36e5;

/** Day number in Malaysia time (days since 1970-01-01), for whole-day differences. */
export function dayNo(t: number): number { return Math.floor((t + MYT) / 864e5); }

export function shortDate(iso: string): string {
  const d = new Date(Date.parse(iso) + MYT);
  return `${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`;
}

/** "today", "tomorrow", "in 9 days", "this week" for week-only items. */
export function whenText(startIso: string, exact: boolean, now = Date.now()): string {
  const n = dayNo(Date.parse(startIso)) - dayNo(now);
  if (!exact && n <= 0) return 'this week';
  if (n <= 0) return 'today';
  if (n === 1) return 'tomorrow';
  return exact ? `in ${n} days` : `in about ${n} days`;
}

/** The date column for a deadline: "Mon 18 Jan, 2.15 pm" for exact items (keeps the time), or "28 Dec – 3 Jan (Week 14)" for week-only items. */
export function whenLabel(d: { exact: boolean; start: string; detail: string }): string {
  const first = d.detail.split(' · ')[0];
  if (!d.exact) {   // "Week 14" -> "28 Dec – 3 Jan (Week 14)": people think in dates, not planner weeks
    const a = new Date(Date.parse(d.start) + MYT), b = new Date(Date.parse(d.start) + MYT + 6 * 864e5);
    const left = a.getUTCMonth() === b.getUTCMonth() ? `${a.getUTCDate()}` : `${a.getUTCDate()} ${MON[a.getUTCMonth()]}`;
    return `${left}–${b.getUTCDate()} ${MON[b.getUTCMonth()]}` + (/^Week \d+$/.test(first) ? ` (${first})` : '');
  }
  const time = /,\s*(\d{1,2}(?:[.:]\d{2})?\s*[ap]m)/i.exec(first);
  return shortDate(d.start) + (time ? ', ' + time[1] : '');
}
