// node tools/balance/difficulty.js [kingdoms] [player,player] [option of the side places,...]
// Only for games with debts and happiness: is the game as hard as we want it? Every line of the target is measured.
const { loadGame } = require('./load-game.js');
const { Kingdom } = require('./kingdom.js');
const { REALM_PLAYERS } = require('./players.js');
const { hasRealm } = require('./realm.js');

const DAYS = 60;
const MONTH = 30;
const PARTS = [[1, 5], [6, 30], [31, 60]];
const DEEP_DEBT = -100; // gold
const SMALL_THING = [15, 75]; // gold
const BIG_THING = [100, 250];
const HUGE_THING = [300, 500];
const FELT_SHARE = 0.25; // a price means something when it takes so much of the purse, or leads into debt
const WORST = { gold: -200, bread: -20, wood: -20, happiness: -20 };
const RESCUE_PEOPLE = [5, 10, 30, 60, 150, 1000];
const RESCUE_DAYS = 60;
const LONG_TROUBLE = 3; // days
const RESCUERS = ['careful', 'sensible']; // the others do not try

const middleOf = (list) => [...list].sort((one, other) => one - other)[Math.floor(list.length / 2)];
const shareOfList = (list, share) => [...list].sort((one, other) => one - other)[Math.floor((list.length - 1) * share)];
const averageOf = (list) => list.reduce((sum, entry) => sum + entry, 0) / list.length;

function playKingdom(game, player, places, seed, start = null, days = DAYS) {
  game.useSeed(seed);
  const kingdom = new Kingdom(game, { player: REALM_PLAYERS[player], places });
  if (start) kingdom.stock.set(start);
  const evenings = []; // { mood, amounts } of every day
  const decisions = [];
  kingdom.onDecision = (decision) => decisions.push(decision);
  let left = 0;
  for (let day = 1; day <= days; day += 1) {
    if (day > 1) {
      left += game.countOfLeaving(kingdom.stock.amounts());
      kingdom.startNextDay();
    }
    kingdom.playDay();
    const amounts = kingdom.stock.amounts();
    evenings.push({ mood: game.moodOf(amounts), amounts });
  }
  return { evenings, decisions, left };
}

const isInTrouble = ({ mood, amounts }) => mood !== 'calm' || amounts.gold < 0;
const isStuck = ({ mood, amounts }) => mood === 'unrest' || amounts.gold <= DEEP_DEBT;

// How often trouble begins, and the longest time in a row.
function runsOf(evenings, test) {
  const lengths = [];
  let length = 0;
  evenings.forEach((evening) => {
    if (test(evening)) length += 1;
    else if (length > 0) {
      lengths.push(length);
      length = 0;
    }
  });
  if (length > 0) lengths.push(length);
  return lengths;
}

function firstDayOf(list, test) {
  const index = list.findIndex(test);
  return index < 0 ? Infinity : index + 1;
}

function measure(game, player, places, kingdoms) {
  const runs = [];
  for (let seed = 1; seed <= kingdoms; seed += 1) runs.push(playKingdom(game, player, places, seed));
  const months = runs.map(({ evenings }) => evenings.slice(0, MONTH));
  const allEvenings = months.flat();
  const percentOf = (test) => `${Math.round((allEvenings.filter(test).length / allEvenings.length) * 100)}%`;
  const decisions = runs.flatMap((run) => run.decisions);
  const monthly = decisions.filter(({ day }) => day <= MONTH);
  const aMonth = (test) => (monthly.filter(test).length / kingdoms).toFixed(1);
  const dayText = (days) => {
    const middle = middleOf(days);
    const share = days.filter((day) => day < Infinity).length / days.length;
    const text = middle === Infinity ? 'never' : `day ${middle}`;
    return `${text} (${Math.round(share * 100)}%)`;
  };
  const dilemmas = PARTS.map(([first, last]) => {
    const count = decisions.filter(({ day, kindOfChoice }) => day >= first && day <= last && kindOfChoice === 'dilemma').length;
    return (count / kingdoms / (last - first + 1)).toFixed(1);
  });
  const firstTax = runs.map((run) => Math.min(Infinity, ...run.decisions.filter(({ request }) => request.id === 'tax-collector').map(({ day }) => day)));
  const troubles = months.map((evenings) => runsOf(evenings, isInTrouble));
  const stuck = runs.map(({ evenings }) => Math.max(0, ...runsOf(evenings, isStuck)));
  const isPriceIn = ({ change }, [least, most]) => -change.gold >= least && -change.gold <= most;
  const everyDays = (test, first = 1, last = MONTH) => {
    const count = decisions.filter((decision) => decision.day >= first && decision.day <= last && test(decision)).length;
    const days = ((last - first + 1) * kingdoms) / count;
    return count === 0 ? 'never' : days.toFixed(1);
  };
  const isBought = (range) => (decision) => decision.accepted && isPriceIn(decision, range);
  const isOffered = (range) => (decision) => isPriceIn(decision, range);
  const latePrices = decisions.filter((decision) => decision.day > MONTH && isPriceIn(decision, [SMALL_THING[0], HUGE_THING[1]]));
  const feltPrices = latePrices.filter(({ before, change }) => -change.gold >= before.gold * FELT_SHARE);
  const debts = runs.flatMap(({ evenings }) => runsOf(evenings, ({ amounts }) => amounts.gold < 0)).concat(0);
  const isNice = ({ role }) => role === 'trade' || role === 'lasting';
  const amountsOn = (day) => ['gold', 'bread', 'wood', 'people', 'happiness'].map((key) => Math.round(averageOf(runs.map(({ evenings }) => evenings[day - 1].amounts[key])))).join(' / ');
  return {
    'calm evenings': percentOf(({ mood }) => mood === 'calm'), grumbling: percentOf(({ mood }) => mood === 'grumbling'), unrest: percentOf(({ mood }) => mood === 'unrest'),
    'evenings in debt': percentOf(({ amounts }) => amounts.gold < 0), 'at -100 or deeper': percentOf(({ amounts }) => amounts.gold <= DEEP_DEBT),
    'first debt': dayText(months.map((evenings) => firstDayOf(evenings, ({ amounts }) => amounts.gold < 0))),
    'first tax collector': dayText(firstTax), 'first unrest': dayText(months.map((evenings) => firstDayOf(evenings, ({ mood }) => mood === 'unrest'))),
    'taxes paid a month': aMonth(({ accepted, request }) => accepted && request.id === 'tax-collector'), 'of them forced': aMonth(({ kindOfChoice }) => kindOfChoice === 'forced'),
    'troubles a month': averageOf(troubles.map((list) => list.length)).toFixed(1), 'of them 3 days or longer': averageOf(troubles.map((list) => list.filter((days) => days >= LONG_TROUBLE).length)).toFixed(1), 'days of one trouble': (averageOf(troubles.flat().concat(0)) || 0).toFixed(1),
    'longest deep trouble (middle, 95%)': `${middleOf(stuck)}, ${shareOfList(stuck, 0.95)}`,
    'dilemmas a day (1-5, 6-30, 31-60)': dilemmas.join(', '),
    'blocked yes a day': (monthly.filter(({ kindOfChoice }) => kindOfChoice === 'cannot').length / kingdoms / MONTH).toFixed(1),
    'no to trade and lasting a day': (monthly.filter((decision) => isNice(decision) && !decision.accepted).length / kingdoms / MONTH).toFixed(1),
    '15 to 75 gold: offered / bought every ... days': `${everyDays(isOffered(SMALL_THING))} / ${everyDays(isBought(SMALL_THING))}`,
    '300 to 500 gold, days 1-60: offered / bought every': `${everyDays(isOffered(HUGE_THING), 1, DAYS)} / ${everyDays(isBought(HUGE_THING), 1, DAYS)}`,
    '100 to 250 gold, days 1-30: offered / bought every': `${everyDays(isOffered(BIG_THING))} / ${everyDays(isBought(BIG_THING))}`,
    '100 to 250 gold, days 31-60: offered / bought every': `${everyDays(isOffered(BIG_THING), MONTH + 1, DAYS)} / ${everyDays(isBought(BIG_THING), MONTH + 1, DAYS)}`,
    'days until a debt is paid (middle, 80%, 95%)': [0.5, 0.8, 0.95].map((share) => shareOfList(debts, share)).join(', '),
    'prices that are felt, days 31-60': `${Math.round((feltPrices.length / latePrices.length) * 100)}%`,
    'people who left': averageOf(runs.map((run) => run.left)).toFixed(0),
    'day 30: gold/bread/wood/people/happiness': amountsOn(30), 'day 60': amountsOn(60),
  };
}

// From the worst kingdom that is possible: how many days until the unrest is gone, until everybody is happy, and until the
// debt is paid. In the middle and at the slowest.
function measureRescue(game, player, people, kingdoms) {
  const runs = [];
  for (let seed = 1; seed <= kingdoms; seed += 1) {
    const { evenings } = playKingdom(game, player, 'off', seed, { ...WORST, people }, RESCUE_DAYS);
    runs.push(evenings);
  }
  const daysUntil = (test) => {
    const days = runs.map((evenings) => firstDayOf(evenings, test));
    return `${middleOf(days)}, ${Math.max(...days)}`;
  };
  return {
    'no unrest after': daysUntil(({ mood }) => mood !== 'unrest'),
    'everybody happy after': daysUntil(({ mood }) => mood === 'calm'),
    'debt paid after': daysUntil(({ amounts }) => amounts.gold >= 0),
  };
}

function main() {
  const [, , kingdomsText = '300', playersText = 'careful,sensible,yes,no,random', placesText = 'off,casual,keen'] = process.argv;
  const game = loadGame();
  if (!hasRealm(game)) throw new Error('This game has no debts and no happiness.');
  const kingdoms = Number(kingdomsText);
  const players = playersText.split(',');
  placesText.split(',').forEach((places) => {
    const columns = Object.fromEntries(players.map((player) => [player, measure(game, player, places, kingdoms)]));
    const names = Object.keys(columns[players[0]]);
    const rows = Object.fromEntries(names.map((name) => [name, Object.fromEntries(players.map((player) => [player, columns[player][name]]))]));
    console.log(`Side places: ${places}`);
    console.table(rows);
  });
  const rescuers = players.filter((player) => RESCUERS.includes(player));
  rescuers.forEach((player) => {
    const rescues = RESCUE_PEOPLE.map((people) => [`${people} people`, measureRescue(game, player, people, Math.min(40, kingdoms))]);
    console.log(`Out of the worst kingdom, ${player}: days in the middle, slowest`);
    console.table(Object.fromEntries(rescues));
  });
}

if (require.main === module) main();

module.exports = { measure, measureRescue, RESCUE_PEOPLE };
