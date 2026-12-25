// The town as it looks from the tower: every building in four states, from the ruin (level 0) to the finest one (level 3).
// Everything is drawn with the brushes of the map, on a picture of its own, see place.js. A building stands on the middle
// of its foot, at (0, 0) of its own paper, so everything above it has a negative y.
const TOWN_SIZE = { width: 320, height: 180 }; // squares of the picture
const TOWN_PAPER = { width: 76, height: 70, x: 38, y: 62 }; // the paper for one building; (x, y) is the middle of its foot
const TOWN_DRAWINGS = {}; // id -> draw(part, level)

{
  const { stone, warm, wood, plaster, dirt, grass, leaf, red, blue, gold, orange, roof, brown, white } = PALETTE;
  const NIGHT = brown[0]; // what is dark inside
  const STRAW = [gold[0], '#9c6a2a', '#c8963c', '#e6bd5c', '#f7df8e'];

  // ---- the brushes. "part" is a layer that gets its outline later.
  function drawFront(part, left, top, width, height, ramp = plaster) {
    const shade = Math.max(2, Math.round(width / 4));
    part.rect(left, top, width, height, ramp[4]);
    part.rect(left + width - shade, top, shade, height, ramp[3]);
    part.rect(left, top + height - 2, width, 2, stone[3]);
    part.rect(left, top + height - 2, width - shade, 1, stone[4]);
  }

  function drawStoneFront(part, left, top, width, height, seed = 1) {
    const shade = Math.max(2, Math.round(width / 4));
    part.rect(left, top, width, height, stone[4]);
    part.rect(left + width - shade, top, shade, height, stone[3]);
    for (let i = 0; i < (width * height) / 26; i += 1) {
      const x = left + Math.floor(noiseAt(i, 1, seed) * (width - 3));
      const y = top + 1 + Math.floor(noiseAt(i, 2, seed) * (height - 2));
      part.rect(x, y, 3, 1, x > left + width - shade - 2 ? stone[2] : stone[3]);
    }
  }

  function drawBoards(part, left, top, width, height, ramp = wood) {
    part.rect(left, top, width, height, ramp[3]);
    for (let x = 2; x < width; x += 3) part.rect(left + x, top, 1, height, ramp[2]);
    part.rect(left + width - Math.max(2, Math.round(width / 4)), top, 1, height, ramp[1]);
    part.rect(left, top, width, 1, ramp[2]);
  }

  // A roof that is seen from its long side. "inset" is how much shorter its ridge is on each side.
  function drawRoof(part, left, top, width, height, inset, ramp) {
    part.shape([[left, top + height], [left + inset, top], [left + width - inset, top], [left + width, top + height]], ramp, 0.06);
    for (let row = 1; row < height - 1; row += 3) {
      const slope = inset * (1 - row / height);
      for (let x = left + slope + 2 + (row % 2) * 3; x < left + width - slope - 4; x += 6) part.rect(x, top + row, 3, 1, ramp[1]);
    }
    part.rect(left, top + height - 1, width, 1, ramp[1]);
  }

  // The front of a house under its gable, with timber in it when "beams" is a ramp.
  function drawGable(part, middle, foot, half, height, wall, ramp, beams = wood) {
    part.shape([[middle - half, foot], [middle, foot - height], [middle + half, foot]], [wall[3], wall[4], wall[4]], 0.2);
    for (let row = 0; row <= height; row += 1) { // the edges of the roof
      const side = Math.round((half + 2) * (row / height));
      const y = foot - height + row - 2;
      part.rect(middle - side - 1, y, 3, 2, ramp[3]);
      part.rect(middle + side - 1, y, 3, 2, ramp[2]);
    }
    part.rect(middle - 1, foot - height - 2, 3, 2, ramp[4]);
    if (beams) part.rect(middle - half + 2, foot - 1, half * 2 - 3, 1, beams[2]);
  }

  function drawPane(part, left, top, width = 3, height = 3, frame = wood[2]) {
    part.rect(left - 1, top - 1, width + 2, height + 2, frame);
    part.rect(left, top, width, height, gold[4]);
    part.rect(left, top + height - 1, width, 1, gold[3]);
  }

  function drawDoor(part, middle, foot, width = 4, height = 7) {
    const left = middle - Math.floor(width / 2);
    part.rect(left - 1, foot - height, width + 2, height, wood[1]);
    part.rect(left, foot - height - 1, width, 1, wood[1]);
    part.rect(left, foot - height + 1, width, height - 1, wood[2]);
    part.rect(left + width - 1, foot - Math.floor(height / 2), 1, 1, gold[4]);
  }

  function drawChimney(part, left, top, height, width = 4) {
    part.rect(left, top, width, height, stone[2]);
    part.rect(left, top, Math.floor(width / 2), height, stone[3]);
    part.rect(left - 1, top - 1, width + 2, 2, stone[4]);
  }

  function drawTuft(part, x, y) {
    part.rect(x, y - 2, 1, 2, leaf[2]);
    part.rect(x + 1, y - 3, 1, 3, leaf[3]);
    part.rect(x + 2, y - 2, 1, 2, leaf[2]);
  }

  function drawIvy(part, left, top, height, seed) {
    for (let i = 0; i < height; i += 1) {
      const x = left + Math.round(1.4 * Math.sin(i * 0.9 + seed));
      part.rect(x, top + i, 1 + (noiseAt(i, seed) > 0.5), 1, leaf[noiseAt(i, seed, 2) > 0.45 ? 2 : 3]);
    }
  }

  function drawTownBarrel(part, left, foot) {
    part.rect(left, foot - 6, 5, 6, wood[3]);
    part.rect(left + 3, foot - 6, 2, 6, wood[2]);
    part.rect(left, foot - 5, 5, 1, stone[2]);
    part.rect(left, foot - 2, 5, 1, stone[2]);
  }

  function drawTownCrate(part, left, foot, filling = null) {
    part.rect(left, foot - 5, 6, 5, wood[3]);
    part.rect(left, foot - 3, 6, 1, wood[2]);
    part.rect(left, foot - 5, 1, 5, wood[2]);
    if (filling) [0, 2, 4].forEach((x) => part.rect(left + x, foot - 6 - (x === 2), 2, 2, filling));
  }

  function drawLogs(part, left, foot, rows = 3) { // the ends of the logs, in a heap
    for (let row = 0; row < rows; row += 1) {
      for (let i = 0; i < rows - row; i += 1) {
        const x = left + i * 4 + row * 2;
        const y = foot - 4 - row * 3;
        part.rect(x, y, 4, 4, wood[2]);
        part.rect(x + 1, y + 1, 2, 2, wood[4]);
      }
    }
  }

  function drawTownPlanks(part, left, foot, rows = 3, width = 12) {
    for (let row = 0; row < rows; row += 1) {
      part.rect(left + (row % 2), foot - 2 - row * 2, width, 2, wood[4]);
      part.rect(left + (row % 2), foot - 1 - row * 2, width, 1, wood[3]);
    }
  }

  function drawBlock(part, left, foot, width = 6, height = 5) {
    part.rect(left, foot - height, width, height, stone[3]);
    part.rect(left, foot - height, width, 2, stone[4]);
    part.rect(left + width - 1, foot - height + 2, 1, height - 2, stone[2]);
  }

  function drawFence(part, left, foot, width, isBroken = false) {
    for (let x = 0; x <= width; x += 5) if (!isBroken || (x / 5) % 3 !== 1) part.rect(left + x, foot - 5, 1, 5, wood[2]);
    for (let x = 0; x < width; x += 1) {
      if (isBroken && Math.floor(x / 5) % 3 === 1) continue;
      part.rect(left + x, foot - 4, 1, 1, wood[3]);
      part.rect(left + x, foot - 2, 1, 1, wood[3]);
    }
  }

  function drawHorse(part, x, foot, coat, mane, isEating = false) { // it looks to the left
    part.rect(x, foot - 7, 9, 4, coat);
    [0, 2, 6, 8].forEach((left) => part.rect(x + left, foot - 3, 1, 3, coat));
    part.rect(x + 9, foot - 7, 1, 4, mane);
    const up = isEating ? 3 : 0;
    part.rect(x - 2, foot - 10 + up, 3, 5, coat);
    part.rect(x - 4, foot - 10 + up, 3, 2, coat);
    part.rect(x, foot - 10 + up, 1, 4, mane);
    part.rect(x - 2, foot - 10 + up, 1, 1, OUTLINE);
  }

  function drawTownBanner(part, left, top, height = 8, ramp = red) {
    part.rect(left, top, 4, height, ramp[3]);
    part.rect(left + 3, top, 1, height, ramp[2]);
    part.rect(left, top + height, 1, 1, ramp[3]);
    part.rect(left + 3, top + height, 1, 1, ramp[2]);
    part.rect(left + 1, top + 2, 2, 2, gold[3]);
  }

  // What is left of a house: a front with a broken edge, the dark inside behind it, beams that have fallen, and weeds.
  function drawRuin(part, left, width, height, seed, { isStone = false, door = null } = {}) {
    const ramp = isStone ? [stone[2], stone[3], stone[4]] : [plaster[1], plaster[2], plaster[3]];
    const edge = (x, depth, salt) => {
      const side = Math.abs((x / (width - 1)) * 2 - 1);
      return Math.round(height * (1 - depth + depth * side ** 1.1) - noiseAt(Math.floor(x / 3), salt, seed) * height * 0.34);
    };
    for (let x = 0; x < width; x += 1) {
      const back = Math.max(4, edge(x, 0.34, 3) + 3);
      part.rect(left + x, -back, 1, back, x > width * 0.7 ? stone[0] : stone[1]);
    }
    part.line(left + 2, -height * 0.36, left + width * 0.62, -height * 0.86, wood[3]);
    part.line(left + 2, -height * 0.36 + 1, left + width * 0.62, -height * 0.86 + 1, wood[1]);
    part.line(left + width * 0.45, -height * 0.32, left + width - 3, -height * 0.8, wood[2]);
    for (let x = 0; x < width; x += 1) {
      const front = Math.max(3, edge(x, 0.62, 5));
      part.rect(left + x, -front, 1, front, x > width * 0.72 ? ramp[1] : ramp[2]);
      part.rect(left + x, -front, 1, 1, ramp[0]);
    }
    for (let i = 0; i < width / 4; i += 1) part.rect(left + 1 + noiseAt(i, 7, seed) * (width - 4), -2 - noiseAt(i, 8, seed) * height * 0.3, 3, 1, ramp[0]);
    if (door !== null) part.rect(left + door, -6, 4, 6, NIGHT);
    drawIvy(part, left + width - 2, -Math.round(height * 0.75), Math.round(height * 0.75), seed);
    drawTuft(part, left - 2, 0);
    drawTuft(part, left + width - 1, 0);
  }

  // ---- the buildings
  Object.assign(TOWN_DRAWINGS, {
    windmill(part, level) {
      if (level === 0) {
        part.shape([[-6, -21], [6, -21], [8, 0], [-8, 0]], stone, 0.12);
        [[-6, 3], [-4, 5], [-2, 2], [0, 6], [2, 7], [4, 3]].forEach(([left, down]) => part.context.clearRect(left, -22, 2, down));
        part.rect(-3, -14, 3, 3, NIGHT);
        part.rect(-2, -7, 5, 7, NIGHT);
        drawIvy(part, 5, -15, 15, 2);
        part.line(-14, -1, -5, -9, wood[3]); // one of its arms
        part.line(-13, 0, -4, -8, wood[1]);
        drawTuft(part, -12, 0);
        return;
      }
      if (level === 1) {
        part.shape([[-5, -20], [5, -20], [7, 0], [-7, 0]], wood, 0.14);
        for (let y = -17; y < 0; y += 4) part.rect(-6, y, 12, 1, wood[1]);
        part.shape([[-7, -19], [0, -27], [7, -19]], STRAW, 0.04);
        drawPane(part, -1, -14, 2, 2);
        drawDoor(part, 0, 0, 4, 6);
        return;
      }
      const tower = level === 3 ? white : wood;
      const top = level === 3 ? -33 : -27;
      part.shape([[-6, top], [6, top], [8, -9], [-8, -9]], tower, level === 3 ? 0.02 : 0.1);
      for (let y = top + 4; y < -10; y += 5) part.rect(-6, y, 5, 1, tower[level === 3 ? 2 : 1]);
      part.shape([[-9, -10], [9, -10], [10, 0], [-10, 0]], stone, 0.14);
      [[-8, -7], [5, -6], [-6, -3], [6, -2]].forEach(([left, up]) => part.rect(left, up, 3, 1, stone[2]));
      part.rect(-10, -11, 20, 2, wood[3]);
      part.shape([[-8, top + 1], [0, top - 9], [8, top + 1]], level === 3 ? blue : roof, 0.06);
      drawPane(part, -1, top + 12, 3, 3);
      drawDoor(part, 0, 0, 5, 7);
      if (level === 3) {
        for (let x = -12; x <= 12; x += 4) part.rect(x, -14, 1, 4, wood[2]); // the gallery
        part.rect(-12, -14, 25, 1, wood[3]);
        part.rect(-12, -11, 25, 2, wood[3]);
        [[11, 0], [15, 0], [13, -4]].forEach(([left, foot]) => { // sacks of flour
          part.rect(left, foot - 4, 4, 4, plaster[4]);
          part.rect(left + 3, foot - 4, 1, 4, plaster[2]);
          part.rect(left + 1, foot - 5, 2, 1, plaster[2]);
        });
      }
    },

    bakery(part, level) {
      if (level === 0) {
        drawChimney(part, -7, -24, 14, 4);
        drawRuin(part, -14, 27, 14, 3, { door: 5 });
        [[14, -2], [17, -1]].forEach(([left, up]) => part.rect(left, up, 3, 2, stone[3]));
        return;
      }
      if (level === 1) { // one oven of clay under a roof on four posts
        part.rect(-11, -14, 2, 14, wood[2]);
        part.rect(10, -14, 2, 14, wood[2]);
        drawRoof(part, -14, -21, 29, 8, 4, STRAW);
        part.blob(-1, -5, 8, 7, roof, 0.1);
        part.rect(-10, -3, 19, 3, stone[3]);
        part.rect(-4, -6, 6, 4, NIGHT);
        part.rect(-3, -4, 4, 2, orange[3]);
        drawChimney(part, 3, -26, 9, 3);
        return;
      }
      const isFine = level === 3;
      drawChimney(part, -9, isFine ? -33 : -29, 14, 5);
      if (isFine) drawChimney(part, 9, -28, 12, 4);
      drawFront(part, -15, -11, 31, 11);
      drawRoof(part, -18, isFine ? -26 : -22, 37, isFine ? 15 : 12, 7, isFine ? blue : roof);
      part.shape([[-13, 0], [-13, -9], [-10, -13], [-5, -13], [-2, -9], [-2, 0]], stone, 0.16); // the mouth of the oven
      part.rect(-10, -7, 6, 7, NIGHT);
      part.rect(-9, -3, 4, 3, orange[3]);
      part.rect(-8, -4, 2, 2, gold[4]);
      drawPane(part, 11, -8, 3, 3);
      drawDoor(part, 5, 0, 5, 7);
      if (!isFine) {
        part.blob(3, -17, 4, 2.4, orange, 0.16);
        return;
      }
      part.rect(-3, -23, 12, 8, wood[1]); // the sign with the loaf
      part.rect(-2, -22, 10, 6, plaster[4]);
      part.blob(3, -19, 4, 2.4, orange, 0.16);
      part.rect(17, -6, 8, 6, wood[3]); // a table full of bread
      part.rect(17, -6, 8, 1, wood[4]);
      [17, 20, 23].forEach((left) => part.rect(left, -8, 2, 2, orange[3]));
    },

    woodcutter(part, level) {
      const drawStump = (x, y) => {
        part.rect(x - 2, y - 3, 5, 3, wood[2]);
        part.rect(x - 2, y - 4, 5, 2, wood[4]);
        part.rect(x, y - 3, 1, 1, wood[2]);
      };
      if (level === 0) {
        [[-17, -17], [-5, -21], [8, -18], [18, -12], [-21, -5], [-8, -9], [4, -4], [15, 0], [-13, 0]].forEach(([x, y]) => drawStump(x, y));
        part.shape([[-2, -12], [14, -15], [14, -10], [-2, -7]], wood, 0.1);
        drawTuft(part, -14, -9);
        drawTuft(part, 20, -4);
        return;
      }
      if (level === 1) { // a tent, an axe in a stump, and the first logs
        part.shape([[-18, -6], [-9, -21], [0, -6]], plaster, 0);
        part.shape([[-12, -6], [-9, -15], [-6, -6]], [NIGHT, NIGHT], 0);
        drawStump(8, -6);
        part.line(8, -9, 12, -14, wood[4]);
        part.rect(6, -11, 4, 3, stone[4]);
        drawLogs(part, 12, 0, 2);
        drawStump(-16, 2);
        drawStump(18, -13);
        return;
      }
      const isFine = level === 3;
      part.rect(-20, -20, 26, 12, NIGHT); // the open shed
      [-20, -8, 4].forEach((left) => part.rect(left, -20, 2, 12, wood[2]));
      part.rect(-17, -13, 8, 5, wood[3]);
      part.rect(-17, -13, 8, 1, wood[4]);
      drawRoof(part, -23, -31, 32, 12, 6, isFine ? roof : brown);
      part.blob(-1, -12, 4.2, 4.2, [stone[2], stone[3], stone[4]], 0.1); // the saw
      part.rect(-1, -12, 1, 1, OUTLINE);
      part.rect(-7, -10, 13, 2, wood[4]);
      drawLogs(part, -23, 1, isFine ? 4 : 3);
      drawTownPlanks(part, isFine ? -4 : -8, 1, isFine ? 5 : 3, 11);
      if (isFine) { // a second pile, and a cart
        part.rect(11, -9, 13, 5, wood[3]);
        part.rect(11, -9, 13, 1, wood[4]);
        [[12, -12], [16, -12], [20, -12], [14, -15], [18, -15]].forEach(([left, top]) => {
          part.rect(left, top, 4, 3, wood[2]);
          part.rect(left + 1, top + 1, 2, 1, wood[4]);
        });
        [13, 20].forEach((x) => part.blob(x, -2, 2.6, 2.6, wood, 0));
        drawStump(14, 3);
        return;
      }
      drawStump(13, -2);
      part.line(13, -5, 17, -10, wood[4]);
      part.rect(11, -7, 4, 3, stone[4]);
      drawLogs(part, 10, -13, 2);
    },

    stonemason(part, level) {
      // the cliff is always there: a broken edge on top, and faces that catch the light or lie in the shadow
      for (let x = -27; x <= 30; x += 1) {
        const side = Math.abs(x - 1.5) / 28.5;
        const foot = -9 + Math.round(9 * side ** 3);
        const tall = Math.round(25 * (1 - side ** 2.6) + 5 + noiseAt(Math.floor(x / 4), 1, 6) * 5 - noiseAt(Math.floor(x / 3), 2, 6) * 3);
        for (let y = foot - tall; y < foot; y += 1) {
          const face = noiseAt(Math.floor((x + (y >> 2)) / 5), Math.floor(y / 6), 7);
          const isEdge = (x + (y >> 2) + 200) % 5 === 0 && face > 0.35;
          part.dot(x, y, y < foot - tall + 2 ? stone[4] : isEdge ? stone[1] : stone[face > 0.68 ? 3 : 2]);
        }
      }
      if (level === 0) {
        [[-14, 0], [10, -3], [18, 2]].forEach(([left, foot], i) => drawBlock(part, left, foot, 4 + i, 3));
        drawTuft(part, -6, -5);
        drawTuft(part, 4, 1);
        drawTuft(part, 14, -8);
        return;
      }
      drawBlock(part, -16, 0, 7, 5);
      drawBlock(part, -8, 1, 6, 5);
      drawBlock(part, -13, -5, 6, 5);
      if (level === 1) {
        part.line(8, 0, 14, -11, wood[3]); // the pickaxe
        part.line(9, 0, 15, -11, wood[2]);
        part.line(9, -11, 19, -8, stone[4]);
        part.line(10, -12, 18, -10, stone[3]);
        return;
      }
      part.rect(4, -27, 3, 27, wood[2]); // the crane
      part.rect(4, -27, 1, 27, wood[3]);
      part.line(-11, -25, 10, -30, wood[3]);
      part.line(-11, -24, 10, -29, wood[1]);
      part.line(5, -18, -3, -26, wood[2]);
      part.rect(-10, -23, 1, 6, stone[4]);
      drawBlock(part, -13, -12, 7, 5);
      part.rect(0, -2, 11, 2, wood[1]);
      if (level === 2) {
        drawBlock(part, 14, 1, 7, 5);
        drawBlock(part, 21, 0, 6, 5);
        drawBlock(part, 17, -4, 7, 5);
        return;
      }
      part.rect(15, -5, 11, 6, stone[3]); // the king in stone, with half a face
      part.rect(15, -5, 11, 2, stone[4]);
      part.shape([[17, -5], [18, -15], [23, -15], [25, -5]], stone, 0.22);
      part.blob(20.5, -18, 3.4, 3.4, stone, 0.2);
      [18, 20, 22].forEach((left) => part.rect(left, -23, 1, 3, gold[3]));
      part.rect(18, -21, 5, 1, gold[3]);
      drawBlock(part, -22, 3, 6, 4);
    },

    smithy(part, level) {
      const drawAnvil = (x, foot) => {
        part.rect(x - 4, foot - 6, 9, 2, stone[2]);
        part.rect(x - 6, foot - 6, 2, 1, stone[2]);
        part.rect(x - 1, foot - 4, 3, 2, stone[1]);
        part.rect(x - 3, foot - 2, 7, 2, stone[2]);
        part.rect(x - 4, foot - 6, 9, 1, stone[4]);
      };
      const drawForge = (left, tall) => {
        part.shape([[left + 2, -tall], [left + 8, -tall], [left + 10, 0], [left, 0]], stone, 0.12);
        part.rect(left + 1, -tall - 1, 8, 2, stone[4]);
        part.rect(left + 2, -9, 6, 6, NIGHT);
        part.rect(left + 3, -6, 4, 3, orange[2]);
        part.rect(left + 4, -7, 2, 3, gold[4]);
        part.rect(left, -3, 10, 1, stone[4]);
      };
      if (level === 0) {
        drawRuin(part, -8, 22, 13, 6, { isStone: true });
        part.shape([[-16, -24], [-10, -24], [-8, 0], [-18, 0]], stone, 0.08);
        part.rect(-17, -25, 8, 2, stone[4]);
        part.rect(-15, -8, 5, 6, NIGHT);
        drawAnvil(16, 3);
        return;
      }
      if (level === 1) {
        part.rect(-15, -16, 2, 16, wood[2]);
        part.rect(12, -16, 2, 16, wood[2]);
        drawRoof(part, -18, -23, 35, 9, 5, STRAW);
        part.rect(-10, -7, 11, 7, stone[3]);
        part.rect(-10, -7, 11, 2, stone[4]);
        part.rect(-8, -10, 7, 3, orange[2]);
        part.rect(-6, -12, 3, 4, gold[3]);
        drawAnvil(7, 1);
        return;
      }
      const isFine = level === 3;
      part.rect(-8, -15, 27, 15, NIGHT);
      part.rect(-8, -4, 27, 4, stone[1]);
      [4, 17].forEach((left) => part.rect(left, -15, 2, 15, wood[2]));
      [[8, -12, 6], [11, -11, 5], [14, -12, 4]].forEach(([left, top, tall]) => part.rect(left, top, 1, tall, stone[4])); // swords on the wall
      drawRoof(part, -11, isFine ? -28 : -25, 34, isFine ? 14 : 11, 5, isFine ? red : brown);
      drawForge(-18, isFine ? 36 : 31);
      if (isFine) {
        drawForge(-6, 33);
        [[21, -9], [24, -10], [27, -8]].forEach(([left, top], i) => { // shields and swords for sale
          part.rect(left, top, 1, -top, stone[4]);
          part.rect(left - 1, top + 5, 3, 1, gold[3]);
          if (i === 1) part.rect(left, top - 1, 1, 1, white[4]);
        });
        part.rect(19, -3, 11, 1, wood[3]);
      }
      drawAnvil(isFine ? 11 : 8, 2);
    },

    tavern(part, level) {
      const drawMug = (left, top) => {
        part.rect(left - 2, top - 2, 9, 1, wood[1]);
        part.rect(left, top, 6, 7, wood[3]);
        part.rect(left + 1, top + 1, 3, 2, white[4]);
        part.rect(left + 1, top + 3, 3, 3, gold[2]);
        part.rect(left + 4, top + 3, 1, 2, gold[1]);
      };
      if (level === 0) {
        drawRuin(part, -10, 21, 19, 9, { door: 5 });
        part.rect(-15, -12, 1, 12, wood[1]);
        part.rect(-18, -10, 4, 5, wood[2]);
        return;
      }
      if (level === 1) {
        drawBoards(part, -10, -11, 21, 11);
        drawRoof(part, -13, -20, 27, 10, 5, STRAW);
        drawDoor(part, -3, 0, 5, 7);
        drawPane(part, 5, -8, 3, 3);
        drawTownBarrel(part, 12, 0);
        drawMug(-20, -13);
        return;
      }
      const isFine = level === 3;
      const tall = isFine ? 30 : 20;
      drawChimney(part, 6, -tall - 14, 14, 4);
      drawFront(part, -11, -10, 23, 10);
      part.rect(-12, -tall, 25, tall - 10, plaster[4]);
      part.rect(6, -tall, 7, tall - 10, plaster[3]);
      for (let y = -tall; y < -9; y += 10) {
        part.rect(-12, y + 9, 25, 2, wood[2]);
        [-12, -4, 4, 11].forEach((left) => part.rect(left, y, 2, 10, wood[2]));
        [-9, -1, 7].forEach((left) => {
          part.rect(left, y + 3, 3, 4, gold[4]);
          part.rect(left, y + 6, 3, 1, gold[3]);
        });
      }
      drawGable(part, 0, -tall, 13, 13, plaster, isFine ? red : roof);
      drawPane(part, -1, -tall - 6, 3, 3);
      drawDoor(part, -4, 0, 5, 7);
      drawPane(part, 4, -7, 4, 3);
      drawTownBarrel(part, 13, 0);
      drawMug(-21, -16);
      if (isFine) {
        drawTownBarrel(part, 18, 1);
        [-11, 10].forEach((left) => { // lanterns
          part.rect(left, -9, 2, 3, gold[4]);
          part.rect(left, -10, 2, 1, wood[1]);
        });
      }
    },

    houses(part, level, number = 0) {
      const ramps = [roof, blue, red, PALETTE.green, blue];
      const ramp = ramps[number % ramps.length];
      if (level === 0) {
        drawRuin(part, -8, 17, 13, 11 + number * 3, { door: 3 + (number % 3) * 3 });
        return;
      }
      if (level === 1) {
        drawFront(part, -8, -8, 16, 8, warm);
        drawRoof(part, -11, -18, 22, 11, 6, STRAW);
        drawDoor(part, number % 2 ? 3 : -3, 0, 4, 6);
        drawPane(part, number % 2 ? -5 : 2, -6, 2, 2);
        return;
      }
      const isFine = level === 3;
      const up = isFine ? 8 : 0;
      drawChimney(part, 4, -26 - up, 12, 3);
      drawFront(part, -9, -10 - up, 19, 10 + up);
      if (number % 2) drawRoof(part, -12, -20 - up, 25, 11, 5, ramp);
      else drawGable(part, 0, -10 - up, 10, 11, plaster, ramp);
      drawDoor(part, number % 2 ? 4 : -4, 0, 4, 7);
      drawPane(part, number % 2 ? -5 : 3, -7, 3, 3);
      if (!isFine) return;
      part.rect(-9, -9, 19, 1, wood[2]);
      [-6, 4].forEach((left) => {
        drawPane(part, left, -15, 3, 3);
        [0, 2].forEach((x) => part.rect(left + x, -11, 1, 1, [red[3], gold[4], '#ffffff'][(number + x) % 3])); // flowers
      });
    },

    chapel(part, level) {
      if (level === 0) {
        drawRuin(part, -10, 21, 17, 21, { isStone: true, door: 8 });
        part.shape([[-4, -26], [4, -26], [4, -14], [-4, -14]], stone, 0.1);
        [[-4, 2], [0, 4], [2, 1]].forEach(([left, down]) => part.context.clearRect(left, -27, 2, down));
        part.rect(-1, -21, 3, 4, NIGHT);
        part.line(5, -27, 9, -33, gold[1]);
        part.line(6, -31, 9, -29, gold[1]);
        return;
      }
      const drawCross = (y) => {
        part.rect(0, y - 7, 1, 7, gold[3]);
        part.rect(-2, y - 5, 5, 1, gold[3]);
      };
      if (level === 1) {
        drawBoards(part, -8, -10, 17, 10);
        drawGable(part, 0, -10, 9, 11, wood, STRAW, null);
        drawDoor(part, 0, 0, 5, 7);
        part.rect(0, -27, 1, 5, wood[1]);
        part.rect(-2, -26, 5, 1, wood[1]);
        return;
      }
      const isFine = level === 3;
      const cover = isFine ? blue : brown;
      drawStoneFront(part, -12, -14, 25, 14, 4);
      drawRoof(part, -15, -24, 31, 11, 5, cover);
      const top = isFine ? -36 : -29;
      drawStoneFront(part, -6, top, 13, -top, 7);
      part.shape([[-8, top], [0, top - (isFine ? 14 : 10)], [9, top]], cover, 0.08);
      drawCross(top - (isFine ? 13 : 9));
      part.rect(-2, top + 3, 5, 6, NIGHT); // the bell
      part.rect(-1, top + 5, 3, 3, gold[3]);
      part.rect(0, top + 8, 1, 1, gold[1]);
      if (isFine) {
        part.blob(0.5, -17, 4.4, 4.4, [red[2], red[3], gold[3], blue[4]], 0);
        part.rect(0, -21, 1, 9, stone[1]);
        part.rect(-4, -17, 9, 1, stone[1]);
      } else drawPane(part, -1, -15, 3, 4, stone[1]);
      [-10, 9].forEach((left) => drawPane(part, left, -10, 2, 5, stone[2]));
      drawDoor(part, 0, 0, 5, 7);
    },

    stable(part, level) {
      if (level === 0) {
        part.rect(-14, -15, 24, 12, stone[0]);
        [-14, 8].forEach((left) => part.rect(left, -18, 2, 18, wood[2]));
        part.rect(-15, -20, 14, 3, wood[3]);
        part.rect(-15, -18, 14, 1, wood[1]);
        [[-10, -3, 3, -11], [-4, -4, 7, -14], [-12, -8, -2, -5]].forEach(([x0, y0, x1, y1], i) => {
          part.line(x0, y0, x1, y1, wood[3 - (i % 2)]);
          part.line(x0, y0 + 1, x1, y1 + 1, wood[1]);
        });
        drawFence(part, -16, 5, 34, true);
        drawTuft(part, -3, 4);
        drawTuft(part, 12, 1);
        return;
      }
      const isFine = level === 3;
      if (level === 1) {
        drawFence(part, -16, -5, 34);
        part.blob(8, -5, 8, 6, STRAW, 0.12); // a heap of hay
        part.rect(0, -3, 17, 3, STRAW[2]);
        drawFence(part, -16, 5, 34);
        return;
      }
      part.rect(-17, -15, 32, 14, NIGHT);
      [-17, -7, 3, 13].forEach((left) => part.rect(left, -15, 2, 14, wood[2]));
      [-15, -5, 5].forEach((left) => part.rect(left, -4, 8, 3, STRAW[3]));
      drawRoof(part, -20, isFine ? -28 : -25, 38, isFine ? 14 : 11, 5, isFine ? red : roof);
      if (isFine) {
        part.rect(-4, -26, 7, 6, wood[1]); // the hatch for the hay
        part.rect(-3, -25, 5, 5, STRAW[3]);
        drawHorse(part, -12, -1, brown[2], brown[1]);
      }
      drawFence(part, -18, 6, 38);
    },

    barracks(part, level) {
      const drawStrawMan = (x, foot) => {
        part.rect(x, foot - 9, 1, 9, wood[2]);
        part.rect(x - 3, foot - 7, 7, 2, STRAW[3]);
        part.rect(x - 1, foot - 7, 3, 4, STRAW[2]);
        part.rect(x - 1, foot - 11, 3, 3, STRAW[4]);
      };
      const drawTarget = (x, foot) => {
        part.rect(x - 2, foot - 3, 1, 3, wood[2]);
        part.rect(x + 2, foot - 3, 1, 3, wood[2]);
        part.rect(x - 3, foot - 9, 7, 7, white[4]);
        part.rect(x - 2, foot - 8, 5, 5, red[3]);
        part.rect(x - 1, foot - 7, 3, 3, white[4]);
        part.rect(x, foot - 6, 1, 1, red[3]);
      };
      if (level === 0) {
        part.context.translate(0, -18);
        drawRuin(part, -15, 30, 15, 31, { isStone: true });
        part.context.translate(0, 18);
        drawFence(part, -24, 0, 48, true);
        drawTuft(part, -14, -7);
        drawTuft(part, 9, -4);
        drawTuft(part, -2, -11);
        return;
      }
      if (level === 1) {
        part.shape([[-18, -16], [-6, -34], [6, -16]], plaster, 0); // the tent
        part.shape([[-10, -16], [-6, -27], [-2, -16]], [NIGHT, NIGHT], 0);
        part.rect(-6, -39, 1, 6, wood[1]);
        part.rect(-5, -39, 5, 3, red[3]);
        drawStrawMan(14, -8);
        drawFence(part, -24, 0, 48);
        return;
      }
      const isFine = level === 3;
      if (isFine) {
        drawStoneFront(part, -17, -34, 35, 18, 5);
        for (let x = -17; x < 17; x += 5) part.rect(x, -37, 3, 3, stone[4]);
        [-24, 15].forEach((left) => {
          part.shape([[left, -41], [left + 10, -41], [left + 10, -15], [left, -15]], stone, 0.14);
          part.shape([[left - 2, -40], [left + 5, -50], [left + 12, -40]], red, 0.06);
          part.rect(left + 4, -35, 2, 4, NIGHT);
          drawTownBanner(part, left + 3, -28, 8);
        });
      } else {
        drawFront(part, -17, -27, 35, 11);
        drawRoof(part, -20, -38, 41, 12, 5, red);
        [-13, 9].forEach((left) => drawTownBanner(part, left, -27, 7));
      }
      drawDoor(part, 0, -16, 6, 8);
      drawPane(part, -7, -23, 2, 3);
      drawPane(part, 6, -23, 2, 3);
      drawStrawMan(-15, -3);
      drawStrawMan(-5, -5);
      drawTarget(8, -4);
      drawTarget(18, -4);
      drawFence(part, -25, 1, 15);
      drawFence(part, 10, 1, 15);
    },

    // the stalls around the fountain; the cobbles under them belong to the ground
    market(part, level) {
      const drawFountain = (isFine) => {
        const ramp = isFine ? [gold[0], gold[1], gold[2], gold[3], gold[4]] : stone;
        part.blob(0, -11, 11, 5.4, ramp, 0.16);
        part.blob(0, -12, 9, 3.8, blue, 0.2);
        part.rect(-1, -21, 3, 10, ramp[3]);
        part.blob(0.5, -20, 5, 2.4, ramp, 0.2);
        part.rect(-3, -21, 7, 1, blue[4]);
        part.rect(0, -25, 1, 4, level > 1 ? blue[4] : stone[2]);
      };
      const drawStall = (x, foot, ramp, goods) => {
        part.rect(x - 7, foot - 13, 1, 13, wood[1]);
        part.rect(x + 7, foot - 13, 1, 13, wood[1]);
        part.rect(x - 7, foot - 6, 15, 6, wood[3]);
        part.rect(x - 7, foot - 3, 15, 1, wood[2]);
        goods.forEach((color, i) => part.rect(x - 6 + i * 3, foot - 8, 3, 2, color));
        for (let i = 0; i < 6; i += 1) {
          part.rect(x - 9 + i * 3, foot - 17, 3, 5, i % 2 ? white[4] : ramp[3]);
          part.rect(x - 9 + i * 3, foot - 12, 2, 1, i % 2 ? white[2] : ramp[2]);
        }
      };
      const fruit = [red[3], gold[3], leaf[3], orange[3], red[3]];
      const cloth = [blue[3], PALETTE.purple[3], red[3], blue[4], gold[3]];
      if (level === 0) {
        drawFountain(false);
        drawTownCrate(part, 15, 3);
        part.line(20, -4, 23, -1, wood[3]);
        drawTuft(part, -20, -14);
        drawTuft(part, -16, 1);
        drawTuft(part, 20, -16);
        [[-10, 2], [-24, -6], [9, -21]].forEach(([left, foot]) => part.rect(left, foot - 2, 4, 2, stone[3]));
        return;
      }
      drawFountain(level === 3);
      if (level === 1) { // tables without a roof
        [[-20, -13, fruit], [19, 1, cloth]].forEach(([x, foot, goods]) => {
          part.rect(x - 7, foot - 6, 15, 2, wood[4]);
          part.rect(x - 7, foot - 4, 1, 4, wood[2]);
          part.rect(x + 7, foot - 4, 1, 4, wood[2]);
          goods.forEach((color, i) => part.rect(x - 6 + i * 3, foot - 8, 2, 2, color));
        });
        drawTownCrate(part, -25, 3, red[3]);
        return;
      }
      drawStall(-22, -14, red, fruit);
      drawStall(22, -14, blue, cloth);
      drawStall(-22, 6, gold, [orange[3], orange[4], orange[3], gold[4], orange[3]]);
      drawStall(22, 6, blue, fruit);
      if (level === 2) {
        drawTownCrate(part, -10, 5, leaf[3]);
        return;
      }
      drawStall(0, 11, PALETTE.purple, cloth);
      drawTownBarrel(part, -36, -13);
      drawTownCrate(part, 32, -12, gold[3]);
      drawTownCrate(part, -36, 6, red[3]);
      drawTownBarrel(part, 32, 6);
    },
  });

  // ---- what always stands there
  // The castle grows with the town: 0 has holes in its roof, 1 is whole, 2 is a proud one.
  function drawCastle(part, state) {
    const cover = state === 2 ? [blue, gold] : [blue, roof];
    const drawTower = (left, top, width, bottom, ramp, isWhole = true) => {
      part.shape([[left, top], [left + width, top], [left + width, bottom], [left, bottom]], stone, 0.14);
      if (isWhole) part.shape([[left - 2, top + 1], [left + width / 2, top - width * 1.05], [left + width + 2, top + 1]], ramp, 0.08);
      else {
        for (let x = 0; x < width; x += 4) part.rect(left + x, top - 2, 2, 2, stone[4]);
        part.context.clearRect(left + 3, top - 2, 4, 4);
      }
      part.rect(left + Math.floor(width / 2) - 1, top + 5, 2, 4, NIGHT);
    };
    const isWhole = state > 0;
    const up = state === 2 ? 5 : 0;
    drawTower(-24, -30 - up, 9, -6, cover[0], isWhole);
    drawTower(15, -30 - up, 9, -6, cover[0], isWhole);
    drawStoneFront(part, -16, -29 - up / 2, 32, 24, 3);
    for (let x = -16; x < 15; x += 5) part.rect(x, -32 - up / 2, 3, 3, stone[4]);
    drawTower(-7, -39 - up, 14, -26, state === 2 ? red : roof, true);
    if (isWhole) [-4, 1].forEach((left) => part.rect(left, -34 - up, 3, 5, gold[4]));
    drawTower(-19, -19 - up / 2, 10, 0, isWhole ? cover[0] : roof, true);
    drawTower(9, -19 - up / 2, 10, 0, isWhole ? cover[0] : roof, true);
    drawStoneFront(part, -9, -13, 18, 13, 9);
    if (isWhole) [-16, 13].forEach((left) => part.rect(left, -9, 3, 4, gold[4]));
    if (state === 2) [-15, 12].forEach((left) => drawTownBanner(part, left - 1, -19, 7));
    part.shape([[-6, 0], [-6, -8], [-3, -11], [3, -11], [6, -8], [6, 0]], [stone[2], stone[2]], 0);
    drawDoor(part, 0, 0, 7, 9);
    part.rect(0, -8, 1, 8, wood[1]);
    if (isWhole) return;
    drawIvy(part, -14, -14, 14, 3);
    drawIvy(part, 12, -20, 18, 8);
    drawIvy(part, 3, -36, 10, 5);
    drawIvy(part, -20, -24, 12, 6);
  }

  Object.assign(TOWN_DRAWINGS, { castle: drawCastle });
}
