// More of what the stories leave behind, see keepsakes.js. The five windows from left to right, and the hall between them:
//   all windows             snow; the train behind the town, when the balloon is not there
//   window with the cat     nothing new: there is the giant
//   third window            the statue in the town, and on the sill the ship in its bottle
//   wall right of it        the cuckoo clock under a lantern, and down at the floor the door of the mice
//   fourth window           the circus on the meadow, and above it the rainbow comes in
//   last window             the rainbow ends in the town, the snowman stands on the meadow
{
  const {
    Keepsake, pictureOf, together, mirrored, bothSides, rampLetters, tintDecor, pale, drawGlow, drawStar, unveil, nightPiece,
    UNVEIL_SECONDS, SOFT_OUTLINE, FAR_EDGE, BIRD_ROWS, MOUSE_FRAMES, MOUSE_COLORS, MOUSE_FLOOR,
  } = Keepsakes.kit;

  // Colours outside: the town is a bit paler than what stands on the meadow.
  const near = (ramp) => mixRamp(ramp, HAZE, 0.1);
  const inTown = (ramp) => mixRamp(ramp, HAZE, 0.2);
  const outside = (rows, colors, outline = FAR_EDGE) => pale(pictureOf(rows, colors, outline));
  const isSeen = (x, reach) => WINDOWS.some((win) => Math.abs(win.x - x) < win.width / 2 + reach);
  const lampGlow = drawGlow([4, 3, 2], '255, 206, 110', 0.2);
  const glowAt = (painter, x, y, strength) => painter.faded(strength, () => painter.stamp(lampGlow, x - 4, y - 4));

  // Something with a time of its own. It stands still when somebody wants less motion.
  class Newcomer extends Keepsake {
    constructor(wait, hall, arrivalSeconds) {
      super(wait);
      this.hall = hall;
      this.arrivalSeconds = arrivalSeconds;
      this.time = randomBetween(0, 20);
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!this.isHere) return;
      if (!wasHere) this.arrive();
      if (wantsLessMotion.matches) this.rest();
      else {
        this.time += delta;
        this.live(delta, hall);
      }
    }

    arrive() {}
    rest() {}
    live() {}
  }

  // Comes up from the ground outside, like the new houses.
  const RISE = { seconds: 0.75, dust: 0.7 };
  const riseUp = (painter, town, { x, ground, reach, height }, age, paint) => {
    const share = shareOf(age, 0, RISE.seconds);
    if (share < 1) painter.within(x - reach - 1, ground - height - 3, reach * 2 + 3, height + 3, () => paint((1 - overshoot(share)) * height));
    else paint(0);
    if (age < RISE.seconds + RISE.dust) town.drawDust(painter, x, ground, age, reach);
  };

  // ---- the rainbow
  const BOW = { x: 106, y: 54, wide: 82, high: 31 }; // its middle, and how far the red stripe is from there
  const BOW_TOP = 20; // the row where its drawings begin
  const BOW_COLORS = ['red', 'orange', 'gold', 'green', 'blue', 'purple'].map((name) => PALETTE[name][3]);
  const BOW_STRENGTH = 0.72;
  const BOW_PANES = [WINDOWS[1], WINDOWS[0]].map(({ x, width }) => x - width / 2 - 1); // where it can be seen
  const STRAND = { x: 145, y: 32, length: 13 }; // here the purple stripe hangs down
  const STRAND_SWINGS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const BOW_GROWS = 1.3;

  const stripeAt = (x, y) => {
    const isInside = (i) => ((x + 0.5 - BOW.x) / (BOW.wide - i)) ** 2 + ((y + 0.5 - BOW.y) / (BOW.high - i)) ** 2 < 1;
    if (y >= BOW.y || !isInside(0) || isInside(BOW_COLORS.length)) return -1;
    return BOW_COLORS.findLastIndex((_, i) => isInside(i));
  };
  const drawBowPane = (left) => {
    const layer = new PixelLayer(22, 36);
    layer.context.globalAlpha = BOW_STRENGTH;
    for (let y = 0; y < layer.height; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const stripe = stripeAt(left + x, BOW_TOP + y);
        const isLoose = stripe === BOW_COLORS.length - 1 && left + x < STRAND.x;
        if (stripe >= 0 && !isLoose) layer.dot(x, y, BOW_COLORS[stripe]);
      }
    }
    return pale(layer);
  };
  const drawStrand = (swing) => {
    const layer = new PixelLayer(19, STRAND.length + 2);
    layer.context.globalAlpha = BOW_STRENGTH;
    for (let y = 0; y < STRAND.length; y += 1) {
      const down = y / (STRAND.length - 1);
      const x = 9 + Math.round(swing * down ** 1.5 + 1.2 * Math.sin(down * 5 + swing * 0.3));
      layer.dot(x, y, BOW_COLORS[5]);
      if (y === STRAND.length - 1) layer.rect(x + (swing < 0 ? 1 : -1), y - 1, 1, 1, PALETTE.purple[4]);
    }
    return pale(layer);
  };

  class Rainbow extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, BOW_GROWS + 0.5);
      this.panes = BOW_PANES.map((x) => ({ x, picture: drawBowPane(x) }));
      this.strands = STRAND_SWINGS.map(drawStrand);
      this.untilGlint = randomBetween(4, 9);
      this.glint = null; // { x, y, time }
    }

    arrive() {
      sound.play('shimmer', { volume: 0.12, tone: 3 });
    }

    live(delta) {
      this.untilGlint -= delta;
      if (this.glint) this.glint.time += delta;
      if (this.untilGlint > 0) return;
      this.untilGlint = randomBetween(7, 15);
      const x = Math.random() < 0.5 ? randomBetween(141, 156) : randomBetween(173, 183);
      const across = (x - BOW.x) / (BOW.wide - 3);
      this.glint = { x: Math.round(x), y: Math.round(BOW.y - (BOW.high - 3) * Math.sqrt(1 - across * across)), time: 0 };
    }

    // A slow swing with a small one on top. Just after it came loose it swings more.
    swing() {
      if (wantsLessMotion.matches) return 1;
      const fresh = 3 * (1 - shareOf(this.age, BOW_GROWS, 4));
      return clamp(Math.sin(this.time * 0.9) * (1.9 + fresh) + Math.sin(this.time * 2.3 + 1) * 0.7, -5, 5);
    }

    stampAll(painter) {
      this.panes.forEach(({ x, picture }) => painter.stamp(picture, x, BOW_TOP));
      if (this.age < BOW_GROWS) return;
      const swing = this.swing();
      const whole = Math.round(swing);
      painter.stamp(this.strands[whole + 5], STRAND.x - 9 + (swing - whole) * 0.4, STRAND.y);
    }

    draw(painter) {
      const share = smooth(shareOf(this.age, 0, BOW_GROWS));
      if (share < 1) {
        const edge = 136 + share * 58;
        painter.within(136, 10, share * 58, 48, () => this.stampAll(painter));
        const across = (edge - BOW.x) / BOW.wide;
        if (across < 1) drawStar(painter, Math.round(edge), Math.round(BOW.y - (BOW.high - 3) * Math.sqrt(1 - across * across)), 0.5);
        return;
      }
      this.stampAll(painter);
      const age = shareOf(this.glint?.time ?? 0, 0, 0.7);
      if (age > 0 && age < 1) drawStar(painter, this.glint.x, this.glint.y, age);
    }

    // It glows a little, but not through the balloon.
    drawOutsideLight(painter, darkness) {
      const { balloon } = this.hall;
      const isCovered = balloon && !balloon.isAway && balloon.x > 126 && balloon.x < 204;
      const breath = wantsLessMotion.matches ? 1 : 0.9 + 0.1 * Math.sin(this.time * 0.7);
      this.glow = clamp((this.glow ?? 1) + (isCovered ? -0.02 : 0.02), 0, 1);
      const strength = darkness * 0.42 * breath * this.glow;
      if (strength > 0.01) painter.faded(strength, () => this.stampAll(painter));
    }
  }

  // ---- the train: a tea kettle on wheels, a cup with two passengers, and a wagon with sugar
  const KETTLE_ROWS = [
    '.................', '.................', '........k........', '......LLLLl......', '...LyyyyyyyGll.yy', '..LLCCCCCCccdCCc', '..LC4CCCCcccdCc.', '..LCCCCCCccddc..', '..CCC4CCcccdd...', '...CCCCcccdd....', '..KKKKKKKKKKKKy..',
  ];
  const KETTLE_HANDLE = [[6, 0, 5, 1], [5, 1, 1, 1], [11, 1, 1, 1], [4, 2, 1, 2], [12, 2, 1, 2]]; // without an outline, so that one can see through
  const CUP_ROWS = ['..aaa.ooo...', '..fff.fff...', '4444444443..', '4333333332rr', '4bbbbbbb32.r', '3333333322rr', '.33333322...', '..333322....', '.KKKKKKKK...'];
  const SUGAR_ROWS = ['...WW.WW...', '..WWwWWw.W.', 'WWwWWwWWwWw', 'BBBBBBBBBBb', 'BbbbbbbbbbN', 'BbbNbbbNbbN', 'bbbbbbbbbNN', '.KKKKKKKKK.'];
  const TRAIN_COLORS = {
    h: inTown(PALETTE.wood)[1], k: LAMP.color, K: inTown(PALETTE.black)[2], y: LAMP.color, G: inTown(PALETTE.gold)[2],
    L: inTown(PALETTE.red)[4], l: inTown(PALETTE.red)[2], C: inTown(PALETTE.red)[3], c: inTown(PALETTE.red)[2], d: inTown(PALETTE.red)[1],
    4: '#ffffff', 3: inTown(PALETTE.white)[3], 2: inTown(PALETTE.white)[1], r: inTown(PALETTE.white)[2], b: inTown(PALETTE.blue)[2],
    a: inTown(PALETTE.gold)[2], o: inTown(PALETTE.brown)[2], f: inTown(PALETTE.skin)[3],
    W: '#ffffff', w: inTown(PALETTE.white)[2], B: inTown(PALETTE.blue)[4], N: inTown(PALETTE.blue)[1],
  };
  const WAGON_COLORS = { ...TRAIN_COLORS, b: inTown(PALETTE.blue)[3] };
  const WHEELS = [['.nnn.', 'nNtNn', 'nttNn', 'nNtNn', '.nnn.'], ['.nnn.', 'ntNtn', 'nNtNn', 'ntNtn', '.nnn.']]; // a wheel in two turns
  const WHEEL_COLORS = { n: inTown(PALETTE.black)[1], N: inTown(PALETTE.wood)[2], t: inTown(PALETTE.gold)[3] };
  const drawVehicle = ({ rows, colors, wheels, handle = [] }, turn, { light = pale, outline = FAR_EDGE, wheelColors = WHEEL_COLORS } = {}) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 4);
    handle.forEach(([x, y, width, height]) => layer.rect(x + 1, y + 1, width, height, colors.h));
    layer.outlined((part) => part.map(rows, colors, 1, 1), outline);
    wheels.forEach((x) => layer.map(WHEELS[turn], wheelColors, x, rows.length - 1));
    return light(layer);
  };
  const VEHICLES = [ // how far behind the kettle each one rolls
    { rows: KETTLE_ROWS, colors: TRAIN_COLORS, wheels: [2, 10], handle: KETTLE_HANDLE, behind: 0 },
    { rows: CUP_ROWS, colors: TRAIN_COLORS, wheels: [1, 6], behind: 15 },
    { rows: SUGAR_ROWS, colors: WAGON_COLORS, wheels: [1, 7], behind: 28 },
  ];
  const TRAIN = { from: -14, to: 250, pace: 10.5, rest: [30, 65], afterBalloon: [5, 12] };
  const PUFF_EVERY = 0.34;
  const PUFF_LIVES = 4.4;
  const crestAt = (x) => 50 - 4 * Math.sin(x / 30 + 1);

  class Train extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, 0);
      this.vehicles = VEHICLES.map((vehicle) => ({ behind: vehicle.behind, height: vehicle.rows.length + 4, turns: [0, 1].map((turn) => bothSides(drawVehicle(vehicle, turn))) }));
      this.puffPictures = [2, 3, 4, 5].map((size) => {
        const puff = new PixelLayer(size + 2, size + 1);
        puff.rect(0, 1, size + 2, size - 1, '#c9cade');
        puff.rect(0, 1, size + 1, size - 2, '#ecebf2');
        puff.rect(1, 0, size, size + 1, '#f6f4f6');
        puff.rect(1, 1, size - 1, 1, '#ffffff');
        return puff;
      });
      this.puffs = [];
      this.isOut = false;
      this.facing = 1; // where the spout points
      this.isBackwards = false;
      this.untilRun = wait === null ? randomBetween(6, 20) : 0;
      if (hall.balloon && (wait !== null || Math.random() < 0.5)) hall.balloon.makeRoom(); // they never pass together
      this.x = TRAIN.from;
    }

    rest() {
      this.isOut = !this.hall.balloon;
      this.x = 9;
      this.puffs = [];
    }

    live(delta, hall) {
      this.puffs.forEach((puff) => { puff.age += delta; });
      if (this.puffs.length > 0) this.puffs = this.puffs.filter(({ age }) => age < PUFF_LIVES);
      if (this.isOut) this.roll(delta);
      else if (!hall.balloon || hall.balloon.isAway) this.waitForTurn(delta);
      else this.untilRun = Math.min(this.untilRun, randomBetween(...TRAIN.afterBalloon));
    }

    waitForTurn(delta) {
      this.untilRun -= delta;
      if (this.untilRun > 0) return;
      this.isOut = true;
      this.untilPuff = 0;
      this.hasWhistled = false;
      this.x = this.isAtStart ? this.startOf(this.direction) : this.startOf(1);
      if (this.hall.balloon) this.hall.balloon.restLeft = Math.max(this.hall.balloon.restLeft, 4);
    }

    get direction() {
      return this.isBackwards ? -this.facing : this.facing;
    }

    startOf(direction) {
      const lead = this.facing > 0 ? 0 : -36;
      return (direction > 0 ? TRAIN.from : TRAIN.to) + lead;
    }

    roll(delta) {
      const before = this.x;
      this.x += this.direction * TRAIN.pace * delta;
      this.untilPuff -= delta;
      if (this.untilPuff <= 0) {
        this.untilPuff += PUFF_EVERY;
        this.puffs.push({ x: this.x + this.facing * 1, y: crestAt(this.x) - 14, age: 0, kind: this.puffs.length % 3 });
      }
      if (!this.hasWhistled && Math.min(before, this.x) > 60 && Math.max(before, this.x) < 100) {
        this.hasWhistled = true;
        if (this.hall.isQuiet) sound.play('whistle', { volume: 0.035, tone: 5, delay: 0.1 });
      }
      const isGone = this.direction > 0 ? this.x > this.startOf(-1) : this.x < this.startOf(1);
      if (isGone) this.arriveAtEnd();
    }

    // A kettle can turn around, but it does not always want to.
    arriveAtEnd() {
      this.isOut = false;
      this.isAtStart = true;
      this.untilRun = randomBetween(...TRAIN.rest);
      const nextDirection = -this.direction;
      this.isBackwards = Math.random() < 0.45;
      this.facing = this.isBackwards ? -nextDirection : nextDirection;
    }

    placeOf({ behind, height }, i) {
      const x = this.x - this.facing * behind;
      const bump = wantsLessMotion.matches ? 0 : 0.35 * Math.abs(Math.sin(this.x * 0.55 + i * 1.7));
      return { x, y: crestAt(x) + 2 - height - bump };
    }

    draw(painter) {
      this.puffs.forEach((puff) => this.drawPuff(painter, puff));
      if (!this.isOut) return;
      const turn = Math.floor(Math.abs(this.x) / 1.6) % 2;
      [...this.vehicles.keys()].reverse().forEach((i) => {
        const vehicle = this.vehicles[i];
        const { x, y } = this.placeOf(vehicle, i);
        if (!isSeen(x, 10)) return;
        const picture = vehicle.turns[turn][this.facing > 0 ? 'right' : 'left'];
        painter.stamp(picture, x - picture.width / 2, y);
      });
    }

    drawPuff(painter, { x, y, age, kind }) {
      const share = age / PUFF_LIVES;
      const place = x + Math.sin(share * 4 + kind) * 0.8 - this.direction * share * 1.5;
      if (!isSeen(place, 3)) return;
      const picture = this.puffPictures[Math.min(3, Math.floor(share * 3.2) + (kind === 1))];
      const up = slowDown(share) * (11 + kind);
      painter.faded(Math.min(1, share * 14, (1 - share) * 1.6), () => painter.stamp(picture, place - picture.width / 2, y - up));
    }

    drawOutsideLight(painter, darkness) {
      if (!this.isOut || !isSeen(this.x, 8)) return;
      const { y } = this.placeOf(this.vehicles[0], 0);
      const front = this.x + this.facing * 5;
      const strength = Math.min(1, darkness * 2.2);
      glowAt(painter, front, y + 10.5, strength);
      painter.faded(strength, () => {
        painter.rect(front, y + 11, 1, 1, LAMP.color);
        painter.rect(this.x - 4 * this.facing, y + 11, 3, 1, PALETTE.orange[3]);
      });
    }
  }

  // ---- the statue of the king, and the pigeon that lives on its crown
  const STATUE_ROWS = [
    '.......G.G.g....', '.......GGGgg....', '.......rgrgr....', '.......44443....', '.......4k443....', '4444444444332...', '2333333443332...', '......1111332...', '.....44444322...', '.....444433322..', '.....344333322..',
    '....4334333322..', '....4333333322..', '.....343333322..', '......43333322..', '.....443333322..', '...55555555555..', '....7gggggg76...', '....777777766...', '...55555555555..',
  ];
  const STATUE = { x: 117, ground: 56, head: { x: 0, y: 20 } };
  const PIGEON = { every: [11, 26], seconds: 5.2 };

  class Statue extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, RISE.seconds + RISE.dust);
      const stone = mixRamp(PALETTE.stone.map((_, i) => PALETTE.stone[Math.max(0, i - 1)]), PALETTE.blue[4], 0.3); // darker than the houses, so one sees him
      const base = mixRamp(PALETTE.warm, HAZE, 0.2);
      this.picture = pictureOf(STATUE_ROWS, { ...rampLetters(stone), 5: base[4], 6: base[2], 7: base[3], k: PALETTE.stone[0], G: near(PALETTE.gold)[3], g: near(PALETTE.gold)[2], r: near(PALETTE.gold)[1] }, FAR_EDGE);
      const colors = { b: inTown(PALETTE.stone)[1], o: PALETTE.orange[3] };
      this.birds = Object.fromEntries(Object.entries(BIRD_ROWS).map(([name, rows]) => [name, bothSides(pale(pictureOf(rows, colors, null)))]));
      this.flight = wait === null ? Infinity : -RISE.seconds - 0.5; // negative: it has not come yet
      this.untilFlight = randomBetween(...PIGEON.every);
      pale(this.picture);
    }

    arrive() {
      sound.play('housepop', { volume: 0.25, tone: -4, delay: RISE.seconds - 0.1 });
    }

    wearSnow() {
      coverWithSnow(this.picture, (x) => (x > 7 && x < 13 ? 0 : 1)); // the crown is too warm for snow
    }

    live(delta, hall) {
      if (this.flight < PIGEON.seconds) {
        this.flight += delta;
        return;
      }
      this.flight = Infinity;
      this.untilFlight -= delta;
      const isScared = hall.isTrainOut && Math.abs(hall.passerBy.x - STATUE.x) < 8;
      if (this.untilFlight > 0 && !isScared) return;
      this.untilFlight = randomBetween(...PIGEON.every);
      this.flight = 0;
    }

    draw(painter) {
      const { x, ground } = STATUE;
      const { width, height } = this.picture;
      const paint = (depth) => painter.stamp(this.picture, x - width / 2, ground - height + 1 + depth);
      riseUp(painter, this.hall.game.town, { x, ground, reach: 10, height }, this.age, paint);
      this.drawPigeon(painter);
    }

    drawPigeon(painter) {
      const home = { x: STATUE.x + STATUE.head.x - 2.5, y: STATUE.ground - STATUE.head.y - 4 };
      const time = this.flight;
      if (time < 0) return;
      if (time >= PIGEON.seconds || wantsLessMotion.matches) {
        const isPecking = this.time % 5.3 < 0.28;
        const isLeft = Math.floor(this.time / 6.1) % 3 === 0;
        painter.stamp(this.birds.sits[isLeft ? 'left' : 'right'], home.x, home.y + (isPecking && !wantsLessMotion.matches ? 0.8 : 0));
        return;
      }
      // a round over the town; when it comes for the first time it only flies the second half
      const share = smooth(time / PIGEON.seconds);
      const angle = share * 2 * Math.PI;
      const x = home.x - 21 * Math.sin(angle);
      const y = home.y - 7 * Math.sin(angle / 2) + 2.5 * Math.sin(angle * 2);
      const isGliding = time % 1.7 > 1.1 && share < 0.85;
      const wings = isGliding ? 'flat' : ['up', 'flat', 'down', 'flat'][Math.floor(time * 12) % 4];
      painter.stamp(this.birds[wings][Math.cos(angle) > 0 ? 'left' : 'right'], x, y);
    }
  }

  // ---- the circus
  const TENT_ROWS = [
    '.........g.........', '........RRW........', '........RRWr.......', '.......RRWWr.......', '.......RRWWrr......', '......RRRWWWrr.....', '.....RRRWWWWwrr....', '....RRRWWRRWWwrr...', '..RRRRWWWRRRWWwwrr.', 'RRRRWWWWRRRRRWWwwrr', 'RRWWRRWWRRRWWRRwwrr', '.R.WW.RRWW.RRW.rr.w',
    '.WWRRWWRRDRRWWRRwR.', '.WWRRWWRDDDRWWRRwr.', '.WWRRWWRDDDRWWRRwr.', '.WWRRWWDDDDDWWRRwr.', '.WWRRWWDDDDDWWRRwr.', '.WWRRWWDDDDDWWRRwr.', '.WwRrWwDDDDDWwRrwr.',
  ];
  const TENT = { x: 150.5, ground: 67, show: 148.5 }; // so that no bar of the window hides its pole
  const PENNANT_ROWS = [['BBB....', 'BBBBBB.', 'bbbbb..', 'bb.....'], ['BBBB...', 'BBBBBBB', 'bbb.bb.', 'b......'], ['BB.....', 'BBBBB..', 'bbbbbbb', 'b..bb..']];
  const BULBS = [[0, 11, 'gold'], [3, 11, 'green'], [6, 11, 'red'], [9, 11, 'blue'], [12, 11, 'gold'], [15, 11, 'green'], [18, 11, 'red'], [6, 7, 'gold'], [12, 7, 'blue'], [9, 3, 'gold']];
  const ACROBAT_ROWS = {
    reach: ['s.hhh.s', 's.fff.s', '.cfffc.', '..cCc..', '..ccc..', '..c.c..', '..k.k..'],
    star: ['..hhh..', 's.fff.s', '.cfffc.', '..cCc..', '..ccc..', '.c...c.', 'k.....k'],
    tuck: ['.hhf.', 'hffcc', 'fcCck', '.cckk', '..k..'],
  };
  const bulbGlow = drawGlow([3, 1], '255, 206, 110', 0.16);
  const SHOWS = { every: [9, 22], jump: 1.7, juggle: 4.4 };
  const BALL_COLORS = ['gold', 'blue', 'red'];

  class Circus extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, RISE.seconds + RISE.dust + 0.4);
      const [red, cream] = [near(PALETTE.red), near(PALETTE.plaster)];
      this.picture = outside(TENT_ROWS, { R: red[3], r: red[2], W: cream[4], w: cream[2], g: near(PALETTE.gold)[3], D: near(PALETTE.purple)[1] });
      this.pennants = PENNANT_ROWS.map((rows) => outside(rows, { B: near(PALETTE.gold)[3], b: near(PALETTE.orange)[2] }, null));
      const costume = { s: near(PALETTE.skin)[3], f: near(PALETTE.skin)[3], h: near(PALETTE.red)[2], c: near(PALETTE.purple)[2], C: near(PALETTE.gold)[3], k: near(PALETTE.purple)[1] };
      this.acrobat = Object.fromEntries(['reach', 'star'].map((name) => [name, outside(ACROBAT_ROWS[name], costume, null)]));
      const turned = (rows) => rows[0].split('').map((_, i) => rows.map((row) => row[i]).reverse().join(''));
      let rows = ACROBAT_ROWS.tuck;
      this.tucks = [0, 1, 2, 3].map(() => {
        const picture = outside(rows, costume, null);
        rows = turned(rows);
        return picture;
      });
      this.balls = BALL_COLORS.map((name) => outside(['.L.', 'LCc', '.c.'], { L: near(PALETTE[name])[4], C: near(PALETTE[name])[3], c: near(PALETTE[name])[2] }, null));
      this.bulbs = [0, 1, 2].map((group) => {
        const layer = new PixelLayer(this.picture.width + 8, this.picture.height);
        const bulbs = BULBS.filter((_, i) => i % 3 === group);
        bulbs.forEach(([x, y]) => layer.stamp(bulbGlow, x + 2, y - 2));
        bulbs.forEach(([x, y, name]) => layer.dot(x + 5, y + 1, PALETTE[name][name === 'gold' ? 3 : 4]));
        return layer;
      });
      this.show = null; // { kind, time, side }
      this.untilShow = wait === null ? randomBetween(4, 12) : 2.2;
      this.shows = 0;
    }

    arrive() {
      sound.play('whoosh', { volume: 0.07, tone: -5 });
      sound.play('housepop', { volume: 0.22, tone: 3, delay: RISE.seconds - 0.1 });
    }

    // Mostly while nobody speaks, then the king has time to look.
    live(delta, hall) {
      if (this.show) {
        this.show.time += delta;
        if (this.show.time > SHOWS[this.show.kind]) this.show = null;
        return;
      }
      this.untilShow -= delta;
      if (this.untilShow > 0 || (!hall.isQuiet && this.untilShow > -14)) return;
      this.shows += 1;
      this.show = { kind: this.shows % 2 ? 'jump' : 'juggle', time: 0, side: Math.random() < 0.5 ? -1 : 1 };
      this.untilShow = randomBetween(...SHOWS.every);
    }

    draw(painter) {
      const { x, ground } = TENT;
      const { width, height } = this.picture;
      if (this.show) this.drawShow(painter);
      riseUp(painter, this.hall.game.town, { x, ground, reach: 10, height: height + 5 }, this.age, (depth) => {
        this.drawPennant(painter, x, ground - height - 3 + depth);
        painter.stamp(this.picture, x - width / 2, ground - height + 1 + depth);
      });
    }

    drawPennant(painter, x, y) {
      const frame = wantsLessMotion.matches ? 0 : [0, 1, 2, 1][Math.floor(this.time / 0.3) % 4];
      painter.rect(x - 0.5, y, 1, 5, FAR_EDGE);
      painter.stamp(this.pennants[frame], x - 0.5, y - 1.5);
    }

    // Both come up from behind the roof.
    drawShow(painter) {
      const { kind, time, side } = this.show;
      if (kind === 'jump') this.drawJump(painter, time, side);
      else this.drawJuggling(painter, time);
    }

    drawJump(painter, time, side) {
      const share = shareOf(time, 0, SHOWS.jump);
      const y = 60 - 26 * arch(share);
      const x = TENT.show + side * (1.5 + 4.5 * share);
      if (share > 0.32 && share < 0.68) {
        const picture = this.tucks[Math.floor((share - 0.32) * 22) % 4];
        painter.stamp(picture, x - 3.5, y - 2);
        return;
      }
      painter.stamp(this.acrobat[share < 0.32 ? 'reach' : 'star'], x - 4.5, y - 3);
    }

    drawJuggling(painter, time) {
      this.balls.forEach((ball, i) => {
        const turn = (time - i * 0.42) / 1.26;
        if (turn < 0 || turn > 3 - (i === 2 ? 1 : 0)) return;
        const share = turn % 1;
        const side = Math.floor(turn) % 2 ? 1 : -1;
        painter.stamp(ball, TENT.show - 1.5 + side * (share * 2 - 1) * 5.5, 57 - 20 * arch(share));
      });
    }

    // Coloured lights on the edge of the roof. They change slowly, one after the other.
    drawOutsideLight(painter, darkness) {
      if (this.age < this.arrivalSeconds) return;
      const { width, height } = this.picture;
      const strength = Math.min(1, darkness * 2.4);
      painter.faded(strength * 0.55, () => painter.rect(TENT.x - 2.5, TENT.ground - 5.5, 5, 5, PALETTE.gold[3]));
      this.bulbs.forEach((bulbs, i) => {
        const wave = wantsLessMotion.matches ? 0.8 : 0.55 + 0.45 * Math.sin(this.time * 1.7 - i * 2.1);
        painter.faded(strength * (0.4 + 0.6 * wave), () => painter.stamp(bulbs, TENT.x - width / 2 - 4, TENT.ground - height + 1));
      });
    }
  }

  // ---- Little Winter: the snow comes in with one shower, then it stays. A few flakes fall every evening.
  const SNOWFALL = 2.6; // seconds
  const FLAKES = WINDOWS.flatMap(({ x, width, top, base }, number) => [0, 1, 2, 3, 4].map((i) => ({
    x: x - width / 2 + 1 + noiseAt(number, i, 2) * (width - 2), top: top - 2, height: base - top + 4, pace: 2.6 + noiseAt(i, number, 3) * 2.2, start: noiseAt(i, number, 5) * 60, sway: 1 + noiseAt(i, 7, number) * 1.4, isExtra: i > 2,
  })));
  const SNOWMAN_ROWS = [
    '...g.g.g..', '...ggGgg..', '..444433..', '..4k4k43..', '..44ooo3..', '..4444332.', '...RRRRr..', '..4R44433.', '.44R443322', '.4r44k4322', '.444444322', '.4444k4322', '..3333322.',
  ];
  const SNOWMAN = { x: 176.5, ground: 67 };

  class Winter extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, SNOWFALL);
      const colors = { ...rampLetters(SNOW), k: near(PALETTE.black)[1], o: near(PALETTE.orange)[2], g: near(PALETTE.gold)[3], G: near(PALETTE.red)[3], R: near(PALETTE.red)[2], r: near(PALETTE.red)[1], t: near(PALETTE.wood)[1] };
      this.snowman = outside(SNOWMAN_ROWS, colors);
      this.arms = [['....GG', '...tGR', '..t...', 'tt....'], ['......', '....GG', '..ttGR', 'tt....'], ['..GG..', '..GR..', '..t...', 'tt....']].map((rows) => outside(rows, colors, null)); // with a red mitten
      const { width, height } = this.snowman;
      this.snowmen = this.arms.map((arm) => together(width + 5, height, [[arm, width - 3, 4], [this.snowman]]));
      this.waveTime = Infinity;
      this.untilWave = randomBetween(8, 20);
      if (wait === null) hall.game.town.letItSnow(1);
    }

    arrive() {
      sound.play('hush', { volume: 0.08, tone: 7 });
    }

    rest() {
      this.settle();
    }

    live(delta, hall) {
      if (this.age < SNOWFALL) hall.game.town.letItSnow(clamp(smooth(shareOf(this.age, 0.4, 1.9)), 0.001, 0.999));
      else this.settle();
      this.waveTime += delta;
      this.untilWave -= delta;
      if (this.untilWave > 0) return;
      this.untilWave = randomBetween(16, 38);
      this.waveTime = 0;
    }

    settle() {
      const { town } = this.hall.game;
      if (town.isSnowy) return;
      town.letItSnow(1);
      this.hall.dressForWinter();
    }

    draw(painter) {
      const { x, ground } = SNOWMAN;
      const { width, height } = this.snowman;
      const share = shareOf(this.age, 1.2, 0.7);
      const paint = (depth) => painter.stamp(this.snowmen[this.armNow()], x - width / 2, ground - height + 1 + depth);
      if (share === 1) paint(0);
      else if (share > 0) painter.within(x - 9, ground - height - 4, 20, height + 4, () => paint((1 - overshoot(share)) * height));
      if (this.age < SNOWFALL + 1) this.drawFlakes(painter, arch(shareOf(this.age, 0, SNOWFALL + 1)), true);
    }

    // It has one arm, and greets with it.
    armNow() {
      if (this.waveTime > 1.8) return 1;
      return Math.floor(this.waveTime / 0.22) % 2 ? 2 : 0;
    }

    drawFlakes(painter, strength, isShower) {
      const time = wantsLessMotion.matches ? 0 : this.time;
      painter.faded(clamp(strength, 0, 1), () => FLAKES.forEach(({ x, top, height, pace, start, sway, isExtra }) => {
        if (isExtra && !isShower) return;
        const fallen = (start + time * pace * (isShower ? 2.2 : 1)) % height;
        painter.rect(x + Math.sin(time * 0.8 + start) * sway, top + fallen, 1, 1, '#ffffff');
      }));
    }

    drawOutsideLight(painter, darkness) {
      this.drawFlakes(painter, darkness * 2, false);
    }
  }

  // ---- the ship in the bottle
  const BOTTLE_SHAPE = [
    '...###########........', '.##############.......', '.###############......', '#################.....', '####################cc', '####################cc', '####################cc', '#################.....', '.###############......', '.##############.......', '...###########........',
  ];
  const BOTTLE = { x: 104, y: 55, water: 7 }; // the top left corner of its outline; the row where the water begins
  const SHIP_ROWS = ['.....mbb...', '..RRRRRRr..', '..WWWWWWw..', '..RRRRRRr..', '..WWWWWWw..', 'H....m...HH', 'HLLLLLLLLHH', '.hyhhyhhyh.', '..hhhhhhh..'];
  const SHIP = { x: 3, y: 1 }; // inside the bottle
  const SAILOR = { x: 12.5, y: 3 };
  const WAVES = [[0, 0, 1, 1, 1, 0], [0, 1, 1, 1, 0, 0], [1, 1, 1, 0, 0, 0], [1, 1, 0, 0, 0, 1], [1, 0, 0, 0, 1, 1], [0, 0, 0, 1, 1, 1]];

  // Behind the ship: the stand and the glass. Before it: the water, in all its waves.
  const drawBottle = (light) => {
    const { wood, blue, white, red, teal, brown, skin, gold } = PALETTE;
    const width = BOTTLE_SHAPE[0].length + 2;
    const height = BOTTLE_SHAPE.length + 4;
    const eachGlass = (paint) => BOTTLE_SHAPE.forEach((row, y) => [...row].forEach((letter, x) => letter === '#' && paint(x, y)));
    const isInside = (x, y) => '#c'.includes(BOTTLE_SHAPE[y]?.[x] ?? '.');
    const isEdge = (x, y) => [[0, -1], [0, 1], [-1, 0], [1, 0]].some(([across, down]) => !isInside(x + across, y + down));
    const back = new PixelLayer(width, height);
    back.outlined((part) => {
      [1, 14].forEach((x) => {
        part.rect(x, 10, 4, 3, wood[3]);
        part.rect(x, 10, 1, 3, wood[4]);
      });
      part.rect(1, 13, 17, 1, wood[2]);
    });
    back.outlined((part) => part.map(BOTTLE_SHAPE, { '#': wood[4], c: wood[4] }, 1, 1));
    light(back);
    eachGlass((x, y) => back.clearDot(x + 1, y + 1));
    eachGlass((x, y) => back.dot(x + 1, y + 1, 'rgba(226, 240, 248, 0.5)'));
    const drawFront = (wave) => {
      const layer = new PixelLayer(width, height);
      eachGlass((x, y) => {
        const surface = BOTTLE.water + 1 - wave[x % 6];
        if (y >= surface) layer.dot(x + 1, y + 1, y === surface ? blue[4] : y > BOTTLE.water + 2 ? blue[2] : blue[3]);
        if (isEdge(x, y)) layer.dot(x + 1, y + 1, teal[y > 5 ? 3 : 4]);
      });
      light(layer);
      [[2, 1, 2, 0.85], [1, 2, 1, 0.85], [17, 5, 2, 0.85], [15, 8, 1, 0.35], [13, 9, 2, 0.35]].forEach(([x, y, length, strength]) => layer.rect(x + 1, y + 1, length, 1, `rgba(255, 255, 255, ${strength})`));
      return layer;
    };
    const colors = { b: blue[2], R: red[3], r: red[2], W: '#ffffff', w: white[2], m: brown[1], L: wood[3], H: wood[2], h: wood[1], y: gold[2] };
    const drawShip = (lean) => {
      const layer = new PixelLayer(15, SHIP_ROWS.length + 2);
      SHIP_ROWS.forEach((row, y) => layer.map([row], colors, 2 + (y < 5 ? lean : 0), 1 + y));
      return light(layer);
    };
    return {
      back,
      fronts: WAVES.map(drawFront),
      ships: [-1, 0, 1].map(drawShip),
      sailors: [['.c', '.s', 'cc'], ['.ca', '.sa', 'cc.'], ['.c.', '.sa', 'cc.']].map((rows) => light(pictureOf(rows, { s: skin[3], a: skin[3], c: blue[1] }, null))),
    };
  };

  class Bottle extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, UNVEIL_SECONDS);
      Object.assign(this, drawBottle(tintDecor));
      this.whole = together(this.back.width, this.back.height, [[this.back], [this.fronts[0]]]); // for the shade of the night
      this.glow = drawGlow([4, 2], '255, 204, 104', 0.15);
      this.storm = 0; // when somebody walks by, the sea is rough
      this.waveTime = Infinity;
      this.untilWave = randomBetween(4, 10);
    }

    live(delta, hall) {
      const isShaken = hall.walkers.some((x) => x > 96 && x < 150);
      this.storm = clamp(this.storm + (isShaken ? delta * 1.4 : -delta * 0.45), 0, 1);
      this.waveTime += delta;
      this.untilWave -= delta;
      if (this.untilWave > 0) return;
      this.untilWave = randomBetween(9, 20);
      this.waveTime = 0;
    }

    draw(painter) {
      const { x, y } = BOTTLE;
      const box = { x: x - 1, y: y - 1, width: this.back.width + 2, height: 16 };
      if (this.age < UNVEIL_SECONDS) unveil(painter, box, this.age, () => this.drawStanding(painter));
      else this.drawStanding(painter);
    }

    // How the ship lies on the sea: up and down, and to one side.
    sea() {
      if (wantsLessMotion.matches) return { lift: 0, lean: 0 };
      const rough = 1 + this.storm * 1.5;
      return { lift: 0.3 * rough * Math.sin(this.time * 1.5), lean: 0.62 * rough * Math.sin(this.time * 1.05 + 0.6) };
    }

    drawStanding(painter) {
      const { x, y } = BOTTLE;
      const { lift, lean } = this.sea();
      const wave = wantsLessMotion.matches ? 0 : Math.floor(this.time * (1.6 + (this.storm > 0.5 ? 1.2 : 0))) % 6;
      painter.stamp(this.back, x, y);
      painter.stamp(this.ships[clamp(Math.round(lean), -1, 1) + 1], x + SHIP.x - 1 + lean * 0.3, y + SHIP.y - 1 - lift);
      painter.stamp(this.sailors[this.armNow()], x + SAILOR.x + lean * 0.3, y + SAILOR.y - lift);
      painter.stamp(this.fronts[wave], x, y);
    }

    armNow() {
      if (this.waveTime > 2.1 || wantsLessMotion.matches) return 0;
      return Math.floor(this.waveTime / 0.17) % 2 ? 2 : 1;
    }

    drawNight(painter, darkness, shade) {
      const { x, y } = BOTTLE;
      if (this.age < UNVEIL_SECONDS) return;
      painter.faded(darkness * 0.9, () => painter.stamp(nightPiece(this.whole, shade, x, y), x, y));
    }

    // A lamp at the bow and one on each mast.
    drawLight(painter) {
      const { evening } = this.hall;
      if (evening === 0 || this.age < UNVEIL_SECONDS) return;
      const { x, y } = BOTTLE;
      const { lift, lean } = this.sea();
      [[14, 3], [8, 0], [3, 4]].forEach(([across, down], i) => {
        const flicker = wantsLessMotion.matches ? 1 : 0.9 + 0.1 * Math.sin(this.time * 5.1 + i * 2);
        const strength = shareOf(evening, i * 0.2, 0.3) * flicker;
        if (strength <= 0) return;
        const place = { x: x + 1 + across + lean * 0.3, y: y + down - lift };
        painter.faded(strength, () => {
          painter.stamp(this.glow, place.x - 4, place.y - 4);
          painter.rect(place.x, place.y, 1, 1, PALETTE.gold[4]);
        });
      });
    }
  }

  // ---- the cuckoo clock. Its hand goes on with every answer of the king, and in the end the bird sings.
  const CLOCK_ROWS = [
    '......r......', '.....gSG.....', '....gSSSG....', '...gSSSSsG...', '..gSdddddsG..', '.gSSdddddssG.', 'gG.SdddddS.GG', '...SdddddS...', '...WtttttS...', '...WfffffS...', '...WfffffS...', '...WfffffS...', '...WfffffS...', '...WfffffS...', '...SSSSSSs...', '....ssss.....',
  ];
  const CLOCK = { x: 124, y: 27, door: { x: 5, y: 5 }, face: { x: 7, y: 12 }, pivot: { x: 7, y: 16 } };
  const HANDS = [[[0, -1], [0, -2]], [[1, -1], [1, -2]], [[1, 0], [2, 0]], [[1, 1], [1, 2]], [[0, 1], [0, 2]], [[-1, 1], [-1, 2]], [[-1, 0], [-2, 0]], [[-1, -1], [-1, -2]]];
  const DOOR_ROWS = { closed: ['ooooo', 'oOoOo', 'oOOOo', 'ooOoo', 'ooooo'], open: ['XXXXX', 'XXXXX', 'XXXXX', 'XXXXX', 'XXXXX'], leaf: ['o', 'o', 'o', 'o', 'o'] };
  const CUCKOO_ROWS = {
    quiet: ['p.NNN..', 'NNNNNN.', '.BBBBB.', '.BBXBoo', '.BBBBB.', 'bBBBBB.', '.bWWWb.'],
    calls: ['p.NNN..', 'NNNNNN.', '.BBBBoo', '.BBXB..', '.BBBBoo', 'bBBBBB.', '.bWWWb.'],
  };
  const SONG = { first: 0.32, gap: 0.56, call: 0.3, end: 0.35 }; // seconds
  const PEEK_AFTER = [3, 5]; // answers
  const PENDULUM = { length: 9, seconds: 1.5, swing: 2.3, leans: [-2, -1, 0, 1, 2] };

  const drawClock = (light) => {
    const { wood, green, plaster, blue, red, gold, brown } = PALETTE;
    const { door, face } = CLOCK;
    const pictures = (all, colors, outline) => Object.fromEntries(Object.entries(all).map(([name, rows]) => [name, light(pictureOf(rows, colors, outline))]));
    const house = light(pictureOf(CLOCK_ROWS, { r: red[3], S: wood[2], s: wood[1], W: wood[3], t: wood[4], g: green[3], G: green[2], f: plaster[4], d: brown[0] }));
    const doors = pictures(DOOR_ROWS, { o: wood[3], O: red[2], X: brown[0] }, null);
    const drawFace = (hand) => {
      const layer = together(house.width, house.height, [[house], [doors.closed, door.x - 1, door.y - 1]]);
      [[0, 0], ...hand].forEach(([across, down]) => layer.dot(face.x + across, face.y + down, SOFT_OUTLINE));
      return layer;
    };
    const drawRod = (lean) => {
      const layer = new PixelLayer(5, PENDULUM.length - 1);
      for (let i = 1; i < PENDULUM.length; i += 1) layer.dot(2 + Math.round((lean * i) / PENDULUM.length), i - 1, SOFT_OUTLINE);
      return layer;
    };
    return {
      doors,
      faces: HANDS.map(drawFace),
      rods: PENDULUM.leans.map(drawRod),
      bird: pictures(CUCKOO_ROWS, { N: red[3], p: '#ffffff', W: '#ffffff', B: blue[4], b: blue[3], X: OUTLINE, o: gold[3] }),
      bob: light(pictureOf(['LGG', 'GGg', 'Ggg'], { L: gold[4], G: gold[3], g: gold[2] })),
      cone: light(pictureOf(['Nn', 'nN', 'Nn', '.n'], { N: brown[3], n: brown[2] })),
    };
  };

  class Clock extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, UNVEIL_SECONDS + 1.4);
      Object.assign(this, drawClock(tintDecor));
      this.song = null; // { time, calls }
      this.handAt = hall.game.decisions;
      this.peekAfter = Math.floor(randomBetween(...PEEK_AFTER));
      this.state = hall.game.state;
      if (wait !== null) this.isNew = true;
    }

    live(delta, { game, isQuiet }) {
      if (this.isNew && this.age > UNVEIL_SECONDS - 0.1) {
        this.isNew = false;
        this.sing(1);
      }
      const isDayOver = game.state === 'evening' && this.state !== 'evening';
      if (this.state === 'reacting' && game.state === 'arriving') this.peekAfter -= 1;
      this.state = game.state;
      this.handAt += clamp(game.decisions - this.handAt, -delta * 14, delta * 5);
      if (isDayOver) this.sing(3);
      else if (this.peekAfter <= 0 && isQuiet && !this.song) {
        this.peekAfter = Math.floor(randomBetween(...PEEK_AFTER));
        this.sing(1);
      }
      if (!this.song) return;
      this.song.time += delta;
      if (this.song.time > this.lengthOf(this.song.calls)) this.song = null;
    }

    lengthOf(calls) {
      return SONG.first + calls * SONG.gap + SONG.end;
    }

    sing(calls) {
      this.song = { time: 0, calls };
      sound.play('card', { volume: 0.08, tone: 5 });
      for (let i = 0; i < calls; i += 1) sound.play('cluck', { volume: calls > 1 ? 0.13 : 0.07, tone: 6 - (i === calls - 1 ? 3 : 0), delay: SONG.first + i * SONG.gap });
    }

    draw(painter) {
      const { x, y } = CLOCK;
      if (this.age < UNVEIL_SECONDS) unveil(painter, { x: x - 1, y, width: 17, height: 30 }, this.age, () => this.drawHanging(painter));
      else this.drawHanging(painter);
    }

    drawHanging(painter) {
      const { x, y, door } = CLOCK;
      this.drawWeights(painter);
      painter.stamp(this.faces[Math.round(this.handAt) % HANDS.length], x, y);
      if (this.song) this.drawBird(painter, x + door.x - 1, y + door.y - 1);
    }

    drawBird(painter, left, top) {
      const { song } = this;
      const { first, gap, end } = SONG;
      const length = this.lengthOf(song.calls);
      const opened = Math.min(shareOf(song.time, 0, 0.12), 1 - shareOf(song.time, length - 0.1, 0.1));
      const out = Math.min(shareOf(song.time, 0.1, 0.2), 1 - shareOf(song.time, length - end, 0.2));
      if (opened > 0.3) {
        painter.stamp(this.doors.open, left, top);
        [left - 1.5, left + 5.5].forEach((x) => painter.stamp(this.doors.leaf, x, top));
      }
      if (out === 0) return;
      const beat = (song.time - first) / gap;
      const isCalling = beat >= 0 && beat < song.calls && (beat % 1) * gap < SONG.call;
      const bow = isCalling ? arch(((beat % 1) * gap) / SONG.call) : 0;
      const picture = this.bird[isCalling ? 'calls' : 'quiet'];
      const paint = () => painter.stamp(picture, left - 1, top - 2 + 3 * (1 - overshoot(out)) + bow * 1.1);
      if (out < 0.6) painter.within(left + 1, top + 1, 5, 5, paint);
      else paint();
    }

    drawWeights(painter) {
      const { x, y, pivot } = CLOCK;
      const isStill = wantsLessMotion.matches;
      const drift = isStill ? 0 : Math.sin(this.time / 23);
      [[2, 7 + 2.6 * drift], [11, 7 - 2.6 * drift]].forEach(([across, length]) => {
        painter.rect(x + across + 0.5, y + pivot.y - 1, 1, length, SOFT_OUTLINE);
        painter.stamp(this.cone, x + across - 1, y + pivot.y - 2 + length);
      });
      const swing = isStill ? 0 : PENDULUM.swing * Math.sin((this.time * 2 * Math.PI) / PENDULUM.seconds);
      painter.stamp(this.rods[Math.round(swing) + 2], x + pivot.x - 2, y + pivot.y);
      painter.stamp(this.bob, x + pivot.x - 2 + swing, y + pivot.y + PENDULUM.length - 3);
    }
  }

  // ---- the parliament of the mice
  const MOUSE_DOOR = { x: 130, y: 62, middle: 134.5 };
  const MOUSE_DOOR_ROWS = ['...www...', '..wXXXw..', '.wXXXXXw.', '.wXXXXXw.', '.wXXXXXw.', '.wXXXXXw.', '.wXXXXXw.', '.wXXXXXw.', 'sssssssss'];
  const LEAF_ROWS_OF_DOOR = {
    closed: ['.DDd.', 'DDDDd', 'DDDDd', 'DyDgd', 'DDDDd', 'DDDDd', 'DDDDd'],
    ajar: ['.Dd..', 'DDd..', 'DDd..', 'DDg..', 'DDd..', 'DDd..', 'DDd..'],
    open: ['.....', 'd....', 'd....', 'd....', 'd....', 'd....', 'd....'],
  };
  const SPEAKER_MOUSE = { looks: ['P...P', 'P333P', '3X3X3', '.3p3.', '.GGG.', '33O33'], blinks: ['P...P', 'P333P', '32323', '.3p3.', '.GGG.', '33O33'] };
  const CHEESE_ROWS = ['......LL', '....LLYY', '..LLYYyY', 'LLYyYYYY', 'YYYYYyYY'];
  const MICE = { every: [26, 60], look: 4.6, pace: 13, from: 211, pause: 1.1 };

  class MouseDoor extends Newcomer {
    constructor(wait, hall) {
      super(wait, hall, UNVEIL_SECONDS);
      const { wood, warm, gold, brown, stone, green } = PALETTE;
      this.frame = tintDecor(pictureOf(MOUSE_DOOR_ROWS, { w: wood[3], X: brown[0], s: warm[4] }));
      const colors = { D: green[2], d: green[1], y: gold[4], g: gold[3] };
      this.leaves = Object.fromEntries(Object.entries(LEAF_ROWS_OF_DOOR).map(([name, rows]) => [name, tintDecor(pictureOf(rows, colors, null))]));
      const fur = { ...MOUSE_COLORS, P: PALETTE.pink[2], p: PALETTE.pink[3], 2: stone[1], G: gold[3], O: gold[4] };
      this.speaker = Object.fromEntries(Object.entries(SPEAKER_MOUSE).map(([name, rows]) => [name, pictureOf(rows, fur, null)]));
      this.carriers = MOUSE_FRAMES.map((rows) => mirrored(pictureOf(rows.map((row, y) => (y === 2 ? `${row.slice(0, 3)}G${row.slice(4)}` : row)), fur)));
      this.cheese = pictureOf(CHEESE_ROWS, { L: gold[4], Y: gold[3], y: gold[2] });
      tintLayer(this.cheese, 0.25);
      this.lamp = tintDecor(pictureOf(['k', 'y', 'y'], { k: wood[1], y: gold[2] }));
      this.untilGuest = wait === null ? randomBetween(8, 25) : 2.5;
      this.visit = null; // { kind: 'look' or 'cheese', time, x, pauseLeft }
      this.visits = 0;
    }

    // What the cat looks at: { x }
    get guest() {
      return this.visit ? { x: this.visit.kind === 'look' ? MOUSE_DOOR.middle : this.visit.x } : null;
    }

    arrive() {
      [0.15, 0.4, 0.65].forEach((delay, i) => sound.play('hammer', { volume: 0.06, tone: 9 + i, delay }));
    }

    rest() {
      this.visit = null;
    }

    live(delta, hall) {
      if (this.visit) {
        this.moveGuest(delta);
        return;
      }
      if (hall.isNight) return;
      this.untilGuest -= delta;
      if (this.untilGuest > 0 || (!hall.isQuiet && this.untilGuest > -20) || hall.mouse) return;
      this.untilGuest = randomBetween(...MICE.every);
      this.visits += 1;
      this.visit = { kind: this.visits % 3 === 2 ? 'cheese' : 'look', time: 0, x: MICE.from, pauseAt: randomBetween(166, 176), pauseLeft: MICE.pause };
    }

    moveGuest(delta) {
      const { visit } = this;
      visit.time += delta;
      if (visit.kind === 'look') {
        if (visit.time > MICE.look) this.visit = null;
        return;
      }
      if (visit.x < visit.pauseAt && visit.pauseLeft > 0) {
        visit.pauseLeft -= delta; // they put it down and breathe
        return;
      }
      visit.x -= MICE.pace * delta;
      if (visit.x < MOUSE_DOOR.middle - 26) this.visit = null;
    }

    // From 0 (closed) to 1.
    openness() {
      const { visit } = this;
      if (!visit) return 0;
      if (visit.kind === 'look') return Math.min(shareOf(visit.time, 0, 0.35), 1 - shareOf(visit.time, MICE.look - 0.35, 0.3));
      return Math.min(shareOf(MOUSE_DOOR.middle + 34 - visit.x, 0, 5), 1 - shareOf(MOUSE_DOOR.middle - 18 - visit.x, 0, 4));
    }

    draw(painter) {
      const { x, y } = MOUSE_DOOR;
      if (this.age < UNVEIL_SECONDS) unveil(painter, { x: x - 2, y: y - 4, width: 15, height: 16 }, this.age, () => this.drawStanding(painter));
      else this.drawStanding(painter);
    }

    drawStanding(painter) {
      const { x, y } = MOUSE_DOOR;
      const open = this.openness();
      painter.stamp(this.frame, x - 1, y - 1);
      if (open > 0.2) painter.rect(x + 2, y + 5, 5, 3, 'rgba(255, 196, 92, 0.3)');
      painter.stamp(this.leaves[open < 0.25 ? 'closed' : open < 0.75 ? 'ajar' : 'open'], x + 1, y);
      if (this.visit?.kind === 'look') this.drawSpeaker(painter, x + 2, y + 1);
      painter.stamp(this.lamp, x + 3, y - 5);
      if (this.visit?.kind === 'cheese') this.drawCheese(painter, x + 2);
    }

    // He looks out, nods to the king with his chain of office, and goes back to his files.
    drawSpeaker(painter, left, top) {
      const { time } = this.visit;
      const out = smooth(shareOf(time, 0.35, 0.5)) * (1 - smooth(shareOf(time, MICE.look - 0.95, 0.45)));
      const nod = arch(shareOf(time, 2.1, 0.5)) * 1.2 + arch(shareOf(time, 2.7, 0.45)) * 0.7;
      const isBlinking = time % 1.9 > 1.78 || nod > 0.6;
      painter.within(left, top, 5, 7, () => painter.stamp(this.speaker[isBlinking ? 'blinks' : 'looks'], left - 1 + 5 * (1 - out), top + nod));
    }

    // Two mice with a cheese on their backs. Behind the left side of the door frame they are inside.
    drawCheese(painter, edge) {
      const { x, pauseLeft, pauseAt } = this.visit;
      const isResting = x < pauseAt && pauseLeft > 0;
      const step = Math.floor(x / 1.5);
      const breath = isResting ? 0.35 * Math.sin(pauseLeft * 15) ** 2 : 0;
      const floor = MOUSE_FLOOR - 5;
      const upTheStep = (left) => smooth(shareOf(edge + 11 - left, 0, 9)); // each of them climbs over it, the cheese has to come down for that
      const paint = () => {
        painter.stamp(this.cheese, x + 1, floor - 4.4 + (isResting ? 0.6 : 0.5 * Math.sin(x * 1.1)) - 0.5 * upTheStep(x + 1));
        [0, 11].forEach((behind, i) => painter.stamp(this.carriers[isResting ? 0 : (step + i) % 2], x + behind - 4, floor - breath - 5 * upTheStep(x + behind - 4)));
      };
      if (x < edge + 6) painter.within(edge, floor - 8, 60, 16, paint);
      else paint();
    }

    // The little lamp is always lit; in the dark one sees how far its light goes.
    drawLight(painter) {
      const { evening } = this.hall;
      if (this.age < UNVEIL_SECONDS) return;
      const { x, y } = MOUSE_DOOR;
      const flicker = wantsLessMotion.matches ? 1 : 0.92 + 0.08 * Math.sin(this.time * 6.1) * Math.sin(this.time * 2.7);
      painter.faded(0.5 + 0.5 * evening, () => painter.rect(x + 4, y - 3, 1, 2, PALETTE.gold[4]));
      if (evening > 0.05) glowAt(painter, x + 4, y - 2.5, evening * flicker);
    }
  }

  Keepsakes.more.push(
    { fact: 'rainbow-outside', layer: 'sky', shines: true, make: (wait, hall) => new Rainbow(wait, hall) },
    { fact: 'train-outside', layer: 'crest', shines: true, make: (wait, hall) => new Train(wait, hall) },
    { fact: 'statue-outside', layer: 'meadow', make: (wait, hall) => new Statue(wait, hall) },
    { fact: 'circus-outside', layer: 'meadow', shines: true, make: (wait, hall) => new Circus(wait, hall) },
    { fact: 'snow-outside', layer: 'meadow', shines: true, make: (wait, hall) => new Winter(wait, hall) },
    { fact: 'ship-in-bottle', layer: 'wall', shines: true, make: (wait, hall) => new Bottle(wait, hall) },
    { fact: 'clock-in-hall', layer: 'wall', make: (wait, hall) => new Clock(wait, hall) },
    { fact: 'mouse-door', layer: 'floor', shines: true, make: (wait, hall) => new MouseDoor(wait, hall) },
  );

  // ---- pictures for a card, near and bright
  const inDaylight = (layer) => layer;

  const drawCircusCard = () => {
    const { red, plaster, gold, purple, skin, orange, wood, blue } = PALETTE;
    const layer = new PixelLayer(44, 34);
    layer.outlined((part) => {
      part.rect(18, 5, 1, 9, wood[3]);
      part.map(PENNANT_ROWS[0], { B: gold[3], b: orange[2] }, 19, 5);
    });
    layer.stamp(pictureOf(TENT_ROWS, { R: red[3], r: red[2], W: plaster[4], w: plaster[2], g: gold[3], D: purple[1] }), 8, 13);
    BULBS.forEach(([x, y, name]) => layer.dot(9 + x, 14 + y, PALETTE[name][name === 'gold' ? 4 : 3]));
    layer.stamp(pictureOf(ACROBAT_ROWS.star, { s: skin[3], f: skin[3], h: red[2], c: blue[3], C: gold[3], k: blue[2] }), 32, 4);
    [['gold', 0, 12], ['blue', 3, 3], ['red', 10, 0]].forEach(([name, x, y]) => layer.stamp(pictureOf(['.L.', 'LCc', '.c.'], { L: PALETTE[name][4], C: PALETTE[name][3], c: PALETTE[name][2] }), x, y));
    return layer;
  };

  // The bird comes out on a spring.
  const drawClockCard = () => {
    const { faces, rods, bird, bob, cone, doors } = drawClock(inDaylight);
    const { door } = CLOCK;
    const layer = new PixelLayer(27, 32);
    [[3, 9], [13, 5]].forEach(([x, length]) => {
      layer.rect(x, 16, 1, length, OUTLINE);
      layer.stamp(cone, x - 2, 15 + length);
    });
    const spring = new PixelLayer(12, 4);
    spring.outlined((part) => part.map(['.s.s.s.s', 's.s.s.s.'], { s: PALETTE.gold[3] }, 1, 1));
    return together(27, 32, [
      [layer], [rods[3], 6, 17], [bob, 8, 25], [faces[1], 1, 1], [doors.open, door.x, door.y], [doors.leaf, door.x - 1, door.y], [spring, 9, 6], [bird.calls, 17, 2],
    ]);
  };

  const drawStatueCard = () => {
    const { grey, warm, gold, stone, orange, white } = PALETTE;
    const colors = { ...rampLetters([grey[0], ...grey.slice(1, 4), white[3]]), 5: warm[4], 6: warm[2], 7: warm[3], k: OUTLINE, G: gold[3], g: gold[2], r: gold[1] };
    return together(20, 26, [[pictureOf(STATUE_ROWS, colors), 0, 4], [pictureOf(BIRD_ROWS.sits, { b: stone[2], o: orange[3] }), 6, 0]]);
  };

  const drawMouseDoorCard = () => {
    const { wood, warm, gold, stone, green, pink } = PALETTE;
    const fur = { ...MOUSE_COLORS, P: pink[2], p: pink[3], 2: stone[1], G: gold[3], O: gold[4] };
    const carrier = mirrored(pictureOf(MOUSE_FRAMES[0], MOUSE_COLORS));
    const speaker = new PixelLayer(5, 6);
    speaker.map(SPEAKER_MOUSE.looks, fur, 0, 0);
    return together(40, 20, [
      [drawGlow([5, 3], '255, 206, 110', 0.3), 1, 0], [pictureOf(MOUSE_DOOR_ROWS, { w: wood[3], X: gold[1], s: warm[4] }), 1, 7], [pictureOf(LEAF_ROWS_OF_DOOR.open, { d: green[2] }, null), 2, 7],
      [speaker, 4, 10], [pictureOf(['k', 'y', 'y'], { k: wood[1], y: gold[4] }), 5, 3],
      [pictureOf(CHEESE_ROWS, { L: gold[4], Y: gold[3], y: gold[2] }), 22, 8], [carrier, 17, 13], [carrier, 28, 13],
    ]);
  };

  const drawTrainCard = () => {
    const { red, wood, black, gold, white, blue, skin, brown } = PALETTE;
    const colors = {
      h: wood[1], k: gold[3], K: black[2], y: gold[3], G: gold[2], L: red[4], l: red[2], C: red[3], c: red[2], d: red[1], 4: '#ffffff', 3: white[3], 2: white[1], r: white[2], b: blue[2],
      a: gold[2], o: brown[2], f: skin[3], W: '#ffffff', w: white[2], B: blue[4], N: blue[1],
    };
    const wheels = { n: black[1], N: wood[2], t: gold[3] };
    const vehicles = VEHICLES.map((vehicle, i) => drawVehicle({ ...vehicle, colors: i === 2 ? { ...colors, b: blue[3] } : colors }, 0, { light: inDaylight, outline: OUTLINE, wheelColors: wheels }));
    const layer = new PixelLayer(44, 28);
    [[41, 9, 2], [37, 5, 3], [31, 2, 4], [23, 0, 5]].forEach(([x, y, size]) => {
      layer.rect(x - 1, y, size + 2, size, white[2]);
      layer.rect(x, y - 1, size, size + 2, white[2]);
      layer.rect(x, y, size, size, '#ffffff');
    });
    [[2, 0], [1, 12], [0, 25]].forEach(([i, x]) => layer.stamp(vehicles[i], x, layer.height - vehicles[i].height + 1));
    return layer;
  };

  const drawSnowCard = () => {
    const { black, orange, gold, red, wood } = PALETTE;
    const colors = { ...rampLetters(SNOW), k: black[1], o: orange[2], g: gold[3], G: red[3], R: red[2], r: red[1], t: wood[1] };
    const layer = new PixelLayer(36, 26);
    layer.outlined((part) => {
      for (let y = 0; y < 5; y += 1) part.rect(5 - y - (y > 2 ? 0 : 1), 20 + y, 26 + 2 * y, 1, SNOW[y === 0 ? 4 : y < 3 ? 3 : 2]);
    });
    layer.outlined((part) => part.map(['....GG', '...tGR', '..t...', 'tt....'], colors, 21, 10));
    layer.stamp(pictureOf(SNOWMAN_ROWS, colors), 12, 7);
    [[4, 5], [9, 12], [2, 14], [27, 3], [32, 9], [30, 16], [8, 1], [20, 2]].forEach(([x, y]) => {
      layer.rect(x, y, 2, 2, SNOW[2]);
      layer.rect(x, y, 1, 1, SNOW[4]);
    });
    return layer;
  };

  const drawBottleCard = () => {
    const { back, fronts, ships, sailors } = drawBottle(inDaylight);
    const glass = new PixelLayer(back.width, back.height);
    glass.map(BOTTLE_SHAPE, { '#': '#d3ecfa' }, 1, 1);
    return together(back.width, back.height, [[glass], [back], [ships[1], SHIP.x - 1, SHIP.y - 1], [sailors[1], SAILOR.x, SAILOR.y], [fronts[0]]]);
  };

  // From the top of a tower into the town, with the stripe that has come off.
  const drawRainbowCard = () => {
    const { warm, roof, plaster, gold, blue } = PALETTE;
    const stripes = ['red', 'orange', 'gold', 'green', 'blue', 'purple'].map((name) => PALETTE[name][3]);
    const layer = new PixelLayer(44, 34);
    const middle = { x: 23, y: 30 };
    layer.outlined((part) => {
      for (let y = 1; y < 30; y += 1) {
        for (let x = 1; x < 43; x += 1) {
          const isWithin = (i) => ((x + 0.5 - middle.x) / (19.5 - i * 1.5)) ** 2 + ((y + 0.5 - middle.y) / (28.5 - i * 1.7)) ** 2 < 1;
          const stripe = isWithin(6) ? -1 : stripes.findLastIndex((_, i) => isWithin(i));
          if (stripe >= 0 && !(stripe === 5 && x < 21)) part.dot(x, y, stripes[stripe]);
        }
      }
      [0, 0, -1, -1, -2, -2, -1, -1, 0, 1, 1].forEach((across, y) => part.rect(20 + across, 10 + y, 2, 1, stripes[5]));
    });
    layer.outlined((part) => {
      [1, 5, 9].forEach((x) => part.rect(x, 13, 3, 2, warm[4]));
      part.rect(1, 15, 11, 3, warm[4]);
      part.rect(2, 18, 9, 15, warm[3]);
      part.rect(2, 18, 2, 15, warm[4]);
      part.rect(9, 18, 2, 15, warm[2]);
      part.rect(1, 17, 11, 1, warm[2]);
      part.rect(5, 21, 2, 4, blue[1]);
    });
    [[28, 25, blue], [36, 22, roof]].forEach(([x, y, ramp]) => layer.outlined((part) => {
      part.rect(x, y + 4, 7, 33 - y - 4, plaster[3]);
      part.rect(x + 5, y + 4, 2, 33 - y - 4, plaster[2]);
      [[2, 3], [1, 5], [0, 7], [0, 7]].forEach(([left, width], row) => part.rect(x + left, y + row, width, 1, ramp[row < 2 ? 3 : 2]));
      part.rect(x + 2, y + 6, 1, 2, gold[3]);
    }));
    return layer;
  };

  Object.assign(Keepsakes.cards, {
    'circus-outside': drawCircusCard,
    'clock-in-hall': drawClockCard,
    'statue-outside': drawStatueCard,
    'mouse-door': drawMouseDoorCard,
    'train-outside': drawTrainCard,
    'snow-outside': drawSnowCard,
    'ship-in-bottle': drawBottleCard,
    'rainbow-outside': drawRainbowCard,
  });
}

// A bright picture of what a story has left behind, at most 44 x 34 squares; null for a fact without a picture.
function drawKeepsakeCard(fact) {
  return Keepsakes.cards[fact]?.() ?? null;
}

// Where each of them stands, in squares of the room: from here something can fly to the counters. For what is outside
// it is a place in a window. The hen, the balloon, the train and the ghost move about, so theirs is one of many.
const KEEPSAKE_SPOTS = {
  'pip-lives-here': { x: 45, y: 100 },
  'egg-in-hall': { x: 102, y: 98 },
  'dragon-in-hall': { x: 102, y: 96 },
  'ghost-in-hall': { x: 84, y: 54 },
  'flags-in-hall': { x: 148, y: 17 },
  'cat-in-hall': { x: 83, y: 64 },
  'balloon-in-sky': { x: 115, y: 26 },
  'giant-on-hill': { x: 83, y: 38 },
  'lanterns-in-hall': { x: 131, y: 20 },
  'bean-1': { x: 98, y: 68 },
  'bean-2': { x: 98, y: 52 },
  'bean-3': { x: 98, y: 44 },
  'harbour-light': { x: 181, y: 40 },
  'kitchen-open': { x: 10, y: 48 },
  'circus-outside': { x: 150, y: 58 },
  'clock-in-hall': { x: 131, y: 38 },
  'statue-outside': { x: 118, y: 44 },
  'mouse-door': { x: 134, y: 66 },
  'train-outside': { x: 115, y: 44 },
  'snow-outside': { x: 177, y: 60 },
  'ship-in-bottle': { x: 114, y: 62 },
  'rainbow-outside': { x: 176, y: 38 },
};
