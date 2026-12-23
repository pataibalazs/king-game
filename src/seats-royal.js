// Twenty royal seats. back is drawn behind the king, front before him; both get richer with the gold level.
// ---- church pulpit: a round tub on a slim foot, a small roof above
const pulpit = {
  shadow: 34,
  id: 'pulpit', title: 'Church Pulpit', seat: 67, hasThrone: false,
  back(layer, base, look) {
    layer.outlined((part) => {
      part.rect(MID - 9, 22, 18, 40, look.cloth[2]);
      part.rect(MID - 9, 22, 2, 40, look.cloth[1]);
      part.rect(MID + 7, 22, 2, 40, look.cloth[1]);
      drawLedge(part, MID - 19, 19, 38, 4, look.trim);
      drawLedge(part, MID - 14, 15, 28, 4, look.body);
      drawLedge(part, MID - 7, 12, 14, 3, look.trim);
    });
    layer.outlined((part) => {
      for (let i = 0; i < 6; i += 1) {
        const top = 62 + i * 6;
        if (top >= base) return;
        part.rect(MID - 20 - i * 4, top, 5, base - top, look.body[2]);
        part.rect(MID - 20 - i * 4, top, 5, 1, look.body[4]);
      }
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      part.shape([[MID - 5, 76], [MID + 5, 76], [MID + 5, base - 4], [MID - 5, base - 4]], look.body);
      drawLedge(part, MID - 12, base - 4, 24, 4, look.trim);
      part.shape([[MID - 13, 74], [MID + 13, 74], [MID + 6, 80], [MID - 6, 80]], look.body, -0.1);
      part.rect(MID - 17, 58, 34, 16, look.body[3]);
      part.rect(MID + 9, 58, 8, 16, look.body[2]);
      drawInset(part, MID - 15, 60, 6, 12, look);
      drawInset(part, MID - 7, 60, 14, 12, { ...look, gem: null });
      drawInset(part, MID + 10, 60, 5, 12, { ...look, gem: null });
      drawLedge(part, MID - 19, 55, 38, 3, look.trim);
      drawLedge(part, MID - 17, 73, 34, 2, look.trim);
      drawCrest(part, MID - 5, 61, look);
      if (look.isBroken) breakEdge(part, [[MID - 19, 55, 4, 2], [MID + 8, 55, 3, 1]]);
    });
  },
};

// ---- a judge's bench: a long, high desk
const bench = {
  id: 'bench', title: "Judge's Bench", seat: 72,
  front(layer, base, look) {
    layer.outlined((part) => {
      part.rect(10, 59, 72, base - 59, look.body[3]);
      drawPanelRow(part, 11, 65, 22, base - 72, 2, look);
      drawPanelRow(part, 59, 65, 22, base - 72, 2, look);
      part.rect(33, 62, 26, base - 62, look.body[3]);
      part.rect(33, 62, 1, base - 62, look.body[4]);
      part.rect(58, 62, 1, base - 62, look.body[1]);
      drawInset(part, 35, 65, 22, base - 72, { ...look, gem: null });
      drawCrest(part, MID - 5, 67, look);
      drawLedge(part, 7, 57, 78, 4, look.trim);
      drawLedge(part, 8, base - 5, 76, 5, look.trim);
      if (look.isBroken) breakEdge(part, [[7, 57, 5, 2], [66, 57, 3, 1], [40, base - 2, 6, 2]]);
    });
    layer.outlined((part) => {
      part.rect(66, 55, 10, 2, PALETTE.white[3]);
      part.rect(67, 54, 9, 1, PALETTE.white[4]);
      part.rect(13, 50, 3, 7, PALETTE.white[3]);
      part.rect(14, 48, 1, 2, PALETTE.orange[4]);
      part.rect(20, 52, 7, 4, PALETTE.brown[3]);
      part.rect(20, 52, 7, 1, PALETTE.brown[4]);
      part.rect(27, 53, 5, 1, PALETTE.brown[4]);
    });
  },
};

// ---- a speaker's stand with a big coat of arms, wide steps under it
const stand = {
  id: 'stand', title: "Speaker's Stand", seat: 68,
  back(layer, base, look) {
    layer.outlined((part) => {
      const rise = (base - 67) / 3;
      for (let i = 0; i < 3; i += 1) {
        const top = Math.round(67 + i * rise);
        const end = Math.round(67 + (i + 1) * rise);
        const half = 26 + i * 5;
        drawLedge(part, MID - half, top, half * 2, end - top, look.body);
      }
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      part.shape([[MID - 14, 59], [MID + 14, 59], [MID + 11, base - 6], [MID - 11, base - 6]], look.body, 0.05);
      drawLedge(part, MID - 17, 56, 34, 3, look.trim);
      drawLedge(part, MID - 14, base - 9, 28, 4, look.trim);
      const crestTop = 64;
      part.rect(MID - 7, crestTop - 2, 15, 15, look.body[1]);
      drawCrest(part, MID - 5, crestTop, look);
      if (look.isBroken) breakEdge(part, [[MID - 17, 56, 4, 2], [MID + 9, base - 7, 5, 2]]);
    });
  },
};

// ---- a slim reading stand with a big book, beside the throne
const lectern = {
  id: 'lectern', title: 'Book of Law', seat: 68,
  back(layer, base, look) {
    layer.outlined((part) => {
      const rise = (base - 67) / 4;
      for (let i = 0; i < 4; i += 1) {
        const top = Math.round(67 + i * rise);
        const end = Math.round(67 + (i + 1) * rise);
        const left = MID - 24 - i * 3;
        const width = 58 + i * 5;
        drawLedge(part, left, top, width, end - top, look.body);
        if (look.trim !== look.body) part.rect(left, end - 1, width, 1, look.trim[3]);
      }
      if (look.isBroken) breakEdge(part, [[MID - 24, 67, 4, 2], [MID + 10, 73, 4, 2]]);
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      part.rect(71, 52, 3, 20, look.trim[2]);
      part.rect(71, 52, 1, 20, look.trim[4]);
      drawLedge(part, 67, 70, 11, 3, look.trim);
      drawLedge(part, 70, 60, 5, 2, look.trim);
      part.map(['............ww', '..........wwwW', '.....w..wwwwWc', '..wwwwwwwwWWc.', '.wwwwwWwWWcc..', 'cWwWWWcccc....', '.cccccc.......', '..ttttttt.....'], { w: PALETTE.white[4], W: PALETTE.white[2], c: look.cloth[2], t: look.trim[3] }, 65, 45);
    });
  },
};

// ---- a stage with stairs that lead down to the people
const sideStairs = {
  id: 'sideStairs', title: 'Side Stairs', seat: 63,
  back(layer, base, look) {
    layer.outlined((part) => {
      const rise = (base - 62) / 5;
      for (let i = 4; i >= 0; i -= 1) {
        const top = Math.round(62 + i * rise);
        const right = 68 + i * 5;
        part.rect(12, top, right - 12, base - top, look.body[2]);
        part.rect(right - 5, top, 5, 1, look.trim[4]);
        part.rect(right - 5, top + 1, 5, 1, look.trim[3]);
        part.rect(right - 1, top + 1, 1, base - top - 1, look.body[1]);
      }
      part.rect(12, 62, 54, base - 62, look.body[3]);
      drawPanelRow(part, 13, 68, 52, base - 75, 4, look);
      drawLedge(part, 10, 62, 58, 4, look.trim);
      drawLedge(part, 10, base - 4, 57, 4, look.trim);
      if (look.isBroken) breakEdge(part, [[10, 62, 5, 2], [32, 62, 3, 1], [72, 69, 3, 2]]);
    });
  },
};

// ---- round steps, seen a little from above
function drawDisc(part, centerX, top, radius, depth, height, look) {
  for (let x = -radius; x < radius; x += 1) {
    const across = (x + 0.5) / radius;
    const bend = Math.sqrt(1 - across * across) * depth;
    const from = Math.round(top - bend);
    const middle = Math.round(top + bend);
    const tone = across < -0.65 ? 2 : across < 0.35 ? 3 : 2;
    part.rect(centerX + x, middle, 1, height, look.body[tone]);
    part.rect(centerX + x, from, 1, middle - from, look.body[4]);
    part.rect(centerX + x, middle, 1, 1, look.trim[3]);
    part.rect(centerX + x, middle + height - 1, 1, 1, look.body[1]);
  }
}
const roundSteps = {
  id: 'roundSteps', title: 'Round Steps', seat: 65,
  back(layer, base, look) {
    const rise = (base - 72) / 3;
    for (let i = 2; i >= 0; i -= 1) {
      const radius = 27 + i * 6;
      const top = 65 + Math.round(i * rise);
      layer.outlined((part) => drawDisc(part, MID, top, radius, 4 + i, Math.ceil(rise) + 1, look));
    }
  },
};

// ---- a balcony on the wall
const balcony = {
  id: 'balcony', title: 'Balcony', seat: 65,
  back(layer, base, look) {
    const wall = seatMaterials[look.isBroken ? 0 : 2];
    layer.outlined((part) => {
      part.rect(30, 68, 32, 15, wall.body[2]);
      part.rect(35, 72, 22, 11, PALETTE.black[1]);
      part.rect(37, 70, 18, 2, PALETTE.black[1]);
      part.rect(44, 73, 1, 10, PALETTE.black[2]);
    });
    layer.outlined((part) => {
      [[14, 1], [74, -1]].forEach(([x, side]) => {
        for (let i = 0; i < 9; i += 1) {
          const width = 12 - i;
          const left = side > 0 ? x : x - width + 6;
          part.rect(left, 70 + i, width, 1, look.body[i < 2 ? 3 : 2]);
        }
        part.rect(side > 0 ? x : x + 3, 79, 3, 3, look.trim[3]);
      });
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      for (let x = 11; x < 80; x += 6) {
        part.rect(x, 58, 3, 7, look.body[3]);
        part.rect(x + 2, 58, 1, 7, look.body[1]);
      }
      drawLedge(part, 8, 55, 76, 3, look.trim);
      drawLedge(part, 7, 65, 78, 5, look.trim);
      if (look.isBroken) breakEdge(part, [[23, 57, 4, 7], [59, 57, 4, 7], [7, 65, 4, 2]]);
    });
    layer.outlined((part) => {
      part.rect(MID - 9, 58, 18, 17, look.cloth[2]);
      part.rect(MID - 9, 58, 18, 1, look.cloth[3]);
      for (let i = 0; i < 9; i += 1) part.rect(MID - 9 + i, 75 + Math.min(i, 5), 18 - i * 2, 1, look.cloth[2]);
      drawCrest(part, MID - 5, 61, { ...look, cloth: look.cloth.map((tone, i) => look.cloth[Math.max(0, i - 1)]) });
    });
  },
};

// ---- the top of a castle tower
const tower = {
  id: 'tower', title: 'Castle Tower', seat: 64,
  front(layer, base, look) {
    layer.outlined((part) => {
      part.rect(18, 66, 56, base - 66, look.body[3]);
      part.rect(18, 66, 3, base - 66, look.body[4]);
      part.rect(64, 66, 10, base - 66, look.body[2]);
      markStones(part, 22, 71, 50, base - 75, look);
      part.rect(13, 61, 66, 7, look.body[3]);
      part.rect(68, 61, 11, 7, look.body[2]);
      part.rect(13, 67, 66, 1, look.body[1]);
      for (let x = 13; x < 79; x += 12) {
        if (x > 30 && x < 55) continue;
        part.rect(x, 54, 7, 7, look.body[3]);
        part.rect(x, 54, 7, 1, look.trim[4]);
        part.rect(x + 6, 55, 1, 6, look.body[1]);
      }
      part.rect(20, 61, 5, 1, look.trim[4]);
      part.rect(68, 61, 5, 1, look.trim[4]);
      part.rect(32, 61, 29, 1, look.trim[4]);
      part.rect(43, 76, 6, 11, PALETTE.black[1]);
      part.rect(44, 75, 4, 1, PALETTE.black[1]);
      drawLedge(part, 15, base - 4, 62, 4, look.body);
      if (look.isBroken) breakEdge(part, [[13, 54, 4, 4], [73, 54, 6, 7], [60, 61, 4, 2]]);
    });
  },
};

// ---- above a gate, the guard stands in it
const gate = {
  id: 'gate', title: 'Castle Gate', seat: 61,
  back(layer, base, look) {
    layer.outlined((part) => {
      part.rect(12, 62, 68, base - 62, look.body[3]);
      part.rect(70, 62, 10, base - 62, look.body[2]);
      markStones(part, 14, 67, 18, base - 72, look);
      markStones(part, 61, 67, 18, base - 72, look);
      for (let x = -13; x < 13; x += 1) {
        const bend = Math.sqrt(1 - ((x + 0.5) / 13) ** 2) * 9;
        const top = Math.round(78 - bend);
        part.rect(MID + x, top, 1, base - top, look.trim === look.body ? look.body[4] : look.trim[3]);
      }
      for (let x = -10; x < 10; x += 1) {
        const bend = Math.sqrt(1 - ((x + 0.5) / 10) ** 2) * 7;
        const top = Math.round(79 - bend);
        part.rect(MID + x, top, 1, base - top, PALETTE.black[1]);
      }
      [-7, -1, 5].forEach((x) => part.rect(MID + x, 73, 1, 7, PALETTE.black[4]));
      part.rect(MID - 9, 77, 18, 1, PALETTE.black[4]);
      drawLedge(part, 8, 60, 76, 5, look.trim);
      if (look.isBroken) breakEdge(part, [[8, 60, 5, 2], [66, 60, 4, 1]]);
    });
  },
};

// ---- a royal tent roof over the throne
const canopy = {
  id: 'canopy', title: 'Royal Canopy', seat: 72,
  back(layer, base, look) {
    layer.outlined((part) => {
      const rise = (base - 71) / 3;
      for (let i = 0; i < 3; i += 1) {
        const top = Math.round(71 + i * rise);
        const end = Math.round(71 + (i + 1) * rise);
        const half = 32 + i * 4;
        drawLedge(part, MID - half, top, half * 2, end - top, look.body);
        if (look.trim !== look.body) part.rect(MID - half, end - 1, half * 2, 1, look.trim[3]);
      }
      if (look.isBroken) breakEdge(part, [[14, 71, 5, 2], [52, 79, 5, 2]]);
    });
    layer.outlined((part) => {
      part.rect(19, 24, 54, 34, look.cloth[1]);
      for (let x = 21; x < 72; x += 6) part.rect(x, 24, 2, 34, look.cloth[2]);
      part.rect(19, 57, 54, 1, look.trim[3]);
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      [17, 71].forEach((x) => {
        part.rect(x, 24, 4, 46, look.trim[3]);
        part.rect(x, 24, 1, 46, look.trim[4]);
        part.rect(x + 3, 24, 1, 46, look.trim[1]);
        drawLedge(part, x - 2, 68, 8, 4, look.trim);
      });
    });
    layer.outlined((part) => {
      part.shape([[38, 11], [54, 11], [78, 20], [14, 20]], look.cloth, 0.05);
      drawLedge(part, 13, 19, 66, 3, look.trim);
      for (let i = 0; i < 11; i += 1) {
        const x = 13 + i * 6;
        const tone = look.cloth[i % 2 === 0 ? 2 : 3];
        part.rect(x, 22, 6, 3, tone);
        part.rect(x + 1, 25, 4, 1, tone);
        part.rect(x + 2, 26, 2, 1, look.trim[4]);
      }
      drawLedge(part, MID - 4, 9, 8, 3, look.trim);
      if (look.isBroken) breakEdge(part, [[25, 22, 6, 5], [61, 24, 6, 3]]);
    });
  },
};

// ---- two stone lions guard him
const LION_ROWS = [
  '..bb......bb..', '..bmmmmmmmmb..', '.mmmffffffmmm.', '.mmffffffffmm.', 'mmmfEffffEfmmm', 'mmmffffffffmmm', 'mmmfffnnfffmmm', '.mmmffnnffmmm.',
  '.mmmmffffmmmm.', '..mmmmmmmmmm..', '...bmmmmmmb...', '...bbmmmmbb...', '..bbbbmmbbbb..', '..bBbbbbbbBb..', '..bBbbBBbbBb..', '.bbbbbBBbbbbb.',
];
const lions = {
  id: 'lions', title: 'Two Lions', seat: 66,
  back(layer, base, look) {
    layer.outlined((part) => {
      part.rect(19, 65, 54, base - 65, look.body[3]);
      drawPanelRow(part, 32, 71, 28, base - 78, 2, look);
      drawLedge(part, 16, 65, 60, 4, look.trim);
      drawLedge(part, 12, base - 5, 68, 5, look.trim);
      if (look.isBroken) breakEdge(part, [[16, 65, 6, 2], [40, 65, 3, 1]]);
    });
  },
  front(layer, base, look) {
    const stone = look.isBroken ? PALETTE.stone : look.trim;
    const colors = { m: stone[1], M: stone[2], f: stone[4], n: stone[2], E: OUTLINE, b: stone[3], B: stone[2] };
    const top = base - 23;
    layer.outlined((part) => {
      part.map(LION_ROWS, colors, 13, top);
      part.map(LION_ROWS, colors, 64, top);
      drawLedge(part, 11, top + 16, 19, 7, look.body);
      drawLedge(part, 62, top + 16, 19, 7, look.body);
    });
  },
};

// ---- his own wealth: crates and sacks when poor, a hill of coins when rich
function drawCrate(part, left, top, width, height) {
  const wood = PALETTE.wood;
  part.rect(left, top, width, height, wood[2]);
  part.line(left + 2, top + height - 3, left + width - 3, top + 2, wood[4]);
  part.line(left + 2, top + height - 2, left + width - 3, top + 3, wood[1]);
  part.rect(left, top, width, 3, wood[3]);
  part.rect(left, top, width, 1, wood[4]);
  part.rect(left, top + height - 3, width, 3, wood[3]);
  part.rect(left, top + height - 1, width, 1, wood[1]);
  part.rect(left, top, 3, height, wood[3]);
  part.rect(left + width - 3, top, 3, height, wood[3]);
  part.rect(left + width - 1, top, 1, height, wood[1]);
}
const CRATES = [[22, 66, 24, 14], [47, 66, 23, 14], [12, 81, 22, 17], [35, 81, 24, 17], [60, 81, 20, 17]];
function heapTop(x, wealth) {
  const across = Math.abs(x - MID) / (34 + wealth);
  if (across >= 1) return 200;
  const bumps = Math.round(noiseAt(Math.floor(x / 3), 7) * 1.6);
  const slope = across < 0.42 ? 0 : (across - 0.42) / 0.58;
  return Math.round(65 + slope ** 1.25 * 29) + bumps;
}
function drawCoins(part, base, look, wealth) {
  const gold = PALETTE.gold;
  for (let x = 6; x < 87; x += 1) {
    const top = heapTop(x, wealth);
    for (let y = top; y < base; y += 1) {
      const isCoinTop = (x + Math.floor(y / 2) * 3) % 5 < 3 && y % 2 === 0;
      const isDark = noiseAt(x >> 1, y >> 1, 5) > 0.8;
      const tone = y < top + 2 ? 4 : isDark ? 1 : isCoinTop ? 3 : 2;
      part.dot(x, y, gold[tone]);
    }
  }
  const jewels = [[24, 80, 'red'], [66, 79, 'blue'], [38, 88, 'green'], [56, 90, 'red'], [18, 91, 'purple'], [74, 90, 'green']];
  jewels.slice(0, wealth - 1).forEach(([x, y, name]) => {
    part.rect(x, y, 3, 3, PALETTE[name][3]);
    part.dot(x, y, PALETTE[name][4]);
  });
}
const heap = {
  id: 'heap', title: 'Royal Fortune', seat: 66,
  back(layer, base, look, level) {
    if (level >= 4) {
      layer.outlined((part) => drawCoins(part, base, look, level));
      return;
    }
    const bottomShift = base - 98;
    CRATES.forEach(([left, top, width, height]) => {
      const visibleHeight = Math.min(height, base - top);
      if (visibleHeight < 5) return;
      layer.outlined((part) => drawCrate(part, left, top, width, visibleHeight));
    });
    if (level < 2) return;
    layer.outlined((part) => {
      [[12, 85 + bottomShift], [70, 85 + bottomShift]].forEach(([x, y]) => {
        part.blob(x + 6, y + 7, 7, 6, PALETTE.plaster);
        part.rect(x + 4, y - 1, 4, 3, PALETTE.plaster[1]);
        if (level === 3) part.rect(x + 3, y - 2, 6, 2, PALETTE.gold[3]);
      });
    });
  },
};


// ---- a grand staircase with a runner and two fire bowls
function drawFireBowl(layer, x, top, footY, look) {
  layer.outlined((part) => {
    part.rect(x - 1, top + 5, 3, footY - top - 7, look.trim[2]);
    part.rect(x - 1, top + 5, 1, footY - top - 7, look.trim[4]);
    drawLedge(part, x - 4, footY - 3, 9, 3, look.trim);
    drawLedge(part, x - 5, top, 11, 3, look.trim);
    part.rect(x - 3, top + 3, 7, 2, look.trim[2]);
  });
  layer.outlined((part) => {
    part.map(['....o...', '...oo...', '..oyo.o.', '..oyyoo.', '.oyyyyo.', '.oywwyo.'], { o: PALETTE.orange[2], y: PALETTE.orange[4], w: '#fff6c8' }, x - 4, top - 6);
  }, PALETTE.orange[1]);
}
const grandStairs = {
  id: 'grandStairs', title: 'Grand Stairs', seat: 66,
  back(layer, base, look) {
    const count = 6;
    const rise = (base - 65) / count;
    layer.outlined((part) => {
      for (let i = 0; i < count; i += 1) {
        const top = Math.round(65 + i * rise);
        const end = Math.round(65 + (i + 1) * rise);
        const half = 24 + i * 3;
        const runner = 10 + i;
        drawLedge(part, MID - half, top, half * 2, end - top, look.body);
        part.rect(MID - runner, top, runner * 2, end - top, look.cloth[2]);
        part.rect(MID - runner, top, runner * 2, 1, look.cloth[3]);
        part.rect(MID - runner, end - 1, runner * 2, 1, look.cloth[1]);
        part.rect(MID - runner, top, 1, end - top, look.trim[3]);
        part.rect(MID + runner - 1, top, 1, end - top, look.trim[3]);
      }
      if (look.isBroken) breakEdge(part, [[22, 65, 4, 2], [66, 75, 4, 2]]);
    });
  },
  front(layer, base, look) {
    drawFireBowl(layer, 14, 58, base - 6, look);
    drawFireBowl(layer, 78, 58, base - 6, look);
  },
};

// ---- on the head of one huge column
const column = {
  shadow: 58,
  id: 'column', title: 'Giant Column', seat: 62,
  back(layer, base, look) {
    layer.outlined((part) => {
      part.rect(MID - 19, 72, 38, base - 72, look.body[2]);
      for (let i = 0; i < 6; i += 1) {
        const left = MID - 18 + i * 6;
        const tone = i < 4 ? 3 : 2;
        part.rect(left, 72, 4, base - 72, look.body[tone]);
        part.rect(left, 72, 1, base - 72, look.body[Math.min(4, tone + 1)]);
        part.rect(left + 4, 72, 2, base - 72, look.body[1]);
      }
      drawLedge(part, MID - 22, 70, 44, 3, look.trim);
      drawLedge(part, MID - 30, 61, 60, 4, look.trim);
      part.rect(MID - 25, 65, 50, 5, look.body[3]);
      [MID - 30, MID + 20].forEach((left) => {
        part.rect(left, 65, 10, 8, look.trim[3]);
        part.rect(left, 65, 10, 1, look.trim[4]);
        part.rect(left + 2, 67, 6, 4, look.trim[1]);
        part.rect(left + 3, 68, 4, 2, look.trim[3]);
      });
      drawLedge(part, MID - 23, base - 7, 46, 3, look.trim);
      drawLedge(part, MID - 27, base - 4, 54, 4, look.body);
      if (look.isBroken) breakEdge(part, [[MID - 30, 61, 5, 2], [MID + 12, 75, 3, 5]]);
    });
  },
};

// ---- a high stage covered in cloth, with two flags
function drawFlag(layer, x, footY, side, look) {
  layer.outlined((part) => {
    part.rect(x, 24, 2, footY - 24, look.trim[2]);
    part.rect(x, 24, 1, footY - 24, look.trim[4]);
    part.rect(x - 1, 21, 4, 3, look.trim[3]);
    for (let i = 0; i < 11; i += 1) {
      const length = 26 - Math.abs(5 - i);
      const tone = i % 4 < 2 ? 2 : 1;
      part.rect(side > 0 ? x + 2 + i : x - 1 - i, 26, 1, length, look.cloth[tone]);
    }
  });
}
const drapedStage = {
  id: 'drapedStage', title: 'Velvet Stage', seat: 64,
  back(layer, base, look) {
    drawFlag(layer, 14, 66, 1, look);
    drawFlag(layer, 77, 66, -1, look);
    layer.outlined((part) => {
      part.rect(14, 63, 64, base - 63, look.cloth[2]);
      for (let x = 16; x < 78; x += 8) {
        part.rect(x, 67, 2, base - 67, look.cloth[1]);
        part.rect(x + 3, 67, 1, base - 67, look.cloth[3]);
      }
      for (let i = 0; i < 4; i += 1) {
        const left = 14 + i * 16;
        [2, 4, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 5, 5, 4, 2].forEach((depth, x) => {
          part.rect(left + x, 67, 1, depth, look.cloth[3]);
          part.rect(left + x, 67 + depth, 1, 1, look.trim[3]);
        });
      }
      drawLedge(part, 11, 63, 70, 4, look.trim);
      part.rect(14, base - 3, 64, 2, look.trim[3]);
      part.rect(14, base - 1, 64, 1, look.trim[1]);
      part.rect(MID - 7, 75, 15, 15, look.cloth[1]);
      drawCrest(part, MID - 5, 77, look);
      if (look.isBroken) breakEdge(part, [[20, base - 4, 5, 4], [58, base - 3, 7, 3], [11, 63, 4, 2]]);
    });
  },
};

// ---- a golden sun behind the throne
const sun = {
  id: 'sun', title: 'Golden Sun', seat: 69,
  back(layer, base, look) {
    const centerY = 38;
    layer.outlined((part) => {
      for (let y = 10; y < 70; y += 1) {
        for (let x = 10; x < 83; x += 1) {
          const dx = x + 0.5 - MID;
          const dy = y + 0.5 - centerY;
          const distance = Math.hypot(dx, dy);
          const turn = ((Math.atan2(dy, dx) / Math.PI) * 10 + 20.5) % 1;
          const fromMiddle = Math.abs(turn - 0.5) * 2;
          const reach = 33 - fromMiddle * 12;
          if (distance > reach) continue;
          const isRing = distance > 19 && distance < 21;
          const tone = isRing ? 1 : turn < 0.5 ? 3 : 2;
          part.dot(x, y, accentOf(look)[tone]);
        }
      }
    });
    layer.outlined((part) => {
      const rise = (base - 68) / 4;
      for (let i = 0; i < 4; i += 1) {
        const top = Math.round(68 + i * rise);
        const end = Math.round(68 + (i + 1) * rise);
        const half = 25 + i * 4;
        drawLedge(part, MID - half, top, half * 2, end - top, look.body);
      }
      if (look.isBroken) breakEdge(part, [[21, 68, 4, 2]]);
    });
  },
};

// ---- a rock with a sword in it
const rock = {
  id: 'rock', title: 'Sword in the Rock', seat: 65,
  back(layer, base, look) {
    const ramp = PALETTE.stone;
    const facets = [
      [[24, 64], [44, 64], [40, 82], [18, 78]], [[44, 64], [68, 64], [72, 80], [40, 82]], [[18, 78], [40, 82], [34, 98], [9, 98]],
      [[40, 82], [72, 80], [66, 98], [34, 98]], [[72, 80], [82, 98], [66, 98]], [[68, 64], [76, 76], [72, 80]],
    ];
    const tones = [3, 3, 2, 3, 1, 2];
    const stretch = (base - 64) / 34;
    layer.outlined((part) => {
      facets.forEach((facet, i) => {
        const points = facet.map(([x, y]) => [x, 64 + (y - 64) * stretch]);
        part.shape(points, [ramp[tones[i]]]);
      });
      facets.slice(0, 4).forEach(([from, to]) => {
        const y0 = 64 + (from[1] - 64) * stretch;
        const y1 = 64 + (to[1] - 64) * stretch;
        part.line(from[0], y0, to[0] - 1, y1, ramp[4]);
      });
      [[14, 92, 9], [52, 91, 8], [24, 80, 5]].forEach(([x, y, width]) => {
        const top = 64 + (y - 64) * stretch;
        part.rect(x, top, width, 2, PALETTE.grass[2]);
        part.rect(x + 1, top - 1, width - 3, 1, PALETTE.grass[3]);
      });
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      part.rect(77, 66, 3, 17, PALETTE.white[2]);
      part.rect(77, 66, 1, 17, PALETTE.white[4]);
      part.rect(73, 63, 11, 3, look.trim[3]);
      part.rect(73, 63, 11, 1, look.trim[4]);
      part.rect(77, 57, 3, 6, look.cloth[2]);
      part.rect(77, 55, 3, 2, look.trim[3]);
    });
    layer.outlined((part) => part.shape([[72, 81], [84, 81], [87, base], [69, base]], [PALETTE.stone[2]]));
  },
};

// ---- the base itself is a huge crown
const crownBase = {
  id: 'crownBase', title: 'Giant Crown', seat: 69,
  back(layer, base, look) {
    layer.outlined((part) => part.rect(16, 66, 60, 12, look.cloth[1]));
  },
  front(layer, base, look) {
    const bandTop = base - 16;
    layer.outlined((part) => {
      for (let x = 12; x < 80; x += 1) {
        const inTooth = (x - 12) % 17;
        const height = Math.max(0, 16 - Math.abs(inTooth - 8) * 2);
        part.rect(x, bandTop - height, 1, height + 2, accentOf(look)[x < 60 ? 3 : 2]);
        part.rect(x, bandTop - height, 1, 1, accentOf(look)[4]);
      }
      [20, 37, 54, 71].forEach((x) => part.rect(x - 1, bandTop - 19, 4, 4, accentOf(look)[4]));
      part.rect(12, bandTop, 68, 16, accentOf(look)[3]);
      part.rect(60, bandTop, 20, 16, accentOf(look)[2]);
      drawLedge(part, 10, bandTop, 72, 3, accentOf(look));
      drawLedge(part, 10, base - 4, 72, 4, accentOf(look));
      const jewels = look.isBroken ? [[37, 'brown'], [54, 'brown']] : [[20, 'red'], [37, 'blue'], [54, 'red'], [71, 'blue']];
      jewels.forEach(([x, name]) => {
        part.rect(x - 2, bandTop + 5, 6, 5, accentOf(look)[1]);
        part.rect(x - 1, bandTop + 5, 4, 5, PALETTE[name][2]);
        part.rect(x - 1, bandTop + 5, 2, 2, PALETTE[name][4]);
      });
      if (look.isBroken) breakEdge(part, [[68, bandTop - 20, 8, 12]]);
    });
  },
};

// ---- a niche in the wall, dark inside, so the king lights up in front of it
const niche = {
  id: 'niche', title: 'Dark Alcove', seat: 69,
  back(layer, base, look) {
    const drawArch = (part, half, top, bend, colorAt) => {
      for (let x = -half; x < half; x += 1) {
        const across = (x + 0.5) / half;
        const from = Math.round(top + bend * (1 - Math.sqrt(1 - across * across)));
        part.rect(MID + x, from, 1, 72 - from, colorAt(x));
      }
    };
    layer.outlined((part) => {
      drawArch(part, 31, 12, 22, () => look.trim[3]);
      drawArch(part, 30, 13, 21, () => look.trim[4]);
      drawArch(part, 28, 14, 21, () => look.trim[2]);
      drawArch(part, 26, 16, 20, (x) => look.cloth[(x + 30) % 7 < 2 ? 1 : 0]);
      drawLedge(part, MID - 33, 44, 7, 3, look.trim);
      drawLedge(part, MID + 26, 44, 7, 3, look.trim);
      drawLedge(part, MID - 4, 10, 8, 6, look.trim);
    });
    layer.outlined((part) => {
      const rise = (base - 68) / 4;
      for (let i = 0; i < 4; i += 1) {
        const top = Math.round(68 + i * rise);
        const end = Math.round(68 + (i + 1) * rise);
        const half = 33 + i * 2;
        drawLedge(part, MID - half, top, half * 2, end - top, look.body);
        if (look.trim !== look.body) part.rect(MID - half, end - 1, half * 2, 1, look.trim[3]);
      }
      if (look.isBroken) breakEdge(part, [[13, 68, 5, 2], [58, 75, 4, 2]]);
    });
  },
};

// ---- a high stage with a stone railing on both sides, open in the middle
const terrace = {
  id: 'terrace', title: 'Terrace', seat: 64,
  back(layer, base, look) {
    layer.outlined((part) => {
      part.rect(11, 63, 70, base - 63, look.body[2]);
      drawPanelRow(part, 12, 69, 20, base - 75, 2, look);
      drawPanelRow(part, 60, 69, 20, base - 75, 2, look);
      const rise = (base - 63) / 6;
      for (let i = 0; i < 6; i += 1) {
        const top = Math.round(63 + i * rise);
        const end = Math.round(63 + (i + 1) * rise);
        drawLedge(part, 32, top, 28, end - top, look.body);
      }
      drawLedge(part, 8, 63, 24, 4, look.trim);
      drawLedge(part, 60, 63, 24, 4, look.trim);
      drawLedge(part, 9, base - 4, 23, 4, look.trim);
      drawLedge(part, 60, base - 4, 23, 4, look.trim);
    });
  },
  front(layer, base, look) {
    layer.outlined((part) => {
      [[9, 14, 19], [69, 74, 79]].forEach((posts) => posts.forEach((x) => {
        part.rect(x, 54, 3, 9, look.body[3]);
        part.rect(x + 2, 54, 1, 9, look.body[1]);
      }));
      drawLedge(part, 8, 51, 18, 3, look.trim);
      drawLedge(part, 66, 51, 18, 3, look.trim);
      [[24, 48], [64, 48]].forEach(([x, top]) => {
        part.rect(x, top, 5, 15, look.body[3]);
        part.rect(x + 4, top, 1, 15, look.body[1]);
        part.rect(x, top - 3, 5, 4, look.trim[3]);
        part.rect(x, top - 3, 3, 1, look.trim[4]);
      });
      if (look.isBroken) breakEdge(part, [[14, 51, 4, 12], [79, 54, 3, 6]]);
    });
  },
};
