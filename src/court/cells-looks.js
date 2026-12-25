// How the people of the three cells look, and everything that is drawn for them: the small door in the steps of the throne, and the
// cut through the cells with straw, window, cat and whatever somebody has made of his place. The rules are in court/cells.js.
let CellLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], p: P.pink[3], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2], a: P.plaster[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], h: P.skin[3], H: P.skin[2], t: P.teal[3], T: P.teal[2], u: P.purple[3], U: P.purple[2], D: P.dirt[1], d: P.dirt[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ what they wear and hold
  Object.assign(HATS, {
    cellNightCap: (brush) => draw(brush, -2, -5, ['.......bbb....', '.....bbBBbb...', '....bbbbbbbb..', '.bbbbBbbbbbb..', 'WWbbbbbbbbbbb.', 'WW.wwwwwwwwwww']),
    cellFeather: (brush) => draw(brush, 0, -6, ['.........WW.', '........WWw.', '.......WWw..', '..uuuuuWw...', '.uuuuuuuUU..', 'UUUUUUUUUUUU']),
    cellThiefCap: (brush) => draw(brush, 0, -3, ['...jjjjjj...', '..jJJjjjjj..', '.jjjjjjjjjj.', '.KKKKKKKKKK.']),
    cellTwinCap: (brush) => draw(brush, 0, -3, ['....llll....', '..llLLllll..', '.llllllllll.', '.zzzzzzzzzzz']),
    cellHeadCloth: (brush) => draw(brush, 0, -2, ['..rrrrrrrr..', '.rrWrrrWrrr.', '.rrrrWrrrrrr', '.qqqqqqqqqq.', '.r........rr']),
    cellGreyWaves: (brush) => draw(brush, 0, -2, ['..SSSSSSSS..', '.SSsSSSsSSS.', '.Sss....ssS.']),
    cellShine: (brush) => draw(brush, 3, 0, ['WW..', 'W...']),
    cellLongBlack: (brush) => draw(brush, 0, -2, ['..jjjjjjjj..', '.jjJJjjjjjj.', '.jjj....jjjj', '.jj......jjj', '.........jjj', '.........jjj', '.........jj.']),
  });
  Object.assign(ITEMS, {
    cellSausages: held(2, 14, ['.oo..oo..oo.', 'oOOooOOooOOo', 'OOOkOOOkOOOk', '.OO..OO..OO.', '....k....k..']),
    cellHat: held(10, 15, ['..BBBB..', '.BbbBBB.', '.WWWWWW.', 'BBBBBBBB']),
    cellStrawHat: held(10, 15, ['..yyyy..', '.yYYyyy.', '.RRRRRR.', 'yyyyyyyy']),
    cellPot: held(9, 13, ['...n....', '.ssssss.', 'sSSssssx', 'k.ssss.k', '.sSsssx.', '.sssssx.', '..xxxx..']),
    cellSpoon: held(12, 7, ['.WW.', 'WSSW', 'WSSs', '.Ws.', '..s.', '..s.', '..s.', '..s.', '..s.', '..s.']),
    cellBucket: held(9, 13, ['..kkkk..', '.k....k.', 'nccccccm', 'nNNNNNNm', '.nNNNNm.', '.kkkkkk.', '.nNNNNm.', '..nNNm..']),
    cellBrushes: held(12, 6, ['r.b.', 'r.b.', 'n.n.', 'n.n.', 'n.n.', 'n.n.', '.NN.', '.NN.']),
    cellLantern: held(10, 13, ['..kk..', '.k..k.', 'kkkkkk', 'kYyyYk', 'kyYYyk', 'kYyyYk', 'kkkkkk']),
    cellSweep: held(11, 0, ['.jjjj.', 'jJjJjj', 'jjjjJj', '.jjjj.', ...Array(18).fill('..n...')]),
    cellApple: held(11, 14, ['..z..', '.rrr.', 'rrWrr', 'rrrrR', '.rRR.']),
    cellCake: held(8, 11, ['....r....', '...WWW...', '.WWWWWWW.', '.fFfFfFf.', '.rrrrrrr.', '.fFfFfFf.', 'sssssssss']),
    cellChair: held(9, 9, ['n.......', 'nNNN....', 'n..N....', 'nNNN....', 'n.......', 'nNNNNNNN', 'n......N', 'n......N', 'n......N']),
    cellMushrooms: held(8, 13, ['..RR..aa..', '.RWRRaaaa.', 'RRRWR.FF..', '..FF..FF..', 'nNnNnNnNnm', '.NnNnNnNm.', '..mmmmmm..']),
    cellWash: held(8, 11, ['..WWWbb...', '.WWwWbBbb.', 'WWWWWWbbrr', 'nNnNnNnNnm', 'nNnNnNnNnm', '.NnNnNnNm.', '..mmmmmm..']),
  });

  // ================================================================ the fourteen
  const smile = (brush) => { draw(brush, 5, 7, ['WWWW', '.WW.']); brush(10, 6, 1, 1, '#ffffff'); };
  const cream = (brush) => draw(brush, 5, 7, ['W..W', '.WW.']);
  const moustache = (brush) => draw(brush, 4, 7, ['SSSSS.', 'S...SS']);
  const thinMoustache = (brush) => draw(brush, 5, 7, ['KKKK', 'K..K']);
  const sootyMask = (brush) => { brush(2, 4, 9, 2, P.black[1]); brush(5, 5, 1, 1, '#ffffff'); brush(9, 5, 1, 1, '#ffffff'); };
  // Nobody can believe that she went through the window of the cat.
  const wideDress = (brush) => {
    brush(-2, 11, 16, 2, P.teal[3]);
    brush(-3, 13, 18, 4, P.teal[2]);
    brush(-4, 17, 20, 4, P.teal[2]);
    brush(-3, 21, 18, 2, P.teal[1]);
    brush(-4, 13, 3, 5, P.teal[3]); // the sleeves
    brush(13, 13, 3, 5, P.teal[1]);
    brush(-4, 18, 3, 2, P.skin[3]);
    brush(13, 18, 3, 2, P.skin[2]);
  };
  const ofRegular = (visit) => specials.requestOf({ id: specialId('regular', visit) })?.look ?? { hair: 'brown', top: 'brown' };
  const LOOKS = {
    jory: () => ofRegular('jory-leg'),
    balm: () => ofRegular('balm-cold'),
    glove: () => ofRegular('glove-glass'),
    magpie: () => ofRegular('magpie-lock'),
    sprout: () => ({ hair: 'brown', hat: 'cap', top: 'green', legs: 'brown' }),
    expert: () => ({ hair: 'black', top: 'black', legs: 'black', hat: 'cap', capColor: 'black' }),
    flynn: () => ({ hair: 'black', top: 'stone', legs: 'black', hat: 'cellThiefCap', face: sootyMask, front(brush) { draw(brush, 1, 11, ['jj.jj.jj.j', '..........', 'j.jj.jj.jj']); } }),
    lucian: () => ({ hair: 'gold', style: 'long', top: 'purple', legs: 'white', hat: 'cellFeather', face: smile, front(brush) { draw(brush, 3, 10, ['WWWWWW', '.WwWW.', '..WW..', '..gg..']); } }),
    amos: () => ({ build: 'old', hair: 'white', beard: 'white', top: 'wood', legs: 'stone', hat: 'cellNightCap' }),
    dot: () => ({ build: 'child', hair: 'orange', style: 'braids', top: 'pink', skirt: true, face: cream }),
    twins: () => ({ hair: 'red', top: 'leaf', legs: 'brown', hat: 'cellTwinCap', front(brush) { draw(brush, 3, 11, ['n....n', 'n....n', 'nnnnnn']); } }),
    percival: () => ({ hair: 'stone', top: 'blue', legs: 'white', hat: 'cellGreyWaves', face: moustache, item: 'cellHat', front(brush) { draw(brush, 3, 10, ['WWWWWW', '.WWWW.', '.g..g.', '.g..g.', '.g..g.']); } }),
    bertil: () => ({ hair: 'brown', style: 'bald', hat: 'cellShine', beard: 'brown', top: 'leaf', legs: 'dirt', item: 'cellStrawHat' }),
    maud: () => ({ build: 'round', hair: 'brown', top: 'teal', skirt: true, hat: 'cellHeadCloth', back: wideDress, front(brush) { draw(brush, 0, 12, ['..WWWWWWWW..', '.WWWWWWWWWW.', '.WwWWWWWWwW.', 'WWWWWWWWWWWW', 'WWWWWWWWWWWW', 'WwWWWWWWWWwW', 'WWWWWWWWWWWW', '.WWWWWWWWWw.', '.wWWWWWWWww.']); } }),
  };
  // Somebody else who comes because of them, and what is different when they come again.
  const OTHERS = {
    lunch: () => ({ hair: 'gold', style: 'bun', top: 'blue', skirt: true, item: 'cellPot', front(brush) { draw(brush, 3, 10, ['WWWWWW', '.WWWW.']); } }),
    true: () => ({ hair: 'black', hat: 'cellLongBlack', top: 'orange', legs: 'black', face: thinMoustache, item: 'cellSpoon' }),
  };
  const BACK_WITH = {
    jory: { item: null, top: 'white' }, balm: { item: 'cellBucket' }, sprout: { item: 'cellBrushes' }, expert: { item: 'cellLantern' }, flynn: { item: 'cellSweep', face: undefined }, amos: { item: 'cellApple' },
    dot: { item: 'cellCake', face: undefined }, bertil: { item: 'cellMushrooms' }, maud: { item: 'cellWash' },
  };
  const two = (left, right, apart) => ({ members: [{ look: left, x: -apart, y: 0 }, { look: right, x: apart, y: 0 }] });

  // The same object each time, so the drawings are made once.
  const known = new Map();
  function knownLook(name, make) {
    if (!known.has(name)) known.set(name, { ...make(), id: `cells-${name}` });
    return known.get(name);
  }
  const alone = (who, changes = {}) => { const { id, ...look } = LOOKS[who](); return { ...look, ...changes }; };

  // visit: caught (with the guard), back, lunch, true, cell (as he sits there, with free hands), or half for one of the two brothers
  function lookOf(who, visit) {
    if (OTHERS[visit]) return knownLook(visit, OTHERS[visit]);
    if (visit === 'caught') return knownLook(`${who}-caught`, () => caughtLook(who));
    if (visit === 'back') return knownLook(`${who}-back`, () => (who === 'twins' ? two(alone(who), alone(who, { item: 'cellChair', top: 'orange' }), 9) : alone(who, BACK_WITH[who])));
    if (who === 'twins' && visit !== 'half') return knownLook(who, () => two(alone(who), alone(who), 7));
    const hands = { percival: 'cellHat' }[who] ?? null; // he does not lay it down
    return knownLook(visit === 'half' ? `${who}-half` : who, () => alone(who, { item: hands }));
  }

  // The hands of the caught one are tied. The rope of the guard is in the kitchen, so he has taken sausages. Three of them have done
  // nothing, and two of these hold their hats, because one has to see their hands and their heads.
  function caughtLook(who) {
    const guard = { ...guardLookFor(2), id: undefined };
    const tied = { ...(['percival', 'bertil'].includes(who) ? {} : { item: 'cellSausages' }) };
    const members = [{ look: guard, x: 11, y: 0 }, { look: alone(who, tied), x: -9, y: 0 }];
    if (who === 'twins') members.push({ look: alone(who, tied), x: -17, y: 1 });
    return { members };
  }

  // ================================================================ the door in the steps
  const DOOR = { x: 61, y: 82, width: 10, height: 13 }; // room squares: in the two lower steps, right of the carpet
  function buildDoor() {
    const layer = new PixelLayer(DOOR.width, DOOR.height);
    layer.map([
      '..kkkkkk..',
      '.kmNNNNMk.',
      'kmkkkkkkMk',
      'kNk....kMk',
      'kNk....kMk',
      'kNk....kMk',
      'kNkkkkkkMk',
      'kNmNNmNNMk',
      'kNmNNmNyMk',
      'kNmNNmNNMk',
      'ksssssssxk',
      'kNmNNmNNMk',
      'kkkkkkkkkk',
    ], INK, 0, 0);
    return layer;
  }
  const HOLE = { x: 3, y: 3, width: 4, height: 3 }; // of the door, behind the bars

  // ================================================================ the cells, as if somebody had cut the castle through
  const CELL = { width: 46, height: 47, wall: 4, top: 10, floor: 7 };
  const PICTURE = { width: 3 * CELL.width + 4 * CELL.wall, height: CELL.top + CELL.height + CELL.floor };
  const leftOf = (place) => CELL.wall + place * (CELL.width + CELL.wall);
  const FLOOR = CELL.top + CELL.height; // the first row under the feet
  const WINDOW = { x: 29, y: 6, width: 11, height: 10 }; // in a cell

  function buildHouse() {
    const layer = new PixelLayer(PICTURE.width, PICTURE.height);
    const { width, height } = PICTURE;
    // the earth under the castle, with stones, a bone and a root
    layer.rect(0, 0, width, height, P.dirt[1]);
    for (let y = FLOOR; y < height; y += 1) for (let x = 0; x < width; x += 1) { const luck = noiseAt(x >> 1, y, 3); if (luck > 0.82) layer.dot(x, y, P.dirt[luck > 0.93 ? 3 : 2]); }
    layer.map(['W....W', 'WWWWWW', 'W....W'], INK, 61, FLOOR + 3);
    layer.map(['.ss.', 'sSss', 'ssxx'], INK, 18, FLOOR + 3);
    layer.map(['.sss.', 'sSssx', '.xxx.'], INK, 128, FLOOR + 3);
    // the steps of the throne above, with their carpet
    layer.rect(0, 0, width, CELL.top, P.stone[1]);
    layer.rect(0, 0, width, 1, P.gold[4]);
    layer.rect(0, 1, width, 3, P.gold[2]);
    layer.rect(0, 4, width, 1, P.gold[0]);
    layer.rect(56, 0, 42, 1, P.red[3]);
    layer.rect(56, 1, 42, 3, P.red[2]);
    layer.rect(56, 4, 42, 1, P.red[0]);
    for (let x = 6; x < width; x += 12) if (x < 52 || x > 100) { layer.rect(x, 2, 2, 1, P.red[3]); }
    for (let x = 0; x < width; x += 9) { layer.rect(x, 5, 8, 4, P.stone[2]); layer.rect(x, 5, 8, 1, P.stone[3]); }
    layer.rect(0, 9, width, 1, OUTLINE);
    for (let place = 0; place < 3; place += 1) buildCell(layer, leftOf(place), place);
    for (let wall = 0; wall < 4; wall += 1) buildWall(layer, wall * (CELL.width + CELL.wall));
    return layer;
  }

  function buildWall(layer, left) {
    layer.rect(left, CELL.top, CELL.wall, CELL.height, P.stone[3]);
    layer.rect(left, CELL.top, 1, CELL.height, OUTLINE);
    layer.rect(left + CELL.wall - 1, CELL.top, 1, CELL.height, OUTLINE);
    for (let y = CELL.top + 5; y < FLOOR; y += 6) layer.rect(left + 1, y, CELL.wall - 2, 1, P.stone[1]);
  }

  // Large old stones, darker towards the corners, and a floor of slabs.
  function buildCell(layer, left, place) {
    const { width, height, top } = CELL;
    const tints = [P.stone[1], P.stone[2], '#5f5480'];
    layer.rect(left, top, width, height, P.stone[0]);
    for (let row = 0; row * 6 < height; row += 1) {
      for (let x = -5 * (row % 2) - 1; x < width; x += 11) {
        const [from, to] = [Math.max(0, x), Math.min(width, x + 10)];
        const y = top + row * 6;
        const tall = Math.min(5, FLOOR - y);
        const luck = noiseAt(row, x + place * 50, 7);
        if (to <= from || tall <= 0) continue;
        layer.rect(left + from, y, to - from, tall, tints[luck > 0.75 ? 1 : luck > 0.4 ? 2 : 0]);
        layer.rect(left + from, y, to - from, 1, luck > 0.6 ? P.stone[3] : P.stone[2]);
        if (luck < 0.2) layer.rect(left + from + 2, y + 3, 3, 1, P.green[2]); // moss
      }
    }
    layer.rect(left, top, width, 2, P.stone[0]);
    layer.rect(left, FLOOR - 6, width, 6, P.warm[1]);
    layer.rect(left, FLOOR - 6, width, 1, P.warm[2]);
    for (let x = 4; x < width; x += 13) layer.rect(left + x, FLOOR - 5, 1, 5, P.warm[0]);
    layer.rect(left, FLOOR, width, 1, OUTLINE);
  }

  // ---- things
  const ROWS = {
    straw: ['.....y....y.....y...', '..yyYyyYyyyyYyyyyy..', '.yYyyyyYyyyyyyYyyyy.', 'yyyyYyyyyyyYyyyyyYyy', 'gygyyygyyyyygyygyygy'],
    blanket: ['uuuuuuuuuuuu', 'uUuuUuuUuuUu', 'UUUUUUUUUUUU'],
    bowl: ['WssssW', '.sssx.'],
    door: ['..nnnnnnnn..', '.nNNmNNmNNn.', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nsssssssssxn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nNNNmNNmNYNn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nsssssssssxn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn', 'nNNNmNNmNNNn'],
    window: ['FFFFFFFFFFFFF', 'FccccFcccccWF', 'FcWWcFcccccyF', 'FccccFccccccF', 'FcccrFrcccccF', 'FllllFllzllLF', 'FlrllFlllylLF', 'FLllzFllllllF', 'FFFFFFFFFFFFF'],
    picture: ['gggggggggggggg', 'gbbbbbjjjbbbbg', 'gbbbbjjjjjbbbg', 'gbbbbhhhhjbbbg', 'gbbbbhkhkjbbbg', 'gbbbbhhhhbbbbg', 'gbbbbbRRbbbbbg', 'gbbbrrrrrrbbbg', 'gbbrrrrrrrrbbg', 'gggggggggggggg'],
    hole: ['...KKKKKK...', '.KKKkkkkKKK.', 'KKkkkkkkkkKK', 'KkkkkkkkkkkK', 'KKkkkkkkkkKK', '.KKkkkkkkKK.', '...KKKKKK...'],
    potatoes: ['...nN...', '.nNnNnN.', 'nNnNNnNN', 'NNmNNmNm'],
    chess: ['.k...W..', 'kkk.WWW.', 'WkWkWkWk', 'NNNNNNNN', '.N....N.', '.N....N.'],
    lamp: ['..kk..', '.k..k.', 'kkkkkk', 'kYyyYk', 'kyWWyk', 'kYyyYk', 'kkkkkk'],
    bowls: ['WssssW.WssssW', '.sssx...sssx.'],
    paper: ['FFFFFF', 'FkkkfF', 'FFkkkF', 'FkkfFF', 'FFFrrF', 'FFFrRF'],
    mushroom: ['...RRRR...', '.RRWRRRWR.', 'RRRRRWRRRR', 'RWRRRRRRWR', '...FFfF...', '...FFfF...', '...FFfF...'],
    notes: ['...kkk....k', '...k.k....k', '..kk.k..kkk', '..kkkk..kk.', '...kk......'],
    cup: ['WWWWW.', 'WrrWWW', 'WrrW.W', '.WWWW.', 'wwwwww'],
    socks: ['kkkkkkkkkkk', '.RR....RR..', '.WW....WW..', '.RR....RR..', '.RRR...RRR.'],
    green: ['..n..', '..s..', '.sLs.', 'sLlls', 'slllz', '.zzz.'],
    golden: ['..n..', '..s..', '.sYs.', 'sYyys', 'syyyg', '.ggg.'],
    bed: ['..yyYyyYyyyyYyy.', 'yYyyyyYyyyyyyYyy', 'gyyygyyyyygyygyg'],
    // what each of them has made of the place by himself
    crutch: ['nnnnn', '..N..', '..N..', '.NNN.', ...Array(14).fill('..N..')],
    shelf: ['..n..n...n.', '.sYssRs.sLs', '.sysrRr.sls', 'NNNNNNNNNNN', '.m.......m.'],
    frogs: ['..W.W......', '.llllW.....', 'lzllll.W.W.', '.l..l.lllll', '.....lzlll.', '......l..l.'],
    fish: ['..k......', '..k......', '.SSs.....', 'SkSSs..s.', 'SSSSSsss.', '.SSss..s.'],
    curtains: ['pppppppppppppppppp', 'pPpP..........PpPp', 'pPp............pPp', 'pPp............pPp', 'pPp............pPp', 'yyp............pyy', 'pPp............pPp', 'pPpP..........PpPp', 'pPpP..........PpPp', 'pPpP..........PpPp'],
    nest: ['..y..S...', '.nYnySyn.', 'nNnNnNnNn', '.mNmNmNm.'],
    sand: ['....a....', '..aAaA...', '.aAaaAaa.', 'aaAaAaaAa'],
    mirror: ['..yyyy..', '.yccWcy.', 'yccWcccy', 'ycWccccy', 'yWccccWy', 'ycccccWy', '.yccccy.', '..yyyy..', '...yy...'],
    slippers: ['.bB..bB..', 'bbBBbbBB.'],
    scribbles: ['.y.y.y......', '.yyyyy......', 'WW...WW.....', 'WWk.kWW.p.p.', '..W.W...ppp.', '..RRR...pkp.', '.R.R.R..ppp.', '..R.R...p.p.'],
    chalkLine: Array(18).fill('W').map((sign, i) => (i % 4 === 3 ? '.' : sign)),
    books: ['.....Y..', '.....W..', '.rrrrWr.', 'yrrrrry.', 'BBBBBBBB', 'yBBBBBBy', 'zzzzzzz.'],
    toadstools: ['.RR......', 'RWRR..aa.', '..F..aaaa', '..F...F..', '..F...F..'],
    washing: ['kkkkkkkkkkkkkkkkkkkkkkkkkkk', '.WWWWW...rrrr....bbbbb.....', 'WWWWWWW..rRrr...bbbbbbb.WW.', 'WWWWWWW..r..r...bbbbbbb.WW.', '..WWW....r..r.....bbb...WWw', '..WWW....r..r.....bbb......', '..www.............BBB......'],
    folded: ['.uuuuuuu.', 'uUuuUuuUu', 'UUUUUUUUU'],
  };
  // name -> where it stands in a cell. Things on the wall are measured from the top, the others stand on the floor
  const SPOTS = {
    window: { x: 9, y: 9 }, door: { x: 15, up: 5 }, picture: { x: 8, y: 9 }, notes: { x: 9, y: 11 }, paper: { x: 12, y: 13 }, socks: { x: 7, y: 13 },
    potatoes: { x: 35, up: 2 }, chess: { x: 35, up: 2 }, lamp: { x: 38, up: 1 }, bowls: { x: 31, up: 0 }, mushroom: { x: 35, up: 4 }, cup: { x: 38, up: 1 }, green: { x: 39, up: 1 }, golden: { x: 39, up: 1 }, bed: { x: 29, up: 3 },
    crutch: { x: 41, up: 1 }, shelf: { x: 16, y: 12 }, frogs: { x: 17, y: 21 }, fish: { x: 21, y: 5 }, curtains: { x: 26, y: 5 }, nest: { x: 30, y: 13 }, sand: { x: 1, up: 0 }, mirror: { x: 15, y: 10 }, slippers: { x: 22, up: 0 },
    scribbles: { x: 7, y: 11 }, chalkLine: { x: 23, up: 7 }, books: { x: 36, up: 1 }, toadstools: { x: 38, up: 0 }, washing: { x: 1, y: 17 }, folded: { x: 5, up: 4 },
  };
  const made = new Map();
  function picture(name) {
    if (!made.has(name)) {
      const rows = ROWS[name];
      const layer = new PixelLayer(Math.max(...rows.map(({ length }) => length)), rows.length);
      layer.map(rows, INK, 0, 0);
      made.set(name, layer);
    }
    return made.get(name);
  }

  // ---- the cat. She is grey, and she knows more than she says
  const CAT = {
    lies: ['...........k.k..', '...........xxx..', '..xxxxxxxx.xYxY.', '.xxXxxXxxxxxxpx.', 'xxxXxxXxxxxxxx..', 'x.xxxxxxxxxxWWx.'],
    blinks: ['...........k.k..', '...........xxx..', '..xxxxxxxx.xxxx.', '.xxXxxXxxxxxxpx.', 'xxxXxxXxxxxxxx..', 'x.xxxxxxxxxxWWx.'],
    turned: ['..k..k..', '..xxxx..', '.xxXXxx.', '..xxxx..', '.xxXXxx.', 'xxxxxxxx', 'xxXXXXxx', 'xxxxxxxx', '.xxxxxx.', 'xx......', '.xxx....'],
    sleeps: ['..xxxxxx..', '.xxXxxXxk.', 'xxxxxxxxxx', 'xxWxxxxxxx', '.xxxxxxxx.'],
  };
  const cats = new Map();
  function catPicture(pose) {
    if (!cats.has(pose)) {
      const rows = CAT[pose];
      const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
      layer.outlined((part) => part.map(rows, INK, 1, 1));
      cats.set(pose, layer);
    }
    return cats.get(pose);
  }

  let house = null;
  let door = null;
  CellLooks = {
    lookOf, CELL, PICTURE, FLOOR, WINDOW, DOOR, HOLE, SPOTS, leftOf, picture, catPicture,
    get house() { return (house ??= buildHouse()); },
    get doorPicture() { return (door ??= buildDoor()); },
    door: { x: DOOR.x + DOOR.width / 2, y: DOOR.y + 4 }, // where bread flies to in the evening
  };
}
