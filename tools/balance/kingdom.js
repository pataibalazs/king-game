// Plays one kingdom day by day without drawing anything. Who comes, what they change and what they remember is decided by
// the game's own Audience and StockBar; only the order of the steps is written here again, see answer() and startDay() in
// src/game.js and sendFirstAway() in src/visitors.js. validate.js proves that both play the same kingdom.
const { GOODS, fullChange } = require('./requests.js');
const { VALUES, canPay } = require('./players.js');
const { PlacesIncome } = require('./places-income.js');
const { hasRealm, withUsefulPieces, possibleAnswers, judgeInRealm } = require('./realm.js');

const FELT_SHARE = 0.1; // a price is felt when it takes at least so much of what the king has of that good
const MORNING_GIFTS = ['gold', 'bread', 'wood', 'people'];
// The nearest whole number; a half goes up for prices and for gains alike.
function toWhole(amount) {
  const size = Math.round(Math.abs(amount));
  return amount < 0 ? -size : size;
}

const ASKED_FOR = { gold: 'bread', bread: 'gold', wood: 'bread', people: 'wood' }; // what a visitor asks for, by what he brings
const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

class Kingdom {
  // rules: what a difficulty option changes, see options.js. Without rules it is the game as it is now.
  constructor(game, { player, places = 'off', rules = {} }) {
    this.game = game;
    this.player = player;
    this.rules = rules;
    this.stock = new game.StockBar(game.silent);
    if (rules.start) this.stock.set(rules.start);
    this.audience = new game.Audience();
    this.places = new PlacesIncome(game, places, this.audience.storybook);
    this.idsByName = new Map();
    this.audience.guestBook.guests.forEach(({ id, name }) => this.idsByName.set(name, id));
    this.queue = [];
    this.leaving = null;
    game.QUEUE_PLACES.forEach(() => this.addVisitor());
    this.day = 1;
    this.givers = []; // whose lasting effect brings a gift every morning: { id, key }
    this.onDecision = null;
    this.onGift = null;
  }

  addVisitor() {
    const inHall = this.leaving ? [...this.queue, this.leaving] : this.queue;
    const present = inHall.map(({ name }) => name);
    const request = this.audience.next(present);
    this.queue.push(request);
  }

  // villager | funny | trade | lasting, "other" for people of the stories and for games without roles
  roleOf(id) {
    const { GUEST_ROLES: roles = {} } = this.game;
    return roles[id] || 'other';
  }

  characterIdOf(request) {
    const { id, name } = request;
    if (id === 'villager') {
      const [, job] = name.split(' the ');
      return `villager-${slugOf(job)}`;
    }
    return this.idsByName.get(name) || slugOf(name);
  }

  playDay() {
    const wanted = this.audience.countOf(this.day);
    for (let decisions = 1; decisions <= wanted; decisions += 1) this.decide(decisions);
    this.receiveLateGifts();
    this.payUpkeep();
    this.places.playDay(this.day, wanted, this.stock);
    this.audience.storybook.takeNews();
  }

  decide(decisions) {
    const { stock, audience, rules } = this;
    if (hasRealm(this.game)) {
      this.decideInRealm(decisions);
      return;
    }
    const request = this.queue[0];
    const id = this.characterIdOf(request);
    const before = stock.amounts();
    const change = this.changeOf(request.change, before);
    const refusal = fullChange(request.changeIfRefused);
    const isPayable = canPay(change, before);
    const role = this.roleOf(id);
    const wantsYes = this.player.answer(change, refusal, before, this.game.random, { request, role });
    const accepted = wantsYes && (isPayable || !rules.mustPay);
    const chosen = accepted ? change : refusal;
    const isWhole = GOODS.every((key) => Number.isInteger(chosen[key]));
    if (!isWhole) throw new Error(`${id} changes the stock by a fraction: ${JSON.stringify(chosen)}`);
    const differences = stock.apply(chosen);
    audience.record(request, this.day, accepted, decisions);
    const isLasting = accepted && audience.guestBook.guests.has(request.id) && MORNING_GIFTS.includes(request.effect);
    if (isLasting) this.givers.push({ id, key: request.effect });
    const kindOfChoice = this.judge(change, refusal, before, isPayable);
    this.onDecision?.({ day: this.day, id, role, request, change, refusal, accepted, before, differences, kindOfChoice });
    this.sendAway(request);
  }

  sendAway(request) {
    this.queue.shift();
    this.leaving = request;
    this.addVisitor();
  }

  // The game with debts and happiness: a yes can be blocked, and the tax collector sometimes leaves no choice. The same steps
  // as startAsking() and answer() in game.js.
  decideInRealm(decisions) {
    const { stock, audience, game } = this;
    const before = stock.amounts();
    const asked = audience.readyRequest ? audience.readyRequest(this.queue[0], this.day, before) : game.readyRequest(this.queue[0], this.day, before);
    const request = withUsefulPieces(game, asked, before);
    const { id } = request;
    const role = audience.roleOf(id);
    const change = fullChange(request.change);
    const refusal = fullChange(request.changeIfRefused);
    const { canAccept, canRefuse } = possibleAnswers(game, request, before);
    const mood = game.moodOf(before);
    const wantsYes = this.player.answer(change, refusal, before, game.random, { request, role, mood });
    const accepted = canRefuse ? wantsYes && canAccept : true;
    const chosen = game.changeOfAnswer(request, accepted, role, before);
    const { differences, later } = this.applyAnswer(request, accepted, chosen);
    audience.record(request, this.day, accepted, decisions);
    const isLasting = accepted && audience.guestBook.guests.has(id) && MORNING_GIFTS.includes(request.effect);
    if (isLasting) this.givers.push({ id, key: request.effect });
    const kindOfChoice = judgeInRealm({ change, request, role, before, canAccept, canRefuse });
    this.onDecision?.({ day: this.day, id, role: role ?? 'realm', request, change, refusal, accepted, before, differences, later, kindOfChoice, mood });
    this.sendAway(request);
  }

  // A yes can bring a part of it later. Older games know nothing of that.
  applyAnswer(request, accepted, change) {
    const { stock, audience, game } = this;
    if (!game.partsOfAnswer) return { differences: stock.apply(change), later: null };
    const { now, later } = game.partsOfAnswer(request, accepted, change);
    audience.effects.begin(request.id, later);
    if (accepted && audience.begin) audience.begin(request, this.day); // luck and the wedding, in games that have them
    const differences = stock.apply(now);
    return { differences, later };
  }

  // What guests bring in the evening, as in receiveLateGifts() of game.js.
  receiveLateGifts() {
    const { stock, audience, day } = this;
    if (!audience.endDay) return;
    const amounts = stock.amounts();
    const afterGifts = audience.endDay(day, amounts);
    stock.changeTo(afterGifts);
  }

  // Debts and unrest bring their own visitors, as in inviteForTomorrow() of game.js.
  inviteForTomorrow() {
    const { audience, game, stock } = this;
    const tomorrow = this.day + 1;
    const evening = stock.amounts();
    const chance = game.random();
    const becauseOfState = game.realmVisitorsAfter(evening, chance);
    const aboutMissions = audience.visitorsAboutMissions?.() ?? []; // only in games with missions that never end
    const visitors = [...becauseOfState, ...aboutMissions];
    const guestCount = audience.countOf(tomorrow);
    const ofTomorrow = this.queue.slice(0, guestCount);
    const later = this.queue.slice(guestCount);
    const coming = audience.makeRoomFor(visitors, ofTomorrow, tomorrow);
    this.queue = [...coming, ...later];
  }

  // Not in the game today: what an option makes of the numbers of a visitor.
  changeOf(change, amounts) {
    const { rules } = this;
    const full = fullChange(change);
    if (rules.askBack) this.askSomethingBack(full);
    GOODS.forEach((key) => {
      const amount = full[key];
      const gainShare = rules.gainShare?.[key];
      if (amount > 0 && gainShare) full[key] = Math.max(1, toWhole(amount * gainShare));
      if (amount < 0 && rules.pricePerLevel) full[key] = this.priceFor(key, amount, amounts[key]);
    });
    return full;
  }

  // Whoever only brings something asks for a part of its worth in another good. A very small present stays free.
  askSomethingBack(full) {
    const hasPrice = GOODS.some((key) => full[key] < 0);
    const gained = GOODS.filter((key) => full[key] > 0);
    if (hasPrice || gained.length === 0) return;
    const worth = gained.reduce((sum, key) => sum + full[key] * VALUES[key], 0);
    const price = Math.floor(worth * this.rules.askBack);
    if (price === 0) return;
    const asked = ASKED_FOR[gained[0]];
    full[asked] = -price;
  }

  // Visitors ask more from a king whose hall looks richer.
  priceFor(key, amount, owned) {
    const level = this.game.levelOf(key, owned);
    const factor = 1 + this.rules.pricePerLevel * level;
    return toWhole(amount * factor);
  }

  // free: a yes costs nothing. cannot: the price is higher than what the king has. small: the price is hardly felt.
  // dilemma: the price is felt, or a no takes something away.
  judge(change, refusal, before, isPayable) {
    const costs = GOODS.filter((key) => change[key] < 0);
    const isNoDangerous = GOODS.some((key) => refusal[key] < 0);
    if (isNoDangerous) return 'dilemma';
    if (costs.length === 0) return 'free';
    if (!isPayable) return 'cannot';
    const isFelt = costs.some((key) => -change[key] >= before[key] * FELT_SHARE);
    return isFelt ? 'dilemma' : 'small';
  }

  // Not in the game today: every evening the people eat, and whoever finds no bread moves away.
  payUpkeep() {
    const { upkeep } = this.rules;
    if (!upkeep) return;
    const amounts = this.stock.amounts();
    const eaten = Math.floor(amounts.people / upkeep.peoplePerLoaf);
    const missing = Math.max(0, eaten - amounts.bread);
    this.stock.apply({ bread: -eaten });
    if (missing > 0) this.stock.apply({ people: -missing });
  }

  startNextDay() {
    const { game, stock, audience } = this;
    if (hasRealm(game)) {
      this.inviteForTomorrow();
      const evening = stock.amounts();
      const morning = game.amountsOfMorning(evening, audience.morningGifts);
      stock.changeTo(morning);
    } else stock.apply(audience.morningGifts);
    this.day += 1;
    this.givers.forEach(({ id, key }) => this.onGift?.({ day: this.day, id, key }));
  }
}

module.exports = { Kingdom, FELT_SHARE, VALUES, slugOf };
