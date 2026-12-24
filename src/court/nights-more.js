// More pictures of the night: eleven bad ones and nine good or strange ones, for the rows that were added later to court/words/nights.js.
// They are painted with the things of nights.js. In a bad one somebody can also have made it worse: "spoiler" is his look then.
{
  const {
    SCENES, PLACES, THINGS, BODIES, LEGS, FOLK, BAKER, SIZE, SCALE, GROUND, TURN, cached, mirrored, thing, put, putThing, beast, person, king, castLook, guardLook, helperOf, helperComes, flame, smoke, notes, sparks,
    lantern, coin, mix, backdrop, house, cobbles, wall, place, openGate, someLit, HOUSE_ROW,
  } = NIGHT_KIT;
  const { gold, red, blue, wood, stone, white, brown, orange, plaster, grey, black, dirt, leaf, purple, warm, pink, green } = PALETTE;

  // ================================================================ the small things
  Object.assign(BODIES, {
    goat: ['..................nn..', '.................nn.n.', '................wwn...', '...............wwwww..', '..w............wwkwww.', '.wWwwwwwwwwwwwwwwwwwwp', '..wwwwwwwwwwwwwwwwwww.', '..wwwwwwwwwwwwwwww.v..', '..Wwwwwwwwwwwwwwww.v..', '..WWwwwwwwwwwwwww.....', '...WWWWwwwwWWWWW......'],
    bull: ['........nnnnn.................', '......nnbbbbbbnn.......C....C.', '...nnnbbbbbbbbbbbnnn...CC..CC.', '..nbbbbbbbbbbbbbbbbbbnnbCCCCb.', '.Nbbbbbbbbbbbbbbbbbbbbbbbbbbb.', 'N.bbbbbbbbbbbbbbbbbbbbbbwkbwkb', 'N.Bbbbbbbbbbbbbbbbbbbbbbbbbbbb', 'N.BbbbbbbbbbbbbbbbbbbbbBppppp.', 'n.BBbbbbbbbbbbbbbbbbbb.Bpkpkp.', '..BBBbbbbbbbbbbbbbbbb...yyyy..', '...BBBBBBBBBBBBBBBBB....y..y..'],
  });
  Object.assign(LEGS, {
    goat: [['...ww..........ww.....', '...ww..........ww.....', '...vv..........vv.....', '...xx..........xx.....'], ['..ww.ww.......ww.ww...', '.ww...ww.....ww...ww..', '.v.....v.....v.....v..', 'xx.....xx...xx.....xx.']],
    bull: [['...bbb.........bbb............', '...bb...........bb............', '...bb...........bb............', '...xx...........xx............'], ['..bbb.bb......bb.bbb..........', '.bb....bb....bb....bb.........', 'bb......bb..bb......bb........', 'xx......xx..xx......xx........']],
  });
  Object.assign(THINGS, {
    ghost: ['...wwwwww...', '..wwwwwwww..', '.wwwwwwwwww.', '.wwkkwwkkww.', '.wwkkwwkkww.', '.wwwwwwwwww.', '.wwwwkkwwww.', '.wwwwkkwwww.', '.wwwwwwwwwW.', '.wwwwwwwwwW.', '.wwwwwwwwWW.', '.ww.wwW.WW..', '..w..w...W..'],
    ghostCaptain: ['.kkkkkkkkkk.', 'kkkkkyykkkkk', '..kkkkkkkk..', '..wwwwwwww..', '.wwkkwwkkww.', '.wwkkwwkkww.', '.wwwwwwwwww.', '.wWWWwwWWWw.', '.WWWWkkWWWW.', '.wWWWWWWWWw.', '.wwWWWWWWww.', '.wwwWWWWwww.', '.wwwwwwwwwW.', '.wwwwwwwwWW.', '.ww.wwW.WW..', '..w..w...W..'],
    soupPot: ['z........z', 'zeEeeEeeEz', 'zssssssssS', '.sssssssS.', '.ssssssSS.', '.SSSSSSSS.', '..z....z..'],
    supper: ['..tttt..', '.tNttNt.', 'wwwwwwww', '.WWWWWW.'],
    cannon: ['..............XXx.', '..........XXxxXgx.', '......XXxxxxxxXkx.', '...XXxxxxxxxxxXkx.', '..XxxgxxxxxxxxXXx.', '..XxxxxxxxxxXX....', '..XXxxxxXXX.......', '...XTuTX..........', '..TutTutT.........', '..TtuTutT.........', '...TuTuT..........'],
    leafGold: ['.oy', 'oYo', 'yo.'],
    leafBrown: ['.nN', 'nqn', 'Nn.'],
    snail: ['....nnn...', '...nNNNn.C', '..nNnnNn.C', '..nNNnNnCC', '.CCCCCCCC.'],
    fatMoth: ['cd.....cd..', 'ccdcccdccd.', 'dccCCCccdkk', '.ddCCCCCdk.', '..dDCCCDd..', '...k.k.k...'],
    lemon: ['.yyyo', 'yYyyy', 'yyyyo', 'oyyo.'],
    bed: ['T.................T', 'Tcc..............uT', 'TccCrrrrrrrrrrrrrrT', 'TtttrrRrrRrrRrrRrrT', 'TTTTTTTTTTTTTTTTTTT', 'T.................T'],
    doorLeaf: ['tttttttt', 'tuutuutT', 'tuutuutT', 'tuutuutT', 'tttttttT', 'tuutuyoT', 'tuutuutT', 'tuutuutT', 'tttttttT', 'tuutuutT', 'tTTTTTTT'],
    cogWheel: ['..yy..y..', '.yyyyyyy.', 'yyoOOoyy.', '.yO..Oyyy', 'yyO..Oyo.', '.yoOOooyy', '.yyyyoyo.', '..o.yo.o.'],
    bouquet: ['.rr.pp.', 'rrrpppY', '.rEpEYY', '..EEEE.', '...EE..', '...e...'],
    birthCake: ['....Y..Y..Y..Y..Y....', '....r..l..r..l..r....', '...wwwwwwwwwwwwwww...', '...wpwwpwwpwwpwwpw...', '...ppppppppppppppP...', '...ccccccccccccccd...', '.wwwwwwwwwwwwwwwwwww.', '.wrwwrwwrwwrwwrwwrww.', '.pppppppppppppppppPP.', '.cccccccccccccccccdd.', 'wwwwwwwwwwwwwwwwwwwww', 'wpwwpwwpwwpwwpwwpwwpw', 'pppppppppppppppppppPP', 'cccccccccccccccccccdd', 'cccccccccccccccccccdd', 'zssssssssssssssssssSz'],
    babyBasket: ['T.................T', '.T...............T.', '.uuttuuttuuttuuttu.', '.ttuuttuuttuuttuuT.', '.uuttuuttuuttuuttT.', '..TTTTTTTTTTTTTTT..'],
    babyHead: ['.nnn.', 'ccccc', 'ckckc', 'ccccc', '.crc.'],
    babyDuck: ['.yyy.', 'yykyr', 'yyyyr', 'yyyy.', '.yyy.'],
    babyCrawls: ['......nnn.', '.....ccccc', 'wwwwwckckc', 'wwwwwwcccc', 'Wwwwwwcrc.', '.cc.cc....'],
    owlOpen: ['.T.....T.', '.TTtttTT.', '.twwtwwt.', '.twkokwt.', '.ttoootT.', '.TuctcuT.', 'TTcucucTT', '.TucucuT.', '..TTTTT..', '..o...o..'],
    owlSings: ['.T.....T.', '.TTtttTT.', '.twwtwwt.', '.twwowwt.', '.ttkkktT.', 'T.ukkku.T', 'TTcucucTT', '.TucucuT.', '..TTTTT..', '..o...o..'],
    boxShut: ['uuuuuuuuuuuu', 'uttttttttttT', 'uTTTTTTTTTTT', 'uttttttttttT', 'uTTTTTTTTTTT', 'uttttttttttT', 'TTTTTTTTTTTT'],
    purse: ['..T..', '.rrr.', 'rrrrR', 'rryrR', '.rRR.'],
    cloud: ['.......WWWWWW...........', '....WWWwwwwwwWW..WWWW...', '..WWwwwwwwwwwwwWWwwwwWW.', '.WwwwwwwwwwwwwwwwwwwwwwW', 'WwwwwwwwwwwwwwwwwwwwwvvW', '.WWvvvvvvvvvvvvvvvvvvWW.'],
    woodPile: ['...tt.tt.tt...', '..tuutuutuut..', '..tuutuutuut..', '.tt.tt.tt.tt..', 'tuutuutuutuut.', 'tuutuutuutuut.', '.TT.TT.TT.TT..'],
    log: ['TttttttttttT', 'uTttttttttTu', 'uTTTTTTTTTTu'],
    newHat: ['...rrrr..', '..rrrrrr.', '..yyyyyy.', 'rrrrrrrrr'],
    fiddle: ['.....X...', '....X....', '.tt.X....', 'ttttt....', 'tktkT....', '.ttttt...', '.TtttT...', '..TTT....'],
    chicken: ['....r..', '...www.', 'w..wkwo', 'wwwwww.', 'Wwwwww.', '.WWWW..', '..o.o..'],
  });

  // ---- shapes that grow and move, painted row by row
  function disc(p, x, y, wide, high, color) {
    for (let row = -Math.ceil(high); row < high; row += 1) {
      const half = wide * Math.sqrt(Math.max(0, 1 - ((row + 0.5) / high) ** 2));
      if (half > 0.3) p.rect(x - half, y + row, half * 2, 1, color);
    }
  }
  function heart(p, x, y, color = pink[3], shine = pink[4]) {
    p.rect(x - 2.5, y - 2, 2, 1, color);
    p.rect(x + 0.5, y - 2, 2, 1, color);
    p.rect(x - 3, y - 1, 6, 2, color);
    p.rect(x - 2, y + 1, 4, 1, color);
    p.rect(x - 1, y + 2, 2, 1, color);
    p.rect(x - 2, y - 1, 1, 1, shine);
  }
  function hearts(p, x, y, t, count = 3, spread = 9) {
    for (let i = 0; i < count; i += 1) {
      const age = (t * 0.55 + i / count) % 1;
      p.faded(Math.min(1, (1 - age) * 2), () => heart(p, x + Math.sin(age * 7 + i * 2) * 3 + (i - (count - 1) / 2) * spread, y - age * 22));
    }
  }
  function drops(p, x, y, since, { count = 9, high = 22, wide = 26, color = blue[4] } = {}) {
    const age = shareOf(since, 0, 0.7);
    if (age <= 0 || age >= 1) return;
    for (let i = 0; i < count; i += 1) p.rect(x + (i / (count - 1) - 0.5) * wide * 2 * age, y - arch(age) * high * (0.5 + noiseAt(i, 3) * 0.6), 1.6, 1.6, color);
  }
  function sleeps(p, x, y, t) {
    for (let i = 0; i < 3; i += 1) {
      const age = (t * 0.4 + i / 3) % 1;
      const size = 1.5 + age * 2.5;
      p.faded(Math.min(1, (1 - age) * 2), () => {
        const [left, top] = [x + age * 9 + Math.sin(age * 6) * 1.5, y - age * 18];
        p.rect(left, top, size, 0.8, '#ffffff');
        p.rect(left, top + size, size, 0.8, '#ffffff');
        for (let k = 0; k < size; k += 0.6) p.rect(left + size - k - 0.6, top + k, 0.8, 0.8, '#ffffff');
      });
    }
  }
  // A drawing that is as wide and as high as wanted. It stands on y.
  function squashed(p, layer, x, y, wide, high) {
    p.context.drawImage(layer.canvas, Math.round((x - wide / 2) * SCALE), Math.round((y - high) * SCALE), Math.round(wide * SCALE), Math.round(high * SCALE));
  }
  const isHelpedBy = (s, name) => s.helper?.id === `mender-${name}`;
  const roadAt = (x) => 97 - Math.max(0, 50 - x) * 0.45; // the way up to the castle
  const kingLooksOut = (p, t, nods = 2) => {
    p.glow(149, 38, 15, 0.3);
    p.rect(141, 28, 16, 21, gold[3]);
    p.within(141, 28, 16, 21, () => king(p, 149, 62, { headDrop: Math.max(0, Math.sin(t * nods)) }));
  };

  // ================================================================ the bad ones
  function drawTroll() {
    const layer = new PixelLayer(46, 48);
    layer.outlined((part) => {
      part.rect(14, 38, 7, 9, green[1]);
      part.rect(26, 38, 7, 9, green[1]);
      part.blob(23, 31, 14, 12, green, 0.04);
      part.rect(11, 36, 25, 5, brown[2]);
      [12, 17, 23, 29, 34].forEach((x) => part.rect(x, 41, 3, 2, brown[2]));
      part.shape([[3, 7], [13, 11], [13, 18]], green);
      part.shape([[43, 7], [33, 18], [33, 11]], green);
      part.blob(23, 14, 12, 11, green, 0.1);
      [[17, 1], [21, 0], [25, 1], [29, 2]].forEach(([x, y]) => part.rect(x, y, 2, 5, orange[2]));
    });
    [[16, 10], [26, 10]].forEach(([x, y]) => { layer.rect(x, y, 5, 5, '#ffffff'); layer.rect(x + 1, y + 2, 2, 2, OUTLINE); layer.rect(x, y - 1, 5, 1, green[0]); });
    layer.blob(23, 17, 4, 3, green, 0.35);
    layer.rect(15, 21, 16, 2, OUTLINE);
    [16, 28].forEach((x) => layer.rect(x, 19, 2, 3, '#ffffff'));
    return layer;
  }
  function troll(p, x, y, t, { turn = 0, laughs = false } = {}) {
    const sway = Math.sin(t * 5);
    [[-15, sway], [15, -sway]].forEach(([dx, high]) => { // his arms
      const side = Math.sign(dx);
      const joints = [[dx, y - 22], [dx + side * 4, y - 16 + high * 0.5], [dx + side * 2, y - 9 + high]];
      [[0.8, OUTLINE], [0, green[2]]].forEach(([more, color]) => joints.forEach(([left, top], i) => disc(p, x + left, top, 3.4 + (i === 2 ? 1 : 0) + more, 4 + more, color)));
      disc(p, x + joints[2][0] - 0.8, joints[2][1] - 0.8, 2, 2, green[3]);
    });
    p.turned(cached('troll', drawTroll), x, y - 23, turn);
    if (laughs && turn === 0) p.rect(x - 6, y - 26, 12, 3 + Math.abs(sway) * 2, red[0]);
  }
  function plankBridge(p, t, load = 1) {
    for (let i = 0; i < 9; i += 1) p.rect(48 + ((i * 17 + t * 9) % 70), 88 + (i * 5) % 14, 6, 0.7, 'rgba(147, 216, 246, .55)');
    for (let i = 0; i < 11; i += 1) {
      const x = 44 + i * 7.4;
      const drop = (1 - Math.abs(i - 5) / 5.5) * 1.6 * load;
      p.rect(x - 0.6, 67.4 + drop, 8, 4.6, OUTLINE);
      p.rect(x, 68 + drop, 6.8, 3.4, i % 2 ? wood[3] : wood[4]);
    }
    [58, 104].forEach((x) => { p.rect(x, 72, 4, 22, OUTLINE); p.rect(x + 0.8, 72, 2.4, 22, wood[2]); });
  }

  const SOOT_FAMILIES = [[[40, 34], [52, 35]], [[112, 35], [124, 35]]]; // where they stand on the roofs
  const sootOn = (p, x, y, much) => [[-3, -20], [2, -15], [-2, -11], [4, -22], [0, -7], [3, -9]].slice(0, much).forEach(([dx, dy]) => p.rect(x + dx, y + dy, 2.4, 1.6, black[1]));

  const POT_COLORS = [orange, blue, red, green, purple];
  function clayPot(p, x, y, i, turn = 0) {
    p.turned(cached(`clayPot${i % 5}`, () => {
      const ramp = POT_COLORS[i % 5];
      const layer = new PixelLayer(11, 13);
      layer.outlined((part) => {
        part.blob(5.5, 7.5, 4.4, 4.4, ramp, 0.1);
        part.rect(3, 1, 5, 2, ramp[3]);
        part.rect(4, 3, 3, 1, ramp[1]);
      });
      layer.rect(2, 7, 7, 1, plaster[4]);
      return layer;
    }), x, y - 6, turn);
  }
  const SHELVES = [30, 66, 102, 138]; // in the pottery market
  function potShelf(p, x, y, brokenAt, t, seed) {
    const isDown = t > brokenAt;
    p.rect(x - 14.6, y - 13, 29.2, 3.8, OUTLINE);
    p.rect(x - 14, y - 12.4, 28, 2.4, wood[4]);
    [-12, 10].forEach((dx) => { p.rect(x + dx - 0.6, y - 9.6, 3.2, 10, OUTLINE); p.rect(x + dx, y - 9.6, 2, 9.4, wood[2]); });
    [-9, 0, 9].forEach((dx, i) => {
      if (!isDown) return clayPot(p, x + dx, y - 12.6 + (t > brokenAt - 0.3 ? Math.sin(t * 40 + i) * 0.6 : 0), seed + i);
      const age = t - brokenAt - i * 0.07;
      const fall = clamp(age / 0.38, 0, 1);
      if (fall < 1) return clayPot(p, x + dx + fall * 9, y - 12.6 - arch(Math.min(1, fall * 0.8)) * 9 + fall * fall * 16, seed + i, fall * 4);
      const ramp = POT_COLORS[(seed + i) % 5];
      const jump = arch(shareOf(age, 0.38, 0.3)) * 5;
      [-3, 0, 3].forEach((shard, k) => {
        p.rect(x + dx + 9 + shard * (1 + jump / 5) - 0.6, y + 2 + (k % 2) * 2 - jump - 0.6, 3.6, 3, OUTLINE);
        p.rect(x + dx + 9 + shard * (1 + jump / 5), y + 2 + (k % 2) * 2 - jump, 2.4, 1.8, ramp[k === 1 ? 3 : 2]);
      });
      return undefined;
    });
  }

  const GHOSTLY = ['#17414f', '#2a6f78', '#4fa79f', '#93dcc8', '#dcfaee'];
  function drawGhostShip() {
    const layer = new PixelLayer(78, 66);
    layer.outlined((part) => {
      part.rect(24, 8, 2, 42, GHOSTLY[1]);
      part.rect(48, 3, 2, 46, GHOSTLY[1]);
      part.shape([[13, 13], [36, 13], [39, 37], [10, 37]], GHOSTLY, 0.1);
      part.shape([[38, 7], [61, 7], [64, 39], [35, 39]], GHOSTLY, 0.1);
      part.map(['kkkkkkkk', 'kkwwwkkk', 'kkwkwkkk', 'kkwwwkk.', 'kkkkkkkk'], { k: black[2], w: '#ffffff' }, 50, 1);
      part.shape([[3, 43], [75, 43], [65, 63], [12, 63]], GHOSTLY, -0.1);
      part.rect(1, 42, 76, 2, GHOSTLY[3]);
      part.rect(1, 34, 13, 8, GHOSTLY[2]);
      part.rect(8, 51, 62, 1, GHOSTLY[0]);
      part.rect(10, 57, 56, 1, GHOSTLY[0]);
    });
    [[17, 34, 4, 5], [30, 20, 4, 4], [27, 35, 5, 4], [42, 34, 4, 7], [54, 14, 5, 5], [57, 35, 5, 6], [47, 26, 3, 3]].forEach(([x, y, width, height]) => layer.context.clearRect(x, y, width, height)); // holes in the sails
    [20, 32, 44, 56].forEach((x) => layer.rect(x, 47, 3, 3, '#f6ffb0'));
    layer.rect(5, 37, 4, 3, '#f6ffb0');
    return layer;
  }

  const MOULD_PARTS = [[0, 0, 1], [-0.9, 0.35, 0.62], [0.92, 0.38, 0.6], [-0.42, -0.55, 0.55], [0.45, -0.5, 0.5]];
  function mould(p, x, y, size, t, { eyes = 5, chews = true, scarf = false, smiles = false } = {}) {
    const parts = MOULD_PARTS.map(([dx, dy, part], i) => ({ x: x + dx * size, y: y - size * 0.8 + dy * size, r: size * part * (1 + Math.sin(t * 4 + i * 1.7) * 0.05) }));
    const layers = [[OUTLINE, 0, 1.2], [leaf[1], 0, 0], [leaf[2], -0.06, -0.12], [leaf[3], -0.2, -0.45]];
    p.within(0, 0, SIZE.width, y + 1.5, () => layers.forEach(([color, shift, less]) => parts.forEach(({ x: left, y: top, r }) => {
      const radius = less > 0 ? r + less : r * (1 + less);
      disc(p, left + r * shift, top + r * shift, radius, radius, color);
    })));
    for (let i = 0; i < 12; i += 1) p.rect(x + (noiseAt(i, 1) - 0.5) * size * 2, y - noiseAt(i, 2) * size * 1.5, 1.4, 1.4, i % 3 ? leaf[4] : plaster[4]);
    [[-0.3, -1.1], [0.32, -1.05], [-0.95, -0.5], [0.95, -0.5], [0.02, -1.45]].slice(0, eyes).forEach(([dx, dy], i) => {
      const [left, top] = [x + dx * size, y + dy * size];
      if (Math.sin(t * 1.7 + i * 2.1) > 0.95) return p.rect(left - 2, top, 4, 1, OUTLINE);
      disc(p, left, top, 3.2, 3.2, OUTLINE);
      disc(p, left, top, 2.4, 2.4, '#ffffff');
      return p.rect(left - 0.8 + Math.sin(t * 1.3 + i), top - 0.6, 1.8, 1.8, OUTLINE);
    });
    const open = chews ? Math.abs(Math.sin(t * 8)) * size * 0.2 : 1;
    p.rect(x - size * 0.34, y - size * 0.62, size * 0.68, 1 + open, red[0]);
    if (smiles) [-1, 1].forEach((side) => p.rect(x + side * size * 0.36 - 0.8, y - size * 0.62 - 1.4, 1.6, 1.8, red[0]));
    if (scarf) {
      p.rect(x - size * 0.8, y - size * 0.34, size * 1.6, 3, red[3]);
      p.rect(x + size * 0.4, y - size * 0.34, 3, 9, red[2]);
    }
  }

  function moth(p, x, y, t, seed) {
    const isOpen = Math.floor(t * 12 + seed * 7) % 2 === 0;
    const [wing, edge] = [[plaster[4], plaster[2]], [warm[4], warm[3]], [white[3], white[1]]][seed % 3];
    [-1, 1].forEach((side) => {
      if (isOpen) {
        p.rect(x + (side < 0 ? -3.4 : 1), y - 1.6, 3.4, 1.8, wing);
        p.rect(x + (side < 0 ? -2.4 : 1), y + 0.2, 2.4, 1.4, edge);
      } else p.rect(x + (side < 0 ? -1 : 1), y - 3, 1, 3.6, side < 0 ? wing : edge);
    });
    p.rect(x, y - 1.6, 1, 3.4, brown[1]);
  }
  const COATS = [[red, 58], [blue, 71], [gold, 84], [purple, 97], [green, 110]];

  const LOVERS = [[22, 0, 1], [48, 4, 5], [120, 2, 3], [146, 7, 6]]; // who stands with whom at the well

  const STALLS = [[24, purple], [66, green], [122, purple]]; // of the night market
  const HOODED = { hair: 'black', top: 'black', legs: 'black', hat: 'nightHood', skin: 'umber' };
  HATS.nightHood = (brush) => { // nothing is seen of him but two green eyes
    brush(1, -2, 10, 3, black[2]);
    brush(0, 0, 12, 10, black[2]);
    brush(2, -3, 6, 1, black[3]);
    brush(4, 3, 7, 6, black[0]);
    [6, 9].forEach((x) => brush(x, 5, 1, 1, leaf[4]));
  };
  function drawStall(ramp) {
    const layer = new PixelLayer(36, 40);
    layer.outlined((part) => {
      [3, 31].forEach((x) => part.rect(x, 8, 2, 31, wood[1]));
      for (let x = 1; x < 35; x += 1) {
        const color = ramp[Math.floor(x / 5) % 2 ? 1 : 3];
        part.rect(x, 3, 1, 8 + (Math.floor(x / 5) % 2 ? 0 : 1), color);
      }
      part.rect(2, 25, 32, 4, wood[2]);
      part.rect(4, 29, 28, 9, ramp[0]);
    });
    return layer;
  }

  const POLITE = { hair: 'black', top: 'black', legs: 'black', hat: 'nightTopHat' };
  HATS.nightTopHat = (brush, look) => {
    HATS.nightMask(brush, look);
    brush(1, -7, 10, 7, black[1]);
    brush(2, -7, 2, 6, black[3]);
    brush(-1, -1, 14, 2, black[2]);
    brush(1, -2, 10, 1, red[2]);
  };

  Object.assign(PLACES, {
    treasury: () => backdrop((layer) => {
      wall(layer, 0, 0, SIZE.width, 80, stone);
      layer.rect(0, 80, SIZE.width, 24, stone[2]);
      for (let y = 80; y < 104; y += 6) for (let x = 0; x < SIZE.width; x += 14) layer.rect(x + (y % 12 ? 0 : 7), y, 13, 5, stone[noiseAt(x, y) > 0.5 ? 3 : 2]);
      [24, 144].forEach((x) => layer.outlined((part) => {
        part.rect(x - 14, 34, 28, 46, wood[1]);
        [44, 58, 72].forEach((y) => part.rect(x - 14, y, 28, 3, wood[3]));
      }));
      [24, 144].forEach((x) => [44, 58, 72].forEach((y, line) => [-9, -2, 5].forEach((dx, i) => layer.outlined((part) => part.blob(x + dx + 2, y - 4, 3.4, 4, [red, gold, blue, orange, purple][(line + i) % 5])))));
      layer.outlined((part) => part.rect(70, 8, 28, 26, stone[3]));
      layer.context.clearRect(73, 11, 22, 20);
      layer.rect(83, 11, 1, 20, stone[1]);
    }, { moon: [84, 20], shade: 'rgba(22, 16, 74, .5)' }),
    wardrobe: () => backdrop((layer) => {
      wall(layer, 0, 0, SIZE.width, 80, warm);
      layer.rect(0, 80, SIZE.width, 24, wood[2]);
      for (let y = 80; y < 104; y += 6) layer.rect(0, y, SIZE.width, 1, wood[1]);
      layer.outlined((part) => {
        part.rect(44, 14, 80, 70, wood[2]);
        part.rect(41, 10, 86, 5, wood[4]);
        part.rect(41, 81, 86, 4, wood[3]);
        [[24, 20], [124, 20]].forEach(([x, width]) => { // the open doors
          part.rect(x, 16, width, 66, wood[3]);
          part.rect(x + 3, 20, width - 6, 26, wood[2]);
          part.rect(x + 3, 51, width - 6, 26, wood[2]);
        });
      });
      layer.rect(48, 18, 72, 62, wood[0]);
      layer.rect(48, 23, 72, 2, stone[3]);
      layer.outlined((part) => part.rect(2, 16, 17, 26, wood[3]));
      layer.context.clearRect(4, 18, 13, 22);
      layer.rect(10, 18, 1, 22, wood[3]);
    }, { moon: [11, 25], shade: 'rgba(22, 16, 74, .4)' }),
    clockTower: () => backdrop((layer, windows) => {
      layer.rect(0, 70, SIZE.width, 14, OUTLINE);
      cobbles(layer, 82);
      HOUSE_ROW.filter((one, i) => i !== 2).forEach((one) => house(layer, windows, one));
      layer.outlined((part) => {
        wall(part, 60, 14, 48, 72);
        part.shape([[84, -8], [85, -8], [112, 14], [57, 14]], blue, 0.06);
        part.rect(57, 13, 54, 3, stone[4]);
        part.rect(57, 60, 54, 3, stone[4]);
      });
      layer.rect(78, 70, 13, 16, OUTLINE);
      layer.rect(79, 71, 11, 15, wood[2]);
    }, { moon: null }),
  });

  Object.assign(SCENES, {
    troll: {
      sounds: (s) => [[0.2, 'step1', 0.5, -8], [0.6, 'coin1', 0.3], [1, 'grumble', 0.4, -5], [1.5, 'coin1', 0.3, 2], ...(s.isHelped ? [[2.1, 'gallop', 0.45], [2.7, 'bang', 0.35], [3.5, 'splash', 0.6], [4, 'cheer', 0.35]] : [[2.3, 'coin1', 0.3, 3], [2.8, 'laughter', 0.4, -7], [3.3, 'coin2', 0.3]])],
      still: 1.8,
      draw(p, t, s) {
        place(p, 'river');
        const since = t - TURN;
        const isHit = s.isHelped && since > 0.7;
        plankBridge(p, t, isHit ? 0.4 : 1.6);
        for (let i = 0; i < Math.min(16, Math.floor(t * 4)); i += 1) coin(p, 108 + (i % 5) * 3 - (i > 9 ? -2 : 0), 65 - Math.floor(i / 5) * 2.4);
        const fly = isHit ? shareOf(since, 0.7, 0.8) : 0;
        if (fly < 1) troll(p, 84 + fly * 6, 71 - arch(fly) * 26 + fly * fly * 34, t, { turn: fly * 2.6, laughs: !s.isHelped && since > 0.4 });
        else p.within(0, 0, SIZE.width, 95, () => troll(p, 90, 112 + Math.sin(t * 3) * 1.4, t));
        if (isHit) drops(p, 90, 94, since - 1.5, { count: 13, high: 34 });
        [[50, 0], [35, 6], [20, 2]].forEach(([x, i], n) => { // they have to pay
          const back = s.isHelped ? smooth(shareOf(since, -0.1, 0.4)) * 14 : 0;
          person(p, FOLK[i], x - back, 69 + (x > 44 && !back ? 1 : 0), { shadow: false, lift: isHit ? Math.max(0, Math.sin(t * 8 + n)) * 3 : 0, smiling: isHit, headDrop: isHit ? 0 : 1, mouthOpen: isHit && n === 1 });
        });
        if (!s.isHelped || since < 0) {
          const way = (t * 0.9) % 1;
          coin(p, mix(58, 72, way), 56 - arch(way) * 13);
        }
        if (s.isHelped && since > -0.2) {
          const run = shareOf(since, 0, 0.75);
          if (isHelpedBy(s, 'troll-goat')) beast(p, 'goat', mix(-30, 66, run) - shareOf(since, 0.8, 0.4) * 8, 70, { isStill: since > 1.2, lift: run < 1 ? 1 : 0 });
          helperComes(p, s, since, { from: -30, to: isHelpedBy(s, 'troll-goat') ? 44 : 62, at: 0, y: 70, seconds: 0.8 });
        }
      },
    },
    chimneys: {
      sounds: (s) => [[0.3, 'whoosh', 0.25], [0.7, 'pillow', 0.4], [1.1, 'whoosh', 0.25, 2], [1.5, 'pillow', 0.4, 2], ...(s.isHelped ? [[2.4, 'step1', 0.4], [3, 'bubble', 0.35], [3.5, 'laughter', 0.35]] : s.spoiler ? [[2.1, 'gasp', 0.4], [2.5, 'bang', 0.6, -4], [2.9, 'bang', 0.6, -7], [3.8, 'sneeze', 0.35]] : [[2, 'grumble', 0.35, 4], [2.4, 'pillow', 0.45, -2], [2.9, 'whoosh', 0.3, 3], [3.3, 'pillow', 0.45], [3.7, 'treefall', 0.3]])],
      still: 1.2,
      draw(p, t, s) {
        place(p, 'street', (i) => i % 4 === 1);
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0;
        const black1 = s.isHelped ? 0.3 : shareOf(t, 0.6, 3);
        // Shirts hang between the two houses, and they were white this morning.
        for (let x = 58; x < 106; x += 2) p.rect(x, 47 + arch((x - 58) / 48) * 5, 2, 0.8, plaster[2]);
        [66, 78, 90].forEach((x, i) => {
          const y = 51 + (i === 1 ? 1.4 : 0) + Math.sin(t * 3 + i) * 0.6;
          p.rect(x - 0.6, y - 0.6, 11.2, 4.2, OUTLINE);
          p.rect(x + 1.4, y, 7.2, 11, OUTLINE);
          p.rect(x, y, 10, 3, '#ffffff');
          p.rect(x + 2, y, 6, 10.4, '#ffffff');
          for (let k = 0; k < Math.floor(black1 * 9); k += 1) p.rect(x + 1 + noiseAt(k, i) * 6, y + noiseAt(i, k) * 9, 2.6, 2, black[1]);
        });
        const isBoom = Boolean(s.spoiler) && since > 0;
        SOOT_FAMILIES.forEach((family, side) => family.forEach(([x, y], i) => {
          const down = isCalm ? shareOf(since, 0.2 + i * 0.15, 0.55) : 0;
          const left = mix(x, side ? 98 + i * 15 : 62 - i * 15, down);
          const foot = mix(y, GROUND + 2, down * down) - arch(down) * 8;
          const throws = !isCalm && !isBoom && Math.sin(t * 6 + side * 3 + i * 1.5) > 0.4;
          person(p, FOLK[side * 2 + i + (side && i ? 2 : 0)], left, foot, { flipped: side === 1, shadow: down === 1, lift: throws ? 2 : 0, mouthOpen: throws, smiling: down === 1 });
          sootOn(p, left, foot, Math.floor(black1 * 7));
        }));
        if (!isCalm && !isBoom) {
          for (let i = 0; i < 5; i += 1) {
            const way = (t * 0.95 + i / 5) % 1;
            const share = i % 2 ? 1 - way : way;
            const [x, y] = [mix(48, 116, share), 26 - arch(way) * (13 + i * 2)];
            for (let k = 5; k > 0; k -= 1) p.faded(0.7 - k * 0.12, () => disc(p, x + (i % 2 ? 1 : -1) * k * 2.6, y + k * 0.5, 2.6 - k * 0.2, 2.2 - k * 0.2, stone[3]));
            disc(p, x, y, 3.6, 3.6, stone[4]);
            disc(p, x, y, 2.8, 2.8, black[0]);
            p.rect(x - 1.4, y - 1.4, 1, 1, black[4]);
            if (way > 0.86) sparks(p, i % 2 ? 46 : 118, 20, t, 6, 5, black[3]);
          }
        }
        if (isBoom) {
          [[60, false], [104, true]].forEach(([x, isFlipped], i) => {
            putThing(p, 'cannon', x + (since > 0.5 + i * 0.4 && since < 0.7 + i * 0.4 ? (i ? 3 : -3) : 0), 39, isFlipped);
            const shot = shareOf(since, 0.5 + i * 0.4, 0.5);
            if (shot <= 0 || shot >= 1) return;
            if (shot < 0.35) [[9, orange[3]], [6, gold[4]]].forEach(([size, color]) => disc(p, x + (i ? -11 : 11), 28, size, size, color));
            disc(p, mix(x, i ? 46 : 118, shot), 28 - arch(shot) * 8, 7 + shot * 8, 7 + shot * 8, stone[4]);
            disc(p, mix(x, i ? 46 : 118, shot), 28 - arch(shot) * 8, 6 + shot * 8, 6 + shot * 8, black[0]);
          });
          person(p, s.spoiler, 82, GROUND + 2, { lift: Math.max(0, Math.sin(t * 9)) * 4, mouthOpen: true });
          const dark = shareOf(since, 1.3, 0.6);
          p.faded(dark * 0.97, () => p.rect(0, 0, SIZE.width, SIZE.height, '#07040f'));
          // Only the eyes are left, and the moon has got some, too.
          if (dark === 1) [[140, 14], [40, 22], [52, 23], [112, 23], [124, 23], [82, 82], [16, 60], [150, 58]].forEach(([x, y], i) => {
            if (Math.sin(t * 2.3 + i * 1.9) < -0.8) return;
            [0, 5].forEach((dx) => { p.rect(x + dx, y, 3, 3, '#ffffff'); p.rect(x + dx + 1 + Math.sin(t + i), y + 1, 1.2, 1.2, OUTLINE); });
          });
        } else if (black1 > 0) for (let i = 0; i < 26 * black1; i += 1) p.rect(noiseAt(i, 8) * 168, 84 + noiseAt(i, 9) * 18, 4, 1.4, black[0]);
        if (!isCalm) return;
        helperComes(p, s, since, { from: -14, to: 80, at: 0, y: GROUND - 2, seconds: 0.8 });
        if (!isHelpedBy(s, 'chimneys-soup') || since <= 0.8) return;
        putThing(p, 'soupPot', 81, GROUND + 8);
        smoke(p, 81, GROUND, t, { count: 5, height: 20, drift: 4, color: '222, 222, 236' });
      },
    },
    bull: {
      sounds: (s) => [[0.1, 'gallop', 0.5], [0.6, 'plates', 0.45], [1, 'plates', 0.45, 3], [1.4, 'gallop', 0.5, 1], ...(s.isHelped ? [[2, 'plates', 0.35, -2], [2.6, 'hush', 0.35], [3.2, 'pillow', 0.5, -3], [3.8, 'sheep', 0.45, -9]] : s.spoiler ? [[1.9, 'fanfare', 0.35], [2.5, 'gasp', 0.4], [2.8, 'gallop', 0.55, 3], [3.2, 'plates', 0.5], [3.7, 'plates', 0.5, 4]] : [[1.8, 'plates', 0.45, 1], [2.3, 'hush', 0.35], [3.1, 'sheep', 0.45, -9], [3.5, 'plates', 0.5, 2]])],
      still: 1.3,
      draw(p, t, s) {
        place(p, 'square', someLit);
        const since = t - TURN;
        const speed = 78;
        const isWorse = Boolean(s.spoiler) && since > 0;
        const last = SHELVES.length - 1;
        // He stops in front of the last shelf. With help he stays there, and without it he only thinks about it.
        const stopX = SHELVES[last] - 28;
        const way = -26 + t * speed;
        const x = s.spoiler ? way : Math.min(way, stopX);
        const kicks = !s.isHelped && !s.spoiler && t > 3.3 ? shareOf(t, 3.3, 0.3) : 0;
        const brokenAt = (shelf) => (SHELVES[shelf] + 18 - 26 + 26) / speed;
        SHELVES.forEach((left, i) => {
          const at = i < last || s.spoiler ? brokenAt(i) : s.isHelped ? Infinity : 3.45;
          potShelf(p, left, 82, at, t, i * 2);
        });
        if (isWorse) { // first he runs after the red cape to the right, and then back again
          const lap = (since * 0.72) % 1;
          const isBack = Math.floor(since * 0.72) % 2 === 1;
          const place1 = mix(-20, 208, lap);
          const [bullX, manX] = isBack ? [168 - place1 + 34, 168 - place1] : [place1 - 34, place1];
          person(p, s.spoiler, manX, 97, { walks: true, flipped: isBack, mouthOpen: true, headTurned: true, lift: Math.abs(Math.sin(manX / 6)) * 2 });
          beast(p, 'bull', bullX, 98, { flipped: isBack });
          for (let k = 0; k < 9; k += 1) p.rect((noiseAt(k, 2) * 168 + t * 20) % 168, 50 + ((t * 60 + noiseAt(k, 3) * 90) % 50), 2.4, 2, POT_COLORS[k % 5][3]); // it rains pieces
          return;
        }
        const down = s.isHelped ? shareOf(since, 0.9, 0.5) : 0;
        if (down > 0) {
          const lying = cached('bullLies', () => NIGHT_KIT.inkDrawing(BODIES.bull));
          drawShadow(p, x, 99, 16, 0.3);
          put(p, lying, x, 95 + down * 4 + Math.sin(t * 2) * 0.4);
          [-7, -2, 3].forEach((dx, i) => p.rect(x + dx * 2, 87 + (i % 2), 3, 3, [pink[3], '#ffffff', gold[3]][i]));
          sleeps(p, x + 16, 82, t);
        } else beast(p, 'bull', x, 98, { isStill: x === stopX, lift: x === stopX ? 0 : 1 + arch(kicks) * 3 });
        if (x < stopX) for (let k = 0; k < 6; k += 1) p.rect(x - 20 - k * 5, 97 - ((t * 9 + k) % 4), 2.4, 2, stone[4]);
        if (kicks) [148, 156].forEach((left, i) => p.rect(left, 78 - i * 4 - arch(kicks) * 8, 2, 2, orange[3]));
        if (s.isHelped) {
          helperComes(p, s, since, { from: 184, to: x + 28, at: -0.6, y: 99, seconds: 0.9 });
          if (since > 0.8) hearts(p, x + 14, 78, t, 2);
        } else person(p, FOLK[1], 12, 100, { mouthOpen: true, lift: Math.max(0, Math.sin(t * 7)) * 2 });
      },
    },
    ghostship: {
      sounds: (s) => [[0.1, 'wave', 0.4, -3], [0.6, 'whoosh', 0.35, -6], [1, 'shipbell', 0.35, -7], [1.5, 'fate', 0.25], ...(s.isHelped ? [[2.2, 'flame', 0.4], [2.7, 'shimmer', 0.35, -2], [3.4, 'plates', 0.35], [4, 'heart', 0.35]] : [[2.1, 'gasp', 0.4], [2.6, 'whoosh', 0.35, -4], [3.3, 'shipbell', 0.35, -9], [3.9, 'wave', 0.4]])],
      still: 2.4,
      draw(p, t, s) {
        place(p, 'sea');
        const since = t - TURN;
        const isTaken = !s.isHelped && since > 0;
        const comes = slowDown(shareOf(t, 0, 1.7));
        const leaves = isTaken ? smooth(shareOf(since, 1.7, 2.4)) : 0;
        const x = mix(210, 112, comes) + leaves * 90;
        const y = 80 + Math.sin(t * 1.6) * 1.6;
        p.glow(x, y - 26, 42, 0.16, '147, 220, 200');
        p.faded(0.86 + Math.sin(t * 5) * 0.08, () => p.stamp(cached('ghostShip', drawGhostShip), x - 39, y - 62));
        for (let i = 0; i < 6; i += 1) p.faded(0.32, () => disc(p, ((i * 41 + t * 7) % 210) - 20, 82 + (i % 3) * 7, 22, 3, GHOSTLY[4])); // mist
        for (let left = 0; left < SIZE.width; left += 4) p.rect(left, 86 + Math.sin(left / 11 + t * 2.4) * 1.4, 4, 24, 'rgba(42, 60, 136, .82)');
        for (let i = 0; i < 12; i += 1) p.rect(((i * 31 + t * 12) % 180) - 8, 88 + (i * 7) % 15, 10, 0.8, 'rgba(147, 216, 246, .55)');
        p.rect(0, 95, 62, 5, OUTLINE);
        for (let i = 0; i < 9; i += 1) p.rect(i * 7, 95.6, 6.4, 3.4, i % 2 ? wood[2] : wood[3]);
        [8, 32, 54].forEach((left) => { p.rect(left - 0.6, 99, 4.2, 6, OUTLINE); p.rect(left, 99, 3, 6, wood[2]); });
        const isSupper = isHelpedBy(s, 'ghostship-wife');
        [[12, 2], [28, 4], [44, 7]].forEach(([left, i], n) => {
          const fetch = shareOf(t, 0.9 + n * 0.25, 0.8); // the ghost flies to the pier
          const carry = isTaken ? smooth(shareOf(since, 0.1 + n * 0.25, 1.3)) : 0;
          const bob = Math.sin(t * 3 + n) * 1.5;
          const isUp = carry > 0;
          const manX = mix(left, x - 18 + n * 15, carry);
          const manY = mix(95, y - 24, carry) - arch(carry) * 14;
          const lifted = s.isHelped ? arch(shareOf(t, 1.7, 1)) * 6 : 0;
          if (carry < 1 || leaves < 1) person(p, FOLK[i], manX, manY - lifted, { shadow: false, mouthOpen: t > 1 && !(s.isHelped && since > 0.8), smiling: s.isHelped && since > 0.8, legs: isUp || lifted ? 'stride' : 'stand' });
          const away = s.isHelped ? shareOf(since, 0.5 + n * 0.1, 1.1) : 0;
          const [ghostX, ghostY] = [mix(mix(x, left + 4, slowDown(fetch)), isSupper ? 62 + n * 14 : 190, smooth(away)), mix(mix(y - 34, 66, slowDown(fetch)), isSupper ? 84 - n * 5 : 40, smooth(away))];
          p.faded(0.85, () => putThing(p, n === 1 ? 'ghostCaptain' : 'ghost', isUp ? manX + 3 : ghostX, (isUp ? manY - 18 : ghostY) + bob, s.isHelped && !isSupper && away > 0));
        });
        if (!s.isHelped) return;
        if (isSupper && since > 0.1) {
          p.glow(47, 86, 24, 0.35);
          flame(p, 47, 95, 8, 13, t);
          putThing(p, 'supper', 57, 95);
          if (since > 1.4) hearts(p, 56, 70, t, 3);
        }
        if (since > 0) helperComes(p, s, since, { from: -14, to: isSupper ? 31 : 56, at: 0, y: 97, seconds: 0.7 });
      },
    },
    mould: {
      sounds: (s) => [[0.2, 'bubble', 0.45, -6], [0.7, 'bubble', 0.45, -3], [1.2, 'crunch', 0.4], [1.6, 'bubble', 0.4, -8], ...(s.isHelped ? [[2.1, 'whoosh', 0.55], [2.7, 'sneeze', 0.45, -4], [3.4, 'step1', 0.35]] : s.spoiler ? [[2.1, 'bubble', 0.55, -10], [2.7, 'giggle', 0.35, -9], [3.3, 'heart', 0.4], [3.8, 'crunch', 0.5, -5]] : [[2.1, 'crunch', 0.45, -2], [2.6, 'bubble', 0.5, -9], [3.1, 'crunch', 0.45, -4], [3.6, 'sneeze', 0.3, -6]])],
      still: 2.4,
      draw(p, t, s) {
        place(p, 'store');
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0;
        const isPet = Boolean(s.spoiler) && since > 0;
        const grown = mix(6, 17, smooth(shareOf(t, 0, TURN))) + (isCalm ? -9 * smooth(shareOf(since, 0.3, 0.8)) : isPet ? 14 * smooth(shareOf(since, 0, 1.2)) : 8 * smooth(shareOf(since, 0, 2)));
        const walksOff = isCalm ? shareOf(since, 1.3, 2.4) : 0;
        const x = 96 - walksOff * 120;
        [[14, 26], [38, 26], [66, 26], [24, 48], [58, 48], [84, 48]].forEach(([left, y], i) => { // it creeps up to the shelves
          const high = isCalm ? 1 - shareOf(since, 0.2, 0.6) : shareOf(t, 0.5 + i * 0.35, 0.8);
          if (high <= 0) return;
          disc(p, left + 6, y - 1, 9 * high, 4 * high, OUTLINE);
          disc(p, left + 6, y - 1, 8 * high, 3.2 * high, leaf[2]);
          disc(p, left + 4, y - 2, 4 * high, 1.4 * high, leaf[3]);
        });
        const [mouthX, mouthY] = [x, 100 - grown * 0.6];
        if (!isCalm) for (let i = 0; i < 4; i += 1) { // one loaf after the other hops into its mouth
          const way = (t * 0.6 + i / 4) % 1;
          const from = i % 2 ? -10 : 176;
          p.faded(way > 0.92 ? 0 : 1, () => putThing(p, 'bread', mix(from, mouthX, way), mix(96, mouthY + 3, way) - Math.abs(Math.sin(way * 12)) * 10));
        }
        drawShadow(p, x, 101, grown * 1.4, 0.35);
        mould(p, x, 101 - (walksOff ? Math.abs(Math.sin(t * 8)) * 3 : 0), grown, t, { eyes: isCalm ? 2 : isPet ? 5 : 2 + Math.floor(shareOf(t, 0.8, 3) * 3.9), chews: !isCalm && !(isPet && Math.sin(t) > 0), scarf: isCalm && since > 0.9, smiles: isPet });
        if (isPet) {
          person(p, s.spoiler, x - grown * 1.5 - 8, 101, { lift: Math.max(0, Math.sin(t * 6)) * 2, smiling: true });
          hearts(p, x - grown, 52, t, 3);
          p.rect(x - 6, 101 - grown * 2.15, 5, 4, red[3]); // it wears a bow
          p.rect(x + 1, 101 - grown * 2.15, 5, 4, red[3]);
          p.rect(x - 1.4, 101 - grown * 2.1, 3, 3, red[1]);
        }
        if (!isCalm) return;
        for (let i = 0; i < 9; i += 1) p.rect(168 - ((noiseAt(i, 1) * 190 + t * 150) % 200), 24 + i * 8, 16, 0.7, 'rgba(222, 222, 236, .5)'); // fresh air
        helperComes(p, s, since, { from: 184, to: 140, at: 0, y: 99, seconds: 0.7 });
      },
    },
    leaves: {
      sounds: (s) => [[0.1, 'bell', 0.3, -5], [0.5, 'chest', 0.4], [0.9, 'coin2', 0.35, 4], [1.4, 'coin2', 0.35, 6], [1.8, 'whoosh', 0.25, 3], ...(s.isHelped ? [[2.4, 'crunch', 0.45, 3], [2.9, 'coin1', 0.4], [3.3, 'crunch', 0.45, 5], [3.8, 'coinfinal', 0.3]] : [[2.3, 'scroll', 0.3, 3], [2.8, 'gasp', 0.35], [3.3, 'scroll', 0.3], [3.8, 'giggle', 0.2, 6]])],
      still: 2.2,
      draw(p, t, s) {
        place(p, 'treasury');
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0;
        const chest = cached('bigChest', () => {
          const layer = new PixelLayer(52, 40);
          layer.outlined((part) => {
            part.shape([[5, 2], [47, 2], [50, 14], [2, 14]], wood, 0.05);
            part.rect(2, 13, 48, 3, gold[2]);
            part.rect(4, 16, 44, 6, black[0]);
            part.rect(3, 22, 46, 16, wood[2]);
            [3, 24, 46].forEach((x) => part.rect(x, 22, 3, 16, gold[2]));
            part.rect(3, 22, 46, 2, wood[4]);
            part.rect(22, 24, 7, 7, gold[3]);
          });
          layer.rect(25, 26, 2, 3, OUTLINE);
          return layer;
        });
        const left = s.isHelped ? 1 : 1 - 0.75 * shareOf(t, 0.6, 3);
        put(p, chest, 84, 90);
        p.glow(84, 68, 22, 0.24);
        for (let i = 0; i < 34 * left; i += 1) coin(p, 65 + (i % 12) * 3.4 + (i > 11 ? 1.6 : 0), 72 - Math.floor(i / 12) * 2 - (i % 3));
        const lying = isCalm ? 20 : Math.min(70, Math.floor(t * 17));
        for (let i = 0; i < lying; i += 1) putThing(p, i % 3 ? 'leafBrown' : 'leafGold', (noiseAt(i, 3) * 168) || 4, 92 + noiseAt(i, 4) * 11 - (i % 7 === 0 ? 1 : 0));
        // They jump out as gold, and in the air they remember what they are.
        for (let i = 0; i < (isCalm ? 5 : 16); i += 1) {
          const way = (t * 0.42 + i / 16) % 1;
          const side = noiseAt(i, 6) * 2 - 1;
          const up = Math.min(1, way / 0.34);
          const x = 84 + side * (16 * up + Math.max(0, way - 0.34) * 78) + (way > 0.34 ? Math.sin(way * 17 + i) * 6 : 0);
          const y = way < 0.34 ? mix(70, 18 + noiseAt(i, 7) * 14, slowDown(up)) : mix(18 + noiseAt(i, 7) * 14, 98, (way - 0.34) / 0.66);
          if (way < 0.3) coin(p, x, y);
          else putThing(p, way < 0.42 ? 'leafGold' : 'leafBrown', x, y, Math.sin(way * 20 + i) > 0);
        }
        if (isCalm) {
          const x = helperComes(p, s, since, { from: 184, to: 118, at: 0, y: 98, seconds: 0.8 });
          const bite = (since * 1.4) % 1;
          if (since > 0.9) {
            coin(p, x - 5, 82 - arch(bite) * 3);
            sparks(p, 84, 68, t, 18, 9);
          }
        } else {
          const sweep = Math.sin(t * 6);
          person(p, guardLook(), 34 + sweep * 3, 101, { mouthOpen: t > 1.2, headDrop: 1 });
          p.rect(44 + sweep * 6, 84, 1.6, 16, wood[3]);
          p.rect(41 + sweep * 7, 98, 8, 4, gold[2]);
          for (let k = 0; k < 3; k += 1) p.rect(52 + sweep * 6 + k * 3, 98 - ((t * 9 + k) % 5), 1.6, 1.4, brown[3]);
          putThing(p, 'snail', 120 + (t * 2.4) % 60, 102);
        }
      },
    },
    moths: {
      sounds: (s) => [[0.2, 'scroll', 0.25, 9], [0.6, 'scroll', 0.25, 11], [1, 'crunch', 0.25, 9], [1.5, 'crunch', 0.25, 11], ...(s.isHelped ? [[2, 'flame', 0.45], [2.6, 'whoosh', 0.35, 6], [3.2, 'scroll', 0.3, 8], [3.8, 'hush', 0.35]] : [[2, 'crunch', 0.28, 8], [2.4, 'crunch', 0.28, 12], [2.9, 'gasp', 0.4], [3.3, 'coin2', 0.25, 9], [3.8, 'pillow', 0.35, 5]])],
      still: 2.2,
      draw(p, t, s) {
        place(p, 'wardrobe');
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0;
        const eaten = s.isHelped ? 0.25 * shareOf(t, 0.4, 1.4) : shareOf(t, 0.4, 3.2);
        COATS.forEach(([ramp, x], n) => {
          const swing = Math.sin(t * 3 + n) * 0.8;
          p.rect(x - 0.5, 24, 1.4, 4, stone[4]);
          for (let row = 0; row < 34; row += 1) {
            const half = 4 + Math.min(1.6, row / 14);
            const [left, y] = [x - half + (swing * row) / 34, 27 + row];
            p.rect(left - 0.6, y, half * 2 + 1.2, 1, OUTLINE);
            for (let dot = 0; dot < half * 2; dot += 1) {
              if (noiseAt(Math.floor((dot + n * 9) / 2), Math.floor(row / 2) + n) < eaten * (n === 0 ? 1.05 : 0.8)) continue;
              p.rect(left + dot, y, 1.1, 1.1, row < 3 || (n === 0 && row > 30) ? white[3] : ramp[dot < 2 ? 3 : dot > half * 2 - 3 ? 1 : 2]);
            }
          }
          [34, 41, 48].forEach((y) => p.rect(x - 0.6, y, 1.6, 1.6, gold[4])); // the buttons stay
        });
        for (let i = 0; i < 46; i += 1) {
          const angle = t * (1.5 + noiseAt(i, 2)) + i * 2.4;
          const round = 8 + noiseAt(i, 3) * 38;
          let [x, y] = [84 + Math.cos(angle) * round * 1.5, 44 + Math.sin(angle * 1.3) * round * 0.75];
          if (isCalm) { // all of them want to be where the light is
            const follow = smooth(shareOf(since, 0.3 + noiseAt(i, 5) * 0.5, 0.7));
            const lampX = mix(-14, 186, since / 3.6);
            [x, y] = [mix(x, lampX - noiseAt(i, 6) * 34 + Math.sin(angle * 2) * 5, follow), mix(y, 78 + Math.sin(angle * 3) * 12, follow)];
          }
          moth(p, x, y, t, i);
        }
        if (isCalm) {
          const x = mix(-14, 186, since / 3.6);
          if (since < 4) {
            person(p, helperOf(s), x, 100, { walks: true, smiling: true });
            lantern(p, x + 11, 76, t, 22);
          }
          return;
        }
        person(p, guardLook(), 146, 101, { flipped: true, mouthOpen: true, lift: Math.max(0, Math.sin(t * 7)) * 2 });
        if (t > 1.6) putThing(p, 'fatMoth', 20 + (t - 1.6) * 7, 102 - Math.abs(Math.sin(t * 6)) * 0.8);
      },
    },
    lovewell: {
      sounds: (s) => [[0.2, 'bubble', 0.4, 5], [0.6, 'heart', 0.4], [1.1, 'lute', 0.4], [1.6, 'heart', 0.4, 3], ...(s.isHelped ? [[2.2, 'splash', 0.4], [2.8, 'gasp', 0.35, 3], [3.3, 'sneeze', 0.3], [3.8, 'laughter', 0.3]] : [[2.4, 'lute', 0.4, 2], [2.9, 'heart', 0.4, 5], [3.4, 'laughter', 0.3, 3]])],
      still: 1.8,
      draw(p, t, s) {
        place(p, 'square', (i) => i % 3 === 0);
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0.9;
        const isLemon = isHelpedBy(s, 'lovewell-lemon');
        const well = cached('loveWell', () => {
          const layer = new PixelLayer(38, 42);
          layer.outlined((part) => {
            part.shape([[18, 0], [19, 0], [36, 12], [1, 12]], red, 0.06);
            [6, 29].forEach((x) => part.rect(x, 12, 3, 16, wood[3]));
            part.rect(6, 15, 26, 2, wood[2]);
            wall(part, 3, 27, 32, 13);
            part.rect(2, 25, 34, 3, stone[4]);
          });
          return layer;
        });
        const glowColor = isCalm ? (isLemon ? '255, 230, 90' : '147, 216, 246') : '243, 130, 190';
        p.glow(84, 72, 26 + Math.sin(t * 4) * 2, 0.3, glowColor);
        put(p, well, 84, 92);
        p.rect(70, 74, 28, 3, isCalm ? (isLemon ? gold[3] : blue[3]) : pink[3]);
        for (let i = 0; i < 7; i += 1) {
          const age = (t * 0.7 + i / 7) % 1;
          p.faded(1 - age, () => p.rect(72 + ((i * 11) % 24), 74 - age * 16, 2, 2, isCalm ? (isLemon ? gold[4] : blue[4]) : pink[4]));
        }
        LOVERS.forEach(([x, one, other], n) => {
          const apart = isCalm ? smooth(shareOf(since, 0.9 + n * 0.12, 0.5)) * 5 : 0;
          const sway = isCalm ? 0 : Math.sin(t * 4 + n) * 1.6;
          const y = 96 + (n % 2) * 4;
          person(p, FOLK[one], x - 6 - apart + sway, y, { flipped: apart > 2, smiling: !isCalm, headTurned: false, mouthOpen: isCalm && since < 2 });
          person(p, FOLK[other], x + 6 + apart + sway, y, { flipped: apart <= 2, smiling: !isCalm, mouthOpen: isCalm && since < 2 });
          if (!isCalm) hearts(p, x, 66 + (n % 2) * 4, t + n * 0.3, 2);
        });
        if (!isCalm) { // the guard and his spear
          person(p, guardLook(), 104 + Math.sin(t * 4), 101, { flipped: true, smiling: true, eyesClosed: true });
          hearts(p, 104, 72, t + 0.6, 3, 6);
        }
        if (!s.isHelped || since <= 0) return;
        helperComes(p, s, since, { from: -14, to: 82, at: 0, y: 103, seconds: 0.7 });
        if (isLemon) for (let i = 0; i < 9; i += 1) {
          const way = shareOf(since, 0.4 + i * 0.09, 0.5);
          if (way > 0 && way < 1) putThing(p, 'lemon', mix(94, 84, way) + (i % 3 - 1) * 5, mix(88, 76, way) - arch(way) * 34);
        }
      },
    },
    nightmarket: {
      sounds: (s) => [[0.2, 'lute', 0.3, -5], [0.7, 'coin1', 0.35], [1.2, 'scroll', 0.3], [1.6, 'coin1', 0.35, 3], ...(s.isHelped ? [[2.2, 'scroll', 0.4, 2], [2.8, 'gasp', 0.35], [3.3, 'step1', 0.35], [3.8, 'cheer', 0.3]] : [[2, 'whoosh', 0.3], [2.3, 'coin1', 0.35, 1], [2.6, 'bang', 0.35, -3], [3.2, 'giggle', 0.3, -5], [3.7, 'coin2', 0.3]])],
      still: 1.5,
      draw(p, t, s) {
        place(p, 'square');
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0;
        STALLS.forEach(([x, ramp], i) => {
          const isShut = isCalm && since > 0.9 + i * 0.35;
          if (!isShut) person(p, HOODED, x, 78, { shadow: false, lift: Math.max(0, Math.sin(t * 4 + i)) * 1.4 });
          put(p, cached(`stall${i}`, () => drawStall(ramp)), x, 88);
          if (isShut) p.rect(x - 14, 63, 28, 12, ramp[0]);
          else {
            p.glow(x - 13, 60, 10 + Math.sin(t * 6 + i), 0.36, '150, 255, 150');
            p.rect(x - 14.6, 57, 4, 5, OUTLINE);
            p.rect(x - 14, 57.6, 2.8, 3.8, leaf[4]);
          }
        });
        // Each of them brings something that he needs tomorrow, and goes away with a coin.
        [['bed', 24, 2, 0], ['doorLeaf', 66, 3, 0.35], ['pot', 122, 6, 0.7]].forEach(([name, x, i, late]) => {
          const from = x - 34;
          if (isCalm) {
            const home = Math.max(0, since - 0.8 - late * 0.5) * 32;
            const left = x + 4 - home;
            person(p, FOLK[i], left, 99, { walks: home > 0, flipped: home > 0, smiling: home > 0, mouthOpen: home === 0 });
            putThing(p, name, left + (home ? 0 : 2), 99 - 25 - (home ? Math.abs(Math.sin(left / 5)) : 0));
            return;
          }
          const way = shareOf(t, late, 0.9);
          const left = mix(from, x + 4, way);
          const isSold = t > late + 1.3;
          person(p, FOLK[i], left, 99, { walks: way < 1, smiling: isSold, lift: isSold ? Math.max(0, Math.sin(t * 6)) * 1.5 : 0 });
          if (!isSold) putThing(p, name, left, 99 - 25);
          else {
            const over = shareOf(t, late + 1.3, 0.5);
            if (over < 1) putThing(p, name, mix(left, x, over), mix(74, 74, over) - arch(over) * 10);
            else p.within(0, 0, SIZE.width, 76, () => putThing(p, name, x + 6, 77));
            coin(p, left + 8, 84 - arch(over) * 12);
          }
        });
        // And one sells the ladder that he stands on.
        const sold = !s.isHelped ? shareOf(t, 2, 0.5) : 0;
        const ladderX = 152 + sold * 40;
        [0, 8].forEach((dx) => { p.rect(ladderX - 4.6 + dx, 46, 2.6, 53, OUTLINE); p.rect(ladderX - 4 + dx, 46.4, 1.4, 52, wood[4]); });
        for (let y = 50; y < 97; y += 6) p.rect(ladderX - 3, y, 8, 1.6, wood[3]);
        const fall = sold > 0 ? shareOf(t, 2.35, 0.3) ** 2 : 0;
        person(p, FOLK[4], 152, mix(66, 99, fall), { shadow: fall === 1, flipped: true, mouthOpen: sold > 0, legs: sold > 0 && fall < 1 ? 'stride' : 'stand', headDrop: fall === 1 ? 2 : 0 });
        if (fall === 1) sparks(p, 152, 74, t, 7, 4);
        if (isCalm) helperComes(p, s, since, { from: 184, to: 96, at: 0, y: 101, seconds: 0.8 });
      },
    },
    thirteen: {
      sounds: (s) => [[0.1, 'bell', 0.45], [0.6, 'bell', 0.45], [1.1, 'bell', 0.45], [1.6, 'bell', 0.5, 2], ...(s.isHelped ? [[2.2, 'hammer', 0.4], [2.7, 'gears', 0.4], [3.2, 'coin2', 0.35, -4], [3.7, 'bell', 0.4, -3]] : [[1.9, 'gasp', 0.35], [2.3, 'gears', 0.45, 5], [2.8, 'cluck', 0.35], [3.2, 'bell', 0.4, 4], [3.7, 'rooster', 0.35]])],
      still: 1.8,
      draw(p, t, s) {
        const since = t - TURN;
        const isCalm = s.isHelped && since > 0.8;
        place(p, 'clockTower', (i) => (isCalm ? false : Math.sin(t * 5 + i * 2.7) > 0));
        // Moon and sun do not know whose turn it is.
        const speed = isCalm ? 0 : 1.5;
        const turn = isCalm ? 0.75 : t * speed;
        [0, Math.PI].forEach((half, i) => {
          const angle = isCalm ? -2.3 + half : -2.5 + turn + half;
          const [x, y] = [84 + Math.cos(angle) * 68, 62 + Math.sin(angle) * 50];
          if (y > 34 || Math.abs(x - 84) < 34) return; // behind the hill, or behind the tower
          if (i) {
            p.glow(x, y, 15, 0.4);
            disc(p, x, y, 7, 7, gold[3]);
            disc(p, x - 1, y - 1, 5, 5, gold[4]);
          } else {
            disc(p, x, y, 7, 7, white[3]);
            p.rect(x - 3, y - 3, 2, 2, white[1]);
            p.rect(x + 1, y + 1, 3, 2, white[1]);
          }
        });
        const strikes = !isCalm && (t % 0.5) < 0.18;
        const [clockX, clockY] = [84 + (strikes ? Math.sin(t * 60) * 0.8 : 0), 38];
        disc(p, clockX, clockY, 19, 19, OUTLINE);
        disc(p, clockX, clockY, 18, 18, gold[2]);
        disc(p, clockX, clockY, 15.6, 15.6, plaster[4]);
        for (let i = 0; i < 13; i += 1) { // one too many
          const angle = (i / 13) * Math.PI * 2 - Math.PI / 2;
          p.rect(clockX + Math.cos(angle) * 13 - 0.8, clockY + Math.sin(angle) * 13 - 0.8, 1.8, 1.8, i === 0 ? red[2] : OUTLINE);
        }
        const hand = (angle, length, color, thick) => { for (let k = 0; k < length; k += 0.6) p.rect(clockX + Math.cos(angle) * k - thick / 2, clockY + Math.sin(angle) * k - thick / 2, thick, thick, color); };
        const spin = isCalm ? 0 : t * 9;
        hand(-Math.PI / 2 + (isCalm ? Math.max(0, 0.6 - (since - 0.8)) * 4 : spin), 11, OUTLINE, 1.6);
        hand(-Math.PI / 2 - (isCalm ? 0 : spin * 0.6), 7.5, red[2], 2);
        if (strikes) [[62, 24], [106, 24], [60, 44], [108, 44]].forEach(([x, y], i) => p.rect(x + (i % 2 ? 1 : -4), y, 4, 1, gold[4]));
        // Half of the town has breakfast, and the other half goes to bed.
        [[14, 3], [34, 0], [126, 6], [148, 2]].forEach(([x, i], n) => {
          const isLost = !isCalm;
          const left = x + (isLost ? Math.sin(t * 1.6 + n * 2) * 7 : 0);
          person(p, FOLK[i], left, 97 + (n % 2) * 4, { walks: isLost, flipped: Math.cos(t * 1.6 + n * 2) < 0, headTurned: isLost && Math.sin(t * 4 + n) > 0.3, mouthOpen: isLost && n % 2 === 0, eyesClosed: isLost && n === 1, smiling: isCalm });
          if (n === 0) putThing(p, 'lantern', left + 9, 88);
          if (n === 2) putThing(p, 'bread', left + 1, 76);
          if (n === 1 && isLost) sleeps(p, left + 5, 76, t);
        });
        if (!s.isHelped || since <= 0) return;
        const climb = slowDown(shareOf(since, 0, 0.7));
        [0, 8].forEach((dx) => { p.rect(99.4 + dx, 40, 2.6, 58, OUTLINE); p.rect(100 + dx, 40.4, 1.4, 57, wood[4]); });
        for (let y = 44; y < 97; y += 6) p.rect(101, y, 8, 1.6, wood[3]);
        person(p, helperOf(s), 105, mix(100, 58, climb), { shadow: false, flipped: true, smiling: isCalm, lift: Math.max(0, Math.sin(t * 9)) * (climb < 1 ? 1.5 : 0.6) });
        const drop = shareOf(since, 0.8, 0.6);
        if (drop > 0) p.turned(thing('cogWheel'), mix(94, 118, drop), mix(44, 98, drop ** 2) - arch(drop) * 8, drop * 7);
        if (drop === 1) putThing(p, 'rat', 128 + Math.max(0, since - 1.6) * 16, 101);
      },
    },
    polite: {
      sounds: (s) => [[0.2, 'tiptoe', 0.4], [0.7, 'gavel', 0.3], [1, 'gavel', 0.3], [1.5, 'hush', 0.3], ...(s.isHelped ? [[2.2, 'panel', 0.4], [2.9, 'grumble', 0.25, 5], [3.5, 'tiptoe', 0.35], [4, 'cheer', 0.25]] : [[2, 'chest', 0.4], [2.6, 'coin1', 0.35], [3.1, 'scroll', 0.35], [3.6, 'coin2', 0.35], [4, 'tiptoe', 0.35, -2]])],
      still: 1.6,
      draw(p, t, s) {
        const since = t - TURN;
        const isIn = !s.isHelped && since > 0;
        place(p, 'castle', () => true);
        openGate(p, isIn ? smooth(shareOf(since, 0, 0.4)) : 0);
        const goes = s.isHelped ? Math.max(0, since - 1.3) * 34 : 0;
        [0, 1, 2, 3, 4].forEach((i) => {
          const home = 100 - i * 18;
          const arrive = slowDown(shareOf(t, i * 0.08, 1.1));
          let x = mix(home - 90, home, arrive) - goes;
          let walks = arrive < 1 || goes > 0;
          let isFlipped = goes > 0;
          let isFull = false;
          if (isIn) { // one after the other goes in, and comes out with a full sack
            const inside = shareOf(since, 0.3 + i * 0.22, 0.5 + i * 0.12);
            const out = since - (1.5 + i * 0.3);
            isFull = out > 0;
            isFlipped = isFull;
            x = isFull ? 116 - out * 38 : mix(home, 118, inside);
            walks = isFull || (inside > 0 && inside < 1);
            if (!isFull && inside === 1) return;
          }
          const bows = !walks && Math.sin(t * 3.4 - i * 0.9) > 0.35;
          const y = roadAt(x);
          if (isFull) putThing(p, 'sack', x + 7, y - 7 - Math.abs(Math.sin(x / 3)));
          person(p, POLITE, x, y, { walks, flipped: isFlipped, headDrop: bows ? 3 : 0, sink: bows ? 1 : 0, smiling: !walks });
          if (!isFull) putThing(p, i % 2 ? 'sackThin' : 'bouquet', x + (isFlipped ? -8 : 8), y - 6 + (bows ? 2 : 0));
        });
        if (!s.isHelped) {
          person(p, guardLook(), 133, 97, { flipped: true, smiling: t > 1, headDrop: Math.sin(t * 3.4) > 0.35 ? 3 : 0 });
          if (since > 2.4) { // the paper with their thanks
            p.rect(95.4, 89.4, 8.2, 7.2, OUTLINE);
            p.rect(96, 90, 7, 6, plaster[4]);
            [91.4, 93.4].forEach((y) => p.rect(97, y, 5, 0.8, black[2]));
          }
          return;
        }
        person(p, guardLook(), 133, 97, { flipped: true, headTurned: Math.sin(t * 2) > 0.7 });
        if (since > 0) helperComes(p, s, since, { from: 184, to: 117, at: 0, y: 98, seconds: 0.8 });
      },
    },
  });

  // ================================================================ the good ones and the strange ones
  const STONE = (more) => ({ skin: 'stone', hair: 'stone', top: 'stone', legs: 'stone', ...more });
  const STATUES = [STONE({ beard: 'stone', hat: 'nightLaurel' }), STONE({ skirt: true, hat: 'nightLaurel' }), STONE({ hat: 'nightLaurel' })];
  HATS.nightLaurel = (brush) => { brush(1, 0, 10, 2, stone[4]); [2, 5, 8].forEach((x) => brush(x, -1, 2, 1, stone[4])); };
  const SHY = { hair: 'grey', top: 'brown', skirt: true, hat: 'nightCollar' };
  HATS.nightCollar = (brush) => { // a wide hat, and a coat that goes up to the nose
    brush(-2, 2, 16, 2, brown[1]);
    brush(1, -2, 10, 4, brown[2]);
    brush(1, 1, 10, 1, black[1]);
    brush(0, 7, 12, 5, brown[2]);
    brush(0, 7, 12, 1, brown[3]);
  };
  const CLOWNS = [
    { hair: 'orange', style: 'curly', top: 'gold', legs: 'red', skin: 'white', hat: 'nightRedNose' }, { hair: 'green', top: 'purple', legs: 'orange', skin: 'white', hat: 'nightRedNose' },
    { hair: 'blue', top: 'red', legs: 'blue', skin: 'white', hat: 'nightRedNose' },
  ];
  HATS.nightRedNose = (brush, look) => {
    [[-2, 2], [10, 2]].forEach(([x, y]) => brush(x, y, 4, 5, PALETTE[look.hair][3]));
    brush(3, -4, 6, 4, PALETTE[look.top][3]);
    brush(5, -6, 2, 2, gold[4]);
    brush(9, 6, 3, 2, red[3]);
  };
  const CARRIER = { hair: 'brown', top: 'blue', legs: 'black', hat: 'nightKerchief' };
  HATS.nightKerchief = (brush) => {
    brush(1, -1, 10, 3, black[2]);
    brush(-2, 1, 4, 2, black[2]);
    brush(3, 7, 8, 4, red[2]);
    brush(4, 7, 5, 1, red[3]);
  };

  function stork(p, x, y, t, { flipped = false, walks = false } = {}) {
    const side = flipped ? -1 : 1;
    const layer = cached(`stork${flipped}`, () => {
      const drawing = NIGHT_KIT.inkDrawing(['..................www.....', '.................wwkwrrrrr', '.................wwwwRRR..', '................www.......', '...............www........', 'x.............www.........', 'xx..wwwwwwwwwwwww.........', '.xxxwwwwwwwwwwwww.........', '..xxxwwwwwwwwwww..........', '....xwWWWWWWWWw...........']);
      return flipped ? mirrored(drawing) : drawing;
    });
    if (walks) [[-4, 0], [0, 1]].forEach(([dx, n]) => p.rect(x + dx * side, y + 2, 1.4, 17 - Math.max(0, Math.sin(t * 3 + n * 3)) * 4, red[3]));
    else p.rect(x - side * 14 - 6, y + 1, 12, 1.4, red[3]); // the legs hang behind
    p.stamp(layer, x - 14, y - 8);
    if (walks) return;
    const beat = Math.sin(t * 9);
    for (let pass = 0; pass < 2; pass += 1) { // the wing, from the shoulder to the black tip
      for (let i = 0; i < 12; i += 1) {
        const [left, top] = [x + side * (3 - i * 1.1) - 1.5, y - 2 - beat * i * 1.35];
        const long = 6.5 - Math.abs(i - 4) * 0.45;
        if (pass === 0) p.rect(left - 0.8, top - 0.8, 4.6, long + 1.6, OUTLINE);
        else p.rect(left, top, 3, long, i > 7 ? black[2] : i % 2 ? white[2] : '#ffffff');
      }
    }
  }
  function basketOfBabies(p, x, y, t, heads = 4) {
    for (let i = 0; i < heads; i += 1) putThing(p, 'babyHead', x - 6.5 + i * 4.3, y - 4 - Math.max(0, Math.sin(t * 6 + i * 1.8)) * 2);
    putThing(p, 'babyBasket', x, y);
  }

  // The moon as a guest: round, with cheeks. "light" goes from 0 to 1.
  function moonFace(p, x, y, t, { light = 1, mouth = 'smile', isCross = false, size = 15 } = {}) {
    const k = size / 15;
    if (light > 0.2) p.glow(x, y, (size + 13) * light, 0.3 * light, '255, 245, 200');
    disc(p, x, y, size + 1, size + 1, OUTLINE);
    disc(p, x, y, size, size, '#b9a95f');
    p.faded(light, () => {
      disc(p, x, y, size, size, '#f3e6a6');
      disc(p, x - 1.6 * k, y - 1.6 * k, size * 0.8, size * 0.8, '#fff8d6');
      [[-8, -8, 3], [7, -9, 2], [9, 5, 2.4]].forEach(([dx, dy, r]) => disc(p, x + dx * k, y + dy * k, r * k, r * k * 0.8, '#e2d28c'));
    });
    const isBlinking = Math.sin(t * 1.9) > 0.96;
    [-1, 1].forEach((side) => {
      const left = x + side * 5 * k;
      p.rect(left - 1.2 * k, y - 3 * k, 2.6 * k, (isBlinking ? 1 : 4) * k, OUTLINE);
      if (!isBlinking) p.rect(left - 0.8 * k, y - 2.8 * k, k, k, '#ffffff');
      if (isCross) [0, 1, 2, 3].forEach((i) => p.rect(left + side * (2.4 - i * 1.4) * k - 0.8 * k, y - (7 - i * 0.9) * k, 1.8 * k, 1.6 * k, OUTLINE));
      p.rect(left + side * 3.5 * k - 1.6 * k, y + 3 * k, 3.4 * k, 1.8 * k, pink[3]);
    });
    if (mouth === 'round') disc(p, x, y + 6 * k, 2.6 * k, 2.6 * k, red[0]);
    else p.rect(x - 3 * k, y + 6 * k, 6 * k, 1.4 * k, OUTLINE);
    if (mouth === 'smile') [-4, 3].forEach((dx) => p.rect(x + dx * k, y + 4.8 * k, 1.2 * k, 1.6 * k, OUTLINE));
  }

  const HIDE = ['#3b3654', '#5a5478', '#7c769b', '#9e99b8', '#c1bdd3'];
  function drawElephant() {
    const layer = new PixelLayer(66, 46);
    layer.outlined((part) => {
      part.rect(2, 16, 2, 13, HIDE[1]);
      [14, 38].forEach((x) => part.rect(x, 32, 8, 12, HIDE[1]));
      part.blob(26, 22, 23, 18, HIDE, -0.06);
      [8, 31].forEach((x) => { part.rect(x, 32, 9, 13, HIDE[2]); part.rect(x, 43, 9, 2, HIDE[4]); });
      part.blob(48, 18, 12, 12, HIDE, 0.02);
      part.map(['rrrrrrrrrrrrrr', 'rryrryrryrryrr', 'rrrrrrrrrrrrrr', 'rryrryrryrryrr', 'yryryryryryryr'], { r: red[2], y: gold[3] }, 17, 4);
    });
    layer.outlined((part) => part.blob(41, 18, 7, 11, [HIDE[0], HIDE[1], HIDE[1], HIDE[2], HIDE[3]]));
    layer.blob(42, 19, 4, 7, [pink[1], pink[1], pink[2]]);
    return layer;
  }
  function elephant(p, x, y, t, { isAsleep = false, trunkUp = 0, walks = false, flipped = false } = {}) {
    const side = flipped ? -1 : 1;
    const layer = flipped ? cached('elephantLeft', () => mirrored(cached('elephant', drawElephant))) : cached('elephant', drawElephant);
    const breath = isAsleep ? Math.sin(t * 2) * 1.2 : 0;
    const high = isAsleep ? 38 : 46;
    drawShadow(p, x, y, 27, 0.35);
    squashed(p, layer, x, y + (walks ? -Math.abs(Math.sin(x / 5)) * 1.4 : 0), 66, high + breath);
    const top = y - high * 0.6 - breath;
    p.rect(x + side * 21 - 1, top - 2, 3, isAsleep || Math.sin(t * 2) > 0.95 ? 1 : 3, OUTLINE);
    const trunk = Array.from({ length: 13 }, (nothing, i) => {
      const share = i / 12;
      const bend = isAsleep ? share * share * 9 : share * 4 + trunkUp * arch(share) * 6 + Math.sin(share * 3 + t * 2);
      const reach = isAsleep ? Math.min(y - top - 5, share * 26) : share * 25 * (1 - trunkUp) - trunkUp * (share * 14 - arch(share) * 9);
      return [x + side * (26 + bend + trunkUp * share * 5), top + 3 + reach, 4 - share * 1.8];
    });
    [[0.9, OUTLINE], [0, HIDE[2]]].forEach(([more, color]) => trunk.forEach(([left, down, size], i) => { if (more === 0 || i > 1) disc(p, left, down, size + more, size + more, color); }));
    trunk.slice(2).forEach(([left, down, size], i) => { if (i % 3 === 0) p.rect(left - size * 0.7, down, size * 1.4, 0.8, HIDE[1]); });
    [[-0.6, OUTLINE], [0, '#ffffff']].forEach(([more, color]) => p.rect(x + side * 25 - (flipped ? 6 : 0) + more, top + 8 + more, 6 - more * 2, 2.2 - more * 2, color)); // the tooth
  }

  const owl = (p, x, y, t, i, sings) => putThing(p, sings && Math.sin(t * 5 + i * 1.3) > 0 ? 'owlSings' : 'owlOpen', x, y - (sings ? Math.max(0, Math.sin(t * 5 + i * 1.3)) * 1.4 : 0));

  Object.assign(SCENES, {
    storks: {
      sounds: [[0.1, 'whoosh', 0.35, 2], [0.7, 'whoosh', 0.35, 3], [1.3, 'whoosh', 0.3, 1], [1.7, 'giggle', 0.35, 8], [2.3, 'giggle', 0.3, 11]],
      soundsAfter: (s) => (s.answer ? [[0.1, 'chest', 0.4], [0.6, 'giggle', 0.4, 9], [1, 'tiptoe', 0.35, 6], [1.5, s.isGood ? 'heart' : 'crunch', 0.4]] : [[0.1, 'whoosh', 0.4, 2], [0.7, 'whoosh', 0.35, 3], [1.1, s.isGood ? 'shimmer' : 'giggle', 0.4]]),
      draw(p, t, s) {
        const isIn = s.answer === true;
        place(p, 'castle', () => true);
        openGate(p, isIn ? shareOf(s.since, 0, 0.4) : 0);
        const down = smooth(shareOf(t, 0, 1.7));
        const isGone = s.answer === false;
        const up = isGone ? smooth(shareOf(s.since, 0.1, 1.6)) : 0;
        const isLanded = down === 1 && up === 0;
        const x = mix(-24, 62, down) - up * 40 + (isGone ? up * up * -50 : 0);
        const y = mix(16, isLanded ? 80 : 70, down) - up * 66;
        stork(p, x, y + (isLanded ? 0 : Math.sin(t * 9) * 1.6), t, { walks: isLanded, flipped: isGone });
        const heads = isIn ? Math.max(0, 4 - Math.floor(Math.max(0, s.since - 0.4) / 0.22)) : isGone && !s.isGood && up > 0.3 ? 3 : 4;
        const [basketX, basketY] = isLanded ? [86, 99] : [x + (isGone ? -20 : 20), y + 14];
        if (!isLanded) p.rect(basketX - 0.5, y - 5, 1.2, 9, plaster[3]);
        basketOfBabies(p, basketX, basketY, t, heads);
        if (isIn) [0, 1, 2, 3].forEach((i) => {
          const way = s.since - 0.4 - i * 0.22;
          if (way <= 0) return;
          const left = 92 + way * 17;
          if (left < 118 - i) putThing(p, i === 2 && !s.isGood ? 'babyDuck' : 'babyCrawls', left, 98 + (i % 2) * 2 - arch(Math.min(1, way / 0.3)) * 8);
        });
        if (isGone && !s.isGood) {
          const fall = shareOf(s.since, 0.65, 0.5);
          if (fall > 0) putThing(p, 'babyCrawls', mix(26, 92, fall), mix(60, 98, fall) - arch(fall) * 14);
          if (fall === 1) hearts(p, 92, 88, t, 2);
        }
        person(p, guardLook(), 133, 97, { flipped: true, mouthOpen: t > 1.2 && t < 2.4, smiling: isIn, lift: isIn ? Math.max(0, Math.sin(t * 6)) * 1.5 : 0 });
      },
    },
    moon: {
      sounds: [[0.1, 'shimmer', 0.4, -5], [0.9, 'shimmer', 0.35, -8], [1.5, 'pillow', 0.45, -4], [2, 'gasp', 0.35]],
      soundsAfter: (s) => (s.answer ? [[0.2, 'pump', 0.35], [0.7, 'bubble', 0.45], [1.2, s.isGood ? 'coinfinal' : 'sneeze', 0.4], ...(s.isGood ? [] : [[1.8, 'sneeze', 0.4, 2], [2.4, 'sneeze', 0.4, 4]])] : [[0.2, 'whoosh', 0.3, -4], [0.8, s.isGood ? 'coin1' : 'grumble', 0.4], [1.3, s.isGood ? 'coin2' : 'log1', 0.4]]),
      draw(p, t, s) {
        const down = slowDown(shareOf(t, 0, 1.7));
        const isGone = s.answer === false;
        const isDrunk = s.answer === true && !s.isGood && s.since > 1.1;
        const hiccup = isDrunk ? arch(((s.since - 1.1) * 1.6) % 1) : 0;
        place(p, 'castleNoMoon', () => true);
        const up = isGone ? smooth(shareOf(s.since, 0.1, 1.2)) : 0;
        const x = mix(76, 70, down) + Math.sin(t * 1.4) * 1.4 - up * 26;
        const y = mix(16, 76, down) + Math.sin(t * 2.6) * 1.2 * down - up * 54 - hiccup * 9;
        const isCross = isGone && !s.isGood;
        const light = isDrunk ? (Math.sin(t * 17) > 0 ? 1 : 0.15) : isCross ? 1 - 0.85 * up : 1;
        moonFace(p, x, y, t, { light, isCross, mouth: isDrunk || (s.answer && s.since < 1.1 && s.since > 0.2) ? 'round' : s.answer ? 'smile' : 'flat', size: mix(8, 15, down) - up * 5 });
        if (s.answer === true) { // a bowl as big as a bath
          const drink = arch(shareOf(s.since, 0.1, 1.1));
          p.turned(thing('soupPot'), x + 17 - drink * 7, 92 - drink * 11, -drink * 0.9);
          if (s.isGood && s.since > 1.1) {
            const wide = 24 * slowDown(shareOf(s.since, 1.1, 0.7));
            disc(p, 76, 98, wide, 3.6, OUTLINE);
            disc(p, 76, 98, wide - 1, 2.8, white[3]);
            disc(p, 72, 97.4, wide * 0.5, 1.2, '#ffffff');
            sparks(p, 76, 92, t, 22, 9);
          }
        }
        if (isGone && s.isGood) {
          putThing(p, 'cloud', mix(-20, x - 2, slowDown(shareOf(s.since, 0.3, 0.9))), y + 7);
          p.faded(shareOf(s.since, 0.7, 0.5) * 0.45, () => p.rect(0, 0, SIZE.width, SIZE.height, '#0b0722'));
          [18, 40, 62, 86].forEach((left, i) => { // everybody has bought a candle
            if (s.since < 0.9 + i * 0.12) return;
            person(p, FOLK[i], left, roadAt(left), { smiling: true });
            p.glow(left + 8, roadAt(left) - 14, 11, 0.4);
            p.rect(left + 7, roadAt(left) - 12, 2, 6, plaster[4]);
            flame(p, left + 8, roadAt(left) - 12, 3, 5, t, i);
          });
        }
        if (isCross) {
          p.faded(up * 0.5, () => p.rect(0, 0, SIZE.width, SIZE.height, '#0b0722'));
          [[34, 0], [78, 3]].forEach(([left, i], n) => {
            const fall = shareOf(s.since, 0.9 + n * 0.4, 0.3);
            person(p, FOLK[i], left - 10 + fall * 10, roadAt(left), { mouthOpen: fall === 1, eyesClosed: true, headDrop: fall * 3 });
            [0, 6, 12].forEach((dx, k) => p.turned(cached('looseBoard', () => NIGHT_KIT.inkDrawing(['tuT', 'tuT', 'tuT', 'tuT', 'tuT', 'tuT', 'tuT', 'tuT', 'tuT', 'TTT'])), left + 6 + dx, roadAt(left) - 6 + fall * 3, fall * (0.4 + k * 0.4)));
            if (fall > 0 && fall < 1) sparks(p, left + 8, roadAt(left) - 16, t, 8, 6);
          });
        }
        person(p, guardLook(), 133, 97, { flipped: true, mouthOpen: s.answer === null && t > 0.8, lift: hiccup > 0.8 ? 3 : 0, smiling: s.answer === true });
      },
    },
    wishes: {
      sounds: [[0.2, 'shimmer', 0.4, 4], [0.8, 'shimmer', 0.35, 7], [1.3, 'whoosh', 0.2, 8], [1.7, 'shimmer', 0.35, 2], [2.4, 'pillow', 0.35, 4], [2.8, 'cheer', 0.4], [3.5, 'shimmer', 0.35, 9]],
      still: 1.6,
      draw(p, t) {
        place(p, 'field');
        for (let i = 0; i < 13; i += 1) {
          const way = (t * 0.62 + noiseAt(i, 1)) % 1;
          const from = noiseAt(i + Math.floor(t * 0.62 + noiseAt(i, 1)) * 7, 2) * 210;
          const [x, y] = [from - way * 74, -8 + way * 76];
          p.faded(way > 0.75 ? (1 - way) * 4 : 1, () => {
            for (let k = 1; k < 15; k += 1) p.faded(1 - k / 15, () => p.rect(x + k * 1.6, y - k * 1.6, 1.8, 1.8, k < 5 ? gold[4] : '#b7a4e6'));
            p.rect(x - 2, y, 5, 1, gold[4]);
            p.rect(x, y - 2, 1, 5, gold[4]);
            p.rect(x - 1, y - 1, 3, 3, '#ffffff');
          });
        }
        [[20, 1, 90], [42, 3, 96], [66, 0, 91], [122, 4, 96], [146, 5, 90]].forEach(([x, i, y], n) => person(p, FOLK[i], x, y, { flipped: n > 2, eyesClosed: Math.sin(t * 1.3 + n) > 0, smiling: true, headDrop: Math.sin(t * 1.3 + n) > 0 ? 1 : -1 }));
        const fall = shareOf(t, 1.9, 0.5); // the wish of the mayor
        if (fall > 0) putThing(p, 'newHat', 66, mix(-6, 71, fall * fall) - arch(shareOf(t, 2.4, 0.25)) * 4);
        const turn = Math.floor(t * 4) % 4;
        person(p, BAKER, 94 + Math.sin(t * 4) * 5, 98, { flipped: turn > 1, lift: Math.abs(Math.sin(t * 6)) * 5, smiling: true, legs: turn % 2 ? 'stride' : 'stand' });
        hearts(p, 94, 70, t, 2);
      },
    },
    statues: {
      sounds: [[0.1, 'lute', 0.4], [0.6, 'log1', 0.4, -9], [1.1, 'log1', 0.4, -7], [1.6, 'lute', 0.4, 2], [2.1, 'log1', 0.4, -9], [2.6, 'log1', 0.4, -6], [3, 'cluck', 0.35], [3.5, 'laughter', 0.35]],
      still: 2.5,
      draw(p, t) {
        place(p, 'square', (i) => i % 3 !== 1);
        [34, 84, 134].forEach((x) => { // where they have stood
          p.rect(x - 11.6, 77, 23.2, 13.6, OUTLINE);
          p.rect(x - 11, 77.6, 22, 3, stone[4]);
          p.rect(x - 9, 80.6, 18, 9.4, stone[2]);
          p.rect(x - 9, 80.6, 2, 9.4, stone[3]);
        });
        const beat = t * 5.2;
        STATUES.forEach((look, i) => {
          const start = 0.4 + i * 0.35;
          const jump = shareOf(t, start, 0.4);
          const home = 34 + i * 50;
          const danced = Math.max(0, t - start - 0.4);
          const x = home + Math.sin(danced * 1.6 + i) * 13 * Math.min(1, danced);
          const y = mix(77, 99 - (i % 2) * 3, jump) - arch(jump) * 8;
          const isUp = jump === 1 && Math.sin(beat + i * 1.4) > 0;
          person(p, look, x, y, { shadow: jump === 1, lift: isUp ? 3 : 0, flipped: Math.floor(danced * 1.6 + i) % 2 === 1, legs: isUp ? 'stride' : 'stand', smiling: jump === 1 });
          if (jump === 1 && !isUp) [-7, 7].forEach((dx) => p.rect(x + dx, y - 1 - (t * 9) % 3, 2, 1.4, stone[4])); // it is hard for the stones
          if (i === 1) putThing(p, 'chicken', x + 10, y - 8 - (isUp ? 5 : 0));
        });
        person(p, FOLK[7], 160, 100, { flipped: true, smiling: true, headDrop: Math.max(0, Math.sin(beat)) });
        putThing(p, 'fiddle', 151 + Math.sin(beat * 2), 92);
        notes(p, 150, 78, t, 4);
        [[8, 1], [59, 5]].forEach(([x, i], n) => { if (t > 1.4) person(p, FOLK[i], x, 102, { mouthOpen: Math.sin(t * 3 + n) > 0, smiling: true, lift: Math.max(0, Math.sin(beat + n)) * 2 }); });
      },
    },
    debt: {
      sounds: [[0.1, 'tiptoe', 0.45], [0.8, 'tiptoe', 0.45, 1], [1.5, 'hush', 0.35], [2, 'coin2', 0.35, -3], [2.5, 'tiptoe', 0.4, -1], [3.2, 'tiptoe', 0.3, -2]],
      still: 2.1,
      draw(p, t) {
        place(p, 'castle', (i) => i > 0);
        const comes = shareOf(t, 0, 1.5);
        const goes = Math.max(0, t - 2.4) * 30;
        const x = mix(-14, 92, comes) - goes;
        const isLooking = comes === 1 && goes === 0;
        const isDown = t > 1.9;
        const y = roadAt(x);
        const stealth = goes || comes < 1 ? Math.abs(Math.sin(x / 4)) * 2 : 0;
        person(p, SHY, x, y, { walks: !isLooking, flipped: goes > 0 || (isLooking && Math.sin(t * 9) > 0), lift: stealth, headTurned: goes > 0 && Math.sin(t * 2) > 0.4 });
        if (!isDown) putThing(p, 'sack', x + 9, y - 6 - stealth);
        else {
          putThing(p, 'sack', 101, 98);
          p.rect(105.4, 88.4, 7.2, 6.2, OUTLINE); // and his letter
          p.rect(106, 89, 6, 5, plaster[4]);
          p.rect(108, 91, 2, 2, red[2]);
          sparks(p, 102, 88, t, 9, 7);
          if (t > 2.2) p.glow(102, 92, 12, 0.24);
        }
        person(p, guardLook(), 133, 97, { flipped: true, eyesClosed: true, headDrop: 1 + Math.sin(t * 2) * 0.8 });
        sleeps(p, 138, 68, t);
      },
    },
    owls: {
      sounds: [[0.1, 'gavel', 0.25, 6], [0.4, 'gavel', 0.25, 6], [0.9, 'lute', 0.35, -3], [1.4, 'whistle', 0.35, -9], [1.9, 'lute', 0.35], [2.4, 'whistle', 0.35, -9], [2.9, 'lute', 0.35, 2], [3.4, 'whistle', 0.35, -9]],
      still: 2,
      draw(p, t) {
        place(p, 'street', (i) => [3, 4, 6, 10, 12].includes(i));
        const sings = t > 0.8;
        const rows = [[6, 38], [17, 38], [38, 34], [50, 34], [112, 35], [123, 35], [147, 39], [158, 39]];
        rows.forEach(([x, y], i) => owl(p, x, y, t, i % 3, sings));
        rows.forEach(([x, y], i) => { if (sings && i % 2 === 0) notes(p, x + 3, y - 10, t + i * 0.4, 2); });
        const beat = Math.sin(t * 5); // the one with the stick stands on the highest chimney
        putThing(p, 'owlOpen', 80, 39 - Math.max(0, beat) * 1.2, beat > 0);
        p.rect(84, 28 + beat * 3, 7, 1, '#ffffff');
        person(p, castLook('marmalade'), 84, 100, { eyesClosed: Math.sin(t * 1.4) > -0.4, headDrop: Math.max(0, Math.sin(t * 2.5)) });
        [[24, 3], [140, 0], [122, 1]].forEach(([x, i], n) => person(p, FOLK[i], x + Math.sin(t * 2.5 + n) * 1.4, 97 + (n % 2) * 3, { flipped: x > 84, smiling: true, eyesClosed: n === 0, headDrop: -1 }));
        [0, 1, 2].forEach((i) => putThing(p, 'rat', 52 + i * 12, 102 - (i === Math.floor(t * 3) % 3 ? 1 : 0), i === 2)); // they have come for the songs
      },
    },
    smugglers: {
      sounds: [[0.2, 'tiptoe', 0.45], [0.9, 'tiptoe', 0.45, 1], [1.5, 'hush', 0.4], [2, 'log1', 0.25, 3]],
      soundsAfter: (s) => (s.answer ? [[0.2, 'tiptoe', 0.4], [0.7, 'whoosh', 0.3, 3], [1.2, 'pouch', 0.45], ...(s.isGood ? [[1.7, 'tiptoe', 0.3, 5]] : [[1.6, 'gasp', 0.4], [2.1, 'laughter', 0.25, 4]])] : [[0.1, 'whistle', 0.45], [0.5, 'gallop', 0.35], [1, 'bang', 0.35, -3], [1.4, s.isGood ? 'cheer' : 'treefall', 0.35]]),
      draw(p, t, s) {
        place(p, 'castle');
        const isCaught = s.answer === false;
        kingLooksOut(p, t, 3);
        const run = isCaught ? Math.max(0, s.since - 0.3) * 60 : 0;
        const goOn = s.answer === true ? Math.max(0, s.since - 0.2) * 20 : 0;
        [0, 1, 2].forEach((i) => {
          const home = 92 - i * 32;
          const arrive = slowDown(shareOf(t, i * 0.1, 1.7));
          const x = mix(home - 110, home, arrive) + goOn - run;
          const walks = arrive < 1 || goOn > 0 || run > 0;
          const y = roadAt(Math.min(x, 100)) + 3;
          if (x < 178) person(p, CARRIER, x, y, { walks, flipped: run > 0, mouthOpen: isCaught && s.since < 0.5, headTurned: s.answer === null && Math.sin(t * 2.4 + i) > 0.5, lift: isCaught && s.since < 0.3 ? 3 : 0 });
          const drop = isCaught ? shareOf(s.since, 0.3, 0.35) : 0;
          const [boxX, boxY] = [home + drop * 3, mix(y - 24, roadAt(home) + 3, drop * drop)];
          if (drop < 1) putThing(p, 'boxShut', drop ? boxX : x + 1, boxY - (walks && !drop ? Math.abs(Math.sin(x / 4)) : 0));
          else if (s.isGood) {
            putThing(p, 'cheese', boxX + 1, boxY - 4);
            putThing(p, 'boxShut', boxX, boxY);
          } else p.turned(thing('boxShut'), boxX, boxY - 4, i === 0 ? 0.5 : 0);
        });
        if (s.answer === true) {
          const toss = shareOf(s.since, 0.5, 0.7);
          if (toss > 0) putThing(p, 'purse', mix(108, 144, toss), mix(76, 51, toss) - arch(toss) * 18);
          if (toss === 1) sparks(p, 146, 48, t, 8, 5);
          if (s.isGood) {
            const cat = slowDown(shareOf(s.since, 0.9, 0.8));
            if (cat > 0) person(p, castLook('marmalade'), mix(-14, 30, cat), roadAt(30), { walks: cat < 1, mouthOpen: s.since > 1.6 && Math.sin(t * 6) > 0 });
          } else {
            const comes = slowDown(shareOf(s.since, 0.7, 0.7));
            if (comes > 0) person(p, BAKER, mix(-14, 26, comes), roadAt(26), { walks: comes < 1, mouthOpen: true, lift: comes === 1 ? Math.max(0, Math.sin(t * 9)) * 3 : 0 });
          }
        }
        const chase = isCaught ? Math.max(0, s.since - 0.2) * 44 : 0;
        const trips = isCaught && !s.isGood && chase > 34;
        person(p, guardLook(), trips ? 98 : Math.max(133 - chase, 74), trips ? 98 : 97, { flipped: true, walks: isCaught && !trips && 133 - chase > 74, eyesClosed: s.answer === true || (s.answer === null && Math.sin(t * 2) > 0), headDrop: trips ? 6 : 0, sink: trips ? 7 : 0, mouthOpen: isCaught });
        if (trips) sparks(p, 97, 74, t, 7, 6);
      },
    },
    elephant: {
      sounds: [[0.2, 'grumble', 0.45, -10], [1, 'whoosh', 0.25, -9], [1.6, 'grumble', 0.45, -10], [2.3, 'whoosh', 0.25, -9]],
      soundsAfter: (s) => (s.answer ? (s.isGood ? [[0.2, 'log1', 0.4], [0.7, 'fanfare', 0.3, -6], [1.2, 'log1', 0.4, 2], [1.7, 'log2', 0.4]] : [[0.2, 'grumble', 0.55, -10], [0.7, 'rumble', 0.45], [1.2, 'grumble', 0.55, -9], [1.7, 'giggle', 0.4, 5]]) : [[0.2, 'fanfare', 0.35, -7], [0.7, 'rumble', 0.4], [1.2, s.isGood ? 'cheer' : 'gears', 0.4]]),
      draw(p, t, s) {
        const snores = s.answer === true && !s.isGood;
        p.context.save();
        if (snores) p.context.translate(Math.round(Math.sin(t * 34) * Math.max(0, Math.sin(t * 2)) * SCALE), 0);
        place(p, 'castle', () => true);
        const isUp = s.answer === false || (s.answer === true && s.isGood);
        const walks = s.answer === false && !s.isGood && s.since > 0.6;
        const x = 62 - (walks ? (s.since - 0.6) * 34 : 0);
        if (walks) { // where the gate was
          p.rect(105, 60, 20, 28, black[0]);
          p.rect(108, 62, 14, 26, orange[1]);
        }
        elephant(p, x, 101, t, { isAsleep: !isUp, trunkUp: isUp ? (walks ? 0.3 : Math.max(0, Math.sin(t * 3))) : 0, walks, flipped: walks });
        if (walks) p.turned(cached('gateLeaf', () => NIGHT_KIT.inkDrawing(['tTttTttTttTt', 'tTttTttTttTt', 'zzzzzzzzzzzz', 'tTttTttTttTt', 'tTttTttTttTt', 'tTttTttTttTt', 'tTttTttTttTt', 'zzzzzzzzzzzz', 'tTttTttTttTt', 'tTttTttTttTt'])), x - 34, 86 + Math.sin(t * 7) * 2, Math.sin(t * 7) * 0.2);
        if (!isUp) sleeps(p, x + 24, 72, t);
        if (snores) [44, 54, 64].forEach((left, i) => { // children sit on his back
          if (s.since < 0.8 + i * 0.25) return;
          person(p, { ...FOLK[i], build: 'child', id: `night-child-${i}` }, left, 70 + Math.sin(t * 2) * 1.2, { shadow: false, smiling: true, lift: Math.max(0, Math.sin(t * 7 + i)) * 2 });
        });
        if (s.answer === true && s.isGood) {
          const logs = Math.min(3, Math.floor(s.since / 0.55));
          for (let i = 0; i < logs; i += 1) putThing(p, 'woodPile', 112 - (i === 2 ? 0 : i * 13) + (i === 2 ? -6 : 0), i === 2 ? 91 : 98);
          const way = (s.since % 0.55) / 0.55;
          if (logs < 3) p.turned(thing('log'), mix(94, 108, way), mix(70, 92, way) - arch(way) * 14, way * 2);
        }
        if (s.answer === false && s.isGood) CLOWNS.forEach((look, i) => {
          const comes = slowDown(shareOf(s.since, 0.4 + i * 0.12, 0.9));
          const left = mix(-16 - i * 14, 26 - i * 11, comes);
          person(p, look, left, roadAt(left) + 4, { walks: comes < 1, mouthOpen: true, lift: comes === 1 ? Math.max(0, Math.sin(t * 8 + i * 2)) * 4 : 0 });
          if (comes === 1) for (let k = 0; k < 2; k += 1) p.rect(left + 7 + ((t * 9 + k * 4) % 8), roadAt(left) - 16 + ((t * 14 + k * 7) % 14), 1.6, 1.6, blue[4]); // they cry
        });
        person(p, guardLook(), 133, 97, { flipped: true, mouthOpen: s.answer !== null || t > 1, headTurned: false, lift: snores ? Math.max(0, Math.sin(t * 2)) * 3 : 0 });
        p.context.restore();
      },
    },
    cake: {
      sounds: [[0.2, 'roll', 0.35, 2], [0.8, 'hush', 0.35], [1.4, 'flame', 0.3, 4], [2, 'cheer', 0.5], [2.5, 'fanfare', 0.35], [3.2, 'laughter', 0.35], [3.8, 'crunch', 0.35]],
      still: 2.6,
      draw(p, t) {
        place(p, 'castle', (i) => t > 1.8 || i > 0);
        if (t > 1.7) kingLooksOut(p, t, 5);
        const comes = slowDown(shareOf(t, 0, 1.6));
        const x = mix(-60, 72, comes);
        const isHere = comes === 1;
        const y = roadAt(x);
        p.glow(x, y - 26, 26 + Math.sin(t * 6), 0.4);
        [-9, 9].forEach((dx) => p.turned(thing('wheel'), x + dx, 98, x / 3.5));
        p.rect(x - 14.6, 92, 29.2, 4.4, OUTLINE);
        p.rect(x - 14, 92.6, 28, 3, wood[4]);
        put(p, cached('hugeCake', () => {
          const small = thing('birthCake');
          const layer = new PixelLayer(small.width * 2, small.height * 2);
          layer.context.imageSmoothingEnabled = false;
          layer.context.drawImage(small.canvas, 0, 0, small.width * 2, small.height * 2);
          return layer;
        }), x, 93);
        [-12, -6, 0, 6, 12].forEach((dx, i) => flame(p, x + dx, 60, 3, 5, t, i));
        [[-44, 0], [-30, 1], [30, 6], [46, 3], [-37, 7], [38, 4]].forEach(([dx, i], n) => {
          const left = x + dx;
          const back = n > 3 ? 5 : 0;
          person(p, FOLK[i], left, roadAt(Math.min(left, 120)) + back, { walks: !isHere, flipped: dx > 0, smiling: isHere, mouthOpen: isHere && Math.sin(t * 8 + n) > 0.2, lift: isHere ? Math.max(0, Math.sin(t * 6 + n * 1.3)) * 3 : 0 });
        });
        if (!isHere) return;
        for (let i = 0; i < 22; i += 1) { // coloured paper
          const fall = (t * 0.35 + noiseAt(i, 1)) % 1;
          p.rect(20 + noiseAt(i, 2) * 116 + Math.sin(t * 3 + i) * 3, 14 + fall * 84, 1.8, 1.4, [red[3], gold[4], blue[4], pink[3], leaf[4]][i % 5]);
        }
        notes(p, 34, 62, t, 3);
        hearts(p, 149, 26, t, 2, 7);
      },
    },
  });
}
