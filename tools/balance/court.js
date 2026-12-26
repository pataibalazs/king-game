// Plays the whole game without a picture: the hall with its court, the debts, the supper, the morning and the ranks.
//   node tools/balance/court.js [kingdoms] [days] [players]      for example: node tools/balance/court.js 40 60 kind,sensible
// Every player sees the price on the button, and the words are a hint: with the chance "eye" he understands what will come of it.
// When he does not, he believes that a yes makes somebody happy.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const GAME_FOLDER = process.env.GAME_FOLDER || path.resolve(__dirname, '../..');
const NOT_NEEDED = ['src/main.js', 'src/start.js', 'src/account.js', 'src/day-plan.js', 'src/ranking.js', 'src/hall-input.js'];

const PLAYERS = {
  yes: { says: 'yes' }, // to everybody whom he can pay
  no: { says: 'no' },
  random: { says: 'random' },
  kind: { eye: 0.35, keeps: 0, debt: 60 }, // gives gladly, and borrows
  sensible: { eye: 0.6, keeps: 30, debt: 0, saves: 0.6 }, // saves: this part of his gold, when only gold is missing for the next rank
  careful: { eye: 0.8, keeps: 80, debt: 0, saves: 0.8 },
};

function silentThing() {
  const silent = new Proxy(function nothing() {}, {
    get(_, key) {
      if (key === Symbol.toPrimitive) return () => 0;
      if (key === Symbol.iterator) return () => Array(8).fill(silent)[Symbol.iterator]();
      if (key === 'matches') return false;
      if (key === 'then') return undefined;
      return silent;
    },
    set: () => true, apply: () => silent, construct: () => silent,
  });
  return silent;
}

function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

// One kingdom in a world of its own. The code below runs among the constants of the game, and run() lets a test do the same.
// "saved" is the text that packed() has returned: then this one goes on where the other one was closed, as in main.js.
function openKingdom(seed, saved = 'null') {
  const silent = silentThing();
  const location = { hash: '', search: '', href: '', protocol: 'file:' };
  const sandbox = { document: silent, window: silent, location, navigator: silent, performance: { now: () => 0 }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, matchMedia: silent, Image: silent, Audio: silent, ImageData: silent, OfflineAudioContext: silent, AudioContext: silent, requestAnimationFrame() {}, setTimeout() {}, clearTimeout() {}, structuredClone, console, savedText: saved, isOldCourt: Boolean(process.env.WITHOUT_FOUNDERS) };
  vm.createContext(sandbox);
  vm.runInContext('Math', sandbox).random = seeded(seed);
  const page = fs.readFileSync(path.join(GAME_FOLDER, 'index.html'), 'utf8');
  [...page.matchAll(/<script src="([^"?]+)[^"]*">/g)].map(([, name]) => name).filter((name) => !NOT_NEEDED.includes(name)).forEach((name) => {
    scriptOf(name).runInContext(sandbox);
  });
  const opened = vm.runInContext(`(${kingdomInside})`, sandbox).call(sandbox);
  opened.run = (code) => vm.runInContext(code, sandbox); // for the tests: everything else that the game knows
  return opened;
}

const scripts = new Map();
function scriptOf(name) {
  if (!scripts.has(name)) scripts.set(name, new vm.Script(fs.readFileSync(path.join(GAME_FOLDER, name), 'utf8'), { filename: name }));
  return scripts.get(name);
}

// ---- this function is read as text and runs inside of the game
/* eslint-disable no-undef */
function kingdomInside() {
  const stock = new StockBar(document);
  const audience = new Audience();
  this.stockBar = stock;
  this.wantsLessMotion = { matches: true };
  kingdom.audience = audience;
  courtScales.weighBook(audience.storybook);
  const saved = JSON.parse(this.savedText);
  if (saved) {
    if (!isKingdom(saved)) throw new Error('This kingdom cannot be opened again');
    stock.set(saved.stock);
    kingdom.unpack(saved.parts);
    unpackAudience(audience, saved);
    audience.settle(saved.day, saved.decisions, audience.returning.length);
  }
  const game = {
    day: 1, decisions: 0, state: 'arriving', stock, audience, storybook: audience.storybook, today: [], morningStock: stock.amounts(), queue: { visitors: [], first: null, everyone: () => [], replaceRequests(list) { queue = list; show(); } }, levels: { gold: 3, bread: 3, wood: 3, people: 3 }, king: document, town: document, painter: document, summary: document, bubble: document, goods: document, lasting: document,
    get decisionsWanted() { return audience.countOf(this.day); },
    get openRequests() { return queue; },
  };
  game.outcome = new Outcome(game);
  game.outcome.ribbon = { tell() {}, isBusy: false, update() {} };
  const fleet = new Fleet(() => audience.storybook.facts);
  if (saved) {
    fleet.unpack(saved.fleet);
    Object.assign(game, { day: saved.day, decisions: saved.decisions, today: saved.today ?? [], morningStock: { ...stock.amounts(), ...saved.morning } });
    if (saved.outcome) game.outcome.unpack(saved.outcome);
  }
  const places = { announce() {}, isOpen: () => false, openPlaces: [], now: 'hall', rooms: {}, isAway: false, promises: document };
  audience.errands.numbers = () => ({ ...stock.amounts(), ships: 0, shipGold: 0, festivals: 0, answers: audience.storybook.answers, day: game.day, seat: 0 });
  const connect = () => kingdom.connect({ game, audience, stockBar: stock, goods: { carry() {} }, fleet, places, errands: audience.errands });
  if (this.isOldCourt) kingdom.part('founders').start = () => {}; // a kingdom from before them, for the tests of everybody else
  if (!saved) connect();
  court.hasBegun = true;
  let queue = QUEUE_PLACES.map(() => null).reduce((list) => [...list, audience.next(list.map(({ name }) => name))], []);
  const show = () => { game.queue.visitors = queue.map((request) => ({ request, look: request.look ?? {}, partner: null })); game.queue.first = game.queue.visitors[0]; };
  show();
  if (saved) {
    if (game.decisions >= game.decisionsWanted) game.state = 'evening';
    if (game.state === 'evening') stock.apply(audience.supper.serve(game.day, stock.amounts()) ?? {});
    connect(); // the hall is full before the parts begin
  }
  const nextMorning = () => amountsOfMorning(stock.amounts(), court.nextMorning); // as in game.js
  const calm = () => { windowQueue.waiting = []; };
  calm();
  // What the king hears: the price and the goods of a yes, which are in the words, and nothing about a no. And the true changes.
  const UNHEARD = ['people', 'happiness'];
  const seasonOf = ({ id }) => { // what a new house of the town brings every season
    const [, kind, house] = String(id).split(':');
    if (kind !== 'town') return {};
    const { goods: { mood = 0, ...goods }, safe, cheaper } = kingdom.part('town').broughtBy(house, 1);
    return { ...goods, happiness: mood, gold: (goods.gold ?? 0) + court.scaled({ gold: safe + cheaper }).gold }; // a quiet night and a cheap wall are worth some coins
  };
  const questionOf = (request) => {
    const row = request.court;
    const { yes: promised = {} } = row?.promise ?? {};
    const heard = courtScales.changeOf(request, true, Object.keys(promised).length > 0 ? promised : undefined);
    const seenYes = Object.fromEntries(Object.entries(heard).filter(([key]) => !UNHEARD.includes(key)));
    const laterOf = (accepted) => (row?.later[accepted ? 'yes' : 'no'] ?? []).map(({ change, chance, days }) => ({ change: court.scaled(change, courtScales.sizeFor(request)), chance, days }));
    return {
      request, sort: row?.sort ?? 'none', isLie: Boolean(request.isLie || row?.promise), role: audience.roleOf(request.id) ?? (request.trial ? 'trial' : 'court'),
      canPay: courtScales.missingFor(request).length === 0 && !request.whyNoYes?.(), seenYes, trueYes: courtScales.changeOf(request, true), trueNo: courtScales.changeOf(request, false), helps: hardTimes.helpOf(request), brings: seasonOf(request), laterYes: laterOf(true), laterNo: laterOf(false),
    };
  };

  return {
    game, court, kingdom, rows: courtScales.rows,
    amounts: () => stock.amounts(),
    get day() { return game.day; },
    get queue() { return queue; },
    // The text that the page would save now, see packKingdom() in main.js.
    packed() {
      const isAsleep = game.state === 'night';
      const now = isAsleep ? { day: game.day + 1, decisions: 0, morning: stock.amounts(), stock: game.outcome.afterGifts(nextMorning()) } : { day: game.day, decisions: game.decisions, today: game.today, morning: game.morningStock, stock: stock.amounts() };
      return JSON.stringify({
        version: SAVE_VERSION, savedAt: 1, parts: kingdom.pack(), ...now, ...packAudience(audience, queue), outcome: game.outcome.pack(), fleet: fleet.pack(), paid: { kitchen: 0, forest: 0, inn: 0 }, known: [], shown: [],
      });
    },
    get isDayOver() { return game.decisions >= game.decisionsWanted && !queue[0].isStep; },
    ask() {
      queue[0] = readyRequest(queue[0], game.day, stock.amounts());
      if (queue[0].atThrone) queue[0] = queue[0].atThrone();
      return questionOf(queue[0]);
    },
    // Somebody in the kitchen, in the forest or at the inn has a question in the evening, see src/court/matters.js.
    askIn(place) {
      const matters = kingdom.part('place-matters');
      const { id } = matters.draw(place);
      matters.seen.push(id);
      matters.tonight = { day: game.day, id };
      return questionOf(matters.requestOf(id));
    },
    // Returns what is agreed for the round, with the prize of a bet as it is in this kingdom.
    answerIn({ request }, accepted) {
      const matters = kingdom.part('place-matters');
      matters.answer(request, accepted);
      const { round } = matters.all.get(request.id)[accepted ? 'yes' : 'no'];
      return { ...round, ...(round.wins && { wins: { ...round.wins, amount: matters.prizeOf(round.wins, request) } }) };
    },
    answer(accepted) {
      const [request] = queue;
      const goesOn = request.follow?.(accepted) ?? null; // the same one asks again, see src/court/ways.js
      game.state = 'reacting';
      if (!request.isStep) {
        game.decisions += 1;
        game.today.push({ id: request.id, accepted });
      }
      const written = accepted ? request.change : request.changeIfRefused;
      const paid = bonuses.amount('visitor', written ?? {}, { request, accepted });
      const change = courtScales.withHappiness(request, accepted, audience.roleOf(request.id), courtScales.scaledFor(request, paid));
      const { now, later } = request.isStep ? { now: change, later: null } : partsOfAnswer(request, accepted, change);
      const differences = stock.apply(now);
      if (!request.isStep) {
        audience.effects.begin(request.id, later);
        if (accepted) audience.begin(request, game.day);
        audience.countMagic(request, accepted);
        audience.record(request, game.day, accepted, game.decisions);
      }
      queue = goesOn ? [goesOn, ...queue.slice(1)] : [...queue.slice(1), audience.next(queue.map(({ name }) => name))];
      show();
      kingdom.tell(request.isStep ? 'wentOn' : 'answered', request, accepted, differences);
      kingdom.part('royal-tasks')?.settle?.();
      calm();
      return Object.fromEntries(differences.map(({ key, difference }) => [key, difference]));
    },
    // Evening, night and morning. "evening" is what he brings home, or a function that plays it. Returns what each of them moved.
    // "asleep" is called in the middle of the night, when the page would save the next morning already.
    sleep({ evening = {}, asleep = () => {} } = {}) {
      const before = stock.amounts();
      game.state = 'evening';
      const supper = audience.supper.serve(game.day, stock.amounts());
      if (supper) stock.apply(supper);
      const fed = stock.amounts();
      kingdom.tell('evening', game.day);
      kingdom.part('night-events')?.happen?.();
      stock.apply(typeof evening === 'function' ? evening() : evening);
      stock.changeTo(audience.endDay(game.day, stock.amounts())); // what guests bring, see quests/effects.js
      calm();
      const hungry = stock.amounts();
      const tomorrow = game.day + 1;
      const count = audience.countOf(tomorrow);
      queue = [...audience.makeRoomFor(realmVisitorsAfter(stock.amounts(), Math.random()), queue.slice(0, count), tomorrow), ...queue.slice(count)];
      show();
      game.state = 'night';
      kingdom.tell('night', game.day);
      audience.storybook.takeNews();
      const lasting = court.scaled(audience.morningGifts);
      const report = court.report ?? { taxes: 0, news: [] };
      asleep();
      stock.changeTo(nextMorning());
      const beforeThings = stock.amounts();
      stock.changeTo(game.outcome.afterGifts(beforeThings));
      const things = Object.fromEntries(Object.entries(stock.amounts()).map(([key, amount]) => [key, amount - beforeThings[key]]));
      const fallen = court.fallen;
      court.fallen = undefined;
      court.rises = [];
      if (court.trial && court.trialDay === game.day) court.trial = '';
      Object.assign(game, { day: tomorrow, decisions: 0, state: 'morning', today: [], morningStock: stock.amounts() });
      audience.openPlacesOf(tomorrow);
      kingdom.tell('morning', tomorrow);
      kingdom.part('royal-tasks')?.settle?.();
      court.report = null;
      calm();
      game.state = 'arriving';
      return { before, fed, hungry, morning: stock.amounts(), taxes: report.taxes ?? 0, wages: report.wages ?? 0, lateNews: report.news, lasting, things, fallen };
    },
  };
}

// ---- the players
const GOODS = ['gold', 'bread', 'wood', 'people', 'happiness'];
const NEEDED = { gold: 90, bread: 20, wood: 15 }; // in a hamlet; with less of it every piece is worth more

const HELP = 14; // gold; what it is worth in a hamlet to bring the kingdom a little better through a hard time, see hard-times.js
const HARVESTS = 5; // so many seasons ahead a king thinks when somebody wants to build a house
const GOOD_WILL = 25; // gold; so much a yes seems to be worth, when nothing else is known

// What a change is worth to a king who has these amounts, in gold.
function worthOf(change, amounts, size) {
  const { happiness } = amounts;
  const pinch = (key) => (amounts[key] < NEEDED[key] * size ? 1 + (1.2 * (NEEDED[key] * size - amounts[key])) / (NEEDED[key] * size) : 0.8);
  const point = (happiness < 30 ? 10 : happiness < 42 ? 7 : happiness < 52 ? 4 : 2) * size; // what one step is worth: below 40 the kingdom does not rise, and above it people move in
  const prices = { gold: pinch('gold'), bread: 4 * pinch('bread'), wood: 4 * pinch('wood'), people: 7, happiness: point };
  return GOODS.reduce((sum, key) => sum + (change[key] ?? 0) * prices[key], 0);
}

const expected = (outcomes, amounts, size) => outcomes.reduce((sum, { change, chance }) => sum + (chance / 100) * worthOf(change, amounts, size), 0);

// Every answer: { accepted, isGoodYes: whether a yes was really worth more than a no }
function decide(player, question, amounts, { size, needs }, random) {
  const { eye = 0, keeps: least = 0, debt = 0, saves = 0, says } = PLAYERS[player];
  const isSaving = needs?.people.isDone && needs.mood.isDone;
  const keeps = isSaving ? Math.max(least, (saves * amounts.gold) / size) : least;
  const house = HARVESTS * worthOf(question.brings, amounts, size);
  const truth = house + worthOf(question.trueYes, amounts, size) + expected(question.laterYes, amounts, size) - worthOf(question.trueNo, amounts, size) - expected(question.laterNo, amounts, size) + question.helps * HELP * size;
  const isGoodYes = truth > 0;
  if (question.request.isForced) return { accepted: true, isGoodYes };
  if (!question.canPay) return { accepted: false, isGoodYes, isPoor: true };
  if (says) return { accepted: says === 'yes' || (says === 'random' && random() < 0.5), isGoodYes };
  const sees = random() < eye; // the words were a hint, and he has heard it
  const seen = sees ? truth : house + worthOf(question.seenYes, amounts, size) + GOOD_WILL * size;
  const left = amounts.gold + (question.seenYes.gold ?? 0);
  const isTooDear = (question.seenYes.gold ?? 0) < 0 && left < (amounts.gold > 0 ? keeps * size - debt : -debt);
  return { accepted: seen > 0 && !isTooDear, isGoodYes };
}

// What he brings home from one of the places in the evening, in a hamlet: a usual round. The kitchen, the forest and the inn
// pay more in a bigger kingdom, and somebody there has a question first. The harbour does neither.
const EVENINGS = [{ place: 'kitchen', good: 'bread', amount: 7 }, { place: 'forest', good: 'wood', amount: 7 }, { place: 'inn', good: 'people', amount: 2 }, { good: 'gold', amount: 20 }];
const WINS_A_BET = 0.5;

function spendEvening(player, kingdom, random) {
  const { place, good: usual, amount } = EVENINGS[kingdom.day % EVENINGS.length];
  if (!place) return { [usual]: amount };
  const question = kingdom.askIn(place);
  const { accepted } = decide(player, question, kingdom.amounts(), kingdom.court, random);
  const { wins, pays: { times = 1, good = usual } = {} } = kingdom.answerIn(question, accepted);
  if (wins) return random() < WINS_A_BET ? { [wins.good]: wins.amount } : {};
  return { [good === 'mood' ? 'happiness' : good]: Math.max(1, Math.round(amount * times * kingdom.court.size)) };
}

// "goesOut" may spend an evening in another way: it gets the kingdom and returns what the king brings home, or null.
function play(player, seed, days, goesOut = () => null) {
  const kingdom = openKingdom(seed);
  const random = seeded(seed * 7919 + 13);
  const log = { player, evenings: [], ranks: [], answers: 0, yeses: 0, goodYes: 0, wrongYes: 0, poor: 0, taxCollector: 0, falls: 0, flow: { answers: 0, prices: 0, late: 0, taxes: 0, wages: 0 }, seatedOn: null };
  while (kingdom.day <= days) {
    const { day } = kingdom;
    while (!kingdom.isDayOver) {
      const amounts = kingdom.amounts();
      const question = kingdom.ask();
      const { accepted, isGoodYes, isPoor } = decide(player, question, amounts, kingdom.court, random);
      const moved = kingdom.answer(accepted);
      log.answers += 1;
      log.yeses += Number(accepted);
      log.goodYes += Number(isGoodYes);
      log.wrongYes += Number(accepted && !isGoodYes);
      log.poor += Number(Boolean(isPoor));
      log.taxCollector += Number(accepted && question.request.id === 'tax-collector');
      const gold = moved.gold ?? 0;
      if (question.request.id !== 'tax-collector') log.flow[gold > 0 ? 'answers' : 'prices'] += gold;
    }
    const night = kingdom.sleep({ evening: () => goesOut(kingdom) ?? spendEvening(player, kingdom, random) });
    log.evenings.push({ day, ...night.hungry });
    log.flow.taxes += night.taxes;
    log.flow.wages += night.wages;
    log.flow.late += night.lateNews.reduce((sum, { change }) => sum + (change.gold ?? 0), 0);
    if (night.fallen !== undefined) log.falls += 1;
    const { rank, isSeated } = kingdom.court;
    if (rank > (log.ranks.at(-1)?.rank ?? 0)) log.ranks.push({ rank, day });
    if (isSeated) { log.seatedOn = day; break; }
  }
  return log;
}

const middle = (numbers) => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)];
const share = (part, all) => `${Math.round((100 * part) / Math.max(1, all))}%`;

function report(player, logs) {
  const evenings = logs.flatMap((log) => log.evenings);
  const sum = (read) => logs.reduce((all, log) => all + read(log), 0);
  const onDay = (day, key) => { const list = logs.map((log) => log.evenings[day - 1]?.[key]).filter((one) => one !== undefined); return list.length > 0 ? middle(list) : '-'; };
  const daysPlayed = evenings.length;
  const rankOn = (rank) => { const list = logs.map((log) => log.ranks.find((one) => one.rank >= rank)?.day ?? Infinity); const day = middle(list); return day === Infinity ? '-' : day; };
  const flow = Object.fromEntries(Object.keys(logs[0].flow).map((key) => [key, Math.round(sum((log) => log.flow[key]) / daysPlayed)]));
  console.log(`${player.padEnd(9)} yes ${share(sum((log) => log.yeses), sum((log) => log.answers))}, a yes is right ${share(sum((log) => log.goodYes), sum((log) => log.answers))}, wrong yes ${share(sum((log) => log.wrongYes), sum((log) => log.yeses))}, cannot pay ${share(sum((log) => log.poor), sum((log) => log.answers))}`);
  console.log(`          evenings: gold under 40 ${share(evenings.filter(({ gold }) => gold < 40).length, daysPlayed)}, in debt ${share(evenings.filter(({ gold }) => gold < 0).length, daysPlayed)}, unrest ${share(evenings.filter(({ happiness }) => happiness <= 25).length, daysPlayed)}, happiness under 40 ${share(evenings.filter(({ happiness }) => happiness < 40).length, daysPlayed)}, collector ${(sum((log) => log.taxCollector) / logs.length).toFixed(1)}, falls ${(sum((log) => log.falls) / logs.length).toFixed(1)}`);
  [5, 10, 20, 30, 45, 60].filter((day) => day <= logs[0].evenings.length).forEach((day) => console.log(`          day ${String(day).padEnd(3)} ${GOODS.map((key) => `${key} ${onDay(day, key)}`).join(', ')}`));
  console.log(`          gold a day ${JSON.stringify(flow)}  village ${rankOn(1)}, town ${rankOn(2)}, city ${rankOn(3)}, capital ${rankOn(4)}, chair ${middle(logs.map((log) => log.seatedOn ?? Infinity))}`);
}

module.exports = { PLAYERS, openKingdom, play, report, seeded };
if (require.main === module) {
  const [kingdoms = 12, days = 60, players = Object.keys(PLAYERS).join(',')] = process.argv.slice(2);
  players.split(',').forEach((player) => {
    const logs = Array.from({ length: Number(kingdoms) }, (_, i) => play(player, i + 1, Number(days)));
    report(player, logs);
  });
}
