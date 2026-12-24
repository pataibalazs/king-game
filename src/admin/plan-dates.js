// Dates are plain text like "2026-05-01", so they can be compared and used as keys. Counting is done in UTC, where every
// day has 24 hours.
const DAY_MILLISECONDS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'];
const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const SHORT_MONTHS = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'];

const momentOf = (date) => Date.parse(`${date}T00:00:00Z`);

export function addDays(date, count) {
  const moment = momentOf(date) + count * DAY_MILLISECONDS;
  return new Date(moment).toISOString().slice(0, 10);
}

export function daysBetween(from, to) {
  const milliseconds = momentOf(to) - momentOf(from);
  return Math.round(milliseconds / DAY_MILLISECONDS);
}

export function datesFrom(first, count) {
  return Array.from({ length: count }, (_, i) => addDays(first, i));
}

// The date on the clock of this computer.
export function dateToday() {
  const now = new Date();
  const localMidnight = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return new Date(localMidnight).toISOString().slice(0, 10);
}

// 0 is Monday.
export function weekdayOf(date) {
  const sundayFirst = new Date(momentOf(date)).getUTCDay();
  return (sundayFirst + 6) % 7;
}

export function partsOf(date) {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month: MONTHS[month - 1], shortMonth: SHORT_MONTHS[month - 1], day, weekday: WEEKDAYS[weekdayOf(date)] };
}

export function longDate(date) {
  const { month, day, weekday } = partsOf(date);
  return `${month} ${day}., ${weekday}`;
}

export function shortDate(date) {
  const { shortMonth, day } = partsOf(date);
  return `${shortMonth} ${day}.`;
}
