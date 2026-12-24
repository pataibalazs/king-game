// Fishing from the quay of the harbour: the throw, the waiting with its small surprises, the bite, the fight with the big
// ones, and the way of every catch out of the water and home. What can be caught is in catches.js.
const FISHER = { x: 47, y: 81 };
const FLOAT = { x: 31, y: 64 };
const FISH_BUCKET = { x: 34, y: 86 };
const BITE = { throwAt: 0.2, cast: 0.46, wait: [1.6, 4.2], open: 0.95, quick: 0.4 }; // seconds
const EASY_CASTS = 2; // so many throws without a surprise, the king has to learn how it goes
const NIBBLE = { chance: 0.22, at: [0.7, 1.2], seconds: 0.7, wait: [1.2, 2.8] }; // something small only tickles the worm
const DUCK = { chance: 0.16, at: 0.5, swims: 1.3, stays: 3.4, flies: 1.1, wait: [0.9, 2] }; // it takes a rest on the float
const FIGHT = { beat: 0.36, tap: 0.2, calm: 0.8 }; // seconds between two splashes, how much a tap helps, all of it without motion
const NOTE_SECONDS = 5; // how long the card talks about the last catch
const LETTER_SECONDS = 10;
const HELD = 27; // squares from the fisher's feet to what he holds up
const ROD_POSES = { // from the hand to the tip, compared with the fisher's feet
  rest: [[-6, -10], [-14, -28]],
  back: [[-6, -10], [-1, -27], [6, -33]],
  bent: [[-6, -10], [-11, -24], [-16, -27], [-18, -23]],
  deep: [[-6, -10], [-10, -21], [-16, -22], [-20, -15]],
};
const SPLASH = ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'];
const WATER_SHADOW = { flip: [8, 3], drip: [8, 3], heave: [12, 4], fight: [15, 5], wonder: [21, 6] }; // how large the dark thing under the float is, a hint for quick hands
const SHADOW_WAY = { x: 15, y: 27, least: 25 }; // squares: from how far away it comes, and the house on the left of the water
const SHADOW_COLOR = '#1d1230';
const RAYS = { size: 91, turns: 4, count: 9 };

// Where everything goes after it was held up: seconds, and the place at a share of that time. It starts over the fisher.
const flyTo = (from, to, share, height) => ({ x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share ** 2 - arch(share) * height });
const CRAB_WAY = { land: { x: 57, y: 82 }, edge: { x: 80, y: 74 }, sea: { x: 85, y: 78 } };
const WAYS_HOME = {
  bucket: { seconds: 0.36, spotAt: (from, share) => flyTo(from, { x: FISH_BUCKET.x, y: FISH_BUCKET.y - 9 }, share, 7) },
  sea: { seconds: 0.45, spotAt: (from, share) => flyTo(from, { x: FLOAT.x - 2, y: FLOAT.y + 5 }, share, 7) },
  leap: { seconds: 0.8, spotAt: (from, share) => flyTo(from, { x: FLOAT.x - 2, y: FLOAT.y + 9 }, share, 20) },
  head: { seconds: 8, spotAt: (from, share) => flyTo(from, { x: FISHER.x, y: FISHER.y - 19 }, Math.min(1, share * 40), 0) },
  glide: { seconds: 3.4, spotAt: (from, share) => ({ x: from.x + share * 18 + Math.sin(share * 14) * 5, y: from.y + share * 38 }) },
  walk: { seconds: 0.4, spotAt: (from, share) => flyTo(from, { x: 60, y: 76 }, share, 6) },
  sky: { seconds: 1.5, spotAt: (from, share) => ({ x: from.x + share * share * 34, y: from.y - share * share * 78 }) },
  quay: {
    seconds: 3.2,
    spotAt(from, share) {
      if (share < 0.12) return flyTo(from, CRAB_WAY.land, share / 0.12, 5);
      const walk = shareOf(share, 0.12, 0.76);
      if (share < 0.88) return flyTo(CRAB_WAY.land, CRAB_WAY.edge, walk, Math.abs(Math.sin(walk * 34)) * 1.2);
      return flyTo(CRAB_WAY.edge, CRAB_WAY.sea, shareOf(share, 0.88, 0.12), 7);
    },
  },
};

function drawRod(points, ramp) {
  return outlinedThing(48, 48, (part) => points.slice(1).forEach(([x, y], i) => part.line(28 + points[i][0], 44 + points[i][1], 28 + x, 44 + y, ramp[i === points.length - 2 ? 4 : 3])));
}

// Something dark under the water, as every fish looks from above. It swims to the left, and "wag" is 0 or 1 for its tail.
function drawFishShadow(long, high, wag) {
  const layer = new PixelLayer(long + 4, high + 4);
  for (let x = 0; x < long; x += 1) {
    const thick = Math.max(1, Math.round(high * Math.sqrt(1 - ((x + 0.5) / long * 2 - 1) ** 2)));
    layer.rect(x, 2 + Math.floor((high - thick) / 2), 1, thick, SHADOW_COLOR);
  }
  const middle = 1 + Math.floor(high / 2) + wag;
  layer.rect(long, middle, 1, 2, SHADOW_COLOR);
  layer.rect(long + 1, middle - 1, 2, high > 4 ? 4 : 3, SHADOW_COLOR);
  return layer;
}

// Light behind something very seldom, a wheel of rays that thin out square by square.
function drawRays(turn) {
  const layer = new PixelLayer(RAYS.size, RAYS.size);
  const middle = (RAYS.size - 1) / 2;
  for (let y = 0; y < RAYS.size; y += 1) {
    for (let x = 0; x < RAYS.size; x += 1) {
      const far = Math.hypot(x - middle, y - middle) / middle;
      const angle = Math.atan2(y - middle, x - middle) / (Math.PI * 2) + 1 + turn / RAYS.turns / RAYS.count;
      if ((angle * RAYS.count) % 1 < 0.5 && far < 1 && (1 - far) * 1.2 > ditherAt(x, y) + 0.5) layer.dot(x, y, 'rgba(255, 241, 142, 0.8)');
    }
  }
  return layer;
}

class Fishing {
  constructor(place) {
    this.place = place;
    this.fleet = place.fleet;
    this.pictures = Object.fromEntries(CATCHES.map(({ id }) => [id, drawCatchPicture(id)]));
    const rodsOf = (ramp) => Object.fromEntries(Object.entries(ROD_POSES).map(([name, points]) => [name, drawRod(points, ramp)]));
    this.rods = { wooden: rodsOf(PALETTE.wood), golden: rodsOf(PALETTE.gold) };
    this.duckPicture = drawFloatDuck();
    this.rays = null; // made when they are needed for the first time, like the shadows
    this.shadows = {};
    this.casts = 0; // since the page was opened
    this.isLucky = false; // a letter has promised something seldom
    this.reset();
  }

  reset() {
    this.state = 'rest'; // rest, cast, wait, bite, fight, show
    this.time = 0;
    this.prize = null;
    this.leaving = []; // catches on their way home: { entry, time, from }
    this.fishInBucket = 0;
    this.note = null; // what the card says about the last catch: { text, left }
  }

  goTo(state) {
    this.state = state;
    this.time = 0;
  }

  splash(spot, count, power) {
    this.place.scatter(spot.x, spot.y, SPLASH, count, power);
  }

  // Over the float.
  callOut(text, isBad = true) {
    this.place.showGain(FLOAT.x + 8, FLOAT.y - 14, text, isBad ? 'is-name is-bad' : 'is-name');
  }

  // ---- what a tap or the space key does
  use() {
    const actions = { rest: () => this.cast(), wait: () => this.pullEarly(), bite: () => this.pull(), fight: () => this.pullHarder() };
    actions[this.state]?.();
  }

  cast() {
    const { fleet, place } = this;
    if (fleet.worms === 0) {
      place.showGain(FISHER.x, FISHER.y - 34, 'No worms left!', 'is-name');
      sound.play('refuse', { volume: 0.2 });
      return;
    }
    fleet.worms -= 1;
    fleet.isHookOut = true;
    this.casts += 1;
    this.note = null;
    this.leaving = this.leaving.filter(({ entry }) => entry.end !== 'head'); // the wig goes to the king now
    this.luck = Math.random();
    this.prize = this.lotFor(true); // only the shadow shows it for now
    place.closeLetter();
    this.goTo('cast');
    sound.play('cast', { volume: 0.45, delay: BITE.throwAt });
  }

  // What the king has promised to somebody comes more often.
  lotFor(isQuick) {
    const wanted = this.place.game.audience.errands.running.map(({ id }) => ERRANDS[id].goal.deed);
    return drawLot(this.luck, { isQuick, caught: this.fleet.caught, wanted, isLucky: this.isLucky });
  }

  startWaiting() {
    this.goTo('wait');
    this.isHeard = false;
    this.nibble = null;
    this.duck = null;
    this.until = randomBetween(...BITE.wait);
    if (this.casts <= EASY_CASTS) return;
    const dice = Math.random();
    if (dice < NIBBLE.chance) {
      this.nibble = randomBetween(...NIBBLE.at);
      this.until = this.nibble + NIBBLE.seconds + randomBetween(...NIBBLE.wait);
    } else if (dice < NIBBLE.chance + DUCK.chance) this.letDuckCome();
  }

  letDuckCome() {
    this.duck = { from: DUCK.at, leaves: DUCK.at + DUCK.stays, isHeard: false };
    this.until = this.duck.leaves + randomBetween(...DUCK.wait);
  }

  get isTickled() {
    return this.state === 'wait' && this.nibble !== null && this.time >= this.nibble && this.time < this.nibble + NIBBLE.seconds;
  }

  get hasDuck() {
    return this.state === 'wait' && Boolean(this.duck) && this.time >= this.duck.from && this.time < this.duck.leaves;
  }

  // Too early, but a duck and a nibble leave the worm alone.
  pullEarly() {
    if (this.hasDuck) {
      this.duck.leaves = this.time;
      this.until = this.time + randomBetween(...DUCK.wait);
      this.callOut('Quack!', false);
      sound.play('duck-sad', { volume: 0.4 });
      return;
    }
    if (this.isTickled) {
      this.fleet.worms += 1;
      this.callOut('Only a nibble!', false);
      sound.play('hop', { volume: 0.25 });
    } else {
      this.callOut('Too early!');
      sound.play('refuse', { volume: 0.25 });
      this.place.fisher.feel('sad');
    }
    this.giveUp();
  }

  giveUp() {
    this.fleet.isHookOut = false;
    this.goTo('rest');
  }

  // Quick hands get the better things, and never a boot.
  pull() {
    const isQuick = this.time < BITE.quick;
    this.prize = this.lotFor(isQuick);
    this.isLucky = false;
    if (isQuick) this.place.showGain(FISHER.x + 24, FISHER.y - 20, 'Quick!', 'is-name');
    this.splash(FLOAT, 14, 0.9);
    const { fight } = CATCH_WAYS[this.prize.way];
    if (fight === 0) {
      this.land();
      return;
    }
    this.goTo('fight');
    this.fightSeconds = wantsLessMotion.matches ? FIGHT.calm : fight;
    this.place.showGain(FISHER.x + 6, FISHER.y - 40, 'Hold on!', 'is-name');
    sound.play('row', { volume: 0.4 });
    if (this.prize.way === 'wonder') sound.play('shimmer', { volume: 0.2, tone: -5 });
  }

  pullHarder() {
    this.time += FIGHT.tap;
    this.splash(FLOAT, 4, 0.6);
    sound.play('hop', { volume: 0.18, tone: (this.time / this.fightSeconds) * 7 });
  }

  // The catch belongs to the king from here on, whatever happens.
  keep() {
    const { fleet, place, prize } = this;
    const result = openCatch(prize, { amounts: place.stockBar.amounts(), letters: fleet.letters });
    fleet.isHookOut = false;
    const isNew = fleet.keepCatch(prize, result);
    if (result.luck) this.isLucky = true;
    deedsOf(prize).forEach((deed) => place.did(deed));
    place.saveSoon?.();
    if (result.change && !fleet.takesHome(prize, result.change)) return { ...result, isNew, change: undefined, note: 'It waved and swam home. Only for fun now!' };
    return { ...result, isNew };
  }

  land() {
    const { place, prize } = this;
    const { up } = CATCH_WAYS[prize.way];
    const { change, note, worms, letter, isNew } = this.keep();
    this.goTo('show');
    this.note = { text: note, left: NOTE_SECONDS };
    this.splash(FLOAT, prize.way === 'wonder' ? 26 : 12, 1);
    sound.play(prize.sound, { volume: 0.45, delay: up * 0.5 });
    if (change) place.move(change, { x: FISHER.x - this.pictures[prize.id].width / 2, y: this.heldAt.y });
    place.plan(up * 0.6, () => this.celebrate({ isNew, worms }));
    if (letter) place.openLetter(letter);
    document.getElementById('announcer').textContent = [prize.shout, note, letter].filter(Boolean).join(' ');
  }

  // The words around the catch, and the joy about it.
  celebrate({ isNew, worms }) {
    const { place, prize, heldAt } = this;
    const { height, width } = this.pictures[prize.id];
    const top = heldAt.y - height / 2 - 9;
    place.showGain(isPhoneUpright.matches ? 66 : FISHER.x + 6, top, prize.shout, `is-name is-long ${isSeldom(prize) ? 'is-seldom' : ''}`);
    if (isNew) {
      place.showGain(FISHER.x + width / 2 + 9, heldAt.y - 2, 'New!', 'is-new is-long');
      sound.play('pair', { volume: 0.35, delay: 0.25 });
    }
    if (worms > 0) place.showGain(FISHER.x - 20, FISHER.y - 16, `+${countOf(worms, 'worm')}`, 'is-name is-long');
    place.fisher.feel(prize.id === 'boot' && !isNew ? 'sad' : 'happy');
    if (!isSeldom(prize)) return;
    place.scatter(heldAt.x, heldAt.y, PALETTE.gold, 22, 1.4);
    if (prize.sound !== 'fanfare') sound.play('fanfare', { volume: 0.35 });
    if (prize.grade !== 'once') return;
    sound.play('cheer', { volume: 0.35, delay: 0.3 });
    place.cheer();
  }

  // After it was held up. What stays with the king vanishes in a small cloud.
  sendHome() {
    const { place, prize, heldAt } = this;
    this.goTo('rest');
    if (prize.end in WAYS_HOME && !wantsLessMotion.matches) this.leaving.push({ entry: prize, time: 0, from: heldAt });
    else {
      place.puff(heldAt.x, heldAt.y, PALETTE.plaster[4], 9, { spread: 30, rise: 6 });
      if (prize.isFish && prize.end === 'bucket') this.fishInBucket += 1;
    }
    this.givePresent();
  }

  // For the king who has found everything.
  givePresent() {
    const { fleet, place } = this;
    if (!fleet.hasFoundAll || fleet.hasGoldenRod) return;
    fleet.hasGoldenRod = true;
    fleet.worms += GOLDEN_ROD.worms;
    this.note = { text: 'This rod is for you!', left: NOTE_SECONDS * 2 };
    place.move(GOLDEN_ROD.change, { x: FISHER.x, y: FISHER.y - 20 });
    place.scatter(FISHER.x - 12, FISHER.y - 26, PALETTE.gold, 26, 1.4);
    place.showGain(isPhoneUpright.matches ? 66 : FISHER.x + 6, FISHER.y - 44, 'A golden rod for the king!', 'is-name is-long is-seldom');
    ['fanfare', 'cheer'].forEach((name, i) => sound.play(name, { volume: 0.4, delay: i * 0.4 }));
    place.cheer();
    place.saveSoon?.();
  }

  // The king goes while something is in the water: the worm comes back, and what was already pulled out is his.
  leave() {
    const { fleet, place } = this;
    if (this.state === 'fight') place.giveToKing(this.keep().change ?? {});
    else if (fleet.isHookOut) fleet.worms += 1;
    fleet.isHookOut = false;
    this.reset();
  }

  // ---- every frame
  update(delta) {
    if (document.querySelector('dialog[open]')) return; // nothing bites while the king looks at a window
    this.time += delta;
    this.updateLeaving(delta);
    if (this.note) this.note.left -= delta;
    if (this.note?.left <= 0) this.note = null;
    if (this.state === 'cast' && this.time > BITE.cast) {
      this.splash(FLOAT, 6, 0.5);
      this.startWaiting();
    } else if (this.state === 'wait') this.updateWaiting(delta);
    else if (this.state === 'bite' && this.time > BITE.open) {
      this.callOut('It got away!');
      this.place.fisher.feel('sad');
      this.giveUp();
    } else if (this.state === 'fight') this.updateFight(delta);
    else if (this.state === 'show' && this.time > CATCH_WAYS[this.prize.way].show) this.sendHome();
    if (this.state === 'show' && this.prize.way === 'drip' && Math.floor(this.time * 9) !== Math.floor((this.time - delta) * 9)) this.drip();
    this.place.fisher.x = FISHER.x + (this.state === 'fight' && !wantsLessMotion.matches ? Math.floor(this.time * 9) % 2 : 0); // he is pulled forwards and backwards
  }

  updateWaiting(delta) {
    const { time, until, duck } = this;
    const isNow = (moment) => time >= moment && time - delta < moment;
    if (this.nibble !== null && isNow(this.nibble)) {
      this.splash(FLOAT, 2, 0.4);
      sound.play('hop', { volume: 0.12, tone: 5 });
    }
    if (duck && isNow(duck.from + DUCK.swims)) {
      this.callOut('Quack!', false);
      this.splash(FLOAT, 5, 0.4);
      sound.play('duck-ask', { volume: 0.35 });
    }
    if (duck && isNow(duck.leaves)) this.splash(FLOAT, 7, 0.6);
    if (!this.isHeard && time > until - SOUND_AHEAD) {
      this.isHeard = true;
      sound.play('bite', { volume: 0.7, delay: until - time });
    }
    if (time <= until) return;
    this.goTo('bite');
    this.splash(FLOAT, 7, 0.6);
  }

  updateFight(delta) {
    const beat = Math.floor(this.time / FIGHT.beat);
    if (beat !== Math.floor((this.time - delta) / FIGHT.beat)) {
      this.splash({ x: this.pulledTo, y: FLOAT.y }, 9, 0.9);
      sound.play('row', { volume: 0.22, tone: beat });
    }
    if (this.time > this.fightSeconds) this.land();
  }

  drip() {
    const { x, y } = this.heldAt;
    this.place.puff(x + randomBetween(-5, 5), y + this.pictures[this.prize.id].height / 2, PALETTE.blue[4], 1, { spread: 2, rise: -26, size: 1, seconds: 0.5 });
  }

  updateLeaving(delta) {
    this.leaving.forEach((thing) => {
      thing.time += delta;
      if (thing.time >= WAYS_HOME[thing.entry.end].seconds) this.arriveHome(thing);
      else if (thing.entry.end === 'sky' && Math.random() < delta * 30) this.place.scatter(...Object.values(this.spotOfLeaving(thing)), PALETTE.gold, 2, 0.3);
    });
    this.leaving = this.leaving.filter(({ time, entry }) => time < WAYS_HOME[entry.end].seconds);
  }

  arriveHome({ entry: { id, end } }) {
    const { place } = this;
    if (end === 'bucket') {
      this.fishInBucket += 1;
      this.splash({ x: FISH_BUCKET.x, y: FISH_BUCKET.y - 9 }, 5, 0.4);
    }
    if (end === 'sea' || end === 'leap') this.splash(FLOAT, 10, 0.8);
    if (end === 'sea') sound.play('cast', { volume: 0.25, tone: -4 });
    if (end === 'quay') this.splash({ x: CRAB_WAY.sea.x, y: SEA.quay - 1 }, 6, 0.5);
    if (end === 'glide') place.puff(FISHER.x + 18, FISHER.y - 2, PALETTE.plaster[4], 7, { spread: 24, rise: 5 });
    if (end !== 'walk') return;
    place.puff(60, 84, PALETTE.wood[3], 9, { spread: 34, rise: 5 });
    place.welcomeOne(CATCH_PEOPLE[id], 60, 88);
  }

  spotOfLeaving({ entry: { end }, time, from }) {
    const { seconds, spotAt } = WAYS_HOME[end];
    return spotAt(from, time / seconds);
  }

  // ---- the card of the shop
  get card() {
    const { state, prize, note } = this;
    const { worms } = this.fleet;
    const pullNow = 'Pull when the float dips';
    const [title, detail] = {
      rest: ['Go fishing', note?.text ?? (worms === 0 ? 'New worms come at dawn' : this.fleet.isFishedOut ? 'Only for fun now' : pullNow)],
      cast: ['Wait for it...', pullNow],
      wait: ['Wait for it...', this.hasDuck ? 'Shh! A duck parks there' : pullNow],
      bite: ['Pull!', 'Now! Now! Now!'],
      fight: ['Hold on!', 'It is strong! Tap, tap, tap!'],
      show: [prize && GRADES[prize.grade].cheer, note?.text ?? ''],
    }[state];
    return { title, detail, picture: 'fish', canBuy: state !== 'rest' || worms > 0, isCalling: state === 'bite' || state === 'fight', price: countOf(worms, 'worm'), buy: () => this.use() };
  }

  // ---- drawing
  get heldAt() {
    return { x: FISHER.x, y: FISHER.y - HELD - this.pictures[this.prize.id].height / 2 };
  }

  // Where the line goes into the water while something strong pulls at it.
  get pulledTo() {
    return FLOAT.x + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 6.5) * 8);
  }

  // How much of the wonder can be seen: it begins in the fight and ends with the show.
  get wonder() {
    if (this.prize?.way !== 'wonder' || wantsLessMotion.matches) return 0;
    if (this.state === 'fight') return smooth(this.time / this.fightSeconds);
    return this.state === 'show' ? 1 - shareOf(this.time, CATCH_WAYS.wonder.show - 0.6, 0.6) : 0;
  }

  // Behind the quay: it gets dark over the sea, light comes out of the water, and something swims there.
  drawInWater() {
    const { painter } = this.place;
    const { wonder } = this;
    if (wonder > 0) {
      painter.faded(wonder * 0.6, () => painter.rect(0, -CEILING_HEIGHT, VIEW.width, SEA.quay + CEILING_HEIGHT, DUSK));
      const { x, y } = this.state === 'show' ? this.spotOfCatch : FLOAT;
      this.drawRayWheel(x, y, wonder);
    }
    this.drawShadow();
  }

  drawRayWheel(x, y, strength) {
    this.rays ??= Array.from({ length: RAYS.turns }, (_, turn) => drawRays(turn));
    const picture = this.rays[Math.floor(this.time * 7) % RAYS.turns];
    this.place.painter.faded(strength, () => this.place.painter.stamp(picture, x - RAYS.size / 2, y - RAYS.size / 2));
  }

  // Something dark comes nearer before it bites. The better the catch, the larger it is.
  drawShadow() {
    const { state, time, until, prize, place } = this;
    if (!['wait', 'bite', 'fight'].includes(state)) return;
    const near = state === 'wait' ? smooth(shareOf(time, until - 1.9, 1.6)) : 1;
    if (near === 0) return;
    const [long, high] = WATER_SHADOW[prize.way];
    const goal = state === 'fight' ? this.pulledTo : FLOAT.x;
    const x = Math.round(Math.max(SHADOW_WAY.least, goal - long / 2) + (1 - near) * SHADOW_WAY.x);
    const y = Math.round(FLOAT.y + 1 - high / 2 - (1 - near) * SHADOW_WAY.y + place.swell(5, 0.8));
    const pictures = (this.shadows[prize.way] ??= [0, 1].map((wag) => drawFishShadow(long, high, wag)));
    place.painter.faded(0.3 + near * 0.2, () => place.painter.stamp(pictures[Math.floor(place.time * 7) % 2], x, y - 2));
    if (isSeldom(prize)) this.drawGlints(x + long / 2, y, long, 6, 2);
  }

  // Small crosses that flash around something precious.
  drawGlints(x, y, width, height, count) {
    if (wantsLessMotion.matches) return;
    for (let i = 0; i < count; i += 1) {
      const beat = this.place.time * 1.8 + i / count;
      const size = Math.floor(arch(beat % 1) * 2.6);
      const spot = Math.floor(beat) + i * 7;
      if (size > 0) this.place.drawCross(Math.round(x + (noiseAt(spot, 1) - 0.5) * width), Math.round(y + (noiseAt(spot, 2) - 0.5) * height), size);
    }
  }

  get rodPose() {
    const { state, time } = this;
    if (state === 'cast' && time < BITE.throwAt) return 'back';
    if (state === 'fight') return Math.floor(time * 5) % 3 === 1 && !wantsLessMotion.matches ? 'bent' : 'deep';
    return state === 'bite' || (state === 'show' && time < 0.18) ? 'bent' : 'rest';
  }

  drawRod() {
    const { painter, fisher } = this.place;
    const { state, time, rodPose } = this;
    const [tipX, tipY] = ROD_POSES[rodPose].at(-1);
    painter.stamp(this.rods[this.fleet.hasGoldenRod ? 'golden' : 'wooden'][rodPose], fisher.x - 28, FISHER.y - 44);
    const tip = { x: fisher.x + tipX, y: FISHER.y + tipY };
    if (['wait', 'bite', 'fight'].includes(state) || (state === 'cast' && time > BITE.throwAt)) this.drawFloat(tip);
    if (this.hasDuck || (state === 'wait' && this.duck && time < this.duck.leaves + DUCK.flies)) this.drawDuck();
  }

  // How deep the float is. Small nibbles come first, a real bite pulls it under, and something strong does that twice.
  get dip() {
    const { state, time, until } = this;
    if (state === 'bite') return 3;
    if (state === 'fight') return time > 0.3 && time < 0.5 ? 1 : 9;
    if (state !== 'wait') return 0;
    if (this.isTickled) return Math.abs(Math.sin((time - this.nibble) * 13)) * 1.7;
    const sits = this.hasDuck && time > this.duck.from + DUCK.swims ? 2 : 0;
    return (arch(shareOf(time, until - 0.75, 0.16)) + arch(shareOf(time, until - 0.4, 0.16))) * 1.4 + sits + this.place.swell(2.4, 0.5);
  }

  drawFloat(tip) {
    const { place, state, time, dip } = this;
    const { painter } = place;
    const way = state === 'cast' ? shareOf(time, BITE.throwAt, BITE.cast - BITE.throwAt) : 1;
    const goal = { x: state === 'fight' ? this.pulledTo : FLOAT.x, y: FLOAT.y };
    const x = tip.x + (goal.x - tip.x) * way;
    const y = tip.y + (goal.y - tip.y) * way - (state === 'cast' ? arch(way) * 9 : 0) + dip;
    place.drawLine(tip, { x, y: Math.min(y - 3, state === 'cast' ? y : goal.y) });
    painter.within(0, 0, VIEW.width, state === 'cast' ? VIEW.height : goal.y + 1, () => {
      painter.rect(x - 2, y - 5, 4, 6, OUTLINE);
      painter.rect(x - 1, y - 4, 2, 2, PALETTE.red[3]);
      painter.rect(x - 1, y - 2, 2, 2, '#ffffff');
    });
    if (state === 'cast') return;
    const ring = { bite: 5 + (Math.floor(time * 12) % 3), fight: 6 + (Math.floor(time * 14) % 4) }[state] ?? 3 + Math.round(dip * 0.8);
    painter.rect(x - ring, goal.y + 1, ring * 2, 1, 'rgba(255, 255, 255, 0.8)');
    if (state === 'fight') painter.rect(x - ring + 3, goal.y - 1, ring * 2 - 6, 1, 'rgba(255, 255, 255, 0.7)');
    if (state === 'bite') place.drawCall(x, y - 21 - arch((time * 2.5) % 1) * 2);
  }

  // It swims to the float, hops on it, and flies off when it has rested enough.
  drawDuck() {
    const { time, duck, duckPicture, place } = this;
    const calm = wantsLessMotion.matches;
    const near = calm ? 1 : shareOf(time, duck.from, DUCK.swims);
    const off = calm ? 0 : shareOf(time, duck.leaves, DUCK.flies);
    const x = FLOAT.x + (1 - near) * 62 - off * off * 70;
    const y = FLOAT.y - arch(shareOf(near, 0.82, 0.18)) * 5 - (near === 1 ? 5 : 0) - off * 46 + (near === 1 && off === 0 ? this.dip - 1 : place.swell(6, 0.6));
    place.painter.stamp(this.duckFacing(off > 0 ? Math.floor(time * 12) % 2 : 0), x - duckPicture.width / 2, y - duckPicture.height + 1);
    if (near < 0.8) place.painter.rect(x + 5, FLOAT.y, 5, 1, 'rgba(255, 255, 255, 0.7)');
  }

  // It swims to the left. "squeeze" makes it flap.
  duckFacing(squeeze) {
    this.ducks ??= [mirrored(this.duckPicture), pressedDrawing(mirrored(this.duckPicture), 1.15, 0.75)];
    return this.ducks[squeeze];
  }

  // It comes out of the water in a jump and is held up over the fisher's head. "up" is how much of that is done.
  get spotOfCatch() {
    const { time, prize: { way, id }, heldAt } = this;
    const { up: seconds, jump } = CATCH_WAYS[way];
    const share = wantsLessMotion.matches ? 1 : shareOf(time, 0, seconds);
    const up = way === 'wonder' ? smooth(share) : slowDown(share);
    const from = { x: FLOAT.x, y: FLOAT.y + this.pictures[id].height / 2 };
    const sway = up === 1 ? this.place.swell(way === 'flip' ? 16 : 5, 0.6) : 0;
    return { up, x: from.x + (heldAt.x - from.x) * up, y: from.y + (heldAt.y - from.y) * up - arch(up) * jump + sway };
  }

  drawCatch() {
    this.leaving.forEach((thing) => this.drawLeaving(thing));
    if (this.state !== 'show') return;
    const { place: { painter }, time, prize } = this;
    const picture = this.pictures[prize.id];
    const { up, x, y } = this.spotOfCatch;
    const isFlipped = prize.way === 'flip' && up < 1 && Math.floor(time * 14) % 2 === 1;
    const floor = up < 0.3 ? FLOAT.y + 1 : VIEW.height; // it is still in the water
    painter.within(0, -CEILING_HEIGHT, VIEW.width, floor + CEILING_HEIGHT, () => painter.stamp(isFlipped ? mirrored(picture) : picture, x - picture.width / 2, y - picture.height / 2));
    if (isSeldom(prize)) this.drawGlints(x, y, picture.width + 12, picture.height + 10, 4);
  }

  drawLeaving(thing) {
    const { entry: { id, end } } = thing;
    const picture = this.pictures[id];
    const { x, y } = this.spotOfLeaving(thing);
    const { painter } = this.place;
    painter.within(0, -CEILING_HEIGHT, VIEW.width, this.floorOf(end, x, y) + CEILING_HEIGHT, () => painter.stamp(picture, x - picture.width / 2, y - picture.height / 2));
  }

  // The row where the water or the bucket hides the rest of it.
  floorOf(end, x, y) {
    if ((end === 'sea' || end === 'leap') && x < FLOAT.x + 8) return FLOAT.y + 1;
    if (end === 'bucket' && x < FISH_BUCKET.x + 7) return FISH_BUCKET.y - 9;
    if (end === 'quay' && x > CRAB_WAY.edge.x && y > SEA.quay - 6) return SEA.quay;
    return VIEW.height;
  }
}
