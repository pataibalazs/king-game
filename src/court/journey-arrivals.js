// What waits at the end of the way, see JOURNEYS.scene. An arrival is a land of its own, made for one place where the carriage
// comes to stand in the evening. How it looks there depends on the end of the journey: "kind" is the last cell of its row.
//
// ROAD_ARRIVALS.village = {
//   land                         as in LANDS; at(speed, x) says where something has to stand so that it is seen at x in the end
//   people: { kind: [{ who, x, y }] }   who stands there: a name from the people of the journey, or a look of its own
//   lights(kind)                 [{ x, y, width, height, glow }], drawn over the evening
//   sound: { kind: name }        what is heard when he arrives
//   draw(painter, scene), drawLights(painter, scene)   whatever moves (optional). scene: { kind, time, shift, darkness, share }
// }
// On a phone the picture ends at about x = 148, so whatever tells the end stands to the left of that.
const ROAD_ARRIVALS = {};
const ARRIVAL_WAY = 208; // here the carriage stands
const ARRIVAL_LIGHT_SECONDS = 1.6; // until all the lights are on

const at = (speed, x) => x + ARRIVAL_WAY * speed;

class Arrival {
  constructor(name, endName, now) {
    const { ends, people } = JOURNEYS[now.kind];
    this.place = ROAD_ARRIVALS[name];
    this.kind = ends.find((end) => end.name === endName).picture;
    this.land = new Land(this.place.land, kingdom.part('seasons').season);
    this.stop = ARRIVAL_WAY;
    this.time = 0;
    this.lightTime = now.end ? ARRIVAL_LIGHT_SECONDS : 0;
    this.isLighting = Boolean(now.end);
    this.lights = this.place.lights(this.kind);
    const isAboard = ({ who }) => who === now.guest;
    this.people = (this.place.people[this.kind] ?? []).filter((person) => !isAboard(person)).map(({ who, look, x, y = 91 }) => {
      const visitor = new Visitor({ look: look ?? people[who].look }, x, y);
      return Object.assign(visitor, { spot: x, y });
    });
  }

  // The lights go on when the carriage stands, one after the other.
  celebrate() {
    this.isLighting = true;
    const isGood = this.kind !== 'dark';
    if (isGood) this.people.forEach((visitor) => visitor.react('happy'));
    const { sound: sounds = {} } = this.place;
    if (sounds[this.kind]) sound.play(sounds[this.kind], { volume: 0.35, delay: 0.4 });
  }

  update(delta) {
    this.time += delta;
    if (this.isLighting) this.lightTime += delta;
    this.people.forEach((visitor) => visitor.update(delta));
  }

  sceneAt(way, darkness = 0) {
    return { kind: this.kind, time: this.time, shift: ARRIVAL_WAY - way, darkness, share: shareOf(this.lightTime, 0, ARRIVAL_LIGHT_SECONDS) };
  }

  drawBehind(painter, way) {
    this.place.draw?.(painter, this.sceneAt(way));
  }

  drawPeople(painter, way) {
    const { levels } = kingdom.game;
    this.people.forEach((visitor) => {
      visitor.placeAt(visitor.spot + ARRIVAL_WAY - way);
      if (visitor.x < VIEW.width + 20) visitor.draw(painter, levels, { dim: 0, lit: 0 });
    });
  }

  drawLights(painter, way, darkness) {
    const scene = this.sceneAt(way, darkness);
    this.lights.forEach(({ x, y, width = 2, height = 2, glow = 9, speed = 1, isEarly = false }, i) => {
      const strength = isEarly ? 1 : smooth(shareOf(scene.share * this.lights.length, i * 0.7, 2));
      if (strength === 0) return;
      const left = x + scene.shift * speed;
      if (left > VIEW.width + glow) return;
      drawRoadGlow(painter, left + width / 2, y + height / 2, glow, strength);
      painter.rect(left, y, width, height, `rgba(255, 220, 128, ${strength})`);
    });
    this.place.drawLights?.(painter, scene);
  }
}

{
  const { wood, stone, blue, green, purple, plaster, brown, gold, red, white, roof } = PALETTE;
  const HOUSE_WINDOWS = [{ x: 9, y: 40 }, { x: 47, y: 40 }, { x: 29, y: 16 }];

  // A house as high as houses are when people stand in front of them.
  const house = (tiles, { isSnowy = false } = {}) => landProp(68, 72, (part) => {
    part.rect(50, 0, 7, 20, stone[2]);
    part.rect(50, 0, 2, 20, stone[3]);
    if (isSnowy) part.rect(49, 0, 9, 2, SNOW[4]);
    part.shape([[5, 30], [63, 30], [63, 71], [5, 71]], plaster, 0.02);
    for (let row = 0; row < 28; row += 1) {
      const half = 7 + row * 0.98;
      for (let x = Math.round(34 - half); x <= 34 + half; x += 1) part.dot(x, 4 + row, isSnowy && row < 23 ? SNOW[row % 6 === 5 ? 3 : 4] : toneAt(tiles, 0.7 - row * 0.012 - (row % 5 === 4 ? 0.24 : 0) - (x - 34) * 0.004, x, row, 0.5));
    }
    [5, 23, 43, 61].forEach((x) => part.rect(x, 32, 2, 39, wood[2]));
    [32, 52].forEach((y) => part.rect(5, y, 58, 2, wood[2]));
    part.line(7, 70, 22, 54, wood[2]);
    part.line(61, 70, 46, 54, wood[2]);
    part.rect(26, 40, 16, 31, wood[1]);
    part.rect(27, 41, 14, 30, wood[3]);
    [30, 34, 38].forEach((x) => part.rect(x, 41, 1, 30, wood[2]));
    part.dot(39, 57, gold[3]);
    HOUSE_WINDOWS.forEach(({ x, y }) => {
      part.rect(x - 1, y - 1, 12, 12, wood[1]);
      part.rect(x, y, 10, 10, blue[1]);
      part.rect(x + 4, y, 1, 10, wood[1]);
      part.rect(x, y + 4, 10, 1, wood[1]);
      if (isSnowy) part.rect(x - 1, y + 11, 12, 1, SNOW[4]);
    });
  });
  // The four panes of each window, for a house whose middle stands at x with its floor at y.
  const panesOf = (x, y, windows = HOUSE_WINDOWS) => windows.flatMap((window) => [[0, 0], [5, 0], [0, 5], [5, 5]].map(([dx, dy], i) => ({ x: x - 34 + window.x + dx, y: y - 72 + window.y + dy, width: dx ? 5 : 4, height: dy ? 5 : 4, glow: i === 0 ? 13 : 0 })));

  const stake = (draw) => landProp(34, 46, draw);
  const scarecrow = () => stake((part) => {
    part.rect(16, 14, 2, 31, wood[2]);
    part.rect(3, 20, 28, 2, wood[2]);
    part.shape([[8, 18], [26, 18], [24, 35], [10, 35]], red, -0.05);
    part.rect(4, 19, 8, 6, red[2]);
    part.rect(22, 19, 8, 6, red[2]);
    [[1, 21], [2, 24], [31, 21], [30, 24]].forEach(([x, y]) => part.rect(x, y, 3, 1, gold[3]));
    part.blob(17, 11, 6, 6, plaster, 0.08);
    part.map(['y..y..y', 'yyyyyyy', 'YYYYYYY'], { y: gold[3], Y: gold[1] }, 14, 3);
    [[15, 11], [19, 11]].forEach(([x, y]) => part.dot(x, y, OUTLINE));
    part.rect(15, 14, 5, 1, brown[2]);
  });

  // ---- Upper Nod
  const VILLAGE_HOUSES = [{ x: 24, tiles: blue }, { x: 94, tiles: roof }, { x: 176, tiles: roof }];
  const LANTERNS = [128, 138, 148, 158, 168, 178, 188, 198].map((x, i) => ({ x, y: 27 + Math.round(5 * Math.sin(((i + 0.5) / 8) * Math.PI)) }));
  ROAD_ARRIVALS.village = {
    land: {
      layers: [
        ...LANDS.hills.layers.slice(0, 2),
        nearHills((brush, season) => {
          const top = (x) => 67 - 3 * landWave(x, 3, 4);
          brush.scatter([roundTree(season), poplar(season)], 9, 41, (x) => top(x) + 5);
          brush.hill(top, hazed(MEADOWS[season], 0.08), { bottom: 82, deep: 24 });
        }),
        { speed: 1, top: 6, height: VIEW.height - 6, draw: (brush, season) => {
          const isSnowy = isSnowyIn(season);
          brush.hill((x) => 80 - landWave(x, 4), MEADOWS[season], { deep: 40, tint: 0.3 });
          VILLAGE_HOUSES.forEach(({ x, tiles }) => brush.place(house(tiles, { isSnowy }), at(1, x), 87));
          brush.place(roundTree(season, 1), at(1, -36), 86);
          brush.place(flagPole(red), at(1, 136), 87);
          brush.road(isSnowy ? SNOW_ROAD : DIRT_ROAD, MEADOWS[season]);
          brush.scatter([bush(season), flowerTuft(season, FLOWERS[1])], 9, 44, () => 88);
        } },
        foreground((brush, season) => drawRoadside(brush, season, MEADOWS[season])),
      ],
    },
    people: {
      bright: [{ who: 'girls', x: 158, y: 90 }, { who: 'dot', x: 192, y: 89 }, { who: 'perkin', x: 134, y: 92 }, { look: { id: 'journey-nodder', build: 'round', hair: 'brown', beard: 'brown', top: 'blue', legs: 'brown', hat: 'straw' }, x: 184, y: 94 }],
      dark: [{ who: 'perkin', x: 186, y: 91 }],
    },
    sound: { bright: 'cheer', dark: 'hoots' },
    lights: (kind) => (kind === 'bright' ? [...panesOf(94, 87), ...panesOf(176, 87), ...LANTERNS.map((lantern) => ({ ...lantern, width: 3, height: 3, glow: 6 })), ...panesOf(24, 87)] : panesOf(176, 87, HOUSE_WINDOWS.slice(2))),
    draw(painter, { kind, shift }) {
      if (kind === 'dark') painter.stamp(this.scarecrow ??= scarecrow(), 124 + shift, 44);
      else {
        painter.rect(127 + shift, 27, 72, 0.6, wood[1]);
        LANTERNS.forEach(({ x, y }) => { painter.rect(x + 1 + shift, 27, 0.6, y - 27, wood[1]); painter.rect(x + shift, y, 3, 3, red[3]); });
      }
    },
  };

  // ---- the sea in the evening
  const EVENING_SEA = [blue[0], blue[1], mixColors(blue[1], purple[3], 0.35), mixColors(blue[2], PALETTE.orange[3], 0.35), PALETTE.orange[4]];
  const TOWER = { x: 154, lamp: 17 };
  const BOATS = [{ x: 108, y: 61 }, { x: 88, y: 56 }, { x: 178, y: 59 }, { x: 54, y: 57 }];
  const lighthouse = () => landProp(56, 82, (part) => {
    part.blob(28, 82, 27, 14, stone, -0.02);
    part.shape([[20, 20], [36, 20], [41, 72], [15, 72]], white, 0.02);
    [[28, 10], [46, 11], [64, 8]].forEach(([y, high]) => {
      const spread = (y - 20) * 0.096;
      part.shape([[20 - spread, y], [36 + spread, y], [36 + spread + high * 0.096, y + high], [20 - spread - high * 0.096, y + high]], red, 0.04);
    });
    part.rect(17, 18, 22, 3, stone[1]);
    part.rect(17, 15, 22, 1, stone[2]);
    [17, 24, 31, 38].forEach((x) => part.rect(x, 15, 1, 4, stone[2]));
    part.rect(22, 7, 12, 11, blue[1]);
    [22, 27, 33].forEach((x) => part.rect(x, 7, 1, 11, stone[1]));
    part.shape([[20, 7], [27, 1], [29, 1], [36, 7]], red, 0.08);
    part.rect(25, 60, 7, 12, wood[1]);
    [[27, 41], [27, 56]].forEach(([x, y]) => part.rect(x, y, 3, 4, blue[1]));
  });
  const boatPicture = (tiles) => landProp(18, 17, (part) => {
    part.shape([[1, 11], [17, 11], [14, 16], [4, 16]], wood, 0.02);
    part.rect(8, 1, 1, 10, wood[2]);
    part.shape([[9, 2], [16, 10], [9, 10]], tiles, 0.12);
  });

  // The light goes round: it gets long, short, and long again on the other side.
  function drawLighthouseBeam(painter, x, y, time, strength) {
    const reach = Math.cos(time * 1.1);
    const length = Math.abs(reach) * 150;
    const side = Math.sign(reach) || 1;
    for (let i = 0; i < length; i += 2) {
      const half = 1.5 + i * 0.085;
      painter.rect(side > 0 ? x + i : x - i - 2, y - half, 2, half * 2, `rgba(255, 236, 160, ${strength * 0.42 * (1 - i / 160)})`);
    }
    drawRoadGlow(painter, x, y, 15, strength * (1.2 - Math.abs(reach) * 0.4));
  }

  function drawBonfire(painter, x, y, time) {
    drawRoadGlow(painter, x, y - 10, 38, 1, '255, 150, 70');
    [[-12, 2], [-3, 3], [5, 2]].forEach(([left, high]) => painter.rect(x + left, y - high, 9, 3, wood[2]));
    const flames = [[-9, 12, 0], [-5, 20, 2], [-1, 25, 5], [3, 17, 4], [7, 11, 1]];
    [[red[3], 1], [PALETTE.orange[3], 0.72], [gold[4], 0.4]].forEach(([color, size]) => flames.forEach(([left, high, phase]) => {
      const lively = wantsLessMotion.matches ? high : high * (0.82 + 0.2 * Math.sin(Math.floor(time * 9) * 1.7 + phase * 2.1));
      const tall = Math.round(lively * size);
      painter.rect(x + left, y - 2 - tall, Math.max(1, Math.round(5 * size)), tall, color);
    }));
  }

  ROAD_ARRIVALS.sea = {
    land: {
      ownSeason: 'summer',
      skies: ['#3b4a94', mixColors(blue[2], purple[4], 0.5), PALETTE.orange[4], '#ffd9a0'],
      layers: [
        farRidge((brush) => {
          const { layer } = brush;
          for (let y = 53; y < 74; y += 1) for (let x = 0; x < LAND_LENGTH; x += 1) layer.dot(x, y, toneAt(EVENING_SEA, 0.78 - ((y - 53) / 21) * 0.5, x, y, 0.8));
          brush.specks(90, 71, 54, 74, [PALETTE.orange[4], '#ffe9b8', blue[1]], 6);
        }),
        { speed: 0.3, top: 66, height: 26, draw: (brush) => {
          const { layer } = brush;
          for (let y = 68; y < 90; y += 1) for (let x = 0; x < LAND_LENGTH; x += 1) layer.dot(x, y, toneAt(EVENING_SEA, 0.42 - ((y - 68) / 22) * 0.2 + 0.08 * landWave(x + y * 5, 9), x, y, 0.7));
          brush.specks(70, 72, 69, 88, [PALETTE.orange[4], blue[2]], 7);
        } },
        { speed: 1, top: 2, height: VIEW.height - 2, draw: (brush) => {
          brush.hill((x) => 84 - 1.5 * landWave(x, 3) - landWave(x, 7), [plaster[0], plaster[1], plaster[2], plaster[3]], { deep: 40, tint: 0.3 });
          brush.place(lighthouse(), at(1, TOWER.x), 88);
          brush.road(SAND_ROAD, [plaster[0], plaster[1], plaster[2], plaster[3]]);
          brush.scatter([fieldStone(false), reeds(PALETTE.leaf, 14)], 9, 73, () => 88);
        } },
        foreground((brush) => brush.scatter([reeds(PALETTE.leaf, 14), fieldStone(false)], 13, 74, () => 113)),
      ],
      watchers: [{ kind: 'gull', x: at(1, 128), y: 90 }],
    },
    people: { light: [{ who: 'merrow', x: 133, y: 92 }, { who: 'wilma', x: 188, y: 92 }], fire: [{ who: 'merrow', x: 168, y: 92 }, { who: 'wilma', x: 200, y: 94 }], dark: [{ who: 'merrow', x: 134, y: 92 }, { who: 'wilma', x: 196, y: 93 }] },
    sound: { light: 'shipbell', fire: 'flame', dark: 'wave' },
    lights: (kind) => (kind === 'dark' ? BOATS.slice(0, 1) : BOATS).map(({ x, y }) => ({ x: x + 7, y: y - 16, glow: 6, speed: 0.05 })),
    draw(painter, { kind, time, shift }) {
      this.boats ??= [boatPicture(red), boatPicture(white)];
      const boats = kind === 'dark' ? BOATS.slice(0, 1) : BOATS;
      const rock = wantsLessMotion.matches ? 0 : 1;
      boats.forEach(({ x, y }, i) => painter.stamp(this.boats[i % 2], x + shift * 0.05, y - 15 + rock * 0.8 * Math.sin(time * 1.3 + i * 2)));
    },
    drawLights(painter, { kind, time, shift, share }) {
      if (kind === 'light' && share > 0) drawLighthouseBeam(painter, TOWER.x + shift, TOWER.lamp, wantsLessMotion.matches ? 2.86 : time, share);
      if (kind === 'fire' && share > 0) drawBonfire(painter, 140 + shift, 94, time);
    },
  };

  // ---- the lonely house in the snow
  const HUT = { x: 156, y: 88 };
  const smokeAt = (painter, x, y, time) => {
    for (let i = 0; i < 6; i += 1) {
      const age = wantsLessMotion.matches ? i / 6 : (time * 0.16 + i / 6) % 1;
      const size = 2 + age * 5;
      painter.rect(x + 7 * age + 1.5 * Math.sin(age * 7 + i), y - 28 * age, size, size * 0.8, `rgba(238, 240, 250, ${0.55 * (1 - age)})`);
    }
  };
  ROAD_ARRIVALS.house = {
    land: {
      ownSeason: 'winter', hasSnowfall: true, skies: ['#31366e', '#5166a0', '#8fa6cf', '#d8cfe6'],
      layers: [
        ...LANDS.snow.layers.slice(0, 2),
        nearHills((brush, season) => {
          brush.scatter([firTree(season, 34), firTree(season, 44)], 7, 85, () => 74);
          brush.hill((x) => 70 - 3 * landWave(x, 2, 3), SNOW.slice(1), { bottom: 82 });
        }),
        { speed: 1, top: 6, height: VIEW.height - 6, draw: (brush, season) => {
          brush.hill((x) => 80 - 1.5 * landWave(x, 3), SNOW.slice(1), { deep: 40, tint: 0.3 });
          brush.place(house(roof, { isSnowy: true }), at(1, HUT.x), HUT.y);
          brush.place(firTree(season, 62), at(1, 98), 86);
          brush.place(firTree(season, 50), at(1, -30), 86);
          brush.road(SNOW_ROAD, SNOW.slice(1));
          brush.scatter([bush(season), fieldStone(true)], 9, 86, () => 88);
        } },
        foreground((brush, season) => brush.scatter([fieldStone(true), bush(season)], 9, 87, () => 114)),
      ],
    },
    people: { light: [{ who: 'marit', x: 134, y: 92 }], full: [{ who: 'marit', x: 134, y: 92 }, { who: 'ansgar', x: 182, y: 92 }], dark: [{ who: 'ansgar', x: 134, y: 92 }] },
    sound: { light: 'storyend', full: 'lute', dark: 'icewind' },
    lights: (kind) => {
      const seen = { light: HOUSE_WINDOWS.slice(0, 1), full: HOUSE_WINDOWS, dark: [] }[kind];
      return panesOf(HUT.x, HUT.y, seen).map((pane) => ({ ...pane, isEarly: pane.x < HUT.x - 18 }));
    },
    draw(painter, { kind, time, shift }) {
      if (kind !== 'dark') smokeAt(painter, HUT.x + 18 + shift, HUT.y - 72, time);
    },
  };

  // ---- the castle next door: a high wall of boards, and a small house behind it
  const CASTLE_WINDOWS = [{ x: 18, y: 44 }, { x: 44, y: 44 }, { x: 98, y: 44 }, { x: 18, y: 26 }, { x: 98, y: 26 }];
  const CASTLE = { x: 156, width: 124, height: 86 };
  const boardCastle = () => landProp(CASTLE.width, CASTLE.height, (part) => {
    const paper = [plaster[1], plaster[2], plaster[3], plaster[4]];
    [[6, 18, 30], [88, 18, 30]].forEach(([x, y, wide]) => {
      part.shape([[x, y], [x + wide, y], [x + wide, 86], [x, 86]], paper, 0.05);
      part.shape([[x - 3, y], [x + wide / 2, 1], [x + wide / 2 + 1, 1], [x + wide + 3, y]], green, 0.06);
    });
    part.shape([[34, 34], [90, 34], [90, 86], [34, 86]], paper, 0.02);
    for (let x = 35; x < 88; x += 10) part.rect(x, 29, 6, 6, paper[2]);
    for (let i = 0; i < 26; i += 1) part.rect(8 + noiseAt(i, 1) * 106, 38 + noiseAt(i, 2) * 44, 5, 1, paper[0]); // painted stones
    CASTLE_WINDOWS.forEach(({ x, y }) => { part.rect(x - 1, y - 1, 8, 12, wood[1]); part.rect(x, y, 6, 10, blue[1]); });
    part.shape([[56, 58], [76, 58], [78, 86], [54, 86]], wood, -0.02);
    part.rect(60, 54, 12, 5, wood[2]);
    part.line(112, 85, 122, 60, wood[3]); // what holds it up
    part.line(113, 85, 123, 60, wood[1]);
  });
  ROAD_ARRIVALS.castle = {
    land: {
      ownSeason: 'summer',
      layers: [
        ...LANDS.royal.layers.slice(1, 3),
        { speed: 1, top: 0, height: VIEW.height, draw: (brush, season) => {
          const lawn = [green[2], PALETTE.grass[2], mixColors(PALETTE.grass[2], PALETTE.grass[3], 0.6), PALETTE.grass[3]];
          brush.hill(() => 79, lawn, { deep: 40, tint: 0.3 });
          brush.place(boardCastle(), at(1, CASTLE.x), 87);
          [-20, 32, 72].forEach((x) => brush.place(clippedHedge(season), at(1, x), 87));
          brush.place(kingStatue(), at(1, 8), 87);
          brush.road([plaster[1], plaster[2], plaster[3], plaster[3], plaster[4]], lawn);
        } },
        foreground((brush) => brush.scatter([flowerTuft('summer', red[3]), flowerTuft('summer', '#ffffff')], 26, 97, () => 113, 0)),
      ],
      watchers: [{ kind: 'peacock', x: at(1, 86), y: 87 }],
    },
    people: { bright: [{ who: 'osric', x: 134, y: 92 }, { who: 'ida', x: 160, y: 91 }, { who: 'herald', x: 194, y: 92 }], dark: [{ who: 'herald', x: 192, y: 92 }] },
    sound: { bright: 'fanfare', dark: 'gasp' },
    lights: (kind) => {
      const left = CASTLE.x - CASTLE.width / 2;
      const windows = kind === 'bright' ? CASTLE_WINDOWS : CASTLE_WINDOWS.slice(4);
      return windows.map(({ x, y }) => ({ x: left + x, y: 87 - CASTLE.height + y, width: 6, height: 10, glow: 12 }));
    },
    draw(painter, { kind, shift }) {
      if (kind !== 'dark') return;
      this.curtain ??= STOP_PROPS.curtain.draw();
      painter.stamp(this.curtain, 118 + shift, 91 - this.curtain.height);
    },
  };
}
