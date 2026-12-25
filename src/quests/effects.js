// What a yes brings later: this evening, or in whole parts every evening for some days, see timings.js. Only calculates, so
// the simulators use it as well. "change" is always like { gold: 20, people: 1 }.
const TIMING_WITHOUT_ENTRY = { timing: 'now' };
const NO_EVENING = 0; // before the first day

const timingOf = (id) => GUEST_TIMINGS[id] ?? TIMING_WITHOUT_ENTRY;
const isEmptyChange = (change) => Object.keys(change).length === 0;

function partOfChange(change, isWanted) {
  const entries = Object.entries(change).filter(([key, amount]) => isWanted(key, amount));
  return Object.fromEntries(entries);
}

// So many evenings bring something. Whoever helps for ever brings what the visit itself gives in one evening.
function eveningsOf({ timing, lasts }) {
  const isForSomeDays = timing === 'daily' && lasts !== FOR_EVER;
  return isForSomeDays ? lasts : 1;
}

// Splits what an answer changes into { now, later }. The king pays at once and gets the goods later. The people are glad at
// once, but when there are no goods to wait for, their happiness is what comes later. "later" is null or { left, evenings }.
function partsOfAnswer(request, accepted, change) {
  const timing = timingOf(request.id);
  const comesAtOnce = !accepted || timing.timing === 'now';
  if (comesAtOnce) return { now: change, later: null };
  const isGoods = (key, amount) => amount > 0 && key !== 'happiness';
  const goods = partOfChange(change, isGoods);
  const isGain = (key, amount) => amount > 0;
  const left = isEmptyChange(goods) ? partOfChange(change, isGain) : goods;
  if (isEmptyChange(left)) return { now: change, later: null };
  const now = partOfChange(change, (key) => !(key in left));
  return { now, later: { left, evenings: eveningsOf(timing) } };
}

// The part of this evening: whole numbers, the larger ones first, and all of them together are what was left.
function partOfEvening({ left, evenings }) {
  const parts = Object.entries(left).map(([key, amount]) => [key, Math.ceil(amount / evenings)]);
  return Object.fromEntries(parts);
}

function afterEvening({ id, left, evenings }) {
  const part = partOfEvening({ left, evenings });
  const rest = Object.entries(left).map(([key, amount]) => [key, amount - part[key]]);
  const stillLeft = rest.filter(([, amount]) => amount > 0);
  return { id, left: Object.fromEntries(stillLeft), evenings: evenings - 1 };
}

// On how many evenings something really comes: 2 loaves for a week are there after two evenings.
function eveningsLeftOf({ left, evenings }) {
  const mostParts = Math.max(0, ...Object.values(left));
  return Math.min(evenings, mostParts);
}

// What has really changed between two amounts, in whole numbers.
function differenceBetween(before, after) {
  const entries = Object.keys(after).map((key) => [key, Math.round(after[key] - before[key])]);
  const changed = entries.filter(([, difference]) => difference !== 0);
  return Object.fromEntries(changed);
}

// Which goods a yes still brings, and when, for the short line in the bubble: { keys, evenings }, or null. "evenings" is
// null when it never ends.
function promiseOf(request, later) {
  if (request.isWedding) return { keys: Object.keys(WEDDING.everyEvening), evenings: null };
  if (request.isLucky) return { keys: [], evenings: 1, isUnsure: true };
  const isEveryEvening = MORNING_EFFECTS.includes(request.effect);
  if (isEveryEvening) return { keys: [request.effect], evenings: null };
  if (!later) return null;
  return { keys: Object.keys(later.left), evenings: eveningsLeftOf(later) };
}

// Everything that is still to come. It is saved with the kingdom, together with the day whose evening has been paid, so
// nothing comes twice when the page is opened again in the evening.
class RunningEffects {
  constructor() {
    this.running = []; // { id, left, evenings }, and "line" when luck has decided about it
    this.paidOn = NO_EVENING;
    this.arrived = []; // what came on that evening: { id, change, evenings, line }, how many are still to come, none when it never ends
  }

  begin(id, later) {
    if (later) this.running.push({ id, ...later });
  }

  isPaid(day) {
    return this.paidOn === day;
  }

  // Returns the amounts after the evening of this day. "presents" are those that never end: [{ id, change }].
  endDay(day, amounts, presents) {
    if (this.isPaid(day)) return amounts;
    const parts = this.running.map((effect) => {
      const next = afterEvening(effect);
      const part = { id: effect.id, change: partOfEvening(effect), evenings: eveningsLeftOf(next) };
      return effect.line ? { ...part, line: effect.line } : part;
    });
    const nextOnes = this.running.map(afterEvening);
    this.running = nextOnes.filter(({ left }) => !isEmptyChange(left));
    this.paidOn = day;
    this.arrived = [];
    return [...parts, ...presents].reduce((before, gift) => this.receive(before, gift), amounts);
  }

  receive(before, gift) {
    const after = amountsAfter(before, gift.change);
    const change = differenceBetween(before, after);
    if (!isEmptyChange(change) || gift.line) this.arrived.push({ ...gift, change });
    return after;
  }

  // The admin panel can move the day.
  moveDay(difference) {
    if (this.paidOn === NO_EVENING) return;
    this.paidOn = Math.max(NO_EVENING, this.paidOn + difference);
  }

  pack() {
    const { running, paidOn, arrived } = this;
    return { running, paidOn, arrived };
  }

  // Older kingdoms have nothing that is still to come.
  unpack({ running = [], paidOn = NO_EVENING, arrived = [] } = {}) {
    Object.assign(this, { running, paidOn, arrived });
  }
}
