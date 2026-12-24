// node tools/balance/side-places.js [kingdoms] [days]
// How much every source of goods brings, per minute and per day of the king, and what the kingdom has at the end.
// GAME_FOLDER=<other copy of the game> measures that copy instead, for example the game before a change.
const { loadGame } = require('./load-game.js');
const { Kingdom } = require('./kingdom.js');
const { PLAYERS, VALUES } = require('./players.js');
const { GOODS } = require('./requests.js');
const { PlacesIncome, HABITS, DAY_SECONDS } = require('./places-income.js');

const DAYS_A_SITTING = 10; // then the player goes to sleep, and the ships sail on without him
const NIGHT = 8 * 60 * 60; // seconds
const DAY_LENGTH = 7 * DAY_SECONDS.perDecision + DAY_SECONDS.nightAndMorning; // seconds
const FISHING_SECONDS = 30; // six worms
const SOURCES = ['hall yes', 'hall price', 'every morning', 'kitchen', 'forest', 'inn', 'fishing', 'ships', 'festival', 'harbour shop'];
const SECONDS = { 'hall yes': DAY_LENGTH, kitchen: 40, forest: 45, inn: 60, fishing: FISHING_SECONDS }; // what the player gives for one time
const OPENS_A_PLACE = ['pier', 'kitchen', 'forest', 'inn', 'crane', 'lighthouse'];
// "side only" plays no part in the hall: he only lets the places open and refuses everybody else.
const SHOWN_PLAYERS = ['yes', 'random', 'careful', 'side only'];

const noGoods = () => ({ gold: 0, bread: 0, wood: 0, people: 0 });
const worthOf = (goods) => GOODS.reduce((sum, key) => sum + goods[key] * VALUES[key], 0);

class SourcedPlaces extends PlacesIncome {
  constructor(sources, ...parts) {
    super(...parts);
    this.sources = sources;
    this.times = { kitchen: 0, forest: 0, inn: 0, fishing: 0 };
  }

  note(name, goods) {
    Object.entries(goods).forEach(([key, amount]) => { this.sources[name][key] += amount; });
  }

  measure(stock, name, run) {
    const before = stock.amounts();
    run();
    const after = stock.amounts();
    GOODS.forEach((key) => { this.sources[name][key] += after[key] - before[key]; });
  }

  rewardOf(place) {
    const reward = super.rewardOf(place);
    this.times[place] += 1;
    this.note(place, reward);
    return reward;
  }

  sail(seconds, stock) {
    this.measure(stock, 'ships', () => super.sail(seconds, stock));
    this.moveFestivalGuests();
  }

  // The guests of a festival come with the ships' clock, but they are paid in the shop.
  moveFestivalGuests() {
    const { ships, festival } = this.sources;
    festival.people += ships.people;
    ships.people = 0;
  }

  visitHarbour(...parts) {
    this.sources.ships.gold += this.fleet.gold;
    super.visitHarbour(...parts);
  }

  goFishing(stock) {
    this.times.fishing += 1;
    this.measure(stock, 'fishing', () => super.goFishing(stock));
  }

  goShopping(stock) {
    this.measure(stock, 'harbour shop', () => super.goShopping(stock));
  }

  sleep(stock) {
    const { castle } = this.fleet.catchUp(NIGHT);
    stock.apply({ gold: castle });
    this.sources.ships.gold += castle;
  }
}

function playKingdom(game, setting, seed, days, sources, times) {
  game.useSeed(seed);
  const isSideOnly = setting.player === 'side only';
  const sidePlayer = { answer: () => OPENS_A_PLACE.includes(kingdom.queue[0].effect) };
  const player = isSideOnly ? sidePlayer : PLAYERS[setting.player];
  const kingdom = new Kingdom(game, { player });
  const places = new SourcedPlaces(sources, game, setting.places, kingdom.audience.storybook);
  kingdom.places = places;
  kingdom.onDecision = ({ differences }) => {
    differences.forEach(({ key, difference }) => {
      const source = difference > 0 ? 'hall yes' : 'hall price';
      sources[source][key] += difference;
    });
  };
  kingdom.onGift = ({ key }) => { sources['every morning'][key] += 1; };
  let poorEvenings = 0;
  for (let day = 1; day <= days; day += 1) {
    if (day > 1) kingdom.startNextDay();
    kingdom.playDay();
    if (setting.places !== 'off' && day % DAYS_A_SITTING === 0) places.sleep(kingdom.stock);
    if (kingdom.stock.amountOf('gold') === 0) poorEvenings += 1;
  }
  Object.keys(times).forEach((name) => { times[name] += places.times[name]; });
  return { amounts: kingdom.stock.amounts(), poorEvenings };
}

function measureSetting(game, setting, kingdoms, days) {
  const sources = Object.fromEntries(SOURCES.map((name) => [name, noGoods()]));
  const times = { kitchen: 0, forest: 0, inn: 0, fishing: 0 };
  const end = noGoods();
  let wasPoor = 0;
  for (let seed = 1; seed <= kingdoms; seed += 1) {
    const { amounts, poorEvenings } = playKingdom(game, setting, seed, days, sources, times);
    GOODS.forEach((key) => { end[key] += amounts[key] / kingdoms; });
    if (poorEvenings > 0) wasPoor += 1;
  }
  return { setting, sources, times, end, noGold: wasPoor / kingdoms };
}

// "for one time": what one round brings, while the place is open. "a day": over all days, also before it opened.
function showSources({ sources, times }, kingdoms, days) {
  const played = kingdoms * days;
  const rows = SOURCES.map((name) => {
    const goods = sources[name];
    const count = times[name] ?? played;
    const seconds = SECONDS[name];
    const perTime = count > 0 ? worthOf(goods) / count : 0;
    const goldPerTime = count > 0 ? goods.gold / count : 0;
    const perMinute = (amount) => (seconds ? ((amount / seconds) * 60).toFixed(1) : '');
    const aDay = (key) => (goods[key] / played).toFixed(1);
    return {
      source: name, gold: aDay('gold'), bread: aDay('bread'), wood: aDay('wood'), people: aDay('people'), 'worth a day': (worthOf(goods) / played).toFixed(1),
      'worth of one round': times[name] === undefined ? '' : perTime.toFixed(1), 'gold a minute': perMinute(goldPerTime), 'worth a minute': perMinute(perTime),
    };
  });
  console.table(rows);
}

function main() {
  const [, , kingdomsText = '300', daysText = '30'] = process.argv;
  const kingdoms = Number(kingdomsText);
  const days = Number(daysText);
  const game = loadGame();
  const results = SHOWN_PLAYERS.flatMap((player) => Object.keys(HABITS).map((places) => measureSetting(game, { player, places }, kingdoms, days)));
  const shown = results.filter(({ setting }) => setting.player === 'yes' && setting.places !== 'off');
  shown.forEach((result) => {
    console.log(`Always yes, side places: ${result.setting.places}, ${days} days`);
    showSources(result, kingdoms, days);
  });
  const start = new Kingdom(game, { player: PLAYERS.no }).stock.amounts();
  console.table(results.map(({ setting, end, noGold }) => {
    const [gold, bread, wood, people] = GOODS.map((key) => Math.round(end[key]));
    const gain = Math.round(worthOf(end) - worthOf(start));
    return { player: setting.player, places: setting.places, gold, bread, wood, people, 'worth gained': gain, 'an evening without gold': `${Math.round(noGold * 100)}%` };
  }));
}

main();
