// Long stories with several people. Every one begins with a chapter of SAGA_OPENERS, which has its place in the round of
// visitors, and goes on for days: a no leads somewhere as well, and some stories have two endings.
// The fields are the same as in stories.js and stories-more.js. "needs": the opener waits for this fact.
// Some chapters leave something in the throne room or outside the windows, those are the facts that end with -in-hall,
// -in-sky, -on-hill and the three beans.
// ---- the people of these stories, with their hats and things. Everything is drawn facing right.
{
  const P = PALETTE;

  // No hat is much higher than those in people-more.js.
  Object.assign(HATS, {
    sagaCurlers(brush) {
      [[-1, 0], [3, -3], [7, -2]].forEach(([x, y]) => {
        brush(x, y, 4, 3, P.rose[3]);
        brush(x, y, 4, 1, P.rose[4]);
        brush(x + 3, y, 1, 3, P.rose[2]);
      });
      brush(-2, 4, 3, 3, P.rose[3]);
      brush(-2, 4, 3, 1, P.rose[4]);
    },
    sagaMortarboard(brush) {
      brush(1, 0, 10, 2, P.black[1]);
      brush(-3, -3, 18, 3, P.black[1]);
      brush(-3, -3, 16, 1, P.black[3]);
      brush(5, -4, 2, 1, P.gold[3]);
      brush(-3, -2, 1, 6, P.gold[2]);
      brush(-4, 3, 3, 3, P.gold[3]);
    },
    sagaPompom(brush) {
      brush(1, -2, 10, 3, P.teal[2]);
      brush(2, -2, 5, 1, P.teal[3]);
      brush(0, 1, 12, 2, P.white[3]);
      brush(8, 1, 4, 2, P.white[2]);
      brush(4, -5, 4, 3, P.white[4]);
      brush(7, -4, 1, 2, P.white[2]);
      brush(0, 3, 3, 4, P.teal[2]);
      brush(0, 7, 1, 3, P.white[3]);
    },
    // Something golden looks out at the top.
    sagaDeepHat(brush) {
      brush(8, -5, 1, 2, P.gold[4]);
      brush(5, -5, 1, 2, P.gold[3]);
      brush(1, -3, 10, 5, P.wood[1]);
      brush(1, -3, 4, 4, P.wood[2]);
      brush(1, 0, 10, 1, P.black[1]);
      brush(-3, 1, 18, 2, P.wood[1]);
      brush(-3, 1, 9, 1, P.wood[2]);
    },
    sagaBigCrown(brush) {
      brush(1, -4, 10, 4, P.red[2]);
      brush(2, -4, 3, 2, P.red[3]);
      brush(-1, -1, 14, 3, P.gold[3]);
      brush(-1, -1, 6, 1, P.gold[4]);
      brush(8, 0, 5, 2, P.gold[2]);
      [[-1, 2], [5, 2], [11, 2]].forEach(([x, width]) => brush(x, -5, width, 4, P.gold[3]));
      brush(5, -7, 2, 2, P.gold[4]);
      [[2, P.blue[3]], [6, P.red[3]], [10, P.green[3]]].forEach(([x, stone]) => brush(x, 0, 1, 1, stone));
    },
    // Whoever lives with a very loud father needs them.
    sagaEarmuffs(brush) {
      brush(3, -2, 7, 2, P.gold[3]);
      [3, 6, 9].forEach((x) => brush(x, -4, 1, 2, P.gold[4]));
      brush(1, -1, 1, 4, P.stone[2]);
      brush(-2, 4, 5, 3, P.pink[3]);
      brush(-1, 3, 3, 5, P.pink[3]);
      brush(-1, 4, 2, 1, P.pink[4]);
      brush(2, 6, 1, 1, P.pink[2]);
      brush(0, 7, 2, 1, P.pink[2]);
    },
    sagaGardenHat(brush) {
      brush(-4, 2, 20, 2, P.gold[3]);
      brush(-4, 3, 20, 1, P.gold[2]);
      brush(1, -2, 10, 4, P.gold[3]);
      brush(2, -2, 4, 1, P.gold[4]);
      brush(1, 1, 10, 1, P.leaf[2]);
      [[0, -1, P.red], [4, -3, P.purple], [8, -1, P.rose]].forEach(([x, y, petals]) => {
        brush(x, y, 3, 3, petals[3]);
        brush(x + 1, y + 1, 1, 1, P.gold[4]);
      });
    },
    sagaMothHat(brush) {
      brush(-2, 1, 16, 2, P.stone[1]);
      brush(-2, 1, 7, 1, P.stone[2]);
      brush(2, -4, 8, 5, P.stone[1]);
      brush(2, -4, 3, 4, P.stone[2]);
      [[-4, -3], [9, -6], [6, -1]].forEach(([x, y]) => {
        brush(x, y, 2, 2, P.plaster[4]);
        brush(x + 3, y, 2, 2, P.plaster[3]);
        brush(x + 1, y + 1, 3, 1, P.plaster[2]);
        brush(x + 2, y, 1, 3, P.wood[1]);
      });
    },
    sagaCloudHair(brush) {
      [[-3, 1, 6], [-1, -3, 6], [4, -5, 6], [8, -2, 5], [-3, 5, 4]].forEach(([x, y, size]) => {
        brush(x, y + 1, size, size - 2, P.white[3]);
        brush(x + 1, y, size - 2, size, P.white[3]);
        brush(x + 1, y + 1, 2, 1, P.white[4]);
      });
      brush(-2, 8, 3, 1, P.blue[4]);
      brush(9, 1, 3, 1, P.blue[4]);
      brush(0, 0, 3, 1, P.blue[4]);
    },
  });

  // A line that leans away from the body, for poles and strings.
  const lean = (layer, x, y, side, from, to, color) => layer.line(x + from[0] * side, y + from[1], x + to[0] * side, y + to[1], color);

  const tones = (ramp) => ({ 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] });
  const CROWN_ROWS = ['g...g...g', 'G..gGg..g', 'Gg.gGg.gg', 'GGgGGggyy', 'GGggggyyy', 'GrGgbgyry', 'yyyyyyyyq'];
  Object.assign(ITEMS, {
    // The egg, its dragon and the cat look the same in keepsakes.js.
    sagaEgg(layer, x, y, side) {
      const rows = ['....344....', '...34443...', '..3444433..', '..344TT33..', '.3444tT333.', '.34433333T.', '3TT3333333t', '3tT33333332', '33333Tt3322', '33333tT3222', '.333333222.', '..3322222..', '...22222...'];
      layer.map(rows, { ...tones(P.plaster), t: P.teal[2], T: P.teal[3] }, side > 0 ? x - 1 : x - 9, y - 8);
    },
    sagaHatchling(layer, x, y, side) {
      const rows = [
        '...h..h....', '..hh.hh....', '..Gggggg...', '.GgggWXgg..', 'vggggXXggng', '.ggggggggng', 'vngggggbbb.', 'V.vggnbbb..', 'VvV4g.nb.4.', '4V44g44n44.', '34444T33333', '3TT33333332', '3t3333T3322', '.33333t322.', '..3322222..', '...22222...',
      ];
      const colors = { ...tones(P.plaster), t: P.teal[2], T: P.teal[3], h: P.plaster[4], G: P.green[4], g: P.green[3], n: P.green[2], b: P.plaster[4], v: P.orange[3], V: P.orange[2], W: '#ffffff', X: OUTLINE };
      layer.map(rows, colors, side > 0 ? x - 1 : x - 9, y - 11, side < 0);
    },
    sagaCrown: thing(CROWN_ROWS, -1, 5),
    sagaWoodCrown: thing(['t...t...u', 't..tTt..u', 'Tt.tTt.uu', 'TTtTTttuu', 'TTttttuuu', 'TrTtbtuyu', 'uuuuuuuUU'], -1, 5),
    sagaYardstick: thing(['.pP', '.pE', '.pP', 'EpP', '.pE', '.pP', '.pP', '.pE', '.pP', '.pP', '.pE', '.pP', 'EpP', '.pE', '.pP', '.pP', '.pE', '.pP', '.pP', '.pE', '.pP', '.pP'].map((row) => row.replace('Ep', 'pp')), 0, 13),
    sagaMagnifier: thing(['...ssss...', '..sWWBBs..', '.sWWBBBBs.', '.sWBBBBBs.', '.sBBBBBbs.', '.sBBBBbbs.', '..sBBbbs..', '..Dssss...', '.tT.......', 'tTu.......', 'tu........'], -1, 9),
    sagaDuster: thing(['...hHh...', '.hHHhhj..', 'hHHhhhhj.', '.HhhhhjjJ', 'hhhhhjjj.', '.jhjhjj..', '...jt....', '...tu....', '..tu.....', '..tu.....', '.tu......'].map((row) => row.replace('J', 'j')), 0, 9),
    sagaMegaphone: thing(['.........G', '.......GGg', '.....GGggg', '..GGGggggy', 'rGgggggyyy', 'rggggyyyyy', '..yyyyyyyq', '.....yyyyq', '.......yyq', '.........q'], 0, 5),
    sagaSnail: thing(['.....p.p.', '.....p.p.', '.qooqppp.', 'qoOOopEp.', 'oOqqoppp.', 'oqoqopp..', 'qooqpppp.', 'pppppppP.'], -1, 5),
    sagaTray(layer, x, y, side) {
      const rows = [
        '..p.......p.', '..pp.....pp.', '..pip444pip.', '..3344444333', '..333mEmmEm2', '..333mBmmBm2', '..5333mmkm2.', '.543ggggg2..', '.5443G333...', '544433333...', '54443333mm..', 'm543332mm33.',
        'RrrrrrrrrrRR', 'yRRRRRRRRRRy', 'SSSSSSSSSSSs', '.ssssssssss.',
      ];
      const colors = {
        ...tones(P.plaster), 5: P.plaster[2], p: P.brown[1], i: P.pink[2], m: P.brown[2], k: P.brown[0], E: P.blue[4], B: P.blue[3], g: P.red[3], G: P.gold[4], r: P.red[3], R: P.red[2], y: P.gold[3], S: P.stone[4], s: P.stone[3],
      };
      layer.map(rows, colors, side > 0 ? x : x - 11, y - 14, side < 0);
    },
    sagaMouseTray: thing(['......d.d..', 'ppppp.dSd..', 'pPPPp.SESh.', 'ppppp.SSS..', 'pPPpp.SWS.d', 'ppRpp.SWSd.', 'SSSSSSSSSSs', '.sssssssss.'], -1, 6),
    sagaNeedle: thing(['.SSs....', 'SrrrR...', 'Sr.sRr..', 'SSss.rr.', '.Ss...r.', '.Ss..rr.', '.Ss.rr..', '.Ss.r...', '.Ss.rr..', '.Ss..rr.', '.Ss...r.', '.Ss.....', '.Ss.....', '.Ss.....', '.Ss.....', '.Ss.....', '.S......', '.S......'], 0, 12),
    sagaBean: thing(['.LLL...', 'LNNnl..', 'Lnnnnl.', '.llnnnl', '...nnnl', '..lnnl.', 'ppppp..', '.PPPPP.'], -1, 6),
    sagaWateringCan: thing(['...cc.......', '..c..c....bb', '.BbbbbbB.bb.', '.Bbbbbbbbbc.', '.Bbbbbbcbc..', '.Bbbbbbcc...', '.Bbbbbbc....', '.ccccccc....'], -1, 3),
    sagaLanternPole(layer, x, y, side) {
      lean(layer, x, y, side, [0, 8], [2, -14], P.wood[4]);
      lean(layer, x, y, side, [1, 8], [3, -14], P.wood[2]);
      thing(['tttttt...', '.....t...', '...DDDDD.', '...dGGGd.', '...dGOGd.', '...dOqOd.', '...dGOGd.', '...DDDDD.'], 2, 16)(layer, x, y, side);
    },
    sagaTinyLantern: thing(['.DD.', 'D..D', 'DDDD', 'dGOd', 'dOGd', 'DDDD'], 0, 1),
    sagaToyBalloon(layer, x, y, side) {
      lean(layer, x, y, side, [0, 1], [5, -9], P.white[3]);
      thing(['..rrrr..', '.rOOrrR.', 'rOOrrrRR', 'rOrrrrRR', 'rrrrrrRR', 'rrrrrRRR', '.rrrRRR.', '..RRRR..', '...RR...'], 2, 18)(layer, x, y, side);
    },
    sagaNet(layer, x, y, side) {
      lean(layer, x, y, side, [0, 5], [6, -11], P.wood[4]);
      thing(['..tttttt.', '.tW.W.W.t', '.t.W.W.Wt', '..tttttt.', '..W.W.W..', '..WW.WW..', '...W.W...'], 3, 17)(layer, x, y, side);
    },
    sagaMoth: thing(['pp.....pp', 'pPp...pPp', 'prPpupPrp', '.pPpuPPp.', '..ppuPP..', '..Pp.PP..', '....p....', '...pp....'], 0, 7),
    sagaCup: thing(['BBBBBBB..', 'bWWWWWb..', 'bbbbbbbbb', 'bbWWbbb.b', 'bbWWbbb.b', 'bbbbbbbbb', '.ccccc...'], 0, 4),
  });

  const glasses = (brush) => FACES.glasses(brush, {});

  // The king's grandfather: no feet, a crown that never sat straight, and the ladle.
  const GHOST_ROWS = [
    '.....g..g..g........', '.....gGgGgGg........', '.....GGgGgyy........', '....SSSSSWWWW.......', '...SSSSSWWWWWW......', '...SSSSWWWWWWW......', '...SSSWWEWWEWW......', '...SSSWWEWWEWW......',
    '...SSSWWWWWWWS......', '...SSSSSSSSSSS......', '....SSSSSSSSS.......', '...vvwSSSSSwvv......', '..vwwvSSSSSvwwvv....', '.vwwwvwSSSwvwwwwvv..', '.vwwwwvSSSvwwwwwwww.', '.vwwwwvwSwvwwwwvvvww.',
    '.vwwwwwvSvwwwvv.....', '.vwwwwwwvwwwwv......', '.vwwwwwwwwwwwv......', '.vvwwwwwwwwwwv......',
  ];
  const GHOST_HEMS = {
    stand: ['.vvwwwwwwwwwwv......', 'vvvwwwwwwwwwv.......', 'vvwwwwvwwwwwv.......', 'vvwwwvvwwwwvv.......', 'vvwwv..vwwvv........', '.vvv...vvvv.........', '..v.....vv..........'],
    stride: ['.vvwwwwwwwwwwv......', 'vvvwwwwwwwwwvv......', 'vvwwwwwwvwwwwv......', 'vvwwwwwvvwwwwv......', '.vvwwvv..vwwvv......', '..vvvv...vvvv.......', '...vv.....vv........'],
  };
  const ghost = (layer, pose) => {
    // The same pale blue as in keepsakes.js, where he drifts through the hall.
    const colors = { S: '#ffffff', W: '#eadcf0', w: '#dbe7f8', v: '#bccdec', x: '#9db0dc', g: '#f4dc92', G: '#fff3cf', y: '#dcb96a', E: pose.eyesClosed ? '#bccdec' : '#3f3c74' };
    const isMoving = pose.legs === 'stride' || pose.legs === 'reach';
    layer.map([...GHOST_ROWS, ...GHOST_HEMS[isMoving ? 'stride' : 'stand']], colors, 14, 18);
    layer.rect(21, 27, 5, 1, '#ffffff'); // the moustache
    layer.rect(22, 28, pose.smiling ? 4 : 3, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? '#7a1f2e' : '#e8a0ac');
    if (pose.smiling) [20, 26].forEach((x) => layer.rect(x, 26, 1, 1, '#e8a0ac'));
    layer.line(32, 36, 35, 25, '#b98d6c');
    layer.line(33, 36, 36, 25, '#d9b08a');
    layer.map(['.ooo.', 'ooOoo', 'oOOoo', 'oOooO', '.ooO.'], { o: '#d9b08a', O: '#b98d6c' }, 34, 19);
    layer.map(['ww', 'ww'], colors, 32, 31); // his hand closes around it
  };

  // "voice" and "tone" as in people-more.js.
  Object.assign(NEW_PEOPLE, {
    eulalia: { // the king's great-aunt. She lives upstairs and hears everything.
      name: 'Great-Aunt Eulalia', voice: 'tilda', tone: -2.1, rank: 'noble',
      look: {
        id: 'saga-eulalia', build: 'old', hair: 'white', top: 'purple', skirt: true, hat: 'sagaCurlers', face: glasses, item: 'villageCandle',
        front(brush) { brush(4, 11, 1, 12, P.gold[3]); brush(1, 16, 9, 1, P.gold[2]); brush(3, 17, 1, 4, P.gold[3]); },
      },
    },
    surely: { // always sure and always wrong
      name: 'Professor Ptolemy Surely', voice: 'quill', tone: 5, rank: 'court',
      look: { hair: 'grey', top: 'brown', skirt: true, hat: 'sagaMortarboard', face: 'glasses', beard: 'grey', item: 'sagaYardstick' },
    },
    xandi: { // always right
      name: 'Little Xandi', voice: 'marla', tone: 5.5,
      look: {
        id: 'saga-xandi', build: 'child', style: 'spiky', hair: 'orange', skin: 'tan', top: 'leaf', legs: 'blue', item: 'sagaNet',
        front(brush) { brush(2, 17, 4, 2, P.red[3]); brush(6, 17, 4, 2, P.red[2]); },
        face(brush, pose) { brush(4, 7, 1, 1, P.wood[3]); brush(9, 7, 1, 1, P.wood[3]); if (pose.smiling) brush(6, 8, 1, 1, OUTLINE); },
      },
    },
    bartholomew: {
      name: 'Little Bartholomew', voice: 'gus', tone: 5.2,
      look: {
        id: 'saga-bartholomew', build: 'child', skin: 'dark', hair: 'black', top: 'red', legs: 'brown', hat: 'sagaPompom', item: 'sagaToyBalloon',
        front(brush) { brush(2, 10, 9, 2, P.gold[3]); brush(2, 12, 2, 4, P.gold[2]); },
      },
    },
    cuthbert: { name: 'The Late King Cuthbert', voice: 'ambrose', tone: -2, volume: 0.42, rank: 'noble', look: { id: 'saga-cuthbert', animal: ghost } },
    nosewell: {
      name: 'Inspector Nosewell', voice: 'robin', tone: -1, rank: 'court',
      look: {
        id: 'saga-nosewell', hair: 'black', top: 'warm', legs: 'black', hat: 'sagaDeepHat', item: 'sagaMagnifier',
        front(brush) { brush(1, 18, 11, 3, P.warm[1]); brush(1, 18, 5, 3, P.warm[2]); brush(5, 11, 1, 9, P.warm[0]); [12, 15, 18].forEach((y) => brush(7, y, 1, 1, P.gold[3])); },
        face(brush) { brush(3, 7, 7, 1, P.black[1]); brush(2, 8, 2, 1, P.black[1]); brush(9, 8, 2, 1, P.black[1]); },
      },
    },
    thaddeus: {
      name: 'Thaddeus the Crown Polisher', voice: 'woody', tone: 2.1, rank: 'court',
      look: {
        id: 'saga-thaddeus', style: 'bald', skin: 'brown', hair: 'grey', top: 'teal', legs: 'black', apron: true, apronColor: 'gold', item: 'sagaDuster',
        face(brush) { brush(8, 0, 1, 1, '#ffffff'); brush(4, 1, 2, 1, '#ffffff'); }, // he polishes everything
      },
    },
    boomfried: {
      name: 'King Boomfried the Loud', voice: 'ben', tone: -3.7, volume: 0.85, rank: 'noble',
      look: {
        id: 'saga-boomfried', build: 'round', hair: 'orange', beard: 'orange', top: 'blue', legs: 'white', hat: 'sagaBigCrown', item: 'sagaMegaphone',
        back(brush) { brush(-4, 10, 6, 13, P.red[2]); brush(-4, 10, 2, 13, P.red[3]); brush(-5, 21, 8, 2, P.white[3]); [-3, 0].forEach((x) => brush(x, 21, 1, 1, OUTLINE)); },
        front(brush) { brush(0, 9, 12, 3, P.white[3]); brush(8, 10, 4, 2, P.white[2]); [1, 4, 9].forEach((x) => brush(x, 10, 1, 1, OUTLINE)); brush(4, 15, 4, 3, P.gold[3]); },
      },
    },
    xenia: {
      name: 'Princess Xenia the Quiet', voice: 'lilac', tone: 5.5, volume: 0.3, rank: 'noble',
      look: { id: 'saga-xenia', build: 'child', style: 'braids', hair: 'orange', top: 'blue', skirt: true, hat: 'sagaEarmuffs', item: 'sagaSnail' },
    },
    butterworth: {
      name: 'Mister Butterworth', voice: 'stranger', tone: -0.75, rank: 'court',
      look: {
        id: 'saga-butterworth', hair: 'grey', top: 'black', legs: 'black', item: 'sagaTray',
        front(brush) { brush(5, 11, 4, 6, P.white[4]); brush(8, 12, 1, 5, P.white[2]); brush(5, 11, 1, 1, P.red[3]); brush(7, 11, 1, 1, P.red[3]); brush(6, 11, 1, 1, P.red[1]); brush(-1, 17, 2, 4, P.black[1]); },
        face(brush) { brush(5, 4, 2, 1, P.grey[1]); brush(8, 3, 2, 1, P.grey[1]); },
      },
    },
    zephyrine: {
      name: 'Captain Zephyrine', voice: 'poppy', tone: 3.3,
      look: {
        id: 'saga-zephyrine', style: 'ponytail', hair: 'black', skin: 'brown', top: 'wood', legs: 'plaster', hat: 'goggles', item: 'sagaNeedle',
        front(brush) { brush(2, 10, 8, 2, P.red[3]); brush(2, 11, 8, 1, P.red[2]); brush(-5, 11, 7, 2, P.red[3]); brush(-8, 13, 5, 2, P.red[2]); },
      },
    },
    perhaps: {
      name: 'Mister Perhaps', voice: 'basil', tone: -2.25,
      look: {
        id: 'saga-perhaps', hair: 'brown', beard: 'brown', top: 'purple', legs: 'stone', hat: 'villageFelt', item: 'sagaBean',
        back(brush) {
          brush(-9, 4, 10, 15, P.wood[2]); brush(-9, 4, 4, 15, P.wood[3]); [8, 14].forEach((y) => brush(-9, y, 10, 1, P.wood[1]));
          brush(-10, 0, 12, 4, P.red[2]); brush(-10, 0, 12, 1, P.red[3]); brush(-10, 1, 2, 2, P.plaster[3]);
          brush(-12, 9, 3, 4, P.stone[3]); brush(-11, 13, 1, 4, P.stone[2]); brush(-6, 10, 3, 3, P.gold[3]); brush(-3, 16, 2, 3, P.blue[3]);
        },
      },
    },
    hortensia: {
      name: 'Hortensia the Gardener', voice: 'hazel', tone: -3,
      look: { id: 'saga-hortensia', build: 'round', hair: 'brown', skin: 'tan', top: 'rose', skirt: true, apron: true, apronColor: 'leaf', hat: 'sagaGardenHat', item: 'sagaWateringCan' },
    },
    ottoline: {
      name: 'Ottoline the Lamplighter', voice: 'henny', tone: -3.7,
      look: { id: 'saga-ottoline', build: 'old', skin: 'dark', hair: 'white', top: 'orange', skirt: true, hat: 'scarf', scarf: 'gold', item: 'sagaLanternPole' },
    },
    xaver: {
      name: 'Xaver the Moth Keeper', voice: 'stranger', tone: 2.8,
      look: {
        id: 'saga-xaver', hair: 'gold', top: 'plaster', legs: 'stone', hat: 'sagaMothHat', item: 'sagaMoth',
        front(brush) { // his moths are always hungry
          brush(1, 18, 10, 3, P.plaster[2]); brush(9, 18, 2, 3, P.plaster[1]);
          [[2, 13, 2, 2], [7, 15, 2, 1], [4, 18, 2, 2], [9, 12, 1, 2]].forEach(([x, y, width, height]) => brush(x, y, width, height, P.wood[0]));
        },
      },
    },
    nimbus: {
      name: 'Madam Nimbus from Upstairs', voice: 'lilac', tone: 1.2,
      look: {
        id: 'saga-nimbus', hair: 'white', skin: 'light', top: 'blue', skirt: true, hat: 'sagaCloudHair', item: 'sagaCup',
        front(brush) { // she never goes out without her cloud
          brush(-4, 20, 20, 3, P.white[3]); brush(-2, 18, 7, 3, P.white[3]); brush(6, 17, 8, 4, P.white[3]);
          brush(-1, 18, 4, 1, P.white[4]); brush(7, 17, 5, 1, P.white[4]); brush(-3, 22, 18, 1, P.white[2]); brush(10, 20, 6, 2, P.white[2]); brush(0, 23, 12, 1, P.blue[4]);
        },
      },
    },
  });
}

const SAGA_CHAPTERS = {
  // ---- the dragon's egg
  'saga-egg': {
    who: 'mira', mark: 'sheep', once: true, words: 'My oldest sheep sits on a warm, spotted rock and will not get up! Will you take the rock?',
    thanks: 'She will be cross. She was almost a hen.', sorry: 'Good. She has already knitted it a little hat.',
    change: { wood: 4 }, then: { yes: 'saga-egg-onion', no: 'saga-egg-pan' },
    news: { yes: 'A sheep is cross. Somebody took her warm rock.', no: 'A sheep in the hills tries very hard to be a hen.' },
  },
  'saga-egg-onion': {
    who: 'surely', words: 'Your warm rock with the spots is an onion, Your Majesty. I am quite sure! Shall I peel it?',
    thanks: 'Odd. I peel, I cry, and the onion giggles.', sorry: 'Then it will grow leaves by Monday. I am sure.',
    change: { gold: -5, people: 2 }, after: 4, then: { yes: 'saga-egg-cushion', no: 'saga-egg-cushion' },
    news: { yes: 'The Professor peeled an onion. It giggled.', no: 'The Professor watches a rock. It should grow leaves.' },
  },
  'saga-egg-pan': {
    who: 'basil', mark: 'egg', look: { item: 'sagaEgg' }, words: 'I bought a giant egg from a shepherd, and it broke my hammer! Shall I try the big anvil?',
    thanks: 'BONG! Good egg. Does anybody need half an anvil?', sorry: 'Good. It holds the kitchen door open so nicely.',
    change: { wood: -1, gold: 20 }, after: 5, then: { yes: 'saga-egg-cushion', no: 'saga-egg-cushion' },
    news: { yes: 'An egg broke an anvil. The smith wants a word.', no: 'The kitchen has a very warm door stop now.' },
  },
  'saga-egg-cushion': {
    who: 'xandi', look: { id: 'saga-xandi-egg', item: 'sagaEgg' }, words: 'It is an egg, and somebody in it burped! May he lie on a cushion next to your throne?',
    thanks: 'Shhh! From now on we all whisper. You too!', sorry: 'Then he gets my bed, and I sleep in the bath.', givesItem: true,
    change: { bread: -2, people: 3 }, after: 5, fact: { yes: 'egg-in-hall' }, then: { yes: 'saga-egg-guards', no: 'saga-egg-aunt' },
    news: { yes: 'A warm, spotted egg lies next to the throne.', no: 'Little Xandi sleeps in the bath. An egg has her bed.' },
  },
  'saga-egg-guards': {
    who: 'eulalia', words: 'Your egg is so warm that all the guards sleep around it, like kittens! May I bang a pot?',
    thanks: 'BONG! Oh dear. Now the egg is awake, too.', sorry: 'Oh well. I will fetch my blanket. Move over, boys!',
    change: { gold: 20, bread: -2 }, changeIfRefused: { gold: -5, people: 2 }, after: 7, then: { yes: 'saga-egg-aunt', no: 'saga-egg-aunt' },
    news: { yes: 'The guards are awake again. So is the egg.', no: 'Nine guards and one great-aunt sleep around an egg.' },
  },
  'saga-egg-aunt': {
    who: 'mira', mark: 'sneeze', words: 'A small dragon with a cold is at my door. The egg is her nephew! May she sit on it a little?',
    thanks: 'She is so proud! Hold on to the curt... ACHOO!', sorry: 'She will wave at your window all night, you know.',
    change: { wood: -3, people: 4 }, after: 7, then: { yes: 'saga-egg-hatch', no: 'saga-egg-hatch' },
    news: { yes: 'A dragon sat on an egg and sneezed. Buy curtains!', no: 'A small dragon waved all night. The guard waved back.' },
  },
  'saga-egg-hatch': {
    who: 'xandi', mark: 'egg', words: 'CRACK! He is out! He hiccups sparks and he ate my left shoe. May he live in your hall?',
    look: { id: 'saga-xandi-hatch', item: 'sagaHatchling' }, givesItem: true,
    comesBack: 'The baby dragon toasted my bed, my hat and our door! May he live in your hall now, please?',
    thanks: 'He says "Mama". Um. He means you, Your Majesty.', sorry: 'Then he comes home with me. Mum will be so... warm.',
    change: { gold: 60, wood: 8, bread: -3 }, after: 6, isLast: true, fact: { yes: 'dragon-in-hall' },
    news: { yes: 'A baby dragon lives in the hall. It calls the king Mama.', no: 'Little Xandi has a dragon. Her street has no doors.' },
  },
  // ---- the ghost who burned the soup, see 'kitchen-door'
  'saga-ghost': {
    who: 'basil', mark: 'hush', look: { item: 'pot' }, once: true, needs: 'kitchen-open',
    words: 'Every night a spoon stirs my soup, and nobody holds it! May I catch nobody with a big net?',
    thanks: 'If I catch somebody, I will let him go again.', sorry: 'Then I hope that nobody washes up, too.',
    change: { bread: -2 }, then: { yes: 'saga-ghost-boo', no: 'saga-ghost-witch' },
    news: { yes: 'The cook lay in wait all night. The soup was stirred.', no: 'Nobody cooks in the royal kitchen at night. Really.' },
  },
  'saga-ghost-boo': {
    who: 'cuthbert', mark: 'whoosh', words: 'Boo! Sorry, old habit. I am your grandfather. I burned the soup once. May I try it again?',
    thanks: 'Sixty years late! It must be cold by now.', sorry: 'I will leave through the wall. Ouch. Wrong wall.',
    change: { bread: -3, wood: -1 }, after: 3, then: { yes: 'saga-ghost-taste', no: 'saga-ghost-witch' },
    news: { yes: "The king's grandfather is back. He brought his spoon.", no: 'A ghost sulks in the pantry, between the pickles.' },
  },
  'saga-ghost-witch': {
    who: 'griselda', mark: 'shimmer', words: 'A ghost in your kitchen? I know a spell, it sends one ghost away! Shall I say it?',
    thanks: 'Yawa, tsohg! Oh. I think I said it backwards.', sorry: 'Then give him a bell, at least. He made me jump!',
    change: { gold: -20 }, after: 5, then: { yes: 'saga-ghost-six', no: 'saga-ghost-taste' },
    news: { yes: 'The spell worked. The wrong way round.', no: 'The kitchen ghost wears a little bell now. Ding.' },
  },
  'saga-ghost-taste': {
    who: 'eulalia', words: 'That ghost in the kitchen is my brother, and his soup is grey again! Must I really try it?',
    thanks: 'Mmm. Smoke, socks and rain. As good as ever!', sorry: 'Now he cries into the pot. Well, it needed salt.',
    change: { gold: 20, people: 1 }, after: 5, then: { yes: 'saga-ghost-stay', no: 'saga-ghost-stay' },
    news: { yes: 'Great-Aunt Eulalia ate a bowl of grey soup and lived.', no: 'The ghost adds a little salt every night.' },
  },
  'saga-ghost-six': {
    who: 'basil', look: { item: 'pot' }, words: "The witch's spell brought six more ghosts, and they all cook! May they hold a soup contest?",
    thanks: 'Seven soups, and you can see through all of them!', sorry: 'Then they will all stir one pot. In seven directions.',
    change: { bread: 7, wood: -2 }, after: 4, then: { yes: 'saga-ghost-stay', no: 'saga-ghost-stay' },
    news: { yes: 'Seven ghosts cooked. The oldest one won with smoke.', no: 'Six ghosts went home. One pot is still spinning.' },
  },
  'saga-ghost-stay': {
    who: 'cuthbert', mark: 'whoosh', words: 'My soup is good at last, so now I am free to go! But... I like it here. May I stay?',
    comesBack: 'Every castle has a ghost already. One has nine, and a waiting list! May I stay with you?',
    thanks: 'I only drift by in the evening. Mind the draught!', sorry: 'I see. I will use the door. How odd that feels.',
    change: { gold: 60, bread: 4, people: 3 }, after: 7, isLast: true, fact: { yes: 'ghost-in-hall' },
    news: { yes: "The king's grandfather stays. He brought old gold.", no: 'A ghost left with one small bag and a big spoon.' },
  },
  // ---- the stolen crown: whom does the king believe?
  'saga-crown': {
    who: 'nosewell', mark: 'hush', once: true, words: 'Your Sunday crown is gone! I found three clues and a sandwich. May I question everybody?',
    thanks: 'Nobody leaves the room! Only I do. For mustard.', sorry: 'Then I will only question the sandwich.',
    change: { bread: -2 }, then: { yes: 'saga-crown-pirate', no: 'saga-crown-polisher' },
    news: { yes: "The king's Sunday crown is gone. So is a sandwich.", no: 'The sandwich said nothing. The Inspector ate it.' },
  },
  'saga-crown-polisher': {
    who: 'thaddeus', words: 'The Sunday crown was here until the Inspector came to guard it! May I look into his bag?',
    thanks: 'Eleven sandwiches and no crown! He is so cross now.', sorry: 'Then I said nothing. I only dusted very loudly.',
    change: { bread: 5 }, after: 4, then: { yes: 'saga-crown-pirate', no: 'saga-crown-hat' },
    news: { yes: "Eleven sandwiches were found in the Inspector's bag.", no: 'Somebody dusts very loudly and has a feeling.' },
  },
  'saga-crown-pirate': {
    who: 'nosewell', words: 'Scarlet the Pirate took your Sunday crown! Her parrot winked at me. May I lock her up?',
    thanks: 'The parrot wants his own cell. With a view.', sorry: 'But he winked! Twice! With both eyes!',
    change: { gold: 10, people: -2 }, after: 4, then: { yes: 'saga-crown-three', no: 'saga-crown-hat' },
    news: { yes: 'Scarlet the Pirate sits in a cell and sings.', no: 'The parrot is free. He winks at everybody.' },
  },
  'saga-crown-three': {
    who: 'scarlet', mark: 'chest', look: { item: 'sagaCrown' },
    words: 'I left my cell and found your Sunday crown in a hat! And two more. Do you want all three?',
    thanks: 'One is still warm. Do not wave it about!', sorry: 'Fine! One for you and two for me. That is fair.', givesItem: true,
    change: { gold: 100, people: -3 }, changeIfRefused: { gold: 50, people: 3 }, after: 5, isLast: true,
    news: { yes: 'The king has three crowns now. Two kings look for theirs.', no: 'The Sunday crown is back. A pirate found it. Really.' },
  },
  'saga-crown-hat': {
    who: 'xandi', words: "The Inspector's hat goes clink when he nods! May I ask him to bow, very, very deep?",
    thanks: 'Deeper! Deeper! Here it comes!', sorry: 'Just listen when he walks. Clink... clink...',
    change: { gold: 20 }, after: 4, then: { yes: 'saga-crown-bow', no: 'saga-crown-nine' },
    news: { yes: 'The Inspector bowed, and something golden fell out.', no: 'The Inspector looks for a crown. He clinks.' },
  },
  'saga-crown-bow': {
    who: 'nosewell', look: { id: 'saga-nosewell-bow', hat: null, item: 'sagaCrown' },
    words: 'Your crown was under my hat! I put it there to keep it safe. May I still be your Inspector?',
    thanks: 'Next time I question myself first. He looks guilty.', sorry: 'Then who will find my glasses? They are gone, too!', givesItem: true,
    change: { gold: 70, people: 3 }, changeIfRefused: { gold: 70 }, after: 2, isLast: true,
    news: { yes: 'The Inspector solved the case. It was him.', no: 'The Inspector sells sandwiches now. They are good.' },
  },
  'saga-crown-nine': {
    who: 'marla', look: { item: 'sagaWoodCrown' }, words: 'Real royal Sunday crowns! I have nine of them, freshly painted. Will you buy yours back?',
    thanks: 'Keep it out of the rain. And away from beavers!', sorry: 'A goat wants it, too. She has the head for it.', givesItem: true,
    change: { gold: -20, wood: 13, people: 5 }, changeIfRefused: { wood: 5, people: 2 }, after: 5, isLast: true,
    news: { yes: 'The king has a wooden crown. The Inspector still clinks.', no: 'A goat wears a crown. People bow, to be safe.' },
  },
  // ---- the loud king next door
  'saga-loud': {
    who: 'boomfried', mark: 'fanfare', once: true, words: 'HELLO! I am the king next door. Sorry about the window! Shall we see who can shout louder?',
    thanks: 'THREE! TWO! ONE! Oh. There goes the other window.', sorry: 'No? Then we are enemies! How nice. I never had one.',
    change: { wood: -2, people: 3 }, then: { yes: 'saga-loud-bench', no: 'saga-loud-cow' },
    news: { yes: 'Two kings shouted. A cow three hills away said moo.', no: 'The loud king next door has an enemy. He is delighted.' },
  },
  'saga-loud-bench': {
    who: 'ben', mark: 'hammer', words: 'The loud king wants to sit on the border with you. Shall I build a bench across the line?',
    thanks: 'Half here and half there. And no leaning over!', sorry: 'He will sit on the border stone, then. It is pointy.',
    change: { wood: -3, gold: 30 }, after: 4, then: { yes: 'saga-loud-whisper', no: 'saga-loud-cow' },
    news: { yes: 'The border has a bench now. It creaks in both kingdoms.', no: 'The loud king sat on a pointy stone. Everybody heard it.' },
  },
  'saga-loud-cow': {
    who: 'gus', mark: 'cow-ask', words: 'The loud king drew the border through my cow! Her front is his now. Shall I turn her around?',
    thanks: 'So she eats here, and HE gets the milk? Oh no.', sorry: 'Wait! She eats there, and I milk her here? Ha!',
    change: { bread: -3 }, changeIfRefused: { bread: 5 }, after: 4, then: { yes: 'saga-loud-pillows', no: 'saga-loud-whisper' },
    news: { yes: 'A cow turned around and changed sides.', no: 'A cow lives in two kingdoms. She pays no tax.' },
  },
  'saga-loud-whisper': {
    who: 'xenia', mark: 'hush', words: 'Psst. My father only shouts because your hill never answers. Will you shout back, just once?',
    thanks: 'He heard you! He is so happy that he cries. LOUDLY.', sorry: 'I see. I will tell him that you waved.',
    change: { people: 3 }, after: 5, then: { yes: 'saga-loud-flags', no: 'saga-loud-pillows' },
    news: { yes: 'The king shouted GOOD NIGHT over the hill.', no: 'The loud king waits at his window. Very loudly.' },
  },
  'saga-loud-pillows': {
    who: 'boomfried', mark: 'fanfare', words: 'I, your loud neighbour, want a WAR! With pillows, at noon, and cake at four! Do you dare?',
    thanks: 'FEATHERS UP! And nobody hits the cake!', sorry: 'No war? I will write you very, VERY angry letters!',
    change: { bread: -3, people: 4 }, after: 5, then: { yes: 'saga-loud-flags', no: 'saga-loud-letters' },
    news: { yes: 'The pillow war is over. The geese won.', no: 'The loud king bought ink. A whole barrel.' },
  },
  'saga-loud-flags': {
    who: 'boomfried', mark: 'fanfare', words: 'MY FRIEND! I brought a mile of little flags, yours and mine! May I hang them in your hall?',
    comesBack: 'My mile of flags is still here, my friend, and a bird lives in it! May I hang it up now?',
    thanks: 'HOLD THE LADDER! AND MY CROWN! AND MY SOUP!', sorry: 'NO? I will wear them all! Help. I cannot walk.',
    change: { gold: 50, wood: 5, people: 3 }, after: 6, isLast: true, fact: { yes: 'flags-in-hall' },
    news: { yes: 'The flags of two kingdoms hang in the hall.', no: 'A king rolled home. He was wearing a mile of flags.' },
  },
  'saga-loud-letters': {
    who: 'calla', words: 'Nine angry letters from the loud king today! All of them say BOO. Shall I write BOO back?',
    thanks: 'He will be so happy! He puts them all in frames.', sorry: 'He will send a tenth one, then. With a drawing.',
    change: { gold: 30, wood: 6, people: 4 }, changeIfRefused: { gold: 20, people: 3 }, after: 5, isLast: true,
    news: { yes: 'Two kings write BOO to each other every day. They love it.', no: 'The tenth letter shows the king. The nose is good.' },
  },
  // ---- the cat with royal manners
  'saga-cat': {
    who: 'nemo', mark: 'cat-ask', once: true, words: 'A blue-eyed cat came into my boat and waited for a napkin! May I bring her to you instead?',
    thanks: 'She says that I may walk behind her.', sorry: 'Then I must learn to fold napkins. With THESE hands!',
    change: { bread: -2, gold: 20 }, then: { yes: 'saga-cat-balcony', no: 'saga-cat-market' },
    news: { yes: 'A blue-eyed cat arrived. The gate opened by itself.', no: 'Old Nemo folds napkins now. They all look like fish.' },
  },
  'saga-cat-balcony': {
    who: 'butterworth', mark: 'cat-happy', words: 'The blue-eyed cat waved from your balcony, and everybody cheered! May she do it every day?',
    thanks: 'She waves with one paw. The other one is for Sundays.', sorry: 'She has closed one eye, sire. That is a bad sign.',
    change: { bread: -2, people: 5 }, after: 4, then: { yes: 'saga-cat-wool', no: 'saga-cat-market' },
    news: { yes: 'A cat waves from the balcony at noon. Bring a flag.', no: 'A cat took one cushion and left by the front door.' },
  },
  'saga-cat-market': {
    who: 'marla', mark: 'cat-ask', words: 'A blue-eyed cat sits on my best carpet, and people ask her for advice! May I sell tickets?',
    thanks: 'She said no to the mayor. He paid twice!', sorry: 'She will do it for free. She says no to everybody.',
    change: { gold: 30 }, after: 4, then: { yes: 'saga-cat-wool', no: 'saga-cat-wool' },
    news: { yes: "The queue for the cat is longer than the king's.", no: 'A cat said no forty times today. People love her.' },
  },
  'saga-cat-wool': {
    who: 'felix', words: 'That blue-eyed cat, royal? Nonsense! One ball of wool, and she will play. Shall I prove it?',
    thanks: 'She... gave it to a poor kitten. I must sit down.', sorry: 'Good. My own cats had begun to smile at me.',
    change: { gold: -5, people: 2 }, after: 5, then: { yes: 'saga-cat-castle', no: 'saga-cat-castle' },
    news: { yes: 'Mister Felix bowed to a cat. He is still down there.', no: 'Mister Felix has a ball of wool and some doubts.' },
  },
  'saga-cat-castle': {
    who: 'edgar', words: 'I followed the blue-eyed cat home. She rules an empty castle, alone! Shall we invite her?',
    thanks: 'She has packed already. One mouse and nine cushions.', sorry: 'I will stay with her. Somebody must open the doors.',
    change: { gold: 60, wood: 5, people: 2, bread: -3 }, after: 7, isLast: true, fact: { yes: 'cat-in-hall' }, then: { no: 'saga-cat-treaty' },
    news: { yes: 'A queen moved into the hall. She has a tail.', no: 'Sir Edgar opens doors for a cat now. All day.' },
  },
  'saga-cat-treaty': {
    who: 'butterworth', mark: 'cat-ask', look: { id: 'saga-butterworth-treaty', item: 'sagaMouseTray' },
    words: 'I serve the cat in her own castle now. She offers you peace and one mouse. Will you sign?',
    thanks: 'She signed with her paw. And with some jam.', sorry: 'Then she will stare at your gate until you do.', givesItem: true,
    change: { gold: 50, wood: 8, bread: -3 }, changeIfRefused: { gold: 20, people: 3 }, after: 8, isLast: true,
    news: { yes: 'There is peace with the Kingdom of the Cat.', no: 'A cat stares at the gate. The gate feels bad.' },
  },
  // ---- the balloon that wants to fly
  'saga-balloon': {
    who: 'zephyrine', mark: 'whoosh', once: true, words: 'I sewed a balloon from ninety bedsheets, and it wants to fly! May I tie it to your castle?',
    thanks: 'I made nine knots. It has already opened four.', sorry: 'I will hold it myself. Why is the floor so far down?',
    change: { wood: -2, people: 3 }, then: { yes: 'saga-balloon-face', no: 'saga-balloon-strong' },
    news: { yes: 'A balloon is tied to the castle. It pulls.', no: 'Ninety beds have no sheets. One balloon has them all.' },
  },
  'saga-balloon-strong': {
    who: 'bruno', words: 'I hold that balloon, and it lifts ME, the strongest man! May I have ten pies to get heavier?',
    thanks: 'Chew, chew, hup! One foot is down again. More pie!', sorry: 'Oof. Could somebody hold on to my legs, please?',
    change: { bread: -5, gold: 30 }, after: 4, then: { yes: 'saga-balloon-wheels', no: 'saga-balloon-wheels' },
    news: { yes: 'Hector ate ten pies and stays on the ground. Just.', no: 'Hector floated by. Eleven people held his legs.' },
  },
  'saga-balloon-face': {
    who: 'eulalia', words: 'A balloon looks into my window every morning, and it has no face! May I paint one on it?',
    thanks: 'Now it smiles at me. It has my nose!', sorry: 'Then I will bow to it. I hope that is the front.',
    change: { gold: -10, people: 3 }, after: 4, then: { yes: 'saga-balloon-wheels', no: 'saga-balloon-wheels' },
    news: { yes: "The balloon has a face now. It is a great-aunt's.", no: 'Great-Aunt Eulalia bows to a balloon, just in case.' },
  },
  'saga-balloon-wheels': {
    who: 'surely', words: 'I did the sums: that balloon can never fly. I am quite sure! Shall I put four wheels on it?',
    thanks: 'Look, it rolls! Stop. It rolls UP. That is forbidden!', sorry: 'Then it will just hang there in the air, poor thing.',
    change: { wood: -4, gold: 30 }, after: 5, then: { yes: 'saga-balloon-rope', no: 'saga-balloon-rope' },
    news: { yes: 'Four wheels turn in the sky. The Professor looks away.', no: 'The Professor explained flying. A balloon yawned.' },
  },
  'saga-balloon-rope': {
    who: 'bartholomew', words: 'The balloon is not naughty. The clouds are its cousins! May we cut the rope and let it go?',
    thanks: 'Wait! Not yet! It needs somebody to steer. And cake.', sorry: 'It heard you. It went pffff, very quietly.',
    change: { wood: -1, people: 3 }, after: 5, then: { yes: 'saga-balloon-pilot', no: 'saga-balloon-sheets' },
    news: { yes: 'The balloon may fly! It jumps, and so does the castle.', no: 'The balloon is very quiet. The captain looks for scissors.' },
  },
  'saga-balloon-pilot': {
    who: 'zephyrine', mark: 'whoosh', words: 'The balloon may fly, but I cannot! I get dizzy on a chair. Shall Auntie Plum steer it?',
    thanks: 'She is up! With nine cakes and no map.', sorry: 'Then it will fly alone. I gave it a scarf and a kiss.',
    change: { bread: -5, gold: 70, people: 6 }, changeIfRefused: { gold: 50, people: 3 }, after: 4, isLast: true, fact: { yes: 'balloon-in-sky', no: 'balloon-in-sky' },
    news: { yes: 'Auntie Plum waves from the sky. It rains cake crumbs.', no: 'A balloon flies over the castle, all by itself.' },
  },
  'saga-balloon-sheets': {
    who: 'zephyrine', words: 'I cut the balloon into ninety bedsheets again, but they still float! May I sell them?',
    thanks: 'Sleep well! And tie one foot to the bed.', sorry: 'I will sleep on all ninety. Right under the ceiling.',
    change: { gold: 70, people: 3 }, changeIfRefused: { gold: 20, people: 3 }, after: 6, isLast: true,
    news: { yes: 'The whole town sleeps a little above its beds.', no: 'A captain sleeps under the ceiling. She gets dizzy.' },
  },
  // ---- the giant whom everybody takes for a hill
  'saga-giant': {
    who: 'woody', mark: 'treefall', once: true, words: 'I cut a tree on the round hill, and the hill scratched itself! Shall I try one more?',
    thanks: 'If it giggles, I run faster than my axe.', sorry: 'Good! I did not really want to know.',
    change: { wood: 6 }, then: { yes: 'saga-giant-drill', no: 'saga-giant-mill' },
    news: { yes: 'The round hill giggled. Woody is still running.', no: 'The round hill sleeps badly. Everybody says it is the wind.' },
  },
  'saga-giant-drill': {
    who: 'surely', words: 'A hill that snores? That is the wind, I am quite sure! May I drill a small hole to prove it?',
    thanks: 'The wind said OUCH. What a clever wind!', sorry: 'I will measure the wind first. It smells of cheese.',
    change: { gold: -10, people: 3 }, after: 4, then: { yes: 'saga-giant-mill', no: 'saga-giant-ear' },
    news: { yes: 'The Professor drilled into a hill. It said a bad word.', no: 'The Professor measured the wind. It has a green beard.' },
  },
  'saga-giant-mill': {
    who: 'tilda', mark: 'mill', words: 'The round hill rolled over, and now my mill stands in the sea! May I just leave it there?',
    thanks: 'The flour is a bit salty now. The gulls love it.', sorry: 'Then somebody must ask the hill to roll back.',
    change: { bread: 5 }, changeIfRefused: { bread: -3 }, after: 4, then: { yes: 'saga-giant-ear', no: 'saga-giant-ear' },
    news: { yes: 'The mill stands in the sea. Fish come with little sacks.', no: 'Forty people asked a hill to move, very politely.' },
  },
  'saga-giant-ear': {
    who: 'xandi', words: 'The round hill has an ear! I said hello, and it said: five more minutes. May I wake it up?',
    thanks: 'GOOD MORNING! He yawns! Hold on to your hat!', sorry: 'Then I will whisper good night. Into the BIG ear.',
    change: { wood: 5 }, after: 5, then: { yes: 'saga-giant-breakfast', no: 'saga-giant-feet' },
    news: { yes: 'Somebody yawned. All the washing blew to the next town.', no: 'The round hill has an ear, and sweet dreams.' },
  },
  'saga-giant-feet': {
    who: 'plum', words: 'The round hill is a sleeping giant, dear, and his feet are cold! May we knit him two socks?',
    thanks: 'He smiled, dear! They felt it in four villages.', sorry: 'Then his toes will wake him up. Hungry, I fear.', look: { item: 'sack' },
    change: { gold: -20, wood: 10, people: 8 }, after: 5, isLast: true, then: { no: 'saga-giant-breakfast' },
    news: { yes: 'The round hill wears socks. Please walk softly.', no: 'Two very cold feet woke up a giant.' },
  },
  'saga-giant-breakfast': {
    who: 'poppy', words: 'The round hill sat up! He is a giant, and he said please. May he have a bathtub of porridge?',
    thanks: 'He used a rowing boat as a spoon. How neat he is!', sorry: 'He will nibble at the forest, then. Only the tops!',
    change: { bread: -9, wood: 12, people: 3 }, changeIfRefused: { wood: -5 }, after: 4, fact: { yes: 'giant-on-hill', no: 'giant-on-hill' },
    then: { yes: 'saga-giant-sweep', no: 'saga-giant-sweep' },
    news: { yes: 'The hill was a giant. He slept for a hundred years.', no: 'The hill was a giant. The forest is a bit shorter now.' },
  },
  'saga-giant-sweep': {
    who: 'dugg', words: 'The giant can lift up your castle so that I can sweep under it! Shall we do it now?',
    thanks: 'Up she goes! Oh, look at all those coins!', sorry: 'He will only blow the dust off the roof. Duck!',
    change: { gold: 80, wood: 3 }, changeIfRefused: { gold: 30, wood: -2, people: 4 }, after: 7, isLast: true,
    news: { yes: 'Under the castle: gold, nine spoons and an uncle.', no: 'A giant blew on the castle. Three hats are missing.' },
  },
  // ---- the feast of lights
  'saga-light': {
    who: 'ottoline', once: true, words: 'The darkest week is here. Last night I kissed a cow good night! May we hang up lanterns?',
    thanks: 'One for each door! And one for the cow.', sorry: 'Then good night, Your Majesty! Oh. That is a pillar.',
    change: { gold: -20, people: 4 }, then: { yes: 'saga-light-sun', no: 'saga-light-doors' },
    news: { yes: 'The first lanterns shine. The cow blushed.', no: 'It is so dark that the rooster asked for the time.' },
  },
  'saga-light-doors': {
    who: 'amara', words: 'It is so dark that three families went home to the wrong house! They like it. May they stay?',
    thanks: 'One of them even got a bigger dog.', sorry: 'Everybody out! And please count your children.',
    change: { people: 6, bread: -2 }, after: 3, then: { yes: 'saga-light-dance', no: 'saga-light-small' },
    news: { yes: 'Three families swapped houses by mistake. And two dogs.', no: 'Everybody is home again. One grandpa is left over.' },
  },
  'saga-light-sun': {
    who: 'surely', words: 'So many lanterns! They use up all the light, and the sun gets none! Shall I put them out?',
    thanks: 'Saved! Now, where is the door? Ouch. Not here.', sorry: 'Then do not blame ME when the sun looks pale.',
    change: { gold: 20, people: -2 }, after: 4, then: { yes: 'saga-light-dance', no: 'saga-light-moths' },
    news: { yes: 'The Professor saved the sun. He fell over a goat.', no: 'The sun came up again. The Professor was surprised.' },
  },
  'saga-light-dance': {
    who: 'lilac', words: 'No lanterns at all? Then let us hold a ball in the dark! Nobody sees bad dancing. May we?',
    thanks: 'I danced with a coat stand! He was wonderful.', sorry: 'Then we will sit in the dark and hum.',
    change: { bread: -3, gold: 20, people: 2 }, after: 4, then: { yes: 'saga-light-small', no: 'saga-light-small' },
    news: { yes: 'The Dark Ball was a success. Whose shoe is this?', no: 'The whole town hummed in the dark. It was quite nice.' },
  },
  'saga-light-moths': {
    who: 'xaver', words: 'My nine hundred moths moved out, to your lanterns! May I hang one lantern in my garden, too?',
    thanks: "They are coming home! Not on the king's robe, please.", sorry: 'I will put on a white shirt and stand very still.',
    change: { gold: -5, people: 3 }, after: 4, then: { yes: 'saga-light-small', no: 'saga-light-small' },
    news: { yes: 'Nine hundred moths went home. It took all night to count.', no: 'A man stands in the lane. He is full of moths.' },
  },
  'saga-light-small': {
    who: 'bartholomew', look: { id: 'saga-bartholomew-light', item: 'sagaTinyLantern' },
    words: 'My lantern is the smallest. May it hang by your throne? Then the big ones will come, too.',
    comesBack: 'It is the longest night now, and my lantern is still so small. May it hang in your hall?',
    thanks: 'Thank you! It is a bit afraid of the dark.', sorry: 'Then it will shine for the mice. They are small, too.', givesItem: true,
    change: { gold: 50, wood: 4, people: 5 }, after: 5, isLast: true, fact: { yes: 'lanterns-in-hall' },
    news: { yes: 'A hundred lanterns followed the smallest one inside.', no: 'The mice had a feast of lights. There was cheese.' },
  },
  // ---- the magic bean
  'saga-bean': {
    who: 'perhaps', once: true, words: 'A magic bean, Your Majesty! Perhaps. It moves when nobody looks. Three loaves for it?',
    thanks: 'A good choice! Perhaps. Do you have a high roof?', sorry: 'Then I will sell it to your cook. Perhaps for soup.', givesItem: true,
    change: { bread: -3 }, then: { yes: 'saga-bean-pot', no: 'saga-bean-soup' },
    news: { yes: 'The king bought a bean. The bean looks pleased.', no: 'The cook bought a cheap bean. Perhaps too cheap.' },
  },
  'saga-bean-soup': {
    who: 'basil', look: { item: 'sapling' }, words: 'I put one little bean into the soup, and now the soup has leaves! Shall I cut them off?',
    thanks: 'Snip! Oh. Now there are twice as many.', sorry: 'Good. We will call it salad. Catch it, somebody!',
    change: { bread: 4 }, after: 3, then: { yes: 'saga-bean-pot', no: 'saga-bean-pot' },
    news: { yes: 'The cook lost a fight against a soup.', no: 'The soup climbed out of the kitchen window.' },
  },
  'saga-bean-pot': {
    who: 'hortensia', words: 'I met your bean on the stairs, Your Majesty. It was on its way up! May I give it a pot here?',
    comesBack: 'Your bean lives in your left boot now. It has put up curtains! May I give it a real pot?',
    thanks: 'There! It has already asked for a bigger one.', sorry: 'It will find a place itself. Check your boots.',
    change: { wood: -1, people: 2 }, after: 4, fact: { yes: 'bean-1' }, then: { yes: 'saga-bean-song' },
    news: { yes: 'A small bean stands in a pot in the hall.', no: 'Somebody small and green moved into a royal boot.' },
  },
  'saga-bean-song': {
    who: 'robin', mark: 'lute', words: 'I sang to your bean for an hour, and it grew as tall as me! Shall I sing the sad song, too?',
    thanks: 'It cried! Then it grew a leaf to dry its eyes.', sorry: 'Only the happy ones, then. It dances to those!',
    change: { wood: 4 }, after: 10, fact: { yes: 'bean-2', no: 'bean-2' }, then: { yes: 'saga-bean-roof', no: 'saga-bean-roof' },
    news: { yes: 'The bean is as tall as a man, and very moved.', no: 'The bean is as tall as a man. It taps one root.' },
  },
  'saga-bean-roof': {
    who: 'eulalia', words: 'Your bean came up through my floor and lifted my bed to the roof! I love it. May it stay?',
    thanks: 'Good! I climb down the leaves to breakfast now, dear.', sorry: 'Then tell it yourself, dear. It is bigger than you.',
    change: { wood: -3, people: 4 }, after: 12, fact: { yes: 'bean-3', no: 'bean-3' }, then: { yes: 'saga-bean-cloud', no: 'saga-bean-cut' },
    news: { yes: 'The bean went through the ceiling. It said sorry.', no: 'The bean went through the ceiling. It is not sorry.' },
  },
  'saga-bean-cloud': {
    who: 'nimbus', mark: 'shimmer', words: 'I live on the cloud upstairs, and your bean is in my kitchen! May I borrow a cup of flour?',
    thanks: 'I pay in rain. Only on the fields, I promise!', sorry: 'I will jump up and down. You call it thunder.',
    change: { bread: 11, wood: 6 }, after: 6, isLast: true,
    news: { yes: 'It rained on the fields only. The king stayed dry.', no: 'It thundered all night. Somebody upstairs is cross.' },
  },
  'saga-bean-cut': {
    who: 'hortensia', words: 'I came to cut down your bean, but now it holds up the roof! Shall I just pick the beans?',
    thanks: 'Nine carts full! Bean soup until you are a grandpa.', sorry: 'Put on a helmet, please. The ripe ones go POP!',
    change: { bread: 9, wood: 6, gold: 20 }, changeIfRefused: { bread: 5, wood: 3 }, after: 5, isLast: true,
    news: { yes: 'Nine carts of beans left the hall. The roof is still up.', no: 'POP! The hall is full of beans. So is the guard.' },
  },
};
Object.assign(CHAPTERS, SAGA_CHAPTERS);

// The first chapters. The other files with long stories add theirs.
const SAGA_OPENERS = [
  'saga-cat', 'saga-bean', 'saga-egg', 'saga-crown', 'saga-balloon', 'saga-ghost', 'saga-loud', 'saga-giant', 'saga-light',
];
