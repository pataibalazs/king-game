// The rules of debt, taxes, happiness and unrest: tables, and functions that only calculate. Nothing here needs the page,
// so the simulator in tools/balance and the server can use this file as well. "amounts" is always { gold, bread, wood, people, happiness }.

// No amount ever falls below its limit. A yes may lead into debt, but not further than this.
const STOCK_LIMITS = { gold: -200, bread: -20, wood: -20, people: 0, happiness: 0 };
const PRICE_GOODS = ['gold', 'bread', 'wood', 'people']; // what a guest can ask for

// How content the people are, on a scale of its own: 50 is average, however many people there are. No step is 0: every answer
// moves the happiness.
const HAPPINESS_RULES = {
  average: 50,
  most: 100,
  calmFrom: 40, // the people grumble below it
  unrestAt: 25, // and here, or below, they are angry
  yes: { villager: 6, funny: 6, trade: 1, lasting: 2 }, // a joke pays in happiness
  no: { villager: 3, funny: 2, trade: 1, lasting: 1 },
  yesToHappy: { share: 0.2, least: 1 }, // so much of the step for a yes is left from the average on
  hunger: 2, // lost every morning while there is less than no bread
  gettingUsed: { share: 0.35, least: 1 }, // so much of what stands above the average is gone every morning: people get used to good things
};
const ROLE_OF_OTHERS = 'trade'; // for people without a role in quests/roles.js

// New people come every morning by themselves: the square root of so many tens of people, times a factor of the happiness. So
// ten average people bring one more, a thousand bring ten, and a thousand very happy ones twenty-five.
const ARRIVALS = {
  peopleForOne: 10,
  factors: [{ happiness: 30, factor: 0 }, { happiness: 50, factor: 1 }, { happiness: 100, factor: 2.5 }], // a straight line between them
};

const DEBT_RULES = {
  offeredFrom: -40, // with so much gold or less the tax collector may come, and the king may refuse ...
  offerChance: { least: 0.15, most: 0.9 }, // ... on a day with this chance: the deeper the debt, the surer he comes
  nearLimit: 10, // so near to the limit nothing can be bought any more, and the king has no choice
  taxBase: 100, // the taxes pay the whole debt, and so much gold is left for the king ...
  taxPerPerson: 0.3, // ... and so much more for every person, in round numbers
  taxMost: 500, // all of it together
  unhappiness: 12, // what the taxes cost: more than any no, and the people grumble unless they were very happy
  leaving: { share: 0.1, least: 1 }, // so many move away because of the taxes
  relief: 1, // what the people feel when the king sends the collector away
  takesPlaceOf: 'trade',
};

const UNREST_RULES = {
  calming: 6, // the happiness after a yes to the angry villagers
  anger: 4, // what a no costs
  // What they ask for in gold: more, the more people there are, but never more than he has in his purse.
  prices: [{ below: 30, gold: 150 }, { below: 60, gold: 200 }, { below: Infinity, gold: 250 }],
  leastPrice: 20, // for less they do not even take off their boots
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
function happinessOnScale(happiness) {
  const atMost = Math.min(HAPPINESS_RULES.most, happiness);
  return Math.max(STOCK_LIMITS.happiness, atMost);
}

// What a kingdom has after a change like { gold: -120, people: 3 }. Nothing goes below its limit, and happiness not above its own.
function amountsAfter(amounts, change = {}) {
  const after = { ...amounts };
  PRICE_GOODS.forEach((key) => {
    const wanted = amounts[key] + (change[key] ?? 0);
    after[key] = Math.max(STOCK_LIMITS[key], wanted);
  });
  const wantedHappiness = amounts.happiness + (change.happiness ?? 0);
  after.happiness = happinessOnScale(wantedHappiness);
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
function happinessOfAnswer(role, accepted, { happiness }, ownStep) {
  const steps = accepted ? HAPPINESS_RULES.yes : HAPPINESS_RULES.no;
  const usualStep = steps[role] ?? steps[ROLE_OF_OTHERS];
  const change = ownStep ?? (accepted ? usualStep : -usualStep); // some guests know their step themselves
  const areHappy = happiness >= HAPPINESS_RULES.average;
  const isLess = change > 0 && areHappy;
  return isLess ? stepFor(change, HAPPINESS_RULES.yesToHappy) : change;
}

const IDS_OF_THE_REALM = new Set([TAX_COLLECTOR, ANGRY_VILLAGERS]); // and those who come about a mission, see quests/missions.js
const isOfTheRealm = ({ id }) => IDS_OF_THE_REALM.has(id);

// Everything that an answer changes. The visitors of the realm know their happiness themselves, for all the others
// it follows from their role.
function changeOfAnswer(request, accepted, role, amounts) {
  const change = accepted ? request.change : request.changeIfRefused;
  if (isOfTheRealm(request)) return { ...change };
  if (accepted && request.isParty) return { ...change }; // everybody dances, also those who were happy before
  const happiness = happinessOfAnswer(role, accepted, amounts, change?.happiness);
  return { ...change, happiness };
}

// Before December 25, 2026 happiness was measured against the number of people: as much as there are people was average.
function happinessFromOldScale({ people, happiness = people }) {
  if (people === 0) return HAPPINESS_RULES.average;
  const share = happiness / people;
  const converted = Math.round(share * HAPPINESS_RULES.average);
  return happinessOnScale(converted);
}

// 'calm', 'grumbling' or 'unrest'
function moodOf({ people, happiness }) {
  const isCalm = happiness >= HAPPINESS_RULES.calmFrom;
  if (isCalm || people === 0) return 'calm';
  const isUnrest = happiness <= HAPPINESS_RULES.unrestAt;
  return isUnrest ? 'unrest' : 'grumbling';
}

// So many go away of these people, but the last ones never do.
function thoseWhoGo(people, share) {
  const wantToGo = stepFor(people, share);
  const mayGo = Math.max(0, people - UNREST_RULES.peopleWhoStay);
  return Math.min(wantToGo, mayGo);
}

// ---- the night: "evening" is what the kingdom has when the king goes to sleep
function countOfLeaving(evening) {
  if (moodOf(evening) !== 'unrest') return 0;
  return thoseWhoGo(evening.people, UNREST_RULES.leaving);
}

// The factor of ARRIVALS for a happiness between two of its points.
function arrivalFactorFor(happiness) {
  const { factors } = ARRIVALS;
  const next = factors.findIndex((point) => point.happiness >= happiness);
  if (next === 0) return factors[0].factor;
  const [from, to] = [factors[next - 1], factors[next]];
  const share = (happiness - from.happiness) / (to.happiness - from.happiness);
  return from.factor + (to.factor - from.factor) * share;
}

// How many new people come in the morning after such an evening.
function arrivalsFor({ people, happiness }) {
  const wayOfPeople = Math.sqrt(people / ARRIVALS.peopleForOne);
  const exactCount = wayOfPeople * arrivalFactorFor(happiness);
  return Math.floor(exactCount);
}

// People get used to good things: a part of the happiness above the average melts in the night.
function happinessThatMelts({ happiness }) {
  const above = happiness - HAPPINESS_RULES.average;
  if (above <= 0) return 0;
  return stepFor(above, HAPPINESS_RULES.gettingUsed);
}

// What the kingdom has in the morning: some may have left or come, the joy of yesterday is smaller, and the hungry
// have slept badly. What guests bring was there in the evening already, see quests/effects.js.
function amountsOfMorning(evening) {
  const leaving = countOfLeaving(evening);
  const arriving = arrivalsFor(evening);
  const afterMoving = amountsAfter(evening, { people: arriving - leaving });
  const melting = happinessThatMelts(afterMoving);
  const afterMelting = amountsAfter(afterMoving, { happiness: -melting });
  if (afterMelting.bread >= 0) return afterMelting;
  return amountsAfter(afterMelting, { happiness: -HAPPINESS_RULES.hunger });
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
  const leaving = thoseWhoGo(people, DEBT_RULES.leaving);
  const peopleChange = leaving > 0 ? { people: -leaving } : {};
  return { change: { gold, ...peopleChange, happiness: -DEBT_RULES.unhappiness }, changeIfRefused: { happiness: DEBT_RULES.relief } };
}

// The gold that the angry villagers want, or 0 when there is not enough in the purse. They never lead a king into debt.
function priceOfCalm({ gold, people }) {
  const { gold: wanted } = UNREST_RULES.prices.find(({ below }) => people < below);
  const inPurse = Math.floor(gold / 10) * 10;
  const price = Math.min(wanted, inPurse);
  return price >= UNREST_RULES.leastPrice ? price : 0;
}

// pays: 'gold' | 'nothing'
function calmingFor(pays, amounts) {
  const price = pays === 'gold' ? { gold: -priceOfCalm(amounts) } : {};
  return { change: { ...price, happiness: UNREST_RULES.calming }, changeIfRefused: { happiness: -UNREST_RULES.anger } };
}

// Whoever can pay hears those who want gold, everybody else those who want nothing.
function isTheirTurn(pays, amounts) {
  const canPay = priceOfCalm(amounts) > 0;
  return canPay === (pays === 'gold');
}
