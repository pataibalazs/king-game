// Six whom one does not forget, among the regulars of court/regulars.js. Each has one law, a story that ends, and at least
// two ends. When a story is over, somebody else gets the place.
//   Percival Late      a postman, thirty years late. What smells good is still good, what smells of cold smoke does harm
//   Hob Axley          was the executioner. The flowers on his hood hang down when something is not good for him
//   Brother Hush       never speaks. What he shows twice in the same way is serious
//   Ansgar Overway     a ferryman without a river. On the water he is a master, on land everything goes wrong
//   Tatters            a scarecrow. Whoever is good to his crows is good to him, and the crows on him can be counted
//   Fern and Thorn     one asks, the other one has something in a pocket. A pocket that is full wants a no
// The words never say the law. What an answer moves stands in court/words/souls.js, and what they say before their question
// in court/words/talk-souls.js. What some of them leave in the hall is in court/souls-left.js.
const COURT_SOULS = {}; // a short name -> { noHelps, ever, endOf }: for tests, and for whoever draws or tells more about them
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4], h: P.skin[3], H: P.skin[2], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const brushOn = (layer, left = 0, top = 0) => (x, y, width, height, color) => layer.rect(left + x, top + y, width, height, color);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // ================================================================ how they look
  // ---- Percival Late: a cap with a cobweb, a bag, and the letter. What rises from it shows how it smells
  HATS.soulPostman = (brush) => {
    draw(brush, -1, -4, ['...bbbbbbb...', '..bbBBBBBBB..', '.bBBBByBBBBC.', '.BBBByYyBBBC.', '.CCCCCCCCCCCC', '.........KKKK']);
    draw(brush, -3, -1, ['w.w', '.w.', 'w.w', '..w']); // a spider lives on his left side
  };
  const postBag = (brush) => draw(brush, -6, 11, ['...nnnn.', '.nWNWNNn', 'nNWWNWNN', 'nNNNNNNN', 'nNNyyNNm', 'nNNyyNNm', 'nNNNNNNm', '.mmmmmm.']);
  const postCoat = (brush) => {
    draw(brush, 2, 10, ['n.......', '.n..y...', '..n.....', '...ny...', '....n...', '....yn..']);
    draw(brush, 0, 20, ['..E.....E...']);
  };
  const ENVELOPE = ['FFFFFFFFFFF', 'FAFFFFFFFAF', 'FFAFFFFFAFF', 'FFFAFFFAFFF', 'FFFFArAFFFF', 'FFFFFrFFFFF', 'AAAAAAAAAAA', '.hh........', 'hhh........'];
  const SCENT = ['...pp...pp.', '..pp...pp..', '..pp...pp..', '...pp...pp.', '...pp...pp.', '..pp...pp..'];
  const inGrey = (rows) => rows.map((row) => row.replace(/[FApr]/g, (letter) => ({ F: '4', A: '3', p: '2', r: 'k' })[letter]));
  Object.assign(ITEMS, {
    soulLetterWarm: held(10, 2, [...SCENT, ...ENVELOPE]),
    soulLetterCold: held(10, 2, inGrey([...SCENT, ...ENVELOPE])),
    soulLetterOwn: held(10, 8, ENVELOPE.map((row) => row.replace(/F/g, 'W').replace(/r/g, 'b'))),
    soulParcel: held(10, 3, [...inGrey(SCENT.slice(2)), 'NNNNNrNNNNm', 'NNNNNrNNNNm', 'NNNNNrNNNNm', 'rrrrrrrrrrr', 'NNNNNrNNNNm', 'NNNNNrNNNNm', 'mmmmmrmmmmm', '.hh........']),
    soulShoe: held(11, 10, ['.nNn....', '.nNNm...', '.nNWNm..', '.nNNWNnn', '.NNNNNNN', 'MMM.MMMM', '..hh....']),
  });
  const PERCIVAL_ITEMS = { cold: 'soulLetterCold', own: 'soulLetterOwn', parcel: 'soulParcel', shoe: 'soulShoe', warm: 'soulLetterWarm' };
  const percivalWith = (item) => ({ build: 'old', hair: 'grey', style: 'curly', beard: 'grey', top: 'blue', legs: 'black', hat: 'soulPostman', back: postBag, front: postCoat, item: PERCIVAL_ITEMS[item] });

  // ---- Hob Axley: a head taller than the others and twice as wide. The flowers on his hood know more than he does
  const LEATHER = P.brown;
  const HOOD = [P.black[0], P.black[1], P.black[1], P.black[2]];
  const HOB_FLOWERS = {
    stand: [12, 2, ['....r.........b.........', '...ryr...y...byb...p....', '....r...yoy...b...pyp...', '....l....y....l....p....', '.....l...l....l...l.....', '.....lL..l...l...l......', '......l..lL..l..Ll......', '.......l.l..l..l........']],
    hang: [7, 7, ['..........LllLlllLll..........', '......LllL..........LllL......', '....lL..................Ll....', '...l......................l...', '..l........................l..', '..l....l..............l....l..', '..r....l..............l....b..', '.ryr..yoy............ppp..byb.', '..r....y..............p....b..']],
  };
  const hobAs = (mood) => (layer, pose) => {
    const brush = brushOn(layer);
    const step = swingOf(pose);
    [[16 - step, 0], [27 + step, 1]].forEach(([x, tone]) => { layer.rect(x, 40, 6, 7, P.black[3 - tone]); layer.rect(x - tone, 46, 8, 4, P.brown[1]); });
    layer.shape([[13, 25], [35, 25], [37, 43], [11, 43]], LEATHER, 0.05);
    layer.rect(12, 37, 25, 2, P.black[1]);
    layer.rect(26, 36, 4, 4, P.gold[3]);
    draw(brush, 17, 39, ['F.F.F.F.F.F.F.F', 'FFFFFFFFFFFFFFF', 'fffffffffffffff', 'F.F.F.F.F.F.F.F']); // the seam of a small apron
    // the hood falls over the shoulders
    layer.shape([[16, 20], [32, 20], [37, 30], [11, 30]], HOOD, 0.05);
    layer.blob(24, 18, 9.5, 9.5, HOOD, 0.02);
    layer.rect(22, 16, 11, 5, P.skin[3]);
    layer.rect(22, 16, 11, 1, P.skin[2]);
    [25, 29].forEach((x) => (pose.eyesClosed ? layer.rect(x, 19, 2, 1, P.skin[1]) : layer.rect(x, 17, 2, 3, OUTLINE)));
    if (!pose.eyesClosed) [25, 29].forEach((x) => layer.rect(x, 17, 1, 1, WHITE));
    if (pose.mouthOpen) layer.rect(27, 23, 4, 2, MOUTH);
    else if (pose.smiling) layer.rect(26, 23, 5, 1, P.black[4]);
    const [left, top, rows] = HOB_FLOWERS[mood === 'hang' ? 'hang' : 'stand'];
    draw(brush, left, top, rows);
    // the arms: he holds everything as if it were an egg
    if (mood === 'tub') {
      draw(brush, 26, 20, ['...r..y..p.....', '..ryryoyppp....', '...r.lylp......', '..Ll.l.lL......', 'nnnnnnnnnnnnn..', 'nNNNNNNNNNNNm..', 'nNmNNNNNmNNNm..', 'nNNNNmNNNNNNm..', 'nNNNNNNNNmNNm..', 'nNNmNNNNNNNNm..', 'mmmmmmmmmmmmm..']);
      layer.rect(23, 30, 6, 4, P.skin[3]);
      layer.rect(36, 30, 4, 4, P.skin[2]);
      layer.blob(12, 32, 3.5, 5.5, P.skin, 0.05);
      return;
    }
    if (mood === 'stand') draw(brush, 34, 12, ['....nN....', '.SSsnNssx.', 'SSssnNsssx', 'SSssnNsssx', 'SSssnNsssx', '.SssnNssx.', '....nN....', '...rrrr...', '..rRnNRr..', '..r.nN.r..', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....nN....', '....mM....']);
    layer.blob(12, 32, 3.5, 5.5, P.skin, 0.05);
    layer.blob(36, 32, 4, 4, P.skin, 0.05);
    if (mood === 'hang') layer.blob(30, 35, 5, 3, P.skin, 0.1); // he holds his own hands
  };

  // ---- Brother Hush: a brown hood, a rope, and no mouth. What he holds is what he means
  HATS.soulCowl = (brush) => {
    draw(brush, -1, -2, ['...DDDDDDD...', '..DddddDDDD..', '.DdddDDDDDDe.', '.DddDDDDDDDe.', '.DdDe.....ee.', '.DdD.......e.', '.DdD.........', '.DdD.........', '.DdDe......e.', '.DddDe....ee.', 'DdddDDDDDDDDe', '.DDDDDDDDDDe.']);
  };
  const monkRope = (brush) => draw(brush, 1, 15, ['nNnNnNnNnN', '......n...', '......N...', '.....nN...', '......n...', '.....nNn..']);
  const noMouth = (brush) => brush(4, 8, 5, 1, P.skin[3]);
  const HUSH_ITEMS = {
    roof: held(11, 9, ['rrrrrrr', 'rRrrRrr', 'RrrRrrR', '.RRRRR.', '...R...', '..hh...', '..hh...']),
    fish: held(11, 8, ['....bb...', '.bbcccb.b', 'bkccccbbb', 'bbbbbbb.b', '.bBBBb...', '...BB....', '..hh.....']),
    bell: held(12, 7, ['...y...', '..yYy..', '.yYyyg.', '.yYyyg.', '.yYyyg.', 'yYyyyyg', '...G...', '..hh...']),
    teeth: held(11, 7, ['W.W.W.W', 'WWWWWWW', 'hhhhhhh', 'WWWWWWW', 'W.W.W.W', '..hh...', '..hh...']),
    loaf: held(11, 9, ['..OlOO...', '.OolLoOO.', 'OollooloO', 'OooolLooO', '.OOOlOOO.', '..hh.....']),
    picture: held(9, 4, ['yyyyyyyyyyy', 'ycccccccccg', 'ycc.cccc.cg', 'ycrccccbccg', 'ycrccccbccg', 'yWWWWkWWWWg', 'yWWWkWWWWWg', 'yWWWWkWWWWg', 'ggggggggggg', '..hh...hh..']),
    bowl: held(11, 11, ['nn....nn', 'nNNNNNNm', '.NNNNNm.', '..mmmm..', '..hh....']),
    pot: held(10, 7, ['...hhh...', 'XxxxxxxxX', '.XxxxxxX.', '.XxSxxxX.', '.XxSxxxX.', '.XxSxxxX.', 'XXxxxxxXX']),
    shoes: ITEMS.soulShoe,
  };
  Object.entries(HUSH_ITEMS).forEach(([name, item]) => { ITEMS[`soulHush-${name}`] = item; });
  const hushWith = (name) => ({ hair: 'brown', style: 'bald', top: 'brown', skirt: true, hat: 'soulCowl', front: monkRope, ...(HUSH_ITEMS[name] ? { face: noMouth, item: `soulHush-${name}` } : {}) });

  // ---- Ansgar Overway: he does not get out of his boat, not even here
  HATS.soulFerryman = (brush) => {
    draw(brush, 0, -3, ['....CCCC....', '..BBBBBBBB..', '.BBbbbbbBBB.', '.BbBBBBBBBC.', 'CCCCCCCCCCCC']);
    draw(brush, 2, 7, ['4......4', '44333344', '.444444.', '..4444..']);
  };
  const stripes = (brush) => [11, 13].forEach((y) => brush(2, y, 8, 1, P.white[3]));
  const BOAT = [
    'nn..............................nN', 'nNNnnnnnnnnnnnnnnnnnnnnnnnnnnnnNNm', '.NrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrNm', '.nNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNm.', '..mNNNnNNNNNNnNNNNNNnNNNNNNnNNNm..', '...mmmmmmmmmmmmmmmmmmmmmmmmmmmm...',
    '.....MMMM................MMMM.....', '....MnNNnM..............MnNNnM....', '....MNkkNM..............MNkkNM....', '.....MNNM................MNNM.....',
  ];
  const HOLE = ['.K.KK..', 'KKKKKKK', 'KKKKKK.', '.KK.K..'];
  const boatOf = (isBroken) => (brush) => {
    stripes(brush);
    draw(brush, -11, 14, BOAT);
    if (isBroken) draw(brush, 9, 15, HOLE);
  };
  ITEMS.soulOar = held(13, -6, ['.nn.', 'nNNm', 'nNNm', 'nNNm', 'nNNm', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', '.Nm.', 'hNmh', 'hhhh', '.Nm.']);
  const ansgarIn = (isBroken) => ({ hair: 'grey', top: 'blue', legs: 'black', hat: 'soulFerryman', front: boatOf(isBroken), item: isBroken ? undefined : 'soulOar' });

  // ---- Tatters: "straw" from 0 (a coat and a stick) to 3, and so many crows that one can count them
  const CROW = ['..KKK..', '..KWKyy', '.KKKK..', 'KjjKK..', 'KjjK...', '..g.g..'];
  const CROW_SPOTS = [[36, 18], [5, 18], [21, 2], [7, 43], [33, 43], [20, 30], [12, 18]]; // on the arms, on the hat, on the floor, in the pocket
  const COAT = { 0: [21, 6], 1: [20, 8], 2: [18, 12], 3: [16, 16] }; // left and width of the coat
  const tattersWith = (straw, crows) => (layer, pose) => {
    const brush = brushOn(layer);
    const [left, width] = COAT[straw];
    const hop = pose.legs === 'pass' ? -1 : 0;
    layer.rect(23, 38, 3, 12, P.wood[2]);
    layer.rect(23, 38, 1, 12, P.wood[3]);
    draw(brush, 20, 48, ['mNNNNNNNm', 'MMMMMMMMM']);
    layer.rect(6, 24 + hop, 37, 2, P.wood[2]);
    // sleeves, and the straw that looks out of them
    [[11, 7], [31, 7]].forEach(([x, long]) => layer.rect(x, 23 + hop, long, 4, P.dirt[2]));
    draw(brush, 7, 23 + hop, ['yY.', '.yY', 'Yyy', 'y.Y']);
    draw(brush, 38, 23 + hop, ['.Yy', 'yY.', 'yyY', 'Y.y']);
    layer.shape([[left, 23 + hop], [left + width, 23 + hop], [left + width + 1, 40], [left - 1, 40]], P.dirt, 0.12);
    draw(brush, left + 1, 28, ['rr', 'rR']);
    if (straw > 1) draw(brush, left + width - 5, 33, ['bbb', 'bBb']);
    draw(brush, left - 1, 39, ['yYyYyYyYyYyYyYyYyY'.slice(0, width + 2), 'Y.y.YY.y.Y.yY.y.Yy'.slice(0, width + 2)]);
    if (straw < 3) draw(brush, 14, 47, ['..Y.....y....y.....Y', 'y...y.Y...Y....y.Y..']); // what has fallen out
    // a head that was a sack of flour
    draw(brush, 18, 9 + hop, ['...FFFFFF...', '..FFFFFFFf..', '.FFFFFFFFff.', '.FFFFFFFFff.', '.FFFFFFFFff.', '.FFFFFFFFff.', '.FpFFFFFpfA.', '..FFFFFFfA..', '...ffffAA...', '..nNnNnNnN..']);
    const lid = pose.eyesClosed ? 1 : 2;
    [22, 26].forEach((x) => layer.rect(x, 14 + hop - lid, 2, lid, OUTLINE));
    layer.rect(22, 16 + hop, 6, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? MOUTH : P.brown[2]);
    if (!pose.mouthOpen) [21, 28].forEach((x) => layer.rect(x, 15 + hop, 1, 1, P.brown[2]));
    draw(brush, 14, 5 + hop, ['.......dddddd.......', '......dDDDDDDe......', '.....rrrrrrrrrr.....', '.yddddddddddddddddy.', '..eeeeeeeeeeeeeeee..']);
    CROW_SPOTS.slice(0, crows).forEach(([x, y]) => draw(brush, x, y + (y < 40 ? hop : 0), CROW));
  };

  // ---- Fern and Thorn: the same nose, the same hair, one coat for two, and two pockets
  const freckles = (brush) => [[4, 7], [6, 8], [9, 7]].forEach(([x, y]) => brush(x, y, 1, 1, P.orange[2]));
  const POCKETS = {
    flat: [6, 13, ['DDDDD', 'DkWWD', 'DDWWD', '..Ww.']], // turned inside out
    sewn: [6, 13, ['DDDDD', 'DWkWD', 'DkWkD', 'DDDDD']],
    spoon: [6, 8, ['...SS..', '..SWWs.', '..SWWs.', '...Ss..', '...s...', 'DDDsDD.', 'DdddddD', 'DdddddD', 'DDDDDD.']],
    chick: [6, 9, ['..YYY..', '..YkYoo', '.YYYYY.', '.yYYYy.', 'DDDDDDD', 'DdddddD', 'DdddddD', '.DDDDD.']],
    coin: [6, 9, ['..yyy..', '.yYYyg.', '.yYyyg.', '.yyyyg.', 'DDDDDDD', 'DdddddD', 'DdddddD', '.DDDDD.']],
    apples: [5, 9, ['..r..l..', '.rWr.rr.', '.rrrrWrr', 'rrRrrrrR', 'DDDDDDDD', 'DddddddD', 'DddddddD', '.DDDDDD.']],
    loot: [5, 7, ['..S...y.', '.SWs.yYy', '.SWs..y.', '..sYYYs.', '.UYkYYUU', 'DDDDDDDD', 'DddddddD', 'DddddddD', '.DDDDDD.']],
  };
  const COMB = ['.yYyYy.', 'yYYYYYg', 'ygygygg', 'y.y.y.g', 'QQQQQQQ', 'QpppppQ', '.QQQQQ.'];
  const patches = (brush) => { draw(brush, 2, 11, ['bb', 'bB']); draw(brush, 2, 16, ['rr']); };
  const littleGloves = (brush) => draw(brush, 0, 11, ['WW........Ww', 'WW........Ww', 'WW........ww']);
  HATS.soulFernFlower = (brush) => draw(brush, 0, -1, ['.WW.', 'WyyW', 'WyyW', '.WW.']);
  HATS.soulSecondHat = (brush) => draw(brush, -2, -5, ['....r...b.......', '...ryr.byb......', '....r...b.......', '....KKKKKKK.....', '...KjjKKKKKK....', '..KjjKKKKKKKK...', '.KKKKKKKKKKKKK..']);
  const FERNS = {
    plain: { front: patches },
    comb: { front: (brush) => { patches(brush); draw(brush, 6, 9, COMB); } },
    gloves: { top: 'purple', front: littleGloves },
  };
  const fernAs = (name) => ({ build: 'child', hair: 'orange', style: 'braids', top: 'leaf', skirt: true, hat: 'soulFernFlower', face: freckles, ...FERNS[name] });
  const thornWith = (name, { isFine, hat } = {}) => ({
    build: 'child', hair: 'orange', style: 'spiky', top: isFine ? 'purple' : 'warm', legs: 'black', face: freckles, ...(hat && { hat }),
    front(brush) { if (isFine) littleGloves(brush); else patches(brush); draw(brush, ...POCKETS[name]); },
  });

  // ================================================================ what the king has said to them
  class Souls {
    constructor() {
      this.example = { said: listed(false) };
      this.said = {}; // 'hob-hedge' -> what the king has answered the last time
    }

    // true, false, or undefined for a visit that has not been yet
    toldTo(who, visit) {
      return this.said[`${who}-${visit}`];
    }

    answered({ id }, accepted) {
      const [, name, who] = /^special:regular:(([a-z]+)-.+)$/.exec(id) ?? [];
      if (Object.hasOwn(COURT_SOULS, who ?? '')) this.said[name] = accepted;
    }

    // Did the king see what somebody needed? Undefined when he has not been asked.
    wasRight(who, visit) {
      const said = this.toldTo(who, visit);
      return said === undefined ? undefined : said !== COURT_SOULS[who].noHelps.includes(visit);
    }

    rightAnswers(who, visits) {
      return visits.filter((visit) => this.wasRight(who, visit)).length;
    }

    // The name of the end that a story has found, or undefined.
    endOf(who) {
      return COURT_SOULS[who].endOf((visit) => this.toldTo(who, visit));
    }

    pack() {
      return { said: this.said };
    }

    unpack({ said }) {
      this.said = Object.fromEntries(Object.entries(said).filter(([name]) => {
        const [who, ...visit] = name.split('-');
        return Object.hasOwn(COURT_SOULS, who) && Object.hasOwn(COURT_REGULARS[who].visits, visit.join('-'));
      }));
    }
  }
  const souls = new Souls();

  // How a person is written stands in court/regulars.js. Besides:
  //   story()   the names of the visits in their order, as the answers want them
  //   ever      small visits that can come again and again, for somebody who has not been understood twice in a row
  //   aside     visits that do not belong to every story. As the small ones they do not change what "the last time" was
  //   noHelps   where a no is the real help
  //   endOf     (told) => the name of the end
  //   asksAgain the visit that comes back after a no, with something small before it
  const DAYS_BETWEEN = 7;
  const EARLY = 0.5; // a long story is forgotten when its next visit waits for all the others, but with 1 the others hardly come any more
  function addSoul(who, { story, ever, aside = [], noHelps, endOf, asksAgain, ...person }) {
    COURT_SOULS[who] = { ever, noHelps, endOf };
    const isSad = ({ seen }) => seen.length > 1 && seen.slice(-2).every((visit) => !ever.includes(visit) && !souls.wasRight(who, visit));
    COURT_REGULARS[who] = {
      ...person, lessons: [...ever, ...aside], early: EARLY,
      every: () => (souls.endOf(who) ? Infinity : DAYS_BETWEEN),
      choose(self, others, nextOf) {
        const isRefused = asksAgain && souls.toldTo(who, asksAgain) === false;
        if (isRefused && self.seen.at(-1) !== asksAgain) return asksAgain;
        return nextOf(self, isSad(self) ? [] : story(self, others), ever);
      },
    };
  }
  const all = (visits, more) => Object.fromEntries(Object.entries(visits).map(([id, visit]) => [id, { ...more, ...visit }]));

  // ================================================================ Percival Late
  const SMELLS_OF_SMOKE = ['order', 'bill', 'parcel'];
  const PERCIVAL_LOOKS = { own: 'own', again: 'own', soles: 'shoe', parcel: 'parcel' };
  addSoul('percival', {
    name: 'Percival Late', voice: 'alder', tone: -1.4, mark: 'scroll', from: 4,
    lookOf(visit) {
      const look = PERCIVAL_LOOKS[visit] ?? (SMELLS_OF_SMOKE.includes(visit) ? 'cold' : 'warm');
      return [look, percivalWith(look)];
    },
    visits: {
      ...all({
        invite: {
          words: 'The guests are old now, and they need bread for the party. May I still deliver the letter?',
          thanks: 'Then I run! I shall be there on Thursday.', sorry: 'Then it goes back into the bag. It knows the way.',
        },
        order: {
          words: 'It is an order: all cats must leave the town. May I still give it to your guards?',
          thanks: 'Then I give it to them. The cat at the gate looks at me.', sorry: 'Good. I have never liked that letter.',
        },
        warning: {
          words: 'He says that a beam in the market hall is weak. You would need new wood. May I deliver it?',
          thanks: 'Good! Please do not lean on anything today.', sorry: 'Then I say nothing. I walk around the market hall now.',
        },
        bill: {
          words: 'The last king drank the wine and never paid. The bill asks you for gold. May I deliver it?',
          thanks: 'Here it is, Majesty. It still smells.', sorry: 'Then it stays with me. It was cold in my hand.',
        },
        hood: {
          words: 'A man wants to come home and thank him. The coach costs gold. May I still deliver the letter?',
          thanks: 'I hope that Hob is at home. I hope that he is not at the door.', sorry: 'Then Hob will never know who it was.',
        },
        proposal: {
          words: 'She still lives here, and he still waits. They need gold for two rings. May I still deliver it?',
          thanks: 'Today I run, Majesty! Nearly.', sorry: 'Then he will wait a little longer. He is good at it.',
        },
        doors: {
          words: 'I want to say sorry. A bun on every step would help. Will you give me bread for that?',
          thanks: 'With butter? No, no. Bread is good.', sorry: 'Then I will say it through the keyholes.',
        },
        island: {
          words: 'The bridge does not go there, and I cannot swim. Will you pay for a boat?',
          thanks: 'A boat! I will sit very still.', sorry: 'Then I will try it on foot. It does not look deep.',
        },
        row: {
          words: 'Ansgar, the ferryman, takes me for nothing. He only wants bread for the way. May we go?',
          thanks: 'He says that I may hold the rope.', sorry: 'Then I will try it on foot. It does not look deep.',
        },
        soles: {
          words: 'There are no soles any more, Majesty. Will you pay for new ones?',
          thanks: 'Oh! The floor is soft today.', sorry: 'Then I will put something else into them. I have an idea.',
        },
        parcel: {
          words: 'It is too heavy for me. May I leave it here with you?',
          thanks: 'There, next to the throne. I am sure that it is nothing.', sorry: 'Then I will carry it on. Tick, tick, tick.',
        },
      }, { answers: { yes: 'Deliver it', no: 'Keep it' } }),
      ...all({
        own: { words: 'It smells of roses, only a little. I cannot open it alone. Will you read it to me?', thanks: '(He holds his cap with both hands, and listens.)', sorry: 'I understand. I will carry it a little more.' },
        again: { words: 'My hands shake too much to open it. Will you read it to me now, Majesty?', thanks: '(He holds his cap with both hands, and listens.)', sorry: 'Then it will never be read. I leave the bag here.' },
      }, { answers: { yes: 'Read it', no: 'Not I' }, fact: { yes: 'soul-letterbox' } }),
    },
    story(self, { hob }) {
      const isOnWater = souls.toldTo('ansgar', 'pond') || souls.toldTo('ansgar', 'cellar');
      const hasSmoked = souls.toldTo('percival', 'order') && souls.toldTo('percival', 'bill');
      const canWriteToHob = hob && souls.toldTo('hob', 'truth') === undefined && !souls.endOf('hob');
      const crossing = self.seen.find((visit) => ['island', 'row'].includes(visit)) ?? (isOnWater ? 'row' : 'island');
      return ['invite', 'order', 'warning', 'bill', ...(canWriteToHob ? ['hood'] : []), 'proposal', ...(hasSmoked ? ['doors'] : []), crossing, 'own', 'again'];
    },
    ever: ['soles', 'parcel'], aside: ['hood', 'doors'], noHelps: SMELLS_OF_SMOKE,
    endOf: (told) => (told('own') || told('again') ? 'the new post' : told('again') === false ? 'the closed letter' : undefined),
  });
  COURT_REGULARS.percival.visits.soles.answers = { yes: 'New soles', no: 'No soles' };
  COURT_REGULARS.percival.visits.parcel.answers = { yes: 'Leave it', no: 'Take it on' };
  COURT_REGULARS.percival.visits.doors.answers = { yes: 'Give bread', no: 'No bread' };

  // ================================================================ Hob Axley
  const FLOWERS_HANG = ['hair', 'doctor', 'south', 'hen'];
  addSoul('hob', {
    name: 'Hob Axley', voice: 'bear', tone: 2, mark: 'hush', from: 4,
    lookOf(visit) {
      const look = visit === 'garden' ? 'tub' : FLOWERS_HANG.includes(visit) ? 'hang' : 'stand';
      return [look, { animal: hobAs(look) }];
    },
    visits: {
      hedge: {
        words: 'But I like green things, and my axe is good. Will you pay me to cut your hedges?', answers: { yes: 'Cut them', no: 'No, Hob' },
        thanks: 'Thank you. I will say sorry to every leaf.', sorry: 'I understand. I will close the door very softly.',
      },
      hair: {
        words: 'I would need a chair and a mirror. Will you pay for a barber shop?', answers: { yes: 'Open it', no: 'No, Hob' },
        thanks: 'Then I must say it now. Next, please.', sorry: 'Oh, thank you! I will tell my flowers at once.',
      },
      bread: {
        words: 'I can cut very thin slices with my axe. Will you give me bread, so that I can learn it?', answers: { yes: 'Cut bread', no: 'No, Hob' },
        thanks: 'Good morning, bread. This will not hurt.', sorry: 'Then I will only look at it.',
      },
      doctor: {
        words: 'My flowers hang down again. Shall I go and help him all the same?', answers: { yes: 'Help him', no: 'Stay here' },
        thanks: 'Then I will shut my eyes. All the time.', sorry: 'Thank you. I was already a little dizzy.',
      },
      ...all({
        truth: {
          words: 'Nobody ever wrote to me. They could come home now. Will you pay for their coaches?',
          thanks: 'Then I will oil the back door. It must not squeak.', sorry: 'Then I leave the door open. It is only a door.',
        },
        thanks: {
          words: 'He brings all the others home with him! Will you pay for the last coach?',
          thanks: 'Then I will cook. Oh, how much do so many people eat?', sorry: 'Then they must walk. I will keep the soup warm.',
        },
      }, { answers: { yes: 'Pay for it', no: 'Not now' } }),
      south: {
        words: 'He pays you well for me. My flowers hang down today. Shall I go to him?', answers: { yes: 'Go to him', no: 'Stay here' },
        thanks: 'Then I will pack the axe. The flowers stay here.', sorry: 'I had hoped that you would say it. So had my flowers.',
      },
      garden: {
        words: 'I want to be your gardener. I need gold for seeds. May the block stand here, and may I stay?', answers: { yes: 'Stay, Hob', no: 'Not here' },
        thanks: 'Then I am a gardener. I will say it to the mirror tonight.', sorry: 'Then I carry it home again. It is not heavy. Not very.', fact: { yes: 'soul-tub' },
      },
      cake: {
        words: 'The children need bread and a big cake. Will you give it to them?', answers: { yes: 'Give it', no: 'Not today' },
        thanks: 'I will leave the axe at home. I will bring the small axe.', sorry: 'Then I will bring them flowers. I have some here.',
      },
      hen: {
        words: 'The hen has a name. She is called Berta. Shall I do it?', answers: { yes: 'Do it', no: 'Let her be' },
        thanks: 'Oh. Then I will ask Berta to look away.', sorry: 'Thank you! I will tell Berta at once.',
      },
    },
    story(self) {
      const news = souls.toldTo('percival', 'hood') && !self.seen.includes('truth') ? 'thanks' : 'truth';
      return ['hedge', 'hair', 'bread', 'doctor', news, 'south', 'garden'];
    },
    ever: ['cake', 'hen'], noHelps: FLOWERS_HANG, asksAgain: 'garden',
    endOf: (told) => (told('garden') ? 'the gardener' : told('south') ? 'the king in the south' : undefined),
  });

  // ================================================================ Brother Hush
  const SHOWN_ONCE = ['well', 'gate', 'shoes'];
  const HUSH_LOOKS = { roof: 'roof', well: 'fish', bell: 'bell', gate: 'teeth', store: 'loaf', picture: 'picture', bowl: 'bowl', pot: 'pot', shoes: 'shoes' };
  const SIGNS = ['roof', 'well', 'bell', 'gate', 'store', 'picture'];
  const UNDERSTOOD = 4; // so many of the six signs, or he takes his bowl and wants to go
  addSoul('hush', {
    name: 'Brother Hush', voice: 'basil', tone: -4, mark: 'hush', from: 4, rank: 'church',
    lookOf: (visit) => [HUSH_LOOKS[visit] ?? 'word', hushWith(HUSH_LOOKS[visit])],
    visits: {
      roof: {
        words: '(He points at the roof again. He makes himself very small.) Do you give him wood for the roof?', answers: { yes: 'Give wood', no: 'No wood' },
        thanks: '(He folds his hands. He takes the wood and climbs up at once.)', sorry: '(He looks up. He puts a bucket on the bread.)',
      },
      well: {
        words: '(He points at the well. Now he rubs his belly.) Do you pay to have the well cleaned?', answers: { yes: 'Clean it', no: 'Leave it' },
        thanks: '(He looks surprised. He lifts his shoulders.)', sorry: '(He nods. He goes and gets something.)',
      },
      bell: {
        words: '(He points at the bell tower again. Both hands are on his ears.) Do you pay for the bell?', answers: { yes: 'Pay for it', no: 'Not now' },
        thanks: '(He takes his hands off his ears. He breathes out.)', sorry: '(He leaves his hands on his ears.)',
      },
      gate: {
        words: '(He points at the gate. Now he hops.) Do you keep the gate shut today?', answers: { yes: 'Shut it', no: 'Leave it' },
        thanks: '(He hops once more, very slowly. He looks sad.)', sorry: '(He hops out. He looks very happy.)',
      },
      store: {
        words: '(He points at the store again. He holds his belly and lies down.) Do you throw the old bread away?', answers: { yes: 'Throw it', no: 'Keep it' },
        thanks: '(He gets up and kisses your sleeve.)', sorry: '(He stays on the floor. The guard carries him out.)',
      },
      picture: {
        words: '(He points at the silent boy, and then at himself. He does it twice.) Do you share your bread with him?', answers: { yes: 'Sit down', no: 'No time' },
        thanks: '(He puts the picture between the two bowls.)', sorry: '(He puts the picture into his sleeve, very deep.)',
      },
      bowl: {
        words: '(He points at the road again.) Do you give him bread and ask him to stay?', answers: { yes: 'Stay here', no: 'Farewell' },
        thanks: '(He sits down on the floor, and eats, and stays.)', sorry: '(He bows. He walks out, and he makes no sound.)',
      },
      word: {
        words: 'Out! (It is his first word.) A day without work costs gold. Do you all run out?', answers: { yes: 'Everybody!', no: 'Stay here' },
        thanks: '(He holds the door open, until the last one is out.)', sorry: '(He pulls at your sleeve with both hands.)',
      },
      pot: {
        words: '(He turns the pot upside down again. Nothing falls out.) Do you give bread to the poor house?', answers: { yes: 'Give bread', no: 'Not today' },
        thanks: '(He puts the lid on the pot, so that nothing gets cold.)', sorry: '(He puts the pot on his head, and goes.)',
      },
      shoes: {
        words: '(He shows you his right shoe. Now he nods.) Do you pay for new shoes?', answers: { yes: 'New shoes', no: 'No shoes' },
        thanks: '(He looks at his shoes. He does not understand.)', sorry: '(He nods again, and turns both feet in the light.)',
      },
    },
    story: () => [...SIGNS, ...(souls.rightAnswers('hush', SIGNS) < UNDERSTOOD ? ['bowl'] : []), 'word'],
    ever: ['pot', 'shoes'], noHelps: SHOWN_ONCE,
    endOf: (told) => (told('word') ? 'one word a day' : told('word') === false ? 'no more words' : told('bowl') === false ? 'the empty bowl' : undefined),
  });

  // ================================================================ Ansgar Overway
  const ON_LAND = ['street', 'hill', 'bridge', 'stairs'];
  addSoul('ansgar', {
    name: 'Ansgar Overway', voice: 'gus', tone: -1, mark: 'shipbell', from: 4,
    lookOf: (visit) => (visit === 'wreck' ? ['wreck', ansgarIn(true)] : ['boat', ansgarIn(false)]),
    visits: {
      ...all({
        pond: {
          words: 'Your castle pond has no bridge. I want to row people over it. Will you give me wood for oars?',
          thanks: 'All aboard! Slowly, please. The ducks go first.', sorry: 'Then I look at the pond through the fence.',
        },
        street: {
          words: 'The streets are dry, but they go downhill. Will you pay for a big sail?',
          thanks: 'All aboard! Has anybody seen how one stops?', sorry: 'Then I will put the old sail away.',
        },
        cellar: {
          words: 'The flour barrels swim there. I can save them. Will you pay for lamps and ropes?',
          thanks: 'A cellar with waves! I know this kind of water.', sorry: 'Then I will wave to the barrels when they come past.',
        },
        hill: {
          words: 'The hill behind the town is long and steep. May I take people down it in my boat?',
          thanks: 'All aboard! Hold on to your hats. And to me.', sorry: 'They will walk, then. That is so slow.',
        },
        bridge: {
          words: 'I have a saw, and you get the wood. May I make the bridge a little smaller?',
          thanks: 'Only a little! Nobody will notice it. In the dark.', sorry: 'Then I go under it, and do not look up.',
        },
        night: {
          words: 'He waved. I still wait at the old landing every night. Will you pay for a lamp there?',
          thanks: 'Then he can see from the other side that I am there.', sorry: 'Then I will sing. One can hear me quite far away.',
        },
        flood: {
          words: 'There are people on the other side. Will you pay me to row all night?',
          thanks: 'All aboard! Children first, then the cow!', sorry: 'Then I will row alone. My hands know the way.',
        },
        puddle: {
          words: 'The children are too small for it. Will you give us bread for the trip over the puddle?',
          thanks: 'All aboard! If somebody falls in, he can stand up.', sorry: 'Then they must go around it. It takes them all day.',
        },
        stairs: {
          words: 'Old people are slow on them. May I bring them up to you in my boat?',
          thanks: 'All aboard! And everybody pulls at the rope!', sorry: 'You are right. There is no landing at the top.',
        },
      }, { answers: { yes: 'All aboard', no: 'No, Ansgar' } }),
      wreck: {
        words: 'I want to go back to the water. Will you give me wood for the hole?', answers: { yes: 'Mend it', no: 'No wood' },
        thanks: 'Then I turn it round, and we go to the river.', sorry: 'Then I stay in it, here by the road. Tickets, please.',
      },
      home: {
        words: 'Give me the wood for a landing. May the river have a ferry again, and no bridge?', answers: { yes: 'The ferry', no: 'The bridge' },
        thanks: 'Then I take the wheels off. A boat does not need them.', sorry: 'Then it is a bridge. I will turn the boat over, and live under it.', fact: { yes: 'soul-ferry' },
      },
    },
    story() {
      const hasCrashedTwice = souls.toldTo('ansgar', 'street') && souls.toldTo('ansgar', 'hill');
      return ['pond', 'street', 'cellar', 'hill', ...(hasCrashedTwice ? ['wreck'] : []), 'bridge', 'night', 'flood', 'home'];
    },
    ever: ['puddle', 'stairs'], aside: ['wreck'], noHelps: ON_LAND,
    endOf: (told) => (told('home') ? 'the ferry' : told('home') === false ? 'beans on a boat' : told('wreck') === false ? 'tickets by the road' : undefined),
  });
  COURT_REGULARS.ansgar.visits.night.answers = { yes: 'Light it', no: 'No lamp' };
  COURT_REGULARS.ansgar.visits.bridge.answers = { yes: 'A little', no: 'No sawing' };

  // ================================================================ Tatters
  const CROWS_LIKE = { barn: true, nest: true, farmer: false, snow: true, tea: true, cat: false, coin: true };
  const ENOUGH_CROWS = 5; // so many can hold him up until spring
  const crowsNow = () => 1 + Object.entries(CROWS_LIKE).filter(([visit, answer]) => souls.toldTo('tatters', visit) === answer).length;
  const isFilled = () => souls.toldTo('tatters', 'straw') || souls.toldTo('tatters', 'grass');
  const strawAt = (visit) => ({ barn: 3, nest: 3, farmer: 2, straw: 1, grass: 1, last: 0, snow: isFilled() ? 3 : 0, tea: isFilled() ? 2 : 0, spring: isFilled() ? 3 : 1 })[visit] ?? 2;
  addSoul('tatters', {
    name: 'Tatters', voice: 'woody', tone: 1.5, mark: 'raven-ask', from: 4,
    lookOf(visit) {
      const isAlone = ['straw', 'grass'].includes(visit) && souls.toldTo('tatters', 'farmer'); // he has just chased them away
      const [straw, crows] = [strawAt(visit), isAlone ? 0 : Math.min(crowsNow(), CROW_SPOTS.length)];
      return [`${straw}-${crows}`, { animal: tattersWith(straw, crows) }];
    },
    visits: {
      barn: {
        words: 'We are both cold. May we sleep in your barn? She will eat a little of your bread.', answers: { yes: 'Come in', no: 'No room' },
        thanks: 'She says thank you. She says it to your crown.', sorry: 'Then we stand in the wind. I am good at standing.',
      },
      nest: {
        words: 'Without straw I fall over. Will you give her some wood for the nest?', answers: { yes: 'Give wood', no: 'No wood' },
        thanks: 'Thank you! I will carry my hat very carefully now.', sorry: 'Then she must take straw. She takes only the good one.',
      },
      farmer: {
        words: 'He pays you some gold too, when they are gone. Shall I chase them away?', answers: { yes: 'Chase them', no: 'Keep them' },
        thanks: 'Then I tell them now. Boo. I am so sorry. Boo.', sorry: 'Oh, now they have heard it! They will sing all night.',
      },
      ...all({
        straw: {
          words: 'I am half empty, and it is windy. Will you pay for fresh straw?',
          thanks: 'It tickles! That is how I know that it is good.', sorry: 'Then please shut the window. I weigh so little.',
        },
        grass: {
          words: 'He only wants a little bread for his work. May he fill me up?',
          thanks: 'He says sorry to me at every handful.', sorry: 'Then please shut the window. I weigh so little.',
        },
      }, { answers: { yes: 'Fill him', no: 'Not now' } }),
      snow: {
        words: 'They sit on me and look at me. Will you give them your old bread?', answers: { yes: 'Feed them', no: 'No bread' },
        thanks: 'They all say thank you at once. Please hold your ears.', sorry: 'Then they will ask the baker. He is not so polite.',
      },
      tea: {
        words: 'Now a tin scarecrow stands in my field. She is alone too. Will you pay for tea for two?', answers: { yes: 'Tea for two', no: 'No tea' },
        thanks: 'Oh! What does one wear for tea?', sorry: 'Then I will only wave to her. She can wave too.',
      },
      spring: {
        words: 'My coat has more holes than cloth. Will you pay for a new one, for my first day?', answers: { yes: 'A new coat', no: 'No coat' },
        thanks: 'It has pockets! The crows have moved in already.', sorry: 'Then I go in the old one. They all know me in it.', fact: { yes: 'soul-crow' },
      },
      last: {
        words: 'Only a whole sack of wool can save me. It costs a lot of gold. Will you pay for it?', answers: { yes: 'Save him', no: 'I cannot' },
        thanks: 'I hope that it is from a kind sheep.', sorry: 'Then please keep my hat. It does not need much.',
      },
      coin: {
        words: 'They would rather have bread. Will you give them bread for the coin?', answers: { yes: 'Trade', no: 'No trade' },
        thanks: 'They have bitten it. It is real, they say.', sorry: 'Then it goes into the nest, under the smallest one.',
      },
      spoon: {
        words: 'They would rather have bread. Will you give them bread for the spoon?', answers: { yes: 'Trade', no: 'No trade' },
        thanks: 'Here. It is a little pecked.', sorry: 'Then they will play with it. They throw very far.',
      },
      cat: {
        words: 'The farmer says that a cat looks better than a crow. May she sit on me?', answers: { yes: 'She may', no: 'No cat' },
        thanks: 'She is warm. But she looks at my friends in a strange way.', sorry: 'Good. My hat is taken, cat.',
      },
    },
    story(self) {
      const filling = self.seen.find((visit) => ['straw', 'grass'].includes(visit)) ?? (souls.toldTo('hob', 'hedge') ? 'grass' : 'straw');
      return ['barn', 'nest', 'farmer', filling, 'snow', 'tea', crowsNow() >= ENOUGH_CROWS ? 'spring' : 'last'];
    },
    ever: ['coin', 'cat'], noHelps: ['farmer', 'cat'],
    endOf: (told) => (told('spring') !== undefined ? 'back in the field' : told('last') ? 'a sack of wool' : told('last') === false ? 'only a hat' : undefined),
  });

  // ================================================================ Fern and Thorn
  const POCKET_IS_FULL = { bread: 'spoon', barn: 'chick', lady: 'coin', gloves: 'loot', apples: 'apples' }; // Thorn's. Once it is Fern's: "comb"
  const FIRST_FIVE = ['bread', 'shoes', 'barn', 'rain', 'comb'];
  const TRUST = 3; // so often the king must have looked at both of them
  const LOOK_IN = { no: 'The pocket!' };
  const thornAt = (visit) => {
    const pocket = POCKET_IS_FULL[visit] ?? (['work', 'hands'].includes(visit) ? 'sewn' : 'flat');
    const more = { isFine: visit === 'gloves', ...(visit === 'hands' && { hat: 'soulSecondHat' }) };
    return { ...thornWith(pocket, more), id: `regular-twins-thorn-${visit === 'hands' ? 'hat' : pocket}` };
  };
  const twinVisits = {
    bread: { words: 'We are hungry, sir. May we have some bread for tonight, please?', answers: { yes: 'Here, eat', ...LOOK_IN }, thanks: 'Thank you, sir! Thorn, say thank you. And stand still.', sorry: 'Oh, Thorn! Put it back! We are so sorry, sir.' },
    shoes: { words: 'We have one pair of shoes for two, and it is cold. Will you pay for a second pair, please?', answers: { yes: 'Buy shoes', no: 'Not now' }, thanks: 'Thank you, sir! Now we can walk next to each other.', sorry: 'We understand, sir. Thorn, it is your turn to hop.' },
    barn: { words: 'It is dark, sir, and we are tired. May we sleep in your barn tonight, please?', answers: { yes: 'Good night', ...LOOK_IN }, thanks: 'Thank you, sir! Thorn, tell your pocket to be quiet.', sorry: 'Oh, Thorn! It is so small! We are so sorry, sir.' },
    rain: { words: 'Mother said: wait here. We still wait, also in the rain. Will you pay for medicine, please?', answers: { yes: 'Help her', no: 'Not now' }, thanks: 'Thank you, sir. If she comes, please tell her where we are.', sorry: 'We understand, sir. Thorn, give me your arm.' },
    comb: { words: 'We only wanted to say good morning, sir. May we go now, please? Quickly?', answers: { yes: 'Good day', ...LOOK_IN }, thanks: 'Thank you, sir. Good day. (She is very red.)', sorry: 'Oh! It was me this time. I am so sorry, sir.' },
    lady: { words: 'She has beds for us. We only have to climb through windows for her. May we go with her?', answers: { yes: 'Go with her', no: 'Stay here' }, thanks: 'Then goodbye, sir. Thorn, it is only for a while.', sorry: 'Really, sir? Thorn, give the coin back! We stay!' },
    gloves: { words: 'It is a lot of gold, sir. I do not like to ask. Will you pay her, please?', answers: { yes: 'Pay her', no: 'Come home' }, thanks: 'Thank you, sir. She will be so pleased. We are not.', sorry: 'May we, sir? Thorn, take the gloves off! We run!' },
    sorry: { words: 'Are you very angry with us, sir? Or may we begin again, please?', answers: { yes: 'Begin again', no: 'Go away' }, thanks: 'Thank you, sir! Thorn, your sleeve too. And the hat.', sorry: 'We understand, sir. Then there is only the lady.' },
    work: { words: 'May we live and work here, sir? We need two beds, and bread every day.', answers: { yes: 'Welcome', no: 'No room' }, thanks: 'Thank you, sir! Thorn, we have a door! With a key!', sorry: 'We understand, sir. Then there is only the lady.' },
    hands: { words: 'May we live here and help Hob in the garden, sir? We only need wood for two beds.', answers: { yes: 'Welcome', no: 'No room' }, thanks: 'Thank you, sir! Thorn, we have a door! With a key!', sorry: 'We understand, sir. Then there is only the lady.' },
    apples: { words: 'We were only in your garden for a moment, sir. May we go home now, please?', answers: { yes: 'Go home', ...LOOK_IN }, thanks: 'Thank you, sir! Thorn, walk slowly. Something rolls.', sorry: 'Oh, Thorn! Not the pears too! We are so sorry, sir.' },
    song: { words: 'It is not long, sir. We only want some bread for it. Do you want to hear it, please?', answers: { yes: 'Sing it', no: 'Not now' }, thanks: 'Thank you, sir! Thorn, one, two, three!', sorry: 'We understand, sir. Thorn has only just learnt it.' },
  };
  Object.entries(twinVisits).forEach(([id, visit]) => {
    visit.partner = { name: 'Thorn', voice: 'mouse', tone: -2, look: thornAt(id) };
    if (['work', 'hands'].includes(id)) visit.fact = { yes: 'soul-twins' };
  });
  addSoul('twins', {
    name: 'Fern', voice: 'child', tone: 1.8, mark: 'tiptoe', from: 4,
    lookOf: (visit) => { const look = visit === 'comb' || visit === 'gloves' ? visit : 'plain'; return [look, fernAs(look)]; },
    visits: twinVisits,
    story() {
      const told = (visit) => souls.toldTo('twins', visit);
      const hasLost = told('lady') || souls.rightAnswers('twins', FIRST_FIVE) < TRUST;
      const isHobHere = souls.toldTo('hob', 'hedge') && souls.endOf('hob') !== 'the king in the south';
      return [...FIRST_FIVE, 'lady', ...(told('lady') ? ['gloves'] : []), ...(hasLost ? ['sorry'] : []), isHobHere ? 'hands' : 'work'];
    },
    ever: ['apples', 'song'], noHelps: ['bread', 'barn', 'comb', 'lady', 'gloves', 'apples'],
    endOf(told) {
      if (told('work') || told('hands')) return 'two beds in the castle';
      return told('gloves') || [told('sorry'), told('work'), told('hands')].includes(false) ? 'the lady with the gloves' : undefined;
    },
  });

  // ================================================================ those who know one of the six
  // One more visit for somebody else. It comes once, as soon as it is true, and changes nothing in his own story.
  function addVisit(who, visit, isTrue, said) {
    const person = COURT_REGULARS[who];
    const { choose, story, ever, lessons = [] } = person;
    person.visits[visit] = said;
    person.lessons = [...lessons, visit];
    person.choose = (self, others, nextOf) => {
      if (!self.seen.includes(visit) && isTrue(self)) return visit;
      return choose ? choose(self, others, nextOf) : nextOf(self, story, ever);
    };
  }
  const isWaitingIn = (self, visits) => visits.includes(self.seen.at(-1));
  addVisit('nella', 'ferry', (self) => self.seen.length > 0 && !isWaitingIn(self, ['dark', 'sit']) && souls.toldTo('ansgar', 'night'), {
    words: 'Now we wait together, and that is nicer. Will you pay for oil for both of us?', answers: { yes: 'Light it', no: 'Not today' },
    thanks: 'Then we can see each other wait.', sorry: 'Then we sing. He only knows one song. It is about a rope.',
  });
  addVisit('wenna', 'dance', (self) => self.seen.length > 0 && !isWaitingIn(self, ['sale', 'road']) && souls.toldTo('percival', 'invite'), {
    words: 'She has nothing to wear. Will you pay for a blue ribbon for her neck, my boy?', answers: { yes: 'A ribbon', no: 'No ribbon' },
    thanks: 'She will not look at me now. She is too beautiful.', sorry: 'Then she goes as she is, my boy. White is always right.',
  });
  // The crows have the spoon that Thorn did not have to give back.
  addVisit('tatters', 'spoon', (self) => self.seen.length > 1 && souls.toldTo('twins', 'bread'), COURT_REGULARS.tatters.visits.spoon);

  kingdom.add('souls', souls);
}
