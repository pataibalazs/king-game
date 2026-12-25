// What the people of court/souls.js leave behind when their story ends well, and what happens in the hall after some answers:
// the letterbox of Percival next to the steps, the block of Hob with flowers in it, the crow of Tatters in a window, the ferry
// of Ansgar outside, and the twins, who look over the edge of the carpet. Each of them brings something small every morning.
{
  const { Keepsake, pictureOf, tintDecor, pale, unveil, UNVEIL_SECONDS, FAR_EDGE } = Keepsakes.kit;
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], y: P.gold[3], Y: P.gold[4], g: P.gold[2], o: P.orange[3], O: P.orange[2], Q: P.orange[1],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    l: P.leaf[3], L: P.leaf[4], p: P.pink[3], F: P.plaster[4], A: P.plaster[2], h: P.skin[3], H: P.skin[2], 4: P.grey[4], 3: P.grey[3], e: P.dirt[1],
  };

  // Something with a time of its own. "every": seconds between two small shows, "show": how long one takes.
  class Remembrance extends Keepsake {
    constructor(wait, { every, show }) {
      super(wait);
      Object.assign(this, { every, show, arrivalSeconds: UNVEIL_SECONDS, time: randomBetween(0, 20), showTime: Infinity, untilShow: wait === null ? randomBetween(4, 12) : 1.6 });
    }

    update(delta, hall) {
      this.grow(delta, hall);
      if (!this.isHere || wantsLessMotion.matches) return;
      this.time += delta;
      this.showTime += delta;
      this.untilShow -= delta;
      if (this.untilShow > 0 || hall.isNight) return;
      this.untilShow = randomBetween(...this.every);
      this.showTime = 0;
      this.begin?.(hall);
    }

    // From 0 to 1 and back again, quickly at both ends.
    get out() {
      if (this.showTime >= this.show) return 0;
      return Math.min(smooth(shareOf(this.showTime, 0, 0.3)), 1 - smooth(shareOf(this.showTime, this.show - 0.3, 0.3)));
    }

    unveiled(painter, area, paint) {
      if (this.age < UNVEIL_SECONDS) unveil(painter, area, this.age, paint);
      else paint();
    }

    draw() {} // those on the floor are drawn among the people, by the part "lodgers"
  }

  // ---- the letterbox. Now and then a letter looks out, whether it is not too late.
  const BOX = { x: 95, y: 90 };
  const BOX_ROWS = ['...bbbbb...', '..bBBBBBB..', '.bBBBBBBBC.', '.bBBBBBBBC.', '.bBkkkkkBC.', '.bBBBBBBBC.', '.bBByyyBBC.', '.bBByByBBC.', '.bBBByBBBC.', '.bBBBBBBBC.', '.CCCCCCCCC.', '....NNm....', '....NNm....', '....NNm....', '...eeeee...'];
  const LETTER_ROWS = ['FFFFFFF', 'FAFFFAF', 'FFArAFF', 'FFFFFFF'];
  class Letterbox extends Remembrance {
    constructor(wait) {
      super(wait, { every: [9, 20], show: 2.4 });
      this.box = pictureOf(BOX_ROWS, INK);
      this.letter = pictureOf(LETTER_ROWS, INK);
    }

    get y() {
      return BOX.y;
    }

    stand(painter) {
      const { x, y } = BOX;
      this.unveiled(painter, { x: x - 8, y: y - 24, width: 16, height: 26 }, () => {
        drawShadow(painter, x, y - 1, 6, 0.2);
        const up = this.out * 5;
        if (up > 0) painter.within(x - 6, y - 26, 12, 11, () => painter.stamp(this.letter, x - 5, y - 15 - up));
        painter.stamp(this.box, x - 7, y - 16);
      });
    }
  }

  // ---- the block of the last king, with flowers. A butterfly knows it already.
  const TUB = { x: 172, y: 111 };
  const FLOWER_ROWS = [['...r.....p..b..', '..ryr...ppp.bb.', '...r.y...p..b..', '.l.l.yoy.l.l...', '.LllLly.LlLlL..', '..LlLlLlLlL....'], ['..r.....p...b..', '.ryr...ppp.bb..', '..r..y..p...b..', '.l.l.yoy.l.l...', '.LllLly.LlLlL..', '..LlLlLlLlL....']];
  const BLOCK_ROWS = ['nnnnnnnnnnnnn', 'nNNNNNNNNNNNm', 'nNmNNNNNmNNNm', 'nNNNNmNNNNNNm', 'nNNNNNNNNmNNm', 'nNNmNNNNNNNNm', 'nNNNNNNmNNNNm', 'mmmmmmmmmmmmm'];
  const BUTTERFLY_ROWS = [['Y.Y', 'YkY', 'y.y'], ['.Y.', '.k.', '.y.']];
  class FlowerBlock extends Remembrance {
    constructor(wait) {
      super(wait, { every: [8, 18], show: 4 });
      this.flowers = FLOWER_ROWS.map((rows) => pictureOf(rows, INK));
      this.block = pictureOf(BLOCK_ROWS, INK);
      this.butterfly = BUTTERFLY_ROWS.map((rows) => pictureOf(rows, INK, null));
    }

    get y() {
      return TUB.y;
    }

    stand(painter) {
      const { x, y } = TUB;
      this.unveiled(painter, { x: x - 9, y: y - 18, width: 19, height: 20 }, () => {
        drawShadow(painter, x, y - 1, 9, 0.22);
        painter.stamp(this.flowers[this.time % 3 < 1.5 ? 0 : 1], x - 8, y - 15);
        painter.stamp(this.block, x - 8, y - 9);
      });
      if (this.showTime >= this.show) return;
      const share = this.showTime / this.show;
      const flap = Math.floor(this.showTime * 9) % 2;
      painter.stamp(this.butterfly[flap], x + 20 - share * 40, y - 22 - Math.sin(share * 9) * 4);
    }
  }

  // ---- the crow in the window. She looks at the king, and then at something shiny.
  const SILL = { x: 145, y: 70 };
  const CROW_ROWS = {
    looks: ['..KKKK....', '.KKWkKyy..', '.KKKKK....', 'KKjjKK....', 'KjjjjKK...', 'KKjjKKKK..', '.KKKK.KKK.', '..g.g...K.'],
    turns: ['..KKKK....', 'yyKkWKK...', '..KKKKK...', 'KKjjKK....', 'KjjjjKK...', 'KKjjKKKK..', '.KKKK.KKK.', '..g.g...K.'],
  };
  const COIN_ROWS = ['.yy.', 'yYyg', 'yyyg', '.gg.'];
  class WindowCrow extends Remembrance {
    constructor(wait) {
      super(wait, { every: [7, 17], show: 2.2 });
      this.crow = Object.fromEntries(Object.entries(CROW_ROWS).map(([name, rows]) => [name, pictureOf(rows, INK)]));
      this.coin = pictureOf(COIN_ROWS, INK);
    }

    begin(hall) {
      if (hall.isQuiet) sound.play('raven-ask', { volume: 0.06, tone: 3 });
    }

    draw(painter) {
      const { x, y } = SILL;
      this.unveiled(painter, { x: x - 6, y: y - 12, width: 20, height: 13 }, () => {
        const nod = this.showTime < 0.9 ? Math.round(Math.abs(Math.sin(this.showTime * 7))) : 0;
        painter.stamp(this.coin, x + 7, y - 5);
        painter.stamp(this.showTime < this.show ? this.crow.looks : this.crow.turns, x - 6, y - 9 + nod);
      });
    }
  }

  // ---- the ferry, on the river behind the houses. The ferryman waves to everybody who is not in a hurry.
  const RIVER = { y: 67, from: -30, to: 238, pace: 8, rest: [18, 45] };
  const FERRY_ROWS = [
    ['.....CCC.............', '....BBBBB............', '.....hhh........rr...', '.....444...oo..rrrr..', '..h.bbbbb..hh...hh...', '...hbbbbbh.pp...ll...', 'n...bbbbb..pp...ll..n', 'nNnnnnnnnnnnnnnnnnnNm', '.NrrrrrrrrrrrrrrrrNm.', '..mNNNNNNNNNNNNNNNm..'],
    ['.....CCC.............', '....BBBBB............', '..h..hhh........rr...', '..h..444...oo..rrrr..', '...hbbbbb..hh...hh...', '....bbbbbh.pp...ll...', 'n...bbbbb..pp...ll..n', 'nNnnnnnnnnnnnnnnnnnNm', '.NrrrrrrrrrrrrrrrrNm.', '..mNNNNNNNNNNNNNNNm..'],
  ];
  class Ferry extends Remembrance {
    constructor(wait) {
      super(wait, { every: [5, 9], show: 1.6 });
      const colors = Object.fromEntries(Object.entries(INK).map(([letter, color]) => [letter, mixColors(color, HAZE, 0.14)]));
      const boats = FERRY_ROWS.map((rows) => pale(pictureOf(rows, colors, FAR_EDGE)));
      this.boats = { '-1': boats, 1: boats.map(Keepsakes.kit.mirrored) };
      this.side = -1; // where it goes: 1 is to the right
      this.x = wait === null ? randomBetween(60, 200) : RIVER.to;
      this.restLeft = 0;
    }

    update(delta, hall) {
      super.update(delta, hall);
      if (!this.isHere || wantsLessMotion.matches) return;
      this.restLeft -= delta;
      if (this.restLeft > 0) return;
      this.x += this.side * RIVER.pace * delta;
      if (this.x > RIVER.from && this.x < RIVER.to) return;
      this.side = this.x <= RIVER.from ? 1 : -1;
      this.x = clamp(this.x, RIVER.from, RIVER.to);
      this.restLeft = randomBetween(...RIVER.rest);
    }

    draw(painter) {
      if (!this.isHere) return;
      const place = wantsLessMotion.matches ? 150 : this.x;
      const rock = Math.sin(this.time * 2) > 0 ? 1 : 0;
      const isWaving = this.showTime < this.show && Math.floor(this.showTime * 5) % 2 === 1;
      painter.stamp(this.boats[this.side][isWaving ? 1 : 0], place - 11, RIVER.y - 11 + rock);
      // the water comes along with it
      [[-16, 34, P.blue[3]], [-12, 9, P.blue[4]], [3, 11, P.blue[4]]].forEach(([left, long, color], row) => painter.rect(place + left + (rock && row ? 1 : 0), RIVER.y - 1 + Math.min(row, 1), long, row ? 1 : 3, mixColors(color, HAZE, 0.2)));
    }
  }

  // ---- the twins. Most of the time one only sees their hair.
  const EDGE = { x: 193, y: 112 };
  const FERN_ROWS = ['.OoooooOWW.', 'OooooooWyyW', 'OohhhhhWyyW', 'oohkhhkhWWo', 'oohkhhkhhoo', 'oohhhhhhhoo', 'oo.hrrrh.oo', 'o..lllll..o', '..lllllll..'];
  const THORN_ROWS = ['.o..o..o...', '.ooooooooo.', 'ooooooooooO', '.ohhhhhhhO.', '.hhkhhkhhH.', '.hhkhhkhhH.', '.hhohhhohH.', '..hhrrhhH..', '..NNNNNNm..', '.NNNNNNNNm.'];
  const SPOON_ROWS = ['.4.', '4W4', '4W4', '.4.', '.3.', '.3.', '.3.', '.3.'];
  class Twins extends Remembrance {
    constructor(wait) {
      super(wait, { every: [7, 16], show: 3 });
      [this.fern, this.thorn, this.spoon] = [FERN_ROWS, THORN_ROWS, SPOON_ROWS].map((rows) => pictureOf(rows, INK));
    }

    get y() {
      return EDGE.y;
    }

    begin(hall) {
      if (hall.isQuiet) sound.play('giggle', { volume: 0.06, tone: 6 });
    }

    stand(painter) {
      const { x, y } = EDGE;
      const later = Math.max(0, Math.min(1, this.out * 1.6 - 0.6)); // Thorn waits until his sister has looked
      const fernUp = 4 + this.out * 7;
      const thornUp = 3 + later * 9;
      this.unveiled(painter, { x: x - 13, y: y - 16, width: 27, height: 16 }, () => painter.within(x - 14, y - 22, 28, 22, () => {
        if (later > 0) painter.stamp(this.spoon, x + 9, y - 3 - later * 11);
        painter.stamp(this.thorn, x, y - thornUp - 1);
        painter.stamp(this.fern, x - 13, y - fernUp - 1);
      }));
    }
  }

  Keepsakes.more.push(
    { fact: 'soul-letterbox', layer: 'floor', make: (wait) => new Letterbox(wait) },
    { fact: 'soul-tub', layer: 'floor', make: (wait) => new FlowerBlock(wait) },
    { fact: 'soul-crow', layer: 'wall', make: (wait) => new WindowCrow(wait) },
    { fact: 'soul-ferry', layer: 'meadow', make: (wait) => new Ferry(wait) },
    { fact: 'soul-twins', layer: 'floor', make: (wait) => new Twins(wait) },
  );

  // ---- pictures for the cards: [rows, left, top], from back to front
  const onCard = (width, height, ...pictures) => () => {
    const layer = new PixelLayer(width, height);
    pictures.forEach(([rows, left, top]) => layer.stamp(pictureOf(rows, INK), left, top));
    return layer;
  };
  Object.assign(Keepsakes.cards, {
    'soul-letterbox': onCard(20, 26, [LETTER_ROWS, 5, 1], [BOX_ROWS, 3, 7]),
    'soul-tub': onCard(26, 24, [FLOWER_ROWS[0], 5, 4], [BLOCK_ROWS, 5, 11], [BUTTERFLY_ROWS[0], 19, 1]),
    'soul-crow': onCard(24, 16, [COIN_ROWS, 16, 8], [CROW_ROWS.looks, 3, 4]),
    'soul-ferry': onCard(28, 18, [FERRY_ROWS[1], 3, 2]),
    'soul-twins': onCard(32, 20, [SPOON_ROWS, 25, 1], [THORN_ROWS, 15, 5], [FERN_ROWS, 2, 6]),
  });
  Object.assign(KEEPSAKE_SPOTS, {
    'soul-letterbox': { x: 95, y: 78 }, 'soul-tub': { x: 172, y: 98 }, 'soul-crow': { x: 146, y: 64 }, 'soul-ferry': { x: 150, y: 60 }, 'soul-twins': { x: 192, y: 102 },
  });
  Object.assign(KEEPSAKE_GIFTS, {
    'soul-letterbox': { name: 'The new post', about: 'Percival is only one day late now. People pay a coin for that.', gift: { gold: 1 }, news: 'Percival brought the post. Somebody paid a coin and kissed the letter.' },
    'soul-tub': { name: 'The block with flowers', about: 'Hob waters it every morning, and brings a log for the fire.', gift: { wood: 1 }, news: 'Hob watered his flowers. He brought a log and said good morning to it.' },
    'soul-crow': { name: 'A crow from Tatters', about: 'She likes shiny things. She likes you a little more.', gift: { gold: 1 }, news: 'The crow of Tatters put a coin on the window sill. It is yours.' },
    'soul-ferry': { name: 'The last ferry', about: 'Ansgar brings somebody over the river every morning.', gift: { people: 1 }, isFar: true, news: 'Ansgar rowed somebody over the river. He wants to stay.' },
    'soul-twins': { name: 'Fern and Thorn', about: 'Thorn finds bread that nobody has missed. Fern brings it back.', gift: { bread: 1 }, news: 'Thorn found a loaf behind the oven. Fern brought it to you.' },
  });

  // ---- what happens in the hall, see happenings-plan.js
  const does = (name, more) => ({ name, ...more });
  const what = (name) => (thing, count, more) => ({ name, what: thing, ...(count && { count }), ...more });
  const [fall, toss, rise, run, fly] = ['fall', 'toss', 'rise', 'run', 'fly'].map(what);
  const scenes = {
    'percival-invite': { yes: rise('note', 7) },
    'percival-proposal': { yes: rise('heart', 7) },
    'percival-own': { yes: rise('heart', 5) },
    'percival-again': { yes: rise('heart', 5) },
    'hob-hedge': { yes: toss('leaf', 14) },
    'hob-hair': { yes: run('man') },
    'hob-garden': { yes: rise('heart', 5) },
    'hush-roof': { no: toss('drop', 12, { place: 'ceiling' }) },
    'hush-bell': { yes: does('shout', { sound: 'bell', size: 'big' }) },
    'hush-word': { yes: [does('quake', { strength: 0.8, hops: 2 }), does('cloud', { color: 'dust' })], no: [does('quake', { strength: 1, hops: 3 }), does('cloud', { color: 'dust' })] },
    'ansgar-pond': { yes: does('flood', { isShallow: true, boats: 'paperboat', count: 2 }) },
    'ansgar-street': { yes: does('wind', { what: ['leaf'], strength: 'big' }) },
    'ansgar-flood': { yes: does('rain', { isShort: true }) },
    'tatters-barn': { yes: fly('crow', 1) },
    'tatters-farmer': { yes: fly('crow', 5), no: fly('crow', 2) },
    'tatters-snow': { yes: fly('crow', 4) },
    'tatters-spring': { yes: fly('crow', 7) },
    'twins-song': { yes: rise('note', 9) },
    'twins-apples': { no: toss('apple', 6) },
    'twins-work': { yes: fall('confetti', 46) },
    'twins-hands': { yes: fall('confetti', 46) },
  };
  Object.entries(scenes).forEach(([id, scene]) => { CHAPTER_HAPPENINGS[specialId('regular', id)] = scene; });
}
