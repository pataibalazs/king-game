// What the stories leave behind: things and animals that stay in the hall, or outside its windows, for good. A fact of the
// storybook lets each of them move in with the next morning, like Pip the hen. All of them can be there at the same time:
//   behind the hills        the giant: his head in the window next to the throne, his waving hand in the one after it;
//                           and behind him the balloon
//   above the town          the lighthouse beam in the evening, the smoke of the kitchen
//   under the beam          flags and lanterns
//   between two windows     the bean, where neither people nor the king stand
//   window sill or steps    the cat
//   floor beside the steps  the egg, later the dragon
//   along the wall          the ghost, behind everybody
// What came later is in keepsakes-more.js, with a plan of its own.
let Keepsakes; // everything else in this file stays in here
{
  // ---- help for drawing
  const DARK_TO_LIGHT = [0, 1, 2, 3, 4];
  const rampLetters = (ramp) => Object.fromEntries(DARK_TO_LIGHT.map((tone) => [tone, ramp[tone]]));

  // Rows of letters with an outline around them. The first letter is at (1, 1), so the outline has room.
  const pictureOf = (rows, colors, outline = OUTLINE) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    if (outline) layer.outlined((part) => part.map(rows, colors, 1, 1), outline);
    else layer.map(rows, colors, 1, 1);
    return layer;
  };

  // Several drawings in one: [layer, x, y].
  const together = (width, height, parts) => {
    const layer = new PixelLayer(width, height);
    parts.forEach(([part, x = 0, y = 0]) => layer.stamp(part, x, y));
    return layer;
  };
  const mirrored = (source) => {
    const layer = new PixelLayer(source.width, source.height);
    layer.context.translate(source.width, 0);
    layer.context.scale(-1, 1);
    layer.context.drawImage(source.canvas, 0, 0);
    return layer;
  };
  const bothSides = (right) => ({ right, left: mirrored(right) });

  // The light of the hall, but not as pale as the walls: these things are here to be seen.
  const DECOR_TINT = 0.4;
  const SOFT_OUTLINE = mixColors(OUTLINE, '#624c7c', 0.6);
  const tintDecor = (layer) => {
    swapColors(layer, [[OUTLINE, SOFT_OUTLINE]]);
    tintLayer(layer, DECOR_TINT);
    return layer;
  };

  // ---- the egg on its cushion
  const EGG_COLORS = { ...rampLetters(PALETTE.plaster), t: PALETTE.teal[2], T: PALETTE.teal[3], k: PALETTE.brown[1], e: OUTLINE };
  const EGG_ROWS = [
    '....344....', '...34443...', '..3444433..', '..344TT33..', '.3444tT333.', '.34433333T.', '3TT3333333t',
    '3tT33333332', '33333Tt3322', '33333tT3222', '.333333222.', '..3322222..', '...22222...',
  ];
  const EGG_CRACK = [[3, 5], [4, 6], [5, 5], [6, 6], [7, 5], [8, 6], [9, 5]];
  const CUSHION_ROWS = ['.g..RRRRRRRRRRR..g.', '..RRRRrrrrrrrRRRR..', '..RrrrrqqqqqrrrrQ..', '.RrrrrrrrrrrrrrrrQ.', 'gqrrrrrrrrrrrrrrqQg', '..QQQQQQQQQQQQQQQ..'];
  const CUSHION_COLORS = { R: PALETTE.red[3], r: PALETTE.red[2], q: mixColors(PALETTE.red[1], PALETTE.red[2], 0.5), Q: PALETTE.red[1], g: PALETTE.gold[3] };

  // "lean" moves the top of the egg to one side, in squares.
  const drawEgg = (lean, isCracked) => {
    const layer = new PixelLayer(17, 15);
    const last = EGG_ROWS.length - 1;
    const leanAt = (row) => Math.round((lean * (last - row)) / last);
    layer.outlined((part) => EGG_ROWS.forEach((row, y) => part.map([row], EGG_COLORS, 3 + leanAt(y), 1 + y)));
    if (isCracked) EGG_CRACK.forEach(([x, y]) => layer.dot(3 + leanAt(5) + x, 1 + y, PALETTE.brown[1]));
    return layer;
  };

  // ---- the dragon
  const DRAGON_COLORS = {
    ...rampLetters(PALETTE.green), b: PALETTE.plaster[4], c: PALETTE.plaster[2], h: PALETTE.plaster[4], H: PALETTE.plaster[2],
    w: PALETTE.orange[4], v: PALETTE.orange[3], V: PALETTE.orange[2], X: OUTLINE, W: '#ffffff', m: '#7a1f2e', p: PALETTE.pink[3], k: PALETTE.green[0],
  };
  const DRAGON_HEADS = {
    awake: ['..h...h.....', '..Hh..Hh....', '...344433...', 'v3444433333.', '.34433WX333.', 'v34333XX3313', '.33333333333', 'v23333332222', '..22cbbbbb..'],
    blink: ['..h...h.....', '..Hh..Hh....', '...344433...', 'v3444433333.', '.3443333333.', 'v34333XX3313', '.33333333333', 'v23333332222', '..22cbbbbb..'],
    yawn: ['.h...h......', '.Hh..Hh.33..', '..34443331..', 'v34444433333', '.344XX333332', 'v3443333mmm.', '.3333332mmm.', 'v2333332ppp.', '..222cbbbbb.'],
    asleep: ['.h...h......', '.Hh.Hh......', '..344433....', '.3444433333.', '.33333333313', '.333XX333333', '.23333332222', '..22cbbbbbb.'],
  };
  const DRAGON_BODY = [
    '....3333....', '...344333...', '...34433bb..', '..344333cc..', '..34433bbbb.', '..34433cccc.', '.344333bbbb.', '.3443331ccc.',
    '34443331bb3.', '344333321c33', '.3333332.233', '3333332.3333',
  ];
  const DRAGON_STEPS = [ // the lower rows while it walks
    ['34443333bb3.', '344333333c33', '.33332..3332', '33332...3333'],
    ['34443333bb3.', '344333333c3.', '..3333.332..', '...3333333..'],
  ];
  const DRAGON_TAILS = [
    ['.v.........', 'vVv........', '.3.........', '.33........', '..33....334', '..333333333', '...33333322', '.....2222..'],
    ['...........', '.v.........', 'vVv........', '.3.........', '.33.....334', '.3333333333', '..333333322', '....22222..'],
    ['..v........', '.vVv.......', '..3........', '..3........', '..33....334', '..333333333', '...33333322', '.....2222..'],
  ];
  const DRAGON_WINGS = {
    folded: ['...VV..', '..VwwV.', '.VwwvV.', 'VwwvwV.', 'VwvwV..', '.V.V...'],
    low: ['......VV.', '...VVVwV.', '.VVwwwwV.', 'VwwvwvwV.', 'VvVvVvV..', 'V.V.V....'],
    half: ['.VV.......', 'VwwVV.....', 'VwvwwVV...', 'VwVvwwwV..', 'VV.VvwvwV.', 'V..V.VvwV.', '......V.V.'],
    high: ['..VV......', '.VwwV.....', '.VwwwV....', 'VwvwwV....', 'VwVvwwV...', 'VV.VwvwV..', 'V..VvVwwV.', '...V..VwV.', '.......V..'],
  };
  const DRAGON_CURL = [
    '.......3333.........', '.....334443333......', '....34444433333.....', '...3444433333333....', '..344443333333333...', '..34444VVV33333333..',
    '.34443VwwwV33333333.', '.3443VwvwwwV3333333.', '.3333VvVvwwV3333332.', '.233333V3VV33333332.', '..23333333333333322.', '....22222222222222..',
  ];
  const DRAGON_CURL_TAIL = ['.........vv..', '......33vVVv.', '333333333vv..', '2333333322...', '.2222222.....'];

  // ---- the cat: cream, with a dark mask, dark paws and blue eyes
  const CAT_COLORS = {
    1: PALETTE.plaster[1], 2: PALETTE.plaster[2], 3: PALETTE.plaster[3], 4: PALETTE.plaster[4],
    p: PALETTE.brown[1], m: PALETTE.brown[2], n: PALETTE.brown[3], k: PALETTE.brown[0], E: PALETTE.blue[4], B: PALETTE.blue[3], g: PALETTE.gold[3], R: PALETTE.red[3], i: PALETTE.pink[2],
  };
  // Where it looks: at us, up, or far to the side. E is the bright eye.
  const CAT_HEADS = {
    watch: ['p.......p.', 'pp.....pp.', 'pip444pip.', '3344444333', '33mEmmEm32', '33mBmmBm32', '.33mkmm32.', '..32mm22..'],
    side: ['p.......p.', 'pp.....pp.', 'pip444pip.', '3344444333', '333mEmmEm2', '333mBmmBm2', '.333mmkm2.', '..322mm2..'],
    blink: ['p.......p.', 'pp.....pp.', 'pip444pip.', '3344444333', '33mmmmmm32', '33mkmmkm32', '.33mkmm32.', '..32mm22..'],
    asleep: ['p.......p.', 'pp.....pp.', 'pip444pip.', '3344444333', '33mmmmmm32', '33kkmmkk32', '.33mkmm32.', '..32mm22..'],
  };
  const CAT_LYING = ['....3333333....', '..34444443333..', '.3444444333333.', '.3444333333333.', '33443333333332.', '33333333333322.', '.2222222mmm2mmm'];
  const CAT_SITTING = [
    '....3333...', '...344433..', '...344433..', '..3444333..', '..3443333..', '.34433332..', '.34433332..', '344333332..', '34433333m..', '33333322m..', '.mmm33.mmm.',
  ];
  const CAT_PAW = ['.33', '333', 'mm3', 'mm.'];
  const CAT_LEAP = ['...3333333.....', '.34444433333...', '3344433333333..', '3333333333333mm', '.333.2222.33mmm', 'mm3..........m.', 'mm.............'];
  const CAT_TAIL_LENGTH = 9;

  // The hanging tail. "swing" is where its tip is, in squares to the right.
  const drawHangingTail = (swing) => {
    const layer = new PixelLayer(13, CAT_TAIL_LENGTH + 3);
    const { p, m } = CAT_COLORS;
    layer.outlined((part) => {
      for (let y = 0; y < CAT_TAIL_LENGTH; y += 1) {
        const x = 6 + Math.round(swing * (y / (CAT_TAIL_LENGTH - 1)) ** 1.7);
        part.rect(x, 1 + y, 2, 1, y > 5 ? p : m);
      }
      const tip = 6 + Math.round(swing);
      part.rect(tip + (swing > 0 ? 1 : -1), CAT_TAIL_LENGTH, 2, 1, p);
    });
    return layer;
  };

  const MOUSE_FRAMES = [['...jj..', '..3333.', '.333X31', 'p.p..p.'], ['...jj..', '.33333.', '3333X31', '.p..p..']];
  const MOUSE_COLORS = { 3: PALETTE.stone[3], 1: PALETTE.pink[3], j: PALETTE.pink[2], X: OUTLINE, p: PALETTE.stone[1] };

  // ---- the ghost of an old king, with his wooden spoon
  const GHOST_COLORS = {
    0: '#7f8fc4', 1: '#9db0dc', 2: '#bccdec', 3: '#dbe7f8', 4: '#ffffff', s: '#eadcf0', g: '#f4dc92', G: '#dcb96a', r: '#e8a0ac', o: '#d9b08a', O: '#b98d6c', X: '#3f3c74',
  };
  const GHOST_ROWS = [
    '....g..g..g.......', '....g.ggg.g.......', '....ggGggGg.......', '....GrGGrGG.......', '...44444sssss.....', '...4444sXssX...oo.', '...4444sXssXs.oooo', '...444ssssssssoooo',
    '...444444444444oo.', '..234444rr44444.O.', '.22334444444433.O.', '223334444444333.O.', '22333444444433333O', '223333444443333332', '2233333444333332O.', '.2333333433332..O.',
    '..2333333333...O..', '..1233333332......', '..2333333332......', '..2333333333......', '.22333333333......',
  ];
  const GHOST_HEMS = [
    ['.23333333332......', '.2333333332.......', '.23.333.332.......', '..3..33..2........', '......3...........'],
    ['.23333333332......', '.23333333332......', '.233.333.22.......', '..3...3...2.......', '..3...............'],
    ['.23333333332......', '.23333333332......', '..33.3333.22......', '..3...33...2......', '.......3..........'],
  ];

  // ---- flags and lanterns
  const FLAG_ROWS = ['LCCCc', 'LCCCc', '.LCc.', '.LCc.', '..C..', '..C..'];
  const drawFlag = (ramp, lean) => {
    const layer = new PixelLayer(11, 8);
    const colors = { L: ramp[4], C: ramp[3], c: ramp[2] };
    layer.outlined((part) => FLAG_ROWS.forEach((row, y) => part.map([row], colors, 3 + Math.round((lean * y) / 5), 1 + y)));
    return layer;
  };
  const LANTERN_ROWS = ['...kkk...', '..LCCCc..', '.LCCCCCc.', '.dDDDDDd.', '.LCCCCCc.', '.dDDDDDd.', '.LCCCCCc.', '..dCCCc..', '...kkk...', '....t....', '...ttt...', '....t....'];
  const drawLantern = (ramp, isLit) => {
    const light = [ramp[3], ramp[4], '#fff3c4', '#ffffff'];
    const [d, D, C, L] = isLit ? light : [ramp[1], ramp[2], ramp[3], ramp[4]];
    return pictureOf(LANTERN_ROWS, { k: PALETTE.brown[1], L, C, c: isLit ? ramp[4] : ramp[2], d, D, t: isLit ? ramp[3] : ramp[2] });
  };
  // Light around something, in flat steps like the beams of light.js.
  const drawGlow = (radii, color, light) => {
    const layer = new PixelLayer(radii[0] * 2 + 1, radii[0] * 2 + 1);
    layer.context.fillStyle = `rgba(${color}, ${light})`;
    radii.forEach((radius) => {
      for (let y = -radius; y <= radius; y += 1) {
        const half = Math.round(Math.sqrt((radius + 0.4) ** 2 - y * y));
        layer.context.fillRect(radii[0] - half, radii[0] + y, half * 2 + 1, 1);
      }
    });
    return layer;
  };

  // ---- the bean
  const POT_ROWS = ['nnnnnnnnnnn', 'NNNNNNNNNNM', '.nnNNNNNNM.', '.nNNNNNNMM.', '.nNNNNNNMM.', '..nNNNNMM..', '..NNNNNMM..'];
  const POT_COLORS = { n: PALETTE.roof[4], N: PALETTE.roof[3], M: PALETTE.roof[2] };
  const LEAF_ROWS = {
    small: [['.44.', '4433', '.33.'], ['....', '4433', '4333', '..3.'], ['44..', '4443', '.333']],
    big: [
      ['..443...', '.4444433', '44444333', '.3333333', '..3322..'],
      ['........', '..44433.', '44444333', '.4433333', '..333332', '....22..'],
      ['.444....', '44444333', '.4433333', '..33332.'],
    ],
  };
  const FLOWER_ROWS = ['.rR.rR.', 'rrRrrRr', 'rRyyyRr', '.ryYyr.', 'rRyyyRr', 'rrRrrrr', '.rr.rr.'];
  const FLOWER_COLORS = { r: PALETTE.red[3], R: PALETTE.red[4], y: PALETTE.gold[3], Y: PALETTE.gold[4] };

  // ---- the balloon
  const farRamp = (ramp) => mixRamp(ramp, HAZE, 0.3);
  const BALLOON_CLOTH = [farRamp(PALETTE.red), farRamp(PALETTE.gold), farRamp(PALETTE.blue), farRamp(PALETTE.green), farRamp(PALETTE.purple)];
  const BALLOON_PATCHES = [[0, 1, 2, 3], [2, 3, 0, 1], [4, 0, 1, 2], [1, 2, 3, 0]];
  const drawBalloon = (patches = BALLOON_CLOTH, wood = FAR.wood, line = wood[1]) => {
    const layer = new PixelLayer(21, 30);
    layer.outlined((part) => {
      for (let y = 0; y < 19; y += 1) {
        const down = Math.max(0, y - 9);
        const half = y < 9 ? Math.sqrt(9 ** 2 - (8.6 - y) ** 2) : 9 - (down / 9) ** 1.8 * 6.4;
        for (let x = Math.round(-half); x < Math.round(half); x += 1) {
          const across = (x + 0.5) / half;
          const column = clamp(Math.floor((across + 1) * 2), 0, 3);
          const row = Math.floor(y / 5);
          const cloth = patches[BALLOON_PATCHES[row][column]];
          const shine = across < -0.45 && y < 10 ? 4 : across > 0.5 || y > 14 ? 2 : 3;
          part.dot(10 + x, 1 + y, cloth[shine]);
        }
      }
      part.rect(8, 20, 1, 4, line);
      part.rect(12, 20, 1, 4, line);
      part.rect(7, 24, 7, 4, wood[3]);
      part.rect(7, 24, 7, 1, wood[4]);
      part.rect(12, 25, 2, 3, wood[2]);
    }, line);
    layer.context.clearRect(9, 20, 3, 3);
    return layer;
  };

  // ---- the giant. He is far away, so he is as pale as the houses and has no dark outline.
  const farGiant = (ramp, share = 0.12) => mixRamp(ramp, HAZE, share);
  const GIANT_SKIN = farGiant(PALETTE.skin);
  const GIANT_GRASS = farGiant(PALETTE.grass, 0.12);
  const GIANT_CLOTH = farGiant(PALETTE.brown, 0.3);
  const GIANT_EDGE = mixColors(PALETTE.brown[1], HAZE, 0.35);
  const GIANT_COLORS = {
    ...rampLetters(GIANT_SKIN), a: GIANT_GRASS[1], b: GIANT_GRASS[2], c: GIANT_GRASS[3], d: GIANT_GRASS[4], m: mixColors(PALETTE.red[1], HAZE, 0.2), i: farGiant(PALETTE.pink)[3],
    t: FAR.wood[2], W: '#ffffff', X: mixColors(OUTLINE, HAZE, 0.15), f: '#ffffff', r: FAR.red[3],
  };
  const GIANT_HEAD = [
    '............cdc.....', '...........cddcc....', '..........cddccbb...', '...........ccbbb....', '.............t......', '....d..d..d..t.d....', '...dcddcddcddtcdcc..', '..dccdccdcccdcccbb..', '..ccbcccbccbccbccb..',
    '..cb44444443333bcb..', '..bbbb444444bbbbcb..', '.3444444444444333b2.', '343444444444333333 2', '34344444444433333322', '34344444444433333322', '.3344444444443333322', '..344444444433333322', '..3ii44444443233ii2.',
    '..333444444322333322', '..b333333333333332b.', '..bb33mmmmmmmmm32bb.', '..bbb333mmmmm332bbb.', '..bcbbb333333bbcbbb.', '...bbcbbbbbbbbbcbb..', '.....abbbcbbbbba....', '.......aabbbaa......',
  ]; const GIANT_EYES = { left: ['WWW..WWW', 'XXW..XXW', 'XXW..XXW'], middle: ['WWW..WWW', 'WXX..XXW', 'WXX..XXW'], right: ['WWW..WWW', 'WXX..WXX', 'WXX..WXX'], closed: ['333..333', '222..222', '111..111'] };
  // A ball with flat tones, lit from the top left.
  const drawBall = (layer, centerX, centerY, radiusX, radiusY, ramp) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const across = (x + 0.5 - centerX) / radiusX;
        const down = (y + 0.5 - centerY) / radiusY;
        if (across * across + down * down > 1) continue;
        const light = across * 0.5 + down * 0.85;
        const tone = light < -0.72 ? 4 : light < 0.12 ? 3 : 2;
        layer.dot(x, y, ramp[tone]);
      }
    }
  };
  const drawGiantBody = () => {
    const layer = new PixelLayer(64, 32);
    layer.outlined((part) => {
      drawBall(part, 32, 24, 26, 20, GIANT_CLOTH);
      part.rect(27, 6, 12, 6, GIANT_SKIN[2]);
    }, GIANT_EDGE);
    return layer;
  };
  // The arm from the elbow to the hand, waving: "lean" is the place of the hand, in squares to the right.
  const GIANT_HAND = ['...33.33...', '33.44.43.33', '43.44.43.33', '43.44.43.33', '.4344443333', '.4444444333', '.4444444332', '..44444332.', '..34444332.', '...344333..'];
  const drawGiantArm = (lean) => {
    const layer = new PixelLayer(34, 38);
    layer.outlined((part) => {
      for (let y = 9; y < 36; y += 1) {
        const up = (36 - y) / 27;
        const x = Math.round(12 + lean * up ** 1.3 + (1 - up) * -3);
        const isSleeve = up < 0.45;
        const ramp = isSleeve ? GIANT_CLOTH : GIANT_SKIN;
        const width = isSleeve ? 9 : 6;
        part.rect(x, y, width, 1, ramp[3]);
        part.rect(x, y, 2, 1, ramp[4]);
        part.rect(x + width - 2, y, 2, 1, ramp[2]);
      }
      const hand = Math.round(9 + lean);
      part.map(GIANT_HAND, rampLetters(GIANT_SKIN), hand, 1);
    }, GIANT_EDGE);
    return layer;
  };
  const GIANT_SCRATCH = ['..4343432.', '.444333332', '3444433333', '3444333332', '.344333322', '..34433332', '...3443332', '...3444332', '....344333', '....344333', '.....34433', '.....34433', '......3443'];
  // Lying behind the hills he looks like one more hill: hair, nose and beard, the belly, two feet.
  const drawGiantAsleep = () => {
    const head = new PixelLayer(40, 30);
    head.outlined((part) => {
      drawBall(part, 9, 19, 8, 8, GIANT_GRASS);
      drawBall(part, 18, 19, 12, 10, GIANT_SKIN);
      drawBall(part, 20, 8, 3.5, 5, GIANT_SKIN);
      drawBall(part, 30, 20, 7, 8, GIANT_GRASS);
      part.rect(12, 13, 5, 1, GIANT_COLORS.X);
      part.rect(13, 14, 3, 1, GIANT_SKIN[2]);
      part.rect(12, 10, 5, 2, GIANT_GRASS[2]);
      part.rect(25, 12, 4, 1, GIANT_COLORS.m);
    }, GIANT_EDGE);
    const belly = new PixelLayer(54, 30);
    belly.outlined((part) => {
      drawBall(part, 27, 26, 25, 23, GIANT_GRASS);
      [[14, 14], [20, 9], [27, 6], [33, 11], [39, 15], [24, 16], [30, 19], [17, 21]].forEach(([x, y], i) => part.rect(x, y, 1, 1, i % 2 ? '#ffffff' : FAR.red[4]));
    }, GIANT_EDGE);
    const feet = new PixelLayer(28, 26);
    feet.outlined((part) => [[2, 0], [14, 2]].forEach(([x, y]) => {
      part.map(['..444.....', '.44433....', '.44433.33.', '.444333333', '3444433333', '3444433333', '3444433332', '3444333332', '.344333332', '.344333322', '.344333322', '.344333322', '..34333322', '..34333322', '..34333322', '..34333322', '..34333322', '..34333322'], rampLetters(GIANT_SKIN), x, y + 2);
    }), GIANT_EDGE);
    return { head, belly, feet };
  };
  // The light of the view outside.
  const pale = (layer) => {
    tintLayer(layer, TINT.view);
    return layer;
  };
  const BIRD_ROWS = { sits: ['.bb..', 'bbbo.', '.b...'], up: ['b...b', '.b.b.', '..b..'], flat: ['.....', 'bb.bb', '..b..'], down: ['..b..', '.b.b.', 'b...b'] };
  const BIRD_COLORS = { b: mixColors(PALETTE.blue[1], HAZE, 0.15), o: PALETTE.orange[3] };

  // ---- how something new appears: from the bottom up behind a line of light, with a few sparks
  const UNVEIL_SECONDS = 1.1;
  const unveil = (painter, { x, y, width, height }, time, paint) => {
    const line = Math.round((1 - smooth(shareOf(time, 0, UNVEIL_SECONDS))) * (height + 6)) - 3;
    painter.within(x, y + Math.max(0, line), width, height, paint);
    for (let i = 0; i < 4; i += 1) {
      const row = line - i;
      if (row >= 0 && row < height) painter.rect(x + 2, y + row, width - 4, 1, `rgba(255, 249, 214, ${0.6 * (1 - i / 4)})`);
    }
    for (let i = 0; i < 9; i += 1) {
      const age = shareOf(time, (1 - noiseAt(i, 2, 4)) * UNVEIL_SECONDS, 0.5);
      if (age > 0 && age < 1) drawStar(painter, x + noiseAt(i, 1, 4) * width, y + noiseAt(i, 2, 4) * height, age);
    }
  };
  const drawStar = (painter, x, y, age) => {
    const reach = Math.round(2 * arch(age));
    const color = age < 0.5 ? '#ffffff' : PALETTE.gold[4];
    painter.rect(x - reach, y, reach * 2 + 1, 1, color);
    painter.rect(x, y - reach, 1, reach * 2 + 1, color);
  };

  // Something that stays. "wait" is how long after the first light it comes, or null when it has been here before.
  class Keepsake {
    constructor(wait) {
      this.age = wait === null ? Infinity : -wait;
    }

    get isHere() {
      return this.age >= 0;
    }

    grow(delta, hall) {
      if (this.age >= 0 || hall.isLight) this.age += delta;
    }
  }

  // ---- the egg
  const NEST = { x: 102, y: 106 }; // on the floor between the steps and the speaker
  const EGG_WOBBLE = { seconds: 1.5, every: [5, 13] };

  class Egg extends Keepsake {
    constructor(wait) {
      super(wait);
      this.eggs = [-2, -1, 0, 1, 2].map((lean) => drawEgg(lean, false));
      this.cracked = [-2, -1, 0, 1, 2].map((lean) => drawEgg(lean, true));
      this.cushion = pictureOf(CUSHION_ROWS, CUSHION_COLORS);
      this.untilWobble = randomBetween(2, 5);
      this.wobbleTime = Infinity;
      this.arrivalSeconds = UNVEIL_SECONDS;
    }

    get y() {
      return NEST.y;
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!wasHere && this.isHere) sound.play('egg', { volume: 0.25, delay: 0.3 });
      this.wobbleTime += delta;
      this.untilWobble -= delta;
      if (this.untilWobble > 0 || wantsLessMotion.matches) return;
      this.untilWobble = randomBetween(...EGG_WOBBLE.every);
      this.wobbleTime = 0;
      this.strength = randomBetween(1.2, 2.3);
    }

    // How far the top leans to one side: a push, then smaller and smaller swings.
    lean() {
      const share = shareOf(this.wobbleTime, 0, EGG_WOBBLE.seconds);
      return share === 1 ? 0 : this.strength * Math.sin(share * 6 * Math.PI) * (1 - share);
    }

    draw(painter, levels, light) {
      if (!this.isHere) return;
      const paint = () => this.drawStanding(painter, light, this.lean());
      if (this.age < UNVEIL_SECONDS) unveil(painter, { x: NEST.x - 12, y: NEST.y - 20, width: 24, height: 22 }, this.age, paint);
      else paint();
    }

    drawStanding(painter, { dim = 0 }, lean, eggs = this.eggs) {
      const whole = Math.round(lean);
      drawShadow(painter, NEST.x, NEST.y - 1, 10, 0.28);
      stampShaded(painter, this.cushion, NEST.x - 10.5, NEST.y - 7, dim);
      stampShaded(painter, eggs[whole + 2], NEST.x - 8.5 + (lean - whole) * 0.4, NEST.y - 18, dim);
    }
  }

  // ---- the dragon
  const DRAGON_FLOOR = 20; // rows from the top of its drawing to the floor
  const DRAGON_ROAD = { from: 97, to: 109 };
  const DRAGON_PACE = 7; // squares per second
  const DRAGON_TIMES = { sleep: [14, 30], lie: [5, 9], sit: [9, 18], yawn: 1.9, flap: 1.1, hop: 0.26 };
  const DRAGON_FLAPS = ['half', 'high', 'half', 'low'];
  const HATCH = { crack: 0.9, burst: 1.7, end: 3 };
  const FLY_IN_SECONDS = 1.5;
  const PUFF_COLORS = [PALETTE.white[2], PALETTE.white[1], PALETTE.white[0]];

  class Dragon extends Keepsake {
    constructor(wait, egg) {
      super(wait);
      this.egg = wait === null ? null : egg; // it comes out of this one
      this.arrivalSeconds = this.egg ? HATCH.end : FLY_IN_SECONDS;
      const picture = (rows) => bothSides(pictureOf(rows, DRAGON_COLORS));
      const pictures = (all) => Object.fromEntries(Object.entries(all).map(([name, rows]) => [name, picture(rows)]));
      this.heads = pictures(DRAGON_HEADS);
      this.wings = pictures(DRAGON_WINGS);
      this.tails = DRAGON_TAILS.map(picture);
      this.body = picture(DRAGON_BODY);
      this.steps = DRAGON_STEPS.map((rows) => picture([...DRAGON_BODY.slice(0, 8), ...rows]));
      this.curl = picture(DRAGON_CURL);
      this.curlTail = picture(DRAGON_CURL_TAIL);
      this.shell = [EGG_ROWS.slice(0, 7), EGG_ROWS.slice(6)].map((rows) => pictureOf(rows, EGG_COLORS));
      this.x = NEST.x;
      this.y = NEST.y;
      this.side = 1; // where the body looks: 1 is to the people, -1 to the king
      this.headSide = 1;
      this.time = randomBetween(0, 10);
      this.puffs = [];
      this.flapTime = Infinity;
      this.yawnTime = Infinity;
      this.hopTime = Infinity;
      this.restIn(wait === null ? 'sleep' : 'sit');
    }

    // "mood": sleep, lie (curled up, but awake), sit or walk
    restIn(mood) {
      const wasDown = this.mood === 'sleep' || this.mood === 'lie';
      const isDown = mood === 'sleep' || mood === 'lie';
      if (this.mood && wasDown !== isDown) this.hopTime = 0;
      this.mood = mood;
      this.moodTime = 0;
      this.moodLeft = mood === 'walk' ? Infinity : randomBetween(...DRAGON_TIMES[mood]);
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (this.egg) this.listenToEgg(wasHere, delta);
      if (this.age < this.arrivalSeconds) return;
      this.egg = null;
      if (wantsLessMotion.matches) {
        this.mood = hall.isNight ? 'sleep' : 'lie';
        this.moodTime = 1;
        this.headSide = 1;
        return;
      }
      ['time', 'moodTime', 'flapTime', 'yawnTime', 'hopTime'].forEach((key) => { this[key] += delta; });
      this.movePuffs(delta);
      this.look(hall);
      if (this.mood === 'walk') this.walk(delta);
      this.moodLeft -= delta;
      if (hall.isNight) this.goToBed();
      else if (this.moodLeft <= 0 && this.yawnTime > DRAGON_TIMES.yawn && this.flapTime > DRAGON_TIMES.flap) this.changeMood(hall);
    }

    listenToEgg(wasHere, delta) {
      if (!wasHere && this.isHere) sound.play('egg', { volume: 0.3, tone: 3, delay: HATCH.burst - 0.45 });
      const passes = (moment) => this.age >= moment && this.age - delta < moment;
      if (passes(HATCH.burst + 0.2)) sound.play('sneeze', { volume: 0.12, tone: 9, delay: SOUND_AHEAD });
    }

    changeMood(hall) {
      const chance = this.isTired ? 1 : Math.random();
      this.isTired = false;
      if (this.mood === 'sleep') this.restIn('lie');
      else if (this.mood === 'lie') this.wakeFrom(chance);
      else if (chance < 0.35) this.yawn(hall);
      else if (chance < 0.7) this.startWalk();
      else this.restIn('lie');
    }

    wakeFrom(chance) {
      if (chance < 0.45) this.restIn('sleep');
      else this.restIn('sit');
    }

    goToBed() {
      if (this.mood === 'walk' || this.mood === 'sit') this.restIn('lie');
      if (this.mood === 'lie') this.moodLeft = Math.min(this.moodLeft, 0.8);
      if (this.moodLeft <= 0) this.restIn('sleep');
    }

    yawn(hall) {
      this.yawnTime = 0;
      this.moodLeft = randomBetween(4, 8);
      this.isTired = true;
      if (hall.isQuiet) sound.play('hush', { volume: 0.06, tone: 5, delay: 0.5 });
    }

    startWalk() {
      const { from, to } = DRAGON_ROAD;
      const isRight = this.x > (from + to) / 2;
      this.goal = isRight ? randomBetween(from, from + 3) : randomBetween(to - 3, to);
      this.side = Math.sign(this.goal - this.x);
      this.restIn('walk');
    }

    walk(delta) {
      const step = DRAGON_PACE * delta * Math.min(1, 0.4 + Math.abs(this.goal - this.x) / 3);
      this.headSide = this.side;
      if (Math.abs(this.goal - this.x) > step) {
        this.x += this.side * step;
        return;
      }
      this.x = this.goal;
      this.side = 1;
      this.restIn('sit');
    }

    // It looks at whoever speaks, and at the king when he has decided.
    look({ game }) {
      if (this.mood === 'walk') return;
      const { state, reactionLeft } = game;
      const isKingsTurn = state === 'reacting' && reactionLeft > REACTION_SECONDS - 0.9;
      if (isKingsTurn) this.headSide = -1;
      else if (state === 'asking' || state === 'reacting') this.headSide = 1;
      else this.headSide = Math.floor(this.time / 5.3) % 3 === 1 ? -1 : 1;
    }

    // The king says yes: it is happy with everybody.
    cheer() {
      if (this.mood !== 'sit' || this.yawnTime < DRAGON_TIMES.yawn || wantsLessMotion.matches) return;
      this.flapTime = -REACTION_DELAY;
      this.moodLeft = Math.max(this.moodLeft, 3);
      sound.play('whoosh', { volume: 0.05, tone: 7, delay: REACTION_DELAY });
      sound.play('whoosh', { volume: 0.05, tone: 9, delay: REACTION_DELAY + 0.28 });
    }

    movePuffs(delta) {
      const before = this.yawnTime - delta;
      [1.15, 1.32, 1.5].forEach((moment, i) => {
        if (before < moment && this.yawnTime >= moment) this.puffs.push({ x: this.x + this.headSide * 12, y: this.y - 14, side: this.headSide, age: 0, size: 2 + (i === 1) });
      });
      this.puffs.forEach((puff) => { puff.age += delta; });
      if (this.puffs.length > 0) this.puffs = this.puffs.filter(({ age }) => age < 1.6);
    }

    draw(painter, levels, light) {
      if (this.egg) this.drawHatching(painter, light);
      else if (this.age < FLY_IN_SECONDS) this.drawFlyingIn(painter, light);
      else if (this.isHere) this.drawAwakeOrAsleep(painter, light);
      this.puffs.forEach(({ x, y, side, age, size }) => {
        const share = age / 1.6;
        const wide = size + Math.round(share * 1.4);
        painter.faded(0.75 * (1 - share), () => painter.rect(x + side * slowDown(share) * 5, y - share * 9, wide, wide, PUFF_COLORS[Math.floor(share * 3)]));
      });
    }

    drawAwakeOrAsleep(painter, light) {
      if (this.mood === 'sleep' || this.mood === 'lie') this.drawCurled(painter, light);
      else this.drawUpright(painter, light);
    }

    drawCurled(painter, { dim = 0 }) {
      const isAsleep = this.mood === 'sleep';
      const breath = this.breath();
      const lift = this.hopLift();
      const left = this.x - 13;
      const top = this.y - DRAGON_FLOOR - lift;
      const change = smooth(shareOf(this.moodTime, 0, isAsleep ? 0.7 : 0.35));
      const rise = 4 * (isAsleep ? 1 - change : change); // the head
      drawShadow(painter, this.x - 1, this.y - 1, 12, 0.28);
      stampShaded(painter, this.curl.right, left, top + 7 - breath * 0.5, dim);
      const head = this.headPicture(isAsleep);
      const turn = this.headSide < 0 && !isAsleep ? -5 : 0;
      stampShaded(painter, head, left + 12 + turn, top + 11 - rise - breath * (isAsleep ? 0.25 : 0.5), dim);
      stampShaded(painter, this.curlTail.right, left + 3, top + 15, dim);
    }

    // Slow and deep when it sleeps.
    breath() {
      if (wantsLessMotion.matches) return 0;
      return smooth(arch((this.time / (this.mood === 'sleep' ? 3.8 : 2.9)) % 1));
    }

    hopLift() {
      return 2.2 * arch(shareOf(this.hopTime, 0, DRAGON_TIMES.hop));
    }

    headPicture(isAsleep) {
      const yawnShare = shareOf(this.yawnTime, 0.35, 0.95);
      const isBlinking = this.time % 5.7 < 0.14 || (this.yawnTime < DRAGON_TIMES.yawn && yawnShare !== 1);
      let name = isBlinking ? 'blink' : 'awake';
      if (yawnShare > 0 && yawnShare < 1) name = 'yawn';
      if (isAsleep) name = 'asleep';
      return this.heads[name][this.headSide > 0 || isAsleep ? 'right' : 'left'];
    }

    drawUpright(painter, { dim = 0 }) {
      const isWalking = this.mood === 'walk';
      const flap = shareOf(this.flapTime, 0, DRAGON_TIMES.flap);
      const isFlapping = flap > 0 && flap < 1;
      const flight = isFlapping ? 3.4 * arch(flap) : 0;
      const pace = this.time * 6;
      const lift = flight + this.hopLift() + (isWalking ? 0.7 * Math.abs(Math.sin(pace * Math.PI / 2)) : 0);
      const wing = isFlapping ? DRAGON_FLAPS[Math.floor(this.flapTime * 15) % DRAGON_FLAPS.length] : 'folded';
      const body = isWalking ? this.steps[Math.floor(pace) % 2] : this.body;
      drawShadow(painter, this.x, this.y - 1, 9 - lift * 0.5, 0.28);
      this.drawParts(painter, { x: this.x, y: this.y - lift, wing, body, dim });
    }

    drawParts(painter, { x, y, wing, body, dim }) {
      const { side } = this;
      const facing = side > 0 ? 'right' : 'left';
      const top = y - DRAGON_FLOOR;
      const breath = this.breath() * 0.45;
      // every part has its place from the middle of the body, on the side where the dragon looks
      const stampPart = (layer, across, down) => stampShaded(painter, layer, side > 0 ? x + across : x - across - layer.width, top + down, dim);
      const tail = this.tails[Math.floor(this.time / 0.55) % 9 < 3 ? [1, 0, 2][Math.floor(this.time / 0.55) % 3] : 0];
      const wingLayer = this.wings[wing][facing];
      const wingDown = { folded: 6, low: 7, half: 4, high: 1 }[wing];
      stampPart(tail[facing], -13, 11);
      stampPart(wingLayer, 1 - wingLayer.width, wingDown - breath);
      stampPart(body[facing], -6, 7);
      const yawnBack = shareOf(this.yawnTime, 0.2, 0.3) * (1 - shareOf(this.yawnTime, 1.3, 0.3));
      const isTurned = this.headSide !== side;
      const head = this.headPicture(false);
      const headDown = -breath - yawnBack * 1.2;
      if (isTurned) stampShaded(painter, head, (side > 0 ? x - 9 : x - 5), top + headDown, dim);
      else stampPart(head, -4 - yawnBack, headDown);
    }

    // The egg shakes, gets a crack, and the shell falls to both sides.
    drawHatching(painter, light) {
      const { crack, burst } = HATCH;
      const time = Math.max(0, this.age);
      if (time < burst) {
        const strength = 0.8 + time * 0.9;
        const lean = this.isHere ? strength * Math.sin(time * 17) * (0.35 + 0.65 * arch((time * 1.7) % 1)) : 0;
        this.egg.drawStanding(painter, light, clamp(lean, -2, 2), time > crack ? this.egg.cracked : this.egg.eggs);
        return;
      }
      const since = time - burst;
      const fall = shareOf(since, 0, 0.5);
      const fade = 1 - shareOf(since, 0.8, 0.5);
      const pop = overshoot(shareOf(since, 0, 0.35));
      drawShadow(painter, this.x, this.y - 1, 9, 0.28);
      if (fade > 0) painter.faded(fade, () => painter.stamp(this.egg.cushion, NEST.x - 10.5, NEST.y - 7));
      this.drawParts(painter, { x: this.x, y: this.y - 5 + pop * 5 - 5 * arch(shareOf(since, 0.05, 0.45)) - 3 * arch(shareOf(since, 0.7, 0.3)), wing: DRAGON_FLAPS[Math.floor(since * 13) % 4], body: this.body, dim: light.dim ?? 0 });
      if (fade === 0) return;
      painter.faded(fade, () => {
        painter.stamp(this.shell[0], NEST.x - 7 + fall * 15, NEST.y - 19 + fall * 11 - 7 * arch(fall));
        painter.stamp(this.shell[1], NEST.x - 7 - fall * 12, NEST.y - 9 - 4 * arch(fall));
      });
      for (let i = 0; i < 6; i += 1) {
        const age = shareOf(since, noiseAt(i, 5) * 0.2, 0.45);
        if (age > 0 && age < 1) drawStar(painter, NEST.x + (noiseAt(i, 6) - 0.5) * 30, NEST.y - 10 + (noiseAt(i, 7) - 0.5) * 20, age);
      }
    }

    // Without an egg it comes in through the window next to the throne.
    drawFlyingIn(painter, light) {
      if (!this.isHere) return;
      const share = smooth(this.age / FLY_IN_SECONDS);
      const x = 84 + (this.x - 84) * share;
      const y = 62 + (this.y - 62) * share - 10 * arch(share);
      drawShadow(painter, x, this.y - 1, 4 + share * 5, 0.28 * share);
      this.drawParts(painter, { x, y, wing: DRAGON_FLAPS[Math.floor(this.age * 13) % 4], body: this.body, dim: light.dim ?? 0 });
    }

    // At night its breath glows.
    drawLight(painter, darkness) {
      if (darkness < 0.2 || this.mood !== 'sleep' || !this.isHere) return;
      const breath = this.breath();
      const left = this.x - 13;
      const top = this.y - DRAGON_FLOOR;
      const strength = darkness * (0.25 + 0.75 * breath);
      painter.faded(strength * 0.55, () => painter.stamp(this.heads.asleep.right, left + 12, top + 11 - breath * 0.25));
      painter.faded(strength, () => {
        painter.stamp(emberGlow, left + 25 - 6, top + 17 - 6);
        painter.rect(left + 24.5 + breath * 2, top + 16.5, 1, 1, PALETTE.gold[4]);
        painter.rect(left + 25.5 + breath * 3.5, top + 15.5 - breath, 1, 1, PALETTE.orange[4]);
      });
    }
  }
  const emberGlow = drawGlow([6, 4, 2], '255, 170, 80', 0.24);

  // ---- the cat
  // The sill of the window next to the throne, and the lowest of the royal steps.
  const CAT_SILL = { x: 83, y: 69 };
  const CAT_STEP = { x: 73, y: 88 };
  const CAT_WIDTH = 14;

  // Some of the king's other seats stand before the sill. Then the cat lies on the seat, if there is a flat place for it,
  // or it stays on the sill behind it. Every seat is looked at once.
  const catPlaces = new WeakMap();
  const catPlaceOn = (game) => {
    const { seatLayers } = game.room;
    if (!catPlaces.has(seatLayers)) catPlaces.set(seatLayers, findCatPlace(seatLayers, game.kingCorner()));
    return catPlaces.get(seatLayers);
  };
  const findCatPlace = ({ behind, front }, { left, top }) => {
    const seat = new PixelLayer(behind.width, behind.height);
    [behind, front].forEach((layer) => seat.stamp(layer));
    const { data } = seat.context.getImageData(0, 0, seat.width, seat.height);
    const growth = KING_SCALE / ROOM_SCALE;
    const topOf = (x) => { // the highest square of the seat in this column of the room
      const column = Math.floor((x + 0.5 - left) / growth);
      if (column < 0 || column >= seat.width) return VIEW.height;
      for (let y = 0; y < seat.height; y += 1) if (data[(y * seat.width + column) * 4 + 3] === 255) return Math.round(top + y * growth);
      return VIEW.height;
    };
    const topsAround = (x) => Array.from({ length: CAT_WIDTH }, (_, i) => topOf(x - CAT_WIDTH / 2 + i));
    if (Math.min(...topsAround(CAT_SILL.x)) >= CAT_SILL.y) return CAT_SILL;
    for (let { x } = CAT_SILL; x > 73; x -= 1) {
      const tops = topsAround(x);
      const y = Math.max(...tops);
      if (y - Math.min(...tops) <= 1 && y > 45 && y < 90) return { x, y: y + 1 };
    }
    return { ...CAT_SILL, isBehind: true };
  };
  const CAT_TIMES = { sleep: [16, 34], watch: [4, 9], sit: [4, 7], wash: [4, 6.5], move: [50, 95] };
  const CAT_GETS_UP = 0.25; // seconds, the same for lying down
  const CAT_JUMP = { crouch: 0.2, air: 0.42, land: 0.2, height: 5 };
  const ONLY_SHADE = 'only shade';
  const TAIL_SWINGS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

  class Cat extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = 1.2;
      const picture = (rows) => bothSides(pictureOf(rows, CAT_COLORS));
      this.heads = Object.fromEntries(Object.entries(CAT_HEADS).map(([name, rows]) => [name, picture(rows)]));
      this.lying = picture(CAT_LYING);
      this.sitting = picture(CAT_SITTING);
      this.leap = picture(CAT_LEAP);
      this.paw = picture(CAT_PAW);
      this.tails = TAIL_SWINGS.map(drawHangingTail);
      this.place = CAT_SILL; // or on the king's seat, or CAT_STEP
      this.time = randomBetween(0, 20);
      this.jump = null;
      this.untilMove = randomBetween(...CAT_TIMES.move);
      this.poseTime = Infinity; // since it sat up or lay down
      this.start(wait === null ? 'sleep' : 'sit');
    }

    get x() {
      return this.place.x;
    }

    get y() {
      return this.jump ? CAT_STEP.y : this.place.y;
    }

    get isBehind() {
      return this.place.isBehind && !this.jump;
    }

    get isUpright() {
      return this.mood === 'sit' || this.mood === 'wash';
    }

    // "mood": sleep, watch (it lies, but looks around), sit or wash
    start(mood) {
      const wasUpright = this.isUpright;
      this.mood = mood;
      if (wasUpright !== this.isUpright) this.poseTime = 0;
      this.moodTime = 0;
      this.moodLeft = randomBetween(...CAT_TIMES[mood]);
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!wasHere && this.isHere) sound.play('step1', { volume: 0.12, tone: 5, delay: 0.75 });
      if (!this.isHere) return;
      const hasSteps = hall.game.seat === royalSteps && !kingdom.part('stool')?.isHere; // the stool stands on the step of the cat
      const home = catPlaceOn(hall.game);
      const isHome = this.place === home;
      const hasToMove = !isHome && !(this.place === CAT_STEP && hasSteps);
      if (wantsLessMotion.matches) {
        if (hasToMove) this.place = home;
        this.mood = 'sleep';
        this.moodTime = 1;
        return;
      }
      this.time += delta;
      this.moodTime += delta;
      this.poseTime += delta;
      this.moodLeft -= delta;
      this.untilMove -= delta;
      if (this.jump) this.updateJump(delta);
      else if (hasToMove) this.jumpTo(home);
      else if (this.untilMove <= 0 && hall.isQuiet && hasSteps) this.jumpTo(isHome ? CAT_STEP : home);
      else if (hall.guestOfHonour) this.greet();
      else if (hall.mouse && this.mood === 'sleep') this.start('watch');
      else if (this.moodLeft <= 0) this.changeMood();
      this.target = this.targetIn(hall);
    }

    // One sits up straight for the parliament of the mice, and looks at it politely.
    greet() {
      if (this.mood !== 'sit') this.start('sit');
      this.moodLeft = Math.max(this.moodLeft, 1.2);
    }

    changeMood() {
      const next = { sleep: ['watch', 'sit'], watch: ['sleep', 'sleep', 'sit'], sit: ['wash', 'wash', 'watch'], wash: ['sit', 'watch'] }[this.mood];
      this.start(next[Math.floor(Math.random() * next.length)]);
    }

    // What the eyes follow: mice first, then the hen, or whoever speaks. The hen never looks back.
    targetIn({ guestOfHonour, mouse, game }) {
      if (guestOfHonour) return guestOfHonour.x;
      if (mouse) return mouse.x;
      if (game.hen && Math.floor(this.time / 7) % (this.place === CAT_STEP ? 2 : 3) === 0) return game.hen.x;
      if (game.state === 'asking') return game.queue.first.x;
      return this.x;
    }

    jumpTo(place) {
      this.jump = { from: this.place, to: place, time: 0 };
      this.place = place;
      this.untilMove = randomBetween(...CAT_TIMES.move);
      sound.play('step1', { volume: 0.1, tone: 5, delay: CAT_JUMP.crouch + CAT_JUMP.air });
    }

    updateJump(delta) {
      const { crouch, air, land } = CAT_JUMP;
      this.jump.time += delta;
      if (this.jump.time < crouch + air + land) return;
      this.jump = null;
      this.start('watch');
    }

    draw(painter, levels, { dim = 0 }) {
      if (!this.isHere) return;
      if (this.age < this.arrivalSeconds) this.drawArriving(painter);
      else if (this.jump) this.drawJump(painter, dim);
      else if (this.isUpright) this.drawSitting(painter, dim);
      else this.drawLying(painter, dim);
    }

    // It jumps up to the sill from outside, as if it had always lived here.
    drawArriving(painter) {
      const { x, y } = CAT_SILL;
      const up = shareOf(this.age, 0.15, 0.6);
      const height = up < 1 ? 14 * (1 - overshoot(up)) : 0;
      painter.within(72, 30, 20, y - 30, () => {
        if (this.age < 0.75) this.stampCat(painter, { body: this.sitting.right, head: this.heads.watch.right, x: x - 5, y: y + height, headAt: [2, 8], dim: 0 });
      });
      if (this.age >= 0.75) this.stampCat(painter, { body: this.sitting.right, head: this.heads.watch.right, x: x - 5, y: y + arch(shareOf(this.age, 0.75, 0.2)) * 0.6, headAt: [2, 8], dim: 0 });
    }

    // Only its shade in the dark, see drawNight().
    put(painter, layer, x, y, dim) {
      if (dim === ONLY_SHADE) painter.stamp(shadedLayer(layer), x, y);
      else stampShaded(painter, layer, x, y, dim);
    }

    // The lower edge of the body is at y. headAt: how far right and how far over that edge the head begins.
    stampCat(painter, { body, head, x, y, headAt: [across, up], dim }) {
      this.put(painter, body, x, y - body.height + 1, dim);
      this.put(painter, head, x + across, y - up - head.height + 1, dim);
    }

    headLooking() {
      const isBlinking = this.time % 6.3 < 0.15;
      const away = this.target - this.x;
      const name = Math.abs(away) < 9 ? 'watch' : 'side';
      return this.heads[isBlinking ? 'blink' : name][away < -8 ? 'left' : 'right'];
    }

    // The tail hangs over the edge and swings: slowly in a dream, faster when a mouse is about.
    tailSwing() {
      if (wantsLessMotion.matches) return 1;
      const isAwake = this.mood === 'watch';
      const slow = Math.sin(this.time * 1.25);
      return isAwake ? slow * 3.4 + Math.sin(this.time * 2.9) * 0.6 : slow * 1.6;
    }

    drawLying(painter, dim) {
      const { x, y } = this.place;
      const isAsleep = this.mood === 'sleep' || wantsLessMotion.matches;
      const raised = isAsleep ? 1 - smooth(shareOf(this.moodTime, 0, 0.6)) : smooth(shareOf(this.moodTime, 0, 0.4));
      const breath = wantsLessMotion.matches ? 0 : 0.4 * smooth(arch((this.time / 3.4) % 1));
      const tail = this.tails[clamp(Math.round(this.tailSwing()), -4, 4) + 4];
      const head = isAsleep ? this.heads.asleep.right : this.headLooking();
      const settling = 5 * (1 - smooth(shareOf(this.poseTime, 0, CAT_GETS_UP)));
      this.put(painter, tail, x - 11, y - 2, dim);
      this.put(painter, this.lying.right, x - 8, y - this.lying.right.height + 1 - breath, dim);
      this.put(painter, head, x - 1, y - head.height + 1 - raised * 3 - settling - breath * (isAsleep ? 0.4 : 1), dim);
    }

    drawSitting(painter, dim) {
      const { x, y } = this.place;
      const lick = this.moodTime * 2.1;
      const isWashing = this.mood === 'wash' && lick % 5 < 4; // with a break after every four strokes
      const stroke = isWashing ? Math.sin(lick * 2 * Math.PI) : 0;
      const head = isWashing ? this.heads.blink.right : this.headLooking();
      const rising = 5 * (1 - smooth(shareOf(this.poseTime, 0, CAT_GETS_UP)));
      const left = x - 5;
      this.put(painter, this.tails[clamp(Math.round(this.tailSwing()), -4, 4) + 4], left - 5, y - 2, dim);
      this.stampCat(painter, { body: this.sitting.right, head, x: left, y, headAt: [2, 8 - rising - (isWashing ? 0.8 + stroke * 0.4 : 0)], dim });
      if (isWashing && rising === 0) this.put(painter, this.paw.right, left + 7.5, y - 13 + stroke * 1.1, dim);
    }

    drawJump(painter, dim) {
      const { from, to, time } = this.jump;
      const { crouch, air, height } = CAT_JUMP;
      const share = shareOf(time, crouch, air);
      const side = to.x >= from.x ? 'right' : 'left';
      const isInAir = share > 0 && share < 1;
      if (isInAir) {
        const x = from.x + (to.x - from.x) * share;
        const y = from.y + (to.y - from.y) * smooth(share) - height * arch(share);
        const headAcross = side === 'right' ? 11 : -3;
        this.put(painter, this.leap[side], x - 8, y - 8, dim);
        this.put(painter, this.heads.watch[side], x - 8 + headAcross, y - 12, dim);
        return;
      }
      const place = share === 0 ? from : to;
      const squash = share === 0 ? smooth(shareOf(time, 0, crouch)) : 1 - smooth(shareOf(time, crouch + air, CAT_JUMP.land));
      const head = this.heads.watch[side];
      this.put(painter, this.tails[4], place.x - (side === 'right' ? 11 : 2), place.y - 2, dim);
      this.put(painter, this.lying[side], place.x - 8, place.y - this.lying.right.height + 1, dim);
      this.put(painter, head, place.x - (side === 'right' ? 1 : 10), place.y - head.height + 1 - 3 + squash * 2, dim);
    }

    // Its back and head stand out against the window.
    drawNight(painter, darkness) {
      if (this.place === CAT_STEP || this.age < this.arrivalSeconds) return;
      painter.within(72, 40, 20, 23, () => painter.faded(darkness * 0.8, () => this.draw(painter, null, { dim: ONLY_SHADE })));
    }

    // Its eyes shine in the dark.
    drawLight(painter, darkness) {
      if (darkness < 0.7 || !this.isHere || this.time % 3.1 < 0.2) return;
      const { x, y } = this.place;
      [[3, 0], [6, 0]].forEach(([across]) => painter.faded((darkness - 0.7) * 3, () => painter.rect(x + across, y - 6, 1, 1, CAT_COLORS.E)));
    }
  }

  // A mouse that lives behind the steps. It is only there when there is somebody to look at it.
  const MOUSE_ROAD = { from: 79, to: 215, y: 76, pace: 30 };
  class Mouse {
    constructor() {
      this.frames = MOUSE_FRAMES.map((rows) => bothSides(pictureOf(rows, MOUSE_COLORS)));
      this.x = MOUSE_ROAD.from;
      this.time = 0;
      this.restLeft = 0;
      this.goal = randomBetween(100, 118);
      this.pauses = 2;
    }

    get isGone() {
      return this.x >= MOUSE_ROAD.to;
    }

    // It runs a bit, stops and listens, and then runs all the way along the wall.
    update(delta) {
      this.time += delta;
      if (this.restLeft > 0) {
        this.restLeft -= delta;
        return;
      }
      this.x += MOUSE_ROAD.pace * delta;
      if (this.x < this.goal) return;
      this.restLeft = randomBetween(0.7, 1.6);
      this.pauses -= 1;
      this.goal = this.pauses > 0 ? this.goal + randomBetween(14, 26) : Infinity;
    }

    draw(painter) {
      const isRunning = this.restLeft <= 0;
      const frame = this.frames[isRunning ? Math.floor(this.time * 14) % 2 : 0].right;
      const sniff = isRunning ? 0 : 0.35 * Math.sin(this.time * 16) ** 2;
      painter.stamp(frame, this.x - 4, MOUSE_ROAD.y - 5 - sniff);
    }
  }

  // ---- the ghost
  const GHOST_HEIGHT = 27;
  const GHOST_ROOM = { from: 60, to: 200, y: 72 };
  const GHOST_PACE = 4.6;
  const GHOST_STRENGTH = 0.56;
  const GHOST_FADE = 1.6;
  const GHOST_WINDOW = { from: 62, to: 126, y: 66 };

  class Ghost extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = 0;
      const outline = mixColors(GHOST_COLORS[0], PALETTE.purple[1], 0.45);
      this.frames = GHOST_HEMS.map((hem) => bothSides(pictureOf([...GHOST_ROWS, ...hem], GHOST_COLORS, outline)));
      this.time = randomBetween(0, 10);
      this.walk = null; // { isOutside, x, side, time, length }
      this.untilWalk = wait === null ? randomBetween(12, 40) : 4;
    }

    update(delta, hall) {
      this.grow(delta, hall);
      if (!this.isHere) return;
      if (wantsLessMotion.matches) {
        this.walk = hall.evening > 0.5 ? { isOutside: false, x: 116, side: 1, time: 5, length: 10 } : null;
        return;
      }
      this.time += delta;
      if (this.walk) this.drift(delta, hall);
      else this.waitFor(delta, hall);
    }

    waitFor(delta, hall) {
      const isEvening = hall.evening > 0.3;
      this.untilWalk -= isEvening ? delta * 5 : delta;
      if (this.untilWalk > 0 || hall.game.state === 'morning') return;
      if (isEvening) this.appear(false, Math.random() < 0.6 ? randomBetween(60, 76) : randomBetween(186, 200), randomBetween(16, 24));
      else this.appear(true, Math.random() < 0.5 ? GHOST_WINDOW.from : GHOST_WINDOW.to, 13);
    }

    appear(isOutside, x, length) {
      const { from, to } = isOutside ? GHOST_WINDOW : GHOST_ROOM;
      this.walk = { isOutside, x, side: x < (from + to) / 2 ? 1 : -1, time: 0, length };
    }

    drift(delta) {
      const { walk } = this;
      walk.time += delta;
      walk.x += walk.side * GHOST_PACE * delta * (0.75 + 0.25 * Math.sin(this.time * 0.9));
      if (walk.time < walk.length) return;
      this.walk = null;
      this.untilWalk = randomBetween(45, 100);
    }

    draw(painter, isOutside, share = 1) {
      const { walk, time } = this;
      if (!walk || walk.isOutside !== isOutside) return;
      const frame = this.frames[[0, 1, 0, 2][Math.floor(time / 0.42) % 4]][walk.side > 0 ? 'right' : 'left'];
      const bob = wantsLessMotion.matches ? 0 : Math.sin(time * 1.3) * 1.1;
      const strength = share * GHOST_STRENGTH * smooth(shareOf(walk.time, 0, GHOST_FADE)) * smooth(1 - shareOf(walk.time, walk.length - GHOST_FADE, GHOST_FADE));
      const floor = isOutside ? GHOST_WINDOW.y : GHOST_ROOM.y;
      painter.faded(strength, () => painter.stamp(frame, walk.x - 9, floor - GHOST_HEIGHT + bob));
    }
  }

  // ---- flags
  const FLAG_PINS = [73, 98, 131, 164, 197, 230];
  const ROPE_Y = 11;
  const ROPE_SAG = 4;
  const FLAG_GAP = 6.4;
  const UNROLL_SECONDS = 1.4;

  class Flags extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = UNROLL_SECONDS;
      this.time = 0;
      const colors = [PALETTE.red, mixRamp(PALETTE.gold, PALETTE.plaster[4], 0.35)];
      this.flags = colors.map((ramp) => [-2, -1, 0, 1, 2].map((lean) => tintDecor(drawFlag(ramp, lean))));
      let count = 0;
      this.swags = FLAG_PINS.slice(1).map((right, i) => {
        const left = FLAG_PINS[i];
        const swag = this.hang(left, right, count);
        count += swag.flags.length;
        return swag;
      });
    }

    hang(left, right, firstNumber) {
      const width = right - left;
      const sagAt = (x) => ROPE_Y + Math.round(ROPE_SAG * arch((x - left) / width) * (width / 33));
      const rope = new PixelLayer(width + 12, 24);
      for (let x = left; x <= right; x += 1) rope.rect(x - left + 6, sagAt(x), 1, 1, PALETTE.brown[1]);
      tintDecor(rope);
      const amount = Math.floor((width - 2) / FLAG_GAP);
      const flags = Array.from({ length: amount }, (_, i) => {
        const x = Math.round(left + ((i + 0.5) / amount) * width);
        return { x: x - 5, y: sagAt(x), pictures: this.flags[(firstNumber + i) % 2] };
      });
      const still = new PixelLayer(rope.width, rope.height);
      still.stamp(rope);
      flags.forEach(({ x, y, pictures }) => still.stamp(pictures[2], x - left + 6, y));
      return { left, right, rope, flags, still, wind: 0 };
    }

    // Somebody who walks by makes a little wind.
    update(delta, hall) {
      this.grow(delta, hall);
      if (wantsLessMotion.matches) return;
      this.time += delta;
      const walkers = hall.walkers;
      this.swags.forEach((swag) => {
        const isWindy = walkers.some((x) => x > swag.left - 8 && x < swag.right + 8);
        swag.wind = clamp(swag.wind + (isWindy ? delta * 1.6 : -delta * 0.55), 0, 1);
      });
    }

    draw(painter) {
      if (!this.isHere) return;
      if (this.age >= UNROLL_SECONDS) {
        this.drawAll(painter);
        return;
      }
      const edge = Math.round(FLAG_PINS[0] + smooth(this.age / UNROLL_SECONDS) * (VIEW.width - FLAG_PINS[0] + 4));
      painter.within(FLAG_PINS[0] - 6, 0, edge - FLAG_PINS[0] + 6, 30, () => this.drawAll(painter));
      drawStar(painter, edge, 13, 0.5);
    }

    drawAll(painter) {
      this.swags.forEach((swag, i) => {
        if (swag.wind < 0.05) painter.stamp(swag.still, swag.left - 6, 0);
        else this.drawWindy(painter, swag, i);
      });
    }

    drawWindy(painter, { left, rope, flags, wind }, number) {
      painter.stamp(rope, left - 6, 0);
      flags.forEach(({ x, y, pictures }, i) => {
        const lean = wind * 2.2 * Math.sin(this.time * 5.4 - (number * 5 + i) * 0.9);
        painter.stamp(pictures[clamp(Math.round(lean), -2, 2) + 2], x, y);
      });
    }

    drawNight(painter, darkness, shade) {
      if (!this.isHere) return;
      painter.faded(darkness, () => this.swags.forEach(({ still, left }) => painter.stamp(nightPiece(still, shade, left - 6, 0), left - 6, 0)));
    }
  }

  // The night only covers the hall, not what one sees through the windows. A thing that hangs before a window gets the
  // missing part of the shade.
  const nightPieces = new WeakMap();
  const nightPiece = (layer, shade, x, y) => {
    if (!nightPieces.has(shade)) nightPieces.set(shade, new Map());
    const known = nightPieces.get(shade);
    if (!known.has(layer)) {
      const piece = new PixelLayer(layer.width, layer.height);
      piece.stamp(layer);
      piece.context.globalCompositeOperation = 'source-in';
      piece.rect(0, 0, piece.width, piece.height, `rgb(${NIGHT_COLOR})`);
      piece.context.globalCompositeOperation = 'destination-out';
      piece.stamp(shade, -x, -y);
      known.set(layer, piece);
    }
    return known.get(layer);
  };

  // ---- lanterns
  const LANTERN_PLACES = [
    { x: 72, y: 15, ramp: PALETTE.orange }, { x: 98, y: 17, ramp: PALETTE.red }, { x: 131, y: 14, ramp: PALETTE.gold },
    { x: 164, y: 17, ramp: PALETTE.orange }, { x: 197, y: 14, ramp: PALETTE.red },
  ];
  const LANTERN_FALL = 0.5; // seconds
  const LANTERN_GLOW = [13, 9, 6];

  class Lanterns extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = 1.3;
      this.time = randomBetween(0, 20);
      this.glow = drawGlow(LANTERN_GLOW, '255, 196, 92', 0.12);
      this.string = SOFT_OUTLINE;
      this.lanterns = LANTERN_PLACES.map(({ x, y, ramp }) => ({ x, y, dark: tintDecor(drawLantern(ramp, false)), lit: drawLantern(ramp, true) }));
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!wasHere && this.isHere) sound.play('panel', { volume: 0.12, tone: 4 });
      this.time += delta;
      this.evening = hall.evening;
    }

    // Where a lantern hangs just now. They come down one after the other, and hardly swing.
    placeOf({ x, y }, i) {
      const fall = shareOf(this.age, i * 0.17, LANTERN_FALL);
      const swing = wantsLessMotion.matches ? 0 : 0.45 * Math.sin(this.time * (0.8 + i * 0.07) + i * 2.1);
      return { left: x - 5 + swing, top: y - 24 * (1 - overshoot(fall)) };
    }

    // One after the other gets lit in the evening. The light trembles a little.
    lightOf(i) {
      const share = shareOf(this.evening, i * 0.17, 0.2);
      if (wantsLessMotion.matches) return share;
      return share * (0.93 + 0.07 * Math.sin(this.time * 7.3 + i * 4) * Math.sin(this.time * 3.1 + i));
    }

    draw(painter) {
      if (!this.isHere) return;
      this.lanterns.forEach((lantern, i) => {
        const { left, top } = this.placeOf(lantern, i);
        if (top < -8) return;
        painter.rect(left + 5, 10, 1, Math.max(0, top - 9), this.string);
        painter.stamp(lantern.dark, left, top);
      });
    }

    drawLight(painter) {
      if (!this.isHere || this.evening === 0) return;
      this.lanterns.forEach((lantern, i) => {
        const light = this.lightOf(i);
        if (light === 0) return;
        const { left, top } = this.placeOf(lantern, i);
        painter.faded(light, () => {
          painter.stamp(this.glow, left + 5.5 - LANTERN_GLOW[0] - 0.5, top + 5.5 - LANTERN_GLOW[0]);
          painter.stamp(lantern.lit, left, top);
        });
      });
    }
  }

  // ---- the bean
  const POT = { x: 98, y: 78 };
  const STALK_TOP = -CEILING_HEIGHT;
  const GROWTH_SECONDS = 1.7;
  const middleOfStalk = (y) => Math.round(1.3 * Math.sin(y / 6.5));
  // Leaves: height, side, kind.
  const BEAN_LEAVES = {
    1: [[66, 1, 'small'], [66, -1, 'small']],
    2: [[62, 1, 'small'], [58, -1, 'small'], [53, 1, 'big'], [48, -1, 'big'], [43, 1, 'small']],
    3: [[63, 1, 'big'], [58, -1, 'small'], [54, 1, 'small'], [49, -1, 'big'], [43, 1, 'big'], [37, -1, 'small'], [33, 1, 'small'], [31, -1, 'big'], [9, 1, 'big'], [6, -1, 'big'], [2, 1, 'small']],
  };
  const BEAN_TOPS = { 1: 65, 2: 41, 3: STALK_TOP };

  const drawStalk = (stage) => {
    const layer = new PixelLayer(27, VIEW.height + CEILING_HEIGHT);
    const leaf = PALETTE.leaf;
    const middle = 13;
    const row = (y) => y + CEILING_HEIGHT;
    const top = BEAN_TOPS[stage];
    if (stage === 3) { // the hole in the ceiling
      [[-6, 12, 0], [-7, 14, 1], [-6, 13, 2], [-5, 10, 3], [-4, 5, 4]].forEach(([x, width, y]) => layer.rect(middle + x, y, width, 1, PALETTE.brown[0]));
    }
    layer.outlined((part) => {
      for (let y = top; y < POT.y - 7; y += 1) {
        const x = middle + (stage === 1 ? 0 : middleOfStalk(y));
        if (stage < 3) {
          part.rect(x, row(y), 1, 1, leaf[y % 5 === 0 ? 3 : 2]);
          continue;
        }
        const half = y > 60 ? 3 : 2;
        part.rect(x - half, row(y), half * 2 + 1, 1, leaf[2]);
        part.rect(x - half, row(y), 1, 1, leaf[3]);
        part.rect(x + half, row(y), 1, 1, leaf[1]);
        const turn = ((y + 100) % 9) / 9; // a second stem winds around the first one
        const across = Math.round((turn * 2 - 1) * half);
        part.rect(x + across, row(y), 2, 1, leaf[turn < 0.7 ? 3 : 1]);
      }
    });
    if (stage === 2) layer.outlined((part) => part.map(FLOWER_ROWS, FLOWER_COLORS, middle - 3 + middleOfStalk(top), row(top) - 5));
    layer.outlined((part) => part.map(POT_ROWS, POT_COLORS, middle - 5, row(POT.y) - 7));
    return tintDecor(layer);
  };

  class Bean extends Keepsake {
    constructor(wait, stage, before = null) {
      super(wait);
      this.stage = stage;
      this.before = wait === null ? null : before; // the smaller plant that stands here until this one grows
      this.arrivalSeconds = before ? GROWTH_SECONDS + 0.4 : UNVEIL_SECONDS;
      this.time = randomBetween(0, 20);
      this.stalk = drawStalk(stage);
      this.leaves = Object.fromEntries(Object.entries(LEAF_ROWS).map(([size, frames]) => [size, frames.map((rows) => bothSides(tintDecor(pictureOf(rows, rampLetters(PALETTE.leaf)))))]));
    }

    update(delta, hall) {
      const wasHere = this.isHere;
      this.grow(delta, hall);
      if (!wasHere && this.isHere && this.before) sound.play('squirrel', { volume: 0.12, tone: -4 });
      this.time += delta;
      if (this.age > this.arrivalSeconds) this.before = null;
    }

    draw(painter) {
      if (!this.isHere || (this.before && this.age < 0.1)) {
        this.before?.draw(painter);
        return;
      }
      if (this.age >= this.arrivalSeconds) this.drawPlant(painter, -Infinity);
      else if (!this.before) unveil(painter, { x: POT.x - 10, y: BEAN_TOPS[this.stage] - 8, width: 20, height: POT.y - BEAN_TOPS[this.stage] + 9 }, this.age, () => this.drawPlant(painter, -Infinity));
      else this.drawGrowing(painter);
    }

    // It pushes up from the height of the plant before it, and the leaves open when it has passed them.
    drawGrowing(painter) {
      const from = BEAN_TOPS[this.before.stage] - 3;
      const to = BEAN_TOPS[this.stage] - 6;
      const tip = from + (to - from) * smooth(shareOf(this.age, 0.1, GROWTH_SECONDS));
      painter.within(POT.x - 14, tip, 28, VIEW.height, () => this.drawPlant(painter, tip));
      const [leaf] = this.leaves.small;
      const middle = POT.x + middleOfStalk(tip);
      painter.stamp(leaf.right, middle, tip - 3);
      painter.stamp(leaf.left, middle - 5, tip - 2);
    }

    drawPlant(painter, tip) {
      painter.stamp(this.stalk, POT.x - 13, STALK_TOP);
      this.eachLeaf(tip, (leaf, x, y) => painter.stamp(leaf, x, y));
    }

    // Leaves above "tip" are not open yet.
    eachLeaf(tip, paint) {
      BEAN_LEAVES[this.stage].forEach(([y, side, size], i) => {
        if (y < tip) return;
        const open = overshoot(clamp((y - tip) / 14, 0, 1));
        const wave = wantsLessMotion.matches ? 0 : Math.sin(this.time * (0.9 + (i % 3) * 0.17) + i * 1.9);
        const frame = wave > 0.55 ? 2 : wave < -0.55 ? 1 : 0;
        const leaf = this.leaves[size][frame][side > 0 ? 'right' : 'left'];
        const stem = this.stage === 1 ? 0 : middleOfStalk(y);
        const reach = this.stage === 3 ? 2 : 0;
        const x = side > 0 ? POT.x + stem + reach + (open - 1) * leaf.width : POT.x + stem + 1 - reach - leaf.width - (open - 1) * leaf.width;
        paint(leaf, x, y - 3 - wave * 0.3);
      });
    }

    // The leaves reach a bit over both windows.
    drawNight(painter, darkness) {
      if (!this.isHere) return;
      [WINDOWS[2], WINDOWS[3]].forEach(({ x, width, top }) => painter.within(x - width / 2, top, width, 62 - top, () => {
        painter.faded(darkness, () => this.eachLeaf(-Infinity, (leaf, left, y) => painter.stamp(shadedLayer(leaf), left, y)));
      }));
    }
  }

  // ---- the balloon
  const BALLOON_ROAD = { from: -14, to: 226, y: 15, pace: 2.1 };
  const BALLOON_REST = [30, 75]; // seconds until it comes again
  const FLAME = { every: [6, 12], seconds: 0.9 };

  class Balloon extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = 0;
      this.picture = drawBalloon();
      pale(this.picture);
      this.glow = new PixelLayer(this.picture.width, this.picture.height);
      this.glow.context.drawImage(this.picture.canvas, 0, 0, 21, 20, 0, 0, 21, 20);
      this.glow.context.globalCompositeOperation = 'source-in';
      this.glow.rect(0, 0, 21, 30, 'rgb(255, 214, 120)');
      this.x = wait === null ? randomBetween(30, 180) : 58;
      this.time = randomBetween(0, 30);
      this.restLeft = 0;
      this.untilFlame = randomBetween(1, 4);
      this.flameTime = Infinity;
      this.waveTime = Infinity;
      this.untilWave = randomBetween(2, 6);
    }

    get isSeen() {
      return WINDOWS.some(({ x, width }) => Math.abs(this.x - x) < width / 2 + 3);
    }

    update(delta, hall) {
      this.grow(delta, hall);
      if (!this.isHere) return;
      if (wantsLessMotion.matches) {
        this.x = 148;
        return;
      }
      if (this.restLeft > 0) {
        if (!hall.isTrainOut) this.restLeft -= delta;
        return;
      }
      ['time', 'flameTime', 'waveTime'].forEach((key) => { this[key] += delta; });
      this.x += BALLOON_ROAD.pace * delta;
      this.untilFlame -= delta;
      if (this.untilFlame <= 0) {
        this.untilFlame = randomBetween(...FLAME.every);
        this.flameTime = 0;
        if (this.isSeen) sound.play('whoosh', { volume: 0.035, tone: -9 });
      }
      this.untilWave -= delta;
      if (this.untilWave <= 0 && this.isSeen) {
        this.untilWave = randomBetween(9, 16);
        this.waveTime = 0;
      }
      if (this.x < BALLOON_ROAD.to) return;
      this.x = BALLOON_ROAD.from;
      this.restLeft = randomBetween(...BALLOON_REST);
    }

    get isAway() {
      return !this.isHere || this.restLeft > 0;
    }

    // Now something else may be seen in the sky.
    makeRoom() {
      this.x = BALLOON_ROAD.from;
      this.restLeft = BALLOON_REST[0];
    }

    draw(painter) {
      if (this.isAway) return;
      const y = BALLOON_ROAD.y + (wantsLessMotion.matches ? 0 : 1.7 * Math.sin(this.time / 5));
      const left = this.x - 10;
      painter.stamp(this.picture, left, y);
      this.drawPassenger(painter, left, y);
      const flame = shareOf(this.flameTime, 0, FLAME.seconds);
      if (flame === 0 || flame === 1) return;
      const flicker = Math.floor(this.flameTime * 14) % 2;
      painter.faded(0.45 * smooth(arch(flame)), () => painter.stamp(this.glow, left, y));
      painter.rect(left + 10, y + 21 - flicker, 1, 2 + flicker, PALETTE.gold[4]);
      painter.rect(left + 9 + flicker * 2, y + 21, 1, 1, PALETTE.orange[3]);
    }

    drawPassenger(painter, left, y) {
      const wave = shareOf(this.waveTime, 0, 2.4);
      const skin = GIANT_SKIN[2];
      painter.rect(left + 9, y + 21, 2, 1, FAR.red[2]);
      painter.rect(left + 9, y + 22, 2, 1, skin);
      painter.rect(left + 9, y + 23, 2, 1, FAR.blue[2]);
      if (wave === 0 || wave === 1) return;
      const up = Math.floor(this.waveTime * 5) % 2;
      painter.rect(left + 11, y + 23 - up, 1, 1, skin);
      painter.rect(left + 12, y + 22 - up, 1, 1, skin);
    }
  }

  // ---- the giant
  const GIANT = { x: 83, y: 19, handX: 113 }; // the top of the little tree on his head, and the window where he waves
  const GIANT_SINK = 40; // squares under the hills
  const GIANT_LIES_DOWN = 1.7; // seconds for one half of the way
  const GIANT_WAVE = { seconds: 4.6, up: 0.7, down: 0.7 };
  const GIANT_SCRATCHES = 2.6;

  class Giant extends Keepsake {
    constructor(wait) {
      super(wait);
      this.arrivalSeconds = 0;
      this.body = pale(drawGiantBody());
      this.head = pale(pictureOf(GIANT_HEAD, GIANT_COLORS, GIANT_EDGE));
      this.eyes = Object.fromEntries(Object.entries(GIANT_EYES).map(([name, rows]) => [name, pale(pictureOf(rows, GIANT_COLORS, null))]));
      this.arms = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((lean) => pale(drawGiantArm(lean)));
      this.scratch = pale(pictureOf(GIANT_SCRATCH, rampLetters(GIANT_SKIN), GIANT_EDGE));
      this.asleep = drawGiantAsleep();
      Object.values(this.asleep).forEach(pale);
      this.birds = Object.fromEntries(Object.entries(BIRD_ROWS).map(([name, rows]) => [name, bothSides(pale(pictureOf(rows, BIRD_COLORS, null)))]));
      this.lying = wait === null ? 0 : 0.5; // 0: he sits, 1: he lies down; in between he is under the hills
      this.time = randomBetween(0, 20);
      this.scratchTime = Infinity;
      this.untilScratch = randomBetween(15, 35);
      this.waveTime = Infinity;
      this.wavedOn = 0; // the day
      this.waveAfter = Math.floor(randomBetween(1, 4)); // so many answers
      this.flights = [Infinity, Infinity];
      this.untilFlight = [randomBetween(6, 14), randomBetween(12, 25)];
    }

    // On his hair, his shoulders and, when he sleeps, on the hill that he is.
    wearSnow() {
      const deep = (x) => 1 + (x % 5 < 3);
      [this.head, this.body].forEach((layer) => coverWithSnow(layer, deep));
      coverWithSnow(this.asleep.belly, (x) => 7 + Math.round(3 * noiseAt(x >> 1, 4)));
      [this.asleep.head, this.asleep.feet].forEach((layer) => coverWithSnow(layer, deep));
    }

    update(delta, hall) {
      this.grow(delta, hall);
      if (!this.isHere) return;
      const isTired = hall.isNight && !hall.isLight;
      if (wantsLessMotion.matches) {
        this.lying = isTired ? 1 : 0;
        return;
      }
      ['time', 'scratchTime', 'waveTime'].forEach((key) => { this[key] += delta; });
      const step = delta / (GIANT_LIES_DOWN * 2);
      this.lying = clamp(this.lying + (isTired ? step : -step), 0, 1);
      this.flyAround(delta);
      this.watchedX = hall.passerBy?.x ?? null;
      if (this.lying === 0) this.moveArms(delta, hall);
    }

    moveArms(delta, { game }) {
      this.untilScratch -= delta;
      const isFree = this.waveTime > GIANT_WAVE.seconds && this.scratchTime > GIANT_SCRATCHES;
      const isTimeToWave = game.day !== this.wavedOn && game.decisions >= this.waveAfter && game.state === 'arriving';
      if (!isFree) return;
      if (isTimeToWave) {
        this.wavedOn = game.day;
        this.waveAfter = Math.floor(randomBetween(1, 5));
        this.waveTime = 0;
        this.scareBirds();
      } else if (this.untilScratch <= 0) {
        this.untilScratch = randomBetween(35, 70);
        this.scratchTime = 0;
        this.scareBirds();
      }
    }

    scareBirds() {
      this.flights = this.flights.map((time) => (time === Infinity ? 0 : time));
    }

    flyAround(delta) {
      this.flights = this.flights.map((time, i) => {
        if (time < 5 + i) return time + delta;
        this.untilFlight[i] -= delta;
        if (this.untilFlight[i] > 0) return Infinity;
        this.untilFlight[i] = randomBetween(18, 40);
        return 0;
      });
    }

    draw(painter) {
      if (!this.isHere) return;
      if (this.lying < 0.5) this.drawSitting(painter, smooth(this.lying * 2) * GIANT_SINK);
      if (this.lying > 0.5) this.drawLying(painter, smooth((1 - this.lying) * 2) * 28);
    }

    drawSitting(painter, sunk) {
      const breath = wantsLessMotion.matches ? 0 : 0.5 * smooth(arch((this.time / 5.5) % 1));
      const top = GIANT.y + sunk;
      const scratch = shareOf(this.scratchTime, 0, GIANT_SCRATCHES);
      const isScratching = scratch > 0 && scratch < 1;
      const tilt = isScratching ? smooth(arch(scratch)) : 0;
      painter.stamp(this.body, GIANT.x - 32, top + 21 - breath * 0.5);
      painter.stamp(this.head, GIANT.x - 11 - tilt, top - breath + tilt * 0.7);
      painter.stamp(this.eyes[this.eyesNow(isScratching)], GIANT.x - 5 - tilt, top + 10 - breath + tilt * 0.7);
      if (isScratching) this.drawScratching(painter, scratch, top - breath);
      this.drawWaving(painter, sunk);
      this.drawBirds(painter, top - breath + tilt * 0.7);
    }

    eyesNow(isScratching) {
      if (this.time % 5.9 < 0.16 || (this.time + 0.4) % 23 < 0.16 || isScratching) return 'closed';
      if (this.watchedX !== null && this.watchedX !== undefined) return this.watchedX < GIANT.x - 12 ? 'left' : this.watchedX > GIANT.x + 12 ? 'right' : 'middle';
      return ['middle', 'right', 'right', 'middle', 'left'][Math.floor(this.time / 4.7) % 5];
    }

    drawScratching(painter, scratch, top) {
      const up = smooth(shareOf(scratch, 0, 0.18)) * (1 - smooth(shareOf(scratch, 0.82, 0.18)));
      const rub = up === 1 ? Math.sin(this.scratchTime * 17) * 0.8 : 0;
      painter.stamp(this.scratch, GIANT.x + 1 + rub, top + 6 + (1 - up) * 26);
    }

    drawWaving(painter, sunk) {
      const { seconds, up, down } = GIANT_WAVE;
      const time = this.waveTime;
      if (time >= seconds) return;
      const raised = smooth(shareOf(time, 0, up)) * (1 - smooth(shareOf(time, seconds - down, down)));
      const swing = 5 * Math.sin((time - up) * 5.2) * shareOf(time, up * 0.6, 0.3) * (1 - shareOf(time, seconds - down * 1.4, 0.4));
      painter.stamp(this.arms[Math.round(swing) + 5], GIANT.handX - 15, 19 + sunk + (1 - raised) * 38);
    }

    // They sit in his hair, fly a round and come back.
    drawBirds(painter, top) {
      [{ x: 3, y: 9, side: 1 }, { x: 15, y: 9, side: -1 }].forEach((seat, i) => {
        const time = this.flights[i];
        const length = 5 + i;
        const home = { x: GIANT.x - 11 + seat.x, y: top + seat.y - 5 };
        if (time >= length) {
          const isPecking = (this.time + i * 3) % 4 < 0.25;
          painter.stamp(this.birds.sits[seat.side > 0 ? 'right' : 'left'], home.x, home.y + (isPecking ? 0.8 : 0));
          return;
        }
        const angle = smooth(time / length) * 2 * Math.PI * (i ? -1 : 1);
        const x = home.x + 24 * Math.sin(angle) * (1 + 0.4 * i);
        const y = home.y - 8 * Math.sin(angle / 2) + 3 * Math.sin(angle * 3) * Math.sin(angle / 2);
        const isLeft = Math.cos(angle) * (i ? -1 : 1) < 0;
        const wings = ['up', 'flat', 'down', 'flat'][Math.floor(time * 11 + i) % 4];
        painter.stamp(this.birds[wings][isLeft ? 'left' : 'right'], x, y);
      });
    }

    // Under the moon he is one more hill, with a nose.
    drawLying(painter, sunk) {
      const breath = wantsLessMotion.matches ? 0 : smooth(arch((this.time / 4.4) % 1));
      const { head, belly, feet } = this.asleep;
      painter.stamp(feet, 136, 34 + sunk);
      painter.stamp(belly, 89, 34 + sunk - breath * 1.6);
      painter.stamp(head, 66, 30 + sunk - breath * 0.4);
    }
  }

  // ---- the lighthouse and the kitchen chimney
  const LIGHTHOUSE = { x: 216, y: 47, turn: 6.5, sweep: 3, from: 3, to: 32, half: 2.6 }; // seconds and degrees
  const slopeOf = (degrees) => Math.tan((degrees * Math.PI) / 180);

  class Lighthouse {
    constructor() {
      this.time = 0;
      this.columns = WINDOWS.flatMap(({ x, width }) => Array.from({ length: width }, (_, i) => x - width / 2 + i));
    }

    update(delta) {
      this.time += delta;
    }

    drawLight(painter, darkness) {
      const { x, y, turn, sweep, from, to, half } = LIGHTHOUSE;
      const share = wantsLessMotion.matches ? 0.5 : shareOf(this.time % turn, 0, sweep);
      const strength = arch(share) * shareOf(darkness, 0.1, 0.25);
      if (strength === 0) return;
      const angle = from + (to - from) * share;
      const [low, high] = [slopeOf(angle - half), slopeOf(angle + half)];
      painter.faded(strength, () => this.columns.forEach((column) => {
        const distance = x - column;
        const top = Math.round(y - distance * high);
        const bottom = Math.round(y - distance * low);
        if (bottom > 12) painter.rect(column, top, 1, bottom - top, 'rgba(255, 238, 176, 0.42)');
      }));
    }
  }

  const KITCHEN = { x: 10, y: 52 };
  class KitchenSmoke {
    constructor() {
      this.time = randomBetween(0, 9);
      this.house = new PixelLayer(20, 24);
      this.house.outlined((part) => {
        part.rect(12, 2, 4, 10, FAR.wall[1]);
        part.rect(12, 2, 1, 10, FAR.wall[2]);
        part.rect(11, 1, 6, 2, FAR.wall[3]);
        for (let y = 0; y < 8; y += 1) part.rect(6 - y * 0.6, 7 + y, 8 + y * 1.2, 1, FAR.red[y < 2 ? 3 : 2]);
        part.rect(3, 15, 14, 8, FAR.wall[3]);
        part.rect(13, 15, 4, 8, FAR.wall[2]);
        part.rect(6, 17, 3, 3, FAR.wood[1]);
      }, GIANT_EDGE);
      pale(this.house);
      this.puffs = [2, 3, 4, 4].map((size) => {
        const puff = new PixelLayer(size + 2, size + 1);
        puff.rect(0, 1, size + 2, size - 1, '#e9e6ea');
        puff.rect(1, 0, size, size + 1, '#f4f2f1');
        return puff;
      });
    }

    wearSnow() {
      coverWithSnow(this.house, (x) => (x > 11 && x < 17 ? 1 : 3 + (x % 2)));
    }

    update(delta) {
      this.time += delta;
    }

    draw(painter) {
      painter.stamp(this.house, KITCHEN.x - 10, KITCHEN.y);
      const time = wantsLessMotion.matches ? 0 : this.time;
      for (let i = 0; i < 5; i += 1) {
        const share = (time / 7 + i / 5) % 1;
        const puff = this.puffs[Math.floor(share * 4)];
        const x = KITCHEN.x + 2 - share * 7 + Math.sin(share * 7 + i) * 1.2;
        painter.faded(0.75 * Math.min(1, (1 - share) * 1.6, share * 8), () => painter.stamp(puff, x, KITCHEN.y - 3 - share * 22));
      }
    }
  }

  // ---- all of them together
  const EVENING_REQUESTS = 1; // with the last ones of the day it gets dark outside
  const EVENING_SPEED = { come: 0.22, go: 1.5 };
  const ARRIVAL_GAP = 0.6; // seconds between two new things
  const MOUSE_EVERY = [45, 110];
  const NOBODY = [];

  Keepsakes = class {
    // What other files let in: { fact, layer, make, shines }. "layer" is where it is drawn: 'sky' (behind the giant),
    // 'crest' (behind the town), 'meadow' (before the town), 'wall' or 'floor' (both behind the people). make(wait, hall)
    // gives a Keepsake. "shines": there is something to see in the evening.
    static more = [];

    constructor(game) {
      this.game = game;
      this.things = {}; // name, or fact -> what is there
      this.layers = { sky: [], crest: [], meadow: [], wall: [], floor: [] };
      this.evening = 0; // from 0 to 1
      this.mouse = null;
      this.untilMouse = randomBetween(15, 40);
      this.isFirstLook = true;
    }

    // Lets in what the stories have left behind since yesterday. What was there when the game began is simply there.
    welcome() {
      const { facts } = this.game.storybook;
      let count = 0;
      const nextWait = () => {
        if (this.isFirstLook || wantsLessMotion.matches) return null;
        count += 1;
        return (count - 1) * ARRIVAL_GAP;
      };
      const add = (name, isWanted, make) => {
        if (isWanted && !this.things[name]) this.things[name] = make(nextWait());
      };
      const { egg, bean } = this.things;
      const stage = [3, 2, 1].find((number) => facts.has(`bean-${number}`)) ?? 0;
      add('dragon', facts.has('dragon-in-hall'), (wait) => new Dragon(wait, egg));
      if (this.things.dragon) delete this.things.egg;
      add('egg', facts.has('egg-in-hall') && !this.things.dragon, (wait) => new Egg(wait));
      add('cat', facts.has('cat-in-hall'), (wait) => new Cat(wait));
      add('ghost', facts.has('ghost-in-hall'), (wait) => new Ghost(wait));
      add('flags', facts.has('flags-in-hall'), (wait) => new Flags(wait));
      add('lanterns', facts.has('lanterns-in-hall'), (wait) => new Lanterns(wait));
      add('balloon', facts.has('balloon-in-sky'), (wait) => new Balloon(wait));
      add('giant', facts.has('giant-on-hill'), (wait) => new Giant(wait));
      add('lighthouse', facts.has('harbour-light'), () => new Lighthouse());
      add('kitchen', facts.has('kitchen-open'), () => new KitchenSmoke());
      if (stage > (bean?.stage ?? 0)) this.things.bean = new Bean(nextWait(), stage, bean);
      Keepsakes.more.forEach(({ fact, layer, make }) => {
        if (!facts.has(fact) || this.things[fact]) return;
        add(fact, true, (wait) => make(wait, this));
        this.layers[layer].push(this.things[fact]);
      });
      this.isFirstLook = false;
      this.all = Object.values(this.things);
      this.others = Object.values(this.layers).flat();
      this.isShining = Keepsakes.more.some(({ fact, shines }) => shines && this.things[fact]);
      if (this.game.town.isSnowy) this.dressForWinter();
    }

    // Somebody has bought it, and its place is empty at once, see court/echoes.js.
    lose(name) {
      delete this.things[name];
      this.all = Object.values(this.things);
    }

    // Snow on everything outside that knows how to wear it.
    dressForWinter() {
      this.all.filter((thing) => thing.wearSnow && !thing.isSnowy).forEach((thing) => {
        thing.wearSnow();
        thing.isSnowy = true;
      });
    }

    // The new day waits until everything new has found its place.
    get isArriving() {
      return this.all.some(({ age, arrivalSeconds }) => age < arrivalSeconds);
    }

    get isNight() {
      return NIGHT_STATES.includes(this.game.state);
    }

    get isLight() {
      const { state, darkness } = this.game;
      return state === 'morning' ? darkness < 0.3 : !this.isNight;
    }

    // Nobody speaks just now.
    get isQuiet() {
      return this.game.state === 'arriving';
    }

    // It only gets evening when there is something to see then.
    get hasEvening() {
      const { lanterns, ghost, lighthouse } = this.things;
      return Boolean(lanterns || ghost || lighthouse || this.isShining);
    }

    get isEvening() {
      const { state, decisions, decisionsWanted } = this.game;
      return this.hasEvening && state !== 'morning' && decisions >= decisionsWanted - EVENING_REQUESTS;
    }

    get balloon() {
      return this.things.balloon;
    }

    get isTrainOut() {
      return Boolean(this.things['train-outside']?.isOut);
    }

    // What the giant looks after. The balloon and the train take turns.
    get passerBy() {
      if (this.isTrainOut) return this.things['train-outside'];
      return this.balloon?.isAway === false ? this.balloon : null;
    }

    // Somebody from the parliament of the mice.
    get guestOfHonour() {
      return this.things['mouse-door']?.guest ?? null;
    }

    get walkers() {
      const walking = this.game.queue.everyone().filter(({ isWalking }) => isWalking);
      return walking.length > 0 ? walking.map(({ x }) => x) : NOBODY;
    }

    hear(accepted) {
      if (accepted) this.things.dragon?.cheer();
    }

    update(delta) {
      const { come, go } = EVENING_SPEED;
      this.evening = clamp(this.evening + delta * (this.isEvening ? come : -go), 0, 1);
      this.all.forEach((thing) => thing.update(delta, this));
      if (this.things.cat?.isHere) this.updateMouse(delta);
    }

    updateMouse(delta) {
      if (this.mouse) {
        this.mouse.update(delta);
        if (this.mouse.isGone) this.mouse = null;
        return;
      }
      if (wantsLessMotion.matches || this.isNight) return;
      this.untilMouse -= delta;
      if (this.untilMouse > 0) return;
      this.untilMouse = randomBetween(...MOUSE_EVERY);
      this.mouse = new Mouse();
    }

    // ---- outside, see Town.draw()
    drawBehindHills(painter) {
      this.drawLayer('sky', painter);
      this.balloon?.draw(painter);
      this.things.giant?.draw(painter);
    }

    drawBehindTown(painter) {
      this.drawLayer('crest', painter);
    }

    drawOverTown(painter) {
      this.things.kitchen?.draw(painter);
      this.drawLayer('meadow', painter);
      this.things.ghost?.draw(painter, true);
    }

    drawInNightSky(painter, darkness) {
      this.things.lighthouse?.drawLight(painter, darkness);
      this.others.forEach((thing) => thing.isHere && thing.drawOutsideLight?.(painter, darkness));
    }

    drawLayer(name, painter) {
      this.layers[name].forEach((thing) => thing.isHere && thing.draw(painter));
    }

    // ---- in the hall, see HallLight.draw()
    drawOnWall(painter) {
      const { bean, flags, lanterns } = this.things;
      this.drawLayer('wall', painter);
      bean?.draw(painter);
      flags?.draw(painter);
      lanterns?.draw(painter);
    }

    drawBehindPeople(painter) {
      const { ghost, cat } = this.things;
      this.drawLayer('floor', painter);
      this.drawLamps(painter);
      ghost?.draw(painter, false, 1 - this.deepNight);
      this.mouse?.draw(painter);
      if (cat?.isBehind) cat.draw(painter, null, {});
    }

    // From 0 to 1; then nobody can be seen any more, but the ghost shines.
    get deepNight() {
      return shareOf(this.game.darkness, 0.55, 0.35);
    }

    // Those who stand between the people, each with the y of its feet.
    get standing() {
      const { egg, dragon, cat } = this.things;
      return [egg, dragon, cat?.isBehind ? null : cat].filter(Boolean);
    }

    // What the night does not cover: the rest of the shade before the windows, and everything that shines.
    drawInDark(painter, darkness, shade) {
      const { bean, flags, lanterns, dragon, cat, ghost } = this.things;
      if (darkness > 0) {
        this.others.forEach((thing) => thing.isHere && thing.drawNight?.(painter, darkness, shade));
        bean?.drawNight(painter, darkness);
        cat?.drawNight(painter, darkness);
        flags?.drawNight(painter, darkness, shade);
        painter.faded(this.deepNight, () => this.drawLamps(painter));
        ghost?.draw(painter, false, this.deepNight);
      }
      lanterns?.drawLight(painter);
      dragon?.drawLight(painter, darkness);
      cat?.drawLight(painter, darkness);
    }

    drawLamps(painter) {
      this.others.forEach((thing) => thing.isHere && thing.drawLight?.(painter));
    }
  };

  // ---- the same things as pictures for a card: near and bright, see drawKeepsakeCard() in keepsakes-more.js
  const drawEggCard = () => together(21, 22, [[pictureOf(CUSHION_ROWS, CUSHION_COLORS), 0, 14], [drawEgg(0, false), 2, 2]]);

  const drawDragonCard = () => {
    const picture = (rows) => pictureOf(rows, DRAGON_COLORS);
    return together(28, 22, [[picture(DRAGON_TAILS[0]), 1, 12], [picture(DRAGON_WINGS.half), 3, 5], [picture(DRAGON_BODY), 8, 8], [picture(DRAGON_HEADS.awake), 10, 0]]);
  };

  const drawFlagsCard = () => {
    const layer = new PixelLayer(44, 15);
    const sagAt = (x) => 1 + Math.round(5 * arch(x / 43));
    for (let x = 0; x < 44; x += 1) layer.rect(x, sagAt(x), 1, 2, OUTLINE);
    [0, 1, 2, 3, 4].forEach((i) => layer.stamp(drawFlag(i % 2 ? PALETTE.gold : PALETTE.red, 0), i * 8, sagAt(i * 8 + 6) + 1));
    for (let x = 1; x < 43; x += 1) layer.rect(x, sagAt(x), 1, 1, PALETTE.brown[3]);
    return layer;
  };

  const drawCatCard = () => together(24, 25, [
    [pictureOf(CUSHION_ROWS, CUSHION_COLORS), 3, 17], [pictureOf(CAT_SITTING, CAT_COLORS), 8, 6], [pictureOf(CAT_HEADS.watch, CAT_COLORS), 10, 1], [drawHangingTail(-3), 2, 12],
  ]);

  const drawGiantCard = () => {
    const { skin, grass, brown, red, pink, wood } = PALETTE;
    const colors = { ...rampLetters(skin), a: grass[1], b: grass[2], c: grass[3], d: grass[4], m: red[1], i: pink[3], t: wood[2], W: '#ffffff', X: OUTLINE, f: '#ffffff', r: red[3] };
    const layer = new PixelLayer(44, 34);
    layer.outlined((part) => {
      drawBall(part, 17, 46, 19, 20, brown);
      drawBall(part, 37, 38, 6, 14, brown);
      part.map(GIANT_HAND, rampLetters(skin), 31, 9);
      part.rect(34, 18, 6, 8, skin[3]);
      part.rect(38, 18, 2, 8, skin[2]);
    });
    layer.stamp(pictureOf(GIANT_HEAD, colors), 6, 3);
    layer.map(GIANT_EYES.right, colors, 13, 14);
    layer.map(BIRD_ROWS.sits, { b: PALETTE.blue[2], o: PALETTE.orange[3] }, 18, 1);
    return layer;
  };

  const drawLanternsCard = () => {
    const layer = new PixelLayer(44, 30);
    const glow = drawGlow([9, 6], '255, 206, 110', 0.2);
    [[PALETTE.orange, 1, 7], [PALETTE.red, 16, 12], [PALETTE.gold, 31, 5]].forEach(([ramp, x, y]) => {
      layer.stamp(glow, x - 4, y - 3);
      layer.rect(x + 5, 0, 1, y + 1, OUTLINE);
      layer.stamp(drawLantern(ramp, true), x, y);
    });
    return layer;
  };

  const drawBeanCard = () => {
    const { leaf } = PALETTE;
    const layer = new PixelLayer(27, 34);
    layer.outlined((part) => {
      for (let y = 5; y < 27; y += 1) part.rect(13 + middleOfStalk(y), y, 1, 1, leaf[y % 5 === 0 ? 3 : 2]);
    });
    const [small, big] = [LEAF_ROWS.small[0], LEAF_ROWS.big[0]].map((rows) => bothSides(pictureOf(rows, rampLetters(leaf))));
    [[small, 1, 20], [big, -1, 15], [big, 1, 10], [small, -1, 8]].forEach(([{ left, right }, side, y]) => layer.stamp(side > 0 ? right : left, 13 + middleOfStalk(y) + (side > 0 ? 0 : 1 - left.width), y - 3));
    layer.outlined((part) => part.map(FLOWER_ROWS, FLOWER_COLORS, 10 + middleOfStalk(3), 1));
    layer.stamp(pictureOf(POT_ROWS, POT_COLORS), 7, 25);
    return layer;
  };

  Keepsakes.cards = {
    'pip-lives-here': () => together(20, 18, Object.values(drawHen(1)).map((part) => [part])),
    'egg-in-hall': drawEggCard,
    'dragon-in-hall': drawDragonCard,
    'ghost-in-hall': () => pictureOf([...GHOST_ROWS, ...GHOST_HEMS[0]], GHOST_COLORS),
    'flags-in-hall': drawFlagsCard,
    'cat-in-hall': drawCatCard,
    'balloon-in-sky': () => drawBalloon(['red', 'gold', 'blue', 'green', 'purple'].map((name) => PALETTE[name]), PALETTE.wood, OUTLINE),
    'giant-on-hill': drawGiantCard,
    'lanterns-in-hall': drawLanternsCard,
    'bean-1': drawBeanCard,
    'bean-2': drawBeanCard,
    'bean-3': drawBeanCard,
  };

  // What the other file with keepsakes draws with.
  Keepsakes.kit = {
    Keepsake, pictureOf, together, mirrored, bothSides, rampLetters, tintDecor, pale, drawGlow, drawStar, unveil, nightPiece,
    UNVEIL_SECONDS, SOFT_OUTLINE, FAR_EDGE: GIANT_EDGE, BIRD_ROWS, MOUSE_FRAMES, MOUSE_COLORS, MOUSE_FLOOR: MOUSE_ROAD.y,
  };
}
