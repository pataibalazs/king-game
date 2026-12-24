'use strict';
// The old cellar. Ten rows of digging, then a place to walk about in. The lift stops at each one.
//
// The king digs at his own risk. What he finds lies in a basket until he goes up with it, and when the ceiling comes down, the
// basket of this evening is lost. The beam above his head shows how safe it is: every sign has one chance that the next stroke
// is one too many. The first two signs are only warnings, so nobody loses a basket who has not seen the dust and the crack.
// strokes: so many of them a sign lasts, in each of the six layers. Deep ground gives more and has less patience.
const CELLAR_SIGNS = [
  { id: 'calm', chance: 0, strokes: [6, 6, 5, 5, 4, 4] },
  { id: 'dust', chance: 0, strokes: [3, 3, 3, 3, 3, 2] },
  { id: 'crack', chance: 0.04, strokes: [4, 3, 3, 3, 3, 3] },
  { id: 'stones', chance: 0.14, strokes: [3, 3, 3, 2, 2, 2] },
  { id: 'groan', chance: 0.32, strokes: [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity] }, // it does not get better by itself
];
const CELLAR_GOODS = { gold: [3, 3, 4, 4, 4, 5], wood: [1, 1, 1, 2, 2, 2], crystal: [0, 0, 0, 2, 0, 0] }; // in one block of each layer, written for a hamlet; every third block has one more
const CELLAR_PROPS = { wood: -6 }; // new props under the beam, and the ceiling is calm again
const CELLAR_THINGS = {};
{
  const { wood, gold, stone, black, white, brown, warm, dirt, red, blue, teal, purple, plaster, pink, orange, green } = PALETTE;
  const COLUMNS = 21;
  const SIZE = 10;
  const FLOOR = 52;
  const ROWS = 11;
  const SPAN = ROWS * SIZE + 32;
  const LAST = 6 * ROWS;
  const OIL = 22; // strokes of one evening
  const HIT = SOUND_AHEAD;
  const OIL_FOUND = 3;
  const STEP = 0.16;
  const FALL = 1.15;
  const stops = ['Cellar', 'Dinosaur clay', 'Blind brook', 'Crystal caves', 'Mole court', 'Warm rock', 'The last door'];
  const earth = [dirt, brown, mixRamp(teal, stone[1], 0.36), mixRamp(purple, blue[2], 0.34), warm, PALETTE.roof, stone];
  const number = (col, row) => row * COLUMNS + col;
  const rowOf = (id) => Math.floor(id / COLUMNS);
  const xOf = (id) => 4 + id % COLUMNS * SIZE;
  const floorOf = (row) => FLOOR + row * SIZE + Math.floor(row / ROWS) * 32;
  const atStop = (row) => row % ROWS === 0;
  const layerOf = (id) => Math.min(CELLAR_SIGNS[0].strokes.length - 1, Math.floor(rowOf(id) / ROWS));
  const onMap = wholeFrom(0, number(COLUMNS - 1, LAST));
  const beside = (id, step) => onMap(id + step) && (Math.abs(step) === COLUMNS || rowOf(id) === rowOf(id + step));

  HATS.pitLamp = (brush) => {
    brush(1, -2, 10, 5, gold[2]);
    brush(2, -3, 7, 5, gold[3]);
    brush(3, -2, 3, 2, gold[4]);
    brush(-1, 1, 14, 2, gold[1]);
    brush(-1, 1, 14, 1, gold[3]);
    brush(6, -3, 5, 5, stone[0]);
    brush(7, -2, 3, 3, gold[4]);
    brush(7, -2, 2, 2, white[4]);
  };

  const miner = { hair: 'brown', top: 'teal', legs: 'blue', hat: 'pitLamp', beard: 'brown' };
  addBuilder({
    place: 'cellar', day: 14, fact: 'cellar-open',
    person: { name: 'Digby Underhill', voice: 'dwarf', tone: -3, look: { ...miner, item: 'lantern' } },
    words: 'Your Majesty, I knocked on the cellar floor. It knocked back! May I dig there?',
    wordsAgain: 'Three knocks for yes, Your Majesty. Shall I open the cellar and count them?',
    thanks: 'Five knocks! Someone down there is very keen.',
    sorry: 'I will put down a rug. A very thick one.',
    change: { gold: -40 }, news: 'Digby found a staircase under the rug.',
  });

  // Finds. The little corner in the earth comes from the same drawing as the one in the trophy room.
  const inks = {
    k: OUTLINE, s: stone[2], S: stone[4], w: white[4], W: white[1], t: wood[2], T: wood[4], p: plaster[3],
    y: gold[2], Y: gold[3], l: gold[4], r: red[2], R: red[3], b: blue[2], B: blue[4], a: teal[3], A: teal[4],
    v: purple[2], V: purple[4], g: green[2], G: green[4], P: pink[3], o: orange[3],
  };
  const hidden = new Map();
  function find(id, col, row, title, line, rows) {
    const left = Math.floor((20 - Math.max(...rows.map((r) => r.length))) / 2);
    const top = Math.floor((18 - rows.length) / 2);
    CELLAR_THINGS[id] = { title, line, foot: top + rows.length, draw: (part) => part.map(rows, inks, left, top) };
    if (row) hidden.set(number(col, row), id);
  }

  find('beet', 11, 2, 'The first beet', 'It has been down here since before the soup.', [
    '..G...Gg.', '..GG.Ggg.', '...ggg...', '.RPRRRrr.', 'RPPRRRRrr', 'RPRRRRrrr', '.RRRRrrr.', '..rrRrr..', '....rr...', '.....r...',
  ]);
  find('key', 9, 6, 'The brook key', 'A little tag says "Chest by the brook".', [
    '..lYY..', '.lY.Yy.', 'lY...Yy', 'lY...Yy', '.YYYYy.', '...Yy..', '...Yy..', '...YYyy', '...Yy..', '...YYYy',
  ]);
  find('jam', 14, 9, 'Lost jam', 'The label says "Use before Tuesday". Which one?', [
    '.wwRRwwR.', '.RRwwRRr.', 'wwwwwwwWW', 'wRPrRrrrW', 'wPRRRrrrW', 'wRppppprW', 'wRpprpprW', 'wRppppprW', 'WrrrrrrrS', '.WWWWWSS.',
  ]);
  find('tooth', 7, 14, 'A milk tooth', 'A very big baby once lived here.', [
    '.wwww..wwww.', 'wwwwwwwwwwwW', 'wwwwwwwwwwWW', '.wwwwwwwwWW.', '..wwwwwwWW..', '..wwwW.wwW..', '..wwW..wwW..', '..ww...wW...', '...w...W....',
  ]);
  find('fern', 13, 19, 'Stone fern', 'It needs one drop of water every thousand years.', [
    '......Gg.', '..G..Ggg.', '..GG.Gg..', '...ggg.GG', '.G..gggg.', '.GG.gg...', '..ggg.GG.', '...gggg..', '...g.....', '..g......',
  ]);
  find('pearl', 0, 0, 'The moon of the brook', 'It rolls uphill at night.', [
    '....www....', '..wwwwwWW..', '.wwwwwwwWW.', '.wwwwwwWWW.', 'BwwwwwwWWWB', 'bBWWWWWWWBb', 'bBBbBBBbBBb', '.bBbBBBbBb.', '..bbBBBbb..', '....bbb....',
  ]);
  find('boot', 10, 25, 'A rubber boot', 'A blind fish kept its spare bubbles in here.', [
    'lYYYYYYy....', 'yyyyyyyy....', '.YlYYYy.....', '.YlYYYy.....', '.YlYYYy.....', '.YlYYYy.....', '.YlYYYYYYy..', '.YYYYYYYYYy.', '.YYYYYYYYYYy', '.ttttttttttt',
  ]);
  find('boat', 6, 30, 'A paper ship', 'Its whole crew fits on a stamp.', [
    '.....t.....', '.....tw....', '.....tww...', '....wtwww..', '...wwtwwwW.', '..wwwt.....', 'wWWWWWWWWww', '.wwwwwwwwW.', '..WWWWWWW..',
  ]);
  find('prism', 12, 35, 'A piece of Tuesday', 'Hold it up to the light and it is Tuesday again.', [
    '....w....', '...wAa...', '..wBAaa..', '.wBBaaab.', 'wBBBaabbb', '.bBBaabb.', '..bBabb..', '...bbb...', '....b....',
  ]);
  find('fork', 8, 39, 'A singing fork', 'It hums when it gets near a potato.', [
    'wW..wW..wW', 'wW..wW..wW', 'wW..wW..wW', '.wW.wW.wW.', '..wwwwWW..', '....wW....', '....wW....', '....wW....', '...Vvvv...', '...Vvvv...',
  ]);
  find('quill', 10, 46, 'A mole pen', 'Both ends write yes. It saves time.', [
    '......VVP', '.....VVPv', '....VVPvv', '...VVPvv.', '..VVP.vv.', '..VPvvv..', '..Pvv....', '.p.......', 'p........',
  ]);
  find('stool', 15, 50, 'A very high throne', 'The mole king needs a ladder to sit on it.', [
    '.Y..Y..Y.', '.YYYYYYy.', '.yrRrrry.', '.yrRrrry.', 'YRRRRRRRY', 'yrrrrrrry', '.ttttttt.', '.Tt...Tt.', '.Tt...Tt.', '.Tt...Tt.',
  ]);
  find('nightcap', 9, 57, 'A warm nightcap', 'It yawns before you do.', [
    '....BBBbb....', '...BwBBbbb...', '..BBwBBbb.b..', '..BBBBBbb.ww.', '.BBwBBbbb.wW.', '.BwBBBbbbb...', 'wwwwwwwwwww..', 'WWWWWWWWWWW..',
  ]);
  find('pan', 12, 60, 'A little pan', 'It has cooked one egg for sixty years.', [
    '..SSSSS.......', '.Swwwwws......', 'SwwwYYwws.....', 'SwwwYywwsTTTtt', 'sSwwwwwSs.....', '.ssSSSss......', '..sssss.......',
  ]);
  find('coal', 5, 64, 'A pet coal', 'Fetch is easy. Drop it is harder.', [
    '...oss...', '..sSSss..', '.sSSssss.', 'sSskssksk', 'ssskssksk', 'kssoRsskk', '.kksskkk.', '..kkkkk..',
  ]);
  find('dawn', 0, 0, 'A spare morning', 'For days when the first one goes wrong.', [
    '.....Y.....', '.Y..YYY..Y.', '..YlYYYyY..', '..lYYYYYy..', 'YlYkYYkYYyY', '.lYkYYkYyy.', '..YYrrYyy..', '..YyyyyyY..', '.Y..yyy..Y.', '.....Y.....',
  ]);
  [10, 9, 11, 12, 9, 8, 10].forEach((col, i) => hidden.set(number(col, 12 + i + (i > 3 ? 2 : 0)), 'bone'));

  // The number of the square and the seed decide what is inside, even after a long time away.
  function block(id, seed) {
    const row = rowOf(id);
    const layer = Math.floor(row / ROWS);
    const roll = noiseAt(id, seed, 8);
    const hard = noiseAt(id, seed, 12);
    let kind = hidden.get(id);
    if (!kind) {
      if (roll < 0.11) kind = 'gold';
      else if (roll < 0.21) kind = 'wood';
      else if (roll < 0.245) kind = 'oil';
      else if (roll < 0.3) kind = 'rock';
      else if (layer === 3 && roll < 0.42) kind = 'crystal';
    }
    if (id === number(10, 1)) return { kind: 'gold', strength: 1, amount: 2 };
    if (id === number(10, 3)) kind = 'wood';
    const strength = hard < 0.54 - layer * 0.045 ? 1 : hard < 0.9 - layer * 0.04 ? 2 : hard < 0.98 ? 3 : 4;
    return { kind, strength, amount: (CELLAR_GOODS[kind]?.[layer] ?? 0) + Number(noiseAt(id, seed, 9) > 0.67) };
  }
  const placeOf = (thing) => [...hidden].find(([, id]) => id === thing)?.[0]; // the pearl and the morning lie in no block

  class Mine {
    constructor() {
      this.example = {
        seed: wholeFrom(1, 999999), day: wholeFrom(0), oil: wholeFrom(0), here: onMap, best: onMap,
        cuts: [wholeFrom(0, COLUMNS * (LAST + 1) * 4 - 1)], found: [(id) => Object.hasOwn(CELLAR_THINGS, id)],
        answer: (a) => ['', 'yes', 'no'].includes(a), loose: (id) => id === -1 || onMap(id),
        sign: maybe(wholeFrom(0, CELLAR_SIGNS.length - 1)), strain: maybe(wholeFrom(0)), props: maybe(wholeFrom(0)), isUp: maybe(false),
        basket: maybe({ gold: wholeFrom(0), wood: wholeFrom(0), things: [(id) => Object.hasOwn(CELLAR_THINGS, id)] }), told: maybe([(id) => Object.hasOwn(CELLAR_THINGS, id)]),
      };
      this.seed = Math.floor(Math.random() * 999999) + 1;
      this.day = 0;
      this.oil = OIL;
      this.here = number(10, 0);
      this.best = this.here;
      this.cuts = new Map();
      this.found = [];
      this.answer = '';
      this.loose = -1;
      this.told = []; // the finds that somebody has already heard of upstairs, see TOWN_TELLS
      this.rest();
    }

    // The ceiling has slept, and the basket is empty.
    rest() {
      this.sign = 0; // in CELLAR_SIGNS
      this.strain = 0; // strokes under this sign
      this.props = 0; // bought tonight
      this.isUp = false; // the digging of this evening is over
      this.basket = { gold: 0, wood: 0, things: [] };
    }

    get bones() {
      let count = 0;
      hidden.forEach((kind, id) => { if (kind === 'bone' && this.cuts.get(id) === 4) count += 1; });
      return count;
    }

    get hasBasket() {
      const { gold, wood, things } = this.basket;
      return gold + wood + things.length > 0;
    }

    get canDig() {
      return this.oil > 0 && !this.isUp;
    }

    fillLamp() {
      if (this.day === kingdom.day) return;
      this.day = kingdom.day;
      this.oil = Math.round(bonuses.amount('cellar', OIL));
      this.rest();
    }

    blockAt(id) {
      return block(id, this.seed);
    }

    isShelfThing(kind) {
      return Object.hasOwn(CELLAR_THINGS, kind);
    }

    isFree(id) {
      return atStop(rowOf(id)) || this.cuts.get(id) === 4;
    }

    // Where the king can step or dig from here. Up he only climbs what is open.
    stepsFrom(id) {
      return [1, -1, COLUMNS, -COLUMNS].filter((step) => beside(id, step) && (step !== -COLUMNS || this.isFree(id + step))).map((step) => id + step);
    }

    // One stroke. "luck" from 0 to 1 is only given by the tests. The sign that the king sees decides, and only afterwards it may
    // get worse, by one step at most: so whoever goes down with the lift takes no warning with him that he has not seen.
    strike(id, luck = Math.random()) {
      const { kind, strength, amount } = this.blockAt(id);
      const cuts = (this.cuts.get(id) || 0) + 1;
      const opens = cuts >= strength;
      this.oil -= 1;
      if (luck < CELLAR_SIGNS[this.sign].chance) return { falls: true, lost: this.collapse(id) };
      this.cuts.set(id, opens ? 4 : cuts);
      const before = this.sign;
      this.strain += 1;
      if (this.strain >= CELLAR_SIGNS[this.sign].strokes[layerOf(id)]) Object.assign(this, { sign: this.sign + 1, strain: 0 });
      const gain = opens ? this.fill(kind, amount) : null;
      if (opens && kind === 'oil') this.oil += OIL_FOUND;
      if (opens && kind === 'rock') this.loose = id;
      return { falls: false, opens, kind, gain, isWorse: this.sign > before };
    }

    // What was in the block. Goods grow with the kingdom, like everywhere.
    fill(kind, amount) {
      if (!(kind in CELLAR_GOODS)) return null;
      const key = kind === 'wood' ? 'wood' : 'gold';
      const gain = grownChange({ [key]: amount });
      this.basket[key] += gain[key];
      return gain;
    }

    find(thing) {
      if (this.found.includes(thing)) return false;
      this.found.push(thing);
      if (placeOf(thing) !== undefined) this.basket.things.push(thing);
      return true;
    }

    // The special finds roll back to where they were, so nothing is lost for good. The king stands on the landing above.
    collapse() {
      const lost = this.basket;
      this.found = this.found.filter((thing) => !lost.things.includes(thing));
      lost.things.forEach((thing) => this.cuts.delete(placeOf(thing)));
      Object.assign(this, { basket: { gold: 0, wood: 0, things: [] }, isUp: true, loose: -1, here: number(this.here % COLUMNS, layerOf(this.here) * ROWS) });
      return lost;
    }

    // Returns what was in the basket. The digging is over then, because an empty basket has nothing to lose.
    carryUp() {
      const { basket } = this;
      Object.assign(this, { basket: { gold: 0, wood: 0, things: [] }, isUp: true });
      this.spreadWord();
      return basket;
    }

    // Whoever comes because of a find, and what the town will tell. In a kingdom from before the basket this catches up.
    spreadWord() {
      const fresh = this.found.filter((thing) => !this.told.includes(thing));
      fresh.forEach((thing, i) => {
        const chapter = kingdom.storybook.chapters.get(`cellar-${thing}`);
        if (chapter) kingdom.storybook.expect(chapter, COMES.after + i * COMES.gap);
        else if (thing in TOWN_TELLS && hasCourt()) court.later.push({ day: kingdom.day + COMES.days + i * COMES.gap, id: `cellar-${thing}`, ...TOLD_BY, ...TOWN_TELLS[thing] });
      });
      this.told.push(...fresh);
    }

    // The page was closed while the king was down there: Digby has carried up what was in the basket.
    morning() {
      if (!this.hasBasket) return;
      const { gold, wood } = this.carryUp();
      kingdom.give({ gold, wood });
    }

    get price() {
      return grownChange(CELLAR_PROPS);
    }

    get canProp() {
      return this.canDig && this.sign > 0;
    }

    prop() {
      Object.assign(this, { sign: 0, strain: 0, props: this.props + 1 });
    }

    // One small number per touched square. Four means a tunnel, even in soft ground.
    pack() {
      const { seed, day, oil, here, best, found, answer, loose, sign, strain, props, isUp, basket, told } = this;
      const cuts = Array.from(this.cuts, ([id, n]) => id * 4 + n - 1);
      return { seed, day, oil, here, best, cuts, found: [...found], answer, loose, sign, strain, props, isUp, basket: { ...basket, things: [...basket.things] }, told: [...told] };
    }

    unpack({ cuts, found, told = [], basket, sign = 0, strain = 0, props = 0, isUp = false, seed, day, oil, here, best, answer, loose }) {
      Object.assign(this, { seed, day, oil, here, best, found: [...found], told: [...told], answer, loose, sign, strain, props, isUp });
      this.basket = basket ? { ...basket, things: [...basket.things] } : { gold: 0, wood: 0, things: [] };
      this.cuts = new Map(cuts.map((n) => [Math.floor(n / 4), n % 4 + 1]));
    }
  }
  const mine = kingdom.add('cellar', new Mine());
  PLACES.cellar.giftNow = () => mine.day !== kingdom.day || mine.canDig ? 'gold' : null;

  // ---- what comes of a find when it stands on the shelf: somebody comes to the hall because of it, or the town tells of it one
  // morning. Both are written for a hamlet, like everything in court/words/.
  const TOLD_BY = { name: 'Digby Underhill', look: { ...miner, item: 'lantern' } };
  const COMES = { after: 4, days: 3, gap: 2 }; // answers until the visitor, days until the line in the morning, and so much more for every other find of the same evening
  const TOWN_TELLS = {
    fern: { change: { gold: 14 }, news: 'The stone fern drank its drop of water. People paid to see it swallow.' },
    pearl: { change: { mood: 4 }, news: 'The moon of the brook rolled up the hill at night. Half the town walked behind it, in slippers.' },
    boat: { change: { gold: 16 }, news: 'The paper ship sailed down the gutter to the harbour. Its captain has paid the harbour fee.' },
    prism: { change: { gold: 20 }, news: 'Somebody held up your piece of Tuesday. So there were two market days this week.' },
    quill: { change: { wood: 9 }, news: 'The mole pen signed a letter all by itself. It said yes to a cart of wood.' },
    stool: { change: { wood: 8, mood: 1 }, news: 'The mole king thanks you for keeping his throne. He has sent logs, for a ladder.' },
    pan: { change: { bread: 8 }, news: 'The little pan cooked its egg for the whole street. It is still the same egg.' },
    coal: { change: { wood: 9 }, news: 'Your pet coal slept in the stove of the school. The children brought their logs back.' },
    dawn: { change: { mood: 6 }, news: 'The first morning went wrong, so the town took your spare one. Everybody slept twice.' },
  };
  Object.assign(CHAPTERS, {
    'cellar-beet': {
      who: 'basil', look: { item: null }, words: 'The first beet! May I cook it for the whole street? It is old, so it needs a very long fire.',
      thanks: 'You get it back. It only says hello to the soup.', sorry: 'Then I cook the second beet. Nobody has heard of it.',
      change: { wood: -6, people: 2 }, isLast: true, news: { yes: 'The first beet boiled all night, and then it went home to its shelf.' },
    },
    'cellar-jam': {
      who: 'tilda', mark: 'mill', look: { item: null }, words: 'You found my jam! I lost it on a Tuesday, sixty years ago. It ticks a little. Shall I open it?',
      thanks: 'Everybody behind something, please!', sorry: 'Good. I was hoping that you would say that.',
      change: { bread: 2 }, isLast: true, news: { yes: 'Tilda opened a very old jam. She stood behind a door.', no: 'The old jam stays shut. It ticks on its shelf.' },
    },
    'cellar-tooth': {
      who: 'digby', mark: 'hammer', words: 'The owner of the milk tooth came up, Your Majesty. He is nine metres tall, and wants a coin for it. A big one.',
      thanks: 'He put it under his pillow. The pillow is a barn.', sorry: 'I will tell him. From far away, and with a horn.',
      change: { gold: -20 }, isLast: true, news: { yes: 'A very big baby has a coin now, and nobody dares to take it.', no: 'Somebody very big cried last night. All the wells are full.' },
    },
    'cellar-boot': {
      who: 'nemo', words: 'That is a fish boot on your shelf! May I fish in your brook? They are blind, so it feels like cheating.',
      thanks: 'I will wave before I pull. That is only fair.', sorry: 'You are right. I could never look them in the eye.',
      change: { bread: 9 }, isLast: true, news: { yes: 'Old Nemo fished in the cellar. The fish did not see it coming.', no: 'The blind fish are safe. They do not know it yet.' },
    },
    'cellar-fork': {
      who: 'gus', words: 'Your fork hums when a potato is near! May I walk it over my field? It wants a singing teacher.',
      thanks: 'Hear that? It is a big one! Or a high one.', sorry: 'Then I dig in silence, like my father.',
      change: { gold: -20 }, isLast: true, news: { yes: 'The singing fork walks over the field and takes lessons.', no: 'The fork hums alone. The potatoes stay where they are.' },
    },
    'cellar-nightcap': {
      who: 'digby', mark: 'hammer', words: 'The sleeper down there has cold ears without his cap. He turns over, and houses shake! May I buy wool?',
      thanks: 'Forty balls, and two ladders. He has big ears.', sorry: 'Then tell the town to hold its cups.',
      change: { gold: -30 }, isLast: true, news: { yes: 'Eleven aunts knit a new cap for somebody under the town.', no: 'The sleeper turned over in the night, and so did nine chimneys.' },
    },
  });

  // ---- stones, buried things and the dark wood of the tunnels
  const badge = (rows, colors = inks) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, colors, 1, 1));
  const treasure = (id) => outlinedThing(20, 18, CELLAR_THINGS[id].draw);
  function corners() {
    const marks = {
      gold: badge(['.lY.', 'lYYY', 'YYYy']),
      wood: badge(['TTTTTp', 'tTttTp', 'tttttT']),
      barrel: badge(['.TTt.', 'Ttttt', 'SSsss', 'Ttttt', 'Ttttt', 'SSsss', '.ttt.']),
      oil: badge(['..s...', 'RRRr.s', 'RlRrs.', 'RRRr..', 'rrrr..']),
      bone: badge(['ww..ww', 'wwwwwW', 'wW..WW']),
      rock: badge(['.SSSs.', 'SSSsss', 'SssssS', '.ssss.']),
      crystal: badge(['..w..', '.wAa.', 'wAAab', '.aab.', '..b..']),
    };
    for (const id of Object.keys(CELLAR_THINGS)) {
      const mark = new PixelLayer(8, 8);
      mark.context.drawImage(treasure(id).canvas, 6, 5, 8, 8, 0, 0, 8, 8);
      marks[id] = mark;
    }
    return marks;
  }

  function soil(layer, level) {
    const ramp = earth[level];
    const deep = mixRamp(ramp, ramp[0], 0.32);
    const pale = mixRamp(ramp, plaster[2], 0.14);
    for (let x = 0; x < 210; x += 1) {
      const fold = 4 * Math.sin(x * 0.13) + 6 * Math.sin(x * 0.047 + level);
      for (let y = 0; y < 100; y += 1) {
        const seam = Math.sin((y + fold) / 5) + Math.cos(x * 0.07 + y * 0.16);
        const light = 0.47 + 0.09 * seam + 0.05 * Math.cos(x * 0.17 - y * 0.46) + 0.21 * Math.max(0, 1 - y / 12);
        layer.dot(x, y, toneAt(pale, light, x, y, 0.6));
      }
    }
    for (let i = 0; i < 145; i += 1) {
      const x = Math.floor(noiseAt(i, level) * 210);
      const y = Math.floor(noiseAt(i, level, 1) * 100);
      layer.rect(x, y, i % 4 + 1, 1, i % 3 ? deep[2] : pale[3]);
      if (i % 3 === 0) layer.dot(x + 1, y + 1, deep[1]);
    }
    // Roots with little forks, pale streaks of chalk, or red seams in the warm rock.
    for (let i = 0; i < 12; i += 1) {
      let x = i * 19 + 3;
      const start = i % 3 ? 0 : 44;
      const length = 11 + Math.floor(noiseAt(i, level, 2) * 24);
      for (let j = 0; j < length; j += 1) {
        const y = j + start;
        if (j % 4) x += Math.round(Math.sin(j / 5 + i) * 0.75);
        layer.rect(x, y, 2, 1, deep[1]);
        layer.dot(x, y, level === 5 ? orange[3] : level === 0 ? wood[3] : pale[3]);
        if (j % 9 === 5) layer.line(x + 1, y, x + 5, y + 5, deep[1]);
      }
    }
    for (let y = 0; y < 100; y += SIZE) for (let x = 0; x < 210; x += SIZE) {
      const id = number(x / SIZE, level * ROWS + 1 + y / SIZE);
      const { strength } = block(id, mine.seed);
      const width = Math.floor(noiseAt(id, 1) * 5);
      layer.rect(x + 1, y + 9, 8, 1, deep[1]);
      layer.rect(x + 9, y + 1, 1, 9, deep[1]);
      layer.rect(x + 1, y, 2 + width, 1, pale[3]);
      layer.dot(x, y, deep[1]);
      if (strength > 1) {
        const rock = strength === 2 ? ramp : mixRamp(stone, ramp[2], 0.36);
        const half = strength + 0.6;
        layer.blob(x + 5, y + 5, half, half - 0.5, rock, -0.13);
        layer.rect(x + 4, y + 7, 3, 1, rock[1]);
        layer.rect(x + 3, y + 3, 2, 1, rock[4]);
      }
    }
  }

  // The shelves for the finds, on both sides of the lamp. Everything has its own place, and a paper waits there until it comes.
  const SHELF_STEP = 13;
  const SHELVES = [
    { x: 88, y: 26, things: ['beet', 'key', 'jam', 'pearl'] }, { x: 88, y: 41, things: ['tooth', 'fern', 'boot', 'boat'] },
    { x: 152, y: 21, things: ['prism', 'fork', 'quill', 'stool'] }, { x: 152, y: 35, things: ['nightcap', 'pan', 'coal', 'dawn'] },
  ];

  function drawCellar(layer) {
    const wall = new PixelLayer(210, FLOOR + CEILING_HEIGHT);
    drawBricks(wall, 0, 0, 210, 49, warm);
    drawPlanks(wall, 0, 0, 210, 7, 7);
    drawPlanks(wall, 0, 48, 210, 9, 9);
    for (const x of [18, 82, 143, 196]) {
      wall.rect(x, 0, 6, 49, wood[1]);
      wall.rect(x + 1, 0, 4, 49, wood[2]);
      wall.rect(x + 1, 0, 1, 49, wood[3]);
      for (let j = 0; j < 11; j += 1) wall.rect(x - 11 + j, 7 + j, 4, 1, wood[2]);
    }
    tintHall(wall);
    const furniture = new PixelLayer(210, wall.height);
    furniture.outlined((part) => {
      for (let i = 0; i < 9; i += 1) {
        const x = 14 + i * 5;
        const y = i * 6;
        part.rect(x, y, 16, 5, wood[2]);
        part.rect(x - 1, y, 18, 1, wood[4]);
        part.rect(x, y + 4, 16, 2, wood[1]);
        if (i % 2 === 0) part.rect(x + 16, y - 10, 2, 11, wood[3]);
      }
      for (let i = 0; i < 3; i += 1) part.line(38, i - 2, 71, 37 + i, wood[i + 1]);
    });
    SHELVES.forEach(({ x, y, things }) => drawShelf(furniture, x, y, things.length * SHELF_STEP + 1, []));
    [[142, 35], [171, 35]].forEach(([x, y]) => furniture.outlined((part) => drawBarrel(part, x, y, 26, 18)));
    furniture.outlined((part) => {
      part.rect(141, 53, 58, 2, wood[2]);
      part.rect(141, 52, 58, 1, wood[4]);
    });
    for (let i = 0; i < 16; i += 1) {
      const x = Math.floor(noiseAt(i, 3) * 206);
      wall.rect(x, 49 + i % 6, 3, 1, warm[1]);
    }
    tintLayer(furniture, 0.24);
    layer.stamp(wall);
    layer.stamp(furniture);
    SHELVES.forEach(({ x, y, things }) => things.forEach((id, i) => {
      const left = x + 1 + i * SHELF_STEP;
      if (mine.found.includes(id) && !mine.basket.things.includes(id)) layer.stamp(treasure(id), left - 4, y - CELLAR_THINGS[id].foot);
      else layer.rect(left + 4, y + 1, 4, 2, plaster[3]); // a paper that waits for a name
    }));
    for (const x of [64, 146]) {
      layer.rect(x, 7, 1, 10, stone[0]);
      layer.stamp(badge(['..sss..', '.s...s.', 'SSSSSSs', 'sylllys', 'slwwlys', 'slwwlys', 'sylllys', 'syYYYys', 'sssssss', '..sss..']), x - 4, 15);
    }
    layer.rect(0, 56, 210, 1, OUTLINE);
  }

  // ---- the beam above the king. It is worse with every sign, and the crack in it grows with every stroke.
  const BEAM = { width: 50, height: 17 };
  function beam(sign, strain) {
    return outlinedThing(BEAM.width, BEAM.height, (part) => {
      const middle = BEAM.width / 2;
      const sag = [0, 0, 0, 2, 5][sign];
      const long = [0, 0, 6 + strain * 3, 18, 22][sign]; // of the crack, to each side
      for (let x = 2; x < BEAM.width - 2; x += 1) {
        const far = Math.abs(x - middle) / middle;
        const y = 3 + Math.round(sag * (1 - far));
        part.rect(x, y, 1, 6, wood[2]);
        part.rect(x, y, 1, 1, wood[4]);
        part.rect(x, y + 1, 1, 1, wood[3]);
        part.rect(x, y + 5, 1, 1, wood[1]);
        if (x % 11 === 4) part.rect(x, y + 2, 1, 2, wood[1]);
      }
      for (const x of [4, BEAM.width - 7]) {
        part.rect(x, 3, 3, 7, stone[2]);
        part.rect(x, 3, 1, 7, stone[4]);
        part.dot(x + 1, 6, OUTLINE);
      }
      const yOf = (x) => 3 + Math.round(sag * (1 - Math.abs(x - middle) / middle));
      if (sign === 1) for (let i = 0; i <= strain + 1; i += 1) part.rect(middle - 2 + i, yOf(middle) + 1 + (i % 2), 1, 1, OUTLINE);
      for (let x = middle - long; long > 0 && x <= middle + long; x += 1) {
        const y = yOf(x) + [1, 1, 2, 3, 2, 1, 2, 2][(x + 64) % 8];
        part.rect(x, y, 1, Math.abs(x - middle) < long * 0.6 ? 2 : 1, OUTLINE);
        if (x % 5 === 0) part.rect(x, y + 2, 1, 2, OUTLINE);
      }
      if (sign >= 3) {
        for (const [x, up, down] of [[-3, 0, 6], [1, 1, 6], [4, 0, 3]]) part.rect(middle + x, yOf(middle + x) + up, 1, down, OUTLINE);
        for (const [x, y, tall] of [[-6, 6, 3], [-1, 6, 4], [6, 6, 2]]) part.rect(middle + x, yOf(middle + x) + y, 1, tall, wood[4]);
      }
      if (sign === 4) part.rect(middle - 1, yOf(middle), 3, 6, OUTLINE);
    });
  }

  // The basket gets a heap when there is something in it, and lies on its side after the ceiling came down.
  function drawBasket(heap, isSpilled = false) {
    const rows = isSpilled ? ['...tTTt....', '..TtTtTt...', '.tTtTtTT...', '.TtTtTtT...', '.tTtTtTT.T.', '..TtTtTt..t', '...tTTt....'] : ['T.........T', 'TTTTTTTTTTT', 'tTtTtTtTtTt', '.tTtTtTtTt.', '.TtTtTtTtT.', '..TtTtTtT..', '..ttttttt..'];
    return outlinedThing(13, 14, (part) => {
      if (heap > 0) part.map(['...lYy.....', '..lYYYyY...', '.YYlYYYYyy.'].slice(3 - Math.min(3, heap)), inks, 1, 6 - Math.min(3, heap));
      part.map(rows, inks, 1, 6);
    });
  }

  function dinosaur(wag) {
    return outlinedThing(48, 32, (p) => {
      const ivory = plaster[4];
      for (let i = 0; i < 9; i += 1) p.rect(17 - 2 * i, 16 - i * i * 0.09 + i * wag * 0.42, 3, i < 5 ? 3 : 2, plaster[i % 2 ? 3 : 2]);
      for (const x of [17, 26]) {
        p.rect(x, 18, 3, 11, plaster[2]);
        p.rect(x, 18, 1, 10, ivory);
        p.rect(x - 1, 23, 5, 2, plaster[3]);
        p.rect(x - 1, 28, 6, 2, ivory);
      }
      for (let i = 0; i < 5; i += 1) {
        p.rect(15 + i * 4, 14 - i % 2, 4, 3, plaster[3]);
        p.rect(16 + i * 4, 16, 2, 5 - Math.abs(2 - i), ivory);
        p.dot(17 + i * 4, 20 - Math.abs(2 - i), plaster[2]);
      }
      for (let i = 0; i < 4; i += 1) p.rect(30 + i, 13 - i * 2, 4, 2, plaster[i % 2 ? 2 : 4]);
      p.map(['..wwwwww...', '.wwwwwwww..', 'wwkkwwwwwww', 'wwkkwwwwwkw', 'wwwwwwwwwww', '.pwwkkwkw..', '..ppwwwwww.'], inks, 32, 2);
      p.map(['r..r', 'RrrR', 'r..r'], inks, 31, 11);
    });
  }

  // When he is afraid he holds both paws over his head.
  function mole(crown, isAfraid = false) {
    return outlinedThing(17, 18, (part) => {
      part.blob(7, 11, 6, 5.5, black);
      if (isAfraid) for (const x of [5, 9]) part.rect(x, 10, 3, 1, white[4]);
      else for (const x of [6, 10]) part.rect(x, 9, 1, 2, white[4]);
      part.rect(11, 11, 4, 2, pink[3]);
      for (const [x, wide] of [[2, 4], [isAfraid ? 9 : 10, 4]]) part.rect(x, isAfraid ? 5 : 14, wide, isAfraid ? 3 : 2, pink[3]);
      if (crown) part.map(['l..l..l', 'YYlYlYY', 'YYYrYYy', 'yyyyyyy'], inks, 4, 3);
    });
  }

  function gem(part, x, y, h, ramp) {
    part.shape([[x - 4, y], [x - 4, y - h + 5], [x, y - h], [x + 4, y - h + 5], [x + 4, y]], ramp);
    part.rect(x - 2, y - h + 5, 1, h - 6, white[3]);
    part.line(x - 3, y - h + 5, x, y - h + 1, ramp[4]);
  }

  function littleSun() {
    return outlinedThing(20, 20, (part) => {
      for (let i = 0; i < 12; i += 1) {
        const angle = i * Math.PI / 6;
        part.rect(9 + Math.cos(angle) * 8, 9 + Math.sin(angle) * 8, 2, 2, gold[2]);
      }
      part.blob(10, 10, 7, 7, gold, 0.1);
      part.map(['k...k', 'k...k', '.....', 'r...r', '.rrr.'], inks, 8, 8);
      part.rect(5, 11, 2, 1, orange[3]);
      part.rect(14, 11, 2, 1, orange[3]);
    });
  }

  // Each landing is 42 squares high. The ceiling belongs to the earth above.
  function landing(level, lit) {
    const panel = new PixelLayer(210, level ? 42 : FLOOR + CEILING_HEIGHT);
    if (!level) {
      drawCellar(panel);
      return panel;
    }
    const ramp = [null, warm, teal, purple, brown, PALETTE.roof, stone][level];
    const light = [null, plaster, blue, teal, wood, orange, gold][level];
    const open = mine.found.includes('dawn');
    const wall = mixRamp(ramp, black[1], level === 3 && !lit ? 0.65 : 0.34);
    for (let x = 0; x < 210; x += 1) {
      const roof = Math.round(3 + 2 * Math.sin(x * 0.16) + 2 * noiseAt(x, level));
      for (let y = 0; y < 42; y += 1) {
        const lightness = y / 66 + 0.15 * Math.cos(x * 0.12 + level) + 0.07 * Math.cos(x * 0.31 + y * 0.26);
        panel.dot(x, y, y < roof ? ramp[0] : toneAt(wall, lightness, x, y));
      }
      panel.rect(x, 39, 1, 2, light[2]);
      panel.dot(x, 41, OUTLINE);
    }
    for (let i = 0; i < 21; i += 1) {
      const x = i * 10;
      const h = Math.round(4 + noiseAt(i, level) * 12);
      panel.shape([[x, 0], [x + 9, 0], [x + 3, h]], wall, -0.29);
      panel.blob(x + 2, 36, h / 2, h / 2, wall, -0.18);
    }
    if (level === 1) {
      // A family of shells, pressed into the clay.
      [17, 47, 72, 140, 180].forEach((x, index) => panel.outlined((part) => {
        const size = [10, 5, 12, 8, 11][index];
        const y = index % 2 ? 18 : 25;
        part.blob(x, y, size, size, warm);
        for (let i = 0; i < 65; i += 1) {
          const angle = i * 0.16;
          const radius = (i + 9) * size / 76;
          const left = x + Math.cos(angle) * radius;
          const top = y + Math.sin(angle) * radius;
          part.rect(left, top, 2, 2, dirt[1]);
          part.dot(left, top - 1, plaster[i % 6 ? 2 : 3]);
        }
      }));
    }
    if (level === 2) {
      panel.rect(0, 21, 210, 18, blue[1]);
      for (let i = 0; i < 120; i += 1) panel.rect(noiseAt(i, 2) * 210, 21 + i % 16, 2 + i % 6, 1, [teal[2], blue[2], blue[3]][i % 3]);
      panel.rect(0, 21, 210, 1, teal[4]);
      panel.outlined((part) => {
        part.rect(56, 32, 27, 8, wood[2]);
        part.rect(56, 32, 27, 1, wood[4]);
        part.map(['..yyyyyyyyyy..', '.yYTTTTTTTTYy.', 'yYttttttttttYy', 'yYttttttttttYy', 'yyttttttttttyy', 'YYYYYYYYYYYYYY', 'yYtttYkkYtttYy', 'yytttYkkYtttyy', 'yyttttYYttttyy', 'yyttttttttttyy'], inks, 63, 22);
      });
      if (mine.found.includes('pearl')) panel.rect(63, 23, 14, 4, OUTLINE);
    }
    if (level === 3) {
      [7, 37, 68, 130, 162, 193].forEach((x, i) => panel.outlined((part) => {
        gem(part, x, 38, i % 2 ? 24 : 30, lit ? teal : stone);
        gem(part, x + 6, 39, 17, lit ? blue : purple);
        gem(part, x - 5, 39, 12, lit ? purple : stone);
      }));
    }
    if (level === 4) {
      for (let i = 0; i < 6; i += 1) hangBanner(panel, { x: 17 + i * 34, color: i % 2 ? 'purple' : 'red' });
      panel.outlined((p) => {
        p.rect(54, 29, 33, 11, wood[3]);
        p.rect(59, 12, 23, 18, gold[2]);
        p.rect(61, 14, 19, 16, red[2]);
        p.rect(54, 27, 33, 2, gold[4]);
        for (const x of [56, 81]) {
          p.rect(x, 29, 4, 11, wood[1]);
          p.rect(x, 29, 2, 11, wood[4]);
        }
        p.map(['y..y..y', 'YyYYYyY', 'YYYrYYY'], inks, 67, 32);
        for (let i = 0; i < 9; i += 1) p.rect(36 - i % 3, 37 - i * 2, 14, 2, plaster[i % 2 ? 2 : 4]);
      });
      panel.stamp(mole(true), 62, 10);
      const waiting = Keepsakes.kit.mirrored(mole(false));
      for (const x of [119, 138, 157, 176, 195]) panel.stamp(waiting, x, 23);
    }
    if (level === 5) {
      panel.outlined((p) => {
        p.blob(71, 29, 24, 10, red, -0.14);
        p.blob(53, 29, 12, 9, blue);
        p.blob(58, 25, 10, 8, gold);
        p.map(['kk...kk', '.......', '..ooo..'], inks, 55, 24);
        p.map(['....wwwwwwww...', '...wwBBBBBBBb..', '..wwBBBBBBBBBb.', '.BBbbbbbbbbbbb.', 'ww.............', 'WW.............'], inks, 47, 15);
        for (let i = 0; i < 8; i += 1) p.rect(77 + i, 20 + i, 2, 2, red[4]);
      });
      for (const x of [8, 26, 135, 160, 194]) panel.outlined((p) => gem(p, x, 38, 12 + x % 14, orange));
    }
    if (level === 6) {
      if (!open) {
        panel.outlined((part) => {
          part.blob(72, 21, 14, 14, warm);
          part.rect(58, 21, 28, 19, warm[2]);
          part.blob(72, 21, 11, 11, wood);
          for (let i = 0; i < 22; i += 1) part.rect(61 + i, 20, 1, 20, wood[i % 5 ? 2 : 1]);
          part.rect(71, 12, 1, 28, wood[0]);
          for (const top of [21, 33]) for (const x of [59, 78]) {
            part.rect(x, top, 7, 2, stone[1]);
            part.dot(x + 1, top, stone[4]);
            part.dot(x + 5, top, stone[4]);
          }
          part.rect(65, 27, 3, 3, gold[3]);
          part.rect(76, 27, 3, 3, gold[3]);
          part.rect(92, 0, 1, 16, gold[2]);
          part.map(['...lYy...', '..llYYy..', '..lYYYy..', '..lYYYy..', '.lYYYYYy.', 'YYYYYYYYy', '...yy....'], inks, 88, 14);
        });
      } else {
        for (const x of [12, 54, 126, 168]) panel.outlined((part) => {
          for (const post of [x, x + 26]) {
            part.rect(post, 24, 3, 16, wood[3]);
            part.rect(post + 2, 24, 1, 16, wood[1]);
            part.blob(post + 1.5, 24, 2, 2, gold);
          }
          part.rect(x, 32, 29, 4, wood[2]);
          part.rect(x + 3, 28, 23, 4, blue[3]);
          part.rect(x + 3, 28, 23, 1, white[4]);
          part.rect(x + 3, 26, 8, 3, white[2]);
          part.rect(x + 4, 26, 6, 1, white[4]);
          part.rect(x, 32, 29, 1, wood[4]);
          part.rect(x, 35, 29, 1, wood[1]);
          for (const dx of [13, 19, 25]) part.rect(x + dx, 29, 1, 3, blue[2]);
        });
      }
    }
    return panel;
  }

  // ---- Digby's pick. Its point comes down onto the square beside his boots.
  function pick(angle, flipped) {
    return outlinedThing(34, 34, (p) => {
      const turn = (x, y) => [17 + (flipped ? -1 : 1) * (x * Math.cos(angle) - y * Math.sin(angle)), 17 + x * Math.sin(angle) + y * Math.cos(angle)];
      for (let i = -3; i <= 10; i += 1) p.rect(...turn(i, 0), 2, 2, wood[i % 3 ? 3 : 4]);
      for (let i = -5; i <= 5; i += 1) {
        const [x, y] = turn(10 - i * i * 0.11, i);
        p.rect(x, y, Math.abs(i) < 4 ? 3 : 2, 2, stone[2]);
        p.dot(x, y, white[2]);
      }
      p.rect(16, 16, 3, 3, PALETTE.skin[3]);
    });
  }

  // ---- what is said and shown when the ceiling gets worse. "still" stands there as long as the sign does, and it tells the truth.
  const oneIn = (sign) => Math.round(1 / CELLAR_SIGNS[sign].chance);
  const SIGN_WORDS = [
    null,
    { now: 'Dust falls on your crown. The beam has moved.', still: 'A little dust. The beam still holds.' },
    { now: 'Crack! There is a line in the beam.', still: `The mole counts: one stroke in ${oneIn(2)} is the last one.` },
    { now: 'Small stones fall. The mole holds his head.', still: `The mole counts: one stroke in ${oneIn(3)} is the last one.` },
    { now: 'The beam groans. Even the beetles go home.', still: `The mole counts: one stroke in ${oneIn(4)} is the last one!` },
  ];
  const BEAM_UP = 38; // squares from his feet to the upper edge of the beam
  const RUIN = { rocks: 0.5, dark: 0.8, clear: 1.75 }; // seconds after the stroke: the stones land, nothing can be seen, the dust has gone

  const keys = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: COLUMNS, ArrowUp: -COLUMNS };
  const isFree = (id) => mine.isFree(id);
  const portrait = window.matchMedia('(max-aspect-ratio: 1/1)');
  const middle = () => portrait.matches ? 86 : 104;

  class CellarPlace extends Place {
    constructor(tools) {
      super('cellar', tools);
      this.isPlaying = true;
      this.marks = corners();
      this.sun = littleSun();
      this.mole = mole(false);
      this.afraid = mole(false, true);
      this.beams = new Map(); // sign and strain -> its picture
      this.baskets = [0, 1, 2, 3].map((heap) => drawBasket(heap));
      this.spilled = drawBasket(0, true);
      this.boulder = outlinedThing(15, 13, (part) => part.blob(7, 6, 5.5, 4.6, mixRamp(stone, dirt[2], 0.4), 0.08));
      this.snore = badge(['wwwww', '...w.', '..w..', '.w...', 'wwwww']);
      this.fish = badge(['...Pwwww...w', '.wwwwwwww.wW', 'wwkkwwwwwwwW', '.WWWWWWWW.WW', '...PPPPP...W']);
      this.dino = [-1, 0, 1].map(dinosaur);
      this.picks = [false, true].map((flip) => [-1.25, -2.05, -1.55, -0.5, 0.42, 1.05, -0.15].map((angle) => pick(angle, flip)));
      this.glow = Keepsakes.kit.drawGlow([17, 13, 9, 6, 3], '255, 201, 88', 0.1);
      this.shine = badge(['..w..', '..l..', 'wlwlw', '..l..', '..w..']);
      this.floors = [];
      this.edge = new PixelLayer(26, PLACE_HEIGHT);
      drawBricks(this.edge, 0, 0, 26, PLACE_HEIGHT, mixRamp(stone, black[1], 0.65));
      this.glimmer = Keepsakes.kit.drawGlow([12, 9, 5], '122, 240, 255', 0.2);
      this.tally = this.add('p', 'tally');
      this.tally.setAttribute('aria-live', 'polite');
      this.root.setAttribute('aria-label', 'Cellar. Use arrow keys to walk or dig. Up climbs a tunnel.');
      this.note = this.add('p', 'tally pit-note');
      this.note.setAttribute('role', 'status');
      this.controls = this.add('div', 'pit-buttons');
      this.button(this.controls, 'Hello?', () => this.hello());
      this.button(this.controls, 'Lift', () => this.lift());
      const right = document.createElement('div');
      right.className = 'pit-right';
      this.controls.append(right);
      this.action = this.button(right, '', () => this.use());
      this.propButton = this.button(right, '', () => this.prop());
      this.upButton = this.button(right, '', () => this.goUp());
      this.upButton.classList.add('pit-up');
      this.window = new KingdomWindow({ id: 'pit-window', title: 'The lift', className: 'pit-window' });
      this.shelf = new KingdomWindow({ id: 'pit-shelf', title: 'What came out of the ground', className: 'pit-shelf' });
    }

    button(parent, text, click, kind = 'accept') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer ' + kind;
      button.innerHTML = '<span class="face"></span>';
      button.firstChild.textContent = text;
      button.addEventListener('click', click);
      parent.append(button);
      return button;
    }

    enter() {
      mine.fillLamp();
      if (!isFree(mine.here)) mine.here = number(mine.here % COLUMNS, layerOf(mine.here) * ROWS); // the ceiling has closed the tunnel around him
      this.path = [];
      this.sparks = [];
      this.plans = []; // what happens in a moment: { at, act }
      this.swing = this.walk = this.echo = this.find = this.hover = this.ride = this.ruin = null;
      this.still = this.onTheWay = null;
      this.wreck = null; // where the broken basket lies
      this.sign = mine.sign; // what can be seen above him. It follows the stroke with its sound
      this.startledUntil = this.beamFrom = this.basketFrom = 0;
      this.fall = this.bump = this.message = 0;
      this.flip = false;
      this.follow(1);
      this.refresh();
      if (mine.loose >= 0) this.say('Loose stone! Step aside!', FALL);
      if (this.row === 44 && !mine.answer) this.ask();
    }

    // Whoever goes home takes the basket along, so nobody has to think of the button.
    leave() {
      this.window.close();
      this.shelf.close();
      this.settle();
      if (!mine.hasBasket) {
        mine.spreadWord();
        return;
      }
      const { gold, wood } = mine.carryUp();
      this.onTheWay = this.stockBar.apply({ gold, wood });
      this.settle();
    }

    // What is on its way to the counters is there at once.
    settle() {
      this.onTheWay?.forEach(({ key, difference }) => this.stockBar.move(key, difference));
      this.onTheWay = null;
    }

    soon(seconds, act) {
      this.plans.push({ at: this.time + seconds, act });
    }

    get isBusy() {
      return Boolean(this.swing || this.walk || this.ride || this.ruin) || mine.loose >= 0;
    }

    get row() { return rowOf(mine.here); }
    get level() { return Math.floor(this.row / ROWS); }
    get best() { return rowOf(mine.best); }

    refresh() {
      const onShelf = mine.found.length - mine.basket.things.length;
      if (this.row === 0 && this.floors[0] && this.shelved !== onShelf) this.floors[0].layer.stamp(landing(0));
      if (this.row === 0) this.shelved = onShelf;
      this.tally.textContent = (mine.isUp ? 'Enough for tonight' : countOf(mine.oil, 'stroke')) + '   /   Depth ' + this.row;
      const label = this.row === 0 ? 'Shelf' : this.row === 22 && !mine.found.includes('pearl') ? 'Chest' : this.row === LAST && !mine.found.includes('dawn') ? 'Ring bell' : '';
      this.action.hidden = !label;
      this.action.firstChild.textContent = label;
      this.showChoice();
      if (this.message > 0) return;
      let text = stops[this.level];
      if (mine.isUp) text = this.row ? 'The ceiling needs its sleep. More tomorrow.' : 'The ceiling sleeps. More tomorrow.';
      else if (!mine.oil) text = mine.hasBasket ? 'The lamp is empty. Carry the basket up!' : 'More lamp oil tomorrow.';
      else if (!mine.cuts.size) text = 'Tap a block. What you find goes into the basket.';
      else if (this.sign > 0) text = SIGN_WORDS[this.sign].still;
      else if (this.level === 1) text += '   /   ' + mine.bones + ' of 7 bones';
      else if (this.row === LAST && mine.found.includes('dawn')) text = 'Baby suns learn to rise by jumping on the beds!';
      else if (this.row === 55) text = 'Someone is snoring under that blanket.';
      else if (this.level === 0 && mine.bones === 7) text = 'Seven bones and one very happy tail.';
      this.note.textContent = text;
    }

    // The choice of the evening stands on two buttons: what he can carry up now, and what new props cost.
    showChoice() {
      const { gold, wood, things } = mine.basket;
      const goods = Object.entries({ gold, wood }).filter(([, amount]) => amount > 0);
      const finds = things.map((id) => pictureOf(treasure(id))).join('');
      const text = `Go up${goods.map(([key, amount]) => ` ${iconPicture(key)}<b>${amount}</b>`).join('')}${finds}`;
      this.upButton.hidden = !mine.hasBasket || Boolean(this.ride || this.ruin);
      if (this.upText !== text) this.upButton.firstChild.innerHTML = this.upText = text;
      this.upButton.setAttribute('aria-label', `Go up with ${goods.map(([key, amount]) => `${amount} ${key}`).concat(things.map((id) => CELLAR_THINGS[id].title)).join(', ')}`);
      this.upButton.classList.toggle('is-calling', !mine.oil || this.sign >= 3);
      const price = -mine.price.wood;
      this.propButton.hidden = !mine.canProp || Boolean(this.ride || this.ruin);
      this.propButton.disabled = !kingdom.canPay({ wood: price });
      if (this.propPrice !== price) this.propButton.firstChild.innerHTML = `Props ${iconPicture('wood')}<b>${this.propPrice = price}</b>`;
      this.propButton.setAttribute('aria-label', `New props under the beam for ${price} wood`);
    }

    say(text, seconds = 2.8) {
      this.note.textContent = text;
      this.message = seconds;
    }

    hello() {
      if (this.echo || this.ride || this.ruin || mine.loose >= 0) return;
      this.echo = this.time + 0.94;
      this.say('Hello?', 1.1);
      sound.play('king-yes', { volume: 0.35 });
      sound.play('king-yes', { delay: 0.94, volume: 0.18, tone: 4 });
    }

    lift() {
      if (this.isBusy) return;
      this.path = [];
      const { body, title } = this.window;
      title.textContent = 'The lift';
      body.replaceChildren();
      const p = document.createElement('p');
      p.textContent = 'The deepest king in the family! Best depth ' + this.best + '.';
      body.append(p);
      const ride = (name, id) => this.button(body, name, () => {
        this.window.close();
        this.rideTo(id);
      });
      stops.forEach((name, i) => { if (i * ROWS <= this.best) ride(name, number(10, i * ROWS)); });
      if (this.best % ROWS && isFree(mine.best)) ride('Depth ' + this.best, mine.best);
      this.window.open();
    }

    // The lift is a bucket on a rope. "arrived" is called at the end of the way.
    rideTo(id, arrived = () => {}) {
      const from = mine.here;
      const far = Math.abs(floorOf(rowOf(id)) - floorOf(rowOf(from)));
      this.path = [];
      mine.here = id;
      sound.play('hop', { volume: 0.3 });
      if (far > 60) sound.play('gears', { volume: 0.2, delay: 0.1 });
      this.ride = { from, id, since: this.time, length: wantsLessMotion.matches ? 0 : clamp(0.45 + far / 520, 0.45, 1.5), arrived };
      this.refresh();
    }

    // ---- the choice: he goes up with everything, or he pays for new props and stays
    goUp() {
      if (this.isBusy || !mine.hasBasket) return;
      const { gold, wood, things } = mine.carryUp();
      this.onTheWay = this.stockBar.apply({ gold, wood });
      this.saveNow();
      const heap = this.heapOf({ gold, wood, things });
      const goods = [gold && `${gold} gold`, wood && `${wood} ${wood === 1 ? 'log' : 'logs'}`].filter(Boolean).join(' and ');
      this.say('Up we go!', 2);
      this.rideTo(number(10, 0), () => {
        const { x, y } = this.spot;
        this.goods.carry(this.onTheWay, { x, y: y - 8 });
        this.onTheWay = null;
        things.forEach((id, i) => { this.find = { picture: treasure(id), since: this.time + i * 0.2 }; });
        if (things.length) sound.play('shimmer', { volume: 0.3 });
        this.message = 0;
        this.say(goods ? `Home with ${goods}!${things.length ? ' And something for the shelf.' : ' The ceiling waved.'}` : 'Something new for the shelf!', 4.5);
        this.refresh();
      });
      this.ride.heap = heap;
    }

    prop() {
      if (this.isBusy || !mine.canProp) return;
      const price = { wood: -mine.price.wood };
      const { x, y } = this.spot;
      if (!kingdom.pay(price, { x, y: y - 30 })) return;
      mine.prop();
      this.sign = 0;
      this.beamFrom = this.time;
      this.saveNow();
      sound.play('hammer', { volume: 0.45 });
      this.message = 0;
      this.say(['New props! The beam has stopped talking.', 'Fresh wood. The mole has taken his paws down.', 'New props! The old ones say thank you.'][mine.props % 3], 3);
      this.refresh();
    }

    // Nobody shall get a lost basket back because he has closed the page.
    saveNow() {
      if (typeof saveKingdom === 'function') saveKingdom();
    }

    heapOf({ gold, wood, things }) {
      const much = gold + wood + 4 * things.length;
      return much === 0 ? 0 : much < 6 * this.sizeOfKingdom ? 1 : much < 14 * this.sizeOfKingdom ? 2 : 3;
    }

    get sizeOfKingdom() {
      return hasCourt() ? court.size : 1;
    }

    // Where the feet of the king are in the picture.
    get spot() {
      return { x: xOf(mine.here) + this.left, y: floorOf(this.row) - this.top };
    }

    // ---- the shelf: everything that he has found, and a hint for the rest
    openShelf() {
      const { body } = this.shelf;
      const cards = Object.entries(CELLAR_THINGS).map(([id, { title, line }]) => {
        const isHere = mine.found.includes(id) && !mine.basket.things.includes(id);
        const card = document.createElement('div');
        card.className = 'pit-find';
        card.classList.toggle('is-missing', !isHere);
        card.innerHTML = `${pictureOf(treasure(id))}<b></b><span></span>`;
        card.children[1].textContent = isHere ? title : '?';
        card.children[2].textContent = isHere ? line : id === 'pearl' ? 'In a chest by the brook.' : id === 'dawn' ? 'Behind the last door.' : `Near depth ${rowOf(placeOf(id))}.`;
        return card;
      });
      body.replaceChildren(...cards);
      this.shelf.open();
    }

    ask() {
      this.path = [];
      const { body, title } = this.window;
      title.textContent = 'The mole king';
      body.replaceChildren();
      const p = document.createElement('p');
      p.innerHTML = pictureOf(mole(true)) + 'Your Majesty, I have 80 noses to count by lunch! May I count yours first?';
      body.append(p);
      const answer = (yes) => {
        mine.answer = yes ? 'yes' : 'no';
        this.window.mustChoose = false;
        this.window.close();
        this.say(yes ? 'One! Now stand at the back. I may need you again.' : 'I will count my own. Where did I put it?', 4);
        sound.play(yes ? 'accept' : 'refuse', { volume: 0.4 });
      };
      this.button(body, 'Yes', () => answer(true));
      this.button(body, 'No', () => answer(false), 'refuse');
      this.window.mustChoose = true;
      this.window.open();
    }

    use() {
      if (this.action.hidden || this.isBusy) return;
      if (this.row === 0) {
        this.openShelf();
        return;
      }
      if (this.row === 22) {
        if (!mine.found.includes('key')) {
          this.say('Locked! Look for a key at depth 6, near the middle.', 4);
          sound.play('boot', { volume: 0.3 });
          return;
        }
        this.collect('pearl');
        this.move({ gold: 8, wood: 6 }, { x: 69 + this.left, y: FLOOR });
        sound.play('chest', { volume: 0.5 });
      } else {
        this.collect('dawn');
        sound.play('bell', { volume: 0.5 });
        this.say('Baby suns learn to rise by jumping on the beds!', 6);
      }
      const floor = this.floors[this.level];
      if (floor) floor.layer.stamp(landing(this.level, false));
      this.refresh();
    }

    collect(id) {
      if (!mine.find(id)) return;
      this.find = { picture: treasure(id), since: this.time };
      const { title, line } = CELLAR_THINGS[id];
      this.say(title + '. ' + line, 4);
    }

    // A tap on an exposed square walks to it first. A tap deeper in the rock points the way.
    square(x, y) {
      const col = Math.floor((x - this.left + 1) / SIZE);
      if (col < 0 || col >= COLUMNS) return null;
      const down = y + this.top - FLOOR;
      const level = Math.max(0, Math.floor(down / SPAN));
      const row = level * ROWS + Math.min(ROWS, Math.floor((down - level * SPAN) / SIZE) + 1);
      return number(col, clamp(row, 0, LAST));
    }

    point(x, y) {
      this.hover = this.square(x, y);
    }

    tap(x, y) {
      if (this.swing || this.walk || this.ride || this.ruin || y < -CEILING_HEIGHT || y > VIEW.height || x < 0 || x >= VIEW.width) return;
      if (this.level === 0 && this.isOnShelf(x - this.left, y + this.top)) {
        this.openShelf();
        return;
      }
      const id = this.square(x, y);
      if (id === null || y + this.top >= floorOf(LAST)) return;
      if (!this.action.hidden && rowOf(id) === this.row && Math.abs(xOf(id) - (this.row === LAST ? 89 : 69)) < 14) {
        this.use();
        return;
      }
      if (id === mine.here) return;
      const from = new Map([[mine.here, null]]);
      for (const here of from.keys()) {
        for (const step of Object.values(keys)) {
          const next = here + step;
          if (!beside(here, step) || from.has(next)) continue;
          if (isFree(next) || (next === id && step !== -COLUMNS)) from.set(next, here);
        }
        if (from.has(id)) break;
      }
      this.path = [];
      if (from.has(id)) {
        for (let n = id; n !== mine.here; n = from.get(n)) this.path.unshift(n - from.get(n));
      } else {
        const dx = xOf(id) - xOf(mine.here);
        if (rowOf(id) > this.row && atStop(this.row)) {
          for (let i = 0; i < Math.abs(dx); i += SIZE) this.path.push(Math.sign(dx));
          this.path.push(COLUMNS);
        } else this.path.push(rowOf(id) > this.row && Math.abs(dx) <= SIZE ? COLUMNS : Math.sign(dx) || -COLUMNS);
      }
      this.act(this.path.shift());
    }

    isOnShelf(x, y) {
      return SHELVES.some((shelf) => x >= shelf.x && x < shelf.x + shelf.things.length * SHELF_STEP && y > shelf.y - 13 - CEILING_HEIGHT && y <= shelf.y + 3 - CEILING_HEIGHT);
    }

    hold(key, pressed) {
      if (!pressed || !Object.hasOwn(keys, key) || this.swing || this.walk || this.ride || this.ruin) return;
      this.path = [];
      this.act(keys[key]);
    }

    act(step) {
      if (!beside(mine.here, step)) return;
      const id = mine.here + step;
      if (Math.abs(step) === 1) this.flip = step < 0;
      if (isFree(id)) {
        this.walk = { from: mine.here, id, since: this.time, length: Math.abs(floorOf(this.row) - floorOf(rowOf(id))) > SIZE ? 0.32 : STEP };
        return;
      }
      if (step === -COLUMNS) return this.say('Climb up a tunnel or take the lift.');
      if (mine.isUp) return this.say('The ceiling needs its sleep. Come back tomorrow!');
      if (!mine.oil) return this.say(mine.hasBasket ? 'The lamp is empty. Carry the basket up!' : 'The lamp needs oil. Come back tomorrow!');
      if (this.time < this.startledUntil) return; // he looks up first
      const info = block(id, mine.seed);
      if (mine.loose >= 0 && info.kind === 'rock') return;
      const cuts = (mine.cuts.get(id) || 0) + 1;
      const opens = cuts >= info.strength;
      this.swing = { opens, id, from: mine.here, since: this.time, down: step === COLUMNS, hit: false };
      const note = info.kind === 'wood' ? cuts % 2 ? 'log1' : 'log2' : 'pickaxe';
      sound.play(note, { delay: note === 'pickaxe' ? Math.max(0, HIT - 0.08) : HIT, volume: 0.43, tone: cuts * 2 - info.strength * 2 });
      if (opens && info.kind && info.kind !== 'wood' && info.kind !== 'rock') {
        sound.play(info.kind === 'gold' ? 'coin1' : 'shimmer', { delay: HIT, volume: 0.3, tone: 3 });
      }
    }

    arrive(id) {
      mine.here = id;
      if (this.row > this.best) {
        mine.best = id;
        this.did('depth', this.row);
      }
      if (this.row === 55 && this.walk && rowOf(this.walk.from) !== this.row) sound.play('rumble', { volume: 0.55 });
      if (this.row === 55 && this.walk && rowOf(this.walk.from) !== this.row) sound.play('bear-happy', { tone: -6, volume: 0.3, delay: 0.6 });
      this.refresh();
    }

    strike({ id }) {
      if (!mine.canDig) return;
      const heap = this.heapOf(mine.basket);
      const { falls, lost, opens, kind, gain, isWorse } = mine.strike(id);
      const x = xOf(id) + this.left;
      const gainX = x + (x > middle() ? -25 : 25);
      const y = floorOf(rowOf(id)) - this.top - 6;
      this.scatter(x, y, earth[this.level], opens ? 10 : 5, 0.7);
      if (falls) {
        this.comeDown(lost, heap);
        return;
      }
      this.paintAround(id, opens);
      if (opens) {
        this.did('dig', 1);
        this.arrive(id);
        if (gain) {
          const [[key, amount]] = Object.entries(gain);
          this.basketFrom = this.time;
          this.showGain(gainX, y - 15, '+' + amount + ' ' + key);
        } else if (kind === 'oil') this.showGain(gainX, y - 15, `+${OIL_FOUND} strokes`);
        else if (kind === 'rock') {
          this.fall = 0;
          this.echo = null;
          this.say('Loose stone! Step aside!', FALL);
        } else if (kind === 'bone') {
          this.showGain(gainX, y - 15, mine.bones + ' of 7');
          if (mine.bones === 7) this.say('A dinosaur! Take the lift to the cellar to meet him.', 5);
        } else if (mine.isShelfThing(kind)) this.collect(kind);
      }
      if (isWorse) this.warn();
      else if (mine.sign > 1) this.creak();
      if (CELLAR_SIGNS[mine.sign].chance > 0) this.path = []; // from now on every stroke is a decision of its own
      this.refresh();
    }

    paintAround(id, opens) {
      const floor = this.floors[this.level];
      if (!floor) return;
      this.paintBlock(floor, id);
      if (opens && !atStop(rowOf(id) + 1) && isFree(id + COLUMNS)) this.paintBlock(floor, id + COLUMNS);
      if (this.level === 3 && opens && !floor.lit) {
        floor.lit = true;
        floor.layer.stamp(landing(3, true));
      }
    }

    // ---- the ceiling. A new sign is seen and heard in the same moment, and the king looks up before he can go on.
    warn() {
      this.path = [];
      const { sign } = mine;
      this.startledUntil = this.time + SOUND_AHEAD + 0.45;
      if (sign === 1) sound.play('log1', { volume: 0.34, tone: -7, delay: SOUND_AHEAD });
      if (sign === 2) {
        sound.play('chop', { volume: 0.42, tone: -8, delay: SOUND_AHEAD });
        sound.play('log2', { volume: 0.4, tone: -11, delay: SOUND_AHEAD + 0.12 });
      }
      if (sign >= 3) sound.play('rumble', { volume: sign === 3 ? 0.34 : 0.6, tone: sign === 3 ? 3 : -3, delay: SOUND_AHEAD });
      if (sign === 3) [0.18, 0.31, 0.5].forEach((at, i) => sound.play('dig', { volume: 0.22, tone: 5 - i * 2, delay: SOUND_AHEAD + at }));
      if (sign === 4) sound.play('chop', { volume: 0.5, tone: -12, delay: SOUND_AHEAD + 0.05 });
      this.soon(SOUND_AHEAD, () => {
        if (this.ruin) return;
        this.sign = mine.sign;
        this.beamFrom = this.time;
        this.dust(6 + sign * 5);
        this.message = 0;
        this.say(SIGN_WORDS[sign].now, 3.4);
        this.refresh();
      });
    }

    // Between two signs the wood only gets deeper.
    creak() {
      sound.play('log1', { volume: 0.16 + 0.05 * mine.sign, tone: -5 - 2 * mine.sign - mine.strain, delay: SOUND_AHEAD });
      this.soon(SOUND_AHEAD, () => { if (!this.ruin) this.dust(4 + mine.strain * 3); });
    }

    dust(count) {
      const { x, y } = this.spot;
      for (let i = 0; i < count; i += 1) this.puff(x + randomBetween(-19, 19), y - BEAM_UP + 10, plaster[2 + (i % 3)], 1, { spread: 5, rise: -26, size: 2, seconds: 0.7 });
    }

    // Everything comes down. He has nothing worse than a bump, and he stands on the landing when the dust has gone.
    comeDown(lost, heap) {
      const home = mine.here;
      this.saveNow();
      mine.here = this.swing.from; // for the eyes he is still down there
      this.path = [];
      this.plans = [];
      this.sign = 4;
      this.ruin = { since: this.time, heap, hasMoved: false };
      sound.play('rumble', { volume: 0.75, tone: -4, delay: 0 });
      sound.play('bang', { volume: 0.4, tone: -5, delay: SOUND_AHEAD });
      sound.play('treefall', { volume: 0.4, tone: -3, delay: SOUND_AHEAD });
      sound.play('boot', { volume: 0.5, tone: -2, delay: RUIN.rocks });
      this.say('BOOM!', RUIN.clear);
      this.soon(RUIN.dark, () => {
        mine.here = this.wreck = home;
        this.ruin.hasMoved = true;
        lost.things.forEach((id) => { this.floors[layerOf(placeOf(id))] = undefined; }); // there it lies again
        this.bump = 0.36;
        this.follow(1);
      });
      this.soon(RUIN.clear, () => {
        this.ruin = null;
        this.message = 0;
        const goods = [lost.gold && `${lost.gold} gold`, lost.wood && `${lost.wood} ${lost.wood === 1 ? 'log' : 'logs'}`].filter(Boolean).join(' and ');
        this.say(goods ? `You are fine. The basket is not: ${goods} are gone.` : lost.things.length ? 'You are fine. What you found has rolled back into the earth.' : 'You are fine. The basket was empty anyway.', 5);
        this.refresh();
      });
      this.refresh();
    }

    update(delta) {
      super.update(delta);
      if (this.message > 0) {
        this.message -= delta;
        if (this.message <= 0) this.refresh();
      }
      const due = this.plans.filter(({ at }) => this.time >= at);
      this.plans = this.plans.filter((plan) => !due.includes(plan));
      due.forEach(({ act }) => act());
      if (this.ride && this.time >= this.ride.since + this.ride.length) {
        const { arrived } = this.ride;
        this.ride = null;
        if (mine.loose >= 0) this.say('Loose stone! Step aside!', FALL);
        arrived();
        this.refresh();
      }
      if (this.echo && this.time >= this.echo) {
        this.echo = null;
        this.say(['Hello, Your Majesty! Who is digging in my ceiling?', 'Seven bones! Seven bones! Six and a bit?', 'Blub, Your Majesty! Blub!', 'Hello! Hello! Your crown is shining!', 'One nose! Two noses! I lost count!', 'Shhh! You will wake the sun!', 'Good morning, Your Majesty!'][this.level]);
      }
      if (this.find && this.time - this.find.since > 1.5) this.find = null;
      if (this.swing) {
        const age = this.time - this.swing.since;
        if (!this.swing.hit && age + 1e-8 >= HIT) {
          this.swing.hit = true;
          this.strike(this.swing);
        }
        if (age >= HIT + 0.2) this.swing = null;
      }
      if (this.walk && this.time >= this.walk.since + this.walk.length) {
        this.arrive(this.walk.id);
        this.walk = null;
      }
      if (this.row === 44 && !this.ride && !this.ruin && !mine.answer && !document.querySelector('dialog[open]')) this.ask();
      if (!this.walk && !this.swing && !this.ride && !this.ruin && this.time >= this.startledUntil && this.path.length && !document.querySelector('dialog[open]')) this.act(this.path.shift());
      this.bump = Math.max(0, this.bump - delta);
      if (mine.loose >= 0) {
        this.fall += delta;
        if (this.fall >= FALL - SOUND_AHEAD && this.fall - delta < FALL - SOUND_AHEAD) sound.play('boot', { volume: 0.46, delay: FALL - this.fall });
        if (this.fall >= FALL) {
          if (mine.here === mine.loose) {
            mine.oil = Math.max(0, mine.oil - 2);
            this.bump = 0.36;
            this.say('Bong! A fine bell. A poor hat. Two strokes lost.');
            this.refresh();
          }
          this.scatter(xOf(mine.loose) + this.left, floorOf(rowOf(mine.loose)) - this.top - 27, stone, 6);
          mine.loose = -1;
        }
      }
      this.follow(wantsLessMotion.matches ? 1 : 1 - Math.exp(-delta * 12));
    }

    follow(share) {
      const x = this.ride ? this.rider.x : xOf(mine.here);
      const offset = portrait.matches ? clamp(middle() - x, -79, 41) : clamp(0, 27 - x, 190 - x);
      const distance = (this.left || 0) - offset;
      this.left = Math.abs(distance) < 0.01 ? offset : offset + distance * (1 - share);
      if (this.ride) {
        this.top = this.rider.y - FLOOR;
        return;
      }
      const destination = floorOf(this.row) - FLOOR;
      const walk = this.walk;
      const step = walk ? (floorOf(rowOf(walk.id)) - floorOf(this.row)) * smooth(shareOf(this.time, walk.since, walk.length)) : 0;
      this.top = (this.top || 0) * (1 - share) + (destination + step) * share;
    }

    // Where the king is on the rope, in squares of the ground.
    get rider() {
      const { from, id, since, length } = this.ride;
      const share = length ? smooth(shareOf(this.time, since, length)) : 1;
      const [start, end] = [from, id].map((at) => ({ x: xOf(at), y: floorOf(rowOf(at)) }));
      return { x: start.x + (end.x - start.x) * share, y: start.y + (end.y - start.y) * share };
    }

    // The part between two landings is still until something breaks.
    build(level) {
      const height = level ? 42 : FLOOR + CEILING_HEIGHT;
      const layer = new PixelLayer(210, height + 100);
      const ground = new PixelLayer(210, 100);
      if (level < 6) soil(ground, level);
      else {
        drawBricks(ground, 0, 0, 210, 100, mixRamp(stone, black[1], 0.5));
        for (let x = 0; x < 210; x += 1) {
          const drop = Math.round(3 * Math.sin(x / 8) + 2 * noiseAt(x));
          for (let y = drop + 18; y < 100; y += 1) {
            const dark = toneAt(black, 0.45 - (y - drop) / 96, x, y);
            ground.dot(x, y, dark);
          }
        }
        for (let x = 0; x < 210; x += 1) {
          const y = 31 + Math.floor(noiseAt(x, 9) * 40);
          ground.dot(x, y, stone[1]);
          if (x % 18 === 7) ground.map(['.y.', 'yly', '.y.'], inks, x, y);
        }
      }
      layer.stamp(ground, 0, height);
      const floor = { layer, level, height, lights: new Set(), lit: false };
      if (level < 6) for (let i = 0; i < COLUMNS * 10; i += 1) {
        const id = number(i, level * ROWS + 1);
        this.paintBlock(floor, id);
        if (level === 3 && mine.cuts.get(id) === 4) floor.lit = true;
      }
      layer.stamp(landing(level, floor.lit));
      return floor;
    }

    paintBlock({ layer, lights, height, level }, id) {
      const x = xOf(id) - 4;
      const y = height + (rowOf(id) % ROWS - 1) * SIZE;
      const cuts = mine.cuts.get(id);
      if (cuts === 4) {
        layer.rect(x, y, SIZE, SIZE, OUTLINE);
        layer.rect(x + 1, y + 1, 8, 9, black[1]);
        if (isFree(id - COLUMNS)) {
          for (const left of [x + 2, x + 7]) layer.rect(left, y, 1, SIZE, wood[2]);
          for (const top of [y + 2, y + 7]) layer.rect(x + 2, top, 6, 1, wood[3]);
        }
        lights.delete(id);
        if (level === 3) lights.add(id);
        return;
      }
      const { kind, strength } = block(id, mine.seed);
      const mark = kind === 'wood' && !level && id % 4 === 1 ? this.marks.barrel : this.marks[kind];
      if (mark) {
        const shift = mark.width < 8 ? Math.round(noiseAt(id, 3) * 2 - 1) : 0;
        layer.stamp(mark, x + Math.floor((SIZE - mark.width) / 2) + shift, y + Math.floor((SIZE - mark.height) / 2));
        if (kind in CELLAR_THINGS) lights.add(id);
      }
      if (cuts) {
        layer.line(x + 2, y, x + 5, y + 3, OUTLINE);
        layer.line(x + 5, y + 3, x + 3, y + 6, OUTLINE);
        if (cuts > 1) layer.line(x + 3, y + 6, x + 6, y + 9, OUTLINE);
        if (cuts > 2) layer.line(x + 5, y + 3, x + 9, y + 1, OUTLINE);
        layer.rect(x, y + 8, 9, 1, OUTLINE);
        for (let i = 0; i < strength - cuts; i += 1) layer.dot(x + 2 + i * 2, y + 8, plaster[4]);
      }
    }

    drawLife(level, y, time) {
      const { painter, left } = this;
      if (level === 0) {
        for (const x of [67, 133]) painter.stamp(this.glow, left + x - 17, y - 53);
        if (mine.bones === 7) painter.stamp(this.dino[Math.round(Math.sin(time * 6)) + 1], left + 121, y - 32);
      }
      if (level === 2) {
        for (let i = 0; i < 5; i += 1) {
          const x = 202 - (time * (6 + i) + i * 41) % 220;
          if (x < 43 || x > 82) painter.stamp(this.fish, left + x, y - 20 + i % 2 * 7 + Math.sin(time * 3 + i));
        }
      }
      if (level === 5) {
        const rise = (time * 0.6) % 1;
        painter.stamp(this.snore, left + 68 + rise * 3, y - 28 - rise * 10);
        painter.rect(left + 59 - 2 * rise, y - 17 - 9 * rise, 1 + rise * 2, 1 + rise * 2, white[2]);
        painter.stamp(this.glow, left + 47, y - 35);
      }
      if (level === 6 && mine.found.includes('dawn')) {
        for (let i = 0; i < 4; i += 1) {
          const bounce = arch((time * (0.95 + i * 0.075) + i * 0.42) % 1);
          const x = left + 16 + i * 42 + (i > 1 ? 30 : 0);
          painter.stamp(this.glow, x - 7, y - 42 - bounce * 8);
          painter.stamp(this.sun, x, y - 33 - bounce * 8);
        }
      }
    }

    drawMiner(x, y, time) {
      const { painter, swing, walk, flip } = this;
      const moving = !wantsLessMotion.matches;
      const age = swing ? this.time - swing.since : 0;
      let lean = 0;
      let sink = (1 - Math.cos(time * 3)) * 0.34;
      let angle = 0;
      if (walk && moving) {
        const share = smooth(shareOf(this.time, walk.since, walk.length));
        x += (xOf(walk.id) - xOf(walk.from)) * share;
        y += (floorOf(rowOf(walk.id)) - floorOf(this.row)) * share - arch(share) * 2;
      }
      if (swing && moving) {
        const back = smooth(shareOf(age, 0, 0.1));
        const forward = smooth(shareOf(age, 0.12, HIT - 0.12));
        const settle = 1 - smooth(shareOf(age, HIT + 0.05, 0.15));
        const side = flip ? -1 : 1;
        lean = side * (-1.6 * back + 3.5 * forward) * settle;
        sink = (forward * 3 + arch(back) * 0.5) * settle;
        angle = age < 0.13 ? 1 : age < 0.17 ? 2 : age + 1e-8 < HIT ? 3 : age < HIT + 0.09 ? swing.down ? 5 : 4 : 6;
        if (swing.hit && swing.opens) {
          x -= swing.down ? 0 : SIZE * side * settle;
          y -= swing.down ? SIZE * settle : 0;
        }
      }
      const pose = { ...STANDING, legs: moving && (swing || walk) ? 'stride' : 'stand', eyesClosed: moving && (time % 6 > 5.86 || this.bump > 0.18) };
      if (this.bump && moving) sink += 3 * arch(this.bump / 0.36);
      drawShadow(painter, x, y, 7);
      if (mine.oil) painter.stamp(this.glow, x - 17 + (flip ? -3 : 3), y - 42 + sink);
      stampLeaning(painter, personSprite(miner, pose, flip, 1), x, y, { lean, sink });
      const hand = (angle === 5 ? 0 : angle === 4 ? 1 : angle === 1 ? 9 : 7) * (flip ? -1 : 1);
      if (angle === 1 || angle === 2) {
        painter.rect(x + hand + lean - 2, y - 17 + sink, 3, 8, OUTLINE);
        painter.rect(x + hand + lean - 1, y - 17 + sink, 2, 8, teal[2]);
      }
      painter.stamp(this.picks[Number(flip)][angle], x + hand + lean - 17, y + sink - 26 - (angle === 1 || angle === 2 ? 8 : 0));
    }

    draw() {
      const { painter, left, top, ruin } = this;
      const time = wantsLessMotion.matches ? 0 : this.time;
      if (!time) {
        const still = [mine.here, mine.oil, mine.loose, mine.found.length, this.hover, this.flip, Boolean(this.find), left, this.sign, mine.strain, mine.props, mine.isUp, this.heapOf(mine.basket)].join();
        if (still === this.still && !this.ruin) return;
        this.still = still;
      } else this.still = null;
      const spot = this.ride ? { x: this.rider.x + left, y: this.rider.y - top } : this.spot;
      const { x, y } = spot;
      const level = this.ride ? clamp(Math.floor((this.rider.y - FLOOR) / SPAN), 0, 6) : this.level;
      const quake = ruin && time && !ruin.hasMoved ? 2.4 * Math.sin((time - ruin.since) * 47) : 0;
      const shake = quake || (this.swing?.hit && time ? Math.sin((time - this.swing.since - HIT) * 54) * (1 - shareOf(time - this.swing.since, HIT, 0.16)) : 0);
      for (let edge = 0; edge < left; edge += this.edge.width) painter.stamp(this.edge, edge, -CEILING_HEIGHT);
      for (let edge = VIEW.width; edge > VIEW.width + left; edge -= this.edge.width) painter.stamp(this.edge, edge - this.edge.width, -CEILING_HEIGHT);
      for (let i = Math.max(0, level - 1); i <= Math.min(6, level + 1); i += 1) {
        const base = floorOf(i * ROWS) - top;
        if (base - 42 > VIEW.height || base + 100 < -CEILING_HEIGHT) continue;
        const { layer, lights } = this.floors[i] ??= this.build(i);
        painter.stamp(layer, left - 1, base - (i ? 42 : FLOOR + CEILING_HEIGHT) + shake);
        if (base > -CEILING_HEIGHT) this.drawLife(i, base, time);
        for (const id of lights) {
          const py = floorOf(rowOf(id)) - top;
          if (py < -CEILING_HEIGHT || py > VIEW.height + 10) continue;
          if (mine.cuts.get(id) === 4) painter.stamp(this.glimmer, xOf(id) + left - 12, py - 17);
          else if ((time + id * 0.3) % 2 < 0.34 || !time) painter.stamp(this.shine, xOf(id) + left - 1, py - 12);
        }
      }
      if (!this.ride && !ruin) this.drawMole(x, y, time);
      for (const step of [1, -1, COLUMNS]) {
        const id = mine.here + step;
        if (this.ride || ruin || mine.isUp || !beside(mine.here, step) || isFree(id)) continue;
        const cx = xOf(id) + left;
        const cy = floorOf(rowOf(id)) - top - 5;
        const active = this.hover === id || (step === COLUMNS && !mine.cuts.size);
        const color = active ? white[4] : gold[4];
        for (const dx of [-1, 1]) for (const dy of [-1, 1]) {
          painter.rect(cx + dx * 4 - 1, cy + dy * 5, 3, 1, color);
          painter.rect(cx + dx * 5, cy + dy * 4 - 1, 1, 3, color);
        }
      }
      const isDigging = mine.canDig || (ruin && !ruin.hasMoved);
      if (isDigging && !this.ride && (this.row > 0 || this.sign > 0)) this.drawBeam(x, y, time);
      if (this.wreck !== null && !this.ride) painter.stamp(this.spilled, xOf(this.wreck) + left + 9, floorOf(rowOf(this.wreck)) - top - 13);
      if (this.ride) this.drawRope(x, y, time);
      else if (!mine.isUp || (ruin && !ruin.hasMoved)) this.drawBasketBeside(x, y, time);
      this.drawMiner(x, y, time);
      if (this.ride) this.drawBucket(x, y);
      if (mine.loose >= 0 && !this.ride) {
        const drop = shareOf(this.fall, FALL - 0.26, 0.26);
        const wobble = drop ? 0 : Math.sin(time * 38) * 1.3;
        const height = time ? 41 - (mine.here === mine.loose ? 9 : 35) * drop ** 2 : 36;
        painter.stamp(this.marks.rock, xOf(mine.loose) + left - 4 + wobble, floorOf(rowOf(mine.loose)) - top - height);
      }
      this.drawSparks();
      if (this.find) painter.stamp(this.find.picture, x + (x > middle() ? -32 : 12), y - 34 - (time ? 5 * arch((time - this.find.since) / 1.5) : 0));
      if (ruin) this.drawRuin(x, y, this.time - ruin.since);
    }

    // He looks out of the ground now and then. When the beam has a crack he stays and watches it, and when stones fall he is afraid.
    drawMole(x, y, time) {
      const { painter, sign } = this;
      const peek = time % 9;
      const isWorried = sign > 1 && !mine.isUp;
      if (!isWorried && (peek <= 3 || peek >= 5)) return;
      const px = x + (x > middle() ? -38 : 38) + (sign > 2 && isWorried ? Math.round(0.6 * Math.sin(time * 31)) : 0);
      const ground = this.row % ROWS === ROWS - 1 ? y - 14 : y + 7; // above a landing there is no earth below his feet
      const rise = isWorried ? [0, 0, 1, 0.92, 0.7][sign] : smooth(shareOf(peek, 3, 0.32)) - smooth(shareOf(peek, 4.7, 0.3));
      painter.within(px, ground, 17, 15, () => {
        painter.rect(px + 1, ground + 15 - rise * 10, 15, 11, OUTLINE);
        painter.stamp(sign > 2 && isWorried ? this.afraid : this.mole, px, ground + 15 - rise * 17);
      });
    }

    // The beam above him, and what falls out of it.
    drawBeam(x, y, time) {
      const { painter, sign, ruin } = this;
      const key = sign * 100 + (sign === mine.sign ? mine.strain : 0);
      if (!this.beams.has(key)) this.beams.set(key, beam(sign, key % 100));
      const age = this.time - this.beamFrom;
      const jump = time && !ruin && age < 0.4 ? 2.4 * Math.sin(age * 40) * (1 - age / 0.4) : 0;
      const tremble = time && sign === 4 ? 0.5 * Math.sin(time * 37) : 0;
      const broken = ruin ? 90 * Math.max(0, this.time - ruin.since - SOUND_AHEAD) ** 2 : 0;
      painter.stamp(this.beams.get(key), x - BEAM.width / 2, y - BEAM_UP + jump + tremble + broken);
      if (ruin) return;
      const grains = [0, 4, 7, 10, 15][sign];
      for (let i = 0; i < grains; i += 1) {
        const share = ((time * (0.55 + (i % 4) * 0.12) + noiseAt(i, 5)) % 1);
        const px = x - 20 + Math.floor(noiseAt(i, sign, 6) * 40);
        painter.rect(px, y - BEAM_UP + 12 + share * share * 27, 1, 1 + (i % 2), plaster[2 + (i % 3)]);
      }
      if (sign < 3) return;
      for (let i = 0; i < (sign - 2) * 2; i += 1) { // small stones, and each of them hops once
        const share = (time * 0.8 + i * 0.37) % 1;
        const px = x + [-17, 15, -11, 19][i];
        const fall = share < 0.6 ? (share / 0.6) ** 2 : 1 - 0.14 * arch((share - 0.6) / 0.4);
        painter.rect(px, y - 27 + 25 * fall, 3, 2, OUTLINE);
        painter.rect(px, y - 27 + 25 * fall, 2, 1, stone[4]);
      }
    }

    drawBasketBeside(x, y, time) {
      const heap = this.ruin ? this.ruin.heap : this.heapOf(mine.basket);
      const age = this.time - this.basketFrom;
      const hop = time && this.basketFrom && age < 0.3 ? 3 * arch(age / 0.3) : 0;
      this.painter.stamp(this.baskets[heap], x + (this.flip ? 8 : -21), y - 14 - hop);
    }

    // The lift: a rope, and a bucket that hides his boots.
    drawRope(x, y) {
      this.painter.rect(x, -CEILING_HEIGHT, 1, y - 26 + CEILING_HEIGHT, OUTLINE);
      this.painter.rect(x - 1, -CEILING_HEIGHT, 1, y - 26 + CEILING_HEIGHT, wood[4]);
      if (this.ride.heap) this.painter.stamp(this.baskets[this.ride.heap], x - 19, y - 17);
    }

    drawBucket(x, y) {
      const { painter } = this;
      painter.rect(x - 14, y - 9, 28, 10, OUTLINE);
      for (let i = 0; i < 26; i += 1) painter.rect(x - 13 + i, y - 8, 1, 8, wood[i % 6 === 5 ? 1 : i % 6 ? 2 : 3]);
      painter.rect(x - 13, y - 6, 26, 1, stone[3]);
      painter.rect(x - 13, y - 2, 26, 1, stone[2]);
    }

    // Stones, and then so much dust that nobody sees how he comes up to the landing.
    drawRuin(x, y, age) {
      const { painter } = this;
      const isStill = wantsLessMotion.matches;
      if (!this.ruin.hasMoved && !isStill) {
        for (let i = 0; i < 11; i += 1) {
          const fall = shareOf(age, SOUND_AHEAD + 0.025 * i, 0.32);
          if (fall <= 0) continue;
          const px = x - 34 + i * 6 + Math.round(noiseAt(i, 7) * 5);
          painter.stamp(this.boulder, px, y - 74 + (62 - 22 * noiseAt(i, 8)) * fall * fall);
        }
      }
      this.cloud ??= this.drawCloud();
      const thick = smooth(shareOf(age, 0.3, RUIN.dark - 0.35)) * (1 - smooth(shareOf(age, RUIN.dark + 0.2, RUIN.clear - RUIN.dark - 0.2)));
      if (thick > 0) painter.faded(thick, () => painter.stamp(this.cloud, isStill ? 0 : -10 + 6 * Math.sin(age * 2), -CEILING_HEIGHT));
    }

    drawCloud() {
      const cloud = new PixelLayer(VIEW.width + 20, PLACE_HEIGHT);
      const ramp = mixRamp(dirt, plaster[2], 0.45);
      for (let cx = 0; cx < cloud.width; cx += 1) for (let cy = 0; cy < PLACE_HEIGHT; cy += 1) {
        const light = 0.55 + 0.16 * Math.sin(cx * 0.09 + 2 * Math.sin(cy * 0.07)) + 0.14 * Math.cos(cy * 0.13 + cx * 0.04);
        cloud.dot(cx, cy, toneAt(ramp, light, cx, cy, 1));
      }
      return cloud;
    }
  }

  ROOMS.cellar = CellarPlace;
}
