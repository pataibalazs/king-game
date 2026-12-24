// What belongs to guests/lodgers.js and stories-places.js: the things that the five stories leave behind, what happens in
// the hall after an answer, the promises for the newer places, and who has a letter from a neighbour.
// The five things: the embassy of the moles and the small alley on the floor before the throne, the carrot that speaks
// before the queue, the small day on the wall next to the throne, and the mayor on her balcony behind the left window.
{
  const { Keepsake, pictureOf, tintDecor, pale, drawGlow, drawStar, unveil, UNVEIL_SECONDS, FAR_EDGE } = Keepsakes.kit;
  const P = PALETTE;
  const W = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], Q: P.orange[1], p: P.pink[3], P: P.pink[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], H: P.stone[1], i: P.black[4], I: P.pink[4],
    d: P.dirt[3], D: P.dirt[2], e: P.dirt[1], E: P.dirt[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], V: P.purple[3], U: P.purple[2],
  };

  // Something with a time of its own. "every": seconds between two small shows, "show": how long one takes.
  class Lodger extends Keepsake {
    constructor(wait, hall, { every, show }) {
      super(wait);
      Object.assign(this, { hall, every, show });
      this.arrivalSeconds = UNVEIL_SECONDS;
      this.time = randomBetween(0, 20);
      this.showTime = Infinity;
      this.untilShow = wait === null ? randomBetween(4, 14) : 1.6;
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!this.isHere) return;
      if (!wasHere) this.arrive?.();
      if (wantsLessMotion.matches) {
        this.showTime = Infinity;
        return;
      }
      this.time += delta;
      this.showTime += delta;
      this.untilShow -= delta;
      if (this.untilShow > 0 || hall.isNight) return;
      this.untilShow = randomBetween(...this.every);
      this.showTime = 0;
      this.begin?.();
    }

    // From 0 to 1 and back again, with quick steps at both ends.
    get out() {
      if (this.showTime >= this.show) return 0;
      return Math.min(smooth(shareOf(this.showTime, 0, 0.3)), 1 - smooth(shareOf(this.showTime, this.show - 0.3, 0.3)));
    }

    unveiled(painter, area, paint) {
      if (this.age < UNVEIL_SECONDS) unveil(painter, area, this.age, paint);
      else paint();
    }

    draw() {} // those on the floor are drawn among the people, see "standing" below
  }

  // ---- the embassy of the moles: a hole with a flag and a bell. The ambassador looks out now and then.
  const HOLE = { x: 32, y: 110 };
  const HOLE_BACK = ['.....deeeeeed.....', '...EdkkkkkkkkeD...', '..EdkkkkkkkkkkkD..'];
  const HOLE_FRONT = ['.EdkkkkkkkkkkkkeD.', 'EddkkkkkkkkkkkkeDe', 'EEdddkkkkkkkkeDDDe', '.EddddddddddDDDee.', '..dDDDDDDDDDDeee..'];
  const FLAG = [['nUUUU...', 'nUUpUUU.', 'nUpppUUU', 'nUUpUUUU', 'n...UUU.', 'n.......', 'n.......', 'n.......', 'n.......'], ['n..UUU..', 'nUUUpUU.', 'nUUpppUU', 'nUUUpUUU', 'nUUU....', 'n.......', 'n.......', 'n.......', 'n.......']];
  const LITTLE_MOLE = ['...KKKK...', '...KJKK...', '...rrrr...', '.KKKKKKKK.', '..iiJJJj..', '.irrrirrr.', '.irbkrbkrp', '.iJrJJrppI', '.JJJJJjppp', 'iJJJJJJjj.', 'JJJJJJJjj.'];
  const BELL = ['mmmmm.', 'm..y..', 'm.yYg.', 'm.yyg.', 'myyygg', 'm..G..', 'm.....', 'm.....', 'm.....'];
  class MoleHole extends Lodger {
    constructor(wait, hall) {
      super(wait, hall, { every: [9, 20], show: 3.4 });
      this.back = pictureOf(HOLE_BACK, INK);
      this.front = pictureOf(HOLE_FRONT, INK);
      this.flags = FLAG.map((rows) => pictureOf(rows, INK));
      this.mole = pictureOf(LITTLE_MOLE, INK);
      this.bell = pictureOf(BELL, INK);
    }

    get y() {
      return HOLE.y;
    }

    arrive() {
      [0.1, 0.3, 0.5].forEach((delay, i) => sound.play('log1', { volume: 0.12, tone: -3 + i, delay }));
      sound.play('bell', { volume: 0.12, tone: 7, delay: 0.95 });
    }

    stand(painter) {
      this.unveiled(painter, { x: HOLE.x - 12, y: HOLE.y - 19, width: 26, height: 21 }, () => this.drawWhole(painter));
    }

    drawWhole(painter) {
      const { x, y } = HOLE;
      drawShadow(painter, x, y - 1, 10, 0.2);
      painter.stamp(this.flags[Math.floor(this.time * 1.7) % 2], x - 11, y - 15);
      painter.stamp(this.back, x - 10, y - 9);
      const up = this.out * 13;
      if (up > 0) painter.within(x - 7, y - 24, 16, 20, () => painter.stamp(this.mole, x - 5, y - 4 - up));
      painter.stamp(this.front, x - 10, y - 7);
      painter.stamp(this.bell, x + 8, y - 13);
    }
  }

  // ---- the carrot: this end is in the hall. When it is dark here, it is day over there.
  const CARROT = { x: 134, y: 110 };
  const CARROT_ROWS = [
    '..l......l...', '.LlL..l.Lll..', '..lLllLlLl...', '...lLlLll....', '...oaaoooOO..', '.oaaaooooooOO', 'oaaooooooooOO', 'oaaQQooooooOQ', 'oaooooooooOOQ', '.oaoooooQQOO.', '.eoooooooOOe.', 'eDeOOOOOOQeDe', '.EDeeeeeeeDE.',
  ];
  const HORN = [['......YYy', '....YyyGy', '..yyygGky', 'yyyyggkky', 'gg.ggGkky', '....ggGky', '......ggy'], ['.....YYy', '...YyyGy', '.yyygGky', 'yyygkkky', 'g.ggGkky', '...ggGky', '.....ggy']];
  class SpeakingCarrot extends Lodger {
    constructor(wait, hall) {
      super(wait, hall, { every: [8, 18], show: 2.6 });
      this.shines = true;
      this.picture = pictureOf(CARROT_ROWS, INK);
      this.horns = HORN.map((rows) => pictureOf(rows, INK));
      this.word = pictureOf(['WWWWWW', 'WkWkWk', 'WWWWWW', '.W....'], { W, k: P.stone[1] });
      this.glow = drawGlow([8, 5, 3], '255, 236, 150', 0.16);
    }

    get y() {
      return CARROT.y;
    }

    arrive() {
      sound.play('treefall', { volume: 0.16, tone: 3 });
      sound.play('win', { volume: 0.1, tone: -4, delay: 0.8 });
    }

    begin() {
      if (this.hall.isQuiet) sound.play('chatter-ask', { volume: 0.05, tone: 9 });
    }

    stand(painter) {
      this.unveiled(painter, { x: CARROT.x - 9, y: CARROT.y - 17, width: 24, height: 19 }, () => this.drawWhole(painter));
    }

    drawWhole(painter) {
      const { x, y } = CARROT;
      drawShadow(painter, x, y - 1, 8, 0.2);
      painter.stamp(this.picture, x - 7, y - 14);
      const isSpeaking = this.out > 0 && Math.floor(this.showTime * 7) % 2 === 1;
      painter.stamp(this.horns[isSpeaking ? 1 : 0], x + 3, y - 15);
      if (this.out < 1) return;
      const share = shareOf(this.showTime, 0.3, this.show - 0.6);
      painter.faded(Math.min(1, share * 6, (1 - share) * 4), () => painter.stamp(this.word, x + 12, y - 20 - Math.round(share * 4)));
    }

    drawNight(painter, darkness) {
      const strength = Math.min(1, darkness * 1.6);
      painter.faded(strength, () => {
        painter.stamp(this.glow, CARROT.x + 2, CARROT.y - 19);
        [[8, -14, 2, 5], [7, -12, 1, 3]].forEach(([x, y, width, height]) => painter.rect(CARROT.x + x, CARROT.y + y, width, height, P.gold[4]));
      });
    }
  }

  // ---- the small alley. It sleeps most of the time, curled up like a cat.
  const ALLEY = { x: 62, y: 110 };
  const ALLEY_ROWS = [
    '...........................', '....rr.............G.......', '...rRRr...........yYy......', '..rRRRRr....bb....yYy......', '..fffffA...bBBb...GGG......', '..fkkfkA..bBBBBb...x.......', '..fffffA..ppppPP...x.......', '..ffmMfA..pkkpkP...x.SSSs..',
    '.SSSSSSSSSppppPPSSSxSSssss.', 'SssxsssxssppmMPPssxssssxsHx', 'sxsssxsssxsssxsssxsssxssxHx', 'xHHHHHHHHHHHHHHHHHHHssxsxHx', '.xxxsssxssxsssxsssxsssxsHx.', '...xxxxxxxxxxxxxxxxxxxxxx..',
  ];
  class SmallAlley extends Lodger {
    constructor(wait, hall) {
      super(wait, hall, { every: [10, 24], show: 2.2 });
      this.shines = true;
      this.asleep = pictureOf(ALLEY_ROWS, INK);
      this.awake = pictureOf(ALLEY_ROWS.map((row) => row.replace(/k/g, 'Y')), INK);
      this.glow = drawGlow([7, 5, 3], '255, 206, 110', 0.16);
    }

    get y() {
      return ALLEY.y;
    }

    arrive() {
      sound.play('housepop', { volume: 0.2, tone: 6, delay: 0.5 });
    }

    stand(painter) {
      this.unveiled(painter, { x: ALLEY.x - 15, y: ALLEY.y - 16, width: 30, height: 18 }, () => this.drawWhole(painter));
    }

    drawWhole(painter) {
      const isAwake = this.out > 0 || this.hall.evening > 0.5;
      const hop = this.showTime < this.show ? Math.abs(Math.sin(this.showTime * 9)) * 1.6 * Math.max(0, 1 - this.showTime / 1.1) : 0;
      const breath = Math.sin(this.time * 1.8) > 0.4 && !wantsLessMotion.matches ? 0.4 : 0;
      drawShadow(painter, ALLEY.x, ALLEY.y - 1, 13, 0.22);
      painter.stamp(isAwake ? this.awake : this.asleep, ALLEY.x - 14, ALLEY.y - 15 - Math.max(hop, breath));
    }

    drawNight(painter, darkness) {
      painter.faded(Math.min(1, darkness * 1.6), () => {
        painter.stamp(this.glow, ALLEY.x - 1, ALLEY.y - 19);
        painter.rect(ALLEY.x + 5, ALLEY.y - 12, 3, 2, P.gold[4]);
        [[-10, -9, 2], [-7, -9, 1], [-2, -7, 2], [1, -7, 1]].forEach(([x, y, width]) => painter.rect(ALLEY.x + x, ALLEY.y + y, width, 1, P.gold[3]));
      });
    }
  }

  // ---- the small day on the wall. It peeps out from behind its own sheet.
  const DAY = { x: 68, y: 22 };
  const DAY_SHEET = ['.s....s.', 'RRRRRRRR', 'RrrrrrrR', 'WWWWWWWw', 'WWWWWWWw', 'WWWWWWWw', 'WvWvWvWw', 'WWWWWWWw', 'WvWvWWWw', 'WWWWWWwv', 'wwwwwwv.'];
  const DAY_FACE = { open: ['...yy...', 'y.YYYY.y', '.YYYYYY.', '.YkYYkY.', '.YkYYkY.', 'yYYrrYYy'], shut: ['...yy...', 'y.YYYY.y', '.YYYYYY.', '.YYYYYY.', '.YkYYkY.', 'yYYrrYYy'] };
  class DayOnWall extends Lodger {
    constructor(wait, hall) {
      super(wait, hall, { every: [8, 19], show: 3 });
      this.sheet = tintDecor(pictureOf(DAY_SHEET, INK));
      this.faces = Object.fromEntries(Object.entries(DAY_FACE).map(([name, rows]) => [name, tintDecor(pictureOf(rows, INK))]));
    }

    arrive() {
      sound.play('shimmer', { volume: 0.2, tone: 4 });
    }

    draw(painter) {
      this.unveiled(painter, { x: DAY.x - 6, y: DAY.y - 6, width: 12, height: 20 }, () => {
        const up = this.out * 6;
        const face = this.showTime % 1.3 > 1.15 ? this.faces.shut : this.faces.open;
        if (up > 0) painter.within(DAY.x - 6, DAY.y - 8, 12, 9, () => painter.stamp(face, DAY.x - 5, DAY.y - up));
        painter.stamp(this.sheet, DAY.x - 5, DAY.y);
      });
      if (this.out < 1) return;
      const age = shareOf(this.showTime, 0.4, 0.8);
      if (age < 1) drawStar(painter, DAY.x + 5, DAY.y - 3, age);
    }
  }

  // ---- the mayor on her balcony, behind the left window
  const BALCONY = { x: 10, y: 61 };
  const RAIL = ['ssssssssssssssss', 'xrrrryyyyyyrrrrx', 'xRrrryyYYyyrrrRx', 'xRrrrryyyyrrrrRx', 'xRRrrrryyrrrrRRx', 'x.RR.RRRRRR.RR.x', 'xxxxxxxxxxxxxxxx'];
  const MAYOR = {
    quiet: ['..KKKK...', '.KKKKKKK.', '..WWWW...', '..WkWoo..', '..WWWaOO.', '...WWw...', '...WWw...', '...WWw...', '..yWWy...', '.WyyyyW..', 'WWWyyWWw.', 'WWWWWWWw.', 'wWWWWWww.'],
    honk: ['..KKKK...', '.KKKKKKK.', '..WWWW.oo', '..WkWoaa.', '..WWWqq..', '...WWaOO.', '...WWw...', '...WWw...', '..yWWy...', 'WWyyyyWWw', '.WWyyWWw.', 'WWWWWWWw.', 'wWWWWWww.'],
    bow: ['.........', '.........', '.........', '....KKKK.', '...KKKKKK', '....WWWW.', '....WkWoo', '...WWWWaO', '..yWWy...', '.WyyyyW..', 'WWWyyWWw.', 'WWWWWWWw.', 'wWWWWWww.'],
  };
  class MayorOutside extends Lodger {
    constructor(wait, hall) {
      super(wait, hall, { every: [8, 17], show: 2.6 });
      const colors = Object.fromEntries(Object.entries(INK).map(([letter, color]) => [letter, mixColors(color, HAZE, 0.12)]));
      const paint = (rows) => pale(pictureOf(rows, colors, FAR_EDGE));
      this.rail = paint(RAIL);
      this.mayor = Object.fromEntries(Object.entries(MAYOR).map(([name, rows]) => [name, paint(rows)]));
      this.flag = paint(['nyy...', 'nyyyy.', 'nyWyyy', 'nWWWyy', 'nyyyyy', 'n..yyy', 'n.....', 'n.....', 'n.....', 'n.....']);
    }

    arrive() {
      sound.play('goose-happy', { volume: 0.12, tone: 6.7, delay: 0.8 });
    }

    begin() {
      if (this.hall.isQuiet) sound.play('goose-ask', { volume: 0.06, tone: 6.7 });
    }

    draw(painter) {
      const { x, y } = BALCONY;
      const isHonking = this.showTime < 1.2 && Math.floor(this.showTime * 6) % 2 === 0;
      const isBowing = this.showTime > 1.5 && this.showTime < this.show;
      const rise = this.age < UNVEIL_SECONDS ? (1 - smooth(shareOf(this.age, 0.3, 0.7))) * 13 : 0;
      painter.within(x - 9, y - 28, 18, 28, () => painter.stamp(this.mayor[isBowing ? 'bow' : isHonking ? 'honk' : 'quiet'], x - 9, y - 20 + rise));
      painter.stamp(this.flag, x + 1, y - 18);
      painter.stamp(this.rail, x - 9, y - 8);
      if (isHonking) [[1, -21, 2], [2, -19, 3], [1, -17, 2]].forEach(([left, top, long]) => painter.rect(x + left, y + top + rise, long, 1, W));
    }
  }

  Keepsakes.more.push(
    { fact: 'mayor-outside', layer: 'meadow', make: (wait, hall) => new MayorOutside(wait, hall) },
    { fact: 'day-in-hall', layer: 'wall', make: (wait, hall) => new DayOnWall(wait, hall) },
    { fact: 'mole-embassy', layer: 'floor', make: (wait, hall) => new MoleHole(wait, hall) },
    { fact: 'alley-in-hall', layer: 'floor', shines: true, make: (wait, hall) => new SmallAlley(wait, hall) },
    { fact: 'carrot-in-hall', layer: 'floor', shines: true, make: (wait, hall) => new SpeakingCarrot(wait, hall) },
  );

  // ---- pictures for the cards, near and bright
  const onCard = (width, height, draw) => () => {
    const layer = new PixelLayer(width, height);
    draw(layer);
    return layer;
  };
  Object.assign(Keepsakes.cards, {
    'mole-embassy': onCard(34, 28, (layer) => {
      layer.stamp(pictureOf(FLAG[0], INK), 2, 8);
      layer.stamp(pictureOf(HOLE_BACK, INK), 6, 17);
      layer.stamp(pictureOf(LITTLE_MOLE.slice(0, 10), INK), 11, 8);
      layer.stamp(pictureOf(HOLE_FRONT, INK), 6, 19);
      layer.stamp(pictureOf(BELL, INK), 26, 14);
    }),
    'carrot-in-hall': onCard(34, 24, (layer) => {
      layer.stamp(pictureOf(CARROT_ROWS, INK), 2, 8);
      layer.stamp(pictureOf(HORN[0], INK), 12, 7);
      layer.stamp(pictureOf(['WWWWWWWW', 'WkWkWkWW', 'WWWWWWWW', '.WW.....'], { W, k: P.stone[1] }), 22, 0);
    }),
    'alley-in-hall': onCard(30, 18, (layer) => layer.stamp(pictureOf(ALLEY_ROWS.map((row) => row.replace(/k/g, 'Y')), INK), 0, 1)),
    'mayor-outside': onCard(22, 24, (layer) => {
      layer.stamp(pictureOf(MAYOR.honk, INK), 5, 0);
      layer.stamp(pictureOf(RAIL, INK), 1, 13);
    }),
    'day-in-hall': onCard(20, 22, (layer) => {
      layer.stamp(pictureOf(DAY_FACE.open, INK), 5, 2);
      layer.stamp(pictureOf(DAY_SHEET, INK), 5, 7);
      [[1, 6], [16, 4], [17, 14], [1, 15]].forEach(([x, y]) => layer.rect(x, y, 2, 2, P.gold[4]));
    }),
  });
  Object.assign(KEEPSAKE_SPOTS, {
    'mole-embassy': { x: 32, y: 103 }, 'carrot-in-hall': { x: 134, y: 102 }, 'alley-in-hall': { x: 62, y: 103 }, 'mayor-outside': { x: 12, y: 48 }, 'day-in-hall': { x: 68, y: 28 },
  });
  Object.assign(KEEPSAKE_GIFTS, {
    'mole-embassy': { name: 'An embassy for moles', about: 'They find coins from below. They keep the crumbs.', gift: { gold: 1 }, news: 'The moles found a coin from below. It has a small bite.' },
    'carrot-in-hall': { name: 'A carrot that speaks', about: 'Over there it is supper time, so they send a loaf.', gift: { bread: 1 }, news: 'A loaf came out of the carrot. It is still warm over there.' },
    'alley-in-hall': { name: 'A very small alley', about: 'It has two houses. Somebody always moves in.', gift: { people: 1 }, news: 'Somebody moved into the small alley. He has to bend a lot.' },
    'mayor-outside': { name: 'A mayor with a long neck', about: 'She takes one coin of tax and forgets from whom.', gift: { gold: 1 }, isFar: true, news: 'The mayor collected one coin of tax. She sat on it all night.' },
    'day-in-hall': { name: 'The extra day', about: 'On that day everybody has time to chop some wood.', gift: { wood: 1 }, news: 'Somebody chopped a log on the extra day. It took no time.' },
  });
  Object.assign(TALE_NAMES, {
    'place-moles': 'The People Downstairs', 'place-carrot': 'The Carrot without End', 'place-street': 'A Street on Holiday', 'place-mayor': 'A Goose in the Town Hall', 'place-day': 'The Day That Was Left Over',
  });
  Object.assign(ENDINGS, {
    'place-moles-embassy': { yes: 'Please Ring Softly' },
    'place-moles-sunday': { yes: 'King of Up and Down', no: 'Long Live the Turnip' },
    'place-carrot-tube': { yes: 'Hello Up There' },
    'place-carrot-snap': { yes: 'Nine Carts of Soup', no: 'The Orange Bridge' },
    'place-street-alley': { yes: 'Two Steps Long' },
    'place-street-tour': { yes: 'Kisses, Number Nine', no: 'Salt on the Chimneys' },
    'place-mayor-chain': { yes: 'The Longest Honk' },
    'place-mayor-eggs': { yes: 'Five Small Voices', no: 'The Soft Police' },
    'place-mayor-south': { yes: 'As Far as the Bakery', no: 'Warm Down There. Honk' },
    'place-day-feast': { yes: 'Between Cake and Thursday' },
    'place-day-gift': { yes: 'Two Saturdays', no: 'A Day Off for One' },
  });

  // ---- what happens in the hall. A name with its details, as in happenings-plan.js.
  const small = (name, rows, colors = {}) => HallProps.fromRows(name, rows, { ...INK, ...colors });
  small('halfchair', ['nN....', 'nNnnnn', 'nN....', 'nNnnnn', 'nN....', 'nNNNNN', 'mM....', 'mM....']);
  small('halfhat', ['..fffF', '.ffffF', '.rrrrF', 'fffffF', 'NNNNNm']);
  small('soapbar', ['.pppppp.', 'pWppppPP', 'ppppppPP', 'pppppPPP', '.PPPPPP.']);
  small('signpaper', ['WWWWWWWW', 'WkWkkWkW', 'WkkWkWkW', 'WWWWWWWW', '...N....', '...N....', '...N....']);
  small('bone', ['W......W', 'WW....WW', '.WWWWWw.', 'WW....ww', 'W......w']);
  const what = (name) => (thing, count, more) => ({ name, what: thing, ...(count && { count }), ...more });
  const [fall, toss, rise, run, roll, fly, swarm, haunt, cart, pass, sprout, steps, wear] = ['fall', 'toss', 'rise', 'run', 'roll', 'fly', 'swarm', 'haunt', 'cart', 'pass', 'sprout', 'steps', 'wear'].map(what);
  const does = (name, more) => ({ name, ...more });
  const king = { place: 'king' };
  const confetti = fall('confetti', 46);

  Object.assign(GUEST_HAPPENINGS, {
    'penelope-halfprice': [{ yes: toss(['halfchair', 'halfhat'], 5) }, { yes: fall('log', 5) }, null, { yes: [confetti, toss('halfhat', 4)] }],
    'justus-evenpan': [{ yes: does('float', { up: 18, isBounce: true }) }, { yes: roll('stone', 0, { from: 'speaker' }) }, { yes: fall('bun', 8) }, { yes: does('sparkle', { color: 'gold' }) }],
    'barry-lightbreeze': [{ yes: does('wind', { what: ['strawhat', 'redhat', 'bluehat', 'greenhat'], strength: 'big' }), no: does('puffCloud', { over: 'speaker' }) }, { yes: null, no: does('wind', { what: ['leaf'], strength: 'small' }) }, { yes: rise('heart', 6), no: does('wind', { what: ['leaf', 'page', 'strawhat'], strength: 'big', dust: true }) }],
    'ramona-redvelvet': [{ yes: [does('spotlight'), does('crowd', { count: 7, isClapping: true })] }, { yes: [run('man', 0, { from: 'speaker' }), toss('tallhat', 2)] }, { yes: [does('dark', { isShort: true, hasStars: true }), rise('heart', 7)] }, { yes: rise('bubble', 9) }],
    'dreadmore-of-page-nine': [{ yes: does('dark', { eyes: 'cat', isShort: true }), no: fly('bat', 3) }, { yes: does('lightning'), no: does('dizzy') }, { yes: toss('button', 16) }, { yes: toss('page', 12), no: does('cloud', { color: 'smoke' }) }],
    'savonia-slipaway': [{ yes: [does('float', { up: 30, isBounce: true }), rise('bubble', 8)], no: toss('soapbar', 1, { rolls: true }) }, { yes: rise('bubble', 12) }, { yes: toss('carrot', 1, king) }, { yes: [rise('foam', 9), rise('bubble', 10)] }],
    'winifred-flue': [{ yes: does('cloud', { color: 'smoke' }), no: does('cloud', { color: 'soot' }) }, { yes: pass('ship') }, { yes: rise('zzz', 5) }, { yes: [does('cloud', { color: 'steam', size: 1.3 }), toss('sausage', 6)] }],
    'big-why': [{ yes: does('sparkle', { color: 'purple', place: 'king' }) }, { yes: does('dizzy', { who: 'king' }) }, { yes: does('fireworks', { count: 2 }) }],
    'milford-fiftyfeet': [{ yes: fall('shoe', 22) }, { yes: [does('dance'), does('quake', { strength: 0.4, hops: 3 })] }, { yes: does('float', { who: 'speaker', up: 12, isThrown: true }) }, { yes: does('cloud', { color: 'flour' }) }],
    'ferdinand-ting': [{ yes: does('shout', { sound: 'bell', size: 'small' }) }, { yes: [does('shout', { sound: 'bell', size: 'small' }), does('sleep')] }, { yes: [does('spotlight'), does('crowd', { count: 9, isClapping: true })] }, { yes: rise('note', 9) }],
    'herbert-the-weed': [{ yes: sprout('dandelion', 3), no: sprout('dandelion', 1) }, { yes: toss('coin', 9) }, { yes: sprout('dandelion', 7), no: does('dark', { isShort: true }) }, null],
    'crispin-nibbleleaf': [{ yes: toss('leaf', 14) }, { yes: rise('zzz', 4) }, { yes: steps('foot') }, { yes: [does('float', { up: 26 }), fly('butterfly', 7)] }],
    'noona-shadowhand': [{ yes: does('dark', { hasStars: true, isShort: true }) }, { yes: does('beam') }, { yes: run('snail'), no: run('snail') }, { yes: does('shout', { sound: 'bell', size: 'small' }) }],
    'gertrude-cluckmoo': [{ yes: roll('cheese', 0, { from: 'speaker' }) }, { yes: roll('turnip', 0, { from: 'speaker' }) }, { yes: fall('feather', 26) }, { yes: [run('gertrude-cluckmoo', 0, { from: 'left' }), fall('feather', 14)] }],
    'sir-roderick-underhorse': [{ yes: null }, { yes: confetti }, { yes: does('shout', { sound: 'bell', size: 'big' }) }, { yes: rise('heart', 8) }],
    'tatiana-of-the-eleven-eyes': [{ yes: does('dark', { eyes: 'cat', isShort: true }) }, { yes: does('sparkle', { color: 'purple' }) }, null, { yes: fall('potato', 10) }],
    'grandma-fossil': [{ yes: toss('bone', 7) }, { yes: does('sleep', { who: ['king', 'guard', 'waiting'] }) }, { yes: run('bonedog') }, { yes: rise('zzz', 7) }],
    'upton-down': [{ yes: [does('quake', { strength: 0.8 }), fall('redhat', 3), fall('bluehat', 3)], no: null }, { yes: does('rain', { isInside: true, isShort: true }) }, { yes: steps('paw') }, { yes: does('float', { who: 'king', up: 24 }), no: does('dizzy') }],
    'moritz-antlerby': [{ yes: does('shout', { size: 'big', hop: true }) }, { yes: rise('heart', 7) }, { yes: fall('scarf', 9), no: does('sneeze', { who: 'speaker' }) }, { yes: does('beam') }],
    'lottie-underbed': [{ yes: does('sneeze', { who: 'king' }), no: roll('carpet') }, { yes: [swarm('fluff', 26), does('sneeze', { who: 'king' })] }, null, { yes: does('cloud', { color: 'dust' }) }],
    'moira-the-moat': [{ yes: does('flood', { isShallow: true, boats: 'paperboat', count: 2 }) }, { yes: does('shout', { size: 'small' }) }, { yes: [does('flood', { drains: true }), rise('bubble', 6)], no: toss('drop', 14) }],
    'old-bedtime': [{ yes: does('sleep') }, { yes: does('sleep', { who: ['guard', 'waiting', 'hen'] }) }, { yes: [does('dark', { hasStars: true, isShort: true }), rise('zzz', 5)] }],
    'aurelia-holdfast': [{ yes: null }, { yes: fall('leaf', 24), no: fall('brownleaf', 10) }, { yes: toss('page', 7) }],
    'sigrid-sealfast': [{ yes: does('quake', { strength: 0.9, hops: 1 }) }, { yes: toss('stamp', 12) }, { yes: run('ant') }, { yes: [does('quake', { strength: 1, hops: 3 }), fall('stamp', 18)] }],
  });

  Object.assign(CHAPTER_HAPPENINGS, {
    'place-moles': { yes: fall('redsock', 8), no: does('quake', { strength: 0.6, hops: 2 }) },
    'place-moles-broom': { yes: toss('pie', 3, { to: 'speaker' }), no: does('quake', { strength: 0.9, hops: 3 }) },
    'place-moles-rug': { yes: toss('page', 6), no: roll('carpet') },
    'place-moles-dance': { yes: does('quake', { strength: 0.6, hops: 2 }), no: does('dance') },
    'place-moles-queen': { yes: does('beam'), no: does('dark', { isShort: true }) },
    'place-moles-embassy': { yes: [toss('clod', 14), does('crowd', { count: 7 })] },
    'place-moles-sunday': { yes: [fall('crown', 2), confetti], no: roll('turnip', 0, { from: 'speaker' }) },
    'place-carrot': { yes: toss('clod', 16), no: toss('leaf', 9) },
    'place-carrot-cellar': { yes: toss('clod', 10), no: fall('helmet', 4) },
    'place-carrot-pull': { yes: does('quake', { strength: 0.8, hops: 3 }), no: does('float', { up: 30, isThrown: true }) },
    'place-carrot-letter': { yes: toss('letter', 4), no: does('quake', { strength: 0.5 }) },
    'place-carrot-girl': { yes: does('sleep', { who: ['speaker'] }), no: toss('carrot', 5) },
    'place-carrot-tube': { yes: [does('shout', { echo: true, size: 'big' }), rise('note', 6)] },
    'place-carrot-snap': { yes: [does('quake', { strength: 0.7 }), fall('carrot', 22)], no: run('rabbit') },
    'place-street': { yes: cart('house', 3), no: fall('teapot', 5) },
    'place-street-turn': { yes: [does('quake', { strength: 0.8, hops: 3 }), rise('note', 5)], no: does('quake', { strength: 0.4 }) },
    'place-street-beach': { yes: toss('sardine', 6), no: does('shout', { size: 'big', sound: 'oom' }) },
    'place-street-castle': { yes: does('wind', { what: ['leaf', 'flaglet'], strength: 'big' }), no: rise('heart', 4) },
    'place-street-love': { yes: rise('heart', 10), no: does('dizzy') },
    'place-street-alley': { yes: [rise('heart', 6), confetti] },
    'place-street-tour': { yes: [cart('house', 3), toss('stamp', 10)], no: does('puffCloud', { over: 'speaker' }) },
    'place-mayor': { yes: [fall('flaglet', 26), does('crowd', { count: 7 })], no: does('sleep', { who: ['guard', 'waiting', 'hen'] }) },
    'place-mayor-goose': { yes: fall('feather', 14), no: fly('goose', 4) },
    'place-mayor-march': { yes: fly('goose', 8), no: toss('signpaper', 7) },
    'place-mayor-vote': { yes: toss('ticket', 12), no: toss('drop', 9) },
    'place-mayor-desk': { yes: fall('bun', 12), no: rise('zzz', 3) },
    'place-mayor-chain': { yes: [does('shout', { size: 'big', sound: 'drone' }), confetti] },
    'place-mayor-eggs': { yes: [run('duckling'), confetti], no: run('duckling') },
    'place-mayor-south': { yes: [fly('goose', 6), fall('bun', 6)], no: fly('goose', 9, { from: 'left' }) },
    'place-day': { yes: does('beam'), no: null },
    'place-day-door': { yes: toss('drop', 12), no: does('rain', { isShort: true }) },
    'place-day-lost': { yes: does('chase'), no: does('sleep') },
    'place-day-name': { yes: wear('tallhat'), no: null },
    'place-day-week': { yes: toss('page', 9), no: fall('page', 20) },
    'place-day-feast': { yes: [does('fireworks', { count: 3 }), confetti] },
    'place-day-gift': { yes: fall('snowball', 9), no: [does('sleep', { who: ['king', 'speaker'] }), rise('heart', 5)] },
  });

  // ---- people of other files who speak in the stories and give promises: the builders of the places, and some guests
  const builderOf = (place) => ROOM_BUILDERS.find((builder) => builder.place === place)?.person;
  const guestNamed = (id) => {
    const { name, rank, look } = CAST.find((guest) => guest.id === id);
    return { name, rank, look, ...CAST_VOICES[id] };
  };
  Object.assign(KNOWN_PEOPLE, {
    digby: builderOf('cellar'), sorrel: builderOf('garden'), theodora: builderOf('square'), jethro: builderOf('stable'), clarence: builderOf('trophies'),
    penelope: guestNamed('penelope-halfprice'), barry: guestNamed('barry-lightbreeze'), herbert: guestNamed('herbert-the-weed'), tatiana: guestNamed('tatiana-of-the-eleven-eyes'),
    lottie: guestNamed('lottie-underbed'), moira: guestNamed('moira-the-moat'),
  });

  // ---- how it goes on after a no to two of the guests
  Object.assign(CHAPTERS, {
    'lodger-barry-storm': {
      who: 'barry', mark: 'whoosh', after: 6,
      words: 'I was a storm for one day. I broke a fence and said sorry for nine hours! May I come home?',
      thanks: 'Fff! I have missed my little desk.', sorry: 'Then I blow ships. From behind, and gently.',
      change: { bread: 8, people: 2 }, changeIfRefused: { gold: 9 }, isLast: true,
      news: { yes: 'The small wind is back at the mill. The flour is glad.', no: 'A small wind pushes our ships now. He says excuse me.' },
    },
    'lodger-moira-stays': {
      who: 'moira', mark: 'row', after: 6,
      words: 'King Duncan sits by my water every day now, and sings to me. Badly! Shall I forgive him?',
      thanks: 'He fell in! That was the hug.', sorry: 'Then he has to learn a second song.',
      change: { gold: 9, people: 2 }, changeIfRefused: { people: 8 }, isLast: true,
      news: { yes: 'King Duncan fell into his moat. Both of them laughed.', no: 'King Duncan sings at the moat. The frogs have moved away.' },
    },
  });
  Object.assign(CHAPTER_HAPPENINGS, {
    'lodger-barry-storm': { yes: does('wind', { what: ['leaf'], strength: 'small' }), no: pass('ship') },
    'lodger-moira-stays': { yes: does('flood', { isShallow: true }), no: rise('note', 5) },
  });

  // ---- promises for the newer places. Those without an "offer" are given by a guest of lodgers.js.
  const byGuest = { grade: 'small' };
  const hasRoomToBuild = () => !kingdom.part('square')?.isFull;
  addErrands({
    halves: {
      who: 'penelope', place: 'market', task: 'Haggle at the market', goal: { deed: 'haggled', count: 2 }, gift: { gold: 5 }, friends: 4, ...byGuest,
      back: ['You looked at them for so long that they gave me TWO halves for one! Will you take a part?', 'It is half of a half. That is still something!', 'Then I give it to somebody who needs only half.'],
      news: ['The king haggled until half a chair was cheap.', 'Somebody got half a chair as a present. He leans.'],
    },
    weed: {
      who: 'herbert', place: 'garden', task: 'Water the garden', goal: { deed: 'water', count: 3 }, gift: { bread: 5 }, friends: 4, ...byGuest,
      back: ['Somebody watered me ON PURPOSE! I cried, and that watered me again! May I give you a seed?', 'It is me! In small! Put it anywhere. Everywhere!', 'Then I drop it. Oh dear. There. And there.'],
      news: ['A weed was watered on purpose. It is still smiling.', 'A weed has dropped some seeds. By mistake, it says.'],
    },
    sisters: {
      who: 'tatiana', place: 'cellar', task: 'Dig for seven sisters', goal: { deed: 'dig', count: 7 }, gift: { bread: 6 }, friends: 4, ...byGuest,
      back: ['You found my sisters! They have seventy-seven eyes, and all cry! May they thank you?', 'They all want to look at you. Do not blink first!', 'Then they only wink. It takes them all afternoon.'],
      news: ['Seven potatoes met again after a year in the dark.', 'Seventy-seven eyes winked at the king.'],
    },
    slide: {
      who: 'lottie', place: 'trophies', task: 'Dust the trophies', goal: { deed: 'dust', count: 3 }, gift: { gold: 4 }, friends: 4, ...byGuest,
      back: ['Wheee! They slide on the cups all day! One found this coin at the bottom. Is it yours?', 'It was in the big cup. With a very old biscuit.', 'Then they slide on the coin. It is even faster!'],
      news: ['Forty dust bunnies slide on the trophies. Wheee!', 'A dust bunny owns a coin now. He is the rich one.'],
    },
    onions: {
      who: 'basil', grade: 'small', place: 'cellar', task: 'Dig in the cellar', goal: { deed: 'dig', count: 5 }, gift: { bread: 5 }, friends: 3,
      offer: ['My best three onions rolled into the cellar and dug themselves in! Will you dig them out?', 'Bring a spoon! And something to cry into.', 'Then the soup stays happy. Soup must not be happy!', 'The onions are still down there, and they multiply! Will you dig those three out?'],
      back: ['Three onions! And they brought four more! Everybody cried so nicely. Will you take a pot?', 'Do not cry! Or do. It needs salt.', 'Then I cry alone. Into the soup. Mmm.'],
      news: ['The onion soup is ready. The whole kitchen is in tears.', 'The cook cried into the soup. It got a prize.'],
    },
    deeper: {
      who: 'digby', grade: 'middle', place: 'cellar', task: 'Go down in the mine', goal: { deed: 'depth', count: 4, best: true }, gift: { gold: 6, wood: 2 }, friends: 6,
      offer: ['My lamp fell down the shaft and still shines, very small! Will you go down four floors?', 'If you hear singing, that is the lamp. Or a mole.', 'Then I look at it from here. Good night, lamp!', 'The lamp down there blinks at me every evening! Will you go down four floors and get it?'],
      back: ['My lamp! It has seen things. It wants to pay you in gold. May it?', 'It found that by itself. Lamps see everything.', 'Then it buys oil. The good kind.'],
      news: ['A lamp came back from the deep. It is very quiet now.', 'A lamp drinks only the good oil since its trip.'],
    },
    thirsty: {
      who: 'sorrel', grade: 'small', place: 'garden', task: 'Water the plants', goal: { deed: 'water', count: 4 }, gift: { bread: 3, people: 2 }, friends: 3,
      offer: ['I sprained my watering arm while waving at a pumpkin! Will you water four plants for me?', 'Talk to them, too! But not about salad.', 'Then I ask the rain. It never writes back.', 'The plants have started to spit at me, Your Majesty! Will you water just four of them?'],
      back: ['They stand up straight, and one saluted! Will you take these? They are from the pumpkin.', 'He says you pour like a real king.', 'Then he puts it back. He is a good pumpkin.'],
      news: ['The plants salute the king now. The pumpkin started it.', 'A pumpkin wanted to give a present. It rolled home.'],
    },
    tea: {
      who: 'amara', grade: 'small', place: 'garden', task: 'Harvest something', goal: { deed: 'harvest', count: 2 }, gift: { bread: 5 }, friends: 3,
      offer: ['A dragon has a cold and needs tea from fresh plants! Will you harvest two things for me?', 'Anything that is not a cactus. Well... maybe a cactus.', 'Then he sneezes on. Please move the curtains.', 'The dragon with the cold is my neighbour now! Will you harvest two things for his tea?'],
      back: ['He drank a whole bathtub of tea and slept for two days! He baked you something. All right?', 'It is bread. Or a hat. It is well done, anyway.', 'Then I put it by the door. It keeps it open.'],
      news: ['A dragon drank a bathtub of tea and feels much better.', 'A door is held open by something a dragon baked.'],
    },
    trader: {
      who: 'marla', grade: 'small', place: 'market', task: 'Buy or sell goods', goal: { deed: 'trade', count: 20 }, gift: { gold: 5 }, friends: 3,
      offer: ['My friend, the market is so quiet that I hear the prices! Will you trade twenty things?', 'I will stand behind you and nod. That costs extra.', 'Then I buy from myself. I am a hard woman!', 'I sold my own shop to myself, dear friend, and lost money! Will you trade twenty things?'],
      back: ['The whole market talks about you! I sold the talk, too. Will you take your share, partner?', 'I say this with tears. They are for sale.', 'You are too good! I must sit down. On money.'],
      news: ['Marla cried real tears at the market. They cost two gold.', 'Marla sits on a bag of money and thinks of the king.'],
    },
    house: {
      who: 'theodora', grade: 'middle', place: 'square', task: 'Open a new building', goal: { deed: 'built', count: 1 }, when: hasRoomToBuild, gift: { wood: 6 }, friends: 6,
      offer: ['I have a lovely plan, and only the ground is missing! Will you open a new building for me?', 'Which side is up? Never mind! We will see it.', 'Then I build it on paper. It leaks less there.', 'I folded my plan into a boat, and it sank! Will you open one new building on the square?'],
      back: ['It stands! It even stands the right way up! I have some wood left over. Is that normal?', 'It was in the plan. On the back.', 'Then I build a second door. Doors are never wrong.'],
      news: ['A new house stands the right way up. People are amazed.', 'A new house has two doors. One goes to the first one.'],
    },
    hungry: {
      who: 'jethro', grade: 'small', place: 'stable', task: 'Feed the animals', goal: { deed: 'feed', count: 3 }, gift: { bread: 4 }, friends: 3,
      offer: ['The animals want to be fed by "the one with the shiny hat"! Will you feed three times?', 'Flat hand, thumb in! The donkey collects thumbs.', 'Then I wear a pot. They will see it. They always do.', 'I wore a pot, and they laughed at me! Will you feed the animals three times yourself?'],
      back: ['They are full, and they said so all at once! This was in the straw. Does it belong to you?', 'It smells of goat. Most good things do.', 'Then the goat keeps it. She has a small bank.'],
      news: ['The animals asked for the king by name. It was "Hat".', 'The goat opened a small bank. It is in the straw.'],
    },
    cuddle: {
      who: 'mira', grade: 'small', place: 'stable', task: 'Stroke the animals', goal: { deed: 'stroke', count: 4 }, gift: { people: 5 }, friends: 3,
      offer: ['Nobody has stroked the donkey since Tuesday, and he writes poems! Will you stroke somebody?', 'Behind the ears! It is where they keep the purr.', 'Then we must listen to the poems. All of them.', 'The donkey has written "Alone in the Straw, Part Nine"! Will you go and stroke somebody?'],
      back: ['He tore up all the poems and ate them! All his friends came to see it. Can they stay a bit?', 'He is so happy that he forgot how to rhyme.', 'Then they go home and tell everybody. Hee-haw!'],
      news: ['The donkey ate his own poems. Everybody is relieved.', 'The donkey is happy. His last poem was "Hee".'],
    },
    shiny: {
      who: 'clarence', grade: 'small', place: 'trophies', task: 'Dust the trophies', goal: { deed: 'dust', count: 4 }, gift: { gold: 5 }, friends: 3,
      offer: ['A visitor asked if our cups are made of WOOL! Will you dust the trophies, Your Majesty?', 'I look away. A king with a cloth is a private thing.', 'Then I tell them it is a winter show.', 'The dust on the big cup has a name now, sir. It is Gerald! Will you dust the trophies?'],
      back: ['The cups shine! A lady fixed her hair in the third prize and left a coin. Do you want it?', 'It is a very well-dusted coin.', 'Then it gets a shelf of its own. And a card.'],
      news: ['The trophies shine. Nobody wants to be second any more.', 'There is a new trophy: one coin, found after dusting.'],
    },
  });

  Object.assign(CHAPTER_HAPPENINGS, {
    'errand-halves-thanks': { yes: toss('halfchair', 3), no: toss('halfhat', 2) },
    'errand-weed-thanks': { yes: sprout('dandelion', 4), no: sprout('dandelion', 9) },
    'errand-sisters-thanks': { yes: toss('potato', 7), no: does('dark', { eyes: 'cat', isShort: true }) },
    'errand-slide-thanks': { yes: swarm('fluff', 18), no: toss('coin', 1, { rolls: true }) },
    'errand-onions-thanks': { yes: toss('drop', 16), no: rise('bubble', 5) },
    'errand-deeper-thanks': { yes: does('beam'), no: does('sparkle', { color: 'gold' }) },
    'errand-thirsty-thanks': { yes: roll('pumpkin', 0, { from: 'speaker' }), no: toss('drop', 8) },
    'errand-tea-thanks': { yes: does('sneeze', { who: 'right', what: 'fire' }), no: does('cloud', { color: 'steam' }) },
    'errand-trader-thanks': { yes: toss('coin', 12), no: toss('drop', 12) },
    'errand-house-thanks': { yes: cart('house', 1), no: does('quake', { strength: 0.4 }) },
    'errand-hungry-thanks': { yes: run('nibbles'), no: toss('coin', 5) },
    'errand-cuddle-thanks': { yes: toss('page', 10), no: rise('heart', 5) },
    'errand-shiny-thanks': { yes: does('sparkle', { color: 'gold' }), no: does('spotlight') },
  });

  // ---- hints in the king's book for those who have not come yet
  const NEARLY = {
    'built-windmill': 'I shall work where a mill turns. From nine to five.', 'built-theatre': 'No stage, no me. That is how it is, darling.', 'built-library': 'You find me between two pages. On the ninth.',
    'built-bathhouse': 'I wait for hot water and dirty knees.', 'built-clinic': 'I need a doctor who is not afraid of smoke.', 'built-school': 'I am what a school begins with. Do you know why?',
    'built-shoes': 'I am looking for my left shoes. All of them.', 'built-bandstand': 'Give me a band, and I give you one note.', 'decrees-open': 'Every law needs me. Make some laws!',
    'neighbour-hills': 'Write to King Duncan. I am all around him.', 'neighbour-snow': 'Write to King Hugo. He does not want me.',
  };
  const firstLodger = CAST.findIndex(({ id }) => id === 'penelope-halfprice');
  CAST.slice(firstLodger).forEach((guest) => { guest.riddle ??= NEARLY[GUEST_NEEDS[guest.id]]; });

  // ---- a neighbour whose first letter was answered is a fact as well, and what stands on the floor stands among the people
  const LETTERS_FROM = ['hills', 'snow'];
  kingdom.add('lodgers', {
    look() {
      // The last ribbon may have been cut while the architect was still in the queue.
      if (kingdom.errands.running.some(({ id }) => id === 'house') && !hasRoomToBuild()) kingdom.errands.did('built');
      LETTERS_FROM.filter((id) => kingdom.part('neighbours')?.step?.[id] > 0).forEach((id) => kingdom.learn(`neighbour-${id}`));
    },
    start() { this.look(); },
    morning() { this.look(); },
    answered() { this.look(); },
    get standing() {
      return Object.values(kingdom.game.keepsakes.things).filter((thing) => thing.stand && thing.isHere).map((thing) => ({ y: thing.y, draw: (painter) => thing.stand(painter) }));
    },
  });
}
