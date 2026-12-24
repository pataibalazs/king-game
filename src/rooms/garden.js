// The garden behind the castle: plant today, be amazed in some days. Six beds, a box with seeds, a can, weeds, a mole, and
// plants that nobody has seen before. Whatever grows here only grows at night, and only where the earth was wet.
//
// GARDEN_THINGS: what the trophy room may show, id -> { title, line, draw(part) }, at most 20 x 18 squares. The ids of what
// has been harvested are in kingdom.part('garden').found.
const GARDEN_THINGS = {};

{
  const P = PALETTE;
  const YOUNG = [P.leaf[1], P.leaf[2], P.leaf[3], P.leaf[4], P.grass[4]]; // the light green of new leaves
  const SAGE = mixRamp(P.leaf, P.teal[3], 0.4);
  const BASKET = 28; // gold of a hamlet; so much the king can carry home in one evening. What is ripe waits for the next one
  const WORTH = { gold: 1, bread: 2, wood: 2, people: 7 }; // in gold, for the basket and for a fair harvest
  const THANKS = { gold: 2, most: 3 }; // of a plant for every evening on which the king himself has watered it, and the most evenings that count
  const FULL = 8; // so many times a bed drinks before it has enough for a day
  const STRAW = [P.wood[2], P.gold[1], P.gold[2], P.gold[3], P.gold[4]];

  // ---- drawing plants. The middle of the foot is at 0,0 and up is less than 0. They get their outline later, see Plant.
  const RIGHT = Math.PI / 180;

  // A leaf or a petal: pointed at both ends, lit from the top left, with a darker line in the middle.
  const blade = (part, x, y, degrees, length, width, ramp, bias = 0, hasLine = true) => {
    const [cos, sin] = [Math.cos(degrees * RIGHT), Math.sin(degrees * RIGHT)];
    const reach = Math.ceil(length);
    for (let dy = -reach; dy <= reach; dy += 1) {
      for (let dx = -reach; dx <= reach; dx += 1) {
        const along = (dx * cos + dy * sin) / length;
        const across = (dy * cos - dx * sin) / (width / 2);
        if (along < 0 || along > 1 || Math.abs(across) > Math.sin(Math.PI * along ** 0.75) + 0.12) continue;
        const light = 0.56 + sin * across * 0.2 - cos * across * 0.24 - along * 0.06 + bias;
        const isLine = hasLine && Math.abs(across) < 1.05 / width && along < 0.8;
        part.dot(Math.round(x + dx), Math.round(y + dy), isLine ? ramp[1] : toneAt(ramp, light, Math.round(x + dx), Math.round(y + dy), 0.5));
      }
    }
  };

  const blades = (part, x, y, all, length, width, ramp, bias) => all.forEach((degrees) => blade(part, x, y, degrees, length, width, ramp, bias));

  // A stem through some places, two squares wide or more: light on the left, dark on the right.
  const stem = (part, places, ramp, thick = 2) => {
    places.slice(1).forEach(([x, y], i) => {
      const [fromX, fromY] = places[i];
      for (let row = 0; row < thick; row += 1) part.line(fromX + row, fromY, x + row, y, row === 0 ? ramp[3] : ramp[row === thick - 1 && thick > 1 ? 1 : 2]);
    });
  };

  const petals = (part, x, y, count, length, width, ramp, turn = 0, bias = 0) => {
    for (let i = 0; i < count; i += 1) blade(part, x, y, turn + (i * 360) / count, length, width, ramp, bias, false);
  };

  const dots = (part, places, color, width = 1, height = 1) => places.forEach(([x, y]) => part.rect(x, y, width, height, color));

  // Every plant begins as a small round head with two leaves on it. Nobody can tell what it will be.
  const baby = (part, skin, hair = YOUNG) => {
    blade(part, 0, -6, -148, 8, 5, hair);
    blade(part, 0, -6, -36, 8, 5, hair, 0.08);
    part.rect(0, -8, 1, 2, hair[1]);
    part.blob(0.5, -3, 4.6, 3.6, skin, 0.1);
  };

  const sock = (part, x, y, ramp, stripe, side = 1) => {
    const foot = side > 0 ? x : x - 4;
    part.rect(x - 1, y - 1, 6, 9, P.leaf[0]);
    part.rect(foot - 1, y + 5, 10, 5, P.leaf[0]);
    part.rect(x, y, 4, 7, ramp[3]);
    part.rect(x + 3, y, 1, 7, ramp[2]);
    part.rect(foot, y + 6, 8, 3, ramp[3]);
    part.rect(foot, y + 8, 8, 1, ramp[2]);
    part.rect(x, y, 4, 2, stripe);
    part.rect(x, y + 4, 4, 1, stripe);
    part.rect(side > 0 ? x + 6 : x - 4, y + 6, 2, 2, stripe);
  };

  const spoon = (part, x, y, size = 1) => {
    const { stone, white } = P;
    part.rect(x, y, 1, 5 + size, stone[4]);
    part.blob(x + 0.5, y + 7 + size, 2 + size * 0.4, 2.6 + size * 0.4, stone, 0.22);
    part.dot(x - 1, y + 6 + size, white[4]);
  };

  const fork = (part, x, y, tall) => {
    const { stone, white } = P;
    part.rect(x, y - tall, 2, tall, stone[3]);
    part.rect(x + 1, y - tall, 1, tall, stone[2]);
    const top = y - tall;
    part.rect(x - 3, top - 5, 8, 6, stone[4]);
    part.rect(x + 4, top - 5, 1, 6, stone[2]);
    part.rect(x - 3, top, 8, 1, stone[2]);
    [x - 3, x + 3].forEach((left) => {
      part.rect(left, top - 14, 2, 10, stone[3]);
      part.rect(left, top - 14, 1, 10, white[2]);
      part.dot(left, top - 14, white[4]);
    });
  };

  const envelope = (part, x, y, seal = P.red) => {
    const { plaster } = P;
    part.rect(x, y, 10, 7, plaster[4]);
    part.rect(x, y + 6, 10, 1, plaster[2]);
    part.line(x, y, x + 4, y + 3, plaster[1]);
    part.line(x + 9, y, x + 5, y + 3, plaster[1]);
    part.rect(x + 3, y + 2, 4, 2, seal[3]);
    part.rect(x + 4, y + 4, 2, 1, seal[2]);
  };

  const wheel = (part, x, y, radius) => {
    const { gold, brown } = P;
    for (let dy = -radius; dy <= radius; dy += 1) {
      for (let dx = -radius; dx <= radius; dx += 1) {
        const far = Math.hypot(dx, dy);
        if (far > radius + 0.3) continue;
        const isSpoke = dx === 0 || dy === 0;
        let color = isSpoke ? gold[3] : brown[1];
        if (far > radius - 1) color = dy < 0 ? gold[4] : gold[2];
        part.dot(x + dx, y + dy, color);
      }
    }
  };

  const carriage = (part, x, y, isLit) => {
    const { orange, gold, purple, leaf } = P;
    [[-9, 5], [9, 5], [-5, 6], [5, 6], [0, 6.5]].forEach(([left, wide], i) => part.blob(x + left, y - 12, wide, 8.5, orange, i === 4 ? 0.1 : -0.04 + left * -0.004));
    part.rect(x - 4, y - 17, 8, 8, gold[1]);
    part.rect(x - 3, y - 18, 6, 9, gold[1]);
    part.rect(x - 3, y - 17, 6, 7, isLit ? gold[4] : purple[1]);
    part.rect(x - 3, y - 17, 2, 4, purple[3]);
    part.rect(x + 1, y - 17, 2, 4, purple[2]);
    part.rect(x - 4, y - 9, 8, 1, gold[3]);
    stem(part, [[x, y - 19], [x + 1, y - 23], [x + 4, y - 24]], leaf);
    blade(part, x, y - 20, -160, 8, 5, leaf);
    [x - 9, x + 9].forEach((left) => wheel(part, left, y - 4, 4));
  };

  const lilyBell = (part, x, y, ramp, size = 0) => {
    const half = 3 + size;
    for (let row = 0; row < 7 + size; row += 1) {
      const wide = row < 2 ? half - 1 : half + (row > 4 + size ? 1 : 0);
      for (let left = -wide; left <= wide; left += 1) part.dot(x + left, y + row, toneAt(ramp, 0.62 - (left / wide) * 0.26 - (row > 5 + size ? 0.16 : 0), x + left, y + row, 0.5));
    }
  };

  // Trees and bushes: some round heaps of leaves, light at the top left.
  const heap = (part, places, ramp) => places.forEach(([x, y, wide, high, bias = 0]) => part.blob(x, y, wide, high, ramp, bias));

  // Branches that hang down on both sides, the ones at the back first.
  const curtain = (part, half, top, long, ramp) => {
    [[1, 0, 1], [0, 1, 0]].forEach(([shift, tone, isBack]) => {
      for (let x = -half + shift; x <= half; x += 2) {
        const side = x / half;
        const start = top + side * side * 5 + isBack * 2 + noiseAt(x, 5) * 3;
        const length = long * (0.74 + noiseAt(x, 3, isBack) * 0.34) - isBack * 3;
        for (let row = 0; row < length; row += 1) {
          const tip = row > length - 3;
          part.rect(x + side * (row / long) * 2.5, start + row, isBack ? 2 : 1, 1, ramp[tip ? 4 - isBack : 2 + tone + ((row + x) % 5 === 0 ? -1 : 0)]);
        }
      }
    });
  };

  const PLANTS = {
    cabbage(part, stage) {
      const pale = [P.leaf[2], P.leaf[3], P.leaf[4], P.grass[4], '#eef9b4'];
      if (stage === 0) return baby(part, pale, P.leaf);
      if (stage === 1) return blades(part, 0, -1, [-172, -8, -140, -40, -90], 11, 7, SAGE);
      blades(part, 0, -1, stage === 2 ? [-174, -6, -150, -30] : [-177, -3, -156, -24], stage === 2 ? 14 : 16, stage === 2 ? 9 : 11, SAGE);
      const [wide, high] = stage === 2 ? [7, 6.5] : [10.5, 9.5];
      part.blob(0.5, -high, wide, high, pale, 0.02);
      [-0.62, -0.25, 0.2, 0.6].forEach((side) => {
        for (let row = 0; row < high * 1.5; row += 1) part.dot(Math.round(side * wide * Math.sin(0.5 + (row / (high * 1.5)) * 2.2)), -1 - row, pale[side < 0 ? 4 : 3]);
      });
      if (stage === 3) { // two outer leaves hold the head
        blade(part, -10, -1, -62, 13, 7, SAGE, 0.06);
        blade(part, 11, -1, -120, 13, 7, SAGE, -0.08);
      }
      return undefined;
    },

    willow(part, stage) {
      const twig = [P.grass[1], P.leaf[2], P.leaf[3], P.grass[3], P.grass[4]];
      if (stage === 0) return baby(part, P.wood, twig);
      const [tall, half, long, thick] = [null, [11, 5, 8, 2], [18, 9, 13, 3], [25, 14, 19, 4]][stage];
      stem(part, [[-1, 0], [-1, -tall]], P.wood, thick);
      if (stage === 3) dots(part, [[-2, -1], [3, -1]], P.wood[2], 2, 1);
      heap(part, [[-half * 0.4, -tall + 1, half * 0.55, stage + 2, 0.02], [half * 0.45, -tall + 1, half * 0.55, stage + 2, -0.06], [0, -tall - 1, half * 0.62, stage + 2, 0.12]], twig);
      curtain(part, half, -tall - 1, long, twig);
      return undefined;
    },

    sunflower(part, stage, mood = 1) {
      if (stage === 0) return baby(part, STRAW, P.leaf);
      const tall = [0, 9, 17, 20][stage];
      stem(part, [[0, 0], [0, -tall]], P.leaf);
      blades(part, 0, -Math.round(tall * 0.35), [-158, -22], 6 + stage * 2, 5 + stage, P.leaf);
      if (stage > 1) blades(part, 0, -Math.round(tall * 0.62), [-150, -34], 7, 5, P.leaf, 0.05);
      if (stage === 1) return blades(part, 0, -9, [-120, -60, -90], 6, 4, YOUNG);
      if (stage === 2) {
        petals(part, 0.5, -20, 7, 6, 3, P.gold, -90);
        part.blob(0.5, -18, 4.5, 4.5, P.leaf, 0.05);
        return blades(part, 0, -17, [-130, -50], 6, 4, YOUNG);
      }
      petals(part, 0.5, -23, 12, 11, 5, P.gold, 15, 0.02);
      petals(part, 0.5, -23, 12, 10, 4, [P.gold[2], P.gold[3], P.gold[3], P.gold[4], P.gold[4]], 0, 0.08);
      part.blob(0.5, -23, 5.6, 5.6, [P.brown[1], P.brown[2], P.brown[3], P.brown[4], P.gold[2]], 0.04);
      const look = mood - 1; // it looks at whoever comes
      dots(part, [[-2 + look, -25], [2 + look, -25]], OUTLINE, 1, 2);
      part.rect(-1 + look, -21, 3, 1, OUTLINE);
      dots(part, [[-2 + look, -22], [2 + look, -22]], OUTLINE);
      return undefined;
    },

    radish(part, stage) {
      const skin = mixRamp(P.rose, P.red[3], 0.35);
      if (stage === 0) return baby(part, skin, P.leaf);
      const length = [0, 9, 12, 14][stage];
      const top = [0, -3, -6, -9][stage];
      blades(part, 0, top, [-152, -28], length, 6, P.leaf, -0.06);
      blades(part, 0, top, [-118, -62, -90], length, 6, YOUNG);
      part.blob(0.5, -stage * 1.7, 2 + stage * 1.7, 1 + stage * 1.9, skin, 0.1);
      if (stage < 3) return undefined;
      part.rect(-5, -2, 11, 2, P.plaster[4]);
      part.rect(3, -2, 3, 2, P.plaster[2]);
      return dots(part, [[-3, -9]], '#ffffff', 2, 1);
    },

    // mood: 0 nobody looks, 1 somebody comes near, 2 somebody looks
    tomato(part, stage, mood = 0) {
      if (stage === 0) return baby(part, YOUNG, P.leaf);
      const tall = [0, 11, 19, 26][stage];
      part.rect(3, -tall - 2, 1, tall + 2, P.wood[4]);
      part.rect(4, -tall - 2, 1, tall + 2, P.wood[2]);
      stem(part, [[0, 0], [2, -tall * 0.3], [0, -tall * 0.6], [1, -tall]], P.leaf);
      const rows = [0, 2, 3, 4][stage];
      for (let i = 0; i < rows; i += 1) {
        const y = -3 - (i * (tall - 2)) / rows;
        blades(part, 1, y, [-160 + i * 6, -20 - i * 6], 7 + stage * 1.6 - i, 5, P.leaf, i * 0.03);
        blades(part, 1, y - 2, [-128, -50], 5 + stage, 4, YOUNG);
      }
      if (stage === 1) return undefined;
      const ramp = stage === 2 ? YOUNG : [YOUNG, P.orange, P.red][mood];
      const size = stage === 2 ? 2.2 : 3.6;
      const places = stage === 2 ? [[-6, -8], [6, -11], [-4, -15]] : [[-8, -8], [8, -7], [-7, -18], [8, -17], [0, -12], [1, -25]];
      places.forEach(([x, y]) => {
        part.blob(x + 0.5, y, size, size, ramp, 0.12);
        part.rect(x - 1, y - Math.ceil(size), 3, 1, P.leaf[2]);
        part.dot(x, y - Math.ceil(size) - 1, P.leaf[2]);
        if (stage < 3) return;
        dots(part, mood === 2 ? [[x - 2, y - 1], [x - 1, y - 1], [x + 1, y - 1], [x + 2, y - 1]] : [[x - 1, y - 1], [x + 1, y - 1]], OUTLINE);
        if (mood === 2) dots(part, [[x - 2, y + 1], [x + 2, y + 1]], P.rose[4]);
      });
      return undefined;
    },

    socks(part, stage) {
      if (stage === 0) return baby(part, P.blue, P.leaf);
      const size = [0, 0.55, 0.85, 1][stage];
      const bush = [[-8, -8, 7, 6, -0.12], [8, -8, 7, 6, -0.14], [0, -7, 9, 7, -0.1], [-6, -15, 7, 6, 0], [6, -15, 7, 6, -0.04], [0, -20, 7, 6, 0.08]];
      part.rect(-1, -4, 3, 4, P.wood[2]);
      heap(part, bush.map(([x, y, wide, high, bias]) => [x * size, y * size, wide * size, high * size, bias]), P.leaf);
      if (stage === 1) return undefined;
      const { red, blue, gold, rose, white, purple, orange } = P;
      if (stage === 2) {
        sock(part, -8, -13, red, white[4], -1);
        return sock(part, 5, -17, blue, gold[3]);
      }
      sock(part, -10, -14, red, white[4], -1);
      sock(part, -5, -26, gold, purple[2], -1);
      sock(part, 7, -13, blue, gold[4]);
      sock(part, 4, -24, rose, white[4]);
      return sock(part, -2, -14, orange, blue[1]);
    },

    // mood: 0 waits, 1 opens its arms, 2 hugs
    cactus(part, stage, mood = 0) {
      const skin = [P.green[0], P.green[1], P.green[2], P.green[3], P.green[4]];
      const body = (x, top, wide, high) => {
        for (let row = 0; row < high; row += 1) {
          const inset = row < 2 ? 2 - row : 0;
          for (let left = inset; left < wide - inset; left += 1) {
            const isRib = wide > 4 && left % 3 === 2;
            part.dot(x + left, top + row, skin[clamp(4 - Math.floor((left / wide) * 3.4) - (isRib ? 1 : 0) - (row === 0 ? -1 : 0), 0, 4)]);
          }
        }
      };
      if (stage === 0) {
        baby(part, skin, [P.rose[1], P.rose[2], P.rose[3], P.rose[4], '#ffffff']);
        return dots(part, [[-3, -2], [3, -5], [1, -2]], P.plaster[4]);
      }
      const [wide, high] = [null, [7, 11], [9, 18], [11, 24]][stage];
      const left = -Math.floor(wide / 2);
      body(left, -high, wide, high);
      const thorns = [];
      for (let row = 3; row < high - 1; row += 4) thorns.push([left + 1 + (row % 8 === 3 ? 0 : 3), -row], [left + wide - 2 - (row % 8 === 3 ? 0 : 2), -row - 1]);
      dots(part, thorns, P.plaster[4]);
      if (stage === 1) return undefined;
      const arm = (side, places) => places.forEach(([x, y, w, h]) => {
        const at = side < 0 ? -x - w + 1 : x;
        part.rect(at, y, w, h, skin[side < 0 ? 3 : 2]);
        part.rect(at, y, w, 1, skin[side < 0 ? 4 : 3]);
        part.rect(at, y + h - 1, w, 1, skin[1]);
      });
      const wait = [[4, -13, 6, 4], [7, -18, 4, 7]];
      const open = [[4, -14, 11, 4], [12, -17, 4, 5]];
      if (stage === 2) arm(-1, [[4, -9, 5, 4], [6, -13, 4, 6]]);
      if (stage === 2) return arm(1, [[4, -11, 5, 4], [6, -15, 4, 6]]);
      if (mood === 2) {
        arm(-1, [[4, -13, 4, 4]]);
        arm(1, [[4, -13, 4, 4]]);
        part.rect(-6, -11, 13, 4, skin[3]);
        part.rect(-6, -11, 13, 1, skin[4]);
        part.rect(-6, -8, 13, 1, skin[1]);
        part.map(['r.r', 'rrr', '.r.'], { r: P.red[3] }, -1, -11);
      } else [-1, 1].forEach((side) => arm(side, mood === 1 ? open : wait));
      petals(part, 0.5, -26, 5, 4, 3, P.rose, -90, 0.1);
      return dots(part, [[0, -26]], P.gold[3], 2, 1);
    },

    spoons(part, stage) {
      if (stage === 0) return baby(part, P.stone, SAGE);
      const { wood } = P;
      if (stage === 1) {
        stem(part, [[0, 0], [0, -10]], wood);
        blades(part, 0, -8, [-150, -30, -90], 7, 4, SAGE);
        return spoon(part, 5, -10, 0);
      }
      const tall = stage === 2 ? 16 : 22;
      stem(part, [[-1, 0], [-1, -tall * 0.55], [-1, -tall]], wood, 3);
      stem(part, [[-1, -tall * 0.45], [-8, -tall * 0.85]], wood);
      stem(part, [[1, -tall * 0.5], [9, -tall * 0.9]], wood);
      const crown = stage === 2 ? [[-7, -17, 6, 4, -0.05], [7, -17, 6, 4, -0.1], [0, -20, 7, 5, 0.04]] : [[-10, -23, 6, 5, -0.05], [10, -23, 6, 5, -0.12], [-4, -27, 8, 6, 0.06], [5, -27, 7, 5, -0.02]];
      heap(part, crown, SAGE);
      const places = stage === 2 ? [[-9, -14, 0], [8, -14, 0]] : [[-14, -21, 0], [-9, -18, 1], [-4, -21, 0], [5, -20, 1], [10, -19, 0], [14, -22, 0]];
      return places.forEach(([x, y, size]) => spoon(part, x, y, size));
    },

    // mood: 1 when there is a light in the window
    pumpkin(part, stage, mood = 0) {
      if (stage === 0) return baby(part, P.orange, P.leaf);
      if (stage < 3) {
        stem(part, [[-9, -1], [-4, -4], [3, -2], [9, -5]], P.leaf);
        blade(part, -5, -4, -128, 9 + stage * 2, 8 + stage, P.leaf);
        blade(part, 5, -4, -52, 9 + stage * 2, 8 + stage, P.leaf, -0.04);
        if (stage === 1) return blade(part, 0, -3, -90, 9, 7, YOUNG);
        [[-4, 4], [4, 4], [0, 4.5]].forEach(([x, wide], i) => part.blob(x + 0.5, -5, wide, 5, i === 2 ? YOUNG : P.leaf, 0.12));
        part.rect(0, -12, 2, 3, P.leaf[1]);
        return dots(part, [[8, -11]], P.gold[3], 3, 3);
      }
      stem(part, [[-16, -2], [-12, -4], [-6, -2]], P.leaf);
      blade(part, 13, -2, -40, 9, 7, P.leaf);
      return carriage(part, 0, 0, mood === 1);
    },

    // The ripe one goes up and out of the picture.
    bean(part, stage) {
      if (stage === 0) return baby(part, P.purple, YOUNG);
      const tall = [0, 12, 24, 104][stage];
      const ropes = stage === 1 ? [0] : [0, Math.PI];
      ropes.forEach((turn, i) => {
        for (let y = 0; y < tall; y += 1) {
          const x = Math.sin(y / 5 + turn) * (stage === 3 ? 3 : 2);
          part.rect(x - 1, -1 - y, stage === 3 ? 3 : 2, 1, P.leaf[2 + i]);
          part.rect(x + (stage === 3 ? 1 : 0), -1 - y, 1, 1, P.leaf[1 + i]);
        }
      });
      const gap = [0, 5, 6, 9][stage];
      for (let i = 0; gap * (i + 0.6) < tall; i += 1) {
        const y = Math.round(gap * (i + 0.6));
        const side = i % 2 ? 1 : -1;
        blade(part, side * 2, -y, side > 0 ? -28 : -152, 7 + stage, 5 + stage, i % 3 ? P.leaf : YOUNG);
        if (stage === 3 && i % 4 === 1) {
          stem(part, [[-side * 3, -y - 3], [-side * 6, -y - 1]], P.leaf, 1);
          part.rect(-side * 7 - 1, -y - 1, 2, 8, YOUNG[3]);
          part.rect(-side * 7, -y - 1, 1, 8, YOUNG[1]);
        }
        if (stage === 3 && i % 4 === 3) petals(part, -side * 6, -y - 2, 4, 3, 3, P.purple, 45, 0.15);
      }
      if (stage < 3) stem(part, [[1, -tall], [4, -tall - 3], [6, -tall - 1], [4, -tall]], YOUNG, 1);
      return undefined;
    },

    // mood: 1 when the mouth is open
    hum(part, stage, mood = 0) {
      if (stage === 0) return baby(part, P.purple, SAGE);
      const { purple } = P;
      blades(part, 0, 0, [-154, -26], 8 + stage * 2, 6, SAGE);
      if (stage === 1) return blades(part, 0, 0, [-112, -68, -90], 11, 5, SAGE);
      if (stage === 2) {
        stem(part, [[0, 0], [-2, -13], [2, -18], [6, -16]], SAGE);
        return part.blob(6.5, -12, 3, 4, purple, 0.06);
      }
      stem(part, [[0, 0], [-4, -12], [-3, -21], [2, -27], [9, -27], [13, -23]], SAGE);
      blade(part, -4, -14, -150, 10, 6, SAGE);
      lilyBell(part, 13, -22, purple, 0);
      lilyBell(part, -9, -20, purple, 0);
      stem(part, [[-4, -23], [-9, -21]], SAGE, 1);
      lilyBell(part, 3, -25, [purple[1], purple[2], purple[3], purple[4], '#f0c4ee'], 3);
      dots(part, [[0, -20], [1, -20], [5, -20], [6, -20]], OUTLINE);
      return mood ? part.rect(2, -18, 3, 3, purple[0]) : part.rect(2, -17, 3, 1, OUTLINE);
    },

    // mood: 0 closed, 1 it peeps, 2 open
    shy(part, stage, mood = 0) {
      if (stage === 0) return baby(part, P.rose, SAGE);
      const tall = [0, 7, 13, 16][stage];
      stem(part, [[0, 0], [0, -tall]], SAGE);
      blades(part, 0, 0, [-158, -22, -128, -52], 7 + stage * 2, 5 + stage, SAGE);
      if (stage === 1) return part.blob(0.5, -8, 2.4, 3, YOUNG, 0.1);
      if (stage === 2) {
        part.blob(0.5, -16, 3.2, 4.6, P.rose, 0.06);
        return blades(part, 0, -12, [-112, -68], 8, 5, SAGE);
      }
      if (mood === 2) {
        petals(part, 0.5, -21, 8, 11, 7, P.rose, 22, -0.04);
        petals(part, 0.5, -21, 8, 8, 5, [P.rose[2], P.rose[3], P.rose[4], '#ffffff', '#ffffff'], 0, 0.06);
        part.blob(0.5, -21, 4.4, 4.2, P.gold, 0.12);
        dots(part, [[-2, -22], [2, -22]], OUTLINE, 1, 2);
        dots(part, [[0, -19]], OUTLINE, 2, 1);
        return dots(part, [[-4, -20], [4, -20]], P.rose[3]);
      }
      petals(part, 0.5, -19, 3, mood ? 11 : 8, 6, P.rose, -120, 0);
      blade(part, 0, -17, -90, mood ? 11 : 10, 7, P.rose, 0.1, false);
      if (mood) {
        part.blob(0.5, -21, 3.6, 3.4, P.gold, 0.08);
        dots(part, [[-1, -22], [2, -22]], OUTLINE);
      }
      blade(part, -2, -13, mood ? -140 : -104, 12, 7, SAGE, 0.04);
      return blade(part, 3, -13, mood ? -40 : -76, 12, 7, SAGE, -0.06);
    },

    oak(part, stage) {
      if (stage === 0) return baby(part, P.brown, P.leaf);
      if (stage === 1) {
        stem(part, [[0, 0], [0, -9]], P.wood);
        return heap(part, [[-3, -9, 4, 3.4, -0.06], [4, -9, 4, 3.4, -0.1], [0, -12, 5, 3.6, 0.06]], P.leaf);
      }
      const [tall, half, size] = stage === 2 ? [12, 2, 0.72] : [16, 4, 1];
      for (let y = 0; y < tall; y += 1) {
        const wide = half + Math.max(0, 3 - y) + (y > tall - 4 ? (y - tall + 4) * 0.7 : 0);
        for (let x = Math.round(-wide); x < wide; x += 1) part.dot(x, -1 - y, toneAt(P.wood, 0.66 - Math.abs(x / wide + 0.3) * 0.5, x, -1 - y, 0.5));
      }
      heap(part, [[-10, -17, 8, 6, -0.12], [10, -17, 8, 6, -0.16], [0, -17, 9, 6, -0.12], [-6, -24, 9, 7, 0.02], [7, -24, 9, 7, -0.05], [0, -29, 8, 5, 0.08]].map(([x, y, wide, high, bias]) => [x * size, y * size, wide * size, high * size, bias]), P.leaf);
      if (stage === 2) return undefined;
      [[-13, -14], [-4, -21], [6, -15], [12, -21], [2, -28]].forEach(([x, y]) => { // acorns
        part.rect(x, y, 3, 1, P.brown[2]);
        part.rect(x, y + 1, 3, 2, P.gold[2]);
        part.dot(x + 1, y + 3, P.gold[1]);
      });
      dots(part, [[-3, -10], [1, -10]], P.white[3], 2, 1); // an old man's eyebrows
      dots(part, [[-2, -9], [1, -9]], OUTLINE);
      return part.rect(-3, -6, 6, 2, P.white[3]);
    },

    umbrella(part, stage) {
      const { red, plaster, white } = P;
      if (stage === 0) return baby(part, plaster, red);
      const dome = (x, foot, half, high, ramp) => {
        for (let row = 0; row < high; row += 1) {
          const wide = Math.round(half * Math.sqrt(1 - ((high - row - 0.5) / (high + 0.5)) ** 2));
          for (let left = -wide; left < wide; left += 1) part.dot(x + left, foot - high + row, toneAt(ramp, 0.68 - (left / half) * 0.26 - (row / high) * 0.18, x + left, foot - high + row, 0.6));
        }
        for (let left = -half; left < half; left += 1) if ((left + half) % 6 > 0 && (left + half) % 6 < 5) part.dot(x + left, foot, ramp[1]); // its edge is cut like an umbrella's
      };
      const [half, high, foot] = [null, [5, 5, -6], [9, 8, -10], [14, 11, -14]][stage];
      part.rect(-stage, foot, stage * 2, -foot, plaster[3]);
      part.rect(stage - 1, foot, 1, -foot, plaster[1]);
      part.rect(-stage, foot + 1, stage * 2, 2, plaster[1]);
      dome(0, foot, half, high, red);
      if (stage === 1) return dots(part, [[-2, -10], [1, -8]], white[4], 2, 1);
      if (stage === 2) return dots(part, [[-5, -14], [0, -17], [3, -13]], white[4], 2, 2);
      dots(part, [[-9, -18], [-3, -23], [5, -21], [9, -17], [0, -17]], white[4], 3, 2);
      part.rect(0, -27, 1, 3, P.gold[3]);
      part.rect(9, -5, 2, 5, plaster[2]);
      dome(10, -5, 5, 5, P.orange);
      return dots(part, [[8, -9], [11, -7]], white[4], 2, 1);
    },

    // mood: 1 when it rains a little
    cloud(part, stage) {
      const fluff = [P.white[1], mixColors(P.white[2], P.blue[4], 0.35), P.white[2], P.white[3], P.white[4]];
      if (stage === 0) return baby(part, fluff, SAGE);
      const puff = (x, y, size) => [[-size * 0.8, 1, 0.62, 0.55], [size * 0.85, 1, 0.6, 0.5], [0, 0, 0.85, 0.8]].forEach(([left, down, wide, high]) => part.blob(x + left, y + down, size * wide, size * high, fluff, 0.2));
      stem(part, [[0, 0], [0, -4 - stage * 3]], P.leaf);
      blades(part, 0, -1, [-160, -20, -130, -50], 6 + stage * 3, 5 + stage, SAGE);
      if (stage === 1) return puff(0.5, -9, 4);
      if (stage === 2) {
        stem(part, [[0, -5], [-7, -10]], P.leaf, 1);
        stem(part, [[1, -6], [8, -12]], P.leaf, 1);
        [[-7, -12, 4.4], [8, -14, 4.4], [0, -18, 5]].forEach((place) => puff(...place));
        return undefined;
      }
      stem(part, [[0, -6], [-10, -12]], P.leaf, 1);
      stem(part, [[1, -8], [11, -14]], P.leaf, 1);
      return [[-10, -13, 5], [11, -15, 5], [0, -24, 7.4]].forEach((place) => puff(...place));
    },

    // mood: which needle is on top. A lamp shade like a sock, and two leaves that knit.
    lamp(part, stage, mood = 0) {
      if (stage === 0) return baby(part, P.gold, P.leaf);
      const { gold, red, stone, white } = P;
      const tall = [0, 8, 14, 19][stage];
      stem(part, [[0, 0], [0, -tall]], stage === 3 ? P.gold : P.leaf);
      blades(part, 0, 0, [-164, -16], 6 + stage * 2, 5, P.leaf);
      if (stage === 1) return blades(part, 0, -8, [-130, -50, -90], 6, 4, YOUNG);
      const [narrow, wide, high] = stage === 2 ? [2, 5, 6] : [4, 11, 11];
      for (let row = 0; row < high; row += 1) {
        const half = Math.round(narrow + ((wide - narrow) * row) / (high - 1));
        const isStripe = stage === 3 && row % 4 === 2;
        for (let x = -half; x <= half; x += 1) part.dot(x, -tall - high + row + 1, isStripe ? red[x > half * 0.4 ? 2 : 3] : toneAt(gold, 0.86 - (x / half) * 0.2, x, row, 0.4));
      }
      if (stage === 2) return undefined;
      part.rect(-10, -18, 21, 1, gold[4]);
      const up = mood ? 1 : 0;
      part.rect(-3, -9, 6, 9, red[3]); // the scarf
      [-7, -4, -1].forEach((y) => part.rect(-3, y, 6, 1, white[4]));
      part.rect(2, -9, 1, 9, red[2]);
      blade(part, 0, -14, 165, 12, 5, P.leaf);
      blade(part, 1, -14, 15, 12, 5, P.leaf, -0.05);
      part.line(-10, -14 + up, 4, -8 - up, stone[4]);
      part.line(10, -14 - up, -3, -8 + up, stone[4]);
      dots(part, [[-11, -15 + up], [10, -15 - up]], P.blue[3], 2, 2);
      return part.rect(-3, -9, 6, 1, red[3]);
    },

    baa(part, stage) {
      const wool = [P.leaf[4], P.grass[4], '#eef9c8', P.white[4], P.white[4]];
      if (stage === 0) return baby(part, wool, P.leaf);
      if (stage === 1) return blades(part, 0, -1, [-172, -8, -140, -40, -90], 11, 7, SAGE);
      blades(part, 0, -1, [-176, -4, -152, -28], stage === 2 ? 14 : 16, stage === 2 ? 8 : 10, SAGE);
      const size = stage === 2 ? 0.7 : 1;
      heap(part, [[-8, -7, 5, 5], [8, -7, 5, 5, -0.08], [-7, -14, 5, 5], [7, -14, 5, 5, -0.06], [0, -8, 9, 8], [0, -18, 6, 5, 0.05]].map(([x, y, wide, high, bias = 0]) => [x * size, y * size, wide * size, high * size, bias + 0.1]), wool);
      if (stage === 2) return undefined;
      const { black, white, rose } = P;
      blade(part, -3, -14, 170, 8, 5, P.leaf); // its ears are leaves
      blade(part, 4, -14, 10, 8, 5, P.leaf, -0.06);
      part.blob(0.5, -10, 4.4, 5.4, black, 0.12);
      dots(part, [[-2, -13], [2, -13]], white[4], 2, 2);
      dots(part, [[-1, -12], [2, -12]], OUTLINE);
      dots(part, [[0, -7]], rose[3], 2, 1);
      return part.blob(0.5, -17, 4, 2.6, wool, 0.2);
    },

    // mood: 1 when they sing
    forks(part, stage, mood = 0) {
      if (stage === 0) return baby(part, P.stone, P.leaf);
      blades(part, 0, 0, [-162, -18, -136, -44], 6 + stage * 2, 5 + stage, P.leaf);
      if (stage === 1) return blades(part, 0, 0, [-105, -75], 10, 4, YOUNG);
      if (stage === 2) {
        fork(part, 0, 0, 7);
        return blades(part, 0, -2, [-150, -30], 8, 5, YOUNG);
      }
      fork(part, -10, 0, 5);
      fork(part, 10, 0, 8);
      fork(part, 0, 0, 13);
      [[-10, -5], [10, -8], [0, -13]].forEach(([x, y], i) => {
        dots(part, [[x - 1, y - 3], [x + 2, y - 3]], OUTLINE);
        if (mood && i !== 1) part.rect(x, y - 1, 2, 2, P.red[1]);
        else part.rect(x, y - 1, 2, 1, OUTLINE);
      });
      return blades(part, 0, 0, [-150, -30], 9, 5, YOUNG);
    },

    letters(part, stage) {
      if (stage === 0) return baby(part, P.red, P.leaf);
      const size = [0, 0.5, 0.8, 1][stage];
      part.rect(-1, -4, 3, 4, P.wood[2]);
      heap(part, [[-8, -8, 7, 6, -0.12], [8, -8, 7, 6, -0.14], [0, -8, 9, 7, -0.1], [-6, -16, 7, 6, 0], [6, -16, 7, 6, -0.04], [0, -21, 7, 6, 0.08]].map(([x, y, wide, high, bias]) => [x * size, y * size, wide * size, high * size, bias]), P.leaf);
      if (stage === 1) return undefined;
      if (stage === 2) return dots(part, [[-8, -9], [4, -13], [-1, -7]], P.red[3], 3, 2);
      envelope(part, -14, -14);
      envelope(part, 4, -12, P.rose);
      envelope(part, -4, -24, P.rose);
      envelope(part, 5, -21);
      return envelope(part, -5, -8);
    },

    // mood: how high it pulls at its string
    balloon(part, stage, mood = 0) {
      const dark = [P.green[0], P.green[1], P.green[2], P.leaf[2], P.leaf[3]];
      if (stage === 0) return baby(part, P.green, P.leaf);
      if (stage < 3) {
        stem(part, [[-9, -1], [-3, -4], [2, -2], [9, -4]], P.leaf);
        blades(part, 0, -2, [-150, -30], 8 + stage * 2, 7, P.leaf);
        if (stage === 1) return blade(part, 0, -2, -90, 8, 6, YOUNG);
        return melon(part, 0.5, -8, 7, 6.5, dark);
      }
      blades(part, 0, 0, [-160, -20], 9, 6, P.leaf);
      const up = -mood;
      for (let y = 0; y < 8 + mood; y += 1) part.rect(Math.sin(y / 2) * 1.4, -1 - y, 1, 1, P.leaf[3]);
      part.rect(-4, -15 + up, 9, 7, P.wood[3]);
      dots(part, [[-3, -13 + up], [1, -13 + up], [-1, -11 + up], [3, -11 + up]], P.wood[1], 2, 1);
      part.rect(-4, -15 + up, 9, 1, P.wood[4]);
      part.line(-4, -16 + up, -8, -24 + up, P.plaster[2]);
      part.line(4, -16 + up, 8, -24 + up, P.plaster[2]);
      part.line(0, -16 + up, 0, -21 + up, P.plaster[2]);
      melon(part, 0.5, -31 + up, 11.5, 10.5, dark);
      return part.rect(0, -43 + up, 2, 2, P.leaf[1]);
    },
  };

  const melon = (part, x, y, wide, high, dark) => {
    part.blob(x, y, wide, high, YOUNG, 0.12);
    for (let dy = -Math.floor(high); dy < high; dy += 1) {
      for (let dx = -Math.floor(wide); dx < wide; dx += 1) {
        const [nx, ny] = [(dx + 0.5) / wide, (dy + 0.5) / high];
        const far = nx * nx + ny * ny;
        if (far > 1) continue;
        const slice = nx / Math.sqrt(1 - ny * ny * 0.96); // the stripes meet at the top and at the bottom
        if ((Math.floor((slice + 1) * 3.5 + Math.sin(dy) * 0.12)) % 2 === 0) part.dot(Math.floor(x) + dx, Math.floor(y) + dy, toneAt(dark, 0.62 - nx * 0.3 - ny * 0.34, dx, dy, 0.6));
      }
    }
  };

  // What jumps out of a bed at harvest: at most 20 x 18 squares with its outline. The trophy room, the packets and the
  // seed book show the same drawings.
  const THINGS = {
    cabbage(part) {
      blades(part, 9, 13, [-168, -12, -140, -40], 8, 6, SAGE);
      part.blob(9.5, 8.5, 6.4, 6.2, [P.leaf[2], P.leaf[3], P.leaf[4], P.grass[4], '#eef9b4'], 0.05);
      [[6, 5], [9, 3], [12, 5]].forEach(([x, y]) => part.line(9, 13, x, y, P.leaf[4]));
      blade(part, 4, 14, -58, 8, 5, SAGE, 0.08);
      blade(part, 15, 14, -122, 8, 5, SAGE, -0.06);
    },
    willow(part) {
      [[2, 6, 3], [4, 4, 4], [5, 9, 2], [3, 12, 3]].forEach(([x, y, tone]) => {
        part.rect(x, y, 13, 3, P.wood[tone]);
        part.rect(x, y, 13, 1, P.wood[Math.min(4, tone + 1)]);
        part.rect(x, y, 2, 3, P.plaster[3]);
        part.dot(x, y + 1, P.wood[3]);
      });
      part.rect(9, 3, 2, 13, P.leaf[3]);
      part.rect(10, 3, 1, 13, P.leaf[2]);
      blade(part, 10, 4, -20, 8, 4, YOUNG);
      blade(part, 11, 13, 10, 7, 4, YOUNG);
    },
    sunflower(part) {
      petals(part, 9.5, 8.5, 12, 7.4, 4, P.gold, 15, 0.02);
      petals(part, 9.5, 8.5, 12, 6.8, 3, [P.gold[2], P.gold[3], P.gold[3], P.gold[4], P.gold[4]], 0, 0.08);
      part.blob(9.5, 8.5, 4.2, 4.2, [P.brown[1], P.brown[2], P.brown[3], P.brown[4], P.gold[2]], 0.04);
      dots(part, [[8, 7], [11, 7]], OUTLINE, 1, 2);
      part.rect(9, 10, 2, 1, OUTLINE);
    },
    radish(part) { // it has its boots on already
      blades(part, 9, 6, [-150, -30, -110, -68], 5, 4, YOUNG);
      part.blob(9.5, 8, 4.6, 4.4, mixRamp(P.rose, P.red[3], 0.35), 0.1);
      dots(part, [[8, 7], [11, 7]], OUTLINE, 1, 2);
      part.rect(5, 10, 10, 2, P.blue[3]); // a scarf that cannot keep up
      part.rect(1, 9, 5, 2, P.blue[2]);
      [[7, 5], [11, 11]].forEach(([x, toe]) => { part.rect(x, 12, 1, 3, P.rose[4]); part.rect(toe, 14, 4, 2, P.brown[2]); });
    },
    tomato(part) {
      part.blob(9.5, 9.5, 7.4, 6.4, P.red, 0.1);
      petals(part, 9.5, 5, 5, 4.4, 3, P.leaf, 20);
      part.rect(9, 1, 1, 3, P.leaf[1]);
      dots(part, [[6, 9], [7, 9], [11, 9], [12, 9]], OUTLINE);
      dots(part, [[4, 11], [13, 11]], P.rose[4], 2, 1);
      part.rect(9, 12, 2, 1, OUTLINE);
    },
    socks(part) {
      sock(part, 4, 2, P.red, P.white[4]);
      part.rect(1, 7, 3, 1, OUTLINE);
      sock(part, 12, 5, P.gold, P.blue[2], -1);
      part.rect(3, 13, 1, 1, P.red[3]);
    },
    cactus(part) {
      part.rect(5, 12, 9, 2, P.orange[3]);
      part.rect(6, 14, 7, 2, P.orange[2]);
      part.rect(5, 12, 4, 1, P.orange[4]);
      const skin = P.green;
      [[7, 3, 5, 9], [2, 5, 2, 5], [3, 8, 4, 2], [15, 4, 2, 5], [12, 7, 4, 2]].forEach(([x, y, wide, high]) => { part.rect(x, y, wide, high, skin[3]); part.rect(x + wide - 1, y, 1, high, skin[1]); part.rect(x, y, 1, high, skin[4]); });
      dots(part, [[8, 5], [11, 5]], OUTLINE, 1, 2);
      part.rect(9, 8, 2, 1, OUTLINE);
      part.rect(8, 1, 4, 2, P.rose[3]);
      part.rect(9, 1, 2, 1, P.rose[4]);
    },
    spoons(part) {
      stem(part, [[3, 15], [10, 7]], [P.stone[1], P.stone[2], P.stone[3], P.stone[4]], 2);
      part.blob(13.5, 5.5, 4.6, 4.6, P.stone, 0.2);
      part.blob(13.5, 5.5, 2.6, 2.6, P.stone, -0.06);
      dots(part, [[11, 3]], '#ffffff', 2, 1);
      blade(part, 5, 12, -160, 5, 4, SAGE);
      blade(part, 6, 13, 20, 7, 4, SAGE);
    },
    pumpkin(part) {
      const { orange, gold, purple, leaf } = P;
      [[4.5, 4], [14.5, 4], [7, 4.4], [12, 4.4], [9.5, 4.6]].forEach(([x, wide], i) => part.blob(x, 8, wide, 5, orange, i === 4 ? 0.12 : 0));
      part.rect(7, 5, 6, 6, gold[1]);
      part.rect(8, 6, 4, 5, gold[4]);
      part.rect(8, 6, 1, 3, purple[3]);
      part.rect(11, 6, 1, 3, purple[2]);
      part.rect(9, 2, 2, 2, leaf[2]);
      blade(part, 10, 3, -160, 6, 3, leaf);
      [5, 14].forEach((x) => wheel(part, x, 13, 3));
    },
    bean(part) {
      for (let x = 1; x < 18; x += 1) {
        const y = 12 - Math.round(arch((x - 1) / 17) * 6) + Math.round(x / 9);
        part.rect(x, y, 1, Math.min(17 - y, 6 - Math.round(Math.abs(x - 9) / 3.4)), P.leaf[x < 10 ? 3 : 2]);
        part.rect(x, y, 1, 1, P.leaf[4]);
      }
      [[4, 9], [8, 7], [12, 9]].forEach(([x, y]) => part.blob(x + 1, y + 1.5, 2, 2, P.purple, 0.2));
      blade(part, 12, 7, -60, 6, 4, P.white, 0.1); // the goose has lost a feather
    },
    hum(part) {
      stem(part, [[3, 5], [5, 2], [9, 1]], SAGE);
      lilyBell(part, 9, 3, [P.purple[1], P.purple[2], P.purple[3], P.purple[4], '#f0c4ee'], 3);
      dots(part, [[6, 8], [7, 8], [11, 8], [12, 8]], OUTLINE);
      part.rect(9, 11, 2, 1, OUTLINE);
      part.map(['kkk', 'k.k', 'k.k'], { k: P.purple[1] }, 15, 13);
      blade(part, 3, 5, 100, 6, 4, SAGE);
    },
    shy(part) {
      petals(part, 9.5, 8.5, 8, 8, 6, P.rose, 22, 0);
      petals(part, 9.5, 8.5, 8, 6, 4, [P.rose[2], P.rose[3], P.rose[4], '#ffffff', '#ffffff'], 0, 0.06);
      part.blob(9.5, 8.5, 4, 3.8, P.gold, 0.12);
      dots(part, [[10, 7]], OUTLINE, 1, 2);
      blade(part, 3, 14, -48, 9, 6, SAGE); // one leaf in front of the face
      dots(part, [[11, 10]], P.rose[3], 2, 1);
    },
    oak(part) {
      part.rect(5, 6, 13, 9, P.wood[2]);
      part.rect(5, 6, 13, 2, P.wood[3]);
      part.rect(9, 10, 6, 1, P.wood[1]);
      part.blob(5, 10.5, 3.6, 4.6, [P.wood[3], P.wood[4], P.plaster[2], P.plaster[3]], 0.12);
      dots(part, [[4, 10]], P.wood[2], 2, 1);
      blade(part, 11, 6, -148, 6, 4, P.leaf);
      part.rect(12, 2, 5, 2, P.brown[2]);
      part.rect(12, 4, 5, 3, P.gold[2]);
      part.rect(13, 7, 3, 1, P.gold[1]);
      part.rect(14, 1, 1, 1, P.brown[1]);
    },
    umbrella(part) {
      for (let row = 0; row < 7; row += 1) {
        const wide = Math.round(8.4 * Math.sqrt(1 - ((6.5 - row) / 7.4) ** 2));
        for (let x = -wide; x < wide; x += 1) part.dot(9.5 + x, 2 + row, toneAt(P.red, 0.72 - (x / 8) * 0.24 - row * 0.02, x, row, 0.5));
      }
      [2, 6, 11, 15].forEach((x) => part.rect(x, 9, 2, 1, P.red[1]));
      dots(part, [[5, 5], [9, 3], [13, 6]], '#ffffff', 2, 2);
      part.rect(9, 9, 2, 6, P.plaster[3]);
      part.rect(10, 9, 1, 6, P.plaster[1]);
      part.rect(11, 14, 2, 2, P.plaster[2]);
      part.rect(13, 12, 1, 3, P.plaster[2]);
    },
    cloud(part) {
      const fluff = [P.white[1], mixColors(P.white[2], P.blue[4], 0.35), P.white[2], P.white[3], P.white[4]];
      [[5, 8, 4, 3.4], [13.5, 8, 4.4, 3.4], [9.5, 6, 5.4, 4.6]].forEach(([x, y, wide, high]) => part.blob(x, y, wide, high, fluff, 0.2));
      dots(part, [[8, 6], [11, 6]], OUTLINE);
      part.rect(9, 8, 2, 1, OUTLINE);
      [[5, 13], [9, 14], [13, 13]].forEach(([x, y]) => part.rect(x, y, 1, 2, P.blue[3]));
    },
    lamp(part) {
      for (let row = 0; row < 7; row += 1) part.rect(6 - Math.round(row * 0.6), 1 + row, 7 + Math.round(row * 0.6) * 2, 1, row % 3 === 2 ? P.red[3] : P.gold[row < 5 ? 4 : 3]);
      part.rect(9, 8, 1, 8, P.gold[2]);
      part.rect(6, 15, 7, 1, P.gold[1]);
      part.line(3, 8, 12, 12, P.stone[4]);
      part.line(16, 8, 7, 12, P.stone[4]);
      part.rect(8, 12, 4, 4, P.red[3]);
      part.rect(8, 13, 4, 1, '#ffffff');
    },
    baa(part) {
      const wool = [P.leaf[4], P.grass[4], '#eef9c8', P.white[4], P.white[4]];
      blades(part, 9, 14, [-172, -8], 8, 5, SAGE);
      [[5, 5, 3.4, 3.2], [14, 5, 3.4, 3.2], [5, 10.5, 3.4, 3.2], [14, 10.5, 3.4, 3.2], [9.5, 8.5, 6.4, 6.2]].forEach(([x, y, wide, high]) => part.blob(x, y, wide, high, wool, 0.1));
      blade(part, 7, 7, 172, 5, 3, P.leaf);
      blade(part, 12, 7, 8, 5, 3, P.leaf);
      part.blob(9.5, 9.5, 3.4, 4, P.black, 0.12);
      dots(part, [[8, 7], [11, 7]], '#ffffff', 1, 2);
      dots(part, [[9, 12]], P.rose[3], 2, 1);
    },
    forks(part) {
      const { stone, white } = P;
      [5, 12].forEach((x) => { part.rect(x, 1, 2, 7, stone[3]); part.rect(x, 1, 1, 7, white[3]); });
      part.rect(5, 7, 9, 5, stone[4]);
      part.rect(5, 11, 9, 1, stone[2]);
      part.rect(9, 12, 2, 4, stone[3]);
      dots(part, [[7, 8], [11, 8]], OUTLINE);
      part.rect(9, 9, 1, 2, P.red[1]);
      blade(part, 9, 15, -165, 7, 4, P.leaf);
      part.map(['.kk', '.k.', 'kk.', 'kk.'], { k: P.purple[2] }, 16, 3);
    },
    letters(part) {
      envelope(part, 3, 4);
      part.rect(3, 11, 11, 2, P.plaster[2]);
      part.rect(13, 4, 2, 9, P.plaster[3]);
      part.map(['rr.rr', 'rrrrr', '.rrr.', '..r..'], { r: P.red[3] }, 6, 6);
      blade(part, 13, 12, -10, 5, 4, P.leaf);
      blade(part, 5, 5, -128, 4, 3, P.leaf);
      part.map(['r.r', 'rrr', '.r.'], { r: P.rose[3] }, 15, 1);
    },
    balloon(part) {
      melon(part, 9.5, 6.5, 6.4, 5.8, [P.green[0], P.green[1], P.green[2], P.leaf[2], P.leaf[3]]);
      [[5, 10, 8, 13], [13, 10, 11, 13]].forEach((line) => part.line(...line, P.plaster[2]));
      part.rect(7, 13, 6, 3, P.wood[3]);
      part.rect(7, 13, 6, 1, P.wood[4]);
    },
  };
  // ---- faces. Every young plant has one, the ripe ones have their own in PLANTS. x, y: between the eyes.
  const drawFace = (part, x, y, face) => {
    if (face === 'glad') {
      dots(part, [[x - 3, y + 1], [x - 2, y], [x - 1, y + 1], [x + 1, y + 1], [x + 2, y], [x + 3, y + 1]], OUTLINE);
      part.rect(x - 1, y + 3, 3, 1, P.red[1]);
    } else if (face === 'sulk') {
      dots(part, [[x - 3, y - 1], [x - 2, y], [x - 2, y + 1], [x + 3, y - 1], [x + 2, y], [x + 2, y + 1]], OUTLINE);
      dots(part, [[x - 1, y + 3], [x, y + 2], [x + 1, y + 3]], OUTLINE);
    } else {
      dots(part, [[x - 2, face === 'blink' ? y + 1 : y], [x + 2, face === 'blink' ? y + 1 : y]], OUTLINE, 1, face === 'blink' ? 1 : 2);
      part.dot(x, y + 2, OUTLINE);
    }
  };
  // Where the face is when the plant is small, and when it is large. A sprout has it on its head.
  const FACE_PLACES = {
    cabbage: [[0, -4], [0, -9]], willow: [[0, -11], [0, -17]], sunflower: [[0, -13], [0, -20]], radish: [[0, -4], [0, -5]], tomato: [[0, -7], [0, -10]],
    socks: [[0, -8], [0, -17]], cactus: [[0, -8], [0, -14]], spoons: [[0, -12], [0, -22]], pumpkin: [[0, -5], [0, -5]], bean: [[4, -9], [4, -23]],
    hum: [[0, -4], [6, -14]], shy: [[0, -4], [0, -18]], oak: [[0, -11], [0, -18]], umbrella: [[0, -9], [0, -14]], cloud: [[0, -9], [0, -18]],
    lamp: [[0, -11], [0, -16]], baa: [[0, -4], [0, -10]], forks: [[0, -4], [0, -10]], letters: [[0, -8], [0, -15]], balloon: [[0, -4], [0, -8]],
  };
  const SPROUT_FACE = [0, -4];

  // ---- a plant that bends. Every square is looked up in the drawing and the outline is made again, so a plant that leans
  // or stretches has the same whole squares as one that stands still.
  const FOOT = { x: 28, y: 50 };
  const BOX = { width: 56, height: 57 };
  const BEAN_STALK = 56; // the ripe bean is so many squares taller than the others
  const INK = new Uint32Array(new Uint8Array([29, 18, 48, 255]).buffer)[0]; // OUTLINE
  const MOST_PICTURES = 420;

  const withOutline = (squares, width, height) => {
    const layer = new PixelLayer(width, height);
    const image = layer.context.createImageData(width, height);
    const all = new Uint32Array(image.data.buffer);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const i = y * width + x;
        if (squares[i]) all[i] = squares[i];
        else if ((x > 0 && squares[i - 1]) || (x < width - 1 && squares[i + 1]) || (y > 0 && squares[i - width]) || (y < height - 1 && squares[i + width])) all[i] = INK;
      }
    }
    layer.context.putImageData(image, 0, 0);
    return layer;
  };
  const squaresOf = (layer) => new Uint32Array(layer.context.getImageData(0, 0, layer.width, layer.height).data.buffer);

  const flatPlants = new Map(); // without an outline
  const bentPlants = new Map();
  const isStalk = (kind, stage) => kind === 'bean' && stage === 3;

  const flatPlant = (kind, stage, mood, face) => {
    const key = `${kind},${stage},${mood},${face}`;
    if (!flatPlants.has(key)) {
      const layer = new PixelLayer(BOX.width, BOX.height + (isStalk(kind, stage) ? BEAN_STALK : 0));
      layer.context.translate(FOOT.x, layer.height - BOX.height + FOOT.y);
      PLANTS[kind](layer, stage, mood);
      if (stage < 3) drawFace(layer, ...(stage === 0 ? SPROUT_FACE : FACE_PLACES[kind][stage - 1]), face);
      flatPlants.set(key, { squares: squaresOf(layer), height: layer.height });
    }
    return flatPlants.get(key);
  };

  // lean: how many squares the top goes to the right, high: 1 is as drawn, 1.1 is a happy stretch.
  const plantPicture = (kind, stage, { mood = 0, face = 'calm', lean = 0, high = 1 } = {}) => {
    const side = Math.round(lean);
    const tall = Math.abs(high - 1) < 0.03 ? 1 : Math.round(high * 16) / 16;
    const key = `${kind},${stage},${mood},${face},${side},${tall}`;
    if (!bentPlants.has(key)) {
      if (bentPlants.size > MOST_PICTURES) bentPlants.clear();
      const { squares, height } = flatPlant(kind, stage, mood, face);
      const { width } = BOX;
      const foot = height - BOX.height + FOOT.y;
      const wide = 1 / Math.sqrt(tall);
      const bent = new Uint32Array(squares.length);
      for (let y = 0; y < height; y += 1) {
        const up = foot - y - 0.5;
        const fromY = up < 0 ? y : Math.floor(foot - up / tall);
        if (fromY < 0) continue;
        const shift = up > 0 ? Math.round(side * Math.min(1.6, up / (isStalk(kind, stage) ? 100 : 34)) ** 1.4) : 0;
        for (let x = 1; x < width - 1; x += 1) {
          const fromX = Math.floor((x + 0.5 - FOOT.x - shift) / wide + FOOT.x);
          if (fromX >= 0 && fromX < width) bent[y * width + x] = squares[fromY * width + fromX];
        }
      }
      bentPlants.set(key, withOutline(bent, width, height));
    }
    return bentPlants.get(key);
  };

  // A small drawing in a square box, turned around its middle.
  const turned = (size, draw, degrees) => {
    const flat = new PixelLayer(size, size);
    draw(flat);
    const squares = squaresOf(flat);
    const [cos, sin] = [Math.cos(degrees * RIGHT), Math.sin(degrees * RIGHT)];
    const middle = size / 2;
    const round = new Uint32Array(squares.length);
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const [dx, dy] = [x + 0.5 - middle, y + 0.5 - middle];
        const fromX = Math.floor(dx * cos + dy * sin + middle);
        const fromY = Math.floor(dy * cos - dx * sin + middle);
        if (fromX >= 0 && fromY >= 0 && fromX < size && fromY < size) round[y * size + x] = squares[fromY * size + fromX];
      }
    }
    return withOutline(round, size, size);
  };

  // Each of these is drawn when it is needed for the first time.
  const drawn = new Map();
  const once = (key, make) => {
    if (!drawn.has(key)) drawn.set(key, make());
    return drawn.get(key);
  };

  // ---- the beds and what stands around them
  const drawBed = (part) => {
    const { wood, dirt } = P;
    part.rect(2, 2, 32, 15, wood[2]);
    part.rect(2, 2, 32, 1, wood[4]);
    part.rect(2, 3, 32, 1, wood[1]);
    part.rect(4, 4, 28, 9, dirt[1]);
    part.rect(2, 13, 32, 1, wood[4]);
    part.rect(2, 16, 32, 1, wood[1]);
    [[8, 14, 7], [19, 15, 8], [27, 14, 3]].forEach(([x, y, width]) => part.rect(x, y, width, 1, wood[1]));
    [1, 31].forEach((x) => {
      part.rect(x, 1, 4, 3, wood[3]);
      part.rect(x, 11, 4, 7, wood[3]);
      part.rect(x, 11, 4, 1, wood[4]);
      part.rect(x + 3, 12, 1, 6, wood[2]);
    });
  };
  const SOIL = { width: 28, height: 9 };
  const DRY = [mixColors(P.dirt[2], P.dirt[3], 0.5), P.dirt[3], P.dirt[4], mixColors(P.dirt[4], P.plaster[2], 0.35)];
  const WET = [P.dirt[0], P.dirt[1], mixColors(P.dirt[1], P.dirt[2], 0.45), P.dirt[2]];

  const soilPicture = (wet) => once(`soil${wet}`, () => {
    const layer = new PixelLayer(SOIL.width, SOIL.height);
    for (let y = 0; y < SOIL.height; y += 1) {
      for (let x = 0; x < SOIL.width; x += 1) {
        const far = Math.hypot((x - 13.5) / 15, (y - 4) / 7); // it gets wet from the middle
        const isWet = wet >= FULL || (wet > 0 && far + (noiseAt(x, y, 4) - 0.5) * 0.5 < wet / FULL);
        const furrow = [0.62, 0.86, 0.34][(y + Math.round(Math.sin(x / 5))) % 3] ?? 0.5;
        layer.dot(x, y, toneAt(isWet ? WET : DRY, furrow + (noiseAt(x, y) - 0.5) * 0.34, x, y, 0.4));
      }
    }
    if (wet === 0) [[3, 2, 6, 4], [17, 6, 22, 5], [22, 1, 25, 3]].forEach((crack) => layer.line(...crack, P.dirt[1]));
    return layer;
  });

  // A few crumbs in front of the foot, so that a plant stands in the earth and not on it.
  const moundPicture = (isWet) => once(`mound${isWet}`, () => outlinedThing(20, 6, (part) => {
    const ramp = isWet ? [...WET, P.dirt[3]] : [DRY[0], DRY[1], DRY[2], DRY[3], DRY[3]];
    part.blob(10, 4.5, 8.4, 3.2, ramp, 0.1);
    part.context.clearRect(0, 5, 20, 1);
  }));

  const drawNettles = (part) => {
    const far = mixRamp(P.leaf, P.black[2], 0.4);
    const near = mixRamp(P.leaf, P.green[2], 0.25);
    const stalk = (x, tall, lean, ramp, size) => {
      part.line(x, 31, x + lean, 31 - tall, ramp[1]);
      for (let up = 3; up <= tall; up += 5) {
        const middle = Math.round(x + (lean * up) / tall);
        const long = size * (1 - (up / tall) * 0.4);
        blade(part, middle, 31 - up, -158, long, 5, ramp, 0.02);
        blade(part, middle + 1, 31 - up, -22, long, 5, ramp, 0.1);
      }
      blade(part, Math.round(x + lean), 33 - tall, -90, 5, 4, ramp, 0.14);
    };
    [[6, 17, -2], [13, 23, -1], [21, 20, 1], [29, 24, 1], [36, 16, 2]].forEach(([x, tall, lean]) => stalk(x, tall, lean, far, 8));
    [[9, 13, -2], [18, 17, 1], [25, 13, -1], [33, 14, 2]].forEach(([x, tall, lean]) => stalk(x, tall, lean, near, 9));
    [[14, 5], [30, 4], [21, 11]].forEach(([x, y]) => { // thistles
      part.line(x, y + 4, x, y + 12, near[1]);
      part.blob(x + 0.5, y + 4, 2.8, 2.6, near, 0.1);
      dots(part, [[x - 2, y], [x, y - 1], [x + 2, y]], P.purple[3], 1, 3);
      dots(part, [[x - 1, y], [x + 1, y]], P.purple[4], 1, 2);
    });
  };

  // The wind moves the upper half of them to one side.
  const turnedNettles = (wind) => {
    const flat = new PixelLayer(42, 32);
    drawNettles(flat);
    const squares = squaresOf(flat);
    const bent = new Uint32Array(squares.length);
    for (let i = 0; i < bent.length; i += 1) {
      const y = Math.floor(i / 42);
      const from = i - (y < 14 ? wind : 0);
      if (Math.floor(from / 42) === y) bent[i] = squares[from];
    }
    return withOutline(bent, 42, 32);
  };

  // A cheeky weed. It is shocked when somebody pulls it.
  const drawWeed = (isShocked) => (part) => {
    const { leaf, gold } = P;
    blade(part, 9, 15, isShocked ? -120 : -166, 7, 4, leaf);
    blade(part, 9, 15, isShocked ? -60 : -14, 7, 4, leaf);
    part.rect(9, 9, 1, 8, leaf[2]);
    petals(part, 9.5, 6.5, 9, 5, 3, [gold[1], gold[2], gold[3], gold[4], gold[4]], 10);
    part.blob(9.5, 6.5, 3.2, 3, [gold[2], gold[3], gold[4]], 0.2);
    dots(part, [[8, 5], [11, 5]], OUTLINE, 1, 2);
    if (isShocked) part.rect(9, 8, 2, 2, P.red[1]);
    else part.map(['m..', '.mm'], { m: OUTLINE }, 9, 8);
    if (isShocked) dots(part, [[8, 17], [10, 18], [9, 19]], P.plaster[1]);
  };

  const drawPacket = (color) => (part) => {
    const ramp = P[color];
    part.rect(2, 2, 11, 14, P.plaster[4]);
    part.rect(12, 3, 1, 13, P.plaster[2]);
    part.rect(2, 2, 11, 3, ramp[2]);
    part.rect(2, 2, 11, 1, ramp[3]);
    for (let x = 2; x < 13; x += 2) part.dot(x, 1, ramp[2]);
    part.blob(7.5, 10.5, 3.2, 3.2, ramp, 0.12);
    blade(part, 8, 8, -30, 4, 3, P.leaf);
  };

  const drawCan = (part) => {
    const { blue, stone } = P;
    part.rect(12, 9, 11, 10, blue[2]);
    part.rect(12, 9, 3, 10, blue[3]);
    part.rect(21, 9, 2, 10, blue[1]);
    part.rect(12, 9, 11, 1, blue[4]);
    part.rect(12, 14, 11, 1, blue[1]);
    part.map(['.kkkkkk..', 'k......k.', '........k', '........k', '.......kk'], { k: stone[2] }, 14, 5);
    stem(part, [[11, 17], [5, 11]], blue, 2);
    part.map(['..ss', '.sss', 'sss.', 'ss..'], { s: stone[4] }, 2, 8);
  };
  const CAN_TURNS = [0, -12, -24, -36, -44];
  const canPicture = (turn) => once(`can${turn}`, () => turned(28, drawCan, CAN_TURNS[turn]));
  const spoutAt = (turn) => { // from the middle of the can, where the drops leave it
    const angle = CAN_TURNS[turn] * RIGHT;
    const [x, y] = [-11, -4];
    return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
  };

  const QUILT = [P.red[3], P.plaster[4], P.blue[3], P.gold[3], P.purple[3], P.leaf[3], P.rose[3]];
  const drawQuilt = (part) => {
    part.rect(2, 2, 9, 7, P.white[3]);
    part.rect(2, 8, 9, 1, P.white[1]);
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 6; column += 1) {
        const color = QUILT[(column * 3 + row * 2) % QUILT.length];
        part.rect(9 + column * 4, 1 + row * 4, 4, 4, color);
        part.dot(10 + column * 4, 2 + row * 4, '#ffffff');
        part.rect(9 + column * 4, 4 + row * 4, 4, 1, mixColors(color, P.purple[0], 0.3));
      }
    }
    part.rect(9, 1, 2, 12, P.white[4]);
    part.rect(9, 12, 24, 1, P.white[2]);
  };
  const ZED = ['zzzzz', '...z.', '..z..', '.z...', 'zzzzz'];

  // ---- the king of the garden: a crown out of a flower pot, a robe out of an old curtain, a beard out of straw
  const drawScarecrowBody = (part) => {
    const { wood, red, white } = P;
    part.rect(19, 12, 3, 32, wood[2]);
    part.rect(19, 12, 1, 32, wood[3]);
    part.rect(4, 18, 33, 2, wood[3]);
    part.rect(4, 19, 33, 1, wood[1]);
    [[2, -1], [36, 1]].forEach(([x, side]) => dots(part, [[x, 16], [x + side, 18], [x, 20], [x + (side > 0 ? 1 : 0), 21]], P.gold[3], 2, 1)); // straw hands
    part.shape([[8, 16], [33, 16], [33, 23], [8, 23]], red, 0.05); // sleeves
    part.shape([[13, 16], [28, 16], [32, 37], [9, 37]], red, 0.02);
    part.shape([[18, 17], [23, 17], [25, 37], [16, 37]], [white[1], white[2], white[3], white[3]], 0.1);
    part.rect(12, 26, 17, 2, P.brown[1]);
    part.rect(19, 26, 3, 2, P.gold[3]);
    for (let x = 9; x < 32; x += 1) part.rect(x, 36, 1, 1 + ((x * 7) % 3), x % 5 ? white[4] : P.black[1]);
    [[7, 0], [31, 0]].forEach(([x]) => part.rect(x, 16, 3, 8, white[4]));
    part.rect(10, 29, 4, 4, P.blue[3]); // a patch
    dots(part, [[9, 30], [14, 31], [11, 28], [12, 33]], P.gold[4]);
    for (let i = 0; i < 9; i += 1) part.rect(12 + i * 2, 14 + (i % 2), 2, 3, white[i % 3 ? 4 : 2]);
  };
  const drawScarecrowHead = (part) => {
    const { plaster, gold, orange, leaf, red, rose } = P;
    part.blob(10.5, 14, 6.4, 6, [plaster[0], plaster[1], plaster[2], plaster[3], plaster[3]], 0.05);
    for (let i = 0; i < 11; i += 1) part.rect(5 + i, 16, 1, 5 + Math.round(3 * Math.sin((i / 10) * Math.PI)) - (i % 2), gold[i % 3 ? 3 : 2]); // the beard
    part.rect(9, 18, 4, 1, red[1]);
    part.map(['k.k', '.k.', 'k.k'], { k: OUTLINE }, 6, 11);
    part.map(['k.k', '.k.', 'k.k'], { k: OUTLINE }, 12, 11);
    part.rect(10, 14, 2, 2, orange[2]);
    part.rect(4, 4, 13, 2, orange[3]);
    part.rect(4, 4, 13, 1, orange[4]);
    part.rect(5, 6, 11, 3, orange[2]);
    part.rect(5, 6, 3, 3, orange[3]);
    [5, 10, 15].forEach((x) => part.rect(x, 6, 2, 2, gold[3]));
    part.rect(10, 1, 1, 3, leaf[2]);
    petals(part, 10.5, 1.5, 5, 2.6, 2, rose, -90, 0.2);
    dots(part, [[6, 3], [14, 2]], leaf[3], 2, 2);
  };

  const drawRaven = (isFlying) => (part) => {
    const { black, gold, blue } = P;
    part.blob(8, 8, 4.4, 3.4, black, -0.06);
    part.blob(4.5, 5.5, 2.8, 2.6, black, 0.02);
    part.rect(1, 6, 2, 1, gold[2]);
    part.dot(4, 5, '#ffffff');
    part.rect(11, 9, 3, 2, black[1]);
    if (isFlying) blade(part, 8, 7, -58, 7, 5, [black[1], black[1], black[2], blue[2]]);
    else blade(part, 6, 7, 18, 7, 4, [black[0], black[1], black[2], blue[2]]);
    dots(part, [[7, 11], [9, 11]], gold[1]);
  };

  const drawBarrow = (heap) => (part) => {
    const { wood, stone, leaf, gold, brown } = P;
    for (let i = 0; i < heap * 3; i += 1) {
      const x = 9 + ((i * 5) % 15);
      blade(part, x, 9 - Math.floor(i / 6) * 2, -150 + noiseAt(i, 4) * 120, 6, 4, i % 3 ? leaf : YOUNG);
      if (i % 4 === 1) part.rect(x, 5 - Math.floor(i / 6) * 2, 2, 2, gold[3]);
    }
    part.shape([[6, 8], [28, 8], [25, 17], [11, 17]], wood, 0.1);
    part.rect(6, 8, 22, 1, wood[4]);
    part.rect(9, 12, 17, 1, wood[1]);
    part.line(26, 10, 36, 7, wood[3]);
    part.line(26, 11, 36, 8, wood[1]);
    part.line(25, 16, 28, 21, stone[1]);
    part.rect(27, 21, 3, 1, stone[1]);
    for (let y = -4; y < 5; y += 1) {
      for (let x = -4; x < 5; x += 1) {
        const far = Math.hypot(x, y);
        if (far < 4.5) part.dot(9 + x, 18 + y, far > 3 ? stone[1] : (x === 0 || y === 0 ? wood[4] : brown[0]));
      }
    }
  };

  // ---- animals
  const drawHill = (part) => {
    part.blob(11, 8.4, 9.6, 6.6, [P.dirt[1], P.dirt[2], P.dirt[3], P.dirt[4]], 0.02);
    part.context.clearRect(0, 9, 24, 8);
    dots(part, [[6, 6], [14, 5], [10, 7], [17, 7]], P.dirt[1], 2, 1);
    dots(part, [[8, 4], [13, 7]], P.dirt[4]);
  };
  const drawMole = (isBlinking) => (part) => {
    const { black, rose } = P;
    part.blob(8, 8, 5.6, 6.6, [black[1], black[2], black[3], black[4]], 0.02);
    part.rect(3, 11, 11, 5, black[2]);
    part.rect(1, 7, 3, 3, rose[3]);
    part.dot(1, 7, rose[4]);
    if (isBlinking) dots(part, [[5, 7], [9, 7]], OUTLINE, 2, 1);
    else dots(part, [[5, 5], [9, 5]], '#ffffff', 2, 3);
    if (!isBlinking) dots(part, [[5, 6], [9, 6]], OUTLINE, 1, 2);
    dots(part, [[4, 11], [11, 11]], rose[3], 3, 2);
    dots(part, [[4, 13], [6, 13], [11, 13], [13, 13]], '#ffffff');
  };

  const SHELLS = ['red', 'blue', 'gold'];
  const drawSnail = (color, step) => (part) => {
    const body = [P.plaster[0], P.plaster[1], P.plaster[2], P.plaster[3]];
    const long = step === 1 ? 2 : 0;
    if (step < 2) {
      part.rect(1, 9, 12 + long, 2, body[2]);
      part.rect(1, 9, 11 + long, 1, body[3]);
      part.rect(11 + long, 5, 3, 5, body[3]);
      part.rect(13 + long, 6, 1, 4, body[1]);
      dots(part, [[11 + long, 2], [13 + long, 2]], body[3], 1, 3);
      dots(part, [[11 + long, 1], [13 + long, 1]], OUTLINE);
      part.dot(12 + long, 8, P.red[2]);
    }
    part.blob(6.5, 6.5, 4.6, 4.4, P[color], 0.1);
    part.map(['.ddd.', 'd...d', 'd.d.d', 'd.dd.', '.d...'], { d: P[color][1] }, 4, 4);
  };

  // An empty pocket has to be seen: it hangs out of his waistcoat.
  const drawRabbit = (isBlinking) => (part) => {
    const { white, rose, blue, gold } = P;
    const fur = mixRamp(P.stone, P.plaster[2], 0.42);
    [[4, 1], [9, 1]].forEach(([x, y]) => { part.rect(x, y, 3, 9, fur[4]); part.rect(x + 1, y + 1, 1, 7, rose[3]); part.rect(x + 2, y, 1, 9, fur[3]); });
    part.blob(8, 17.5, 5.4, 6.4, fur, 0.12);
    part.blob(7.5, 11, 5, 4, fur, 0.16);
    part.rect(5, 15, 8, 6, blue[2]);
    part.rect(5, 15, 2, 6, blue[3]);
    part.rect(7, 15, 2, 6, white[3]);
    dots(part, [[9, 16], [9, 18]], gold[3]);
    part.rect(1, 18, 4, 5, white[4]); // the pocket
    part.rect(4, 18, 1, 5, white[2]);
    part.rect(1, 17, 4, 1, blue[1]);
    part.rect(0, 18, 1, 5, OUTLINE);
    part.rect(5, 18, 1, 5, OUTLINE);
    dots(part, [[5, isBlinking ? 11 : 10], [9, isBlinking ? 11 : 10]], OUTLINE, 1, isBlinking ? 1 : 2);
    part.rect(6, 12, 2, 1, rose[3]);
    dots(part, [[6, 13], [7, 13]], white[4], 1, 2); // honest teeth
    part.rect(3, 22, 5, 2, fur[4]);
    part.rect(9, 22, 5, 2, fur[3]);
    part.blob(13.5, 21, 2, 2, [fur[2], fur[3], fur[4], P.plaster[4]], 0.2);
  };
  const drawSmallRabbit = (part) => {
    const fur = mixRamp(P.stone, P.plaster[3], 0.6);
    [2, 6].forEach((x) => part.rect(x, 1, 2, 5, fur[4]));
    part.blob(5, 10, 3.4, 3.4, fur, 0.2);
    part.blob(5, 7, 3.4, 2.8, fur, 0.2);
    dots(part, [[3, 6], [6, 6]], OUTLINE);
    part.dot(4, 8, P.rose[3]);
  };

  const drawBee = (wing, hasCase) => (part) => {
    const { gold, black, blue, brown } = P;
    part.blob(5, 7, 3.6, 2.8, gold, 0.22);
    part.rect(5, 5, 1, 5, black[1]);
    part.rect(7, 5, 1, 4, black[1]);
    part.dot(3, 6, OUTLINE);
    part.rect(1, 3, 1, 2, black[1]);
    if (wing) { part.rect(5, 1, 2, 4, blue[4]); part.rect(8, 2, 2, 3, '#ffffff'); } else { part.rect(5, 3, 5, 2, blue[4]); part.rect(6, 3, 3, 1, '#ffffff'); }
    if (!hasCase) return;
    part.rect(4, 12, 6, 4, brown[3]); // everything that it has, in one suitcase
    part.rect(4, 12, 6, 1, brown[4]);
    part.rect(6, 10, 2, 2, brown[1]);
    part.dot(7, 13, gold[3]);
  };
  // Too small for an outline.
  const drawButterfly = (wing, color) => (part) => {
    const ramp = P[color];
    part.rect(3, 1, 1, 4, OUTLINE);
    if (wing) {
      part.map(['ab.cd', 'ab.cd', '.b.c.'], { a: ramp[3], b: ramp[2], c: ramp[3], d: ramp[2] }, 1, 1);
      return;
    }
    part.map(['aab.cdd', 'aab.cdd', 'aab.cd.', '.b...c.'], { a: ramp[4], b: ramp[3], c: ramp[3], d: ramp[2] }, 0, 0);
  };
  const butterflyPicture = (wing, color) => {
    const layer = new PixelLayer(7, 6);
    drawButterfly(wing, color)(layer);
    return layer;
  };
  const drawHedgehogBall = (part) => {
    const { brown, plaster } = P;
    part.blob(9, 9, 6.6, 6.2, [brown[1], brown[2], brown[3], brown[3]], 0);
    for (let i = 0; i < 14; i += 1) {
      const angle = (i / 14) * Math.PI * 2;
      part.dot(Math.round(9 + 7.4 * Math.cos(angle)), Math.round(9 + 7 * Math.sin(angle)), brown[2]);
      part.line(9 + 3 * Math.cos(angle + 0.3), 9 + 3 * Math.sin(angle + 0.3), 9 + 5 * Math.cos(angle + 0.3), 9 + 5 * Math.sin(angle + 0.3), brown[i % 2 ? 1 : 4]);
    }
    part.rect(4, 9, 3, 3, plaster[2]);
    part.dot(3, 10, OUTLINE);
  };

  const drawHoney = (part) => {
    const { gold, orange, plaster, wood } = P;
    part.rect(3, 5, 10, 9, orange[3]);
    part.rect(3, 5, 3, 9, gold[3]);
    part.rect(11, 5, 2, 9, orange[2]);
    part.rect(2, 3, 12, 2, wood[4]);
    part.rect(4, 2, 8, 1, wood[3]);
    part.rect(5, 8, 7, 4, plaster[4]);
    part.map(['gGg', '.g.'], { g: gold[2], G: gold[3] }, 7, 9);
  };
  const drawDrop = (part) => part.map(['...b...', '...b...', '..bbb..', '.bBbbb.', '.Bbbbd.', '.bbbbd.', '..bdd..'], { b: P.blue[3], B: '#ffffff', d: P.blue[2] }, 0, 1);
  const drawFinish = (part) => {
    part.rect(2, 1, 1, 17, P.wood[3]);
    for (let y = 0; y < 6; y += 2) for (let x = 0; x < 8; x += 2) part.rect(3 + x, 2 + y, 2, 2, (x + y) % 4 ? P.black[1] : '#ffffff');
  };

  // ---- the scene. Squares: the wall ends at 49, the lane between the two rows of beds goes from 68 to 88.
  const BED_X = [44, 87, 130];
  const BED_Y = [62, 100]; // where the plants stand in the earth
  const placeOfBed = (i) => ({ x: BED_X[i % 3], y: BED_Y[Math.floor(i / 3)] });
  const GATE = { x: 108, half: 7, top: 24, base: 49 };
  const SCARECROW = { x: 65, y: 63 };
  const BARROW = { x: 2, y: 80 };
  const MOLE_HILL = { x: 108, y: 110 };
  const CAN_HOME = { x: 66, y: 98 };
  const LAWN = 111;

  const MEADOWS = {
    spring: [P.grass[2], mixColors(P.grass[2], P.grass[3], 0.55), P.grass[3], mixColors(P.grass[3], P.grass[4], 0.4)],
    summer: [P.grass[2], mixColors(P.grass[2], P.grass[3], 0.35), mixColors(P.grass[2], P.grass[3], 0.8), P.grass[3]],
    autumn: mixRamp([P.grass[2], P.grass[2], P.grass[3], P.grass[3]], P.orange[3], 0.36),
    winter: [mixColors(P.white[2], P.grass[3], 0.35), P.white[2], P.white[3], P.white[4]],
  };
  const SKIES = {
    spring: [P.blue[3], P.blue[4], '#c9eef8', '#f4f6d8'],
    summer: [P.blue[3], P.blue[4], '#c9eef8', '#f4f6d8'],
    autumn: [mixColors(P.blue[3], P.purple[3], 0.25), mixColors(P.blue[4], P.orange[4], 0.3), '#f3dcb8', '#f8ecc4'],
    winter: [mixColors(P.blue[4], P.stone[3], 0.45), '#bccde0', '#dbe5ee', '#f6f5f9'],
  };
  const CROWNS = {
    spring: [P.leaf[1], P.leaf[2], P.rose[3], P.rose[4], P.white[4]],
    summer: P.leaf,
    autumn: ['#6b2430', '#a63a2c', '#d9682c', '#f39a3a', '#ffd070'],
  };
  const isLane = (x, y) => {
    const middle = 78 + 1.4 * Math.sin(x / 19);
    const away = Math.abs(y - middle) - 9 - Math.sin(x / 7) * 0.8;
    const toGate = y < 78 && y > GATE.base - 1 ? Math.abs(x - GATE.x) - 3.4 : 9;
    return Math.min(away, toGate);
  };

  const drawBehindWall = (layer, season) => {
    for (let y = -CEILING_HEIGHT; y < 20; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(SKIES[season], (y + 7) / 26, x, y, 1));
    }
    const cloud = drawCloud();
    layer.stamp(cloud, 26, -7);
    layer.stamp(cloud, 104, -4);
    [[58, 17, 11, 'blue'], [70, 17, 15, 'red'], [82, 17, 11, 'blue']].forEach(([x, base, height, roof]) => drawFarTower(layer, x, base, height, FAR[roof]));
    layer.rect(60, 9, 21, 9, FAR.wall[3]);
    for (let x = 60; x < 80; x += 3) layer.rect(x, 8, 2, 1, FAR.wall[3]);
    [[66, 12], [74, 12]].forEach(([x, y]) => layer.rect(x, y, 1, 3, FAR.wood[1]));
    const crowns = season === 'winter' ? mixRamp(P.stone, P.white[3], 0.55) : mixRamp(season === 'spring' ? P.leaf : CROWNS[season], '#d6eccb', 0.35);
    [[22, 17, 9, 6], [35, 18, 8, 5], [118, 17, 8, 6], [130, 15, 11, 8], [144, 17, 9, 6]].forEach(([x, y, wide, high], i) => layer.blob(x, y, wide, high, crowns, i % 2 ? 0.05 : -0.05));
  };

  const drawWall = (layer, season) => {
    const ramp = mixRamp(P.stone, P.plaster[2], 0.38);
    drawBricks(layer, 0, 18, VIEW.width, 32, ramp);
    for (let x = 0; x < VIEW.width; x += 13) {
      layer.rect(x, 13, 8, 5, ramp[2]);
      layer.rect(x, 13, 8, 1, ramp[4]);
      layer.rect(x + 7, 14, 1, 4, ramp[1]);
    }
    layer.rect(0, 18, VIEW.width, 1, ramp[4]);
    layer.rect(0, 48, VIEW.width, 2, ramp[0]);
    // ivy that hangs down from the top, or its bare arms in winter
    const ivy = { spring: P.leaf, summer: P.leaf, autumn: CROWNS.autumn, winter: [ramp[0], ramp[0], ramp[1], ramp[1], P.white[3]] }[season];
    [[24, 14, 26], [41, 7, 17], [92, 8, 22], [121, 13, 27], [146, 8, 19]].forEach(([middle, half, long], n) => {
      for (let i = 0; i < half * long * 0.34; i += 1) {
        const x = middle + Math.round((noiseAt(i, n) - 0.5) * 2 * half);
        const reach = long * (1 - ((x - middle) / half) ** 2) * (0.55 + noiseAt(x, n, 2) * 0.45);
        const down = noiseAt(i, n, 1) * reach;
        if (season === 'winter' && i % 3) continue;
        layer.rect(x, 17 + down, 2, 2, ivy[1 + Math.floor(noiseAt(i, n, 3) * 3)]);
        layer.dot(x, 17 + down, ivy[2 + (i % 2)]);
      }
    });
  };

  // The gate is open: behind it the path goes on to the hills.
  const drawGate = (layer, season) => {
    const { x: middle, half, top, base } = GATE;
    const frame = P.plaster;
    for (let y = top - 3; y < base; y += 1) {
      for (let x = -half - 3; x < half + 3; x += 1) {
        const rise = Math.max(0, top + half - y);
        const far = Math.hypot(x + 0.5, rise);
        if (far < half) {
          const hill = 38 + Math.round(1.5 * Math.sin((x + middle) / 4));
          const road = Math.abs(x + 0.5 + (y - 44) * 0.3) < 1 + (y - hill) * 0.3;
          let color = toneAt(SKIES[season], (y - top) / 18 + 0.2, x + 20, y, 1);
          if (y >= hill) color = road ? P.dirt[4] : MEADOWS[season][y > hill + 4 ? 1 : 3];
          layer.dot(middle + x, y, color);
        } else if (far < half + 3) {
          const isJoint = rise > 0 ? Math.floor(Math.atan2(x + 0.5, rise) * 4) % 2 === 0 : Math.floor(y / 4) % 2 === 0;
          layer.dot(middle + x, y, far > half + 2.1 || far < half + 0.8 ? P.warm[1] : frame[isJoint ? 3 : 2]);
        }
      }
    }
    // the open door on its left side
    layer.rect(middle - half, top + 6, 3, base - top - 6, P.wood[2]);
    layer.rect(middle - half + 2, top + 6, 1, base - top - 6, P.wood[1]);
    [top + 10, base - 6].forEach((y) => layer.rect(middle - half, y, 3, 1, P.stone[1]));
  };

  const drawGround = (layer, season) => {
    const meadow = MEADOWS[season];
    const lane = [mixColors(P.dirt[3], P.plaster[1], 0.35), mixColors(P.dirt[4], P.plaster[2], 0.45), mixColors(P.dirt[4], P.plaster[3], 0.7)];
    const path = season === 'winter' ? mixRamp(lane, P.white[3], 0.45) : lane;
    for (let y = 49; y < VIEW.height; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const away = isLane(x, y);
        const onPath = away + ditherAt(x, y) * 2.2 < 0;
        const nearWall = y < 53 ? (53 - y) * 0.09 : 0;
        layer.dot(x, y, onPath ? toneAt(path, 0.5 - away * 0.05, x, y, 0.8) : toneAt(meadow, 0.66 - nearWall + Math.sin(x / 17 + y / 9) * 0.14, x, y, 0.9));
      }
    }
    for (let x = 0; x < VIEW.width; x += 1) { // high grass at the foot of the wall
      if (Math.abs(x - GATE.x) < 9 || noiseAt(x, 1) < 0.35) continue;
      const tall = 1 + Math.floor(noiseAt(x, 2) * 4);
      layer.rect(x, 50 - tall, 1, tall + 1, meadow[x % 3 ? 1 : 2]);
    }
    const flowers = { spring: [P.rose[3], '#ffffff', P.gold[3]], summer: [P.gold[3], P.red[3], '#ffffff'], autumn: [P.orange[2], P.red[3], P.orange[3]], winter: [] }[season];
    for (let i = 0; i < 74; i += 1) {
      const x = Math.floor(noiseAt(i, 8) * (VIEW.width - 4)) + 1;
      const y = 53 + Math.floor(noiseAt(i, 9) * 58);
      const away = isLane(x + 1, y);
      if (away < -2) {
        if (i % 2) { layer.rect(x, y, 3, 2, path[0]); layer.rect(x, y, 2, 1, path[2]); }
      } else if (away > 2 && season === 'autumn' && i % 2) layer.rect(x, y, 2, 1, flowers[i % 3]); // fallen leaves
      else if (away > 2) {
        [[0, 2], [1, 3], [3, 2]].forEach(([left, height]) => layer.rect(x + left, y - height, 1, height, meadow[0]));
        if (flowers.length && i % 3 === 0) { layer.rect(x + 5, y - 2, 2, 2, flowers[i % flowers.length]); layer.dot(x + 5, y, P.leaf[1]); }
      }
    }
  };

  const drawAppleTree = (part, season) => {
    const { wood, red, white } = P;
    part.shape([[8, 34], [14, 34], [14, 60], [18, 65], [4, 65], [8, 60]], wood, 0);
    if (season === 'winter') {
      [[11, 38, 2, 22], [11, 34, 21, 20], [11, 30, 9, 14], [6, 28, -1, 20], [16, 27, 23, 27]].forEach((branch) => { part.line(...branch, wood[1]); part.line(branch[0] + 1, branch[1], branch[2] + 1, branch[3], wood[2]); });
      [[2, 20], [20, 19], [8, 13], [15, 26], [4, 26]].forEach(([x, y]) => part.rect(x, y, 4, 1, white[4]));
      return;
    }
    [[2, 33, 9, 8], [20, 33, 9, 8], [11, 35, 9, 6], [5, 25, 9, 8], [17, 25, 9, 8], [11, 20, 9, 7]].forEach(([x, y, wide, high], i) => part.blob(x, y, wide, high, CROWNS[season], i % 2 ? 0.06 : -0.04));
    if (season === 'spring') return;
    [[4, 27], [15, 24], [21, 32], [10, 34], [1, 35], [17, 38]].forEach(([x, y]) => { part.rect(x, y, 3, 3, red[season === 'summer' ? 2 : 3]); part.dot(x, y, red[4]); });
  };

  const drawShed = (part, season) => {
    const { wood, roof, blue, gold, stone, plaster, white, orange, rose, leaf } = P;
    part.rect(163, 30, 34, 36, wood[2]);
    for (let x = 163; x < 197; x += 4) { part.rect(x, 30, 1, 36, wood[1]); part.rect(x + 1, 30, 1, 36, wood[3]); }
    part.rect(163, 64, 34, 2, wood[0]);
    part.shape([[168, 15], [192, 15], [201, 32], [159, 32]], season === 'winter' ? [roof[2], white[1], white[2], white[3], white[4]] : roof, 0.06);
    for (let y = 19; y < 31; y += 4) for (let x = 160 + (y % 8 ? 2 : 0); x < 201; x += 5) if (x > 168 - (y - 15) * 0.52 && x < 191 + (y - 15) * 0.52) part.rect(x, y, 1, 3, season === 'winter' ? white[2] : roof[1]);
    part.rect(159, 31, 42, 1, season === 'winter' ? white[4] : roof[3]);
    part.rect(159, 32, 42, 1, wood[0]);
    // a door with a round window, half open
    part.rect(180, 38, 13, 27, wood[0]);
    part.rect(182, 39, 11, 26, wood[3]);
    part.rect(182, 39, 11, 1, wood[4]);
    [186, 190].forEach((x) => part.rect(x, 40, 1, 25, wood[2]));
    part.blob(187.5, 46, 3, 3, blue, 0.25);
    part.dot(184, 53, gold[4]);
    // tools and pots on the wall
    part.rect(166, 38, 11, 9, wood[0]);
    part.rect(167, 39, 9, 7, blue[4]);
    part.rect(171, 39, 1, 7, wood[4]);
    part.rect(167, 42, 9, 1, wood[4]);
    part.rect(165, 47, 13, 2, wood[4]);
    [[166, orange], [171, orange]].forEach(([x], i) => { part.rect(x, 44, 4, 3, orange[2 + i]); part.rect(x + 1, 41, 2, 3, i ? leaf[3] : rose[3]); });
    part.rect(168, 50, 1, 14, wood[4]);
    part.rect(166, 60, 5, 5, stone[3]);
    part.rect(166, 60, 5, 1, stone[4]);
    part.rect(174, 50, 1, 14, wood[4]);
    part.rect(172, 50, 5, 1, stone[2]);
    [172, 174, 176].forEach((x) => part.rect(x, 51, 1, 2, stone[2]));
    part.rect(174, 27, 14, 5, plaster[3]); // the sign over the door has a radish on it
    part.rect(174, 27, 14, 1, plaster[4]);
    part.rect(179, 29, 3, 2, rose[2]);
    part.rect(182, 28, 2, 2, leaf[2]);
  };

  const drawButt = (part) => {
    const { wood, stone, blue } = P;
    part.shape([[145, 50], [161, 50], [162, 58], [160, 67], [146, 67], [144, 58]], wood, 0.04);
    [53, 63].forEach((y) => part.rect(144, y, 18, 1, stone[1]));
    part.rect(145, 48, 16, 3, wood[4]);
    part.rect(147, 49, 12, 2, blue[3]);
    part.rect(148, 49, 5, 1, blue[4]);
  };

  const drawFence = (part, left, right, top, isWinter) => {
    const { wood, white } = P;
    [top + 3, top + 9].forEach((y) => { part.rect(left, y, right - left, 2, wood[3]); part.rect(left, y + 1, right - left, 1, wood[1]); });
    for (let x = left + 1; x < right - 2; x += 6) {
      part.rect(x, top + 1, 3, 13, wood[3]);
      part.dot(x + 1, top, wood[3]);
      part.rect(x, top + 1, 1, 13, wood[4]);
      part.rect(x + 2, top + 2, 1, 12, wood[2]);
      if (isWinter) part.rect(x, top, 3, 1, white[4]);
    }
  };

  const drawScene = (layer, season) => {
    drawBehindWall(layer, season);
    drawWall(layer, season);
    drawGate(layer, season);
    drawGround(layer, season);
    const outlined = (draw) => {
      const own = new PixelLayer(VIEW.width, PLACE_HEIGHT);
      own.context.translate(0, CEILING_HEIGHT);
      const flat = new PixelLayer(VIEW.width, PLACE_HEIGHT);
      flat.context.translate(0, CEILING_HEIGHT);
      draw(flat);
      layer.context.drawImage(withOutline(squaresOf(flat), VIEW.width, PLACE_HEIGHT).canvas, 0, -CEILING_HEIGHT);
    };
    outlined((part) => drawFence(part, 0, 27, 54, season === 'winter'));
    outlined((part) => drawFence(part, 151, VIEW.width, 86, season === 'winter'));
    outlined((part) => drawAppleTree(part, season));
    outlined((part) => drawShed(part, season));
    outlined(drawButt);
    // shade under them
    [[4, 65, 18], [161, 66, 38], [145, 67, 18]].forEach(([x, y, width]) => layer.rect(x, y, width, 2, 'rgba(30, 12, 48, .25)'));
    if (season === 'winter') {
      layer.rect(0, 18, VIEW.width, 1, P.white[4]);
      for (let x = 0; x < VIEW.width; x += 13) layer.rect(x, 12, 8, 2, P.white[4]);
    }
  };

  // ---- what grows. days: so many wet nights until it is ripe, gives: one harvest, price: gold for a packet; both are written
  // for a hamlet and grow with the kingdom. A plant that needs longer is worth more. color: of the packet, hint: what the seed book says as long as nobody has seen it.
  const KINDS = {
    cabbage: { title: 'Cabbage', color: 'green', days: 3, gives: { bread: 6 }, price: 0, line: 'Round, green, and a little proud of its soup.', hint: '' },
    willow: { title: 'Quick willow', color: 'leaf', days: 2, gives: { wood: 5 }, price: 0, line: 'It grows while you blink. Please blink slowly.', hint: '' },
    radish: { title: 'Radish in a hurry', color: 'rose', days: 1, gives: { bread: 5 }, price: 2, line: 'Ripe after one night. It still thinks it is late.', hint: 'It is on its way to you. It has been running for days.' },
    sunflower: { title: 'Sunflower', color: 'gold', days: 3, gives: { gold: 14 }, price: 2, line: 'It looks at the sun. When you come, it looks at you.', hint: 'Harvest something first. Then something tall gets curious.' },
    tomato: { title: 'Bashful tomato', color: 'red', days: 2, gives: { gold: 12 }, price: 2, line: 'Nobody looks: green. Somebody looks: red up to the ears.', hint: 'It wants to see two harvests before it dares to come.' },
    socks: { title: 'Sock bush', color: 'blue', days: 3, gives: { gold: 15 }, price: 3, line: 'Every sock is fresh and warm. No two belong together.', hint: 'After four harvests your feet will thank you.' },
    hum: { title: 'Humming bell', color: 'purple', days: 3, gives: { people: 2 }, price: 2, line: 'It knows one song. Luckily it is a good song.', hint: 'Wait a few days and listen. Something hums behind the shed.' },
    cactus: { title: 'Hug cactus', color: 'teal', days: 4, gives: { people: 3 }, price: 5, line: 'It has waited for a hug since it was a very small cactus.', hint: 'After seven harvests somebody with open arms moves in.' },
    umbrella: { title: 'Umbrella mushroom', color: 'red', days: 3, gives: { wood: 7 }, price: 2, line: 'The hedgehogs rent it when it rains.', hint: 'Weeds like to hide things. One thing has a red roof.' },
    cloud: { title: 'Cloud bush', color: 'white', days: 3, gives: { people: 2 }, price: 2, line: 'It waters its neighbours, whether they like it or not.', hint: 'Pull weeds and knock at the mole. One of them has lost a cloud.' },
    pumpkin: { title: 'Midnight pumpkin', color: 'orange', days: 5, gives: { gold: 10, people: 1 }, price: 2, line: 'A carriage until midnight. After that, soup.', hint: 'It comes late, and at midnight it has to be home.' },
    spoons: { title: 'Spoon tree', color: 'stone', days: 5, gives: { gold: 20 }, price: 3, line: 'In the wind it sounds like breakfast.', hint: 'After ten harvests breakfast grows on a tree.' },
    bean: { title: 'Runaway bean', color: 'purple', days: 4, gives: { gold: 10, bread: 4 }, price: 3, line: 'It grew out of the picture. A goose had been up there since Tuesday.', hint: 'The mole and the weeds know a very long secret.' },
    oak: { title: 'Pocket oak', color: 'brown', days: 5, gives: { wood: 9 }, price: 2, line: 'It says it is a hundred years old. It is as high as your knee.', hint: 'Good things take time. This one takes a hundred years, or eleven days.' },
    shy: { title: 'Shy lily', color: 'rose', days: 4, gives: { gold: 18 }, price: 3, line: 'It only opens when you look somewhere else.', hint: 'After thirteen harvests. Please do not stare at it.' },
    lamp: { title: 'Knitting lamp', color: 'gold', days: 4, gives: { gold: 20 }, price: 4, line: 'It gives light and scarves. It is always at row nine.', hint: 'Something for cold feet beside something for the sun, both ripe.' },
    baa: { title: 'Woolly cabbage', color: 'green', days: 3, gives: { gold: 18 }, price: 4, line: 'Salad that says baa. Nobody dares to cook it.', hint: 'Something that rains beside something for soup, both ripe.' },
    forks: { title: 'Fork choir', color: 'stone', days: 4, gives: { gold: 6, people: 2 }, price: 4, line: 'Three forks, three voices. The spoons are jealous.', hint: 'Breakfast beside a song, both ripe.' },
    letters: { title: 'Love letter bush', color: 'red', days: 4, gives: { people: 3 }, price: 4, line: 'It writes to everybody. The postman blushes too.', hint: 'Two who turn red as soon as you look, side by side and ripe.' },
    balloon: { title: 'Balloon melon', color: 'green', days: 5, gives: { gold: 10, wood: 6 }, price: 4, line: 'It wants to see the sea. A snail holds the map.', hint: 'The longest one beside the roundest one, both ripe.' },
  };
  const AFTER_HARVESTS = { sunflower: 1, tomato: 2, socks: 4, cactus: 7, spoons: 10, shy: 13 };
  const AFTER_DAYS = { radish: 2, hum: 4, pumpkin: 8, oak: 11 }; // since the garden was opened
  const FINDS = ['umbrella', 'cloud', 'bean']; // under weeds and in molehills, in this order
  const FIND_EVERY = 3; // days
  const CROSSINGS = { 'socks+sunflower': 'lamp', 'cabbage+cloud': 'baa', 'hum+spoons': 'forks', 'shy+tomato': 'letters', 'bean+pumpkin': 'balloon' };
  const NEIGHBOURS = [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]]; // the beds: 0 1 2 at the wall, 3 4 5 in front
  const PACKETS = 2; // so many of a kind can grow at the same time
  const CLEARING = [12, 20, 30]; // gold for the three wild beds, one after the other
  const HEAP = 5; // so many weeds fill the barrow
  const OLD_COINS = 5; // gold, where no new seed is left to be found
  const GOAT_PAYS = 5; // gold for a full barrow
  const RACE_PAYS = { right: { gold: 10 }, wrong: { bread: 2 } };
  const RABBIT_ASKS = { bread: 2 };
  const HONEY = { bread: 5 };
  const GUESTS = ['snails', 'rabbit', 'bee'];
  const BOOK_ORDER = Object.keys(KINDS);
  const PICKED = ['umbrella', 'pumpkin', 'bean', 'shy', 'cactus', 'spoons', 'lamp', 'baa', 'forks', 'letters', 'balloon'];
  PICKED.forEach((id) => { GARDEN_THINGS[id] = { title: KINDS[id].title, line: KINDS[id].line, draw: THINGS[id] }; });

  const isKind = (value) => typeof value === 'string' && Object.hasOwn(KINDS, value);
  const worthOf = (gives) => Object.entries(gives).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);
  const goldFor = (gold) => grownChange({ gold }).gold; // a price or a find that is written for a hamlet
  const goodsIn = (change) => Object.entries(change).map(([key, amount]) => `${amount} ${key}`).join(' and ');
  const isCrossing = (kind) => Object.values(CROSSINGS).includes(kind);

  // ---- the part of the kingdom: what grows, what is known, what waits
  class Garden {
    constructor() {
      const bed = { kind: (value) => value === '' || isKind(value), step: wholeFrom(0, 9), seen: wholeFrom(0, 9), wet: wholeFrom(0, FULL), weed: false, sleeps: false, sulks: false, isWild: false, care: maybe(wholeFrom(0, THANKS.most)) };
      this.example = {
        opened: wholeFrom(0), day: wholeFrom(0), beds: (value) => Array.isArray(value) && value.length === 6 && fits(value, [bed]),
        box: [isKind], fresh: [isKind], found: [isKind], tried: [''], harvests: wholeFrom(0), weeds: wholeFrom(0), cleared: wholeFrom(0, CLEARING.length),
        nextFind: wholeFrom(0), moleHasFind: false, guest: (value) => value === '' || GUESTS.includes(value), guests: wholeFrom(0), nextGuest: wholeFrom(0), luck: wholeFrom(0, 2),
        basket: maybe({ day: wholeFrom(0), worth: wholeFrom(0) }),
      };
      this.begin();
    }

    begin() {
      const bed = (changes) => ({ kind: '', step: 0, seen: 0, wet: 0, weed: false, sleeps: false, sulks: false, isWild: false, care: 0, ...changes });
      Object.assign(this, {
        opened: 0, day: 0, box: ['cabbage', 'willow'], fresh: [], found: [], tried: [], harvests: 0, weeds: 0, cleared: 0,
        nextFind: 0, moleHasFind: false, guest: '', guests: 0, nextGuest: 0, luck: 0, basket: { day: 0, worth: 0 },
        // Somebody has made a start, so on the first day there is something to water, to harvest and to plant.
        beds: [bed({ kind: 'willow', step: 1, seen: 1, sulks: true }), bed({ kind: 'cabbage', step: 3, seen: 3 }), bed(), bed({ isWild: true }), bed({ isWild: true }), bed({ isWild: true })],
      });
    }

    start() {
      if (kingdom.has('garden-open')) this.open(kingdom.day);
      this.newDay(kingdom.day);
    }

    learned(fact) {
      if (fact === 'garden-open') this.open(kingdom.day);
    }

    open(day) {
      if (this.opened) return;
      Object.assign(this, { opened: day, day, nextFind: day + 2, nextGuest: day + 1 });
    }

    morning(day) {
      this.newDay(day);
    }

    // ---- questions
    isRipe({ kind, step }) {
      return kind !== '' && step >= KINDS[kind].days;
    }

    isThirsty(bed) {
      return bed.kind !== '' && !this.isRipe(bed) && !bed.weed && bed.wet < FULL;
    }

    stageOf(kind, step) {
      const { days } = KINDS[kind];
      if (step >= days) return 3;
      return days === 1 ? 0 : clamp(Math.round((step / days) * 3), step > 0 ? 1 : 0, 2);
    }

    packetsOf(kind) {
      return PACKETS - this.beds.filter((bed) => bed.kind === kind).length;
    }

    get clearingPrice() {
      return this.cleared < CLEARING.length ? goldFor(CLEARING[this.cleared]) : undefined;
    }

    priceOf(kind) {
      return goldFor(KINDS[kind].price);
    }

    get isRacing() {
      return this.guest === 'snails';
    }

    // The map shows what the first ripe plant brings.
    giftNow() {
      const ripe = this.opened ? this.beds.find((bed) => this.isRipe(bed)) : null;
      return ripe ? Object.keys(KINDS[ripe.kind].gives)[0] : null;
    }

    // ---- a new day. It is asked for twice after some reloads, so only the first time counts.
    newDay(day) {
      if (!this.opened || day <= this.day) return;
      this.waterAll(); // Sorrel looks after everything that the king has not seen or has forgotten, so only a weed can stop a plant
      this.day = day;
      this.beds.forEach((bed) => {
        bed.sleeps = false;
        if (bed.kind && !this.isRipe(bed)) {
          bed.sulks = bed.weed;
          if (!bed.sulks) bed.step += 1;
        }
        bed.wet = 0;
      });
      this.rainFromClouds();
      this.growWeed(day);
      this.moleHasFind = day >= this.nextFind;
      this.callGuest(day);
      const age = day - this.opened;
      Object.entries(AFTER_DAYS).forEach(([kind, days]) => { if (age >= days) this.learnKind(kind); });
    }

    rainFromClouds() {
      this.beds.forEach((bed, i) => {
        if (bed.kind !== 'cloud' || this.stageOf(bed.kind, bed.step) < 2) return;
        NEIGHBOURS.filter((pair) => pair.includes(i)).flat().forEach((other) => {
          const { kind, weed } = this.beds[other];
          if (kind && !weed) Object.assign(this.beds[other], { wet: FULL, sulks: false });
        });
      });
    }

    growWeed(day) {
      const free = this.beds.filter(({ isWild, weed }) => !isWild && !weed);
      const count = this.beds.filter(({ weed }) => weed).length;
      if (day < this.opened + 2 || count > 1 || Math.random() > 0.5) return;
      free[Math.floor(Math.random() * free.length)].weed = true;
    }

    // Somebody comes every second or third day. Who wins the race and what is in the pocket is known from the beginning.
    callGuest(day) {
      this.guest = '';
      if (day < this.nextGuest) return;
      this.guest = GUESTS[this.guests % GUESTS.length];
      this.guests += 1;
      this.luck = Math.floor(Math.random() * 3);
      this.nextGuest = day + 2 + Math.floor(Math.random() * 2);
    }

    // ---- what the king does
    learnKind(kind) {
      if (this.box.includes(kind)) return false;
      this.box.push(kind);
      this.fresh.push(kind);
      return true;
    }

    // Returns a new kind, or the gold that lay there instead.
    find(day = this.day) {
      this.nextFind = day + FIND_EVERY;
      this.moleHasFind = false;
      const kind = FINDS.find((id) => !this.box.includes(id));
      if (!kind) return { gold: goldFor(OLD_COINS) };
      this.learnKind(kind);
      return { kind };
    }

    plant(i, kind) {
      Object.assign(this.beds[i], { kind, step: 0, seen: 0, wet: 0, sulks: false, care: 0 });
    }

    // One gulp from the king's own can. Returns whether it was the last one of the day. The plant remembers that he came himself.
    drink(i) {
      const bed = this.beds[i];
      if (!this.isThirsty(bed)) return false;
      bed.wet += 1;
      if (bed.wet < FULL) return false;
      bed.sulks = false;
      bed.care = Math.min(THANKS.most, (bed.care ?? 0) + 1);
      return true;
    }

    pullWeed(i) {
      this.beds[i].weed = false;
      this.weeds += 1;
      const hasFind = this.day >= this.nextFind;
      return hasFind ? this.find() : null;
    }

    get heap() {
      return this.weeds % HEAP;
    }

    clear(i) {
      this.beds[i].isWild = false;
      this.cleared += 1;
    }

    // What a ripe plant brings today in a hamlet, and what it brings here.
    writtenFor(kind) {
      const amountOf = ([key, amount]) => [key, Math.max(1, Math.round(bonuses.amount('garden', amount, { key, kind })))];
      return Object.fromEntries(Object.entries(KINDS[kind].gives).map(amountOf));
    }

    givesOf(kind) {
      return grownChange(this.writtenFor(kind));
    }

    // Gold on top of it, for the evenings on which the king has watered it himself.
    thanksOf({ care = 0 }) {
      return care > 0 ? goldFor(THANKS.gold * care) : 0;
    }

    // Whether this plant still goes into the basket of this evening. An empty basket takes everything.
    fitsBasket(kind) {
      const worth = this.basket.day === this.day ? this.basket.worth : 0;
      return worth === 0 || worth + worthOf(this.writtenFor(kind)) <= BASKET;
    }

    harvest(i) {
      const { kind } = this.beds[i];
      const gives = { ...this.givesOf(kind) };
      const thanks = this.thanksOf(this.beds[i]);
      if (thanks > 0) gives.gold = (gives.gold ?? 0) + thanks;
      if (this.basket.day !== this.day) this.basket = { day: this.day, worth: 0 };
      this.basket.worth += worthOf(this.writtenFor(kind));
      const isNew = !this.found.includes(kind);
      if (isNew) this.found.push(kind);
      this.harvests += 1;
      Object.assign(this.beds[i], { kind: '', step: 0, seen: 0, wet: 0, sulks: false, sleeps: true, care: 0 });
      Object.entries(AFTER_HARVESTS).forEach(([other, count]) => { if (this.harvests >= count) this.learnKind(other); });
      return { kind, gives, isNew, thanks };
    }

    // Two different ripe neighbours that have not met yet: { beds, name, child }. "child" is null when nothing comes of it.
    nextMeeting() {
      const meetings = NEIGHBOURS.map((beds) => {
        const pair = beds.map((i) => this.beds[i]);
        if (!pair.every((bed) => this.isRipe(bed)) || pair[0].kind === pair[1].kind) return null;
        const name = pair.map(({ kind }) => kind).sort().join('+');
        const child = CROSSINGS[name] ?? null;
        return (child ? this.box.includes(child) : this.tried.includes(name)) ? null : { beds, name, child };
      }).filter(Boolean);
      return meetings.find(({ child }) => child) ?? meetings[0] ?? null;
    }

    meet({ name, child }) {
      if (child) this.learnKind(child);
      else this.tried.push(name);
    }

    // For Sorrel in the night, and for a gardener at court who does it as soon as the king comes.
    waterAll() {
      this.beds.forEach((bed) => { if (this.isThirsty(bed)) Object.assign(bed, { wet: FULL, sulks: false }); });
    }

    // Everything that is in "example" is saved.
    pack() {
      return structuredClone(Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]])));
    }

    unpack(saved) {
      // Older saves know nothing about the basket.
      Object.keys(this.example).forEach((key) => { if (saved[key] !== undefined) this[key] = structuredClone(saved[key]); });
    }
  }
  const garden = kingdom.add('garden', new Garden());
  PLACES.garden.giftNow = () => garden.giftNow();

  // ---- the gardener
  HATS.sunhat = (brush) => {
    const { gold, rose, leaf } = P;
    brush(-3, 2, 18, 1, gold[3]);
    brush(-2, 3, 16, 1, gold[2]);
    brush(1, -1, 10, 3, gold[3]);
    brush(2, -2, 7, 1, gold[4]);
    brush(1, 1, 10, 1, leaf[2]);
    brush(8, -1, 3, 3, rose[3]);
    brush(9, 0, 1, 1, gold[4]);
  };
  ITEMS.gardenRake = (layer, x, y, side) => {
    const { wood, stone } = P;
    const tip = x + 5 * side;
    layer.line(x, y + 7, tip, y - 12, wood[4]);
    layer.rect(Math.min(tip - 2 * side, tip + 5 * side), y - 14, 8, 1, stone[3]);
    layer.rect(tip, y - 13, 1, 1, stone[2]);
    [-2, 0, 2, 4].forEach((tooth) => layer.rect(tip + (tooth + 0.5) * side - 0.5, y - 17, 1, 3, stone[4]));
  };
  const SORREL = { name: 'Sorrel Moss', voice: 'mira', tone: 0.3, look: { hair: 'orange', top: 'green', skirt: true, apron: true, hat: 'sunhat', item: 'gardenRake' } };
  addBuilder({
    place: 'garden', day: 6, fact: 'garden-open', person: SORREL,
    words: 'Your Majesty, the nettles behind the castle wave at me. May I plant a garden there?',
    wordsAgain: 'The nettles have reached your bathroom window, Your Majesty. May I plant that garden now?',
    thanks: 'Lovely! I shall start with cabbages. They listen best.',
    sorry: 'Then I will tell the seeds a bedtime story instead.',
    change: { gold: -50 }, news: 'Sorrel dug three beds behind the castle and found eleven left boots.',
  });

  const SORREL_SPOTS = [{ x: 65, y: 84 }, { x: 108, y: 85 }, { x: 152, y: 83 }, { x: 22, y: 82 }]; // the last two cannot be seen on a phone
  const SORREL_MOOD = 1.7; // seconds
  class Gardener extends Walker {
    constructor() {
      super(SORREL.look, SORREL_SPOTS[1].x, SORREL_SPOTS[1].y);
      this.untilWalk = 4;
      this.untilLook = 2;
    }

    feel(reaction) {
      this.reaction = reaction;
      this.reactionTime = 0;
    }

    // She goes to see a bed that needs her, or takes a walk.
    goTo({ x, y }, onArrive) {
      this.walk([{ x, y }], { speed: 24, onArrive });
      this.untilWalk = randomBetween(7, 14);
    }

    update(delta) {
      super.update(delta);
      if (this.reaction && this.reactionTime > SORREL_MOOD) this.reaction = null;
      this.untilLook -= delta;
      this.untilWalk -= delta;
      if (this.untilLook < 0 && !this.isWalking) {
        this.lookAround();
        this.untilLook = randomBetween(4, 9);
      }
      if (this.untilWalk > 0 || this.isWalking || this.reaction || this.keepsGateFree || wantsLessMotion.matches) return;
      const others = SORREL_SPOTS.slice(0, isPhoneUpright.matches ? 2 : 4).filter(({ x }) => Math.abs(x - this.x) > 5);
      this.goTo(others[Math.floor(Math.random() * others.length)], () => this.turnTo(Math.random() < 0.5));
    }
  }

  // ---- how a bed looks at the moment. It follows the part of the kingdom, but a show may be some seconds behind it.
  const SPRING_OF = { lean: [90, 9], high: [240, 13] }; // how strongly it is pulled back, and how soon it calms down
  const HELD_STILL = 1.4; // seconds after which a shy flower has forgotten the finger
  class BedView {
    constructor(i) {
      Object.assign(this, placeOfBed(i), { i, kind: '', stage: 0, lean: 0, leanSpeed: 0, high: 1, highSpeed: 0, wantedHigh: null, gladUntil: 0, quilt: 0, weed: 0, mood: 0, feeling: 0, isBusy: false, nettlesLeft: 1 });
    }

    sync() {
      const bed = garden.beds[this.i];
      this.isBusy = false;
      this.wantedHigh = null;
      this.wantedMood = undefined;
      this.nettlesLeft = 1;
      this.kind = bed.kind;
      this.stage = bed.kind ? garden.stageOf(bed.kind, bed.step) : 0;
      this.quilt = bed.sleeps ? 1 : 0;
      this.weed = bed.weed ? 1 : 0;
      this.feeling = 0;
      this.mood = 0;
    }

    get bed() {
      return garden.beds[this.i];
    }

    get height() {
      return this.kind ? heightOf(this.kind, this.stage) : 0;
    }

    get sulks() {
      return this.bed.sulks && !this.isBusy;
    }

    kick(strength = 1) {
      this.highSpeed += 3.4 * strength;
      this.leanSpeed += (this.i % 2 ? 26 : -26) * strength;
    }

    update(delta, time, pointer) {
      if (!this.kind) return;
      const wind = wantsLessMotion.matches ? 0 : 0.9 * Math.sin(time * 0.8 + this.x * 0.05) + 0.6 * Math.sin(time * 1.9 + this.i * 2);
      const calm = this.sulks ? 0.875 : 1;
      this.pull('lean', wind * Math.min(1, this.height / 22) + (this.sulks ? 2.4 : 0), delta);
      this.pull('high', this.wantedHigh ?? calm, delta);
      if (this.stage === 3) this.mood = this.moodNow(delta, time, pointer);
    }

    pull(name, wanted, delta) {
      const [force, calm] = SPRING_OF[name];
      const speed = `${name}Speed`;
      for (let left = delta; left > 0; left -= 1 / 120) { // small steps, or a long frame would throw it out of the garden
        const step = Math.min(left, 1 / 120);
        this[speed] += ((wanted - this[name]) * force - this[speed] * calm) * step;
        this[name] += this[speed] * step;
      }
    }

    // The ripe ones that care for whoever looks at them.
    moodNow(delta, time, pointer) {
      const { kind, x, y } = this;
      const away = pointer ? Math.hypot(pointer.x - x, pointer.y - (y - 16)) : 999;
      const towards = (goal, speed) => { this.feeling += clamp(goal - this.feeling, -speed * delta, speed * delta); };
      if (this.wantedMood !== undefined) return this.wantedMood;
      if (kind === 'sunflower') return !pointer || Math.abs(pointer.x - x) < 16 ? 1 : pointer.x < x ? 0 : 2;
      if (kind === 'cactus') return away < 24 ? 1 : 0;
      if (kind === 'tomato') towards(away < 26 ? 2 : 0, 2.6);
      if (kind === 'shy') {
        const danger = pointer && time - pointer.movedAt < HELD_STILL ? away : 999;
        towards(danger < 34 ? 0 : danger < 62 ? 1 : 2, danger < 62 ? 9 : 2.5);
      }
      if (kind === 'tomato' || kind === 'shy') return Math.round(this.feeling);
      if (kind === 'pumpkin') return isLate() ? 1 : 0;
      if (wantsLessMotion.matches) return 0;
      if (kind === 'hum') return time % 9 < 3 && time % 0.6 < 0.36 ? 1 : 0;
      if (kind === 'forks') return (time + 4) % 8 < 3 && time % 0.7 < 0.4 ? 1 : 0;
      if (kind === 'lamp') return Math.floor(time * 2.4) % 2;
      if (kind === 'balloon') return Math.round(1 + Math.sin(time * 1.1));
      return 0;
    }

    face(time) {
      if (this.sulks) return 'sulk';
      if (time < this.gladUntil) return 'glad';
      return (time + this.i * 1.7) % 4.3 < 0.13 ? 'blink' : 'calm';
    }

    drawPlant(painter, time) {
      const picture = plantPicture(this.kind, this.stage, { mood: this.mood, face: this.stage < 3 ? this.face(time) : 'calm', lean: clamp(this.lean, -5, 5), high: clamp(this.high, 0.55, 1.35) });
      painter.stamp(picture, this.x - FOOT.x, this.y - picture.height + BOX.height - FOOT.y);
    }
  }

  const heights = new Map();
  const heightOf = (kind, stage) => {
    const key = `${kind}${stage}`;
    if (!heights.has(key)) {
      const { squares, height } = flatPlant(kind, stage, 0, 'calm');
      heights.set(key, height - BOX.height + FOOT.y - Math.floor(squares.findIndex((square) => square) / BOX.width));
    }
    return heights.get(key);
  };

  const isLate = () => kingdom.game.decisions / kingdom.game.decisionsWanted > 0.6;
  const thingPicture = (kind) => once(`thing${kind}`, () => outlinedThing(20, 18, THINGS[kind]));
  const thingTurns = (kind) => once(`turns${kind}`, () => [1, 0.72, 0.2].map((share) => squeezed(thingPicture(kind), share)));
  const packetPicture = (kind) => once(`packet${kind}`, () => outlinedThing(15, 18, drawPacket(KINDS[kind].color)));

  // The packets in the box are larger, with what they promise on them.
  const packetCard = (kind) => once(`card${kind}`, () => {
    const layer = outlinedThing(28, 30, (part) => {
      const ramp = P[KINDS[kind].color];
      part.rect(2, 3, 24, 26, P.plaster[4]);
      part.rect(25, 4, 1, 25, P.plaster[2]);
      part.rect(2, 28, 24, 1, P.plaster[2]);
      part.rect(2, 3, 24, 5, ramp[2]);
      part.rect(2, 3, 24, 1, ramp[3]);
      for (let x = 2; x < 26; x += 2) part.dot(x, 2, ramp[2]);
    });
    layer.stamp(thingPicture(kind), 4, 9);
    return layer;
  });
  const darkShape = (kind) => once(`dark${kind}`, () => {
    const layer = new PixelLayer(20, 18);
    layer.stamp(thingPicture(kind));
    layer.context.globalCompositeOperation = 'source-in';
    layer.rect(0, 0, 20, 18, '#b9a7a6');
    layer.context.globalCompositeOperation = 'source-over';
    return layer;
  });

  const rainbowPicture = () => once('rainbow', () => {
    const layer = new PixelLayer(120, 62);
    const bands = [P.red[3], P.orange[3], P.gold[3], P.leaf[3], P.blue[3], P.purple[3]];
    for (let y = 0; y < 62; y += 1) {
      for (let x = 0; x < 120; x += 1) {
        const band = Math.floor((60 - Math.hypot(x + 0.5 - 60, y + 0.5 - 61)) / 3);
        if (band >= 0 && band < bands.length) layer.dot(x, y, bands[band]);
      }
    }
    return layer;
  });

  // ---- texts
  const SAYINGS = [
    'All is well. The cabbages are talking about you.',
    'Nothing to do here but look important.',
    'The worms say thank you. It took all morning.',
    'If you listen closely, you can hear a radish pack.',
    'The scarecrow has asked for Sunday off.',
    'Patience is a plant too. It never gets ripe.',
    'I water whatever you forget. That is my whole secret.',
    'Even a king has to wait for a bean.',
    'The mole wants to be called Your Depth.',
    'Please do not count the petals. They get nervous.',
    'A snail came by this morning. It is still coming by.',
    'The can dreams of being a teapot.',
    'Your shadow is good for the salad. Stay a while.',
    'I told the seeds a joke. They will laugh on Thursday.',
    'The wall is warm today. The ivy has not moved an inch.',
  ];
  const ENOUGH = ['Full up to the leaves!', 'It burped.', 'It is swimming already.', 'No more, thank you.'];
  const ASLEEP = ['Shh! This bed sleeps until tomorrow.', 'It snores. Come back tomorrow.', 'It dreams of roots. Tomorrow!'];
  const JUST_TALK = ['They only talked about the weather.', 'Good friends. Nothing more.', 'They forgot what they wanted to say.', 'One of them sneezed. The moment was over.'];
  const MOLE_SAYS = ['Wrong garden. Sorry!', 'Is it Tuesday up here?', 'No letters for you today.', 'Too bright. Good night!', 'This tunnel goes to the sea. Or to the kitchen.'];
  const SCARECROW_SAYS = ['He nods. The raven nods too.', 'Long live the flower pot!', 'He rules two sparrows and a beetle.', 'He has never said no. Or yes.'];
  const SNAILS = ['Zoom', 'Rocket', 'Dennis'];
  const pick = (list, number) => list[number % list.length];

  // ---- who comes to visit. Each of them has a place (x, y), something to do (act) and draws itself.
  // The race: who wins is known since the morning. The first one falls asleep, one turns round, one goes on and on.
  const RACE = { from: [54, 43, 32], to: 137, lanes: [105, 108, 111], seconds: 8.4 };
  const RACES = {
    winner: [[0, 0], [0.2, 0.13], [0.55, 0.44], [0.8, 0.7], [1, 1]],
    sleeper: [[0, 0], [0.22, 0.33], [0.48, 0.76], [0.54, 0.79], [1, 0.79]],
    dreamer: [[0, 0], [0.28, 0.24], [0.4, 0.31], [0.44, 0.31], [0.62, 0.17], [0.68, 0.17], [1, 0.52]],
  };
  const onWay = (places, share) => {
    const next = places.findIndex(([at]) => at >= share);
    if (next <= 0) return places[0][1];
    const [[fromAt, from], [toAt, to]] = [places[next - 1], places[next]];
    return from + (to - from) * ((share - fromAt) / (toAt - fromAt));
  };

  class SnailRace {
    constructor(place) {
      Object.assign(this, { place, x: 44, y: 106, title: 'Three snails who want to race', startedAt: null, bet: 0, luck: garden.luck });
      const roles = ['sleeper', 'dreamer'];
      this.roles = SNAILS.map((_, i) => (i === this.luck ? 'winner' : roles.shift()));
    }

    isAt(x, y) {
      return this.startedAt === null && y > 93 && x > 24 && x < 63;
    }

    act() {
      if (this.startedAt !== null) return;
      this.place.openNote({
        name: 'Snail race', words: 'The red one is Zoom, the blue one is Rocket, the golden one is Dennis. Who will win?',
        buttons: SNAILS.map((name, i) => ({ label: name, color: SHELLS[i], act: () => this.start(i) })),
      });
    }

    start(bet) {
      const { place } = this;
      garden.guest = '';
      this.bet = bet;
      this.startedAt = place.time + 0.5;
      const isRight = bet === this.luck;
      const differences = place.stockBar.apply(grownChange(isRight ? RACE_PAYS.right : RACE_PAYS.wrong));
      place.ring(0.5, 'whistle', { volume: 0.35 });
      SNAILS.forEach((name, i) => place.later(0.6 + i * 0.12, () => place.showGain(RACE.from[i], 82 + i * 6, i === bet ? `Go, ${name}!` : name, 'is-name')));
      place.carryLater(differences, { x: RACE.to, y: 98 }, 0.5 + RACE.seconds + 0.3);
      place.later(0.5 + RACE.seconds, () => {
        place.showGain(112, 92, isRight ? `${SNAILS[this.luck]} wins! You knew it!` : `${SNAILS[this.luck]} wins! ${SNAILS[bet]} shares his bread.`, 'is-name');
        place.gardener.feel('happy');
        place.scatter(RACE.to, RACE.lanes[this.luck] - 6, [P.gold[2], P.gold[2], P.gold[3], P.red[3], P.blue[3]], 16, 1.1);
      });
      place.ring(0.5 + RACE.seconds, isRight ? 'win' : 'cheer', { volume: 0.4 });
      place.later(RACE.seconds + 5, () => { if (place.guest === this) place.setGuest(null); });
    }

    // Snails do not run, they stretch: the shell waits and then comes after.
    draw(painter) {
      const { place, startedAt } = this;
      const share = startedAt === null ? 0 : shareOf(place.time, startedAt, RACE.seconds);
      painter.stamp(once('finish', () => outlinedThing(13, 19, drawFinish)), RACE.to + 3, RACE.lanes[0] - 17);
      SNAILS.forEach((_, i) => {
        const role = this.roles[i];
        const at = onWay(RACES[role], share) * (RACE.to - RACE.from[i]);
        const isAsleep = role === 'sleeper' && share > 0.54;
        const isBack = role === 'dreamer' && share > 0.44 && share < 0.68;
        const isMoving = share > 0 && share < 1 && !isAsleep;
        const crawl = isMoving ? (place.time * 1.5 + i * 0.37) % 1 : 0;
        const step = isAsleep ? 2 : crawl > 0.5 ? 1 : 0;
        const picture = once(`snail${i}${step}${isBack}`, () => { const snail = outlinedThing(17, 12, drawSnail(SHELLS[i], step)); return isBack ? mirrored(snail) : snail; });
        const x = RACE.from[i] - 8 + at + (isMoving ? Math.sin(crawl * Math.PI * 2) * 0.7 : 0);
        painter.stamp(picture, x, RACE.lanes[i] - 11);
        if (isAsleep) place.drawZeds(x + 9, RACE.lanes[i] - 11, i);
      });
    }

    update() {}
  }

  const POCKETS = [
    { words: 'Something fell out of the pocket: gold!', gives: { gold: 10 } },
    { words: 'There was a very small rabbit in the pocket.', gives: { people: 2 } },
    { words: 'There was a packet of seeds in the pocket.', gives: null },
  ];
  const RABBIT_WAY = [{ x: 126, y: 50 }, { x: 108, y: 51 }, { x: 108, y: 77 }]; // from behind the wall, through the gate
  const RABBIT_SPEED = 25;
  class HonestRabbit {
    constructor(place) {
      Object.assign(this, { place, ...RABBIT_WAY[0], title: 'A rabbit with an empty pocket', way: RABBIT_WAY.slice(1), hop: 0, flipped: false, isDone: false, smallFrom: null });
      if (wantsLessMotion.matches) Object.assign(this, RABBIT_WAY[2], { way: [] });
    }

    isAt(x, y) {
      return !this.isDone && Math.abs(x - this.x) < 9 && y > this.y - 26 && y < this.y + 3;
    }

    act() {
      if (this.isDone) return;
      sound.play('snuffle-ask', { volume: 0.4, tone: 5 });
      this.place.openNote({
        name: 'An honest face', words: `The rabbit turns his pocket inside out. Empty! Does he get ${wordFor(grownChange(RABBIT_ASKS).bread)} loaves of bread?`,
        buttons: [{ label: 'Of course', act: () => this.answer(true) }, { label: 'No', isNo: true, act: () => this.answer(false) }],
      });
    }

    answer(isYes) {
      const { place } = this;
      const { bread } = grownChange(RABBIT_ASKS);
      if (isYes && !kingdom.canPay({ bread })) {
        place.say('Your own pocket is just as empty.');
        sound.play('refuse', { volume: 0.25 });
        return;
      }
      this.isDone = true;
      garden.guest = '';
      const { words, gives } = POCKETS[garden.luck];
      const spot = { x: this.x, y: this.y - 12 };
      if (!isYes) {
        place.say('He nods. The pocket nods too.');
        sound.play('snuffle-sad', { volume: 0.4, tone: 5 });
      } else {
        place.move({ bread: -bread }, spot);
        place.ring(1.3, 'snuffle-happy', { volume: 0.4, tone: 5 });
        const find = gives ? null : garden.find();
        place.later(1.9, () => { place.say(find?.gold ? 'There were some old coins in the pocket.' : words); this.hop = 0; });
        place.ring(1.9, 'housepop', { volume: 0.45, tone: 3 });
        const differences = place.stockBar.apply(gives ? grownChange(gives) : find.gold ? find : {});
        if (garden.luck === 1) place.later(1.9, () => { this.smallFrom = place.time; });
        place.carryLater(differences, spot, 2.1);
        if (find?.kind) place.later(2, () => place.tellNews(spot));
      }
      place.later(isYes ? 4.8 : 1.4, () => {
        this.leftAt = place.time;
        this.way = [...RABBIT_WAY].reverse().slice(1);
        if (wantsLessMotion.matches) place.setGuest(null);
      });
    }

    // Out of the pocket with a jump, two more because it is so nice outside, and then it stays close to the large one.
    drawSmallOne(painter) {
      const time = this.place.time - this.smallFrom;
      const picture = once('smallRabbit', () => outlinedThing(10, 15, drawSmallRabbit));
      const home = smooth(shareOf(this.place.time, this.leftAt ?? Infinity, 0.7));
      const x = this.x - 6 - 5 * smooth(shareOf(time, 0, 0.5)) + 6 * home;
      const isJumping = (time > 0.7 && time < 1.7) || this.way.length > 0;
      const lift = wantsLessMotion.matches ? 0 : 9 * arch(shareOf(time, 0, 0.5)) + (isJumping ? 5 * arch((time * 2.6) % 1) : 0);
      drawShadow(painter, x, this.y - 2, 4);
      painter.stamp(picture, x - 5, this.y - 16 - lift + 6 * home);
    }

    update(delta) {
      if (this.way.length === 0) return;
      const [{ x, y }] = this.way;
      const far = Math.hypot(x - this.x, y - this.y);
      const step = RABBIT_SPEED * delta;
      this.hop += delta * 3.1;
      if (far <= step) {
        Object.assign(this, { x, y });
        this.way.shift();
        if (this.way.length === 0) this.hop = 0;
        if (this.way.length === 0 && this.isDone) this.place.setGuest(null);
        return;
      }
      this.x += ((x - this.x) / far) * step;
      this.y += ((y - this.y) / far) * step;
      this.flipped = x > this.x + 0.5;
    }

    draw(painter) {
      const isBlinking = this.place.time % 3.7 < 0.13;
      const picture = once(`rabbit${isBlinking}${this.flipped}`, () => { const rabbit = outlinedThing(17, 25, drawRabbit(isBlinking)); return this.flipped ? mirrored(rabbit) : rabbit; });
      const lift = this.way.length ? 5 * arch(this.hop % 1) : 0;
      const drawAll = () => {
        drawShadow(painter, this.x, this.y, 6 - lift * 0.4);
        painter.stamp(picture, this.x - 8, this.y - 24 - lift);
        if (this.smallFrom !== null) this.drawSmallOne(painter);
      };
      if (this.y > GATE.base + 3) drawAll();
      else painter.within(GATE.x - GATE.half, GATE.top - 4, GATE.half * 2 + 1, 40, drawAll); // it is behind the wall
    }
  }

  const POT = { x: SCARECROW.x, y: 14 }; // the flower on the scarecrow's crown
  const BEE_LIKES = ['sunflower', 'hum', 'shy', 'cactus', 'tomato', 'lamp', 'willow', 'letters'];
  class LostBee {
    constructor(place) {
      Object.assign(this, { place, x: 150, y: 20, title: 'A lost bee', state: 'lost', since: 0, goal: null });
    }

    isAt(x, y) {
      return this.state === 'lost' && Math.hypot(x - this.x, y - this.y) < 7;
    }

    // For the keyboard, and for a tap on the bee itself.
    act() {
      if (this.state === 'lost') this.goal = POT;
    }

    get flowers() {
      const ripe = this.place.views.filter(({ kind, stage }) => stage === 3 && BEE_LIKES.includes(kind));
      return [POT, ...ripe.map((view) => ({ x: view.x, y: view.y - view.height + 6 }))];
    }

    update(delta) {
      const { place } = this;
      this.since += delta;
      const { time, pointer } = place;
      if (this.state === 'gone') {
        this.x += delta * 34;
        this.y -= delta * 26;
        return;
      }
      if (this.state === 'home') return;
      const wandering = { x: 92 + 34 * Math.sin(time * 0.5), y: 30 + 9 * Math.sin(time * 0.83) };
      const isLed = pointer && time - pointer.movedAt < 3;
      const goal = this.goal ?? (isLed ? pointer : wandering);
      const share = 1 - Math.exp(-delta * (this.goal ? 2.6 : 2));
      this.x += (goal.x - this.x) * share;
      this.y += (goal.y - this.y) * share;
      const flower = this.flowers.find(({ x, y }) => Math.hypot(this.x - x, this.y - y) < 9);
      if (flower && (this.goal || isLed)) this.arrive(flower);
    }

    arrive(flower) {
      const { place } = this;
      Object.assign(this, { state: 'home', x: flower.x, y: flower.y, since: 0 });
      garden.guest = '';
      const spot = { x: flower.x, y: flower.y - 8 };
      const differences = place.stockBar.apply(grownChange(HONEY));
      sound.play('bee-happy', { volume: 0.4 });
      place.showGain(clamp(flower.x, 50, 122), Math.max(6, flower.y - 14), 'Home at last!', 'is-name');
      place.later(0.5, () => place.puff(flower.x, flower.y - 3, P.rose[3], 6, { size: 2, seconds: 1 }));
      place.play(1.5, (time) => {
        const up = 13 * overshoot(shareOf(time, 0, 0.35));
        if (time < 1.4) place.painter.stamp(once('honey', () => outlinedThing(16, 16, drawHoney)), flower.x + 5, flower.y + 2 - up);
      }, { delay: 0.8 });
      place.ring(0.8, 'housepop', { volume: 0.4, tone: 5 });
      place.carryLater(differences, spot, 1.4);
      place.later(2.6, () => { this.state = 'gone'; });
      place.later(6, () => { if (place.guest === this) place.setGuest(null); });
      place.refresh();
    }

    draw(painter) {
      const { time } = this.place;
      const isHome = this.state === 'home';
      const wing = isHome ? 0 : Math.floor(time * 18) % 2;
      const picture = once(`bee${wing}${!isHome}`, () => outlinedThing(12, 18, drawBee(wing, !isHome)));
      const float = isHome || wantsLessMotion.matches ? 0 : 1.4 * Math.sin(time * 5) + 0.8 * Math.sin(time * 8.3);
      painter.stamp(picture, this.x - 6, this.y - 7 + float);
    }
  }
  const GUEST_CLASSES = { snails: SnailRace, rabbit: HonestRabbit, bee: LostBee };

  // ---- the place
  const POUR = { gap: 0.045, perGulp: 3, start: 26, fall: 190 }; // seconds between two drops, drops for one gulp, their speed
  const CAN_PULL = [190, 23];
  const POP = 0.24; // seconds from the tap until a harvest jumps out
  const THING_UP = 32;

  class GardenPlace extends Place {
    constructor(tools) {
      super('garden', tools);
      this.views = [0, 1, 2, 3, 4, 5].map((i) => new BedView(i));
      this.gardener = new Gardener();
      this.scarecrow = { tilt: 0, speed: 0, ravenUntil: 0, says: 0 };
      this.can = { ...CAN_HOME, speedX: 0, speedY: 0, turn: 0, bed: null, untilDrop: 0, drops: 0, restsUntil: 0 };
      this.mole = { from: -99, until: -99, says: 0 };
      this.hedgehog = { x: 60, side: 1, ballUntil: 0, rests: 0 };
      this.scenes = {};
      this.clearShows();
      this.buildButtons();
      this.buildNote();
      this.buildBox();
      this.buildBook();
      ['pointerup', 'pointercancel'].forEach((end) => document.addEventListener(end, () => { this.isHeld = false; }));
    }

    clearShows() {
      Object.assign(this, { shows: [], plans: [], rings: [], drops: [], owed: new Set(), pointer: null, isHeld: false, isTelling: false, hasTalked: false, rainbowFrom: null, word: null, guest: null });
    }

    // ---- plans: things that happen later, sounds that are heard exactly then, and pictures that move for a while
    later(seconds, act) {
      this.plans.push({ at: this.time + seconds, act });
    }

    ring(seconds, name, options = {}) {
      this.rings.push({ at: this.time + seconds, name, options });
    }

    // draw(seconds since the start, share from 0 to 1)
    play(length, draw, { delay = 0, onEnd = null } = {}) {
      this.shows.push({ from: this.time + delay, length, draw, onEnd });
    }

    // The amounts have changed already. The goods fly when the show is so far, or at once when the king leaves.
    carryLater(differences, spot, seconds) {
      if (differences.length === 0) return;
      const debt = { differences };
      this.owed.add(debt);
      this.later(seconds, () => {
        this.owed.delete(debt);
        this.goods.carry(differences, spot);
      });
    }

    updatePlans() {
      const isDue = ({ at }) => at <= this.time;
      const due = this.plans.filter(isDue).sort((a, b) => a.at - b.at);
      this.plans = this.plans.filter((plan) => !isDue(plan));
      due.forEach(({ act }) => act());
      this.rings = this.rings.filter(({ at, name, options }) => {
        if (at - SOUND_AHEAD > this.time) return true;
        sound.play(name, { ...options, delay: Math.max(0, at - this.time) });
        return false;
      });
      const over = this.shows.filter(({ from, length }) => this.time >= from + length);
      this.shows = this.shows.filter((show) => !over.includes(show));
      over.forEach(({ onEnd }) => onEnd?.());
    }

    // ---- the page: a wooden sign with one line, buttons over the beds for the keyboard, and the box and the book
    buildButtons() {
      this.sign = this.add('p', 'tally garden-sign');
      this.sign.setAttribute('role', 'status');
      const button = (className, act) => {
        const element = this.add('button', className);
        element.type = 'button';
        element.addEventListener('click', act);
        return element;
      };
      this.bedButtons = this.views.map(({ i, x, y }) => {
        const element = button('garden-spot', () => this.act(i));
        this.put(element, x, y - 12);
        return element;
      });
      const spot = (x, y, label, act) => {
        const element = button('garden-spot is-small', act);
        this.put(element, x, y);
        element.setAttribute('aria-label', label);
        return element;
      };
      this.guestButton = spot(108, 78, '', () => this.guest?.act());
      this.moleButton = spot(MOLE_HILL.x, MOLE_HILL.y - 4, 'Molehill', () => this.knock());
      spot(SCARECROW.x, SCARECROW.y - 34, 'Scarecrow', () => this.greetScarecrow());
      this.priceTags = this.views.map(({ x, y }) => {
        const tag = this.add('span', 'garden-price');
        this.put(tag, x, y - 9);
        return tag;
      });
      const shelf = this.add('nav', 'garden-shelf');
      const tool = (title, layer, squares, open) => {
        const element = document.createElement('button');
        element.type = 'button';
        element.className = 'deal';
        element.innerHTML = '<span class="deal-face"><b></b><span class="deal-picture"></span><i></i></span>';
        element.querySelector('b').textContent = title;
        element.querySelector('.deal-picture').append(this.pictureOf(layer, squares));
        element.addEventListener('click', (event) => { event.stopPropagation(); open(); });
        shelf.append(element);
        return element;
      };
      this.boxButton = tool('Seed box', once('boxIcon', () => outlinedThing(22, 17, (part) => this.drawBox(part))), 22, () => this.openBox(null));
      this.bookButton = tool('Seed book', once('bookIcon', () => outlinedThing(22, 17, (part) => this.drawBook(part))), 22, () => this.book.open());
    }

    pictureOf(layer, squares) {
      const canvas = document.createElement('canvas');
      canvas.width = layer.width;
      canvas.height = layer.height;
      canvas.getContext('2d').drawImage(layer.canvas, 0, 0);
      canvas.style.setProperty('--squares', squares);
      return canvas;
    }

    drawBox(part) {
      const { wood, leaf, rose, gold, blue, plaster } = P;
      [[3, 2, rose], [8, 1, gold], [13, 2, blue]].forEach(([x, y, ramp]) => { part.rect(x, y, 5, 9, plaster[4]); part.rect(x, y, 5, 2, ramp[2]); part.rect(x + 1, y + 4, 3, 2, ramp[3]); });
      part.rect(1, 8, 19, 8, wood[3]);
      part.rect(1, 8, 19, 1, wood[4]);
      part.rect(1, 14, 19, 2, wood[2]);
      part.rect(8, 10, 5, 4, plaster[3]);
      blade(part, 9, 13, -40, 4, 3, leaf);
    }

    drawBook(part) {
      const { green, plaster, gold, rose, leaf } = P;
      part.rect(3, 2, 16, 13, green[1]);
      part.rect(4, 1, 15, 12, green[2]);
      part.rect(4, 1, 2, 12, green[1]);
      part.rect(6, 1, 13, 1, green[3]);
      part.rect(5, 13, 14, 2, plaster[3]);
      part.rect(8, 3, 9, 8, plaster[4]);
      part.rect(12, 6, 1, 5, leaf[2]);
      petals(part, 12.5, 5.5, 5, 3, 3, rose, 18, 0.1);
      part.rect(12, 5, 1, 1, gold[4]);
    }

    // ---- the note of a guest
    buildNote() {
      const note = this.add('section', 'panel note garden-note');
      note.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p><p class="garden-answers"></p>';
      note.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation(); // it closes the note, the king stays in the garden
        this.closeNote();
        this.guestButton.focus();
        this.refresh();
      });
      this.note = note;
    }

    openNote({ name, words, buttons }) {
      const { note } = this;
      note.querySelector('.name-text').textContent = name;
      note.querySelector('.words').textContent = words;
      note.querySelector('.garden-answers').replaceChildren(...buttons.map(({ label, isNo, color, act }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `answer ${isNo ? 'refuse' : 'accept'}${color ? ` is-${color}` : ''}`;
        button.innerHTML = '<span class="face"></span>';
        button.firstElementChild.textContent = label;
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          this.closeNote();
          sound.play('button-in');
          act();
          this.refresh();
        });
        return button;
      }));
      note.getBoundingClientRect(); // closed first, so that it opens with its motion
      note.classList.add('is-open');
      sound.play('panel', { volume: 0.4, delay: NOTE_DELAY });
      setTimeout(() => { if (this.isNoteOpen) note.querySelector('button').focus({ focusVisible: false }); }, 260);
      this.refresh();
    }

    get isNoteOpen() {
      return this.note.classList.contains('is-open');
    }

    closeNote() {
      this.note.classList.remove('is-open');
    }

    // ---- the box with the seeds
    buildBox() {
      this.box = new KingdomWindow({ id: 'seed-box', title: 'The seed box', close: 'Close', className: 'seed-box' });
      this.box.onOpen = () => this.fillBox();
      this.box.onClose = () => { this.bedToPlant = null; };
      this.newInBox = new Set();
    }

    openBox(i) {
      this.bedToPlant = i;
      this.box.open();
    }

    get emptyBeds() {
      return this.views.filter(({ bed, isBusy }) => !bed.isWild && !bed.weed && !bed.sleeps && !bed.kind && !isBusy).map(({ i }) => i);
    }

    fillBox() {
      const goal = this.bedToPlant ?? this.emptyBeds[0] ?? null;
      const cards = BOOK_ORDER.filter((kind) => garden.box.includes(kind)).map((kind) => this.seedCard(kind, goal));
      this.box.body.replaceChildren(...cards);
      this.box.foot.textContent = goal === null ? 'No bed is free now. Seeds can wait. They are good at it.' : 'Which seeds shall go into the earth? There are two packets of each.';
      this.newInBox.clear();
      this.boxButton.classList.remove('is-calling');
    }

    seedCard(kind, goal) {
      const { title, days } = KINDS[kind];
      const price = garden.priceOf(kind);
      const left = garden.packetsOf(kind);
      const canPay = kingdom.canPay({ gold: price });
      const card = document.createElement('button');
      const what = garden.found.includes(kind) ? goodsIn(garden.givesOf(kind)) : 'who knows what';
      card.type = 'button';
      card.className = 'deal seed-card';
      card.innerHTML = '<span class="deal-face"><b></b><span class="deal-picture"></span><span class="seed-words"></span><i></i></span>';
      card.querySelector('b').textContent = title;
      card.querySelector('.deal-picture').append(this.pictureOf(packetCard(kind), 28));
      card.querySelector('.seed-words').textContent = `${countOf(days, 'day')}: ${what}`;
      card.querySelector('i').textContent = left === 0 ? 'both are growing' : price === 0 ? 'free' : `${price} gold`;
      card.classList.toggle('is-calling', this.newInBox.has(kind));
      const canPlant = goal !== null && left > 0 && canPay;
      card.classList.toggle('is-poor', !canPlant);
      card.style.setProperty('--share', left === 0 ? 0 : clamp(kingdom.stockBar.amountOf('gold') / Math.max(1, price), 0, 1));
      card.setAttribute('aria-disabled', String(!canPlant));
      card.addEventListener('click', () => {
        if (!canPlant) {
          sound.play('refuse', { volume: 0.2 });
          if (!wantsLessMotion.matches) card.animate({ translate: ['0', '-3%', '2%', '-1%', '0'] }, 260);
          return;
        }
        this.box.close();
        this.plant(this.views[goal], kind);
      });
      return card;
    }

    // ---- the book of everything that has grown here
    buildBook() {
      this.book = new KingdomWindow({ id: 'seed-book', title: 'The seed book', close: 'Close', className: 'seed-book' });
      this.book.onOpen = () => this.fillBook();
      this.book.foot.setAttribute('aria-live', 'polite');
    }

    fillBook() {
      this.bookButton.classList.remove('is-calling');
      const count = garden.found.length;
      this.book.title.textContent = count === BOOK_ORDER.length ? 'The seed book is full' : `Seed book: ${count} of ${BOOK_ORDER.length}`;
      const cells = BOOK_ORDER.map((kind, i) => {
        const isFound = garden.found.includes(kind);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'book-cell';
        cell.classList.toggle('is-found', isFound);
        cell.setAttribute('aria-label', isFound ? KINDS[kind].title : `Unknown plant ${i + 1}`);
        cell.append(this.pictureOf(isFound ? thingPicture(kind) : darkShape(kind), 20));
        const show = () => {
          cells.forEach((other) => other.setAttribute('aria-pressed', String(other === cell)));
          this.describe(kind, isFound);
        };
        cell.addEventListener('click', show);
        cell.addEventListener('focus', show);
        cell.addEventListener('pointerenter', show);
        return cell;
      });
      this.book.body.replaceChildren(...cells);
      this.describe(BOOK_ORDER.find((kind) => garden.found.includes(kind)) ?? BOOK_ORDER[0], count > 0);
    }

    describe(kind, isFound) {
      const { title, line, hint } = KINDS[kind];
      const name = document.createElement('b');
      const words = document.createElement('span');
      const isKnown = garden.box.includes(kind);
      name.textContent = isFound || isKnown ? title : isCrossing(kind) ? 'A child of two plants' : 'Not found yet';
      words.textContent = isFound ? line : isKnown ? 'The seeds are in the box. Let it get ripe once, then it stands here.' : hint;
      this.book.foot.replaceChildren(name, words);
    }

    // ---- arriving and leaving
    enter() {
      this.clearShows();
      this.sparks = [];
      this.season = seasonNow();
      this.scenes[this.season] ??= buildScene((layer) => drawScene(layer, this.season), true);
      this.beds = once(`beds${this.season === 'winter'}`, () => this.drawBeds(this.season === 'winter'));
      Object.assign(this.can, CAN_HOME, { speedX: 0, speedY: 0, turn: 0, bed: null });
      Object.assign(this.gardener, SORREL_SPOTS[garden.guest === 'rabbit' ? 0 : 1], { path: [], reaction: null });
      Object.assign(this.mole, { from: -99, until: -99 });
      this.heapShown = garden.heap;
      this.sure = null;
      this.showSure();
      this.views.forEach((view) => view.sync());
      const grown = this.views.filter(({ bed }) => bed.kind && bed.seen !== bed.step);
      grown.forEach((view, n) => this.showGrowth(view, 0.8 + n * 0.3, n));
      this.later(1 + grown.length * 0.3, () => this.tellNews());
      this.setGuest(garden.guest ? new GUEST_CLASSES[garden.guest](this) : null);
      this.closeNote();
      this.refresh();
      const useful = this.views.find(({ bed }) => garden.isRipe(bed)) ?? this.views.find(({ bed }) => garden.isThirsty(bed)) ?? this.views[0];
      this.startButton = this.bedButtons[useful.i];
    }

    leave() {
      this.owed.forEach(({ differences }) => differences.forEach(({ key, difference }) => this.stockBar.move(key, difference)));
      this.clearShows();
      this.closeNote();
      this.setCursor(false);
    }

    setGuest(guest) {
      this.guest = guest;
      this.gardener.keepsGateFree = guest instanceof HonestRabbit;
      this.guestButton.hidden = !guest;
      if (!guest) return;
      this.guestButton.setAttribute('aria-label', guest.title);
      const place = { snails: [44, 104], rabbit: [108, 66], bee: [92, 28] }[garden.guest] ?? [108, 78];
      this.put(this.guestButton, ...place);
    }

    // A line on the sign that stays for a moment, instead of the advice.
    say(text) {
      this.word = { text, until: this.time + 3.4 };
      this.refresh();
      this.later(3.5, () => this.refresh());
    }

    get advice() {
      const beds = garden.beds.filter((_, i) => !this.views[i].isBusy);
      const waiting = beds.filter((bed) => garden.isRipe(bed) && !bed.weed);
      const ripe = waiting.filter(({ kind }) => garden.fitsBasket(kind));
      if (ripe.length === 1) return `${KINDS[ripe[0].kind].title}: ripe! Tap it.`;
      if (ripe.length > 1) return `${ripe.length} plants are ripe! Tap them.`;
      if (beds.some(({ weed }) => weed)) return 'A weed drinks all the water. Pull it out!';
      if (beds.some((bed) => garden.isThirsty(bed))) return 'Thirsty! What you water yourself says thank you.';
      if (this.guest && garden.guest === 'snails') return 'Three snails want to race. Tap them!';
      if (this.guest && garden.guest === 'rabbit') return 'Somebody with long ears wants a word.';
      if (this.guest && garden.guest === 'bee') return 'A bee is lost. Show it the way to a flower!';
      if (this.emptyBeds.length > 0) return 'Tap an empty bed and plant something!';
      if (garden.clearingPrice && kingdom.canPay({ gold: garden.clearingPrice }) && garden.day % 2 === 0) return 'All is watered. Shall we clear a bed of nettles?';
      if (waiting.length > 0) return 'The basket is full. The ripe ones wait for you.';
      return pick(SAYINGS, garden.day);
    }

    // Everything on the page that depends on the beds.
    refresh() {
      const text = this.word && this.word.until > this.time ? this.word.text : this.advice;
      if (this.sign.textContent !== text) this.sign.textContent = text;
      this.views.forEach(({ i, bed }) => {
        this.bedButtons[i].setAttribute('aria-label', `Bed ${i + 1}: ${this.stateOf(bed)}`);
        const tag = this.priceTags[i];
        const price = bed.isWild ? garden.clearingPrice : null;
        tag.hidden = !price;
        if (price && tag.dataset.price !== String(price)) {
          tag.dataset.price = price;
          tag.innerHTML = `${iconPicture('gold')}<b>${price}</b>`;
        }
      });
      this.bookButton.querySelector('i').textContent = `${garden.found.length} of ${BOOK_ORDER.length}`;
      this.boxButton.querySelector('i').textContent = countOf(garden.box.length, 'kind');
    }

    stateOf(bed) {
      if (bed.isWild) return `full of nettles, ${garden.clearingPrice} gold to clear it`;
      if (bed.weed) return 'a weed grows here, pull it out';
      if (bed.sleeps) return 'sleeps until tomorrow';
      if (!bed.kind) return 'empty, plant something';
      const { title, days } = KINDS[bed.kind];
      if (garden.isRipe(bed)) return `${title}, ripe`;
      return `${title}, ${countOf(days - bed.step, 'day')} to go, ${garden.isThirsty(bed) ? 'thirsty' : 'watered'}`;
    }

    // ---- what the king does
    act(i, isPointer = false) {
      const view = this.views[i];
      const { bed } = view;
      if (view.isBusy || this.isNoteOpen) return;
      this.word = null;
      if (bed.isWild) this.clearNettles(view);
      else if (bed.weed) this.pullWeed(view);
      else if (bed.sleeps) this.disturb(view);
      else if (!bed.kind) this.openBox(i);
      else if (garden.isRipe(bed) && !garden.fitsBasket(bed.kind)) this.wait(view);
      else if (garden.isRipe(bed)) this.harvest(view);
      else if (garden.isThirsty(bed)) Object.assign(this.can, { bed: i, untilDrop: 0 });
      else this.pet(view);
      if (isPointer) this.isHeld = garden.isThirsty(bed);
      this.refresh();
    }

    // It is ripe, but there is no room for it tonight.
    wait(view) {
      this.say(`The basket is full. ${KINDS[view.bed.kind].title} can wait!`);
      sound.play('snuffle-ask', { volume: 0.16 });
    }

    disturb(view) {
      this.say(pick(ASLEEP, garden.day + view.i));
      sound.play('snuffle-ask', { volume: 0.16, tone: -7 });
      view.quiltFrom = this.time;
    }

    pet(view) {
      view.kick(0.7);
      view.gladUntil = this.time + 1.4;
      sound.play('bite', { volume: 0.2, tone: 3 + view.i });
      this.say(pick(ENOUGH, garden.day + view.i));
    }

    showSure() {
      this.priceTags.forEach((tag, i) => tag.classList.toggle('is-sure', i === this.sure));
    }

    // The first tap asks, the second one pays.
    clearNettles(view) {
      const price = { gold: garden.clearingPrice };
      const tag = this.priceTags[view.i];
      if (!kingdom.canPay(price)) {
        this.say(`Clearing this bed costs ${price.gold} gold. Come back later!`);
        sound.play('refuse', { volume: 0.25 });
        if (!wantsLessMotion.matches) tag.animate({ translate: ['0', '-12%', '9%', '-5%', '0'] }, 300);
        return;
      }
      if (this.sure !== view.i) {
        this.sure = view.i;
        this.say(`Clear the nettles for ${price.gold} gold? Tap once more!`);
        sound.play('row', { volume: 0.3, tone: 4 });
        view.nettlesFrom = this.time;
        this.showSure();
        this.later(3.5, () => { if (this.sure === view.i) { this.sure = null; this.showSure(); } });
        return;
      }
      this.sure = null;
      this.showSure();
      this.move({ gold: -price.gold }, { x: view.x, y: view.y - 12 });
      garden.clear(view.i);
      view.isBusy = true;
      view.nettlesLeft = 1;
      this.gardener.goTo({ x: view.x + (view.x < 100 ? 22 : -22), y: 84 });
      [0, 1, 2, 3].forEach((n) => {
        const at = 0.75 + n * 0.3;
        this.ring(at - 0.36, 'dig', { volume: 0.5, tone: n }); // the spade is heard before it lifts the earth
        this.later(at, () => {
          view.nettlesLeft = 1 - (n + 1) / 4;
          view.nettlesFrom = this.time;
          this.scatter(view.x - 13 + n * 9, view.y - 9, [P.leaf[1], P.leaf[1], P.leaf[1], P.leaf[2], P.leaf[3]], 13, 1.1);
          this.puff(view.x - 13 + n * 9, view.y - 2, P.dirt[4], 5);
        });
      });
      this.later(2.1, () => {
        view.sync();
        this.gardener.feel('happy');
        this.star(view.x, view.y - 10);
        this.say('A new bed! It smells of adventure.');
      });
      this.ring(2.1, 'pair', { volume: 0.4 });
    }

    pullWeed(view) {
      const from = { x: view.x + 11, y: view.y - 8 };
      const find = garden.pullWeed(view.i);
      const isFull = garden.heap === 0;
      const differences = this.stockBar.apply({ gold: (isFull ? goldFor(GOAT_PAYS) : 0) + (find?.gold ?? 0) });
      view.weed = 0;
      this.play(0.16, (time) => this.drawWeed(view, 1, 3 * smooth(time / 0.16)));
      this.ring(0.16, 'housepop', { volume: 0.55, tone: -3 });
      this.play(0.8, (time, share) => {
        const x = from.x + (24 - from.x) * share;
        const y = from.y + (84 - from.y) * share - 26 * arch(share);
        const turn = (Math.floor(share * 9) * 45) % 360;
        this.painter.stamp(once(`weedturn${turn}`, () => turned(24, (part) => { part.context.translate(3, 2); drawWeed(true)(part); }, turn)), x - 12, y - 12);
      }, { delay: 0.16, onEnd: () => {
        this.heapShown = isFull ? HEAP : garden.heap;
        this.scatter(24, 86, P.leaf, 5, 0.6);
      } });
      this.later(0.16, () => this.scatter(from.x, view.y - 1, P.dirt, 8, 0.8));
      this.ring(0.96, 'card', { volume: 0.4, tone: -2 });
      if (isFull) {
        this.later(1.6, () => { this.say('The barrow is full. A goat has bought everything!'); this.heapShown = 0; });
        this.ring(1.6, 'goat-happy', { volume: 0.35 });
      } else if (find?.gold) this.later(0.5, () => this.say('There were old coins under the weed!'));
      this.carryLater(differences, isFull ? { x: 30, y: 84 } : from, isFull ? 1.3 : 0.2);
      if (find?.kind) this.later(1.1, () => this.tellNews({ x: view.x, y: view.y - 6 }));
    }

    // ---- seeds go in
    plant(view, kind) {
      const price = garden.priceOf(kind);
      if (price > 0) this.move({ gold: -price }, { x: view.x, y: view.y - 20 });
      garden.plant(view.i, kind);
      Object.assign(view, { kind: '', isBusy: true, high: 1, lean: 0 });
      const packet = packetPicture(kind);
      const tipped = once(`tipped${kind}`, () => turned(22, (part) => { part.context.translate(3, 2); drawPacket(KINDS[kind].color)(part); }, 128));
      const top = view.y - 30;
      this.play(1.25, (time) => {
        const down = overshoot(shareOf(time, 0, 0.26));
        const away = smooth(shareOf(time, 1.05, 0.2));
        const shake = time > 0.4 && time < 0.95 ? 1.6 * Math.sin((time - 0.4) * 34) : 0;
        if (time < 0.34) this.painter.stamp(packet, view.x - 7, top - 22 + 22 * down - 7);
        else this.painter.stamp(tipped, view.x - 11 + shake * 0.4, top - 9 + shake - away * 26);
      });
      [0, 1, 2].forEach((n) => {
        const from = 0.48 + n * 0.16;
        const x = view.x - 5 + n * 4;
        this.play(0.22, (time, share) => this.painter.rect(x, top + 8 + (view.y - 3 - top - 8) * share * share, 2, 2, P[KINDS[kind].color][3]), { delay: from });
        this.ring(from + 0.22, 'bite', { volume: 0.22, tone: 6 + n * 3 });
        this.later(from + 0.22, () => this.scatter(x, view.y - 2, P.dirt, 3, 0.5));
      });
      this.ring(1.4, 'housepop', { volume: 0.45, tone: 5 });
      this.later(1.4, () => {
        view.sync();
        Object.assign(view, { high: 0.55, highSpeed: 7 });
        this.scatter(view.x, view.y - 2, [P.dirt[2], P.dirt[2], P.dirt[3], P.leaf[3], P.dirt[4]], 9, 0.8);
        this.refresh();
      });
      this.refresh();
    }

    // ---- water. The can hangs over the bed that wants some; as long as it is held, it follows the king.
    updateCan(delta) {
      const { can, time, pointer } = this;
      const under = this.isHeld && pointer ? this.bedAt(pointer.x, pointer.y) : null;
      if (under !== null && garden.isThirsty(garden.beds[under]) && !this.views[under].isBusy) can.bed = under;
      const view = can.bed === null ? null : this.views[can.bed];
      let [goalX, goalY, wantsTurn] = [CAN_HOME.x, CAN_HOME.y, false];
      if (view && garden.isThirsty(view.bed)) {
        const aim = under === view.i ? clamp(pointer.x - view.x, -9, 9) : 5 * Math.sin(time * 5);
        const spout = spoutAt(4);
        goalX = view.x + aim - spout.x;
        goalY = view.y - clamp(view.height + 6, 18, 36) - spout.y;
        wantsTurn = Math.abs(can.x - goalX) < 7 && Math.abs(can.y - goalY) < 8;
        can.restsUntil = time + 0.35;
      } else if (view && time < can.restsUntil) [goalX, goalY] = [can.x, can.y - 0.4];
      else if (this.isHeld && pointer && can.bed !== null) [goalX, goalY] = [pointer.x + 9, pointer.y - 12];
      else can.bed = null;
      const [force, calm] = CAN_PULL;
      for (let left = delta; left > 0; left -= 1 / 120) {
        const step = Math.min(left, 1 / 120);
        can.speedX += ((goalX - can.x) * force - can.speedX * calm) * step;
        can.speedY += ((goalY - can.y) * force - can.speedY * calm) * step;
        can.x += can.speedX * step;
        can.y += can.speedY * step;
      }
      can.turn = clamp(can.turn + (wantsTurn ? 24 : -20) * delta, 0, 4);
      if (view && wantsTurn && can.turn > 3.4) this.pourOver(view, delta);
    }

    pourOver(view, delta) {
      const { can } = this;
      can.untilDrop -= delta;
      while (can.untilDrop <= 0) {
        can.untilDrop += POUR.gap;
        const coming = this.drops.filter(({ i, isGulp }) => isGulp && i === view.i).length;
        const wet = view.bed.wet + coming;
        if (wet >= FULL) return;
        const spout = spoutAt(4);
        const isGulp = (can.drops += 1) % POUR.perGulp === 0;
        const drop = { x: can.x + spout.x + randomBetween(-2.6, 2.6), y: can.y + spout.y + 1, speed: POUR.start, ground: view.y - 2 + randomBetween(-4, 3), i: view.i, isGulp };
        this.drops.push(drop);
        if (!isGulp) continue;
        const height = drop.ground - drop.y;
        const seconds = (Math.sqrt(POUR.start ** 2 + 2 * POUR.fall * height) - POUR.start) / POUR.fall;
        this.ring(seconds, 'bite', { volume: 0.13, tone: 5 + wet * 1.3 });
      }
    }

    updateDrops(delta) {
      const landed = [];
      this.drops.forEach((drop) => {
        drop.speed += POUR.fall * delta;
        drop.y += drop.speed * delta;
        if (drop.y >= drop.ground) landed.push(drop);
      });
      if (landed.length === 0) return;
      this.drops = this.drops.filter((drop) => !landed.includes(drop));
      landed.forEach(({ x, ground, i, isGulp }) => {
        this.scatter(x, ground, [P.blue[3], P.blue[3], P.blue[3], P.blue[4], P.blue[4]], 1, 0.42);
        if (!isGulp) return;
        const isLast = garden.drink(i);
        this.views[i].highSpeed += 0.5;
        if (isLast) this.quenched(this.views[i]);
      });
    }

    // It has had enough: it stretches, it smiles, and when all of them do, there is a rainbow.
    quenched(view) {
      view.gladUntil = this.time + 4;
      view.kick(1.25);
      this.did('water', 1);
      this.star(view.x + 9, view.y - view.height - 2);
      [0, 4, 7].forEach((tone, n) => this.ring(0.05 + n * 0.07, 'heart', { volume: 0.4, tone: tone + (view.i % 3) * 2 }));
      if (!garden.beds.some((bed) => garden.isThirsty(bed))) {
        this.later(0.55, () => { this.rainbowFrom = this.time; this.gardener.feel('happy'); });
        this.ring(0.6, 'shimmer', { volume: 0.3 });
      }
      this.refresh();
    }

    // ---- the night has done something: the old plant ducks and the new one jumps up
    showGrowth(view, delay, n) {
      const { bed } = view;
      const [before, after] = [garden.stageOf(bed.kind, bed.seen), garden.stageOf(bed.kind, bed.step)];
      bed.seen = bed.step;
      if (wantsLessMotion.matches) return;
      Object.assign(view, { stage: before, isBusy: true });
      this.later(delay - 0.17, () => { view.wantedHigh = 0.66; });
      this.later(delay, () => {
        Object.assign(view, { stage: after, isBusy: false, wantedHigh: null, high: 0.6, highSpeed: 6.4 });
        this.scatter(view.x, view.y - view.height * 0.6, [P.leaf[2], P.leaf[2], P.leaf[2], P.leaf[3], P.leaf[4]], after === 3 ? 14 : 7, 0.9);
        if (after === 3) this.star(view.x + 10, view.y - view.height);
        this.refresh();
      });
      this.ring(delay, 'sprout', { volume: 0.55, tone: n * 2 });
      if (after === 3) this.ring(delay + 0.12, 'pair', { volume: 0.32, tone: n * 2 });
    }

    // A white star for a moment, like the ones at the counters.
    star(x, y) {
      this.play(SPARK_SECONDS, (time, share) => {
        const frame = Math.min(2, Math.floor(share * 3));
        const picture = once(`star${frame}`, () => drawSparkFrame(SPARK_FRAMES[frame]));
        this.painter.stamp(picture, x - picture.width / 2, y - picture.height / 2);
      });
    }

    // ---- the harvest. Most things jump out of the bed and turn; some have plans of their own.
    harvest(view) {
      const { gives, isNew, kind, thanks } = garden.harvest(view.i);
      const differences = this.stockBar.apply(gives);
      this.did('harvest', 1);
      Object.assign(view, { isBusy: true, wantedHigh: 0.7, wantedMood: undefined });
      const own = { pumpkin: 'driveAway', bean: 'bringGooseDown', balloon: 'flyAway', radish: 'runAway', cactus: 'hug' }[kind];
      const seconds = this[own ?? 'jumpOut'](view, kind, differences);
      this.later(seconds, () => {
        view.sync();
        view.quilt = 0;
        view.quiltFrom = this.time;
        this.refresh();
      });
      this.ring(seconds + 0.05, 'card', { volume: 0.35, tone: -5 });
      if (isNew) this.later(seconds - 0.3, () => this.call(this.bookButton));
      if (thanks > 0) this.later(0.3, () => this.say(`You watered it yourself, so it saved ${thanks} gold for you.`));
      if (garden.fresh.length > 0) this.later(seconds + 0.5, () => this.tellNews({ x: view.x, y: view.y - 8 }));
    }

    call(button) {
      button.classList.add('is-calling');
      if (!wantsLessMotion.matches) button.animate({ translate: ['0', '0 -14%', '0 3%', '0'] }, { duration: 420, easing: 'ease-out' });
    }

    nameOf(view, kind, seconds, up = 46) {
      this.later(seconds, () => this.showGain(clamp(view.x, 46, 126), Math.max(6, view.y - up), KINDS[kind].title, 'is-name'));
      this.ring(seconds, 'pair', { volume: 0.4, tone: 2 });
    }

    // The bed is empty from now on, only some leaves are still in the air.
    empty(view) {
      this.scatter(view.x, view.y - 8, [P.leaf[1], P.leaf[2], P.leaf[2], P.leaf[3], P.leaf[4]], 14, 1);
      this.scatter(view.x, view.y - 2, P.dirt, 6, 0.7);
      Object.assign(view, { kind: '', high: 1, highSpeed: 0, wantedHigh: null });
    }

    jumpOut(view, kind, differences, start = POP) {
      const pictures = thingTurns(kind);
      const [x, bottom] = [view.x, view.y - 12];
      this.later(start - 0.11, () => { view.wantedHigh = 1.3; });
      this.later(start, () => this.empty(view));
      this.ring(start, 'hop', { volume: 0.5, tone: 3 });
      this.play(1.62, (time) => {
        const still = wantsLessMotion.matches;
        const up = still ? THING_UP : THING_UP * (1 - (1 - shareOf(time, 0, 0.46)) ** 2) + (time > 0.46 ? 1.6 * Math.sin((time - 0.46) * 5) : 0);
        const turn = still ? 0 : 11 * (1 - (1 - shareOf(time, 0, 0.95)) ** 2); // half turns, it ends with its face to the king
        const wide = Math.abs(Math.cos(turn * (Math.PI / 11) * 4));
        const picture = pictures[wide > 0.86 ? 0 : wide > 0.4 ? 1 : 2];
        this.painter.stamp(picture, x - 10, bottom - up - 9);
      }, { delay: start, onEnd: () => {
        this.puff(x, bottom - THING_UP, P.plaster[4], 10, { spread: 26, size: 3 });
        this.star(x, bottom - THING_UP);
      } });
      this.nameOf(view, kind, start + 0.62, 27);
      this.carryLater(differences, { x, y: bottom - THING_UP }, start + 1.62 - FIRST_TOKEN);
      return start + 1.75;
    }

    // It has to be home before midnight.
    driveAway(view, kind, differences) {
      const isBack = view.i < 3;
      const road = isBack ? 86 : LAWN - 1;
      const carriagePicture = plantPicture('pumpkin', 3, { mood: 1 });
      view.wantedMood = 1;
      this.later(0.42, () => { this.empty(view); view.wantedMood = undefined; });
      this.ring(0.1, 'bell', { volume: 0.3, tone: 5 });
      this.ring(0.42, 'hop', { volume: 0.5, tone: -4 });
      this.ring(0.86, 'log1', { volume: 0.35 });
      this.ring(1.2, 'horse-happy', { volume: 0.3, tone: 3 });
      [1.3, 1.72, 2.14].forEach((at) => this.ring(at, 'roll', { volume: 0.3, tone: 2 }));
      this.play(2.7, (time) => {
        const jump = shareOf(time, 0, 0.44);
        const drive = shareOf(time, 0.8, 1.9);
        const x = view.x + 6 * jump + (VIEW.width + 30 - view.x) * drive ** 1.7;
        const y = view.y + (road - view.y) * smooth(jump) - 13 * arch(jump) - (drive > 0 ? 1.1 * Math.abs(Math.sin(time * 15)) : 0);
        drawShadow(this.painter, x, road, 15);
        this.painter.stamp(carriagePicture, x - FOOT.x, y - FOOT.y);
        if (drive > 0 && Math.floor(time * 60) % 7 === 0) this.puff(x - 16, road - 1, P.dirt[4], 1, { spread: 6, size: 3 });
      }, { delay: 0.42 });
      this.nameOf(view, kind, 0.75, 40);
      this.carryLater(differences, { x: view.x + 6, y: road - 14 }, 0.9);
      return 1.6;
    }

    // Three pulls, then the stalk slides into the earth, and with it comes the goose who has sat on top of it.
    bringGooseDown(view, kind, differences) {
      const stalk = plantPicture('bean', 3);
      const tall = heightOf('bean', 3);
      const goose = CAST.find(({ id }) => id === 'gregory-honk')?.look;
      const down = { from: 0.95, length: 0.85 };
      [0.1, 0.38, 0.66].forEach((at, n) => {
        this.ring(at, n % 2 ? 'log2' : 'log1', { volume: 0.4, tone: 2 - n * 2 });
        this.later(at, () => { view.leanSpeed = n % 2 ? -70 : 70; this.scatter(view.x, 4, P.leaf, 5, 0.6); });
      });
      this.ring(0.7, 'goose-ask', { volume: 0.22, tone: 2 });
      this.later(down.from, () => Object.assign(view, { kind: '', wantedHigh: null }));
      this.ring(down.from, 'whoosh', { volume: 0.4, tone: -6 });
      this.play(down.length, (time, share) => {
        const depth = (tall + 4) * share * share;
        this.painter.within(view.x - FOOT.x, -CEILING_HEIGHT, BOX.width, view.y - 1 + CEILING_HEIGHT, () => this.painter.stamp(stalk, view.x - FOOT.x, view.y - stalk.height + BOX.height - FOOT.y + depth));
        this.drawGoose(goose, view.x, view.y - tall + depth, true, time);
      }, { delay: down.from });
      const landing = down.from + down.length;
      const road = view.i < 3 ? 85 : LAWN;
      this.ring(landing, 'boot', { volume: 0.4 });
      this.ring(landing + 0.5, 'goose-happy', { volume: 0.4 });
      this.later(landing, () => { this.scatter(view.x, view.y - 3, [P.white[2], P.white[2], P.white[3], P.white[4], P.leaf[3]], 16, 1.1); this.puff(view.x, view.y - 3, P.dirt[4], 8); });
      this.play(5.2, (time) => {
        const hop = shareOf(time, 1.1, 0.36);
        const walk = Math.max(0, time - 1.6) * 21;
        const y = view.y - 3 + (road - view.y + 3) * hop - 7 * arch(hop);
        this.drawGoose(goose, view.x + 7 * hop + walk, y, time > 0.45 && time < 0.95, time, time > 1.6);
      }, { delay: landing });
      this.nameOf(view, kind, landing + 0.35, 48);
      this.carryLater(differences, { x: view.x, y: view.y - 18 }, landing + 0.6);
      return landing + 1.6;
    }

    drawGoose(look, x, y, isExcited, time, isWalking = false) {
      if (!look) return;
      const pose = { ...STANDING, mouthOpen: isExcited && Math.floor(time / 0.13) % 2 === 0, legs: isWalking ? walkingLegs((9999 - time * 21)) : 'stand' };
      const lift = isExcited ? Math.abs(Math.sin(time * 18)) * 1.6 : 0;
      stampPerson(this.painter, personSprite(look, pose, false, 1), x, y, { lift });
    }

    // The basket lets go of its leaves. The snail in it holds the map the wrong way round.
    flyAway(view, kind, differences) {
      const picture = plantPicture('balloon', 3, { mood: 1 });
      const cut = 9; // what is lower stays in the bed
      this.later(0.3, () => Object.assign(view, { kind: '', wantedHigh: null }));
      this.ring(0.3, 'launch', { volume: 0.35, tone: 3 });
      const up = (time) => 5 * shareOf(time, 0, 0.5) + 15 * Math.max(0, time - 0.4) ** 1.6;
      const side = (time) => 5 * Math.sin(time * 1.3) * shareOf(time, 0.3, 1);
      this.play(3.6, (time) => {
        const [x, y] = [view.x - FOOT.x, view.y - FOOT.y];
        this.painter.within(x - 8, -CEILING_HEIGHT, BOX.width + 16, view.y - cut - up(time) + CEILING_HEIGHT, () => this.painter.stamp(picture, x + side(time), y - up(time)));
        if (time < 1.2) this.painter.within(x, view.y - cut, BOX.width, cut + 7, () => this.painter.stamp(picture, x, y));
      }, { delay: 0.3 });
      this.later(1.5, () => this.scatter(view.x, view.y - 4, P.leaf, 12, 0.9));
      this.nameOf(view, kind, 0.7, 14);
      this.carryLater(differences, { x: view.x, y: view.y - 30 }, 0.9);
      return 1.7;
    }

    // It is late, it has always been late.
    runAway(view, kind, differences) {
      const picture = thingPicture('radish');
      const road = view.i < 3 ? 85 : LAWN;
      this.later(0.13, () => { view.wantedHigh = 1.3; });
      this.later(POP, () => this.empty(view));
      this.ring(POP, 'hop', { volume: 0.5, tone: 6 });
      this.ring(POP + 0.42, 'mouse-ask', { volume: 0.35, tone: 3 });
      for (let n = 0; n < 9; n += 1) this.ring(1.24 + n * 0.17, 'hop', { volume: 0.14, tone: 9 + (n % 2) * 2 });
      this.play(2.8, (time) => {
        const jump = shareOf(time, 0, 0.4);
        const run = Math.max(0, time - 0.95);
        const x = view.x + 8 * jump + 26 * run + 24 * run * run;
        const look = time > 0.45 && time < 0.95 ? Math.sin(time * 30) * 0.5 : 0; // it wants to go already
        const y = view.y - 4 + (road - view.y + 4) * smooth(jump) - 16 * arch(jump) - (run > 0 ? 4 * Math.abs(Math.sin(run * Math.PI / 0.17)) : 0);
        drawShadow(this.painter, x, road, 6);
        this.painter.stamp(picture, x - 10 + look, y - 17);
        if (run > 0 && Math.floor(time * 60) % 6 === 0) this.puff(x - 6, road - 1, P.dirt[4], 1, { spread: 5, size: 2 });
      }, { delay: POP });
      this.nameOf(view, kind, POP + 0.5, 40);
      this.carryLater(differences, { x: view.x + 8, y: road - 12 }, 0.75);
      return 1.6;
    }

    // Somebody has to go first.
    hug(view, kind, differences) {
      view.wantedMood = 1;
      view.wantedHigh = 1.06;
      this.later(0.4, () => { view.wantedMood = 2; view.kick(0.8); });
      this.ring(0.4, 'spirit-happy', { volume: 0.3, tone: 4 });
      [0.5, 0.78, 1.06].forEach((at, n) => {
        this.ring(at, 'heart', { volume: 0.4, tone: n * 4 });
        this.play(0.9, (time, share) => {
          const picture = once('heartPicture', () => outlinedThing(9, 8, (part) => part.map(['.hH.hh.', 'hHhhhhd', 'hhhhhhd', '.hhhhd.', '..hhd..', '...d...'], { h: P.rose[3], H: '#ffffff', d: P.rose[2] }, 1, 1)));
          this.painter.stamp(picture, view.x - 4 + (n - 1) * 11 + 1.6 * Math.sin(time * 6 + n), view.y - 26 - 20 * slowDown(share));
        }, { delay: at });
      });
      this.later(1.5, () => { view.wantedMood = undefined; });
      return this.jumpOut(view, kind, differences, 1.7);
    }

    // ---- news of the garden, one after the other: new seeds, then neighbours who have met
    tellNews(from = { x: 178, y: 60 }) {
      if (this.isTelling) return;
      const [kind] = garden.fresh;
      if (kind) {
        garden.fresh.shift();
        this.isTelling = true;
        this.showPacket(kind, from);
        this.later(2, () => { this.isTelling = false; this.tellNews(from); });
        return;
      }
      const meeting = garden.nextMeeting();
      if (!meeting || meeting.beds.some((i) => this.views[i].isBusy)) return;
      if (!meeting.child && this.hasTalked) return; // one talk about the weather is enough for one visit
      this.hasTalked = true;
      this.isTelling = true;
      const seconds = this.showMeeting(meeting);
      this.later(seconds, () => { this.isTelling = false; this.tellNews({ x: 87, y: 40 }); });
    }

    // Where something of the page is, in room squares.
    roomPlaceOf(element) {
      const { x, y } = this.goods.placeOf(element);
      return { x, y: y - CEILING_HEIGHT };
    }

    showPacket(kind, from) {
      const picture = packetPicture(kind);
      const isPhone = isPhoneUpright.matches;
      const start = { x: clamp(from.x, isPhone ? 40 : 30, isPhone ? 132 : 178), y: from.y };
      const top = Math.max(24, start.y - 26);
      const box = this.roomPlaceOf(this.boxButton);
      this.newInBox.add(kind);
      this.ring(0.05, 'shimmer', { volume: 0.26, tone: 2 });
      this.later(0.3, () => this.showGain(clamp(start.x, 54, isPhone ? 118 : 150), top + 14, `New seeds: ${KINDS[kind].title}`, 'is-name'));
      this.play(1.75, (time) => {
        const up = overshoot(shareOf(time, 0, 0.4));
        const away = shareOf(time, 1.2, 0.55) ** 1.6;
        const y = start.y + (top - start.y) * up;
        const x = start.x + (box.x - start.x) * away;
        const float = time > 0.4 && time < 1.2 ? Math.sin((time - 0.4) * 6) : 0;
        this.painter.stamp(picture, x - 7, y + (box.y - y) * away - 14 * arch(away) - 9 + float);
      }, { onEnd: () => { this.call(this.boxButton); this.refresh(); } });
      this.ring(1.75, 'card', { volume: 0.4, tone: 3 });
      [0.42, 0.7, 0.98].forEach((at, n) => this.later(at, () => this.star(start.x + [9, -10, 5][n], top + [-6, 2, 8][n])));
    }

    // Two ripe neighbours lean over to each other and a bee flies between them. Sometimes something comes of it.
    showMeeting(meeting) {
      const [one, other] = meeting.beds.map((i) => this.views[i]);
      const spot = (view) => ({ x: view.x, y: view.y - Math.min(view.height, 40) });
      const [from, to] = [spot(one), spot(other)];
      const middle = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 8 };
      const side = Math.sign(other.x - one.x);
      const { child } = meeting;
      garden.meet(meeting);
      const length = child ? 2.6 : 1.7;
      this.later(0.1, () => { one.leanSpeed += 60 * side; other.leanSpeed -= 60 * side; });
      this.ring(0.15, 'bee-ask', { volume: 0.3 });
      this.play(length, (time, share) => {
        const trips = child ? 3 : 1;
        const trip = Math.min(trips - 0.001, share * trips);
        const isBack = Math.floor(trip) % 2 === 1;
        const way = smooth(trip % 1);
        const [a, b] = isBack ? [to, from] : [from, to];
        const wing = Math.floor(time * 18) % 2;
        this.painter.stamp(once(`bee${wing}false`, () => outlinedThing(12, 18, drawBee(wing, false))), a.x + (b.x - a.x) * way - 6, a.y + (b.y - a.y) * way - 12 * arch(way) - 7);
      });
      if (!child) {
        this.later(length, () => this.say(pick(JUST_TALK, garden.tried.length)));
        this.ring(length, 'row', { volume: 0.25, tone: -5 });
        return length + 1.2;
      }
      [0.9, 1.7, 2.5].forEach((at, n) => this.later(at, () => { this.star((n % 2 ? from : to).x, (n % 2 ? from : to).y); this.puff(middle.x, middle.y + 6, P.gold[4], 4, { size: 2 }); }));
      this.later(length, () => {
        this.scatter(middle.x, middle.y, [P.gold[2], P.gold[2], P.gold[3], P.rose[3], P.leaf[4]], 24, 1.3);
        [one, other].forEach((view) => view.kick(1));
        this.gardener.feel('happy');
        garden.fresh = garden.fresh.filter((kind) => kind !== child);
        this.showPacket(child, middle);
        this.say('Nobody has ever seen these seeds before!');
      });
      this.ring(length, 'upgrade', { volume: 0.45 });
      return length + 2;
    }

    // ---- those who live here
    knock() {
      const { mole, time } = this;
      if (time < mole.until + 0.4) return;
      Object.assign(mole, { from: time, until: time + 2.2 });
      sound.play('housepop', { volume: 0.35, tone: -5 });
      const top = { x: MOLE_HILL.x, y: MOLE_HILL.y - 14 };
      this.scatter(top.x, MOLE_HILL.y - 5, P.dirt, 6, 0.6);
      if (!garden.moleHasFind) {
        mole.says += 1;
        this.ring(0.25, 'mouse-ask', { volume: 0.3, tone: -6 });
        this.say(`The mole says: ${pick(MOLE_SAYS, garden.day + mole.says)}`);
        return;
      }
      const { kind, gold } = garden.find();
      this.ring(0.25, 'mouse-happy', { volume: 0.35, tone: -6 });
      if (kind) this.later(0.5, () => this.tellNews(top));
      else this.move({ gold }, top);
      this.say(kind ? 'The mole has found something for you!' : 'The mole has found some coins. It cannot eat them.');
    }

    greetScarecrow() {
      const { scarecrow } = this;
      scarecrow.speed += 34;
      scarecrow.says += 1;
      scarecrow.ravenUntil = this.time + 1.1;
      this.ring(0.12, 'raven-happy', { volume: 0.35 });
      this.say(pick(SCARECROW_SAYS, scarecrow.says));
    }

    rollUp() {
      if (this.time < this.hedgehog.ballUntil) return;
      this.hedgehog.ballUntil = this.time + 3;
      sound.play('snuffle-ask', { volume: 0.3, tone: 2 });
      this.say('A ball with a nose. Nobody is at home.');
    }

    updateHedgehog(delta) {
      const { hedgehog } = this;
      if (!this.hasHedgehog || this.time < hedgehog.ballUntil || wantsLessMotion.matches) return;
      hedgehog.rests -= delta;
      if (hedgehog.rests > 0) return;
      hedgehog.x += hedgehog.side * 7 * delta;
      if (hedgehog.x > 134 || hedgehog.x < 34) { hedgehog.side *= -1; hedgehog.rests = 1.5; }
      if (noiseAt(Math.floor(this.time * 0.7), 3) > 0.92) hedgehog.rests = 1.6;
    }

    get hasHedgehog() {
      return isLate() && !(this.guest instanceof SnailRace);
    }

    // ---- mouse, finger and keyboard
    bedAt(x, y) {
      const column = BED_X.findIndex((middle) => Math.abs(x - middle) <= 20);
      if (column < 0 || y > 106) return null;
      const front = this.views[column + 3];
      if (y > front.y - Math.max(20, Math.min(34, front.height)) && y < 107) return column + 3;
      return y > 26 && y < 72 ? column : null;
    }

    // What is under a place, as the thing that a tap does there.
    thingAt(x, y) {
      if (this.guest?.isAt(x, y)) return () => this.guest.act();
      if (this.hasHedgehog && Math.abs(x - this.hedgehog.x) < 12 && y > 98) return () => this.rollUp();
      if (Math.abs(x - MOLE_HILL.x) < 8 && y > 97) return () => this.knock();
      if (Math.abs(x - SCARECROW.x) < 7 && y > 6 && y < 66) return () => this.greetScarecrow();
      const i = this.bedAt(x, y);
      return i === null ? null : () => this.act(i, true);
    }

    point(x, y) {
      this.pointer = { x, y, movedAt: this.time };
      this.setCursor(!this.isNoteOpen && this.thingAt(x, y) !== null);
    }

    setCursor(isHand) {
      if (this.isHand === isHand) return;
      this.isHand = isHand;
      kingdom.places.canvas.style.cursor = isHand ? 'pointer' : '';
    }

    tap(x, y) {
      this.pointer = { x, y, movedAt: this.time };
      if (this.isNoteOpen) {
        const box = this.note.getBoundingClientRect();
        const place = this.roomPlaceOf(this.note);
        const square = this.goods.root.getBoundingClientRect().width / VIEW.width;
        if (Math.abs(x - place.x) > box.width / square / 2 || Math.abs(y - place.y) > box.height / square / 2) this.closeNote();
        this.refresh();
        return;
      }
      this.thingAt(x, y)?.();
    }

    // The arrows walk from bed to bed.
    hold(key, isDown) {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[key];
      if (!step || !isDown || this.isNoteOpen) return;
      const now = this.bedButtons.indexOf(document.activeElement);
      const next = now < 0 ? 0 : now + step;
      if (next < 0 || next > 5 || (Math.abs(step) === 1 && now >= 0 && Math.floor(next / 3) !== Math.floor(now / 3))) return;
      this.bedButtons[next].focus({ focusVisible: true });
    }

    press() {
      if (!this.isNoteOpen && document.activeElement === document.body) this.bedButtons[0].focus({ focusVisible: true });
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.updatePlans();
      this.views.forEach((view) => view.update(delta, this.time, this.pointer));
      this.gardener.update(delta);
      this.updateCan(delta);
      this.updateDrops(delta);
      this.updateHedgehog(delta);
      this.guest?.update(delta);
      const { scarecrow } = this;
      scarecrow.speed += (-scarecrow.tilt * 150 - scarecrow.speed * 5) * delta;
      scarecrow.tilt += scarecrow.speed * delta;
    }

    drawBeds(isWinter) {
      const layer = new PixelLayer(VIEW.width, VIEW.height);
      const bed = outlinedThing(36, 19, (part) => {
        drawBed(part);
        if (isWinter) [[2, 2, 32], [1, 11, 4], [31, 11, 4], [5, 13, 26]].forEach(([x, y, width]) => part.rect(x, y, width, 1, P.white[4]));
      });
      this.views.forEach(({ x, y }) => {
        layer.rect(x - 16, y + 6, 34, 2, 'rgba(30, 12, 48, .25)');
        layer.stamp(bed, x - 18, y - 12);
      });
      return layer;
    }

    drawBedOf(view) {
      const { painter, time } = this;
      const { bed, x, y } = view;
      const isWild = bed.isWild || view.nettlesLeft < 1;
      if (!bed.isWild) painter.stamp(soilPicture(view.isBusy && !view.kind ? 0 : bed.wet), x - 14, y - 8);
      if (isWild) this.drawNettles(view);
      if (view.kind) {
        view.drawPlant(painter, time);
        painter.stamp(moundPicture(bed.wet > FULL / 2), x - 10, y - 1);
      }
      if (bed.sleeps && !view.isBusy) this.drawQuilt(view);
      if (view.weed) this.drawWeed(view, view.weed);
      if (view.kind && view.stage === 3 && !view.isBusy) this.drawTwinkle(view);
      if (view.kind && !view.isBusy && garden.isThirsty(bed) && this.can.bed !== view.i) {
        const bob = wantsLessMotion.matches ? 0 : 1.2 * Math.sin(time * 3 + view.i);
        painter.stamp(once('drop', () => outlinedThing(7, 9, drawDrop)), x - 3, y - Math.min(view.height * view.high, 38) - 12 + bob);
      }
    }

    // Two small stars go over whatever is ripe.
    drawTwinkle({ x, y, i, height }) {
      if (wantsLessMotion.matches) return;
      const turn = this.time * 0.55 + i * 0.37;
      const [round, share] = [Math.floor(turn), turn % 1];
      if (share > 0.22) return;
      const picture = once(`star${share > 0.07 && share < 0.15 ? 0 : 'Small'}`, () => (share > 0.07 && share < 0.15 ? drawSparkFrame(SPARK_FRAMES[0]) : drawSparkFrame(['...', '.w.', '...'])));
      const tall = Math.min(height, 40);
      this.painter.stamp(picture, x - 12 + noiseAt(round, i) * 24 - picture.width / 2, y - 6 - noiseAt(round, i, 2) * (tall - 8) - picture.height / 2);
    }

    drawNettles(view) {
      const { painter, time } = this;
      const since = time - (view.nettlesFrom ?? -9);
      const shake = since < 0.4 ? 1.6 * Math.sin(since * 42) * (1 - since / 0.4) : 0;
      const wind = wantsLessMotion.matches ? 0 : Math.round(0.8 * Math.sin(time * 0.9 + view.i * 2));
      const picture = once(`nettles${wind}`, () => turnedNettles(wind));
      const left = view.nettlesLeft;
      painter.within(view.x + 21 - 42 * left, -CEILING_HEIGHT, 42 * left + 2, view.y + 8 + CEILING_HEIGHT, () => painter.stamp(picture, view.x - 21 + shake, view.y - 27));
    }

    drawQuilt(view) {
      const { painter, time } = this;
      const share = view.quiltFrom && !view.quilt ? smooth(shareOf(time, view.quiltFrom, 0.5)) : 1;
      if (share === 1) view.quilt = 1;
      const nudge = view.quilt && view.quiltFrom && time - view.quiltFrom < 0.4 && time - view.quiltFrom >= 0 ? Math.sin((time - view.quiltFrom) * 40) * 0.6 : 0;
      const breath = wantsLessMotion.matches ? 0 : 0.35 + 0.35 * Math.sin(time * 1.6 + view.i);
      const picture = once('quilt', () => outlinedThing(36, 15, drawQuilt));
      const [left, top] = [view.x - 18, view.y - 12 - breath];
      painter.within(left, top - 3, 12 + 24 * share, 20, () => painter.stamp(picture, left + nudge, top));
      if (view.quilt) this.drawZeds(view.x - 8, view.y - 12, view.i);
    }

    drawZeds(x, y, turn) {
      const picture = once('zed', () => outlinedThing(7, 7, (part) => { part.rect(1, 1, 5, 5, OUTLINE); part.map(ZED, { z: '#ffffff' }, 1, 1); })); // dark all round, or it looks like an hourglass
      if (wantsLessMotion.matches) { this.painter.stamp(picture, x, y - 8); return; }
      [0, 0.5].forEach((shift) => {
        const share = (this.time * 0.36 + turn * 0.23 + shift) % 1;
        if (share < 0.86) this.painter.stamp(picture, x + 1.6 * Math.sin(share * 7) + share * 9, y - 4 - share * 19);
      });
    }

    drawWeed(view, up, pull = 0) {
      const sway = wantsLessMotion.matches || pull ? 0 : 0.5 * Math.sin(this.time * 2.2 + view.i);
      this.painter.stamp(once(`weed${pull > 0}`, () => outlinedThing(19, 20, drawWeed(pull > 0))), view.x + 2 + sway, view.y - 13 - pull);
    }

    drawScarecrow() {
      const { painter, time, scarecrow } = this;
      const tilt = wantsLessMotion.matches ? 0 : scarecrow.tilt + 0.35 * Math.sin(time * 0.9);
      const { x, y } = SCARECROW;
      painter.stamp(once('scarecrowBody', () => outlinedThing(41, 45, drawScarecrowBody)), x - 20, y - 43);
      painter.stamp(once('scarecrowHead', () => outlinedThing(21, 26, drawScarecrowHead)), x - 10 + tilt, y - 53 + Math.abs(tilt) * 0.3);
      if (this.season === 'winter') return;
      const isUp = time < scarecrow.ravenUntil;
      const flap = isUp ? 7 * arch(shareOf(time, scarecrow.ravenUntil - 1.1, 1.1)) : 0;
      const isFlying = isUp && Math.floor(time * 14) % 2 === 0;
      painter.stamp(once(`raven${isFlying}`, () => mirrored(outlinedThing(16, 14, drawRaven(isFlying)))), x - 26, y - 41 - flap);
    }

    drawMole() {
      const { painter, time, mole } = this;
      const { x, y } = MOLE_HILL;
      const peek = wantsLessMotion.matches ? 0 : time % 17 > 14.6 ? arch(shareOf(time % 17, 14.6, 2.4)) ** 0.4 * 6 : 0; // only the nose and the eyes
      const up = Math.max(peek, 12 * Math.min(overshoot(shareOf(time, mole.from, 0.26)), 1 - smooth(shareOf(time, mole.until - 0.2, 0.2))));
      if (up > 0.3) {
        const isBlinking = time % 2.9 < 0.13;
        painter.within(x - 10, y - 30, 20, 26, () => painter.stamp(once(`mole${isBlinking}`, () => outlinedThing(17, 17, drawMole(isBlinking))), x - 8, y - 5 - up));
      }
      painter.stamp(once('hill', () => outlinedThing(22, 11, drawHill)), x - 11, y - 8);
      if (garden.moleHasFind && up < 0.3) this.drawTwinkle({ x, y: y - 2, i: 7, height: 10 });
    }

    drawHedgehog() {
      if (!this.hasHedgehog) return;
      const { painter, time, hedgehog } = this;
      const y = LAWN;
      if (time < hedgehog.ballUntil) {
        const since = time - hedgehog.ballUntil + 3;
        painter.stamp(once('ball', () => outlinedThing(18, 18, drawHedgehogBall)), hedgehog.x - 9 + (since < 0.5 ? Math.sin(since * 30) * 0.8 : 0), y - 16);
        return;
      }
      const look = CAST.find(({ id }) => id === 'prickle')?.look;
      if (!look) return;
      const isWalking = hedgehog.rests <= 0 && !wantsLessMotion.matches;
      const pose = { ...STANDING, legs: isWalking ? walkingLegs(999 - time * 7) : 'stand', eyesClosed: time % 5 < 0.13 };
      drawShadow(painter, hedgehog.x, y, 9);
      stampPerson(painter, personSprite(look, pose, hedgehog.side < 0, 1), hedgehog.x, y);
    }

    // Blossoms, leaves or snow. Their ways are only a matter of the time, so nothing has to be remembered.
    drawSeasonAir() {
      if (wantsLessMotion.matches) return;
      const air = { spring: [9, 7, [P.rose[4], P.rose[3]]], summer: [0], autumn: [10, 10, [P.orange[3], P.red[3], P.gold[2]]], winter: [22, 8, ['#ffffff']] }[this.season];
      const [count, speed, colors] = air;
      for (let i = 0; i < count; i += 1) {
        const way = this.time * speed * (0.7 + noiseAt(i, 1) * 0.6) + noiseAt(i, 2) * 122;
        const y = (way % 122) - CEILING_HEIGHT;
        const x = (noiseAt(i, 3, Math.floor(way / 122)) * 230 + 5 * Math.sin(this.time * 1.2 + i) - y * 0.16 + 208) % 208;
        this.painter.rect(x, y, this.season === 'winter' && i % 3 ? 1 : 2, this.season === 'autumn' ? 1 + (Math.floor(this.time * 3 + i) % 2) : this.season === 'winter' && i % 3 === 0 ? 2 : 1, colors[i % colors.length]);
      }
    }

    drawButterflies() {
      const count = { spring: 2, summer: 3, autumn: 1, winter: 0 }[this.season];
      if (wantsLessMotion.matches || isLate()) return;
      const { time, painter } = this;
      for (let i = 0; i < count; i += 1) {
        const x = [70, 112, 40][i] + 26 * Math.sin(time * 0.31 + i * 2.1) + 8 * Math.sin(time * 1.3 + i);
        const y = [38, 50, 92][i] + 11 * Math.sin(time * 0.47 + i) + 3 * Math.sin(time * 3.1 + i * 2);
        const wing = Math.floor(time * 9 + i * 0.6) % 2;
        painter.stamp(once(`butterfly${wing}${i}`, () => butterflyPicture(wing, ['gold', 'purple', 'orange'][i])), x, y);
      }
    }

    drawRainbow() {
      if (this.rainbowFrom === null) return;
      const since = this.time - this.rainbowFrom;
      if (since > 4) { this.rainbowFrom = null; return; }
      const [x, y] = [27, 2];
      const width = 120 * (wantsLessMotion.matches ? 1 : smooth(shareOf(since, 0, 0.8)));
      this.painter.within(x, y, width, 48, () => this.painter.faded(0.62 * (1 - shareOf(since, 3, 1)), () => this.painter.stamp(rainbowPicture(), x, y)));
    }

    draw() {
      const { painter, views, can, time } = this;
      const levels = { bread: 1 };
      painter.stamp(this.scenes[this.season], 0, -CEILING_HEIGHT);
      if (isLate()) { painter.rect(167, 39, 4, 3, P.gold[3]); painter.rect(172, 39, 4, 3, P.gold[3]); }
      this.drawRainbow();
      this.drawScarecrow();
      painter.stamp(this.beds);
      views.slice(0, 3).forEach((view) => this.drawBedOf(view));
      const guest = this.guest;
      if (guest instanceof HonestRabbit) guest.draw(painter);
      this.gardener.draw(painter, levels);
      if (can.bed === null && Math.hypot(can.x - CAN_HOME.x, can.y - CAN_HOME.y) < 12) this.drawCan();
      views.slice(3).forEach((view) => this.drawBedOf(view));
      painter.stamp(once(`barrow${this.heapShown}`, () => outlinedThing(39, 24, drawBarrow(this.heapShown))), BARROW.x, BARROW.y);
      this.drawMole();
      this.drawHedgehog();
      if (guest instanceof SnailRace) guest.draw(painter);
      this.drawButterflies();
      if (!(can.bed === null && Math.hypot(can.x - CAN_HOME.x, can.y - CAN_HOME.y) < 12)) this.drawCan();
      this.drops.forEach(({ x, y, isGulp }) => painter.rect(x, y, 1, isGulp ? 3 : 2, isGulp ? P.blue[3] : P.blue[4]));
      this.shows.forEach(({ from, length, draw }) => { if (time >= from) draw(time - from, clamp((time - from) / length, 0, 1)); });
      if (guest instanceof LostBee) guest.draw(painter);
      this.drawSparks();
      this.drawSeasonAir();
      if (isLate()) painter.rect(0, -CEILING_HEIGHT, VIEW.width, PLACE_HEIGHT, 'rgba(232, 128, 64, .13)');
    }

    drawCan() {
      const { can } = this;
      this.painter.stamp(canPicture(Math.round(can.turn)), can.x - 14, can.y - 14);
    }
  }
  ROOMS.garden = GardenPlace;
}
