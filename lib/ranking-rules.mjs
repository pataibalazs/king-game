// Can a kingdom be real? The game runs in the browser, so anybody can send any numbers. Here they are compared with the
// most that the game can give: what the guests brought who said thank you, and what the ships earned in the time that has
// really passed by the server's clock. The limits are generous, because an honest player must never be left out.
import { isObject } from './http.mjs';
import { FIRST_NUMBERS } from './ranking-first-numbers.mjs';
import { NUMBERS } from './ranking-numbers.mjs';

const FIRST_KINGDOM = Date.UTC(2026, 11, 23); // nobody has saved a kingdom before
// Until then the ships may have earned as much as in the first game, for so many hours. The weaker harbour must be live by
// that day; when it comes later, the date has to be moved.
const FIRST_HARBOUR = { ends: Date.UTC(2026, 11, 28), openHours: 40 };
const MOST_GUESTS_A_DAY = 12; // as in plans.mjs; by chance there are seven, in the first game up to ten
const FEWEST_GUESTS_A_DAY = 4; // on average; a day that was planned by an admin can be shorter
const MOST_STORIES = 300; // answers to the people of stories.js, who came on one day in December 2026
const MARGIN = 1.5; // guests of an older game may have been more generous than those of today
const OPEN_HOURS = { atFirst: 72, perDay: 8 }; // so long the game may stand open while nothing but the ships goes on
const LONGEST_TRIP = 3; // minutes
const PARTS_OF_COINS = 2; // what was rounded up
const PROVEN_FOR = 10 * 60 * 1000; // milliseconds; then a later save becomes the one to compare with
const MOST = 1e12; // of anything
const GUEST_ID = /^[a-z0-9-]{1,60}$/;
const JOB = /^[A-Za-z ]{1,40}$/;
const MOST_NAMES = 1000; // of guests or jobs in one kingdom
const MINUTE = 60 * 1000;
const ROUNDING = 0.01;

export const TROUBLE = { marked: 'marked', impossible: 'impossible' };

// ---- reading a kingdom, which can be any JSON. Null when something is not a number that it could be.
function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0 && value <= MOST;
}

function isAmount(value) {
  return typeof value === 'number' && value >= 0 && value <= MOST;
}

function readVisits(history) {
  const counts = Object.entries(history).map(([id, past]) => [id, past?.visitsDone]);
  const isWhole = counts.length <= MOST_NAMES && counts.every(([id, count]) => GUEST_ID.test(id) && isCount(count));
  if (!isWhole) return null;
  const visited = counts.filter(([, count]) => count > 0);
  return Object.fromEntries(visited);
}

function readFleet({ ships, levels, hasMaster, gold, festivals = 0, guests = 0 }) {
  const { sails, hold, chest } = levels;
  const isWhole = [sails, hold, chest, festivals, guests].every(isCount) && isAmount(gold);
  if (!isWhole || ships.length < 1) return null;
  return { ships: ships.length, sails, hold, chest, hasMaster: hasMaster === true, gold, festivals, guests };
}

function isReadable({ stock, stories, guests, fleet }) {
  const parts = [stock, stories, guests, guests?.history, fleet, fleet?.levels];
  const lists = [stories?.facts, stories?.jobs, fleet?.ships];
  return parts.every(isObject) && lists.every(Array.isArray);
}

// Only in the first game people of stories.js came. Whose turn it was, and what they told, is still in its kingdoms.
function hasStoryPeople({ nextIndex, sinceVillager, toldAt }) {
  const hasTold = isObject(toldAt) && Object.keys(toldAt).length > 0;
  return nextIndex > 0 || sinceVillager > 0 || hasTold;
}

// Only what the rules need. This is also what is kept for the comparison with the next save.
export function readFacts(kingdom) {
  if (!isReadable(kingdom)) return null;
  const { day, decisions, stock, stories } = kingdom;
  const visits = readVisits(kingdom.guests.history);
  const fleet = readFleet(kingdom.fleet);
  const areCounts = [day, decisions, stock.people, stories.answers].every(isCount);
  if (!areCounts || !isAmount(stock.gold) || !visits || !fleet) return null;
  const { harbour, inn, better } = NUMBERS.facts;
  const has = (fact) => stories.facts.includes(fact);
  return {
    day, today: decisions, answers: stories.answers, gold: stock.gold, people: stock.people, visits, fleet,
    hasHarbour: has(harbour), hasInn: has(inn), hasBetterHarbour: better.some(has),
    isFromFirstGame: hasStoryPeople(stories),
    jobs: stories.jobs.slice(0, MOST_NAMES).filter((job) => typeof job === 'string' && JOB.test(job)),
  };
}

// The order of the villagers' jobs is made by chance when a kingdom begins, and it stays.
export function isSameKingdom(one, other) {
  const common = one.jobs.filter((job) => other.jobs.includes(job));
  const sameOnes = other.jobs.filter((job) => one.jobs.includes(job));
  const isSameOrder = common.join('|') === sameOnes.join('|');
  return isSameOrder && one.day >= other.day && one.answers >= other.answers;
}

// ---- the most that a kingdom can have got from everything but its ships and its festivals
function sumOf(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

function gainOfVisits(guests, id, key, count) {
  if (!Object.hasOwn(guests, id)) return 0; // this guest never brings gold or people
  const { visits, again } = guests[id][key];
  const listed = sumOf(visits.slice(0, count));
  const laterCount = Math.max(0, count - visits.length);
  return listed + laterCount * again;
}

function gainOfGuests({ visits, isFromFirstGame }, key) {
  const gains = Object.entries(visits).map(([id, count]) => {
    const today = gainOfVisits(NUMBERS.guests, id, key, count);
    const inFirstGame = isFromFirstGame ? gainOfVisits(FIRST_NUMBERS.guests, id, key, count) : 0;
    return Math.max(today, inFirstGame);
  });
  return sumOf(gains) * MARGIN;
}

// All prices were paid in the hall or in the harbour, and the lower one of both games is taken.
function sumOfPrices(count, pricesOf) {
  const now = pricesOf(NUMBERS.harbour);
  const before = pricesOf(FIRST_NUMBERS.harbour);
  const paid = now.slice(0, count).map((price, i) => Math.min(price, before[i] ?? price));
  return sumOf(paid);
}

function spentOnHarbour({ ships, sails, hold, chest, hasMaster, festivals }) {
  return sumOf([
    sumOfPrices(ships, ({ costs }) => costs.ships),
    sumOfPrices(sails, ({ costs }) => costs.sails),
    sumOfPrices(hold, ({ costs }) => costs.hold),
    sumOfPrices(chest, ({ costs }) => costs.chest),
    sumOfPrices(hasMaster ? 1 : 0, ({ costs }) => [costs.master]),
    sumOfPrices(festivals, (harbour) => harbour.festivals.costs),
  ]);
}

function peopleOfFestivals(count) {
  const now = NUMBERS.harbour.festivals.people.slice(0, count);
  const before = FIRST_NUMBERS.harbour.festivals.people;
  const most = now.map((people, i) => Math.max(people, before[i] ?? people));
  return sumOf(most);
}

// The inn, the fish and the mornings give something every day, so a day counts only when enough guests were heard for it.
function countedDays({ day, answers }) {
  const heardDays = Math.floor(answers / FEWEST_GUESTS_A_DAY) + 1;
  return Math.min(day, heardDays);
}

// What nobody but the ships can have brought. While a kingdom grows, this grows only as fast as the ships are.
function unexplainedGold(facts) {
  const { gold, fleet, hasHarbour } = facts;
  const days = countedDays(facts);
  const everything = gold + fleet.gold + spentOnHarbour(fleet);
  const fromPurses = hasHarbour ? NUMBERS.fishPerDay * days : 0;
  const fromMornings = NUMBERS.mornings.gold * days;
  return everything - gainOfGuests(facts, 'gold') - fromPurses - fromMornings;
}

// Nobody at all can have brought these, so they never become more.
function unexplainedPeople(facts) {
  const { people, fleet, hasInn } = facts;
  const days = countedDays(facts);
  const everybody = people + fleet.guests;
  const fromInn = hasInn ? NUMBERS.innPerDay * days : 0;
  const fromMornings = NUMBERS.mornings.people * days;
  return everybody - gainOfGuests(facts, 'people') - peopleOfFestivals(fleet.festivals) - fromInn - fromMornings;
}

// ---- the ships and the time
function paceIn({ goldPerMinute }, { fleet, hasBetterHarbour }) {
  const lastFleet = goldPerMinute.length;
  const paces = goldPerMinute[Math.min(fleet.ships, lastFleet) - 1];
  const table = hasBetterHarbour ? paces.best : paces.plain;
  const row = table[Math.min(fleet.sails, table.length - 1)];
  return row[Math.min(fleet.hold, row.length - 1)];
}

// The best that this fleet can have brought between two moments. It was never larger than it is now.
function goldOfShips(facts, from, to, daysPlayed) {
  if (!facts.hasHarbour) return 0;
  const paceNow = paceIn(NUMBERS.harbour, facts);
  const paceBefore = paceIn(FIRST_NUMBERS.harbour, facts);
  const openMinutes = (OPEN_HOURS.atFirst + OPEN_HOURS.perDay * daysPlayed) * 60;
  const changeAt = Math.min(Math.max(from, FIRST_HARBOUR.ends), to);
  const minutesBefore = Math.min((changeAt - from) / MINUTE, FIRST_HARBOUR.openHours * 60, openMinutes);
  const allMinutes = Math.min((to - from) / MINUTE, openMinutes);
  const minutesSince = allMinutes - minutesBefore;
  const bestPace = Math.max(paceNow, paceBefore);
  return minutesBefore * bestPace + minutesSince * paceNow;
}

// The ships can come in all at once, right after the last save.
function oneLoad(facts) {
  if (!facts.hasHarbour) return 0;
  const pace = Math.max(paceIn(NUMBERS.harbour, facts), paceIn(FIRST_NUMBERS.harbour, facts));
  return pace * LONGEST_TRIP + PARTS_OF_COINS;
}

// ---- the two comparisons
// Somebody has to be heard on every day that is over.
function areEnoughHeard(facts, before) {
  const newDays = facts.day - before.day;
  const newAnswers = facts.answers - before.answers;
  return newDays === 0 || newAnswers >= newDays - 1 + facts.today;
}

function hasFittingDays({ day, today, answers, visits }) {
  const visitCounts = Object.values(visits);
  const isDay = day >= 1 && today <= MOST_GUESTS_A_DAY;
  const areAnswersPossible = answers <= MOST_GUESTS_A_DAY * day;
  const areVisitsPossible = sumOf(visitCounts) <= answers && visitCounts.every((count) => count <= day + 1); // nobody comes twice a day
  return isDay && areAnswersPossible && areVisitsPossible;
}

// "before" is what there was at the moment "from". Returns null when it cannot have grown like this until now. Otherwise the
// first moment at which it can have been like this, so that no minute is ever used twice.
function growthEnds(facts, before, from, now) {
  if (!areEnoughHeard(facts, before)) return null;
  const answerTime = (facts.answers - before.answers) * NUMBERS.secondsPerAnswer * 1000;
  const newGold = unexplainedGold(facts) - before.gold - oneLoad(facts);
  const newPeople = unexplainedPeople(facts) - before.people;
  const shipGold = goldOfShips(facts, from, now, facts.day - before.day);
  const time = Math.max(0, now - from);
  const isPossible = answerTime <= time && newGold <= shipGold + ROUNDING && newPeople <= ROUNDING;
  if (!isPossible) return null;
  const shipTime = shipGold > 0 ? time * Math.max(0, newGold / shipGold) : 0;
  return from + Math.max(answerTime, shipTime);
}

// A kingdom that the server has not seen before: it can come from another device, or from the time before the ranking.
function beginning({ answers, isFromFirstGame }) {
  const { start, storyBest } = NUMBERS;
  const stories = isFromFirstGame ? Math.min(answers, MOST_STORIES) : 0;
  return { day: 0, answers: 0, gold: start.gold + stories * storyBest.gold, people: start.people + stories * storyBest.people };
}

function stateOf(facts) {
  return { day: facts.day, answers: facts.answers, gold: unexplainedGold(facts), people: unexplainedPeople(facts) };
}

// ---- the judge
function chooseWay(facts, { proof, markedAt }, isChosen) {
  const isGrowing = Boolean(proof) && isSameKingdom(facts, proof.facts);
  if (isGrowing && (markedAt || !isChosen)) return { before: stateOf(proof.facts), from: proof.asOf, isGrowing };
  if (!markedAt) return { before: beginning(facts), from: FIRST_KINGDOM, isGrowing: false };
  const isNewKingdom = facts.day === 1 && !facts.isFromFirstGame;
  return isNewKingdom ? { before: beginning(facts), from: markedAt, isGrowing: false } : null;
}

// "notes" is what this returned the last time: { proof, markedAt }. "isChosen" is true when the player has two kingdoms and
// kept the one of another device. After the mark of the admin panel only a kingdom counts whose first day the server has seen.
export function judge({ kingdom, savedAt, isChosen = false, notes, now }) {
  const known = notes ?? { proof: null, markedAt: null };
  const isMarked = kingdom.panelChanges !== undefined;
  if (isMarked) return { trouble: TROUBLE.marked, gold: null, people: null, day: null, notes: { proof: null, markedAt: now } };
  const facts = readFacts(kingdom);
  const refused = (trouble) => ({ trouble, gold: null, people: null, day: null, notes: known });
  if (!facts || !hasFittingDays(facts)) return refused(known.markedAt ? TROUBLE.marked : TROUBLE.impossible);
  const way = chooseWay(facts, known, isChosen);
  if (!way) return refused(TROUBLE.marked);
  const earliest = growthEnds(facts, way.before, way.from, now);
  if (earliest === null) return refused(TROUBLE.impossible);
  const isProofFresh = way.isGrowing && now - known.proof.provenAt < PROVEN_FOR;
  const claimed = Math.min(savedAt, now); // the browser's clock; the save can have waited there for days
  const asOf = Math.round(Math.max(claimed, earliest));
  const proof = isProofFresh ? known.proof : { facts, asOf, provenAt: now };
  return { trouble: null, gold: Math.floor(facts.gold), people: facts.people, day: facts.day, notes: { proof, markedAt: known.markedAt } };
}
