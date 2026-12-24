// What belongs to guests/revellers.js and stories-feasts.js: the three things that the stories leave behind, what happens
// in the hall after an answer, three promises, and when the supper, the ball, a feast and the post count as known.
// The three things: the pipe with the kisses of the machine on the right wall, the star of the goose on the floor before
// the throne, and the smallest stool at the front.
{
  const { Keepsake, pictureOf, tintDecor, drawGlow, drawStar, unveil, UNVEIL_SECONDS } = Keepsakes.kit;
  const P = PALETTE;
  const W = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], Q: P.orange[1], p: P.pink[3], P: P.pink[2], I: P.pink[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], H: P.stone[1],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], V: P.purple[3], U: P.purple[2],
  };

  // Something with a time of its own. "every": seconds between two small shows, "show": how long one takes.
  class Reveller extends Keepsake {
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

    unveiled(painter, area, paint) {
      if (this.age < UNVEIL_SECONDS) unveil(painter, area, this.age, paint);
      else paint();
    }

    draw() {}
  }

  // ---- the pipe. Every kiss goes from the machine below to the oven next door, and leaves a small heart of steam.
  const PIPE = { x: 197, y: 34, floor: 78 };
  const ELBOW = ['.....aaaaaaaaaaaa', '...aaoooooooooooo', '..aaooooooooooooo', '..aooOOOOOOOOOOOO', '..aoOOQQQQQQQQQQQ', '..aoOQ...........', '.gYYyyG..........', '.GgggGG..........'];
  const TUBE = '..aoOQ.....';
  const CLOCK = ['..gYYyyyyG..', '.gYyyyyyyyG.', 'gYykkykkyyyG', 'gYkhhkhhkyyG', 'gYkhhhhhkygG', 'gYkhhhhhkygG', 'gyykhhhkyygG', 'gyyykhkyyygG', '.gyyykyyygG.', '..GGGGGGGG..'];
  const WHEEL = [['.rrr.', 'r.r.R', 'rrYrR', 'r.r.R', '.RRR.'], ['.rrr.', 'rr.rR', 'r.Y.R', 'rr.rR', '.RRR.']];
  const HEART = ['.II.pp.', 'IIppppP', 'IpppppP', '.ppppP.', '..ppP..', '...P...'];
  class LovePipe extends Reveller {
    constructor(wait, hall) {
      super(wait, hall, { every: [9, 20], show: 3.6 });
      this.shines = true;
      const paint = (rows, colors = INK) => tintDecor(pictureOf(rows, colors));
      const { y, floor } = PIPE;
      this.clockTop = 13; // from the top of the pipe
      const tubes = floor - y - ELBOW.length - 3;
      this.pipe = paint([...ELBOW, ...Array(tubes).fill(TUBE), '.gYYyyG....', 'gYYyyyyG...', 'GggggggG...']);
      this.empty = paint(CLOCK, { ...INK, h: P.red[0] });
      this.full = paint(CLOCK.map((row, i) => (i === 3 ? row.replace('khh', 'kIh') : row)), { ...INK, h: P.red[3] });
      this.wheels = WHEEL.map((rows) => paint(rows));
      this.bulge = paint(['.aaooO.', 'aaooOOQ', 'aaooOOQ', 'aooOOQQ', '.oOOOQ.']);
      this.heart = pictureOf(HEART, INK);
      this.glow = drawGlow([8, 6, 4], '255, 130, 150', 0.2);
    }

    arrive() {
      ['hammer', 'hammer'].forEach((name, i) => sound.play(name, { volume: 0.12, tone: 3 + i, delay: 0.15 + i * 0.25 }));
      sound.play('heart', { volume: 0.2, delay: 1 });
    }

    begin() {
      if (this.hall.isQuiet) sound.play('hush', { volume: 0.05, tone: 5, delay: 1.7 });
    }

    draw(painter) {
      this.unveiled(painter, { x: PIPE.x - 2, y: PIPE.y - 2, width: 18, height: PIPE.floor - PIPE.y + 3 }, () => this.drawWhole(painter));
    }

    drawWhole(painter) {
      const { x, y, floor } = PIPE;
      const time = this.showTime;
      const isRunning = time < this.show;
      const clockY = y + this.clockTop;
      painter.stamp(this.pipe, x, y);
      if (isRunning && time < 0.75) painter.stamp(this.bulge, x, Math.round(floor - 8 - (time / 0.75) * (floor - clockY - 16))); // on its way up
      const isFull = isRunning && time > 0.7 && time < 1.75;
      const throb = isFull && Math.floor(time * 6) % 2 ? 1 : 0;
      painter.stamp(isFull ? this.full : this.empty, x - 3, clockY - throb);
      painter.stamp(this.wheels[isRunning && time < 1.8 ? Math.floor(time * 8) % 2 : 0], x + 6, clockY + 14);
      if (isRunning && time > 1.6 && time < 1.85) painter.stamp(this.bulge, x, clockY - 7);
      if (!isRunning || time < 1.8) return;
      const share = shareOf(time, 1.8, this.show - 1.8);
      painter.faded(Math.min(1, share * 8, (1 - share) * 2.4), () => painter.stamp(this.heart, x + 7 + Math.sin(share * 7) * 2, y - 6 - share * 15));
    }

    drawNight(painter, darkness) {
      painter.faded(Math.min(1, darkness * 1.4), () => {
        painter.stamp(this.glow, PIPE.x - 5, PIPE.y + this.clockTop - 2);
        [[1, 0, 2], [4, 0, 2], [1, 1, 5], [1, 2, 5], [2, 3, 3], [3, 4, 1]].forEach(([left, top, width]) => painter.rect(PIPE.x + left, PIPE.y + this.clockTop + 4 + top, width, 1, P.red[3]));
      });
    }
  }

  // ---- the star of the goose. Whoever has a question stands right on it.
  const STAR = { x: 125, y: 95 };
  const STAR_ROWS = [
    '................Y................', '...............YYy...............', '..............YYyyy..............', '.YYYYYYYYYYYYYYYyyyyyyyyyyyyyyyy.', '....YYYYYYyyyyyyyyyyyyyyyyyyg....', '........YYYyyyyyyyyyyyyygg.......',
    '.......YYYyyyyyyyyyyyyyyygg......', '......YYYyyyyyyyyyyyyyyyyygg.....', '.....YYYyyyyyyyggggyyyyyyyygg....', '....YYyyyygggg.....gggggyyyygg...', '...ggggg..................gggggg.',
  ];
  const WEB_FOOT = ['O...O...O', 'OOOOOOOOO', '..OOOOO..', '....O....'];
  class GooseStar extends Reveller {
    constructor(wait, hall) {
      super(wait, hall, { every: [7, 16], show: 3.2 });
      this.star = pictureOf(STAR_ROWS, INK, P.gold[0]);
      this.foot = new PixelLayer(9, 4);
      this.foot.map(WEB_FOOT, INK, 0, 0);
      this.rose = pictureOf(['.rrR.', 'rRrqR', 'rrqRR', '.RRR.', '..z..', '.lz..', '..z..'], INK);
      this.side = 1;
    }

    arrive() {
      sound.play('fanfare', { volume: 0.12, tone: 4 });
      sound.play('goose-happy', { volume: 0.14, delay: 0.9 });
    }

    begin() {
      this.side = -this.side;
    }

    draw(painter) {
      const { x, y } = STAR;
      this.unveiled(painter, { x: x - 18, y: y - 9, width: 36, height: 14 }, () => {
        painter.stamp(this.star, x - 17, y - 8);
        painter.stamp(this.foot, x - 4, y - 3);
      });
      const time = this.showTime;
      if (time >= this.show || this.hall.isNight) return;
      const landing = 0.8; // a rose from somebody up in the gallery, then the tips of the star blink
      const roseX = x + this.side * 21 - 3;
      const fallen = Math.min(1, time / landing);
      const hop = time > landing ? Math.abs(Math.sin((time - landing) * 9)) * 3 * Math.max(0, 1 - (time - landing) * 2.4) : 0;
      painter.faded(Math.min(1, (this.show - time) * 2), () => painter.stamp(this.rose, roseX, y - 5 - (1 - fallen * fallen) * 62 - hop));
      [[-15, -5, 0.9], [15, -5, 1.1], [0, -8, 1.3], [-12, 2, 1.5], [12, 2, 1.7]].forEach(([left, top, start]) => {
        const age = shareOf(time, start, 0.7);
        if (age > 0 && age < 1) drawStar(painter, x + left, y + top, age);
      });
    }
  }

  // ---- the smallest stool. He practises to stand still.
  const STOOL = { x: 151, y: 111 };
  const seat = (eyes, below) => ['...aarrrrR...', '.aarrrrrrrRR.', 'arrrrrrrrrrRR', eyes, below, 'qRrpRRkRRpRRq', '.qqRRRRRRRqq.'];
  const LEGS = ['.nm..nm...nm.', '.nm..nm...nm.', 'nm...nm....nm', 'nm...nm....nm'];
  const STOOL_ROWS = {
    still: [...seat('rrrWkrrrWkrRR', 'rRrkkrrrkkRRR'), ...LEGS],
    glad: [...seat('rrrkkrrrkkrRR', 'rRkrrkrkrrkRR'), ...LEGS],
    jump: [...seat('rrrWkrrrWkrRR', 'rRrkkrrrkkRRR'), 'nm...nm....nm', 'nm...nm....nm', '.nm..nm...nm.', '.............'],
  };
  class SmallStool extends Reveller {
    constructor(wait, hall) {
      super(wait, hall, { every: [6, 15], show: 2.4 });
      this.pictures = Object.fromEntries(Object.entries(STOOL_ROWS).map(([name, rows]) => [name, pictureOf(rows, INK)]));
    }

    get y() {
      return STOOL.y;
    }

    arrive() {
      [0, 1, 2].forEach((i) => sound.play('hop', { volume: 0.14, tone: 3 + i * 2, delay: 0.2 + i * 0.22 }));
    }

    begin() {
      if (this.hall.isQuiet) sound.play('mouse-happy', { volume: 0.05, tone: 6, delay: 1.1 });
    }

    stand(painter) {
      this.unveiled(painter, { x: STOOL.x - 8, y: STOOL.y - 14, width: 17, height: 16 }, () => this.drawWhole(painter));
    }

    drawWhole(painter) {
      const { x, y } = STOOL;
      const time = this.showTime;
      const isHopping = time < 1.05;
      const up = isHopping ? Math.abs(Math.sin((time / 0.35) * Math.PI)) * 5 : 0;
      const isGiggling = !isHopping && time < this.show;
      const shake = isGiggling && Math.floor(time * 12) % 2 ? 0.5 : 0;
      drawShadow(painter, x, y - 1, up > 2 ? 5 : 7, up > 2 ? 0.14 : 0.2);
      painter.stamp(this.pictures[up > 1.5 ? 'jump' : isGiggling || this.time % 4.6 < 0.14 ? 'glad' : 'still'], x - 7 + shake, y - 12 - up);
    }
  }

  Keepsakes.more.push(
    { fact: 'love-pipe', layer: 'wall', shines: true, make: (wait, hall) => new LovePipe(wait, hall) },
    { fact: 'goose-star', layer: 'floor', make: (wait, hall) => new GooseStar(wait, hall) },
    { fact: 'stool-in-hall', layer: 'floor', make: (wait, hall) => new SmallStool(wait, hall) },
  );

  // ---- pictures for the cards, near and bright
  const onCard = (width, height, draw) => () => {
    const layer = new PixelLayer(width, height);
    draw(layer);
    return layer;
  };
  Object.assign(Keepsakes.cards, {
    'love-pipe': onCard(30, 34, (layer) => {
      layer.stamp(pictureOf([...ELBOW, ...Array(20).fill(TUBE), '.gYYyyG....', 'gYYyyyyG...', 'GggggggG...'], INK), 7, 1);
      layer.stamp(pictureOf(CLOCK, { ...INK, h: P.red[3] }), 4, 12);
      layer.stamp(pictureOf(WHEEL[0], INK), 14, 23);
      layer.stamp(pictureOf(HEART, INK), 20, 10);
    }),
    'goose-star': onCard(38, 22, (layer) => {
      layer.stamp(pictureOf(STAR_ROWS, INK), 1, 6);
      layer.map(WEB_FOOT, INK, 14, 11);
      layer.stamp(pictureOf(['.rrR.', 'rRrqR', 'rrqRR', '.RRR.', '..z..', '.lz..', '..z..'], INK), 28, 0);
    }),
    'stool-in-hall': onCard(20, 18, (layer) => layer.stamp(pictureOf(STOOL_ROWS.still, INK), 2, 3)),
  });
  Object.assign(KEEPSAKE_SPOTS, { 'love-pipe': { x: 200, y: 52 }, 'goose-star': { x: 125, y: 93 }, 'stool-in-hall': { x: 151, y: 104 } });
  Object.assign(KEEPSAKE_GIFTS, {
    'love-pipe': { name: 'A pipe full of kisses', about: 'The oven gets so warm that she bakes one loaf more.', gift: { bread: 1 }, news: 'A kiss went through the pipe. The oven baked one loaf more.' },
    'goose-star': { name: 'The star of the goose', about: 'People throw roses on it. Now and then also a coin.', gift: { gold: 1 }, news: 'Somebody threw a coin on the star. The goose bowed.' },
    'stool-in-hall': { name: 'The smallest stool', about: 'He says "please sit down". And some people stay.', gift: { people: 1 }, news: 'Somebody sat down on the smallest stool and stayed.' },
  });
  Object.assign(TALE_NAMES, { 'feast-oven': 'The Machine and the Oven', 'feast-opera': 'A Goose at the Opera', 'feast-chairs': 'Never Side by Side' });
  Object.assign(ENDINGS, {
    'feast-oven-pipe': { yes: 'A Kiss in the Pipe' },
    'feast-oven-friends': { yes: 'Friends with Burnt Rolls', no: 'Eleven Tin Roses' },
    'feast-opera-duet': { yes: 'A Love Song about Bread' },
    'feast-opera-home': { yes: 'All Jewels in the Pond', no: 'Bring a Crust, Please' },
    'feast-chairs-last': { yes: 'Please Sit Down' },
    'feast-chairs-wild': { yes: 'Forty Out, One Back', no: 'Clop, Clop at Dusk' },
  });

  // ---- what happens in the hall. A name with its details, as in happenings-plan.js.
  const small = (name, rows, colors = {}) => HallProps.fromRows(name, rows, { ...INK, ...colors });
  small('ministool', ['.rrrrrr.', 'raarrrrR', 'RkRRRkRR', '.RRRRRR.', '.nm.n.m.', '.nm.n.m.', 'nm..n..m']);
  small('bigscrew', ['.SSSs.', 'SkkkkS', '.sssx.', '..Sx..', '..ss..', '..Sx..', '..ss..', '...x..']);
  small('jumpspring', ['.SSSs.', 'S....x', '.sSSx.', 'x....s', '.SSSs.', 'S....x', '.sSSx.', 'xssssx']);
  small('tinrose', ['.SSs..', 'SxSsx.', 'SsxSx.', '.sxx..', '..z...', '.lz...', '..zl..', '..z...']);
  small('greenpea', ['.LL.', 'LLlz', 'LllZ', '.zZ.']);
  small('minilump', ['...ooo..', '.oaaooO.', 'oaaooooO', 'okoookoO', 'ooookooO', '.OOOOOO.']);
  small('raceegg', ['..FF..', '.FFff.', 'FbFfpf', 'FFffff', 'pFfbfA', 'FffpfA', '.ffAA.']);
  small('mitten', ['.rrr...', 'rrrrR..', 'rrrrR.r', 'rrrrRrR', 'rrrrRR.', '.rrrR..', 'WWWWWw.', 'WwWwWw.']);
  small('silverfork', ['S.S.S', 'S.S.x', 'S.S.x', 'SSSSx', '.Ssx.', '..s..', '..S..', '..s..', '..S..', '..s..']);
  small('steelbolt', ['.SSs.', 'SSkss', 'SkSkx', 'sskxx', '.xxx.']);
  small('soupdrop', ['.aa.', 'aooO', 'oooO', '.OO.']);
  small('gravydrop', ['.nm.', 'nmmM', 'mmMM', '.MM.']);
  const what = (name) => (thing, count, more) => ({ name, what: thing, ...(count && { count }), ...more });
  const [fall, toss, rise, run, roll, fly, swarm, cart, sprout, steps] = ['fall', 'toss', 'rise', 'run', 'roll', 'fly', 'swarm', 'cart', 'sprout', 'steps'].map(what);
  const does = (name, more) => ({ name, ...more });
  const isShort = true;
  const confetti = fall('confetti', 46);
  const bang = [does('quake', { strength: 0.9, hops: 1 }), does('cloud', { color: 'smoke' })];

  Object.assign(GUEST_HAPPENINGS, {
    'lump-number-eleven': [{ yes: rise('heart', 4) }, { yes: toss('minilump', 2, { rolls: true }) }, { yes: run('duckling') }, { yes: does('cloud', { color: 'steam' }) }, { yes: [does('cloud', { color: 'smoke' }), confetti], no: rise('heart', 7) }],
    'leverett-pull': [{ yes: does('quake', { strength: 0.6, hops: 1 }) }, { yes: does('float', { who: 'speaker', up: 12, isBounce: true }) }, { yes: does('flood', { isShallow: true, drains: true }), no: rise('heart', 3) }, { yes: run('hatcow'), no: null }],
    'winona-leftover': [{ yes: toss('steelbolt', 7) }, { yes: does('quake', { strength: 0.4, hops: 2 }), no: roll('stone', 0, { from: 'speaker' }) }, { yes: does('float', { who: 'king', up: 9, isBounce: true }) }, { yes: [toss('bigscrew', 6), toss('steelbolt', 6)] }],
    'babette-bang': [{ yes: bang, no: null }, { yes: does('shout', { size: 'big', echo: true }) }, { yes: [does('quake', { strength: 0.7, hops: 3 }), does('crowd', { count: 7 })] }, { yes: [...bang, fall('tallhat', 3)], no: does('puffCloud', { over: 'speaker' }) }],
    'timothy-trythis': [{ yes: does('float', { who: 'speaker', up: 34, isThrown: true }) }, { yes: does('sleep', { who: ['speaker', 'guard'] }) }, { yes: toss('sandwich', 3) }, { yes: [toss('spoon', 9), does('crowd', { count: 9, isClapping: true })] }, { yes: [does('dance'), rise('heart', 7)] }],
    'lady-bisque': [{ yes: rise('foam', 5) }, { yes: does('dark', { eyes: 'cat', isShort }) }, { yes: does('puffCloud', { over: 'speaker' }), no: does('sneeze', { who: 'speaker' }) }, { yes: [toss('soupdrop', 12), rise('heart', 8)] }],
    'mortimer-standwell': [{ yes: does('quake', { strength: 0.5, hops: 1 }) }, { yes: does('shout', { size: 'small', sound: 'oom' }) }, { yes: toss('coin', 9) }, { yes: does('sleep') }],
    'prongsley-ninth': [{ yes: toss('greenpea', 14) }, { yes: run('snail') }, { yes: toss('greenpea', 6) }, { yes: [does('spotlight'), rise('note', 10)], no: toss('soupdrop', 8) }],
    'dorothea-damask': [{ yes: toss('gravydrop', 7) }, { yes: toss('cherry', 6) }, { yes: rise('bubble', 9), no: rise('bubble', 4) }, { yes: [fall('gravydrop', 26), does('shout', { size: 'big' })] }],
    'bertrand-bitefirst': [{ yes: toss('crumb', 9) }, { yes: fall('bun', 9), no: toss('page', 3) }, { yes: roll('stone', 0, { from: 'speaker' }) }, { yes: fall('pie', 7), no: does('sneeze', { who: 'speaker' }) }],
    'tilly-lightstep': [{ yes: does('sparkle', { color: 'purple' }) }, { yes: does('sparkle', { color: 'gold' }), no: does('float', { who: 'speaker', up: 8, isBounce: true }) }, { yes: [does('spotlight'), run('mouse')] }, { yes: [does('dark', { hasStars: true, isShort }), does('beam')] }],
    'gudrun-thirdgoose': [{ yes: toss('feather', 7) }, { yes: [fly('goose', 5), toss('drop', 14)], no: fall('scarf', 1) }, { yes: does('dizzy', { who: 'speaker' }) }, { yes: [fall('feather', 24), rise('heart', 6)] }],
    'um-pa-and-pa': [{ yes: does('dizzy') }, { yes: does('shout', { size: 'small', sound: 'drone' }), no: rise('note', 2) }, { yes: does('float', { who: 'speaker', up: 14, isThrown: true }), no: steps('foot') }, { yes: [does('dance'), rise('note', 9)] }],
    'flora-wallside': [{ yes: null }, { yes: does('quake', { strength: 0.8, hops: 2 }), no: does('cloud', { color: 'dust' }) }, { yes: null, no: does('quake', { strength: 0.3 }) }, { yes: [does('dance'), rise('heart', 8)] }],
    'shelby-wobble': [{ yes: does('dizzy', { who: 'king' }), no: toss('raceegg', 1, { rolls: true }) }, { yes: toss('sausage', 4) }, { yes: toss('shell', 9) }, { yes: [run('duckling'), confetti] }],
    'freddy-steady': [{ yes: does('shout', { size: 'small' }) }, { yes: does('sleep', { who: ['guard', 'waiting', 'hen'] }) }, { yes: fall('petal', 26) }, { yes: [run('man', 0, { from: 'speaker' }), run('rabbit')], no: null }],
    'angus-sinkwell': [{ yes: does('flood', { isShallow: true }), no: does('quake', { strength: 0.5, hops: 3 }) }, { yes: does('quake', { strength: 1, hops: 1 }) }, { yes: toss('goldfish', 2) }, { yes: does('wind', { what: ['leaf', 'flaglet', 'bluehat'], strength: 'big' }), no: does('wind', { what: ['bun', 'leaf'], strength: 'big' }) }],
    'old-rustleheap': [{ yes: toss('leaf', 14), no: toss('brownleaf', 5) }, { yes: toss('jamdrop', 14) }, { yes: [toss('shoe', 2), toss('cheesebit', 4)], no: does('crowd', { count: 7 }) }, { yes: rise('zzz', 5), no: does('wind', { what: ['brownleaf'], strength: 'small' }) }, { yes: [sprout('fern', 5), confetti] }],
    'mitzi-lefthand': [{ yes: toss('drop', 5) }, { yes: does('crowd', { count: 7, isClapping: true }) }, { yes: toss('log', 3), no: null }, { yes: [fall('snowball', 14), rise('heart', 5)] }],
    'dear-grandma': [{ yes: does('crowd', { count: 9 }) }, { yes: toss('creampie', 4), no: toss('stamp', 3) }, { yes: run('snail') }, { yes: [toss('letter', 6), rise('heart', 9)], no: rise('heart', 4) }],
  });

  Object.assign(CHAPTER_HAPPENINGS, {
    'feast-oven': { yes: fall('bun', 12), no: fall('spoon', 9) },
    'feast-oven-walk': { yes: [does('quake', { strength: 1, hops: 1 }), does('cloud', { color: 'dust' })], no: toss('steelbolt', 5) },
    'feast-oven-answer': { yes: does('cloud', { color: 'soot' }), no: toss('tinrose', 6) },
    'feast-oven-letters': { yes: toss('page', 10), no: fall('letter', 12) },
    'feast-oven-date': { yes: toss('chip', 14), no: toss('soupdrop', 9) },
    'feast-oven-cold': { yes: does('sparkle', { color: 'gold' }), no: does('cloud', { color: 'smoke' }) },
    'feast-oven-pipe': { yes: [does('cloud', { color: 'steam', size: 1.3 }), rise('heart', 12)] },
    'feast-oven-friends': { yes: [fall('bun', 14), rise('heart', 4)], no: toss('tinrose', 11) },
    'feast-opera': { yes: does('spotlight'), no: toss('redpetal', 14) },
    'feast-opera-pond': { yes: [rise('note', 1), toss('drop', 16)], no: toss('redpetal', 9) },
    'feast-opera-first': { yes: does('flood', { isShallow: true, drains: true }), no: does('shout', { size: 'big', echo: true }) },
    'feast-opera-diva': { yes: does('float', { who: 'king', up: 6, isBounce: true }), no: toss('feather', 9) },
    'feast-opera-strike': { yes: fall('feather', 30), no: [does('shout', { size: 'big' }), toss('chip', 12)] },
    'feast-opera-voice': { yes: does('shout', { size: 'small' }), no: does('quake', { strength: 0.7, hops: 3 }) },
    'feast-opera-duet': { yes: [does('spotlight'), rise('note', 9), fall('redpetal', 34)] },
    'feast-opera-home': { yes: [toss('drop', 18), fall('bun', 9)], no: [does('spotlight'), fall('redpetal', 24)] },
    'feast-chairs': { yes: null, no: toss('ministool', 1, { rolls: true }) },
    'feast-chairs-door': { yes: does('quake', { strength: 0.3, hops: 1 }), no: does('dark', { eyes: 'cat', isShort }) },
    'feast-chairs-night': { yes: does('chase'), no: rise('heart', 6) },
    'feast-chairs-first': { yes: toss('ministool', 2), no: null },
    'feast-chairs-many': { yes: toss('ministool', 9), no: [does('quake', { strength: 0.6, hops: 3 }), toss('soupdrop', 12)] },
    'feast-chairs-school': { yes: null, no: toss('leaf', 12) },
    'feast-chairs-party': { yes: [toss('ministool', 6), does('dance')], no: fall('tallhat', 1) },
    'feast-chairs-last': { yes: [confetti, rise('heart', 6)] },
    'feast-chairs-wild': { yes: toss('ministool', 1, { rolls: true }), no: fall('ministool', 14) },
  });

  // ---- people of other files who speak here. The workshop is built after this file, so Ida is asked for later.
  Object.defineProperty(KNOWN_PEOPLE, 'ida', { enumerable: true, configurable: true, get: () => ROOM_BUILDERS.find(({ place }) => place === 'workshop')?.person });
  const guestNamed = (id) => {
    const { name, rank, look } = CAST.find((guest) => guest.id === id);
    return { name, rank, look, ...CAST_VOICES[id] };
  };
  Object.assign(KNOWN_PEOPLE, { lumpeleven: guestNamed('lump-number-eleven'), bertrand: guestNamed('bertrand-bitefirst'), mitzi: guestNamed('mitzi-lefthand') });

  // ---- three promises, each given by a guest of revellers.js
  addErrands({
    brothers: {
      who: 'lumpeleven', grade: 'small', place: 'workshop', task: 'Make lumps with the machine', goal: { deed: 'lump', count: 2 }, gift: { wood: 5 }, friends: 4,
      back: ['Number Twelve and Number Thirteen! They look like me, only different! May they say hello?', 'Hello! Hello! Hello! ...One of them was me.', 'They are shy. They stand behind me and look round.'],
      news: ['Three lumps held hands today. Nobody knows how.', 'Two new lumps are shy. They hide behind each other.'],
    },
    secondsupper: {
      who: 'bertrand', grade: 'small', place: 'kitchen', task: 'Catch rolls for the taster', goal: { deed: 'roll', count: 12 }, gift: { gold: 5 }, friends: 4,
      back: ['Twelve rolls! I bit into each one, just once. They are all safe! Do you want the rest?', 'You can see my teeth. That is my signature.', 'Then I finish the job. A good taster never stops.'],
      news: ['Twelve rolls have a signature. It is made of teeth.', 'The taster finished the job. He sleeps on the table.'],
    },
    rightglove: {
      who: 'mitzi', grade: 'small', place: 'forest', task: 'Look between the logs', goal: { deed: 'log', count: 12 }, gift: { wood: 4, people: 1 }, friends: 4,
      back: ['There she is! She shook hands with a bear, and he did not let go! Shall we clap for you?', 'Clap! Clap! Oh, how I have missed that sound!', 'Then we fold our hands and are just happy.'],
      news: ['Two gloves clapped for the king. It was very soft.', 'A bear in the forest shook hands with a glove.'],
    },
  });
  Object.assign(CHAPTER_HAPPENINGS, {
    'errand-brothers-thanks': { yes: toss('minilump', 3, { rolls: true }), no: toss('minilump', 2) },
    'errand-secondsupper-thanks': { yes: toss('bun', 12), no: rise('zzz', 4) },
    'errand-rightglove-thanks': { yes: [toss('mitten', 2), does('crowd', { count: 7, isClapping: true })], no: rise('heart', 5) },
  });

  // ---- hints in the king's book for those who have not come yet
  const NEARLY = {
    'workshop-open': 'I come when something in the workshop goes bang.', 'supper-held': 'I am lying next to a plate. Give a royal supper!', 'ball-held': 'First somebody has to dance. Then I come.',
    'feast-spring': 'An egg, a spoon, and off you go! Then I come.', 'feast-summer': 'Row around the castle first. I wait below.', 'feast-autumn': 'Jump into the leaves! You may land on me.',
    'feast-winter': 'Take the long sledge down the hill. Then look back.', 'letters-come': 'I am still in an envelope.',
  };
  const firstReveller = CAST.findIndex(({ id }) => id === 'lump-number-eleven');
  CAST.slice(firstReveller).forEach((guest) => { guest.riddle ??= NEARLY[GUEST_NEEDS[guest.id]]; });

  // ---- a first supper, a first ball, a first game at a feast: these are facts from now on, and the guests wait for them.
  const LETTERS_FROM_DAY = 12; // letters find their way even without a post office
  const happened = {
    'supper-held': () => kingdom.part('royal-supper')?.count > 0,
    'ball-held': () => kingdom.part('ball')?.count > 0,
    'letters-come': () => kingdom.has('post-open') || kingdom.day >= LETTERS_FROM_DAY,
    ...Object.fromEntries(['spring', 'summer', 'autumn', 'winter'].map((season) => [`feast-${season}`, () => kingdom.part('seasons')?.games?.best[season] > 0])),
  };
  kingdom.add('revellers', {
    look() {
      Object.entries(happened).forEach(([fact, isTrue]) => {
        if (!kingdom.has(fact) && isTrue()) kingdom.learn(fact);
      });
    },
    start() { this.look(); },
    morning() { this.look(); },
    answered() { this.look(); },
  });
}
