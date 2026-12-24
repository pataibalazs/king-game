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
const BIG_PRICES = { named: 15, dear: 100 }; // gold
const WORST = { gold: -200, bread: -20, wood: -20, people: 40, happiness: -20 };
const RESCUE_DAYS = 60;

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
  const pays = ({ accepted, change }, least) => accepted && -change.gold >= least;
  const isNice = ({ role }) => role === 'trade' || role === 'lasting';
  const amountsOn = (day) => ['gold', 'bread', 'wood', 'people', 'happiness'].map((key) => Math.round(averageOf(runs.map(({ evenings }) => evenings[day - 1].amounts[key])))).join(' / ');
  return {
    'calm evenings': percentOf(({ mood }) => mood === 'calm'), grumbling: percentOf(({ mood }) => mood === 'grumbling'), unrest: percentOf(({ mood }) => mood === 'unrest'),
    'evenings in debt': percentOf(({ amounts }) => amounts.gold < 0), 'at -100 or deeper': percentOf(({ amounts }) => amounts.gold <= DEEP_DEBT),
    'first debt': dayText(months.map((evenings) => firstDayOf(evenings, ({ amounts }) => amounts.gold < 0))),
    'first tax collector': dayText(firstTax), 'first unrest': dayText(months.map((evenings) => firstDayOf(evenings, ({ mood }) => mood === 'unrest'))),
    'taxes paid a month': aMonth(({ accepted, request }) => accepted && request.id === 'tax-collector'), 'of them forced': aMonth(({ kindOfChoice }) => kindOfChoice === 'forced'),
    'troubles a month': averageOf(troubles.map((list) => list.length)).toFixed(1), 'days of one trouble': (averageOf(troubles.flat().concat(0)) || 0).toFixed(1),
    'longest deep trouble (middle, 95%)': `${middleOf(stuck)}, ${shareOfList(stuck, 0.95)}`,
    'dilemmas a day (1-5, 6-30, 31-60)': dilemmas.join(', '),
    'blocked yes a day': (monthly.filter(({ kindOfChoice }) => kindOfChoice === 'cannot').length / kingdoms / MONTH).toFixed(1),
    'no to trade and lasting a day': (monthly.filter((decision) => isNice(decision) && !decision.accepted).length / kingdoms / MONTH).toFixed(1),
    'bought from 15 gold a month': aMonth((decision) => pays(decision, BIG_PRICES.named)), 'bought from 100 gold a month': aMonth((decision) => pays(decision, BIG_PRICES.dear)),
    'people who left': averageOf(runs.map((run) => run.left)).toFixed(0),
    'day 30: gold/bread/wood/people/happiness': amountsOn(30), 'day 60': amountsOn(60),
  };
}

// From the worst kingdom that is possible: how many days until the people are calm and the debt is gone.
function measureRescue(game, player, kingdoms) {
  const days = [];
  for (let seed = 1; seed <= kingdoms; seed += 1) {
    const { evenings } = playKingdom(game, player, 'off', seed, WORST, RESCUE_DAYS);
    const day = firstDayOf(evenings, (evening) => !isStuck(evening) && evening.amounts.gold >= 0 && evening.mood === 'calm');
    days.push(day);
  }
  return `${middleOf(days)} days, 95%: ${shareOfList(days, 0.95)}`;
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
  const rescues = Object.fromEntries(players.map((player) => [player, { 'out of the worst kingdom after': measureRescue(game, player, Math.min(100, kingdoms)) }]));
  console.table(rescues);
}

main();
