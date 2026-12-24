// The rules of debt, taxes, happiness and unrest: tables, and functions that only calculate. Nothing here needs the page,
// so the simulator in tools/balance and the server can use this file as well. "amounts" is always { gold, bread, wood, people, happiness }.

// No amount ever falls below its limit. A yes may lead into debt, but not further than this.
const STOCK_LIMITS = { gold: -200, bread: -20, wood: -20, people: 0, happiness: -20 };
const PRICE_GOODS = ['gold', 'bread', 'wood', 'people']; // what a guest can ask for

// A step is a share of the people, and in a small kingdom at least "least". No step is 0: every answer moves the happiness.
const HAPPINESS_RULES = {
  yes: {
    villager: { share: 0.12, least: 2 },
    funny: { share: 0.12, least: 3 }, // a joke pays in happiness
    trade: { share: 0.03, least: 1 },
    lasting: { share: 0.04, least: 1 },
  },
  no: {
    villager: { share: 0.05, least: 2 },
    funny: { share: 0.02, least: 1 },
    trade: { share: 0.01, least: 1 },
    lasting: { share: 0.01, least: 1 },
  },
  yesToHappy: { share: 0.4, least: 1 }, // so much of the step for a yes is left where everybody is happy already
  hunger: { share: 0.05, least: 1 }, // lost every morning while there is less than no bread
  reserve: { share: 0.5, least: 15 }, // so much happiness can stand above the number of people
  gettingUsed: { share: 0.2, least: 1 }, // so much of what stands above it is gone every morning: people get used to good things
};
const ROLE_OF_OTHERS = 'trade'; // for people without a role in quests/roles.js

const DEBT_RULES = {
  offeredFrom: -40, // with so much gold or less the tax collector may come, and the king may refuse ...
  offerChance: { least: 0.15, most: 0.9 }, // ... on a day with this chance: the deeper the debt, the surer he comes
  nearLimit: 10, // so near to the limit nothing can be bought any more, and the king has no choice
  taxBase: 100, // the taxes pay the whole debt, and so much gold is left for the king ...
  taxPerPerson: 1, // ... and so much more for every person, in round numbers
  taxMost: 500, // all of it together
  unhappiness: { share: 0.3, least: 5 }, // what the taxes cost: more than any no, and the people grumble unless they were very happy
  relief: { share: 0.02, least: 1 }, // what the people feel when the king sends the collector away
  takesPlaceOf: 'trade',
};

const UNREST_RULES = {
  unrestShare: 0.5, // at or below this share of the people
  calming: { share: 0.7, least: 10 }, // a yes to the angry villagers brings back this share of the missing happiness
  anger: { share: 0.05, least: 2 }, // a no costs this share of the people
  prices: { // what the angry villagers ask for
    gold: { share: 0.4, least: 20 },
    bread: { share: 0.06, least: 5 },
    wood: { share: 0.06, least: 5 },
  },
  leaving: { share: 0.04, least: 1 }, // so many pack and leave every morning
  peopleWhoStay: 5, // the last ones never leave
  takesPlaceOf: 'villager',
};

const TAX_COLLECTOR = 'tax-collector';
const ANGRY_VILLAGERS = 'angry-villagers';

// The gold that somebody names is a round number.
function roundUpGold(gold) {
  const tens = Math.ceil(gold / 10);
  return tens * 10;
}

function stepFor(total, { share, least }) {
  const step = Math.round(total * share);
  return Math.max(least, step);
}

// ---- amounts
function mostHappinessFor(people) {
  const reserve = stepFor(people, HAPPINESS_RULES.reserve);
  return people + reserve;
}

// Newcomers arrive happy. Those who leave take their part of the happiness along; unhappy people have none to take.
function happinessOfMoving(moved, { people, happiness }) {
  if (moved >= 0) return moved;
  const happinessThere = Math.max(0, happiness);
  const partOfThem = -moved / people;
  const taken = Math.floor(happinessThere * partOfThem);
  return -taken;
}

// What a kingdom has after a change like { gold: -120, people: 3 }. Nothing goes below its limit.
function amountsAfter(amounts, change = {}) {
  const after = { ...amounts };
  PRICE_GOODS.forEach((key) => {
    const wanted = amounts[key] + (change[key] ?? 0);
    after[key] = Math.max(STOCK_LIMITS[key], wanted);
  });
  const moved = after.people - amounts.people;
  const movedHappiness = happinessOfMoving(moved, amounts);
  const wantedHappiness = amounts.happiness + movedHappiness + (change.happiness ?? 0);
  const mostHappiness = mostHappinessFor(after.people);
  const possibleHappiness = Math.min(mostHappiness, wantedHappiness);
  after.happiness = Math.max(STOCK_LIMITS.happiness, possibleHappiness);
  return after;
}

// ---- paying
// The first good that would go below its limit with this change, or undefined when the king can pay.
function missingGoodFor(change = {}, amounts) {
  return PRICE_GOODS.find((key) => {
    const difference = change[key] ?? 0;
    const isPrice = difference < 0;
    return isPrice && amounts[key] + difference < STOCK_LIMITS[key];
  });
}

// ---- happiness
function happinessOfAnswer(role, accepted, { people, happiness }) {
  const rules = accepted ? HAPPINESS_RULES.yes : HAPPINESS_RULES.no;
  const rule = rules[role] ?? rules[ROLE_OF_OTHERS];
  const step = stepFor(people, rule);
  if (!accepted) return -step;
  const isEverybodyHappy = happiness >= people;
  return isEverybodyHappy ? stepFor(step, HAPPINESS_RULES.yesToHappy) : step;
}

const isOfTheRealm = ({ id }) => id === TAX_COLLECTOR || id === ANGRY_VILLAGERS;

// Everything that an answer changes. The two visitors of this file know their happiness themselves, for all the others
// it follows from their role.
function changeOfAnswer(request, accepted, role, amounts) {
  const change = accepted ? request.change : request.changeIfRefused;
  if (isOfTheRealm(request)) return { ...change };
  const happiness = happinessOfAnswer(role, accepted, amounts);
  return { ...change, happiness };
}

// 'calm', 'grumbling' or 'unrest'
function moodOf({ people, happiness }) {
  const isEverybodyHappy = happiness >= people;
  if (isEverybodyHappy || people === 0) return 'calm';
  const isUnrest = happiness <= people * UNREST_RULES.unrestShare;
  return isUnrest ? 'unrest' : 'grumbling';
}

// ---- the night: "evening" is what the kingdom has when the king goes to sleep
function countOfLeaving(evening) {
  if (moodOf(evening) !== 'unrest') return 0;
  const { people } = evening;
  const wantToLeave = stepFor(people, UNREST_RULES.leaving);
  const mayLeave = Math.max(0, people - UNREST_RULES.peopleWhoStay);
  return Math.min(wantToLeave, mayLeave);
}

// People get used to good things: a part of the happiness above their number melts in the night, but nobody becomes unhappy by it.
function happinessThatMelts({ people, happiness }) {
  const above = happiness - people;
  if (above <= 0) return 0;
  return stepFor(above, HAPPINESS_RULES.gettingUsed);
}

// What the kingdom has in the morning: some may have left, the presents of earlier guests are there, the joy of yesterday is
// smaller, and the hungry have slept badly.
function amountsOfMorning(evening, gifts) {
  const leaving = countOfLeaving(evening);
  const afterLeaving = amountsAfter(evening, { people: -leaving });
  const afterGifts = amountsAfter(afterLeaving, gifts);
  const melting = happinessThatMelts(afterGifts);
  const afterMelting = amountsAfter(afterGifts, { happiness: -melting });
  if (afterMelting.bread >= 0) return afterMelting;
  const hunger = stepFor(afterMelting.people, HAPPINESS_RULES.hunger);
  return amountsAfter(afterMelting, { happiness: -hunger });
}

function canStillBorrow({ gold }) {
  return gold > STOCK_LIMITS.gold + DEBT_RULES.nearLimit;
}

// How likely the tax collector offers his help: "least" where the debt begins to be bad, "most" where nobody lends any more.
function chanceOfOffer({ gold }) {
  const { offeredFrom, offerChance: { least, most } } = DEBT_RULES;
  if (gold > offeredFrom) return 0;
  const depth = (offeredFrom - gold) / (offeredFrom - STOCK_LIMITS.gold);
  return least + (most - least) * depth;
}

// Who comes tomorrow because of the state of the kingdom. "chance" is a number from 0 to 1, like Math.random().
function realmVisitorsAfter(evening, chance) {
  const visitors = [];
  const isForced = !canStillBorrow(evening);
  const isOffered = chance < chanceOfOffer(evening);
  if (isForced || isOffered) visitors.push({ id: TAX_COLLECTOR, isForced });
  if (moodOf(evening) === 'unrest') visitors.push({ id: ANGRY_VILLAGERS, isForced: false });
  return visitors;
}

// ---- what the two visitors ask
function taxFor({ gold: owned = 0, people }) {
  const debt = Math.max(0, -owned);
  const fromPeople = people * DEBT_RULES.taxPerPerson;
  const wanted = debt + DEBT_RULES.taxBase + fromPeople;
  const roundGold = roundUpGold(wanted);
  const gold = Math.min(DEBT_RULES.taxMost, roundGold);
  const unhappiness = stepFor(people, DEBT_RULES.unhappiness);
  const relief = stepFor(people, DEBT_RULES.relief);
  return { change: { gold, happiness: -unhappiness }, changeIfRefused: { happiness: relief } };
}

// pays: 'gold' | 'bread' | 'wood' | 'nothing'
function calmingFor(pays, { people, happiness }) {
  const missing = Math.max(0, people - happiness);
  const calming = stepFor(missing, UNREST_RULES.calming);
  const anger = stepFor(people, UNREST_RULES.anger);
  const rule = UNREST_RULES.prices[pays];
  const amount = rule ? stepFor(people, rule) : 0;
  const roundAmount = pays === 'gold' ? roundUpGold(amount) : amount;
  const price = rule ? { [pays]: -roundAmount } : {};
  return { change: { ...price, happiness: calming }, changeIfRefused: { happiness: -anger } };
}

// They only ask for what is really there, so a poor king can calm them as well.
function hasInHand(pays, amounts) {
  if (pays === 'nothing') return true;
  const { change } = calmingFor(pays, amounts);
  return amounts[pays] + change[pays] >= 0;
}
