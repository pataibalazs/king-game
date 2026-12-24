// Trouble with a dragon: it has the hiccups, and every hiccup is a flame. One can see them come up its long neck. The king
// has a feather, a frightening face and peppermints, and needs the right moment. See TroublePlace in fire.js.
Object.assign(PLACES, { dragon: { title: 'A dragon has hiccups!', light: { x: 100, y: 50 } } });
Object.assign(BACKGROUND, { dragon: { 'music-day': 0.12, evening: 0.5 } });
{
  const DRAGON_SECONDS = 32;
  const DRAGON_KING = { x: 71, y: 98 };
  const NECK = { from: { x: 133, y: 73 }, bend: { x: 95, y: 86 }, turn: { x: 139, y: 24 }, to: { x: 103, y: 35 }, parts: 26 };
  const NECK_AREA = { x: 82, y: 0, width: 72, height: 100 }; // it never leaves this part of the picture
  const SCARF = 0.8; // where on the neck, from 0 to 1
  const BELLY = { x: 134, y: 88 };
  // by the turn: seconds that a hiccup needs for the whole neck, how early and late a tap still counts, how often it cheats
  const HICCUP = { swell: 0.4, climbs: [1.75, 1.5, 1.32], window: [0.2, 0.18, 0.16], pause: [0.95, 0.8, 0.6], cheats: [0, 0.3, 0.42] };
  const MISS_COST = 0.14;
  const BLOW = { back: 0.16, out: 0.62, end: 0.95 }; // seconds of a flame
  const CURE_SECONDS = 0.95;
  const CURES = ['feather', 'boo', 'mint'];
  const SCALES = PALETTE.teal;

  // ---- things that can catch fire: { x, y } is the middle of their foot
  const CROWNED = (part, x, y) => part.map(['g.g.g', 'ggggg'], { g: PALETTE.gold[3] }, x, y);
  const FLAMMABLE = [
    { x: 31, y: 61, size: [13, 14], draw(part) { // a very royal pair of underpants
      const { white, rose } = PALETTE;
      part.rect(1, 1, 11, 2, rose[3]);
      part.rect(1, 3, 11, 5, white[3]);
      part.rect(1, 8, 5, 4, white[3]);
      part.rect(7, 8, 5, 4, white[3]);
      part.rect(10, 3, 2, 9, white[1]);
      [[3, 4], [8, 5], [2, 9], [8, 9]].forEach(([x, y]) => part.rect(x, y, 2, 2, PALETTE.gold[3]));
    } },
    { x: 53, y: 97, size: [18, 14], draw(part) { // a bale of hay
      const { gold, red } = PALETTE;
      part.rect(1, 2, 16, 11, gold[2]);
      for (let i = 0; i < 30; i += 1) part.rect(1 + Math.floor(noiseAt(i, 1) * 13), 2 + Math.floor(noiseAt(i, 2) * 10), 3, 1, gold[i % 2 ? 3 : 1]);
      part.rect(1, 2, 16, 1, gold[4]);
      [5, 12].forEach((x) => part.rect(x, 2, 1, 11, red[2]));
    } },
    { x: 45, y: 62, size: [9, 15], draw(part) { // a sock for a large foot
      const { red, white } = PALETTE;
      part.rect(3, 1, 5, 10, red[3]);
      part.rect(1, 9, 7, 5, red[3]);
      [2, 5, 8].forEach((y) => part.rect(3, y, 5, 1, white[3]));
      part.rect(1, 12, 3, 2, white[2]);
    } },
    { x: 30, y: 98, size: [17, 26], draw(part) { // a sign for guests
      const { wood } = PALETTE;
      part.rect(7, 12, 3, 13, wood[2]);
      part.rect(1, 2, 15, 10, wood[3]);
      part.rect(1, 2, 15, 1, wood[4]);
      part.rect(1, 11, 15, 1, wood[1]);
      [[3, 5, 10], [3, 8, 7]].forEach(([x, y, width]) => part.rect(x, y, width, 1, wood[0]));
    } },
    { x: 42, y: 88, size: [21, 34], draw(part) { // a scarecrow who has seen a lot
      const { wood, gold, blue, plaster, brown } = PALETTE;
      part.rect(9, 20, 3, 13, wood[2]);
      part.rect(1, 13, 19, 3, wood[2]);
      part.rect(4, 12, 13, 10, blue[2]);
      part.rect(4, 12, 4, 10, blue[3]);
      [[2, 14], [17, 14], [5, 21], [9, 22], [13, 21]].forEach(([x, y]) => part.rect(x, y, 2, 3, gold[3]));
      part.rect(6, 5, 9, 8, plaster[3]);
      part.rect(8, 8, 1, 2, OUTLINE);
      part.rect(12, 8, 1, 2, OUTLINE);
      part.rect(9, 11, 3, 1, brown[1]);
      part.rect(3, 4, 15, 2, brown[2]);
      part.rect(6, 1, 9, 3, brown[2]);
      part.rect(6, 3, 9, 1, PALETTE.red[3]);
    } },
    { x: 57, y: 61, size: [14, 13], draw(part) { // a shirt
      const { green } = PALETTE;
      part.rect(4, 1, 6, 11, green[3]);
      part.rect(1, 1, 12, 5, green[3]);
      part.rect(9, 6, 1, 6, green[1]);
      part.rect(1, 5, 3, 1, green[4]);
      part.rect(10, 5, 3, 1, green[4]);
      part.rect(6, 1, 2, 2, PALETTE.skin[4]);
    } },
    { x: 15, y: 96, size: [20, 20], draw(part) { // a birthday cake that somebody has put down for a moment
      const { rose, white, wood, gold } = PALETTE;
      part.rect(1, 13, 18, 2, wood[3]);
      [2, 15].forEach((x) => part.rect(x, 15, 3, 4, wood[2]));
      part.rect(4, 6, 12, 7, rose[3]);
      part.rect(4, 6, 12, 2, white[4]);
      [5, 9, 13].forEach((x) => part.rect(x, 8, 1, 2, white[4]));
      [6, 10, 13].forEach((x) => { part.rect(x, 3, 1, 3, white[3]); part.rect(x, 1, 1, 2, gold[4]); });
    } },
  ];

  // ---- the scene: an evening in front of the town
  const drawDragonFar = (layer) => {
    const { purple, rose, orange, gold, grass, leaf, wood } = PALETTE;
    const stops = [purple[2], purple[3], mixColors(rose[3], purple[4], 0.4), orange[4], '#ffe0a6', '#f9f0cf'];
    for (let y = -CEILING_HEIGHT; y < 76; y += 1) for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(stops, (y + 6) / 70, x, y, 1));
    layer.blob(186, 54, 10, 10, [gold[3], gold[4], '#fff6cf', '#fff6cf', '#fff6cf'], 0.3);
    [[8, 10], [64, 3], [150, 14]].forEach(([x, y]) => {
      const cloud = new PixelLayer(44, 20);
      cloud.stamp(drawCloud());
      cloud.context.globalCompositeOperation = 'source-atop';
      cloud.rect(0, 0, 44, 12, orange[4]);
      cloud.rect(0, 12, 44, 8, rose[3]);
      layer.stamp(cloud, x, y);
    });
    const hill = mixRamp(grass, purple[2], 0.3);
    for (let x = 0; x < VIEW.width; x += 1) {
      const far = Math.round(56 - 5 * Math.sin(x / 27 + 2.2) - 2 * Math.sin(x / 9));
      layer.rect(x, far, 1, 30, hill[2]);
      layer.rect(x, far, 1, 1, hill[4]);
      const near = Math.round(66 - 3 * Math.sin(x / 33 + 0.4));
      layer.rect(x, near, 1, 20, hill[1]);
    }
    // the town, with its first lights
    [[10, 63, 'red'], [19, 61, 'blue'], [29, 62, 'red'], [66, 62, 'blue'], [75, 63, 'red'], [85, 61, 'red'], [94, 63, 'blue']].forEach(([x, base, roof], i) => {
      const high = 7 + (i % 3);
      layer.rect(x - 4, base - high, 9, high + 3, FAR.wall[2]);
      layer.rect(x - 4, base - high, 3, high + 3, FAR.wall[3]);
      layer.rect(x - 5, base - high - 1, 11, 1, FAR[roof][1]);
      layer.rect(x - 4, base - high - 2, 9, 1, FAR[roof][2]);
      layer.rect(x - 3, base - high - 3, 7, 1, FAR[roof][2]);
      layer.rect(x - 1, base - high - 4, 3, 1, FAR[roof][3]);
      layer.rect(x + 1, base - high + 3, 2, 2, gold[4]);
    });
    drawFarTower(layer, 47, 62, 20, FAR.red);
    [[116, 66, 6], [104, 67, 5], [200, 66, 8]].forEach(([x, y, radius]) => {
      layer.rect(x, y, 2, 8, wood[1]);
      layer.blob(x + 1, y - 2, radius, radius * 0.9, mixRamp(leaf, purple[2], 0.25), 0);
    });
  };

  const drawDragonGround = (layer) => {
    const { grass, dirt, plaster, leaf, wood, red } = PALETTE;
    const meadow = [grass[1], mixColors(grass[1], grass[2], 0.6), grass[2], mixColors(grass[2], grass[3], 0.6)];
    const path = [dirt[2], mixColors(dirt[3], plaster[1], 0.35), mixColors(dirt[4], plaster[2], 0.45)];
    for (let x = 0; x < VIEW.width; x += 1) {
      const top = Math.round(76 + Math.sin(x / 19) * 1.5);
      for (let y = top; y < VIEW.height; y += 1) {
        const off = Math.abs(y - 99 - Math.sin(x / 14)) - 6 - Math.sin(x / 6) + ditherAt(x, y) * 2.4;
        layer.dot(x, y, off < 0 ? toneAt(path, 0.72 - off * 0.04, x, y, 0.8) : toneAt(meadow, 0.95 - (y - top) * 0.024, x, y, 0.9));
      }
      if (noiseAt(x, 1) > 0.5) layer.rect(x, top - 2, 1, 3, grass[2]);
    }
    for (let i = 0; i < 46; i += 1) {
      const x = Math.floor(noiseAt(i, 18) * 202) + 1;
      const y = 80 + Math.floor(noiseAt(i, 19) * 31);
      if (y > 90 && y < 107) continue;
      [[0, 2], [1, 3], [3, 2]].forEach(([left, height]) => layer.rect(x + left, y - height, 1, height, leaf[2]));
      if (i % 5 === 0) layer.rect(x + 5, y - 2, 2, 2, i % 2 ? red[4] : PALETTE.gold[4]);
    }
    // the line for the washing
    layer.outlined((part) => {
      [23, 64].forEach((x) => { part.rect(x, 42, 2, 42, wood[3]); part.rect(x + 1, 42, 1, 42, wood[1]); });
    });
    layer.line(24, 45, 44, 48, PALETTE.white[2]);
    layer.line(44, 48, 64, 45, PALETTE.white[2]);
  };

  // ---- the dragon: body, head in several moods; the neck is drawn every frame
  const drawDragonBody = (layer) => {
    const { gold, orange } = PALETTE;
    const wing = PALETTE.purple;
    layer.outlined((part) => { // the tail, all around the foot
      for (let i = 0; i <= 40; i += 1) {
        const share = i / 40;
        const x = 160 + Math.sin(share * 2.9) * 36;
        const y = 88 + share * 13;
        part.blob(Math.round(x), Math.round(y), Math.round(9 - share * 6), Math.round(8 - share * 5), SCALES, -0.05);
      }
      part.shape([[167, 96], [160, 101], [167, 107], [172, 101]], orange, 0);
    });
    layer.outlined((part) => { // spikes on the back
      [[140, 57, 4], [148, 54, 5], [157, 54, 5], [165, 59, 5], [171, 67, 4]].forEach(([x, y, size]) => part.shape([[x - size, y + size + 3], [x + 1, y - size], [x + size, y + size + 3]], orange, 0));
    });
    layer.outlined((part) => part.blob(149, 82, 25, 24, SCALES, 0.02));
    layer.outlined((part) => { // a small wing. It has never been enough for flying
      part.shape([[152, 62], [178, 44], [181, 55], [176, 60], [178, 68], [170, 70], [168, 78], [158, 74]], wing, 0.06);
      part.line(153, 63, 176, 47, wing[1]);
      part.line(154, 65, 175, 60, wing[1]);
      part.line(156, 68, 169, 70, wing[1]);
    });
    // the light belly
    for (let y = 66; y < 104; y += 1) {
      const half = Math.sqrt(Math.max(0, 1 - ((y - 85) / 19) ** 2)) * 13;
      const middle = 134 + Math.max(0, (y - 88) * 0.2);
      for (let x = Math.round(middle - half); x < middle + half; x += 1) {
        if (Math.hypot((x - 149) / 25, (y - 82) / 24) > 0.97) continue;
        layer.dot(x, y, (y - 66) % 6 === 5 ? gold[1] : toneAt([gold[1], gold[2], gold[3], gold[4]], 0.95 - (x - middle + half) * 0.028, x, y, 0.8));
      }
    }
    [[158, 74], [165, 80], [161, 89], [168, 88], [153, 97]].forEach(([x, y]) => { layer.rect(x, y, 3, 2, SCALES[1]); layer.rect(x, y, 2, 1, SCALES[4]); });
    layer.outlined((part) => { // feet and one arm
      part.blob(158, 97, 12, 8, SCALES, 0.08);
      part.blob(145, 103, 10, 4, SCALES, 0.08);
      part.blob(128, 103, 8, 4, SCALES, 0.02);
      [137, 141, 145].forEach((x) => part.rect(x, 104, 2, 3, PALETTE.white[3]));
      [121, 125, 129].forEach((x) => part.rect(x, 104, 2, 3, PALETTE.white[3]));
    });
  };

  const HEAD = { width: 48, height: 42, neckX: 34, neckY: 27 };
  // mood: calm, full, hic, laugh, scared, yum or sorry. The nose points to the left.
  const drawDragonHead = (mood) => {
    const layer = new PixelLayer(HEAD.width, HEAD.height);
    const { white, orange, red, rose, gold, black } = PALETTE;
    const isOpen = mood === 'hic' || mood === 'laugh' || mood === 'scared';
    const puffed = mood === 'full' ? 2 : 0;
    layer.outlined((part) => {
      part.shape([[33, 13], [44, 3], [40, 17]], [white[0], white[1], white[2], white[3], white[4]], 0);
      part.shape([[27, 9], [34, 0], [35, 12]], [white[0], white[1], white[2], white[3], white[4]], 0.1);
      part.shape([[36, 18], [47, 17], [44, 24], [47, 29], [36, 28]], orange, 0);
    });
    layer.outlined((part) => {
      if (isOpen) {
        part.shape([[6, 27], [30, 25], [30, 35], [11, 37]], SCALES, -0.12);
        part.shape([[7, 24], [29, 22], [28, 32], [12, 33]], [red[0], red[0], red[1], red[1], red[1]], 0);
        part.rect(13, 30, 11, 2, rose[3]);
      } else part.blob(15, 27, 11 + puffed, 6 + puffed, SCALES, -0.1);
      part.blob(29, 18, 11 + puffed, 12, SCALES, 0.06);
      part.blob(13, 21, 12, 7 + puffed, SCALES, 0.08);
      part.blob(6, 17, 4, 3, SCALES, 0.2);
    });
    layer.rect(3, 17, 2, 2, SCALES[0]);
    layer.rect(8, 16, 2, 2, SCALES[0]);
    if (!isOpen) { // the mouth
      layer.rect(4, 26, 16, 1, OUTLINE);
      if (mood === 'yum') { layer.rect(20, 25, 2, 1, OUTLINE); layer.rect(8, 27, 5, 2, rose[3]); }
      else if (mood === 'sorry') { layer.rect(18, 27, 3, 1, OUTLINE); layer.rect(4, 27, 2, 1, OUTLINE); }
      else layer.rect(20, 25, 2, 1, OUTLINE);
      layer.rect(7, 27, 2, 2, white[4]);
    } else [8, 13, 18].forEach((x) => layer.rect(x, 27, 2, 2, white[4]));
    // one big eye, and a little of the other one
    if (mood === 'laugh' || mood === 'yum') {
      layer.map(['..eee..', '.e...e.', 'e.....e'], { e: OUTLINE }, 21, 11);
    } else {
      const wide = mood === 'scared' || mood === 'hic';
      const [top, high] = wide ? [7, 10] : [9, 8];
      layer.rect(21, top, 8, high, OUTLINE);
      layer.rect(20, top + 1, 10, high - 2, OUTLINE);
      layer.rect(21, top + 1, 8, high - 2, white[4]);
      layer.rect(16, top + 2, 3, high - 4, white[4]);
      layer.rect(15, top + 1, 4, 1, OUTLINE);
      const [pupilX, pupilY, size] = mood === 'scared' ? [24, top + 4, 2] : mood === 'sorry' ? [22, top + 4, 3] : mood === 'full' ? [23, top + 2, 4] : [22, top + 2, 4];
      layer.rect(pupilX, pupilY, size, size, OUTLINE);
      if (size > 2) layer.dot(pupilX, pupilY, '#ffffff');
      if (mood === 'scared') { layer.rect(17, top + 4, 1, 2, OUTLINE); layer.rect(20, top - 3, 9, 1, SCALES[1]); }
      else layer.rect(16, top + 3, 2, 2, OUTLINE);
      if (mood === 'sorry') { // lids that go down to the side
        layer.rect(24, top, 6, 3, SCALES[3]);
        layer.rect(24, top + 1, 3, 1, OUTLINE);
        layer.rect(27, top + 2, 3, 1, OUTLINE);
        layer.rect(20, top - 1, 5, 1, SCALES[1]);
        layer.rect(25, top, 5, 1, SCALES[1]);
      }
    }
    if (mood === 'sorry' || mood === 'laugh') [[23, 21], [29, 22]].forEach(([x, y]) => layer.rect(x, y, 4, 2, rose[3]));
    if (mood === 'full') { layer.rect(13, 21, 6, 2, orange[4]); layer.rect(26, 22, 6, 2, orange[4]); }
    [[33, 12], [36, 18], [32, 24]].forEach(([x, y]) => { layer.rect(x, y, 2, 2, SCALES[1]); });
    if (mood === 'hic') layer.rect(8, 24, 6, 4, gold[4]);
    layer.rect(36, 11, 1, 1, black[3]);
    return layer;
  };

  // Round pieces for the neck, each in one colour.
  const discs = new Map();
  const discOf = (radius, color) => {
    const key = `${radius}${color}`;
    if (!discs.has(key)) {
      const disc = new PixelLayer(radius * 2 + 1, radius * 2 + 1);
      for (let y = -radius; y <= radius; y += 1) {
        const half = Math.round(Math.sqrt(Math.max(0, (radius + 0.4) ** 2 - y * y)));
        disc.rect(radius - Math.min(radius, half), radius + y, Math.min(radius, half) * 2 + 1, 1, color);
      }
      discs.set(key, disc);
    }
    return discs.get(key);
  };

  // ---- the king's three cures
  const drawFeather = () => outlinedThing(14, 24, (part) => {
    const { white, wood } = PALETTE;
    part.shape([[7, 1], [12, 8], [11, 17], [7, 22], [3, 17], [2, 8]], white, 0.12);
    part.rect(7, 3, 1, 20, wood[4]);
    [[3, 9], [9, 12], [4, 15]].forEach(([x, y]) => part.rect(x, y, 2, 1, white[1]));
  });
  const drawScaryFace = () => outlinedThing(24, 24, (part) => { // painted on a plate by a child
    const { orange, white, leaf } = PALETTE;
    part.blob(12, 13, 10, 9, orange, 0.08);
    part.rect(11, 1, 3, 4, leaf[2]);
    part.map(['ee.....ee', 'eeee.eeee', '.eee.eee.', '.........', 'e.......e', 'eeeeeeeee', 'ewewewewe', '.eeeeeee.'], { e: OUTLINE, w: white[4] }, 8, 9);
  });
  const drawMint = () => outlinedThing(11, 11, (part) => {
    const { white, red } = PALETTE;
    part.blob(5, 5, 4, 4, [white[1], white[2], white[4], white[4], white[4]], 0.1);
    [[5, 2, 2, 2], [2, 5, 2, 2], [7, 6, 2, 2], [4, 7, 2, 2]].forEach(([x, y, width, height]) => part.rect(x, y, width, height, red[3]));
  });

  // A small brother, who does everything that the big one does.
  const drawLittleOne = (mood) => outlinedThing(28, 28, (part) => {
    const { gold, orange, white, rose } = PALETTE;
    part.shape([[16, 16], [27, 12], [25, 22]], PALETTE.purple, 0);
    part.blob(15, 20, 8, 7, SCALES, 0.12);
    part.blob(12, 21, 4, 5, gold, 0.1);
    part.blob(11, 9, 7, 7, SCALES, 0.12);
    part.blob(5, 12, 4, 3, SCALES, 0.16);
    [[15, 1], [10, 0]].forEach(([x, y]) => part.rect(x, y + 1, 2, 3, white[3]));
    part.rect(19, 25, 7, 2, SCALES[2]);
    part.rect(25, 23, 2, 2, orange[3]);
    [8, 15].forEach((x) => part.rect(x, 25, 5, 2, SCALES[3]));
    if (mood === 'hic') { part.rect(8, 6, 4, 5, white[4]); part.rect(9, 8, 2, 2, OUTLINE); part.rect(2, 14, 4, 2, PALETTE.red[1]); }
    else { part.rect(9, 7, 3, 4, OUTLINE); part.dot(9, 7, '#ffffff'); part.rect(3, 14, 5, 1, OUTLINE); part.rect(12, 12, 2, 1, rose[3]); }
  });

  ROOMS.dragon = class DragonPlace extends TroublePlace {
    constructor(tools) {
      super('dragon', tools, { rules: 'A hiccup climbs up the neck. Tap when it is under the red scarf!', startLabel: 'I have a feather', seconds: DRAGON_SECONDS, spot: { x: DRAGON_KING.x, y: 76 } });
      this.far = buildScene(drawDragonFar, true, 0.24);
      this.ground = buildScene(drawDragonGround, true, 0.26);
      this.body = buildScene(drawDragonBody, true, 0.12);
      this.neck = new PixelLayer(NECK_AREA.width, NECK_AREA.height);
      this.heads = Object.fromEntries(['calm', 'full', 'hic', 'laugh', 'scared', 'yum', 'sorry'].map((mood) => [mood, drawDragonHead(mood)]));
      this.blazes = BLAZES.map((size) => Array.from({ length: BLAZE_FRAMES }, (_, frame) => drawBlaze(size, frame)));
      this.pictures = FLAMMABLE.map(({ size: [width, height], draw }) => {
        const whole = outlinedThing(width, height, draw);
        return { whole, burnt: charred(whole) };
      });
      this.feather = drawFeather();
      this.face = drawScaryFace();
      this.mint = drawMint();
      this.little = { calm: drawLittleOne('calm'), hic: drawLittleOne('hic') };
      this.reset();
    }

    reset() {
      this.misses = 0;
      this.things = FLAMMABLE.map((thing) => ({ ...thing, burning: 0, isBurnt: false }));
      this.hiccup = null; // on its way: { time, share, isTried, cheat }
      this.untilNext = 1.1;
      this.cure = 0;
      this.curing = null; // seconds since the last tap that was right: { time, name }
      this.tried = 9; // seconds since a tap that was wrong
      this.blowing = null; // the flame: { time, to }
      this.littleHic = 9;
      this.finale = null;
      this.ring = null; // of smoke, from the last hiccup: { time, x, y }
      this.streak = 0;
    }

    // ---- the player
    tap() {
      const { hiccup } = this;
      if (!this.isPlaying || this.ending !== null || this.curing || this.blowing) return;
      if (!hiccup || hiccup.isTried) {
        if (this.tried > 0.6) this.tried = 0;
        return;
      }
      hiccup.isTried = true;
      if (Math.abs(this.untilScarf(hiccup)) <= HICCUP.window[this.turn]) this.help(hiccup);
      else {
        this.tried = 0;
        this.showGain(DRAGON_KING.x, 62, this.untilScarf(hiccup) > 0 ? 'Too early!' : 'Too late!', 'is-bad');
        sound.play('refuse', { volume: 0.25 });
      }
    }

    press(key) {
      if (this.isPlaying) this.tap();
      else super.press(key);
    }

    // Seconds until the hiccup is under the scarf; less than 0 afterwards.
    untilScarf({ share }) {
      return (SCARF - share) * HICCUP.climbs[this.turn];
    }

    help(hiccup) {
      const name = CURES[this.cure];
      const isPerfect = Math.abs(this.untilScarf(hiccup)) < 0.075;
      this.curing = { time: 0, name };
      this.hiccup = null;
      this.streak += 1;
      this.did('hiccup', 1);
      const spot = this.neckAt(SCARF);
      this.showGain(spot.x + 6, spot.y - 22, isPerfect ? 'Perfect!' : ['Hihihi!', 'Aaah!', 'Gulp!'][this.cure]);
      if (name === 'feather') sound.play('goat-happy', { volume: 0.35, tone: -7, delay: 0.1 });
      if (name === 'boo') { this.showGain(DRAGON_KING.x + 2, 40, 'BOO!', 'is-name'); sound.play('frog-ask', { volume: 0.5, tone: -6 }); sound.play('boot', { volume: 0.5, tone: -6, delay: 0.32 }); }
      if (name === 'mint') { sound.play('whoosh', { volume: 0.3 }); sound.play('bite', { volume: 0.5, tone: -4, delay: 0.26 }); }
      if (isPerfect) sound.play('pair', { volume: 0.2, tone: 3 });
    }

    // ---- the round
    get safe() {
      return Math.max(0, 1 - this.misses * MISS_COST);
    }

    play(delta) {
      this.countSeconds();
      if (this.hiccup) this.climb(delta);
      else if (!this.curing && !this.blowing) {
        this.untilNext -= delta;
        if (this.untilNext <= 0 && this.left > 1) this.startHiccup();
      }
      if (this.left <= 0 && !this.hiccup && !this.blowing && !this.curing) this.finish();
    }

    startHiccup() {
      this.hiccup = { time: 0, share: -0.12, isTried: false, cheat: Math.random() < HICCUP.cheats[this.turn] ? randomBetween(0.4, 0.62) : null, rest: 0.55 };
      this.untilNext = HICCUP.pause[this.turn] * randomBetween(0.6, 1.4);
      sound.play('roll', { volume: 0.3, tone: -6 });
    }

    // The belly swells, then the hiccup climbs. Sometimes it stops for a moment, only to cheat.
    climb(delta) {
      const { hiccup } = this;
      hiccup.time += delta;
      if (hiccup.time < HICCUP.swell) return;
      const isResting = hiccup.cheat !== null && hiccup.share >= hiccup.cheat && hiccup.rest > 0;
      if (isResting) {
        hiccup.rest -= delta;
        return;
      }
      hiccup.share += delta / HICCUP.climbs[this.turn];
      if (hiccup.share >= 1) this.blow();
    }

    blow() {
      this.hiccup = null;
      this.misses += 1;
      this.streak = 0;
      this.barHit = 0.4;
      const thing = this.things.find(({ isBurnt }) => !isBurnt) ?? { x: 40, y: 30, size: [2, 2] };
      this.blowing = { time: 0, thing, to: { x: thing.x, y: thing.y - thing.size[1] / 2 } };
      sound.play('frog-happy', { volume: 0.6, tone: -8, delay: BLOW.back - 0.05 });
      sound.play('whoosh', { volume: 0.6, tone: -9, delay: BLOW.back });
      sound.play('burnt', { volume: 0.5, tone: -4, delay: BLOW.back + 0.28 });
    }

    // It is over, and somebody is very red.
    finish() {
      this.finale = 0;
      this.end(4.4);
      sound.play('cow-sad', { volume: 0.4, tone: 4, delay: 0.55 });
      sound.play('heart', { volume: 0.5, delay: 1.7 });
      sound.play('frog-happy', { volume: 0.35, tone: 7, delay: 3.0 });
    }

    // ---- every frame
    animate(delta) {
      this.tried += delta;
      this.littleHic += delta;
      if (this.curing) {
        this.curing.time += delta;
        if (this.curing.time > CURE_SECONDS) {
          this.curing = null;
          this.cure = (this.cure + 1) % CURES.length;
        }
      }
      if (this.blowing) this.moveFlame(delta);
      this.things.forEach((thing) => {
        if (thing.burning <= 0) return;
        thing.burning -= delta;
        if (Math.random() < delta * 9) this.puff(thing.x + randomBetween(-4, 4), thing.y - thing.size[1], PALETTE.black[3], 1, { spread: 5, rise: 20, size: 3, seconds: 1 });
      });
      if (this.finale !== null) this.moveFinale(delta);
    }

    moveFlame(delta) {
      const { blowing } = this;
      const before = blowing.time;
      blowing.time += delta;
      const hits = BLOW.back + 0.24;
      if (before < hits && blowing.time >= hits && blowing.thing.burning === 0) {
        blowing.thing.burning = 1.7;
        blowing.thing.isBurnt = true;
        this.scatter(blowing.to.x, blowing.to.y, PALETTE.orange, 12, 0.9);
        if (this.turn > 0) this.littleHic = -0.5;
      }
      if (blowing.time >= BLOW.end) this.blowing = null;
    }

    moveFinale(delta) {
      const before = this.finale;
      this.finale += delta;
      const passes = (moment) => before < moment && this.finale >= moment;
      if (passes(0.55)) this.showGain(96, 34, 'Sorry!', 'is-name');
      if (this.ring) this.ring.time += delta;
      if (passes(3.0)) { // one last small one
        this.littleHic = 0;
        this.ring = { time: 0, ...this.mouthSpot() };
      }
    }

    // ---- where everything is
    // How far the head has gone from its place: it sways, jumps with a fright, goes back before a flame and down when it is sorry.
    get headMove() {
      const { time, curing, blowing, finale } = this;
      let x = Math.sin(time * 1.1) * 1.4;
      let y = Math.sin(time * 1.7) * 1;
      if (curing?.name === 'boo') y -= arch(shareOf(curing.time, 0.05, 0.4)) * 7;
      if (curing?.name === 'feather') x += wantsLessMotion.matches ? 0 : Math.sin(curing.time * 34) * 1.4 * (1 - curing.time);
      if (blowing) {
        const back = smooth(shareOf(blowing.time, 0, BLOW.back)) - smooth(shareOf(blowing.time, BLOW.back, 0.07));
        const forward = smooth(shareOf(blowing.time, BLOW.back, 0.07)) - smooth(shareOf(blowing.time, BLOW.out, 0.3));
        x += back * 7 - forward * 6;
        y += -back * 4 + forward * 3;
      }
      if (finale !== null) {
        const down = smooth(shareOf(finale, 0.3, 0.8));
        x += down * 5;
        y += down * 26 - arch(shareOf(finale, 3.0, 0.3)) * 5;
      }
      return { x, y };
    }

    neckAt(share, move = this.headMove) {
      const { from, bend, turn, to } = NECK;
      const rest = 1 - share;
      const [a, b, c, d] = [rest ** 3, 3 * rest * rest * share, 3 * rest * share * share, share ** 3];
      const jump = this.jump;
      return {
        x: a * from.x + b * bend.x + c * (turn.x + move.x * 0.7) + d * (to.x + move.x),
        y: a * (from.y - jump) + b * (bend.y - jump) + c * (turn.y + move.y * 0.8 - jump) + d * (to.y + move.y - jump),
      };
    }

    // After a fright even a dragon leaves the ground.
    get jump() {
      return this.curing?.name === 'boo' ? arch(shareOf(this.curing.time, 0.05, 0.34)) * 6 : 0;
    }

    mouthSpot() {
      const end = this.neckAt(1);
      return { x: end.x - HEAD.neckX + 6, y: end.y - HEAD.neckY + 29 };
    }

    get mood() {
      const { curing, blowing, hiccup, finale } = this;
      if (finale !== null) return finale > 3.0 && finale < 3.25 ? 'hic' : 'sorry';
      if (blowing) return blowing.time > BLOW.back && blowing.time < BLOW.out ? 'hic' : 'full';
      if (curing) return { feather: 'laugh', boo: curing.time < 0.6 ? 'scared' : 'laugh', mint: curing.time < 0.24 ? 'hic' : 'yum' }[curing.name];
      return hiccup && hiccup.share > 0.6 ? 'full' : 'calm';
    }

    // ---- drawing
    drawScene() {
      const { painter } = this;
      painter.stamp(this.far, 0, -CEILING_HEIGHT);
      painter.stamp(this.ground, 0, -CEILING_HEIGHT);
      const byDepth = this.things.map((thing, i) => ({ thing, i })).sort((a, b) => a.thing.y - b.thing.y);
      byDepth.forEach(({ thing, i }) => this.drawFlammable(thing, i));
      this.drawBody();
      this.drawNeck();
      if (this.turn > 0) this.drawLittle();
      this.drawHeadOfDragon();
      this.drawKing();
      if (this.blowing) this.drawFlame();
      if (this.ring) this.drawRing();
      if (this.isPlaying && this.ending === null) this.drawAim();
    }

    drawFlammable(thing, i) {
      const { painter } = this;
      const { x, y, size: [width, height], burning, isBurnt } = thing;
      const picture = isBurnt && burning < 1.2 ? this.pictures[i].burnt : this.pictures[i].whole;
      const isHanging = y < 70;
      const sway = isHanging && !wantsLessMotion.matches ? Math.sin(this.time * 1.6 + x) * 0.8 : 0;
      if (!isHanging) drawShadow(painter, x, y, width / 2);
      painter.stamp(picture, x - width / 2 + sway, y - height);
      if (burning <= 0) return;
      const step = burning > 1.4 || burning < 0.4 ? 0 : height > 18 ? 2 : 1;
      const blaze = this.blazes[step][Math.floor(this.time * 11 + i * 3) % BLAZE_FRAMES];
      painter.stamp(blaze, x - blaze.width / 2, y - (isHanging ? 2 : 1) - blaze.height);
    }

    drawBody() {
      const { painter, hiccup, jump } = this;
      const breath = Math.sin(this.time * 1.7) * 0.5;
      painter.stamp(this.body, 0, -CEILING_HEIGHT + breath * 0.4 - jump);
      const swell = hiccup ? arch(shareOf(hiccup.time, 0, HICCUP.swell + 0.25)) : 0;
      if (swell <= 0.05) return;
      const radius = Math.round(5 + swell * 5);
      this.stampDisc(BELLY.x, BELLY.y - swell * 4, radius + 1, PALETTE.gold[1]);
      this.stampDisc(BELLY.x, BELLY.y - swell * 4, radius, PALETTE.gold[3]);
      this.stampDisc(BELLY.x - 2, BELLY.y - 2 - swell * 4, Math.max(2, radius - 4), PALETTE.gold[4]);
    }

    stampDisc(x, y, radius, color, target = this.painter) {
      target.stamp(discOf(radius, color), x - radius - 0.5, y - radius - 0.5);
    }

    // Many round pieces: first all of their edges, then all of the dark, and so on. So it is one long neck. They meet in a small
    // picture of their own, which is much faster than so many pieces in the large one.
    drawNeck() {
      const { hiccup, neck, painter } = this;
      const { red, gold } = PALETTE;
      const bump = hiccup && hiccup.time >= HICCUP.swell ? hiccup.share : null;
      const move = this.headMove;
      const shiver = hiccup?.cheat !== null && hiccup?.share >= hiccup?.cheat && hiccup?.rest > 0 && !wantsLessMotion.matches ? Math.sin(this.time * 45) * 0.8 : 0;
      const pieces = Array.from({ length: NECK.parts }, (_, i) => {
        const share = i / (NECK.parts - 1);
        const swell = bump === null ? 0 : Math.exp(-(((share - bump) / 0.075) ** 2)) * 5.4;
        return { ...this.neckAt(share, move), share, radius: Math.round(9.5 - share * 2.6 + swell), isScarf: Math.abs(share - SCARF) < 0.062, swell };
      });
      pieces.forEach((piece) => { piece.x += shiver * piece.swell * 0.2; });
      const isNear = this.isBestMoment;
      const ramp = isNear ? gold : red;
      const looks = `${isNear}${pieces.map(({ x, y, radius }) => `${Math.round(x)},${Math.round(y)},${radius}`)}`;
      if (looks !== this.neckLooks) this.paintNeck(pieces, ramp);
      this.neckLooks = looks;
      painter.stamp(neck, NECK_AREA.x, NECK_AREA.y);
      this.drawScarfEnds(pieces.find(({ isScarf }) => isScarf), ramp);
    }

    paintNeck(pieces, scarf) {
      const { orange } = PALETTE;
      this.neck.clear();
      pieces.forEach(({ x, y, radius, share }, i) => { // the comb on the back of the neck
        if (i % 4 !== 1 || share > 0.72) return;
        const next = pieces[i + 1];
        const long = Math.hypot(next.x - x, next.y - y) || 1;
        const [sideX, sideY] = [-(next.y - y) / long, (next.x - x) / long];
        this.stampOnNeck(x + sideX * -radius, y + sideY * -radius, 4, OUTLINE);
        this.stampOnNeck(x + sideX * -radius, y + sideY * -radius, 3, orange[3]);
      });
      pieces.forEach(({ x, y, radius, isScarf }) => this.stampOnNeck(x, y, radius + (isScarf ? 2 : 1), OUTLINE));
      [[0, 0, 0, 1], [1, 1, 1, 2], [2, 2, 3, 3], [3, 3, 6, 4]].forEach(([left, up, smaller, tone]) => {
        pieces.forEach(({ x, y, radius, isScarf }) => {
          const size = radius + (isScarf ? 1 : 0) - smaller;
          if (size < 1 || isScarf) return;
          this.stampOnNeck(x - left, y - up, size, SCALES[tone]);
        });
      });
      [[0, 0, 0, 1], [1, 1, 1, 2], [2, 2, 3, 3], [3, 3, 6, 4]].forEach(([left, up, smaller, tone]) => {
        pieces.filter(({ isScarf }) => isScarf).forEach(({ x, y, radius }) => { if (radius + 1 - smaller > 0) this.stampOnNeck(x - left, y - up, radius + 1 - smaller, scarf[tone]); });
      });
    }

    stampOnNeck(x, y, radius, color) {
      this.stampDisc(x - NECK_AREA.x, y - NECK_AREA.y, radius, color, this.neck);
    }

    drawScarfEnds({ x, y, radius }, ramp) {
      const { painter } = this;
      const wave = wantsLessMotion.matches ? 0 : Math.sin(this.time * 2.6);
      const [left, top] = [x + 2, y + radius - 3];
      [[0, 11, 0], [5, 8, 1]].forEach(([side, long, late]) => {
        const swing = wave * 1.2 + late * 0.4;
        painter.rect(left + side - 1, top - 1, 6, long * 0.5 + 2, OUTLINE);
        painter.rect(left + side - 1 + swing, top + long * 0.5 - 1, 6, long * 0.5 + 2, OUTLINE);
        painter.rect(left + side, top, 4, long * 0.5, ramp[3]);
        painter.rect(left + side + swing, top + long * 0.5 - 1, 4, long * 0.5 + 1, ramp[2]);
        painter.rect(left + side + swing, top + long - 3, 4, 1, PALETTE.white[3]);
      });
    }

    drawHeadOfDragon() {
      const { painter } = this;
      const end = this.neckAt(1);
      painter.stamp(this.heads[this.mood], end.x - HEAD.neckX, end.y - HEAD.neckY);
      const isQuiet = this.mood === 'calm' && (this.time % 4.3) < BLINK_LENGTH;
      if (isQuiet) painter.rect(end.x - HEAD.neckX + 20, end.y - HEAD.neckY + 9, 10, 7, SCALES[3]);
    }

    drawLittle() {
      const { painter } = this;
      const isHic = this.littleHic > 0 && this.littleHic < 0.35;
      if (this.littleHic > 0 && this.littleHic < 0.05) this.puff(98, 90, PALETTE.white[2], 2, { spread: 5, rise: 16, size: 3, seconds: 0.8 });
      drawShadow(painter, 109, 102, 10);
      painter.stamp(this.little[isHic ? 'hic' : 'calm'], 95, 75 - (isHic ? arch(this.littleHic / 0.35) * 5 : 0));
    }

    get isBestMoment() {
      return Boolean(this.hiccup) && !this.hiccup.isTried && Math.abs(this.untilScarf(this.hiccup)) <= HICCUP.window[this.turn];
    }

    drawAim() {
      if (!this.hiccup || this.hiccup.isTried || this.hiccup.time < HICCUP.swell) return;
      const spot = this.neckAt(SCARF);
      const away = Math.abs(this.untilScarf(this.hiccup));
      drawCorners(this.painter, spot.x, spot.y, 1 - clamp(away / 1.2, 0, 1) * 0.9, this.isBestMoment);
    }

    // What he holds is what he will do next.
    drawKing() {
      const { painter, curing, time, finale } = this;
      const { x, y } = DRAGON_KING;
      const name = curing?.name ?? CURES[this.cure];
      const share = curing ? curing.time / CURE_SECONDS : 0;
      const isBusy = curing !== null;
      const isPuzzled = this.tried < 0.5;
      let hands = [null, [34, 33]];
      let lean = 0;
      let hop = 0;
      let mouthOpen = false;
      if (finale !== null) hands = [null, finale > 1.4 ? [35, 27 + Math.round(Math.sin(finale * 7) * 2)] : [30, 39]];
      else if (isPuzzled) hands = [[15, 33], [33, 33]];
      else if (name === 'feather') hands = [[29, 36], [34, 31]];
      else if (name === 'boo') hands = isBusy && share < 0.75 ? [[18, 21], [31, 21]] : [[29, 38], [33, 38]];
      else hands = isBusy ? (curing.time < 0.12 ? [null, [15, 28]] : [null, [36, 24]]) : [null, [33, 34]];
      if (isBusy && name === 'boo') { hop = arch(clamp(curing.time / 0.3, 0, 1)) * 5; mouthOpen = share < 0.7; }
      if (isBusy && name === 'mint') lean = curing.time < 0.12 ? -2 : 2 * (1 - share);
      if (this.blowing && this.blowing.time > BLOW.back && this.blowing.time < BLOW.out) { hands = [[20, 24], [28, 24]]; lean = 1; } // he holds his crown
      const isScorched = this.blowing !== null && this.blowing.time > BLOW.back;
      drawShadow(painter, x, y, 10);
      if (finale === null && !isPuzzled && !isScorched) this.drawCure(name, share, isBusy, hop, false);
      stampLeaning(painter, actingKing(this.kingLevel, { hands, mouthOpen, eyesClosed: isScorched || time % 5.3 < BLINK_LENGTH }), x, y, { lean, lift: hop, sink: isScorched ? 2 : 0.3 * (1 - Math.cos(time * 2.6)) });
      if (finale === null && !isPuzzled && !isScorched) this.drawCure(name, share, isBusy, hop, true);
    }

    drawCure(name, share, isBusy, hop, isInFront) {
      const { painter, time } = this;
      const { x, y } = DRAGON_KING;
      const throat = this.neckAt(SCARF);
      if (name === 'feather' && !isInFront) {
        // a long stick: it goes up to the scarf when it is time
        const up = isBusy ? smooth(clamp(share / 0.12, 0, 1)) - smooth(shareOf(share, 0.8, 0.2)) : 0;
        const rest = { x: x + 22, y: 47 + Math.sin(time * 2) };
        const wiggle = isBusy && !wantsLessMotion.matches ? Math.sin(time * 40) * 2.4 * up : 0;
        const tip = { x: rest.x + (throat.x - 8 - rest.x) * up + wiggle, y: rest.y + (throat.y + 11 - rest.y) * up };
        const hand = { x: x + 9, y: y - 17 };
        const steps = Math.round(Math.max(Math.abs(tip.x - hand.x), Math.abs(tip.y - hand.y)));
        const along = (i) => [hand.x + ((tip.x - hand.x) * i) / steps, hand.y + ((tip.y - hand.y) * i) / steps];
        for (let i = -9; i <= steps; i += 1) { const [left, top] = along(i); painter.rect(left - 1, top - 1, 4, 3, OUTLINE); }
        for (let i = -8; i <= steps; i += 1) { const [left, top] = along(i); painter.rect(left, top, 2, 1, PALETTE.wood[i % 7 === 0 ? 2 : 4]); }
        painter.stamp(this.feather, tip.x - 6, tip.y - 21);
      }
      if (name === 'boo' && isInFront) {
        const up = isBusy ? overshoot(clamp(share / 0.16, 0, 1)) - smooth(shareOf(share, 0.75, 0.25)) : 0;
        const shake = isBusy && share < 0.7 && !wantsLessMotion.matches ? Math.sin(time * 45) * 0.8 : 0;
        painter.stamp(this.face, x - 5 + shake - up * 7 + 5 * (1 - up), y - 25 - up * 30 - hop);
      }
      if (name === 'mint' && isInFront) {
        const mouth = this.mouthSpot();
        const flown = isBusy ? clamp((this.curing.time - 0.12) / 0.15, 0, 1) : 0;
        if (flown >= 1) return;
        const from = isBusy && this.curing.time < 0.12 ? { x: x - 9, y: y - 25 } : { x: x + 10, y: y - 20 };
        painter.stamp(this.mint, from.x + (mouth.x + 4 - from.x) * flown - 5, from.y + (mouth.y - from.y) * flown - 6 - arch(flown) * 6);
      }
    }

    drawRing() {
      const { time, x, y } = this.ring;
      if (time > 1.3) return;
      const wide = 2 + slowDown(time / 1.3) * 9;
      this.painter.faded(1 - time / 1.3, () => {
        for (let i = 0; i < 16; i += 1) {
          const angle = (i / 16) * Math.PI * 2;
          this.painter.rect(x - 6 - time * 9 + Math.cos(angle) * wide - 1, y - 4 - time * 20 + Math.sin(angle) * wide * 0.7 - 1, 3, 3, PALETTE.white[i % 3 ? 3 : 4]);
        }
      });
    }

    // Fire from the mouth to the thing that is in its way.
    drawFlame() {
      const { painter, blowing } = this;
      const { gold, orange, red } = PALETTE;
      const age = blowing.time - BLOW.back;
      if (age < 0 || blowing.time > BLOW.out + 0.12) return;
      const from = this.mouthSpot();
      const reach = clamp(age / 0.2, 0, 1);
      const tail = shareOf(blowing.time, BLOW.out - 0.12, 0.24);
      const count = 30;
      const colors = [gold[4], gold[3], orange[3], red[3], red[2]];
      for (let pass = 0; pass < 2; pass += 1) {
        for (let i = 0; i < count; i += 1) {
          const share = tail + (reach - tail) * (i / count);
          const wide = 2 + share * 9;
          const turn = Math.floor(this.time * 18);
          const x = from.x + (blowing.to.x - from.x) * share + (noiseAt(i, turn) - 0.5) * wide;
          const y = from.y + (blowing.to.y - from.y) * share + (noiseAt(turn, i) - 0.5) * wide - share * 2;
          const size = Math.round(3 + share * 5 + noiseAt(i, 7) * 3) - pass * 3;
          if (size < 1) continue;
          const tone = clamp(Math.floor(share * 3.4 + noiseAt(i, turn, 2) * 1.6) - pass, 0, 4);
          painter.rect(x - size / 2, y - size / 2, size, size, colors[tone]);
        }
      }
    }
  };
}
