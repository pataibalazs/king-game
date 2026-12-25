// The field of the battle as it looks from the tower: grass that turns into the land of the enemy, hills, trees, ponds, stakes, our
// wall, a piece of our town behind it and the tents of the others. On a wide screen the enemy comes from the right. On a phone that
// stands upright he comes from the top, so the squares stay large enough for a finger.
//
//   const layout = battleGround.layout(width, height, isUpright);   // where every square lies, in squares of the picture
//   battleGround.ground(layout, battle, field)                       // a layer with everything that never moves
//   battleGround.things(layout, battle, field)                       // [{ y, layer, x, top }] what somebody can stand behind
//   battleGround.wall(layout, piece, state)                          // one piece of the wall
const battleGround = {};
(() => { // not only a block: its functions would be known everywhere
  const { stone, wood, plaster, dirt, grass, leaf, red, blue, gold, brown, green, white } = PALETTE;
  // A square is as high as the picture allows, so the rows do not stand on each other's feet.
  const WIDE = { cellWidth: 26, heights: [22, 26], margin: 16, least: { width: 300, height: 176 } };
  const UPRIGHT = { cellWidth: 30, heights: [25, 29], margin: 34, least: { width: 180, height: 330 } };
  const THING_PAPER = { width: 48, height: 52, x: 24, y: 44 };
  const HILL_LIFT = 5; // so much higher stands somebody on a hill
  const TOWER_LIFT = 21; // and on a tower

  battleGround.least = (isUpright) => (isUpright ? UPRIGHT : WIDE).least;

  battleGround.layout = (width, height, isUpright, bars = { top: 0, bottom: 0 }) => {
    const { cellWidth, heights, margin } = isUpright ? UPRIGHT : WIDE;
    const across = isUpright ? FIELD.height : FIELD.width;
    const down = isUpright ? FIELD.width : FIELD.height;
    const cellHeight = clamp(Math.floor((height - bars.top - bars.bottom - margin) / down), ...heights);
    const foot = Math.round(cellHeight * 0.78);
    const spareAcross = width - across * cellWidth;
    const left = isUpright ? Math.floor(spareAcross / 2) : Math.round(Math.min(spareAcross - 14, 34 + spareAcross * 0.16));
    const spareDown = height - down * cellHeight;
    const least = isUpright ? 12 : 8;
    const top = Math.round(clamp(bars.top + (spareDown - bars.top - bars.bottom) * (isUpright ? 0.3 : 0.6), least, Math.max(least, spareDown - (isUpright ? 26 : 4))));
    const cornerOf = (x, y) => (isUpright ? { x: left + y * cellWidth, y: top + (FIELD.width - 1 - x) * cellHeight } : { x: left + x * cellWidth, y: top + y * cellHeight });
    return {
      width, height, isUpright, cellWidth, cellHeight, left, top, right: left + across * cellWidth, bottom: top + down * cellHeight,
      corner: cornerOf,
      // Where the feet of a squad are. It takes parts of squares, too, for whoever is on his way.
      spot(x, y) {
        const corner = cornerOf(x, y);
        return { x: corner.x + cellWidth / 2, y: corner.y + foot };
      },
      // In squares of the field, with parts: { x: 3.5, y: 0.5 } is the middle of the first piece of the wall.
      fieldAt(pictureX, pictureY) {
        const right = (pictureX - left) / cellWidth;
        const under = (pictureY - top) / cellHeight;
        return isUpright ? { x: FIELD.width - under, y: right } : { x: right, y: under };
      },
      // To the enemy and to the front, as a way on the picture.
      way: (dx, dy) => (isUpright ? { x: dy, y: -dx } : { x: dx, y: dy }),
    };
  };

  // How much higher than the grass somebody stands on this place. Between two squares it goes up slowly.
  battleGround.liftAt = (field, x, y) => {
    const of = (column, row) => (field.squares[row]?.[column] === 'hill' ? HILL_LIFT : 0);
    const [column, row] = [Math.floor(x), Math.floor(y)];
    const [right, down] = [smooth(x - column), smooth(y - row)];
    const upper = of(column, row) * (1 - right) + of(column + 1, row) * right;
    const lower = of(column, row + 1) * (1 - right) + of(column + 1, row + 1) * right;
    return upper * (1 - down) + lower * down;
  };
  battleGround.towerLift = TOWER_LIFT;

  // ---- the ground
  // How deep a place lies in the water: under 0 it is dry. Squares of water that touch are one pond with round corners.
  function depthAt(layout, field, pictureX, pictureY) {
    const at = layout.fieldAt(pictureX + 0.5, pictureY + 0.5);
    const [x, y] = [Math.floor(at.x), Math.floor(at.y)];
    const isWater = (column, row) => field.squares[row]?.[column] === 'water';
    if (!isWater(x, y)) return -1;
    const corner = layout.corner(x, y);
    const [across, down] = [pictureX - corner.x, pictureY - corner.y];
    const beside = (right, under) => (layout.isUpright ? isWater(x - under, y + right) : isWater(x + right, y + under));
    const sides = [[-1, 0, across], [1, 0, layout.cellWidth - 1 - across], [0, -1, down], [0, 1, layout.cellHeight - 1 - down]].map(([right, under, far]) => (beside(right, under) ? 99 : far));
    const wobble = Math.sin(pictureX / 3.1 + pictureY / 4.3) + Math.sin(pictureY / 2.7 - pictureX / 5.9);
    const nearX = Math.min(sides[0], sides[1]);
    const nearY = Math.min(sides[2], sides[3]);
    const round = 9;
    const edge = nearX < round && nearY < round ? round - Math.hypot(round - nearX, round - nearY) : Math.min(nearX, nearY);
    return edge - 1.4 + wobble * 0.6;
  }

  const sea = (layout, isCoast, at, x, y) => (isCoast ? at.x - 9.75 - 0.12 * Math.sin((layout.isUpright ? x : y) / 6) - 0.07 * Math.sin((layout.isUpright ? x : y) / 2.3) : -1);

  function drawBattleGround(layer, layout, battle, field) {
    const { land } = COUNTRIES[battle.with];
    const theirs = GROUND_OF_LAND[land];
    const hasBorder = !battle.isCoast && land !== 'coast';
    for (let y = 0; y < layout.height; y += 1) {
      for (let x = 0; x < layout.width; x += 1) {
        const at = layout.fieldAt(x + 0.5, y + 0.5);
        const light = 0.6 + 0.24 * Math.sin(x / 19 + y / 11) + 0.2 * Math.sin(y / 9 - x / 27 + 2);
        let color = toneAt([grass[2], grass[3]], light, x, y, 0.5);
        const far = (at.x - 6.4) / 3 + 0.25 * Math.sin(x / 13 + y / 17) + 0.14 * Math.sin(y / 5 - x / 9);
        if (hasBorder && far > 0.5 + ditherAt(x, y) * 0.9) color = toneAt(theirs, light * 0.8, x, y, 0.6);
        const worn = Math.abs(at.x - FIELD.wall - 0.5) + noiseAt(x >> 1, y >> 1) * 0.35; // nobody has grass before his gate
        if (at.y > -0.6 && at.y < FIELD.height + 0.6 && field.walls.length > 0 && worn < 0.72) color = worn < 0.6 ? plaster[1] : mixColors(grass[2], dirt[4], 0.5);
        const deep = depthAt(layout, field, x, y);
        if (deep > -0.9) color = deep < 0.4 ? dirt[3] : deep < 1.7 ? blue[2] : blue[3];
        if (battle.isCoast) {
          const wet = sea(layout, true, at, x, y);
          if (wet > -0.75) color = toneAt([plaster[2], plaster[3]], light, x, y, 0.6);
          if (wet > -0.1) color = wet < 0 ? plaster[4] : wet < 0.12 ? '#ffffff' : wet < 0.3 ? blue[4] : toneAt([blue[2], blue[3]], 0.75 - wet * 0.25 + light * 0.2, x, y, 0.8);
        }
        layer.dot(x, y, color);
      }
    }
  }

  // Blades of grass, small flowers and stones, and a small mark at every corner of the grid.
  function drawSmallThings(layer, layout, battle, field) {
    const isLand = (x, y) => {
      const at = layout.fieldAt(x, y);
      return depthAt(layout, field, x, y) < 0 && depthAt(layout, field, x + 2, y) < 0 && !(battle.isCoast && at.x > 8.8) && !(field.walls.length > 0 && Math.abs(at.x - FIELD.wall - 0.5) < 0.8);
    };
    const { land } = COUNTRIES[battle.with];
    const isBare = (x, y) => layout.fieldAt(x, y).x > 7 && ['snow', 'sand'].includes(land);
    for (let i = 0; i < (layout.width * layout.height) / 520; i += 1) {
      const x = Math.floor(noiseAt(i, 1, 14) * (layout.width - 3));
      const y = Math.floor(noiseAt(i, 2, 14) * (layout.height - 3));
      if (!isLand(x, y)) continue;
      if (isBare(x, y)) layer.rect(x, y, 3, 1, land === 'snow' ? '#ffffff' : gold[4]);
      else if (i % 4) layer.rect(x, y, i % 3 ? 2 : 1, i % 5 ? 1 : 2, grass[4]);
      else layer.rect(x, y, 1, 1, [red[4], '#ffffff', gold[4]][(i / 4) % 3]);
    }
    for (let x = 0; x <= FIELD.width; x += 1) {
      for (let y = 0; y <= FIELD.height; y += 1) {
        const corner = layout.isUpright ? { x: layout.left + y * layout.cellWidth, y: layout.top + x * layout.cellHeight } : { x: layout.left + x * layout.cellWidth, y: layout.top + y * layout.cellHeight };
        if (!isLand(corner.x - 1, corner.y - 1) || !isLand(corner.x + 1, corner.y + 1)) continue;
        layer.context.globalAlpha = 0.5;
        layer.rect(corner.x - 1, corner.y, 3, 1, leaf[2]);
        layer.rect(corner.x, corner.y - 1, 1, 3, leaf[2]);
        layer.context.globalAlpha = 1;
      }
    }
  }

  // ---- hills: they lie on the ground, and whoever stands on one is higher
  function drawHill(layer, { x, y }, layout, ramp, seed) {
    const [middle, low] = [x, y + 3];
    const wide = layout.cellWidth - 3;
    layer.outlined((part) => {
      const rows = 13;
      for (let row = 0; row < rows; row += 1) {
        const half = Math.round((wide / 2) * Math.sqrt(1 - ((rows - row - 1) / rows) ** 2.3));
        for (let left = -half; left <= half; left += 1) {
          const slope = left / (wide / 2);
          const bright = 0.92 - row / rows * 0.36 - Math.max(0, slope) * 0.5 - (row > rows - 3 ? 0.14 : 0);
          part.dot(middle + left, low - rows + row, toneAt(ramp, bright, Math.round(middle + left), Math.round(low + row), 0.55));
        }
      }
      part.rect(middle - 6 + (seed % 3), low - 9, 3, 1, ramp.at(-1));
      part.rect(middle + 3, low - 5, 2, 1, ramp[0]);
    }, ramp[0]);
  }
  const hillRamp = (battle, x) => {
    const { land } = COUNTRIES[battle.with];
    if (x > 6 && land === 'snow') return [SNOW[0], SNOW[2], SNOW[3], '#ffffff'];
    if (x > 6 && land === 'sand') return [gold[2], plaster[2], gold[4], plaster[4]];
    return [leaf[1], leaf[2], grass[3], grass[4]];
  };

  // ---- everything that somebody can stand behind
  function drawBattleTree(part, x, y, size, isSnowy) {
    part.rect(x - 1, y - 6, 3, 6, wood[1]);
    part.rect(x - 1, y - 6, 1, 6, wood[2]);
    part.blob(x + 0.5, y - 11 - size, 5.6 + size, 6 + size, leaf, 0.05);
    part.blob(x - 1.5, y - 14 - size * 1.6, 3.2 + size * 0.6, 3 + size * 0.6, leaf, 0.2);
    if (isSnowy) [[-3, -17, 5], [-4, -16, 4], [1, -14, 3]].forEach(([left, up, wide]) => part.rect(x + left, y + up - Math.round(size * 1.6), wide, 1, '#ffffff'));
  }
  function drawBattleFir(part, x, y, size, isSnowy) {
    part.rect(x - 1, y - 4, 2, 4, wood[1]);
    for (let tier = 0; tier < 3; tier += 1) {
      const top = y - 22 - Math.round(size * 2) + tier * 6;
      for (let row = 0; row < 7; row += 1) {
        const half = Math.round(1 + (row * (3.4 + tier * 1.3)) / 6);
        part.rect(x - half, top + row, half * 2, 1, row === 6 ? green[0] : green[1]);
        part.rect(x - half, top + row, Math.ceil(half * 0.8), 1, isSnowy && row < 5 ? '#ffffff' : green[2]);
      }
    }
  }
  function drawBush(part, x, y) {
    part.blob(x, y - 3, 4.4, 3.4, leaf, 0.08);
    part.rect(x + 1, y - 3, 1, 1, red[3]);
  }
  // Logs with a point, dug in so that a horse sees them from the front.
  function drawStakes(part, isUpright) {
    const one = (x, y) => {
      const way = isUpright ? [0, -1] : [0.86, -0.7];
      part.line(x + 1, y, x + 1 + way[0] * 9, y + way[1] * 9, wood[1]);
      part.line(x, y, x + way[0] * 9, y + way[1] * 9, wood[3]);
      part.line(x + way[0] * 8, y + way[1] * 8, x + way[0] * 10, y + way[1] * 10, wood[4]);
      part.line(x + (isUpright ? 4 : 6), y, x + (isUpright ? 1 : 5), y - 4, wood[2]);
    };
    if (isUpright) [-11, -4, 3, 10].forEach((x, i) => one(x, -11 + (i % 2)));
    else [-14, -6, 2].forEach((y) => one(2, y));
  }
  function drawTent(part, x, y, [dark, middle, light]) {
    for (let row = 0; row < 14; row += 1) {
      const half = Math.round(1 + row * 0.72);
      part.rect(x - half, y - 14 + row, half * 2 + 1, 1, row % 6 < 3 ? middle : light);
      part.rect(x + Math.round(half * 0.35), y - 14 + row, half - Math.round(half * 0.35) + 1, 1, row % 6 < 3 ? dark : middle);
    }
    for (let row = 0; row < 8; row += 1) part.rect(x - Math.floor(row / 3), y - 8 + row, 1 + Math.floor(row / 3) * 2, 1, brown[0]);
    part.rect(x, y - 18, 1, 4, wood[3]);
    part.rect(x + 1, y - 18, 4, 2, light);
  }
  function drawLandingBoat(part, x, y, [dark, middle, light]) {
    part.shape([[x - 13, y - 6], [x + 13, y - 6], [x + 9, y], [x - 10, y]], wood, 0.05);
    part.rect(x - 14, y - 7, 28, 2, wood[4]);
    part.rect(x, y - 26, 1, 20, wood[1]);
    for (let row = 0; row < 13; row += 1) part.rect(x + 1, y - 24 + row, Math.round(3 + 8 * Math.sin((row / 13) * Math.PI)), 1, row % 5 < 3 ? middle : light);
    part.rect(x - 1, y - 27, 1, 2, dark);
  }

  const onThingPaper = (draw) => outlinedThing(THING_PAPER.width, THING_PAPER.height, (part) => {
    part.context.translate(THING_PAPER.x, THING_PAPER.y);
    draw(part);
    part.context.setTransform(1, 0, 0, 1, 0, 0);
  });

  battleGround.ground = (layout, battle, field) => {
    const layer = new PixelLayer(layout.width, layout.height);
    drawBattleGround(layer, layout, battle, field);
    drawSmallThings(layer, layout, battle, field);
    const hills = field.squares.flatMap((row, y) => row.map((kind, x) => ({ kind, x, y }))).filter(({ kind }) => kind === 'hill');
    hills.map(({ x, y }) => ({ x, y, ...{ spot: layout.spot(x, y) } })).sort((one, other) => one.spot.y - other.spot.y).forEach(({ x, y, spot }) => drawHill(layer, spot, layout, hillRamp(battle, x), x + y));
    tintLayer(layer, TINT.view * 0.7); // like the land around the town, so the people stay in front
    return layer;
  };

  battleGround.things = (layout, battle, field) => {
    const { isUpright } = layout;
    const { land } = COUNTRIES[battle.with];
    const isSnowy = (x) => land === 'snow' && x > 5;
    const things = [];
    const add = (x, y, draw, before = 0) => things.push({ y: y + before, left: Math.round(x) - THING_PAPER.x, top: Math.round(y) - THING_PAPER.y, layer: onThingPaper(draw) });
    field.squares.forEach((row, y) => row.forEach((kind, x) => {
      const spot = layout.spot(x, y);
      const seed = x * 7 + y * 13 + (battle.seed % 97);
      const drawTree = ['snow', 'forest'].includes(land) || seed % 5 === 0 ? drawBattleFir : drawBattleTree;
      if (kind === 'tree') {
        // They stand at the back of their square and are not high, so whoever stands before or behind them can be seen.
        add(spot.x - 8 + (seed % 3), spot.y - 6, (part) => drawTree(part, 0, 0, -1 + (seed % 3) * 0.3, isSnowy(x)));
        add(spot.x + 7 - (seed % 2), spot.y - 7, (part) => drawTree(part, 0, 0, -1 + ((seed + 1) % 3) * 0.3, isSnowy(x)));
        if (seed % 2) add(spot.x + 11, spot.y + 3, (part) => drawBush(part, 0, 0));
      }
      if (kind === 'stakes') add(spot.x + (isUpright ? 0 : 6), spot.y + 2, (part) => drawStakes(part, isUpright), isUpright ? -12 : -2);
    }));
    drawnAround(layout, battle, field).forEach(([x, y, draw]) => add(x, y, draw));
    drawnTown(layout, battle).forEach((thing) => things.push(thing));
    return things.sort((one, other) => one.y - other.y);
  };

  // Trees at the edges of the picture, and the tents or the boats of the others.
  function drawnAround(layout, battle, field) {
    const { land } = COUNTRIES[battle.with];
    const { width, height, left, right, top, bottom, isUpright } = layout;
    const colors = countryColors(battle.with);
    const all = [];
    const isSnowyAt = (x, y) => land === 'snow' && layout.fieldAt(x, y).x > 6.5;
    const isFree = (x, y) => {
      const at = layout.fieldAt(x, y);
      if (at.x < 0.4 || (battle.isCoast && at.x > 8.4)) return false;
      return x < left - 4 || x > right + 6 || y < top + 1 || y > bottom + 16;
    };
    const tents = isUpright ? [[left + 24, top - 3], [left + 86, top - 7], [right - 26, top - 2]] : [[right + 11, top + 26], [right + 16, top + 70], [right + 10, top + 116]];
    const boats = isUpright ? [[left + 30, top - 8], [right - 36, top - 14]] : [[right + 18, top + 36], [right + 22, top + 98]];
    (battle.isCoast ? boats : tents).forEach(([x, y]) => all.push([x, y, (part) => (battle.isCoast ? drawLandingBoat : drawTent)(part, 0, 0, colors)]));
    for (let i = 0; i < (width * height) / 700; i += 1) {
      const x = Math.floor(noiseAt(i, 3, 5) * width);
      const y = Math.floor(noiseAt(i, 4, 5) * (height + 14));
      if (!isFree(x, y) || all.some(([otherX, otherY]) => Math.abs(otherX - x) < 11 && Math.abs(otherY - y) < 6)) continue;
      const draw = (land === 'forest' || land === 'snow' ? i % 4 > 0 : i % 4 === 0) ? drawBattleFir : drawBattleTree;
      all.push([x, y, (part) => draw(part, 0, 0, (i % 3) * 0.5, isSnowyAt(x, y))]);
    }
    return all;
  }

  // Our houses behind the first column. They are the real ones of the town, when the battle knows how large they are.
  function drawnTown(layout, battle) {
    const levels = { houses: 1, tavern: 1, market: 1, stable: battle.town?.stable ?? 0, smithy: battle.town?.equipment ?? 0, ...battle.town?.levels };
    const { left, top, bottom, isUpright, width } = layout;
    const castle = (battle.town?.wall ?? 0) > 1 ? 2 : 1;
    const spots = isUpright
      ? [['houses', 0, left + 18, bottom + 31], ['castle', 0, Math.round(width / 2) - 4, bottom + 44], ['smithy', 0, width - 26, bottom + 33]]
      : [['houses', 0, left - 21, top + 28], ['castle', 0, left - 36, top + 74], ['smithy', 0, left - 24, top + 108], ['houses', 1, left - 17, top + 138]];
    return spots.map(([id, number, x, y]) => ({ y: isUpright ? y : y - 8, left: x - TOWN_PAPER.x, top: y - TOWN_PAPER.y, layer: TOWN_DRAWINGS.building(id, id === 'castle' ? castle : clamp(levels[id] ?? 1, 0, 3), number) }));
  }

  // ---- the wall. One piece for every row, and it knows how much of it is left.
  //   level: 1 palisade, 2 stone, 3 strong; cracks: 0 to 2; isFallen: only stones and splinters are left
  const wallLevel = (battle) => clamp(battle.town?.wall ?? 0, 0, 3);
  const WALL_PAPER = { width: 48, height: 72, x: 24, y: 60 };
  const drawnWalls = new Map();

  function drawPosts(part, isUpright, cracks, long) {
    const post = (x, y, i) => {
      const isBroken = (cracks > 0 && i % 5 === 2) || (cracks > 1 && i % 3 === 0);
      const high = (isUpright ? 16 : 17) - (isBroken ? 6 : 0) - (i % 2);
      part.rect(x, y - high, 4, high, wood[3]);
      part.rect(x, y - high, 1, high, wood[4]);
      part.rect(x + 3, y - high, 1, high, wood[1]);
      if (isBroken) part.rect(x + 1, y - high - 1, 1, 1, wood[4]);
      else part.rect(x + 1, y - high - 2, 2, 2, wood[4]);
      part.rect(x + 1, y - high + 5, 1, 3, wood[2]);
      if (!isUpright) part.rect(x - 1, y - high + 3, 1, high - 3, OUTLINE);
    };
    if (isUpright) {
      [-15, -11, -7, -3, 1, 5, 9, 12].forEach((x, i) => post(x, 2, i));
      [-10, -4].forEach((y) => part.rect(-15, y, 31, 2, wood[1]));
      if (cracks > 1) part.context.clearRect(-2, -13, 3, 5);
    } else {
      Array.from({ length: 5 }, (_, i) => 3 - Math.round(((4 - i) * long) / 5)).forEach((y, i) => {
        part.rect(-4, y - 18, 9, 1, OUTLINE);
        post(-3, y, i);
        post(1, y, i + 1);
      });
      part.rect(-3, -7, 8, 2, wood[1]);
    }
  }

  function drawStones(part, isUpright, level, cracks, long) {
    const high = level === 3 ? 17 : 14;
    const half = isUpright ? 15 : level === 3 ? 8 : 7;
    const foot = isUpright ? 2 : 5;
    const deep = isUpright ? 5 : long;
    part.rect(-half, foot - high, half * 2 + (isUpright ? 1 : 0), high, stone[2]); // the front
    for (let i = 0; i < 9; i += 1) {
      const x = -half + 1 + Math.floor(noiseAt(i, level, 41) * (half * 2 - 4));
      part.rect(x, foot - high + 3 + (i % 4) * 3, 4, 1, i % 3 ? stone[1] : stone[3]);
    }
    part.rect(-half, foot - 1, half * 2 + (isUpright ? 1 : 0), 1, stone[1]);
    part.rect(-half, foot - high - deep, half * 2 + (isUpright ? 1 : 0), deep, stone[3]); // the way on top of it
    for (let i = 0; i < (isUpright ? 4 : 6); i += 1) part.rect(-half + 3 + Math.floor(noiseAt(i, 7, 43) * (half * 2 - 8)), foot - high - deep + 2 + Math.floor(noiseAt(i, 8, 43) * (deep - 3)), 3, 1, stone[2]);
    if (isUpright) {
      for (let x = -half; x < half; x += 6) part.rect(x, foot - high - deep - 3, 4, 4, stone[4]);
      part.rect(-half, foot - high, half * 2 + 1, 1, stone[4]);
    } else {
      for (let y = foot - high - deep; y < foot - high; y += 6) {
        [-half, half - 3].forEach((x) => {
          part.rect(x, y - 2, 3, 4, stone[4]);
          part.rect(x, y + 2, 3, 1, stone[1]);
        });
      }
      part.rect(-half, foot - high, half * 2, 1, stone[4]);
    }
    if (level === 3) {
      part.rect(-3, foot - high + 3, 6, 9, red[3]);
      part.rect(2, foot - high + 3, 1, 9, red[2]);
      part.rect(-1, foot - high + 6, 2, 3, gold[3]);
    }
    if (cracks > 0) {
      const from = isUpright ? 5 : half - 2;
      [[0, 0], [1, 2], [0, 4], [-1, 6], [0, 8]].forEach(([x, y]) => part.rect(from + x - 1, foot - high - 2 + y, 2, 2, stone[0]));
      part.context.clearRect(half - 3, foot - high - deep - 4, 4, isUpright ? 5 : 4);
    }
    if (cracks > 1) {
      [[-6, 1], [-5, 3], [-7, 5], [-6, 7]].forEach(([x, y]) => part.rect(x, foot - high + y, 2, 2, stone[0]));
      part.context.clearRect(half - 5, foot - high - (isUpright ? 6 : 14), 7, 6);
      part.rect(half - 6, foot - high - (isUpright ? 1 : 9), 5, 2, stone[1]);
    }
  }

  // A tower without a roof, so one can see who stands on it.
  function drawBattleTower(part, isUpright, level, cracks, long) {
    drawStones(part, isUpright, level, cracks, long);
    const foot = isUpright ? 3 : 6;
    const top = foot - TOWER_LIFT - 11;
    part.shape([[-11, top + 6], [11, top + 6], [11, foot], [-11, foot]], stone, 0.16);
    for (let i = 0; i < 8; i += 1) part.rect(-9 + Math.floor(noiseAt(i, 1, 47) * 14), top + 13 + Math.floor(noiseAt(i, 2, 47) * 16), 4, 1, stone[i % 2 ? 1 : 2]);
    part.rect(-12, top, 24, 9, stone[1]);
    part.rect(-11, top + 1, 22, 7, wood[3]); // the floor
    for (let x = -9; x < 11; x += 4) part.rect(x, top + 1, 1, 7, wood[2]);
    for (let x = -12; x < 12; x += 6) part.rect(x, top - 2, 4, 3, stone[4]);
    if (level === 3) {
      part.rect(-3, top + 15, 6, 10, red[3]);
      part.rect(-1, top + 18, 2, 3, gold[3]);
    } else part.rect(-1, top + 17, 2, 5, brown[0]);
    if (cracks > 0) [[4, 14], [5, 16], [4, 18], [3, 20], [4, 22]].forEach(([x, y]) => part.rect(x, top + y, 2, 2, stone[0]));
    if (cracks > 1) [[-7, 12], [-6, 14], [-8, 16], [-7, 19]].forEach(([x, y]) => part.rect(x, top + y, 2, 2, stone[0]));
  }
  // The front edge of the tower, for whoever stands behind it.
  function drawTowerEdge(part, isUpright) {
    const top = (isUpright ? 3 : 6) - TOWER_LIFT - 11;
    part.rect(-12, top + 7, 24, 3, stone[3]);
    for (let x = -12; x < 12; x += 6) part.rect(x, top + 4, 4, 4, stone[4]);
    part.rect(-12, top + 9, 24, 1, stone[2]);
  }
  function drawRubble(part, isUpright, level) {
    for (let i = 0; i < 16; i += 1) {
      const x = Math.floor((noiseAt(i, 1, 53) - 0.5) * (isUpright ? 26 : 20));
      const y = Math.floor((noiseAt(i, 2, 53) - 0.5) * (isUpright ? 9 : 19)) - (isUpright ? 1 : 5);
      if (level === 1) part.rect(x, y, i % 2 ? 6 : 2, i % 2 ? 2 : 4, wood[2 + (i % 3)]);
      else {
        part.rect(x, y, 3 + (i % 3), 3, stone[2 + (i % 2)]);
        part.rect(x, y, 2 + (i % 3), 1, stone[4]);
      }
    }
  }

  battleGround.wallPaper = WALL_PAPER;
  battleGround.wall = (layout, battle, piece, state) => {
    const level = wallLevel(battle);
    const { isUpright, cellHeight } = layout;
    const key = [level, isUpright, cellHeight, piece.hasTower, state].join();
    if (!drawnWalls.has(key)) {
      drawnWalls.set(key, outlinedThing(WALL_PAPER.width, WALL_PAPER.height, (part) => {
        part.context.translate(WALL_PAPER.x, WALL_PAPER.y);
        if (state === 'fallen') drawRubble(part, isUpright, level);
        else if (state === 'edge') drawTowerEdge(part, isUpright);
        else if (piece.hasTower) drawBattleTower(part, isUpright, level, state, cellHeight);
        else if (level === 1) drawPosts(part, isUpright, state, cellHeight);
        else drawStones(part, isUpright, level, state, cellHeight);
        part.context.setTransform(1, 0, 0, 1, 0, 0);
      }));
    }
    return drawnWalls.get(key);
  };
  // What flies away when a piece falls.
  battleGround.debrisColors = (battle) => (wallLevel(battle) === 1 ? [wood[2], wood[3], wood[4]] : [stone[2], stone[3], stone[4]]);

  // Light on the water, as in the moat of the town. "random" squares, but always the same.
  battleGround.glitter = (layout, battle, field) => Array.from({ length: 500 }, (_, i) => ({ x: Math.floor(noiseAt(i, 1, 31) * layout.width), y: Math.floor(noiseAt(i, 2, 31) * layout.height) }))
    .filter(({ x, y }) => (depthAt(layout, field, x, y) > 2.4 && depthAt(layout, field, x + 3, y) > 2.4) || (battle.isCoast && sea(layout, true, layout.fieldAt(x, y), x, y) > 0.3)).slice(0, 60);
})();
