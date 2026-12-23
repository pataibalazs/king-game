// Ten playful seats. They look the same at every gold level; only the throne on them changes.

// ---- a stack of giant books
const BOOKS = [
  { left: 20, width: 50, height: 7, color: 'red', isOpenSide: false },
  { left: 16, width: 56, height: 6, color: 'blue', isOpenSide: true },
  { left: 19, width: 58, height: 6, color: 'green', isOpenSide: false },
  { left: 13, width: 60, height: 6, color: 'purple', isOpenSide: true },
  { left: 11, width: 68, height: 7, color: 'orange', isOpenSide: false },
];
function drawBook(part, book, top) {
  const { left, width, height, color, isOpenSide } = book;
  const ramp = PALETTE[color];
  part.rect(left, top, width, height, ramp[2]);
  part.rect(left, top, width, 1, ramp[3]);
  part.rect(left, top + height - 1, width, 1, ramp[1]);
  if (isOpenSide) {
    part.rect(left + 3, top + 1, width - 3, height - 2, PALETTE.plaster[4]);
    part.rect(left + 3, top + 2, width - 3, 1, PALETTE.plaster[2]);
    part.rect(left + 3, top + 4, width - 5, 1, PALETTE.plaster[2]);
    return;
  }
  [left + 5, left + width - 8].forEach((x) => part.rect(x, top, 3, height, PALETTE.gold[3]));
  part.rect(left + Math.floor(width / 2) - 7, top + 2, 14, height - 4, PALETTE.gold[3]);
}
const books = {
  id: 'books', title: 'Giant Books', seat: 66, shadow: 68,
  back(layer) {
    let top = 65;
    BOOKS.forEach((book) => {
      layer.outlined((part) => drawBook(part, book, top));
      top += book.height;
    });
  },
};

// ---- an old oak stump
const stump = {
  id: 'stump', title: 'Old Oak Stump', seat: 67, shadow: 70,
  back(layer, base) {
    const bark = PALETTE.brown;
    layer.outlined((part) => {
      for (let y = 66; y < base; y += 1) {
        const down = (y - 66) / (base - 66);
        const half = 27 + Math.round(down ** 4 * 9);
        part.rect(MID - half, y, half * 2, 1, bark[3]);
        part.rect(MID - half, y, 4, 1, bark[4]);
        part.rect(MID + half - 10, y, 10, 1, bark[2]);
      }
      for (let i = 0; i < 9; i += 1) {
        const x = 24 + i * 5;
        const top = 73 + Math.floor(noiseAt(i, 2) * 6);
        const length = 8 + Math.floor(noiseAt(i, 3) * 12);
        part.rect(x, top, 1, Math.min(length, base - top - 1), bark[1]);
      }
      part.rect(40, base - 7, 13, 7, bark[0]);
      part.rect(42, base - 9, 9, 2, bark[0]);
    });
    layer.outlined((part) => {
      drawTopEllipse(part, 66, 28, 5, PALETTE.wood[4]);
      drawTopEllipse(part, 66, 22, 3.6, PALETTE.wood[3]);
      drawTopEllipse(part, 66, 19, 3, PALETTE.wood[4]);
    });
    layer.outlined((part) => {
      part.blob(80, base - 12, 6, 5, PALETTE.leaf, 0.05);
      part.blob(14, base - 5, 6, 5, PALETTE.leaf, 0.05);
      part.blob(84, base - 5, 5, 5, PALETTE.leaf, 0.05);
    });
    drawSmallMushroom(layer, 25, base - 7);
    drawSmallMushroom(layer, 66, base - 5);
  },
};
function drawTopEllipse(part, centerY, radius, depth, color) {
  for (let x = -radius; x < radius; x += 1) {
    const across = (x + 0.5) / radius;
    const bend = Math.round(Math.sqrt(1 - across * across) * depth);
    part.rect(MID + x, centerY - bend, 1, bend * 2 + 1, color);
  }
}
function drawSmallMushroom(layer, x, y) {
  layer.outlined((part) => {
    part.map(['.rrr.', 'rwrrw', 'rrrwr', '.sss.', '.sss.'], { r: PALETTE.red[2], w: '#ffffff', s: PALETTE.plaster[4] }, x, y);
  });
}

// ---- a royal cake
const CAKE_TIERS = [
  { half: 25, top: 65, height: 11, cream: '#ffffff', body: '#f7b7c4', shade: '#e08aa2' },
  { half: 31, top: 76, height: 10, cream: '#f7b7c4', body: '#fff3d6', shade: '#e6cd9f' },
  { half: 36, top: 86, height: 9, cream: '#ffffff', body: '#b98adb', shade: '#8f5fb8' },
];
const cake = {
  id: 'cake', title: 'Royal Cake', seat: 66,
  back(layer, base) {
    layer.outlined((part) => {
      drawLedge(part, MID - 39, base - 3, 78, 3, PALETTE.gold);
      CAKE_TIERS.forEach(({ half, top, height, cream, body, shade }) => {
        part.rect(MID - half, top, half * 2, height, body);
        part.rect(MID + half - 8, top, 8, height, shade);
        part.rect(MID - half, top, half * 2, 3, cream);
        for (let x = -half; x < half; x += 6) {
          const drip = 2 + Math.floor(noiseAt(x, top) * 3);
          part.rect(MID + x + 1, top + 3, 4, drip, cream);
        }
      });
    });
    [[13, 76], [79, 76], [18, 66], [74, 66]].forEach(([x, footY]) => drawCandle(layer, x, footY));
    layer.outlined((part) => {
      [24, 46, 67].forEach((x) => {
        part.rect(x - 1, 73, 3, 3, PALETTE.red[2]);
        part.dot(x - 1, 73, PALETTE.red[4]);
      });
    });
  },
};
function drawCandle(layer, x, footY) {
  layer.outlined((part) => {
    part.rect(x - 1, footY, 3, 10, '#ffffff');
    part.rect(x - 1, footY + 2, 3, 2, PALETTE.blue[3]);
    part.rect(x - 1, footY + 6, 3, 2, PALETTE.blue[3]);
    part.rect(x, footY - 3, 1, 3, PALETTE.orange[4]);
    part.rect(x - 1, footY - 2, 3, 2, PALETTE.orange[3]);
  });
}

// ---- a giant mushroom
const MUSHROOM_SPOTS = [[17, 78, 3], [27, 73, 3], [46, 79, 4], [64, 74, 3], [75, 79, 3], [35, 82, 2], [58, 82, 2]];
const mushroom = {
  id: 'mushroom', title: 'Giant Mushroom', seat: 68, shadow: 40,
  back(layer, base) {
    layer.outlined((part) => {
      part.shape([[MID - 13, 82], [MID + 13, 82], [MID + 17, base], [MID - 17, base]], PALETTE.plaster, 0.15);
      part.rect(MID - 14, 86, 28, 2, PALETTE.plaster[1]);
    });
    layer.outlined((part) => {
      for (let x = -38; x < 38; x += 1) {
        const across = (x + 0.5) / 38;
        const bend = Math.sqrt(1 - across * across);
        const top = Math.round(84 - bend * 20);
        const bottom = Math.round(84 + bend * 3);
        part.rect(MID + x, top, 1, bottom - top, PALETTE.red[across > 0.55 ? 1 : 2]);
        part.rect(MID + x, top, 1, 2, PALETTE.red[3]);
        part.rect(MID + x, bottom - 2, 1, 2, PALETTE.plaster[3]);
      }
      MUSHROOM_SPOTS.forEach(([x, y, radius]) => {
        part.rect(x - radius, y - radius + 1, radius * 2, radius * 2 - 2, '#ffffff');
        part.rect(x - radius + 1, y - radius, radius * 2 - 2, radius * 2, '#ffffff');
      });
    });
    layer.outlined((part) => {
      part.blob(MID - 20, base - 3, 6, 3, PALETTE.leaf, 0.1);
      part.blob(MID + 21, base - 3, 7, 3, PALETTE.leaf, 0.1);
    });
  },
};

// ---- the bow of a ship on the waves
const ship = {
  id: 'ship', title: 'Royal Ship', seat: 69, shadow: 0,
  back(layer, base) {
    layer.outlined((part) => {
      part.rect(13, 30, 2, 38, PALETTE.wood[2]);
      part.rect(15, 31, 16, 10, PALETTE.red[2]);
      part.rect(15, 31, 16, 2, PALETTE.red[3]);
      part.rect(20, 34, 5, 4, PALETTE.gold[3]);
    });
    layer.outlined((part) => {
      for (let y = 66; y < base; y += 1) {
        const down = (y - 66) / (base - 66);
        const left = Math.round(8 + down ** 1.6 * 14);
        const right = Math.round(84 - down ** 1.4 * 16);
        const isSeam = (y - 66) % 6 === 5;
        part.rect(left, y, right - left, 1, isSeam ? PALETTE.wood[1] : PALETTE.wood[2]);
        if (!isSeam) part.rect(left, y, right - left - 14, 1, PALETTE.wood[3]);
      }
      drawLedge(part, 5, 65, 82, 4, PALETTE.gold);
      [25, 46, 66].forEach((x) => {
        part.rect(x - 3, 74, 7, 7, PALETTE.gold[2]);
        part.rect(x - 2, 73, 5, 9, PALETTE.gold[2]);
        part.rect(x - 2, 75, 5, 5, PALETTE.blue[1]);
        part.rect(x - 2, 75, 2, 2, PALETTE.blue[4]);
      });
    });
    layer.outlined((part) => {
      for (let x = 4; x < 90; x += 1) {
        const wave = Math.round(Math.sin(x / 3.2) * 1.6);
        part.rect(x, base - 8 + wave, 1, 8 - wave, PALETTE.blue[2]);
        part.rect(x, base - 8 + wave, 1, 2, PALETTE.blue[4]);
      }
      for (let x = 8; x < 86; x += 12) part.rect(x, base - 3, 6, 1, PALETTE.blue[3]);
    }, PALETTE.blue[0]);
  },
};

// ---- a cloud
const CLOUD_PUFFS = [[20, 82, 13, 11], [73, 82, 13, 11], [33, 76, 14, 12], [60, 76, 14, 12], [46, 74, 15, 11], [30, 88, 15, 8], [63, 88, 15, 8], [46, 87, 18, 9]];
const cloud = {
  id: 'cloud', title: 'Cloud', seat: 71, shadow: 60,
  back(layer) {
    const ramp = ['#a9b7dc', '#c9d5ee', '#e4ecf9', '#ffffff', '#ffffff'];
    layer.outlined((part) => CLOUD_PUFFS.forEach(([x, y, radiusX, radiusY]) => part.blob(x, y, radiusX, radiusY, ramp, 0.18)), '#6f7fb0');
  },
  front(layer) {
    const ramp = ['#c9d5ee', '#e4ecf9', '#ffffff', '#ffffff', '#ffffff'];
    layer.outlined((part) => [[27, 72, 8, 5], [66, 73, 8, 5]].forEach(([x, y, radiusX, radiusY]) => part.blob(x, y, radiusX, radiusY, ramp, 0.15)), '#6f7fb0');
  },
};

// ---- blocks of ice
const ICE_BLOCKS = [[21, 65, 26, 15], [48, 65, 24, 15], [12, 80, 22, 17], [35, 80, 25, 17], [61, 80, 20, 17]];
const ice = {
  id: 'ice', title: 'Ice Blocks', seat: 66,
  back(layer) {
    const colors = { edge: '#ffffff', body: '#bfe6f7', shade: '#8cc4e6', deep: '#5f9ccb' };
    ICE_BLOCKS.forEach(([left, top, width, height]) => {
      layer.outlined((part) => {
        part.rect(left, top, width, height, colors.body);
        part.rect(left + width - 5, top, 5, height, colors.shade);
        part.rect(left, top + height - 3, width, 3, colors.shade);
        part.rect(left, top, width, 2, colors.edge);
        part.rect(left, top, 1, height, colors.edge);
        part.line(left + 4, top + 9, left + 9, top + 4, colors.edge);
        part.line(left + 5, top + 10, left + 11, top + 4, colors.edge);
        part.line(left + width - 9, top + height - 5, left + width - 6, top + height - 8, colors.deep);
      }, '#2f5f93');
    });
    layer.outlined((part) => {
      [[23, 5], [29, 3], [50, 4], [64, 6], [69, 3]].forEach(([x, length]) => {
        part.rect(x, 80, 2, length, colors.edge);
        part.rect(x, 80 + length, 1, 2, colors.body);
      });
    }, '#2f5f93');
  },
};

// ---- a carriage
function drawWheel(layer, centerX, centerY) {
  layer.outlined((part) => {
    for (let y = -11; y < 11; y += 1) {
      for (let x = -11; x < 11; x += 1) {
        const distance = Math.hypot(x + 0.5, y + 0.5);
        const isRim = distance <= 11 && distance > 8;
        const isSpoke = distance <= 8 && (Math.abs(x + 0.5) < 1 || Math.abs(y + 0.5) < 1 || Math.abs(Math.abs(x + 0.5) - Math.abs(y + 0.5)) < 0.7);
        const isHub = distance < 3;
        if (isRim) part.dot(centerX + x, centerY + y, PALETTE.gold[distance > 10 ? 2 : 3]);
        if (isSpoke) part.dot(centerX + x, centerY + y, PALETTE.gold[2]);
        if (isHub) part.dot(centerX + x, centerY + y, PALETTE.gold[4]);
      }
    }
  });
}
const carriage = {
  id: 'carriage', title: 'Royal Carriage', seat: 67, shadow: 70,
  back(layer) {
    layer.outlined((part) => {
      part.rect(8, 83, 76, 3, PALETTE.wood[1]);
      part.shape([[12, 66], [80, 66], [72, 84], [20, 84]], [PALETTE.red[1], PALETTE.red[2], PALETTE.red[2]], 0.2);
      drawLedge(part, 9, 65, 74, 4, PALETTE.gold);
      part.rect(20, 82, 52, 2, PALETTE.gold[3]);
      part.rect(MID - 8, 70, 16, 12, PALETTE.red[1]);
    });
    layer.outlined((part) => drawCrest(part, MID - 5, 70, seatMaterials[5]));
    drawWheel(layer, 22, 86);
    drawWheel(layer, 70, 86);
    layer.outlined((part) => {
      part.rect(82, 58, 5, 6, PALETTE.gold[4]);
      part.rect(81, 57, 7, 1, PALETTE.gold[2]);
      part.rect(81, 64, 7, 1, PALETTE.gold[2]);
      part.rect(84, 65, 1, 3, PALETTE.gold[2]);
    });
  },
};

// ---- a tower of pillows
const PILLOWS = [
  { half: 26, top: 65, height: 9, color: 'purple' }, { half: 30, top: 73, height: 9, color: 'red' },
  { half: 33, top: 81, height: 9, color: 'blue' }, { half: 36, top: 89, height: 8, color: 'green' },
];
const pillows = {
  id: 'pillows', title: 'Pillow Tower', seat: 67,
  back(layer) {
    [...PILLOWS].reverse().forEach(({ half, top, height, color }) => {
      const ramp = PALETTE[color];
      layer.outlined((part) => {
        for (let x = -half; x < half; x += 1) {
          const across = Math.abs(x + 0.5) / half;
          const inset = Math.round(across ** 6 * 3);
          part.rect(MID + x, top + inset, 1, height - inset * 2, ramp[2]);
          part.rect(MID + x, top + inset, 1, 2, ramp[3]);
          part.rect(MID + x, top + height - inset - 2, 1, 2, ramp[1]);
        }
        [-half - 2, half].forEach((x) => part.rect(MID + x, top + 3, 2, 3, PALETTE.gold[3]));
        for (let x = 6 - half; x < half - 4; x += 10) part.rect(MID + x, top + 4, 2, 1, PALETTE.gold[3]);
      });
    });
  },
};

// ---- a hill of flowers
const flowerHill = {
  id: 'flowerHill', title: 'Flower Hill', seat: 67, shadow: 74,
  back(layer, base) {
    const hillTop = (x) => {
      const across = Math.abs(x - MID) / 40;
      const slope = across < 0.5 ? 0 : (across - 0.5) / 0.5;
      return Math.round(65 + slope ** 1.7 * 28);
    };
    layer.outlined((part) => {
      for (let x = 7; x < 86; x += 1) {
        const top = hillTop(x);
        part.rect(x, top, 1, base - top, PALETTE.grass[2]);
        part.rect(x, top, 1, 2, PALETTE.grass[3]);
        const bladeY = top + 5 + Math.floor(noiseAt(x, 4) * 22);
        if (bladeY < base - 3) part.rect(x, bladeY, 1, 2, PALETTE.grass[noiseAt(x, 5) > 0.5 ? 3 : 1]);
      }
    });
    const colors = [PALETTE.red[3], '#ffffff', PALETTE.purple[3], PALETTE.orange[4], '#f7a3bd'];
    for (let i = 0; i < 26; i += 1) {
      const x = 11 + Math.floor(noiseAt(i, 11) * 68);
      const y = hillTop(x) + 4 + Math.floor(noiseAt(i, 12) * 24);
      if (y > base - 4) continue;
      const petal = colors[i % colors.length];
      drawFlower(layer, x, y, petal);
    }
  },
};
function drawFlower(layer, x, y, petal) {
  layer.rect(x, y - 1, 1, 3, petal);
  layer.rect(x - 1, y, 3, 1, petal);
  layer.dot(x, y, petal === PALETTE.orange[4] ? PALETTE.brown[2] : PALETTE.gold[3]);
}
