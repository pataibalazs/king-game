// Trouble at the river: the dam has four gaps, and the water rises. The king runs along the plank and drops into them
// whatever the town can spare: bags of sand, a sofa, a very big cheese. See TroublePlace in fire.js.
Object.assign(PLACES, { flood: { title: 'The river comes!', light: { x: 86, y: 40 } } });
Object.assign(BACKGROUND, { flood: { 'music-day': 0.08, harbour: 0.7 } });
{
  const GAPS = [38, 70, 102, 134]; // their middles
  const GAP = { half: 10, top: 52, bottom: 90, full: 35 };
  const PLANK_Y = 50;
  const FLOOD_SECONDS = 32;
  const FLOOD_KING = { speed: 96, held: 31 }; // squares per second; how high over his feet he holds things
  const THROWER = { x: 161, y: 50 };
  const DROP = { hold: 0.05, gravity: 560, pose: 0.28 };
  // by the turn: how high the water comes, and how often and how high a wave comes to one of the gaps
  const LEVEL = { start: -3, most: [27, 28, 29], waves: [6.4, 4.8, 3.8], wave: [3.5, 4.5, 5.5] };
  const WAVE_LENGTH = 1.7; // seconds
  const LEAK_COST = 0.0042; // per second and square of water over the edge
  const MOPPER = { hair: 'black', skin: 'tan', top: 'pink', skirt: true, apron: true, hat: 'scarf', scarf: 'blue' };
  const WAITER = { hair: 'grey', top: 'teal', legs: 'black', mustache: 'grey' };
  const WAITER_X = 156;
  const HELPER = { hair: 'orange', skin: 'skin', top: 'gold', legs: 'blue', hat: 'cap', capColor: 'brown' };

  // ---- what the town can spare: at most 20 squares wide
  const THINGS = {
    bags: { height: 6, sound: ['boot', -6], draw(part) {
      const { plaster, wood } = PALETTE;
      [[0, 10], [10, 10]].forEach(([x, width]) => {
        part.rect(x, 1, width, 4, plaster[2]);
        part.rect(x + 1, 0, width - 2, 6, plaster[2]);
        part.rect(x + 1, 0, width - 3, 1, plaster[4]);
        part.rect(x, 1, 2, 3, plaster[3]);
        part.rect(x + 1, 5, width - 2, 1, plaster[0]);
        part.rect(x + width - 1, 1, 1, 4, plaster[1]);
        part.rect(x + 4, 2, 2, 2, wood[2]);
      });
    } },
    cheese: { height: 11, sound: ['log1', -4], draw(part) {
      const { gold, orange } = PALETTE;
      part.rect(1, 1, 18, 9, gold[3]);
      part.rect(0, 3, 20, 5, gold[3]);
      part.rect(2, 0, 16, 1, gold[4]);
      part.rect(1, 1, 17, 2, gold[4]);
      part.rect(1, 9, 18, 2, gold[1]);
      part.rect(17, 3, 3, 6, gold[2]);
      [[4, 4, 3], [9, 6, 2], [13, 4, 2], [7, 3, 1], [15, 7, 2], [2, 7, 2]].forEach(([x, y, size]) => {
        part.rect(x, y, size, size, orange[1]);
        part.rect(x, y + size - 1, size, 1, orange[2]);
      });
    } },
    sofa: { height: 11, sound: ['sit', -4], draw(part) {
      const { red, wood } = PALETTE;
      part.rect(2, 0, 16, 6, red[2]);
      part.rect(3, 0, 14, 1, red[4]);
      [5, 10, 14].forEach((x) => part.dot(x, 3, red[1]));
      part.rect(3, 5, 14, 3, red[3]);
      part.rect(3, 5, 14, 1, red[4]);
      part.rect(10, 5, 1, 3, red[1]);
      [0, 16].forEach((x) => { part.rect(x, 3, 4, 6, red[3]); part.rect(x, 3, 4, 1, red[4]); part.rect(x + 3, 4, 1, 5, red[1]); });
      part.rect(1, 8, 18, 1, red[1]);
      [1, 17].forEach((x) => part.rect(x, 9, 2, 2, wood[2]));
    } },
    bath: { height: 10, sound: ['armour', -5], draw(part) {
      const { white, gold, blue } = PALETTE;
      part.rect(0, 1, 20, 2, white[4]);
      part.rect(1, 3, 18, 4, white[3]);
      part.rect(2, 7, 16, 1, white[2]);
      part.rect(3, 8, 14, 1, white[1]);
      part.rect(14, 3, 4, 4, white[2]);
      part.rect(4, 0, 4, 1, blue[4]);
      [2, 15].forEach((x) => part.rect(x, 8, 3, 2, gold[2]));
    } },
    drawers: { height: 9, sound: ['log2', -5], draw(part) {
      const { wood, gold } = PALETTE;
      part.rect(1, 0, 18, 9, wood[3]);
      part.rect(1, 0, 18, 1, wood[4]);
      [2, 11].forEach((x) => [2, 5].forEach((y) => {
        part.rect(x, y, 7, 3, wood[2]);
        part.rect(x, y, 7, 1, wood[1]);
        part.rect(x + 3, y + 1, 1, 1, gold[4]);
      }));
      part.rect(8, 6, 3, 2, PALETTE.rose[3]); // a sock looks out
    } },
    bed: { height: 5, sound: ['sit', 0], draw(part) {
      const { white, blue } = PALETTE;
      part.rect(0, 0, 20, 5, white[3]);
      for (let x = 1; x < 20; x += 4) part.rect(x, 0, 2, 5, blue[3]);
      part.rect(0, 4, 20, 1, white[1]);
      part.rect(0, 0, 20, 1, white[4]);
    } },
    pumpkin: { height: 11, sound: ['boot', -3], draw(part) {
      const { orange, leaf } = PALETTE;
      part.blob(10, 6, 9, 5, orange, 0.05);
      [5, 10, 15].forEach((x) => part.rect(x, 2, 1, 8, orange[1]));
      part.rect(9, 0, 3, 2, leaf[2]);
    } },
    books: { height: 7, sound: ['card', -7], draw(part) {
      [['red', 1, 17], ['blue', 0, 19], ['green', 2, 16]].forEach(([color, x, width], i) => {
        const y = 5 - i * 2;
        part.rect(x, y, width, 2, PALETTE[color][3]);
        part.rect(x, y + 1, width, 1, PALETTE[color][1]);
        part.rect(x + width - 5, y, 4, 2, PALETTE.white[3]);
      });
      part.rect(4, 0, 9, 1, PALETTE.gold[3]);
    } },
    piano: { height: 12, sound: ['pair', -9], draw(part) {
      const { black, white, gold } = PALETTE;
      part.rect(1, 0, 18, 12, black[2]);
      part.rect(1, 0, 18, 1, black[4]);
      part.rect(3, 2, 6, 3, black[1]);
      part.rect(11, 2, 6, 3, black[1]);
      part.rect(0, 6, 20, 3, black[3]);
      part.rect(1, 6, 18, 2, white[4]);
      for (let x = 2; x < 18; x += 3) part.rect(x, 6, 1, 1, OUTLINE);
      part.rect(9, 1, 2, 1, gold[3]);
      part.rect(1, 9, 18, 3, black[1]);
      part.rect(3, 9, 14, 2, black[0]);
    } },
    statue: { height: 8, sound: ['armour', -2], draw(part) { // of the king, and it is not the best one
      const { gold } = PALETTE;
      part.rect(0, 1, 3, 7, gold[1]);
      part.rect(3, 2, 10, 5, gold[3]);
      part.rect(3, 2, 10, 1, gold[4]);
      part.rect(3, 6, 10, 1, gold[1]);
      part.rect(5, 4, 6, 1, gold[2]);
      part.rect(13, 1, 5, 6, gold[3]);
      part.rect(13, 1, 5, 1, gold[4]);
      part.rect(14, 4, 3, 3, gold[2]);
      part.dot(16, 3, OUTLINE);
      [1, 3, 5].forEach((y) => part.rect(18, y, 2, 1, gold[4]));
      part.rect(18, 1, 1, 6, gold[3]);
    } },
  };
  const drawThingPicture = (height, draw) => outlinedThing(22, height + 2, (part) => {
    const thing = new PixelLayer(20, height);
    draw(thing);
    part.stamp(thing, 1, 1);
  });
  // The moment when something heavy lands.
  const flattened = (layer) => {
    const flat = new PixelLayer(layer.width + 2, layer.height - 2);
    flat.context.imageSmoothingEnabled = false;
    flat.context.drawImage(layer.canvas, 0, 0, flat.width, flat.height);
    return flat;
  };
  const THING_ORDER = ['bags', 'sofa', 'bags', 'cheese', 'drawers', 'bags', 'bath', 'bed', 'pumpkin', 'books', 'piano', 'bags', 'statue'];

  // ---- the scene
  const drawFloodFar = (isSunny) => (layer) => {
    const { blue, grey, leaf, grass, wood, stone } = PALETTE;
    const stops = isSunny ? [blue[3], blue[4], '#cfeef2', '#f9f0cf'] : [mixColors(grey[1], blue[1], 0.5), mixColors(grey[2], blue[2], 0.45), mixColors(grey[3], blue[3], 0.35), mixColors(grey[4], blue[4], 0.3)];
    for (let y = -CEILING_HEIGHT; y < 50; y += 1) for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(stops, (y + 6) / 52, x, y, 1));
    if (isSunny) drawRainbow(layer);
    const cloud = new PixelLayer(44, 20);
    cloud.stamp(drawCloud());
    if (!isSunny) { // rain clouds are grey, and lighter below
      cloud.context.globalCompositeOperation = 'source-atop';
      cloud.rect(0, 0, 44, 11, grey[2]);
      cloud.rect(0, 11, 44, 9, grey[3]);
    }
    [[-6, 4], [26, -3], [60, 6], [92, -4], [122, 5], [154, -2], [186, 7]].forEach(([x, y], i) => { if (!isSunny || i % 3 === 0) layer.stamp(cloud, x, y); });
    const dull = isSunny ? 0 : 0.34;
    const hill = mixRamp(grass, isSunny ? grass[2] : grey[1], dull);
    for (let x = 0; x < VIEW.width; x += 1) {
      const far = Math.round(34 - 3 * Math.sin(x / 24 + 1.6) - 2 * Math.sin(x / 11));
      layer.rect(x, far, 1, 14, hill[2]);
      layer.rect(x, far, 1, 1, hill[3]);
      const near = Math.round(41 - 2 * Math.sin(x / 30 + 4));
      layer.rect(x, near, 1, 8, hill[1]);
    }
    // the river, and trees that have wet feet
    const river = isSunny ? blue : mixRamp(blue, grey[1], 0.3);
    layer.rect(0, 45, VIEW.width, 50, river[2]);
    layer.rect(0, 45, VIEW.width, 1, river[4]);
    for (let i = 0; i < 40; i += 1) layer.rect(Math.floor(noiseAt(i, 3) * 200), 46 + Math.floor(noiseAt(i, 4) * 5), 4 + (i % 4), 1, river[i % 3 ? 3 : 1]);
    [[52, 47, 6], [61, 48, 5], [120, 47, 7], [152, 48, 6], [90, 46, 4]].forEach(([x, y, radius]) => {
      layer.rect(x, y - 6, 2, 6, wood[1]);
      layer.blob(x + 1, y - 8, radius, radius * 0.8, isSunny ? leaf : mixRamp(leaf, grey[1], 0.35), 0);
      layer.rect(x - 2, y, 6, 1, river[4]);
    });
    layer.outlined((part) => { // the chimney of somebody who has moved out already
      part.shape([[74, 47], [78, 40], [87, 40], [91, 47]], PALETTE.roof, 0);
      part.rect(84, 36, 3, 5, stone[3]);
    });
    layer.rect(72, 47, 21, 1, river[4]);
    // through the gaps one sees the wet slope behind the dam
    for (let y = GAP.top; y < GAP.bottom; y += 1) for (let x = 24; x < 150; x += 1) layer.dot(x, y, toneAt(mixRamp(grass, PALETTE.dirt[1], 0.55), 0.62 - (y - GAP.top) * 0.008, x, y, 0.8));
  };

  const drawRainbow = (layer) => {
    const { red, orange, gold, green, blue, purple } = PALETTE;
    const bands = [red[4], orange[4], gold[4], green[4], blue[4], purple[4]];
    for (let y = -CEILING_HEIGHT; y < 48; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const band = Math.floor((66 - Math.hypot(x - 116, y - 58)) / 2.5);
        if (band >= 0 && band < 6 && (x + y) % 2 === 0) layer.dot(x, y, bands[band]);
      }
    }
  };

  const isInGap = (x) => GAPS.some((middle) => x >= middle - GAP.half && x < middle + GAP.half);

  const drawDam = (layer) => {
    const { stone, wood, leaf, dirt, plaster, red, gold, roof, black } = PALETTE;
    const cobble = [stone[1], mixColors(stone[2], dirt[2], 0.3), mixColors(stone[3], plaster[1], 0.25), mixColors(stone[4], plaster[2], 0.35)];
    // the street: round stones in rows
    for (let y = GAP.bottom; y < VIEW.height; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const row = Math.floor((y - GAP.bottom) / 4);
        const along = (x + (row % 2) * 4 + Math.floor(noiseAt(row, 7) * 3)) % 8;
        const isSeam = (y - GAP.bottom) % 4 === 3 || along === 7;
        const stoneTone = noiseAt(Math.floor((x + (row % 2) * 4) / 8), row, 5);
        layer.dot(x, y, isSeam ? cobble[0] : cobble[(y - GAP.bottom) % 4 === 0 && along < 5 ? 3 : stoneTone > 0.6 ? 2 : 1]);
      }
    }
    layer.outlined((part) => {
      for (let y = GAP.top; y < GAP.bottom; y += 1) {
        for (let x = 0; x < VIEW.width; x += 1) {
          if (isInGap(x)) continue;
          const row = Math.floor((y - GAP.top) / 6);
          const along = (x + (row % 2 ? 6 : 0)) % 12;
          const isSeam = (y - GAP.top) % 6 === 5 || along === 11;
          const tone = 2 + Number(noiseAt(Math.floor((x + (row % 2 ? 6 : 0)) / 12), row, 2) > 0.45);
          let color = stone[isSeam ? 1 : tone];
          if (!isSeam && ((y - GAP.top) % 6 === 0 || along === 0)) color = stone[Math.min(4, tone + 1)];
          if (isInGap(x + 1) || isInGap(x + 2)) color = stone[1]; // the edges are broken
          if (isInGap(x - 1)) color = stone[4];
          part.dot(x, y, color);
        }
      }
    });
    for (let i = 0; i < 34; i += 1) {
      const x = Math.floor(noiseAt(i, 11) * VIEW.width);
      const y = 84 - Math.floor(noiseAt(i, 12) ** 2 * 24);
      if (!isInGap(x) && !isInGap(x + 3)) { layer.rect(x, y, 3, 2, leaf[2]); layer.dot(x + 1, y, leaf[3]); layer.rect(x + 1, y + 2, 1, 2, leaf[1]); }
    }
    GAPS.forEach((x) => layer.rect(x - GAP.half, GAP.bottom - 1, GAP.half * 2, 2, stone[0]));
    // the house of the sluice at the right, with a flag
    layer.outlined((part) => {
      drawBricks(part, 168, 26, 32, 26, plaster);
      part.shape([[164, 27], [184, 9], [204, 27]], roof, 0.02);
      part.rect(164, 26, 41, 2, wood[2]);
      part.rect(179, 38, 10, 14, wood[2]);
      part.rect(180, 39, 8, 13, black[0]); // the door is open, half of his things are outside
      part.rect(171, 32, 6, 7, black[1]);
      part.rect(192, 32, 6, 7, gold[4]);
      part.rect(184, 1, 1, 9, wood[3]);
      part.rect(185, 1, 7, 4, red[3]);
      part.rect(185, 1, 7, 1, red[4]);
    });
    // a lamp that burns by day, because it is so dark
    layer.outlined((part) => {
      part.rect(14, 70, 2, 32, black[2]);
      part.rect(12, 101, 6, 2, black[2]);
      part.rect(11, 62, 8, 8, gold[4]);
      part.rect(11, 60, 8, 2, black[3]);
      part.rect(11, 69, 8, 2, black[2]);
      part.rect(13, 58, 4, 2, black[3]);
    });
    layer.outlined((part) => { // a bench
      part.rect(180, 91, 24, 3, wood[3]);
      part.rect(180, 91, 24, 1, wood[4]);
      part.rect(180, 86, 24, 3, wood[3]);
      part.rect(180, 86, 24, 1, wood[4]);
      [182, 200].forEach((x) => part.rect(x, 86, 2, 14, wood[2]));
    });
  };

  const drawWalk = (layer) => {
    const { wood } = PALETTE;
    layer.outlined((part) => {
      part.rect(0, PLANK_Y, VIEW.width, 3, wood[3]);
      part.rect(0, PLANK_Y, VIEW.width, 1, wood[4]);
      part.rect(0, PLANK_Y + 2, VIEW.width, 1, wood[1]);
      for (let x = 11; x < VIEW.width; x += 23) part.rect(x, PLANK_Y, 1, 3, wood[1]);
    });
  };

  // A heap of things beside the thrower.
  const drawHeap = (layer) => {
    const { wood, stone, red, green, plaster } = PALETTE;
    layer.outlined((part) => {
      part.rect(188, 40, 12, 10, wood[2]);
      part.rect(188, 40, 12, 1, wood[4]);
      part.rect(190, 43, 8, 1, wood[1]);
      part.rect(176, 44, 13, 6, red[2]);
      part.rect(176, 44, 13, 1, red[4]);
      part.rect(191, 34, 6, 6, green[2]);
      part.rect(191, 34, 6, 1, green[4]);
      part.rect(180, 39, 5, 5, plaster[2]);
      part.rect(180, 39, 5, 1, plaster[4]);
      part.rect(193, 30, 2, 4, stone[3]);
    });
  };

  // ---- water
  const SHEET = { width: 20, height: 46, frames: 6, period: 12 };
  const drawSheet = (frame) => {
    const layer = new PixelLayer(SHEET.width, SHEET.height);
    const { blue } = PALETTE;
    for (let x = 0; x < SHEET.width; x += 1) {
      for (let y = 0; y < SHEET.height; y += 1) {
        const flow = Math.floor((y - (frame * SHEET.period) / SHEET.frames + SHEET.period * 9 + noiseAt(x, 6) * SHEET.period) % SHEET.period / 2);
        const tone = noiseAt(Math.floor(x / 2), flow, 3);
        layer.dot(x, y, y < 2 || tone > 0.86 ? '#ffffff' : tone > 0.56 ? blue[4] : tone > 0.2 ? blue[3] : blue[2]);
      }
    }
    return layer;
  };
  const drawFoam = (frame) => {
    const layer = new PixelLayer(28, 9);
    for (let i = 0; i < 26; i += 1) {
      const x = Math.floor(noiseAt(i, frame, 1) * 25);
      const high = Math.floor((1 - Math.abs(x - 12.5) / 14) * noiseAt(i, frame, 2) * 7);
      layer.rect(x, 7 - high, 3, 2, i % 3 ? '#ffffff' : PALETTE.blue[4]);
    }
    return layer;
  };
  const drawRain = () => {
    const layer = new PixelLayer(56, 56);
    for (let i = 0; i < 26; i += 1) {
      const [x, y] = [Math.floor(noiseAt(i, 1) * 55), Math.floor(noiseAt(i, 2) * 52)];
      layer.rect(x, y, 1, 2, PALETTE.blue[4]);
      layer.rect(x === 0 ? 55 : x - 1, y + 2, 1, 2, PALETTE.blue[4]);
    }
    return layer;
  };
  // The last wave of the river: it wants the king.
  const WAVE_SIZE = { width: 74, height: 60 };
  const drawBigWave = () => outlinedThing(WAVE_SIZE.width, WAVE_SIZE.height, (part) => {
    const { blue } = PALETTE;
    const { width, height } = WAVE_SIZE;
    for (let x = 1; x < width - 1; x += 1) {
      const far = (x - 40) / (x < 40 ? 21 : 15);
      const top = Math.round(height - 3 - 50 * Math.exp(-far * far) - 1.5 * Math.sin(x / 2.6));
      for (let y = Math.max(1, top); y < height; y += 1) {
        const stripe = Math.sin(x / 3.4 + (y - top) / 9 + far * 2); // the water runs up along the wave
        const tone = y < top + 3 ? '#ffffff' : blue[y < top + 7 || stripe > 0.72 ? 4 : stripe > -0.45 ? 3 : 2];
        part.dot(x, y, tone);
      }
    }
    // white fingers at the top reach for the king
    [[27, 13, 6], [23, 18, 5], [31, 8, 6], [36, 4, 5], [20, 25, 4], [43, 4, 4]].forEach(([x, y, size]) => {
      part.rect(x, y, size, 3, '#ffffff');
      part.rect(x - 2, y + 2, 3, 3, '#ffffff');
      part.rect(x + 1, y + 3, size - 1, 1, blue[4]);
    });
  });

  // ---- ducks, who have the day of their lives
  const DUCK_COLORS = { g: PALETTE.leaf[2], G: PALETTE.leaf[3], e: '#ffffff', y: PALETTE.gold[3], o: PALETTE.orange[2], w: PALETTE.white[4], v: PALETTE.white[2], u: PALETTE.white[1], b: PALETTE.brown[3], B: PALETTE.brown[4], r: PALETTE.red[3] };
  const DUCK_ROWS = ['......ggg...', '.....gGgeg..', '.....ggggyyy', '......ggggo.', '......www...', 'v....bBbbb..', 'vv.vvvBBbbb.', '.vwwwwwvbbb.', '..vwwwwvvb..'];
  const DUCK_LEGS = [['....o..o....', '....oo.oo...'], ['...o...o....', '...oo..oo...']];
  const DUCK_RING = '.rrwwrrwwrr.';
  const drawDuck = (legs, hasRing) => outlinedThing(14, 13, (part) => {
    part.map(DUCK_ROWS, DUCK_COLORS, 1, 1);
    if (legs !== null) part.map(DUCK_LEGS[legs], DUCK_COLORS, 1, 10);
    if (hasRing) part.map([DUCK_RING, DUCK_RING.replaceAll('r', 'x').replaceAll('w', 'v')], { ...DUCK_COLORS, x: PALETTE.red[2] }, 1, 8);
  });

  const drawUmbrella = () => outlinedThing(26, 26, (part) => {
    const { red, white, wood } = PALETTE;
    for (let x = 1; x < 25; x += 1) {
      const top = Math.round(1 + 9 * (1 - Math.sqrt(Math.max(0, 1 - ((x - 12.5) / 12.2) ** 2))));
      const panel = Math.floor((x - 1) / 5) % 2;
      part.rect(x, top, 1, 10 - top, panel ? white[3] : red[3]);
      part.rect(x, top, 1, 2, panel ? white[4] : red[4]);
      if (x > 18) part.rect(x, top + 1, 1, 9 - top, panel ? white[2] : red[2]);
    }
    part.rect(12, 9, 1, 15, wood[3]);
  });

  const drawMop = () => outlinedThing(24, 24, (part) => {
    const { wood, white } = PALETTE;
    part.line(3, 1, 17, 17, wood[3]);
    part.line(3, 2, 16, 17, wood[2]);
    [14, 16, 18, 20].forEach((x, i) => part.rect(x, 16, 2, 5 + (i % 2), i % 2 ? white[2] : white[3]));
  });

  ROOMS.flood = class FloodPlace extends TroublePlace {
    constructor(tools) {
      super('flood', tools, { rules: 'Tap a gap, and the king drops something in. Stay higher than the water!', startLabel: 'Hand me the sofa', seconds: FLOOD_SECONDS, spot: { x: 86, y: 34 } });
      this.rainy = buildScene(drawFloodFar(false), true, 0.3);
      this.sunny = buildScene(drawFloodFar(true), true, 0.1);
      this.walk = buildScene(drawWalk, true, 0.16);
      this.dam = buildScene(drawDam, true, 0.3);
      this.heap = buildScene(drawHeap, true, 0.2);
      this.pictures = Object.fromEntries(Object.entries(THINGS).map(([name, { height, draw }]) => [name, drawThingPicture(height, draw)]));
      this.flatPictures = Object.fromEntries(Object.entries(this.pictures).map(([name, picture]) => [name, flattened(picture)]));
      this.sheets = Array.from({ length: SHEET.frames }, (_, frame) => drawSheet(frame));
      this.foams = [0, 1, 2].map(drawFoam);
      this.rain = drawRain();
      this.bigWave = drawBigWave();
      this.umbrella = drawUmbrella();
      this.mop = drawMop();
      const both = (picture) => [picture, mirrored(picture)];
      this.duckPictures = [false, true].map((hasRing) => ({ swim: both(drawDuck(null, hasRing)), walk: [0, 1].map((legs) => both(drawDuck(legs, hasRing))) }));
      this.reset();
    }

    reset() {
      this.dry = 1;
      this.passed = 0; // seconds since the start
      this.gaps = GAPS.map((x) => ({ x, things: [], fill: 0, wet: 0, wave: null, jolt: 0, wasLeaking: false }));
      this.order = this.shuffled();
      this.king = { x: 86, way: 1, walked: 0, isRunning: false };
      this.goal = null; // the gap he runs to
      this.isOrdered = false; // whether he drops it there
      this.held = this.order.shift();
      this.coming = null; // the thing in the air on its way to him: { name, time, length }
      this.falling = []; // { name, x, y, speed, gap }
      this.dropped = 9; // seconds since the last drop
      this.untilWave = 5;
      this.nextWave = null;
      this.sun = 0;
      this.finale = null;
      this.ducks = [0, 1, 2, 3].slice(0, 2 + this.turn).map((i) => ({ x: 74 + i * 13, y: 99 + (i % 2) * 5, way: i % 2 ? -1 : 1, isMoving: false, phase: i * 1.7, walked: 0 }));
    }

    // Odd things come between the bags, never the same twice in a row.
    shuffled() {
      const start = Math.floor(Math.random() * THING_ORDER.length);
      return THING_ORDER.map((_, i) => THING_ORDER[(start + i * 5) % THING_ORDER.length]);
    }

    // ---- the player
    point(x) {
      if (this.isPlaying && !this.isOrdered) this.goal = this.gapAt(x);
    }

    gapAt(x) {
      return this.gaps.reduce((best, gap) => (Math.abs(gap.x - x) < Math.abs(best.x - x) ? gap : best));
    }

    tap(x) {
      if (!this.isPlaying || this.ending !== null) return;
      this.goal = x === undefined ? this.goal ?? this.gapAt(this.king.x) : this.gapAt(x);
      this.isOrdered = true;
    }

    press(key) {
      if (this.isPlaying) this.tap();
      else super.press(key);
    }

    hold(key, isDown) {
      const way = { ArrowLeft: -1, ArrowRight: 1 }[key];
      if (!way || !isDown || !this.isPlaying) return;
      const from = this.goal ?? this.gapAt(this.king.x);
      this.goal = this.gaps[clamp(this.gaps.indexOf(from) + way, 0, this.gaps.length - 1)];
      this.isOrdered = false;
    }

    // ---- the round
    get safe() {
      return this.dry;
    }

    // The water in front of a gap. It rises faster at the beginning, and never quite evenly.
    levelAt(gap) {
      if (this.passed === 0) return LEVEL.start;
      const share = Math.min(1, this.passed / (this.seconds - 3));
      const wave = gap.wave === null ? 0 : LEVEL.wave[this.turn] * arch(clamp(gap.wave / WAVE_LENGTH, 0, 1));
      return LEVEL.start + (LEVEL.most[this.turn] - LEVEL.start) * share + wave + 0.7 * Math.sin(this.time * 2 + gap.x);
    }

    play(delta) {
      this.passed += delta;
      this.sendWaves(delta);
      this.gaps.forEach((gap) => {
        const over = Math.min(9, this.levelAt(gap) - gap.fill);
        const isLeaking = over > 0.5;
        if (isLeaking && !gap.wasLeaking) this.startLeak(gap);
        gap.wasLeaking = isLeaking;
        if (!isLeaking) return;
        this.dry = Math.max(0, this.dry - over * LEAK_COST * delta);
        gap.wet = Math.min(1, gap.wet + over * 0.022 * delta);
      });
      this.countSeconds();
      if (this.left <= 0) this.finish();
    }

    startLeak(gap) {
      this.barHit = 0.3;
      sound.play('cast', { volume: 0.35, tone: -5 });
      if (Math.random() < 0.5) sound.play('duck-happy', { volume: 0.3, tone: randomBetween(-2, 3), delay: 0.35 });
      this.scatter(gap.x, GAP.bottom, PALETTE.blue, 8, 0.7);
    }

    sendWaves(delta) {
      this.gaps.forEach((gap) => {
        if (gap.wave === null) return;
        gap.wave += delta;
        if (gap.wave > WAVE_LENGTH) gap.wave = null;
      });
      this.untilWave -= delta;
      if (this.untilWave > 0 || this.left < 4) return;
      this.untilWave = LEVEL.waves[this.turn] * randomBetween(0.8, 1.2);
      const gap = this.gaps[Math.floor(Math.random() * this.gaps.length)];
      gap.wave = 0;
      sound.play('whoosh', { volume: 0.3, tone: -10 });
    }

    finish() {
      this.isOrdered = false;
      this.goal = null;
      this.finale = 0;
      this.end(4);
      sound.play('whoosh', { volume: 0.5, tone: -12, delay: 0.45 });
      sound.play('cast', { volume: 0.85, tone: -7, delay: 0.8 });
      sound.play('duck-happy', { volume: 0.5, delay: 1.75 });
      sound.play('cheer', { volume: 0.4, delay: 2 });
    }

    // ---- every frame
    animate(delta) {
      this.dropped += delta;
      this.runKing(delta);
      if (this.coming) this.moveComing(delta);
      this.falling.forEach((thing) => {
        thing.speed += DROP.gravity * delta;
        thing.y += thing.speed * delta;
      });
      this.falling.filter(({ y, gap }) => y >= GAP.bottom - gap.fill).forEach((thing) => this.land(thing));
      this.falling = this.falling.filter(({ hasLanded }) => !hasLanded);
      this.gaps.forEach((gap) => { gap.jolt = Math.max(0, gap.jolt - delta); });
      this.moveDucks(delta);
      if (this.finale !== null) this.moveFinale(delta);
    }

    runKing(delta) {
      const { king, goal } = this;
      king.isRunning = false;
      if (!goal || this.dropped < DROP.hold) return;
      const way = goal.x - king.x;
      const step = FLOOD_KING.speed * delta;
      if (Math.abs(way) > step) {
        king.x += Math.sign(way) * step;
        king.way = Math.sign(way);
        king.walked += step;
        const before = Math.floor((king.walked - step) / STEP_LENGTH);
        if (Math.floor(king.walked / STEP_LENGTH) !== before) sound.play('step1', { volume: 0.2, tone: 4 });
        king.isRunning = true;
        return;
      }
      king.x = goal.x;
      if (this.isOrdered && this.held) this.drop(goal);
    }

    drop(gap) {
      this.isOrdered = false;
      const waiting = this.falling.filter((thing) => thing.gap === gap).reduce((sum, { name }) => sum + THINGS[name].height, 0);
      if (gap.fill + waiting >= GAP.full) {
        this.showGain(gap.x, 34, 'Full!', 'is-name');
        sound.play('refuse', { volume: 0.25 });
        return;
      }
      this.falling.push({ name: this.held, x: gap.x, y: PLANK_Y - FLOOD_KING.held, speed: 20, gap });
      this.held = null;
      this.dropped = 0;
      sound.play('whoosh', { volume: 0.25, tone: -3 });
      if (this.order.length < 2) this.order.push(...this.shuffled());
      this.coming = { name: this.order.shift(), time: -0.12, length: 0.3 + (THROWER.x - this.king.x) / 520 };
    }

    // The next thing flies in a bow from the thrower to the king.
    moveComing(delta) {
      this.coming.time += delta;
      if (this.coming.time < this.coming.length) return;
      this.held = this.coming.name;
      this.coming = null;
      this.caught = this.time;
      sound.play('hop', { volume: 0.25, tone: -7 });
      if (this.isOrdered && this.king.x === this.goal?.x) this.drop(this.goal);
    }

    land(thing) {
      const { name, gap } = thing;
      const { height, sound: [noise, tone] } = THINGS[name];
      thing.hasLanded = true;
      gap.things.push({ name, bottom: gap.fill });
      gap.fill += height;
      gap.jolt = 0.22;
      sound.play(noise, { volume: 0.5, tone });
      this.did('sandbag', 1);
      const isUnder = this.levelAt(gap) > gap.fill - height;
      this.scatter(gap.x, GAP.bottom - gap.fill + height, isUnder ? PALETTE.blue : PALETTE.dirt, 9, 0.8);
      if (isUnder) sound.play('cast', { volume: 0.4, tone: 3 });
    }

    // They go where it is wettest. On dry stones they have to walk, and they look as if somebody should do something.
    moveDucks(delta) {
      const wettest = this.gaps.reduce((best, gap) => (gap.wet > best.wet ? gap : best));
      this.ducks.forEach((duck, i) => {
        const goal = wettest.wet > 0.08 ? this.gaps.filter(({ wet }) => wet > wettest.wet * 0.4)[i % this.gaps.filter(({ wet }) => wet > wettest.wet * 0.4).length] : null;
        const room = goal ? 5 + goal.wet * 13 : 9;
        const to = (goal?.x ?? 80 + i * 12) + Math.sin(this.time * 0.55 + duck.phase) * room;
        const way = to - duck.x;
        const speed = Math.min(Math.abs(way) * 2, goal ? 24 : 12);
        duck.isMoving = speed > 3;
        if (duck.isMoving) duck.way = Math.sign(way);
        duck.x += Math.sign(way) * speed * delta;
        duck.walked += speed * delta;
        duck.isSwimming = this.gaps.some(({ x, wet }) => wet > 0.08 && Math.abs(duck.x - x) < 5 + wet * 20);
      });
    }

    moveFinale(delta) {
      const before = this.finale;
      this.finale += delta;
      this.sun = smooth(shareOf(this.finale, 1.2, 1.4));
      const passes = (moment) => before < moment && this.finale >= moment;
      if (passes(0.85)) {
        this.held = null; // the wave has taken it
        this.coming = null;
        this.scatter(this.king.x, 30, PALETTE.blue, 30, 1.3);
      }
      if (passes(1.2)) this.scatter(this.king.x, 50, PALETTE.blue, 14, 0.8);
      this.gaps.forEach((gap) => { gap.wet = Math.max(0.06, gap.wet - delta * 0.05); });
      this.passed = Math.max(0, this.passed - delta * 14);
    }

    // ---- drawing
    drawScene() {
      const { painter } = this;
      painter.stamp(this.rainy, 0, -CEILING_HEIGHT);
      if (this.sun > 0) painter.faded(this.sun, () => painter.stamp(this.sunny, 0, -CEILING_HEIGHT));
      this.gaps.forEach((gap) => this.drawRiver(gap));
      painter.stamp(this.heap, 0, -CEILING_HEIGHT);
      this.drawThrower();
      if (this.finale !== null) this.drawWave(false);
      painter.stamp(this.walk, 0, -CEILING_HEIGHT);
      this.drawKing();
      if (this.finale !== null) this.drawWave(true);
      painter.stamp(this.dam, 0, -CEILING_HEIGHT);
      this.gaps.forEach((gap) => this.drawGap(gap));
      this.falling.forEach(({ name, x, y }) => this.drawThing(name, x, y));
      if (this.coming && this.coming.time > 0) this.drawComing();
      this.drawPuddles();
      this.gaps.forEach((gap) => this.drawFoamAt(gap));
      this.drawTown();
      [...this.ducks].sort((a, b) => a.y - b.y).forEach((duck, i) => this.drawDuckling(duck, i));
      this.drawRainfall();
      if (this.isPlaying && this.ending === null) this.drawAim();
    }

    drawThing(name, x, bottom, isFlat = false) {
      const picture = (isFlat ? this.flatPictures : this.pictures)[name];
      this.painter.stamp(picture, x - picture.width / 2, bottom + 1 - picture.height);
    }

    // The river behind a gap.
    drawRiver(gap) {
      const { painter } = this;
      const { blue } = PALETTE;
      const level = Math.min(this.levelAt(gap), GAP.bottom - GAP.top);
      const top = GAP.bottom - level;
      const left = gap.x - GAP.half;
      painter.rect(left, top, GAP.half * 2, level, blue[2]);
      painter.rect(left, top + 5, GAP.half * 2, Math.max(0, level - 5), blue[1]);
      painter.rect(left, top, GAP.half * 2, 1, blue[4]);
      for (let i = 0; i < 3; i += 1) {
        const x = (i * 8 + this.time * 9 + gap.x) % 18;
        painter.rect(left + x, top + (i % 2), Math.min(4, 20 - x), 1, '#ffffff');
        painter.rect(left + ((x * 1.7) % 16), top + 7 + i * 6, 4, 1, level > 9 + i * 6 ? blue[2] : 'transparent');
      }
    }

    drawGap(gap) {
      const { painter } = this;
      const level = this.levelAt(gap);
      gap.things.forEach(({ name, bottom }, i) => {
        const isTop = i === gap.things.length - 1;
        this.drawThing(name, gap.x, GAP.bottom - bottom, isTop && gap.jolt > 0.1);
      });
      const over = level - gap.fill;
      if (over <= 0.5) {
        this.drawSeep(gap, level);
        return;
      }
      const width = clamp(4 + Math.round(over * 2) * 2, 4, 20);
      const top = GAP.bottom - level;
      const frame = Math.floor(this.time * 15) % SHEET.frames;
      painter.rect(gap.x - width / 2 - 1, top + 1, width + 2, GAP.bottom + 2 - top, PALETTE.blue[1]);
      painter.within(gap.x - width / 2, top, width, GAP.bottom + 3 - top, () => painter.stamp(this.sheets[frame], gap.x - 10, top));
    }

    // At both sides of the things a little water comes through, so everybody can see how high it stands behind them.
    drawSeep(gap, level) {
      if (level < 1) return;
      const { painter } = this;
      const { blue } = PALETTE;
      const top = GAP.bottom - level;
      [gap.x - GAP.half, gap.x + GAP.half - 2].forEach((x, i) => {
        painter.rect(x, top, 2, level, blue[3]);
        painter.rect(x - i, top, 3, 1, '#ffffff');
        painter.rect(x + i, top + ((this.time * 16 + i * 5) % level), 1, 2, blue[4]);
      });
    }

    drawFoamAt(gap) {
      const over = this.levelAt(gap) - gap.fill;
      if (over <= 0.5) return;
      const frame = Math.floor(this.time * 11) % 3;
      const width = clamp(8 + over * 3, 8, 28);
      this.painter.within(gap.x - width / 2, GAP.bottom - 6, width, 11, () => this.painter.stamp(this.foams[frame], gap.x - 14, GAP.bottom - 5));
    }

    // Where two puddles meet they are one: first all the edges, then all the water.
    drawPuddles() {
      const { painter } = this;
      const { blue } = PALETTE;
      const rows = [];
      this.gaps.forEach(({ x, wet }) => {
        if (wet < 0.03) return;
        const [half, high] = [6 + wet * 24, 2 + wet * 7];
        const middle = GAP.bottom + 3 + high;
        for (let y = -Math.round(high); y <= Math.round(high); y += 1) {
          const wide = Math.round(half * Math.sqrt(Math.max(0, 1 - (y / (high + 0.5)) ** 2)) + (noiseAt(y + 20, x) - 0.5) * 3);
          if (wide > 0) rows.push([x, Math.round(middle) + y, wide]);
        }
      });
      rows.forEach(([x, y, wide]) => painter.rect(x - wide - 1, y - 1, wide * 2 + 2, 3, blue[1]));
      rows.forEach(([x, y, wide]) => painter.rect(x - wide, y, wide * 2, 1, blue[3]));
      rows.forEach(([x, y, wide], i) => {
        if (i % 3 !== 0 || wide < 5) return;
        const drift = Math.sin(this.time * 1.4 + y) * 2;
        painter.rect(x - wide * 0.6 + drift, y, wide * 0.7, 1, blue[4]);
      });
    }

    drawThrower() {
      const { painter } = this;
      const isThrowing = this.coming !== null && this.coming.time < 0.14;
      const next = this.coming?.time < 0 ? this.coming.name : null;
      const hands = isThrowing && this.coming.time > 0 ? [[31, 27], [35, 28]] : [[17, 23], [31, 23]];
      stampLeaning(painter, actingPerson(HELPER, { hands, mouthOpen: isThrowing }, true), THROWER.x, THROWER.y, { lean: isThrowing ? -2 : 0 });
      if (this.ending === null) this.drawThing(next ?? this.order[0], THROWER.x, THROWER.y - 25);
    }

    drawComing() {
      const { name, time, length } = this.coming;
      const share = time / length;
      const from = [THROWER.x, THROWER.y - 25];
      const to = [this.king.x, PLANK_Y - FLOOD_KING.held];
      this.drawThing(name, from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share - 15 * arch(share));
    }

    drawKing() {
      const { painter, king } = this;
      const { finale } = this;
      const isDropping = this.dropped < DROP.pose;
      const isGlad = finale !== null && finale > 2;
      let hands = [[14, 20], [33, 20]];
      if (isDropping) hands = this.dropped < 0.1 ? [[20, 27], [35, 28]] : [[29, 37], [34, 38]];
      else if (!this.held && !this.coming) hands = isGlad ? [[14, 23], [33, 23]] : [null, null];
      const wasCaught = this.held && this.time - (this.caught ?? -9) < 0.16 ? arch((this.time - this.caught) / 0.16) * 2 : 0;
      const legs = king.isRunning ? walkingLegs(king.walked) : 'stand';
      const sink = king.isRunning ? walkingSink(king.walked) : wasCaught;
      const hop = isGlad && this.dry >= TROUBLE_MARKS.good && !wantsLessMotion.matches ? 4 * arch((finale * 1.8) % 1) : 0;
      const eyesClosed = (finale > 0.7 && finale < 1.8) || this.time % 5.4 < BLINK_LENGTH;
      drawShadow(painter, king.x, PLANK_Y, 9);
      stampLeaning(painter, actingKing(this.kingLevel, { legs, hands, eyesClosed, mouthOpen: isDropping }, king.way < 0), king.x, PLANK_Y, { lean: king.isRunning ? king.way * 1.6 : isDropping ? king.way : 0, sink, lift: hop });
      if (this.held) this.drawThing(this.held, king.x + (king.isRunning ? king.way * 1.6 : 0), PLANK_Y - FLOOD_KING.held + sink);
      if (finale > 1.65) { // somebody has found a new nest
        const fall = 1 - slowDown(shareOf(finale, 1.65, 0.3));
        painter.stamp(this.duckPictures[0].swim[king.way < 0 ? 1 : 0], king.x - 7, PLANK_Y - 40 - hop - fall * 40);
      }
    }

    // It comes from behind, falls over him, and is gone.
    drawWave(isInFront) {
      const { finale } = this;
      const rise = smooth(shareOf(finale, 0.4, 0.42)) - smooth(shareOf(finale, 0.98, 0.4));
      if (rise <= 0 || isInFront !== finale > 0.8) return;
      this.painter.stamp(this.bigWave, this.king.x - 38 + (1 - rise) * 10, PLANK_Y + 6 - rise * 60);
    }

    drawTown() {
      const { painter, time } = this;
      const wet = Math.max(...this.gaps.map((gap) => gap.wet));
      const isGlad = this.finale !== null && this.finale > 2;
      // she mops the faster the wetter it gets
      const speed = wet > 0.06 ? 5 : 0;
      const swing = Math.sin(time * speed) * (wet > 0.06 ? 3 : 0);
      drawShadow(painter, 54, 98, 7);
      painter.stamp(this.mop, 54 + swing, 98 - 20);
      stampLeaning(painter, actingPerson(MOPPER, { hands: [[28 + Math.round(swing / 2), 35], [30 + Math.round(swing / 2), 39]], smiling: isGlad, eyesClosed: (time + 2) % 4.6 < BLINK_LENGTH }), 54, 98, { lean: swing * 0.5 });
      // he waits for the rain to stop, and not for anything else
      drawShadow(painter, WAITER_X, 98, 7);
      const shiver = wantsLessMotion.matches || this.sun > 0 ? 0 : Math.max(0, Math.sin(time * 1.3) - 0.8) * Math.sin(time * 50);
      stampLeaning(painter, actingPerson(WAITER, { hands: [[20, 40], [30, 34]], smiling: isGlad, eyesClosed: (time + 1) % 5.2 < BLINK_LENGTH }), WAITER_X + shiver, 98);
      painter.stamp(this.umbrella, WAITER_X - 6 + shiver, 98 - 36);
    }

    drawDuckling(duck, i) {
      const { painter, time } = this;
      const pictures = this.duckPictures[i === 1 ? 1 : 0];
      const side = duck.way > 0 ? 0 : 1;
      if (duck.isSwimming) {
        const bob = Math.sin(time * 3 + duck.phase) * 0.7;
        painter.stamp(pictures.swim[side], duck.x - 7, duck.y - 9 + bob);
        painter.rect(duck.x - 8, duck.y + 1, 16, 1, PALETTE.blue[4]);
      } else {
        const legs = duck.isMoving ? Math.floor(duck.walked / 2.5) % 2 : 0;
        painter.stamp(pictures.walk[legs][side], duck.x - 7, duck.y - 10 - (duck.isMoving ? legs : 0));
      }
    }

    drawRainfall() {
      const share = 1 - this.sun * 1.4;
      if (share <= 0) return;
      const { painter, time } = this;
      const speed = wantsLessMotion.matches ? 50 : 130;
      painter.faded(0.55 * share, () => {
        const down = (time * speed) % 56;
        for (let x = -56 - ((time * speed * -0.25) % 56); x < VIEW.width; x += 56) for (let y = -61 + down; y < VIEW.height; y += 56) painter.stamp(this.rain, Math.round(x), Math.round(y));
      });
    }

    // An arrow over the gap that is meant, and a red one where the water comes over.
    drawAim() {
      const { painter } = this;
      const { gold, red } = PALETTE;
      const arrow = (x, y, color) => {
        [[-5, 10], [-4, 8], [-3, 6], [-2, 4], [-1, 2]].forEach(([left, width], row) => painter.rect(x + left - 1, y + row - 1, width + 2, 3, OUTLINE));
        [[-5, 10], [-4, 8], [-3, 6], [-2, 4], [-1, 2]].forEach(([left, width], row) => painter.rect(x + left, y + row, width, 1, color));
      };
      const bounce = Math.round(Math.sin(this.time * 7));
      const goal = this.goal ?? this.gapAt(this.king.x);
      this.gaps.forEach((gap) => {
        const top = Math.min(GAP.bottom - gap.fill, GAP.bottom - this.levelAt(gap)) - 10;
        if (gap === goal) arrow(gap.x, Math.max(55, top) + bounce, gold[4]);
        else if (this.levelAt(gap) > gap.fill + 0.5) arrow(gap.x, Math.max(55, top) + bounce, red[4]);
      });
    }
  };
}
