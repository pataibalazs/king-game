'use strict';
// The old cellar. Ten rows of digging, then a place to walk about in. The lift stops at each one.
const CELLAR_THINGS = {};
{
  const { wood, gold, stone, black, white, brown, warm, dirt, red, blue, teal, purple, plaster, pink, orange, green } = PALETTE;
  const COLUMNS = 21;
  const SIZE = 10;
  const FLOOR = 52;
  const ROWS = 11;
  const SPAN = ROWS * SIZE + 32;
  const LAST = 6 * ROWS;
  const OIL = 14;
  const MOST_HAUL = 12; // gold and wood of one evening
  const HIT = SOUND_AHEAD;
  const STEP = 0.16;
  const FALL = 1.15;
  const stops = ['Cellar', 'Dinosaur clay', 'Blind brook', 'Crystal caves', 'Mole court', 'Warm rock', 'The last door'];
  const earth = [dirt, brown, mixRamp(teal, stone[1], 0.36), mixRamp(purple, blue[2], 0.34), warm, PALETTE.roof, stone];
  const number = (col, row) => row * COLUMNS + col;
  const rowOf = (id) => Math.floor(id / COLUMNS);
  const xOf = (id) => 4 + id % COLUMNS * SIZE;
  const floorOf = (row) => FLOOR + row * SIZE + Math.floor(row / ROWS) * 32;
  const atStop = (row) => row % ROWS === 0;
  const onMap = wholeFrom(0, number(COLUMNS - 1, LAST));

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
    CELLAR_THINGS[id] = { title, line, draw: (part) => part.map(rows, inks, left, top) };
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
    return { kind, strength, amount: (layer < 2 ? 3 : layer < 4 ? 4 : 5) + Number(noiseAt(id, seed, 9) > 0.67) };
  }

  class Mine {
    constructor() {
      this.example = {
        seed: wholeFrom(1, 999999), day: wholeFrom(0), oil: wholeFrom(0), here: onMap, best: onMap,
        cuts: [wholeFrom(0, COLUMNS * (LAST + 1) * 4 - 1)], found: [(id) => Object.hasOwn(CELLAR_THINGS, id)],
        answer: (a) => ['', 'yes', 'no'].includes(a), loose: (id) => id === -1 || onMap(id), haul: maybe(wholeFrom(0)),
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
      this.haul = 0; // the gold and the wood of this evening
    }

    get bones() {
      let count = 0;
      hidden.forEach((kind, id) => { if (kind === 'bone' && this.cuts.get(id) === 4) count += 1; });
      return count;
    }

    fillLamp() {
      if (this.day === kingdom.day) return;
      this.day = kingdom.day;
      this.oil = Math.round(bonuses.amount('cellar', OIL));
      this.haul = 0;
    }

    // How much of it still goes into the bucket today.
    takeHome(amount) {
      const taken = Math.min(amount, Math.max(0, MOST_HAUL - this.haul));
      this.haul += taken;
      return taken;
    }

    // One small number per touched square. Four means a tunnel, even in soft ground.
    pack() {
      const { seed, day, oil, here, best, found, answer, loose, haul } = this;
      const cuts = Array.from(this.cuts, ([id, n]) => id * 4 + n - 1);
      return { seed, day, oil, here, best, cuts, found: [...found], answer, loose, haul };
    }

    unpack({ seed, day, oil, here, best, cuts, found, answer, loose, haul = 0 }) {
      Object.assign(this, { seed, day, oil, here, best, found: [...found], answer, loose, haul });
      this.cuts = new Map(cuts.map((n) => [Math.floor(n / 4), n % 4 + 1]));
    }
  }
  const mine = kingdom.add('cellar', new Mine());
  PLACES.cellar.giftNow = () => mine.day !== kingdom.day || mine.oil ? 'gold' : null;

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
    drawShelf(furniture, 151, 25, 45, [['jar', 3, 'teal'], ['jug', 16, 'blue'], ['jar', 30, 'gold']]);
    [[142, 35], [171, 35], [157, 17]].forEach(([x, y]) => furniture.outlined((part) => drawBarrel(part, x, y, 26, 18)));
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
    for (const x of [64, 130]) {
      layer.rect(x, 7, 1, 10, stone[0]);
      layer.stamp(badge(['..sss..', '.s...s.', 'SSSSSSs', 'sylllys', 'slwwlys', 'slwwlys', 'sylllys', 'syYYYys', 'sssssss', '..sss..']), x - 4, 15);
    }
    layer.rect(0, 56, 210, 1, OUTLINE);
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

  function mole(crown) {
    return outlinedThing(17, 18, (part) => {
      part.blob(7, 11, 6, 5.5, black);
      part.rect(6, 9, 1, 2, white[4]);
      part.rect(10, 9, 1, 2, white[4]);
      part.rect(11, 11, 4, 2, pink[3]);
      part.rect(2, 14, 4, 2, pink[3]);
      part.rect(10, 14, 4, 2, pink[3]);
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

  const keys = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: COLUMNS, ArrowUp: -COLUMNS };
  const isFree = (id) => atStop(rowOf(id)) || mine.cuts.get(id) === 4;
  const beside = (id, step) => onMap(id + step) && (Math.abs(step) === COLUMNS || rowOf(id) === rowOf(id + step));
  const portrait = window.matchMedia('(max-aspect-ratio: 1/1)');
  const middle = () => portrait.matches ? 86 : 104;

  class CellarPlace extends Place {
    constructor(tools) {
      super('cellar', tools);
      this.isPlaying = true;
      this.marks = corners();
      this.sun = littleSun();
      this.mole = mole(false);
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
      this.action = this.button(this.controls, '', () => this.use());
      this.action.classList.add('pit-action');
      this.window = new KingdomWindow({ id: 'pit-window', title: 'The lift', className: 'pit-window' });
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
      this.path = [];
      this.sparks = [];
      this.swing = this.walk = this.echo = this.find = this.hover = null;
      this.still = null;
      this.fall = this.bump = this.message = 0;
      this.flip = false;
      this.follow(1);
      this.refresh();
      if (mine.loose >= 0) this.say('Loose stone! Step aside!', FALL);
      if (this.row === 44 && !mine.answer) this.ask();
    }

    get row() { return rowOf(mine.here); }
    get level() { return Math.floor(this.row / ROWS); }
    get best() { return rowOf(mine.best); }

    refresh() {
      this.tally.textContent = countOf(mine.oil, 'stroke') + '   /   Depth ' + this.row;
      const label = this.row === 22 && !mine.found.includes('pearl') ? 'Chest' : this.row === LAST && !mine.found.includes('dawn') ? 'Ring bell' : '';
      this.action.hidden = !label;
      this.action.firstChild.textContent = label;
      if (this.message > 0) return;
      let text = stops[this.level];
      if (!mine.oil) text = 'More lamp oil tomorrow.';
      else if (!mine.cuts.size) text = '14 strokes a day. Tap a block.';
      else if (this.level === 1) text += '   /   ' + mine.bones + ' of 7 bones';
      else if (this.row === LAST && mine.found.includes('dawn')) text = 'Baby suns learn to rise by jumping on the beds!';
      else if (this.row === 55) text = 'Someone is snoring under that blanket.';
      else if (this.level === 0 && mine.bones === 7) text = 'Seven bones and one very happy tail.';
      this.note.textContent = text;
    }

    say(text, seconds = 2.8) {
      this.note.textContent = text;
      this.message = seconds;
    }

    hello() {
      if (this.echo || mine.loose >= 0) return;
      this.echo = this.time + 0.94;
      this.say('Hello?', 1.1);
      sound.play('king-yes', { volume: 0.35 });
      sound.play('king-yes', { delay: 0.94, volume: 0.18, tone: 4 });
    }

    lift() {
      if (this.swing || this.walk || mine.loose >= 0) return;
      this.path = [];
      const { body, title } = this.window;
      title.textContent = 'The lift';
      body.replaceChildren();
      const p = document.createElement('p');
      p.textContent = 'The deepest king in the family! Best depth ' + this.best + '.';
      body.append(p);
      const ride = (name, id) => this.button(body, name, () => {
        this.window.close();
        mine.here = id;
        this.enter();
        sound.play('hop', { volume: 0.3 });
      });
      stops.forEach((name, i) => { if (i * ROWS <= this.best) ride(name, number(10, i * ROWS)); });
      if (this.best % ROWS) ride('Depth ' + this.best, mine.best);
      this.window.open();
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
      if (this.action.hidden || this.swing || this.walk || mine.loose >= 0) return;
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
      if (mine.found.includes(id)) return;
      mine.found.push(id);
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
      if (this.swing || this.walk || y < -CEILING_HEIGHT || y > VIEW.height || x < 0 || x >= VIEW.width) return;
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

    hold(key, pressed) {
      if (!pressed || !Object.hasOwn(keys, key) || this.swing || this.walk) return;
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
      if (!mine.oil) return this.say('The lamp needs oil. Come back tomorrow!');
      const info = block(id, mine.seed);
      if (mine.loose >= 0 && info.kind === 'rock') return;
      const cuts = (mine.cuts.get(id) || 0) + 1;
      const opens = cuts >= info.strength;
      this.swing = { ...info, id, cuts, opens, since: this.time, down: step === COLUMNS, hit: false };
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

    strike({ id, cuts, opens, kind, amount }) {
      if (!mine.oil) return;
      mine.oil -= 1;
      mine.cuts.set(id, opens ? 4 : cuts);
      const x = xOf(id) + this.left;
      const gainX = x + (x > middle() ? -25 : 25);
      const y = floorOf(rowOf(id)) - this.top - 6;
      this.scatter(x, y, earth[this.level], opens ? 10 : 5, 0.7);
      const floor = this.floors[this.level];
      if (floor) {
        this.paintBlock(floor, id);
        if (opens && !atStop(rowOf(id) + 1) && isFree(id + COLUMNS)) this.paintBlock(floor, id + COLUMNS);
        if (this.level === 3 && opens && !floor.lit) {
          floor.lit = true;
          floor.layer.stamp(landing(3, true));
        }
      }
      if (opens) {
        this.did('dig', 1);
        this.arrive(id);
        if (kind === 'gold' || kind === 'wood') {
          const taken = mine.takeHome(amount);
          if (taken) {
            this.move({ [kind]: taken }, { x, y });
            this.showGain(gainX, y - 15, '+' + taken + ' ' + kind);
          } else this.say('The bucket is full. Only for fun now!');
        } else if (kind === 'oil') {
          mine.oil += 3;
          this.showGain(gainX, y - 15, '+3 strokes');
        } else if (kind === 'rock') {
          mine.loose = id;
          this.fall = 0;
          this.echo = null;
          this.say('Loose stone! Step aside!', FALL);
        } else if (kind === 'bone') {
          this.showGain(gainX, y - 15, mine.bones + ' of 7');
          if (mine.bones === 7) this.say('A dinosaur! Take the lift to the cellar to meet him.', 5);
        } else if (kind && kind !== 'crystal') this.collect(kind);
      }
      this.refresh();
    }

    update(delta) {
      super.update(delta);
      if (this.message > 0) {
        this.message -= delta;
        if (this.message <= 0) this.refresh();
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
      if (this.row === 44 && !mine.answer && !document.querySelector('dialog[open]')) this.ask();
      if (!this.walk && !this.swing && this.path.length && !document.querySelector('dialog[open]')) this.act(this.path.shift());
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
      const x = xOf(mine.here);
      const offset = portrait.matches ? clamp(middle() - x, -79, 41) : clamp(0, 27 - x, 190 - x);
      const distance = (this.left || 0) - offset;
      this.left = Math.abs(distance) < 0.01 ? offset : offset + distance * (1 - share);
      const destination = floorOf(this.row) - FLOOR;
      const walk = this.walk;
      const step = walk ? (floorOf(rowOf(walk.id)) - floorOf(this.row)) * smooth(shareOf(this.time, walk.since, walk.length)) : 0;
      this.top = (this.top || 0) * (1 - share) + (destination + step) * share;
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
      const { painter, left, top, level } = this;
      const time = wantsLessMotion.matches ? 0 : this.time;
      if (!time) {
        const still = [mine.here, mine.oil, mine.loose, mine.found.length, this.hover, this.flip, Boolean(this.find), left].join();
        if (still === this.still) return;
        this.still = still;
      } else this.still = null;
      const x = xOf(mine.here) + left;
      const y = floorOf(this.row) - top;
      const shake = this.swing?.hit && time ? Math.sin((time - this.swing.since - HIT) * 54) * (1 - shareOf(time - this.swing.since, HIT, 0.16)) : 0;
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
      const peek = time % 9;
      if (peek > 3 && peek < 5) {
        const px = x + (x > middle() ? -38 : 38);
        const rise = smooth(shareOf(peek, 3, 0.32)) - smooth(shareOf(peek, 4.7, 0.3));
        painter.within(px, y + 7, 17, 15, () => {
          painter.rect(px + 1, y + 22 - rise * 10, 15, 11, OUTLINE);
          painter.stamp(this.mole, px, y + 22 - rise * 17);
        });
      }
      for (const step of [1, -1, COLUMNS]) {
        const id = mine.here + step;
        if (!beside(mine.here, step) || isFree(id)) continue;
        const cx = xOf(id) + left;
        const cy = floorOf(rowOf(id)) - top - 5;
        const active = this.hover === id || (step === COLUMNS && !mine.cuts.size);
        const color = active ? white[4] : gold[4];
        for (const dx of [-1, 1]) for (const dy of [-1, 1]) {
          painter.rect(cx + dx * 4 - 1, cy + dy * 5, 3, 1, color);
          painter.rect(cx + dx * 5, cy + dy * 4 - 1, 1, 3, color);
        }
      }
      this.drawMiner(x, y, time);
      if (mine.loose >= 0) {
        const drop = shareOf(this.fall, FALL - 0.26, 0.26);
        const wobble = drop ? 0 : Math.sin(time * 38) * 1.3;
        const height = time ? 41 - (mine.here === mine.loose ? 9 : 35) * drop ** 2 : 36;
        painter.stamp(this.marks.rock, xOf(mine.loose) + left - 4 + wobble, floorOf(rowOf(mine.loose)) - top - height);
      }
      this.drawSparks();
      if (this.find) painter.stamp(this.find.picture, x + (x > middle() ? -32 : 12), y - 34 - (time ? 5 * arch((time - this.find.since) / 1.5) : 0));
    }
  }

  ROOMS.cellar = CellarPlace;
}
