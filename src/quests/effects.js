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

// ---- missions with good and bad evenings
// With the yes it is decided how every evening will go: "nights" has one letter for each of them, and the first is tonight.
const GOOD_NIGHT = 'g';
const BAD_NIGHT = 'b';
const isGoodNight = ({ nights }) => nights.startsWith(GOOD_NIGHT);

function effectOfNights({ evenings, nights: { share, good, bad } }) {
  const letters = Array.from({ length: evenings }, () => (Math.random() < share ? GOOD_NIGHT : BAD_NIGHT));
  const goodCount = letters.filter((letter) => letter === GOOD_NIGHT).length;
  const wholes = Object.entries(good).map(([key, amount]) => [key, amount * goodCount]);
  const left = goodCount > 0 ? Object.fromEntries(wholes) : {};
  return { left, evenings, isMission: true, nights: letters.join(''), goodNight: good, badNight: bad };
}

// What its owner says in the evening. Only a bad evening has a story.
function lineOfEvening(effect) {
  const { id, line, nights, diary, isMission } = effect;
  if (diary) return diary[0].line;
  const everyEvening = isMission ? EVENING_LINES_OF_MISSIONS[id] : undefined;
  if (everyEvening) return pickLine(everyEvening);
  if (line || !nights || isGoodNight(effect)) return line;
  const { lines } = NIGHTS[MISSIONS[id].nights];
  return pickLine(lines);
}

// The part of this evening: whole numbers, the larger ones first, and all of them together are what was left.
function partOfEvening(effect) {
  const { left, evenings, cost = {}, nights, goodNight, badNight, diary } = effect;
  if (diary) return diary[0].change;
  if (nights) return isGoodNight(effect) ? goodNight : badNight;
  const parts = Object.entries(left).map(([key, amount]) => [key, Math.ceil(amount / evenings)]);
  return { ...Object.fromEntries(parts), ...cost };
}

function afterEvening(effect) {
  const { left, evenings } = effect;
  const part = partOfEvening(effect);
  const isBadNight = effect.nights !== undefined && !isGoodNight(effect);
  const brought = isBadNight ? {} : part;
  const rest = Object.entries(left).map(([key, amount]) => [key, amount - (brought[key] ?? 0)]);
  const stillLeft = rest.filter(([, amount]) => amount > 0);
  const next = { ...effect, left: Object.fromEntries(stillLeft), evenings: evenings - 1 };
  if (effect.nights) next.nights = effect.nights.slice(1);
  if (effect.diary) Object.assign(next, { diary: effect.diary.slice(1), friends: effect.diary[0].friends });
  if (effect.isOpen) Object.assign(next, { evenings, lived: (effect.lived ?? 0) + 1 });
  if (!effect.isMission) return next;
  const { line, isSecret, ...known } = next; // after the first evening everybody has seen what it is
  return known;
}

// What the card of a mission has to know in the evening, see cardsOfDeals() in game.js. Nothing for all the others.
function dealOfEvening({ isMission, nights, title, isQuiet }, isBad) {
  if (!isMission) return {};
  const deal = { isDeal: true };
  if (nights && isBad) deal.isBad = true;
  if (title) deal.title = title;
  if (isQuiet) deal.isQuiet = true;
  return deal;
}

// A mission that costs something goes on until its last evening.
function isStillRunning({ left, evenings, cost, nights, diary }) {
  const hasMore = !isEmptyChange(left) || cost !== undefined || nights !== undefined || diary !== undefined;
  return evenings > 0 && hasMore;
}

// A long mission as an effect: what it brings is still to come, and "cost" is what it takes on every evening.
function effectOfMission({ evenings, everyEvening, nights, isOpen = false }) {
  if (nights) return effectOfNights({ evenings, nights });
  const brings = partOfChange(everyEvening, (key, amount) => amount > 0);
  const cost = partOfChange(everyEvening, (key, amount) => amount < 0);
  const wholes = Object.entries(brings).map(([key, amount]) => [key, amount * evenings]);
  const effect = { left: Object.fromEntries(wholes), evenings, isMission: true };
  if (isOpen) effect.isOpen = true;
  return isEmptyChange(cost) ? effect : { ...effect, cost };
}

// What luck has decided for this evening, or what happens then in any case, as an effect: what it brings, and what it takes.
function effectOfLuck({ change, line }) {
  const left = partOfChange(change, (key, amount) => amount > 0);
  const cost = partOfChange(change, (key, amount) => amount < 0);
  const effect = { left, evenings: 1, line };
  return isEmptyChange(cost) ? effect : { ...effect, cost };
}

// How many die of an illness, but the last ones never do.
function thoseWhoDie({ people }, share) {
  const count = Math.max(1, Math.round(people * share));
  const mayDie = Math.max(0, people - UNREST_RULES.peopleWhoStay);
  return Math.min(count, mayDie);
}

function withIllness(effect, amounts) {
  const { illShare, ...others } = effect;
  if (illShare === undefined) return effect;
  const count = thoseWhoDie(amounts, illShare);
  return count > 0 ? { ...others, cost: { people: -count } } : others;
}

// On how many evenings something really comes: 2 loaves for a week are there after two evenings.
function eveningsLeftOf({ left, evenings, cost, nights, diary, isOpen }) {
  if (isOpen) return undefined; // it never ends by itself
  if (cost || nights !== undefined || diary) return evenings;
  const mostParts = Math.max(0, ...Object.values(left));
  return Math.min(evenings, mostParts);
}

// Two changes together, without what comes out as nothing.
function sumOfChanges(one, other) {
  const keys = new Set([...Object.keys(one), ...Object.keys(other)]);
  const entries = [...keys].map((key) => [key, (one[key] ?? 0) + (other[key] ?? 0)]);
  const changed = entries.filter(([, amount]) => amount !== 0);
  return Object.fromEntries(changed);
}

// What a mission has done to the kingdom since the yes: what was paid or given at once, and every evening since then.
const sumOfMission = ({ atOnce = {}, soFar = {} }) => sumOfChanges(atOnce, soFar);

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
  if (request.isLucky || request.isInvention) return { keys: [], evenings: 1, isUnsure: true };
  if (request.event) return { keys: ['gold'], evenings: 1 };
  if (request.isJourney) return { keys: ['gold'], evenings: MISSIONS[request.id].evenings };
  if (request.mission?.isOpen) return null;
  if (request.mission) {
    const { left, evenings } = effectOfMission(request.mission);
    return { keys: Object.keys(left), evenings };
  }
  const isEveryEvening = MORNING_EFFECTS.includes(request.effect);
  if (isEveryEvening) return { keys: [request.effect], evenings: null };
  if (!later) return null;
  return { keys: Object.keys(later.left), evenings: eveningsLeftOf(later) };
}

// Older kingdoms can have deals that are none any more, or one with somebody who does not come now. They end quietly.
function isKnownDeal({ id, title }) {
  const { good, bad } = INVENTIONS;
  const isInventionKnown = title === undefined || [...good, ...bad].some((invention) => invention.title === title);
  return id in MISSIONS && !COMING_SOON.has(id) && isInventionKnown;
}

// Everything that is still to come. It is saved with the kingdom, together with the day whose evening has been paid, so
// nothing comes twice when the page is opened again in the evening.
class RunningEffects {
  constructor() {
    this.running = []; // { id, left, evenings }, "line" when luck has decided about it, "cost", "isMission", "isStopping" and "isQuiet" of a mission, "illShare" of an illness, "isOpen" and "lived" when it never ends by itself, "title" and "isSecret" of an invention, "nights", "goodNight" and "badNight" when not all evenings are the same, "diary" and "friends" of a journey, "keepsCalm" while the angry villagers stay at home, "atOnce" and "soFar" what a mission has changed on the first day and on all evenings
    this.paidOn = NO_EVENING;
    this.arrived = []; // what came on that evening: { id, change, evenings, line }, how many are still to come, none when it never ends; and { isDeal, isBad, title, isQuiet } of a mission
  }

  begin(id, later) {
    if (later) this.running.push({ id, ...later });
  }

  get missions() {
    return this.running.filter(({ isMission }) => isMission);
  }

  missionOf(id) {
    return this.missions.find((mission) => mission.id === id);
  }

  // The king has ended it. It rests, with everything that is still to come, until its owner has been there.
  askToStop(id) {
    const mission = this.missionOf(id);
    if (mission) mission.isStopping = true;
  }

  goOnWith(id) {
    const mission = this.missionOf(id);
    if (!mission?.isStopping) return;
    delete mission.isStopping;
    delete mission.isQuiet; // signed again, so its picture comes again as well
  }

  // The king does not want to see its picture every evening. What it brings is still in the list of the evening.
  hidePicture(id) {
    const mission = this.missionOf(id); // none after its last evening
    const tonight = this.arrived.find((gift) => gift.isDeal && gift.id === id);
    [mission, tonight].filter(Boolean).forEach((deal) => { deal.isQuiet = true; });
  }

  stop(id) {
    this.running = this.running.filter((effect) => !(effect.isMission && effect.id === id));
  }

  isPaid(day) {
    return this.paidOn === day;
  }

  // Returns the amounts after the evening of this day. "presents" are those that never end: [{ id, change }].
  endDay(day, amounts, presents) {
    if (this.isPaid(day)) return amounts;
    const resting = this.running.filter(({ isStopping }) => isStopping); // they bring nothing and cost nothing
    const working = this.running.filter(({ isStopping }) => !isStopping);
    const today = working.map((effect) => withIllness(effect, amounts));
    const parts = today.map((effect) => {
      const next = afterEvening(effect);
      const isBad = effect.nights !== undefined && !isGoodNight(effect);
      const deal = dealOfEvening(effect, isBad);
      const part = { id: effect.id, change: partOfEvening(effect), evenings: eveningsLeftOf(next), ...deal };
      const line = lineOfEvening(effect);
      return line ? { ...part, line } : part;
    });
    const nextOnes = today.map((effect, index) => {
      const next = afterEvening(effect);
      const { change } = parts[index];
      return effect.isMission ? { ...next, soFar: sumOfChanges(effect.soFar ?? {}, change) } : next;
    });
    const goingOn = nextOnes.filter(isStillRunning);
    this.running = [...goingOn, ...resting];
    this.paidOn = day;
    this.arrived = [];
    return [...parts, ...presents].reduce((before, gift) => this.receive(before, gift), amounts);
  }

  receive(before, gift) {
    const after = amountsAfter(before, gift.change);
    const change = differenceBetween(before, after);
    if (!isEmptyChange(change) || gift.line || gift.isDeal) this.arrived.push({ ...gift, change });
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
    const stillRunning = running.filter((effect) => !effect.isMission || isKnownDeal(effect));
    const stillShown = arrived.filter((gift) => !gift.isDeal || isKnownDeal(gift));
    Object.assign(this, { running: stillRunning, paidOn, arrived: stillShown });
  }
}
