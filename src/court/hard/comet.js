// The comet. On the first day it is a small star with hair in the window beside the throne, on the last one its tail goes through all the
// windows. The nearer it is, the stranger is the light of the evening. In the hall stand more bundles every day, and more and more things
// have a label: sold. In the end even the throne has one.
(() => {
  const { HALL_WINDOWS, roomLayer, drawnOnce, inHall, onGlass, drawLeaving, wash, mix } = hardKit;
  const LIGHT_OF_COMET = '120, 255, 214';
  const TAIL = ['#3f6fb0', '#5fb8c8', '#a8f0dc', '#ffffff'];
  const HEAD = ['#5fb8c8', '#a8f0dc', '#ffffff', '#fff8c8', '#ffffff'];
  const DIRECTION = { x: 0.96, y: -0.28 }; // of the tail
  const SIZES = 24; // so many drawings between the smallest and the largest
  const RADIUS = { small: 1.2, large: 12.5 };
  const PASSING = 3; // seconds

  const drawComet = drawnOnce((size) => {
    const radius = mix(RADIUS.small, RADIUS.large, size / SIZES);
    const length = 9 + size * 6.2;
    const middle = { x: 16, y: 66 };
    const layer = new PixelLayer(190, 90);
    for (let y = 0; y < layer.height; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const [dx, dy] = [x - middle.x, y - middle.y];
        const along = dx * DIRECTION.x + dy * DIRECTION.y;
        const across = Math.abs(dx * DIRECTION.y - dy * DIRECTION.x);
        const wide = radius * (1 + (along / length) * 1.1);
        if (along < 0 || along > length || across > wide) continue;
        const strands = 0.75 + 0.25 * Math.sin(across * 1.7 + along * 0.05);
        const strength = (1 - along / length) * (1 - (across / wide) ** 2) * strands;
        if (strength > ditherAt(x, y) * 0.55) layer.dot(x, y, toneAt(TAIL, strength, x, y, 0.8));
      }
    }
    layer.blob(middle.x, middle.y, radius, radius, HEAD, 0.35);
    return { layer, middle, radius };
  });

  // It comes a little nearer in the course of the day as well.
  function placeOf({ day, stage, end, since, isMorningAfter }) {
    if (isMorningAfter) return null;
    const near = clamp(stage - 0.2 + daylight.share * 0.1, 0, 1);
    const place = { x: 83 - near * 3, y: 26 + near * 9 + day * 0.3, size: Math.round(near * SIZES) };
    if (!end) return place;
    const gone = shareOf(since, 0.4, PASSING);
    if (gone === 1) return null;
    return { x: place.x - 20 + gone * gone * 190, y: place.y + 4 - Math.sin(gone * Math.PI) * 14, size: SIZES };
  }
  function stampComet(painter, show) {
    const place = placeOf(show);
    if (!place) return;
    const { layer, middle, radius } = drawComet(place.size);
    [2.6, 1.8].forEach((far) => painter.rect(place.x - radius * far, place.y - radius * far, radius * far * 2, radius * far * 2, `rgba(${LIGHT_OF_COMET}, .1)`));
    painter.stamp(layer, place.x - middle.x, place.y - middle.y);
    if (show.isStill) return;
    for (let i = 0; i < place.size; i += 1) { // sparks that stay behind
      const age = (show.t * 0.4 + noiseAt(i, 1)) % 1;
      painter.faded(1 - age, () => painter.rect(place.x + radius + age * place.size * 3.4, place.y - age * place.size + (noiseAt(i, 2) - 0.5) * radius * 2.2, 1, 1, '#ffffff'));
    }
  }

  // The light that falls through the windows on the floor.
  const drawFloorLight = roomLayer((layer) => {
    HALL_WINDOWS.forEach(({ x }) => {
      for (let y = 74; y < VIEW.height; y += 1) {
        const middle = x + (y - 74) * 0.55;
        const half = 9 + (y - 74) * 0.18;
        for (let across = Math.round(middle - half); across < middle + half; across += 1) if (ditherAt(across, y) < 0.8) layer.dot(across, y, `rgb(${LIGHT_OF_COMET})`);
      }
    });
  });

  // ---- what people have packed, and what they have sold
  const BUNDLES = [
    ['....nN....', '..nnnNNN..', '.rRrrrrRr.', 'rrrrRrrrrr', 'rWrrrrWrrR', 'rrrWrrrrrR', '.RrrrrrRR.'],
    ['...mmmm...', '..m....m..', 'nnnnnnnnnn', 'nNNNyyNNNm', 'nNNNyyNNNm', 'nNNNNNNNNm', 'mmmmmmmmmm'],
    ['....yy....', '...y..y...', '...yyyy...', '..gyYyyg..', '..yYyyyy..', '..yYyyyy..', '..yyyyyg..', 'gggggggggg'],
    ['.nn....nn.', '.nN....nN.', '.nNnnnnNN.', '.nN....nN.', '.nNnnnnNN.', '.nbBbBbBN.', '.nN....nN.', '.nN....nN.', '.nN....nN.'],
    ['..bbbbbb..', '.bCBbbBCb.', 'bbbbbbbbbb', 'yyyyyyyyyy', 'bbbbbbbbbb', '.BBBBBBBB.'],
    ['..mmmmm...', '..k...k...', 'ddddddddd.', 'dDDDDDDDe.', 'dWWDDDDDe.', 'dWkDDDDDe.', 'eeeeeeeee.'],
  ].map((rows) => inHall(rows));
  const PILE = [[94, 82, 0], [103, 80, 1], [133, 81, 2], [139, 83, 0], [162, 80, 3], [170, 82, 4], [97, 85, 5], [128, 84, 1], [194, 81, 0], [201, 83, 5], [178, 84, 2], [108, 84, 4], [152, 82, 5]];
  const SOLD = drawnOnce(() => {
    const layer = new PixelLayer(19, 9);
    layer.outlined((part) => part.map(['WWWWWWWWWWWWWWWWW', 'WqqqWqqqWqWWWqqWW', 'WqWWWqWqWqWWWqWqW', 'WqqqWqWqWqWWWqWqW', 'WWWqWqWqWqWWWqWqW', 'WqqqWqqqWqqqWqqWW', 'wwwwwwwwwwwwwwwww'], HARD_INK, 1, 1));
    return layer;
  });
  const LABELS = [[131, 50], [98, 60], [164, 48], [82, 66], [148, 66], [46, 77]]; // the last one hangs on the throne

  HARD_SCENES.comet = {
    picture: ['..........bcW', '........bcbcW', '......bcWbcW.', '....bcWcWWc..', '...bWWcWWb...', '..WYYWWcb....', '.WYYYYWb.....', '.YYYYYYW.....', '.YYYYYYW.....', '.WYYYYW......', '..WYYW.......'],
    thing: ['...W...', '..WcW..', '.WcYcW.', '..ccc..', 'OOOOOOO', '.oOOOo.', '.oOOOo.', '..ooo..'],
    heard: ['cometsong', 0.3],
    sounds: { well: ['cheer', 0.4], dear: ['whoosh', 0.6], bad: ['downfall', 0.45] },

    drawBehindHills(painter, show) {
      const place = placeOf(show);
      if (place) painter.rect(0, VIEW_ROWS.first, VIEW.width, VIEW_ROWS.count, `rgba(38, 30, 92, ${0.2 + place.size / SIZES * 0.5})`); // the sky is darker the nearer it is
      stampComet(painter, show);
    },

    drawBehindTown(painter, { end, since }) {
      if (end === 'bad') drawLeaving(painter, since, 12);
    },

    drawInNightSky(painter, show, darkness) {
      painter.within(0, VIEW_ROWS.first, VIEW.width, 30, () => painter.faded(darkness, () => stampComet(painter, show)));
    },

    drawOnWall(painter, show) {
      const count = show.end === 'well' ? 0 : show.end ? 3 : Math.round(show.stage * LABELS.length) - (show.stage < 0.5 ? 1 : 0);
      LABELS.slice(0, count).filter(([x]) => x > 60).forEach(([x, y]) => painter.stamp(SOLD(), x - 9, y - 4));
      const place = placeOf(show);
      if (place && kingdom.game.viewDarkness < 0.5) onGlass(painter, 38, () => painter.faded(0.6, () => stampComet(painter, show))); // so bright that the glass hardly dims it
      if (place) painter.faded(0.05 + (place.size / SIZES) * 0.26, () => painter.stamp(drawFloorLight()));
    },

    drawBehindPeople(painter, { day, stage, end, isMorningAfter }) {
      const count = end === 'well' ? 0 : end === 'bad' ? 2 : end ? (isMorningAfter ? 3 : 7) : Math.min(PILE.length, day * 2 + Math.round(stage * 4));
      PILE.slice(0, count).sort((a, b) => a[1] - b[1]).forEach(([x, y, kind]) => {
        const layer = BUNDLES[kind]();
        drawShadow(painter, x, y, 5, 0.2);
        painter.stamp(layer, x - layer.width / 2, y - layer.height + 1);
      });
    },

    drawInFront(painter, show) {
      const place = placeOf(show);
      const [x, y] = LABELS.at(-1);
      if (!show.end && show.stage === 1) painter.stamp(SOLD(), x - 9, y - 4);
      if (place) wash(painter, LIGHT_OF_COMET, 0.02 + (place.size / SIZES) * (0.06 + daylight.share * 0.1));
      if (!show.end || show.isMorningAfter) return;
      const flash = arch(shareOf(show.since, 1.4, 1.4));
      if (flash > 0 && !show.isStill) wash(painter, '230, 255, 240', flash * 0.5);
      const fallen = shareOf(show.since, 2, 1.1);
      if (show.end === 'well' && fallen > 0 && !show.isStill) this.drawPiece(painter, fallen, show.since - 3.1);
      if (show.end === 'bad') wash(painter, '24, 14, 46', 0.24 * smooth(clamp((show.since - 3) / 2, 0, 1)));
    },

    // A piece comes in through the window, and lands where it will stay.
    drawPiece(painter, fallen, after) {
      const { x, y } = KEEPSAKE_SPOTS[HARD_TIMES.comet.keepsake.fact];
      const from = { x: 190, y: 26 };
      const at = { x: from.x + (x - from.x) * fallen, y: from.y + (y - 6 - from.y) * fallen - Math.sin(fallen * Math.PI) * 9 };
      if (fallen < 1) {
        for (let i = 0; i < 9; i += 1) painter.faded(1 - i / 9, () => painter.rect(at.x + i * 3, at.y + i * 0.5, 2, 1, i < 3 ? '#ffffff' : '#a8f0dc'));
        painter.rect(at.x - 1, at.y - 1, 3, 3, '#ffffff');
      } else if (after < 1.5) {
        for (let i = 0; i < 14; i += 1) {
          const far = 2 + after * 12 * (0.4 + noiseAt(i, 4));
          painter.faded(clamp(1 - after / 1.5, 0, 1), () => painter.rect(at.x + Math.cos(i * 0.45) * far, at.y + Math.sin(i * 0.45) * far, 1, 1, i % 2 ? '#fff8c8' : '#a8f0dc'));
        }
      }
    },

    drawInDark(painter, show, darkness) {
      const place = placeOf(show);
      if (!place || darkness === 0) return;
      painter.faded(darkness * (0.08 + (place.size / SIZES) * 0.3), () => painter.stamp(drawFloorLight()));
    },
  };
})();
