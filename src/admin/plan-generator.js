// Chooses the guests of whole months. The rules of a day are those of the game (quests/day-planner.js); here they only get
// what a calendar knows more than a game: days that are already fixed, before and after. Nothing in here needs a page,
// only DayPlanner has to be there.
import { addDays, datesFrom, daysBetween } from './plan-dates.js';

const LASTING_REST = 14; // days
const NEAR_DAYS = 6; // before and after; together with the day itself a week
export const GUEST_ROLES_IN_ORDER = ['villager', 'funny', 'trade', 'lasting'];

// The same seed always gives the same numbers between 0 and 1.
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    const positive = (mixed ^ (mixed >>> 14)) >>> 0;
    return positive / 4294967296;
  };
}

// In the plan the king always says yes, so every visit is followed by the next one.
class CalendarPlanner extends DayPlanner {
  // Some guests only make sense when something has happened in a kingdom, so they are only chosen by hand.
  buildDay(day, away) {
    const conditional = this.members.filter((id) => this.settingsOf(id).needs);
    return super.buildDay(day, [...away, ...conditional]);
  }

  // What the guests have added is different in every kingdom, so a planned day always has the usual places.
  placesOf() {
    return { ...this.mix };
  }

  // New players begin all the time, so the lasting guests begin again when all of them have been here.
  chooseLasting(day, away, guests) {
    const lasting = this.members.filter((id) => this.settingsOf(id).role === 'lasting');
    const big = lasting.filter((id) => this.settingsOf(id).size === 'big');
    const isAnyBigLeft = big.some((id) => !this.isOver(id));
    if (!isAnyBigLeft) this.beginAgain(big, day);
    const guest = super.chooseLasting(day, away, guests);
    if (guest) return guest;
    this.beginAgain(lasting, day);
    return super.chooseLasting(day, away, guests);
  }

  beginAgain(ids, day) {
    const rested = ids.filter((id) => {
      const { lastPlanned } = this.history.get(id);
      return this.isOver(id) && day - lastPlanned >= LASTING_REST;
    });
    this.startOver(rested);
  }

  startOver(ids) {
    ids.forEach((id) => {
      const { lastPlanned } = this.history.get(id);
      this.history.set(id, { ...DayPlanner.newHistory(), lastPlanned, lastBefore: lastPlanned });
    });
  }

  // In a calendar everybody big adds something each time. A later visit without anything new would look the same on a day
  // that is fixed already, and the next month could not know when the last big one was here.
  hasMoreToTell(id) {
    return this.settingsOf(id).size !== 'big' && super.hasMoreToTell(id);
  }

  // Of the fixed days only the guests are known. A big one who has added everything and comes once more has begun again.
  playFixedDay(day, ids) {
    const again = ids.filter((id) => this.settingsOf(id).size === 'big' && this.isOver(id));
    this.startOver(again);
    this.playDay(day, ids);
  }

  playDay(day, ids) {
    ids.forEach((id) => this.markPlanned(id, day));
    ids.forEach((id) => this.record(id, day, true));
  }
}

// guests: Map of id -> { kind, days, role, size, chance, visits, isAnimal, needs }
// mix: { villager, funny, trade, lasting } guests a day
// days: { date: [id, ...] } everything that is known already
// dates: the days to choose guests for; what "days" says about them only means that other people should come now
// Returns { date: [id, ...] } for these dates.
export function generatePlan({ guests, mix, days, dates, seed }) {
  if (dates.length === 0) return {};
  const wanted = new Set(dates);
  const known = knownDays(days, guests);
  const fixedDates = Object.keys(known).filter((date) => !wanted.has(date));
  const allDates = [...fixedDates, ...dates].sort();
  const [firstDate] = allDates;
  const lastWanted = [...dates].sort().at(-1);
  const calendar = datesFrom(firstDate, daysBetween(firstDate, lastWanted) + 1);
  const fixedVisits = fixedDates.flatMap((date) => known[date].map((id) => ({ id, date })));

  const settingsOf = (id) => guests.get(id);
  const random = seededRandom(seed);
  const planner = new CalendarPlanner([...guests.keys()], settingsOf, { ...mix }, random);
  planner.guests = guests;
  const plan = {};
  calendar.forEach((date, i) => {
    const day = i + 1;
    const present = known[date] ?? [];
    if (!wanted.has(date)) {
      planner.playFixedDay(day, present);
      return;
    }
    const crowded = crowdedOut(date, { ...known, ...plan }, wanted, guests);
    const wishes = wishesFor(date, present, fixedVisits, guests).map((away) => [...away, ...crowded]);
    const chosen = chooseDay(planner, day, wishes);
    planner.playDay(day, chosen);
    plan[date] = chosen;
  });
  return plan;
}

// Without people whom the game does not know any more.
function knownDays(days, guests) {
  const cleaned = Object.entries(days).map(([date, ids]) => {
    const known = ids.filter((id) => guests.has(id));
    return [date, known];
  });
  return Object.fromEntries(cleaned);
}

// Who should stay away on a date, in lists from strict to modest: those who come again too soon after it, those who come
// on the next day, and those who had this day until now.
function wishesFor(date, present, fixedVisits, guests) {
  const later = fixedVisits.filter((visit) => visit.date > date);
  const tooSoon = later.filter((visit) => {
    const gap = daysBetween(date, visit.date);
    return gap < guests.get(visit.id).days;
  });
  const nextDate = addDays(date, 1);
  const nextDay = later.filter((visit) => visit.date === nextDate);
  const tooSoonIds = tooSoon.map(({ id }) => id);
  const nextDayIds = nextDay.map(({ id }) => id);
  return [[...tooSoonIds, ...present], [...nextDayIds, ...present], nextDayIds];
}

// Guests with something big stay away when a fixed day soon after this date has one. The planner looks back by itself, but
// it cannot know the days that come later.
function crowdedOut(date, days, wanted, guests) {
  const nextDates = datesFrom(addDays(date, 1), NEAR_DAYS);
  const fixedDates = nextDates.filter((other) => !wanted.has(other));
  const later = fixedDates.flatMap((other) => days[other] ?? []).map((id) => guests.get(id));
  const hasBigLater = later.some(({ size }) => size === 'big');
  if (!hasBigLater) return [];
  const bigOnes = [...guests.values()].filter(({ size }) => size === 'big');
  return bigOnes.map(({ id }) => id);
}

// Takes the strictest wish that still leaves enough people of every role, or else the strictest one with a whole day.
// Somebody who was here the day before is only taken when there is nobody else.
function chooseDay(planner, day, wishes) {
  const hasEveryRole = (ids) => {
    const counts = mixOf(ids, planner.guests);
    return GUEST_ROLES_IN_ORDER.every((role) => counts[role] === planner.mix[role]);
  };
  const isWhole = (ids) => ids.length === planner.dayLength;
  const hereYesterday = planner.members.filter((id) => planner.history.get(id).lastPlanned === day - 1);
  const isFresh = (ids) => ids.every((id) => !hereYesterday.includes(id));
  const choose = (away) => {
    planner.forgetAfter(day - 1, day);
    return planner.buildDay(day, away);
  };
  const days = wishes.map(choose);
  const freshDays = days.filter(isFresh);
  const chosen = freshDays.find(hasEveryRole) ?? freshDays.find(isWhole) ?? days.find(isWhole) ?? days.at(-1);
  planner.forgetAfter(day - 1, day);
  return chosen;
}

// Who comes on a day, in numbers.
export function mixOf(ids, guests) {
  const people = ids.map((id) => guests.get(id)).filter(Boolean);
  const countOf = (isWanted) => people.filter(isWanted).length;
  const roleCounts = GUEST_ROLES_IN_ORDER.map((role) => [role, countOf((guest) => guest.role === role)]);
  return {
    ...Object.fromEntries(roleCounts),
    animals: countOf(({ isAnimal }) => isAnimal),
    unknown: ids.length - people.length,
  };
}
