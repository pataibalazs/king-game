// How everybody in "The long swap" (court/swap.js) looks, and what the thing on the hook beside the throne does.
// LOOKS      one look for each visitor. In his hand he has what he offers, and after a yes he goes home with the other thing
// Scene      the hook, the two things that fly past each other, and what some of them do while they hang there: the goose counts
//            wrong, the echo says the last word again, the cloud goes to rain on the guard, the bell is silent when somebody lies
let SwapLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[0], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], p: P.pink[3], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], h: P.skin[3], H: P.skin[2], t: P.teal[3], T: P.teal[2],
    d: P.purple[3], D: P.purple[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const widthOf = (rows) => Math.max(...rows.map(({ length }) => length));

  // ================================================================ what they carry
  const SPOON = ['.WW.', 'WWWs', 'WWWs', 'WWss', '.Ss.', '.s..', '.s..', '.s..', '.s..', '.x..'];
  const CARRIED = { ...Object.fromEntries(Object.entries(SWAP_THINGS).map(([thing, { rows }]) => [thing, rows])), spoon: SPOON };
  const itemOf = (thing) => `swap-${thing}`;
  // In front of the body, and never over the face.
  Object.entries(CARRIED).forEach(([thing, rows]) => {
    const width = widthOf(rows);
    ITEMS[itemOf(thing)] = rowsItem(Math.max(8, 14 - Math.floor(width / 2)), Math.max(8, 16 - Math.floor(rows.length / 2)), INK, rows);
  });

  // ================================================================ what they have on
  const moustache = (color) => (brush) => { brush(5, 7, 6, 1, P[color][2]); brush(4, 8, 2, 1, P[color][2]); brush(10, 8, 1, 1, P[color][2]); };
  const glasses = (brush) => draw(brush, 3, 4, ['.yyyyyyy', 'yy.yy..y', '.y.yy..y', '.yyy.yyy']);
  const eyePatch = (brush) => { brush(1, 2, 10, 1, P.black[1]); brush(8, 3, 3, 3, P.black[1]); };
  const mask = (brush) => { brush(2, 4, 9, 3, P.black[1]); [5, 8].forEach((x) => brush(x, 5, 1, 1, '#ffffff')); };
  const freckles = (brush) => [[4, 7], [6, 8], [9, 7]].forEach(([x, y]) => brush(x, y, 1, 1, P.orange[2]));
  const blush = (brush) => [4, 9].forEach((x) => brush(x, 7, 2, 1, P.pink[2]));
  const foxFace = (brush) => {
    draw(brush, 0, -4, ['.O.....O..', '.oO...oO..', '.ooo.ooo..', '.oooooooo.', 'oooooooooo', 'oooooooooo', 'ooookoookoo', 'ooookoookoo', 'oooooooooo', '.oWWWWWWWkk', '.oWWWWWWWW.', '..WWWWWW...']);
  };
  const scarf = (color) => (brush) => { brush(2, 10, 8, 2, P[color][3]); brush(2, 11, 8, 1, P[color][2]); brush(2, 12, 2, 4, P[color][2]); };
  const stripes = (color) => (brush) => [12, 14, 16].forEach((y) => brush(2, y, 8, 1, P[color][3]));
  const buttons = (color) => (brush) => [12, 14, 16].forEach((y) => brush(6, y, 1, 1, P[color][3]));
  const patches = (brush) => { brush(3, 13, 2, 2, P.red[2]); brush(7, 16, 2, 2, P.blue[3]); brush(4, 17, 1, 1, P.gold[3]); };
  const spots = (color) => (brush) => [[3, 12], [7, 13], [4, 15], [8, 16], [5, 18]].forEach(([x, y]) => brush(x, y, 1, 1, P[color][4]));
  const ruff = (brush) => draw(brush, 1, 9, ['WwWwWwWwWw', '.wWwWwWwW.']);
  const sash = (color) => (brush) => { for (let i = 0; i < 8; i += 1) brush(2 + i, 11 + i, 2, 1, P[color][3]); };
  const chain = (brush) => draw(brush, 2, 11, ['y......y', '.y....y.', '..yyyy..', '...yy...']);
  const wings = (brush) => draw(brush, -9, 7, ['.ccc....', 'cWccc...', 'cWWccc..', 'ccWWccc.', '.ccWWcc.', '..cccccc', '.ccWWcc.', 'cWWccc..', '.ccc....']);
  const both = (...paints) => (brush, pose) => paints.forEach((paint) => paint(brush, pose));

  Object.assign(HATS, {
    swapPom: (brush) => { draw(brush, 1, -4, ['....WW....', '....WW....', '..rrrrrr..', '.rRrrRrrR.', 'WWWWWWWWWW']); },
    swapSailor: (brush) => draw(brush, 0, -3, ['...WWWWWW...', '..WWWWWWWWw.', '.BBBBBBBBBB.', '..bbbbbbbb..']),
    swapCaptain: (brush) => draw(brush, -1, -4, ['....BBBBBB...', '..BBByyBBBBB.', '.BBBBggBBBBBB', '.yyyyyyyyyyy.', '......KKKKKK.']),
    swapPalm: (brush) => draw(brush, -1, -5, ['..ll...lll..', '.llLl.lLllll', 'l..llLl...l.', '...lzll.....', '..nnnnnnnn..', '.nNnNnNnNnN.']),
    swapStars: (brush) => draw(brush, 0, -8, ['.....D......', '....DDD.....', '....dDD.....', '...dDyDD....', '...dDDDD....', '..dyDDDDD...', '..dDDDyDD...', '.ddDDDDDDD..', 'dddDDDDDDDDD']),
    swapCheese: (brush) => draw(brush, 1, -4, ['...yyyy...', '.yyYYgYyy.', '.yYgYYYYg.', 'rrrrrrrrrr', 'yYYgYYYgYg']),
    swapTurned: (brush) => { brush(1, -1, 9, 4, P.teal[3]); brush(2, -2, 7, 1, P.teal[4]); brush(-3, 2, 5, 1, P.teal[2]); }, // Kezia has it on the wrong way round
    swapLaurel: (brush) => draw(brush, 0, 0, ['l..l..l..l.l', 'lLlLlLlLlLlz', '.zl.zl.zl.z.']),
    swapHen: (brush) => draw(brush, 1, -7, ['......rr..', '.....WWWW.', 'W....WkWoo', 'WWWWWWWW..', 'WWwwwWWW..', '.WWWWWWW..', '...o.o....']),
    swapNet: (brush) => draw(brush, 0, -5, ['....nnnn....', '..nNnNnNnn..', '.nNnNnNnNnn.', 'nNnNnNnNnNnn', 'mmmmmmmmmmmm']),
    swapFeather: (brush) => { draw(brush, -2, -6, ['.WW........', 'WWw........', '.WWw.......', '..Ww.......', '..rrrrrrr..', '.rRRRRRRRr.', 'rrrrrrrrrrrr']); },
    swapCandle: (brush) => draw(brush, 1, -7, ['.....Y....', '.....o....', '.....W....', '.....w....', '..xxxxxx..', '.xXXXXXXx.', 'xxxxxxxxxx']),
    swapDragon: (brush) => draw(brush, 0, -4, ['.z...z...z..', '.zl.zl.zl...', '.llllllllll.', 'lLllllllllll', 'll........l.']),
    swapMoon: (brush) => draw(brush, 2, -6, ['..YYY...', '.YY.....', '.YY.....', '.YYY..Y.', '..YYYYY.', '...YYY..']),
  });

  // ================================================================ who comes
  const BOY = { hair: 'wood', style: 'spiky', top: 'leaf', legs: 'brown', face: freckles, front: patches };
  const LOOKS = {
    start: { ...BOY, build: 'child' }, again: { ...BOY, build: 'child' },
    tegan: { hair: 'red', style: 'bun', top: 'purple', skirt: true, front: scarf('gold') },
    fitch: { build: 'child', hair: 'black', top: 'blue', legs: 'black', hat: 'swapPom', front: scarf('red') },
    posy: { hair: 'grey', style: 'topBun', top: 'pink', skirt: true, face: glasses, front: (brush) => draw(brush, 2, 11, ['y......y', '.y....y.', '.g.y..g.', '.y....y.']) },
    hamish: { build: 'old', skin: 'tan', hair: 'white', beard: 'white', top: 'blue', legs: 'white', hat: 'swapSailor', front: stripes('white') },
    alpin: { build: 'round', hair: 'orange', beard: 'orange', top: 'white', legs: 'leaf', hat: 'courtFeltHat', capColor: 'leaf', front: sash('red') },
    rhoda: { build: 'round', hair: 'brown', style: 'bun', top: 'leaf', skirt: true, apron: true, hat: 'villageKerchief', capColor: 'gold' },
    thora: { build: 'old', hair: 'white', style: 'long', top: 'blue', skirt: true, front: ruff },
    sukey: { build: 'child', skin: 'brown', hair: 'black', style: 'braids', top: 'gold', skirt: true },
    clovis: { hair: 'brown', style: 'bald', top: 'red', legs: 'black', face: moustache('brown'), front: buttons('gold') },
    merle: { skin: 'tan', hair: 'gold', style: 'ponytail', top: 'teal', skirt: true, apron: true, hat: 'straw' },
    ruan: { skin: 'tan', hair: 'gold', style: 'spiky', top: 'white', legs: 'blue', front: stripes('blue') },
    jennet: { hair: 'orange', style: 'curly', top: 'brown', skirt: true, apron: true, face: freckles },
    isidor: { build: 'old', hair: 'grey', style: 'long', top: 'black', legs: 'black', hat: 'courtBeret', capColor: 'purple', face: moustache('white'), front: ruff },
    mungo: { build: 'round', skin: 'brown', hair: 'black', beard: 'black', top: 'wood', legs: 'brown', hat: 'swapCandle' },
    orrin: { hair: 'grey', top: 'stone', legs: 'black', hat: 'hood', capColor: 'stone', face: moustache('stone') },
    ragna: { build: 'round', skin: 'tan', hair: 'red', style: 'braids', top: 'leaf', skirt: true, front: (brush) => { draw(brush, 1, 10, ['MmMmMmMmMm', '.mMmMmMmM.']); }, hat: 'courtOpenHelm' },
    verity: { hair: 'gold', style: 'long', top: 'pink', skirt: true, hat: 'courtHennin', capColor: 'pink', front: ruff },
    enoch: { build: 'old', hair: 'white', style: 'bald', beard: 'white', top: 'brown', legs: 'brown', face: glasses },
    jessamy: { build: 'old', hair: 'white', style: 'bun', top: 'black', skirt: true, front: scarf('stone') },
    lowen: { hair: 'blue', style: 'curly', top: 'blue', legs: 'black', front: (brush) => [[3, 13], [7, 12], [5, 16], [8, 17]].forEach(([x, y]) => brush(x, y, 1, 2, P.blue[4])) },
    blythe: { hair: 'brown', style: 'topBun', top: 'leaf', skirt: true, face: glasses, front: buttons('white') },
    reynaud: { hair: 'orange', top: 'purple', legs: 'black', face: foxFace, front: ruff, back: (brush) => draw(brush, -8, 14, ['.WW.....', 'WWoo....', 'Wooooo..', '.oooooo.', '..oooooo', '....oooo']) },
    gethin: { build: 'round', hair: 'wood', beard: 'wood', top: 'orange', legs: 'brown', hat: 'courtFlatCap', capColor: 'brown' },
    saskia: { skin: 'dark', hair: 'black', style: 'topBun', top: 'teal', skirt: true, front: (brush) => { chain(brush); [[1, 6], [1, 7]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[3])); } },
    anders: { build: 'round', skin: 'tan', hair: 'white', beard: 'white', top: 'stone', legs: 'brown', hat: 'swapPom', front: sash('wood') },
    delia: { build: 'round', hair: 'grey', style: 'curly', top: 'red', skirt: true, hat: 'swapFeather', front: chain, face: blush },
    tansy: { skin: 'brown', hair: 'brown', style: 'ponytail', top: 'orange', skirt: true, front: spots('gold') },
    rollin: { hair: 'black', top: 'leaf', legs: 'black', hat: 'courtWideHat', capColor: 'black', face: moustache('black'), front: (brush) => draw(brush, 6, 12, ['WWW', 'WrW', 'WWW']) },
    hobart: { build: 'round', hair: 'orange', top: 'stone', legs: 'stone', hat: 'courtOpenHelm', face: moustache('orange'), front: sash('red') },
    rafferty: { build: 'round', hair: 'brown', beard: 'brown', top: 'pink', skirt: true, hat: 'swapLaurel', back: wings },
    dinah: { skin: 'dark', hair: 'black', style: 'curly', top: 'leaf', skirt: true, apron: true, apronColor: 'wood', hat: 'stoolStraw' },
    emeric: { hair: 'brown', style: 'long', beard: 'brown', top: 'white', legs: 'blue', hat: 'courtBeret', capColor: 'red', front: (brush) => [[3, 13, 'red'], [6, 15, 'blue'], [8, 12, 'gold'], [4, 17, 'leaf']].forEach(([x, y, color]) => brush(x, y, 2, 1, P[color][3])) },
    nimble: { hair: 'black', top: 'black', legs: 'black', hat: 'cap', capColor: 'black', face: mask, front: stripes('stone') },
    gwenda: { hair: 'brown', style: 'braids', top: 'red', skirt: true, apron: true, hat: 'villageBonnet' },
    gowan: { skin: 'tan', hair: 'black', top: 'gold', legs: 'white', hat: 'cap', capColor: 'red', front: sash('red') },
    kezia: { hair: 'roof', style: 'ponytail', top: 'gold', skirt: true, hat: 'swapTurned', front: (brush) => [12, 14, 16].forEach((y) => brush(1, y, 1, 1, P.brown[2])) },
    ubald: { build: 'round', hair: 'grey', style: 'bald', top: 'purple', legs: 'black', face: both(moustache('white'), blush), front: chain },
    senna: { skin: 'brown', hair: 'black', style: 'long', top: 'teal', skirt: true, hat: 'courtVeil', capColor: 'white', face: blush },
    zeb: { hair: 'gold', beard: 'gold', top: 'roof', legs: 'brown', hat: 'villageRagged', front: patches },
    cosette: { hair: 'gold', style: 'curly', top: 'purple', skirt: true, hat: 'villageWreath', face: blush, front: ruff },
    lorcan: { hair: 'orange', style: 'spiky', top: 'teal', legs: 'brown', front: (brush) => draw(brush, 3, 12, ['yy....', '..y...', '..yYy.', '..yWy.', '...y..']) },
    morag: { hair: 'brown', style: 'bun', top: 'stone', skirt: true, hat: 'villageNightcap', face: (brush) => [4, 8].forEach((x) => brush(x, 7, 2, 1, P.purple[3])), front: (brush) => draw(brush, 2, 12, ['.ppp...', 'phhhWW.', 'phkhWWW', '.hhhWW.']) },
    ansel: { skin: 'tan', hair: 'brown', top: 'brown', legs: 'black', face: moustache('brown'), hat: 'courtFeltHat', capColor: 'brown', front: patches },
    bodkin: { build: 'old', hair: 'black', top: 'stone', legs: 'brown', apron: true, apronColor: 'wood', face: eyePatch, front: (brush) => draw(brush, 3, 17, ['y.y.y', 'g.g.g']) },
    hester: { hair: 'red', style: 'braids', top: 'blue', skirt: true, apron: true, hat: 'swapHen' },
    wybert: { build: 'round', skin: 'brown', hair: 'black', beard: 'black', top: 'gold', legs: 'purple', hat: 'courtTurban', capColor: 'purple', front: chain },
    effie: { hair: 'pink', style: 'curly', top: 'orange', skirt: true, front: spots('red'), face: glasses },
    draven: { hair: 'black', style: 'long', top: 'black', legs: 'black', hat: 'courtWideHat', capColor: 'purple', front: buttons('red') },
    nance: { hair: 'wood', style: 'bun', top: 'wood', skirt: true, apron: true, front: (brush) => draw(brush, -2, 11, ['.hhh....', 'nnhhh...', 'nhkhk...', '.hhhh...', 'rrrrr...']) },
    cordwin: { hair: 'brown', style: 'bald', top: 'white', legs: 'brown', apron: true, apronColor: 'brown', face: glasses },
    obadiah: { build: 'round', hair: 'black', beard: 'black', top: 'purple', legs: 'black', hat: 'helmet', front: scarf('gold') },
    selene: { skin: 'pale', hair: 'white', style: 'long', top: 'purple', skirt: true, hat: 'swapMoon', front: spots('gold') },
    ignace: { build: 'old', hair: 'grey', style: 'spiky', top: 'wood', legs: 'black', face: both(glasses, moustache('white')), front: buttons('gold') },
    dulcie: { build: 'round', hair: 'roof', style: 'curly', top: 'pink', skirt: true, hat: 'villageDotted', front: scarf('leaf') },
    corwin: { hair: 'gold', top: 'white', legs: 'white', apron: true, hat: 'baker', face: blush },
    rurik: { build: 'old', skin: 'tan', hair: 'grey', beard: 'grey', top: 'blue', legs: 'black', face: eyePatch, front: sash('stone') },
    piers: { hair: 'brown', top: 'red', legs: 'white', hat: 'courtHeraldCap', capColor: 'red', face: moustache('brown'), front: buttons('gold') },
    lavinia: { hair: 'red', style: 'long', top: 'black', skirt: true, front: both(ruff, sash('gold')), hat: 'courtHairband', face: blush },
    osric: { build: 'round', hair: 'brown', beard: 'brown', top: 'wood', legs: 'leaf', face: glasses, front: (brush) => draw(brush, 1, 12, ['.y..r..b..', '.g..q..B..', '...c..l...', '...b..z...']) },
    jethro: { build: 'old', hair: 'white', top: 'leaf', legs: 'brown', hat: 'courtFlatCap', capColor: 'leaf', face: moustache('white'), front: buttons('gold') },

    ship: { skin: 'brown', hair: 'black', style: 'ponytail', top: 'blue', legs: 'white', hat: 'swapCaptain', front: both(buttons('gold'), sash('red')) },
    island: { skin: 'tan', hair: 'gold', style: 'long', beard: 'gold', top: 'leaf', legs: 'wood', hat: 'swapPalm', front: patches },
    dragon: { skin: 'tan', hair: 'red', style: 'braids', top: 'leaf', skirt: true, hat: 'swapDragon', front: (brush) => draw(brush, 2, 12, ['zLzLzLzL', 'LzLzLzLz', 'zLzLzLzL']) },
    cheese: { build: 'round', hair: 'white', style: 'bald', top: 'white', legs: 'gold', apron: true, apronColor: 'gold', hat: 'swapCheese', face: moustache('white') },
    house: { build: 'round', skin: 'brown', hair: 'brown', style: 'bun', top: 'orange', skirt: true, hat: 'villageKerchief', capColor: 'red', front: patches },
    star: { skin: 'dark', hair: 'white', style: 'long', top: 'blue', skirt: true, hat: 'swapStars', front: spots('gold') },
    scraps: { build: 'old', skin: 'tan', hair: 'grey', beard: 'grey', top: 'stone', legs: 'brown', hat: 'villageRagged', front: patches },
  };
  // The boy has grown when he comes back: he is as tall as the others now, and his trousers are too short.
  const GROWN_BOY = { ...BOY, front: (brush) => { patches(brush); [3, 7].forEach((x) => brush(x, 21, 3, 1, P.skin[3])); } };
  const isBoy = (visit) => ['start', 'again'].includes(visit) || visit.startsWith('boy-');
  const lookWith = (visit, thing) => ({ ...(LOOKS[visit] ?? GROWN_BOY), id: `swap-${LOOKS[visit] ? visit : 'boy'}-${thing || 'nothing'}`, ...(thing && { item: itemOf(thing) }) });
  const offeredBy = (visit) => (isBoy(visit) ? (LOOKS[visit] ? 'button' : 'spoon') : SWAP_OFFERS[visit].gives);

  // ================================================================ the hook
  const HOOK = { x: 83, y: 34 };
  const STRING = 3; // squares between the hook and the thing
  const HOOK_ROWS = ['xs...........', 'xSsssssssss..', 'xs..xx....Ss.', 'xs.xx......s.', 'xsxx......ss.', 'xs........s..'];
  const RIBBON = ['.rr...rr.', 'rRRr.rRRr', '.rrrrrrr.', '...rRr...', '..rr.rr..', '.rr...rr.'];
  const drawings = new Map();
  function drawingOf(name, rows) {
    if (!drawings.has(name)) {
      const layer = new PixelLayer(widthOf(rows) + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, INK, 1, 1));
      drawings.set(name, layer);
    }
    return drawings.get(name);
  }
  const thingDrawing = (thing, isTurned) => {
    const { rows, turns } = SWAP_THINGS[thing] ?? { rows: SPOON };
    return isTurned && turns ? drawingOf(`${thing}-turned`, turns) : drawingOf(thing, rows);
  };
  // The same picture in the colour of the night. It lies over what stands before a window, where the shade of the room is thin.
  const NIGHT = `rgb(${NIGHT_COLOR})`;
  const NIGHT_SHARE = 0.85; // so much of the colour is seen at midnight
  const nightDrawings = new Map();
  function nightOf(drawing) {
    if (!nightDrawings.has(drawing)) {
      const layer = new PixelLayer(drawing.width, drawing.height);
      layer.stamp(drawing);
      layer.context.globalCompositeOperation = 'source-in';
      layer.rect(0, 0, layer.width, layer.height, NIGHT);
      nightDrawings.set(drawing, layer);
    }
    return nightDrawings.get(drawing);
  }

  // Only before the windows, everywhere else the shade of the room does it.
  const WINDOWS = [82, 115, 148, 181].map((middle) => ({ x: middle - 10, y: 17, width: 20, height: 52 }));
  function nightOver(painter, darkness, drawing, x, y, scale) {
    const share = (scale ?? ROOM_SCALE) / ROOM_SCALE;
    WINDOWS.filter((window) => window.x < x + drawing.width * share && window.x + window.width > x).forEach((window) => {
      painter.within(window.x, window.y, window.width, window.height, () => painter.faded(darkness * NIGHT_SHARE, () => painter.stamp(nightOf(drawing), x, y, scale)));
    });
  }

  // The card shows the thing with a bit of the hook.
  function cardOf(thing, hasRibbon) {
    const card = new PixelLayer(30, 26);
    const drawing = thingDrawing(thing);
    const [left, top] = [Math.round(15 - drawing.width / 2), 26 - drawing.height];
    card.rect(15, 0, 1, Math.max(1, top + 1), OUTLINE);
    card.stamp(drawing, left, top);
    if (hasRibbon) card.stamp(drawingOf('ribbon', RIBBON), 10, Math.max(0, top - 2));
    return card;
  }

  // ================================================================ what happens there
  const FLIGHT = { after: 1, lasts: 0.75, height: 22 }; // first the thumb of the king has to go away, it is before the hook
  const SWING = { size: 2.6, speed: 7, calm: 1.6 };
  const KING_HANDS = { x: 54, y: 62 };
  const SAYS = 1.7; // seconds that the small words stand there
  const TURNS = { cheese: [6.1, 0.18], door: [11, 1.6], horse: [0.5, 0.25], echo: [0.9, 0.45] }; // every so many seconds it looks different for so long
  const TRIP = { every: 26, lasts: 10, moves: 1.6 }; // the cloud goes to the guard and comes back
  const RAIN = { x: 10, y: 70, left: 5, floor: 103 };
  const MOUSE = { every: 19, lasts: 7.5, from: 132, to: 108, y: 86 };
  const NUMBERS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  const isLie = (request) => Boolean(request.isLie || request.court?.promise);
  const lastWordOf = (text) => String(text).trim().replace(/[^a-zA-Z' ]+$/, '').split(' ').pop();
  const shareIn = (time, { every, lasts }) => (time % every < lasts ? (time % every) / lasts : -1);

  class Scene {
    constructor(part) {
      this.part = part;
      this.time = 0;
      this.flight = null; // { visitor, visit, away, comes, time, hasLanded }
      this.swingTime = Infinity;
      this.wordsLeft = 0;
      this.guestsBefore = 0;
      this.askedRequest = null; // for whom the thing has already said something
      this.notes = Infinity; // seconds since the violin has played
    }

    // old goes away from the hook, thing comes to it. When the thing stays the same it only swings a little.
    change(visit, old, thing) {
      const visitor = kingdom.game?.queue?.first;
      const isStart = ['start', 'again'].includes(visit);
      const goesHome = visit === 'boy-button' && old !== thing;
      if (old === thing) {
        this.swingTime = SWING.calm / 2;
        return;
      }
      this.flight = { visitor, visit, away: isStart ? 'spoon' : old, comes: goesHome ? '' : thing, time: 0 };
      if (visitor) visitor.look = lookWith(visit, '');
      if (wantsLessMotion.matches) this.land();
      else sound.play('whoosh', { volume: 0.2, delay: FLIGHT.after });
    }

    land() {
      const { visitor, visit, away, comes } = this.flight;
      this.flight = null;
      this.swingTime = 0;
      if (visitor) visitor.look = lookWith(visit, away);
      sound.play(SWAP_THINGS[comes || away].sound, { volume: 0.3 });
    }

    // Somebody else has got his answer.
    hear(accepted) {
      if (this.part.thing === 'violin' && accepted) {
        this.notes = 0;
        sound.play('lute', { volume: 0.14, tone: 5, delay: 0.5 });
      }
    }

    say(words, noise, options) {
      if (!this.root) {
        this.root = document.createElement('p');
        this.root.className = 'swap-words';
        this.root.setAttribute('aria-hidden', 'true'); // only a joke on the wall
        document.querySelector('.stage').append(this.root);
      }
      this.root.textContent = words;
      this.root.classList.add('is-open');
      this.wordsLeft = SAYS;
      if (noise) sound.play(noise, { volume: 0.1, ...options });
    }

    update(delta) {
      this.time += delta;
      this.swingTime += delta;
      this.notes += delta;
      if (this.wordsLeft > 0) {
        this.wordsLeft -= delta;
        if (this.wordsLeft <= 0) this.root.classList.remove('is-open');
      }
      if (this.flight) {
        this.flight.time += delta;
        if (this.flight.time >= FLIGHT.after + FLIGHT.lasts) this.land();
      }
      this.speak();
    }

    // What hangs there has something to say about the people in the hall.
    speak() {
      const { game } = kingdom;
      const { thing } = this.part;
      const guests = game.queue.visitors.length;
      const isDay = ['asking', 'waiting', 'reacting'].includes(game.state);
      const hasLess = guests < this.guestsBefore;
      this.guestsBefore = guests;
      if (!thing || this.flight || !isDay) return;
      if (hasLess && thing === 'goose') this.say(`${NUMBERS[Math.min(NUMBERS.length - 1, guests + 1)]}!`, 'goose-ask');
      if (hasLess && thing === 'cuckoo') this.say('Cuckoo!', 'gears');
      const { request } = game.queue.first ?? {};
      const isAsked = game.state === 'asking' && game.bubble.waitsForAnswer && request;
      if (!isAsked || this.askedRequest === request) return;
      this.askedRequest = request;
      if (this.part.isOwn(request)) return;
      if (thing === 'echo') this.say(`${lastWordOf(request.words)}... ${lastWordOf(request.words)}...`);
      if (thing === 'bell' && !isLie(request)) this.say('Ding!', 'bell');
      if (thing === 'secret' && this.part.answers.length % 2 === guests % 2) this.say('Psst!');
      if (thing === 'door' && guests % 3 === 0) this.say('Knock, knock!', 'log1');
    }

    // ---- where it is, and how it hangs
    get swing() {
      const { swingTime } = this;
      if (wantsLessMotion.matches || swingTime > SWING.calm * 3) return 0;
      return SWING.size * Math.exp(-swingTime / SWING.calm * 1.6) * Math.sin(swingTime * SWING.speed);
    }

    get isTurned() {
      const { thing } = this.part;
      if (wantsLessMotion.matches || kingdom.game.state === 'night') return false;
      if (['goose', 'cuckoo'].includes(thing)) return this.wordsLeft > 0 && Math.floor(this.wordsLeft / 0.2) % 2 === 0;
      const [every, lasts] = TURNS[thing] ?? [1, 0];
      return this.time % every < lasts;
    }

    // How far the cloud is on its way to the guard, from 0 to 1.
    get trip() {
      if (this.part.thing !== 'cloud' || wantsLessMotion.matches || !kingdom.game.hasGuard) return 0;
      const seconds = this.time % TRIP.every - (TRIP.every - TRIP.lasts);
      return seconds < 0 ? 0 : smooth(Math.min(1, seconds / TRIP.moves, (TRIP.lasts - seconds) / TRIP.moves));
    }

    get isHanging() {
      return Boolean(this.part.thing) && !this.flight;
    }

    // Before the first swap there is no hook.
    get hasHook() {
      const { part, flight } = this;
      return Boolean(part.thing || flight) || part.answers.some(({ yes }) => yes);
    }

    draw(painter) {
      const { part, swing } = this;
      if (!this.hasHook) return;
      painter.stamp(drawingOf('hook', HOOK_ROWS), HOOK.x - 12, HOOK.y - 3);
      if (!this.isHanging) return;
      const drawing = thingDrawing(part.thing, this.isTurned);
      const share = this.trip;
      const place = { x: HOOK.x + 0.5 - drawing.width / 2 + swing, y: HOOK.y + STRING };
      const [x, y] = [place.x + (RAIN.x - drawing.width / 2 - place.x) * share, place.y + (RAIN.y - 26 - place.y) * share - 10 * arch(share)];
      if (share === 0) painter.rect(HOOK.x + swing / 2, HOOK.y + 1, 1, STRING, OUTLINE);
      painter.stamp(drawing, x, y);
      if (part.isTied) painter.stamp(drawingOf('ribbon', RIBBON), HOOK.x - 5 + swing, HOOK.y + 1);
      if (part.thing === 'portrait') this.drawEyes(painter, place);
      if (share > 0.9) this.drawRain(painter, x, y + drawing.height);
    }

    // The uncle looks at whoever stands before the king, and at the king when nobody is there.
    drawEyes(painter, { x, y }) {
      const looksRight = ['asking', 'reacting'].includes(kingdom.game.state);
      [5, 8].forEach((eye) => {
        painter.rect(x + eye, y + 7, 2, 1, '#ffffff');
        painter.rect(x + eye + (looksRight ? 1 : 0), y + 7, 1, 1, OUTLINE);
      });
    }

    drawRain(painter, left, top) {
      for (let i = 0; i < 9; i += 1) {
        const fall = (this.time * 1.6 + noiseAt(i, 7)) % 1;
        painter.rect(left + 3 + i * 1.6, top + fall * (RAIN.floor - top - 20), 0.7, 2.4, P.blue[4]);
      }
    }

    // ---- small things around it, over the people
    drawInFront(painter) {
      this.drawFlight(painter);
      if (!this.isHanging) return;
      const { thing } = this.part;
      const isStill = wantsLessMotion.matches;
      const bottom = HOOK.y + STRING + thingDrawing(thing).height;
      if (thing === 'snowball' && !isStill) {
        const fall = (this.time % 2.6) / 0.7;
        if (fall < 1) painter.rect(HOOK.x, bottom + fall * fall * 34, 1, 1.6, P.blue[4]);
      }
      if (['tooth', 'dragon'].includes(thing) && !isStill) {
        for (let i = 0; i < 4; i += 1) {
          const age = (this.time * 0.5 + i / 4) % 1;
          painter.faded(0.55 * (1 - age), () => painter.rect(HOOK.x + 4 + Math.sin(age * 5 + i) * 2, bottom - 14 - age * 11, 1 + age * 2, 1 + age * 2, P.stone[4]));
        }
      }
      if (thing === 'violin' && this.notes < 1.6) [0, 0.3, 0.6].forEach((delay, i) => this.drawNote(painter, this.notes - delay, i));
      if (['egg', 'star', 'lantern'].includes(thing) && !isStill) this.drawTwinkle(painter, bottom);
    }

    drawNote(painter, seconds, i) {
      if (seconds < 0 || seconds > 1) return;
      const [x, y] = [HOOK.x + 6 + i * 4 + Math.sin(seconds * 6) * 1.2, HOOK.y + 14 - seconds * 14];
      painter.faded(1 - seconds, () => { painter.rect(x, y, 1, 4, OUTLINE); painter.rect(x - 1, y + 3, 2, 1.6, OUTLINE); painter.rect(x, y, 2, 1, OUTLINE); });
    }

    drawTwinkle(painter, bottom) {
      const age = (this.time % 3.4) / 0.6;
      if (age > 1) return;
      const turn = Math.floor(this.time / 3.4);
      const [x, y, reach] = [HOOK.x - 4 + noiseAt(turn, 1) * 9, bottom - 11 + noiseAt(turn, 2) * 8, Math.round(2 * arch(age))];
      painter.rect(x - reach, y, reach * 2 + 1, 1, '#ffffff');
      painter.rect(x, y - reach, 1, reach * 2 + 1, '#ffffff');
    }

    // They fly past each other in two bows, one higher than the other.
    drawFlight(painter) {
      if (!this.flight) return;
      const { visitor, away, comes, time } = this.flight;
      const share = smooth(clamp((time - FLIGHT.after) / FLIGHT.lasts, 0, 1));
      const hands = visitor?.hands ?? { x: 118, y: 84 };
      const hook = { x: HOOK.x, y: HOOK.y + 12 };
      const fly = (thing, from, to, height) => {
        const drawing = thingDrawing(thing);
        painter.stamp(drawing, from.x + (to.x - from.x) * share - drawing.width / 2, from.y + (to.y - from.y) * share - height * arch(share) - drawing.height / 2);
      };
      if (away) fly(away, away === 'spoon' ? KING_HANDS : hook, hands, FLIGHT.height);
      if (comes) fly(comes, hands, hook, FLIGHT.height / 3);
    }

    // The night of the hall does not reach what hangs before the window. The moon in the lantern and the star shine.
    drawInDark(painter, darkness) {
      if (darkness <= 0 || !this.hasHook) return;
      nightOver(painter, darkness, drawingOf('hook', HOOK_ROWS), HOOK.x - 12, HOOK.y - 3);
      if (!this.isHanging) return;
      const { thing } = this.part;
      const drawing = thingDrawing(thing);
      const [x, y] = [HOOK.x + 0.5 - drawing.width / 2, HOOK.y + STRING];
      const shines = ['lantern', 'star', 'egg'].includes(thing);
      if (!shines) {
        nightOver(painter, darkness, drawing, x, y);
        return;
      }
      const center = { x: HOOK.x, y: y + drawing.height / 2 };
      const breath = wantsLessMotion.matches ? 0 : Math.sin(this.time * 1.4);
      [16, 12, 8].forEach((radius) => painter.faded(darkness * 0.1, () => {
        const reach = radius + breath;
        for (let row = -Math.floor(reach); row <= reach; row += 1) {
          const half = Math.sqrt(reach * reach - row * row);
          painter.rect(center.x - half, center.y + row, half * 2, 1, thing === 'lantern' ? P.blue[4] : P.gold[4]);
        }
      }));
      painter.stamp(drawing, x, y);
    }

    // A mouse comes out of its hole and looks up at the cheese.
    get standing() {
      if (!['cheese', 'tower'].includes(this.part.thing) || !this.isHanging || wantsLessMotion.matches || kingdom.game.state === 'night') return [];
      const share = shareIn(this.time, MOUSE);
      if (share < 0) return [];
      const way = Math.min(1, share / 0.25, (1 - share) / 0.2);
      const x = MOUSE.from + (MOUSE.to - MOUSE.from) * way;
      const isRunning = way < 1;
      const isBack = share > 0.5 && isRunning;
      const rows = isRunning ? (Math.floor(this.time / 0.1) % 2 ? MOUSE_RUNS[0] : MOUSE_RUNS[1]) : MOUSE_SITS;
      const name = `mouse-${isRunning ? rows === MOUSE_RUNS[0] : 'sits'}-${isBack}`;
      const seen = isBack ? rows.map((row) => [...row].reverse().join('')) : rows;
      return [{ y: MOUSE.y, draw: (painter, levels, { dim = 0 } = {}) => stampShaded(painter, drawingOf(name, seen), x - 6, MOUSE.y - rows.length - 1, dim) }];
    }
  }
  const MOUSE_RUNS = [['..SS.......', '.SssssSs...', 'kksssssssp.', '.sssssss.pp', '..p...p....'], ['..SS.......', '.SssssSs...', 'kksssssssp.', '.sssssss.pp', '...p.p.....']];
  const MOUSE_SITS = ['kSSS...', 'sskS...', '.sss...', '.Wsss..', 'pWsss..', '.WWsspp', '.pp.p..'];

  SwapLooks = { Scene, HOOK, LOOKS, cardOf, nightOver, thingDrawing, lookOf: (visit) => lookWith(visit, offeredBy(visit)) };
}
