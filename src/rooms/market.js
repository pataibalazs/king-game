'use strict';
// The market below the castle. The day's prices belong to the kingdom, even on days when nobody goes shopping.
const MARKET_THINGS = {};
{
  const { wood, plaster, gold, green, red, blue, purple, white, black, stone, grass, leaf, orange, rose, teal } = PALETTE;
  const merchant = {
    name: 'Willa Pennyworth', voice: 'marla', tone: -6.5,
    look: { hair: 'black', skin: 'umber', hat: 'turban', capColor: 'purple', top: 'gold', skirt: true, item: 'sack' },
  };
  addBuilder({
    place: 'market', fact: 'market-open', day: 4, person: merchant,
    words: 'Your Majesty, I have one apple and three stalls. May I open a market by the castle?',
    wordsAgain: 'Your Majesty, the apple has grown a tree. May I open a market in its shade?',
    thanks: 'First I shall sell the best half of the apple.',
    sorry: 'I shall polish it until I can see my hat.',
    news: 'Three striped roofs went up below the castle.', change: { gold: -60 },
  });

  // Willa's shelf. Leave a square around each drawing for its outline, also in the trophy room.
  function thing(id, title, price, line, draw) {
    MARKET_THINGS[id] = { title, line, price, draw };
  }
  thing('worms', 'Box of worms', 9, 'Six more worms for fishing today.', (part) => {
    [4, 9, 14].forEach((x, i) => {
      part.map(['.ppp', 'p..p', 'p..P', 'p...', 'P...', 'P...'], { p: rose[3], P: rose[2] }, x - 1, 3 + i % 2, i === 1);
    });
    part.rect(3, 9, 14, 7, wood[2]);
    part.rect(2, 8, 16, 2, wood[4]);
    part.rect(4, 11, 12, 4, wood[3]);
    part.map(['.www.w', 'ww.ww.'], { w: plaster[4] }, 7, 12);
  });
  thing('axe', 'Sharp axe', 15, 'Double wood on your next paid forest round.', (part) => {
    part.line(4, 15, 11, 2, wood[2]);
    part.line(3, 15, 10, 2, wood[4]);
    part.map(['..sWWW...', '.SSwwWW..', 'ssSwwwWW.', '.sSwwwWW.', '...sswwWW', '.....ssWW', '.......WW'], { s: stone[1], S: gold[3], w: white[1], W: white[4] }, 8, 3);
  });
  thing('pin', 'Golden rolling pin', 12, 'Double bread on your next paid kitchen round.', (part) => {
    part.rect(1, 8, 18, 3, wood[3]);
    part.rect(1, 8, 18, 1, wood[4]);
    part.shape([[5, 5], [15, 5], [16, 6], [16, 12], [15, 13], [5, 13], [4, 12], [4, 6]], gold);
    part.rect(5, 6, 9, 1, gold[4]);
    part.rect(5, 12, 10, 1, gold[1]);
    part.map(['.w.', 'www', '.w.'], { w: white[4] }, 12, 3);
  });

  // A tray of very small treasures.
  const inks = {
    k: OUTLINE, s: stone[2], S: stone[4], w: white[2], W: white[4], l: plaster[4], t: plaster[2], d: wood[1], b: wood[3], B: wood[4],
    r: red[1], R: red[3], o: orange[2], O: orange[4], g: gold[2], G: gold[3], y: gold[4], p: purple[2], P: purple[4],
    a: teal[2], A: teal[4], u: blue[2], U: blue[4], v: leaf[2], V: leaf[4], f: rose[3],
  };
  function treasure(id, title, price, line, rows) {
    const x = Math.floor((20 - Math.max(...rows.map((row) => row.length))) / 2);
    thing(id, title, price, line, (part) => part.map(rows, inks, x, 16 - rows.length));
  }
  treasure('stone', 'King of stones', 16, 'Looks like you. Sits still for portraits.', [
    '...y..y..y...', '...GGGGGGg...', '...gggRggg...', '..SSwwSSSSs..', '.SwSSSSSSSSs.', '.SSSSSkSSkSs.', 'SSSSSSkSSkSSs', 'SSSSSSSSSSSSs', 'SSSssWWssWWss', '.ssswWWWWwws.', '..sswwwwwws..',
  ]);
  treasure('fog', 'Jar of fog', 8, 'For the shelf. You can almost see the label.', [
    '..bbbbbbbb..', '..Bbbbbbbd..', '.UUUUUUUUuu.', '..UWAAAAAu..', '.UWAAAAAAAu.', 'UWAAAwwwAAAu', 'UWwwWWWWWwAu', 'UWWWWWWWWWwu', 'UWAAwwwwwAAu', 'UAAwwWWWWwAu', 'UwWWWWWWWWwu', '.uuuuuuuuuu.',
  ]);
  treasure('glove', 'Left glove', 6, 'Waves goodbye to its missing friend.', [
    '....ff.....', '..ffRR.ff..', '..ffRRRRR..', 'ffRRRRRRR..', 'ffRRRRRRr..', 'RRRRRRRRr.f', 'RRRRRRRRrff', '.RRRRRRRRRr', '.RRRRRRRRr.', '..RRRRRRr..', '..yyyyyyg..', '..ggggggg..',
  ]);
  treasure('boot', 'Boot for a flea', 7, 'One tiny boot. Five still to find.', [
    'yyyyyyy....', 'Ggggggg....', '.BbRbbd....', '.BbRbbd....', '.Bbbbbdbb..', '.BbbbyyyBb.', '.bbbbgggbbd', 'ddddddddddd',
  ]);
  treasure('drop', 'Last drop of rain', 11, 'Stays dry in its little stand.', [
    '.....U.....', '....UU.....', '....UUu....', '...UWUUu...', '..UWUUUuu..', '..UWUUUuu..', '..UUUUuuu..', '...Uuuuu...', '....uuu....', '...Ggggg...', '.GGGGGGGgg.', 'ggggggggggg',
  ]);
  treasure('key', 'Key to nowhere', 10, 'Fits every door drawn on paper.', [
    '..yyyG........', '.yGgggG.......', 'yG....gg......', 'yG....GGyyyyyG', 'GG....gggggggg', '.Gggggg..gg.gg', '..gggg...gg...',
  ]);
  treasure('nest', 'Nest for a coin', 8, 'A little bed where a tired penny can rest.', [
    '.....yyyG....', '....yGGGGg...', '....yGgGGg...', '....GGggGg...', 'B....Gggg...B', 'bBBbBBbbBBbBb', '.bdbbbBbbdbb.', '..bbbdbdbbd..', '...ddddddd...',
  ]);
  treasure('pear', 'Pear of pearls', 14, 'For the shelf. Too hard for your teeth.', [
    '.....dVVV..', '....dvvv...', '....d......', '...WWww....', '...WwwwS...', '..WWwwwwS..', '.WWwwwwwwS.', 'WWwwwwwSwSS', 'WwwwSwwSSSS', 'wwwSwSSSSSs', '.SSSSSSSSs.', '..sssssss..',
  ]);
  treasure('bell', 'Silent bell', 9, 'For ringing in the library.', [
    '....GGG....', '....g.g....', '...yGGgg...', '..yGGGGgg..', '..yGGGGgg..', '..yGGGGgg..', '.yGGGGGGgg.', 'yGGGGGGGGgg', 'ggggggggggg', '....bbd....',
  ]);
  treasure('snail', 'Fastest snail', 13, 'A wooden winner on little wheels.', [
    '...BBBB......', '..BbdbbB...b.b', '.BbdBBbb...b.b', '.BbdBdbb...bbd', '.Bbddddb..Bbbd', 'BBbbbbbbBBbbd.', 'bbbbbbbbbbbd..', '..ss....ss....', '.sSSs..sSSs...', '..ss....ss....',
  ]);
  treasure('hat', 'Hat for an egg', 7, 'Keeps the top of an egg warm.', [
    '......W......', '.....WWW.....', '.....Rr......', '....RRRr.....', '...fRRRRr....', '...fRRRRr....', '..fRRRRRRr...', '.WWWWWWWWWw..', 'wwwwwwwwwwww.',
  ]);
  treasure('moon', 'Slice of moon', 18, 'For the shelf. Smells a bit like cheese.', [
    '....yyyG...', '..yyyG.....', '.yyGG......', '.yGGg......', 'yGGGg......', 'yGgGg......', 'GGGGgg.....', 'GGGGGgg....', '.GGgGGgg..G', '..GGGGGGGGg', '...gggGggg.',
  ]);
  treasure('wheel', 'Spare sun', 12, 'A bright button for a cloudy coat.', [
    '.....G.....', '.G...g...G.', '..g.yyy.g..', '...yGGGG...', '..yGgGgGg..', 'GgyGGGGGggG', '..yGgGgGg..', '...GGGGg...', '..g.ggg.g..', '.G...g...G.', '.....G.....',
  ]);
  treasure('cup', 'Cup for two', 11, 'Two handles. One last sip.', [
    '...AAAAAAA...', 'AAAWWAAAAaAAA', 'A.aWAAAAAa..a', 'A.aWAAAAAa..a', 'A.aAuuuuuA..a', 'aaaAAAAAAaaaa', '...aAAAAa....', '....aaaa.....', '..AAAAAAAa...',
  ]);
  treasure('fish', 'Glass fish', 10, 'Never asks to have its bowl cleaned.', [
    '.....AA.......', '....aAAa.....U', '..UUAAAAAU..UU', '.UWAAAAAAAUUUu', 'UUkAAAAaaAAuuu', 'UUAAAAaaaAUUUu', '.UUAaaaaaU..Uu', '...uuuuuu....u', '.....aa.......',
  ]);
  treasure('clock', 'Clock of lunch', 15, 'Both hands point to noon all day.', [
    '....GGG....', '.....g.....', '...yGGGg...', '..yWlklWg..', '.yWllkllWg.', '.Glllklllg.', '.Gklldllkg.', '.Glllllllg.', '.gWlllllWg.', '..gWlklWg..', '...ggggg...',
  ]);
  treasure('sock', 'Dragon sock', 9, 'One green sock with holes for claws.', [
    '....rrrrrrr', '....RRRRRRr', '.....VVVVvv', '.....VVVvvv', '.....VVVVvv', '...VVVVVvvv', '..VVVVVVvvv', '.vVVVVVvvv.', 'v.vvvvvvv..',
  ]);
  treasure('flower', 'Tin tulip', 12, 'Does well on a shelf without water.', [
    '..W..W..W..', '..WWwWwWw..', '..WwwwwwS..', '...wwwSS...', '....SSS....', '.....s.....', '.SS..s..SS.', '..SS.s.SS..', '...SsssS...', '.....s.....', '..PPPPPPp..', '...PPPPp...', '...PPppp...',
  ]);

  const stalls = ['wood', 'bread', 'curios'];
  const titles = { wood: 'Wood', bread: 'Bread', curios: 'Curiosities' };
  const limit = 15; // one trip in either direction uses up one place on the cart
  const sales = 5; // so much wood and bread together the stalls take from the king in one evening
  const haggleTime = 4.8;
  const choose = (list) => list[Math.floor(Math.random() * list.length)];
  const lines = {
    wood: [
      'The trees said you would drive a hard bargain.',
      'Even my saw could not cut that much off!',
      'Do you give lessons? My axe is free on Fridays.',
      'I shall have to sell the shade as well.',
      'My best log just rolled its eyes.',
      'I knew I should have asked the stump first.',
      'That price still has roots, Your Majesty.',
      'Nice try! My axe is sharper than my ears.',
      'No luck. The price is nailed down.',
      'A fine log! It used to hold up a squirrel.',
      'Mind the knots. I tied them myself.',
      'Count the rings if you want a long story.',
      'One of these still gets letters from a bird.',
      'Keep the bark. The dog has enough.',
      'Stack them quietly. The bottom one is asleep.',
    ],
    bread: [
      'You caught me with my mouth full!',
      'Oh crumbs. Even the rolls are laughing.',
      'A good deal! I shall eat the proof.',
      'The bread rose. The price stayed put.',
      'My dough made a better offer.',
      'The crust says no. The middle is still soft.',
      'Too late! I put the price in the oven.',
      'Even with butter that would be hard to swallow.',
      'Try again after the next batch of dreams.',
      'One loaf has a lovely singing voice.',
      'That little crack is where the smell gets out.',
      'I count in slices. It takes all morning.',
      'These were round until I sat down.',
      'If a crumb falls off, it counts as a biscuit.',
      'Keep an eye on the rolls. They travel in packs.',
    ],
    curios: [
      'My purse just got a little thinner.',
      'I should have sold you the scales first!',
      'Fine! But I keep the dust.',
      'Sorry, I promised my purse I would be firm.',
      'I have a better offer from a very rich mouse.',
      'That would hardly pay for the ribbon.',
      'My hat says no. It knows about money.',
      'Oh dear. You weighed your thumb too.',
      'I only take wishes on the last day of the week.',
      'I shall miss it. I was just learning its name.',
      'You have excellent taste in small things.',
      'No need for a bag. It likes the view.',
      'I hope you have room on your shelf.',
      'I had two. I traded the other for this one.',
      'The box it came in was even stranger.',
    ],
  };

  const news = {
    wood: {
      up: ['A beaver bought half the logs. Wood costs more.', 'Everyone wants a rocking chair. Wood costs more.'],
      down: ['A raft came apart. Cheap wood today!', 'A cart lost a wheel. Logs are going cheap!'],
    },
    bread: {
      up: ['The oven door is stuck. Bread costs more.', 'The ducks got here first. Bread costs more.'],
      down: ['The baker counted twice. Cheap bread today!', 'The windmill worked all night. Bread is cheap!'],
    },
  };

  // A move of at most one gold, more often towards the usual price than away from it.
  function priceToday(key, yesterday) {
    const season = seasonNow();
    const middle = key === 'wood' ? 3 : 2;
    const dear = key === 'wood' ? 'winter' : 'spring';
    const cheap = key === 'wood' ? 'summer' : 'autumn';
    const pull = (middle - yesterday) * 0.21 + (season === dear ? 0.18 : season === cheap ? -0.18 : 0);
    const roll = Math.random() + pull;
    return clamp(yesterday + (roll > 0.68 ? 1 : roll < 0.32 ? -1 : 0), middle - 1, middle + 1);
  }

  const isThing = (id) => typeof id === 'string' && Object.hasOwn(MARKET_THINGS, id);
  const priceExample = (min) => (value) => fits(value, {
    price: wholeFrom(min, min + 2), yesterday: wholeFrom(min, min + 2), bought: wholeFrom(0, limit), sold: wholeFrom(0, limit),
  }) && value.bought + value.sold <= limit;
  const result = (value) => ['', 'buy', 'sell', 'miss'].includes(value);
  class Market {
    constructor() {
      this.example = {
        day: wholeFrom(1), wood: priceExample(2), bread: priceExample(1), offer: isThing, owned: [isThing], bag: [isThing],
        sold: false, news: '', deals: { wood: result, bread: result, curios: result },
        attempt: (a) => a === null || (stalls.includes(a?.key) && (a.side === 'buy' || (a.key !== 'curios' && a.side === 'sell')) && fits(a.time, 0) && a.time <= haggleTime),
        doubles: { kitchen: wholeFrom(0), forest: wholeFrom(0) },
      };
      this.owned = [];
      this.bag = [];
      this.doubles = { kitchen: 0, forest: 0 };
    }

    start() {
      this.morning(kingdom.day);
    }

    morning(day) {
      if (day === this.day) return;
      this.day = day;
      this.deals = { wood: '', bread: '', curios: '' };
      this.attempt = null;
      this.sold = false;
      const reports = [];
      for (const key of ['wood', 'bread']) {
        const yesterday = this[key]?.price ?? (key === 'wood' ? 3 : 2);
        const price = priceToday(key, yesterday);
        this[key] = { price, yesterday, bought: 0, sold: 0 };
        if (price !== yesterday) reports.push(...news[key][price > yesterday ? 'up' : 'down']);
      }
      this.news = reports.length && Math.random() < 0.55 ? choose(reports) : '';
      // Keep the useful things in the draw. Once a treasure is on the shelf it never goes back on sale.
      const canShow = (id) => id !== this.offer && (id !== 'worms' || kingdom.has('harbour-open'));
      if (!this.bag.some(canShow)) this.bag = Object.keys(MARKET_THINGS).filter((id) => ['axe', 'pin', 'worms'].includes(id) || !this.owned.includes(id));
      this.offer = choose(this.bag.filter(canShow));
      this.bag.splice(this.bag.indexOf(this.offer), 1);
    }

    get thing() {
      return MARKET_THINGS[this.offer];
    }

    price(key, side) {
      const cut = this.deals[key] === side;
      if (key === 'curios') return this.thing.price - (cut ? 3 : 0);
      // A bargain can close the gap between the two prices, never turn it around.
      return this[key].price - Number(side === 'sell') + (cut ? (side === 'sell' ? 1 : -1) : 0);
    }

    // What the king pays or gets for all of it. The bonus counts for everything he sells today, so one by one brings the same.
    worth(key, side, amount) {
      const price = this.price(key, side);
      if (side === 'buy') return amount * price;
      const upTo = (count) => Math.round(bonuses.amount('market', count * price));
      return upTo(this[key].sold + amount) - upTo(this[key].sold);
    }

    left(key, side = 'buy') {
      if (key === 'curios') return Number(!this.sold);
      const places = limit - this[key].bought - this[key].sold;
      return side === 'sell' ? Math.min(places, Math.max(0, sales - this.wood.sold - this.bread.sold)) : places;
    }

    get about() {
      const prices = (key) => this.left(key) ? `${titles[key]}: buy ${this.price(key, 'buy')}, sell ${this.price(key, 'sell')}` : `${titles[key]}: closed`;
      return `Gold per item. ${prices('wood')}. ${prices('bread')}. ${this.sold ? 'Curiosities sold out' : this.thing.title}.`;
    }

    giftNow() {
      if (!this.day) return null;
      if (!this.sold && this.thing.price >= 14) return 'gold';
      if (this.left('wood') && this.price('wood', 'buy') <= 2) return 'wood';
      if (this.left('bread') && this.price('bread', 'buy') === 1) return 'bread';
      return null;
    }

    take() {
      this.sold = true;
      if (!this.owned.includes(this.offer)) this.owned.push(this.offer);
      if (this.offer === 'worms') kingdom.fleet.worms += 6;
      if (this.offer === 'axe') this.doubles.forest += 1;
      if (this.offer === 'pin') this.doubles.kitchen += 1;
    }

    pack() {
      const { day, wood, bread, offer, owned, bag, sold, news, deals, attempt, doubles } = this;
      return { day, wood, bread, offer, owned, bag, sold, news, deals, attempt, doubles };
    }

    unpack(saved) {
      for (const key of Object.keys(this.example)) this[key] = structuredClone(saved[key]);
    }
  }
  const market = kingdom.add('market', new Market());
  PLACES.market.giftNow = () => market.giftNow();
  Object.defineProperty(PLACES.market, 'about', { get: () => market.day ? market.about : 'See what the three stalls have today.' });

  // A tool waits through practice rounds and days off.
  for (const [place, id] of [['forest', 'axe'], ['kitchen', 'pin']]) {
    bonuses.add(place, MARKET_THINGS[id].title, (amount) => {
      const room = kingdom.places?.rooms[place];
      if (!market.doubles[place] || !room || room.isPaidToday || amount <= 0) return amount;
      market.doubles[place] -= 1;
      return Math.ceil(amount) * 2;
    });
  }

  // ---- the meadow. A little more of each stall is tucked behind its neighbour on a phone.
  const booths = [
    { key: 'wood', x: 40, narrow: 44, cloth: green, look: { hair: 'orange', beard: 'orange', top: 'green', hat: 'cap', capColor: 'green' } },
    { key: 'bread', x: 99, narrow: 86, cloth: red, look: { hair: 'brown', top: 'red', apron: true, hat: 'baker' } },
    { key: 'curios', x: 158, narrow: 128, cloth: purple, look: { ...merchant.look, item: null } },
  ];

  function meadow(layer) {
    const sky = [blue[3], blue[4], '#c9eef8', '#f4f6d8'];
    const road = [mixColors(wood[3], plaster[1], 0.6), plaster[1], mixColors(plaster[1], plaster[2], 0.6), plaster[2]];
    for (let x = 0; x < VIEW.width; x += 1) {
      const hill = Math.round(25 - 9 * Math.cos((x - 71) / 22));
      const field = Math.round(35 + 3 * Math.sin(x / 21));
      const path = Math.round(62 + 3 * Math.cos(x / 9) + 2 * noiseAt(x));
      for (let y = -CEILING_HEIGHT; y < hill; y += 1) layer.dot(x, y, toneAt(sky, (y + 6) / 30, x, y, 1));
      layer.rect(x, hill, 1, field - hill, grass[3]);
      layer.rect(x, field, 1, path - field, grass[2]);
      layer.rect(x, path, 1, 112 - path, road[2]);
      const near = 111 - 5 * Math.cos(x / 12) - 2 * noiseAt(x);
      for (let y = Math.round(near); y < 112; y += 1) layer.dot(x, y, grass[noiseAt(x, y) > 0.65 ? 3 : 2]);
    }
    const cloud = drawCloud();
    layer.stamp(cloud, 18, -4);
    layer.stamp(cloud, 109, 2);
    layer.stamp(cloud, 171, -1);
    layer.rect(62, 10, 18, 8, FAR.wall[3]);
    for (let x = 62; x < 80; x += 3) layer.rect(x, 9, 2, 1, FAR.wall[3]);
    drawFarTower(layer, 62, 18, 12, FAR.blue);
    drawFarTower(layer, 80, 18, 12, FAR.blue);
    drawFarTower(layer, 71, 17, 15, FAR.red);
    layer.rect(71, -4, 1, 4, wood[1]);
    layer.rect(72, -4, 5, 2, red[2]);
    layer.rect(76, -3, 2, 1, red[2]);
    [62, 71, 80].forEach((x, i) => layer.rect(x - 1, i === 1 ? 5 : 8, 1, 3, FAR.wood[1]));
    for (let i = 0; i < 80; i += 1) {
      const x = Math.floor(noiseAt(i, 2) * VIEW.width);
      const y = Math.floor(71 + noiseAt(i, 1) * 34);
      layer.rect(x, y, 2 + i % 5, 1, road[i % 3 ? 1 : 3]);
      if (i % 4 === 0) layer.rect(x + 2, y + 1, 2, 1, road[3]);
    }
    [4, 23, 58, 76, 125, 141, 181, 202].forEach((x, i) => {
      drawStandingTree(layer, x, 34 + i % 3 * 3, { base: 58, width: 3, ramp: leaf, bark: wood, crown: 8 });
    });
    [5, 197].forEach((x) => {
      drawStandingTree(layer, x, 23, { base: 63, width: 6, ramp: leaf, bark: wood, crown: 14 });
      [[-9, 11], [1, 9], [-4, 17], [9, 15], [-11, 25], [5, 24], [11, 29]].forEach(([dx, y]) => layer.blob(x + dx, y, 2, 2, red));
    });
    [46, 53].forEach((y) => {
      layer.rect(0, y, VIEW.width, 3, wood[2]);
      layer.rect(0, y, VIEW.width, 1, wood[4]);
    });
    for (let x = 2; x < VIEW.width; x += 13) {
      layer.rect(x, 43, 3, 17, wood[2]);
      layer.rect(x, 43, 1, 17, wood[3]);
      layer.rect(x, 43, 3, 1, wood[4]);
    }
    for (let i = 0; i < 95; i += 1) {
      const x = Math.floor(noiseAt(i, 8) * VIEW.width);
      const y = Math.floor(57 + noiseAt(i, 7) * 6);
      layer.line(x - 1, y - 2, x, y, leaf[1]);
      layer.line(x + 1, y - 2, x, y, leaf[3]);
      if (i % 3 === 0) layer.rect(x, y - 3, 2, 2, i % 2 ? white[4] : gold[3]);
    }
  }

  function flags(layer, start, end, top) {
    const colors = [red, gold, blue, green, rose];
    for (let x = start; x <= end; x += 1) {
      const y = top + Math.round(arch((x - start) / (end - start)) * 6);
      layer.dot(x, y, wood[1]);
      const i = x - start;
      const flag = colors[Math.floor(i / 9) % colors.length];
      const width = 3 - Math.abs(4 - i % 9);
      if (width >= 0) layer.rect(x, y + 1, 1, width * 2 + 1, flag[i % 9 < 4 ? 3 : 2]);
    }
  }

  // The little scales stand on a barrel between the two carts.
  function drawScales(layer, x, y) {
    layer.outlined((part) => {
      drawKeg(part, x - 4, y - 10);
      part.rect(x - 5, y - 11, 11, 2, wood[4]);
      part.rect(x - 3, y - 13, 7, 2, gold[2]);
      part.rect(x - 1, y - 23, 3, 10, gold[1]);
      part.rect(x - 1, y - 23, 1, 10, gold[3]);
      part.rect(x - 7, y - 22, 15, 2, gold[2]);
      part.rect(x - 7, y - 22, 15, 1, gold[4]);
      part.blob(x, y - 23, 2, 2, gold);
      for (const dx of [-6, 6]) {
        const hook = x + dx;
        for (const side of [-2, 2]) part.line(hook, y - 20, hook + side, y - 16, black[2]);
        part.rect(hook - 3, y - 16, 7, 1, gold[4]);
        part.rect(hook - 2, y - 15, 5, 2, gold[2]);
      }
    });
  }

  function scales(tilt, bright) {
    return outlinedThing(33, 22, (part) => {
      const metal = bright ? green : gold;
      part.rect(15, 5, 3, 14, gold[1]);
      part.rect(15, 5, 1, 14, gold[3]);
      part.rect(12, 18, 9, 2, gold[2]);
      part.rect(10, 19, 13, 1, gold[3]);
      for (const side of [-1, 1]) {
        const x = 16 + 10 * side;
        const y = 6 + side * tilt;
        part.line(16, 6, x, y, metal[3]);
        part.line(16, 7, x, y + 1, metal[1]);
        for (const dx of [-4, 4]) part.line(x, y + 1, x + dx, y + 7, wood[2]);
        part.rect(x - 4, y + 7, 9, 1, metal[4]);
        part.rect(x - 3, y + 8, 7, 2, metal[2]);
        part.rect(x - 2, y + 10, 5, 1, metal[1]);
      }
      part.blob(16.5, 5.5, 2, 2, metal);
    });
  }

  function roof(layer, x, half, top, ramp) {
    // The seams spread out towards the lower edge. Every stripe ends in a round flap.
    layer.outlined((part) => {
      const width = 2 * half + 1;
      for (let row = 0; row <= 10; row += 1) {
        const inset = Math.round((10 - row) * 0.5);
        for (let i = inset; i < width - inset; i += 1) {
          const band = Math.floor((i - inset) * 9 / (width - inset * 2));
          const stripe = band % 2 ? plaster : ramp;
          const tone = row === 0 ? 4 : row <= 3 ? 3 : row === 10 ? 1 : 2;
          part.dot(x - half + i, top + row, stripe[band % 2 ? Math.min(4, tone + 1) : tone]);
        }
      }
      for (let i = 0; i < 9; i += 1) {
        const start = x - half + Math.ceil(i * width / 9);
        const size = Math.ceil((i + 1) * width / 9) - Math.ceil(i * width / 9);
        const stripe = i % 2 ? plaster : ramp;
        part.rect(start, top + 11, size, 3, stripe[i % 2 ? 3 : 2]);
        part.rect(start + 1, top + 14, size - 2, 1, stripe[i % 2 ? 2 : 1]);
        part.rect(start, top + 11, size, 1, stripe[i % 2 ? 4 : 3]);
        part.rect(start + size - 1, top + 12, 1, 2, stripe[i % 2 ? 2 : 1]);
      }
    });
  }

  function stall(layer, { x, key, cloth }, half) {
    const top = key === 'bread' ? 18 : 21;
    const left = x - half;
    const right = x + half;
    layer.rect(left + 3, 67, 2 * half, 5, wood[2]);
    layer.rect(left + 8, 72, 2 * half - 8, 1, wood[3]);
    layer.outlined((part) => {
      part.rect(left + 4, top + 10, 2 * half - 7, 28, wood[1]);
      for (let i = left + 6; i < right - 5; i += 5) part.rect(i, top + 13, 4, 22, wood[2]);
      [left + 3, right - 5].forEach((post) => {
        part.rect(post, top + 5, 3, 64 - top, wood[2]);
        part.rect(post, top + 5, 1, 64 - top, wood[4]);
        part.rect(post, top + 14, 3, 3, wood[1]);
        part.rect(post, top + 21, 3, 2, gold[2]);
      });
    });
    layer.outlined((part) => {
      const y = top + 18;
      if (key === 'wood') {
        ITEMS.axe(part, left + 5, y + 8, 1);
        ITEMS.axe(part, right - 5, y + 7, -1);
      } else if (key === 'bread') {
        // One more link hangs on the left, until the dog comes.
        [left + 7, right - 8].forEach((start) => {
          for (let j = 0; j < 2; j += 1) {
            part.blob(start + j % 2, y - 2 + j * 5, 2, 3, orange);
            part.dot(start - 1 + j % 2, y - 3 + j * 5, orange[4]);
          }
        });
      } else {
        for (const post of [left + 5, right - 5]) {
          part.rect(post, y - 5, 1, 6, black[1]);
          part.rect(post - 2, y, 5, 6, gold[3]);
          part.rect(post - 1, y + 1, 3, 4, gold[4]);
          part.rect(post - 2, y, 5, 1, red[2]);
          part.rect(post - 2, y + 5, 5, 1, red[2]);
        }
      }
    });
    roof(layer, x, half, top, cloth);
  }

  function counter(layer, { x, cloth }, half) {
    layer.outlined((part) => {
      part.rect(x - half + 3, 57, 2 * half - 5, 13, wood[2]);
      for (let i = x - half + 4; i < x + half - 3; i += 4) part.rect(i, 60, 3, 9, wood[3]);
      part.rect(x - half + 1, 55, 2 * half - 1, 4, wood[3]);
      part.rect(x - half + 1, 55, 2 * half - 1, 1, wood[4]);
      part.rect(x - half + 1, 58, 2 * half - 1, 1, wood[1]);
      for (const side of [-1, 1]) {
        const end = x + side * (half - 5) - 2;
        part.rect(end, 56, 5, 11, cloth[2]);
        part.rect(end, 56, 5, 1, cloth[3]);
        part.rect(end, 64, 5, 1, gold[3]);
        part.rect(end + 1, 67, 3, 1, cloth[1]);
      }
    });
  }

  function crate(key, count) {
    const layer = new PixelLayer(18, 20);
    layer.outlined((part) => part.rect(2, 14, 14, 4, wood[1]));
    for (let i = 0; i < count; i += 1) {
      const x = 3 + (i % 3) * 5;
      const y = 14 - 4 * Math.floor(i / 3);
      layer.outlined((part) => {
        if (key === 'wood') {
          part.blob(x + 1, y, 2.5, 2.5, wood);
          part.blob(x + 1, y, 2, 2, plaster);
          part.dot(x + 1, y, wood[2]);
        } else {
          part.blob(x + 1, y, 3, 2.5, orange, 0.1);
          part.rect(x, y - 2, 1, 2, gold[4]);
          part.dot(x + 2, y - 2, gold[4]);
        }
      });
    }
    layer.outlined((part) => {
      part.rect(2, 15, 14, 4, wood[2]);
      part.rect(1, 15, 16, 1, wood[4]);
      part.rect(3, 17, 12, 1, wood[3]);
      [3, 14].forEach((x) => part.dot(x, 16, wood[1]));
    });
    return layer;
  }

  // A well at the far end of the field and the things left by the last cart.
  function edges(layer, x) {
    layer.outlined((part) => {
      [x - 9, x + 7].forEach((left) => {
        part.rect(left, 37, 3, 25, wood[2]);
        part.rect(left, 37, 1, 25, wood[4]);
      });
      part.rect(x - 11, 42, 23, 3, wood[3]);
      part.rect(x - 11, 42, 23, 1, wood[4]);
      part.rect(x, 42, 1, 17, plaster[2]);
      for (let row = 0; row < 7; row += 1) part.rect(x - 5 - row, 31 + row, 11 + row * 2, 1, PALETTE.roof[row % 3 + 1]);
      part.rect(x - 10, 54, 21, 4, stone[1]);
      drawBricks(part, x - 10, 58, 21, 10, stone);
      part.rect(x - 11, 57, 23, 2, stone[3]);
      part.rect(x - 11, 56, 23, 1, stone[4]);
    });
    layer.outlined((part) => drawKeg(part, x + 6, 61));
    layer.outlined((part) => drawCargoCrate(part, 0, 57, 13));
    layer.outlined((part) => drawKeg(part, 10, 62));
    layer.outlined((part) => drawCargoCrate(part, 1, 67));
  }

  function foreground(layer) {
    [[1, 100, green], [191, 95, wood], [201, 98, blue], [178, 103, wood]].forEach(([x, y, ramp]) => {
      layer.outlined((part) => drawKeg(part, x, y, ramp));
    });
    for (const x of [12, 169]) {
      layer.outlined((part) => {
        for (let i = 0; i < 8; i += 1) part.blob(x + 2 + i % 4 * 4, 103 - Math.floor(i / 4) * 3 + i % 2, 2.5, 2.5, i % 3 ? red : leaf, 0.1);
        part.rect(x, 104, 17, 8, wood[2]);
        part.rect(x - 1, 103, 19, 2, wood[4]);
        part.rect(x, 107, 17, 1, wood[3]);
      });
    }
  }

  function partOf(scene, x, y, width, height) {
    const layer = new PixelLayer(width, height);
    layer.stamp(scene, -x, -y - CEILING_HEIGHT);
    return layer;
  }

  // ---- market day. Each time the goose catches the apple, one peck sets it rolling again.
  function goose(frame) {
    const low = frame === 3;
    return outlinedThing(23, 18, (part) => {
      part.map(['W...........', 'WWW.WWWWWW..', 'WWWWWWWWWWWw', '.WwwwwwwWWWw', '.WWWWWWWWWWw', '..wwwwwwwww.'], inks, 1, 8);
      if (low) {
        part.line(12, 10, 16, 12, white[4]);
        part.line(12, 11, 16, 13, white[2]);
      } else {
        part.rect(11, 4, 3, 8, white[4]);
        part.rect(11, 5, 1, 5, white[2]);
      }
      part.map(['.WWW....', 'WWWkW...', 'wWWWWOOO', '.wwW.oo.'], inks, low ? 14 : 11, low ? 12 : 1 + frame % 2);
      part.map([['..o..o..', '..oo.oo.'], ['.o....o.', 'oo....oo'], ['...o.o..', '...o.oo.'], ['..o..o..', '..oo.oo.']][frame], inks, 4, 14);
    });
  }

  // The dog from the inn has found the sausage stall.
  function dog(frame) {
    const feet = [
      ['...dd....dd..bb..bb...', '..dd....dd..bb..bb....'],
      ['....dd..dd...bb.bb....', '....dd......bb........'],
      ['.....dddd.....bbbb....', '......dd.......bb.....'],
      ['....dd..dd...bb.bb....', '.....dd..........bb...'],
    ];
    const ear = frame === 2 ? '..........ddddbbb....' : '.............ddbbb...';
    return outlinedThing(24, 15, (part) => {
      const brown = PALETTE.brown;
      part.map([
        ear, '.............ddbbbb..', 't...........dddbbkb..', 'tt..bbbbbbbbdddbbbbww', '.ttbbbbbbbbbbdbbbwwwk',
        '..tbbbbbbbbbbbbwwwwww', '...bbbddddbbbbwww....', '...dbbddddbbwwwww....', '....ddwwwwwwwbbb.....',
        ...feet[frame],
      ], { b: brown[4], d: brown[2], w: plaster[4], k: OUTLINE, t: brown[3] }, 1, 2);
    });
  }

  const customers = [
    { look: { hair: 'gold', top: 'blue', skirt: true, hat: 'scarf', scarf: 'blue', item: 'basket' }, x: 21, to: 55, y: 100, speed: 13 },
    { look: { hair: 'black', skin: 'tan', top: 'orange', legs: 'black', hat: 'straw', item: 'sack' }, x: 119, to: 85, y: 104, speed: 17 },
    { look: { hair: 'white', top: 'teal', legs: 'brown', hat: 'beret', capColor: 'red', face: 'moustache', item: 'flower' }, x: 183, to: 137, y: 100, speed: 15 },
  ];

  class Shopper extends Walker {
    constructor({ look, x, to, y, speed }, i) {
      super(look, x, y);
      this.flipped = to < x;
      // Have the footsteps ready before the curtain opens.
      if (!wantsLessMotion.matches) {
        for (const flipped of [true, false]) {
          for (const legs of [...STEP_DRAWINGS, 'stand']) personSprite(look, { ...STANDING, legs }, flipped, 1);
        }
      }
      this.browse(to, x, speed, i * 0.8);
    }

    browse(to, from, speed, delay) {
      this.walk([{ x: to, y: this.y }], { delay, speed, onArrive: () => {
        this.lookAround();
        this.browse(from, to, speed, randomBetween(2, 5));
      } });
    }
  }

  class MarketPlace extends Place {
    constructor(tools) {
      super('market', tools);
      this.customers = customers.map((person, i) => new Shopper(person, i));
      this.goose = [0, 1, 2, 3].map(goose);
      this.dog = [0, 1, 2, 3].map(dog);
      this.sausage = outlinedThing(6, 9, (part) => {
        part.blob(3, 4, 2, 3, orange);
        part.dot(2, 3, gold[4]);
        part.dot(3, 7, red[1]);
      });
      this.apples = [0, 1, 2, 3].map((turn) => outlinedThing(11, 11, (part) => {
        part.blob(5.5, 5.5, 3, 3, red);
        part.dot(4, 4, white[3]);
        const [x, y] = [[5, 1], [8, 4], [4, 8], [1, 5]][turn];
        part.rect(x, y, 2, 2, leaf[2]);
      }));
      this.pans = Array.from({ length: 9 }, (_, i) => scales(i - 4, Math.abs(i - 4) <= 1));
      this.crates = {};
      for (const key of ['wood', 'bread']) this.crates[key] = Array.from({ length: 10 }, (_, n) => crate(key, n));
      this.foreground = partOf(buildScene(foreground, true, 0.23), 0, 92, VIEW.width, VIEW.height - 92);
      this.sellers = {};
      this.signs = {};
      for (const { key, look } of booths) {
        const seller = new Walker(look, 0, 66);
        seller.flipped = key === 'curios';
        seller.nextLook = randomBetween(2, 8);
        this.sellers[key] = seller;
        const sign = this.add('button', 'market-stall');
        sign.type = 'button';
        sign.innerHTML = '<span class="market-slate"><b></b><span></span></span>';
        sign.addEventListener('click', () => this.openStall(key));
        this.signs[key] = sign;
      }
      this.startButton = this.signs.wood;
      this.buildShop();
    }

    arrange() {
      this.upright = isPhoneUpright.matches;
      const half = this.upright ? 19 : 24;
      this.row = booths.map((stall) => ({ ...stall, x: this.upright ? stall.narrow : stall.x }));
      this.scene = buildScene(meadow, true);
      this.scene.stamp(buildScene((layer) => {
        flags(layer, -2, 47, 4);
        flags(layer, 47, 61, 4);
        flags(layer, 83, 146, 3);
        flags(layer, 146, 210, 3);
        edges(layer, 195);
        this.row.forEach((place) => stall(layer, place, half));
      }, true, 0.31));
      this.scene.stamp(buildScene((layer) => {
        this.row.forEach((place) => counter(layer, place, half));
        if (!this.upright) drawScales(layer, 69, 83);
      }, true, 0.2));
      this.street = partOf(this.scene, 0, 68, VIEW.width, VIEW.height - 68);
      this.hook = this.row[1].x - (this.upright ? 12 : 17);
      this.behindLink = partOf(this.scene, this.hook - 8, 40, 11, 28);
      this.redraw = true;
      for (const { x, key } of this.row) {
        this.sellers[key].back = partOf(this.scene, x - 19, 30, 39, 25);
        this.sellers[key].x = x + (key === 'curios' ? 7 : -6);
        this.put(this.signs[key], x, 70);
      }
    }

    enter() {
      if (isPhoneUpright.matches !== this.upright) this.arrange();
      this.redraw = true;
      this.catchAt = this.time + 9;
      this.lessMotion = wantsLessMotion.matches;
      this.offer = outlinedThing(20, 18, market.thing.draw);
      this.key = null;
      this.sparks = [];
      this.isPlaying = false;
      this.shop.hidden = true;
      this.balance.hidden = true;
      this.speak(market.news || 'Pick a stall to trade or haggle.', 4);
      this.refresh();
      if (market.attempt) {
        this.openStall(market.attempt.key, market.attempt.side);
        this.beginHaggle();
      }
    }

    leave() {
      this.root.querySelectorAll('.gain').forEach((gain) => gain.remove());
    }

    buildShop() {
      this.words = this.add('p', 'tally market-call');
      this.words.setAttribute('role', 'status');
      this.shop = this.add('div', 'shop market-shop');
      this.shop.innerHTML = `<div class="market-side">
        <b></b><div><button type="button" class="book-tab">Buy</button><button type="button" class="book-tab">Sell</button></div>
        <span></span></div>`;
      this.sideBox = this.shop.firstElementChild;
      this.sideBox.querySelectorAll('button').forEach((button, i) => button.addEventListener('click', () => this.openStall(this.key, i ? 'sell' : 'buy')));
      this.buttons = [1, 5, 0, 'haggle'].map((count) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'deal';
        button.innerHTML = '<span class="deal-face"><b></b><i></i></span>';
        button.addEventListener('click', () => {
          if (count === 'haggle') this.beginHaggle();
          else this.trade(count);
        });
        this.shop.append(button);
        return button;
      });
      this.balance = this.add('button', 'deal market-balance');
      this.balance.type = 'button';
      this.balance.innerHTML = '<span class="deal-face"><canvas width="33" height="22" aria-hidden="true"></canvas><b>Tap or press Space when the scales turn green.</b><i aria-live="polite"></i></span>';
      this.beam = this.balance.querySelector('canvas').getContext('2d');
      this.balance.addEventListener('pointerdown', (event) => {
        if (event.button === 0) this.stopHaggle();
      });
      this.balance.addEventListener('click', () => this.stopHaggle());
      this.balance.addEventListener('keydown', (event) => {
        if (event.key !== ' ' && event.key !== 'Enter') return;
        event.preventDefault();
        if (!event.repeat) this.stopHaggle();
      });
    }

    speak(text, seconds = 3) {
      this.words.hidden = false;
      this.words.textContent = text;
      this.quietAt = this.time + seconds;
    }

    openStall(key, side = 'buy') {
      if (this.isPlaying) return this.stopHaggle();
      this.key = key;
      this.side = side;
      this.words.hidden = true;
      this.shop.hidden = !key;
      this.refresh();
      sound.play('button', { volume: 0.35 });
      if (key && document.activeElement === this.signs[key] && this.signs[key].matches(':focus-visible')) {
        (key === 'curios' ? this.buttons[0] : this.sideBox.querySelector('button')).focus({ focusVisible: true });
      }
    }

    max() {
      const { key, side } = this;
      const price = market.price(key, side);
      if (!price) return 0;
      const available = side === 'buy' ? Math.floor(this.stockBar.amountOf('gold') / price) : Math.floor(this.stockBar.amountOf(key));
      return Math.min(market.left(key, side), available);
    }

    label(button, title, price, ready, done = false) {
      button.querySelector('b').textContent = title;
      button.querySelector('i').textContent = price;
      button.classList.toggle('is-poor', !ready);
      button.classList.toggle('is-done', done);
      button.setAttribute('aria-disabled', String(!ready));
    }

    refresh() {
      for (const [key, sign] of Object.entries(this.signs)) {
        const [title, detail] = sign.firstElementChild.children;
        const special = key === 'curios';
        const change = special ? 0 : market[key].price - market[key].yesterday;
        const trend = change > 0 ? 'up' : change < 0 ? 'down' : 'same';
        const buy = market.price(key, 'buy');
        const sell = market.price(key, 'sell');
        title.textContent = titles[key];
        title.dataset.trend = special || !market.left(key) ? '' : trend;
        detail.textContent = special ? `${buy} gold` : `Buy ${buy}   Sell ${sell}`;
        if (!market.left(key)) detail.textContent = special ? 'Sold' : 'Closed';
        sign.setAttribute('aria-label', special ? `${titles[key]}, ${market.thing.title}, ${detail.textContent}` : `${titles[key]}, ${detail.textContent} in gold, price ${trend} since yesterday`);
        sign.setAttribute('aria-expanded', String(key === this.key));
      }
      if (!this.key) return;
      const { key, side } = this;
      const special = key === 'curios';
      const max = this.max();
      const left = market.left(key, side);
      const price = market.price(key, side);
      const buy = side === 'buy';
      const [heading, tabs, note] = this.sideBox.children;
      this.shop.classList.toggle('is-curios', special);
      heading.textContent = special ? market.thing.title : `${titles[key]} at ${price} gold each`;
      tabs.hidden = special;
      tabs.firstElementChild.setAttribute('aria-pressed', String(buy));
      tabs.lastElementChild.setAttribute('aria-pressed', String(!buy));
      note.textContent = special ? market.thing.line : buy ? `${left} left to buy today` : left ? `We take ${left} more today` : 'Enough sold for one evening';
      [1, 5, max].forEach((amount, i) => {
        const button = this.buttons[i];
        button.hidden = special && i !== 0;
        const title = special ? 'Buy it' : `${buy ? 'Buy' : 'Sell'} ${i === 2 ? 'max' : amount}`;
        const worth = market.worth(key, side, amount);
        const total = i === 2 ? `${amount} for ${worth}` : worth;
        this.label(button, title, left ? `${total} gold` : special ? 'Sold' : 'Closed', amount > 0 && max >= amount);
      });
      const tried = market.deals[key];
      const mayAsk = left > 0 && (!buy || price > 1) && !tried;
      const offer = buy ? `${special ? 3 : 1} gold off` : '1 more gold';
      const result = tried === 'miss' ? 'No luck' : tried ? 'Deal!' : 'Lowest price';
      this.label(this.buttons[3], 'Haggle', mayAsk ? offer : !left ? 'Closed' : result, mayAsk, tried && tried !== 'miss');
      this.lastMax = max;
    }

    reply(start, happy) {
      const seller = this.sellers[this.key];
      seller.react(happy ? 'happy' : 'sad');
      seller.reactionTime = -HOP_CROUCH;
      seller.isTalking = true;
      const replies = lines[this.key].slice(start, start + (start ? 6 : 3));
      const words = choose(replies.filter((line) => line !== this.words.textContent));
      this.speak(words);
    }

    refuse(words) {
      this.speak(words);
      sound.play('refuse', { volume: 0.25 });
    }

    trade(count) {
      const { key, side } = this;
      if (!key || this.isPlaying || ![0, 1, 5].includes(count)) return;
      const buy = side === 'buy';
      const price = market.price(key, side);
      const max = this.max();
      const amount = count || max;
      if (!market.left(key)) return this.refuse('Come back tomorrow for fresh stock.');
      if (!market.left(key, side)) return this.refuse('Empty purse! But you may still buy.');
      if (!price) return this.refuse(market.deals[key] ? 'Nobody needs bread today.' : 'No buyers today. Try haggling!');
      if (amount > market.left(key, side)) return this.refuse(buy ? `Only ${market.left(key)} left today.` : `We can take ${market.left(key, side)} more today.`);
      if (!amount || amount > max) return this.refuse(`You need more ${buy ? 'gold' : key}.`);
      const seller = this.sellers[key];
      const spot = { x: seller.x + (seller.flipped ? -14 : 14), y: 50 };
      if (key === 'curios') {
        this.move({ gold: -price }, spot);
        market.take();
        this.showGain(seller.x, 33, market.thing.title, 'is-name');
        this.scatter(spot.x, spot.y, gold, 8);
      } else {
        const worth = market.worth(key, side, amount);
        market[key][buy ? 'bought' : 'sold'] += amount;
        this.move(buy ? { gold: -worth, [key]: amount } : { [key]: -amount, gold: worth }, spot);
      }
      this.reply(9, true);
      this.did('trade', amount);
      this.refresh();
    }

    // One try per stall. Leaving in the middle keeps the same scales at the same moment.
    beginHaggle() {
      const { key, side } = this;
      if (!key || this.isPlaying) return;
      if (market.deals[key]) return this.refuse('One try per stall. Try again tomorrow!');
      if (!market.left(key, side)) return this.refuse(side === 'sell' ? 'Empty purse! Try buying instead.' : 'All done for the day!');
      if (side === 'buy' && market.price(key, side) <= 1) return this.refuse('Already as low as it goes. Try selling!');
      if (!market.attempt) {
        market.attempt = { key, side, time: 0 };
        this.did('haggled', 1);
      }
      this.isPlaying = true;
      this.shop.hidden = true;
      this.words.hidden = true;
      this.balance.hidden = false;
      this.lastTilt = null;
      this.updateBalance(0);
      this.balance.focus();
      sound.play('scales', { volume: 0.5 });
    }

    updateBalance(delta) {
      const attempt = market.attempt;
      if (!attempt) return;
      if (delta && (kingdom.places.veil.isActive || kingdom.places.windows.some((dialog) => dialog.open))) return;
      attempt.time += delta;
      const { time } = attempt;
      if (time >= haggleTime) return this.stopHaggle(true);
      const tilt = Math.round(4 * Math.cos(time * Math.PI / 1.2));
      if (tilt === this.lastTilt) return;
      this.lastTilt = tilt;
      const level = Math.abs(tilt) <= 1;
      const index = wantsLessMotion.matches ? (level ? 4 : 0) : tilt + 4;
      this.beam.clearRect(0, 0, 33, 22);
      this.beam.drawImage(this.pans[index].canvas, 0, 0);
      this.balance.classList.toggle('is-done', level);
      this.balance.querySelector('i').textContent = level ? 'Now!' : 'Wait...';
    }

    stopHaggle(late = false) {
      if (!this.isPlaying || kingdom.places.veil.isActive) return;
      const won = !late && Math.abs(this.lastTilt) <= 1;
      market.deals[this.key] = won ? this.side : 'miss';
      market.attempt = null;
      this.isPlaying = false;
      this.balance.hidden = true;
      this.shop.hidden = false;
      this.refresh();
      this.reply(won ? 0 : 3, won);
      const { x } = this.sellers[this.key];
      this.showGain(x, 32, won ? 'Deal!' : 'No deal', won ? '' : 'is-bad');
      if (won) this.scatter(x, 42, gold, 9);
      sound.play(won ? 'pair' : 'refuse', { volume: 0.4 });
      this.buttons[3].focus({ preventScroll: true });
    }

    tap() {
      if (this.isPlaying) this.stopHaggle();
      else if (this.key) this.openStall(null);
    }

    press() {
      if (this.isPlaying) this.stopHaggle();
    }

    update(delta) {
      super.update(delta);
      if (isPhoneUpright.matches !== this.upright) this.arrange();
      if (this.lessMotion !== wantsLessMotion.matches) {
        this.lessMotion = wantsLessMotion.matches;
        this.catchAt = this.time + 9;
        this.redraw = true;
      }
      if (!this.words.hidden && this.time > this.quietAt) this.words.hidden = true;
      if (this.isPlaying) this.updateBalance(delta);
      if (this.key && this.lastMax !== this.max()) this.refresh();
      for (const key of stalls) {
        const seller = this.sellers[key];
        seller.update(delta);
        if (seller.reactionTime > 1) seller.isTalking = false;
        if (seller.reactionTime > 1.5) seller.reaction = null;
        if (seller.nextLook < this.time) {
          seller.lookAround();
          seller.nextLook = this.time + randomBetween(6, 12);
        }
      }
      if (!this.lessMotion) {
        this.customers.forEach((customer) => customer.update(delta));
        const until = this.catchAt - this.time;
        if (until <= SOUND_AHEAD && until + delta > SOUND_AHEAD && !document.querySelector('dialog[open]')) {
          sound.play('bite', { delay: until, volume: 0.18 });
        }
        if (until <= 0 && until + delta > 0) this.sellers.bread.lookAround();
        if (until < -5) {
          this.catchAt += 23;
          this.redraw = true;
        }
      }
    }

    // The string gives way just as he crouches. He catches the link at the top of his jump.
    drawDog(time) {
      const start = this.hook;
      if (time < 0) {
        const fall = shareOf(time, -0.5, 0.5);
        this.painter.stamp(this.sausage, start - 3 - 5 * fall, 40 + 35 * fall ** 2);
      }
      if (time < -3 || time > 4) return;
      const run = time < 0 ? -104 * (1 - slowDown(shareOf(time, -3, 2.5))) : 170 * shareOf(time, 0.26, 3);
      const jump = arch(shareOf(time, -0.29, 0.58));
      const crouch = arch(shareOf(time, -0.44, 0.15)) + arch(shareOf(time, 0.29, 0.14));
      const step = Math.abs(run) / 12;
      const x = start - 5 + run;
      const y = 79 - 9 * jump + 2 * crouch - arch(step % 1);
      const frame = jump > 0 ? 2 : Math.floor(step * 4) % 4;
      drawShadow(this.painter, x - 10, 92, 10 - 4 * jump, 0.24);
      this.painter.stamp(this.dog[frame], x - 21, y);
      if (time >= 0) this.painter.stamp(this.sausage, x - 3, y + 5);
    }

    drawGoose(time) {
      const turn = (time + 6) % 18;
      const step = turn % 3;
      const reach = 40;
      const x = -24 + reach * (Math.floor(turn / 3) + smooth(shareOf(step, 0.55, 2.45)));
      const roll = slowDown(shareOf(step, 0.25, 1.4));
      const apple = reach * (Math.floor(turn / 3) + roll);
      const peck = step > 0.12 && step < 0.5;
      const frame = peck ? 3 : [0, 1, 0, 2][Math.floor(x / 2 + 20) % 4];
      drawShadow(this.painter, apple, 101, 3, 0.22);
      this.painter.stamp(this.apples[Math.floor(roll * 12) % 4], apple - 5, 98 - 3 * arch(shareOf(step, 0.25, 0.38)));
      drawShadow(this.painter, x + 8, 101, 7, 0.22);
      this.painter.stamp(this.goose[frame], x, 85);
    }

    draw() {
      const { painter } = this;
      // Only the street moves all the time. Repaint a stall when its seller moves or its stock changes.
      const dogTime = this.lessMotion ? -9 : this.time - this.catchAt;
      const moving = this.sparks.length > 0;
      const falling = dogTime >= -0.5 && dogTime < 0;
      const wipe = falling || this.wasFalling;
      this.wasFalling = falling;
      if (wipe) painter.stamp(this.behindLink, this.hook - 8, 40);
      if (this.redraw || moving) painter.stamp(this.scene, 0, -CEILING_HEIGHT);
      else if (!this.lessMotion) painter.stamp(this.street, 0, 68);
      for (const { key, x } of this.row) {
        const seller = this.sellers[key];
        const pose = seller.pose();
        const face = [pose.eyesClosed, pose.headTurned, pose.mouthOpen, pose.smiling, pose.legs, seller.reaction, market.left(key)].join();
        const changed = this.redraw || moving || (key === 'bread' && wipe) || seller.reaction || seller.face !== face;
        seller.face = face;
        if (!changed) continue;
        painter.within(x - 19, 30, 39, 25, () => {
          painter.stamp(seller.back, x - 19, 30);
          seller.draw(painter, { bread: 1 });
        });
        if (key === 'curios') {
          if (!market.sold) painter.stamp(this.offer, x - 18, 37);
        } else {
          const { bought, sold } = market[key];
          const count = 5 + Math.round((sold - bought) * (sold > bought ? 4 : 5) / limit);
          painter.stamp(this.crates[key][count], x + 1, 35);
          if (key === 'bread' && this.lessMotion) this.drawDog(dogTime);
        }
      }
      const still = this.lessMotion && !this.redraw && !moving;
      this.redraw = moving; // once more after the last spark has fallen
      if (still) return;
      if (!this.lessMotion) this.drawDog(dogTime);
      this.customers[0].draw(painter, { bread: 1 });
      this.customers[2].draw(painter, { bread: 1 });
      this.drawGoose(this.lessMotion ? 0 : this.time);
      this.customers[1].draw(painter, { bread: 1 });
      painter.stamp(this.foreground, 0, 92);
      this.drawSparks();
    }
  }
  ROOMS.market = MarketPlace;
}
