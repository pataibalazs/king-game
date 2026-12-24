// Trouble in the night: three robbers want the treasure, and the guard sleeps. The king moves the light of his lantern.
// Whoever is caught in it freezes and pretends to be something else. See TroublePlace in fire.js.
Object.assign(PLACES, { robbers: { title: 'Robbers at night!', light: { x: 86, y: 70 } } });
Object.assign(BACKGROUND, { robbers: { 'music-night': 0.14, evening: 0.5 } });
{
  const HOARD = { x: 86, top: 40, base: 66, half: 20 };
  const LANTERN = { x: 86, y: 101 }; // where the king stands
  const GUARD_POST = { x: 122, y: 86 };
  const ROBBER_SECONDS = 30;
  // by the turn: how far the light reaches, how fast they come, and how long they rest before they come again
  const NIGHT = { light: [20, 18, 17], pace: [13, 15.5, 18], rest: [1.1, 0.8, 0.6] };
  const NERVE = { frozen: 0.85, thinks: 0.35, drops: 0.22 }; // seconds: in the light until he runs, still a statue in the dark, until he drops his loot
  const LOOT = { taken: 0.15, back: 0.12 };
  const FLEE = { speed: 46, seconds: 0.56 };
  const NIGHT_COLOR = '20, 16, 46';

  // They come from the left, from the right and from above. "from" and "to" are where their feet are.
  const ROBBERS = [
    { id: 'left', axis: 'x', from: 2, to: 62, y: 98, way: 1, as: ['statue', 'lamp'], look: { hair: 'black', top: 'black', legs: 'black', woolCap: 'black' } },
    { id: 'right', axis: 'x', from: 170, to: 110, y: 99, way: -1, as: ['plant', 'rack'], look: { hair: 'orange', skin: 'tan', top: 'red', legs: 'black', woolCap: 'red' } },
    { id: 'rope', axis: 'y', from: -44, to: 13, x: 86, way: 1, as: ['chandelier'], look: { hair: 'brown', skin: 'umber', top: 'blue', legs: 'black', woolCap: 'blue' } },
  ];
  const EXCUSES = {
    statue: ['I am a statue.', 'Statue. Very old.', 'Made of stone!'], lamp: ['I am a lamp.', 'A lamp. Switched off.', 'Click.'],
    plant: ['I am a plant.', 'Water me on Friday.', 'Rustle, rustle.'], rack: ['I am a coat rack.', 'Hang your coat here.', 'Made of wood. Knock!'],
    chandelier: ['I am a chandelier.', 'Do not look up.', 'Ding. Dong.'],
  };

  // ---- people who turn to stone, or hang with their head down
  const joined = (parts) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    ['legs', 'body', 'head'].forEach((name) => layer.stamp(parts[name]));
    return layer;
  };
  const upsideDown = (layer) => {
    const turned = new PixelLayer(layer.width, layer.height);
    turned.context.translate(0, layer.height);
    turned.context.scale(1, -1);
    turned.context.drawImage(layer.canvas, 0, 0);
    turned.context.setTransform(1, 0, 0, 1, 0, 0);
    return turned;
  };
  const petrified = (layer) => {
    const { grey } = PALETTE;
    const image = layer.context.getImageData(0, 0, layer.width, layer.height);
    const { data } = image;
    const tones = grey.map((color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)));
    const edge = [1, 3, 5].map((i) => parseInt(OUTLINE.slice(i, i + 2), 16));
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0 || (data[i] === edge[0] && data[i + 1] === edge[1] && data[i + 2] === edge[2])) continue;
      const light = (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255;
      data.set(tones[clamp(1 + Math.round(light * 3.4), 1, 4)], i);
    }
    const stone = new PixelLayer(layer.width, layer.height);
    stone.context.putImageData(image, 0, 0);
    return stone;
  };

  // ---- the treasure chamber
  const drawChamber = (isMorning) => (layer) => {
    const { stone, purple, wood, gold, red, blue, plaster, black, grey } = PALETTE;
    const wall = mixRamp(stone, purple[2], 0.28);
    drawBricks(layer, 0, -CEILING_HEIGHT, VIEW.width, FLOOR_Y + CEILING_HEIGHT, wall);
    // the floor: big square plates
    for (let y = FLOOR_Y; y < VIEW.height; y += 1) {
      const depth = (y - 50) / 22;
      const row = Math.floor(6 * Math.log2(depth));
      for (let x = 0; x < VIEW.width; x += 1) {
        const across = (x - 86) / (15 * depth) + 50;
        const isDark = (Math.floor(across) + row) % 2 === 0;
        const isSeam = across - Math.floor(across) < 0.07 || Math.floor(6 * Math.log2((y - 51) / 22)) !== row;
        layer.dot(x, y, isSeam ? stone[1] : isDark ? stone[2] : mixColors(stone[3], plaster[2], 0.35));
      }
    }
    layer.rect(0, FLOOR_Y - 4, VIEW.width, 4, wood[2]);
    layer.rect(0, FLOOR_Y - 4, VIEW.width, 1, wood[4]);
    layer.rect(0, FLOOR_Y - 1, VIEW.width, 1, wood[1]);
    layer.rect(0, FLOOR_Y, VIEW.width, 1, OUTLINE);
    // a long red carpet on the floor
    for (let y = 91; y < 107; y += 1) {
      const isEdge = y === 91 || y === 106;
      const isGold = y === 93 || y === 104;
      for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, isEdge ? OUTLINE : isGold ? gold[2] : red[(x + y) % 9 === 0 ? 1 : 2]);
    }
    [43, 129, 184].forEach((x) => { // windows
      layer.outlined((part) => {
        for (let y = 8; y < 44; y += 1) {
          const half = y < 17 ? Math.round(9 * Math.sqrt(1 - ((17 - y) / 9.5) ** 2)) : 9;
          part.rect(x - half, y, half * 2, 1, wall[4]);
        }
        part.rect(x - 11, 44, 22, 3, wall[4]);
        part.rect(x - 11, 46, 22, 1, wall[2]);
      });
      for (let y = 11; y < 43; y += 1) {
        const half = y < 18 ? Math.round(6 * Math.sqrt(Math.max(0, 1 - ((18 - y) / 7.5) ** 2))) : 6;
        const sky = isMorning ? [PALETTE.orange[4], '#ffe0a6', '#f9f0cf', blue[4]] : [blue[1], blue[0], black[0], black[0]];
        for (let i = -half; i < half; i += 1) layer.dot(x + i, y, toneAt(sky, (43 - y) / 34, x + i, y, 1));
      }
      if (!isMorning) [[-4, 20], [2, 15], [3, 30], [-3, 35], [0, 25]].forEach(([left, y], i) => { if ((i + x) % 3) layer.dot(x + left, y, i % 2 ? gold[4] : '#ffffff'); });
      layer.rect(x - 1, 11, 1, 32, OUTLINE);
      layer.rect(x - 6, 26, 12, 1, OUTLINE);
    });
    if (!isMorning) layer.outlined((part) => { part.blob(132, 18, 3, 3, [gold[3], gold[4], '#ffffff'], 0.3); });
    // a picture of an uncle, and a shield with two swords
    layer.outlined((part) => {
      part.rect(6, 12, 20, 25, gold[2]);
      part.rect(6, 12, 20, 1, gold[4]);
      part.rect(8, 14, 16, 21, PALETTE.green[1]);
      part.rect(12, 18, 8, 9, PALETTE.skin[3]);
      part.rect(11, 16, 10, 3, grey[3]);
      part.rect(11, 25, 10, 5, grey[3]);
      part.rect(9, 30, 14, 5, purple[2]);
      [14, 17].forEach((x) => part.dot(x, 21, OUTLINE));
      part.rect(14, 27, 4, 1, red[1]);
    });
    layer.outlined((part) => {
      [[148, 14, 1], [168, 14, -1]].forEach(([x, y, way]) => {
        part.line(x, y, x + way * 20, y + 22, grey[4]);
        part.line(x + 1, y, x + 1 + way * 20, y + 22, grey[2]);
      });
      part.shape([[150, 17], [167, 17], [167, 28], [159, 37], [150, 28]], blue, 0.02);
      part.map(['..gggg...', '.ggOgGg.g', 'gggggGGgg', '.gggGGg.g', '..gggg...'], { g: gold[3], G: gold[2], O: OUTLINE }, 154, 23); // a fish
    });
    // two columns
    [30, 142].forEach((x) => layer.outlined((part) => {
      for (let i = 0; i < 12; i += 1) part.rect(x - 6 + i, -CEILING_HEIGHT, 1, 82, wall[i < 1 ? 2 : i < 5 ? 4 : i < 9 ? 3 : 2]);
      part.rect(x - 8, 0, 16, 4, wall[4]);
      part.rect(x - 8, 3, 16, 1, wall[2]);
      part.rect(x - 8, 73, 16, 4, wall[4]);
      part.rect(x - 9, 77, 18, 4, wall[3]);
      part.rect(x - 9, 80, 18, 1, wall[1]);
    }));
    // things the robbers may have learned from: a statue, a plant
    layer.outlined((part) => {
      part.rect(6, 72, 16, 12, grey[2]);
      part.rect(6, 72, 16, 2, grey[4]);
      part.rect(8, 76, 12, 5, grey[3]);
      part.rect(8, 80, 12, 1, grey[1]);
    });
    layer.stamp(petrified(joined(drawActingKing(1, { hands: [null, [34, 24]] }))), 14 - SPRITE.footX, 72 - SPRITE.footY);
    layer.outlined((part) => {
      part.rect(192, 44, 2, 20, wood[2]);
      [[185, 56, 6, 3], [201, 55, 6, 3], [184, 48, 5, 3], [202, 47, 5, 3], [188, 41, 4, 4], [198, 41, 4, 4], [193, 36, 4, 5], [193, 49, 5, 4]].forEach(([x, y, a, b]) => part.blob(x, y, a, b, PALETTE.leaf, 0.02));
      part.shape([[185, 64], [201, 64], [198, 82], [188, 82]], PALETTE.roof, 0.05);
      part.rect(184, 63, 18, 3, PALETTE.roof[4]);
    });
    // the banner over the treasure, and the block it lies on
    layer.outlined((part) => {
      part.shape([[72, 2], [101, 2], [101, 30], [86, 37], [72, 30]], red, 0);
      part.rect(70, 0, 33, 2, wood[3]);
      part.map(['g..g..g', 'gg.g.gg', 'ggggggg', 'gGgGgGg', 'ggggggg'], { g: gold[3], G: red[3] }, 83, 14);
    });
    layer.outlined((part) => {
      part.rect(HOARD.x - 26, 80, 52, 8, wall[2]);
      part.rect(HOARD.x - 26, 80, 52, 2, wall[4]);
      part.rect(HOARD.x - 22, 66, 44, 14, wall[3]);
      part.rect(HOARD.x - 22, 66, 44, 2, wall[4]);
      part.rect(HOARD.x + 14, 68, 8, 12, wall[2]);
      part.rect(HOARD.x - 9, 71, 18, 6, gold[2]);
      part.rect(HOARD.x - 9, 71, 18, 1, gold[4]);
      part.rect(HOARD.x - 7, 73, 14, 2, gold[1]);
    });
  };

  // The heap in five sizes, from nearly nothing to everything.
  const drawHoard = (size) => outlinedThing(46, 32, (part) => {
    const { gold, red, blue, white, green } = PALETTE;
    const high = 5 + size * 5;
    const half = 11 + size * 2;
    for (let x = -half; x < half; x += 1) {
      const top = Math.round(31 - high * Math.sqrt(Math.max(0, 1 - (x / half) ** 2)));
      for (let y = top; y < 31; y += 1) {
        // round coins, three squares wide, some of them in the light
        const row = Math.floor(y / 2);
        const along = (x + 60 + (row % 2) * 2) % 4;
        const tone = noiseAt(Math.floor((x + 60 + (row % 2) * 2) / 4), row, 4);
        const plain = x > half * 0.4 ? 2 : 3;
        part.dot(23 + x, y, gold[y === top ? 4 : along === 3 ? 1 : y % 2 === 0 && tone > 0.45 ? 4 : plain]);
      }
    }
    if (size > 0) part.rect(14, 27, 3, 3, red[4]);
    if (size > 1) { part.rect(28, 23, 3, 3, blue[4]); part.rect(28, 23, 1, 1, '#ffffff'); }
    if (size > 2) part.map(['w...w', 'w...w', 'wwwww', '.www.', '..w..', '.www.'], { w: white[3] }, 30, 11);
    if (size > 3) { part.map(['g.g.g', 'ggggg', 'gGgGg'], { g: gold[4], G: red[3] }, 20, 4); part.rect(12, 18, 3, 3, green[4]); }
  });

  // The dark, twice as big as the room, with a hole for the light. Its edge has steps.
  const drawDark = (radius) => {
    const layer = new PixelLayer(VIEW.width * 2, PLACE_HEIGHT * 2);
    const { width, height } = layer;
    const steps = [[0, 'rgba(255, 214, 120, 0.06)'], [1, `rgba(${NIGHT_COLOR}, 0.3)`], [4, `rgba(${NIGHT_COLOR}, 0.56)`], [8, `rgba(${NIGHT_COLOR}, 0.79)`]];
    for (let y = 0; y < height; y += 1) {
      const dy = y + 0.5 - height / 2;
      if (Math.abs(dy) > radius + 12) {
        layer.rect(0, y, width, 1, steps[3][1]);
        continue;
      }
      const side = width / 2 - radius - 12;
      layer.rect(0, y, side, 1, steps[3][1]);
      layer.rect(width - side, y, side, 1, steps[3][1]);
      for (let x = side; x < width - side; x += 1) {
        const away = Math.hypot(x + 0.5 - width / 2, dy) - radius + (ditherAt(x, y) - 0.5) * 2;
        layer.dot(x, y, [...steps].reverse().find(([from]) => away >= from)?.[1] ?? steps[0][1]);
      }
    }
    return layer;
  };

  // ---- what robbers pretend to be
  const DISGUISES = {
    statue(look) {
      const layer = new PixelLayer(SPRITE.width, SPRITE.height);
      layer.stamp(petrified(joined(drawActingPerson(look, { hands: [[17, 41], [33, 25]], eyesClosed: true }))));
      layer.outlined((part) => { part.rect(15, 50, 18, 4, PALETTE.grey[2]); part.rect(15, 50, 18, 1, PALETTE.grey[4]); });
      return layer;
    },
    lamp(look) {
      const { gold, orange, white } = PALETTE;
      const layer = joined(drawActingPerson(look, { hands: [[21, 44], [27, 44]] }));
      layer.outlined((part) => {
        part.shape([[19, 20], [29, 20], [35, 34], [13, 34]], [orange[2], orange[3], gold[3], gold[4], white[4]], 0.05);
        part.rect(13, 33, 22, 1, orange[2]);
        [14, 18, 22, 26, 30, 33].forEach((x) => part.rect(x, 34, 1, 2, orange[3]));
      });
      return layer;
    },
    plant(look) {
      const { leaf, roof } = PALETTE;
      const layer = joined(drawActingPerson(look, { hands: [[13, 28], [35, 28]], eyesClosed: false }));
      layer.outlined((part) => {
        [[12, 25, 4, 3], [9, 21, 3, 4], [15, 20, 3, 4], [36, 25, 4, 3], [39, 21, 3, 4], [33, 20, 3, 4]].forEach(([x, y, a, b]) => part.blob(x, y, a, b, leaf, 0.1));
        [[24, 21, 3, 4], [19, 23, 3, 3], [29, 23, 3, 3]].forEach(([x, y, a, b]) => part.blob(x, y, a, b, leaf, 0.05));
      });
      layer.outlined((part) => {
        part.shape([[16, 42], [33, 42], [31, 52], [18, 52]], roof, 0.05);
        part.rect(15, 41, 19, 3, roof[4]);
      });
      return layer;
    },
    rack(look) {
      const { red, blue, brown } = PALETTE;
      const layer = joined(drawActingPerson(look, { hands: [[13, 31], [35, 31]], eyesClosed: true }));
      layer.outlined((part) => { // a hat at the left, a scarf at the right
        part.rect(8, 28, 11, 2, brown[2]);
        part.rect(10, 24, 7, 4, brown[3]);
        part.rect(10, 27, 7, 1, red[3]);
        part.rect(33, 31, 4, 14, blue[3]);
        [33, 37, 41].forEach((y) => part.rect(33, y, 4, 2, blue[4]));
        part.rect(37, 31, 3, 10, blue[2]);
      });
      return layer;
    },
    chandelier(look) {
      const { gold, white } = PALETTE;
      const layer = upsideDown(joined(drawActingPerson(look, { hands: [[12, 34], [36, 34]], eyesClosed: true })));
      layer.outlined((part) => { [11, 36].forEach((x) => { part.rect(x - 1, 21, 4, 2, gold[2]); part.rect(x, 15, 2, 6, white[4]); }); });
      [11, 36].forEach((x) => { layer.rect(x, 11, 2, 3, gold[3]); layer.rect(x, 12, 1, 2, gold[4]); layer.dot(x + 1, 10, gold[4]); });
      return layer;
    },
  };

  const drawSack = (isFull) => outlinedThing(16, 18, (part) => {
    const { wood, gold } = PALETTE;
    const [half, high] = isFull ? [6, 6] : [4, 5];
    part.blob(8, 16 - high, half, high, wood, 0.1);
    part.rect(6, 16 - high * 2 - 1, 4, 3, wood[3]);
    part.rect(6, 16 - high * 2 + 1, 4, 1, wood[1]);
    if (isFull) { part.rect(6, 1, 2, 3, gold[4]); part.rect(8, 2, 2, 2, gold[3]); part.rect(5, 10, 5, 1, gold[2]); part.rect(7, 8, 1, 5, gold[2]); }
  });
  const drawLantern = () => outlinedThing(9, 13, (part) => {
    const { black, gold } = PALETTE;
    part.rect(3, 1, 3, 1, black[3]);
    part.rect(2, 2, 5, 2, black[3]);
    part.rect(1, 4, 7, 7, black[3]);
    part.rect(2, 5, 5, 5, gold[4]);
    part.rect(4, 6, 1, 3, '#ffffff');
    part.rect(1, 10, 7, 2, black[2]);
  });
  const drawCan = () => outlinedThing(18, 13, (part) => {
    const { green } = PALETTE;
    part.rect(7, 4, 8, 8, green[2]);
    part.rect(7, 4, 8, 1, green[4]);
    part.rect(7, 5, 2, 7, green[3]);
    part.line(1, 3, 7, 8, green[3]);
    part.rect(1, 1, 2, 4, green[4]);
    part.rect(9, 1, 5, 1, green[2]);
    part.rect(14, 2, 2, 5, green[2]);
  });
  const drawPaper = () => outlinedThing(11, 13, (part) => { // "To whom it may concern"
    part.rect(1, 1, 9, 11, '#ffffff');
    [3, 5, 7].forEach((y) => part.rect(2, y, y === 7 ? 4 : 7, 1, PALETTE.grey[2]));
    part.rect(7, 8, 2, 2, PALETTE.red[3]);
  });
  const SNORE = ['zzzz', '..z.', '.z..', 'zzzz'];

  ROOMS.robbers = class RobbersPlace extends TroublePlace {
    constructor(tools) {
      super('robbers', tools, { rules: 'Move the light. Every robber in it freezes, and soon he runs away!', startLabel: 'Light my lantern', seconds: ROBBER_SECONDS, spot: { x: HOARD.x, y: 52 } });
      this.night = buildScene(drawChamber(false), false, 0.2);
      this.morning = buildScene(drawChamber(true), false, 0.05);
      this.hoards = [0, 1, 2, 3, 4].map(drawHoard);
      this.sacks = [drawSack(false), drawSack(true)];
      this.lantern = drawLantern();
      this.can = drawCan();
      this.paper = drawPaper();
      this.disguises = new Map();
      this.reset();
    }

    reset() {
      const { turn } = this;
      this.hoard = 1;
      this.light = { x: 86, y: 60 };
      this.lightGoal = { x: 86, y: 60 };
      this.keys = { x: 0, y: 0 };
      if (this.darkFor !== turn) this.dark = drawDark(NIGHT.light[turn]);
      this.darkFor = turn;
      this.finale = null;
      this.morningShare = 0;
      this.robbers = ROBBERS.map((robber, i) => ({
        ...robber, look: { ...robber.look, striped: true, mask: true, curls: turn, tie: turn === 2 }, place: robber.from, state: 'waits', time: 0, wait: [0.3, 1.7, 3.2][i],
        lit: 0, hasLoot: false, walked: 0, disguise: 0, excuse: i,
      }));
    }

    // ---- the player
    point(x, y) {
      if (this.isPlaying && this.ending === null) this.lightGoal = { x, y: clamp(y, 0, 104) };
    }

    tap(x, y) {
      if (x !== undefined) this.point(x, y);
    }

    press(key) {
      if (!this.isPlaying) super.press(key);
    }

    hold(key, isDown) {
      const way = { ArrowLeft: ['x', -1], ArrowRight: ['x', 1], ArrowUp: ['y', -1], ArrowDown: ['y', 1] }[key];
      if (!way) return;
      const [axis, side] = way;
      if (isDown) this.keys[axis] = side;
      else if (this.keys[axis] === side) this.keys[axis] = 0;
    }

    // ---- the round
    get safe() {
      return this.hoard;
    }

    play(delta) {
      this.robbers.forEach((robber) => this.moveRobber(robber, delta));
      this.countSeconds();
      if (this.left <= 0) this.finish();
    }

    spotOf(robber) {
      return robber.axis === 'x' ? { x: robber.place, y: robber.y - 14 } : { x: robber.x, y: robber.place + 16 };
    }

    isLit(robber) {
      const { x, y } = this.spotOf(robber);
      return Math.hypot(x - this.light.x, y - this.light.y) < NIGHT.light[this.turn] + 1;
    }

    // Everything one of them does: waits, sneaks, freezes, runs, grabs, and sneaks home with a full sack.
    moveRobber(robber, delta) {
      robber.time += delta;
      const isLit = this.isLit(robber);
      const become = (state) => { robber.state = state; robber.time = 0; };
      const pace = NIGHT.pace[this.turn] * (robber.axis === 'y' ? 0.8 : 1);
      if (robber.state === 'waits') {
        if (robber.time > robber.wait) become('sneaks');
      } else if (robber.state === 'sneaks') {
        if (isLit) this.freeze(robber);
        else if (this.sneak(robber, robber.to, pace, delta)) become('grabs');
      } else if (robber.state === 'frozen') {
        if (isLit) robber.lit += delta;
        robber.dark = isLit ? 0 : robber.dark + delta;
        if (robber.hasLoot && robber.lit > NERVE.drops) this.dropLoot(robber);
        if (robber.lit > NERVE.frozen) this.scare(robber);
        else if (robber.dark > NERVE.thinks) become(robber.hasLoot ? 'carries' : 'sneaks');
      } else if (robber.state === 'grabs') {
        if (isLit) this.freeze(robber);
        else if (robber.time > 0.75) this.takeLoot(robber);
      } else if (robber.state === 'carries') {
        if (isLit) this.freeze(robber);
        else if (this.sneak(robber, robber.from, pace * 1.35, delta)) this.escape(robber);
      } else if (robber.state === 'flees') {
        const way = Math.sign(robber.from - robber.to);
        const step = FLEE.speed * delta;
        robber.place = way > 0 ? Math.min(robber.from, robber.place + step) : Math.max(robber.from, robber.place - step);
        robber.walked += step;
        if (robber.time > FLEE.seconds) {
          become('waits');
          robber.wait = NIGHT.rest[this.turn] * randomBetween(0.6, 1.3);
        }
      }
    }

    // Some long steps on tiptoe, then he listens. Returns whether he has arrived.
    sneak(robber, goal, pace, delta) {
      const rhythm = (robber.time + robber.excuse * 0.3) % 1.15;
      if (rhythm > 0.8) return false;
      const step = pace * 1.44 * delta;
      const before = Math.floor(robber.walked / STEP_LENGTH);
      robber.walked += step;
      if (Math.floor(robber.walked / STEP_LENGTH) !== before) sound.play('step1', { volume: 0.13, tone: 9 + (before % 2) * 3 });
      const away = goal - robber.place;
      robber.place += Math.sign(away) * Math.min(step, Math.abs(away));
      return Math.abs(away) <= step;
    }

    freeze(robber) {
      Object.assign(robber, { state: 'frozen', time: 0, lit: 0, dark: 0, disguise: robber.disguise + 1, excuse: robber.excuse + 1 });
      const as = this.disguiseOf(robber);
      const { x, y } = this.spotOf(robber);
      this.showGain(clamp(x, 44, 128), Math.max(12, y - 20), EXCUSES[as][robber.excuse % 3], 'is-name');
      sound.play('pair', { volume: 0.2, tone: -5 + ROBBERS.findIndex(({ id }) => id === robber.id) * 3 });
    }

    disguiseOf(robber) {
      return robber.as[robber.disguise % robber.as.length];
    }

    scare(robber) {
      robber.state = 'flees';
      robber.time = 0;
      const { x, y } = this.spotOf(robber);
      this.puff(x, y + 12, PALETTE.white[2], 5, { spread: 14, rise: 5, size: 3, seconds: 0.5 });
      sound.play('whoosh', { volume: 0.3, tone: 3 });
      this.did('robber', 1);
    }

    takeLoot(robber) {
      robber.hasLoot = true;
      robber.state = 'carries';
      robber.time = 0;
      this.hoard = Math.max(0, this.hoard - LOOT.taken);
      this.barHit = 0.35;
      sound.play('pouch', { volume: 0.5 });
      this.scatter(clamp(this.spotOf(robber).x, 68, 104), 58, PALETTE.gold, 6, 0.6);
    }

    dropLoot(robber) {
      robber.hasLoot = false;
      this.hoard = Math.min(1, this.hoard + LOOT.back);
      const { x, y } = this.spotOf(robber);
      this.scatter(x, y, PALETTE.gold, 14, 1);
      this.showGain(x, y - 6, 'Got it back!');
      sound.play('coin1', { volume: 0.5 });
      sound.play('coin2', { volume: 0.4, delay: 0.12 });
    }

    // He is out of the room, with everything in his sack.
    escape(robber) {
      robber.hasLoot = false;
      robber.state = 'waits';
      robber.time = 0;
      robber.wait = NIGHT.rest[this.turn] + 0.8;
      sound.play('squirrel', { volume: 0.25, tone: -3 });
    }

    // ---- the end: it gets light, and the guard has a plant to water
    finish() {
      this.finale = 0;
      this.robbers.forEach((robber) => {
        Object.assign(robber, { state: 'caught', time: 0, disguise: 0 });
        if (robber.axis === 'x') robber.place = robber.way > 0 ? clamp(robber.place, 34, 58) : clamp(robber.place, 134, 142);
        else robber.place = clamp(robber.place, 6, 13);
      });
      this.end(this.turn === 2 ? 5 : 4.6);
      sound.play('rooster', { volume: 0.4 });
      sound.play('sneeze', { volume: 0.7, delay: 1.85 });
      if (this.turn < 2) sound.play('squirrel', { volume: 0.4, tone: -4, delay: 3 });
      sound.play('cheer', { volume: 0.3, delay: 3.4 });
    }

    // ---- every frame
    animate(delta) {
      const { light, lightGoal, keys } = this;
      if (this.isPlaying && this.ending === null) {
        lightGoal.x = clamp(lightGoal.x + keys.x * 105 * delta, 0, VIEW.width);
        lightGoal.y = clamp(lightGoal.y + keys.y * 85 * delta, 0, 104);
      }
      const follow = Math.min(1, delta * 16);
      light.x += (lightGoal.x - light.x) * follow;
      light.y += (lightGoal.y - light.y) * follow;
      if (this.finale === null) return;
      const before = this.finale;
      this.finale += delta;
      this.morningShare = smooth(shareOf(this.finale, 0.1, 0.8));
      if (this.finale > 1.5 && this.finale < 2.3 && Math.random() < delta * 40) this.dripWater();
      const passes = (moment) => before < moment && this.finale >= moment;
      if (passes(2.95)) this.robbers.forEach((robber) => { this.puff(this.spotOf(robber).x, this.spotOf(robber).y + 10, PALETTE.white[2], 6, { spread: 16, rise: 6, size: 3, seconds: 0.5 }); });
      if (this.finale > 2.95 && this.turn < 2) this.robbers.forEach((robber) => {
        robber.place += Math.sign(robber.from - robber.to) * 74 * delta;
        robber.walked += 74 * delta;
      });
    }

    dripWater() {
      const plant = this.robbers[1];
      this.sparks.push({ x: plant.place - 6 + randomBetween(-2, 3), y: plant.y - 36, speedX: 12, speedY: 12, color: PALETTE.blue[Math.random() < 0.5 ? 3 : 4], size: 1, left: 0.4 });
    }

    // ---- drawing
    drawScene() {
      const { painter, morningShare } = this;
      painter.stamp(this.night, 0, -CEILING_HEIGHT);
      if (morningShare > 0) painter.faded(morningShare, () => painter.stamp(this.morning, 0, -CEILING_HEIGHT));
      const size = clamp(Math.ceil(this.hoard * 5) - 1, 0, 4);
      if (this.hoard > 0.02) painter.stamp(this.hoards[size], HOARD.x - 23, HOARD.base - 31);
      this.drawGuard();
      this.robbers.forEach((robber) => this.drawRobber(robber));
      if (morningShare < 1) {
        const draw = () => painter.stamp(this.dark, this.light.x - VIEW.width, this.light.y - PLACE_HEIGHT);
        if (!this.isPlaying && !this.isSettled) painter.faded(0.75, draw); // before the game one may look around
        else if (this.finale === null && !this.isSettled) draw();
        else painter.faded(1 - morningShare, draw);
      }
      this.drawKing();
      if (this.finale === null) {
        this.drawGlints();
        this.robbers.forEach((robber) => this.drawEyes(robber));
        this.drawSnore();
      }
    }

    drawRobber(robber) {
      const { painter } = this;
      if (robber.state === 'waits') return;
      if (robber.axis === 'y') {
        this.drawOnRope(robber);
        return;
      }
      const { place, y, way, state, walked } = robber;
      const isStill = state === 'frozen' || (state === 'caught' && this.finale < 2.95);
      drawShadow(painter, place, y, 8);
      if (isStill) {
        const isAwake = state === 'caught' && this.finale > 1.85; // the water has done it
        const shiver = !wantsLessMotion.matches && (robber.lit > 0.35 || (isAwake && robber.id === 'right')) ? Math.sin(this.time * 60) * 0.5 : 0;
        const sneeze = robber.id === 'right' && isAwake ? arch(shareOf(this.finale, 2.3, 0.4)) * 4 : 0;
        painter.stamp(this.disguised(robber), place - SPRITE.footX + shiver - sneeze, y - SPRITE.footY);
        return;
      }
      if (state === 'caught') {
        this.drawCaught(robber);
        return;
      }
      const facing = state === 'sneaks' || state === 'grabs' ? way : -way;
      const isRunning = state === 'flees';
      const isListening = !isRunning && state !== 'grabs' && (robber.time + robber.excuse * 0.3) % 1.15 > 0.8;
      const hands = state === 'grabs' ? [[29, 25], [33, 24]] : isRunning ? [[17, 28], [32, 26]] : isListening ? [[27, 40], [30, 34]] : [[29, 35], [34, 34]];
      const legs = isListening || state === 'grabs' ? 'stand' : walkingLegs(walked);
      const lift = isRunning || isListening || state === 'grabs' ? 0 : arch((walked / STEP_LENGTH) % 1) * 1.6; // on tiptoe
      painter.stamp(this.sacks[Number(robber.hasLoot)], place - facing * 9 - 8, y - 31 - lift);
      stampLeaning(painter, actingPerson(robber.look, { hands, legs, mouthOpen: isRunning, headTurned: isListening }, facing < 0), place, y, { lean: isRunning ? facing * 3 : isListening ? 0 : facing * 2, lift });
    }

    disguised(robber) {
      const as = this.disguiseOf(robber);
      const key = `${as} ${robber.look.curls}`;
      if (!this.disguises.has(key)) this.disguises.set(key, DISGUISES[as](robber.look));
      return this.disguises.get(key);
    }

    // Away they go. Or, the third time, they have brought a letter.
    drawCaught(robber) {
      const { painter } = this;
      const { place, y, way, walked, look } = robber;
      if (this.turn < 2) {
        painter.stamp(this.sacks[0], place + way * 9 - 8, y - 32);
        stampLeaning(painter, actingPerson(look, { hands: [[17, 26], [32, 25]], legs: walkingLegs(walked), mouthOpen: true }, way > 0), place, y, { lean: -way * 3 });
        return;
      }
      const bow = arch(shareOf(this.finale, 3.5, 0.9)) * 4;
      stampLeaning(painter, actingPerson(look, { hands: [[30, 38], [34, 36]], smiling: true }, way < 0), place, y, { lean: way * bow * 0.5, headDrop: bow * 0.6 });
      painter.stamp(this.paper, place + way * 12 - 5, y - 24);
    }

    // The third one hangs on a rope, with his head down.
    drawOnRope(robber) {
      const { painter } = this;
      const { x, place, state, look } = robber;
      const isStill = state === 'frozen' || (state === 'caught' && this.finale < 2.95);
      const swing = state === 'flees' || wantsLessMotion.matches ? 0 : Math.sin(this.time * 1.7) * (isStill ? 0.4 : 1.4);
      const top = place - (SPRITE.height - SPRITE.footY);
      painter.rect(x - 1, -CEILING_HEIGHT, 3, place + CEILING_HEIGHT + 2, OUTLINE);
      painter.rect(x, -CEILING_HEIGHT, 1, place + CEILING_HEIGHT + 2, PALETTE.wood[4]);
      let picture = null;
      if (isStill) picture = this.disguised(robber);
      else {
        const hasPaper = state === 'caught' && this.turn === 2;
        const hands = state === 'grabs' ? [[19, 23], [29, 22]] : state === 'sneaks' ? [[20, 28], [29, 27]] : hasPaper ? [[18, 30], [31, 27]] : [[17, 36], [31, 36]];
        picture = this.hangingPicture(look, hands, state === 'flees' || (state === 'caught' && !hasPaper));
        if (hasPaper) painter.stamp(this.paper, x + 3, top + 26);
      }
      if (robber.hasLoot) painter.stamp(this.sacks[1], x + 6, place + 8);
      painter.stamp(picture, x - SPRITE.footX + swing, top);
    }

    hangingPicture(look, hands, mouthOpen) {
      const key = JSON.stringify([look.curls, hands, mouthOpen]);
      if (!this.disguises.has(key)) this.disguises.set(key, upsideDown(joined(drawActingPerson(look, { hands, mouthOpen }))));
      return this.disguises.get(key);
    }

    // Gold shines a little even at night.
    drawGlints() {
      const count = Math.ceil(this.hoard * 5);
      for (let i = 0; i < count; i += 1) {
        const age = (this.time * 0.5 + i * 0.37) % 1;
        if (age > 0.3) continue;
        const turn = Math.floor(this.time * 0.5 + i * 0.37);
        const x = HOARD.x - 13 + Math.floor(noiseAt(i, turn) * 26);
        const y = HOARD.base - 3 - Math.floor(noiseAt(turn, i) * (4 + this.hoard * 14));
        this.painter.rect(x, y, 1, 1, PALETTE.gold[4]);
        if (age > 0.08 && age < 0.22) { this.painter.rect(x - 1, y, 3, 1, PALETTE.gold[4]); this.painter.rect(x, y - 1, 1, 3, PALETTE.gold[4]); }
      }
    }

    // Two white eyes in the dark, wherever somebody is.
    drawEyes(robber) {
      if (robber.state === 'waits' || robber.state === 'frozen' || this.isLit(robber) || !this.isPlaying) return;
      if ((this.time + robber.excuse) % 2.7 < 0.12) return;
      const { painter } = this;
      const isUp = robber.axis === 'y';
      const facing = robber.state === 'sneaks' || robber.state === 'grabs' ? robber.way : -robber.way;
      const [x, y] = isUp ? [robber.x, robber.place + 18] : [robber.place + facing * 3, robber.y - 19];
      [-2, 1].forEach((left) => {
        painter.rect(x + left - 0.5, y, 2, 2, '#ffffff');
        painter.rect(x + left + (facing > 0 && !isUp ? 0.5 : -0.5), y + 1, 1, 1, OUTLINE);
      });
      if (robber.hasLoot) painter.rect(x - facing * 12, y - 8 + Math.sin(this.time * 6), 1, 1, PALETTE.gold[4]);
    }

    drawGuard() {
      const { painter, finale } = this;
      const { x, y } = GUARD_POST;
      const look = guardLookFor(this.kingLevel);
      const isAsleep = finale === null || finale < 0.55;
      if (isAsleep) {
        const breath = Math.sin(this.time * 1.8);
        drawShadow(painter, x, y, 8);
        stampLeaning(painter, personSprite(look, { ...STANDING, eyesClosed: true, mouthOpen: breath > 0 }, true, 1), x, y, { lean: -1 - breath * 0.4, headDrop: 1.6 + breath * 0.7 });
        return;
      }
      // he is awake, he looks around, and he has a job
      const walk = smooth(shareOf(finale, 0.75, 0.55));
      const plant = this.robbers[1];
      const goal = Math.min(plant.id === 'right' && finale < 2.95 ? plant.place - 19 : this.guardAt ?? 118, 124);
      if (finale < 2.95) this.guardAt = goal;
      const at = [x + (goal - x) * walk, y + (plant.y - 3 - y) * walk];
      const hop = shareOf(finale, 0.55, 0.2) < 1 ? arch(shareOf(finale, 0.55, 0.2)) * 4 : 0;
      const isWatering = finale > 1.35 && finale < 2.35;
      const isSurprised = finale > 2.35;
      drawShadow(painter, at[0], at[1], 8);
      stampLeaning(painter, actingPerson({ ...look, item: null }, { hands: isWatering ? [[29, 29], [33, 28]] : isSurprised ? [[17, 27], [31, 27]] : [[27, 40], [31, 38]], legs: walk > 0 && walk < 1 ? walkingLegs(walk * 16) : 'stand', mouthOpen: isSurprised }), at[0], at[1], { lift: hop + (isSurprised ? arch(shareOf(finale, 2.35, 0.25)) * 4 : 0) });
      if (walk > 0.3 && !isSurprised) painter.stamp(mirrored(this.can), at[0] + 3, at[1] - (isWatering ? 30 : 18));
    }

    // The z's get smaller the nearer the morning is.
    drawSnore() {
      const { painter } = this;
      const share = this.isPlaying ? this.left / this.seconds : 1;
      [0, 1, 2].forEach((i) => {
        const age = (this.time * 0.45 + i / 3) % 1;
        if (i / 3 > share) return;
        const size = 1 + Math.floor(age * 1.99);
        painter.faded(1 - age, () => SNORE.forEach((row, line) => [...row].forEach((dot, column) => {
          if (dot === 'z') painter.rect(GUARD_POST.x + 5 + age * 10 + column * size, GUARD_POST.y - 27 - age * 16 + line * size, size, size, PALETTE.white[4]);
        })));
      });
    }

    // The king in his nightcap turns to where his light is.
    drawKing() {
      const { painter, light, finale } = this;
      const { x, y } = LANTERN;
      const way = finale !== null ? 1 : light.x < x - 2 ? -1 : light.x > x + 2 ? 1 : this.kingWay ?? 1;
      this.kingWay = way;
      const isGlad = finale > 3 && this.hoard >= TROUBLE_MARKS.good;
      const high = clamp((x - 10 - light.y + 14) / 60, 0, 1);
      const hand = [35, Math.round(37 - high * 11)];
      const isBlinking = this.time % 5.1 < BLINK_LENGTH;
      const hop = isGlad && !wantsLessMotion.matches ? arch((finale * 2) % 1) * 4 : 0;
      drawShadow(painter, x, y, 10);
      stampLeaning(painter, actingKing(this.kingLevel, { nightcap: true, hands: [isGlad ? [14, 25] : null, hand], eyesClosed: isBlinking }, way < 0), x, y, { lean: way * Math.min(2, Math.abs(light.x - x) / 30), lift: hop, sink: 0.3 * (1 - Math.cos(this.time * 2.4)) });
      const [lanternX, lanternY] = [x + way * (hand[0] - SPRITE.footX) + way * Math.min(2, Math.abs(light.x - x) / 30), y - SPRITE.footY + hand[1] - hop];
      painter.stamp(this.lantern, lanternX - 4, lanternY);
    }
  };
}
