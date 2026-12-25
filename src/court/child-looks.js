// How everybody in "The basket on the steps" looks, and what the girl does in the hall between her visits. See court/child.js.
// She has the blue scarf from the basket on in every age, so one knows her again. What she carries shows what the king has taught her.
//   cradle  sleeps in the basket       crawl  follows the boot of the guard, and comes back
//   small   draws on the floor with chalk, and plays with what she has got       girl  stands beside the throne and looks along
let ChildLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], W: '#ffffff', w: P.white[2], v: P.white[1], h: P.skin[3], H: P.skin[2], i: P.skin[4],
    d: P.roof[3], D: P.roof[2], t: P.leaf[2], T: P.leaf[1], u: P.leaf[3], // her hair and her dress
    b: P.blue[3], B: P.blue[2], c: P.blue[4],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], r: P.red[3], R: P.red[2], q: P.red[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2], a: P.plaster[1], o: P.orange[3], O: P.orange[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ her
  const FISH = ['..n...n', '.nNNnnn', 'nkNNNN.', '.nNNnnn', '..n...n'];
  const TOAD = ['.LL..LL.', '.kL..kL.', 'LlllllLl', 'lzzzzzzl', '.llllll.'];
  Object.assign(ITEMS, {
    childWoodenSword: held(11, 1, ['...nN', '...nN', '...nN', '...nN', '...nN', '...nN', '...nN', '...nN', '..mmmm', '...M.', '...M.'], GUEST_CHILD_HAND),
    childBook: held(10, 9, ['RRR.RRR', 'RFFrFFR', 'RFFrFFR', 'RFFrFFR', 'qqqqqqq'], GUEST_CHILD_HAND),
    childFish: held(11, 10, FISH, GUEST_CHILD_HAND),
    // at the last age
    childSword: held(11, 0, ['..W..', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', '.SWs.', 'yYYYg', '..m..', '..m..', '..y..']),
    childBag: held(11, 14, ['...MMM...', '..M...M..', 'nnnnnnnnN', 'nnnWRWnnN', 'nnnRRRnnN', 'nnnWRWnnN', 'NNNNNNNNm']),
    childWheel: held(11, 7, ['...S.S...', '.SSsssSS.', '.SsssssS.', 'SssskksssS'.slice(0, 9), '.sskkkss.', 'Sssskssss', '.SsssssS.', '.SSsssSS.', '...S.S...']),
    childRope: held(11, 9, ['.nnNn..', 'nN..Nn.', 'nN..nN.', 'nnNnnN.', '.NnNn..', '...nN..', '...N...', '..yy...', '.y..y..', '..yy...']),
    childGoose: held(11, 6, ['...WW...', '..WkWoo.', '..WWWO..', '...WW...', '...WW...', '..WWWWW.', '.WWWwWWW', 'WWWwwWWw', '.WWWWWw.', '...oo...']),
    childBasket: held(10, 9, ['...ddd.....', '..dhhhdcccc', '..hHhHhbbbb', 'NnNnNnNnNnN', 'nNnNnNnNnNm', '.nNnNnNnNm.', '.mmmmmmmmm.']),
    childLetter: held(11, 8, ['FFFFFFF', 'FkkFkkA', 'FFFFFFA', 'FkFkkFA', 'FFFFFFA', 'AAAAAAA']),
    childWoodFish: held(11, 13, FISH),
    childSpoon: held(11, 8, ['.WW.', 'WWWs', 'WWss', '.Ss.', '.s..', '.s..', '.s..', '.s..']),
  });
  HATS.childToad = (brush) => draw(brush, 2, -5, TOAD); // Norman likes to sit high up
  HATS.childFeather = (brush) => { draw(brush, -1, -5, ['.rr....', 'rRr....', '.rRr...', '..RR...']); brush(1, 1, 10, 1, P.red[2]); };
  HATS.childHelmet = (brush) => { brush(1, -1, 10, 4, P.stone[3]); brush(2, -2, 8, 1, P.stone[4]); brush(8, 0, 3, 3, P.stone[2]); brush(1, 3, 10, 1, P.gold[3]); draw(brush, 3, -5, ['.bbb', 'bBBb', '.BB.']); };
  HATS.childGlasses = (brush) => draw(brush, 1, 0, ['MMMMMMMMMM', '.gcyMgcyM.', '.gbyMgby..', '..gg..gg..']);
  HATS.childKerchief = (brush) => draw(brush, 0, -1, ['..WWWWWWW...', '.WWWWWWWWWw.', 'WWWWrWWWWWWw', 'WWWrrrWWWww.', 'WW..r.......']);
  HATS.childFlour = (brush) => draw(brush, 1, -1, ['..WWWWW...', '.WWwWWWWw.', 'wWW....wW.']);

  const scarfOf = (drop) => (brush) => {
    brush(2, 10 - drop, 8, 2, P.blue[3]);
    brush(2, 11 - drop, 8, 1, P.blue[2]);
    draw(brush, 1, 12 - drop, ['bB', 'bB', 'cc']);
  };
  const GIRL = { hair: 'roof', style: 'ponytail', top: 'leaf', skirt: true };
  // The small one: what she has got from the king, and Norman on her head.
  const smallLook = ({ item, hasToad }) => ({ ...GIRL, id: `child-small-${item || 'nothing'}${hasToad ? '-toad' : ''}`, build: 'child', front: scarfOf(0), ...(item && { item }), ...(hasToad && { hat: 'childToad' }) });
  // Nearly grown: her strongest side can be seen from far away.
  const SIDES = {
    brave: { top: 'stone', legs: 'brown', skirt: false, hat: 'childHelmet', item: 'childSword', front(brush) { draw(brush, 2, 12, ['.SSsss..', 'SSSssss.', 'SSyysss.', '.SSssx..', '.MMyMM..']); scarfOf(0)(brush); } },
    kind: { top: 'teal', skirt: true, apron: true, hat: 'childKerchief', item: 'childBag', front(brush) { scarfOf(0)(brush); draw(brush, 6, 14, ['L.L.', 'LlLl', 'lzzl']); } },
    clever: { top: 'orange', legs: 'brown', skirt: false, apron: true, apronColor: 'wood', hat: 'childGlasses', item: 'childWheel', front: scarfOf(0) },
    wild: { top: 'red', legs: 'black', skirt: false, hat: 'childFeather', item: 'childRope', front(brush) { [13, 15].forEach((y) => brush(2, y, 8, 1, P.white[3])); scarfOf(0)(brush); } },
  };
  const girlLook = (side) => ({ ...GIRL, ...SIDES[side], id: `child-girl-${side}` });

  // Thistle has flour everywhere, and grew up without the scarf: it stayed on the steps of the castle.
  const flourSpots = (brush) => [[3, 13], [7, 15], [5, 17]].forEach(([x, y]) => brush(x, y, 2, 1, P.white[3]));
  const THISTLE = { hair: 'roof', style: 'braids', top: 'purple', skirt: true, hat: 'childFlour', front: flourSpots };
  const thistleLook = (isGrown, hasGoose) => ({ ...THISTLE, id: `child-thistle-${isGrown ? 'grown' : 'small'}${hasGoose ? '-goose' : ''}`, ...(isGrown ? { apron: true, item: 'childSpoon' } : { build: 'child' }), ...(hasGoose && { item: 'childGoose' }) });

  // ---- the others
  const guardFront = (brush) => draw(brush, 3, 11, ['.SSSS.', 'SsyysS', 'SyyyyS', '.SyyS.', '..SS..']);
  const bartleLook = (item) => ({ id: `child-bartle-${item || 'nothing'}`, hair: 'brown', top: 'blue', legs: 'black', hat: 'helmet', front: guardFront, face(brush) { brush(3, 8, 7, 1, P.brown[2]); brush(2, 7, 2, 1, P.brown[2]); }, ...(item && { item }) });
  const clementLook = { id: 'child-clement', skin: 'tan', hair: 'roof', beard: 'roof', top: 'wood', legs: 'brown', hat: 'cap', capColor: 'brown', item: 'childWoodFish' };

  // ================================================================ on the throne. The same squares as the king has, see king.js.
  const SEATED = [
    '..................', '..................', '..................', '..................', '..................', '....g...g...g.....',
    '....gg.ggg.gg.....', '....YgggggggG.....', '....gBggRggBG.....', '...YYggggggggG....', '..ddYggggggggGG...', '..ddhhhkhhkhh.....', '.ddDhhhkhhkhh.....',
    '.dd.hhhhhhhhh.....', '.dD..hhhrrhH......', '.d..bbbbbbbb......', '....tbBBBBBbt.....', '...ttbbttttttT....', '..utttccttttttT...', '..hh.ttttttT.hh...', '.....TTTTTTT......',
    '....ttttttttT.....', '....tttttttttT....', '.....hh...hh......', '.....hh...hh......', '.....MM...MM......', '.....MMM..MMM.....', '..................', '..................', '..................', '..................', '..................',
  ];
  const SEATED_HEAD = 15; // rows
  const seated = new Map();
  const inPaper = (row) => row.replace(/[gYGBR]/g, (letter) => ({ g: 'W', Y: 'W' })[letter] ?? 'w');
  // isPaper: somebody has taken the crown of the king, and left him one of paper, see court/villains.js
  function seatedSprite(eyesClosed, side, isPaper) {
    const key = `${side}-${eyesClosed}-${isPaper}`;
    if (!seated.has(key)) {
      const [, dark, middle, light] = P[SIDES[side].top];
      const colors = { ...INK, t: middle, T: dark, u: light };
      const [head, body, finished] = [0, 1, 2].map(() => new PixelLayer(24, 40));
      const face = SEATED.slice(0, SEATED_HEAD).map((row) => (isPaper ? inPaper(row) : row)).map((row, y) => (eyesClosed && (y === 11 || y === 12) ? row.replaceAll('k', y === 11 ? 'h' : 'H') : row));
      body.map(SEATED.slice(SEATED_HEAD), colors, 3, 6 + SEATED_HEAD);
      head.map(face, colors, 3, 6);
      finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
      seated.set(key, splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body'));
    }
    return seated.get(key);
  }

  // The king stands beside his own throne and does not know where to put his hands. She has the crown.
  const standingKing = { id: 'child-king-stands', animal(layer) {
    [[19, 1], [26, 2]].forEach(([x, tone]) => { layer.rect(x, 46, 5, 4, P.brown[tone]); });
    layer.map(['......HHHHHH......', '....HHHHHHHHh.....'].map((row) => row.replaceAll('....HHHHHHHHh', '...HHHHHHHHHh')), kingColors(), 15, 20);
    layer.map(KING_ROWS.slice(5, 30), kingColors(), 15, 22);
  } };

  // ================================================================ in the hall
  const outlined = (rows) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  };
  const drawings = new Map();
  const drawingOf = (name, rows) => {
    if (!drawings.has(name)) drawings.set(name, outlined(rows));
    return drawings.get(name);
  };
  const flippedOf = (name, rows) => drawingOf(`${name}<`, rows.map((row) => [...row.padEnd(Math.max(...rows.map(({ length }) => length)), '.')].reverse().join('')));
  // Stands with its feet on y, its middle on x.
  const place = (painter, layer, x, y, dim) => stampShaded(painter, layer, Math.round(x - layer.width / 2), y - layer.height + 1, dim);

  const BASKET = ['NnNnNnNnNnNnNnNnNnNn', 'nnnnnnnnnnnnnnnnnnnm', 'MNnMNnMNnMNnMNnMNnMm', '.nMNnMNnMNnMNnMNnMm.', '.NnMNnMNnMNnMNnMNmm.', '..mmmmmmmmmmmmmmmm..'];
  const IN_BASKET = {
    asleep: ['....dddd............', '...dhhhhd...........', '..dhhhhhhd..cccc....', '..hhHHhHHhccbbbbcc..', '..hhhhhhhbbbbbbbbbb.', '..Ihhhhhbbbbbbbbbbb.'],
    breath: ['....dddd............', '...dhhhhd...cccc....', '..dhhhhhhdccbbbbcc..', '..hhHHhHHhbbbbbbbbb.', '..hhhhhhhbbbbbbbbbb.', '..Ihhhhhbbbbbbbbbbb.'],
    awake: ['....dddd.....hh.....', '...dhhhhd....hh.....', '..dhhhhhhd..cccc....', '..hhkhhkhhccbbbbcc..', '..hhhrrhhbbbbbbbbbb.', '..Ihhhhhbbbbbbbbbbb.'],
    wave: ['....dddd...hh.......', '...dhhhhd...hh......', '..dhhhhhhd..cccc....', '..hhkhhkhhccbbbbcc..', '..hhhrrhhbbbbbbbbbb.', '..Ihhhhhbbbbbbbbbbb.'],
  };
  const CRAWL = [
    ['..........dddd..', '.........dhhhhd.', '.........dhkhkh.', '..ttttttbbhhhhh.', '.Ttttttbbbhhhh..', '.Ttttttttbb.....', '.TttTttttTt.....', '.hT...TT..hT....', '.hh...hh..hh....'],
    ['..........dddd..', '.........dhhhhd.', '..tttttt.dhkhkh.', '.Ttttttbbbhhhhh.', '.Tttttttbbhhhh..', '.Ttttttttbb.....', '..TtttttTtt.....', '...Th.TT...Th...', '...hh..hh...hh..'],
  ];
  const SITS = {
    looks: ['...dddd......', '..dhhhhd.....', '..dhkhkh.....', '..hhhhhh.....', '...bbbbb.....', '..tttttth....', '.Tttttthh....', '.Ttttttt.....', '.TTtttthhh...', '..hhh..hhh...'],
    fish: ['...dddd......', '..dhhhhd.....', '..dhkhkh.....', '..hhhhhhn...n', '...bbbbnNNnnn', '..ttttnkNNNN.', '.TtttthnNNnnn', '.Ttttttthn..n', '.TTtttthhh...', '..hhh..hhh...'],
  };
  const DRAWS = [
    ['...dddddd.....', '..dddddddd....', 'ddddhhhhhd....', 'dddhhkhhkh....', 'dd.hhkhhkh....', '.d.hhhhhhh....', '....hhhhh.....', '..bbbbbbb.....', '.ctttttttt....', '..ttttttThh...', '..ttttttt.hh..', '.Ttttttttt.W..', '.TTttttttTT...', '..KKTTTKKK....'],
    ['..............', '...dddddd.....', '..dddddddd....', 'ddddhhhhhd....', 'dddhhkhhkh....', 'dd.hhkhhkh....', '.d.hhhhhhh....', '..bbbbbbb.....', '.ctttttttt....', '..ttttttT.....', '..ttttttthhh..', '.TttttttttthW.', '.TTttttttTT...', '..KKTTTKKK....'],
  ];
  const CHALK = ['y..y..y......r..r...', 'yyyyyyy.....rrrrrrr.', '.WkWkW......rrrrrrr.', '.WWWWW...o...rrrrr..', '..www.......wwrrr...', '.WWWWW.WWWWWWW.r....', '..W.W.....W.W.......'];

  const share = (time, every) => (time % every) / every;
  const STILL = 0; // for whoever wants less motion

  // Where she is, and what she does there. "time" runs all the time. Every way of moving is slow, the hall stays calm.
  const PLACES = { cradle: { x: 97, y: 107 }, small: { x: 90, y: 107 }, girl: { x: 91, y: 105 }, king: { x: 91, y: 106 } };
  const CRAWLS = { near: 98, far: 31, y: 110, waits: 7, goes: 10 }; // seconds; to the boot of the guard and back
  // Where a dragon sleeps beside the steps, the small one plays before the carpet. The grown girl stands behind him and is not afraid.
  const BEFORE_CARPET = { x: 50, y: 110 };
  const isTaken = () => ['egg-in-hall', 'dragon-in-hall'].some((fact) => kingdom.has(fact));
  const BESIDE_LETTERBOX = { x: 79, y: 105 }; // of the late postman, see court/souls-left.js
  function placeOf(age) {
    if (age === 'girl') return kingdom.has('soul-letterbox') ? BESIDE_LETTERBOX : PLACES.girl;
    const isAtCells = age === 'small' && kingdom.part('cells')?.hasListener; // she draws something for those behind the small door
    return isTaken() || isAtCells ? BEFORE_CARPET : PLACES[age];
  }

  function drawCradle(painter, time, dim) {
    const { x, y } = placeOf('cradle');
    const isAwake = time % 41 > 34;
    const name = isAwake ? (Math.floor(time / 0.35) % 2 ? 'wave' : 'awake') : share(time, 4.4) < 0.5 ? 'asleep' : 'breath';
    drawShadow(painter, x, y - 1, 11, 0.24);
    place(painter, drawingOf(`basket-${name}`, [...IN_BASKET[name], ...BASKET]), x, y, dim);
    place(painter, drawingOf('fish', FISH), x + 16, y + 1, dim);
  }

  function crawlAt(time) {
    const { far, waits, goes } = CRAWLS;
    const near = isTaken() ? BEFORE_CARPET.x + 12 : CRAWLS.near;
    const at = time % ((waits + goes) * 2);
    if (at < waits) return { x: near, does: 'fish' };
    if (at < waits + goes) return { x: near + (far - near) * ((at - waits) / goes), does: 'crawl', flipped: true };
    if (at < waits * 2 + goes) return { x: far, does: 'looks', flipped: true };
    return { x: far + (near - far) * ((at - waits * 2 - goes) / goes), does: 'crawl' };
  }

  function drawCrawling(painter, time, dim) {
    const { x, does, flipped } = crawlAt(time);
    const { y } = CRAWLS;
    const step = Math.floor(time / 0.22) % 2;
    const [name, rows] = does === 'crawl' ? [`crawl-${step}`, CRAWL[step]] : [`sits-${does}`, SITS[does]];
    drawShadow(painter, x, y - 1, 7, 0.24);
    place(painter, flipped ? flippedOf(name, rows) : drawingOf(name, rows), x, y, dim);
  }

  function drawPersonAt(painter, look, { x, y }, pose, motion, levels, light, flipped = false) {
    drawShadow(painter, x, y, 6);
    stampPerson(painter, personSprite(look, { ...STANDING, ...pose }, flipped, levels.bread), x, y, motion, light);
  }

  function drawSmall(painter, time, look, levels, light) {
    const { x, y } = placeOf('small');
    if (!drawings.has('chalk')) drawings.set('chalk', new PixelLayer(20, CHALK.length)).get('chalk').map(CHALK, INK, 0, 0); // flat on the floor, so without a line around it
    place(painter, drawings.get('chalk'), x + 18, y + 3, light.dim ?? 0);
    const at = time % 34;
    if (at < 19) {
      const isLooking = at % 6 > 4.4;
      drawShadow(painter, x, y - 1, 7, 0.24);
      place(painter, drawingOf(`draws-${isLooking ? 0 : 1}`, DRAWS[isLooking ? 0 : 1]), x + (isLooking ? 0 : Math.round(Math.sin(time * 5))), y, light.dim ?? 0);
      return;
    }
    const isPlaying = at > 23 && at < 30;
    const hop = isPlaying ? Math.abs(Math.sin(at * 4.2)) * 1.6 : 0;
    drawPersonAt(painter, look, { x, y }, { eyesClosed: time % 5.3 < 0.13, headTurned: at > 31, smiling: isPlaying }, { lift: look.item === 'childBook' ? 0 : hop, headDrop: look.item === 'childBook' && isPlaying ? 1 : 0 }, levels, light);
  }

  // She looks at whoever speaks, and sometimes up to the king.
  function drawGirl(painter, time, look, levels, light) {
    const at = time % 27;
    const breath = 0.35 * (0.5 - 0.5 * Math.cos((time / 4.1) * Math.PI * 2));
    const nod = at > 12 && at < 13 ? 1.2 * Math.abs(Math.sin((at - 12) * Math.PI * 2)) : 0;
    drawPersonAt(painter, look, placeOf('girl'), { eyesClosed: time % 6.1 < 0.13, headTurned: at > 21 && at < 23.4, smiling: at > 12 && at < 15 }, { headDrop: breath + nod }, levels, light);
  }

  // ================================================================ what is left of her in the hall
  const LEFT = {
    // the first sword, and the scarf around it
    'child-captain': ['......nN......', '......nN......', '......nN......', '......nN......', '......nN......', '......nN......', '......nN......', '......nN......', '...bbbbbbbb...', '..mmBBBBBBmm..', '.....bbM......', '....bb.M......', '....bB.M......', '....cc........', '..nnnnnnnnnn..', '.nNNNNNNNNNNm.', 'nNNNyyyyyyNNNm', 'mmmmmmmmmmmmmm'],
    // Norman, who has waited in enough rooms to be a doctor, too
    'child-doctor': ['....WWWWWW....', '....WWRRWW....', '....WRRRRW....', '...LLWRRWLL...', '..LkkLWWLkkL..', '..LkWLllLkWL..', '..llllllllll..', '.lkllllllllkl.', '.llkkkkkkkkll.', '.zlLLLLLLLLlz.', 'zllLLLLLLLLllz', 'zzl.zllllz.lzz', 'RRRRRRRRRRRRRR', 'yrrrrrrrrrrrry', 'qqqqqqqqqqqqqq'],
    // nobody knows what it does, but it does it well
    'child-builder': ['....rr..........', '...rrrr....cc...', '....yy....cccc..', '....yy.....cc...', '.gggggggggggggg.', '.gYyyyyyyyyyyyG.', '.gyWWWyyyySsSyG.', '.gWWkWWyySskkSG.', '.gWkkWWyyskkksG.', '.gWWWWWyySskkSG.', '.gyWWWyyyySsSyG.', '.gyyyyyyyyyyyyG.', '.gRyRyRyRyRyRyG.', '.GGGGGGGGGGGGGG.', '..nN........nN..', '..nN........nN..'],
    // the wheel of her first ship. There is a second one now.
    'child-sailor': ['......nn......', '......nn......', '.nn.nnnnnn.nn.', '..nnNNNNNNnn..', '..nNN.nn.NNn..', '.nNN..nn..NNn.', '.nN.nnyynn.Nn.', 'nnNnnyYYynnNnn', '.nN.nnyynn.Nn.', '.nNN..nn..NNm.', '..nNN.nn.NNm..', '..nnNNNNNNmm..', '.nn.mmmmmm.nn.', '......nN......', '......nN......', '.....nnNm.....', '...nnnNNNmm...'],
    // her letter, in the frame that was meant for a picture of the king
    'child-letter': ['gYYYYYYYYYYYYg', 'YFFFFFFFFFFFFG', 'YFkkkFkkFkkFFG', 'YFFFFFFFFFFFFG', 'YFkkFkkkkFkFFG', 'YFFFFFFFFFFFFG', 'YFkkkkFFFFFFFG', 'YFFFFFFnFFnFFG', 'YFFFFFnNNnnFFG', 'YFFFFFFnFFnFFG', 'gGGGGGGGGGGGGG', '....n....N....', '...n......N...', '..n........N..', '..n........N..'],
    // her chair. It has flour on it, and nobody may wipe it.
    'child-castle': ['.nn......nn...', '.nNnnnnnnNn...', '.nN.nNnN.Nn...', '.nNnnnnnnNn...', '.nN......Nn...', '.nNWWwWWwNn...', '.nnnnnnnnnnn..', '.NNNNNNNNNNN..', '.nN......nN...', '.nN.FFFF.nN...', '.nNFFFFFFnN...', '.nNFFppFFAN...', '.nNFFzzFFAN...', '.nN.AAAA.nN...'],
    // the best flour of the land
    'child-mill': ['....fmmf......', '...fFFFFf.....', '....fmmA......', '...FFFFFFA....', '..FFFFFFFFA...', '.FFFnnnnFFFA..', '.FFn....nFFA..', '.FNnNnNnNFFA..', '.FFnNnNnFFFA..', '.FFFFFFFFFFA..', '.FFFFFFFFFAA..', '..FFFFFFFAA...', '..AAAAAAAA....'],
  };
  INK.p = P.purple[3];
  INK.I = P.pink[3];
  const LEFT_AT = { get x() { return isTaken() ? 125 : 113; }, y: 111 }; // before the first guest, lower than his feet, and not on the nose of a dragon
  const leftBehind = new Map();
  function drawLeft(painter, fact, dim) {
    if (!leftBehind.has(fact)) leftBehind.set(fact, Keepsakes.kit.tintDecor(outlined(LEFT[fact])));
    drawShadow(painter, LEFT_AT.x, LEFT_AT.y - 1, 7, 0.22);
    place(painter, leftBehind.get(fact), LEFT_AT.x, LEFT_AT.y, dim);
  }
  Object.entries(LEFT).forEach(([fact, rows]) => {
    Keepsakes.cards[fact] = () => outlined(rows);
    KEEPSAKE_SPOTS[fact] = { get x() { return LEFT_AT.x; }, y: 98 };
  });

  ChildLooks = {
    small: smallLook, girl: girlLook, thistle: thistleLook, bartle: bartleLook, clement: clementLook, standingKing, seatedSprite, left: Object.keys(LEFT), leftAt: LEFT_AT, places: PLACES,
    // the baby has no face of its own on a list, so there she lies in her basket
    baby: { id: 'child-baby', animal(layer) { layer.map([...IN_BASKET.awake, ...BASKET], INK, 14, 38); } },
    // Everything that is hers in the hall. "age" is one of the four.
    draw(painter, age, time, { look, levels, light }) {
      const now = wantsLessMotion.matches ? STILL : time;
      if (age === 'cradle') drawCradle(painter, now, light.dim ?? 0);
      if (age === 'crawl') drawCrawling(painter, now, light.dim ?? 0);
      if (age === 'small') drawSmall(painter, now, look, levels, light);
      if (age === 'girl') drawGirl(painter, now, look, levels, light);
    },
    // for the order from back to front
    floorOf: (age) => (age === 'crawl' ? CRAWLS.y : placeOf(age).y),
    drawKing: (painter, time, levels, light) => drawPersonAt(painter, standingKing, PLACES.king, {}, { sink: 0.4 * (0.5 - 0.5 * Math.cos(time * 1.4)) }, levels, light),
    drawLeft,
    // For the test sheets: everything that is no person.
    get pictures() {
      const inBasket = Object.fromEntries(Object.entries(IN_BASKET).map(([name, rows]) => [`basket-${name}`, [...rows, ...BASKET]]));
      const frames = Object.fromEntries([...CRAWL.map((rows, i) => [`crawl-${i}`, rows]), ...DRAWS.map((rows, i) => [`draws-${i}`, rows])]);
      return Object.fromEntries(Object.entries({ ...inBasket, ...frames, ...SITS, chalk: CHALK, throne: SEATED, ...LEFT }).map(([name, rows]) => [name, outlined(rows)]));
    },
  };
}
