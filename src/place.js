// What all the places outside the throne room share: a still background, walkers, a note with the rules and a tally.
// A place has a page part (root) for its buttons, and draws on the same canvas as the hall, in the same squares.
const SOUND_AHEAD = 0.2; // a sound that is ordered so much earlier is heard exactly in its moment, see playBuffer in sound.js
const PLACE_HEIGHT = VIEW.height + CEILING_HEIGHT;

// A still picture as large as the whole canvas, in room squares, so y goes from -CEILING_HEIGHT to VIEW.height.
// It gets the tint of the hall or the paler one of the view outside, so people and things stand out in front of it.
function buildScene(draw, isOutside = false, share = TINT.view) {
  const layer = new PixelLayer(VIEW.width, PLACE_HEIGHT);
  layer.context.translate(0, CEILING_HEIGHT);
  draw(layer);
  layer.context.setTransform(1, 0, 0, 1, 0, 0);
  if (isOutside) tintLayer(layer, share);
  else tintHall(layer);
  return layer;
}

// Something small with an outline of its own.
function outlinedThing(width, height, draw) {
  const layer = new PixelLayer(width, height);
  layer.outlined(draw);
  return layer;
}

const isMouthOpen = (time) => Math.floor(time / 0.13) % 2 === 0; // of somebody who talks, as in the hall

const countOf = (count, thing) => `${count} ${thing}${count === 1 ? '' : 's'}`;

// Somebody who runs or swings something: the feet stay, the body goes to the side, and the head even further.
function stampLeaning(painter, sprite, x, y, { lean = 0, lift = 0, sink = 0, headDrop = 0 } = {}) {
  const left = x - SPRITE.footX;
  const top = y - SPRITE.footY - lift;
  painter.stamp(sprite.legs, left, top);
  painter.stamp(sprite.body, left + lean, top + sink);
  painter.stamp(sprite.head, left + lean * 1.4, top + sink + headDrop);
}

// Somebody who walks up and down in a place. They move like the visitors in the hall, but nobody hears their steps.
class Walker extends Visitor {
  constructor(look, x, y) {
    super({ look }, x, y);
    this.flipped = false;
  }

  listenToSteps() {}
}

class Place {
  constructor(name, { game, stockBar, goods, painter }) {
    this.name = name;
    this.game = game;
    this.stockBar = stockBar;
    this.goods = goods;
    this.painter = painter;
    this.time = 0;
    this.sparks = [];
    this.root = document.createElement('section');
    this.root.className = `place place-${name}`;
    this.root.setAttribute('aria-label', PLACES[name].title);
  }

  enter() {}
  leave() {}
  tap() {}
  press() {}
  point() {}

  add(tag, className, text = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    this.root.append(element);
    return element;
  }

  // Gains and prices go through the counters on the left edge, like everything in the hall.
  move(changes, spot) {
    const differences = this.stockBar.apply(changes);
    this.goods.carry(differences, spot);
    return differences;
  }

  // A short text that rises and fades. The place is in room squares.
  showGain(x, y, text, kind = '') {
    const element = this.add('span', `gain ${kind}`, text);
    this.put(element, x, y);
    ['animationend', 'animationcancel'].forEach((end) => element.addEventListener(end, () => element.remove())); // cancelled when the king leaves
    if (wantsLessMotion.matches) setTimeout(() => element.remove(), 900);
  }

  put(element, x, y) {
    element.style.left = `${(x / VIEW.width) * 100}%`;
    element.style.top = `${((y + CEILING_HEIGHT) / PLACE_HEIGHT) * 100}%`;
  }

  // Small squares that fly apart and fall: chips, crumbs, drops. "push" sends them to one side.
  scatter(x, y, ramp, count, power = 1, push = 0) {
    if (wantsLessMotion.matches) return;
    for (let i = 0; i < count; i += 1) {
      this.sparks.push({
        x, y, speedX: randomBetween(-26, 26) * power + push, speedY: randomBetween(-52, -14) * power, color: ramp[2 + (i % 3)], size: i % 3 ? 1 : 2, left: randomBetween(0.35, 0.7),
      });
    }
  }

  // Dust, smoke and steam: squares that rise slowly and get smaller.
  puff(x, y, color, count, { spread = 14, rise = 9, size = 3, seconds = 0.8 } = {}) {
    if (wantsLessMotion.matches) return;
    for (let i = 0; i < count; i += 1) {
      const left = seconds * randomBetween(0.6, 1.1);
      const fullSize = Math.max(1, size - (i % 3));
      this.sparks.push({ x: x + randomBetween(-1, 1), y, speedX: randomBetween(-spread, spread), speedY: -rise * randomBetween(0.5, 1.4), color, fullSize, size: fullSize, left, life: left });
    }
  }

  updateSparks(delta) {
    this.sparks.forEach((spark) => {
      spark.left -= delta;
      if (spark.life) {
        spark.size = Math.ceil(spark.fullSize * (spark.left / spark.life));
        spark.speedX *= 1 - 2.2 * delta;
      } else spark.speedY += 130 * delta;
      spark.x += spark.speedX * delta;
      spark.y += spark.speedY * delta;
    });
    this.sparks = this.sparks.filter(({ left }) => left > 0);
  }

  drawSparks() {
    this.sparks.forEach(({ x, y, size, color }) => this.painter.rect(x, y, size, size, color));
  }

  update(delta) {
    this.time += delta;
    this.updateSparks(delta);
  }
}

// ---- a place with a short game: a note with the rules, a round, and a reward. Only the first round of an evening pays, see
// ROUND_PAYS in economy.js; the others are for fun and for the king's promises.
const NOTE_DELAY = 0.2; // seconds: first the place can be seen, then the note opens
const PAY_WORDS = { 1: '', 0: ' Today\'s reward is yours already, so this round is just for fun.' };
const NEXT_WORDS = { 0: 'Only for fun now: more tomorrow!' };
const NOTE_READ = 1; // seconds before the space key closes the note, for those who still swing the axe
const CALLER_SPOTS = { kitchen: { x: 50, y: 102 }, forest: { x: 34, y: 105 } }; // where somebody stands who has come with a question
const CALLER_DOOR = -14; // the side by which he leaves
const PAY_NAMES = { happiness: 'happy faces' };

class GamePlace extends Place {
  constructor(name, tools, { rules, startLabel, key, spot, share = 1 }) {
    super(name, tools);
    this.rules = rules;
    this.startLabel = startLabel;
    this.rewardKey = key; // bread | wood | people
    this.rewardSpot = spot;
    this.share = share; // how much of the points the kingdom gets
    this.isPlaying = false;
    this.paidOn = 0; // the last day with a reward
    this.best = 0; // points of the best round since the page was opened
    this.round = {}; // what is not as usual tonight, see court/matters.js
    this.matter = null; // the note while somebody asks something, see there
    this.caller = null; // somebody who has come for it
    this.pace = 1; // how fast the time of the round goes, see paced()
    this.paidAt = null; // when the last round was paid
    this.tally = this.add('p', 'tally');
    this.tally.hidden = true;
    this.buildNote();
  }

  buildNote() {
    const note = this.add('section', 'panel note');
    note.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p>';
    note.querySelector('.name-text').textContent = PLACES[this.name].title;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer accept';
    button.innerHTML = '<span class="face"></span>';
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      this.start();
    });
    note.append(button);
    this.note = note;
    this.noteWords = note.querySelector('.words');
    this.startButton = button;
  }

  // Which part of the usual reward the next round brings, from 1 to 0.
  get pay() {
    return this.game.audience.household.payOn(this.game.day, this.name, this.paidOn);
  }

  enter() {
    this.isPlaying = false;
    this.paidAt = null;
    this.sparks = [];
    this.tally.hidden = true;
    this.caller = null;
    this.setRound({});
    if (kingdom.part('place-matters')?.tell(this)) return;
    const tool = this.pay > 0 && this.game.outcome.toolIn(this.name);
    this.showNote(tool ? `${this.rules} ${tool} waits for you: this round counts double!` : this.rules + PAY_WORDS[this.pay], this.startLabel);
  }

  leave() {
    this.note.classList.remove('is-open');
  }

  showNote(words, label) {
    this.matter?.close();
    this.noteWords.textContent = words;
    this.startButton.firstElementChild.textContent = label;
    this.openNote();
  }

  openNote() {
    this.note.getBoundingClientRect(); // closed first, so that it opens with its motion in a place that was hidden
    this.note.classList.add('is-open');
    this.noteTime = this.time;
    sound.play('panel', { volume: 0.4, delay: NOTE_DELAY });
  }

  press(key) {
    if (key === ' ' && !this.isPlaying && this.time > this.noteTime + NOTE_READ) this.start();
  }

  // ---- the matter of the evening
  setRound(round) {
    this.round = round;
  }

  // What the king has said about tonight, or the usual number. The simulators play without any king.
  ruled(name, usual) {
    return this.round?.[name] ?? usual;
  }

  // A round that is won or lost: there is only one try, and less than what was agreed is nothing.
  get isBet() {
    return this.ruled('goal', 0) > 0 || this.ruled('turns', 0) > 0;
  }

  // Somebody else than the one who always works here. Returns the one who will speak.
  callIn(look) {
    const { x, y } = CALLER_SPOTS[this.name];
    this.caller = new Walker(look, x, y);
    return this.caller;
  }

  sendCallerAway() {
    const { caller } = this;
    if (!caller) return;
    if (wantsLessMotion.matches) this.caller = null;
    else caller.walk([{ x: CALLER_DOOR, y: caller.y }], { onArrive: () => { this.caller = null; } });
  }

  drawCaller() {
    this.caller?.draw(this.painter, { bread: 1 });
  }

  update(delta) {
    super.update(delta);
    this.caller?.update(delta);
    this.matter?.update(delta);
  }

  // ---- the round
  start() {
    if (this.isPlaying || this.matter?.isOpen) return;
    this.matter?.begin();
    document.activeElement?.blur(); // or the space key would press the button that was used last
    this.note.classList.remove('is-open');
    this.isPlaying = true;
    this.pace = 1;
    this.paidAt = null;
    this.tally.hidden = false;
    sound.play('whistle', { volume: 0.4 });
    this.begin();
  }

  // The time of a round stops while the map or the seats are open, and then gets going softly.
  paced(delta) {
    const isHeld = this.isPlaying && document.querySelector('dialog[open]');
    this.pace = isHeld ? 0 : Math.min(1, this.pace + delta * 1.4);
    return delta * this.pace;
  }

  // The tally jumps when its number changes for a good or a bad reason.
  setTally(text, change = 0) {
    this.tally.textContent = this.pay === 0 ? `For fun: ${text}` : text;
    if (change === 0 || wantsLessMotion.matches) return;
    this.tally.animate([{ transform: `translateX(-50%) scale(${change > 0 ? 1.14 : 0.9})` }, { transform: 'translateX(-50%)' }], { duration: 260, easing: SPRING });
  }

  // What lies in the basket or on the cart: it leaves one by one together with the goods that fly to the counter.
  stillThere(count) {
    if (this.paidAt === null) return count;
    return clamp(count - Math.floor((this.time - this.paidAt - FIRST_TOKEN) / TOKEN_GAP) - 1, 0, count);
  }

  // For the words at the end of a round.
  recordWords(points) {
    const isRecord = this.best > 0 && points > this.best;
    this.best = Math.max(this.best, points);
    return isRecord ? ' That is your best round so far!' : '';
  }

  // The rewards are written for a hamlet and grow with the kingdom, like the answers in the hall. The king can also have
  // agreed on something else than usual: a part of it, another good, or what the winner of a bet gets.
  payFor(amount, isDoubled) {
    const { times = 1, good = this.rewardKey } = this.ruled('pays', {});
    const prize = this.ruled('wins', null);
    if (prize) return { [prize.good]: prize.amount * (isDoubled ? 2 : 1) };
    const paid = Math.max(1, Math.round(amount * times));
    return { [good]: good === 'mood' ? paid : grown(good, paid, court.size) };
  }

  // Ends the round. "words" say how it went. A round without any points does not count, except when it was a bet.
  finish(points, words) {
    this.isPlaying = false;
    const { pay, game } = this;
    const { amount: full, helpers } = points > 0 && pay > 0 ? bonuses.apply(this.name, points * this.share * pay) : { amount: 0, helpers: [] };
    // One golden tool is enough for a round: the one from the market has doubled the reward already, a present waits for the next time.
    const hasMarketTool = [MARKET_THINGS.axe, MARKET_THINGS.pin].some(({ title }) => helpers.includes(title));
    const counted = Math.min(ROUND_MOST[this.rewardKey] * (hasMarketTool ? 2 : 1), Math.ceil(full));
    const isPresentUsed = counted > 0 && !hasMarketTool && game.outcome.useTool(this.name);
    const isDoubled = hasMarketTool || isPresentUsed;
    const amount = isPresentUsed ? counted * 2 : counted;
    sound.play(points > 0 ? 'win' : 'refuse', { volume: 0.4 });
    let reward = pay === 0 ? 'It was just for fun: the next reward comes tomorrow.' : "Today's reward is still waiting. Try again!";
    if (amount > 0) {
      game.audience.household.countRound(game.day, this.name, this.paidOn);
      this.paidOn = game.day;
      this.paidAt = this.time;
      const [{ key, difference } = { key: this.rewardKey, difference: 0 }] = this.move(this.payFor(amount, isDoubled), this.rewardSpot);
      const from = this.isBet ? 'You have won:' : this.share < 1 ? "The kingdom's share is" : 'The kingdom gets';
      reward = `${from} ${difference} ${PAY_NAMES[key] ?? key}${isDoubled ? ', twice as much as usual' : ''}. ${NEXT_WORDS[this.pay]}`;
    } else if (this.isBet && pay > 0) {
      game.audience.household.countRound(game.day, this.name, this.paidOn);
      this.paidOn = game.day;
      reward = 'One try was agreed, so that is all for today.';
    }
    this.showNote(`${words} ${reward}`, this.pay === 0 ? 'Play for fun' : 'Play again');
  }
}
