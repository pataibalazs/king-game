// The long frost. Snow climbs up the windows from day to day, the panes grow ice flowers, everybody has a scarf and one sees their
// breath, the king sits under a blanket, and an iron basket in which chairs burn warms the hall. How high its fire is depends on what
// he has done for the town. And from the second day on somebody small and white walks over the hill, always around the town.
(() => {
  const { HALL_WINDOWS, roomLayer, drawnOnce, inHall, bare, eachPane, everybody, onKing, drawLeaving, drift, wash, mix } = hardKit;
  const SNOW_COLORS = ['#ffffff', '#e6eeff', '#c3d2f2', '#9db2e0'];
  const HEAP = { low: 5, high: 31 }; // squares, on the first and on the last day
  const MELTING = 4.5; // seconds

  // How deep the winter is, from 0 to 1. After the last answer it goes, or it does not.
  const depthOf = ({ stage, end, since }) => {
    if (!end) return stage;
    const left = { well: 0, dear: 0.3, bad: 0.55 }[end];
    return mix(1, left, since / MELTING);
  };

  const drawHeap = roomLayer((layer, height) => {
    HALL_WINDOWS.forEach((win) => eachPane(win, (x, y) => {
      const top = win.base - height - Math.round(Math.sin(x * 0.35 + win.x) * 1.6 + noiseAt(x, win.x) * 1.4 + Math.abs(x - win.x) * 0.22);
      if (y < top) return;
      const depth = y - top;
      layer.dot(x, y, SNOW_COLORS[depth < 2 ? 0 : clamp(Math.floor(depth / 9 + noiseAt(x, y, 4) * 1.3), 1, 3)]);
    }));
  });
  const heapOf = (depth) => Math.round(mix(HEAP.low, HEAP.high, depth) * Math.min(1, depth * 4));
  const FLOWER = ['...c...', '.c.W.c.', '..WcW..', 'cWcWcWc', '..WcW..', '.c.W.c.', '...c...'];
  const flower = bare(FLOWER);
  const drawIce = roomLayer((layer, level) => {
    HALL_WINDOWS.forEach((win) => {
      eachPane(win, (x, y, distance) => {
        const reach = level * 1.1 + noiseAt(Math.floor(x / 2), Math.floor(y / 2), 5) * level * 0.9;
        if (distance < reach && noiseAt(x, y, 6) < 0.86 - distance * 0.1) layer.dot(x, y, distance < reach * 0.45 ? '#e6eeff' : '#b9cdf4');
      });
      for (let i = 0; i < level * 2; i += 1) {
        const y = win.top + 7 + Math.floor(noiseAt(i, win.x, 7) * 34);
        layer.stamp(flower(), win.x + (i % 2 ? 1 : -1) * Math.round(3 + noiseAt(i, win.x, 8) * 5) - 3, y);
      }
    });
    layer.context.globalCompositeOperation = 'destination-in'; // no flower grows over the frame
    const panes = new PixelLayer(VIEW.width, VIEW.height);
    HALL_WINDOWS.forEach((win) => eachPane(win, (x, y) => panes.dot(x, y, '#ffffff')));
    layer.stamp(panes);
    layer.context.globalCompositeOperation = 'source-over';
  });
  // Icicles under the ledge, and the snow that has come in under the windows.
  const drawInside = roomLayer((layer, level) => {
    for (let x = 72; x < VIEW.width; x += 1) {
      const length = Math.round((noiseAt(x, 1, 9) ** 2) * level * 3.2);
      if (x % 2 === 0 || length < 2) continue;
      layer.rect(x, 10, 1, length, '#b9cdf4');
      layer.rect(x, 10, 1, Math.ceil(length / 2), '#ffffff');
    }
    if (level < 2) return;
    HALL_WINDOWS.forEach((win) => {
      for (let x = win.x - 13; x <= win.x + 13; x += 1) {
        const height = Math.round(level * 1.5 * (1 - Math.abs(x - win.x) / 14) + noiseAt(x, 2, 9) * 1.4);
        layer.rect(x, 76 - height, 1, height, '#c3d2f2');
        layer.rect(x, 76 - height, 1, Math.min(1, height), '#ffffff');
      }
    });
  });

  // ---- the iron basket and its fire
  const BASKET = inHall(['1.........1', '21212121212', '1.1.1.1.1.1', '21212121212', '.1.1.1.1.1.', '..2121212..', '....111....', '...1.1.1...', '..1..1..1..']);
  const CHAIR = inHall(['m...', 'nm..', '.nm.', 'nnnm', '.m.n', '.n.m']);
  const FLAMES = [
    ['.....Y.....', '..Y.oaY..Y.', '.Yo.oao.oY.', '.oaooaaooao', 'ooaaaYaaaoo', 'OoaaYYYaaoO'].map((row) => row.padEnd(11, '.')),
    ['....Y......', '.Y..aoY.Y..', '.oY.oao.oo.', 'ooaooaaoaoo', '.oaaaYYaao.', 'OoaaYYYaaoO'],
  ].map((rows) => bare(rows));
  const FIRE_AT = { x: 98, y: 80 };
  function drawBasket(painter, { t, share, end, since, isStill }) {
    const { x, y } = FIRE_AT;
    const height = end === 'bad' ? mix(0.5, 0, since / 2) : end ? 0.7 : 0.4 + share * 0.9;
    drawShadow(painter, x, y, 7, 0.25);
    painter.stamp(CHAIR(), x - 5, y - 17);
    if (height > 0.05) {
      const flame = FLAMES[isStill ? 0 : Math.floor(t * 7) % 2]();
      const rows = Math.round(6 * height);
      painter.within(x - 9, y - 30, 20, 30 - 8, () => {
        painter.stamp(flame, x - 5, y - 9 - rows);
        if (height > 0.9) painter.stamp(flame, x - 5 + (isStill ? 0 : Math.floor(t * 5) % 2), y - 8 - 6);
      });
      painter.faded(0.1 * height, () => [16, 12, 8].forEach((radius) => painter.rect(x - radius, y - 12 - radius, radius * 2, radius * 2, '#ffb24a')));
    }
    painter.stamp(BASKET(), x - 6, y - 10);
  }

  // ---- scarves, the blanket and the breath
  const SCARF_COLORS = ['red', 'gold', 'green', 'blue', 'purple', 'orange'];
  const scarves = new Map();
  function scarfOf(color, side) {
    const key = `${color}${side}`;
    if (!scarves.has(key)) {
      const [dark, middle, light] = [1, 2, 3].map((tone) => PALETTE[color][tone]);
      const layer = new PixelLayer(16, 12);
      layer.outlined((part) => part.map(['.LLLLLLLLL.', 'MMLLMMLLMMd', '.dMMddMMdd.', '........LM.', '........Md.', '........LM.', '........Md.', '........d.d'], { L: light, M: middle, d: dark }, 2, 1, side < 0));
      scarves.set(key, layer);
    }
    return scarves.get(key);
  }
  const hasScarf = ({ isUpright, look }) => isUpright && !look.id?.startsWith('hard-frost');
  function drawScarf(painter, { neck, side, visitor, dim }) {
    const color = SCARF_COLORS[Math.floor(noiseAt(visitor.request.name.length, visitor.request.name.charCodeAt(0)) * SCARF_COLORS.length)];
    stampShaded(painter, scarfOf(color, side), neck.x - 8, neck.y - 1, dim);
  }
  const BREATH = { every: 3.4, seconds: 1.5 };
  function drawBreath(painter, x, y, side, time) {
    const share = shareOf(time % BREATH.every, 0, BREATH.seconds);
    if (share === 0 || share === 1) return;
    const far = side * (2 + share * 6);
    painter.faded(0.75 * (1 - share), () => {
      const size = 2 + Math.round(share * 3);
      painter.rect(x + far - size / 2, y - share * 3 - size / 2, size, size - 1, '#ffffff');
      painter.rect(x + far + side * 2, y - share * 4 - 1, 2, 2, '#dfe9ff');
    });
  }

  // An old blanket out of patches. His beard hangs over it.
  const BLANKET_EDGE = [7, 5, 4, 3, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
  const drawBlanket = drawnOnce(() => {
    const layer = new PixelLayer(26, 40);
    const patches = [PALETTE.blue, PALETTE.plaster, PALETTE.brown, PALETTE.teal, PALETTE.plaster];
    layer.outlined((part) => BLANKET_EDGE.forEach((edge, row) => {
      for (let x = edge; x < 24 - edge; x += 1) {
        const isBeard = row < 5 && Math.abs(x - 11) < 5 - row;
        if (isBeard) continue;
        const patch = patches[(Math.floor((x + 1) / 6) * 2 + Math.floor(row / 5) * 3) % patches.length];
        const isSeam = (x + 1) % 6 === 0 || row % 5 === 4;
        const tone = x > 17 ? 1 : 2;
        part.dot(x + 1, 20 + row, isSeam ? patch[tone - 1] : row % 5 === 0 ? patch[tone + 1] : patch[tone]);
      }
      if (row === BLANKET_EDGE.length - 1) for (let x = 0; x < 24; x += 2) part.dot(x + 1, 21 + row, PALETTE.gold[2]);
    }));
    return layer;
  });

  // ---- the one who walks around the town
  const WOMAN = bare(['..W..', '.WvW.', '.WWW.', 'WWWWW', 'cWWWW', 'cWWWc', 'WWcWW', 'cWWWc']);
  function drawWoman(painter, { t, day, isStill }) {
    const isHere = kingdom.game.queue.everyone().some(({ request }) => request.id === 'special:hard:frost-queen');
    if (day < 1 || isHere) return;
    const x = isStill ? 118 : 72 + ((t * 1.7 + day * 47) % 128);
    const y = ridgeTop(Math.round(x + 2)) - 7;
    painter.rect(x - 2, y + 2, 2, 3, `rgba(150, 230, 255, ${isStill ? 0.8 : 0.55 + 0.35 * Math.sin(t * 3)})`);
    painter.stamp(WOMAN(), x, y);
  }

  // ---- what it leaves: water, or flowers
  const SNOWDROP = inHall(['..l..', '.lWW.', '.lWWW', '.l.W.', '.L...', 'LLl..', '.LL..']);
  const PUDDLES = [[104, 91, 9], [143, 86, 7], [176, 95, 10], [120, 104, 6]];
  const BUCKET = inHall(['1.....1', '2333332', '.23332.', '.23332.', '.23332.', '..222..']);
  function drawDrops(painter, { t, isStill }) {
    PUDDLES.forEach(([x, y, radius], i) => {
      for (let row = -1; row <= 1; row += 1) painter.rect(x - radius + Math.abs(row) * 2, y + row, (radius - Math.abs(row) * 2) * 2, 1, 'rgba(170, 205, 245, .55)');
      if (isStill) return;
      const fallen = ((t * 0.7 + i * 0.31) % 1) * 1.4;
      if (fallen < 1) painter.rect(x, 11 + fallen * fallen * (y - 12), 1, 2, '#cfe2ff');
      else painter.rect(x - 2 - (fallen - 1) * 5, y - 1, 5 + (fallen - 1) * 10, 1, 'rgba(255, 255, 255, .7)');
    });
  }

  HARD_SCENES.frost = {
    picture: ['......c......', '...c..W..c...', '....W.W.W....', '.c...WWW...c.', '..W...W...W..', '...WW.W.WW...', 'cWWWWWcWWWWWc', '...WW.W.WW...', '..W...W...W..', '.c...WWW...c.', '....W.W.W....', '...c..W..c...', '......c......'],
    thing: ['.gyg.', '.y.y.', 'gGGGg', 'yaYay', 'yYWYy', 'yaYay', 'gGGGg'],
    heard: ['icewind', 0.35],
    sounds: { well: ['shimmer', 0.5], dear: ['bubble', 0.5], bad: ['downfall', 0.45] },

    // A dark sky lets one see how white it is.
    drawBehindHills(painter, show) {
      painter.rect(0, VIEW_ROWS.first, VIEW.width, VIEW_ROWS.count, `rgba(44, 58, 118, ${0.5 * depthOf(show)})`);
    },

    drawBehindTown(painter, show) {
      const { town } = kingdom.game;
      painter.faded(Math.min(1, 0.45 + depthOf(show)) * (show.end === 'well' ? depthOf(show) : 1), () => painter.stampRows(town.layersFor('winter').hills, VIEW_ROWS.first, VIEW_ROWS.count));
      drawWoman(painter, show.end ? { ...show, day: 0 } : show);
    },

    drawOverTown(painter, show) {
      const { town } = kingdom.game;
      const depth = depthOf(show);
      if (depth === 0) return;
      if (this.standsIn !== town.present) Object.assign(this, { standsIn: town.present, whiteTown: buildTownLayer(town.present, 'full') });
      painter.faded(Math.min(1, 0.45 + depth) * (show.end === 'well' ? depth : 1), () => {
        painter.stampRows(this.whiteTown, VIEW_ROWS.first, VIEW_ROWS.count);
        painter.stampRows(town.layersFor('winter').nearTrees, VIEW_ROWS.first, VIEW_ROWS.count);
      });
      if (show.end === 'bad') drawLeaving(painter, show.since, 11, ridgeTop);
      if (!show.end || show.end === 'bad') drift(painter, show.t, { count: 40 + Math.round(depth * 70), colors: SNOW_COLORS, down: 13, aside: -5 - depth * 12, top: 11, height: 60 });
      painter.faded(Math.min(1, depth * 2), () => painter.stamp(drawIce(Math.ceil(depth * 4))));
      painter.stamp(drawHeap(heapOf(depth)));
    },

    drawOnWall(painter, show) {
      const depth = depthOf(show);
      if (depth < 0.05) return;
      painter.faded(0.62, () => painter.stamp(drawHeap(heapOf(depth)))); // so high that one hardly sees the bars any more
      painter.faded(0.4, () => painter.stamp(drawIce(Math.ceil(depth * 4))));
      painter.stamp(drawInside(Math.ceil(depth * 4)));
    },

    drawBehindPeople(painter, show) {
      if (show.end === 'well') {
        const grown = show.isMorningAfter ? 1 : clamp((show.since - 2) / 3, 0, 1);
        for (let i = 0; i < 11; i += 1) {
          const x = 92 + i * 10 + Math.round(noiseAt(i, 5) * 5);
          const up = Math.round(clamp(grown * 2 - noiseAt(i, 6), 0, 1) * 9);
          painter.within(x - 2, 60, 12, 17, () => painter.stamp(SNOWDROP(), x, 77 - up));
        }
        return;
      }
      if (show.end === 'dear') {
        drawDrops(painter, show);
        painter.stamp(BUCKET(), PUDDLES[0][0] - 4, PUDDLES[0][1] - 7);
      }
      drawBasket(painter, show);
    },

    standing(show) {
      if (depthOf(show) < 0.2) return [];
      return everybody().filter(({ visitor }) => !kingdom.game.queue.leaving.includes(visitor)).filter(hasScarf).map((person) => ({ y: person.y + 0.01, draw: (painter) => drawScarf(painter, person) }));
    },

    drawInFront(painter, show) {
      const depth = depthOf(show);
      if (depth < 0.05) {
        wash(painter, '255, 226, 140', 0.1);
        return;
      }
      if (show.day > 0 || show.end) onKing(painter, ({ body }) => body(drawBlanket(), -1, 0));
      const people = everybody();
      people.filter(({ visitor }) => kingdom.game.queue.leaving.includes(visitor)).filter(hasScarf).forEach((person) => drawScarf(painter, person));
      wash(painter, '110, 160, 255', 0.06 + depth * 0.1);
      if (show.end === 'bad' && !show.isMorningAfter) wash(painter, '20, 24, 60', 0.2 * smooth(clamp(show.since / 2, 0, 1)));
      if (show.isStill || show.end === 'well') return;
      people.forEach(({ mouth, side }, i) => drawBreath(painter, mouth.x, mouth.y, side, show.t + i * 1.1));
      drawBreath(painter, 53, 47, 1, show.t + 2);
    },

    drawInDark(painter, show, darkness) {
      if (darkness === 0 || show.end) return;
      const { x, y } = FIRE_AT;
      painter.faded(0.1 * darkness * (0.5 + show.share), () => [30, 24, 18, 12].forEach((radius) => painter.rect(x - radius, y - 12 - radius * 0.7, radius * 2, radius * 1.4, '#ffb24a')));
    },
  };
})();
