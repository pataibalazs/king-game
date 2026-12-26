// Plays real kingdoms without a page: the game's own guests, amounts, ships and way of saving, and a clock that is moved by
// hand. The player is as greedy as the game allows. The ranking must believe every save of it.
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { loadGame } = require('../../tools/balance/load-game.js');

// Debts, taxes and happiness, in games that have them (src/realm-rules.js).
const REALM_NAMES = '{ readyRequest, missingGoodFor, changeOfAnswer, amountsOfMorning, realmVisitorsAfter }';
const STEP = 0.5; // seconds
const SECOND = 1000;

export function openGame(seed) {
  const game = loadGame();
  game.useSeed(seed);
  Object.assign(game, vm.runInContext('({ packAudience, unpackAudience, PLACES, SAVE_VERSION })', game.sandbox));
  game.realm = vm.runInContext(`typeof DEBT_RULES === 'undefined' ? null : (${REALM_NAMES})`, game.sandbox);
  game.withHappiness = vm.runInContext("typeof withHappiness === 'undefined' ? (saved) => saved : withHappiness", game.sandbox);
  return game;
}

export class HonestPlayer {
  // luck: the share of the best result in fishing, at the inn and with the answers; pause: seconds before every answer;
  // night: seconds from the last answer of a day to the next morning;
  // happiest: the people are as happy as they can be on every evening, whatever the king has said
  constructor(game, { now, luck = 1, pause = 3, says = () => true, night = 0, happiest = null }) {
    Object.assign(this, { game, now, luck, pause, says, night, happiest });
    this.stock = new game.StockBar(game.silent);
    this.audience = new game.Audience();
    this.fleet = new game.Fleet(() => this.audience.storybook.facts);
    this.fleet.onGuests = () => this.welcomeGuests();
    this.fleet.onMaster = () => this.stock.apply({ gold: this.fleet.empty() });
    this.queue = game.QUEUE_PLACES.map(() => null);
    this.queue.forEach((_, i) => { this.queue[i] = this.audience.next(this.namesBefore(i)); });
    this.day = 1;
    this.decisions = 0;
    this.morning = this.stock.amounts();
    this.fleet.startDay(this.day);
  }

  // Goes on with a kingdom that was saved before, also in an older version of the game (as in main.js).
  static goOn(game, saved, values) {
    const kingdom = game.withHappiness(saved);
    const player = new HonestPlayer(game, values);
    const { stock, audience, fleet } = player;
    const { day, decisions, morning } = kingdom;
    stock.changeTo({ happiness: 50, ...kingdom.stock });
    fleet.unpack(kingdom.fleet);
    game.unpackAudience(audience, kingdom);
    player.queue = game.QUEUE_PLACES.map(() => null);
    player.queue.forEach((_, i) => { player.queue[i] = audience.next(player.namesBefore(i)); });
    Object.assign(player, { day, decisions, morning });
    fleet.startDay(day);
    return player;
  }

  namesBefore(count) {
    const present = this.queue.slice(0, count);
    return present.map(({ name }) => name);
  }

  isOpen(place) {
    const { fact } = this.game.PLACES[place];
    return this.audience.storybook.facts.has(fact);
  }

  // The game stands open.
  pass(seconds) {
    for (let time = 0; time < seconds; time += STEP) this.fleet.update(STEP);
    this.now += seconds * SECOND;
  }

  // The game is closed, and the ships go on a little.
  stayAway(seconds) {
    this.now += seconds * SECOND;
    const { castle } = this.fleet.catchUp(seconds);
    this.stock.apply({ gold: castle });
  }

  welcomeGuests() {
    const people = this.fleet.guests;
    this.fleet.guests = 0;
    this.stock.apply({ people });
  }

  answerOne() {
    this.pass(this.pause);
    const [waiting, ...others] = this.queue;
    const request = this.readRequest(waiting);
    const accepted = this.decideOn(request);
    const change = this.changeOf(request, accepted);
    this.applyAnswer(request, accepted, change);
    this.decisions += 1;
    this.audience.record(request, this.day, accepted, this.decisions);
    const present = this.queue.map(({ name }) => name);
    this.queue = [...others, this.audience.next(present)];
  }

  // Some guests bring a part of it later, in games that have it (src/quests/effects.js).
  applyAnswer(request, accepted, change) {
    const { game: { partsOfAnswer }, stock, audience } = this;
    if (!partsOfAnswer) {
      stock.apply(change);
      return;
    }
    const { now, later } = partsOfAnswer(request, accepted, change);
    stock.apply(now);
    audience.effects.begin(request.id, later);
    if (accepted && audience.begin) audience.begin(request, this.day); // luck and the wedding
  }

  receiveLateGifts() {
    const { stock, audience, day } = this;
    if (!audience.endDay) return;
    const amounts = stock.amounts();
    const afterGifts = audience.endDay(day, amounts);
    stock.changeTo(afterGifts);
  }

  readRequest(request) {
    const { realm } = this.game;
    const amounts = this.stock.amounts();
    return realm ? realm.readyRequest(request, this.day, amounts) : request;
  }

  // As in game.js: the king cannot pay more than he can borrow, and sometimes he cannot refuse the tax collector.
  decideOn(request) {
    const { realm, random } = this.game;
    const wanted = this.says(request, random);
    if (!realm) return wanted;
    const amounts = this.stock.amounts();
    const canAccept = !realm.missingGoodFor(request.change, amounts);
    return request.isForced || (wanted && canAccept);
  }

  changeOf(request, accepted) {
    const { realm } = this.game;
    if (!realm) return accepted ? request.change : request.changeIfRefused;
    const role = this.audience.roleOf(request.id);
    const amounts = this.stock.amounts();
    return realm.changeOfAnswer(request, accepted, role, amounts);
  }

  // The debts and the mood of the evening bring visitors, and some people leave.
  sleep() {
    const { game: { realm, random }, audience, stock, happiest } = this;
    this.pass(this.night);
    if (happiest !== null) stock.changeTo({ ...stock.amounts(), happiness: happiest });
    const evening = stock.amounts();
    if (realm) {
      const visitors = realm.realmVisitorsAfter(evening, random());
      const count = audience.countOf(this.day + 1);
      const ofTomorrow = this.queue.slice(0, count);
      const later = this.queue.slice(count);
      const coming = audience.makeRoomFor(visitors, ofTomorrow, this.day + 1);
      this.queue = [...coming, ...later];
    }
    audience.storybook.takeNews();
    this.day += 1;
    this.decisions = 0;
    this.morning = evening;
    if (realm) stock.changeTo(realm.amountsOfMorning(evening, audience.morningGifts));
    else stock.apply(audience.morningGifts);
    this.audience.openPlacesOf?.(this.day); // places that open by themselves, in games that have them
    this.fleet.startDay(this.day);
  }

  // Buys whatever can be bought, the cheapest things first.
  goShopping() {
    const { fleet, stock, game } = this;
    stock.apply({ gold: fleet.empty() });
    const goods = [];
    if (fleet.nextShip) goods.push({ cost: fleet.nextShip.cost, buy: () => fleet.buyShip() });
    else goods.push({ cost: fleet.festivalCost, buy: () => fleet.holdFestival() });
    Object.keys(game.UPGRADES).forEach((name) => {
      if (!fleet.isAtBest(name)) goods.push({ cost: fleet.costOf(name), buy: () => fleet.improve(name) });
    });
    if (!fleet.hasMaster) goods.push({ cost: game.MASTER_COST, buy: () => { fleet.hasMaster = true; } });
    goods.sort((one, other) => one.cost - other.cost);
    const [cheapest] = goods;
    if (stock.amountOf('gold') < cheapest.cost) return;
    stock.apply({ gold: -cheapest.cost });
    cheapest.buy();
    this.pass(STEP);
    this.goShopping();
  }

  visitPlaces({ buys = true } = {}) {
    const { game, stock, luck } = this;
    if (this.isOpen('inn')) {
      const rewards = game.INN_REWARDS.map(({ people }) => people);
      stock.apply({ people: Math.ceil(Math.max(...rewards) * luck) });
    }
    if (!this.isOpen('harbour')) return;
    const purses = game.CATCHES.filter(({ isOnce }) => !isOnce).map(({ change }) => change?.gold ?? 0);
    stock.apply({ gold: Math.floor(game.WORMS_PER_DAY * luck) * Math.max(...purses) });
    if (buys) this.goShopping();
  }

  playDay({ visits = true, buys = true } = {}) {
    const wanted = this.audience.countOf(this.day);
    while (this.decisions < wanted) this.answerOne();
    this.receiveLateGifts();
    if (visits) this.visitPlaces({ buys });
    this.sleep();
  }

  // Exactly what the browser would send, also through JSON.
  save() {
    const { game, day, decisions, morning, stock, audience, queue, fleet } = this;
    const paid = { kitchen: 0, forest: 0, inn: 0 };
    const kingdom = {
      version: game.SAVE_VERSION, savedAt: this.now, day, decisions, morning, stock: stock.amounts(), ...game.packAudience(audience, queue), fleet: fleet.pack(), paid, known: [], shown: [],
    };
    const text = JSON.stringify(kingdom);
    return JSON.parse(text);
  }
}
