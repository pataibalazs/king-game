// The other king. On the first day he has a tent on the hill, then a house with a flag, and in the end a golden castle, and more and more
// people walk over there. In the hall his promises hang on the pillars, the guests wear the paper hats that he has given away, and
// somebody has hung a sign on the throne, so that nobody mixes the two of them up.
(() => {
  const { drawnOnce, inHall, bare, everybody, drawLeaving, wash, mix } = hardKit;
  const HILL = { x: 148, half: 11 }; // where he lives, seen through the third window
  const HOMES = [
    ['......r......', '......rr.....', '......n......', '.....yYy.....', '....yYyyy....', '...yYyRyyy...', '..yYyyRRyyy..', '.yYyyyRRRyyy.', 'yyyyykkkRyyyy'],
    ['.....rrr.....', '.....rr......', '.....n.......', '....yYy......', '..yyYyyyy....', '.yyYyyyyyyy..', 'gggggggggggg.', '.FFbFFFbFFA..', '.FFFFkFFFFA..', '.FFFFkFFFFA..'],
    ['..rrr........', '..r..........', '..n......rrr.', '.gYg.....r...', 'yYyyg....n...', '.FkA....gYg..', '.FFA...yYyyg.', '.FFFFFFFFFA..', '.FFkFFkFFkA..', '.FFFFkkFFFA..', '.FFFFkkFFFA..'],
    ['......rrrr.....', '......rr.......', '..rr..n...rr...', '..r..gYg..r....', '..n.yYyyg.n....', '.gYg.FkA.gYg...', 'yYyygFFAyYyyg..', '.FkAFFFFAFkA...', '.yyyyyyyyyyy...', '.FFFFFFFFFFA...', '.FkFFkkkFFkA...', '.FFFFkkkFFFA...', '.FFFFkkkFFFA...'],
    ['.......rrrrr.....', '.......rrr.......', '.rrr...n....rrr..', '.rr...gYg...rr...', '.n...yYyyg..n....', 'gYg..yYyyg.gYg...', 'Yyyg..FkA.yYyyg..', 'FkA.y.FFA.yFkA...', 'FFAyyyyyyyyFFA...', 'FFAFkFFkFFkFFA...', 'FkAFFFFFFFFFkA...', 'yyyyyyyyyyyyyyy..', 'FFFFFFkkkFFFFFA..', 'FkFkFkkkkkFkFkA..', 'FFFFFFkkkFFFFFA..'],
  ].map((rows) => ({ rows, layer: bare(rows) }));
  const FALLEN = { rows: ['.......n.....', '..rr..n......', '..yYy.n..yy..', '.yYyyyyyYyyy.', 'yyyyygggyyyyy'] };
  FALLEN.layer = bare(FALLEN.rows);
  const homeOf = ({ day, stage, end }) => {
    if (end === 'well' || end === 'dear') return FALLEN;
    return end ? HOMES.at(-1) : HOMES[Math.max(Math.min(day, HOMES.length - 1), stage === 1 ? HOMES.length - 1 : 0)];
  };
  function stampHome(painter, show) {
    const { rows, layer } = homeOf(show);
    painter.stamp(layer(), HILL.x - Math.round(rows[0].length / 2), ridgeTop(HILL.x) - rows.length + 1);
  }

  // Those who go over there to look, and come home again with a hat.
  const WALKER = ['.F.F.', '.FFF.', '.sss.', '.BBB.', '.BBB.', '.k.k.'];
  const walkers = ['b', 'r', 'z', 'u', 'd'].map((color) => bare(WALKER.map((row) => row.replaceAll('B', color))));
  function drawVisitors(painter, { day, stage, share, t, isStill }) {
    const count = Math.round(1 + day * 1.6 + stage * mix(7, 1, share));
    for (let i = 0; i < count; i += 1) {
      const way = isStill ? noiseAt(i, 2) : (t * 0.035 + noiseAt(i, 2)) % 1;
      const x = 72 + arch(way) * (HILL.x - HILL.half - 74) + (i % 3) * 2;
      const step = isStill ? 0 : Math.floor(t * 4 + i) % 2;
      painter.stamp(walkers[i % walkers.length](), x, ridgeTop(Math.round(x + 2)) - 6 - step);
    }
  }

  // ---- what he has signed. A picture of him hangs among it, larger every time
  const PROMISE = ['FFFFFFFA', 'FkkkkkFA', 'FFFFFFFA', 'FkkkFFFA', 'FFFFFFFA', 'FFkFkFFA', 'FkFkFrRA', 'FFFFFRqA', 'AAAAAAAA'];
  const PORTRAIT = ['yyyyyyyyyyyyy', 'ybbbbbbbbbbbg', 'ybbFbFbFbbbbg', 'ybbFFFFFbbbbg', 'ybbISSSSbbbbg', 'ybbIkIkIbbbbg', 'ybddIIIddbbbg', 'ybdddddddbbbg', 'ybbdddddbbbbg', 'yrrrdddrrrrbg', 'yrrrrWrrrrrrg', 'yrrrrWrrrrrrg', 'ggggggggggggg'].map((row) => row.replaceAll('S', 'I'));
  const [promise, portrait] = [PROMISE, PORTRAIT].map((rows) => inHall(rows));
  const ON_PILLARS = [[98, 47], [131, 44], [164, 49], [100, 58], [129, 56], [166, 60], [97, 37], [133, 66], [162, 38], [198, 48], [200, 60], [130, 34]];

  // ---- the paper hats
  const PAPER_HAT = drawnOnce((tone) => {
    const layer = new PixelLayer(13, 8);
    layer.outlined((part) => part.map(['F..F...F..A', 'FA.FA.FFA.A', 'FFAFFAFFFAA', 'FFFFFFFFFFA', ['FrFFyFFbFFA', 'FbFFrFFyFFA', 'FyFFbFFrFFA'][tone]], HARD_INK, 1, 1));
    return layer;
  });
  const wearsHat = ({ visitor, isUpright, look, isSpeaker }, share) => isUpright && !isSpeaker && !look.id?.startsWith('hard-king') && noiseAt(visitor.request.name.length, visitor.request.name.charCodeAt(1)) < share;
  function drawHats(painter, share) {
    everybody().filter((person) => wearsHat(person, share)).forEach(({ head, side, visitor, dim }) => {
      stampShaded(painter, PAPER_HAT(visitor.request.name.length % 3), Math.round(head.x) - 6 + side, Math.round(head.y) - 4, dim);
    });
  }

  // ---- the sign on the throne
  const KING_SIGN = inHall(['nnnnnnnnnnnnnnnnnn', 'nFFFFFFFFFFFFFFFFn', 'nFkFkFkFkFFkFFkkFn', 'nFkFkFkFkkFkFkFFFn', 'nFkkFFkFkFkkFkFkFn', 'nFkFkFkFkFFkFkFkFn', 'nFkFkFkFkFFkFFkkFn', 'nFFFFFFFFFFFFFFFFn', 'mmmmmmmmmmmmmmmmmm']);
  const REAL_SIGN = inHall(['nnnnnnnnnnnnnnnnnnn', 'nFFFFFFFFFFFFFFFFFn', 'nFkkFFkkkFFkFFkFFFn', 'nFkFkFkFFFkFkFkFFFn', 'nFkkFFkkFFkkkFkFFFn', 'nFkFkFkFFFkFkFkFFFn', 'nFkFkFkkkFkFkFkkkFn', 'nFFFFFFFFFFFFFFFFFn', 'mmmmmmmmmmmmmmmmmmm']);

  // ---- how he looks when he stays: he stands at the window and waves
  const [wavingUp, wavingDown] = [0, 1].map((frame) => drawnOnce(() => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    HARD_PEOPLE.king.find(({ last }) => last).look.animal(layer, { eyesClosed: false, mouthOpen: false });
    layer.outlined((part) => part.map(frame ? ['.II', 'WWI', 'RRW', '.RR'] : ['..II', '.WII', 'RRW.', 'RR..'], HARD_INK, 31, frame ? 30 : 26));
    return layer;
  }));
  const PLACE = { x: 116, y: 79 };

  HARD_SCENES.king = {
    picture: ['.y.y.y.F.F.F.', '.yyyyy.FFFFF.', '.yrybg.FrFbA.', '.IIIII.IIIII.', '.IkIkI.IkIkI.', '.dIIId.WIIId.', '.ddddd.IIIII.', '.ddddd.ddddd.', '..ddd..ddddd.', 'rrdddr.rdddrr', 'rWrrrW.WrrrWr', 'rrrrrr.rrrrrr'],
    thing: ['F...F...F', 'FA.FFA.FA', 'FFAFFFAFA', 'FFFFFFFFA', 'FrFFbFFrA', 'AFFFFFFAA'],
    heard: ['farcheer', 0.3],
    sounds: { well: ['cheer', 0.45], dear: ['tiptoe', 0.6], bad: ['downfall', 0.45] },

    drawBehindTown(painter, show) {
      stampHome(painter, show);
      if (!show.end) drawVisitors(painter, show);
      if (show.end === 'bad') drawLeaving(painter, show.since, 13, ridgeTop);
      if (show.end !== 'dear' || show.isMorningAfter) return;
      const x = HILL.x + 6 + show.since * 6; // he goes over the hill with his sack
      if (x < 205) painter.stamp(walkers[1](), x, ridgeTop(Math.round(Math.min(x + 2, VIEW.width - 1))) - 6);
    },

    drawInNightSky(painter, show, darkness) {
      if (show.end && show.end !== 'bad') return;
      const lights = Math.min(5, show.day + 1);
      for (let i = 0; i < lights; i += 1) painter.faded(darkness, () => painter.rect(HILL.x - 6 + i * 3, ridgeTop(HILL.x) - 3 - (i % 2) * 3, 1, 2, '#ffe27a'));
    },

    drawOnWall(painter, { stage, end }) {
      const papers = end === 'well' ? 0 : end === 'dear' ? 4 : Math.round(stage * ON_PILLARS.length);
      ON_PILLARS.slice(0, papers).forEach(([x, y]) => painter.stamp(promise(), x - 5, y - 5));
      if (stage > 0.7 && end !== 'well') painter.stamp(portrait(), 191, 24);
    },

    standing({ end, isStill, since, isMorningAfter }) {
      if (end !== 'well') return [];
      const isUp = !isStill && Math.floor(since * 3) % 2 === 0 && !isMorningAfter;
      const isHere = !kingdom.game.queue.everyone().some(({ request }) => request.id === 'special:hard:king-false'); // first he has to walk over there
      return isHere ? [{ y: PLACE.y, draw: (painter) => painter.stamp((isUp ? wavingUp : wavingDown)(), PLACE.x - SPRITE.width / 2, PLACE.y - SPRITE.footY) }] : [];
    },

    drawInFront(painter, { day, stage, share, end, since, isMorningAfter }) {
      if (!end) drawHats(painter, stage * mix(1.1, 0.5, share));
      if (day > 0 || (end && end !== 'well')) painter.stamp((stage === 1 && !end ? REAL_SIGN : KING_SIGN)(), 38, 69);
      if (end === 'bad' && !isMorningAfter) wash(painter, '24, 14, 46', 0.22 * smooth(clamp(since / 2, 0, 1)));
    },
  };
})();
