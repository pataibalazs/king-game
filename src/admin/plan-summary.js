// Adds up a month: who comes how often, who never does, and which days look unusual.
import { addDays } from './plan-dates.js';
import { mixOf } from './plan-generator.js';

const MOST_ANIMALS = 1;

// Short sentences about a day, nothing when it is like the days of the game. The admin may do all of this on purpose.
export function remarksOn(date, board, guests, mix) {
  const ids = board.guestsOn(date);
  if (ids.length === 0) return [];
  const { plain, odd, animals, unknown } = mixOf(ids, guests);
  const usual = mix.plain + mix.odd;
  const dayBefore = board.guestsOn(addDays(date, -1));
  const again = ids.filter((id) => dayBefore.includes(id) && guests.has(id));
  const isUsualSize = ids.length === usual;
  const isUsualMix = plain === mix.plain && odd === mix.odd;
  const remarks = [];
  if (ids.length < usual) remarks.push(`Csak ${ids.length} vendég`);
  if (ids.length > usual) remarks.push(`Sok: ${ids.length} vendég`);
  if (isUsualSize && !isUsualMix && unknown === 0) remarks.push(`${plain} hétköznapi, ${odd} furcsa`);
  if (animals > MOST_ANIMALS) remarks.push(`${animals} állat egy napon`);
  if (unknown > 0) remarks.push(`${unknown} ismeretlen vendég`);
  again.forEach((id) => remarks.push(`${guests.get(id).name} előző nap is jön`));
  return remarks;
}

export function countVisits(dates, board) {
  const counts = new Map();
  dates.forEach((date) => {
    board.guestsOn(date).forEach((id) => {
      const before = counts.get(id) ?? 0;
      counts.set(id, before + 1);
    });
  });
  return counts;
}

export function summaryOf(dates, board, guests, mix) {
  const counts = countVisits(dates, board);
  const known = [...guests.values()];
  const byName = (one, other) => one.name.localeCompare(other.name);
  const byCount = (one, other) => counts.get(other.id) - counts.get(one.id) || byName(one, other);
  const coming = known.filter(({ id }) => counts.has(id)).sort(byCount);
  const missing = known.filter(({ id }) => !counts.has(id)).sort(byName);
  const unusual = dates
    .map((date) => ({ date, remarks: remarksOn(date, board, guests, mix) }))
    .filter(({ remarks }) => remarks.length > 0);
  const emptyCount = dates.filter((date) => board.isEmpty(date)).length;
  return { counts, coming, missing, unusual, emptyCount };
}
