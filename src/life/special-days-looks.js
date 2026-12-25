// How the days of special-days.js look: everybody who comes, the sign under the number of the day, what the king wears, and what
// is different in the hall. Everything is made of the squares and colours that the game has already.
//
// SPECIAL_DAY_PEOPLE['fools-bridge'] = a look, see cast/kit.js. SPECIAL_DAY_LIGHTS are those who carry a light in the night.
// SPECIAL_DAY_LOOKS.fools = {
//   emblem           13 rows of squares for the sign, at the end of this file they become a picture
//   dress(sprite)    the king in the clothes of this day (optional)
//   seat             what he sits on instead of his seat, like those of seats.js (optional)
//   onWall(painter, view), behindPeople(painter, view), inFront(painter, view)   (optional)
//   inSky(painter)   outside in the dark (optional)
//   standing         [{ y, draw(painter, view) }] among the people (optional)
//   view: { time, inkLeft, king: who nods in the queue, lights: where somebody holds a light }
//   sky              the light of this day, instead of the one of daylight.js, and "dusk": how dark it is outside (optional)
// }
const SPECIAL_DAY_PEOPLE = {};
const SPECIAL_DAY_LIGHTS = new Set();
const SPECIAL_DAY_LOOKS = {};
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4],
    W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4],
    t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  // With the outline of the people, for what stands in the hall, and with the soft one of the walls, for what hangs there.
  const picture = (rows) => {
    const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  };
  const HALL_TINT = 0.4;
  const wallPicture = (rows) => {
    const layer = picture(rows);
    swapColors(layer, [[OUTLINE, mixColors(OUTLINE, '#624c7c', 0.6)]]);
    tintLayer(layer, HALL_TINT);
    return layer;
  };
  const addPeople = (day, people) => Object.entries(people).forEach(([name, look]) => {
    SPECIAL_DAY_PEOPLE[`${day}-${name}`] = { ...look, id: `day-${day}-${name}` };
  });

  // Light in squares, in soft steps.
  function drawGlow(painter, x, y, radius, color, strength) {
    painter.context.globalCompositeOperation = 'lighter';
    [1, 0.84, 0.68, 0.52, 0.36, 0.2].forEach((share) => {
      const reach = Math.round(radius * share);
      for (let row = -reach; row <= reach; row += 1) {
        const half = Math.round(Math.sqrt((reach + 0.4) ** 2 - row * row));
        painter.rect(x - half, y + row, half * 2, 1, `rgba(${color}, ${strength})`);
      }
    });
    painter.context.globalCompositeOperation = 'source-over';
  }
  const LAMPLIGHT = '255, 190, 96';
  const FLAMES = [['.Y.', '.y.', 'yWy', '.o.'], ['Y..', '.y.', 'yWy', '.o.'], ['...', '.Y.', 'yWy', 'yo.']].map((rows) => {
    const layer = new PixelLayer(3, 4);
    layer.map(rows, INK, 0, 0);
    return layer;
  });
  const flameAt = (painter, x, y, time) => painter.stamp(FLAMES[Math.floor(time * 5 + x) % FLAMES.length], x - 1, y - 4);

  // ---- the clothes of the king. His drawing is 24 squares wide and 40 high: the crown in the rows 6 to 10, the eyes at 13, the
  // collar at 19, see king.js. "cap" comes instead of the crown.
  const CROWN_ROWS = 11;
  const dressed = ({ cap, onHead, onBody }) => remembered(({ body, head }) => {
    const [newBody, newHead] = [body, head].map((layer) => {
      const copy = new PixelLayer(layer.width, layer.height);
      copy.stamp(layer);
      return copy;
    });
    if (cap) newHead.context.clearRect(0, 0, head.width, CROWN_ROWS);
    if (cap) newHead.outlined((part) => part.map(cap.rows, INK, cap.left, cap.top));
    if (onHead) newHead.map(onHead.rows, INK, onHead.left, onHead.top);
    if (onBody) newBody.outlined((part) => part.map(onBody.rows, INK, onBody.left, onBody.top));
    return { body: newBody, head: newHead };
  });
  const nightcap = (letters) => ({
    left: 2, top: 2, rows: ['......bbbbb.......', '....bbcbbbbbB.....', '..bbbbcbbbbbBB....', '.bbB.bbbbbbbbBB...', '.bB..bbbbbbbbBB...', 'WWw..bbbbbbbbbBB..', 'WWw.wWWWWWWWWWWw..', '....wwwwwwwwwwww..'].map((row) => [...row].map((letter) => letters[letter] ?? letter).join('')),
  });

  // ================================================================ everybody who comes
  const moustache = (hair) => (brush) => FACES.moustache(brush, { hair });
  // ---- the fools. Whoever says that he is dry drips, and whoever is warm wears seven coats.
  const drops = (brush) => { draw(brush, 1, 11, ['..c....b..', '.....c....', 'c.......c.', '...b......']); };
  SKIN_TONES.dayBlue = [P.blue[1], P.blue[2], P.blue[3], '#7fbdf0', P.blue[4]]; // he has tasted his own pills
  ITEMS.dayPills = held(12, 6, ['.nnnnnn.', '.mmmmmm.', 'WcbWcbcw', 'WbcbcbWw', 'WcbWcbbw', 'WbbcbcWw', 'WcbbWbcw', '.wwwwww.']);
  const thiefStripes = (brush) => { [11, 13, 15].forEach((y) => brush(2, y, 8, 1, WHITE)); };
  const sevenCoats = (brush) => draw(brush, -2, 9, ['..dDdDdDdDdD....', '.WWWWWWWWWWWWw..', 'rrRrrrrrrrRRRRq.', 'rrRWWWWWWWWRRRq.', 'zlzbbbbbbbbBzlz.', 'zlzbWWWWWWwBzlz.', 'zlzbyyyyyygBzlz.', 'rrRbyyyyyygBRRq.', 'rrRbbbbbbbbBRRq.', '.WWWWWWWWWWWWw..']);
  ITEMS.dayOldHorse = held(12, 1, ['...x.x.........', '..sssx.........', '.sskssx........', 'ssssssxX.......', 'fffssxsX.......', '.ff.ssxsX......', '....sssxs......', '.....ssssssx...', '.....ssssssssx.', '.....sssssssssx', '.....sssxsssssx', '....sssx.sssssx', '...sss...ssssxX', '..sss..ssssssxX', '.KK...KKsssss.X']);
  addPeople('fools', {
    bridge: { build: 'old', hair: 'blue', top: 'teal', legs: 'blue', hat: 'echoWetHair', front: drops, item: 'drippingBoot' },
    hungry: { hair: 'orange', style: 'braids', top: 'dirt', skirt: true, apron: true, hat: 'villageKerchief', item: 'soupless' },
    treasure: { build: 'child', skin: 'tan', hair: 'brown', style: 'spiky', top: 'green', legs: 'brown', hat: 'travelExplorer', item: 'craftsShovel', face: FACES.soot },
    dog: { build: 'round', hair: 'grey', beard: 'grey', top: 'leaf', legs: 'wood', hat: 'seasonTwigCap', item: 'wayDog' },
    pill: { skin: 'dayBlue', hair: 'white', top: 'white', legs: 'stone', hat: 'courtDoctorHat', face: FACES.glasses, item: 'dayPills' },
    thief: { hair: 'black', top: 'black', legs: 'black', hat: 'nightMask', front: thiefStripes, item: 'crookPurse' },
    winter: { build: 'round', hair: 'white', top: 'red', skirt: true, hat: 'seasonFurCap', front: sevenCoats, item: 'seasonIcicle' },
    horse: { hair: 'black', top: 'orange', legs: 'black', hat: 'staffTrainerCap', face: moustache('black'), item: 'dayOldHorse' },
  });

  // ---- the last ink
  const blackHabit = (brush) => { draw(brush, 3, 10, ['WWWWWW', '.WWWw.', '..Ww..']); draw(brush, 5, 14, ['.g.', 'ggg', '.g.', '.g.']); };
  ITEMS.daySmellyPail = held(12, 3, ['.l..l....', '..l..l...', '.l..l....', '.........', '.xxxxxx..', 'x......x.', 'szlzlzlx.', 'sSsssssx.', 'sSssssxx.', '.sssssx..', '.sssxxx..']);
  const cabbageArmour = (brush) => draw(brush, 1, 11, ['.LL..Ll..', 'LllzLllz.', 'lLlzlLlz.', '.zz.LL...', '...LllzL.', '...lLlzlz', '....zz.z.']);
  const bridesVeil = (brush) => draw(brush, -4, 1, ['..WWWWWWWWW.', '.WWwWWWWWWWw', '.WwWWWWWWWWw', 'WWwWWWWWWWW.', 'WwWWWWWWW...', 'WwWWWWWW....', 'WWwWWWWW....', 'WWwWWWWW....', 'WWwWWWWW....', 'WWWwWWWW....', 'WWWwWWWW....', '.WWwWWWW....', '.WWWwWW.....', '..WWwW......']);
  HATS.dayParrotHat = (brush, look) => {
    HATS.tall(brush, look);
    draw(brush, 1, -13, ['..rrr....', '.rWkrg...', '.rrrrgg..', '.brrrR...', '.bbyrR...', '..bbyr...', '...bby...', '....b....']);
  };
  ITEMS.dayNames = held(12, 3, ['rFFFFFFFFr', 'rFkFkkFkFr', 'rFFFFFFFFr', 'rFFbbFFbFr', 'rFbbbbbFFr', 'rFFbbFFbFr', 'rFFFFFFFFr', 'rFvvvvvvFr', 'rFFFFFFFFr'], GUEST_CHILD_HAND);
  HATS.dayBucketHelmet = (brush) => { // upside down, with a feather in it
    const { stone, red, blue } = P;
    brush(-1, -3, 14, 6, stone[3]);
    brush(-1, -3, 3, 6, stone[4]);
    brush(10, -3, 3, 6, stone[2]);
    brush(0, -4, 12, 1, stone[4]);
    brush(-2, 2, 16, 2, stone[2]);
    brush(-2, 2, 5, 1, stone[4]);
    brush(1, 0, 11, 1, red[3]);
    brush(12, -4, 2, 5, blue[3]);
    brush(13, -4, 1, 3, blue[4]);
    brush(14, -3, 1, 2, blue[2]);
  };
  addPeople('ink', {
    roof: { skin: 'light', hair: 'black', top: 'black', skirt: true, hat: 'courtVeil', front: blackHabit, item: 'umbrella' },
    well: { skin: 'brown', hair: 'black', top: 'pink', skirt: true, apron: true, hat: 'villageDotted', item: 'daySmellyPail' },
    peace: { hair: 'grey', beard: 'grey', top: 'blue', legs: 'black', hat: 'dayBucketHelmet', front: cabbageArmour, item: 'travelFlag' },
    wedding: { members: [
      { look: { id: 'day-groom', hair: 'brown', top: 'black', legs: 'black', hat: 'feastTallHat' }, x: 7, y: 0 },
      { look: { id: 'day-bride', hair: 'gold', style: 'long', top: 'white', skirt: true, hat: 'villageWreath', back: bridesVeil, item: 'villageBouquet' }, x: -6, y: 0 },
    ] },
    poem: { hair: 'gold', style: 'curly', top: 'purple', legs: 'pink', hat: 'feastPlumes', item: 'placePromises' },
    parrot: { hair: 'black', beard: 'black', top: 'red', legs: 'stone', hat: 'dayParrotHat', face: FACES.patch },
    names: { build: 'child', skin: 'tan', hair: 'black', top: 'gold', skirt: true, hat: 'pencilBun', item: 'dayNames' },
    boxes: { build: 'round', hair: 'black', top: 'green', legs: 'black', hat: 'tall', face(brush, pose) { moustache('black')(brush); FACES.glasses(brush, pose); }, item: 'crookLongList' },
  });

  // ---- the children in the clothes of the grown-ups
  const goldButtons = (brush) => { [11, 13, 15].forEach((y) => brush(6, y, 1, 1, P.gold[3])); };
  const wetMoustache = (brush) => { draw(brush, 3, 7, ['K.....K', 'KKK.KKK', '.K...K.']); brush(4, 10, 1, 2, P.black[1]); };
  const longCloak = (brush) => draw(brush, -5, 9, ['....KKKKKKKKK', '...KKjKKKKKK.', '..KKjKKKKKKK.', '..KjKKKKKKK..', '.KKjKKKKKKK..', '.KjKKKKKKKK..', 'KKjKKKKKKKK..', 'KKKKKKKKKKK..', 'uuuuuuuuuuu..']);
  HATS.dayHugeCap = (brush) => draw(brush, -2, -7, ['...WWWWWWWWW...', '..WWWWWWWWWWw..', '.WWWWWWWWWWWWw.', '.WWWWWwWWWWWww.', '..WWWwWWWWWww..', '..WWWwWWWwWww..', '..wWWWWWWWWww..', '..wwwwwwwwwww..', '..WWWWWWWWWWw..']);
  ITEMS.dayMudCake = held(12, 4, ['...pQ....', '..p.Q....', '.dddddd..', 'dDdDddDe.', 'dddddDde.', 'nNnNnNnN.', 'DdDDdDDe.', 'DDDDDDee.', 'WWWWWWWWw', '.wwwwww..'], GUEST_CHILD_HAND);
  ITEMS.dayPotato = held(11, 2, ['..nNNn...', '.nNNNNN..', 'nNkNNNNm.', 'NNNNNkNm.', '.NNNNmm..', '...mM....', '...NM....', '...NM....', '...NM....', '...NM....', '...NM....'], GUEST_CHILD_HAND);
  const bathTub = (brush) => draw(brush, -5, 11, ['ss..................ss', 'WWWWWWWWWWWWWWWWWWWWWw', '.sWWWWWWWWWWWWWWWWWwx.', '.ssssssssssssssssssxx.', '.sSssssssskksssssssxx.', '..sSssssskccksssssxx..', '..ssssssssccssssssxx..', '...ssssssscsssssxxx...']);
  const longTailcoat = (brush) => { draw(brush, 1, 10, ['.WWWWWW.', '..WWWw..', '...rr...']); draw(brush, -1, 13, ['KK........KK', 'KK........KK', 'KKK......KKK']); };
  addPeople('children', {
    ottoline: { build: 'child', hair: 'grey', top: 'teal', skirt: true, hat: 'regularQuill', front: goldButtons, item: 'courtBooks' },
    vane: { build: 'child', skin: 'pale', hair: 'black', top: 'black', legs: 'black', hat: 'regularTopHat', back: longCloak, face: wetMoustache, item: 'echoCushion' },
    guard: { build: 'child', hair: 'orange', top: 'blue', legs: 'stone', hat: 'villagePot', item: 'courtLadle' },
    baker: { build: 'child', skin: 'brown', hair: 'black', style: 'braids', top: 'pink', skirt: true, apron: true, hat: 'dayHugeCap', item: 'dayMudCake', face: FACES.soot },
    doctor: { build: 'child', hair: 'gold', top: 'white', skirt: true, hat: 'staffDoctorMirror', item: 'feastLongSpoon' },
    tax: { build: 'child', skin: 'dark', hair: 'black', top: 'black', skirt: true, hat: 'feastTallHat', front: longTailcoat, item: 'crookPurse' },
    smith: { build: 'child', skin: 'tan', hair: 'red', style: 'spiky', top: 'red', legs: 'brown', apron: true, apronColor: 'wood', hat: 'goggles', item: 'dayPotato' },
    captain: { build: 'child', hair: 'gold', style: 'ponytail', top: 'blue', legs: 'white', hat: 'captain', front: bathTub, item: 'courtSpyglass' },
  });

  // ---- the cures for the king in his bed
  const swimmer = (brush) => { draw(brush, 2, 10, ['.rRrRrRr', '..RrRr..']); brush(4, 13, 3, 1, P.skin[2]); brush(7, 14, 2, 1, P.skin[2]); [[0, 12], [11, 13], [3, 16]].forEach(([x, y]) => brush(x, y, 1, 1, P.blue[4])); };
  ITEMS.dayTuba = held(8, -9, ['..yyyyyyyyyyy..', '.yYYYYYYYYYYgG.', '.yKKKKKKKKKKgG.', '..yKKKKKKKKgG..', '...yYYyyyygG...', '....yYyyygG....', '.....yYygG.....', '.....yYygG.....', '..yyyyYygGyyy..', '.yYg..YygG.yYg.', '.yg...YygG..yg.', '.yg.yyYygGy.yg.', '.yg.yg....y.yg.', '.yYg.yyyyy.yYg.', '..yYggggggyYg..', '...yyyyyyyyy...']);
  ITEMS.daySocks = held(12, -1, ['WWWW.WWWW..', 'rrrr.rrrr..', 'WWWW.WWWW..', 'rrrr.rrrr..', 'WWWW.WWWW..', 'rrrr.rrrr..', 'WWWW.WWWW..', 'rrrr.rrrr..', 'WWWWwWWWWw.', 'WWWWWWWWWWw', '.WWWw.WWWw.']);
  const blownScarf = (brush) => draw(brush, -14, 8, ['.cc...........cbbb', 'cbbb..cc...cbbbbbB', '.BbbbbbbbbbbbbBB..', '...BBBB.BBBB......']);
  const frogs = (brush) => { draw(brush, -2, 8, ['.L.L.', 'LkLkL', 'llllz', 'l..lz']); draw(brush, 9, 9, ['L.L.', 'kLkL', 'llll', 'l.lz']); };
  const beeStripes = (brush) => { [12, 14, 16, 18, 20].forEach((y) => brush(y > 16 ? 1 : 2, y, y > 16 ? 10 : 8, 1, P.black[1])); };
  const beeWings = (brush) => draw(brush, -5, 10, ['.WWw..', 'WWWWw.', 'WcWWWw', 'wWcWWw', '.wWWw.', '..ww..']);
  addPeople('bed', {
    soup: { build: 'old', hair: 'white', style: 'bun', top: 'red', skirt: true, apron: true, hat: 'villageBonnet', item: 'menderSoup' },
    lake: { build: 'round', hair: 'gold', beard: 'gold', style: 'bald', top: 'skin', legs: 'blue', front: swimmer, item: 'seasonIcicle' },
    horn: { build: 'round', skin: 'tan', hair: 'black', top: 'green', legs: 'brown', hat: 'staffTrainerCap', face: moustache('black'), item: 'dayTuba' },
    socks: { hair: 'orange', style: 'braids', top: 'purple', skirt: true, hat: 'feastBobble', item: 'daySocks' },
    window: { hair: 'white', top: 'teal', legs: 'white', hat: 'menderWindHair', back: blownScarf, item: 'feastFan' },
    story: { build: 'old', hair: 'white', top: 'wood', skirt: true, hat: 'wayNightCap', item: 'snailInHand' },
    frogs: { hair: 'brown', top: 'green', legs: 'leaf', hat: 'travelRain', front: frogs, face: FACES.glasses, item: 'villageFrog' },
    honey: { skin: 'brown', hair: 'black', style: 'curly', top: 'gold', skirt: true, hat: 'menderDaisies', back: beeWings, front: beeStripes, item: 'craftsHoney' },
  });

  // ---- the people of the night. Who has a light carries it so that everybody can see it.
  const sleeper = (brush, pose) => { [5, 6].forEach((y) => brush(5, y, 5, 1, P.skin[3])); [5, 8].forEach((x) => brush(x, 6, 2, 1, P.skin[1])); if (pose.mouthOpen) brush(6, 8, 2, 2, P.red[1]); };
  const nightshirt = (brush) => { draw(brush, 3, 11, ['..b...', '..b...', '..b...']); };
  HATS.dayMoonHat = (brush) => draw(brush, 1, -10, ['...yyyy...', '..YYyy....', '.YYy......', '.Yyy......', '.Yyy......', '.YYyy...y.', '..YYyyyyy.', '...yyyyg..', '.CCCCCCCC.', 'CBBBBBBBBC', 'CBBBBBBBBC']);
  ITEMS.dayBottleRow = held(11, 4, ['..DD..DD..DD', '..SS..SS..SS', '.Scbx.cbx.cb', '.Scbx.cbx.cb', '.SbBx.bBx.bB', 'nnnnnnnnnnnn', 'mNmmmNmmmNmm', 'mNmmmNmmmNmm']);
  addPeople('night', {
    moon: { hair: 'grey', beard: 'grey', top: 'blue', legs: 'purple', hat: 'dayMoonHat', item: 'menderBigLamp' },
    baker: { skin: 'tan', hair: 'brown', style: 'ponytail', top: 'white', skirt: true, apron: true, hat: 'staffCookHat', item: 'villageCandle' },
    burglar: { hair: 'black', top: 'black', legs: 'black', hat: 'echoMask', face: FACES.soot, front: thiefStripes, item: 'sack' },
    ghost: { skin: 'pale', hair: 'white', style: 'long', top: 'white', skirt: true, hat: 'courtHennin', item: 'townCandlestick' },
    walker: { build: 'round', hair: 'brown', top: 'white', skirt: true, hat: 'courtNightCap', face: sleeper, front: nightshirt, item: 'placeTeddy' },
    midwife: { build: 'round', hair: 'grey', style: 'bun', top: 'red', skirt: true, apron: true, hat: 'wayNurseCap', item: 'rogueLampLit' },
    letter: { hair: 'black', top: 'purple', skirt: true, hat: 'nightHood', item: 'letter' },
    bottle: { skin: 'tan', hair: 'black', style: 'long', top: 'teal', skirt: true, hat: 'crookVeil', front: (brush) => draw(brush, -6, 8, ['..i...', '.i....', '..kWw.', '..WWw.', '..WWw.', '..WWw.', '.ssssh']), item: 'dayBottleRow' },
  });
  ['moon', 'baker', 'ghost', 'midwife'].forEach((name) => SPECIAL_DAY_LIGHTS.add(`night-${name}`));

  // ---- those who want to hear what is right from the double
  const eatenShirt = (brush) => draw(brush, 2, 14, ['...k....', '.k..kk..', '........', 'k....k..']);
  const oldDog = (brush) => draw(brush, -13, 17, ['..DD........', '.DddD.......', 'dkddDddddd..', 'Kdddddddddd.', '.ddDDdddddDd', '.ffDDffdddDd', '.dd..dd.ddd.']);
  ITEMS.dayPears = held(12, 6, ['..m..m...', '..l.zl...', '.LL.LLl..', 'LLl.LLlz.', 'LllLLllz.', 'nnnnnnnnn', 'NmNmNmNmN', '.NmNmNmN.']);
  const smallSister = { id: 'day-sister', build: 'child', hair: 'gold', style: 'braids', top: 'stone', skirt: true, item: 'placeTeddy' };
  addPeople('double', {
    goat: { hair: 'brown', top: 'red', legs: 'blue', hat: 'straw', front: eatenShirt, item: 'menderGoat' },
    late: { build: 'child', hair: 'brown', top: 'wood', legs: 'stone', hat: 'soulPostman', item: 'soulShoe' },
    bread: { members: [
      { look: smallSister, x: 8, y: 0 },
      { look: { id: 'day-mara', hair: 'gold', style: 'long', top: 'stone', skirt: true, hat: 'villageRagged', item: 'echoLoaves' }, x: -6, y: 0 },
    ] },
    well: { skin: 'brown', hair: 'black', style: 'topBun', top: 'orange', skirt: true, item: 'craftsSledge' },
    tree: { build: 'old', hair: 'white', beard: 'white', top: 'green', legs: 'brown', hat: 'villageFelt', item: 'dayPears' },
    rain: { skin: 'tan', hair: 'black', top: 'dirt', legs: 'dirt', hat: 'sunhat', item: 'gardenRake', front: (brush) => draw(brush, 2, 11, ['d...D..d', '..D...d.', 'D...d...']) },
    dog: { hair: 'grey', beard: 'grey', top: 'leaf', legs: 'wood', hat: 'menderFineHat', back: oldDog, item: 'villageCane' },
    purse: { build: 'round', hair: 'orange', style: 'curly', top: 'blue', skirt: true, hat: 'sagaGardenHat', item: 'regularEmptyPurse' },
  });

  // ---- the quiet day
  const uniform = (brush) => { draw(brush, 2, 10, ['yyyyyyyy', 'W.W..W.W', '.y.yy.y.', 'W.W..W.W', '.y.yy.y.']); draw(brush, -2, 10, ['yyy', 'ygy']); draw(brush, 11, 10, ['yyy', 'ygy']); };
  const loudBeard = (brush) => draw(brush, 1, 8, ['KKKKKKKKK', 'KjKKKKKKK', 'KKjKKKKK.', '.KKKKKK..', '..KKKK...']);
  ITEMS.dayRooster = held(11, -2, ['....rr.r..', '...rrrrr..', '...WWWWr..', '...WkWWyyy', '...WWWWyy.', '...WWWrr..', 'l..WWWWr..', 'zl.OOWWW..', 'lzl.OOOWW.', '.lzOoOOOW.', '.zlOoooOO.', '..zOOooOO.', '...OOOOO..', '....y.y...', '...yy.yy..']);
  const mimeStripes = (brush) => { [11, 13, 15].forEach((y) => brush(2, y, 8, 1, P.black[1])); draw(brush, 3, 9, ['rrrrrr']); };
  const mimeFace = (brush) => { brush(5, 4, 1, 4, P.black[1]); brush(8, 4, 1, 4, P.black[1]); [5, 6].forEach((y) => [5, 8].forEach((x) => brush(x, y, 1, 1, OUTLINE))); brush(6, 8, 2, 1, P.red[2]); };
  const softSlippers = (brush) => { draw(brush, 1, 22, ['.WW..WW.', 'pppp.pppp']); };
  ITEMS.daySnails = held(12, 5, ['..bb......', '.bccb.....', '.bcbbW.W..', 'WWWWWWW...', '....rr....', '...rYYr...', '...rYrrW.W', '..WWWWWWW.', 'nnnnnnnnnn', '.mmmmmmmm.']);
  ITEMS.dayNutCannon = held(11, 3, ['..........xXX', '.......xxsSXK', '....xxsSSsxXK', '..xxsSSsxxX..', '.xsSSsxxX....', '.xsssxXyy....', '..xxXmyyyy...', '.mNNmyyGyyy..', 'mNmmNmyyyy...', 'NmMMmNmyy....', 'mNmmNm.......', '.mNNm........']);
  addPeople('bees', {
    trumpet: { hair: 'gold', top: 'red', legs: 'white', hat: 'fairPlume', front: uniform, face: moustache('gold'), item: 'courtTrumpet' },
    hum: { build: 'old', hair: 'white', style: 'topBun', top: 'pink', skirt: true, front: softSlippers, face: FACES.glasses, item: 'menderYarn' },
    smith: { build: 'round', skin: 'tan', hair: 'black', style: 'bald', top: 'stone', legs: 'black', apron: true, apronColor: 'wood', front: loudBeard, item: 'craftsSledge' },
    flowers: { hair: 'brown', style: 'braids', top: 'leaf', skirt: true, hat: 'villageWreath', item: 'menderGarland' },
    rooster: { build: 'child', hair: 'black', skin: 'tan', top: 'blue', legs: 'brown', hat: 'revelStarterCap', item: 'dayRooster' },
    mime: { skin: 'pale', hair: 'black', top: 'white', legs: 'black', hat: 'beret', capColor: 'black', front: mimeStripes, face: mimeFace },
    snails: { build: 'old', hair: 'grey', beard: 'grey', top: 'orange', legs: 'brown', hat: 'townBowler', item: 'daySnails' },
    nuts: { hair: 'grey', top: 'purple', legs: 'black', hat: 'burningHat', face: FACES.soot, item: 'dayNutCannon' },
  });

  // ---- those who make too much of a nod
  const feathers = (brush) => draw(brush, -1, 11, ['W..........W.', '...W.........', '........W....', '..W.......W..']);
  const redSpots = (brush) => { draw(brush, 2, 11, ['r....rr.', '..rr....', '.rrr..r.', '..r.....', 'r....rr.']); draw(brush, 1, 18, ['.r....r.', '.rr.....']); };
  ITEMS.dayRedBrush = held(11, -3, ['..rrrrr..', '..rRrRr..', '..rRrRr..', '..rrrrR..', '..ggggg..', '....N....', '....N.r..', '....N....', '....N....', '....N....', '....N....', '..xxxxxx.', '.xrrrrrrx', '.srrrrrxX', '.sSsssxxX', '.srrsssxX', '..sssxxX.']);
  const flourDust = (brush) => draw(brush, 1, 10, ['.W..W...W.', 'W..W..W...', '..W....W.W', '.W..WW....', 'W.....W.W.']);
  const monksRope = (brush) => { draw(brush, 2, 15, ['nnnnnnnn', '..n.....', '..n.....', '..N.....']); draw(brush, 1, 9, ['dDDDDDDe', '.dDDDDe.']); };
  addPeople('voice', {
    hens: { skin: 'tan', hair: 'brown', style: 'long', top: 'orange', skirt: true, apron: true, hat: 'courtNest', front: feathers, item: 'hen' },
    paint: { hair: 'brown', top: 'white', legs: 'white', hat: 'fairPaperHat', front: redSpots, item: 'dayRedBrush' },
    water: { build: 'round', hair: 'white', beard: 'white', top: 'plaster', legs: 'plaster', hat: 'villageBonnet', front: flourDust, item: 'millKey' },
    tree: { skin: 'dark', hair: 'black', style: 'curly', top: 'green', legs: 'wood', hat: 'menderLeafHat', item: 'sapling' },
    tax: { build: 'old', hair: 'grey', top: 'green', legs: 'black', hat: 'staffTreasurerHat', face: FACES.glasses, front: goldButtons, item: 'staffAbacus' },
    party: { build: 'round', hair: 'red', style: 'ponytail', top: 'purple', skirt: true, apron: true, hat: 'wreath', item: 'specialMug' },
    poor: { build: 'round', skin: 'brown', hair: 'black', style: 'bald', top: 'brown', skirt: true, front: monksRope, item: 'echoLoaves' },
    border: { hair: 'black', top: 'blue', legs: 'black', hat: 'menderPlume', face: moustache('black'), front: uniform, item: 'rogueHalberd' },
  });

  // ---- the things of the castle. Each of them has two eyes and a mouth, and stands on the floor: x 24 is the middle, y 49 the floor.
  const FACE_AT = 24;
  const faceOf = (layer, x, y, pose, { mouth = P.red[1], lid = null, apart = 5 } = {}) => {
    [x - Math.ceil(apart / 2) - 1, x + Math.floor(apart / 2)].forEach((left) => {
      layer.rect(left, y, 3, 3, pose.eyesClosed && lid ? lid : WHITE);
      if (!pose.eyesClosed) layer.rect(left + 1, y + 1, 2, 2, OUTLINE);
      else layer.rect(left, y + 2, 3, 1, OUTLINE);
    });
    layer.rect(x, y + 5, pose.mouthOpen ? 3 : 2, pose.mouthOpen ? 2 : 1, mouth);
  };
  const thing = (left, top, rows, face) => ({ animal(layer, pose) {
    layer.map(rows, INK, left, top);
    face(layer, pose);
  } });
  const FEET = ['.KK...KK.', 'KKK..KKK.'];
  const onFeet = (look) => ({ animal(layer, pose) { layer.map(FEET, INK, 20, 48); look.animal(layer, pose); } });
  addPeople('things', {
    broom: thing(16, 9, [
      '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........', '.......nN........',
      '.......nN........', '.......nN........', '......nnNN.......', '.....rrrrRR......', '.....qqqqqq......', '....yyyyyygg.....', '...yyyyyyyygg....', '...yyyyyyyygg....', '..yyyyyyyyyggg...', '..yyyyyyyyyggg...', '..yyyyyyyyyggg...', '..yyyyyyyyyggg...', '.yyyyyyyyyygggg..', '.yyyyyyyyyygggg..', '.rrrrrrrrrRRRRR..', '.yyyyyyyyyygggg..',
      'yyyyyyyyyyygggggg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'yygyygyygyygygygg', 'ygGyGyygyGyygGygG', 'yG.G.yG.G.yGG.gG.', '.G...G....G..G...',
    ], (layer, pose) => faceOf(layer, FACE_AT, 28, pose, { lid: P.gold[2], mouth: P.wood[1] })),
    candle: onFeet(thing(15, 9, [
      '........Y.........', '........yY........', '.......yyy........', '.......yWy........', '......oyWyo.......', '......oyyyo.......', '.......ooo........', '........k.........', '........k.........',
      '....FFFFFFFFf.....', '...FFFFFFFFFff....', '...FFfFFFFFffA....', '...FFfFFFFFffA....', '...FFfFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFFfA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....', '...FFFFFFFFffA....',
      '.yyyyyyyyyyyyyg...', 'yYyyyyyyyyyyyyyg..', 'yyyyyyyyyyyyyggG..', '.yyyyyyyyyyyggG...', '....gggggggG......', '......yyygG.......', '.....yyyyygG......', '....yyyyyyggG.....', '...yyyyyyyyggG....', '..ggggggggggGG....',
    ], (layer, pose) => faceOf(layer, 23, 24, pose, { lid: P.plaster[3] }))),
    sword: onFeet(thing(12, 4, [
      '...........Ss...........', '..........SSsx..........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........',
      '........SSSSsxxx........', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '.......SSSSSsxxxx.......', '........SSSSsxxx........', '.........SSSsxx.........', '.........SSSsxx.........', '.........SSSsxx.........',
      '..yy.....SSSsxx.....yg..', '.yYyyyyyyyyyyyyyyyyyygG.', '..yygggggggrrggggggggG..', '...G......yrRg......G...', '..........uUuu..........', '..........uUuu..........', '..........yygg..........', '..........uUuu..........', '..........uUuu..........', '..........yygg..........', '.........yYyygg.........', '.........yyyggG.........', '..........yggG..........', '...........gG...........', '...........gG...........', '...........gG...........', '...........gG...........',
    ], (layer, pose) => faceOf(layer, 23, 20, pose, { lid: P.stone[3], apart: 3 }))),
    clock: thing(13, 2, [
      '.........yy..........', '........yYyg.........', '......nnnnnnNN.......', '....nnnnnnnnnNNm.....', '...nnnnnnnnnnnNNm....', '..nnnnnnnnnnnnnNNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFkkFFFFFfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFkFFFFFFFFkfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFFFFFFFFfNm...', '..nNFFFFkkFFFFFfNm...', '..nNFFFFFFFFFFffNm...', '..nnnnnnnnnnnnNNNm...',
      '...NNNNNNNNNNNNmm....', '...nNKKKKKKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKKyKKKKKNm....', '...nNKKKyyyKKKKNm....', '...nNKKyYyygKKKNm....', '...nNKKyyyygKKKNm....', '...nNKKKyggKKKKNm....', '...nNKKKKKKKKKKNm....', '...nNKKKKKKKKKKNm....', '..nnnnnnnnnnnnNNNm...', '..nNNNNNNNNNNNNNmm...', '.nnnnnnnnnnnnnnNNNm..', '.nNNNNNNNNNNNNNNNmm..', '.nNNNNNNNNNNNNNNNmm..', '.nNmmmmmmmmmmmmmNmm..', '.nNNNNNNNNNNNNNNNmm..', '.mmmmmmmmmmmmmmmmmm..', '..MM...........MM....', '..MM...........MM....', '..MM...........MM....', '.MMMM.........MMMM...',
    ], (layer, pose) => faceOf(layer, 22, 11, pose, { lid: P.plaster[3], apart: 4 })),
    bucket: onFeet(thing(12, 21, [
      '......xxxxxxxxxxxx......', '....xxx..........xxx....', '...xx..............xx...', '...x................x...', '..xSSSSSSSSSSSSSSSSssx..', '..Sccccbccccccbccccccx..', '..SSbbbbbbbbbbbbbbbxxx..', '...SSSSSSssssssssssxx...', '...SsSSSSsssssssssxxx...', '...SsSSSSsssssssssxxx...', '....SsSSSssssssssxxx....', '....SsSSSssssssssxxx....', '....SsSSSssssssssxxx....', '....XXXXXXXXXXXXXXXX....', '....SsSSSssssssssxxx....', '.....SsSSsssssssxxx.....', '.....SsSSsssssssxxx.....', '.....SsSSsssssssxxx.....', '.....SsSSsssssssxxx.....', '.....XXXXXXXXXXXXXX.....', '......SsSssssssxxx......', '......SsSssssssxxx......', '......SsSssssssxxx......', '......SsSssssssxxx......', '.......ssssssxxxx.......', '........xxxxxxxx........', '........................',
    ], (layer, pose) => faceOf(layer, FACE_AT, 32, pose, { lid: P.stone[3], apart: 6 }))),
    carpet: thing(9, 18, [
      '.....rrrrrrrrrrrrrrrrrrr......', '....ryyyyyyyyyyyyyyyyyyyR.....', '....ryRRRRRRRRRRRRRRRRRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrryyyrrrrrrrrRyR.....', '....ryRrrryurygrrrrrrrRyR.....', '....ryRrrryryyyrrrrrrrRyR.....', '....ryRrrrryyyrrrrrrrrRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRRRRRRRRRRRRRRRRRyR.....', '....ryRrrrrrrrrrrrrrrrRyR.....', '....ryRrrrdrrrrrrrrrrrRyR.....', '....ryRrrdddrrrrrrrrrrRyR.....', '....ryRrrdddrrrrrdrrrrRyR.....', '....ryRrrrdrrrrrdddrrrRyR.....', '....ryRrrrdrrrrrdddrrrRyR.....', '....ryRrrrrrrrrrrdrrrrRyR.....', '....ryRRRRRRRRRRRRRRRRRyR.....', '...rryyyyyyyyyyyyyyyyyyyRR....', '..rRRRRRRRRRRRRRRRRRRRRRRRR...', '.rRqqqqqqqqqqqqqqqqqqqqqqqRR..', '.rRqrrrrrrrrrrrrrrrrrrrrrqRR..', 'YyYyYyYyYyYyYyYyYyYyYyYyYyYyY.', 'Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.',
    ], (layer, pose) => faceOf(layer, 23, 22, pose, { lid: P.red[2], mouth: P.red[0], apart: 6 })),
    chest: onFeet(thing(10, 20, [
      '......nnnnnnnnnnnnnnnn......', '....nnNNNNNNNNNNNNNNNNmm....', '...nNNyyNNNNNNNNNNNNyyNmm...', '..nNNNyyNNNNNNNNNNNNyyNNmm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..yyyyyyyyyyyyyyyyyyyyyyyg..', '..KKKKKKKKKKKKKKKKKKKKKKKK..', '..KWyKyYyKKyYyKyYKKyYyKWyK..', '..yyyyyyyyyyyyyyyyyyyyyyyg..', '..nNNNyyNNNNyyyyNNNNyyNNNm..', '..nNNNyyNNNNykygNNNNyyNNNm..', '..nmmmyymmmmykygmmmmyymmmm..', '..nNNNyyNNNNyyygNNNNyyNNNm..', '..nNNNyyNNNNNggNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nmmmyymmmmmmmmmmmmyymmmm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..nNNNyyNNNNNNNNNNNNyyNNNm..', '..yyyyyyyyyyyyyyyyyyyyyyyg..', '..gggggggggggggggggggggggG..', '...MM................MM.....', '...MM................MM.....',
    ], (layer, pose) => {
      faceOf(layer, FACE_AT, 23, pose, { lid: P.wood[3], mouth: P.wood[3], apart: 6 });
    })),
    bell: onFeet(thing(10, 14, [
      '............yyg.............', '...........y..gg............', '...........y...g............', '...........yy.gg............', '..........yYyyygg...........', '........yYYyyyyygg..........', '.......yYYyyyyyyygg.........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '......yYYyyyyyyyyygG........', '.....yYYyyyyyyyyyyygG.......', '.....yYYyyyyyyyyyyygG.......', '.....ggggggggggggggGG.......', '.....yYYyyyyyyyyyyygG.......', '....yYYyyyyyyyyyyyyygG......', '....yYYyyyyyyyyyyyyygG......', '...yYYyyyyyyyyyyyyyyygG.....', '..yYYyyyyyyyyyyyyyyyyygG....', '.yYYyyyyyyyyyyyyyyyyyyygG...', '.gggggggggggggggggggggGGG...', '..........WWrr..............', '.........WWWWrr.............', '.........rrWWWWr............', '.........WWrrrWW............', '..........WWWrr.............', '...........WWWW.............', '............WWWWr...........', '............................',
    ], (layer, pose) => faceOf(layer, 23, 23, pose, { lid: P.gold[2], mouth: P.gold[1] }))),
  });

  // ================================================================ the hall
  // ---- fools: little flags across the hall, and the hat with the bells
  const FLAG_COLORS = [['r', 'R'], ['y', 'g'], ['l', 'z'], ['b', 'B'], ['V', 'u']];
  const FLAGS = FLAG_COLORS.map(([light, dark]) => wallPicture([`${light.repeat(6)}${dark}`, `${light.repeat(5)}${dark}.`, `.${light.repeat(4)}${dark}.`, `.${light.repeat(3)}${dark}..`, `..${light.repeat(2)}${dark}..`, `..${light}${dark}...`, `...${dark}...`]));
  const STRINGS = [{ from: 70, to: 116, top: 11 }, { from: 116, to: 162, top: 11 }, { from: 162, to: 210, top: 11 }];
  const sagAt = ({ from, to }, x) => Math.round(7 * Math.sin((Math.PI * (x - from)) / (to - from)));
  function hangFlags(painter, flags) {
    STRINGS.forEach((string, s) => {
      const { from, to, top } = string;
      for (let x = from; x < to; x += 1) painter.rect(x, top + sagAt(string, x), 1, 1, P.plaster[0]);
      for (let i = 0; i < 5; i += 1) {
        const x = from + 2 + i * 9;
        painter.stamp(flags[(i + s * 2) % flags.length], x, top + sagAt(string, x + 4));
      }
    });
  }
  const CONFETTI = Array.from({ length: 70 }, (_, i) => ({ x: 70 + Math.floor(noiseAt(i, 1, 5) * 136), y: 76 + Math.floor(noiseAt(i, 2, 5) * 32), color: FLAG_COLORS[i % 5][0] }));
  SPECIAL_DAY_LOOKS.fools = {
    emblem: ['..rr.....bb..', '.rrrr...bbbb.', 'rrRrrr.bbBbbb', 'r..Rrrrbbb..b', 'Y..RrrrbbB..Y', '...yYyYyYy...', '...hhhhhhh...', '...hkhhhkh...', '...hhhhhhh...', '...hkhhhkh...', '....hkkkh....', '.....hhh.....', '.............'],
    dress: dressed({ cap: { left: 1, top: 1, rows: ['....rrr.......bbb....', '...rRrrr....bbbBBb...', '..rR.Rrrr..bbbbB.Bb..', '.rR...Rrrrrbbbb...Bb.', '.r....Rrrrrbbbb....b.', 'yYy...Rrrrrbbbb...yYy', '.g....rrrrrbbbb....g.', '......yYyYyYyYyYy....', '......ggggggggggg....'] } }),
    onWall: (painter) => hangFlags(painter, FLAGS),
    behindPeople: (painter) => CONFETTI.forEach(({ x, y, color }) => painter.rect(x, y, 2, 1, INK[color])),
  };

  // ---- ink: the pot on its little table shows how much is left
  const INK_TABLE = picture(['nnnnnnnnnnnnnnnnnnn', 'mNNNNNNNNNNNNNNNNNm', '..mN...........Nm..', '..mN...........Nm..', '..mN...........Nm..', '..mN...........Nm..', '..mN...........Nm..', '..mN...........Nm..', '..mN...........Nm..', '..mM...........Mm..']);
  const INK_POTS = [0, 1, 2, 3].map((left) => picture([
    '...sSSSSx....', '...xxxxxX....', '....WccW.....', '..WWccccWW...', '.Wccccccccw..',
    ...[3, 2, 1].map((line) => (left >= line ? '.WCCCCCCCKw..' : '.Wccccccccw..')).flatMap((row) => [row, row.replace('Wc', 'WW').replace('WC', 'WB')]),
    '..wwwwwwwww..',
  ]));
  const QUILL = picture(['.....WW.', '....WWWw', '...WWWw.', '...WWw..', '..WWw...', '..Ww....', '.W......', 'k.......']);
  const NO_INK_NOTE = wallPicture(['FFFFFFFFF', 'FFFFFFFFf', 'FkkFkkkFf', 'FFFFFFFFf', 'FkkkkFFFf', 'FFFFFFFFf', 'FFFFCCFff', 'FFFFCFfff', 'FFFFFFfff']);
  SPECIAL_DAY_LOOKS.ink = {
    emblem: ['.........WW..', '........WWw..', '.......WWw...', '......WWw....', '..sSSSxW.....', '..xxxxX......', '...WcW.......', '.WWcccWW.....', 'WcccccccW....', 'WCCCCCCCW....', 'WCBCCCCCW....', 'WCCCCCCCW....', '.WWWWWWW.....'],
    onWall: (painter) => [[106, 40], [172, 34]].forEach(([x, y]) => painter.stamp(NO_INK_NOTE, x, y)),
    standing: [{ y: 100, draw(painter, { inkLeft }) {
      drawShadow(painter, 92, 100, 11);
      painter.stamp(INK_TABLE, 82, 89);
      painter.stamp(INK_POTS[inkLeft], 82, 76);
      painter.stamp(QUILL, 95, 80);
    } }],
  };

  // ---- children: paper flags, drawings on the wall and toys on the floor. The crown is painted paper.
  const PAPER_FLAGS = [['F', 'A'], ['I', 'p'], ['c', 'b'], ['Y', 'y']].map(([light, dark]) => wallPicture([`${light.repeat(6)}${dark}`, `${light.repeat(6)}${dark}`, `${light.repeat(6)}${dark}`, `${light.repeat(6)}${dark}`, `${light.repeat(2)}..${light}${light}${dark}`]));
  const DRAWINGS = [
    wallPicture(['FFFFFFFFFFFFFFF', 'FyyFFFFFFFFFFFf', 'FyyFFFrFFFFFFFf', 'FFFFFrrrFFFbFFf', 'FFFFrrrrrFbbbFf', 'FFFFbFFFbFFbFFf', 'FFFFbFkFbFbFbFf', 'FllllllllllllFf', 'FFFFFFFFFFFFFff']),
    wallPicture(['FFFFFFFFFFFF', 'FFyFyFyFFFFf', 'FFyyyyyFFFFf', 'FFhkhkhFFrFf', 'FFhhhhhFrrrf', 'FFdrrrdFFrFf', 'FFddddFFFFFf', 'FrrrrrrrFFFf', 'FFrrrrrFFFFf', 'FFkFFFkFFFff']),
  ];
  const BALL = picture(['..rrrr..', '.rrWWrR.', 'rrrWWrRR', 'WWWYYWWw', 'WWWYYWWw', 'RrRWWRRq', '.RRWWRq.', '..RRqq..']);
  const BLOCKS = picture(['.....yyyyyyy..', '.....yYYYYYg..', '.....yYkkkYg..', '.....yYkYkYg..', '.....yggggGg..', 'bbbbbbbrrrrrrr', 'bccccBbrRrrrRq', 'bckkcBbrkrkrRq', 'bckccBbrrkrrRq', 'bBBBBBbRqqqqqq']);
  const PAPER_CROWN = { left: 3, top: 3, rows: ['...Y....Y....Y....', '...YY..YYY..YY....', '...YYyYYYYYyYYy...', '...YrYYbYYlYYpy...', '...rrrYYlYpYYYy...', '...YrYbYYYYYpYy...', '...YYYYYYYYYYYy...', '...yyyyyyyyyyyy...'] };
  SPECIAL_DAY_LOOKS.children = {
    emblem: ['.............', '.....rrr.....', '...rrrWWrr...', '..rrrrWWWrr..', '..rrrWWWWWr..', '.WWWWWYYWWWW.', '.WWWWYYYYWWW.', '.wWWWWYYWWWw.', '..RRWWWWWRR..', '..RRRWWWRRR..', '...RRRWWRR...', '.....RRR.....', '.............'],
    dress: dressed({ cap: PAPER_CROWN }),
    onWall(painter) {
      hangFlags(painter, PAPER_FLAGS);
      painter.stamp(DRAWINGS[0], 100, 54);
      painter.stamp(DRAWINGS[1], 168, 53);
    },
    standing: [{ y: 104, draw(painter) {
      drawShadow(painter, 91, 104, 5);
      painter.stamp(BALL, 86, 95);
    } }, { y: 80, draw(painter) { painter.stamp(BLOCKS, 93, 69); } }],
  };

  // ---- in bed: a bed stands where the throne was, with a tea table. "layer" is that of seats.js: 46 is the middle, 97 the floor.
  const HEADBOARD = ['.............yyyy.............', '..........yyyYYyyyg...........', '......nnnnyYYyyYYygnnnN.......', '...nnnnnnnnyyyyyygnnnnnNNN....', '.nnnNNNNNNNNNNNNNNNNNNNNNNNm..'];
  const QUILT = ['r', 'y', 'b', 'l', 'V', 'o'];
  const QUILT_DARK = { r: 'R', y: 'g', b: 'B', l: 'z', V: 'U', o: 'O' };
  const SHINE = 'rgba(255, 255, 255, 0.45)';
  const SHADE = 'rgba(29, 18, 48, 0.4)';
  const royalBed = {
    id: 'day-bed', title: 'Bed', seat: 88, shadow: 74, hasThrone: false,
    back(layer, base) {
      layer.outlined((part) => {
        [[11, 'left'], [77, 'right']].forEach(([x]) => {
          part.rect(x, 44, 5, base - 44, P.wood[2]);
          part.rect(x, 44, 2, base - 44, P.wood[4]);
          part.blob(x + 2.5, 42, 4, 4, P.gold, 0.15);
        });
        for (let x = 16; x < 77; x += 1) {
          const top = 46 - Math.round(8 * Math.sin((Math.PI * (x - 16)) / 61));
          part.rect(x, top, 1, base - 8 - top, x % 10 === 5 ? P.wood[1] : P.wood[3]);
          part.rect(x, top, 1, 2, P.gold[3]);
          part.rect(x, top + 2, 1, 1, P.wood[1]);
        }
      });
      layer.outlined((part) => { // the pillows
        [[17, 58, 26], [49, 58, 27]].forEach(([left, top, width]) => {
          part.rect(left + 1, top, width - 2, 17, P.white[3]);
          part.rect(left, top + 2, width, 13, P.white[3]);
          part.rect(left + 2, top + 1, width - 8, 2, WHITE);
          part.rect(left + width - 5, top + 3, 4, 12, P.white[2]);
        });
      });
    },
    front(layer, base) {
      layer.outlined((part) => {
        part.rect(12, 75, 69, 17, P.white[2]);
        for (let row = 0; row < 3; row += 1) {
          for (let column = 0; column < 9; column += 1) {
            const letter = QUILT[(column * 5 + row * 2) % QUILT.length];
            const [x, y] = [10 + column * 8, 77 + row * 6];
            part.rect(x, y, 8, 6, INK[letter]);
            part.rect(x + 7, y, 1, 6, INK[QUILT_DARK[letter]]);
            part.rect(x, y + 5, 8, 1, INK[QUILT_DARK[letter]]);
            part.rect(x + 1, y + 1, 1, 1, WHITE);
          }
        }
        part.rect(10, 73, 72, 4, WHITE); // the sheet over the edge of the quilt
        part.rect(10, 76, 72, 1, P.white[1]);
      });
      [34, 53].forEach((x) => { // his feet under the quilt: light from the left, shade on the right
        layer.rect(x - 4, 79, 9, 1, SHINE);
        layer.rect(x - 6, 80, 5, 1, SHINE);
        layer.rect(x - 7, 81, 3, 7, SHINE);
        layer.rect(x + 5, 80, 2, 1, SHADE);
        layer.rect(x + 6, 81, 2, 8, SHADE);
        layer.rect(x - 6, 88, 12, 1, SHADE);
      });
      layer.outlined((part) => {
        [[8, 5], [79, 5]].forEach(([x, width]) => {
          part.rect(x, 82, width, base - 82, P.wood[3]);
          part.rect(x, 82, 2, base - 82, P.wood[4]);
          part.rect(x - 1, 80, width + 2, 3, P.gold[3]);
        });
        part.rect(13, 91, 66, 4, P.wood[3]);
        part.rect(13, 91, 66, 1, P.wood[4]);
      });
    },
  };
  const SICK_FACE = { left: 12, top: 15, rows: ['.rr..', '.Rr..'] };
  const WARM_SCARF = { left: 5, top: 18, rows: ['.rrrrrrrrrrrrr.', 'rRrrRrrRrrRrrRR', '.RWRRWRRWRRWRR.', '........rrR....', '........WWw....', '........rrR....', '........W.W....'] };
  const TEA_TABLE = picture(['...........WWWW...', '...........WbbWW..', '..rr.......WWWW...', '.rWWr...nnnnnnnnnn', '.rWrr.....mmmm....', 'nnnnnnnnnnnnnnnnnn', 'mNNNNNNNNNNNNNNNNm', '...mN........Nm...', '...mN........Nm...', '...mN........Nm...', '...mN........Nm...', '...mM........Mm...']);
  const steamAt = (painter, x, y, time) => [0, 1, 2].forEach((i) => {
    const share = (time * 0.35 + i / 3) % 1;
    painter.rect(x + Math.round(1.6 * Math.sin(share * 7 + i)), y - Math.round(share * 12), 1, 2, `rgba(255, 255, 255, ${0.75 * (1 - share)})`);
  });
  const teaTable = { y: 101, draw(painter, { time }) {
    drawShadow(painter, 94, 101, 10);
    painter.stamp(TEA_TABLE, 84, 88);
    steamAt(painter, 97, 86, time);
  } };
  SPECIAL_DAY_LOOKS.bed = {
    emblem: ['.............', '.nn.......nn.', '.nn.......nn.', '.nnWWWWWWWnn.', '.nnWWWWWWwnn.', '.nWWWWWWWWWn.', '.rrryyybbbll.', '.rrryyybbbll.', '.bbbllrrryyy.', '.bbbllrrryyy.', '.nnnnnnnnnnn.', '.nn.......nn.', '.............'],
    dress: dressed({ cap: nightcap({}), onHead: SICK_FACE, onBody: WARM_SCARF }),
    seat: royalBed,
    standing: [teaTable],
  };

  // ---- night: candles, the moon in the windows, and stars
  const CANDLE_STAND = picture(['..WWw..', '..WWw..', '..WWw..', '..WWw..', 'yyyyyyg', '.gggGG.', '...yg..', '...yg..', '...yg..', '...yg..', '...yg..', '...yg..', '...yg..', '...yg..', '..yyyg.', '.yygggG']);
  const HALF_MOON = new PixelLayer(11, 11); // the lamp on its left side is out, see the man with the ladder
  HALF_MOON.map(['....jYYY...', '..jjjYFYY..', '.jjjjYYYYY.', '.jjjjYYYYY.', 'jjjjjYYFYYY', 'jjjjjYYYYYY', 'jjjjjFYYYYY', '.jjjjYYYYY.', '.jjjjYYFYY.', '..jjjYYYY..', '....jYYY...'], INK, 0, 0);
  const SKY_STARS = Array.from({ length: 60 }, (_, i) => ({ x: 70 + Math.floor(noiseAt(i, 1, 8) * 136), y: 14 + Math.floor(noiseAt(i, 2, 8) * 32), color: i % 3 === 0 ? WHITE : '#b7a4e6' }));
  const STANDS = [{ x: 92, y: 80 }, { x: 131, y: 80 }, { x: 165, y: 80 }];
  SPECIAL_DAY_LOOKS.night = {
    emblem: ['.............', '....yyy...W..', '..yyyy.......', '..yyy........', '.yyyy......W.', '.yyy.........', '.yyyy....W...', '.yyyyy....y..', '..yyyyyyyyy..', '...yyyyyyy...', '.....yyy.....', '..W..........', '.............'],
    dress: dressed({ cap: nightcap({ b: 'U', B: 'u', c: 'V' }) }),
    sky: { hasMoon: true, outside: [120, 132, 214], ray: [150, 176, 255], hall: 0.86, rays: 0.09 },
    dusk: 0.8,
    inSky(painter) {
      SKY_STARS.forEach(({ x, y, color }) => painter.rect(x, y, 1, 1, color));
      painter.stamp(HALF_MOON, 78, 26);
    },
    standing: STANDS.map(({ x, y }) => ({ y, draw(painter, { time }) {
      painter.stamp(CANDLE_STAND, x - 4, y - 17);
      flameAt(painter, x, y - 16, time);
    } })),
    inFront(painter, { time, lights }) {
      const flicker = (i) => Math.round(Math.sin(time * 3 + i * 2));
      STANDS.forEach(({ x, y }, i) => drawGlow(painter, x, y - 18, 17 + flicker(i), LAMPLIGHT, 0.045));
      lights.forEach(({ x, y }, i) => drawGlow(painter, x, y - 4, 20 + flicker(i + 5), LAMPLIGHT, 0.055));
    },
  };

  // ---- the double: the king himself stands in the queue. His body has the squares of the one on the throne, in a brown coat.
  const COAT_COLORS = { P: P.brown[2], Q: P.brown[3], p: P.brown[1], C: P.dirt[2], W: P.dirt[3], w: P.dirt[1], k: P.dirt[2], b: P.wood[1], g: P.wood[3] };
  const BARE_HEAD = ['......HHHHHH......', '....HHHHHHHHHh....'];
  const kingsParts = remembered(({ eyesClosed }) => {
    const colors = kingColors();
    const [head, body, finished] = [0, 1, 2].map(() => new PixelLayer(24, 40));
    const face = KING_ROWS.slice(5, KING_HEAD_ROW_COUNT).map((row, i) => (eyesClosed && i === 2 ? row.replaceAll('E', 'S') : row));
    head.map([...BARE_HEAD, ...face], colors, 3, 9);
    body.map(KING_ROWS.slice(KING_HEAD_ROW_COUNT), { ...colors, ...COAT_COLORS }, 3, 6 + KING_HEAD_ROW_COUNT);
    body.map(['A..A', '....', 'nNN.', 'NNm.'], INK, 8, 26); // patches
    finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
    return splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body');
  });
  const [AWAKE, BLINKING] = [{ eyesClosed: false }, { eyesClosed: true }];
  const QUEUING_KING = { x: 95, y: 103 };
  const DOUBLES_STRING = { left: 5, top: 12, rows: ['.F.....', 'F......', 'F......', '.F.....'] }; // look closely: his beard hangs on a string
  SPECIAL_DAY_LOOKS.double = {
    emblem: ['.............', 'y.y.y........', 'yyyyy.y.y.y..', 'ggggg.yyyyy..', 'dhhhd.ggggg..', 'dkhkd.dhhhd..', 'dhhhd.dkhkd..', 'ddddd.dhhhd..', '.ddd..ddddd..', 'rrrrr..ddd...', 'rWrWr.eeeee..', '......eDeDe..', '.............'],
    dress: dressed({ onHead: DOUBLES_STRING }),
    standing: [{ y: QUEUING_KING.y, draw(painter, { king }) {
      const { x, y } = QUEUING_KING;
      const { headX, headY, eyesClosed } = king.pose();
      const parts = kingsParts(eyesClosed ? BLINKING : AWAKE);
      drawShadow(painter, x, y, 9);
      painter.stamp(parts.body, x - 12, y - 37);
      painter.stamp(parts.head, x - 12 + headX, y - 37 + headY);
    } }],
  };

  // ---- nobody comes: eyes open on walls and stairs, and look around
  const LOOKING = [{ x: 43, y: 97 }, { x: 95, y: 19 }, { x: 129, y: 18 }, { x: 101, y: 103 }, { x: 170, y: 102 }];
  const EYES = [0, 1, 2].map((look) => picture([0, 1, 2].map((row) => { // left, middle, right
    const eye = [...'WWWW'].map((letter, i) => (row > 0 && (i === look || i === look + 1) ? 'k' : letter)).join('');
    return `${eye}..${eye}`;
  })));
  const COBWEB = wallPicture(['WwWwWwWwWwWw', 'w.w...w...w.', 'Ww.www....w.', 'w..w..w.ww..', 'Www....w....', 'w......w....', 'W..w..w.....', 'w...ww......', 'W..w........', 'w.w.........', 'Ww..........']);
  SPECIAL_DAY_LOOKS.things = {
    emblem: ['.....nN......', '.....nN......', '.....nN......', '.....nN......', '....rrRR.....', '...yyyygg....', '..yWWyWWgg...', '..yWkyWkgg...', '.yyyyyyyygg..', '.yyyrrryygg..', '.yyyyyyyygg..', '.ygygygygyg..', '.y.g.y.g.y...'],
    onWall: (painter) => painter.stamp(COBWEB, 69, 9),
    inFront: (painter, { time }) => LOOKING.forEach(({ x, y }, i) => {
      const clock = time * 0.5 + i * 1.7;
      if (clock % 5 > 4.7) return; // they blink
      painter.stamp(EYES[1 + Math.round(Math.sin(clock))], x, y);
    }),
  };

  // ---- the bees sleep on the crown, and some fly slowly around it
  const SWARM = { left: 1, top: 1, rows: ['.........WW..........', '....W...ykyk..WW.....', '...WWk...yk..ykyk....', '...ykyk.......yk..W..', '....yk..WW.......WWk.', '.WW...kykyk..W..ykyk.', 'ykyk...yky.kWWk..yk..', '.yk.WW....ykyky..WW..', '...ykyk....yky..ykyk.', '....yk...........yk..'] };
  const BEE = [['WW.', 'yky', '...'], ['.W.', 'yky', '...']].map((rows) => { const layer = new PixelLayer(3, 3); layer.map(rows, INK, 0, 0); return layer; });
  const BEE_WAYS = [{ x: 60, y: 34, wide: 13, high: 5, pace: 0.5 }, { x: 47, y: 24, wide: 20, high: 4, pace: 0.35 }, { x: 82, y: 48, wide: 10, high: 8, pace: 0.42 }];
  const HONEY = wallPicture(['yyyyyyyyyyyyyyy', 'yYyyyYyyyyyyygy', '.yy.yy..yyy.yy.', '.y..yy...y..y..', '....y....y.....', '.........g.....']);
  const QUIET_BOARD = picture(['nnnnnnnnnnnnnnn', 'nFFFFFFFFFFFFfm', 'nFFdddddddFFFfm', 'nFdhhhhhhhdFFfm', 'nFdhkkhkkhdFFfm', 'nFhhhhhhhhhFFfm', 'nFhhhhhhhhhFFfm', 'nFFhhhrhhhFFFfm', 'nFFhhhhhFhFFFfm', 'nFFFFhhFhhFFFfm', 'nFFFFFFFhhFFFfm', 'mmmmmmmmmmmmmmm', '....mN...Nm....', '...mN.....Nm...', '...mN.....Nm...']);
  SPECIAL_DAY_LOOKS.bees = {
    emblem: ['.............', '...WW...WW...', '..WcWW.WWcW..', '..WWcWWWcWW..', '...WWWWWWW...', '..kyykykyyk..', '.kyyykykyyyk.', 'kkyyykykyykyk', '.kyyykykyyyk.', '..kyykykyyk..', '....k...k....', '.............', '.............'],
    dress: dressed({ onHead: SWARM }),
    onWall: (painter) => painter.stamp(HONEY, 38, 13),
    standing: [{ y: 80, draw(painter) { painter.stamp(QUIET_BOARD, 90, 63); } }],
    inFront: (painter, { time }) => BEE_WAYS.forEach(({ x, y, wide, high, pace }, i) => {
      const turn = time * pace + i * 2;
      painter.stamp(BEE[Math.floor(time * 12 + i) % 2], x + Math.round(wide * Math.sin(turn)), y + Math.round(high * Math.sin(turn * 2.3)));
    }),
  };

  // ---- no voice: the thick scarf, hot tea, and a board with the two things that he can say
  const BOARD = picture(['nnnnnnnnnnnnnnnnnnn', 'nFFFFFFFFFkFFFFFFfm', 'nFFFFFFlFFkFrFFrFfm', 'nFFFFFllFFkFrrrrFfm', 'nFlFFllFFFkFFrrFFfm', 'nFllllFFFFkFrrrrFfm', 'nFFllFFFFFkFrFFrFfm', 'nFFFFFFFFFkFFFFFFfm', 'mmmmmmmmmmmmmmmmmmm', '.....mN.....Nm.....', '....mN.......Nm....', '....mN.......Nm....', '...mN.........Nm...', '...mN.........Nm...']);
  SPECIAL_DAY_LOOKS.voice = {
    emblem: ['.............', '..rrrrrrrrr..', '.rRrrRrrRrrR.', '.rRrrRrrRrrR.', '..WRRWRRWRR..', '......rrR....', '......WWw....', '......rrR....', '......WWw....', '......rrR....', '......W.W....', '.............', '.............'],
    dress: dressed({ onBody: { left: 4, top: 16, rows: ['..rrrrrrrrrrrrr..', '.rRrrRrrRrrRrrRR.', '.rRrrRrrRrrRrrRR.', 'WWRWWRWWRWWRWWRWw', 'rRrrRrrRrrRrrRrrR', '.RRRRRRRRRRRRRRR.', '.........rrR.....', '.........WWw.....', '.........rrR.....', '.........WWw.....', '.........rrR.....', '.........W.W.....'] } }),
    standing: [{ y: 80, draw(painter) { painter.stamp(BOARD, 88, 65); } }, teaTable],
  };

  Object.values(SPECIAL_DAY_LOOKS).forEach((look) => { look.emblem = picture(look.emblem).canvas.toDataURL(); });
}
