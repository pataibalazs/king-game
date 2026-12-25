// What stands at the road where the carriage stops, beside somebody or instead of him, see "@" in journeys/kit.js. Some of it
// changes with the answer: the hole in the bridge gets a door, and the goose is gone because she sits in the carriage.
const STOP_PROPS = {};

class StopProp {
  // stop: the way at which it is at its place in the picture.
  constructor(name, stop) {
    this.name = name;
    this.stop = stop;
    this.kind = STOP_PROPS[name];
    this.layers = new Map();
    this.variant = 'usual';
  }

  // When it is so far behind, it is gone.
  get last() {
    return -this.kind.x - 70;
  }

  // done: what the answer changes, like 'away door'.
  answer(done, accepted) {
    this.variant = this.kind.after?.(done, accepted) ?? this.variant;
  }

  get layer() {
    if (!this.layers.has(this.variant)) this.layers.set(this.variant, this.kind.draw(this.variant));
    return this.layers.get(this.variant);
  }

  draw(painter, way) {
    const { x, y } = this.kind;
    const left = x + this.stop - way;
    if (this.variant === 'gone' || left > VIEW.width) return;
    painter.stamp(this.layer, left, y - this.layer.height);
  }
}

{
  const { wood, brown, red, gold, blue, plaster, white, stone } = PALETTE;
  const RIVER = [blue[1], mixColors(blue[1], blue[2], 0.6), blue[2], blue[3], blue[4]];
  const BRIDGE = { width: 78, height: 38, top: 78, from: 10, to: 68 };
  const HOLE = ['..kkkkkkkk..', '.kbbbbbbbbk.', 'kbbbwwbbbbbk', 'kbbbbbbooobk', '.kbbbbooookb', '..kbbbbooobk', '...kkkkkkkk.']; // with a fish in it

  // The river goes under the road. The boards lie across it, and one of them is missing.
  const bridge = (cover) => {
    const { width, height, from, to } = BRIDGE;
    return landProp(width, height, (part) => {
      for (let y = 6; y < height; y += 1) {
        const bank = Math.round(1.6 * Math.sin(y * 0.5));
        for (let x = from + bank; x < to + bank; x += 1) part.dot(x, y, toneAt(RIVER, 0.3 + 0.22 * Math.sin(x * 0.5 + y * 1.3) + (y / height) * 0.2, x, y, 0.6));
      }
      const [top, bottom] = [12, 27]; // narrower than the road, so one sees the water on both sides
      [8, 34, 66].forEach((x) => { part.rect(x, bottom, 4, 7, wood[1]); part.rect(x, bottom, 1, 7, wood[2]); });
      for (let x = 2; x < width - 2; x += 5) {
        part.rect(x, top, 5, bottom - top, wood[3]);
        part.rect(x, top, 1, bottom - top, wood[4]);
        part.rect(x + 4, top, 1, bottom - top, wood[1]);
      }
      part.rect(2, bottom, width - 4, 2, wood[1]);
      [4, 37, 70].forEach((x) => { part.rect(x, top - 9, 3, 10, wood[3]); part.rect(x + 2, top - 9, 1, 10, wood[1]); });
      part.rect(2, top - 7, width - 4, 2, wood[4]);
      if (cover === 'usual') part.map(HOLE, { k: wood[0], b: blue[2], w: white[4], o: PALETTE.orange[3] }, 30, 16);
      if (cover === 'mended') [16, 20].forEach((y) => { part.rect(27, y, 18, 4, red[2]); part.rect(27, y, 18, 1, red[3]); });
      if (cover === 'door') {
        part.shape([[26, 14], [46, 13], [48, 25], [28, 26]], [wood[2], wood[3], wood[4]], 0.1);
        part.rect(31, 16, 5, 7, wood[2]);
        part.rect(39, 15, 5, 7, wood[2]);
        part.dot(45, 19, gold[3]);
      }
    }, { isOutlined: false, tint: 0.2 });
  };

  // The neighbour's bridge: white icing, and one can see the glue.
  const paperBridge = (isTorn) => landProp(78, 48, (part) => {
    for (let x = 12; x < 68; x += 1) part.rect(x, 28, 1, 20, toneAt(RIVER, 0.4 + 0.2 * Math.sin(x * 0.6), x, 3, 0.6));
    for (let x = 2; x < 76; x += 1) {
      const rise = Math.round(11 * Math.sin(((x - 2) / 74) * Math.PI));
      const sag = isTorn ? Math.round(Math.max(0, 13 - Math.abs(x - 40))) : 0;
      part.rect(x, 26 - rise + sag, 1, 12, x % 9 === 0 ? white[2] : white[4]);
      part.rect(x, 26 - rise + sag, 1, 2, PALETTE.pink[3]);
      if (x % 6 < 3) part.rect(x, 20 - rise + sag, 2, 6, plaster[4]);
      part.rect(x, 19 - rise + sag, 1, 1, PALETTE.pink[4]);
    }
  });

  const goose = (isLooking) => landProp(20, 24, (part) => part.map([
    ...(isLooking ? ['...WWW........', '.ooWkWW.......', '..oWWWW.......'] : ['..WWWW........', 'ooWkWW........', '..WWWW........']),
    '...WWW........', '...WWv........', '...WWv........', '...WWv.......W', '...WWWWWWWWWWW', '..WWWWWWWWWWWv', '..WWWWWvvvWWv.', '..vWWWWWWWWvv.', '...vvWWWWvvv..', '.....vvvvv....', '.....o...o....', '.....o...o....', '....oo..oo....',
  ], { W: white[4], v: white[2], k: OUTLINE, o: PALETTE.orange[3] }, 2, 5), { tint: 0.1 });

  const snowman = (isDown) => landProp(38, 46, (part) => {
    if (isDown) {
      part.blob(12, 38, 10, 7, SNOW, 0.08);
      part.blob(27, 40, 7, 5, SNOW, 0.05);
      part.rect(2, 42, 9, 3, PALETTE.black[1]);
      part.rect(26, 39, 5, 1, PALETTE.orange[3]);
      return;
    }
    part.blob(15, 36, 12, 10, SNOW, 0.06);
    part.blob(15, 21, 9, 8, SNOW, 0.1);
    part.blob(15, 10, 6.5, 6.5, SNOW, 0.14);
    part.rect(9, 3, 13, 2, PALETTE.black[1]);
    part.rect(11, 0, 9, 4, PALETTE.black[1]);
    part.rect(11, 2, 9, 1, red[2]);
    [[12, 9], [16, 9], [15, 19], [15, 23], [15, 32]].forEach(([x, y]) => part.dot(x, y, OUTLINE));
    part.rect(9, 11, 5, 1, PALETTE.orange[3]);
    part.line(23, 20, 30, 15, brown[2]);
    part.rect(27, 17, 2, 28, wood[2]);
    part.rect(23, 14, 13, 9, wood[4]);
    [[25, 16, 8], [25, 18, 6], [25, 20, 9]].forEach(([x, y, wide]) => part.rect(x, y, wide, 1, wood[1]));
  }, { tint: 0.12 });

  const looseWheel = () => {
    const wheel = drawCarriageWheel(REAR_WHEEL.radius, 5);
    const flat = new PixelLayer(26, 13);
    flat.context.imageSmoothingEnabled = false;
    flat.context.drawImage(wheel.canvas, 1, 1, 24, 11);
    return flat;
  };

  // Behind it somebody is on a hunt.
  const curtain = () => landProp(54, 62, (part) => {
    part.rect(2, 1, 50, 3, gold[3]);
    part.rect(2, 3, 50, 1, gold[1]);
    [[0, 0], [50, 0]].forEach(([x, y]) => part.rect(x, y, 4, 5, gold[3]));
    for (let x = 4; x < 50; x += 1) {
      const fold = 0.5 + 0.34 * Math.sin(x * 0.95);
      const drop = 54 + Math.round(1.4 * Math.sin(x * 0.95 + 1));
      for (let y = 4; y < drop; y += 1) part.dot(x, y, toneAt(PALETTE.green, fold - 0.04, x, y, 0.4));
      part.rect(x, drop - 3, 1, 2, gold[2]);
    }
    [[20, 57], [30, 57]].forEach(([x, y]) => { part.rect(x, y, 6, 4, stone[4]); part.rect(x - 1, y + 2, 4, 2, stone[3]); }); // his socks
  }, { tint: 0.14 });

  // The king of the neighbours in wood and mustard. He has no nose yet.
  const statue = (hasNose) => landProp(34, 64, (part) => {
    part.shape([[4, 50], [30, 50], [32, 63], [2, 63]], wood, 0.1);
    part.shape([[10, 24], [24, 24], [28, 50], [6, 50]], gold, 0.02);
    part.blob(17, 16, 7, 8, gold, 0.1);
    part.map(['g...g...g', 'gg.ggg.gg', 'ggggggggg', 'GGGGGGGGG'], { g: gold[4], G: gold[2] }, 12, 4);
    [[14, 15], [19, 15]].forEach(([x, y]) => part.dot(x, y, gold[0]));
    part.rect(14, 21, 6, 1, gold[0]);
    if (hasNose) part.map(['.nnn.', 'nNnnn', 'nnnnm', '.mmm.'], { n: PALETTE.orange[3], N: gold[4], m: PALETTE.orange[1] }, 14, 16); // big enough to be seen from far away
    part.line(24, 28, 31, 12, gold[2]);
    part.line(25, 28, 32, 12, gold[3]);
  }, { tint: 0.12 });

  Object.assign(STOP_PROPS, {
    fork: { x: 116, y: 88, draw: () => forkSign() },
    bridge: { x: 128, y: BRIDGE.top + BRIDGE.height, draw: bridge, after: (done) => (done.includes('away door') ? 'door' : done.includes('late') ? 'mended' : 'usual') },
    wheel: { x: 124, y: 104, draw: looseWheel, after: () => 'gone' },
    goose: { x: 126, y: 98, draw: () => goose(false), after: (done, accepted) => (accepted ? 'gone' : 'usual') },
    snowman: { x: 122, y: 98, draw: (variant) => snowman(variant === 'down'), after: (done, accepted) => (accepted ? 'down' : 'usual') },
    statue: { x: 146, y: 88, draw: (variant) => statue(variant === 'nose'), after: (done, accepted) => (accepted ? 'nose' : 'usual') },
    paper: { x: 126, y: 106, draw: (variant) => paperBridge(variant === 'torn'), after: (done, accepted) => (accepted ? 'torn' : 'usual') },
    curtain: { x: 150, y: 88, draw: curtain },
  });
}
