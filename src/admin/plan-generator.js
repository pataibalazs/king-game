// Chooses the guests of whole months. The rules of a day are those of the game (quests/day-planner.js); here they only get
// what a calendar knows more than a game: days that are already fixed, before and after. Nothing in here needs a page,
// only DayPlanner has to be there.
import { addDays, datesFrom, daysBetween } from './plan-dates.js';

const REST_AFTER_STORY = 14; // days; whoever has told everything lets the others come first
const LATE_AFTER = 3; // days; when many wait longer than this, one more of them comes and one new face less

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
    this.dayNow = day;
    const conditional = this.members.filter((id) => this.settingsOf(id).needs);
    return super.buildDay(day, [...away, ...conditional]);
  }

  // When everybody has been here, those who have rested longest enough come first.
  pick(ids) {
    const { dayNow, history } = this;
    const isRested = (id) => history.get(id).nextDay <= dayNow;
    const isReady = (id) => {
      const { isFinished, nextDay } = history.get(id);
      const rest = isFinished ? REST_AFTER_STORY : 0;
      return nextDay + rest <= dayNow;
    };
    const ready = ids.filter(isReady);
    const rested = ids.filter(isRested);
    const best = [ready, rested, ids].find((group) => group.length > 0);
    return super.pick(best ?? []);
  }

  returningLimitOf(type, day) {
    const usual = super.returningLimitOf(type, day);
    const late = this.members.filter((id) => this.settingsOf(id).type === type && this.isDue(id, day - LATE_AFTER));
    return late.length > usual ? usual + 1 : usual;
  }

  // Some come for ever. When they have told everything, they rest like the others.
  record(id, day, accepted) {
    super.record(id, day, accepted);
    const past = this.history.get(id);
    const hasToldAll = past.visitsDone >= this.settingsOf(id).visits.length;
    if (hasToldAll && !past.isFinished) past.nextDay += REST_AFTER_STORY;
  }

  playDay(day, ids) {
    this.useDay(day, ids);
    ids.forEach((id) => this.record(id, day, true));
  }
}

// guests: Map of id -> { kind, days, type, chance, visits, isAnimal, needs }
// mix: { plain, odd } guests a day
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
  const plan = {};
  calendar.forEach((date, i) => {
    const day = i + 1;
    const present = known[date] ?? [];
    if (!wanted.has(date)) {
      planner.playDay(day, present);
      return;
    }
    const wishes = wishesFor(date, present, fixedVisits, guests);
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

// Takes the strictest wish that still leaves enough people for a whole day.
function chooseDay(planner, day, wishes) {
  const { plain, odd } = planner.mix;
  let chosen = [];
  wishes.some((away) => {
    planner.forgetAfter(day - 1, day);
    chosen = planner.buildDay(day, away);
    return chosen.length >= plain + odd;
  });
  return chosen;
}

// Who comes on a day, in numbers.
export function mixOf(ids, guests) {
  const people = ids.map((id) => guests.get(id)).filter(Boolean);
  const countOf = (isWanted) => people.filter(isWanted).length;
  return {
    plain: countOf(({ type }) => type === 'plain'),
    odd: countOf(({ type }) => type === 'odd'),
    animals: countOf(({ isAnimal }) => isAnimal),
    unknown: ids.length - people.length,
  };
}
