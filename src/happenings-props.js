// The props of the small theatre in happenings.js: everything that falls, flies, rolls or runs through the hall for a few
// seconds. A prop is drawn when somebody needs it for the first time, and then kept.
//   HallProps.picture(name)   one layer, or its turned, tilted and tumbling versions with spun() and tilted()
//   HallProps.runner(name)    the drawings of somebody who walks: { frames, width, height, stride, ... }
//   HallProps.ball(name)      eight drawings of something round that rolls
let HallProps; // everything else in this file stays in here
{
  const drawn = new Map();
  const once = (name, draw) => {
    if (!drawn.has(name)) drawn.set(name, draw());
    return drawn.get(name);
  };

  // The letters of people-more.js and some more. Capital letters are lighter.
  const COLORS = {
    ...THING_COLORS,
    a: PALETTE.brown[3], A: PALETTE.brown[4], e: PALETTE.green[2], v: PALETTE.purple[3], V: PALETTE.purple[4], z: PALETTE.teal[3], Z: PALETTE.teal[4],
    f: PALETTE.skin[3], F: PALETTE.skin[4], M: PALETTE.plaster[3], m: PALETTE.plaster[1], i: PALETTE.leaf[2], x: PALETTE.blue[1], X: PALETTE.white[1],
  };

  const layerFrom = (rows, colors = COLORS, hasOutline = true) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    if (hasOutline) layer.outlined((part) => part.map(rows, colors, 1, 1));
    else layer.map(rows, colors, 1, 1);
    return layer;
  };

  const changed = (source, width, height, place) => {
    const layer = new PixelLayer(width, height);
    place(layer.context);
    layer.context.drawImage(source.canvas, 0, 0);
    return layer;
  };
  const mirrored = (source) => changed(source, source.width, source.height, (context) => {
    context.translate(source.width, 0);
    context.scale(-1, 1);
  });
  // Quarter turns, so every square stays a square.
  const turned = (source) => changed(source, source.height, source.width, (context) => {
    context.translate(source.height, 0);
    context.rotate(Math.PI / 2);
  });

  // Cuts away the empty edges.
  const cropped = (source) => {
    const { left, right, top } = boundsOf(source);
    const { data } = source.context.getImageData(0, 0, source.width, source.height);
    let bottom = source.height;
    const isEmpty = (y) => { for (let x = 0; x < source.width; x += 1) if (data[(y * source.width + x) * 4 + 3] > 0) return false; return true; };
    while (bottom > top && isEmpty(bottom - 1)) bottom -= 1;
    const layer = new PixelLayer(right - left, bottom - top);
    layer.context.drawImage(source.canvas, -left, -top);
    return layer;
  };

  // ---- small things. Most of what people carry is there already, see ITEMS.
  const fromItem = (name) => () => {
    const layer = new PixelLayer(60, 60);
    layer.outlined((part) => ITEMS[name](part, 24, 34, 1));
    return cropped(layer);
  };
  const SOCK = (light, middle, dark) => ['.CCCC', '.wWWW', '.LCCc', '.LCCc', 'LCCCc', 'CCCc.'].map((row) => row.replace(/[LCc]/g, (letter) => ({ L: light, C: middle, c: dark })[letter]));
  const HAT = (light, middle, dark) => ['...LCC....', '..LCCCc...', '..LCCCc...', '..kkkkk...', 'LCCCCCCCcc'].map((row) => row.replace(/[LCc]/g, (letter) => ({ L: light, C: middle, c: dark })[letter]));
  const ROWS = {
    letter: ['pppppppp', 'pPppppPp', 'ppPPPPpp', 'pppRRppp', 'PPPPPPPP'],
    page: ['pppppp', 'pdddpp', 'pppppp', 'pddddp', 'pppppp', 'pddppp', 'PPPPPP'],
    redbook: ['rrrrrrp', 'rRRRrrp', 'rrrrrrp', 'rRRrrrp', 'rrrrrrp', 'Qpppppp', 'QQQQQQQ'],
    bluebook: ['bbbbbbp', 'bcccbbp', 'bbbbbbp', 'bccbbbp', 'bbbbbbp', 'xpppppp', 'xxxxxxx'],
    greenbook: ['nnnnnnp', 'neeennp', 'nnnnnnp', 'neennnp', 'nnnnnnp', 'epppppp', 'eeeeeee'],
    redsock: SOCK('O', 'r', 'R'),
    bluesock: SOCK('B', 'b', 'c'),
    greensock: SOCK('N', 'n', 'e'),
    goldsock: SOCK('G', 'g', 'y'),
    strawhat: HAT('G', 'g', 'y'),
    bluehat: HAT('B', 'b', 'c'),
    redhat: HAT('O', 'r', 'R'),
    greenhat: HAT('N', 'n', 'e'),
    spoon: ['.SS.', 'SSss', 'Ssss', '.sd.', '.sd.', '.sd.', '.sd.', '.sd.', '.sd.'],
    tulip: ['r.r.r', 'rRrRr', 'rrrRr', '.rRr.', '..n..', 'n.n..', 'nnn.n', '.nnn.', '..n..'],
    goldtulip: ['g.g.g', 'gygyg', 'gggyg', '.gyg.', '..n..', 'n.n..', 'nnn.n', '.nnn.', '..n..'],
    apple: ['...uL.', '.rru..', 'rOrrrr', 'rrrrrR', 'rrrrRR', '.rrRR.'],
    bun: ['..OOoo..', '.OOooooq', 'Oooooooq', 'oooooooq', '.qqqqqq.'],
    pie: ['...OOOO...', '.OOoroooq.', 'OoorooroOq', 'mTtTtTtTtu', '.uuuuuuuu.'],
    acorn: ['..u..', '.uUu.', 'uUuUu', 'TtttU', 'TtttU', '.ttU.', '..U..'],
    onion: ['..n...', '..nN..', '..mm..', '.Mmom.', 'MmmomQ', 'mmmomQ', '.momQ.', '..mm..'],
    button: ['.bBb.', 'bBcbb', 'BcbcB', 'bbcbc', '.bcc.'],
    key: ['.gGg....', 'gG.gyyyy', 'g...g.gg', 'yg.gy.y.', '.yyy....'],
    bean: ['.nN..', 'nNnn.', 'nnnne', '.nnee', '..ee.'],
    popcorn: ['.WWG.', 'WWWWw', 'GWWwW', 'WwWWw', '.wgw.'],
    biscuit: ['.TtTt.', 'TtUttu', 'tttttU', 'tUttUu', 'ttttuu', '.uuuu.'],
    teapot: ['....r.....', '..hHhh....', '.hHhhhj..h', 'hHhhhhjhhj', 'hHhhhhjhj.', 'hhhhhjjj..', '.jjjjj....'],
    toast: ['.uuuuuu.', 'uTTTTTTu', 'uTGGTTTu', 'uTGGgTTu', 'uTTTTTTu', 'uttttttu', '.uuuuuu.'],
    tooth: ['WWW.WWw', 'WWWWWWw', 'WWWWWww', '.WWWww.', '.WWww..', '.Ww.w..'],
    shoe: ['uu....', 'uTu...', 'tTuu..', 'tttTtu', 'tttttt', 'UUUUUU'],
    crown: ['g...g...g', 'gg.ggg.gg', 'Ggggggggy', 'gbggrggby', 'Ggggggggy'],
    sausage: ['...........o', '.oOOOOOOOoo.', 'oOrrrrrrrrrq', 'orrrrrrrrrq.', '.qqqqqqqqq..'],
    carrot: ['l.L..', '.lLl.', '..oO.', '.oOoo', '.ooqo', '.Oooo', '..oq.', '..oo.', '...q.'],
    cherry: ['....n', '...n.', '..n..', '.rr..', 'rOrR.', 'rrRR.', '.RR..'],
    candle: ['..G..', '.gOg.', '..o..', '..E..', '.WWw.', '.WWw.', '.WWw.', '.WWw.', 'WWWww'],
    stamp: ['W.W.W.W', 'WppppWW', 'WpggpW.', 'WpoopWW', 'WprrpW.', 'WppppWW', 'W.W.W.W'],
    ticket: ['ggg.gggg', 'gyyggyyg', '.ygg.yg.', 'gyyggyyg', 'ggg.gggg'],
    mushroom: ['..rrrr..', '.rWrrrR.', 'rrrrWrrR', 'rWrrrrRR', '.RRppRR.', '...pP...', '...pP...', '..pPPP..'],
    lemon: ['..GG.l', '.GGggl', 'GGgggg', 'Gggggy', 'gggggy', '.gyyy.'],
    log: ['.uuuuuuuuuu.', 'uttttuttttTt', 'UtuuuuuuutTuT', 'UuutttuuutuTt', 'UUUUUUUUUUtt.'],
    nut: ['.uUu.', 'uTttU', 'uttUU', 'TttuU', '.uUU.'],
    drop: ['..B..', '..b..', '.Bbb.', 'Bbbbc', 'bbbbc', '.bcc.'],
    potato: ['..aAaa..', '.aAAaaaa', 'aAaaauaa', 'aauaaaau', 'aaaaaauu', '.uauuuu.'],
    jam: ['.uuuuu.', 'uTttttU', '.WWWWW.', '.rOrrR.', '.rpppR.', '.rprpR.', '.rrrrR.', '.RRRRR.'],
    purse: ['..uuu..', '...u...', '.tTttu.', 'tTtgttu', 'tTgGgtu', 'tttgttu', '.uuuuu.'],
    star: ['...G...', '...G...', '.GGgGG.', '..ggg..', '.GgyGg.', '.G...g.'],
    sardine: ['.......bbbb..', 'c....bbBBbbb.', 'cc.bbBBbbbEbb', '.cbbbbbbbbbbb', 'cc.WWWWWWWWw.', 'c....WWWWw...'],
    goldfish: ['......oooo...', 'O...oOOooooo.', 'OOooOOooooEoo', '.Ooooooooooo.', 'OO.oqqoooqq..', 'O....qqqq....'],
    cheesebit: ['....GG..', '..GGggg.', 'GGggyggg', 'ggyggggg', 'gggggygg', 'yyyyyyyy'],
    pickle: ['..nn..', '.nNnn.', '.nnNne', '.nNnne', '.nnnee', '.nNnee', '.nnnne', '..nee.'],
    vase: ['.bWWb.', '..cc..', '.bWbb.', 'bWWbbc', 'WbbWbc', 'bWWbbc', '.bbcc.', '..cc..'],
    snowball: ['.BWWB.', 'BWWWWB', 'WWWWBB', 'WWWWBb', 'BWWBBb', '.BBbb.'],
    creampie: ['...WWWw...', '.WWWWWWWw.', 'WWWWrWWWWw', 'wwwwwwwwww', 'uTtTtTtTtU', '.uuuuuuuU.'],
    feather: ['.....W', '...WWW', '..WWWw', '.WWWw.', 'WWww..', 'X.....'],
    cushion: ['.rrrrrrr.', 'rOOrrrrrR', 'rOrrggrrR', 'rrrrggrRR', 'gRRRRRRRg'],
    pillow: ['W.......w', '.WWWWWWWw', '.WWWWWWww', '.WWWWWwww', 'W.wwwwwXX'],
    sandwich: ['..TTTTTT..', '.tttttttu.', 'nNnnnNnnNn', '.hhhhhhhj.', '.ttttttuu.'],
    sheet: ['WWWWWWWWWw', 'WWWWWWWWww', 'WWWWWWWWww', 'WXWWWXWWww', 'WXWWWXWwwX', 'WXWWwXWwwX', '.XWW.XWw..'],
    glass: ['B....', 'BW...', 'bBW..', '.bBB.', '..bb.'],
    shell: ['pPp..', 'pppPc', '.ZPPc', '..cc.'],
    chip: ['.SS..', 'SssS.', 'sssdd', '.sdd.'],
    clod: ['.aAa.', 'aAaau', 'aauau', '.uuu.'],
    mud: ['.aa.', 'aAau', 'aauu', '.uu.'],
    cream: ['.WW.', 'WWWw', 'WWww', '.ww.'],
    inkdrop: ['.K..', '.kk.', 'kKkk', 'kkkk', '.kk.'],
    jamdrop: ['.O..', '.rr.', 'rOrR', 'rrRR', '.RR.'],
    ember: ['.G..', 'GWg.', 'ogoo', '.oo.'],
    foam: ['.WW.', 'WWWw', 'WWww', '.ww.'],
    flaglet: ['uCCCC.', 'uLCCCc', 'uCCCC.', 'u.....', 'u.....', 'u.....'],
    bandage: ['..WWWw...', 'WWw..Ww..', '.....WWw.', '......WWw', '.......Ww'],
    scarf: ['rrggrrggr.', 'RrggRrggRr', '......Rrg.', '......rgg.', '......y.y.'],
    helmet: ['....r....', '...rr....', '.SSSSsd..', 'SSSssssd.', 'SSsssssd.', 'dddddddd.', 'Ss....sd.'],
    pot: ['.ssssssss.', 'dddddddddd', 'SSSsssssdd', 'SSssssssdd', '.Sssssssd.', '..dddddd..'],
    anvil: ['kKKKKKKKKKk..', 'KKkkkkkkkkKKK', '.kkkkkkkkkK..', '...kKkkk.....', '...kKkkk.....', '..kKkkkkk....', '.KKkkkkkkk...'],
    rail: ['SSSSSSSSSSSSSSSS', 'dddddddddddddddd', '.uu..uu..uu..uu.'],
    cork: ['.tTt.', 'tTttu', '.ttu.', '.ttu.', '.uuu.'],
    goldegg: ['..GG..', '.GGgg.', 'GGgggy', 'Gggggy', 'gggggy', '.gyyy.'],
    tallhat: ['.kKkkkk.', '.kKkkkk.', '.kKkkkk.', '.rrrrrr.', '.kKkkkk.', 'kkkkkkkk'],
    date: ['.uu.', 'uTuU', 'uuuU', 'uuUU', '.UU.'],
    beet: ['.n.n.', '..n..', '.zVv.', 'VVvvv', 'Vvvvv', '.vvv.', '..v..'],
    pancake: ['.TTTTTTTT.', 'TTttGGtttu', 'uttttttttu', '.uuuuuuuu.'],
    glove: ['.b.b.b', '.bBbbb', 'bbBbbc', '.bbbbc', '..bbc.', '..WWw.'],
    tomato: ['..n.n.', '.rnnr.', 'rOrrrR', 'rrrrrR', '.rrRR.'],
    vaseshard: ['bW...', 'WbbW.', '.Wbbb', '..Wb.'],
    hairtuft: ['..A.a', '.Aa.a', 'Aaaa.', 'aaau.', '.uu..'],
    scrap: ['pPp.', 'ppdp', '.pPp'],
    spear: ['SS..................', 'sSStttttttttttttttt.', 'ss..................'],
    armourbit: ['.SSss.', 'SSsssd', 'Sssssd', 'ssddd.', '.d....'],
    speech: ['.WWWWWWWWWWW.', 'WWWWWWWWWWWWW', 'WK.KKK.KK.KWW', 'WK.KK..K..KWW', '.WWWWWWWWWWW.', '...WWW.......', '...W.........'].map((row) => row.replace(/\./g, (dot, i) => (i > 0 && i < 12 && row[0] === 'W' ? 'W' : dot))),
    longscarf: ['rrgg....................rrgg', 'RRrrgg......rrggrr....rrggRR', '..RRrrggrrggrrRRrrggrrggRR..', '....RRrrggrrRR....RRrrRR....', '......RRRR..........RR......'],
    trousers: ['uuuuuuu', 'bBbbbbc', 'bBbbbbc', 'bBb.bbc', 'bBb.bbc', 'bBb.bbc', 'bbb.bbc'],
  };
  const FLAT = { // without an outline: too small and too many for one
    petal: ['.Hh', 'HHh', 'hh.'], redpetal: ['.Or', 'Orr', 'rR.'], goldpetal: ['.Gg', 'GGg', 'gy.'],
    leaf: ['..Ll', '.LLl', 'Llli', 'li..'], brownleaf: ['..Ot', '.OOt', 'Ottu', 'tu..'],
    flake: ['.W.', 'WWW', '.W.'], bigflake: ['..W..', 'W.W.W', '.WWW.', 'W.W.W', '..W..'], dust: ['wW', 'Xw'],
    ash: ['kK', 'Kd'], crumb: ['tT', 'ut'], sand: ['mM', 'Pm'], chalk: ['mMM', 'mmM'],
    seed: ['W.W.W', '.WWW.', '..w..', '..u..'], fluff: ['.WW', 'WWw', 'ww.'], pin: ['r...', '.S..', '..S.', '...s'],
  };

  // Names that are easier to remember than those in ITEMS.
  const ALIASES = { handbell: 'courtHandBell', gear: 'fairCog', umbrella: 'umbrella', shield: 'courtShield', meadow: 'roadMeadow' };
  // Paper and flags in several colours.
  const PARTY = ['red', 'gold', 'blue', 'green', 'purple', 'rose', 'orange'];
  const confetto = (i) => once(`confetto ${i % PARTY.length}`, () => {
    const ramp = PALETTE[PARTY[i % PARTY.length]];
    return [['CC', 'cC'], ['CCc'], ['cC', 'CC']].map((rows) => layerFrom(rows, { C: ramp[3], c: ramp[4] }, false));
  });
  const flaglet = (i) => once(`flaglet ${i % PARTY.length}`, () => {
    const ramp = PALETTE[PARTY[i % PARTY.length]];
    const right = layerFrom(ROWS.flaglet, { ...COLORS, L: ramp[4], C: ramp[3], c: ramp[2] });
    return [mirrored(right), layerFrom(['uuuuuu', 'CCCC..', 'LCCCc.'], { ...COLORS, L: ramp[4], C: ramp[3], c: ramp[2] }), right];
  });

  const picture = (name) => once(name, () => {
    if (ROWS[name]) return layerFrom(ROWS[name]);
    if (FLAT[name]) return layerFrom(FLAT[name], COLORS, false);
    return fromItem(ALIASES[name] ?? name)();
  });
  // The four quarter turns of something that tumbles.
  const spun = (name) => once(`${name} spun`, () => {
    const turns = [picture(name)];
    for (let i = 1; i < 4; i += 1) turns.push(turned(turns[i - 1]));
    return turns;
  });
  // Something light that rocks from side to side: to the left, flat, to the right.
  const tilted = (name) => once(`${name} tilted`, () => {
    const right = picture(name);
    const flat = new PixelLayer(right.width, right.height);
    const height = Math.max(3, Math.round(right.height * 0.6));
    flat.context.imageSmoothingEnabled = false;
    flat.context.drawImage(right.canvas, 0, Math.floor((right.height - height) / 2), right.width, height);
    return [mirrored(right), flat, right];
  });

  // ---- a coin that turns: full, half, thin, half
  const COIN = ['.gggg.', 'gGGggy', 'gGyggy', 'gGyggy', 'ggggyy', '.yyyy.'];
  const coinFrames = (letters = {}) => {
    const colors = { ...COLORS, ...letters };
    const half = layerFrom(['.gg.', 'gGgy', 'gGyy', 'gGyy', 'gggy', '.yy.'], colors);
    return [layerFrom(COIN, colors), half, layerFrom(['gy', 'Gy', 'Gy', 'Gy', 'Gy', 'gy'], colors), mirrored(half)];
  };
  const coins = () => once('coins', () => coinFrames());

  // ---- what rises
  const HEART = { small: ['r.r', 'rrr', '.r.'], middle: ['.r.r.', 'rOrrr', 'rrrrR', '.rrR.', '..R..'], big: ['.rr.rr.', 'rOOrrrr', 'rOrrrrR', 'rrrrrrR', '.rrrrR.', '..rrR..', '...R...'] };
  const NOTES = [
    ['..CCCC', '..CccC', '..C..C', '..C..C', '.CC.CC', 'CCcCCc', 'Cc.Cc.'], ['...C..', '...CC.', '...C.C', '...C.C', '...C..', '.CCC..', 'CCCc..', '.Cc...'], ['...CC', '...C.', '...C.', '...C.', '.CCC.', 'CCCc.', '.Cc..'],
  ];
  const NOTE_RAMPS = ['blue', 'red', 'gold', 'green', 'purple', 'orange'];
  const note = (i) => once(`note ${i % 18}`, () => {
    const ramp = PALETTE[NOTE_RAMPS[i % 6]];
    return layerFrom(NOTES[i % 3], { C: ramp[3], c: ramp[2] });
  });
  const ZZZ = [['WWW', '.Ww', 'Ww.', 'WWW'], ['WWWW', '..Ww', '.Ww.', 'Ww..', 'WWWW'], ['WWWWWW', '....Ww', '...Ww.', '..Ww..', '.Ww...', 'WWWWWW']];
  const letterZ = (size) => once(`z ${size}`, () => layerFrom(ZZZ[size], { W: '#ffffff', w: PALETTE.blue[4] }));
  const heart = (size) => once(`heart ${size}`, () => layerFrom(HEART[size]));
  // A thin ring with a bright spot. The last size is the moment when it bursts.
  const bubble = (radius) => once(`bubble ${radius}`, () => {
    const layer = new PixelLayer(radius * 2 + 3, radius * 2 + 3);
    const middle = radius + 1;
    for (let y = -radius; y <= radius; y += 1) {
      for (let x = -radius; x <= radius; x += 1) {
        const distance = Math.sqrt(x * x + y * y);
        if (distance > radius + 0.4) continue;
        const isRim = distance > radius - 0.6;
        layer.dot(middle + x, middle + y, isRim ? (x + y < 0 ? '#ffffff' : PALETTE.blue[4]) : 'rgba(210, 240, 255, 0.28)');
      }
    }
    layer.rect(middle - Math.ceil(radius / 2), middle - Math.ceil(radius / 2), radius > 3 ? 2 : 1, 1, '#ffffff');
    return layer;
  });
  const BALLOON = ['..CCCC..', '.CLLCCc.', 'CLLCCCcc', 'CLCCCCcc', 'CCCCCCcc', 'CCCCCccc', '.CCCccc.', '..Cccc..', '...cc...', '..cCCc..'];
  const balloon = (color) => once(`balloon ${color}`, () => layerFrom(BALLOON, { L: PALETTE[color][4], C: PALETTE[color][3], c: PALETTE[color][2] }));
  const LANTERN = ['...uu...', '.CCCCCC.', 'CLLCCCCc', 'CLCGGCCc', 'CCGWWGCc', 'CCGWWGCc', '.CCGGCc.', '..cccc..', '...uu...'];
  const lantern = (color) => once(`lantern ${color}`, () => layerFrom(LANTERN, { ...COLORS, L: '#fff3c4', C: PALETTE[color][3], c: PALETTE[color][2], G: PALETTE.gold[4] }));

  // ---- a puff of a cloud, with three flat tones. The ramp goes from dark to light.
  const PUFFS = {
    flour: ['#cfc3d4', '#efe6ee', '#ffffff'], smoke: [PALETTE.black[3], PALETTE.black[4], PALETTE.white[1]], soot: [PALETTE.black[0], PALETTE.black[1], PALETTE.black[2]],
    dust: [PALETTE.warm[2], PALETTE.warm[3], PALETTE.warm[4]], steam: ['#c7d8ea', '#e3edf6', '#ffffff'], green: [PALETTE.green[2], PALETTE.green[3], PALETTE.green[4]],
    pink: [PALETTE.rose[2], PALETTE.rose[3], PALETTE.rose[4]], purple: [PALETTE.purple[2], PALETTE.purple[3], PALETTE.purple[4]], gold: [PALETTE.gold[2], PALETTE.gold[3], PALETTE.gold[4]],
    pepper: [PALETTE.brown[1], PALETTE.brown[2], PALETTE.warm[2]], grey: [PALETTE.stone[2], PALETTE.stone[3], PALETTE.stone[4]], water: [PALETTE.blue[3], PALETTE.blue[4], '#ffffff'],
  };
  const puff = (color, radius) => once(`puff ${color} ${radius}`, () => {
    const [dark, middle, light] = PUFFS[color];
    const layer = new PixelLayer(radius * 2 + 1, radius * 2 + 1);
    for (let y = -radius; y <= radius; y += 1) {
      for (let x = -radius; x <= radius; x += 1) {
        if (x * x + y * y > (radius + 0.35) ** 2) continue;
        const shine = (x * 0.6 + y) / radius;
        layer.dot(radius + x, radius + y, shine < -0.25 ? light : shine < 0.62 ? middle : dark);
      }
    }
    return layer;
  });

  // ---- round things that roll. The light stays where it is, only the marks go around.
  const BALLS = {
    cheese: { radius: 9, ramp: PALETTE.gold, marks: [[0.55, 0, 2], [0.5, 2.2, 1.6], [0.62, 3.6, 2], [0.3, 5, 1.2], [0.75, 1.1, 1]], mark: PALETTE.gold[2], markShade: PALETTE.gold[1] },
    pumpkin: { radius: 11, ramp: PALETTE.orange, ribs: 4, mark: PALETTE.orange[1], stem: PALETTE.green[2] },
    loaf: { radius: 14, ramp: [PALETTE.wood[0], PALETTE.wood[2], PALETTE.orange[2], PALETTE.orange[3], PALETTE.orange[4]], slashes: 3, mark: PALETTE.plaster[3] },
    snowball: { radius: 8, ramp: [PALETTE.blue[2], PALETTE.blue[3], '#a9cdf2', '#dcecfc', '#ffffff'], marks: [[0.5, 0.4, 1], [0.6, 2.6, 1], [0.4, 4.4, 1]], mark: PALETTE.blue[3] },
    egg: { radius: 7, ramp: PALETTE.plaster, marks: [[0.5, 0, 1.6], [0.6, 2, 1.2], [0.55, 4, 1.6], [0.1, 0, 1]], mark: PALETTE.teal[2] },
    stone: { radius: 8, ramp: PALETTE.stone, marks: [[0.5, 1, 1.4], [0.6, 3.4, 1], [0.4, 5, 1]], mark: PALETTE.stone[1] },
    melon: { radius: 10, ramp: PALETTE.green, ribs: 4, mark: PALETTE.green[1] },
    wool: { radius: 6, ramp: PALETTE.red, slashes: 4, mark: PALETTE.red[1] },
    beet: { radius: 6, ramp: PALETTE.rose, marks: [[0.6, 0, 1], [0.6, 3, 1]], mark: PALETTE.rose[1], stem: PALETTE.green[2] },
    turnip: { radius: 11, ramp: [PALETTE.purple[0], PALETTE.purple[1], PALETTE.purple[3], PALETTE.white[3], '#ffffff'], marks: [[0.65, 0, 2.6], [0.5, 1, 2]], mark: PALETTE.purple[3], stem: PALETTE.green[3] },
    tooth: { radius: 10, ramp: [PALETTE.white[0], PALETTE.white[1], PALETTE.white[2], PALETTE.plaster[4], '#ffffff'], marks: [[0.4, 1, 2.2]], mark: PALETTE.brown[1] },
    barrel: { radius: 8, ramp: PALETTE.wood, hoop: PALETTE.stone[3], slashes: 2, mark: PALETTE.wood[1] },
    hoop: { radius: 8, ramp: PALETTE.wood, isRing: true, marks: [[0.86, 0, 1.6], [0.86, 3.14, 1.6]], mark: PALETTE.gold[3] },
    carpet: { radius: 6, ramp: PALETTE.red, hoop: PALETTE.gold[3], slashes: 1, mark: PALETTE.gold[3] },
    hedgehogball: { radius: 6, ramp: [PALETTE.brown[0], PALETTE.brown[1], PALETTE.brown[2], PALETTE.brown[3], PALETTE.brown[4]], marks: [[0.6, 0, 1], [0.6, 1.2, 1], [0.6, 2.4, 1], [0.6, 3.7, 1], [0.6, 5, 1], [0.1, 0, 1]], mark: PALETTE.brown[1], hasSpikes: true },
    flagball: { radius: 13, ramp: [PALETTE.red[1], PALETTE.red[2], PALETTE.red[3], PALETTE.red[3], PALETTE.red[4]], marks: [[0.75, 0, 2.4], [0.7, 1, 2.2], [0.72, 2.1, 2.4], [0.7, 3.2, 2.2], [0.75, 4.2, 2.4], [0.7, 5.2, 2.2], [0.28, 0.5, 2], [0.3, 2.6, 2], [0.3, 4.6, 2]], markColors: [PALETTE.gold[3], PALETTE.blue[3], PALETTE.white[4], PALETTE.green[3]] },
    ball: { radius: 7, ramp: [PALETTE.red[1], PALETTE.red[2], PALETTE.red[3], PALETTE.red[3], '#ffffff'], slashes: 1, mark: '#ffffff', hoop: PALETTE.gold[3] },
  };
  const BALL_TURNS = 8;
  const drawBall = ({ radius, ramp, marks = [], ribs = 0, slashes = 0, mark, markColors, markShade, stem, hoop, isRing, hasSpikes }, turn) => {
    const size = radius * 2 + 7;
    const middle = size / 2;
    const angle = (turn / BALL_TURNS) * Math.PI * 2;
    const layer = new PixelLayer(size, size);
    layer.outlined((part) => {
      if (stem) for (let i = 0; i < 3; i += 1) part.rect(middle + Math.cos(angle - 1.57) * (radius + i - 1) - 1, middle + Math.sin(angle - 1.57) * (radius + i - 1) - 1, 2, 2, stem);
      if (hasSpikes) for (let i = 0; i < 16; i += 1) part.dot(middle + Math.cos(angle + i * 0.3927) * (radius + 0.4), middle + Math.sin(angle + i * 0.3927) * (radius + 0.4), ramp[2]);
      for (let y = -radius; y < radius; y += 1) {
        for (let x = -radius; x < radius; x += 1) {
          const across = (x + 0.5) / radius;
          const down = (y + 0.5) / radius;
          const distance = Math.sqrt(across * across + down * down);
          if (distance > 1 || (isRing && distance < 0.74)) continue;
          const light = across * 0.6 + down * 0.85;
          let tone = light < -0.62 ? 4 : light < 0.3 ? 3 : light < 0.85 ? 2 : 1;
          let color = ramp[tone];
          const own = Math.atan2(down, across) - angle;
          const ownX = Math.cos(own) * distance;
          const ownY = Math.sin(own) * distance;
          if (hoop && distance > 0.72 && distance < 0.88) color = hoop;
          if (ribs && distance > 0.2 && Math.abs(Math.sin(own * (ribs / 2))) < 0.13 / Math.max(0.35, distance)) color = mark;
          for (let i = 0; i < slashes; i += 1) {
            const line = slashes === 1 ? 0 : -0.55 + (1.1 * i) / (slashes - 1);
            if (Math.abs(ownY - line) < 0.7 / radius && Math.abs(ownX) < 0.72 && distance < 0.9) color = mark;
          }
          marks.forEach(([far, where, wide], i) => {
            const markX = Math.cos(where) * far * radius;
            const markY = Math.sin(where) * far * radius;
            const gap = Math.hypot(ownX * radius - markX, ownY * radius - markY);
            if (gap < wide) color = markColors ? markColors[i % markColors.length] : markShade && gap > wide - 0.9 && down > 0 ? markShade : mark;
          });
          part.dot(middle + x, middle + y, color);
        }
      }
    });
    return layer;
  };
  const ball = (name) => once(`ball ${name}`, () => {
    const kind = BALLS[name];
    return { ...kind, frames: Array.from({ length: BALL_TURNS }, (_, i) => drawBall(kind, i)) };
  });

  // ---- those who run. All of them look to the right; "legs" are the rows under the body, one set for every drawing.
  // stride: squares for one round of the drawings, hop: how high the whole body goes in one round, legs in the air.
  const RUNNERS = {
    duck: {
      body: ['.......nnn..', '......nNnEn.', '......nnnnoo', '.......WWW..', 'u....tTTtt..', 'uuttttTttt..', '.utSStttttt.', '.uttSSttttu.', '..uuuuuuuu..'],
      legs: [['....o..o....', '....oo.oo...'], ['.....oo.....', '.....ooo....']], stride: 7, bob: 1, speed: 46, gap: 14, sounds: ['duck-happy', 'duck-ask'],
    },
    whiteduck: {
      body: ['.......WWW..', '......WWWEW.', '......WWWWoo', '.......WWW..', 'w....WWWww..', 'wwWWWWWwww..', '.wWWwwWWWWw.', '.wWWWWWWWww.', '..wwwwwwww..'],
      legs: [['....o..o....', '....oo.oo...'], ['.....oo.....', '.....ooo....']], stride: 7, bob: 1, speed: 46, gap: 14, sounds: ['duck-happy', 'duck-ask'],
    },
    duckling: { body: ['...ggg..', '...gEgoo', 'g.gggg..', 'gggGgg..', '.ggggy..'], legs: [['..o.o...'], ['..oo....']], stride: 4, hop: 1, speed: 44, gap: 8, sounds: ['mouse-ask'] },
    mouse: { body: ['.....jj...', '..ssssjjs.', '.ssSsssEsj', 'j.sssssss.'], legs: [['j.D.D..D..'], ['.jDD..DD..']], stride: 5, speed: 96, gap: 11, sounds: ['mouse-happy', 'mouse-ask'] },
    sheep: {
      body: ['......WWWW......', '...WWWWWWWWKKK..', '..WWWWWWWWWKKWEK', '.WWwWWWWWWWKKKKK', '.WWWWWWwWWWWKKK.', 'wWWwWWWWWWwWW...', '.WWWWWWWWWWWW...', '.wwWWwWWWWwww...', '...wwwwwwwww....'],
      legs: [['...k.k...k.k....', '..k.k.....k.k...'], ['....kk...kk.....', '....kk...kk.....']], stride: 13, hop: 3, speed: 74, gap: 19, isHeavy: true, sounds: ['sheep', 'sheep-happy'],
    },
    loaf: {
      body: ['...OOOOOO...', '.OOooooOOoo.', 'OooOOoooOooq', 'oOOoooEooEoq', 'ooooooEooEoq', 'ooooooooooqq', '.qqqqqqqqqq.'],
      legs: [['...u.....u..', '...uu....uu.'], ['.....u..u...', '.....uu.uu..']], stride: 7, bob: 1, speed: 40, gap: 15, sounds: ['step1'],
    },
    penguin: {
      body: ['...kkkk..', '..kkkkkk.', '..kkWWEk.', '..kkWWWoo', '.kkkkgkk.', '.kkWWWWk.', 'kkkWWWWk.', 'kkWWWWWk.', 'k.WWWWWk.', '..WWWWkk.'],
      legs: [['..ooo.oo.'], ['..oo.ooo.']], stride: 5, waddle: 1, speed: 34, gap: 12, sounds: ['snuffle-ask', 'duck-ask'],
    },
    frog: {
      body: ['......NN..', '..nnnNNEN.', '.nNnnnnnnn', 'nNnnnnnppp', 'nnnnnnnpp.'], legs: [['nn.nn..nn.'], ['n.....nn..']], stride: 16, hop: 6, speed: 58, gap: 15, sounds: ['frog-happy', 'frog-ask'],
    },
    rabbit: {
      body: ['.....WH.Wh.', '.....WH.Wh.', '.....WH.Wh.', '.....WWWWW.', '.WWWWWWWEWh', 'WWWWWWWWWWW', 'WwWWWWWWWw.', '.wwWWWWww..'], legs: [['.WW..WW....'], ['W......WW..']], stride: 18, hop: 6, speed: 76, gap: 17, sounds: ['hop'],
    },
    squirrel: {
      body: ['..aaa......', '.aAAaa.a.a.', 'aAAaaa.aaa.', 'aAa.aa.aaEa', 'aAa....aaaa', 'aAAa.aaaaW.', '.aAAaaaaWW.', '..aaaaaaW..'], legs: [['....aa.aa..'], ['...a....a..']], stride: 15, hop: 4, speed: 84, gap: 16, sounds: ['squirrel'],
    },
    hedgehog: { body: ['...u.u.u....', '..uuuuuuu...', '.uauauauuu..', 'uuuauauauFF.', 'uauauauuFEFk', '.uuuuuuuFFF.'], legs: [['..t.t..t.t..'], ['...tt..tt...']], stride: 5, speed: 30, gap: 15, sounds: ['snuffle-happy'] },
    pickle: { body: ['..nnn.', '.nNnnn', '.nnNne', '.nNEnE', '.nnEnE', '.nNnne', '.nnnee', '.nNnne', '..nee.'], legs: [['..E.E.'], ['..EE..']], stride: 5, bob: 1, hop: 1, speed: 38, gap: 9, sounds: ['hop'] },
    ant: { body: ['.kk.kk.kEk', 'kKkkKkkkkk'], legs: [['.k.k.k.k..'], ['k.k.k.k...']], stride: 3, speed: 46, gap: 12, sounds: [] },
    crab: { body: ['r........r', 'rr.W..W.rr', 'rr.E..E.rr', '.rrOrrrrr.', '..rrrrrRr.', '..RRRRRRR.'], legs: [['.r.r..r.r.'], ['r.r....r.r']], stride: 4, speed: 40, gap: 13, sounds: ['chop'] },
    snail: { body: ['...oOo....', '..oqOqo.y.', '..oOqOo.yy', '..qoOoq.yy', 'yyyyyyyyyy'], legs: [['yyyyyyyyy.'], ['.yyyyyyyy.']], stride: 2, speed: 9, gap: 16, sounds: [] },
    tortoise: { body: ['...ennne.....', '..enNnNne....', '.enNnnNnne.nn', '.ennnnnnnennE', '.eeeeeeeeennn'], legs: [['..nn...nn....'], ['...nn.nn.....']], stride: 4, speed: 12, gap: 18, sounds: [] },
    sock: { body: SOCK('O', 'r', 'R'), legs: [[]], stride: 9, hop: 5, speed: 52, gap: 10, sounds: ['hop'] },
    beetle: { body: ['..rRrr.', '.rkrrkE', 'rrrkrEE'], legs: [['.E.E.E.'], ['E.E.E..']], stride: 3, speed: 26, gap: 9, sounds: [] },
    boot: { body: ['.uTtu...', '.uTtu...', '.uTttu..', '.tTttttt', '.ttttttT', '.UUUUUUU'], legs: [[]], stride: 9, hop: 5, speed: 38, gap: 13, sounds: ['step1'] },
    beanboot: { // a boot with a bean in it that looks out
      body: ['..lL....', '.LLlLl..', '..lnL...', '..nl....', '.uTtu...', '.uTtu...', '.uTttu..', '.tTttttt', '.ttttttT', '.UUUUUUU'], legs: [[]], stride: 9, hop: 5, speed: 36, gap: 13, sounds: ['step1'],
    },
    leafsoup: { // the soup that has grown leaves, with its pot
      body: ['..lL..Ll..l.', '.LLlLLllLll.', '..lnLlnLln..', 'ssssssssssss', 'dSSsssssssdd', '.SSWssWsssd.', '.SsEssEsssd.', '.Sssssssssd.', '..dddddddd..'],
      legs: [['..l......l..', '..ll.....ll.'], ['....l..l....', '....ll.ll...']], stride: 7, hop: 1, speed: 48, gap: 16, sounds: ['step1'],
    },
    redshoe: { body: ['rr....', 'rOr...', 'rrrr.r', 'RrrrOr', 'RRRRRR'], legs: [[]], stride: 8, hop: 4, speed: 36, gap: 8, sounds: ['hop'] },
    coinling: { body: ['..gggg...', '.gGGgggo.', 'gGgyyEgoo', 'gGgyygg..', 'ggggggy..', '.yggyy...'], legs: [['..o.o....'], ['...oo....']], stride: 4, bob: 1, speed: 26, gap: 12, sounds: ['coin1'] },
    bootcrab: { // the boot of Old Nemo and the crab who lives in it
      body: ['....uTtu.....', '....uTtu.....', '....uTttu....', '....tTttttt..', 'r...ttttttT.r', 'rr..UUUUUUU.r', '.r.W..W....rr', '.rrE..Errrrr.', '...rrOrrrr...'],
      legs: [['..r.r..r.r...'], ['.r.r....r.r..']], stride: 4, speed: 26, gap: 18, sounds: ['chop'],
    },
    seal: {
      body: ['.......dddd..', '......dsssEk.', '......dssssWW', '.....dssssss.', '....dSsssss..', '...dSsssss...', '..dSssssss...', 'd.dssssssss..', 'dddsswwwwwd..'],
      legs: [['.d.dd...ddd..'], ['d..d.ddd.....']], stride: 9, hop: 2, speed: 32, gap: 18, isHeavy: true, sounds: ['dog-happy'],
    },
    toastsoldier: { // a finger of toast with a pin for a sword
      body: ['.uuuu..', '.uTtu.S', '.TtEE.S', '.TttttS', '.Ttttgg', 'tTttttu', '.Ttttt.', '.uTttu.', '.uuuuu.'], legs: [['.U...U.'], ['..U.U..']], stride: 5, bob: 1, speed: 30, gap: 10, sounds: ['step1'],
    },
    pawn: { // from the board of Josephine Onestep
      body: ['..WWw..', '.WWWWw.', '.WWEWEw', '..WWw..', '.WWWww.', '..WWw..', '..WWw..', '.WWWww.', 'WWWWWww', 'XXXXXXX'], legs: [[]], stride: 13, hop: 4, speed: 14, gap: 13, sounds: ['step1'],
    },
    beanling: { body: ['..l..', '.nNn.', 'nNnnn', 'nWnWn', 'nEnEn', 'nnnne', '.eee.'], legs: [['.n.n.'], ['..n..']], stride: 4, hop: 1, speed: 20, gap: 8, sounds: ['hop'] },
    cheesewalker: { body: ['....GGGGG....', '...GGgggggg..', '..GgygggWgWy.', '.GggggggEgEy.', '.ggggyggggggy', '.yyyyyyyyyyyy', '.gggggyggggyy', '..yyyyyyyyyy.'], legs: [['...o.....o...', '...oo....oo..'], ['.....o.o.....', '.....oo.oo...']], stride: 7, bob: 1, speed: 28, gap: 17, sounds: ['step1'] },
    slidingpenguin: { body: ['............kkk..', '.kkkkkkkkkkkkkWEk', 'kkkkkkkkkkkkkkWWoo', '.WWWWWWWWWWWWWWk.', '..WWWWWWWWWWWW...'], legs: [['kk...............']], stride: 40, speed: 118, gap: 30, sounds: ['whoosh', 'duck-happy'] },
    baby: { body: ['....fff..', '...fFFFf.', '...FEFEf.', '.w.fFFf..', 'WWWWwff..', 'WWWWWwf..', '.WWWw....'], legs: [['.f..f....'], ['f....f...']], stride: 5, bob: 1, speed: 44, gap: 15, sounds: ['mouse-happy'] },
    bonedog: { // a dog who has found the best bone of all
      body: ['......aa.....', 'a....aAAaW.W.', '.a...aAAEaWWW', '.aaaaaAAAAEWW', '..aAAAAAaaWWW', '..aAAAAAa.W.W', '..aaaaaaa....'], legs: [['.aa.aa.aa....'], ['...aa.aa.....']], stride: 12, hop: 3, speed: 88, gap: 20, sounds: ['dog-happy'],
    },
    bear: {
      body: ['...............aa..aa.', '..............aAAaaAa.', '....aaaaaaaa.aAAAAAAa.', '..aaAAAAAAAAaaAAEAAEa.', '.aAAAAAAAAAAAAAAAATTTk', 'aAAAAAAAAAAAAAAAAaTTTT', 'aAAAAAAAAAAAAAAaaaaTT.', 'aAAAAAAAAAAAAAaaaa....', 'aaAAAAAAAAAAaaaaa.....', 'aaaAAAAAAaaaaaaaa.....', '.aaaaaaaaaaaaaaaa.....'],
      legs: [['.aaa..aaa..aaa.aaa....', '.aaa...uaa.aaa..uaa...'], ['..aaa.aaa..aaaaaa.....', '..uaa.aaa..uaaaaa.....']], stride: 14, bob: 1, speed: 38, gap: 30, isHeavy: true, sounds: ['bear-happy'],
    },
    kitten: { body: ['.......o..o', 'o......oOoo', 'o......oEoE', '.oooooooOph', '.oOqOqOooo.', '.ooooooo...'], legs: [['.o.o..o.o..'], ['..oo..oo...']], stride: 7, hop: 2, speed: 58, gap: 15, sounds: ['cat-happy'] },
    greykitten: { body: ['.......s..s', 's......sSss', 's......sEsE', '.sssssssSph', '.sSdSdSsss.', '.sssssss...'], legs: [['.s.s..s.s..'], ['..ss..ss...']], stride: 7, hop: 2, speed: 62, gap: 15, sounds: ['cat-happy'] },
    captainduck: { // the duck of Bastian Paddlefoot with her whistle and hat
      body: ['......bbbb..', '.....bbggbb.', '.......WWW..', '......WWWEWS', '......WWWWoo', '.......rrr..', 'w....WWWrw..', 'wwWWWWWwww..', '.wWWwwWWWWw.', '.wWWWWWWWww.', '..wwwwwwww..'],
      legs: [['....o..o....', '....oo.oo...'], ['.....oo.....', '.....ooo....']], stride: 7, bob: 1, speed: 36, gap: 16, sounds: ['whistle'],
    },
  };
  // Children with drums, soldiers and others: they are drawn like everybody else in the kingdom.
  const drumOf = (cloth) => (brush) => {
    brush(8, 13, 7, 5, PALETTE[cloth][2]);
    brush(8, 13, 7, 1, '#ffffff');
    brush(8, 17, 7, 1, PALETTE.gold[3]);
    [9, 12].forEach((x) => brush(x, 14, 1, 3, PALETTE.gold[3]));
  };
  const hornOf = () => (brush) => {
    brush(11, 6, 5, 2, PALETTE.gold[3]);
    brush(16, 5, 2, 4, PALETTE.gold[4]);
    brush(9, 9, 3, 2, PALETTE.skin[3]);
  };
  const PEOPLE = {
    drummer: { hair: 'gold', top: 'red', legs: 'blue', hat: 'cap', capColor: 'red', build: 'child', front: drumOf('blue') },
    drummerette: { hair: 'orange', top: 'blue', legs: 'brown', style: 'braids', build: 'child', front: drumOf('red') },
    piper: { hair: 'black', skin: 'brown', top: 'green', legs: 'brown', hat: 'cap', capColor: 'green', build: 'child', front: hornOf() },
    child: { hair: 'brown', top: 'gold', legs: 'green', build: 'child' }, girl: { hair: 'red', top: 'purple', skirt: true, style: 'braids', build: 'child' },
    boy: { hair: 'black', skin: 'dark', top: 'orange', legs: 'blue', style: 'curly', build: 'child' }, farmer: { hair: 'brown', top: 'green', legs: 'brown', hat: 'straw', item: 'sack' },
    lady: { hair: 'gold', top: 'rose', skirt: true, style: 'bun', item: 'basket' }, cook: { hair: 'orange', top: 'white', legs: 'blue', apron: true, hat: 'baker', item: 'spoon' },
    man: { hair: 'black', skin: 'tan', top: 'blue', legs: 'black' }, woman: { hair: 'brown', skin: 'brown', top: 'gold', skirt: true, style: 'long' },
    guard: { hair: 'brown', top: 'blue', legs: 'black', hat: 'helmet', tabard: true }, bride: { hair: 'brown', top: 'white', skirt: true, style: 'long', item: 'flower' },
    groom: { hair: 'black', top: 'black', legs: 'black', hat: 'tall' }, thief: { hair: 'black', top: 'black', legs: 'black', hat: 'bandana', capColor: 'black', item: 'sack' },
    granny: { hair: 'white', top: 'purple', skirt: true, style: 'bun' }, ribbonman: { hair: 'orange', top: 'white', legs: 'red', hat: 'cap', capColor: 'red', front: (brush) => { brush(-4, 11, 20, 2, PALETTE.red[3]); brush(-7, 12, 4, 2, PALETTE.red[2]); brush(15, 12, 4, 2, PALETTE.red[2]); } },
    pirate: { hair: 'black', top: 'red', legs: 'black', hat: 'bandana', capColor: 'red', beard: 'black', item: 'sword' }, sweep: { hair: 'black', top: 'black', legs: 'black', hat: 'beret', capColor: 'stone' },
    knight: { hair: 'brown', top: 'stone', legs: 'stone', hat: 'helmet', item: 'sword' }, viking: { hair: 'gold', top: 'brown', legs: 'blue', hat: 'horned', beard: 'gold', item: 'axe' },
  };
  if (!ITEMS.spoon) PEOPLE.cook.item = 'bread';
  const WALK = { legs: ['stride', 'push', 'pass', 'reach'], stride: STEP_LENGTH * 1.6 };

  const merged = (parts) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    Object.values(parts).forEach((part) => layer.stamp(part));
    return layer;
  };
  // Somebody of the cast, one of the people above, or somebody of the stories: the four drawings of a walk, cut out.
  const walkerOf = (look, isPlain = false) => {
    const frames = WALK.legs.map((legs) => {
      const pose = { ...STANDING, legs, smiling: true };
      if (isPlain) return merged(drawPerson(look, pose, false, 0));
      return look.animal ? castSprite(look, pose, false, 1) : drawCastPerson(look, pose, false);
    });
    return frames.map((frame) => {
      const { left, right, top } = boundsOf(frame);
      const layer = new PixelLayer(right - left, SPRITE.footY + 1 - top);
      layer.context.drawImage(frame.canvas, -left, -top);
      return layer;
    });
  };
  const GUEST_RUNS = { // how somebody of the cast goes through the hall
    buttercup: { sounds: ['cow-happy'], isHeavy: true, speed: 38 }, 'little-moo': { sounds: ['cow-happy'], hop: 2, speed: 52 }, chestnut: { sounds: ['horse-happy'], hop: 3, stride: 22, speed: 96, isHeavy: true },
    'gregory-honk': { sounds: ['goose-happy', 'goose-ask'], bob: 1, stride: 9, speed: 62 }, 'papa-waddle': { sounds: ['duck-happy'], bob: 1, stride: 8, speed: 34 },
    'henrietta-fluff': { sounds: ['hen-happy', 'cluck'], hop: 1.5, stride: 7, speed: 52, gap: 17 }, marmalade: { sounds: ['cat-happy'], bob: 1, speed: 40 },
    button: { sounds: ['dog-happy'], hop: 3, stride: 12, speed: 66 }, 'scruff-mcbark': { sounds: ['dog-happy'], hop: 2, stride: 14, speed: 80 }, 'petunia-trotter': { sounds: ['pig-happy'], hop: 2, stride: 12, speed: 56 },
    'nibbles': { sounds: ['goat-happy'], hop: 2, stride: 12, speed: 54 }, 'old-curlyhorn': { sounds: ['goat-happy', 'log1'], hop: 2, stride: 15, speed: 90, isHeavy: true },
    'patient-percy': { sounds: ['donkey-happy'], bob: 1, speed: 34 }, 'sidney-sidestep': { sounds: ['chop'], bob: 1, stride: 5, speed: 44 },
  };
  // The same animals in another fur, or with something on the head. [column, row] is where its middle stands on the back of the head.
  const FURS = {
    grey: [[PALETTE.orange, PALETTE.stone]], black: [[PALETTE.orange, PALETTE.black], [PALETTE.gold, PALETTE.black]], green: [[PALETTE.white, PALETTE.green], [PALETTE.black, ['#12393f', '#12393f', '#1d5f52', '#1d5f52', '#2f8a5a']]],
    cream: [[PALETTE.orange, [PALETTE.brown[1], PALETTE.brown[2], PALETTE.plaster[1], PALETTE.plaster[3], PALETTE.plaster[4]]]],
  };
  const inFur = (layer, fur) => {
    FURS[fur].forEach(([from, to]) => swapColors(layer, from.map((color, i) => [color, to[i]])));
    return layer;
  };
  const wearing = (layer, hat, x) => {
    const wide = new PixelLayer(layer.width + 6, layer.height + hat.height - 3);
    const column = layer.width - x + 3;
    let head = 0;
    const { data } = layer.context.getImageData(0, 0, layer.width, layer.height);
    while (head < layer.height && data[(head * layer.width + layer.width - x) * 4 + 3] === 0) head += 1;
    wide.stamp(layer, 3, hat.height - 3);
    wide.stamp(hat, column - hat.width / 2, head);
    return wide;
  };
  const DRESSED = { // like whom, in which fur, with which hat, and how far from the nose it sits
    bluecat: { like: 'marmalade', fur: 'cream' }, greycat: { like: 'marmalade', fur: 'grey' }, blackcat: { like: 'marmalade', fur: 'black' },
    ministercat: { like: 'marmalade', fur: 'grey', hat: 'tallhat', x: 7 }, crowngoat: { like: 'nibbles', hat: 'crown', x: 13 }, helmetgoat: { like: 'nibbles', hat: 'helmet', x: 13 },
    hatcow: { like: 'buttercup', hat: 'redhat', x: 7 }, greencow: { like: 'buttercup', fur: 'green' },
  };
  // Those who are not in the cast but in a story.
  const STORY_RUNS = { winter: { stride: 9, hop: 2, speed: 40, sounds: ['step1'] }, luna: { stride: 11, bob: 1, speed: 34, sounds: ['step1'] } };
  const dressed = ({ like, fur, hat, x, ...rest }) => {
    const plain = runner(like);
    const frames = plain.frames.map((frame) => {
      const copy = new PixelLayer(frame.width, frame.height);
      copy.stamp(frame);
      if (fur) inFur(copy, fur);
      return hat ? wearing(copy, picture(hat), x) : copy;
    });
    return { ...plain, ...rest, frames };
  };
  const runner = (name) => once(`runner ${name}`, () => {
    const kind = RUNNERS[name];
    if (kind) return { bob: 0, hop: 0, waddle: 0, ...kind, frames: kind.legs.map((legs) => layerFrom([...kind.body, ...legs])) };
    if (DRESSED[name]) return dressed(DRESSED[name]);
    if (STORY_RUNS[name]) return { bob: 0, hop: 0, waddle: 0, gap: 20, ...STORY_RUNS[name], frames: walkerOf(personNamed(name).look, !personNamed(name).look.id) };
    if (PEOPLE[name]) {
      const isChild = PEOPLE[name].build === 'child';
      return { bob: 1, hop: 0, waddle: 0, speed: 34, gap: 19, sounds: ['step1'], stride: isChild ? 9 : 11, frames: walkerOf(PEOPLE[name]) };
    }
    const { look } = CAST.find(({ id }) => id === name);
    const frames = walkerOf(look);
    forgetDrawings(look);
    return { bob: 0, hop: 0, waddle: 0, stride: 12, speed: 44, gap: frames[0].width + 3, sounds: [], ...GUEST_RUNS[name], frames };
  });
  // The same drawings the other way round.
  const facing = (name, isLeft) => {
    const right = runner(name);
    if (!isLeft) return right;
    return once(`runner ${name} left`, () => ({ ...right, frames: right.frames.map(mirrored) }));
  };

  // ---- birds and insects with their wings up and down
  const FLIERS = {
    goose: { frames: [['....W.......', '....WW......', '....wWW..W..', 'w..wWWWWWWWE', '.wWWWWWWW.WW', '..wwWWWw..oo'].slice(0, 6), ['............', '.........W..', 'w...WWWWWWWE', '.wWWWWWWW.WW', '..wwwWWw..oo', '...WWw......', '...Ww.......']], beat: 5, sound: 'goose-happy' },
    crow: { frames: [['..k.....', '..Kk....', '..KKk.kk', 'kkKKKkkE', '.kkkkk.y'], ['........', '......kk', 'kkkKKkkE', '.kKKkk.y', '..Kk....', '..k.....']], beat: 6, sound: 'raven-happy' },
    gull: { frames: [['w.......w', 'WWw...wWW', '.WWWWWWW.', '...WEo...'], ['.........', '..WWWWW..', 'WWWWEoWWW', 'w.......w']], beat: 3.5, sound: 'gull' },
    pigeon: { frames: [['..S.....', '..SS....', '..sSS.ss', 'ddssssnE', '.dsssss.'], ['........', '......ss', 'ddssssnE', '.dsssss.', '..SSs...', '..Ss....']], beat: 7, sound: 'whoosh' },
    owl: { frames: [['t........t', 'ttu.tt.utt', '.ttuEEutt.', '..tuTTut..', '...tTTt...'], ['....tt....', '..tuEEut..', '.ttuTTutt.', 'ttu.TT.utt', 't........t']], beat: 4, sound: 'owl-happy' },
    bat: { frames: [['k......k', 'kk.kk.kk', 'kKkrrkKk', '.kkkkkk.', '..k..k..'], ['...kk...', '..krrk..', '.kkkkkk.', 'kKkkkkKk', 'k......k']], beat: 6, sound: 'mouse-ask' },
    bee: { frames: [['..WB..', 'kgkgk.', 'kgkgkE', '.gkgk.'], ['......', 'WBgkgk', 'kgkgkE', '.gkgk.']], beat: 11, isFlat: true, sound: 'bee-happy' },
    butterfly: { frames: [['CC.CC', 'CLkCC', '.CkC.', 'CC.CC'], ['.C.C.', '.CkC.', '..k..', '.C.C.']], beat: 5, isFlat: true, isColourful: true },
    bigbutterfly: { frames: [['.CC...CC.', 'CLLC.CLLC', 'CLWCkCWLC', '.CLCkCLC.', '..CCkCC..', '.CLCkCLC.', '.CC...CC.'], ['..C...C..', '..CC.CC..', '..CLkLC..', '..CLkLC..', '...CkC...', '..CLkLC..', '..C...C..']], beat: 4.5, isColourful: true },
    moth: { frames: [['pP.Pp', 'ppupp', '.pup.', '.P.P.'], ['..p..', '.pup.', '.PuP.', '..P..']], beat: 9, isFlat: true },
    ladybird: { frames: [['w...w', '.rEr.', '.rEr.'], ['.....', 'wrErw', '.rEr.']], beat: 10, isFlat: true },
    firefly: { frames: [['GG', 'gG'], ['Gg', 'gy']], beat: 1.2, isFlat: true, isGlowing: true },
  };
  Object.assign(FLIERS, {
    parrot: { frames: [['..b.......', '..bB......', '..bBg.rrr.', '..rbgrrWEg', 'rrrrrrrrgg', 'bbrrrrrr..'], ['.......rrr', '......rWEg', 'rrrrrrrrgg', 'bbrrbrrr..', '..bBg.....', '..bB......', '..b.......']], beat: 6, sound: 'raven-happy' },
    sparrow: { frames: [['..u...', '..uu..', '.tuutt', 'uttttE', '.tTTo.'], ['....tt', 'uttttE', '.ttTTo', '..uu..', '..u...']], beat: 9, sound: 'raven-happy' },
    hawk: { frames: [['u........u', 'uTu....uTu', '.uTTuuTTu.', '..uTTETu..', '...uTyu...'], ['...uuuu...', '..uTTETu..', '.uTTTyTTu.', 'uTu....uTu', 'u........u']], beat: 3, sound: 'raven-ask' },
    stork: { frames: [['......k.........', '.....kW.........', '....kWW.........', '....WWW...WWW...', 'k..WWWWWWWWWEooo', '.kWWWWWWWw.WW...', 'oooowWWw........'], ['..........WWW...', 'k..WWWWWWWWWEooo', '.kWWWWWWWw.WW...', 'oooowWWWw.......', '.....WWW........', '......kW........', '.......k........']], beat: 2.6, sound: 'gull' },
    seed: { frames: [['W.W.W', '.WWW.', '..w..', '..u..'], ['.W.W.', '.WWW.', '..w..', '.u...']], beat: 2, isFlat: true },
    fluff: { frames: [['.WW', 'WWw', 'ww.'], ['WW.', 'wWW', '.ww']], beat: 2, isFlat: true },
    ghost: { frames: [['...WWWW...', '..WWWWWB..', '.WWWEWEB..', '.WWWEWEBB.', '.WWWWWWBWB', 'BWWWkkWBB.', 'BWWWWWWB..', '.WWWWWWB..', '..WWWWB...', '.BWWBWB...', 'BB..BB....'], ['...WWWW...', '..WWWWWB..', '.WWWEWEB..', '.WWWEWEB..', '.WWWWWWBB.', '.WWWkkWBWB', 'BWWWWWWBB.', 'BWWWWWWB..', '.WWWWWB...', '..WBWWB...', '...BB.BB..']], beat: 1.6, isSoft: true, sound: 'spirit-happy' },
  });
  const FLIER_RAMPS = ['orange', 'blue', 'rose', 'gold', 'purple'];
  const flier = (name, variant = 0) => {
    const { isColourful, isFlat, isSoft, ...kind } = FLIERS[name];
    const ramp = PALETTE[FLIER_RAMPS[variant % FLIER_RAMPS.length]];
    return once(`flier ${name} ${isColourful ? variant % FLIER_RAMPS.length : 0}`, () => {
      const colors = isColourful ? { ...COLORS, C: ramp[3], L: ramp[4], k: OUTLINE } : COLORS;
      const right = kind.frames.map((rows) => {
        const layer = layerFrom(rows, isSoft ? { ...colors, B: '#bccdec', W: '#eef4ff' } : colors, !isFlat);
        if (isSoft) swapColors(layer, [[OUTLINE, '#7f8fc4'], [COLORS.E, '#3f3c74']]);
        return layer;
      });
      return { ...kind, right, left: right.map(mirrored) };
    });
  };

  // ---- big things on wheels
  const CARTS = {
    kettle: { // the first train: a kettle on wheels
      rows: ['............uu......', '...........uUUu.....', '......ssssssssss..S.', '....sSSSSssssssssSS.', '...sSSSsssssssssdsS.', '.t.sSSsssssssssddsd.', 'ttsSSssssssssssdd...', 't.sSsssssssssssdd...', 't.sSssssssssssddd...', '...sssssssssdddd....', 'RRRRRRRRRRRRRRRRRR..'],
      wheels: [4, 14], radius: 3, isSteaming: { x: 18, y: 2 }, speed: 78, sounds: ['whistle', 'mill'],
    },
    station: { // a small station that wants to see its train
      rows: ['.........rr...........', '........rRRr..........', '......rrRRRRrr........', '....rrRRRRRRRRrr......', '..rrRRRRRRRRRRRRrr....', 'rrRRRRRRRRRRRRRRRRrr..', '..pppppppppppppppp....', '..pPPWWWWPPuuuuPPp....', '..pPPWEWWPPutttuPp....', '..pPPWEEWPPutttuPp....', '..pPPWWWWPPuttguPp....', '..pPPPPPPPPutttuPp....', '..pPPPPPPPPutttuPp....', 'uuuuuuuuuuuuuuuuuuuuuu'],
      wheels: [4, 17], radius: 3, speed: 30, sounds: ['mill', 'bell'],
    },
    beancart: { rows: ['...nN.nN...nN.nN....', '..nNnnNnnNnnnNnnN...', '.nnnNnnnnNnnnnNnnn..', 'TTTTTTTTTTTTTTTTTT..', 'uttttuttttuttttutt..', 'uuuuuuuuuuuuuuuuuu.u', '..................uu'], wheels: [4, 13], radius: 3, speed: 84, sounds: ['mill'] },
    house: { rows: ['..........UU....', '....r.....uU....', '...rRr....uU....', '..rRRRrrrrrrrr..', '.rRRRRRrrrrrrrr.', 'rRRRRRRRrrrrrrrr', '.pPpppPpppppppP.', '.pPuupPpgGpuuPp.', '.pPutpPpgGpuuPp.', '.pPutpPpppppppP.', 'uuuuuuuuuuuuuuuu'], wheels: [4, 12], radius: 2, speed: 62, sounds: ['log2'] },
    bottleship: { // a ship in a bottle; the crew waves
      rows: ['...BBBBBBBBBBBBBB.......', '.BBW.....u......BB......', '.BW......uWW......B.....', 'BW...u...uWWWW.....BBBB.', 'B....uWW.uWWWWW........t', 'B....uWWWuWWWW.........t', 'B..f.uWW.u...f.....BBBBt', 'B.uuuuuuuuuuuuuu..B.....', '.B.uttttttttttu...B.....', '.BBbbbbbbbbbbbbbBB......', '...BBBBBBBBBBBBBB.......', 'TTTTTTTTTTTTTTTTTTTTT...'],
      wheels: [4, 17], radius: 2, speed: 36, sounds: ['shipbell', 'mill'],
    },
    cart: { rows: ['..OOo..Ooo..OOo.....', '.OooqOOooqOOooqo....', 'TTTTTTTTTTTTTTTTTT..', 'uttttuttttuttttutt..', 'uuuuuuuuuuuuuuuuuu.u', '..................uu'], wheels: [4, 13], radius: 3, speed: 38, sounds: ['mill'] },
    tub: { rows: ['........u...........', '........uWW.........', '........uWWWW.......', '........uWWWWWW.....', '........uWWWW.......', '...ff...u....ff.....', '..affa..u...tffu....', '...ff...u....ff.....', 'WWWWWWWWWWWWWWWWWWWW', '.WwwwwwwwwwwwwwwwwX.', '.WwwwwwwwwwwwwwwwXX.', '..WwwwwwwwwwwwwwXX..', '...XXXXXXXXXXXXXX...'], wheels: [4, 14], radius: 2, speed: 100, sounds: ['whoosh'] },
  };
  const drawWheel = (radius, turn) => {
    const layer = new PixelLayer(radius * 2 + 3, radius * 2 + 3);
    layer.outlined((part) => {
      part.blob(radius + 1.5, radius + 1.5, radius, radius, [PALETTE.wood[2], PALETTE.wood[2], PALETTE.wood[3]]);
      const spoke = [[0, 1], [1, 1], [1, 0], [1, -1]][turn];
      for (let i = -radius + 1; i < radius; i += 1) part.dot(radius + 1 + spoke[0] * i, radius + 1 + spoke[1] * i, PALETTE.wood[0]);
      part.dot(radius + 1, radius + 1, PALETTE.gold[3]);
    });
    return layer;
  };
  const cart = (name, isLeft) => once(`cart ${name} ${isLeft}`, () => {
    const kind = CARTS[name];
    const body = layerFrom(kind.rows);
    return { ...kind, body: isLeft ? mirrored(body) : body, turns: [0, 1, 2, 3].map((turn) => drawWheel(kind.radius, turn)) };
  });

  HallProps = { once, COLORS, layerFrom, fromRows: (name, rows, colors = {}, hasOutline = true) => once(name, () => layerFrom(rows, { ...COLORS, ...colors }, hasOutline)), confetto, flaglet, PARTY, mirrored, cropped, merged, picture, spun, tilted, coins, coinFrames, heart, note, letterZ, bubble, balloon, lantern, puff, ball, BALL_TURNS, runner: facing, flier, cart, PEOPLE, names: { ROWS, FLAT, BALLS, RUNNERS, PEOPLE, FLIERS, CARTS, PUFFS, DRESSED, STORY_RUNS } };
}
