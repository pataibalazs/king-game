// Adds up a month: who comes how often, who never does, and which days look unusual.
import { ROLE_NAMES } from './guests.js';
import { addDays, datesFrom } from './plan-dates.js';
import { GUEST_ROLES_IN_ORDER, MOST_ANIMALS_A_WEEK, mixOf, visitsToAdd } from './plan-generator.js';

const MOST_ANIMALS = 1; // a day
const WEEK = 7;
const BIG_REST = 4; // days without somebody else big before a big guest
const DAYS_REMEMBERED = 60; // like the generator at the end of a month: this month and the one before

// Which roles have more or fewer guests than on a usual day.
function roleRemark(counts, mix) {
  const different = GUEST_ROLES_IN_ORDER.filter((role) => counts[role] !== mix[role]);
  const parts = different.map((role) => `${counts[role]} ${ROLE_NAMES[role]} (${mix[role]} helyett)`);
  return parts.join(', ');
}

const knownOn = (date, board, guests) => board.guestsOn(date).map((id) => guests.get(id)).filter(Boolean);

// Does somebody come who adds something big? Later visits of the same guest add nothing any more.
function isBigDay(date, board, guests) {
  return knownOn(date, board, guests).filter(({ size }) => size === 'big').some((guest) => {
    const earlierDates = datesFrom(addDays(date, -DAYS_REMEMBERED), DAYS_REMEMBERED);
    const visitsBefore = earlierDates.filter((other) => board.guestsOn(other).includes(guest.id)).length;
    return visitsBefore < visitsToAdd(guest);
  });
}

function weekRemarks(date, board, guests) {
  const today = knownOn(date, board, guests);
  const week = datesFrom(addDays(date, 1 - WEEK), WEEK);
  const daysBefore = week.slice(0, -1);
  const before = daysBefore.flatMap((other) => knownOn(other, board, guests));
  const animalsToday = today.filter(({ isAnimal }) => isAnimal).length;
  const animals = animalsToday + before.filter(({ isAnimal }) => isAnimal).length;
  const bigToday = isBigDay(date, board, guests);
  const lastDays = datesFrom(addDays(date, -BIG_REST), BIG_REST);
  const remarks = [];
  if (animalsToday > 0 && animals > MOST_ANIMALS_A_WEEK) remarks.push(`${animals} állat 7 nap alatt`);
  if (bigToday && lastDays.some((other) => isBigDay(other, board, guests))) remarks.push('Két nagy maradandó túl közel');
  return remarks;
}

// Short sentences about a day, nothing when it is like the days of the game. The admin may do all of this on purpose.
export function remarksOn(date, board, guests, mix) {
  const ids = board.guestsOn(date);
  if (ids.length === 0) return [];
  const counts = mixOf(ids, guests);
  const { animals, unknown } = counts;
  const usual = mix.villager + mix.funny + mix.trade + mix.lasting;
  const dayBefore = board.guestsOn(addDays(date, -1));
  const again = ids.filter((id) => dayBefore.includes(id) && guests.has(id));
  const first = guests.get(ids[0]);
  const roles = roleRemark(counts, mix);
  const remarks = [];
  if (ids.length < usual) remarks.push(`Csak ${ids.length} vendég, a játék kiegészíti`);
  if (ids.length > usual) remarks.push(`Sok: ${ids.length} vendég, csak az első ${usual} jön`);
  if (roles) remarks.push(roles);
  if (first?.role === 'lasting' && ids.length > 1) remarks.push('Maradandó vendég jön elsőnek');
  if (animals > MOST_ANIMALS) remarks.push(`${animals} állat egy napon`);
  if (unknown > 0) remarks.push(`${unknown} ismeretlen vendég`);
  remarks.push(...weekRemarks(date, board, guests));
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
