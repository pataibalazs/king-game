// How the real feast days look (see feast-days.js): the tree with its candles, the snow on the sills, the presents, the fireworks and
// the people who come. Here nothing is counted and nothing is saved. What the hall shows, feast-days.js knows.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], e: P.brown[1], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], s: P.stone[3], S: P.stone[4], x: P.stone[2],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], u: P.purple[2], U: P.purple[3], h: P.skin[3], H: P.skin[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const drawings = new Map();
  const cached = (key, make) => {
    if (!drawings.has(key)) drawings.set(key, make());
    return drawings.get(key);
  };
  const outlinedRows = (key, rows) => cached(key, () => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  });
  // Stands with its lowest row on y, its middle at x.
  const stand = (painter, layer, x, y) => painter.stamp(layer, x - layer.width / 2, y - layer.height);

  // ================================================================ who comes
  const animalOf = (id) => CAST.find((one) => one.id === id).look.animal;
  const brushOn = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);

  Object.assign(HATS, {
    feastFur(brush) { draw(brush, -4, -7, ['.....BBBBB......', '...BBbbbbBB.....', 'WW.BbbbbbbBB....', 'WWWBbbbbbbbBB...', 'WW.BbbbbbbbbB...', '...WWWWWWWWWWW..', '...WwWWwWWwWWW..', '....wwwwwwwww...']); },
    feastSilk(brush) { draw(brush, -1, -11, ['...uuuuuuu....', '..uUUUUuuuu...', '..uUUUUuuuu...', '..uUUUUuuuu...', '..uUUUUuuuu...', '..uUUUUuuuu...', '..yYyyyYyyy...', '..yyyYyyyYy...', '..uUUUUuuuu...', 'uUUUUUUUUuuuuu', '.uuuuuuuuuuuu.']); },
    feastPage(brush) { draw(brush, 0, -4, ['.......WW...', '.....WWw....', '..rrrWrrr...', '.rrrrrrrRRR.', '.RRRRRRRRRR.', '.yyyyyyyyyy.']); },
    feastHigh(brush) { draw(brush, -4, -8, ['WW..............', '.WWW............', '..wWWWqqqq......', '...wWqrrrrqq....', '....qrrrrrrrq...', '....qrrrrrrrrq..', '...yyyyyyyyyyyy.', '....qqqqqqqqqqqq']); },
    feastFool(brush) { draw(brush, -4, -7, ['....l......r....', '...lll....rrr...', '..llzll..rrRrr..', '.yl.zlllrrrR.ry.', '....llllrrrr....', '....lllrrrrr....', '....yYyYyYyY....']); },
    feastNest(brush) { draw(brush, -1, -6, ['....bbb.......', '...bWbWb.rr...', '..ybbbbbryrr..', '.yyWbWbryrryy.', '.nNnNnNnNnNnN.', 'nNnNnNnNnNnNnN', '.NmNmNmNmNmNm.']); },
    feastWreath(brush) { draw(brush, -1, -3, ['..W..p..y..W..', '.WyWpppyOyWyW.', '.zWlzplzylzWl.', '.lz........lz.']); },
    feastSmallCrown(brush) { draw(brush, 1, -4, ['y..y..y..y', 'yy.yy.yy.y', 'yyyyyyyyyg', 'yryyByyryg']); },
    feastTurban(brush) { draw(brush, 0, -5, ['....y.......', '...WWyWW....', '.WWWWrWWww..', 'WWwWWWWwWWw.', '.WWwWWWWWww.']); },
  });
  Object.assign(ITEMS, {
    feastSack: held(10, -4, ['...mm.....', '...rr.....', '..NNNN....', '.NnnNNNm..', '.nnnNNNNm.', 'NnnNNNNNmm', 'NnNNwNNNmm', 'NNNwNwNNmm', 'NNNNwNNNmm', '.NNNNNNmm.', '..mmmmmm..']),
    feastPurse: held(11, 11, ['..g..g...', '...gg....', '..yyyy...', '.yYyyyg..', '.yYyOyg..', '.yyyyyg..', '..gggg...']),
    feastPudding: held(10, 6, ['.....zz.r...', '....zlzrr...', '....WWWW....', '..WWWWWWWw..', '.eWWeeWWeee.', '.eeeeDeeeee.', '.eDeeeeeeDe.', '..eeeeDeee..', 'ssssssssssss', '.xxxxxxxxxx.']),
    feastLamp: held(11, 6, ['...G...', '..G.G..', '.ggggg.', '.gYWYg.', '.gYWYg.', '.gyYyg.', '.ggggg.']),
    feastLetter: held(11, 10, ['FFFFFFFFF', 'FfFFFFFfF', 'FFfFFFfFF', 'FFFfrfFFF', 'FFFrrrFFF', 'FFFFrFFFF', 'fffffffff']),
    feastBox: held(10, 8, ['.yy...yy...', '...yyy.....', 'nnnnynnnnnm', 'nNNNyNNNNmm', 'nNkkyNkkNmm', 'nNkNykNNNmm', 'nNNkykNNNmm', 'nNNkyNNNNmm', 'mmmmmmmmmmm']),
    feastEggs: held(10, 5, ['....nnnn....', '..nn....nn..', '..n..bb..n..', '.n.rrbbyy.n.', '.nrrWWbbyyn.', '.nrRWbWWyyn.', 'nNnNnNnNnNnN', '.NmNmNmNmNm.', '.mNmNmNmNmN.', '..mmmmmmmm..']),
    feastSunflower: held(11, -3, ['..y.y.y..', '.yyyyyyy.', 'yyyeeeyyy', '.yeeDeey.', 'yyeDeeeyy', '.yyeeeyy.', '..yyyyy..', '....z....', '....zll..', '....zl...', '.llz.....', '..lz.....', '....z....', '....z....', '....z....', '....z....']),
  });

  const buttons = (brush, color, rows = [12, 14, 16]) => rows.forEach((y) => brush(7, y, 1, 1, color));
  const goose = (layer, pose) => {
    animalOf('gregory-honk')(layer, pose);
    const brush = brushOn(layer);
    draw(brush, 27, 33, ['rrrrr', 'RrRrR', '.rR..', '.rR..', '.R...']); // a scarf, and glasses for the reading
  };
  const ghost = (layer, pose) => {
    const step = pose.legs === 'stand' ? 0 : 1;
    const brush = brushOn(layer);
    [[18 + step, 0], [25 - step, 1]].forEach(([x]) => brush(x, 47, 4, 2, P.brown[2]));
    draw(brush, 13, 28, [
      '......WWWWWWW......', '....WWWWWWWWWWw....', '...WWWWWWWWWWWWw...', '...WWWWWWWWWWWWw...', '...WWWWkkWWWkkWw...', '...WWWWkkWWWkkWw...', '...WWWWkkWWWkkWw...', '...WWWWWWWWWWWww...',
      pose.mouthOpen ? '...WWWWWWWkkkWww...' : '...WWWWWWWWWWWww...', '..WWWWWWWWWkWWwww..', '..WWWwWWWWWWWWwww..', '.WWWWwWWWWWWWwWWww.', '.WWWwWWWWWWWWwWWWw.', '.WWwWWWWWWWWWWwWWw.', '...wWWWwWWWwWWww...', '...WWWWwWWWwWWww...', '..WWWWWwWWWwWWWww..', '..WWWWwWWWWwWWWww..', '..Ww.WWww.WWw.Www..',
    ]);
    draw(brush, 29, 40, ['nnnnn', '.ooo.', 'oOoOo', '.ooo.']); // a basket for what she gets
  };
  const cousin = (more) => ({ hair: 'black', legs: 'brown', skirt: true, ...more });
  const PAGE = { build: 'child', hair: 'orange', top: 'red', legs: 'blue', hat: 'feastPage', front: (brush) => buttons(brush, P.gold[3], [12, 14]) };
  Object.assign(FEAST_LOOKS, {
    sack: { build: 'round', hair: 'white', top: 'blue', legs: 'black', beard: 'white', hat: 'feastFur', item: 'feastSack', front: (brush) => { draw(brush, 1, 17, ['WWwWWWwWWw', 'wWWWwWWWww']); draw(brush, 5, 13, ['WW', 'Ww', 'WW', 'Ww']); } },
    buyer: { hair: 'black', top: 'purple', legs: 'black', hat: 'feastSilk', item: 'feastPurse', face: (brush) => { draw(brush, 7, 4, ['yyy', 'y.y', 'yyy', '..y', '..y']); draw(brush, 4, 8, ['K.....K', '.KKKKK.']); }, front: (brush) => { [[2, 12], [8, 13], [4, 15], [9, 17], [2, 17]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); } },
    stable: { build: 'round', hair: 'brown', style: 'long', top: 'teal', skirt: true, hat: 'scarf', scarf: 'blue' },
    goose: { animal: goose },
    dish: { build: 'round', hair: 'grey', style: 'bun', top: 'pink', skirt: true, apron: true, hat: 'baker', item: 'feastPudding' },
    stars: { members: [
      { look: cousin({ skin: 'dark', top: 'purple', hat: 'feastSmallCrown', beard: 'grey' }), x: 7, y: 0 },
      { look: cousin({ skin: 'tan', top: 'orange', hat: 'feastTurban', beard: 'black' }), x: -6, y: 0 },
      { look: cousin({ build: 'child', top: 'green', hair: 'gold', hat: 'feastSmallCrown', item: 'feastLamp' }), x: 1, y: 0 },
    ] },
    singer: { hair: 'orange', style: 'long', top: 'green', legs: 'gold', hat: 'feastHigh', item: 'lute', face: (brush) => draw(brush, 4, 8, ['O.....O', '.OOOOO.']) },
    socks: PAGE, whistle: PAGE, puppy: PAGE, coal: PAGE,
    poet: { hair: 'brown', style: 'curly', top: 'pink', legs: 'purple', item: 'feastLetter', face: (brush) => { brush(4, 7, 2, 1, P.red[4]); brush(9, 7, 1, 1, P.red[4]); } },
    liar: { hair: 'orange', style: 'spiky', top: 'green', legs: 'red', hat: 'feastFool', item: 'feastBox' },
    eggs: { build: 'round', hair: 'gold', top: 'blue', legs: 'brown', hat: 'feastNest', item: 'feastEggs', front: (brush) => { [[2, 12, 'r'], [8, 14, 'y'], [3, 16, 'p'], [6, 13, 'l'], [9, 17, 'r']].forEach(([x, y, ink]) => brush(x, y, 2, 1, INK[ink])); } },
    sheet: { animal: ghost },
    summer: { hair: 'gold', style: 'braids', top: 'orange', skirt: true, hat: 'feastWreath', item: 'feastSunflower' },
  });
  const donkey = { id: 'feast-donkey', animal: (layer, pose) => animalOf('patient-percy')(layer, pose) };
  Object.defineProperty(FEAST_LOOKS, 'promise', { get: () => kingdom.part('regulars')?.requestOf('advisor-hello')?.look ?? {} }); // it is the advisor herself
  FEAST_PARTNERS.stable = { name: 'The Donkey', look: donkey };

  // ================================================================ the tree
  // Places on it, from its middle and its top. The candles stand on the tips of the branches.
  const TREES = {
    big: {
      width: 32, height: 53, tiers: [[7, 18, 6], [14, 27, 9], [23, 37, 12], [32, 46, 14]], trunk: 3, pot: ['rrrrrrrrrrrr', 'rrRrrrrrRrrq', '.yyyyyyyyyg.', '.rrRrrrRrrq.', '.rrRrrrRrqq.', '..rRrrrRrq..'],
      candles: [[-5, 16], [5, 16], [-8, 25], [1, 23], [8, 25], [-11, 35], [-3, 33], [5, 34], [11, 35], [-7, 44], [2, 43], [12, 44]],
      balls: [[0, 13], [-3, 20], [4, 20], [-6, 29], [6, 29], [0, 28], [-8, 39], [-3, 37], [8, 39], [3, 39], [-12, 44], [-2, 44], [7, 45], [0, 18], [-2, 25], [3, 33]],
    },
    small: {
      width: 24, height: 36, tiers: [[8, 16, 4], [13, 23, 7], [19, 29, 9]], trunk: 2, pot: ['OOOOOOOOO', '.oOOOOOq.', '.oOOOOqq.', '..oOOqq..', '..oOOqq..'],
      candles: [[-4, 15], [5, 21], [-6, 22], [-3, 28], [8, 28]], balls: [[1, 13], [-1, 19], [3, 26], [-6, 28], [0, 24], [2, 17]],
    },
  };
  const TREE_PLACE = { x: 98, y: 79 };
  const BALLS = [['r', 'R', 'I'], ['y', 'g', 'W'], ['b', 'B', 'c'], ['p', 'Q', 'W'], ['U', 'u', 'I'], ['o', 'O', 'Y']].map((inks) => inks.map((ink) => INK[ink]));

  function drawBranches(kind) {
    const { width, height, tiers, trunk, pot } = TREES[kind];
    const layer = new PixelLayer(width, height);
    const middle = width / 2;
    const potTop = height - pot.length - 1;
    layer.outlined((part) => {
      part.rect(middle - trunk / 2, tiers.at(-1)[1], trunk, potTop - tiers.at(-1)[1], P.brown[1]);
      part.map(pot, INK, Math.round(middle - pot[0].length / 2), potTop);
      [...tiers].reverse().forEach(([top, bottom, half]) => {
        for (let y = top; y < bottom; y += 1) {
          const share = (y - top) / (bottom - 1 - top);
          const reach = 1 + half * share;
          for (let x = Math.round(-reach); x < Math.round(reach); x += 1) {
            const isGap = y === bottom - 1 && noiseAt(x, top) > 0.55; // the needles hang down unevenly
            if (!isGap) part.dot(middle + x, y, toneAt(P.leaf, 0.62 - (x / reach) * 0.24 - share * 0.34 + noiseAt(x, y) * 0.14, x + 40, y, 0.8));
          }
        }
      });
    });
    tiers.slice(1).forEach(([, bottom, half], i) => { // a chain of gold beads
      for (let x = -half + 2; x < half - 1; x += 2) layer.dot(middle + x, bottom - 5 + Math.round(Math.cos((x / half) * 1.5) * 2) - i % 2, P.gold[(x + 40) % 4 < 2 ? 3 : 2]);
    });
    return layer;
  }

  function drawBall(painter, x, y, index) {
    const [light, dark, shine] = BALLS[index % BALLS.length];
    painter.rect(x - 1, y - 2, 2, 1, P.gold[1]);
    painter.rect(x - 2, y - 1, 4, 3, dark);
    painter.rect(x - 2, y - 1, 3, 2, light);
    painter.rect(x - 1, y + 2, 2, 1, dark);
    painter.rect(x - 1, y - 1, 1, 1, shine);
  }

  const STAR = ['....Y....', '....Y....', '...YYy...', 'YYYWWWyyy', '.yYWWyyg.', '..yYyyg..', '..yy.yg..', '.yg...gg.'];
  const SMALL_STAR = ['..Y..', 'yYWYy', '.YWy.', '.y.g.'];
  const THINGS = {
    parcel: ['...rr.rr....', '....rr......', 'bbbbrRbbbbbB', 'bcbbrRbbcbBB', 'bbbbrRbbbbBB', 'rrrrrRrrrrRR', 'bbbbrRbbbbBB', 'bbcbrRbcbbBB', 'bbbbrRbbbBBB'],
    puppy: ['.....MM....mm.....', '...MMnnnnMnnnnmm..', '..MMnnnnnnnnnnnnm.', '.knnnMnnnnnnnnnnnm', '.WWnMMnnnWnnnnnnmm', '..WWWWnnWWWnnnnmm.'],
    goose: ['..WWW...........', '.WWkWW..........', 'oOWWWWy.........', '.O.yWWy.........', '...WWW..........', '...rRr.....WWW..', '..WrRwWWWWWWWw..', '..WWRWWwwwWWWWw.', '..wWWWwWWWWwWww.', '...wwWWWWWWwww..', '....wwwwwwwww...'],
    coal: ['....jj....', '..jKKjjK..', '.jjKKKjKK.', 'KjKKjjKKKK', 'KKKjKKKKjK'],
    socks: ['lplpl.lplpl', 'plplp.plplp', 'lplpll.lplpll'],
    eggs: ['...nnnnnnnn...', '..n........n..', '.n..rr..yy..n.', '.n.rWWrybby.n.', '.nprrrryyyyln.', '.pIprRryyylLl.', 'nNnNnNnNnNnNnN', '.NmNmNmNmNmNm.', '.mNmNmNmNmNmN.', '..NmNmNmNmNm..'],
    pumpkin: ['........zz.........', '.......zz..........', '...ooooozoooooO....', '..ooaoooooooaooOO..', '.oooooooooooooooOO.', '.ooYYoooooooYYooOO.', 'oooYYYoooooYYYoooOO', 'ooooooooYoooooooOOO', 'oooooooooooooooooOO', 'ooYooYoYooYoYooYoOO', '.oYYYYYYYYYYYYYYOO.', '.oooYYoYYYoYYYoOOO.', '..OOooOOooOOooOOO..', '...OOOOOOOOOOOOO...'],
    sunflowers: ['..y.y.y.........', '.yyyyyyy..y.y.y.', 'yyyeeeyy.yyyyyyy', '.yeeDeey.yyeeeyy', 'yyeDeeey.yeeDeey', '.yyeeeyy.yeDeeey', '..yyyyy..yyeeeyy', '....z.....yyyyy.', '....zll....z....', '.ll.zl..ll.z....', '..llz....llz.ll.', '....z......zll..', '....z......z....', '...OOOOOOOOOOO..', '...oooooooooOO..', '....ooooooOOO...', '....ooooooOOO...', '.....ooooOOO....'],
    fish: ['......FFFF......', 'F...FFFFFFFF....', 'FF.FFFFFfFFFFF..', 'fFFFFfFFfFFFkFF.', 'fF.fFfFFfFFFFFF.', 'f...ffFFFFFFf...', '......ffff......'],
    heart: ['.rr.rr.', 'rIrrrrR', 'rrrrrrR', '.rrrrR.', '..rrR..', '...R...'],
  };
  const thing = (name) => outlinedRows(name, THINGS[name]);

  // Soft light in three rings, over the night in the hall.
  function drawGlow(painter, x, y, radius, strength, color = '255, 200, 100') {
    [1, 0.66, 0.33].forEach((share) => {
      const size = Math.round(radius * share);
      for (let row = -size; row <= size; row += 1) {
        const half = Math.round(Math.sqrt(size * size - row * row));
        painter.rect(x - half, y + row, half * 2, 1, `rgba(${color}, ${strength / 3})`);
      }
    });
  }

  // ================================================================ the hall
  const FLIGHT_SECONDS = 1.1; // of an ornament, from the hands of the guest to the tree
  const SMOKE_SECONDS = 2.6; // of a candle that has gone out
  const OPENING_SECONDS = 1.6; // of a present
  const PRESENT_PLACE = { x: 107, y: 86 };
  const PLACES = { goose: { x: 88, y: 83 }, puppy: { x: 97, y: 88 }, coal: { x: 108, y: 80 } };
  const DOGS = [[64, 101], [82, 103], [101, 101]]; // they come when the whistle blows
  const FLAKES = 26;
  const ROCKET_SECONDS = 1.7;
  const ROCKETS = [['255, 214, 92', '#fff18e'], ['255, 120, 110', '#ff9257'], ['130, 220, 255', '#ffffff'], ['190, 240, 130', '#ffffff'], ['255, 160, 210', '#ffffff']];
  const DRESSED = 0.34; // so many of the guests wear something for Christmas
  const NIGHT_VIEWS = ['evening', 'summary', 'bedtime', 'night'];
  const HEARTS = { from: 68, to: 200, step: 12, y: 13, sag: 7 };

  class FeastHall {
    constructor() {
      this.time = 0;
      this.flights = []; // { from, time }: ornaments on their way
      this.smokes = []; // { index of the candle, time }
      this.opened = null; // { name, time, to }: a present that has just been opened or given away
      this.lastRocket = -1;
      this.seen = new WeakSet(); // the visitors of whom it is known already what they wear
    }

    get days() {
      return kingdom.part('feast-days');
    }

    // ---- what moves
    answered(request, accepted) {
      const { days } = this;
      const { queue } = kingdom.game;
      const [, kind, name] = String(request.id).split(':');
      if (kind === 'feast' && name in PRESENT_WORDS) this.opened = { name, time: 0, isOpened: accepted };
      const { tree } = days;
      if (!tree || wantsLessMotion.matches || !(queue instanceof Queue)) return;
      if (accepted) {
        this.flights.push({ from: { ...queue.first.hands }, time: -0.25 });
        sound.play('shimmer', { volume: 0.22, tone: Math.min(9, tree.ornaments), delay: 0.25 + FLIGHT_SECONDS });
      } else {
        this.smokes.push({ index: tree.out - 1, time: 0 });
        sound.play('hiss', { volume: 0.16, tone: 6, delay: 0.3 });
      }
    }

    start() {
      this.wearSocks();
    }

    update(delta) {
      this.time += delta;
      const older = (list, seconds) => list.map((one) => ({ ...one, time: one.time + delta })).filter(({ time }) => time < seconds);
      if (this.flights.length > 0) this.flights = older(this.flights, FLIGHT_SECONDS);
      if (this.smokes.length > 0) this.smokes = older(this.smokes, SMOKE_SECONDS);
      if (this.opened) this.opened.time += delta;
      if (this.opened?.time > OPENING_SECONDS) this.opened = null;
      if (this.days.isOn('christmas')) this.dressGuests();
      this.turnBubble();
      this.shootRockets();
    }

    // Now and then somebody comes with a red scarf or with a paper star. Only those who are still outside, so nobody changes in the hall.
    dressGuests() {
      kingdom.game.queue.visitors?.forEach((visitor) => {
        const { look, request } = visitor;
        if (this.seen.has(visitor)) return;
        this.seen.add(visitor);
        const isPlain = look && look.id && look.top && !look.animal && !look.members && look.build !== 'round' && !request.follow && !request.partner;
        if (!isPlain || visitor.x < VIEW.width || isSpecial(request) || Math.random() >= DRESSED) return;
        const isScarf = Math.random() < 0.6;
        visitor.look = {
          ...look, id: `${look.id}-${isScarf ? 'scarf' : 'star'}`,
          front: (brush, pose) => {
            look.front?.(brush, pose);
            if (isScarf) draw(brush, 1, 10, look.build === 'child' ? ['rRrrrRrrrR', '.RrRRRrRR.', '.rrR......'] : ['rrRrrrRrrR', '.RrRRRrRRq', '.rrR......', '.rrR......', '.R.R......']);
            else draw(brush, 2, 12, ['..Y..', 'YYWYY', '.YYy.', '.y.y.']);
          },
        };
      });
    }

    // The liar speaks upside down, for one line. The bubble itself stays as it is.
    turnBubble() {
      const { bubble, queue, state } = kingdom.game;
      const isLiar = queue.first?.request?.id === specialId('feast', 'liar');
      document.getElementById('bubble')?.classList.toggle('upside-down', isLiar && state === 'asking' && bubble.lineIndex === 1);
    }

    get isRocketTime() {
      return this.days.isOn('newyear') && NIGHT_VIEWS.includes(kingdom.game.state);
    }

    // One after another, each in another window.
    shootRockets() {
      if (!this.isRocketTime || wantsLessMotion.matches) return;
      const number = Math.floor(this.time / (ROCKET_SECONDS / 2));
      if (number === this.lastRocket) return;
      this.lastRocket = number;
      if (noiseAt(number, 7) > 0.35) sound.play('bang', { volume: 0.1 + noiseAt(number, 8) * 0.08, tone: Math.round(noiseAt(number, 9) * 8) - 6, delay: ROCKET_SECONDS * 0.4 });
    }

    // ---- the king in the ugliest socks of the kingdom
    wearSocks() {
      if (this.hasSocks) return;
      this.hasSocks = true;
      const dressed = new WeakMap();
      const { change } = KING_CROWN;
      KING_CROWN.change = (sprite) => {
        const plain = change(sprite);
        if (this.days?.things.socks !== kingdom.day) return plain;
        if (!dressed.has(plain)) {
          const body = new PixelLayer(plain.body.width, plain.body.height);
          body.stamp(plain.body);
          body.map(['plplp.plplp', 'lplpl.lplpl', 'plplpl.plplp'], INK, 8, plain.body.height - 5);
          dressed.set(plain, { ...plain, body });
        }
        return dressed.get(plain);
      };
    }

    // ---- outside
    drawInNightSky(painter) {
      if (!this.isRocketTime) return;
      for (let i = 0; i < 4; i += 1) {
        const beat = this.time / ROCKET_SECONDS + i / 2;
        const number = Math.floor(beat) * 4 + i;
        const { x } = WINDOWS[Math.floor(noiseAt(number, 3) * 4)];
        this.drawRocket(painter, x + (noiseAt(number, 1) - 0.5) * 12, 28 + noiseAt(number, 2) * 14, wantsLessMotion.matches ? 0.62 : beat % 1, number);
      }
    }

    drawRocket(painter, x, y, share, number) {
      const [color, light] = ROCKETS[number % ROCKETS.length];
      if (share < 0.35) { // it goes up
        const top = y + (1 - slowDown(share / 0.35)) * 40;
        painter.rect(x, top, 1, 1, light);
        painter.rect(x, top + 1, 1, 3, `rgba(${color}, .5)`);
        return;
      }
      const age = (share - 0.35) / 0.65;
      const reach = slowDown(age) * 14;
      for (let i = 0; i < 18; i += 1) {
        const angle = (i / 18) * Math.PI * 2 + number;
        const far = reach * (i % 2 === 0 ? 1 : 0.62);
        painter.rect(x + Math.cos(angle) * far, y + Math.sin(angle) * far * 0.9 + age * age * 6, age < 0.6 ? 1.6 : 1, age < 0.6 ? 1.6 : 1, i % 3 === 0 && age < 0.7 ? light : `rgba(${color}, ${1 - age * age})`);
      }
      if (age < 0.25) painter.rect(x - 1, y - 1, 3, 3, '#ffffff');
    }

    // ---- on the wall
    drawOnWall(painter) {
      const { days } = this;
      if (days.isOn('christmas')) WINDOWS.forEach((win) => painter.stamp(this.snowOf(win.width), win.x - win.width / 2 - 1, win.base - 4));
      if (days.isOn('valentine')) this.drawHearts(painter);
    }

    snowOf(width) {
      return cached(`snow${width}`, () => {
        const layer = new PixelLayer(width + 2, 5);
        for (let x = 0; x < width; x += 1) {
          const high = Math.round(1.2 + Math.abs(Math.sin(x * 0.42)) * 1.3 + (x < 4 || x > width - 5 ? 1 : 0));
          for (let i = 0; i < high; i += 1) layer.dot(x + 1, 3 - i, i === high - 1 ? WHITE : i === 0 ? P.white[1] : P.white[3]);
        }
        return layer;
      });
    }

    drawHearts(painter) {
      const { from, to, step, y, sag } = HEARTS;
      const lineAt = (x) => y + Math.sin((((x - from) / 44) % 1) * Math.PI) * sag;
      for (let x = from; x < to; x += 1) painter.rect(x, lineAt(x), 1, 1, P.red[1]);
      for (let x = from + step / 2, i = 0; x < to; x += step, i += 1) painter.stamp(thing('heart'), x - 4, lineAt(x) + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 1.4 + i) * 0.4));
    }

    // ---- behind the people
    drawBehindPeople(painter) {
      const { days } = this;
      const { tree } = days;
      if (tree) this.drawTree(painter, tree);
      if (days.present) this.drawPresent(painter);
      ['coal', 'goose', 'puppy'].filter((name) => days.has(name)).forEach((name) => {
        const breath = name !== 'coal' && !wantsLessMotion.matches ? Math.max(0, Math.sin(this.time * 1.8)) * 0.5 : 0;
        drawShadow(painter, PLACES[name].x, PLACES[name].y, 9, 0.3);
        stand(painter, thing(name), PLACES[name].x, PLACES[name].y - breath);
      });
      if (days.isOn('easter')) this.drawStanding(painter, 'eggs');
      if (days.isOn('pumpkins')) this.drawStanding(painter, 'pumpkin');
      if (days.isOn('summer')) this.drawStanding(painter, 'sunflowers');
    }

    drawStanding(painter, name) {
      drawShadow(painter, TREE_PLACE.x + 2, TREE_PLACE.y + 3, 10, 0.3);
      stand(painter, thing(name), TREE_PLACE.x + 2, TREE_PLACE.y + 4);
    }

    // Where an ornament or a candle is in the hall.
    placeOnTree(kind, [x, y]) {
      const { height } = TREES[kind];
      return { x: TREE_PLACE.x + x, y: TREE_PLACE.y - height + y };
    }

    drawTree(painter, tree) {
      const kind = tree.isSmall ? 'small' : 'big';
      const { height, balls, candles, tiers } = TREES[kind];
      const layer = cached(`tree-${kind}`, () => drawBranches(kind));
      drawShadow(painter, TREE_PLACE.x, TREE_PLACE.y - 1, kind === 'big' ? 13 : 6, 0.35);
      stand(painter, layer, TREE_PLACE.x, TREE_PLACE.y);
      const hanging = Math.max(0, tree.ornaments - this.flights.length);
      balls.slice(0, hanging).forEach((spot, i) => { const { x, y } = this.placeOnTree(kind, spot); drawBall(painter, x, y, i); });
      candles.forEach((spot, i) => {
        const { x, y } = this.placeOnTree(kind, spot);
        const isLit = this.isLit(i, tree);
        painter.rect(x - 1, y - 3, 1, 3, P.white[3]);
        painter.rect(x, y - 3, 1, 3, P.white[1]);
        painter.rect(x - 2, y, 4, 1, P.gold[1]);
        if (isLit) this.drawFlame(painter, x, y - 4, i);
        else painter.rect(x - 0.5, y - 4, 1, 1, P.black[1]);
      });
      if (!tree.hasStar) return;
      const star = kind === 'big' ? outlinedRows('star', STAR) : outlinedRows('small-star', SMALL_STAR);
      stand(painter, star, TREE_PLACE.x, TREE_PLACE.y - height + tiers[0][0] + 1);
    }

    // The highest candles are the last to go out.
    isLit(index, tree) {
      const { candles } = TREES[tree.isSmall ? 'small' : 'big'];
      return index < candles.length - tree.out;
    }

    drawFlame(painter, x, y, i) {
      const beat = wantsLessMotion.matches ? 0.5 : noiseAt(i, Math.floor(this.time * 7 + i * 0.6));
      painter.rect(x - 1, y - 1, 2, 2, P.orange[3]);
      painter.rect(x - 1, y - (beat > 0.4 ? 2 : 1.4), beat > 0.7 ? 1.4 : 1, 2, P.gold[3]);
      painter.rect(x - 0.6, y - 0.6, 1, 1, P.gold[4]);
    }

    // It shakes when there is something in it that lives.
    drawPresent(painter) {
      const isAlive = this.days.present === 'puppy' && !wantsLessMotion.matches;
      const hop = isAlive ? Math.max(0, Math.sin(this.time * 9)) * (this.time % 3 < 0.8 ? 1.4 : 0) : 0;
      drawShadow(painter, PRESENT_PLACE.x, PRESENT_PLACE.y - 1, 7, 0.3);
      stand(painter, thing('parcel'), PRESENT_PLACE.x, PRESENT_PLACE.y - hop);
    }

    // ---- among the people and in front of them
    get standing() {
      const { days } = this;
      const { day } = kingdom;
      const animals = [];
      if (days.things.whistle === day) DOGS.forEach(([x, y], i) => animals.push({ look: DOG_LOOKS()[i % 2], x, y, hop: i }));
      return animals.map(({ look, x, y, hop }) => ({
        y,
        draw: (painter, levels, { dim = 0 } = {}) => {
          const isStill = wantsLessMotion.matches;
          const lift = isStill ? 0 : Math.max(0, Math.sin(this.time * 5 + hop * 1.7)) * (Math.floor(this.time / 2 + hop) % 3 === 0 ? 1.5 : 0);
          const sprite = castSprite(look, STANDING, true, 1);
          drawShadow(painter, x, y, 8, 0.3);
          stampShaded(painter, sprite, x - SPRITE.footX, y - SPRITE.footY - lift, dim);
        },
      }));
    }

    drawInFront(painter) {
      const { tree } = this.days;
      if (tree) {
        this.flights.forEach((flight, i) => this.drawFlight(painter, tree, flight, i));
        this.smokes.forEach((smoke) => this.drawSmoke(painter, tree, smoke));
      }
      if (this.opened) this.drawOpening(painter);
      if (this.days.isOn('april')) stand(painter, thing('fish'), 67, 60);
      if (this.days.promise) this.drawPromise(painter);
    }

    drawFlight(painter, tree, { from, time }, i) {
      if (time < 0) return;
      const kind = tree.isSmall ? 'small' : 'big';
      const { balls } = TREES[kind];
      const index = Math.max(0, tree.ornaments - this.flights.length + i);
      const to = this.placeOnTree(kind, balls[index % balls.length]);
      const share = smooth(time / FLIGHT_SECONDS);
      const at = (way) => ({ x: from.x + (to.x - from.x) * way, y: from.y + (to.y - from.y) * way - arch(way) * 16 });
      [0.12, 0.07].forEach((behind) => { const { x, y } = at(Math.max(0, share - behind)); painter.rect(x, y, 1, 1, P.gold[4]); });
      const { x, y } = at(share);
      drawBall(painter, x, y, index);
    }

    drawSmoke(painter, tree, { index, time }) {
      const kind = tree.isSmall ? 'small' : 'big';
      const { candles } = TREES[kind];
      const spot = candles[candles.length - 1 - index];
      if (!spot) return;
      const { x, y } = this.placeOnTree(kind, spot);
      const share = time / SMOKE_SECONDS;
      for (let i = 0; i < 5; i += 1) painter.rect(x - 0.5 + Math.sin(share * 9 + i) * 1.4, y - 5 - share * 14 - i * 1.6, 1.4, 1.4, `rgba(222, 222, 236, ${0.75 * (1 - share)})`);
    }

    // The present jumps up. Then it opens, or it goes to the queue.
    drawOpening(painter) {
      const { time, isOpened } = this.opened;
      const share = clamp(time / OPENING_SECONDS, 0, 1);
      const { x, y } = PRESENT_PLACE;
      if (!isOpened) {
        const way = smooth(share);
        stand(painter, thing('parcel'), x + way * 60, y - arch(way) * 26 + way * 8);
        return;
      }
      if (share < 0.35) stand(painter, thing('parcel'), x, y - arch(share / 0.35) * 8);
      else for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const far = slowDown((share - 0.35) / 0.65) * 15;
        painter.rect(x + Math.cos(angle) * far, y - 6 + Math.sin(angle) * far * 0.8, 1.6, 1.6, share > 0.8 ? P.gold[2] : BALLS[i % BALLS.length][0]);
      }
    }

    // Five squares on a paper, on the lowest step of the throne: one for every day.
    drawPromise(painter) {
      const { kept } = this.days.promise;
      painter.rect(65, 83, 19, 10, OUTLINE);
      painter.rect(66, 84, 17, 8, P.plaster[4]);
      painter.rect(66, 91, 17, 1, P.plaster[2]);
      painter.rect(74, 82, 2, 3, P.red[2]);
      for (let i = 0; i < 5; i += 1) {
        painter.rect(67 + i * 3, 87, 3, 3, P.brown[1]);
        painter.rect(67.6 + i * 3, 87.6, 1.8, 1.8, i < kept ? P.leaf[2] : P.plaster[4]);
      }
    }

    // ---- what shines in the night
    drawInDark(painter, darkness) {
      if (darkness <= 0) return;
      const { days } = this;
      const { tree } = days;
      if (tree) {
        const kind = tree.isSmall ? 'small' : 'big';
        const { candles } = TREES[kind];
        painter.faded(darkness, () => {
          const lit = candles.filter((spot, i) => this.isLit(i, tree));
          if (lit.length > 0) drawGlow(painter, TREE_PLACE.x, TREE_PLACE.y - TREES[kind].height / 2, kind === 'big' ? 30 : 15, 0.06 + 0.16 * (lit.length / candles.length));
        });
        painter.faded(darkness, () => candles.forEach((spot, i) => {
          if (!this.isLit(i, tree)) return;
          const { x, y } = this.placeOnTree(kind, spot);
          this.drawFlame(painter, x, y - 4, i);
        }));
      }
      if (days.isOn('pumpkins')) painter.faded(darkness, () => {
        drawGlow(painter, TREE_PLACE.x + 2, TREE_PLACE.y - 3, 17 + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 8)), 0.3, '255, 170, 70');
        painter.stamp(cached('pumpkin-light', () => {
          const layer = new PixelLayer(21, 16);
          layer.map(THINGS.pumpkin.map((row) => row.replace(/[^Y]/g, '.')), INK, 1, 1);
          return layer;
        }), TREE_PLACE.x + 2 - 10.5, TREE_PLACE.y + 4 - 16);
      });
    }
  }
  const DOG_LOOKS = () => cached('dogs', () => ['button', 'spotless-fred'].map((id) => CAST.find((one) => one.id === id).look));
  const PRESENT_WORDS = { socks: true, whistle: true, puppy: true, coal: true };

  kingdom.add('feast-hall', new FeastHall());

  // ================================================================ the evening on which everybody stands in the yard with a light
  {
    const { SCENES, place, person, lantern, openGate, king, FOLK, GROUND } = NIGHT_KIT;
    const IN_FRONT = 9; // the others stand further back, in rows of tens, so they can be counted
    const FIRST_ROW = [8, 20, 31, 43, 54, 66, 77, 89, 100];
    // Where the light of number i stands, if there are so many of them.
    const lightAt = (i, count) => {
      const tens = count > 180 ? 3 : 2;
      const across = count > 180 ? 3 : 4.4;
      const row = Math.floor(i / (tens * 10));
      const inRow = i % (tens * 10);
      const down = Math.min(4, 24 / Math.ceil(count / (tens * 10)));
      return { x: 6 + inRow * across + Math.floor(inRow / 10) * 3 + (row % 2) * 1.5, y: 69 - row * down }; // on the slope, over the heads of the first ones
    };
    SCENES['feast-lights'] = {
      sounds: [[0.3, 'step1', 0.3], [0.8, 'bell', 0.2, 5], [1.5, 'shimmer', 0.3], [2.4, 'bell', 0.2, 7]],
      soundsAfter: (s) => (s.answer ? [[0.1, 'chest', 0.35], [0.8, 'cheer', 0.4], [1.5, 'shimmer', 0.35, 4]] : [[0.1, 'lute', 0.35], [1.1, 'hop', 0.3], [1.5, 'cheer', 0.25]]),
      draw(p, t, s) {
        place(p, 'castle', () => true);
        const { lights, helpedGuests } = kingdom.part('feast-days');
        const shown = shareOf(t, 0.2, 2.2); // one light after another
        const behind = Math.max(0, lights - IN_FRONT);
        for (let i = behind - 1; i >= 0; i -= 1) {
          if (i / behind > shown) continue;
          const { x, y } = lightAt(i, behind);
          p.rect(x - 1, y, 2, 3, 'rgba(24, 14, 46, .8)');
          p.rect(x - 1, y - 2, 2, 2, 'rgba(255, 190, 90, .45)');
          p.rect(x - 0.5, y - 2 + (noiseAt(i, Math.floor(t * 5)) > 0.5 ? 0.4 : 0), 1, 1.4, P.gold[4]);
        }
        const isOut = s.answer === true;
        if (isOut) openGate(p, shareOf(s.since, 0, 0.5));
        const front = Math.min(lights, IN_FRONT);
        const spotOf = (i) => ({ x: FIRST_ROW[Math.round(((i + 0.5) / front) * IN_FRONT - 0.5)], y: GROUND + 4 + (i % 2) * 4 });
        for (let i = 0; i < front; i += 1) {
          const { x, y } = spotOf(i);
          person(p, helpedGuests[i]?.look ?? FOLK[i % FOLK.length], x, y, { itemHidden: true, smiling: s.answer !== null, mouthOpen: s.answer === false && Math.sin(t * 6 + i) > 0, lift: s.answer !== null ? Math.max(0, Math.sin(t * 6 + i)) * 1.5 : 0, headTurned: false });
        }
        for (let i = 0; i < front; i += 1) { // after all the people, so that no light is hidden
          const { x, y } = spotOf(i);
          p.rect(x + 4.4, y - 13, 3.2, 5, OUTLINE);
          p.rect(x + 5, y - 13, 2, 4.4, P.white[3]);
          p.rect(x + 5, y - 15.4 - (noiseAt(i, Math.floor(t * 6)) > 0.5 ? 0.6 : 0), 2, 2.4, P.gold[3]);
          p.rect(x + 5.4, y - 14.6, 1, 1, WHITE);
          p.glow(x + 6, y - 14, 7, 0.3);
        }
        if (isOut) {
          const x = 116 + shareOf(s.since, 0.4, 0.8) * 9;
          king(p, x, GROUND + 5);
          lantern(p, x - 13, GROUND - 9, t, 11);
        } else p.within(141, 28, 16, 21, () => king(p, 149, 66, { headDrop: s.answer === false ? Math.max(0, Math.sin(t * 7)) : 0 }));
        for (let i = 0; i < FLAKES; i += 1) {
          const y = (noiseAt(i, 2) * 110 + t * 9 * (0.6 + noiseAt(i, 4))) % 110 - 4;
          p.rect((noiseAt(i, 1) * 180 + Math.sin(t + i) * 3) % 172, y, 1, 1, WHITE);
        }
      },
    };
  }
}
