// Can a kingdom be real? The game runs in the browser, so anybody can send any numbers. Here they are compared with the
// most that the game can give: what the guests brought who said thank you, and what the ships earned in the time that has
// really passed by the server's clock. The limits are generous, because an honest player must never be left out.
import { isObject } from './http.mjs';
import { EIGHTH_NUMBERS } from './ranking-eighth-numbers.mjs';
import { FIFTH_NUMBERS } from './ranking-fifth-numbers.mjs';
import { FIRST_NUMBERS } from './ranking-first-numbers.mjs';
import { FOURTH_NUMBERS } from './ranking-fourth-numbers.mjs';
import { NUMBERS } from './ranking-numbers.mjs';
import { SECOND_NUMBERS } from './ranking-second-numbers.mjs';
import { SEVENTH_NUMBERS } from './ranking-seventh-numbers.mjs';
import { SIXTH_NUMBERS } from './ranking-sixth-numbers.mjs';
import { THIRD_NUMBERS } from './ranking-third-numbers.mjs';

const FIRST_KINGDOM = Date.UTC(2026, 11, 23); // nobody has saved a kingdom before
// Until then somebody may still have played one of the two older games: their ships earned more, for so many hours, and
// their inn and their fish gave more. The game of today must be live by that day; when it comes later, the date has to be moved.
const OLD_GAMES = { ends: Date.UTC(2026, 11, 28), openHours: 40 };
// Until 24 December 2026 the crews sailed anew whenever the page was opened or seen again, and a page that has been open since
// then still does it. From this day on nobody should have such a page any more, and all sailing counts.
const ALL_SAILING_COUNTS = Date.UTC(2027, 0, 7);
const MOST_GUESTS_A_DAY = 12; // as in plans.mjs; by chance there are seven, in the first game up to ten
const FEWEST_GUESTS_A_DAY = 4; // on average; a day that was planned by an admin can be shorter
const MOST_STORIES = 300; // answers to the people of stories.js, who came on one day in December 2026
const DAYS_PER_PRESENT = 12; // in the first game a guest could bring the same present for every morning again, after so many days
const MARGIN = 1.5; // guests of an older game may have been more generous than those of today
const OPEN_HOURS = { atFirst: 72, perDay: 8 }; // so long somebody may be at the game while nothing but the ships goes on
const LONGEST_TRIP = 3; // minutes
// Nobody plays faster, in seconds: from one answer to the next, and from the last one of a day over the night to the first one of
// the next day. A tap makes the guests hurry. tests/browser/ranking-pace.test.mjs measures it in the real game. "half" is for a
// night that is only just over: the new day has begun, and the walk to the king is still ahead.
export const FASTEST = { answer: 0.4, night: 4.7, half: 3 };
const PARTS_OF_COINS = 2; // what was rounded up
const PROVEN_FOR = 10 * 60 * 1000; // milliseconds; then a later save becomes the one to compare with
const MOST = 1e12; // of anything
const GUEST_ID = /^[a-z0-9-]{1,60}$/;
const JOB = /^[A-Za-z ]{1,40}$/;
const PENALTY_VISIT = 'revenge-'; // whoever comes for a penalty, see src/quests/missions.js
const MISSION_OWNERS = ['telon-pusk', 'shady-sid', 'doctor-pricey', 'professor-oops', 'adam-wondra', 'barnaby-bugg', 'zark-muckerberg', 'al-liance'];
const MOST_NAMES = 1000; // of guests or jobs in one kingdom
const MINUTE = 60 * 1000;
const ROUNDING = 0.01;

const ALL_GAMES = [NUMBERS, EIGHTH_NUMBERS, SEVENTH_NUMBERS, SIXTH_NUMBERS, FIFTH_NUMBERS, FOURTH_NUMBERS, THIRD_NUMBERS, SECOND_NUMBERS, FIRST_NUMBERS];
const GAMES_WITH_DEBTS = ALL_GAMES.filter(({ taxes }) => taxes);

export const TROUBLE = { marked: 'marked', impossible: 'impossible' };

// ---- reading a kingdom, which can be any JSON. Null when something is not a number that it could be.
function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0 && value <= MOST;
}

function isAmount(value, least = 0) {
  return typeof value === 'number' && value >= least && value <= MOST;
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

// Whether the tax collector stands in the queue, or is expected.
function isTaxExpected({ queue, guests }) {
  const collector = NUMBERS.taxes?.collector;
  const waiting = Array.isArray(queue) ? queue.map((request) => request?.id) : [];
  const coming = Array.isArray(guests.coming) ? guests.coming : [];
  return Boolean(collector) && [...waiting, ...coming].includes(collector);
}

// A mission can take gold on every evening. So a king with a full purse can be in debt before anybody has said another price.
function isCostExpected({ effects }) {
  const { running } = isObject(effects) ? effects : {};
  return Array.isArray(running) && running.some((effect) => effect?.cost?.gold < 0 || effect?.badNight?.gold < 0);
}

// Whether somebody comes back for a penalty, because the king has stopped his mission. He must have heard a yes before.
function isPenaltyExpected({ queue }, visits) {
  const waiting = Array.isArray(queue) ? queue.map((request) => String(request?.id)) : [];
  const owners = waiting.filter((id) => id.startsWith(PENALTY_VISIT)).map((id) => id.slice(PENALTY_VISIT.length));
  return owners.some((id) => MISSION_OWNERS.includes(id) && visits[id] > 0);
}

// The presents that come at the end of every day, as the kingdom counts them itself.
function readMornings({ morningGifts }) {
  const gifts = isObject(morningGifts) ? morningGifts : {};
  const countOf = (key) => (isCount(gifts[key]) ? gifts[key] : 0);
  return { gold: countOf('gold'), people: countOf('people') };
}

// What earlier guests still bring (src/quests/effects.js). It counts as if it were there already, because the visits that
// explain it are counted at once. The presents without an end belong to the day, so they are owed until its evening is paid.
// Kingdoms of the game from before the effects have none and count as not paid. Null when it is nonsense.
function readOwed({ day, effects }, mornings) {
  const { running = [], paidOn = 0 } = isObject(effects) ? effects : {};
  if (!Array.isArray(running) || running.length > MOST_NAMES) return null;
  const parts = running.map((effect) => effect?.left);
  if (!parts.every(isObject)) return null;
  const owedOf = (key) => parts.map((left) => left[key] ?? 0);
  const areCounts = ['gold', 'people'].every((key) => owedOf(key).every(isCount));
  if (!areCounts) return null;
  const isEveningPaid = paidOn === day;
  const presents = isEveningPaid ? { gold: 0, people: 0 } : mornings;
  return { gold: sumOf(owedOf('gold')) + presents.gold, people: sumOf(owedOf('people')) + presents.people };
}

// Notes that the server made before the effects have no "owed" yet.
function owedIn({ owed, mornings }) {
  return owed ?? mornings ?? { gold: 0, people: 0 };
}

// Only what the rules need. This is also what is kept for the comparison with the next save.
export function readFacts(kingdom) {
  if (!isReadable(kingdom)) return null;
  const { day, decisions, stock, stories } = kingdom;
  const visits = readVisits(kingdom.guests.history);
  const fleet = readFleet(kingdom.fleet);
  const areCounts = [day, decisions, stock.people, stories.answers].every(isCount);
  const isPurse = isAmount(stock.gold, NUMBERS.leastGold); // there can be debts
  const mornings = readMornings(kingdom.guests);
  const owed = readOwed(kingdom, mornings);
  if (!areCounts || !isPurse || !visits || !fleet || !owed) return null;
  const { harbour, inn, better } = NUMBERS.facts;
  const has = (fact) => stories.facts.includes(fact);
  return {
    day, today: decisions, answers: stories.answers, gold: stock.gold, people: stock.people, visits, fleet,
    hasHarbour: has(harbour), hasInn: has(inn), hasBetterHarbour: better.some(has),
    isFromFirstGame: hasStoryPeople(stories), hasTaxAhead: isTaxExpected(kingdom), hasCostAhead: isCostExpected(kingdom), hasPenaltyAhead: isPenaltyExpected(kingdom, visits),
    mornings, owed,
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

// ---- the most that a kingdom can have got from everything but its ships, its taxes and its festivals
function sumOf(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

// ---- the best of several games. A visit may have been heard in any of them, so every visit has the largest amount.
function amountOfVisit(guest, key, index) {
  const { visits = [], again = 0 } = guest?.[key] ?? {};
  return visits[index] ?? again;
}

function bestOfGuest(entries, key) {
  const lengths = entries.map((guest) => guest?.[key]?.visits.length ?? 0);
  const longest = Math.max(...lengths);
  const bestAt = (index) => {
    const amounts = entries.map((guest) => amountOfVisit(guest, key, index));
    return Math.max(...amounts);
  };
  const visits = Array.from({ length: longest }, (_, index) => bestAt(index));
  return { visits, again: bestAt(longest) };
}

function bestGuests(games) {
  const ids = games.flatMap(({ guests }) => Object.keys(guests));
  const uniqueIds = [...new Set(ids)];
  const entries = uniqueIds.map((id) => {
    const guests = games.map((game) => game.guests[id]);
    const best = { gold: bestOfGuest(guests, 'gold'), people: bestOfGuest(guests, 'people'), price: bestOfGuest(guests, 'price') };
    return [id, best];
  });
  return Object.fromEntries(entries);
}

const mostOf = (games, read) => Math.max(...games.map(read));

const GUESTS = bestGuests([NUMBERS, EIGHTH_NUMBERS, SEVENTH_NUMBERS, SIXTH_NUMBERS, FIFTH_NUMBERS, FOURTH_NUMBERS, THIRD_NUMBERS, SECOND_NUMBERS]);
const GUESTS_SINCE_FIRST_GAME = bestGuests(ALL_GAMES);
const START = { gold: mostOf(ALL_GAMES, ({ start }) => start.gold), people: mostOf(ALL_GAMES, ({ start }) => start.people) };

// What a day can give without any guest: the fish, the inn and the presents of the morning.
function giftsPerDay(games) {
  return {
    fish: mostOf(games, ({ fishPerDay }) => fishPerDay),
    inn: mostOf(games, ({ innPerDay }) => innPerDay),
    gold: mostOf(games, ({ mornings }) => mornings.gold),
    people: mostOf(games, ({ mornings }) => mornings.people),
  };
}

const GIFTS_NOW = giftsPerDay([NUMBERS]);
const GIFTS_BEFORE = giftsPerDay(ALL_GAMES);

function giftsSince(from, { day, mornings, isFromFirstGame }) {
  const gifts = from < OLD_GAMES.ends ? GIFTS_BEFORE : GIFTS_NOW;
  if (!isFromFirstGame) return gifts;
  const mostPresents = 1 + Math.floor(day / DAYS_PER_PRESENT);
  const presentsOf = (key) => {
    const believed = Math.min(mornings[key], mostPresents);
    return Math.max(gifts[key], believed);
  };
  return { ...gifts, gold: presentsOf('gold'), people: presentsOf('people') };
}

function gainOfVisits(guests, id, key, count) {
  if (!Object.hasOwn(guests, id)) return 0; // this guest never brings gold or people
  const { visits, again } = guests[id][key];
  const listed = sumOf(visits.slice(0, count));
  const laterCount = Math.max(0, count - visits.length);
  return listed + laterCount * again;
}

function gainOfGuests({ visits, isFromFirstGame }, key) {
  const guests = isFromFirstGame ? GUESTS_SINCE_FIRST_GAME : GUESTS;
  const gains = Object.entries(visits).map(([id, count]) => gainOfVisits(guests, id, key, count));
  return sumOf(gains) * MARGIN;
}

// All prices were paid in the hall or in the harbour, and the lowest one of all games is taken.
function sumOfPrices(count, pricesOf) {
  const lists = ALL_GAMES.map(({ harbour }) => pricesOf(harbour));
  const [now] = lists;
  const lowest = now.map((price, i) => {
    const prices = lists.map((list) => list[i] ?? price);
    return Math.min(...prices);
  });
  const paid = lowest.slice(0, count);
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
  const lists = ALL_GAMES.map(({ harbour }) => harbour.festivals.people);
  const [now] = lists;
  const most = now.slice(0, count).map((people, i) => {
    const crowds = lists.map((list) => list[i] ?? people);
    return Math.max(...crowds);
  });
  return sumOf(most);
}

// The inn, the fish and the mornings give something every day, so a day counts only when enough guests were heard for it.
function countedDays({ day, answers }) {
  const heardDays = Math.floor(answers / FEWEST_GUESTS_A_DAY) + 1;
  return Math.min(day, heardDays);
}

// What only the ships and the tax collector can have brought.
function unexplainedGold(facts, gifts) {
  const { gold, fleet, hasHarbour } = facts;
  const days = countedDays(facts);
  const owed = owedIn(facts);
  const everything = gold + owed.gold + fleet.gold + spentOnHarbour(fleet);
  const fromPurses = hasHarbour ? gifts.fish * days : 0;
  const fromMornings = gifts.gold * days;
  return everything - gainOfGuests(facts, 'gold') - fromPurses - fromMornings;
}

// The people whom the guests, the festivals, the inn and the presents of the mornings can have brought.
function explainedPeople(facts, gifts) {
  const { fleet, hasInn } = facts;
  const days = countedDays(facts);
  const fromInn = hasInn ? gifts.inn * days : 0;
  const fromMornings = gifts.people * days;
  return gainOfGuests(facts, 'people') + peopleOfFestivals(fleet.festivals) + fromInn + fromMornings;
}

function everybodyIn(facts) {
  const { people, fleet } = facts;
  const owed = owedIn(facts);
  return people + fleet.guests + owed.people;
}

// ---- those who come every morning by themselves
// The more people there were in the evening, the more arrive. So these are the most that can have been there on every evening
// since the last good save: "crowd" is that number without any arrivals, as if all the others had come on the first day.
function crowdAfterNights(crowd, nights) {
  const { arrivals } = NUMBERS;
  if (!arrivals) return crowd;
  let people = crowd;
  for (let night = 0; night < nights; night += 1) {
    const wayOfPeople = Math.sqrt(people / arrivals.peopleForOne);
    people += Math.floor(arrivals.factor * wayOfPeople);
  }
  return people;
}

// "most" is the largest number of people at any moment since "before", and "arrived" are those of them who came by themselves.
function peopleSince(facts, before) {
  const newlyExplained = explainedPeople(facts, before.gifts) - before.explained;
  const crowd = Math.max(0, before.everybody + newlyExplained + before.left.people);
  const nights = countedDays(facts) - before.countedDays;
  const most = crowdAfterNights(crowd, nights);
  return { newlyExplained, most, arrived: most - crowd };
}

// ---- the ships and the time
function paceIn({ goldPerMinute }, { fleet, hasBetterHarbour }) {
  const lastFleet = goldPerMinute.length;
  const paces = goldPerMinute[Math.min(fleet.ships, lastFleet) - 1];
  const table = hasBetterHarbour ? paces.best : paces.plain;
  const row = table[Math.min(fleet.sails, table.length - 1)];
  return row[Math.min(fleet.hold, row.length - 1)];
}

function fastestPace(facts) {
  return mostOf(ALL_GAMES, ({ harbour }) => paceIn(harbour, facts));
}

// The crews of today rest after some minutes, until the king has slept. So there is a store of minutes that they can still
// sail. It fills with the days of the king and with the time, and it is never fuller than "most". The fish of the day are in
// it as well, as if the ships had brought them, because nobody can tell the gold of the one from that of the other.
const { sailing: SAILING } = NUMBERS.harbour;
const LOOSE_STORE = { perDay: 4, perHour: 8.2, most: 74 }; // with a page that is opened again every hour, and ten times at once
const STORE = readStore();

function readStore() {
  if (!SAILING) return null; // the crews never rest
  const { perDay, lastTrip, perHour, perNight } = SAILING;
  const allPerDay = perDay + lastTrip;
  return { perDay: allPerDay, perHour, most: allPerDay + perNight + LONGEST_TRIP };
}

function storeSince(from) {
  return from < ALL_SAILING_COUNTS ? LOOSE_STORE : STORE;
}

function restOf(minutes, from) {
  if (!STORE) return minutes;
  const { perHour } = storeSince(from);
  return (minutes / 60) * perHour;
}

function sailingMinutes(minutes, daysPlayed, rested, from) {
  if (!STORE) return minutes;
  const { perDay } = storeSince(from);
  const mostHours = OPEN_HOURS.atFirst + OPEN_HOURS.perDay * daysPlayed;
  const countedMinutes = Math.min(minutes, mostHours * 60);
  return rested + perDay * daysPlayed + restOf(countedMinutes, from);
}

// The best that this fleet can have brought between two moments: "gold", of which "goldBefore" came in the older games.
// "rested" are the minutes in the store now. The fleet was never larger than it is now.
function workOfShips(facts, from, to, daysPlayed, restedThen) {
  const changeAt = Math.min(Math.max(from, OLD_GAMES.ends), to);
  const minutesBefore = Math.min((changeAt - from) / MINUTE, OLD_GAMES.openHours * 60);
  const minutesSince = (to - changeAt) / MINUTE;
  const rested = sailingMinutes(minutesSince, daysPlayed, restedThen, from);
  if (!facts.hasHarbour) return { gold: 0, goldBefore: 0, rested, mostSailed: 0 };
  const goldBefore = minutesBefore * fastestPace(facts);
  const pace = paceIn(NUMBERS.harbour, facts);
  const goldSince = Math.min(minutesSince, rested) * pace;
  return { gold: goldBefore + goldSince, goldBefore, rested, mostSailed: goldBefore + rested * pace };
}

// The store after so much gold came out of it, or into it when there are new worms. What it got since "asOf" comes again with
// the next save.
function restedAfter(facts, rested, goldOut, unusedTime, from) {
  if (!STORE) return 0;
  const pace = paceIn(NUMBERS.harbour, facts);
  const fish = from < ALL_SAILING_COUNTS ? 0 : NUMBERS.fishPerDay;
  const most = storeSince(from).most + fish / pace;
  const rest = rested - goldOut / pace - restOf(unusedTime / MINUTE, from);
  return Math.min(most, Math.max(0, rest));
}

// What the ships can have on board, and what comes in all at once right after a save.
function oneLoad(facts, from) {
  if (!facts.hasHarbour) return 0;
  const pace = from < OLD_GAMES.ends ? fastestPace(facts) : paceIn(NUMBERS.harbour, facts);
  return pace * LONGEST_TRIP + PARTS_OF_COINS;
}

// ---- the taxes
// The collector comes only to a king with large debts, and nothing but the prices of guests leads into debt: in the harbour
// everything is paid with gold that is there. So the prices say how often he can have come, and how much of a tax can have
// been a debt that he paid back. They are only known from the guests who heard a yes.
function pricesPaid({ visits }) {
  const prices = Object.entries(visits).map(([id, count]) => gainOfVisits(GUESTS, id, 'price', count));
  return sumOf(prices) * MARGIN;
}

function readTaxes() {
  if (!GAMES_WITH_DEBTS.length) return null;
  const mostIn = (read) => mostOf(GAMES_WITH_DEBTS, ({ taxes }) => read(taxes));
  const debts = GAMES_WITH_DEBTS.map(({ taxes }) => taxes.debt);
  const mostDebts = GAMES_WITH_DEBTS.map(({ taxes, leastGold }) => (taxes.paysDebt ? -leastGold : 0));
  return {
    debt: Math.min(...debts), // what every tax takes away of the debts at least
    mostDebt: Math.max(...mostDebts), // what it pays back at most, on top of the rest
    base: mostIn(({ base }) => base), perPerson: mostIn(({ perPerson }) => perPerson), most: mostIn(({ most }) => most),
  };
}

const TAXES = readTaxes();

// The most that so many taxes bring, when the king had borrowed "debt" altogether.
function goldOfTaxes(count, withoutDebt, debt) {
  const paidBack = Math.min(debt, count * TAXES.mostDebt);
  const wanted = count * withoutDebt + paidBack;
  return Math.min(count * TAXES.most, wanted);
}

// As few taxes as possible that explain the missing gold: { gold, debt }. "debt" is what the king can have borrowed, and
// every tax takes a part of it away. The collector comes at most once a day. "people" is the most that there can have been.
function taxesBetween(facts, before, missingGold, debt, people) {
  if (!TAXES || missingGold <= 0) return { gold: 0, debt: 0 };
  const newDays = facts.day - before.day + 1;
  const byDebt = Math.floor(debt / TAXES.debt);
  const possible = Math.max(0, Math.min(newDays, byDebt));
  const withoutDebt = TAXES.base + TAXES.perPerson * people;
  const largest = Math.min(TAXES.most, withoutDebt + TAXES.mostDebt);
  const neededAtLargest = Math.ceil(missingGold / largest);
  const neededForRest = Math.ceil((missingGold - debt) / withoutDebt); // when all debts are paid back
  const needed = Math.max(neededAtLargest, neededForRest);
  const count = Math.min(needed, possible);
  const gold = goldOfTaxes(count, withoutDebt, debt);
  const paidBack = Math.min(gold, missingGold) - count * withoutDebt;
  return { gold, debt: Math.max(count * TAXES.debt, paidBack) };
}

// A tax can hide behind something that was bought at the same time. Then it looks like gold of the ships or of the sea,
// and the true gold of the sea would be missing later. So as long as there were debts, it counts as a tax.
function hiddenTax(gold, debt, people) {
  const isPossible = Boolean(TAXES) && gold > 0 && debt >= TAXES.debt;
  if (!isPossible) return 0;
  const withoutDebt = TAXES.base + TAXES.perPerson * people;
  const most = goldOfTaxes(1, withoutDebt, debt);
  return Math.min(gold, most);
}

// ---- the two comparisons
// The least time that so many answers and nights take.
function shortestTime(facts, before) {
  const answers = facts.answers - before.answers;
  const nights = facts.day - Math.max(1, before.day);
  const seconds = answers * FASTEST.answer + nights * FASTEST.night - FASTEST.half;
  return Math.max(0, seconds) * 1000;
}

// Somebody has to be heard on every day that is over.
function areEnoughHeard(facts, before) {
  const newDays = facts.day - before.day;
  const newAnswers = facts.answers - before.answers;
  return newDays === 0 || newAnswers >= newDays - 1 + facts.today;
}

function hasPossibleFleet({ fleet }) {
  return ['ships', 'sails', 'hold', 'chest'].every((part) => {
    const most = mostOf(ALL_GAMES, ({ harbour }) => harbour.costs[part].length);
    return fleet[part] <= most;
  });
}

function hasFittingDays({ day, today, answers, visits }) {
  const visitCounts = Object.values(visits);
  const isDay = day >= 1 && today <= MOST_GUESTS_A_DAY;
  const areAnswersPossible = answers <= MOST_GUESTS_A_DAY * day;
  const areVisitsPossible = sumOf(visitCounts) <= answers && visitCounts.every((count) => count <= day + 1); // nobody comes twice a day
  return isDay && areAnswersPossible && areVisitsPossible;
}

// The inn and the fish wait the whole day. What was not taken yet can still come, but only on the same day.
function leftToday(left, taken, mostPerDay) {
  const rest = left - taken;
  return Math.min(mostPerDay, Math.max(0, rest));
}

// Only a king who is in debt can still get a tax without paying another price, or one whose collector or whose next costs are on
// the way.
function debtToday(facts, rest) {
  if (facts.hasPenaltyAhead) return -NUMBERS.leastGold; // the penalty is in no price
  const isDebtAhead = facts.hasTaxAhead || facts.hasCostAhead;
  const owed = isDebtAhead ? -NUMBERS.leastGold : Math.max(0, -facts.gold);
  return Math.min(owed, rest);
}

// "before" is what there was at the moment "from". Returns null when it cannot have grown like this until now. Otherwise the
// first moment at which it can have been like this, so that no minute is ever used twice, and what is left for the next save.
// "claimed" is when the browser says that it saved.
function growth(facts, before, from, claimed, now) {
  if (!areEnoughHeard(facts, before)) return null;
  const playTime = shortestTime(facts, before);
  const time = Math.max(0, now - from);
  if (playTime > time) return null; // so the days below are never more than somebody can have played
  const { left, gifts } = before;
  const daysPlayed = facts.day - before.day;
  const people = peopleSince(facts, before);
  const newPeople = everybodyIn(facts) - before.everybody - people.newlyExplained;
  const morePeople = left.people + people.arrived; // who can have come as well
  const newGold = unexplainedGold(facts, gifts) - before.gold;
  const work = workOfShips(facts, from, from + time, daysPlayed, left.sailing);
  const load = oneLoad(facts, from);
  const waitingGold = left.gold + Math.max(0, load - before.load); // on the ships and in the sea; a new ship brings more
  const debt = left.debt + pricesPaid(facts) - before.prices;
  const goldInTime = work.gold + waitingGold;
  const isAllSailingCounted = from >= ALL_SAILING_COUNTS;
  const goldWithoutTaxes = isAllSailingCounted ? Math.min(goldInTime, work.mostSailed) : goldInTime;
  const missingGold = newGold - goldWithoutTaxes - ROUNDING;
  const taxes = taxesBetween(facts, before, missingGold, debt, people.most);
  const debtAfterTaxes = debt - taxes.debt;
  const hidden = hiddenTax(newGold - taxes.gold, debtAfterTaxes, people.most);
  const goldOfOthers = newGold - taxes.gold - hidden;
  const goldOfTime = goldOfOthers - waitingGold;
  const isPossible = goldOfOthers <= goldWithoutTaxes + ROUNDING && newPeople <= morePeople + ROUNDING;
  if (!isPossible) return null;
  const shipTime = work.gold > 0 ? time * Math.max(0, goldOfTime / work.gold) : 0;
  const end = from + Math.max(playTime, shipTime);
  const asOf = Math.round(Math.max(claimed, end));
  const unusedTime = Math.max(0, now - asOf);
  const goldOfSea = goldOfOthers - work.gold; // when the ships have brought as much as they can
  const goldOutBefore = Math.max(0, goldOfTime - work.goldBefore);
  const goldOut = isAllSailingCounted ? goldOfOthers : goldOutBefore; // of the store
  const leftNow = {
    people: leftToday(morePeople, newPeople, gifts.inn),
    gold: leftToday(waitingGold, goldOfSea, gifts.fish + load),
    debt: debtToday(facts, Math.max(0, debtAfterTaxes - hidden)),
    sailing: restedAfter(facts, work.rested, goldOut, unusedTime, from),
  };
  return { asOf, left: leftNow };
}

// A kingdom that the server has not seen before: it can come from another device, or from the time before the ranking.
function beginning(facts, from) {
  const { answers, isFromFirstGame } = facts;
  const { storyBest } = FIRST_NUMBERS;
  const stories = isFromFirstGame ? Math.min(answers, MOST_STORIES) : 0;
  const gold = START.gold + stories * storyBest.gold;
  const people = START.people + stories * storyBest.people;
  const left = { people: 0, gold: 0, debt: 0, sailing: storeSince(from).most };
  return { day: 0, countedDays: 1, answers: 0, gold, everybody: people, explained: 0, prices: 0, load: 0, left, gifts: giftsSince(from, facts) };
}

// The last good save, counted with the presents of the kingdom as it is now, so that a new one never counts for old days.
function stateOf({ facts, left, asOf }, factsNow) {
  const gifts = giftsSince(asOf, factsNow);
  const gold = unexplainedGold(facts, gifts);
  return {
    day: facts.day, countedDays: countedDays(facts), answers: facts.answers, gold, everybody: everybodyIn(facts), explained: explainedPeople(facts, gifts),
    prices: pricesPaid(facts), load: oneLoad(facts, asOf), left, gifts,
  };
}

// ---- the judge
function chooseWay(facts, { proof, markedAt }, isChosen) {
  const isGrowing = Boolean(proof) && isSameKingdom(facts, proof.facts);
  if (isGrowing && (markedAt || !isChosen)) return { before: stateOf(proof, facts), from: proof.asOf, isGrowing };
  if (!markedAt) return { before: beginning(facts, FIRST_KINGDOM), from: FIRST_KINGDOM, isGrowing: false };
  const isNewKingdom = facts.day === 1 && !facts.isFromFirstGame;
  return isNewKingdom ? { before: beginning(facts, markedAt), from: markedAt, isGrowing: false } : null;
}

// "notes" is what this returned the last time: { proof, markedAt }. "isChosen" is true when the player has two kingdoms and
// kept the one of another device. After the mark of the admin panel only a kingdom counts whose first day the server has seen.
export function judge({ kingdom, savedAt, isChosen = false, notes, now }) {
  const known = notes ?? { proof: null, markedAt: null };
  const isMarked = kingdom.panelChanges !== undefined;
  if (isMarked) return { trouble: TROUBLE.marked, gold: null, people: null, day: null, notes: { proof: null, markedAt: now } };
  const facts = readFacts(kingdom);
  const refused = (trouble) => ({ trouble, gold: null, people: null, day: null, notes: known });
  const isPlausible = facts !== null && hasFittingDays(facts) && hasPossibleFleet(facts);
  if (!isPlausible) return refused(known.markedAt ? TROUBLE.marked : TROUBLE.impossible);
  const way = chooseWay(facts, known, isChosen);
  if (!way) return refused(TROUBLE.marked);
  const claimed = Math.min(savedAt, now); // the browser's clock; the save can have waited there for days
  const grown = growth(facts, way.before, way.from, claimed, now);
  if (!grown) return refused(TROUBLE.impossible);
  const isProofFresh = way.isGrowing && now - known.proof.provenAt < PROVEN_FOR;
  const proof = isProofFresh ? known.proof : { facts, left: grown.left, asOf: grown.asOf, provenAt: now };
  return { trouble: null, gold: Math.floor(facts.gold), people: facts.people, day: facts.day, notes: { proof, markedAt: known.markedAt } };
}
