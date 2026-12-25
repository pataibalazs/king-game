// The other lands that a king can drive through, see LANDS in journey-land.js. Each one has something of its own that nobody
// could mistake: the trunks of the dark wood, the water beside the road, the sand, the ice, the painted fields of the neighbour.
{
  const { wood, stone, blue, green, purple, plaster, brown, leaf, grass, gold } = PALETTE;
  const SEA = [blue[1], mixColors(blue[1], blue[2], 0.5), blue[2], mixColors(blue[2], blue[3], 0.6), blue[4]];
  const DEEP_WOOD = [mixColors(green[0], purple[0], 0.35), green[0], green[1], mixColors(green[1], leaf[2], 0.5)];
  const HEATHER = [mixColors(purple[1], leaf[1], 0.4), mixColors(purple[2], leaf[1], 0.2), mixColors(purple[3], purple[2], 0.4), mixColors(purple[4], purple[3], 0.5)];
  const DUNES = [plaster[0], plaster[1], plaster[2], plaster[3]];
  const ICE = ['#6f9fd2', '#8dbce6', '#a9d3f3', '#c9e7fb', '#eefaff'];
  const ROCK = [mixColors(stone[1], blue[1], 0.3), stone[2], stone[3], stone[4]];
  const POOR = [wood[1], brown[2], mixColors(brown[3], stone[2], 0.4), mixColors(wood[3], stone[3], 0.45)];
  const PERFECT = [green[2], grass[2], mixColors(grass[2], grass[3], 0.6), grass[3]];

  const trunk = (width, height, ramp = [wood[0], brown[1], wood[1], brown[2]]) => landProp(width + 8, height, (part) => {
    part.shape([[4, 0], [4 + width, 0], [4 + width, height - 4], [4, height - 4]], ramp, -0.05);
    part.shape([[1, height], [4, height - 9], [4 + width, height - 9], [width + 7, height]], ramp, -0.1);
    for (let i = 0; i < height / 9; i += 1) part.rect(5 + noiseAt(i, width) * (width - 3), i * 9 + noiseAt(i, 3) * 6, 1, 5, ramp[0]);
  });
  // The dark roof of the wood hangs into the picture.
  const canopy = (ramp) => landProp(74, 30, (part) => {
    [[14, 7, 15, 11], [38, 10, 19, 14], [61, 6, 14, 12], [26, 4, 16, 9], [50, 3, 14, 9]].forEach(([x, y, wide, high], i) => part.blob(x, y, wide, high, ramp, -0.16 + (i % 2) * 0.08));
  });
  const bareTree = () => landProp(36, 48, (part) => drawBareBranches(part, 18, 47, 26));
  const mushroom = () => landProp(12, 11, (part) => {
    part.rect(5, 5, 3, 6, plaster[3]);
    part.blob(6, 4, 5, 3.5, PALETTE.red, 0.1);
    [[4, 3], [8, 4], [6, 1]].forEach(([x, y]) => part.dot(x, y, '#ffffff'));
  });
  const fern = () => landProp(24, 15, (part) => {
    [-10, -6, 0, 6, 10].forEach((reach, i) => {
      const [x, y] = [12 + reach, 15 - 13 + Math.abs(reach) * 0.75];
      part.line(12, 14, x, y, leaf[1 + (i % 2)]);
      part.line(12, 14, x + 1, y + 1, leaf[2]);
    });
  }, { isOutlined: false });
  // Water with short bright lines, from top to bottom.
  const water = (brush, top, bottom, ramp, seed) => {
    const { layer } = brush;
    for (let y = top; y < bottom; y += 1) for (let x = 0; x < LAND_LENGTH; x += 1) layer.dot(x, y, toneAt(ramp, 0.28 + ((y - top) / (bottom - top)) * 0.4, x, y, 0.5));
    brush.specks((bottom - top) * 9, seed, top + 1, bottom, [ramp[ramp.length - 1], ramp[ramp.length - 1], ramp[0]], 5);
  };
  const smallBoat = (sail) => landProp(16, 15, (part) => {
    part.shape([[1, 10], [15, 10], [12, 14], [4, 14]], wood, 0.05);
    part.rect(7, 1, 1, 9, wood[2]);
    part.shape([[8, 2], [14, 9], [8, 9]], sail, 0.2);
  });
  const mountain = (width, height) => landProp(width, height, (part) => {
    const middle = Math.round(width * 0.46);
    for (let x = 0; x < width; x += 1) {
      const share = x < middle ? x / middle : (width - x) / (width - middle);
      const top = Math.round(height * (1 - share) + 2.4 * Math.sin(x * 0.7) * (1 - share));
      for (let y = Math.max(0, top); y < height; y += 1) {
        const isSnow = y - top < 6 + height * 0.16 + 4 * Math.sin(x * 0.9);
        const light = x < middle ? 0.78 : 0.36;
        part.dot(x, y, isSnow ? SNOW[x < middle ? 4 : 2] : toneAt(ROCK, light - (y - top) / (height * 3), x, y, 0.8));
      }
    }
  }, { isOutlined: false, tint: 0.24 });
  // A painted harvest on boards. From behind one sees only what holds it up.
  const boards = (isFront) => landProp(66, 46, (part) => {
    if (!isFront) {
      [12, 50].forEach((x) => { part.line(x, 45, x - 9, 30, wood[2]); part.line(x + 1, 45, x - 8, 30, wood[3]); });
      part.rect(1, 4, 64, 36, wood[2]);
      for (let x = 1; x < 65; x += 8) part.rect(x, 4, 1, 36, wood[1]);
      [10, 31].forEach((y) => { part.rect(1, y, 64, 4, wood[3]); part.rect(1, y + 3, 64, 1, wood[1]); });
      return;
    }
    part.rect(1, 4, 64, 36, blue[4]);
    part.blob(54, 11, 5, 5, gold, 0.3);
    for (let x = 1; x < 65; x += 1) part.rect(x, 24 + Math.round(2 * Math.sin(x * 0.16)), 1, 16 - Math.round(2 * Math.sin(x * 0.16)), x % 4 < 2 ? gold[3] : gold[2]);
    part.blob(15, 21, 8, 7, PALETTE.red, 0.1);
    [[13, 19], [18, 22]].forEach(([x, y]) => part.dot(x, y, '#ffffff'));
    [8, 56].forEach((x) => part.rect(x, 40, 3, 6, wood[2]));
  });
  const farCastle = (ramp, roof) => landProp(54, 52, (part) => {
    [[4, 20, 10, 30], [40, 16, 10, 34], [20, 8, 13, 42]].forEach(([x, y, wide, high]) => {
      part.shape([[x, y], [x + wide, y], [x + wide, y + high], [x, y + high]], ramp, 0.1);
      part.shape([[x - 2, y], [x + wide / 2, y - 9], [x + wide / 2 + 1, y - 9], [x + wide + 2, y]], roof, 0.1);
      part.rect(x + wide / 2 - 1, y + 7, 2, 4, ramp[0]);
    });
    part.shape([[2, 32], [52, 32], [52, 51], [2, 51]], ramp, 0.05);
  });

  // ---- the ground of a land with its road
  const ground = (brush, ramp, road, { top = 77, wave = 1.2 } = {}) => {
    brush.hill((x) => top - wave * landWave(x, 4) - wave * 0.5 * landWave(x, 11), ramp, { deep: 40, tint: 0.3 });
    brush.specks(60, 12, top + 3, 86, [ramp[0], ramp[3]]);
    brush.road(road, ramp);
  };
  const castleRidge = (draw) => ({ ...farRidge(draw), top: 8, height: 66 });
  const snowyRidge = farRidge((brush) => {
    [[30, 92, 40], [128, 120, 50], [232, 86, 36], [330, 130, 52]].forEach(([x, width, height]) => brush.place(mountain(width, height), x, 78));
  });
  const snowyHills = farHills((brush, season) => {
    const top = (x) => 60 - 4 * landWave(x, 2, 1) - 2 * landWave(x, 5);
    brush.scatter([firTree(season, 20), firTree(season, 26)], 16, 33, (x) => top(x) + 3);
    brush.hill(top, hazed(SNOW.slice(1), 0.1), { bottom: 86, deep: 34 });
  });
  const seaBehind = (sails) => farRidge((brush) => {
    water(brush, 52, 74, SEA, 71);
    sails.forEach(([x, y], i) => brush.place(smallBoat(i % 2 ? PALETTE.red : PALETTE.white), x, y));
  });

  Object.assign(LANDS, {
    wood: {
      skies: [mixColors(green[0], purple[0], 0.4), mixColors(green[0], blue[0], 0.3), green[1], mixColors(green[1], leaf[2], 0.6)],
      isCloudless: true,
      layers: [
        farRidge((brush) => {
          brush.scatter([trunk(4, 40, [green[0], green[1], mixColors(green[1], leaf[2], 0.35), green[1]])], 26, 51, () => 74);
          brush.hill((x) => 62 - 3 * landWave(x, 5), hazed(DEEP_WOOD, 0.12, leaf[2]), { bottom: 74 });
        }),
        { speed: 0.3, top: -CEILING_HEIGHT, height: 92, draw: (brush) => {
          brush.scatter([trunk(8, 88, [green[0], mixColors(green[0], brown[1], 0.5), mixColors(green[1], brown[2], 0.4), green[1]])], 15, 52, () => 78);
          brush.scatter([canopy([green[0], green[0], leaf[0], green[1]])], 9, 58, (x, i) => 21 + (i % 3) * 3, 0.4);
          brush.scatter([fern()], 24, 53, () => 79);
        } },
        { speed: 1, top: -CEILING_HEIGHT, height: VIEW.height + CEILING_HEIGHT, draw: (brush) => {
          brush.scatter([trunk(15, 92), trunk(19, 92)], 7, 54, () => 84, 0.5);
          brush.scatter([canopy([green[0], leaf[0], green[1], leaf[1]])], 7, 57, (x, i) => 16 + (i % 3) * 3, 0.4);
          ground(brush, DEEP_WOOD, [PALETTE.dirt[0], PALETTE.dirt[1], PALETTE.dirt[2], mixColors(PALETTE.dirt[2], PALETTE.dirt[3], 0.5), PALETTE.dirt[3]]);
          brush.scatter([mushroom(), fern(), bush('summer'), fern()], 15, 55, () => 87);
        } },
        foreground((brush) => brush.scatter([fern(), fern(), mushroom()], 14, 56, (x, i) => 113 + (i % 2))),
      ],
      watchers: [{ kind: 'owl', x: 60, y: 60 }, { kind: 'owl', x: 214, y: 54 }, { kind: 'owl', x: 356, y: 62 }],
    },
    river: {
      layers: [
        ...LANDS.hills.layers.slice(0, 2),
        nearHills((brush, season) => {
          brush.scatter([poplar(season), roundTree(season), poplar(season)], 11, 61, () => 71);
          brush.hill((x) => 66 - 1.5 * landWave(x, 5), hazed(MEADOWS[season], 0.06), { bottom: 74 });
        }),
        { speed: 0.8, top: 68, height: 22, draw: (brush) => water(brush, 68, 90, SEA, 62) },
        field((brush, season) => {
          ground(brush, MEADOWS[season], isSnowyIn(season) ? SNOW_ROAD : DIRT_ROAD, { top: 82, wave: 0.8 });
          brush.scatter([reeds(MEADOWS[season]), reeds(PALETTE.leaf, 20), bush(season)], 17, 63, () => 86);
        }),
        foreground((brush, season) => drawRoadside(brush, season, MEADOWS[season])),
      ],
      watchers: [{ kind: 'gull', x: 30, y: 85 }, { kind: 'hare', x: 176, y: 86 }, { kind: 'gull', x: 300, y: 85 }],
    },
    heath: {
      layers: [
        farRidge((brush) => brush.hill((x) => 48 - 4 * landWave(x, 2, 1) - 2 * landWave(x, 5), hazed(HEATHER, 0.45), { bottom: 74 })),
        farHills((brush) => {
          const top = (x) => 58 - 4 * landWave(x, 3, 2) - 2 * landWave(x, 7);
          brush.hill(top, hazed(HEATHER, 0.22), { bottom: 86, deep: 30 });
          brush.place(windmill(), 110, top(110) + 3);
          brush.place(windmill(), 300, top(300) + 3);
        }),
        nearHills((brush, season) => {
          const top = (x) => 69 - 3 * landWave(x, 2, 4) - 1.5 * landWave(x, 9);
          brush.scatter([seaPine(), bush(season)], 6, 64, (x) => top(x) + 4);
          brush.hill(top, hazed(HEATHER, 0.04), { bottom: 82, deep: 22 });
        }),
        field((brush, season) => {
          ground(brush, HEATHER, DIRT_ROAD);
          brush.scatter([bush(season), fieldStone(isSnowyIn(season)), flowerTuft('summer', PALETTE.purple[4]), flowerTuft('summer', PALETTE.pink[3])], 21, 65, () => 87);
          brush.place(milestone(), 204, 87);
        }),
        foreground((brush) => {
          brush.scatter([flowerTuft('summer', PALETTE.purple[4]), flowerTuft('summer', PALETTE.pink[3]), fieldStone(false)], 16, 66, () => 113);
        }),
      ],
      watchers: [{ kind: 'sheep', x: 66, y: 84 }, { kind: 'hare', x: 168, y: 85 }, { kind: 'sheep', x: 312, y: 83 }],
    },
    dunes: {
      ownSeason: 'summer',
      layers: [
        seaBehind([[60, 56], [170, 60], [310, 55]]),
        farHills((brush) => brush.hill((x) => 66 - 7 * landWave(x, 3, 2) - 2 * landWave(x, 7), hazed(DUNES, 0.2), { bottom: 86, deep: 34 })),
        nearHills((brush) => {
          const top = (x) => 72 - 5 * landWave(x, 2, 4) - 2 * landWave(x, 5);
          brush.scatter([reeds(PALETTE.leaf, 11)], 16, 67, (x) => top(x) + 2);
          brush.hill(top, DUNES, { bottom: 82, deep: 24 });
        }),
        field((brush) => {
          ground(brush, DUNES, SAND_ROAD);
          brush.scatter([reeds(PALETTE.leaf, 17), reeds(PALETTE.green, 13), fieldStone(false)], 18, 68, () => 87);
          for (let x = 20; x < LAND_LENGTH; x += 104) brush.place(fence(false), x, 85);
        }),
        foreground((brush) => brush.scatter([reeds(PALETTE.leaf, 15), fieldStone(false), reeds(PALETTE.green, 12)], 15, 69, () => 113)),
      ],
      watchers: [{ kind: 'gull', x: 92, y: 84 }, { kind: 'gull', x: 126, y: 71 }, { kind: 'gull', x: 258, y: 85 }],
    },
    pines: {
      ownSeason: 'summer',
      layers: [
        seaBehind([[90, 57], [260, 59]]),
        farHills((brush) => {
          const top = (x) => 68 - 3 * landWave(x, 3, 2);
          brush.scatter([shrunkProp(seaPine())], 18, 72, (x) => top(x) + 2);
          brush.hill(top, hazed([green[1], leaf[2], grass[2], grass[2]], 0.25), { bottom: 86 });
        }),
        nearHills((brush) => {
          const top = (x) => 73 - 2 * landWave(x, 2, 4);
          brush.scatter([seaPine()], 9, 73, (x) => top(x) + 4);
          brush.hill(top, [leaf[1], leaf[2], grass[2], mixColors(grass[2], plaster[1], 0.4)], { bottom: 82 });
        }),
        { speed: 1, top: -CEILING_HEIGHT, height: VIEW.height + CEILING_HEIGHT, draw: (brush) => {
          brush.scatter([trunk(7, 90, [wood[1], wood[2], brown[3], wood[3]])], 5, 74, () => 82, 0.4);
          brush.scatter([canopy(green)], 5, 74, (x, i) => 14 + (i % 2) * 3, 0.4);
          ground(brush, [leaf[2], mixColors(leaf[2], plaster[0], 0.5), mixColors(grass[2], plaster[1], 0.6), plaster[2]], SAND_ROAD);
          brush.scatter([bush('summer'), fern(), fieldStone(false), fern()], 15, 75, () => 87);
        } },
        foreground((brush) => brush.scatter([fern(), fieldStone(false), reeds(PALETTE.leaf, 11)], 15, 76, () => 113)),
      ],
      watchers: [{ kind: 'hare', x: 84, y: 85 }, { kind: 'gull', x: 226, y: 85 }],
    },
    snow: {
      ownSeason: 'winter', skies: SEASON_SKIES.winter, hasSnowfall: true,
      layers: [
        snowyRidge, snowyHills,
        nearHills((brush, season) => {
          const top = (x) => 69 - 3 * landWave(x, 3, 4) - 1.5 * landWave(x, 8);
          brush.scatter([firTree(season, 34), firTree(season, 42), firTree(season, 28)], 9, 81, (x) => top(x) + 4);
          brush.hill(top, SNOW.slice(1), { bottom: 82 });
        }),
        field((brush, season) => {
          brush.place(firTree(season, 58), 140, 80);
          brush.place(firTree(season, 52), 330, 80);
          ground(brush, SNOW.slice(1), SNOW_ROAD);
          for (let x = 13; x < 96; x += 26) brush.place(fence(true), x + 190, 81);
          brush.scatter([bush(season), fieldStone(true), flowerTuft(season)], 14, 82, () => 87);
          brush.place(milestone(), 52, 87);
        }),
        foreground((brush, season) => brush.scatter([fieldStone(true), flowerTuft(season), bush(season)], 11, 83, () => 114)),
      ],
      watchers: [{ kind: 'hare', x: 96, y: 84 }, { kind: 'hare', x: 264, y: 86 }],
    },
    lake: {
      ownSeason: 'winter', skies: SEASON_SKIES.winter, hasSnowfall: true,
      layers: [
        snowyRidge, snowyHills,
        nearHills((brush, season) => {
          brush.scatter([firTree(season, 24), firTree(season, 30), reeds(PALETTE.wood, 12)], 17, 84, () => 74);
          brush.hill(() => 72, SNOW.slice(1), { bottom: 76 });
        }),
        { speed: 1, top: 74, height: VIEW.height - 74, draw: (brush) => {
          const { layer } = brush;
          for (let y = 74; y < VIEW.height; y += 1) for (let x = 0; x < LAND_LENGTH; x += 1) layer.dot(x, y, toneAt(ICE, 0.4 + ((y - 74) / 38) * 0.35 + 0.1 * landWave(x + y * 3, 5), x, y, 0.7));
          for (let i = 0; i < 26; i += 1) { // cracks
            const [x, y] = [noiseAt(i, 85) * LAND_LENGTH, 78 + noiseAt(i, 86) * 32];
            const [reach, drop] = [8 + noiseAt(i, 87) * 14, (noiseAt(i, 88) - 0.5) * 6];
            layer.line(x, y, x + reach, y + drop, ICE[4]);
            layer.line(x + reach * 0.5, y + drop * 0.5, x + reach * 0.7, y + drop * 0.5 + 4, ICE[1]);
          }
          brush.specks(80, 89, 78, 111, ['#ffffff', ICE[0]], 6);
          brush.scatter([fieldStone(true), reeds(PALETTE.wood, 12)], 7, 90, () => 84);
        } },
        foreground((brush) => brush.scatter([reeds(PALETTE.wood, 15), fieldStone(true)], 9, 91, () => 114)),
      ],
      watchers: [{ kind: 'gull', x: 80, y: 83 }, { kind: 'gull', x: 262, y: 82 }],
    },
    firs: {
      ownSeason: 'winter', skies: [mixColors('#6884b6', purple[1], 0.4), '#7f98c4', '#a9bfdf', '#d2e2f6'], hasSnowfall: true, isCloudless: true,
      layers: [
        farRidge((brush, season) => {
          brush.scatter([firTree(season, 36), firTree(season, 28)], 30, 92, () => 74);
        }),
        { speed: 0.36, top: 4, height: 82, draw: (brush, season) => {
          brush.scatter([firTree(season, 58), firTree(season, 48), firTree(season, 64)], 18, 93, () => 80);
        } },
        { speed: 1, top: 0, height: VIEW.height, draw: (brush, season) => {
          brush.scatter([firTree(season, 78), firTree(season, 70)], 8, 94, () => 84, 0.5);
          ground(brush, SNOW.slice(1), SNOW_ROAD);
          brush.scatter([bush(season), fieldStone(true)], 12, 95, () => 87);
        } },
        foreground((brush, season) => brush.scatter([bush(season), firTree(season, 18), fieldStone(true)], 11, 96, () => 115)),
      ],
      watchers: [{ kind: 'hare', x: 40, y: 85 }, { kind: 'hare', x: 196, y: 85 }, { kind: 'owl', x: 300, y: 52 }],
    },
    // Everything here is new, and everything is a little too green.
    royal: {
      ownSeason: 'summer',
      layers: [
        castleRidge((brush) => {
          brush.hill((x) => 52 - 3 * landWave(x, 2, 1), hazed(PERFECT, 0.55), { bottom: 74 });
          brush.place(farCastle(hazed(PALETTE.plaster, 0.3), hazed(PALETTE.green, 0.3)), 176, 62);
          brush.place(farCastle(hazed(PALETTE.plaster, 0.3), hazed(PALETTE.green, 0.3)), 384, 62);
        }),
        farHills((brush) => brush.hill((x) => 61 - 4 * landWave(x, 4, 2), hazed(PERFECT, 0.26), { bottom: 86 })),
        nearHills((brush, season) => {
          for (let x = 26; x < LAND_LENGTH; x += 52) brush.place(poplar(season), x, 74);
          brush.hill(() => 70, hazed(PERFECT, 0.06), { bottom: 82 });
        }),
        field((brush, season) => {
          ground(brush, PERFECT, [plaster[1], plaster[2], plaster[3], plaster[3], plaster[4]], { wave: 0.4 });
          for (let x = 13; x < LAND_LENGTH; x += 52) brush.place(clippedHedge(season), x, 86);
          [66, 274].forEach((x) => brush.place(kingStatue(), x, 86));
          [144, 196, 352, 404].forEach((x) => brush.place(flagPole(PALETTE.green), x, 86));
        }),
        foreground((brush) => brush.scatter([flowerTuft('summer', PALETTE.red[3]), flowerTuft('summer', '#ffffff')], 26, 97, () => 113, 0)),
      ],
      watchers: [{ kind: 'peacock', x: 92, y: 86 }, { kind: 'peacock', x: 300, y: 86 }],
    },
    // The same country from behind.
    poor: {
      layers: [
        castleRidge((brush) => {
          brush.hill((x) => 54 - 3 * landWave(x, 3, 1), hazed(POOR, 0.45), { bottom: 74 });
          brush.place(farCastle(hazed(PALETTE.plaster, 0.3), hazed(PALETTE.green, 0.3)), 176, 62);
          brush.place(farCastle(hazed(PALETTE.plaster, 0.3), hazed(PALETTE.green, 0.3)), 384, 62);
        }),
        farHills((brush) => {
          const top = (x) => 62 - 3 * landWave(x, 3, 2);
          [40, 130, 220, 350].forEach((x, i) => brush.place(shrunkProp(boards(i === 1)), x, top(x) + 3));
          brush.hill(top, hazed(POOR, 0.2), { bottom: 86 });
        }),
        nearHills((brush) => {
          const top = (x) => 71 - 2 * landWave(x, 4, 4);
          brush.scatter([bareTree()], 5, 98, (x) => top(x) + 4);
          brush.hill(top, hazed(POOR, 0.06), { bottom: 82 });
        }),
        field((brush) => {
          [58, 266].forEach((x) => brush.place(boards(false), x, 86));
          brush.place(boards(true), 372, 86);
          ground(brush, POOR, DIRT_ROAD, { top: 79 });
          [58, 266].forEach((x) => brush.place(boards(false), x, 86));
          for (let x = 140; x < 200; x += 26) brush.place(fence(false), x, 86);
          brush.scatter([fieldStone(false), reeds(PALETTE.wood, 9)], 13, 99, () => 88);
        }),
        foreground((brush) => brush.scatter([fieldStone(false), reeds(PALETTE.wood, 11)], 13, 100, () => 113)),
      ],
      watchers: [{ kind: 'hare', x: 222, y: 85 }],
    },
  });
}
