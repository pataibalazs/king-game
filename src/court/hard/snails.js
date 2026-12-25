// The snail fever. Every day there are twice as many of them: they crawl over the walls and the glass and leave a shining trail. In the hall
// a great race goes on, from the first day to the last one. The board beside the door says what a snail costs, and soon it is too small.
(() => {
  const { drawnOnce, inHall, bare, onKing, drawLeaving, drift, wash } = hardKit;
  const SHELLS = [['a', 'O'], ['p', 'Q'], ['c', 'B'], ['L', 'z'], ['V', 'u'], ['Y', 'g']]; // light and dark
  const FLAT = ['..111..r.r', '.12221..d.', '121112.dd.', '121212ddd.', '122112dddd', '.11122ddd.', 'ddddddddd.'];
  const UPWARD = Array.from({ length: FLAT[0].length }, (_, row) => FLAT.map((line) => line[FLAT[0].length - 1 - row]).join('')); // the same, turned to the ceiling
  const snailOf = (rows, isFlipped) => drawnOnce((color) => {
    const [light, dark] = SHELLS[color];
    const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows.map((row) => row.replaceAll('1', light).replaceAll('2', dark)), HARD_INK, 1, 1, isFlipped));
    return layer;
  });
  const [toRight, toLeft, climbing] = [snailOf(FLAT, false), snailOf(FLAT, true), snailOf(UPWARD, false)];

  // ---- on the walls. One, three, six, twelve, and so on: they come where they like, and none of them is in a hurry
  const COUNTS = [1, 4, 9, 18, 30, 42];
  const WALL = { left: 92, right: 203, top: 10, bottom: 72 };
  const placeOf = (i, { t, isStill }) => {
    const far = (isStill ? 0 : t * (0.5 + noiseAt(i, 5) * 0.7)) + noiseAt(i, 6) * 60;
    const isUpward = i % 3 !== 1;
    const [wide, high] = [WALL.right - WALL.left, WALL.bottom - WALL.top];
    if (isUpward) return { isUpward, x: WALL.left + noiseAt(i, 1) * wide, y: WALL.bottom - ((noiseAt(i, 2) * high + far) % high) };
    const side = i % 2 ? 1 : -1;
    const along = (noiseAt(i, 1) * wide + far) % wide;
    return { side, x: side > 0 ? WALL.left + along : WALL.right - along, y: WALL.top + noiseAt(i, 2) * high };
  };
  function drawTrail(painter, i, { isUpward, side, x, y }, t) {
    for (let step = 3; step < 30; step += 1) {
      const sway = Math.round(Math.sin((step + i * 7) * 0.32) * 1.2);
      const [at, row] = isUpward ? [x + sway, y + step] : [x - side * step, y + 3 + sway];
      if (row > WALL.bottom + 3 || at < WALL.left - 2 || at > WALL.right + 2) break;
      const shines = (step + Math.floor(t * 2) + i) % 9 === 0;
      painter.faded((1 - step / 30) * (shines ? 0.9 : 0.42), () => painter.rect(at, row, 1, 1, shines ? '#ffffff' : '#cfe8e4'));
    }
  }
  const stampClimber = (painter, i, place) => {
    const layer = (place.isUpward ? climbing : place.side > 0 ? toRight : toLeft)(i % SHELLS.length);
    painter.stamp(layer, place.x - layer.width / 2, place.y - layer.height / 2);
  };

  // ---- the great race. Whoever looks closely sees that they do move
  const TRACK = { from: 100, to: 200, y: 106 };
  const RACERS = [{ y: 102, color: 1, pace: 0.78 }, { y: 106, color: 2, pace: 0.9 }, { y: 110, color: 5, pace: 0.7 }];
  const FLAG = inHall(['nWkWk', 'nkWkW', 'nWkWk', 'nkWkW', 'n....', 'n....', 'n....', 'n....', 'n....', 'n....', 'n....']);
  function drawTrack(painter) {
    [99, 103, 107, 111].forEach((y) => { for (let x = TRACK.from; x < TRACK.to; x += 5) painter.rect(x, y, 3, 1, 'rgba(255, 255, 255, .5)'); });
    for (let y = 99; y < 112; y += 2) painter.rect(TRACK.to + (y % 4 === 3 ? 0 : 1), y, 1, 2, '#ffffff');
  }

  // ---- the board: every bar is twice as high as the one before, so the last ones leave it at the top
  const BOARD = { x: 102, foot: 80, wide: 22, high: 17 };
  const drawBoard = drawnOnce((day) => {
    const layer = new PixelLayer(BOARD.wide + 4, 50);
    const top = 50 - BOARD.high - 7;
    layer.outlined((part) => {
      part.rect(1, top, BOARD.wide, BOARD.high, PALETTE.wood[3]);
      part.rect(2, top + 1, BOARD.wide - 2, BOARD.high - 2, '#2c4a44');
      part.rect(4, top + BOARD.high, 2, 6, PALETTE.wood[2]);
      part.rect(BOARD.wide - 4, top + BOARD.high, 2, 6, PALETTE.wood[2]);
    });
    const isOver = day < 0;
    for (let i = 0; i <= (isOver ? 3 : day); i += 1) {
      const high = Math.min(2 ** (i + 1), 34);
      const x = 3 + i * 3;
      if (high > BOARD.high - 3) layer.outlined((part) => part.rect(x, 50 - 8 - high, 2, high, '#ffe27a'));
      else layer.rect(x, 50 - 8 - high, 2, high, i % 2 ? '#ffffff' : '#ffe27a');
    }
    if (isOver) for (let i = 0; i < 2; i += 1) layer.line(16 + i, top + 1, 20 + i, 50 - 10, PALETTE.red[3]); // and then nothing at all
    return layer;
  });

  // ---- outside they all stand around one table
  const FAN = ['.ss.', '.BB.', 'sBBs', '.BB.', '.kk.'];
  const fans = ['b', 'r', 'z', 'u', 'o', 'p'].map((color) => bare(FAN.map((row) => row.replaceAll('B', color))));
  const TENT = bare(['......r......', '.....WrW.....', '...rWWrWWr...', '..rrWWrWWrr..', '.rrrWWrWWrrr.', '.n.........n.', '.n...aO..k.n.', '.n..aOao.d.n.', '.n..aaadd..n.', '.n.nnnnnnn.n.', '.n..n...n..n.']);
  const MARKET = 151;
  function drawMarket(painter, { day, t, isStill, end }) {
    painter.stamp(TENT(), MARKET - 6, ridgeTop(MARKET) - 10);
    const count = end ? 2 : Math.min(26, COUNTS[Math.min(day, 5)]);
    for (let i = 0; i < count; i += 1) {
      const side = i % 2 ? 1 : -1;
      const x = MARKET + side * (6 + Math.floor(i / 2) * 2.7) - 2;
      const hop = isStill || end ? 0 : Math.max(0, Math.sin(t * 5 + i * 1.9)) * 1.6;
      if (x > 73 && x < 200) painter.stamp(fans[i % fans.length](), x, ridgeTop(Math.round(x + 2)) - 4 - hop);
    }
    if (isStill || end) return;
    for (let i = 0; i < 3 + day * 3; i += 1) { // money goes from hand to hand
      const way = (t * 0.7 + noiseAt(i, 8)) % 1;
      painter.rect(MARKET - 16 + noiseAt(i, 9) * 32, ridgeTop(MARKET) - 5 - arch(way) * 9, 1, 1, i % 2 ? '#ffe27a' : '#ffc22e');
    }
  }

  // Some leave with a house of their own on their back.
  const countOf = ({ day, end, isMorningAfter }) => (end ? (isMorningAfter ? 3 : 24) : COUNTS[Math.min(day, COUNTS.length - 1)]);
  const FALLING = 1.1; // seconds from the wall to the floor
  const STAYS = { well: 0.2, dear: 2.4, bad: 1.6 }; // so long they lie there before they go home
  const GROUND = { top: 82, high: 26 };
  function fallOf(i, { since, end, isStill }) {
    const from = placeOf(i, { t: 0, isStill: true });
    const start = 0.5 + noiseAt(i, 7) * 1.5;
    const ground = GROUND.top + noiseAt(i, 8) * GROUND.high;
    const fallen = shareOf(since, start, FALLING);
    const gone = isStill ? 0 : Math.max(0, since - start - FALLING - STAYS[end]) * (9 + noiseAt(i, 9) * 9);
    return { from, fallen, ground, x: from.x + gone, y: fallen < 1 ? from.y + (ground - from.y) * fallen * fallen : ground };
  }
  const fallsOf = (show) => Array.from({ length: countOf(show) }, (_, i) => ({ i, ...fallOf(i, show) }));

  HARD_SCENES.snails = {
    picture: ['.........r.r', '..oaaao...d.', '.oaOOOao..d.', 'oaOaaaOao.d.', 'oOaOOaOaodd.', 'oOaOaOOaoddd', 'oaOaaaOaoddd', '.oaOOOaoddd.', '..oaaaodddd.', 'dddddddddd..', '.DDDDDDDD...'],
    thing: ['......r.r', '.yyyy..d.', 'yYggYy.d.', 'ygYYgyddd', 'yYggYydd.', '.yyyyddd.', 'rrrrrrrrr', '.RRRRRRR.'],
    heard: ['snailplops', 0.4],
    sounds: { well: ['win', 0.45], dear: ['snailplops', 0.5], bad: ['downfall', 0.45] },

    drawBehindTown(painter, show) {
      if (!show.isMorningAfter) drawMarket(painter, show);
      if (show.end === 'bad') drawLeaving(painter, show.since, 12);
    },

    drawOnWall(painter, show) {
      if (show.end) {
        if (show.isMorningAfter) [0, 1, 2].forEach((i) => stampClimber(painter, i, placeOf(i, show)));
        return;
      }
      const places = Array.from({ length: countOf(show) }, (_, i) => placeOf(i, show));
      places.forEach((place, i) => drawTrail(painter, i, place, show.t));
      places.forEach((place, i) => stampClimber(painter, i, place));
    },

    drawBehindPeople(painter, show) {
      const isOver = Boolean(show.end);
      painter.stamp(drawBoard(isOver ? -1 : Math.min(5, show.day)), BOARD.x - BOARD.wide / 2, BOARD.foot - 50);
      if (!isOver) drawTrack(painter);
    },

    standing(show) {
      const { day, end, t, isStill } = show;
      if (end) {
        const landed = show.isMorningAfter ? [] : fallsOf(show).filter(({ fallen, x }) => fallen === 1 && x < VIEW.width + 8);
        return landed.map(({ i, x, y }) => ({ y, draw: (painter) => painter.stamp(toRight(i % SHELLS.length), x - 5, y - 7) }));
      }
      const far = (day + daylight.share) / 6;
      const flag = { y: 112, draw: (painter) => painter.stamp(FLAG(), TRACK.to - 1, 99) };
      return [flag, ...RACERS.map(({ y, color, pace }, i) => ({
        y,
        draw(painter) {
          const x = TRACK.from + 4 + far * pace * (TRACK.to - TRACK.from);
          painter.rect(TRACK.from, y, x - TRACK.from - 3, 1, 'rgba(215, 240, 236, .6)');
          const stretch = isStill ? 0 : Math.sin(t * 2 + i * 2) * 0.4;
          painter.stamp(toRight(color), x - 5 + stretch, y - 7);
          painter.rect(x - 3, y - 4, 1, 3, '#ffffff');
        },
      }))];
    },

    drawInFront(painter, show) {
      if (show.end) {
        if (show.isMorningAfter) return;
        fallsOf(show).filter(({ fallen }) => fallen < 1).forEach(({ i, from, y }) => stampClimber(painter, i, { ...from, y }));
        if (show.end !== 'well' && show.since < 10) drift(painter, show.t, { count: show.end === 'bad' ? 34 : 16, colors: ['#ffffff', PALETTE.plaster[4], PALETTE.plaster[3]], down: 16, sway: 5, seed: 6, size: 2 }); // papers that say who owns what
        if (show.end === 'bad') wash(painter, '24, 14, 46', 0.22 * smooth(clamp((show.since - 2) / 2, 0, 1)));
        return;
      }
      if (show.day >= 2) onKing(painter, ({ head }) => head(toRight(show.day % SHELLS.length), 6, -2)); // it has found the highest place of all
      if (show.day >= 3) painter.stamp(climbing(3), 63, 44);
    },

    // By night only the trails can be seen.
    drawInDark(painter, show, darkness) {
      if (show.end || darkness < 0.2) return;
      painter.faded(darkness * 0.8, () => Array.from({ length: countOf(show) }, (_, i) => drawTrail(painter, i, placeOf(i, show), show.t)));
    },
  };
})();
