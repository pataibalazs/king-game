// The town square: eight plots around a puddle. The king chooses what the town builds, gives wood and gold for it, and some
// days later he cuts the ribbon. Every building does something for the kingdom, lives a little life of its own, can be seen
// from the hall and on the map, and can be made more beautiful once. The numbers and texts are in PLANS, further down.
{
  const PLOT_PAPER = { width: 46, height: 56, x: 23, y: 53 }; // the paper for one building; (x, y) is the middle of its foot

  // ---- the brushes for houses. "part" is a layer that gets its outline later.
  function drawFacade(part, left, top, width, height, ramp = PALETTE.plaster) {
    const shade = Math.ceil(width / 4);
    part.rect(left, top, width, height, ramp[4]);
    part.rect(left + width - shade, top, shade, height, ramp[3]);
    part.rect(left, top + height - 2, width, 2, PALETTE.stone[3]);
    part.rect(left, top + height - 2, width - shade, 1, PALETTE.stone[4]);
  }

  function drawBrickFacade(part, left, top, width, height, ramp = PALETTE.roof) {
    part.rect(left, top, width, height, ramp[3]);
    for (let row = 0; row * 3 < height - 2; row += 1) {
      part.rect(left, top + row * 3 + 2, width, 1, ramp[2]);
      for (let x = (row % 2) * 3 + 1; x < width; x += 6) part.rect(left + x, top + row * 3, 1, 2, ramp[2]);
      part.rect(left + 2 + ((row * 7) % (width - 8)), top + row * 3, 3, 1, ramp[4]);
    }
    part.rect(left + width - 5, top, 5, height, mixColors(ramp[2], ramp[1], 0.35));
    part.rect(left, top + height - 2, width, 2, PALETTE.stone[3]);
  }

  // A roof with four slopes. "inset" is how much shorter its ridge is on each side.
  function drawTileRoof(part, left, top, width, height, inset, ramp) {
    part.shape([[left, top + height], [left + inset, top], [left + width - inset, top], [left + width, top + height]], ramp, 0.04);
    for (let row = 0; row * 3 + 2 < height; row += 1) {
      const from = left + inset * (1 - (row * 3 + 2) / height) + 2 + (row % 2) * 3;
      const to = left + width - inset * (1 - (row * 3 + 2) / height) - 3;
      for (let x = from; x < to; x += 6) part.rect(x, top + row * 3 + 1, 3, 1, ramp[1]);
    }
    part.rect(left, top + height - 1, width, 1, ramp[1]);
  }

  function drawLitWindow(part, left, top, width, height, frame = PALETTE.wood[2]) {
    part.rect(left - 1, top - 1, width + 2, height + 2, frame);
    part.rect(left, top, width, height, PALETTE.gold[4]);
    part.rect(left, top + height - 1, width, 1, PALETTE.gold[3]);
    if (width > 3) part.rect(left + Math.floor(width / 2), top, 1, height, frame);
    part.rect(left - 1, top + height + 1, width + 2, 1, PALETTE.plaster[1]);
  }

  function drawHouseDoor(part, middle, foot, width, height, ramp = PALETTE.wood) {
    const left = middle - Math.floor(width / 2);
    part.rect(left - 1, foot - height, width + 2, height, ramp[1]);
    part.rect(left, foot - height - 1, width, 1, ramp[1]);
    part.rect(left, foot - height + 1, width, height - 1, ramp[2]);
    part.rect(left, foot - height + 1, 1, height - 1, ramp[3]);
    if (width > 5) part.rect(middle, foot - height + 1, 1, height - 1, ramp[1]);
    part.rect(left + width - 2, foot - Math.floor(height / 2), 1, 1, PALETTE.gold[4]);
  }

  function drawFlowerBox(part, left, top, width) {
    const { leaf, red, gold, wood, rose } = PALETTE;
    part.rect(left, top, width, 1, leaf[2]);
    for (let x = 0; x < width; x += 2) part.rect(left + x, top - 1, 1, 1, [red[3], gold[4], rose[3]][(x / 2) % 3]);
    part.rect(left, top + 1, width, 1, wood[2]);
  }

  function drawBush(part, x, y, isBlooming) {
    const { leaf, rose, white } = PALETTE;
    part.blob(x, y - 3, 3.4, 3.2, leaf, 0.06);
    if (isBlooming) [[-2, -4], [1, -5], [0, -2]].forEach(([left, up], i) => part.rect(x + left, y + up, 1, 1, i % 2 ? white[4] : rose[3]));
  }

  // Every building: draw(part, isFine). "isFine" is the second, more beautiful one.
  const HOUSE_DRAWINGS = {
    school(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { blue, wood, red, stone, gold, white, black, green } = PALETTE;
      drawBrickFacade(part, x - 17, y - 18, 34, 18);
      drawTileRoof(part, x - 20, y - 29, 40, 12, 7, blue);
      part.rect(x - 5, y - 39, 10, 11, white[4]); // the bell tower
      part.rect(x + 2, y - 39, 3, 11, white[2]);
      part.rect(x - 3, y - 37, 6, 7, black[1]);
      part.shape([[x - 7, y - 39], [x, y - 47], [x + 7, y - 39]], isFine ? gold : red, 0.05);
      drawHouseDoor(part, x, y, 7, 11, isFine ? red : green);
      part.rect(x - 6, y - 1, 12, 1, stone[4]);
      [x - 15, x + 9].forEach((left) => drawLitWindow(part, left, y - 14, 6, 6, white[3]));
      part.rect(x - 8, y - 16, 16, 3, wood[3]); // the sign
      part.rect(x - 8, y - 16, 16, 1, wood[4]);
      [-6, -3, 0, 3].forEach((left) => part.rect(x + left, y - 15, 2, 1, wood[1]));
      if (!isFine) return;
      [x - 16, x + 8].forEach((left) => drawFlowerBox(part, left, y - 6, 8));
      for (let i = 0; i < 6; i += 1) part.rect(x - 17 + i * 6, y - 18, 4, 2, [red[3], gold[3], green[3]][i % 3]); // small flags
      part.rect(x - 1, y - 51, 1, 5, wood[1]);
      part.rect(x, y - 51, 6, 3, red[3]);
    },

    windmill(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { plaster, stone, red, wood, blue, white } = PALETTE;
      part.shape([[x - 6, y - 32], [x + 6, y - 32], [x + 11, y - 1], [x - 11, y - 1]], isFine ? [plaster[1], plaster[2], plaster[3], '#ffffff', '#ffffff'] : plaster, 0.16);
      part.rect(x - 12, y - 5, 24, 5, stone[3]); // field stones at the bottom
      [[-11, -4, 5], [-4, -5, 6], [4, -4, 5], [-7, -2, 5], [1, -2, 6]].forEach(([left, up, wide]) => part.rect(x + left, y + up, wide, 1, stone[4]));
      part.blob(x, y - 33, 8, 7, isFine ? blue : red, 0.04); // the cap
      part.rect(x - 8, y - 32, 16, 1, isFine ? blue[1] : red[1]);
      drawHouseDoor(part, x, y, 5, 10);
      drawLitWindow(part, x - 7, y - 16, 3, 4);
      drawLitWindow(part, x + 4, y - 20, 3, 4);
      part.rect(x + 12, y - 6, 7, 6, plaster[3]); // sacks of flour
      part.rect(x + 13, y - 8, 4, 2, plaster[4]);
      part.rect(x + 16, y - 6, 3, 6, plaster[2]);
      if (!isFine) return;
      part.rect(x - 13, y - 23, 26, 2, wood[3]); // a balcony all around
      for (let left = -12; left < 13; left += 4) part.rect(x + left, y - 27, 1, 4, wood[2]);
      part.rect(x - 13, y - 28, 26, 1, wood[4]);
      drawFlowerBox(part, x - 8, y - 11, 5);
      drawBush(part, x - 17, y, true);
      part.rect(x - 1, y - 41, 2, 2, white[4]);
    },

    library(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { stone, red, purple, white, gold, brown, green, wood, leaf } = PALETTE;
      drawFacade(part, x - 16, y - 23, 32, 23, stone);
      // the roof is a book that somebody has put down for a moment
      const cover = isFine ? purple : red;
      for (let row = 0; row < 19; row += 1) {
        const half = 2 + Math.round(row * 1.02);
        part.rect(x - half, y - 40 + row, half, 1, cover[3]);
        part.rect(x, y - 40 + row, half, 1, cover[2]);
        if (row < 4) continue;
        const pages = half - 4;
        part.rect(x - pages, y - 40 + row, pages * 2, 1, white[4]);
        for (let i = pages - 1; i > 0; i -= 3) { part.dot(x - i, y - 40 + row, white[2]); part.dot(x + i - 1, y - 40 + row, white[1]); }
      }
      part.rect(x - 21, y - 22, 5, 2, cover[1]);
      part.rect(x + 16, y - 22, 5, 2, cover[1]);
      part.rect(x - 16, y - 21, 32, 1, stone[1]);
      part.rect(x + 3, y - 24, 3, 8, gold[3]); // the bookmark
      part.rect(x + 3, y - 16, 1, 2, gold[3]);
      part.rect(x + 5, y - 16, 1, 2, gold[2]);
      [x - 13, x + 7].forEach((left) => { // books in the windows
        part.rect(left - 1, y - 18, 8, 13, brown[1]);
        part.rect(left, y - 17, 6, 11, gold[4]);
        [0, 5].forEach((down) => {
          [red[2], green[2], PALETTE.blue[2], gold[2], purple[3], red[3]].forEach((color, i) => part.rect(left + i, y - 16 + down + (i % 3 === 1 ? 1 : 0), 1, i % 3 === 1 ? 3 : 4, color));
          part.rect(left, y - 12 + down, 6, 1, wood[2]);
        });
      });
      drawHouseDoor(part, x, y, 7, 13, PALETTE.brown);
      part.rect(x - 6, y - 1, 12, 1, stone[4]);
      if (!isFine) return;
      part.rect(x - 21, y - 23, 5, 2, gold[3]); // golden corners
      part.rect(x + 16, y - 23, 5, 2, gold[3]);
      part.rect(x - 2, y - 40, 4, 2, gold[4]);
      [[-16, -10], [-15, -6], [-16, -14], [14, -8], [15, -12], [14, -4]].forEach(([left, up]) => { part.rect(x + left, y + up, 2, 3, leaf[2]); part.dot(x + left, y + up, leaf[3]); }); // ivy
    },

    theatre(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { plaster, red, gold, white, purple } = PALETTE;
      drawFacade(part, x - 18, y - 24, 36, 24, plaster);
      part.shape([[x - 21, y - 24], [x, y - 37], [x + 21, y - 24]], isFine ? [purple[0], purple[1], purple[2], purple[3]] : [plaster[0], plaster[1], plaster[2], plaster[3]], 0.18);
      part.rect(x - 21, y - 25, 42, 3, plaster[4]);
      part.rect(x - 21, y - 23, 42, 1, plaster[1]);
      part.rect(x - 9, y - 20, 18, 20, purple[0]); // the stage door
      [[-9, 6], [3, 6]].forEach(([left, wide]) => { // the curtain
        for (let i = 0; i < wide; i += 1) part.rect(x + left + i, y - 20, 1, 18, red[[3, 2, 2][i % 3]]);
        part.rect(x + left, y - 9, wide, 1, gold[3]);
      });
      part.rect(x - 9, y - 21, 18, 3, red[2]);
      for (let i = 0; i < 6; i += 1) part.rect(x - 9 + i * 3, y - 18, 2, 1, red[3]);
      [-17, -12, 10, 15].forEach((left) => { part.rect(x + left, y - 21, 3, 20, white[4]); part.rect(x + left + 2, y - 21, 1, 20, white[2]); });
      part.rect(x - 19, y - 2, 38, 2, PALETTE.stone[4]);
      // two masks, one is glad
      part.blob(x - 3, y - 29, 3, 3.4, white, 0.3);
      part.blob(x + 4, y - 28, 3, 3.4, [gold[1], gold[2], gold[3], gold[4]], 0.2);
      [[-5, -30], [-3, -30], [3, -29], [5, -29]].forEach(([left, up]) => part.rect(x + left, y + up, 1, 1, OUTLINE));
      part.rect(x - 5, y - 28, 1, 1, red[2]);
      part.rect(x - 4, y - 27, 2, 1, red[2]);
      part.rect(x + 3, y - 26, 3, 1, red[1]);
      if (!isFine) return;
      [-20, 18].forEach((left) => { part.rect(x + left, y - 28, 2, 3, gold[3]); part.rect(x + left, y - 30, 2, 2, gold[4]); }); // golden figures
      part.rect(x - 1, y - 41, 2, 4, gold[3]);
      part.rect(x - 2, y - 40, 4, 1, gold[4]);
      part.rect(x - 9, y - 2, 18, 2, red[2]);
      part.rect(x - 9, y - 2, 18, 1, red[3]);
      [-17, -12, 10, 15].forEach((left) => part.rect(x + left, y - 21, 3, 2, gold[3]));
    },

    bathhouse(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { teal, white, blue, gold, stone, black, red } = PALETTE;
      part.blob(x, y - 21, 13, 13, teal, 0.02); // the big dome; its lower half is behind the wall
      if (isFine) [-14, 14].forEach((left) => { part.blob(x + left, y - 20, 5, 6, gold, 0.02); part.rect(x + left, y - 29, 1, 3, gold[3]); });
      drawFacade(part, x - 17, y - 18, 34, 18, white);
      part.rect(x - 17, y - 8, 34, 6, blue[4]); // blue tiles
      for (let i = 0; i < 17; i += 1) part.rect(x - 17 + i * 2, y - 8 + (i % 2) * 3, 2, 3, blue[3]);
      part.rect(x + 9, y - 8, 8, 6, blue[2]);
      for (let i = 0; i < 4; i += 1) part.rect(x + 9 + i * 2, y - 8 + (i % 2) * 3, 2, 3, blue[3]);
      part.rect(x - 19, y - 20, 38, 3, teal[2]);
      part.rect(x - 19, y - 20, 38, 1, teal[4]);
      [x - 13, x + 9].forEach((left) => { // round windows
        part.rect(left - 1, y - 16, 6, 6, stone[2]);
        part.rect(left, y - 15, 4, 4, blue[2]);
        part.rect(left, y - 15, 2, 1, blue[4]);
      });
      part.rect(x - 6, y - 13, 12, 13, teal[1]); // the way in, with a towel
      part.rect(x - 5, y - 14, 10, 1, teal[1]);
      part.rect(x - 4, y - 11, 8, 11, black[1]);
      part.rect(x - 4, y - 11, 8, 4, white[4]);
      part.rect(x - 4, y - 9, 8, 1, red[3]);
      part.rect(x - 1, y - 37, 2, 3, gold[3]);
      part.rect(x - 2, y - 36, 4, 1, gold[4]);
      if (isFine) part.map(['..yy..', '..yyo.', 'y.yy..', 'yyyyy.', '.yyyy.'], { y: gold[3], o: PALETTE.orange[2] }, x - 3, y - 42); // a duck on the roof
    },

    observatory(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { stone, blue, purple, gold, black } = PALETTE;
      part.shape([[x - 12, y - 24], [x + 12, y - 24], [x + 13, y], [x - 13, y]], stone, 0.14);
      for (let i = 0; i < 10; i += 1) part.rect(x - 10 + noiseAt(i, 1) * 18, y - 22 + noiseAt(i, 2) * 18, 4, 1, stone[2]);
      part.rect(x - 15, y - 26, 30, 3, stone[4]);
      part.rect(x - 15, y - 24, 30, 1, stone[2]);
      part.blob(x, y - 27, 13, 13, isFine ? [purple[0], purple[1], purple[2], purple[3]] : blue, 0.02);
      part.rect(x - 15, y - 26, 30, 3, stone[4]);
      part.rect(x - 15, y - 24, 30, 1, stone[2]);
      part.shape([[x - 13, y - 23], [x + 13, y - 23], [x + 13, y - 13], [x - 13, y - 13]], stone, 0.14);
      part.rect(x + 1, y - 38, 6, 11, black[0]); // the gap for the telescope, which moves
      drawHouseDoor(part, x - 1, y, 6, 11);
      [x - 10, x + 7].forEach((left) => drawLitWindow(part, left, y - 17, 3, 5, stone[2]));
      if (!isFine) return;
      [[-9, -31], [-5, -36], [-10, -28], [-3, -30], [10, -30]].forEach(([left, up], i) => { // stars on the dome
        part.rect(x + left, y + up, 1, 1, gold[4]);
        if (i % 2 === 0) { part.rect(x + left - 1, y + up, 3, 1, gold[3]); part.rect(x + left, y + up - 1, 1, 3, gold[3]); part.dot(x + left, y + up, gold[4]); }
      });
      part.rect(x + 14, y - 13, 6, 13, stone[3]); // a small tower for the smaller stars
      part.rect(x + 14, y - 13, 2, 13, stone[4]);
      part.blob(x + 17, y - 14, 4.4, 4.4, [purple[0], purple[1], purple[2], purple[3]], 0.04);
    },

    clinic(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { white, red, green, stone, rose, plaster } = PALETTE;
      part.rect(x + 8, y - 37, 6, 13, stone[3]); // the chimney has hurt itself
      part.rect(x + 8, y - 37, 2, 13, stone[4]);
      part.rect(x + 7, y - 38, 8, 2, stone[4]);
      part.rect(x + 8, y - 34, 6, 3, plaster[3]);
      part.rect(x + 10, y - 33, 2, 1, plaster[1]);
      drawFacade(part, x - 16, y - 20, 32, 20, white);
      drawTileRoof(part, x - 19, y - 31, 38, 12, 8, green);
      part.rect(x - 8, y - 29, 16, 11, white[4]); // a sign with a heart that feels better already
      part.map(['.rr.rr.', 'rRRrrrr', 'rRrrrrr', '.rrpprr', '..ppr..', '...r...'], { r: red[2], R: red[4], p: plaster[3] }, x - 4, y - 27);
      [x - 13, x + 8].forEach((left) => {
        drawLitWindow(part, left, y - 14, 5, 6, green[2]);
        part.rect(left, y - 14, 2, 3, white[4]); // a curtain
      });
      drawHouseDoor(part, x, y, 7, 11, green);
      part.rect(x - 1, y - 8, 3, 1, white[4]);
      part.rect(x, y - 9, 1, 3, white[4]);
      if (!isFine) return;
      [x - 14, x + 7].forEach((left) => drawFlowerBox(part, left, y - 6, 7));
      drawBush(part, x - 18, y, true);
      drawBush(part, x + 18, y, true);
      part.rect(x - 7, y - 14, 14, 2, rose[2]); // a small roof over the door
      for (let i = 0; i < 14; i += 4) part.rect(x - 7 + i, y - 14, 2, 3, white[4]);
    },

    bandstand(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { wood, white, green, gold, red, stone, purple } = PALETTE;
      const cloth = isFine ? purple : green;
      part.rect(x - 17, y - 5, 34, 5, stone[3]);
      part.rect(x - 17, y - 5, 34, 1, stone[4]);
      for (let i = 0; i < 34; i += 5) part.rect(x - 16 + i, y - 3, 3, 1, stone[2]);
      [-16, -8, 7, 15].forEach((left) => { part.rect(x + left, y - 24, 2, 19, white[4]); part.rect(x + left + 1, y - 24, 1, 19, white[2]); });
      part.rect(x - 16, y - 9, 9, 1, white[3]);
      part.rect(x + 8, y - 9, 9, 1, white[3]);
      for (let i = 0; i < 9; i += 2) { part.rect(x - 16 + i, y - 8, 1, 3, white[3]); part.rect(x + 8 + i, y - 8, 1, 3, white[2]); }
      for (let row = 0; row < 12; row += 1) { // the striped roof
        const half = Math.round(4 + row * 1.35);
        for (let left = -half; left < half; left += 1) {
          const stripe = Math.floor(((left + half) / (half * 2)) * 8);
          part.dot(x + left, y - 36 + row, stripe % 2 ? white[stripe > 4 ? 2 : 4] : cloth[stripe > 4 ? 2 : 3]);
        }
      }
      for (let i = 0; i < 9; i += 1) part.rect(x - 18 + i * 4, y - 24, 3, 2, i % 2 ? white[3] : cloth[2]);
      part.rect(x - 1, y - 40, 2, 4, wood[2]);
      part.blob(x, y - 41, 2.2, 2.2, gold, 0.2);
      part.rect(x - 4, y - 4, 8, 4, wood[3]); // steps
      part.rect(x - 4, y - 4, 8, 1, wood[4]);
      part.rect(x - 4, y - 2, 8, 1, wood[1]);
      if (!isFine) return;
      part.rect(x - 3, y - 47, 1, 5, gold[3]); // a golden lyre
      part.rect(x + 2, y - 47, 1, 5, gold[3]);
      part.rect(x - 4, y - 48, 2, 1, gold[4]);
      part.rect(x + 2, y - 48, 2, 1, gold[4]);
      part.rect(x - 2, y - 43, 4, 1, gold[4]);
      [-14, -10, 9, 13].forEach((left, i) => part.rect(x + left, y - 10, 2, 1, i % 2 ? red[3] : gold[3]));
      [-18, 18].forEach((left) => drawBush(part, x + left, y, true));
    },

    shoes(part, isFine) { // the house is a shoe, a left one
      const { x, y } = PLOT_PAPER;
      const { brown, red, gold, wood, white, blue } = PALETTE;
      const leather = isFine ? red : brown;
      part.shape([[x - 13, y - 40], [x + 3, y - 40], [x + 5, y - 16], [x - 15, y - 16]], leather, 0.1);
      part.shape([[x - 15, y - 17], [x + 6, y - 17], [x + 12, y - 3], [x - 15, y - 3]], leather, 0.08);
      part.blob(x + 9, y - 9, 10, 7.5, leather, 0.06);
      part.rect(x - 15, y - 6, 33, 3, leather[2]);
      part.rect(x - 16, y - 3, 35, 3, wood[1]); // the sole
      part.rect(x - 16, y - 3, 35, 1, wood[4]);
      part.rect(x - 16, y - 1, 9, 1, wood[0]);
      part.rect(x - 14, y - 42, 18, 4, leather[4]); // the rim
      part.rect(x - 14, y - 39, 18, 1, leather[1]);
      [[1, -34], [2, -29], [3, -24], [4, -19]].forEach(([left, up], i) => { // the laces
        part.rect(x + left - 4, y + up, 6, 1, i % 2 && isFine ? gold[4] : white[4]);
        part.rect(x + left - 4, y + up + 1, 1, 1, gold[3]);
        part.rect(x + left + 1, y + up + 1, 1, 1, gold[1]);
      });
      drawLitWindow(part, x - 11, y - 34, 4, 5);
      drawLitWindow(part, x - 11, y - 22, 4, 4);
      drawLitWindow(part, x + 7, y - 12, 4, 4);
      drawHouseDoor(part, x - 7, y - 2, 6, 11);
      if (!isFine) return;
      part.rect(x + 12, y - 9, 6, 5, gold[3]); // a buckle
      part.rect(x + 13, y - 8, 4, 3, leather[1]);
      part.rect(x - 10, y - 50, 1, 9, wood[1]);
      part.rect(x - 9, y - 50, 8, 5, blue[2]);
      part.rect(x - 7, y - 49, 2, 3, gold[4]);
      part.rect(x - 7, y - 47, 4, 1, gold[4]);
      drawFlowerBox(part, x - 12, y - 28, 6);
    },

    clouds(part, isFine) { // a tower to be a little closer to the clouds
      const { x, y } = PLOT_PAPER;
      const { wood, blue, white, stone, red, gold } = PALETTE;
      const poles = isFine ? [blue[2], blue[3]] : [wood[2], wood[3]];
      [[-13, -8], [12, 7]].forEach(([foot, top]) => { part.line(x + foot, y - 1, x + top, y - 33, poles[1]); part.line(x + foot + 1, y - 1, x + top + 1, y - 33, poles[0]); });
      [-1, -12, -23].forEach((up, i) => {
        const half = 12 - i * 2;
        part.line(x - half, y + up, x + half - 2, y + up - 10, poles[0]);
        part.line(x + half, y + up, x - half + 2, y + up - 10, poles[0]);
        part.rect(x - half + 1, y + up - 11, half * 2 - 1, 1, poles[1]);
      });
      [-3, 2].forEach((left) => part.rect(x + left, y - 33, 1, 33, wood[4])); // the ladder
      for (let up = 2; up < 33; up += 3) part.rect(x - 2, y - up, 4, 1, wood[3]);
      part.rect(x - 14, y - 1, 5, 1, stone[3]);
      part.rect(x + 10, y - 1, 5, 1, stone[3]);
      part.rect(x - 13, y - 35, 26, 3, wood[3]); // the platform
      part.rect(x - 13, y - 35, 26, 1, wood[4]);
      part.rect(x - 13, y - 33, 26, 1, wood[1]);
      [-13, 12].forEach((left) => part.rect(x + left, y - 41, 1, 6, wood[2]));
      part.rect(x - 13, y - 41, 6, 1, wood[4]);
      part.rect(x + 7, y - 41, 6, 1, wood[4]);
      if (!isFine) return;
      part.rect(x - 14, y - 53, 1, 18, wood[1]); // an umbrella for the days when a cloud is too close
      part.shape([[x - 22, y - 46], [x - 14, y - 53], [x - 5, y - 46]], red, 0.1);
      [-19, -13].forEach((left) => part.rect(x + left, y - 47, 3, 1, white[4]));
      part.rect(x + 9, y - 39, 3, 4, gold[3]);
      drawBush(part, x - 18, y, true);
      drawBush(part, x + 18, y, false);
    },

    geese(part, isFine) { // five windows, and somebody with a long neck in every one of them
      const { x, y } = PLOT_PAPER;
      const { rose, white, gold, red, wood, blue, black } = PALETTE;
      drawFacade(part, x - 17, y - 32, 34, 32, [rose[0], rose[1], rose[2], rose[4], '#ffe6e8']);
      part.rect(x - 19, y - 35, 38, 4, white[4]);
      part.rect(x - 19, y - 32, 38, 1, white[2]);
      part.shape([[x - 13, y - 35], [x - 10, y - 43], [x + 10, y - 43], [x + 13, y - 35]], red, 0.04);
      part.rect(x - 8, y - 44, 16, 8, gold[3]); // the sign: a goose
      part.rect(x - 7, y - 43, 14, 6, blue[1]);
      part.map(['.ww....', 'oww...w', '..wwwww', '..wwww.', '...ww..'], { w: '#ffffff', o: PALETTE.orange[3] }, x - 4, y - 43);
      [-14, -3, 8].forEach((left) => { part.rect(x + left - 1, y - 28, 8, 10, white[4]); part.rect(x + left, y - 27, 6, 8, black[1]); part.rect(x + left, y - 20, 6, 1, wood[3]); });
      [-14, 8].forEach((left) => { part.rect(x + left - 1, y - 14, 8, 10, white[4]); part.rect(x + left, y - 13, 6, 8, black[1]); part.rect(x + left, y - 6, 6, 1, wood[3]); });
      part.rect(x - 5, y - 13, 10, 13, white[4]);
      part.rect(x - 4, y - 12, 8, 12, wood[2]);
      part.rect(x - 4, y - 12, 8, 1, wood[1]);
      part.rect(x, y - 12, 1, 12, wood[1]);
      part.rect(x - 6, y - 1, 12, 1, wood[4]);
      if (!isFine) return;
      for (let i = 0; i < 5; i += 1) part.map(['.y.', 'yyy', 'y.y'], { y: gold[4] }, x - 14 + i * 6, y - 35 + (i % 2)); // five stars
      for (let i = 0; i < 16; i += 1) part.rect(x - 8 + i, y - 16, 1, 3, i % 4 < 2 ? red[2] : white[4]);
      part.rect(x - 4, y - 1, 8, 1, red[2]);
      [-18, 18].forEach((left) => drawBush(part, x + left, y, true));
    },

    fountain(part, isFine) {
      const { x, y } = PLOT_PAPER;
      const { stone, gold } = PALETTE;
      const rim = isFine ? [stone[1], stone[2], '#c9c2d4', '#ffffff', '#ffffff'] : stone;
      part.blob(x, y - 4, 17, 5, rim, 0.22);
      part.rect(x - 17, y - 5, 34, 3, rim[3]);
      part.rect(x + 8, y - 5, 9, 3, rim[2]);
      part.rect(x - 17, y - 6, 34, 1, rim[4]);
      part.rect(x - 2, y - 17, 5, 12, rim[3]);
      part.rect(x + 1, y - 17, 2, 12, rim[2]);
      part.shape([[x - 9, y - 18], [x + 9, y - 18], [x + 5, y - 14], [x - 5, y - 14]], rim, 0.1);
      part.rect(x - 9, y - 19, 18, 1, rim[4]);
      if (!isFine) { part.blob(x, y - 21, 2.6, 2.6, rim, 0.1); return; }
      part.map(['...ggg...', 'g.gGGGgg.', 'gggGGGgEg', 'g.gggggg.', '...dgd...', '....g....', '...gg....'], { g: gold[2], G: gold[4], d: gold[1], E: OUTLINE }, x - 4, y - 27); // a golden fish
    },
  };


  // ---- the same buildings very small, for the map and for the view from the hall: nine squares wide, about as high.
  const SMALL_HOUSES = {
    school: ['...rr....', '..rrrr...', '..wkkw...', '..wkkw...', '.bbbbbbB.', 'bbbbbbbBB', 'oooooooO.', 'oyoddoyO.', 'oyoddoyO.', 'ooodDooO.'],
    windmill: ['...rrr...', '..rrrrR..', '..rrrrR..', '..RRRRR..', '...ppP...', '..pppP...', '..pypP...', '..ppppP..', '.ppppPP..', '.ppddpP..', '.ssddsS..'],
    library: ['....rR...', '...rrRR..', '..rrwwRR.', '.rrwwwwRR', 'rrwwwwwwR', '.ssssssS.', '.bgsddgbS', '.gbsddbgS', '.bgsddgbS'],
    theatre: ['....p....', '...ppP...', '..pwwgP..', '.pppppPP.', 'pppppppPP', '.wrrkrrW.', '.wrkkkrW.', '.wrkkkrW.', '.wrkkkrW.', 'sssssssSS'],
    bathhouse: ['....g....', '...tt....', '..tttt...', '.ttttttT.', '.ttttttT.', 'TTTTTTTTT', '.wwwwwwW.', '.wbwkkbW.', '.cCckkcC.', '.CcCkkCc.'],
    observatory: ['...bb....', '..bbkkB..', '.bbbkkBB.', '.bbbkkBB.', '.wwwwwwW.', '..ssssS..', '..sysyS..', '..ssssS..', '..sddsS..', '..sddsS..'],
    clinic: ['......ss.', '..ggggss.', '.gwwwwgG.', '.gwrrwgG.', 'ggwrrwgGG', '.wwwwwwW.', '.wywddyW.', '.wywddyW.', '.wwwddwW.'],
    bandstand: ['....y....', '...gwg...', '..gwgwG..', '.gwgwgwG.', 'gwgwgwgwG', '.w.w.w.W.', '.w.w.w.W.', '.w.w.w.W.', '.wwwwwwW.', 'ssssssssS'],
    shoes: ['.oooo....', '.nyno....', '.nnnw....', '.nynn....', '.nnnw....', '.nnnnnn..', '.nddnynn.', '.nddnnnnN', 'NNNNNNNNN'],
    clouds: ['.d.....d.', '.dn...nd.', '.nnnnnnn.', '..nkykn..', '..nkykn..', '.n.kyk.n.', '.nnnynnn.', '.n.kyk.n.', 'n..kyk..n', 'nnnnynnnn', 'n..kyk..n'],
    geese: ['...rrR...', '..yyyyy..', '..ybbby..', '.wwwwwww.', '.iikiikI.', '.iwkiwkI.', '.iiiiiiI.', '.kiddkiI.', '.kiddwiI.', '.iiddiiI.'],
  };
  const SMALL_COLORS = {
    r: PALETTE.red[3], R: PALETTE.red[1], b: PALETTE.blue[3], B: PALETTE.blue[1], w: PALETTE.white[4], W: PALETTE.white[2], k: PALETTE.black[1], o: PALETTE.roof[3], O: PALETTE.roof[1],
    y: PALETTE.gold[4], d: PALETTE.wood[2], D: PALETTE.wood[1], p: PALETTE.plaster[4], P: PALETTE.plaster[2], s: PALETTE.stone[4], S: PALETTE.stone[2], g: PALETTE.green[3], G: PALETTE.green[1],
    t: PALETTE.teal[3], T: PALETTE.teal[1], c: PALETTE.blue[4], C: PALETTE.blue[2], n: PALETTE.wood[3], N: PALETTE.wood[1], i: PALETTE.rose[4], I: PALETTE.rose[3],
  };
  const SMALL_SITE = ['n......n.', 'nnnnnnnn.', 'n.d..d.n.', 'nnnnnnnn.', 'n.w..w.n.', 'nwwwwwwn.', 'nwwwwwwn.'];
  const SMALL_FOUNTAIN = ['....c....', '...cCc...', '..c.w.c..', '..sswss..', '....s....', '.ssccsss.', 'sccccccsS', '.sSSSSSS.'];

  function drawSmall(rows, outline = OUTLINE) {
    const layer = new PixelLayer(11, rows.length + 2);
    layer.outlined((part) => part.map(rows, SMALL_COLORS, 1, 1), outline);
    return layer;
  }

  // ---- the people of the town, as small as they are from the terrace of the castle
  const TINY = { width: 11, height: 15, footX: 5, footY: 14 };
  const TINY_ROWS = ['..hhh..', '.hhhhh.', '.hSESE.', '..SSSS.', '..ccc..', '.cCCCc.', '.sCCCs.', '..CCC..'];
  const TINY_LEGS = { stand: ['..P.P..', '..K.K..'], stride: ['.PP.PP.', '.K...K.'], pass: ['..PPP..', '...K...'] };
  const TINY_SKIRT = { stand: ['.CCCCC.', '..K.K..'], stride: ['.CCCCC.', '.K...K.'], pass: ['.CCCCC.', '...K...'] };
  const TINY_CHILD = ['..hhh..', '.hhhhh.', '.hSESE.', '..SSSS.', '..CCC..', '.sCCCs.'];
  const TINY_HATS = { straw: ['..ggg..', '.ggggg.', 'ggggggg'], cap: ['..HHH..', '.HHHHHH'], hood: ['..HHH..', '.HHHHH.', '.HSESE.', '.HSSSS.'], helmet: ['..ggg..', '.gggGG.'], cook: ['.wwwww.', '..www..'], bow: ['.Hh.hH.', '.hHHHh.'] };

  // look: { hair, skin, top, legs, hat, hatColor, skirt, child }
  function drawTiny({ hair = 'brown', skin = 'skin', top = 'blue', legs = 'brown', hat, hatColor = 'red', skirt, child }, step) {
    const [tones, cloth, trousers, cover, face] = [PALETTE[hair], PALETTE[top], PALETTE[legs], PALETTE[hatColor], PALETTE[skin]];
    const colors = {
      h: tones[3], S: face[3], s: face[2], E: OUTLINE, C: cloth[3], c: cloth[2], P: trousers[2], K: PALETTE.brown[1], H: cover[2], g: PALETTE.gold[3], G: PALETTE.gold[2], w: '#ffffff',
    };
    const rows = [...(child ? TINY_CHILD : TINY_ROWS), ...(skirt ? TINY_SKIRT : TINY_LEGS)[step].slice(child ? 1 : 0)];
    const hatRows = TINY_HATS[hat] ?? [];
    hatRows.forEach((row, i) => { rows[i] = row; });
    return outlinedThing(TINY.width, TINY.height, (part) => part.map(rows, colors, 2, TINY.footY - rows.length));
  }

  // ---- a building that grows: only its lower part stands, between poles and planks
  function heightOf(layer) {
    const { data } = layer.context.getImageData(0, 0, layer.width, layer.height);
    const first = data.findIndex((value, i) => i % 4 === 3 && value > 0);
    return PLOT_PAPER.y - Math.floor(first / 4 / layer.width);
  }

  function drawSite(house, share) {
    const { wood, stone, plaster } = PALETTE;
    const { x, y, width } = PLOT_PAPER;
    const tall = heightOf(house);
    const stands = Math.round(tall * share);
    const layer = new PixelLayer(width, PLOT_PAPER.height);
    layer.context.drawImage(house.canvas, 0, y - stands, width, stands + 2, 0, y - stands, width, stands + 2);
    const { data } = layer.context.getImageData(0, y - stands, width, 1);
    for (let left = 0; left < width; left += 1) if (data[left * 4 + 3] > 0) layer.dot(left, y - stands, OUTLINE); // the open end of the walls
    const top = Math.min(tall, stands + 9);
    layer.outlined((part) => {
      [3, 41].forEach((left) => { part.rect(left, y - top, 2, top, wood[3]); part.rect(left + 1, y - top, 1, top, wood[2]); });
      for (let up = 11; up < top; up += 12) {
        part.rect(1, y - up, 44, 2, wood[4]);
        part.rect(1, y - up + 1, 44, 1, wood[2]);
      }
      part.line(4, y - 1, 12, y - Math.min(top, 11), wood[3]); // boards across the corners
      part.line(41, y - 1, 33, y - Math.min(top, 11), wood[3]);
      part.rect(x + 9, y - 4, 8, 4, plaster[2]); // stones and planks for tomorrow
      part.rect(x + 9, y - 4, 8, 1, plaster[4]);
      part.rect(x + 12, y - 4, 1, 4, plaster[0]);
      part.rect(x - 15, y - 3, 9, 3, wood[3]);
      part.rect(x - 15, y - 2, 9, 1, wood[1]);
      part.rect(x - 14, y - 5, 7, 2, stone[3]);
    });
    return { layer, stands, top };
  }

  // ---- the stake of an empty plot, and what has been brought there already
  function drawStake(wave) {
    const { wood, gold, red } = PALETTE;
    return outlinedThing(24, 22, (part) => {
      [[1, 15], [20, 15]].forEach(([left, up]) => part.rect(left, up, 1, 5, wood[3]));
      part.rect(1, 16, 20, 1, PALETTE.white[3]); // a string around it
      part.rect(9, 3, 2, 18, wood[3]);
      part.rect(10, 3, 1, 18, wood[2]);
      const sway = [0, 1, 1, 0];
      for (let i = 0; i < 9; i += 1) part.rect(11 + i, 3 + sway[(wave + 8 - Math.floor(i / 2)) % 4], 1, i > 6 ? 4 : 6, i % 9 < 2 ? gold[3] : [red[2], red[3]][sway[(wave + 9 - Math.floor(i / 2)) % 4]]);
    });
  }

  function drawPlotGround(layer, x, y, half = 21) {
    const { dirt } = PALETTE;
    for (let row = -8; row <= 3; row += 1) {
      const wide = half * Math.sqrt(1 - ((row + 2.5) / 6.4) ** 2);
      for (let left = Math.ceil(-wide); left < wide; left += 1) layer.dot(x + left, y + row, toneAt([dirt[2], dirt[3], dirt[4]], 0.5 + noiseAt((x + left) >> 1, y + row, 6) * 0.45, x + left, y + row, 0.4));
    }
  }

  // ---- the ribbon before the door, and the hand of the king
  function drawRibbonBow(part, x, y) {
    const { red } = PALETTE;
    part.map(['rr...rr', 'rRr.rRr', 'rrrrrrr', '.r.r.r.', 'rr...rr'], { r: red[3], R: red[1] }, x - 3, y - 2);
  }

  const ROYAL_HAND = { width: 60, height: 34, tipX: 6, tipY: 16 };
  function drawRoyalHand(open) {
    const { red, white, skin, gold, stone } = PALETTE;
    return outlinedThing(ROYAL_HAND.width, ROYAL_HAND.height, (part) => {
      const spread = [0, 4, 8][open];
      [[-1, stone[4], stone[3]], [1, '#ffffff', stone[3]]].forEach(([side, light, shade]) => { // two blades
        for (let i = 0; i < 24; i += 1) {
          const far = Math.round(((i / 24) ** 1.1) * spread * side);
          const thick = i > 20 ? 1 : 2;
          part.rect(26 - i, 16 + far + (side > 0 ? 0 : -1), 1, thick, light);
          if (thick > 1) part.rect(26 - i, 16 + far + (side > 0 ? 1 : 0), 1, 1, shade);
        }
      });
      part.rect(25, 14, 4, 5, gold[2]);
      part.rect(26, 15, 2, 2, gold[4]);
      [-1, 1].forEach((side) => { // the rings for the fingers
        const y = 16 + side * (4 + Math.round(spread / 2));
        part.line(28, 16, 32, y, gold[3]);
        part.line(28, 17, 32, y + 1, gold[2]);
        part.blob(35, y + 0.5, 4.4, 3.6, [gold[1], gold[2], gold[3], gold[4]], 0.1);
      });
      const [low, high] = [16 + 4 + Math.round(spread / 2), 16 - 4 - Math.round(spread / 2)];
      part.rect(33, high - 1, 11, 4, skin[3]); // thumb, fingers and the back of the hand
      part.rect(33, high - 1, 11, 1, skin[4]);
      part.rect(33, low - 1, 12, 4, skin[3]);
      part.rect(33, low + 2, 12, 1, skin[2]);
      part.shape([[40, 9], [48, 10], [48, 25], [40, 24]], skin, 0.06);
      part.rect(46, 7, 6, 20, white[4]); // the fur of his sleeve
      part.rect(50, 7, 2, 20, white[2]);
      [[47, 10], [49, 15], [47, 20], [49, 24]].forEach(([x, y]) => part.rect(x, y, 1, 2, PALETTE.black[1]));
      part.rect(52, 8, 8, 18, red[2]);
      part.rect(52, 8, 8, 3, red[3]);
      part.rect(52, 22, 8, 4, red[1]);
    });
  }

  // ---- what can be built. price: gold, wood and helpers; the helpers come home when the ribbon is cut. fine: what the second,
  // more beautiful one costs. brings: what it does for the town every evening, first plain, then fine. What has a minus it
  // needs for its work, and without it the house stays shut. shut: what is told then. said: what is told of a good evening.
  // Everything is written for a town, because nobody smaller builds a square, and it grows with the kingdom, see forTheTown().
  // Count a loaf or a log as two coins, somebody new as seven and a point of the mood as six, and every house has paid
  // itself back after 8 to 12 evenings. So there is no best one: it depends on what the king is short of.
  const PLANS = {
    bandstand: {
      title: 'Bandstand', price: { gold: 40, wood: 14, people: 2 }, days: 2, fine: { gold: 45, wood: 12 }, about: 'Three musicians and almost one song.', news: 'The bandstand is open. The song is nearly finished.',
      brings: [{ mood: 2, bread: -2 }, { mood: 4, bread: -4 }], said: ['The band played its song. Twice.', 'The band found a new note.'], shut: 'No bread: the band would not play.',
    },
    windmill: {
      title: 'Windmill', price: { gold: 45, wood: 24, people: 3 }, days: 3, fine: { gold: 60, wood: 14 }, about: 'It turns in the wind, and when the miller sneezes.', news: 'The windmill turns. The miller is a little dizzy.',
      brings: [{ bread: 5 }, { bread: 10 }], said: ['The windmill sneezed flour.', 'The windmill never sat down.'],
    },
    school: {
      title: 'School', price: { gold: 40, wood: 18, people: 3 }, days: 3, fine: { gold: 45, wood: 12 }, about: 'Small people go in, big questions come out.', news: 'The school is open. The first lesson was the bell.',
      brings: [{ people: 1 }, { people: 2 }], said: ['The school learned to count to ten.', 'The school asked why. All day.'],
    },
    clinic: {
      title: 'Clinic', price: { gold: 50, wood: 16, people: 3 }, days: 3, fine: { gold: 50, wood: 12 }, about: 'For people, dogs and one chimney.', news: 'The clinic is open. The chimney was first in line.',
      brings: [{ people: 2, gold: -5 }, { people: 3, gold: -5 }], said: ['The clinic put a chimney to bed.', 'The clinic cured a cough. And a dog.'], shut: 'No gold: the clinic stayed shut.',
    },
    library: {
      title: 'Library', price: { gold: 60, wood: 18, people: 3 }, days: 3, fine: { gold: 60, wood: 12 }, about: 'The roof is a book. Please do not turn the page.', news: 'The library is open. Shh!',
      brings: [{ gold: 10 }, { gold: 20 }], said: ['The library said shh to a goose.', 'The library got a late fee.'],
    },
    bathhouse: {
      title: 'Bathhouse', price: { gold: 50, wood: 20, people: 4 }, days: 3, fine: { gold: 50, wood: 12 }, about: 'The whole town smells of soap. Even the goat.', news: 'The bathhouse is open. The town sings under water.',
      brings: [{ mood: 2, wood: -1 }, { mood: 4, wood: -3 }], said: ['The bathhouse washed the goat.', 'The bathhouse sang under water.'], shut: 'No wood: the bathhouse was cold.',
    },
    theatre: {
      title: 'Theatre', price: { gold: 90, wood: 24, people: 4 }, days: 4, fine: { gold: 80, wood: 16 }, about: 'Tonight: a play about a king. He is very good in it.', news: 'The theatre is open. The curtain got the most applause.',
      brings: [{ gold: 20, bread: -3 }, { gold: 40, bread: -7 }], said: ['The theatre was sold out, twice.', 'The theatre cried in act two.'], shut: 'No bread: the theatre stayed dark.',
    },
    observatory: {
      title: 'Observatory', price: { gold: 80, wood: 22, people: 4 }, days: 4, fine: { gold: 80, wood: 16 }, about: 'The stars are far away. Here a little less.', news: 'The observatory is open. The moon has waved.',
      brings: [{ bread: 3, wood: 3 }, { bread: 6, wood: 6 }], said: ['The observatory called ships home.', 'The observatory winked at the moon.'],
    },
    shoes: {
      title: 'Museum of Left Shoes', price: { gold: 30, wood: 12, people: 2 }, days: 2, fine: { gold: 35, wood: 8 }, door: -7, about: 'The right ones are on a trip.', news: 'The museum is open. Please wipe your left foot.',
      brings: [{ gold: 5 }, { gold: 10 }], said: ['The museum has one shoe more. Left.', 'The museum smells of left feet.'],
    },
    clouds: {
      title: 'Cloud Tower', price: { gold: 40, wood: 32, people: 3 }, days: 3, fine: { gold: 40, wood: 16 }, about: 'For everybody who wants to wave at a cloud.', news: 'The Cloud Tower is open. A cloud has waved back.',
      brings: [{ wood: 8, mood: -1 }, { wood: 12, mood: -1 }], said: ['The Cloud Tower ordered more rain.', 'The Cloud Tower waved at a cloud.'],
    },
    geese: {
      title: 'Goose Hotel', price: { gold: 45, wood: 20, people: 3 }, days: 3, fine: { gold: 45, wood: 12 }, about: 'Five rooms, five necks, breakfast at four.', news: 'The Goose Hotel is full. It opened an hour ago.',
      brings: [{ gold: 5, bread: 2 }, { gold: 5, bread: 2 }], said: ['The Goose Hotel is full of necks.', 'The Goose Hotel had an early night.'],
    },
    fountain: { // its gold lies in the water until the king fishes it out
      title: 'Fountain', price: { gold: 30, wood: 12, people: 2 }, days: 2, fine: { gold: 35, wood: 8 }, about: 'The puddle has been promoted.', news: 'The puddle is a fountain now. It is very proud.',
      brings: [{ gold: 5 }, { gold: 10 }], said: [],
    },
  };
  const FULL_FOUNTAIN = 5; // nights; more coins do not fit into the water
  const COINS_SEEN = 9; // in the picture
  const GOLDEN_EGG = { every: 5, gold: 40, said: 'The Goose Hotel has a golden egg!' }; // evenings, only in the fine hotel
  const TOWN_RANK = 2; // of COURT_RANKS
  const MOST_SITES = 2; // at the same time
  const GOODS = ['gold', 'wood', 'people'];

  // The plots: the foot of the building in room squares, and "small": where its small picture stands on the map, seen from
  // the foot of the square there. "hall": the same outside of the windows of the hall. The one in the middle belongs to the puddle.
  const PLOTS = {
    a: { x: 50, y: 57, small: [-19, -14], hall: [77, 58] },
    b: { x: 86, y: 51, small: [-7, -17], hall: [87, 59] },
    c: { x: 122, y: 51, small: [6, -17], hall: [110, 67] },
    d: { x: 158, y: 57, small: [18, -14], hall: [120, 66] },
    e: { x: 18, y: 72, small: [-22, -4], hall: [176, 68] },
    f: { x: 190, y: 72, small: [21, -4], hall: [187, 68] },
    middle: { x: 104, y: 81, small: [0, -6], hall: [82, 68] },
    g: { x: 43, y: 103, small: [-12, 0], hall: [176, 57] },
    h: { x: 165, y: 103, small: [11, 0], hall: [187, 58] },
  };
  const MIDDLE = 'middle';
  const freePlots = Object.keys(PLOTS).filter((plot) => plot !== MIDDLE);

  // ---- the people who come once, when "their" building is open. The rest is like in stories.js.
  Object.assign(NEW_PEOPLE, {
    edith: { name: 'Edith the Teacher', voice: 'tilda', tone: -5, look: { hair: 'brown', top: 'red', skirt: true, hat: 'bun', face: 'glasses', item: 'book' } },
    sebastian: { name: 'Sebastian the Actor', voice: 'quill', tone: 4.3, look: { hair: 'black', skin: 'tan', top: 'purple', legs: 'black', hat: 'cap', capColor: 'red', face: 'moustache', item: 'flower' } },
    galina: { name: 'Galina the Stargazer', voice: 'lilac', tone: -2.8, look: { hair: 'black', skin: 'ebony', top: 'blue', skirt: true, hat: 'turban', capColor: 'gold', item: 'telescope' } },
    rudolf: { name: 'Rudolf the Right Shoe Man', voice: 'ben', tone: 6.3, look: { hair: 'orange', top: 'green', legs: 'brown', hat: 'straw', beard: 'orange', item: 'boot' } },
    mirabel: { name: 'Mirabel the Cloud Watcher', voice: 'hazel', tone: 5.6, look: { hair: 'gold', top: 'teal', skirt: true, hat: 'goggles', item: 'umbrella' } },
    egon: { name: 'Egon the Hotel Keeper', voice: 'woody', tone: 4.6, look: { hair: 'white', skin: 'umber', top: 'red', legs: 'black', hat: 'tall', item: 'lantern' } },
  });

  Object.assign(CHAPTERS, {
    'square-school': {
      who: 'edith', mark: 'bell', words: 'My pupils counted your gold, Your Majesty. Three coins are too many! May they keep them?',
      thanks: 'They buy chalk. And then they count the chalk.', sorry: 'Then the next lesson is about taxes.',
      change: { gold: -20, people: 7 }, isLast: true, news: { yes: 'The children of the town can count to a hundred and three.' },
    },
    'square-fountain': {
      who: 'nemo', words: 'I fished in the fountain all night, and I caught nineteen wishes! Do you want the coins?',
      thanks: 'The wishes stay in the bucket. They still wriggle.', sorry: 'Then back they go. Plop, plop, plop!',
      change: { gold: 50 }, changeIfRefused: { people: 4 }, isLast: true, news: { yes: 'Old Nemo fishes for wishes now. They bite at night.', no: 'Nineteen wishes swim in the fountain again.' },
    },
    'square-bathhouse': {
      who: 'olaf', look: { item: null }, words: 'My warriors love the hot bath and will not come out! May we burn some wood for them?',
      thanks: 'Splash! That was a hug from the whole crew.', sorry: 'Then we come out. Cold, clean and sad.',
      change: { wood: -5, people: 10 }, isLast: true, news: { yes: 'Forty Vikings sit in the bathhouse and sing softly.' },
    },
    'square-theatre': {
      who: 'sebastian', words: 'I play the third tree from the left, and the whole town cries! May I have real wood for it?',
      thanks: 'I will stand still like never before!', sorry: 'Then I play the bush. The bush has a song.',
      change: { wood: -5, gold: 70 }, isLast: true, news: { yes: 'The third tree from the left got all the flowers.', no: 'The bush in the new play sang for an hour.' },
    },
    'square-windmill': {
      who: 'tilda', mark: 'mill', words: 'The new windmill is so quick that the flour flies away! May I catch it with your curtains?',
      thanks: 'Open the windows and hold your breath!', sorry: 'Then it snows flour tonight. Bring a spoon.',
      change: { bread: 12, gold: -20 }, isLast: true, news: { yes: 'The royal curtains smell of fresh bread.', no: 'It snowed flour. Nobody was cold.' },
    },
    'square-library': {
      who: 'oswin', words: 'A book came back after eighty years, Your Majesty! May I ask the reader for the late fee?',
      thanks: 'He is ninety. He says it was a slow book.', sorry: 'How kind! He cried on page three.',
      change: { gold: 70, people: -2 }, changeIfRefused: { people: 6 }, isLast: true, news: { yes: 'A late fee of eighty years was paid in small coins.', no: 'The library forgives everybody. Even page folders.' },
    },
    'square-observatory': {
      who: 'galina', words: 'I found a new star, and it blinks when I say your name! May I put it on the big map?',
      thanks: 'It blinked twice! I think that means thank you.', sorry: 'Then I tell it that you are busy.',
      change: { gold: -20, people: 9 }, isLast: true, news: { yes: 'A new star blinks over the castle. It likes the king.' },
    },
    'square-clinic': {
      who: 'amara', words: 'Everybody is healthy now, and my nurses are bored! May they bandage the town wall?',
      thanks: 'It feels better already. It stopped wobbling.', sorry: 'Then they practise on the snowman again.',
      change: { gold: -20, people: 8 }, isLast: true, news: { yes: 'The town wall wears a bandage and feels much better.' },
    },
    'square-bandstand': {
      who: 'robin', words: 'The band knows only one song, but it knows it very loudly! May I buy them a second one?',
      thanks: 'It is the same song. But backwards!', sorry: 'Then you hear the first one again. Louder!',
      change: { gold: -30, people: 9 }, isLast: true, news: { yes: 'The band can play its song in both directions now.' },
    },
    'square-shoes': {
      who: 'rudolf', mark: 'boot', words: 'You have all the left shoes, Your Majesty. I have the right ones! May they finally meet?',
      thanks: 'Look, they are dancing! Left, right, left!', sorry: 'One day, little ones. One day.',
      change: { wood: -3, gold: 60 }, isLast: true, news: { yes: 'Four hundred pairs of shoes had a party at the museum.' },
    },
    'square-clouds': {
      who: 'mirabel', words: 'A small cloud follows me home every day! May I leave it over your forest? It rains a lot.',
      thanks: 'Be good, little cloud! It waves with its wet end.', sorry: 'Then I must buy it a bed. And a very big towel.',
      change: { wood: 10, people: -1 }, isLast: true, news: { yes: 'A small private cloud waters the royal forest.' },
    },
    'square-geese': {
      who: 'egon', mark: 'goose-ask', words: 'A goose says her pillow is full of feathers, and asks whose! May I buy pillows of wool?',
      thanks: 'At last she sleeps. She snores like a ship.', sorry: 'Then I say that they are from a cloud.',
      change: { gold: -30, bread: 13 }, isLast: true, news: { yes: 'The Goose Hotel got a fifth star. A goose ate it.' },
    },
  });
  const CHAPTER_AFTER = 5; // answers after the ribbon

  // ---- the architect. She holds her plan upside down.
  Object.assign(HATS, {
    pencilBun(brush, look) {
      const hair = PALETTE[look.hair];
      brush(5, -4, 4, 1, hair[3]);
      brush(4, -3, 6, 2, hair[3]);
      brush(8, -3, 2, 2, hair[2]);
      brush(4, -1, 6, 1, hair[1]);
      [[2, -4], [3, -3], [10, -3], [11, -4]].forEach(([x, y]) => brush(x, y, 1, 1, PALETTE.gold[4])); // two pencils
      [[1, -4], [12, -4]].forEach(([x, y]) => brush(x, y, 1, 1, PALETTE.red[3]));
    },
  });
  const TOWN_PLAN = [
    'cccccccccccc', 'cWWWWWWWWWWc', 'ccWbbWWWbWcc', 'ccWbbWWWbWcc', 'ccWbbbbbbWcc', 'cWWWWWWWWWWc', 'ccWbbbbbbWcc', 'cccWbbbbWccc', 'ccccWWWWcccc', 'cccccccccccc',
  ];
  const planColors = { c: PALETTE.blue[2], b: PALETTE.blue[3], W: '#ffffff' };
  const drawPlanItem = (rows) => (layer, x, y, side) => layer.map(rows, planColors, side > 0 ? x - 1 : x - 10, y - 6);
  Object.assign(ITEMS, {
    townPlan: drawPlanItem(TOWN_PLAN), // the house hangs from the ground
    townPlanTurned: drawPlanItem([...TOWN_PLAN].reverse()),
    townPlanSide: drawPlanItem(['..cccc..', '..cWWc..', '..cbbc..', '..cWWc..', '..cbbc..', '..cbbc..', '..cWWc..', '..cccc..'].map((row) => ` ${row}  `)),
  });
  const ARCHITECT = { name: 'Theodora Topsy', voice: 'poppy', tone: -3, look: { hair: 'orange', skin: 'tan', top: 'teal', legs: 'black', hat: 'pencilBun', face: 'glasses', item: 'townPlan' } };

  addBuilder({
    place: 'square', day: 12, fact: 'square-open', person: ARCHITECT,
    words: 'May I build a town square, Your Majesty? Here is the plan! The houses hang only on paper.',
    wordsAgain: 'The puddle has grown, Your Majesty, and it asks for you! May I build a town around it now?',
    thanks: 'Wonderful! The puddle is ready already.', sorry: 'Then the puddle stays alone. Poor puddle.',
    change: { gold: -30 }, news: 'The town has a square now. So far it is a puddle.',
  });

  const BIG_SHEARS = ['..gg....gg..', '.g..g..g..g.', '.g..g..g..g.', '..ggg..ggg..', '....gyyg....', '.....yy.....', '....sSSs....', '...sS..Ss...', '..sS....Ss..', '..S......S..'];
  ICONS.scissors = {
    size: [14, 12],
    draw: (layer) => layer.outlined((part) => part.map(BIG_SHEARS, { g: PALETTE.gold[3], y: PALETTE.gold[2], s: PALETTE.stone[3], S: '#ffffff' }, 1, 1)),
  };

  // ---- the part of the kingdom: what stands where, and what it does
  const isGoods = (price) => wholeFrom(0, 1000)(price);
  const forTheTown = (change) => (hasCourt() ? court.scaled(change, court.size / COURT_RANKS[TOWN_RANK].size) : change);
  const SQUARE_WORDS = { gold: ['gold', 'gold'], bread: ['loaf', 'loaves'], wood: ['log', 'logs'], people: ['person', 'people'], happiness: ['smile', 'smiles'] };
  // For example "+20 gold, \u22123 loaves": first what comes, then what it needs. An amount and its word stay on one line.
  const listOfMoves = (change) => Object.entries(SQUARE_WORDS).filter(([key]) => change[key]).sort(([one], [other]) => (change[one] < 0) - (change[other] < 0))
    .map(([key, [one, many]]) => `${signed(change[key])}\u00a0${Math.abs(change[key]) === 1 ? one : many}`).join(', ');
  const addTo = (sum, change) => Object.entries(change).forEach(([key, amount]) => { sum[key] = (sum[key] ?? 0) + amount; });

  class TownSquare {
    constructor() {
      const site = { id: (id) => id in PLANS, stage: (stage) => ['paying', 'building', 'ready', 'open'].includes(stage), gold: isGoods, wood: isGoods, people: isGoods, day: wholeFrom(0), level: wholeFrom(1, 2), seen: wholeFrom(0, 9), price: maybe({ gold: isGoods, wood: isGoods, people: isGoods }) };
      this.example = { plots: listed(site), coins: isGoods, morningOf: wholeFrom(0), eveningOf: wholeFrom(0), visits: wholeFrom(0) };
      this.plots = {}; // plot -> { id, stage, gold, wood, people, day, level, seen, price }. "seen" is the last step that the king has seen
      this.coins = 0; // gold in the fountain
      this.morningOf = 0; // the last days that have brought something
      this.eveningOf = 0;
      this.visits = 0;
      this.levels = {}; // id -> 1 or 2 for everything that is open
      this.version = 0; // goes up when something looks different from far away
    }

    get plans() {
      return PLANS;
    }

    // ---- what a house costs and what it brings, as large as this kingdom needs it
    priceOf(id) {
      return forTheTown(PLANS[id].price);
    }

    finePriceOf(id) {
      return forTheTown(PLANS[id].fine);
    }

    hasEgg(id, level, day) {
      return id === 'geese' && level === 2 && day % GOLDEN_EGG.every === 0;
    }

    // What it moves on one evening. Of the fountain it is what falls into the water in one night.
    broughtBy(id, level, day = 1) {
      const change = forTheTown(PLANS[id].brings[level - 1]);
      if (this.hasEgg(id, level, day)) addTo(change, forTheTown({ gold: GOLDEN_EGG.gold }));
      return change;
    }

    // The same in one short line, for its card.
    promiseOf(id, level) {
      const change = this.broughtBy(id, level);
      if (id === 'fountain') return `Every night ${change.gold} gold in the water. Fish them out!`;
      const egg = id === 'geese' && level === 2 ? ` Every ${ordinalOf(GOLDEN_EGG.every)} one: a golden egg, ${signed(forTheTown({ gold: GOLDEN_EGG.gold }).gold)} gold.` : '';
      return `Every evening: ${listOfMoves(change)}.${egg}`;
    }

    // What all the houses do on this evening. Those that need nothing come first, so the bread of the windmill is there when
    // the actors get hungry. { change, open, shut }: the last two are ids.
    workOf(day) {
      const change = {};
      const isShut = (needs) => PRICE_GOODS.some((key) => needs[key] < 0 && kingdom.stockBar.amountOf(key) + (change[key] ?? 0) + needs[key] < 0);
      const houses = Object.keys(this.levels).filter((id) => id !== 'fountain').sort((one, other) => Boolean(PLANS[one].shut) - Boolean(PLANS[other].shut));
      const shut = houses.filter((id) => {
        const brought = this.broughtBy(id, this.levels[id], day);
        const stays = isShut(brought);
        if (!stays) addTo(change, brought);
        return stays;
      });
      return { change, open: houses.filter((id) => !shut.includes(id)), shut };
    }

    // One house has a sentence every evening, and one that is shut comes first.
    sentenceOf(day, { open, shut }) {
      if (shut.length > 0) return PLANS[shut[day % shut.length]].shut;
      if (open.some((id) => this.hasEgg(id, this.levels[id], day))) return GOLDEN_EGG.said;
      const tellers = this.coins > 0 ? [...open, 'fountain'] : open;
      if (tellers.length === 0) return '';
      const teller = tellers[day % tellers.length];
      if (teller === 'fountain') return `The fountain holds ${this.coins} gold.`;
      const { said } = PLANS[teller];
      return said[Math.floor(day / tellers.length) % said.length];
    }

    // ---- what stands there
    siteOn(plot) {
      return this.plots[plot] ?? null;
    }

    get sites() {
      return Object.entries(this.plots).map(([plot, site]) => ({ plot, ...site }));
    }

    get isFull() {
      return Object.keys(PLOTS).every((plot) => this.siteOn(plot)?.stage === 'open');
    }

    get busySites() {
      return this.sites.filter(({ stage }) => stage === 'paying' || stage === 'building');
    }

    get ribbons() {
      return this.sites.filter(({ stage }) => stage === 'ready');
    }

    get freePlans() {
      const taken = new Set(this.sites.map(({ id }) => id));
      return Object.keys(PLANS).filter((id) => id !== 'fountain' && !taken.has(id));
    }

    // The price is agreed on when the king chooses, so a new rank does not change it. Sites from before have the written one.
    wantedFor({ id, price }) {
      return price ?? PLANS[id].price;
    }

    missing(plot) {
      const site = this.siteOn(plot);
      const price = this.wantedFor(site);
      return Object.fromEntries(GOODS.map((key) => [key, price[key] - site[key]]).filter(([, left]) => left > 0));
    }

    // How many days of building are done.
    stepOf({ id, stage, day }) {
      const { days } = PLANS[id];
      if (stage === 'paying') return 0;
      return stage === 'building' ? clamp(kingdom.day - day, 0, days) : days;
    }

    daysLeft(site) {
      return PLANS[site.id].days - this.stepOf(site);
    }

    hasChanged() {
      this.levels = Object.fromEntries(this.sites.filter(({ stage }) => stage === 'open').map(({ id, level }) => [id, level]));
      this.version += 1;
    }

    // What the king has done is saved at once, so nothing is paid twice and nothing is lost.
    save() {
      this.hasChanged();
      if (typeof saveKingdom === 'function') saveKingdom();
    }

    // ---- what the king does
    choose(plot, id) {
      if (this.siteOn(plot) || this.sites.some((site) => site.id === id)) return;
      this.plots[plot] = { id, stage: 'paying', gold: 0, wood: 0, people: 0, day: 0, level: 1, seen: 0, price: this.priceOf(id) };
      this.save();
    }

    hasPaid(plot) {
      const site = this.siteOn(plot);
      return GOODS.some((key) => site[key] > 0);
    }

    // Before the first coin the king may still think of something else.
    forget(plot) {
      if (this.siteOn(plot)?.stage !== 'paying' || this.hasPaid(plot)) return;
      delete this.plots[plot];
      this.save();
    }

    // wanted: how much of each he gives, never more than is missing or there. Returns what was given.
    give(plot, wanted) {
      const site = this.siteOn(plot);
      if (site?.stage !== 'paying') return {};
      const missing = this.missing(plot);
      const given = {};
      Object.entries(wanted).forEach(([key, amount]) => {
        const part = Math.min(amount, missing[key] ?? 0, kingdom.stockBar.amountOf(key));
        if (part > 0) given[key] = part;
      });
      Object.entries(given).forEach(([key, amount]) => { site[key] += amount; });
      if (Object.keys(this.missing(plot)).length === 0) Object.assign(site, { stage: 'building', day: kingdom.day, seen: 0 });
      return given;
    }

    // Returns the helpers who may go home now.
    open(plot) {
      const site = this.siteOn(plot);
      if (site?.stage !== 'ready') return 0;
      const helpers = site.people;
      Object.assign(site, { stage: 'open', people: 0 });
      kingdom.learn(`built-${site.id}`, PLANS[site.id].news);
      const chapter = kingdom.storybook.chapters.get(`square-${site.id}`);
      if (chapter) kingdom.storybook.expect(chapter, CHAPTER_AFTER);
      return helpers;
    }

    canBeautify({ id, stage, level }) {
      return stage === 'open' && level === 1 && kingdom.canPay(this.finePriceOf(id));
    }

    // So many lie in the picture of the water.
    get coinsSeen() {
      if (this.coins === 0 || !this.levels.fountain) return 0;
      return clamp(Math.ceil((this.coins / (this.broughtBy('fountain', this.levels.fountain).gold * FULL_FOUNTAIN)) * COINS_SEEN), 1, COINS_SEEN);
    }

    takeCoins() {
      const { coins } = this;
      this.coins = 0;
      return coins;
    }

    // ---- what the kingdom tells
    start() {
      this.finishHouses(false);
      this.bringMorningGifts(); // when the page was closed in the night
      this.hasChanged();
    }

    morning() {
      this.finishHouses(true);
      this.bringMorningGifts();
      this.hasChanged();
    }

    finishHouses(isNews) {
      Object.values(this.plots).forEach((site) => {
        if (site.stage !== 'building' || this.daysLeft(site) > 0) return;
        site.stage = 'ready';
        if (isNews) kingdom.places.announce(`${PLANS[site.id].title}: ready for the ribbon!`);
      });
    }

    bringMorningGifts() {
      if (kingdom.day <= this.morningOf) return;
      const isFirst = this.morningOf === 0;
      this.morningOf = kingdom.day;
      if (isFirst) return;
      this.hasChanged();
      if (!this.levels.fountain) return;
      const { gold } = this.broughtBy('fountain', this.levels.fountain);
      this.coins = Math.max(this.coins, Math.min(gold * FULL_FOUNTAIN, this.coins + gold));
    }

    // The houses close, and the town brings what they have earned. The window of the evening tells of it.
    evening(day) {
      if (day <= this.eveningOf) return;
      this.eveningOf = day;
      this.hasChanged();
      const work = this.workOf(day);
      const moves = listOfMoves(work.change);
      if (moves) kingdom.give(work.change);
      const line = [moves && `The square: ${moves}.`, this.sentenceOf(day, work)].filter(Boolean).join(' ');
      if (line) kingdom.storybook.news.push(line);
    }

    visited(place) {
      if (place === 'square') this.visits += 1;
    }

    // What waits there, for the map.
    get gift() {
      if (this.ribbons.length > 0) return 'scissors';
      return this.levels.fountain && this.coins >= this.broughtBy('fountain', this.levels.fountain).gold * 2 ? 'gold' : null;
    }

    pack() {
      const { plots, coins, morningOf, eveningOf, visits } = this;
      return { plots, coins, morningOf, eveningOf, visits };
    }

    unpack({ plots, ...numbers }) {
      const ids = new Set();
      const isRight = ([plot, { id }]) => plot in PLOTS && (id === 'fountain') === (plot === MIDDLE) && !ids.has(id) && ids.add(id);
      this.plots = Object.fromEntries(Object.entries(plots).filter(isRight).map(([plot, site]) => [plot, { ...site }]));
      Object.assign(this, numbers);
    }

    // ---- the same houses from far away. Both pictures are drawn again only when something was built.
    smallPictures(outline) {
      return this.sites.map(({ plot, id, stage }) => {
        const rows = id === 'fountain' ? SMALL_FOUNTAIN : SMALL_HOUSES[id];
        const isHouse = stage === 'open' || stage === 'ready';
        return { plot, id, isHouse, layer: stage === 'paying' ? null : drawSmall(isHouse ? rows : SMALL_SITE, outline) };
      }).filter(({ layer }) => layer).sort((one, other) => PLOTS[one.plot].y - PLOTS[other.plot].y);
    }

    // On the map: (x, y) is the foot of the square.
    drawOnSquare(picture, x, y, time) {
      if (this.mapVersion !== this.version) {
        this.mapVersion = this.version;
        this.onMap = this.smallPictures();
      }
      const { blue } = PALETTE;
      if (!this.plots[MIDDLE] || this.plots[MIDDLE].stage === 'paying') {
        [[-5, -11, 11], [-7, -10, 15], [-7, -9, 15], [-6, -8, 13], [-3, -7, 7]].forEach(([left, up, wide], row) => picture.rect(x + left, y + up, wide, 1, blue[row === 0 ? 2 : 3]));
        picture.rect(x - 4 + (Math.floor(time * 1.5) % 4), y - 10, 3, 1, blue[4]);
      }
      this.onMap.forEach(({ plot, id, isHouse, layer }) => {
        const [left, up] = PLOTS[plot].small;
        picture.stamp(layer, x + left - 5, y + up - layer.height + 1);
        if (isHouse) this.drawSmallLife(picture, id, x + left, y + up, time);
      });
    }

    // The sails turn and the water jumps, on the map and outside of the hall.
    drawSmallLife(painter, id, x, y, time, color = '#ffffff') {
      const beat = Math.floor((wantsLessMotion.matches ? 0 : time) * 2.4) % 2;
      if (id === 'windmill') (beat ? [[0, -4], [0, -3], [0, 3], [0, 4], [-4, 0], [-3, 0], [3, 0], [4, 0]] : [[-3, -3], [-2, -2], [2, 2], [3, 3], [3, -3], [2, -2], [-2, 2], [-3, 3]]).forEach(([left, up]) => painter.rect(x + left, y - 8 + up, 1, 1, color));
      if (id === 'fountain') [[-2, -7], [2, -6], [0, -8]].forEach(([left, up], i) => { if ((i + beat) % 2) painter.rect(x + left, y + up, 1, 1, color); });
    }

    // The view of the hall: the houses stand on the near hill, with its pale colours.
    drawOverTown(painter) {
      if (this.hallVersion !== this.version) this.drawHallPicture();
      if (!this.inHall) return;
      painter.stampRows(this.inHall, VIEW_ROWS.first, VIEW_ROWS.count);
      this.lively.forEach(({ id, x, y }) => this.drawSmallLife(painter, id, x, y, kingdom.game.town.time, FAR.wall[4]));
    }

    drawHallPicture() {
      this.hallVersion = this.version;
      const pictures = this.smallPictures(mixColors(OUTLINE, '#624c7c', 0.6));
      this.lively = [];
      this.inHall = pictures.length > 0 ? new PixelLayer(VIEW.width, VIEW.height) : null;
      if (!this.inHall) return;
      this.lamps = new PixelLayer(VIEW.width, VIEW.height);
      pictures.sort((one, other) => PLOTS[one.plot].hall[1] - PLOTS[other.plot].hall[1]).forEach(({ plot, id, isHouse, layer }) => {
        const [x, y] = PLOTS[plot].hall;
        this.inHall.stamp(layer, x - 5, y - layer.height + 1);
        if (!isHouse) return;
        if (id === 'windmill' || id === 'fountain') this.lively.push({ id, x, y });
        if (id === 'fountain') return;
        this.lamps.rect(x - 1, y - 4, 3, 3, LAMP.glow);
        this.lamps.rect(x, y - 3, 1, 1, LAMP.color);
      });
      tintLayer(this.inHall, TINT.view);
    }

    drawInNightSky(painter, darkness) {
      if (!this.inHall) return;
      painter.faded(smooth(shareOf(darkness, 0.12, 0.4)), () => painter.stampRows(this.lamps, VIEW_ROWS.first, VIEW_ROWS.count));
    }
  }
  const townSquare = kingdom.add('square', new TownSquare());
  PLACES.square.giftNow = () => townSquare.gift;

  // ---- the still picture: sky, hills, our castle far away, the meadow and the stones of the square
  const CENTER = { x: 104, y: 78 };
  const RING = { radiusX: 38, radiusY: 13 }; // the way of the people around the puddle
  const PAVED = { radiusX: 74, radiusY: 30 };

  function drawFarTown(layer) {
    const { grass, leaf } = PALETTE;
    const sky = [PALETTE.blue[3], PALETTE.blue[4], '#c9eef8', '#f4f6d8'];
    for (let y = -CEILING_HEIGHT; y < 48; y += 1) for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(sky, (y + 5) / 50, x, y, 1));
    const haze = (ramp, share) => mixRamp(ramp, HAZE, share);
    const hills = [
      { ramp: haze(grass, 0.5), top: (x) => 27 - 5 * Math.sin(x / 31 + 0.6) - 2 * Math.sin(x / 13) },
      { ramp: haze(grass, 0.25), top: (x) => 34 - 3 * Math.sin(x / 24 + 3.4) },
    ];
    hills.forEach(({ ramp, top }, i) => {
      for (let x = 0; x < VIEW.width; x += 1) {
        const from = Math.round(top(x));
        layer.rect(x, from, 1, 50 - from, ramp[3]);
        layer.rect(x, from, 1, 1, ramp[4]);
      }
      if (i > 0) return;
      // the castle on its hill
      const wall = haze(PALETTE.plaster, 0.4);
      const roof = haze(PALETTE.red, 0.35);
      const tower = (x, y, width, height) => {
        layer.rect(x, y, width, height, wall[4]);
        layer.rect(x + width - 2, y, 2, height, wall[2]);
        layer.shape([[x - 1, y], [x + width / 2, y - 7], [x + width + 1, y]], roof, 0.1);
        layer.rect(x + Math.floor(width / 2) - 1, y + 3, 1, 2, wall[0]);
      };
      layer.rect(177, 13, 26, 15, wall[3]);
      for (let left = 0; left < 26; left += 4) layer.rect(177 + left, 11, 2, 2, wall[3]);
      tower(174, 8, 6, 20);
      tower(200, 9, 6, 20);
      tower(186, 5, 8, 22);
      layer.rect(188, 21, 4, 7, wall[0]);
    });
    // the trees at the back of the town
    for (let i = 0; i < 30; i += 1) {
      const x = Math.round((i + noiseAt(i, 1, 4) * 0.8) * 7.2);
      const size = 5 + noiseAt(i, 2, 4) * 3;
      layer.rect(x - 1, 40, 2, 6, PALETTE.wood[1]);
      layer.blob(x, 38 - noiseAt(i, 3, 4) * 3, size, size * 0.95, haze(leaf, 0.12), i % 3 ? -0.02 : 0.08);
    }
  }

  function drawStreets(layer) {
    const { grass, leaf, stone, plaster, white, rose, gold, dirt } = PALETTE;
    const meadow = [grass[2], mixColors(grass[2], grass[3], 0.5), grass[3]];
    const paving = mixRamp(stone, plaster[2], 0.5);
    const distanceTo = (x, y) => { // from the edge of the stones, less than 0 is on them
      const round = Math.hypot((x - CENTER.x) / PAVED.radiusX, (y - CENTER.y) / PAVED.radiusY) - 1;
      const street = Math.max(Math.abs(y - 80) / 9, 0) - 1; // from the left to the right
      const lane = Math.max(Math.abs(x - 104) / 25, (66 - y) / 10) - 1; // out to the front
      return Math.min(round, street * 0.4, lane * 0.8) + (noiseAt(x >> 2, y >> 1, 7) - 0.5) * 0.09;
    };
    for (let y = 43; y < VIEW.height; y += 1) {
      const rowHeight = 2 + Math.floor((y - 43) / 24); // the stones get larger towards the front
      const row = Math.floor(y / rowHeight);
      const width = 5 + Math.floor((y - 43) / 14);
      for (let x = 0; x < VIEW.width; x += 1) {
        const distance = distanceTo(x, y);
        if (distance > 0) {
          layer.dot(x, y, distance < 0.035 ? dirt[4] : toneAt(meadow, 0.86 - (y - 43) * 0.007 + (noiseAt(x >> 3, y >> 2, 5) - 0.5) * 0.3, x, y, 0.9));
          continue;
        }
        const shifted = x + (row % 2) * Math.floor(width / 2);
        const isGap = shifted % width === 0 || y % rowHeight === 0;
        const tone = noiseAt(Math.floor(shifted / width), row, 8);
        layer.dot(x, y, isGap ? paving[2] : tone > 0.86 ? paving[4] : tone < 0.16 ? mixColors(paving[2], paving[3], 0.5) : paving[3]);
      }
    }
    for (let i = 0; i < 70; i += 1) { // tufts and flowers
      const x = 2 + Math.floor(noiseAt(i, 8) * 203);
      const y = 50 + Math.floor(noiseAt(i, 9) * 60);
      if (distanceTo(x, y) < 0.1 || distanceTo(x + 6, y) < 0.05) continue;
      [[0, 2], [1, 3], [3, 2]].forEach(([left, height]) => layer.rect(x + left, y - height, 1, height, i % 2 ? leaf[2] : leaf[3]));
      if (i % 3) continue;
      layer.rect(x + 5, y - 2, 2, 2, [white[4], rose[3], gold[4]][i % 9 / 3 | 0]);
      layer.dot(x + 5, y, leaf[1]);
    }
    Object.entries(PLOTS).filter(([plot]) => plot !== MIDDLE).forEach(([, { x, y }]) => drawPlotGround(layer, x, y - 1));
  }

  function drawLantern(layer) {
    const { stone, gold } = PALETTE;
    layer.outlined((part) => {
      part.rect(3, 7, 2, 15, stone[1]);
      part.rect(3, 7, 1, 15, stone[2]);
      part.rect(1, 21, 6, 2, stone[2]);
      part.rect(2, 2, 4, 5, gold[4]);
      part.rect(4, 2, 2, 5, gold[3]);
      part.rect(1, 1, 6, 1, stone[1]);
      part.rect(1, 7, 6, 1, stone[1]);
    });
  }

  function drawPuddle(layer) {
    const { blue, dirt } = PALETTE;
    layer.blob(20, 7, 19, 7, [dirt[2], dirt[3], dirt[4]], 0.1);
    layer.blob(20, 7, 17.4, 5.8, [blue[2], blue[3], blue[3], blue[4]], 0.02);
    layer.blob(30, 9, 8, 3.6, [blue[2], blue[3], blue[3]], 0.02);
    [[8, 5, 7], [12, 4, 4], [24, 8, 6]].forEach(([x, y, width]) => layer.rect(x, y, width, 1, '#ffffff'));
  }

  // The sails of the mill, a little further round in every drawing.
  const SAIL_DRAWINGS = 24; // for a quarter turn
  const SAIL = { size: 37, middle: 18, length: 15 };
  function drawSails(turn) {
    const { white, wood, plaster } = PALETTE;
    return outlinedThing(SAIL.size, SAIL.size, (part) => {
      for (let arm = 0; arm < 4; arm += 1) {
        const angle = ((arm + turn) * Math.PI) / 2;
        const [across, down] = [Math.cos(angle), Math.sin(angle)];
        const at = (far, side) => [Math.floor(SAIL.middle + 0.5 + across * far - down * side), Math.floor(SAIL.middle + 0.5 + down * far + across * side)];
        for (let far = 4; far <= SAIL.length; far += 0.5) for (let side = 0; side <= 4; side += 0.5) part.rect(...at(far, side), 1, 1, side > 3 ? white[2] : (Math.floor(far) % 4 === 0 ? plaster[2] : white[4]));
        for (let far = 0; far <= SAIL.length; far += 0.5) part.rect(...at(far, 0), 1, 1, wood[2]);
      }
      part.rect(SAIL.middle - 1, SAIL.middle - 1, 3, 3, PALETTE.gold[3]);
      part.rect(SAIL.middle - 1, SAIL.middle - 1, 2, 2, PALETTE.gold[4]);
    });
  }

  function drawGooseNeck() {
    return outlinedThing(11, 14, (part) => part.map(['...ww..', '..wwww.', 'oowEww.', 'oowwww.', '...www.', '...www.', '...www.', '...www.', '..wwww.', '..wwww.', '.wwwww.', '.wwwww.'], { w: '#ffffff', o: PALETTE.orange[3], E: OUTLINE }, 2, 1));
  }

  function drawTelescope() {
    const { gold, blue, wood } = PALETTE;
    return outlinedThing(18, 12, (part) => {
      [[1, 8, 4, 3], [4, 6, 5, 4], [8, 3, 6, 5]].forEach(([x, y, width, height]) => {
        part.rect(x, y, width, height, gold[2]);
        part.rect(x, y, width, 1, gold[4]);
        part.rect(x + width - 1, y, 1, height, wood[1]);
      });
      part.rect(14, 2, 2, 6, gold[3]);
      part.rect(15, 3, 1, 4, blue[4]);
    });
  }

  const NOTE_ROWS = ['..nn', '..n.', '..n.', 'nnn.', 'nnn.'];
  const HEART_ROWS = ['rr.rr', 'rRrrr', 'rrrrr', '.rrr.', '..r..'];
  const BIRD_BOOK = [['w.....w', 'ww...ww', 'bwwcwwb', '.bbcbb.'], ['.......', 'wwwcwww', 'bbbcbbb', '.......'], ['.......', '.wwcww.', 'wbbcbbw', 'b.....b'], ['.......', 'wwwcwww', 'bbbcbbb', '.......']]; // the wings go up and down

  // ---- the people. Their number follows the people of the kingdom.
  const FOLK = { least: 4, most: 22, perPerson: 13, speed: 12 };
  const FOLK_HAIR = ['brown', 'black', 'gold', 'orange', 'white', 'brown', 'black'];
  const FOLK_SKIN = ['skin', 'tan', 'skin', 'umber', 'ebony', 'skin'];
  const FOLK_TOPS = ['blue', 'red', 'green', 'purple', 'orange', 'teal', 'rose', 'gold'];
  function folkLook(number) {
    const pick = (list, seed) => list[Math.floor(noiseAt(number, seed, 11) * list.length)];
    const hat = pick([null, null, 'straw', 'cap', 'hood', null, 'cook', null], 4);
    return { hair: pick(FOLK_HAIR, 1), skin: pick(FOLK_SKIN, 2), top: pick(FOLK_TOPS, 3), legs: pick(['brown', 'black', 'blue'], 5), hat, hatColor: pick(['red', 'green', 'blue', 'purple'], 6), skirt: noiseAt(number, 7, 11) > 0.5, child: number % 6 === 5 };
  }
  const tinyDrawings = new Map();
  function tinyDrawing(look, step, flipped) {
    const key = `${look.hair}${look.skin}${look.top}${look.legs}${look.hat}${look.hatColor}${look.skirt}${look.child}${step}${flipped}`;
    if (!tinyDrawings.has(key)) {
      const drawing = drawTiny(look, step);
      tinyDrawings.set(key, flipped ? mirrored(drawing) : drawing);
    }
    return tinyDrawings.get(key);
  }

  const ringPoint = (angle, out = 0) => ({ x: CENTER.x + Math.cos(angle) * (RING.radiusX + out), y: CENTER.y + Math.sin(angle) * (RING.radiusY + out * 0.34) });
  const angleOf = ({ x, y }) => Math.atan2((y - CENTER.y) / RING.radiusY, (x - CENTER.x) / RING.radiusX);
  const FULL_TURN = Math.PI * 2;
  const shortTurn = (angle) => ((((angle + Math.PI) % FULL_TURN) + FULL_TURN) % FULL_TURN) - Math.PI;
  // The ways from the ring to the doors and out of the picture.
  const WAY_OUT = {
    west: [{ x: 58, y: 81 }, { x: -8, y: 82 }], east: [{ x: 150, y: 81 }, { x: 216, y: 82 }], south: [{ x: 124, y: 96 }, { x: 126, y: 124 }], southWest: [{ x: 74, y: 97 }, { x: 72, y: 124 }],
  };
  const doorWay = (plot, id) => {
    const { x, y } = PLOTS[plot];
    const door = { x: x + (PLANS[id].door ?? 0), y: y + 2 };
    if (plot === 'g') return [{ x: 72, y: 96 }, { x: 70, y: 107 }, door];
    if (plot === 'h') return [{ x: 136, y: 96 }, { x: 138, y: 107 }, door];
    return [door];
  };

  class TinyPerson {
    constructor(look, number) {
      this.look = look;
      this.number = number;
      this.out = 5 + noiseAt(number, 1, 12) * 9; // how far from the middle this one walks
      this.angle = noiseAt(number, 2, 12) * FULL_TURN;
      Object.assign(this, ringPoint(this.angle, this.out));
      this.speed = FOLK.speed * (0.8 + noiseAt(number, 3, 12) * 0.5) * (look.child ? 1.5 : 1);
      this.path = [];
      this.back = []; // the way from where it stands to the ring
      this.pause = noiseAt(number, 4, 12) * 5;
      this.walked = 0;
      this.pace = 0;
      this.flipped = number % 2 === 0;
      this.hopTime = 9;
      this.hopsLeft = 0;
      this.isInside = false;
      this.onArrive = null;
    }

    // Around the ring to this angle, then along the points of "way".
    goTo(angle, way = [], onArrive = null) {
      const turn = shortTurn(angle - this.angle);
      const steps = Math.ceil(Math.abs(turn) / 0.3);
      const ring = Array.from({ length: steps }, (_, i) => ringPoint(this.angle + (turn * (i + 1)) / steps, this.out));
      this.path = [...this.back, ...ring, ...way];
      this.back = way.length > 0 ? [...way].reverse().slice(1).concat(ringPoint(angle, this.out)) : [];
      this.angle = angle;
      this.onArrive = onArrive;
    }

    hop(times = 1, delay = 0) {
      this.hopsLeft = times;
      this.hopTime = -delay;
    }

    update(delta) {
      this.hopTime += delta;
      if (this.hopsLeft > 0 && this.hopTime > 0.42) {
        this.hopsLeft -= 1;
        if (this.hopsLeft > 0) this.hopTime = -0.04 * (this.number % 4);
      }
      const isWalking = this.path.length > 0;
      this.pace = clamp(this.pace + (isWalking ? delta : -delta) * 5, 0, 1);
      if (!isWalking) return;
      let step = this.speed * Math.max(0.3, this.pace) * delta;
      while (step > 0 && this.path.length > 0) {
        const [next] = this.path;
        const [across, down] = [next.x - this.x, next.y - this.y];
        const distance = Math.hypot(across, down);
        if (Math.abs(across) > 0.6) this.flipped = across < 0;
        const part = Math.min(step, distance);
        if (distance > 0) { this.x += (across / distance) * part; this.y += (down / distance) * part; }
        this.walked += part;
        step -= part;
        if (distance - part < 0.01) this.path.shift();
        else break;
      }
      if (this.path.length > 0) return;
      const { onArrive } = this;
      this.onArrive = null;
      onArrive?.();
    }

    get lift() {
      return this.hopsLeft > 0 ? 3.6 * arch(shareOf(this.hopTime, 0, 0.34)) : 0;
    }

    draw(painter) {
      if (this.isInside) return;
      const stepping = this.path.length > 0 ? ['stride', 'pass'][Math.floor(this.walked / 2.6) % 2] : 'stand';
      const lift = this.lift + (stepping === 'stride' ? 0 : this.path.length > 0 ? 0.35 : 0);
      const half = this.look.child ? 2 : 3;
      painter.rect(this.x - half, this.y - 0.6, half * 2, 1.2, 'rgba(30, 12, 48, .28)');
      painter.stamp(tinyDrawing(this.look, stepping, this.flipped), this.x - TINY.footX - 0.5, this.y - TINY.footY - lift);
    }
  }

  // ---- the builders: some strokes, then a short rest to look at the nail
  const STROKE = { up: 0.34, hold: 0.42, hit: 0.5, back: 0.78 }; // seconds in one stroke
  const STROKES = [0.2, 1, 1.8, 2.6]; // when they begin
  const WORK_ROUND = 5; // seconds
  const HAMMER_ANGLES = [-112, -76, -38, -8, 8]; // degrees, from high up to the wall
  function drawHammerer(angle, top, isResting) {
    const { stone, wood, skin, gold, brown, blue } = PALETTE;
    const colors = { h: brown[2], S: skin[3], s: skin[2], E: OUTLINE, C: PALETTE[top][3], c: PALETTE[top][2], P: blue[1], K: brown[1], g: gold[3], G: gold[2] };
    const rows = ['..ggg..', '.gggGG.', '.hSESE.', '..SSSS.', '..ccc..', '.cCCCc.', '.sCCC..', '..CCC..', '..P.P..', '..K.K..'];
    return outlinedThing(20, 21, (part) => {
      part.map(rows, colors, 3, 10);
      if (isResting) {
        part.rect(8, 16, 1, 3, wood[4]);
        part.rect(7, 18, 3, 2, stone[4]);
        return;
      }
      const turn = (angle * Math.PI) / 180;
      const at = (far) => [Math.round(7.5 + Math.cos(turn) * far), Math.round(15 + Math.sin(turn) * far)];
      [1, 2].forEach((far) => part.rect(...at(far), 1, 1, colors.s));
      [3, 4, 5].forEach((far) => part.rect(...at(far), 1, 1, wood[4]));
      const [x, y] = at(6.4);
      const isFlat = Math.abs(Math.cos(turn)) < 0.62;
      part.rect(x - (isFlat ? 2 : 1), y - (isFlat ? 1 : 2), isFlat ? 5 : 2, isFlat ? 2 : 5, stone[4]);
      part.rect(x + (isFlat ? -2 : 0), y + (isFlat ? 0 : -2), isFlat ? 5 : 1, isFlat ? 1 : 5, stone[3]);
    });
  }

  class Hammerer {
    constructor(x, level, isLeft, number) {
      Object.assign(this, { x, level, isLeft, number });
      this.time = noiseAt(number, 5, 13) * WORK_ROUND;
      this.round = WORK_ROUND + noiseAt(number, 6, 13) * 1.4;
      const drawings = HAMMER_ANGLES.map((angle) => drawHammerer(angle, FOLK_TOPS[number % 4], false));
      const resting = drawHammerer(0, FOLK_TOPS[number % 4], true);
      this.drawings = isLeft ? drawings : drawings.map(mirrored);
      this.resting = isLeft ? resting : mirrored(resting);
      this.tone = [-3, 0, 2, -1][number % 4];
    }

    // Which part of a stroke it is: the number of the drawing, or -1 for the rest.
    get pose() {
      const now = this.time % this.round;
      const start = STROKES.findLast((begin) => now >= begin);
      if (start === undefined || now > STROKES.at(-1) + 1.1) return -1;
      const since = now - start;
      const last = HAMMER_ANGLES.length - 1;
      if (since < STROKE.up) return last - Math.round(smooth(since / STROKE.up) * last);
      if (since < STROKE.hold) return 0;
      if (since < STROKE.hit) return Math.round(((since - STROKE.hold) / (STROKE.hit - STROKE.hold)) ** 2 * last);
      return last;
    }

    // Did a moment that is "ahead" of a hit pass just now?
    passes(ahead, delta) {
      const now = this.time % this.round;
      return STROKES.some((begin) => now >= begin + STROKE.hit - ahead && now - delta < begin + STROKE.hit - ahead);
    }

    update(delta) {
      this.time += delta;
    }

    draw(painter, ground) {
      const { pose } = this;
      const sprite = pose < 0 ? this.resting : this.drawings[pose];
      const y = ground - this.level;
      const sink = pose === HAMMER_ANGLES.length - 1 ? 0.5 : 0;
      painter.stamp(sprite, this.x - (this.isLeft ? 6.5 : 13.5), y - 20 + sink);
    }
  }

  // ---- the ribbon and the moment when it is cut
  const CUT = { arrive: 0.42, back: 0.6, snap: 0.68, stop: 0.76, leave: 1.05, gone: 1.5, hop: 0.72, land: 1.16, home: 1.35, window: 3.1 }; // seconds
  const RIBBON = { half: 15, up: 8 }; // squares from the middle to a post, and above the ground
  const CONFETTI = [PALETTE.red[3], PALETTE.gold[3], PALETTE.blue[3], PALETTE.green[3], PALETTE.purple[3], '#ffffff'];
  const PAINT = { hits: [0.3, 0.62, 0.94], swap: 1.2, land: 1.5, end: 2 }; // seconds of the work that makes a house more beautiful
  const GROW = { delay: 0.7, length: 1.5, gap: 0.5 }; // what was built since the king was here last
  const PHONE = window.matchMedia('(max-aspect-ratio: 1/1)');
  const CAMERA = { least: -23.5, most: 59.5 }; // squares: a phone shows only a part of the square

  const LINES = {
    first: 'Tap a red flag, Your Majesty! What shall we build there?',
    ribbon: 'It is finished! One tap, and the ribbon is history.',
    hats: 'Hats on, everybody! The hammering begins.',
    chosen: 'A fine choice! I will turn my plan around. Once.',
    crowded: 'One after the other! My builders have only two ladders.',
    puddle: 'Careful, please! It is the best puddle of the kingdom.',
    grown: 'My puddle is a fountain now. They grow up so fast.',
    finer: 'Even more beautiful? I need a longer plan!',
    full: 'Everything stands. Even the things that lean a little.',
    tomorrow: 'Tomorrow, Your Majesty! Tonight the paint must dry.',
    soon: (days) => `${days} more days. The nails are still a bit shy.`,
    missing: (list) => `This house still waits for ${list}.`,
    earned: (list) => `Every evening my houses do this: ${list}. I counted twice!`,
  };
  const SMALL_TALK = [
    'My plan is not upside down. The town is.', 'I measured the puddle. It is exactly as big as a puddle.', 'A goose has eaten my ruler. Now it is very straight.',
    'Every house needs a door. I learned that rather late.', 'If a house leans, we simply call it curious.', 'Please walk around the puddle. It is thinking.',
    'Tap a house, Your Majesty. Some can be more beautiful.', 'My first house was very small. It was a birdhouse.',
  ];

  // ---- the place
  class SquarePlace extends Place {
    constructor(tools) {
      super('square', tools);
      this.part = townSquare;
      this.far = buildScene(drawFarTown, true, 0.42);
      this.far.stamp(buildScene(drawStreets, true, 0.3));
      this.puddle = new PixelLayer(42, 16);
      drawPuddle(this.puddle);
      tintLayer(this.puddle, 0.12);
      this.lantern = new PixelLayer(8, 24);
      drawLantern(this.lantern);
      this.stakes = [0, 1, 2, 3].map(drawStake);
      this.post = outlinedThing(5, 14, (part) => { part.rect(1, 2, 3, 11, PALETTE.white[4]); part.rect(3, 2, 1, 11, PALETTE.white[2]); part.rect(1, 1, 3, 2, PALETTE.gold[3]); });
      this.bow = outlinedThing(11, 9, (part) => drawRibbonBow(part, 5, 3));
      this.hands = [0, 1, 2].map(drawRoyalHand);
      this.architect = new Walker(ARCHITECT.look, 88, 101);
      this.architect.flipped = false;
      this.houses = new Map(); // "id level" -> drawing
      this.sitePictures = new Map();
      this.hammerers = {}; // plot -> builders
      this.people = [];
      this.pupils = [];
      this.confetti = [];
      this.motions = {}; // plot -> { kind: 'grow' | 'cut' | 'paint', time, ... }
      this.camera = 0;
      this.cameraGoal = 0;
      this.held = 0;
      this.drag = null;
      this.saidUntil = 0;
      this.bellAt = 6;
      this.stompAt = 4;
      this.splashes = [];
      this.buildPage();
      PHONE.addEventListener('change', () => this.settleCamera());
    }

    // ---- the page: a button for every plot, her words, and one window for everything
    buildPage() {
      this.ground = this.add('div', 'square-ground');
      this.ground.addEventListener('pointerdown', () => this.grab());
      ['pointerup', 'pointercancel'].forEach((name) => document.addEventListener(name, () => { this.drag = null; }));
      this.buttons = Object.fromEntries(['a', 'b', 'c', 'd', 'e', 'f', MIDDLE, 'g', 'h'].map((plot) => [plot, this.createPlotButton(plot)]));
      this.words = this.add('p', 'square-words');
      this.words.setAttribute('role', 'status');
      this.window = new KingdomWindow({ id: 'square-window', title: '', className: 'square-window' });
      this.window.onClose = () => this.closed();
      this.arrows = [-1, 1].map((side) => {
        const button = this.add('button', `answer accept square-arrow ${side < 0 ? 'is-left' : 'is-right'}`);
        button.type = 'button';
        button.setAttribute('aria-label', side < 0 ? 'Look to the left' : 'Look to the right');
        button.innerHTML = `<span class="face" aria-hidden="true">${side < 0 ? '&lt;' : '&gt;'}</span>`;
        button.addEventListener('click', () => this.lookTo(this.cameraGoal + side * 42));
        return button;
      });
    }

    createPlotButton(plot) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'spot square-plot';
      button.innerHTML = '<span class="spot-name"></span>';
      button.addEventListener('click', ({ detail }) => { // detail is 0 for a key
        if (!this.hasDragged || detail === 0) this.choosePlot(plot);
      });
      button.addEventListener('focus', () => { if (button.matches(':focus-visible')) this.lookTo(PLOTS[plot].x - 86); });
      this.ground.append(button);
      return button;
    }

    // What stands on every plot, for the eye, the finger and the screen reader.
    showPlots() {
      Object.entries(this.buttons).forEach(([plot, button]) => {
        const { x, y } = PLOTS[plot];
        const site = this.part.siteOn(plot);
        const isMiddle = plot === MIDDLE;
        const isTall = site && site.stage !== 'paying';
        const [width, height] = isMiddle ? [38, isTall ? 30 : 16] : [36, isTall ? 46 : 22];
        button.style.width = `calc(${width} * var(--p))`;
        button.style.height = `calc(${height} * var(--p))`;
        super.put(button, x - width / 2, y + 2 - height);
        const { name, about, isCalling } = this.describe(plot, site);
        const label = button.firstElementChild;
        if (label.dataset.name !== name) {
          label.dataset.name = name;
          label.textContent = name;
        }
        button.classList.toggle('is-calling', Boolean(isCalling));
        button.classList.toggle('is-gold', Boolean(isCalling && site && (site.stage === 'ready' || isMiddle)));
        button.setAttribute('aria-label', about ? `${name}${name.endsWith('!') ? '' : '.'} ${about}` : name);
      });
    }

    describe(plot, site) {
      if (!site) return plot === MIDDLE ? { name: 'The puddle', about: 'It could be a fountain.' } : { name: 'A free plot', about: 'Choose what the town builds here.' };
      const { title } = PLANS[site.id];
      if (this.motions[plot]) return { name: title };
      if (site.stage === 'ready') return { name: 'Cut the ribbon!', about: title, isCalling: true };
      if (site.stage === 'paying') return { name: `${title}: ${this.shareGiven(plot)}%`, about: LINES.missing(this.listOf(this.part.missing(plot))), isCalling: true };
      if (site.stage === 'building') return { name: this.part.daysLeft(site) === 1 ? `${title}: tomorrow` : `${title}: ${countOf(this.part.daysLeft(site), 'day')}` };
      if (plot === MIDDLE && this.part.coins > 0) return { name: `${this.part.coins} gold`, about: title, isCalling: true };
      return { name: title, about: this.part.promiseOf(site.id, site.level) };
    }

    shareGiven(plot) {
      const site = this.part.siteOn(plot);
      const price = this.part.wantedFor(site);
      return Math.round((GOODS.reduce((sum, key) => sum + site[key] / price[key], 0) / GOODS.length) * 100);
    }

    listOf(goods) {
      const words = Object.entries(goods).map(([key, amount]) => (key === 'people' ? countOf(amount, 'helper') : `${amount} ${key}`));
      return words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0];
    }

    // For the keyboard: the first thing to do here.
    get startButton() {
      const order = [({ stage }) => stage === 'ready', ({ stage }) => stage === 'paying'];
      const next = order.map((isNext) => this.part.sites.find(isNext)).find(Boolean)?.plot ?? freePlots.find((plot) => !this.part.siteOn(plot)) ?? MIDDLE;
      return this.buttons[next];
    }

    // Everything in the picture moves with the camera, also what goes to the counters.
    put(element, x, y) {
      super.put(element, x - this.camera, y);
    }

    move(changes, { x, y }) {
      return super.move(changes, { x: x - this.camera, y });
    }

    // ---- coming and going
    enter() {
      this.sparks = [];
      this.confetti = [];
      this.motions = {};
      this.pupils = [];
      this.bellAt = this.time + 5;
      this.stompAt = this.time + 3;
      this.fillStreets();
      this.showGrowth();
      this.settleCamera(true);
      this.showPlots();
      this.greet();
    }

    leave() {
      const cuts = Object.values(this.motions).filter(({ kind, time }) => kind === 'cut' && time < CUT.home);
      cuts.forEach(({ differences }) => differences.forEach(({ key, difference }) => this.stockBar.move(key, difference))); // the helpers who were still on their way
      this.words.classList.remove('is-open');
      this.drag = null;
    }

    greet() {
      const { sites, ribbons, visits } = this.part;
      const waiting = sites.find(({ stage }) => stage === 'paying');
      const work = this.part.workOf(kingdom.day);
      let line = SMALL_TALK[(kingdom.day + visits) % SMALL_TALK.length];
      if (work.open.length > 1 && visits % 2 === 0) line = LINES.earned(listOfMoves(work.change)); // she is proud of her numbers
      if (sites.length === 0) line = LINES.first;
      else if (ribbons.length > 0) line = LINES.ribbon;
      else if (waiting) line = LINES.missing(this.listOf(this.part.missing(waiting.plot)));
      else if (this.part.isFull && this.part.visits % 2) line = LINES.full;
      this.say(line, 1.1);
    }

    say(text, delay = 0) {
      this.nextWords = { text, at: this.time + delay };
    }

    updateWords() {
      if (this.nextWords && this.time >= this.nextWords.at) {
        const { text } = this.nextWords;
        this.nextWords = null;
        this.words.textContent = text;
        this.words.classList.remove('is-open');
        this.words.getBoundingClientRect(); // so that it springs up again
        this.words.classList.add('is-open');
        this.saidUntil = this.time + 2.6 + text.length * 0.07;
        this.talkUntil = this.time + 0.5 + text.length * 0.032;
        sound.play(`${ARCHITECT.voice}-ask`, { volume: 0.34, tone: ARCHITECT.tone });
      }
      this.architect.isTalking = this.time < this.talkUntil;
      if (this.time > this.saidUntil) this.words.classList.remove('is-open');
    }

    // ---- the plots
    choosePlot(plot) {
      if (this.motions[plot]) return;
      const site = this.part.siteOn(plot);
      if (!site) this.openPlans(plot);
      else if (site.stage === 'paying') this.openSite(plot);
      else if (site.stage === 'building') this.explain(plot, site);
      else if (site.stage === 'ready') this.cutRibbon(plot);
      else if (plot === MIDDLE && this.part.coins > 0) this.fishCoins();
      else this.openHouse(plot);
    }

    explain(plot, site) {
      const left = this.part.daysLeft(site);
      sound.play('button');
      this.workersOn(plot).forEach((worker) => { worker.time = 0; }); // they feel watched and work at once
      this.say(left === 1 ? LINES.tomorrow : LINES.soon(left));
    }

    get hasNoLadder() {
      return this.part.busySites.length >= MOST_SITES;
    }

    openPlans(plot) {
      if (this.hasNoLadder) {
        sound.play('refuse', { volume: 0.3 });
        this.say(LINES.crowded);
        return;
      }
      if (plot === MIDDLE) {
        this.part.choose(plot, 'fountain');
        this.openSite(plot);
        return;
      }
      this.showWindow('What shall the town build here?', 'Not now', () => {
        const list = document.createElement('div');
        list.className = 'square-plans';
        this.part.freePlans.forEach((id) => list.append(this.planCard(plot, id)));
        return [list];
      }, [this.stockTag(), this.hint('You can pay bit by bit. A house pays for itself in about ten evenings.')]);
    }

    planCard(plot, id) {
      const { title } = PLANS[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'deal';
      card.innerHTML = '<span class="deal-face"><b></b><span class="deal-picture"></span><span></span></span>';
      const [name, picture, text] = card.firstElementChild.children;
      name.textContent = title;
      text.textContent = this.part.promiseOf(id, 1);
      picture.append(this.housePicture(id));
      card.firstElementChild.append(this.priceTag(this.part.priceOf(id)));
      card.addEventListener('click', () => {
        this.part.choose(plot, id);
        this.openSite(plot);
        this.showPlots();
      });
      return card;
    }

    priceTag(price) {
      const tag = document.createElement('i');
      tag.className = 'square-price';
      Object.entries(price).forEach(([key, amount]) => {
        const part = document.createElement('span');
        part.innerHTML = iconPicture(key);
        part.append(String(amount));
        part.title = key;
        tag.append(part);
        tag.insertAdjacentHTML('beforeend', `<span class="only-for-readers">${key} </span>`);
      });
      return tag;
    }

    // What the king has, because the counters are behind the window.
    stockTag() {
      const tag = document.createElement('p');
      tag.className = 'square-stock';
      tag.append('You have', this.priceTag(Object.fromEntries(GOODS.map((key) => [key, shortAmount(this.stockBar.amountOf(key))]))));
      return tag;
    }

    hint(text) {
      const hint = document.createElement('p');
      hint.className = 'square-hint';
      hint.textContent = text;
      return hint;
    }

    housePicture(id, isFine = false) {
      const canvas = document.createElement('canvas');
      const drawing = this.houseDrawing(id, isFine ? 2 : 1);
      [canvas.width, canvas.height] = [drawing.width, drawing.height];
      const picture = new PixelLayer(drawing.width, drawing.height);
      picture.stamp(drawing, 0, 0);
      const painter = { stamp: (layer, x, y) => picture.stamp(layer, Math.floor(x), Math.floor(y)) };
      if (id !== 'fountain') LIFE[id]?.still?.call({ painter, time: 0 }, PLOT_PAPER.x, PLOT_PAPER.y); // the sails, the bell, the telescope
      canvas.getContext('2d').drawImage(picture.canvas, 0, 0);
      canvas.setAttribute('aria-hidden', 'true');
      return canvas;
    }

    // One window for all: "fill" returns what is in it, "actions" are the buttons at its foot.
    showWindow(title, close, fill, actions = [], focusOn = '.window-foot .accept') {
      this.window.title.textContent = title;
      this.window.closeButton.firstElementChild.textContent = close;
      this.window.body.replaceChildren(...fill());
      this.window.foot.replaceChildren(...actions);
      if (!this.window.dialog.open) this.window.open();
      [focusOn, '.window-foot .accept', '.window-body button', '.window-close'].map((name) => this.window.dialog.querySelector(`${name}:not(:disabled)`)).find(Boolean)?.focus();
    }

    action(text, isMain, act) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `answer ${isMain ? 'accept' : 'refuse'}`;
      button.innerHTML = '<span class="face"></span>';
      button.firstElementChild.textContent = text;
      button.addEventListener('click', act);
      return button;
    }

    closed() {
      if (this.openPlot === MIDDLE) this.part.forget(MIDDLE); // the puddle is only looked at
      this.openPlot = null;
      this.showPlots();
    }

    // ---- a site that waits for goods
    openSite(plot, focusOn) {
      const site = this.part.siteOn(plot);
      const { title, days } = PLANS[site.id];
      this.openPlot = plot;
      const canGive = Object.entries(this.part.missing(plot)).some(([key]) => this.stockBar.amountOf(key) > 0);
      const all = this.action('Give everything', true, () => this.giveTo(plot, this.part.wantedFor(site)));
      all.disabled = !canGive;
      const actions = [this.stockTag(), all];
      if (!this.part.hasPaid(plot) && plot !== MIDDLE) actions.splice(1, 0, this.action('Something else', false, () => { this.part.forget(plot); this.openPlans(plot); }));
      this.showWindow(title, 'Later', () => {
        const view = this.houseView(site.id, 1, this.part.promiseOf(site.id, 1));
        const rows = document.createElement('div');
        rows.className = 'square-goods';
        GOODS.forEach((key) => rows.append(this.goodsRow(plot, key)));
        view.lastElementChild.append(rows, this.hint(`Then ${days} days of hammering. The helpers come home when it is done.`));
        return [view];
      }, actions, focusOn);
    }

    houseView(id, level, text) {
      const view = document.createElement('div');
      view.className = 'square-house';
      const frame = document.createElement('div');
      frame.className = 'square-frame';
      frame.append(this.housePicture(id, level === 2));
      const about = document.createElement('div');
      about.className = 'square-about';
      const joke = document.createElement('p');
      joke.className = 'square-joke';
      joke.textContent = PLANS[id].about;
      const does = document.createElement('p');
      does.className = 'square-does';
      does.textContent = text;
      about.append(joke, does);
      view.append(frame, about);
      return view;
    }

    goodsRow(plot, key) {
      const site = this.part.siteOn(plot);
      const wanted = this.part.wantedFor(site)[key];
      const left = wanted - site[key];
      const step = Math.min(left, this.stockBar.amountOf(key), key === 'people' ? left : 10);
      const row = document.createElement('div');
      row.className = 'square-row';
      row.classList.toggle('is-done', left === 0);
      row.innerHTML = `${iconPicture(key)}<span class="square-bar"><i></i><b></b></span>`;
      row.querySelector('i').style.width = `${(site[key] / wanted) * 100}%`;
      row.querySelector('b').textContent = `${site[key]} / ${wanted}${key === 'people' ? ' helpers' : ''}`;
      const goods = key === 'people' ? 'helpers' : key;
      const give = this.action(left === 0 ? 'Done' : `Give ${step || Math.min(left, 10)}`, true, () => this.giveTo(plot, { [key]: step }, `[data-goods="${key}"]`));
      give.disabled = step === 0;
      if (left > 0) give.setAttribute('aria-label', step > 0 ? `Give ${step} ${goods}` : `You have no ${goods}`);
      give.dataset.goods = key;
      row.append(give);
      return row;
    }

    giveTo(plot, wanted, focusOn) {
      const given = this.part.give(plot, wanted);
      if (Object.keys(given).length === 0) return;
      const { x, y } = PLOTS[plot];
      this.move(Object.fromEntries(Object.entries(given).map(([key, amount]) => [key, -amount])), { x, y: y - 8 });
      this.part.save();
      if (this.part.siteOn(plot).stage === 'paying') {
        this.showPlots();
        sound.play('pouch', { volume: 0.4 });
        this.openSite(plot, focusOn);
        return;
      }
      this.window.close();
      sound.play('stamp', { volume: 0.5 });
      this.motions[plot] = { kind: 'grow', time: -0.35, from: -1, to: 0 };
      this.say(LINES.hats, 0.9);
      this.showPlots();
    }

    // ---- a finished house
    openHouse(plot, isNew = false) {
      const site = this.part.siteOn(plot);
      const { title } = PLANS[site.id];
      const isFine = site.level === 2;
      const finer = this.part.promiseOf(site.id, 2);
      const actions = [];
      if (!isNew && !isFine) {
        const button = this.action('Make it more beautiful', true, () => this.beautify(plot));
        button.disabled = !this.part.canBeautify(site);
        actions.push(this.stockTag(), this.priceTag(this.part.finePriceOf(site.id)), button);
      }
      const heading = { 'Museum of Left Shoes': 'The museum' }[title] ?? `The ${title.toLowerCase().replace('cloud tower', 'Cloud Tower').replace('goose hotel', 'Goose Hotel')}`;
      this.showWindow(isNew ? `${heading} is open!` : title, isNew ? 'Hooray!' : 'Goodbye', () => {
        const view = this.houseView(site.id, site.level, this.part.promiseOf(site.id, site.level));
        if (!isNew) view.lastElementChild.append(this.hint(isFine ? 'It could not be more beautiful. Theodora has tried.' : `More beautiful, ${finer[0].toLowerCase()}${finer.slice(1)}`));
        return [view];
      }, actions);
    }

    beautify(plot) {
      const site = this.part.siteOn(plot);
      if (!this.part.canBeautify(site)) return;
      const fine = this.part.finePriceOf(site.id);
      const { x, y } = PLOTS[plot];
      this.move(Object.fromEntries(Object.entries(fine).map(([key, amount]) => [key, -amount])), { x, y: y - 10 });
      site.level = 2;
      this.part.save();
      this.window.close();
      this.motions[plot] = { kind: 'paint', time: -0.3 };
      this.say(LINES.finer, 0.2);
      this.showPlots();
    }

    fishCoins() {
      const coins = this.part.takeCoins();
      this.move({ gold: coins }, { x: CENTER.x, y: 74 });
      this.part.save();
      this.showGain(CENTER.x, 56, `+${coins} gold`);
      sound.play('coin1', { volume: 0.4 });
      this.scatter(CENTER.x, 74, PALETTE.blue, 12, 0.9);
      this.scatter(CENTER.x, 74, PALETTE.gold, 6, 1);
      this.showPlots();
    }

    // ---- the ribbon. Everything is given and saved with the tap; what follows is only a feast.
    cutRibbon(plot) {
      const { x, y } = PLOTS[plot];
      const helpers = this.part.open(plot);
      const differences = this.stockBar.apply({ people: helpers });
      this.did('built', 1);
      this.did('cutRibbon', 1);
      this.part.save();
      this.motions[plot] = { kind: 'cut', time: 0, differences, helpers };
      this.words.classList.remove('is-open');
      this.lookTo(x - 86);
      sound.play('button-in');
      sound.play('whoosh', { volume: 0.2 });
      this.gatherAround(plot, x, y);
      this.showPlots();
    }

    updateCut(plot, motion, passes) {
      const { x, y } = PLOTS[plot];
      const spot = { x: x + this.doorOf(plot), y: y - RIBBON.up };
      if (passes(CUT.snap - SOUND_AHEAD)) {
        sound.play('chop', { volume: 0.34, tone: 9, delay: SOUND_AHEAD });
        sound.play('card', { volume: 0.5, tone: 5, delay: SOUND_AHEAD });
      }
      if (passes(CUT.snap)) {
        this.throwConfetti(spot.x, spot.y - 4, 46);
        sound.play('fanfare', { volume: 0.42, delay: 0.05 });
        sound.play('cheer', { volume: 0.4, delay: 0.12 });
        this.people.forEach((person, i) => person.hop(4 + (i % 3), noiseAt(i, 3, 14) * 0.3));
        this.architect.react('happy');
      }
      if (passes(CUT.land - SOUND_AHEAD)) sound.play('housepop', { volume: 0.45, tone: -4, delay: SOUND_AHEAD });
      if (passes(CUT.land)) this.dustAround(x, y, 14);
      if (passes(CUT.home) && motion.helpers > 0) {
        this.goods.carry(motion.differences, { x: spot.x - this.camera, y: spot.y });
        this.showGain(spot.x, y - 34, `${countOf(motion.helpers, 'helper')} back home`, 'is-name');
      }
      if (motion.time < CUT.window) return;
      this.architect.reaction = null;
      delete this.motions[plot];
      this.showPlots();
      if (plot === MIDDLE) this.say(LINES.grown, 1);
      if (!document.querySelector('dialog[open]')) this.openHouse(plot, true);
    }

    throwConfetti(x, y, count) {
      if (wantsLessMotion.matches) return;
      for (let i = 0; i < count; i += 1) {
        this.confetti.push({
          x, y, speedX: randomBetween(-46, 46), speedY: randomBetween(-74, -26), color: CONFETTI[i % CONFETTI.length], turn: randomBetween(0, 6), left: randomBetween(1.6, 3), wide: 1 + (i % 2),
        });
      }
    }

    updateConfetti(delta) {
      this.confetti.forEach((paper) => {
        paper.left -= delta;
        paper.turn += delta * 7;
        paper.speedX *= 1 - 1.9 * delta;
        paper.speedY = Math.min(17, paper.speedY + 92 * delta);
        paper.x += (paper.speedX + Math.sin(paper.turn) * 7) * delta;
        paper.y += paper.speedY * delta;
      });
      this.confetti = this.confetti.filter(({ left }) => left > 0);
    }

    drawConfetti() {
      this.confetti.forEach(({ x, y, color, turn, wide }) => this.painter.rect(x, y, wide, Math.sin(turn) > 0 ? 2 : 1, color));
    }

    dustAround(x, y, count = 10) {
      this.puff(x - 13, y - 1, PALETTE.plaster[3], count / 2, { spread: 20, rise: 8 });
      this.puff(x + 13, y - 1, PALETTE.plaster[3], count / 2, { spread: 20, rise: 8 });
    }

    // ---- what the builders have done since the king was here last
    showGrowth() {
      let row = 0;
      this.part.sites.forEach(({ plot, stage }) => {
        const site = this.part.siteOn(plot);
        const now = this.part.stepOf(site);
        if (stage !== 'building' && stage !== 'ready') return;
        if (site.seen < now) {
          this.motions[plot] = { kind: 'grow', time: -GROW.delay - row * GROW.gap, from: site.seen, to: now, isDone: stage === 'ready' };
          row += 1;
        }
        site.seen = now;
      });
    }

    updateGrowth(plot, motion, passes) {
      const { x, y } = PLOTS[plot];
      if (passes(0) || (motion.time >= 0 && !motion.hasBegun)) {
        motion.hasBegun = true;
        this.dustAround(x, y, 12);
        sound.play('housepop', { volume: 0.4, tone: -5 });
      }
      [0.35, 0.7, 1.05].forEach((beat, i) => {
        if (passes(beat - SOUND_AHEAD)) sound.play('hammer', { volume: 0.22, tone: [-2, 1, 3][i], delay: SOUND_AHEAD });
        if (passes(beat)) this.dustAround(x, y, 4);
      });
      if (passes(GROW.length - SOUND_AHEAD) && motion.isDone) sound.play('upgrade', { volume: 0.3, delay: SOUND_AHEAD });
      if (passes(GROW.length) && motion.isDone) this.scatter(x, y - 20, PALETTE.wood, 18, 1.2); // the scaffolding comes down
      if (motion.time < GROW.length) return;
      delete this.motions[plot];
      this.showPlots();
    }

    updatePaint(plot, motion, passes) {
      const { x, y } = PLOTS[plot];
      PAINT.hits.forEach((hit, i) => {
        if (passes(hit - SOUND_AHEAD)) sound.play('hammer', { volume: 0.3, tone: [-2, 0, 3][i], delay: SOUND_AHEAD });
        if (!passes(hit)) return;
        [-12, -4, 5, 13].forEach((left, j) => this.puff(x + left, y - 6 - ((i * 13 + j * 9) % 30), j % 2 ? PALETTE.plaster[4] : '#ffffff', 5, { spread: 16, rise: 5, size: 5, seconds: 0.95 }));
      });
      if (passes(PAINT.swap - SOUND_AHEAD)) sound.play('upgrade', { volume: 0.4, delay: SOUND_AHEAD });
      if (passes(PAINT.swap)) {
        this.throwConfetti(x, y - 26, 18);
        this.scatter(x, y - 26, PALETTE.gold, 14, 1.1);
        this.people.slice(0, 7).forEach((person, i) => person.hop(2, i * 0.07));
      }
      if (passes(PAINT.land)) this.dustAround(x, y, 10);
      if (motion.time < PAINT.end) return;
      delete this.motions[plot];
      this.showPlots();
    }

    updateMotions(delta) {
      const update = { grow: this.updateGrowth, cut: this.updateCut, paint: this.updatePaint };
      Object.entries(this.motions).forEach(([plot, motion]) => {
        const before = motion.time;
        motion.time += delta;
        update[motion.kind].call(this, plot, motion, (moment) => before < moment && motion.time >= moment);
      });
    }

    // ---- the people
    fillStreets() {
      const wanted = Math.min(FOLK.most, FOLK.least + Math.floor(this.stockBar.amountOf('people') / FOLK.perPerson));
      if (this.people.length > wanted) this.people.length = wanted;
      while (this.people.length < wanted) this.people.push(new TinyPerson(folkLook(this.people.length), this.people.length));
      const [ribbon] = this.part.ribbons;
      if (ribbon) this.gatherAround(ribbon.plot, PLOTS[ribbon.plot].x, PLOTS[ribbon.plot].y, true);
    }

    // Some of them stand before a house, to see what happens.
    gatherAround(plot, x, y, atOnce = false) {
      const side = { e: 1, g: 1, f: -1, h: -1 }[plot] ?? 0;
      this.people.filter(({ look, number }) => number % 5 !== 4 || look.child).slice(0, 13).forEach((person, i) => {
        const spread = noiseAt(i, 1, 15);
        const spot = side === 0
          ? { x: x + (plot === MIDDLE ? (i % 2 ? 1 : -1) * (24 + spread * 12) : -20 + ((i * 40) / 12)), y: y + (plot === MIDDLE ? -8 + spread * 18 : 11 + (i % 3) * 4) }
          : { x: x + side * (27 + (i % 4) * 7 + spread * 3), y: y - 12 + Math.floor(i / 4) * 5 + (plot === 'e' || plot === 'f' ? 10 : 0) };
        if (Math.hypot(spot.x - this.architect.x, (spot.y - this.architect.y) * 1.4) < 9) spot.y -= 9;
        person.pause = 9 + i * 0.6;
        if (atOnce) {
          Object.assign(person, { ...spot, path: [], isInside: false, onArrive: null });
          person.flipped = person.x > x;
        } else if (Math.hypot(person.x - spot.x, person.y - spot.y) < 46 && !person.isInside) {
          person.path = [spot];
          person.onArrive = () => { person.flipped = person.x > x; };
        }
        person.angle = angleOf(person);
        person.back = [ringPoint(person.angle, person.out)];
      });
    }

    updatePeople(delta) {
      this.people.forEach((person) => {
        person.update(delta);
        if (person.path.length > 0) return;
        person.pause -= delta;
        if (person.pause <= 0) this.sendOn(person);
      });
      this.pupils.forEach((pupil) => pupil.update(delta));
      this.pupils = this.pupils.filter(({ isHome }) => !isHome);
    }

    // To another place in the square, into a house, or out of the town while somebody else comes in.
    sendOn(person) {
      person.isInside = false;
      const luck = Math.random();
      const open = this.part.sites.filter(({ stage, plot }) => stage === 'open' && plot !== MIDDLE);
      if (luck < 0.3 && open.length > 0) {
        const { plot, id } = open[Math.floor(Math.random() * open.length)];
        const way = doorWay(plot, id);
        person.goTo(angleOf(way[0]), way, () => { person.isInside = true; person.pause = randomBetween(2, 6); });
      } else if (luck < 0.5) {
        const ways = Object.values(WAY_OUT);
        const way = ways[Math.floor(Math.random() * ways.length)];
        person.goTo(angleOf(way[0]), way, () => { person.isInside = true; person.pause = randomBetween(1, 5); });
      } else {
        person.goTo(person.angle + randomBetween(-2.4, 2.4), [], () => { person.pause = randomBetween(0.8, 5); });
      }
    }

    // The bell rings, and the pupils run once around the puddle and back.
    ringBell() {
      const school = this.part.sites.find(({ id, stage }) => id === 'school' && stage === 'open');
      this.bellAt = this.time + randomBetween(24, 34);
      if (!school || document.querySelector('dialog[open]')) return;
      this.bellRings = this.time;
      sound.play('bell', { volume: 0.13, tone: 4 });
      const way = doorWay(school.plot, 'school');
      const start = angleOf(way[0]);
      for (let i = 0; i < 6; i += 1) {
        const pupil = new TinyPerson({ ...folkLook(40 + i * 7), child: true, hat: i % 3 ? null : 'bow', hatColor: 'red' }, 60 + i);
        const door = way.at(-1);
        Object.assign(pupil, { x: door.x, y: door.y, speed: 27 + noiseAt(i, 8, 15) * 7, out: 3 + (i % 3) * 3, isInside: true, angle: start });
        const round = Array.from({ length: 22 }, (_, step) => ringPoint(start + (FULL_TURN * step) / 21, pupil.out));
        pupil.path = [...[...way].reverse(), ...round, ...way];
        pupil.wait = 0.5 + i * 0.28;
        pupil.onArrive = () => { pupil.isHome = true; };
        pupil.update = function update(delta) {
          this.wait -= delta;
          if (this.wait > 0) return;
          this.isInside = false;
          TinyPerson.prototype.update.call(this, delta);
        };
        this.pupils.push(pupil);
      }
    }

    // ---- the builders
    workersOn(plot) {
      const site = this.part.siteOn(plot);
      if (site?.stage !== 'building') return [];
      const step = this.part.stepOf(site);
      const key = `${site.id}${step}`;
      if (this.hammerers[plot]?.key !== key) {
        const { stands } = this.siteDrawing(site.id, step);
        const levels = [11, 23, 35, 47].filter((up) => up < stands - 3).map((up) => up + 1); // where there is a wall to hit
        const seed = Object.keys(PLOTS).indexOf(plot) * 2;
        const workers = [new Hammerer(PLOTS[plot].x - 12, levels.at(-1) ?? 0, true, seed), new Hammerer(PLOTS[plot].x + 12, levels.at(-2) ?? 0, false, seed + 1)];
        this.hammerers[plot] = { key, workers };
      }
      return this.hammerers[plot].workers;
    }

    updateWorkers(delta) {
      const isQuiet = Boolean(document.querySelector('dialog[open]'));
      this.part.busySites.forEach(({ plot }) => {
        if (this.motions[plot]) return;
        this.workersOn(plot).forEach((worker) => {
          worker.update(delta);
          const hitX = worker.x + (worker.isLeft ? 9 : -9);
          const hitY = PLOTS[plot].y - worker.level - 6;
          const isSeen = hitX - this.camera > -4 && hitX - this.camera < VIEW.width + 4;
          if (!isQuiet && isSeen && worker.passes(SOUND_AHEAD, delta)) sound.play('hammer', { volume: 0.13, tone: worker.tone, delay: SOUND_AHEAD });
          if (worker.passes(0, delta)) this.scatter(hitX, hitY, PALETTE.wood, 2, 0.5);
        });
      });
    }

    // ---- taps beside the buttons: people hop, the puddle splashes
    tap(x, y) {
      const place = x + this.camera;
      this.grab();
      const nearest = this.people.filter(({ isInside }) => !isInside).map((person) => ({ person, distance: Math.hypot(person.x - place, person.y - 6 - y) })).sort((one, other) => one.distance - other.distance)[0];
      if (nearest?.distance < 8) {
        nearest.person.hop(2);
        sound.play('hop', { volume: 0.22, tone: nearest.person.look.child ? 7 : 3 });
      } else if (Math.hypot(place - this.architect.x, y - 88) < 11) {
        this.architect.react('happy');
        this.say(SMALL_TALK[Math.floor(Math.random() * SMALL_TALK.length)]);
      }
    }

    // On the phone a finger pulls the picture, wherever it begins.
    grab() {
      this.hasDragged = false;
      if (PHONE.matches) this.drag = { x: null, camera: this.camera };
    }

    point(x) {
      if (!this.drag) return;
      this.drag.x ??= x;
      const moved = this.drag.x - x;
      if (Math.abs(moved) > 3) this.hasDragged = true;
      this.cameraGoal = clamp(this.drag.camera + moved, CAMERA.least, CAMERA.most);
      this.camera = this.cameraGoal;
    }

    hold(key, isDown) {
      const side = { ArrowLeft: -1, ArrowRight: 1 }[key];
      if (side && PHONE.matches) this.held = isDown ? side : 0;
    }

    // ---- the camera of the phone
    settleCamera(isArriving = false) {
      const [ribbon] = this.part.ribbons;
      const goal = !PHONE.matches ? 0 : ribbon ? clamp(PLOTS[ribbon.plot].x - 86, CAMERA.least, CAMERA.most) : 18;
      this.cameraGoal = goal;
      this.camera = isArriving && PHONE.matches && !wantsLessMotion.matches ? clamp(goal > 0 ? goal - 26 : goal + 26, CAMERA.least, CAMERA.most) : goal; // a short look around: there is more
    }

    lookTo(goal) {
      if (PHONE.matches) this.cameraGoal = clamp(goal, CAMERA.least, CAMERA.most);
    }

    updateCamera(delta) {
      if (this.held) this.lookTo(this.cameraGoal + this.held * 70 * delta);
      const step = wantsLessMotion.matches ? 1 : Math.min(1, delta * 5);
      this.camera += (this.cameraGoal - this.camera) * step;
      if (Math.abs(this.cameraGoal - this.camera) < 0.04) this.camera = this.cameraGoal;
      const [least, most] = this.arrows;
      least.disabled = this.cameraGoal <= CAMERA.least;
      most.disabled = this.cameraGoal >= CAMERA.most;
      if (this.shownCamera === this.camera) return;
      this.shownCamera = this.camera;
      this.ground.style.transform = `translateX(calc(${-this.camera} * var(--p)))`;
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.updateCamera(delta);
      this.updateMotions(delta);
      this.updatePeople(delta);
      this.updateWorkers(delta);
      this.updateConfetti(delta);
      this.updateWords();
      this.updateArchitect(delta);
      this.updateLife(delta);
    }

    // Now and then she turns her plan the right way round, looks at it, and turns it back.
    updateArchitect(delta) {
      const { architect } = this;
      architect.update(delta);
      if (architect.reaction && architect.reactionTime > 2.5) architect.reaction = null;
      const now = wantsLessMotion.matches ? 0 : this.time % 13;
      const item = now < 9 ? 'townPlan' : now < 9.12 || (now >= 11.4 && now < 11.52) ? 'townPlanSide' : now < 11.4 ? 'townPlanTurned' : 'townPlan';
      if (architect.look.item !== item) architect.look = { ...ARCHITECT.look, item };
    }

    updateLife(delta) {
      if (this.time >= this.bellAt) this.ringBell();
      const passes = (moment) => this.time >= moment && this.time - delta < moment;
      const shoe = this.part.sites.find(({ id, stage }) => id === 'shoes' && stage === 'open');
      if (!shoe) return;
      if (this.time > this.stompAt + STOMP.end) this.stompAt = this.time + randomBetween(7, 11);
      STOMP.lands.forEach((moment, i) => {
        if (passes(this.stompAt + moment - SOUND_AHEAD) && !document.querySelector('dialog[open]')) sound.play('boot', { volume: 0.2 - i * 0.05, delay: SOUND_AHEAD });
        if (!passes(this.stompAt + moment)) return;
        const { x, y } = PLOTS[shoe.plot];
        this.dustAround(x, y, 6);
        this.people.forEach((person, number) => { if (Math.hypot(person.x - x, person.y - y) < 60) person.hop(1, (number % 5) * 0.03); }); // everybody nearby hops, too
      });
    }

    houseDrawing(id, level) {
      const key = `${id} ${level}`;
      if (!this.houses.has(key)) {
        const layer = new PixelLayer(PLOT_PAPER.width, PLOT_PAPER.height);
        layer.outlined((part) => HOUSE_DRAWINGS[id](part, level === 2));
        this.houses.set(key, layer);
      }
      return this.houses.get(key);
    }

    siteDrawing(id, step) {
      const key = `${id} ${step}`;
      const { days } = PLANS[id];
      if (!this.sitePictures.has(key)) this.sitePictures.set(key, drawSite(this.houseDrawing(id, 1), 0.16 + (0.74 * step) / days));
      return this.sitePictures.get(key);
    }

    doorOf(plot) {
      return PLANS[this.part.siteOn(plot).id].door ?? 0;
    }

    draw() {
      const { painter } = this;
      const { context } = painter;
      context.save();
      context.translate(Math.round(-this.camera * ROOM_SCALE), 0);
      context.drawImage(this.far.canvas, 0, 0, VIEW.width * ROOM_SCALE, PLACE_HEIGHT * ROOM_SCALE);
      const things = [
        ...Object.keys(PLOTS).map((plot) => ({ y: PLOTS[plot].y - (plot === MIDDLE ? 3 : 0), draw: () => this.drawPlot(plot) })),
        ...[...this.people, ...this.pupils].map((person) => ({ y: person.y, draw: () => person.draw(painter) })),
        { y: this.architect.y, draw: () => this.architect.draw(painter, { bread: 1 }, {}) },
        ...[[68, 63], [140, 63]].map(([x, y]) => ({ y, draw: () => painter.stamp(this.lantern, x - 4, y - 23) })),
      ];
      things.sort((one, other) => one.y - other.y).forEach((thing) => thing.draw());
      this.drawSparks();
      this.drawConfetti();
      this.drawHand();
      context.restore();
    }

    drawPlot(plot) {
      const { painter, time } = this;
      const { x, y } = PLOTS[plot];
      const site = this.part.siteOn(plot);
      const [left, top] = [x - PLOT_PAPER.x, y - PLOT_PAPER.y];
      const motion = this.motions[plot];
      if (!site || site.stage === 'paying') {
        if (plot === MIDDLE) this.drawPuddle();
        else painter.stamp(this.stakes[wantsLessMotion.matches ? 0 : Math.floor(time * 5 + x) % 4], x - 11, y - 20);
        if (site) this.drawHeap(plot, site);
        return;
      }
      if (plot === MIDDLE) this.drawBasin();
      if (motion?.kind === 'grow') {
        this.drawGrowing(plot, site, motion);
        return;
      }
      if (site.stage === 'building') {
        painter.stamp(this.siteDrawing(site.id, this.part.stepOf(site)).layer, left, top);
        this.workersOn(plot).forEach((worker) => worker.draw(painter, y));
        return;
      }
      const isOld = motion?.kind === 'paint' && motion.time < PAINT.swap;
      const level = isOld ? 1 : site.level;
      const lift = this.liftOf(site, motion);
      const shake = motion?.kind === 'paint' && motion.time > 0 && motion.time < PAINT.swap ? Math.sin(time * 46) * 0.35 : 0;
      const isOpen = site.stage === 'open' && !(motion?.kind === 'cut' && motion.time < CUT.land);
      const life = LIFE[site.id];
      if (isOpen) life?.behind?.call(this, x, y - lift, level);
      painter.stamp(this.houseDrawing(site.id, level), left + shake, top - lift);
      if (isOpen) life?.front?.call(this, x, y - lift, level);
      else life?.still?.call(this, x, y - lift, level);
      if (site.stage === 'ready' || (motion?.kind === 'cut' && motion.time < CUT.window)) this.drawRibbon(x + this.doorOf(plot), y + 2, motion?.time ?? 0);
    }

    liftOf({ id }, motion) {
      if (motion?.kind === 'cut') return 3.4 * arch(shareOf(motion.time, CUT.hop, CUT.land - CUT.hop)) + 1.1 * arch(shareOf(motion.time, CUT.land, 0.22));
      if (motion?.kind === 'paint') return 3 * arch(shareOf(motion.time, PAINT.swap, PAINT.land - PAINT.swap));
      if (id !== 'shoes' || wantsLessMotion.matches) return 0;
      return STOMP.hops.reduce((sum, [start, length, height]) => sum + height * arch(shareOf(this.time - this.stompAt, start, length)), 0);
    }

    // The new part of the house comes up behind its scaffolding.
    drawGrowing(plot, site, { time, from, to, isDone }) {
      const { painter } = this;
      const { x, y } = PLOTS[plot];
      const [left, top] = [x - PLOT_PAPER.x, y - PLOT_PAPER.y];
      const share = overshoot(shareOf(time, 0, GROW.length * 0.85));
      const after = isDone ? { layer: this.houseDrawing(site.id, 1), top: heightOf(this.houseDrawing(site.id, 1)) } : this.siteDrawing(site.id, to);
      const before = from < 0 ? null : this.siteDrawing(site.id, from);
      if (before && time < 0) {
        painter.stamp(before.layer, left, top);
        return;
      }
      const rise = after.top - (before?.top ?? 0);
      const depth = Math.max(0, (1 - share) * rise);
      const stretch = Math.min(0, (1 - share) * rise); // a little too high, then it settles
      if (before && !isDone) painter.stamp(before.layer, left, top);
      painter.within(left - 2, y - 70, PLOT_PAPER.width + 4, 70 + 2, () => painter.stamp(after.layer, left, top + depth + stretch * 0.6));
      if (before && isDone && time < 0.3) painter.faded(1 - time / 0.3, () => painter.stamp(before.layer, left, top));
    }

    // What was brought already lies beside the stake.
    drawHeap(plot, site) {
      const { painter } = this;
      const { x, y } = PLOTS[plot];
      const price = this.part.wantedFor(site);
      const { wood, gold } = PALETTE;
      const logs = Math.ceil((site.wood / price.wood) * 6);
      const [heapX, heapY] = plot === MIDDLE ? [x + 21, y + 1] : [x + 1, y + 1];
      for (let i = 0; i < logs; i += 1) {
        const [row, column] = i < 3 ? [0, i] : i < 5 ? [1, i - 3 + 0.5] : [2, 1];
        const [left, up] = [heapX + column * 4, heapY - 4 - row * 3];
        painter.rect(left - 1, up - 1, 5, 5, OUTLINE);
        painter.rect(left, up, 3, 3, wood[4]);
        painter.rect(left + 1, up + 1, 1, 1, wood[2]);
      }
      const coins = Math.ceil((site.gold / price.gold) * 5);
      for (let i = 0; i < coins; i += 1) {
        painter.rect(heapX - 9, heapY - 3 - i * 2, 7, 3, OUTLINE);
        painter.rect(heapX - 8, heapY - 2 - i * 2, 5, 1, i % 2 ? gold[3] : gold[4]);
      }
    }

    drawPuddle() {
      const { painter, time } = this;
      const { x, y } = CENTER;
      painter.stamp(this.puddle, x - 20, y - 7);
      if (wantsLessMotion.matches) return;
      const since = time % 3.6; // rings run over the water
      [0, 0.5].forEach((delay) => {
        const share = shareOf(since, delay, 1.5);
        if (share === 0 || share === 1) return;
        const half = 2 + share * 8;
        painter.faded((1 - share) * 0.9, () => {
          painter.rect(x - 4 - half * 0.6, y - 1 - half * 0.3, half * 1.2, 0.8, '#ffffff');
          painter.rect(x - 4 - half * 0.6, y - 1 + half * 0.3, half * 1.2, 0.8, '#ffffff');
          painter.rect(x - 4 - half, y - 1 - half * 0.12, 0.8, half * 0.3, '#ffffff');
          painter.rect(x - 4 + half, y - 1 - half * 0.12, 0.8, half * 0.3, '#ffffff');
        });
      });
      const swim = Math.sin(time * 0.5) * 9; // a duck with nothing to do
      const isLeft = Math.cos(time * 0.5) < 0;
      this.duck ??= [false, true].map((flipped) => {
        const drawing = outlinedThing(11, 9, (part) => part.map(['.....yy.', '.....yEo', 'y....yy.', 'yyyyyyy.', '.yyyyyy.', '..yyyy..'], { y: PALETTE.gold[4], o: PALETTE.orange[3], E: OUTLINE }, 1, 1));
        return flipped ? mirrored(drawing) : drawing;
      });
      painter.within(x - 30, y - 20, 60, 23, () => painter.stamp(this.duck[Number(isLeft)], x + 3 + swim - 5, y - 5 + Math.sin(time * 2.2) * 0.4));
    }

    drawBasin() {
      this.painter.rect(CENTER.x - 18, CENTER.y + 1, 36, 3, 'rgba(30, 12, 48, .2)');
    }

    // The ribbon hangs between two posts; when it is cut, both halves fall.
    drawRibbon(x, y, time) {
      const { painter } = this;
      const { half, up } = RIBBON;
      const { red } = PALETTE;
      const isCut = time >= CUT.snap;
      const fall = shareOf(time, CUT.snap, 0.55);
      const swing = isCut ? overshoot(fall) * 82 : 0; // degrees
      const fade = 1 - shareOf(time, CUT.window - 0.6, 0.5);
      painter.faded(fade, () => {
        [-1, 1].forEach((side) => {
          for (let i = 0; i < half; i += 1) {
            const bend = isCut ? 0 : Math.sin((i / half) * Math.PI * 0.5) * 1.6 + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 2.6 + i * 0.35) * 0.35);
            const angle = ((swing + (isCut ? Math.sin(this.time * 9 + i * 0.4) * 5 * (1 - fall) : 0)) * Math.PI) / 180;
            const [across, down] = [Math.cos(angle) * i, Math.sin(angle) * i];
            const [left, top] = [x + side * (half - across) - 0.5, y - up + bend + down * 0.62];
            painter.rect(left, top - 1, 1.1, 5, OUTLINE);
            painter.rect(left, top, 1.1, 2, red[3]);
            painter.rect(left, top + 2, 1.1, 1, red[2]);
          }
          painter.stamp(this.post, x + side * half - 2, y - 12);
        });
        if (!isCut) painter.stamp(this.bow, x - 5, y - up - 1);
      });
    }

    // The hand of the king is as large as he feels on this day.
    drawHand() {
      const entry = Object.entries(this.motions).find(([, { kind }]) => kind === 'cut');
      if (!entry || wantsLessMotion.matches) return;
      const [plot, { time }] = entry;
      if (time > CUT.gone) return;
      const spot = { x: PLOTS[plot].x + this.doorOf(plot), y: PLOTS[plot].y + 2 - RIBBON.up + 2 };
      const come = (1 - slowDown(shareOf(time, 0, CUT.arrive))) * 120;
      const back = 5 * smooth(shareOf(time, CUT.arrive, CUT.back - CUT.arrive)) * (1 - shareOf(time, CUT.back, CUT.snap - CUT.back));
      const go = shareOf(time, CUT.leave, CUT.gone - CUT.leave) ** 2 * 130;
      const closing = shareOf(time, CUT.back, CUT.snap - CUT.back);
      const open = closing === 1 ? 0 : closing > 0.4 ? 1 : 2;
      const shake = time > CUT.snap && time < CUT.stop ? 0.5 : 0;
      const depth = come + back + go;
      const hand = this.hands[open];
      const reach = 8; // so far the ribbon is between the blades
      const left = spot.x - ROYAL_HAND.tipX - reach + depth;
      const top = spot.y - ROYAL_HAND.tipY + depth * 0.32 + shake;
      this.painter.stamp(hand, left, top);
      this.painter.rect(left + 59, top + 7, 160, 1, OUTLINE); // the rest of the sleeve
      this.painter.rect(left + 59, top + 8, 160, 3, PALETTE.red[3]);
      this.painter.rect(left + 59, top + 11, 160, 11, PALETTE.red[2]);
      this.painter.rect(left + 59, top + 22, 160, 4, PALETTE.red[1]);
      this.painter.rect(left + 59, top + 26, 160, 1, OUTLINE);
    }
  }

  // ---- the small life of every house, drawn with "this" as the place. (x, y) is its foot.
  // behind: before the house is drawn, front: after it, still: what belongs to it before it is open
  const STOMP = { hops: [[0, 0.34, 3], [0.42, 0.24, 1.6]], lands: [0.34, 0.66], end: 0.8 };
  const thingsOf = new Map();
  const once = (name, draw) => {
    if (!thingsOf.has(name)) thingsOf.set(name, draw());
    return thingsOf.get(name);
  };
  const flying = (rows, colors) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, colors, 1, 1));
  const noteDrawing = (color) => once(`note${color}`, () => flying(NOTE_ROWS, { n: color }));

  function stampSails(x, y, turn) {
    const step = Math.floor((((turn % 1) + 1) % 1) * SAIL_DRAWINGS);
    const sails = once(`sails${step}`, () => drawSails(step / SAIL_DRAWINGS));
    this.painter.stamp(sails, x - SAIL.middle - 0.5, y - 33 - SAIL.middle - 0.5);
  }

  const LIFE = {
    windmill: {
      front(x, y) { stampSails.call(this, x, y, wantsLessMotion.matches ? 0.12 : this.time * 0.42 + Math.sin(this.time * 0.35) * 0.35); },
      still(x, y) { stampSails.call(this, x, y, 0.12); },
    },

    // The bell swings when it rings.
    school: {
      front(x, y) { drawSchoolBell.call(this, x, y); },
      still(x, y) { drawSchoolBell.call(this, x, y); },
    },

    // Small books fly around the roof like birds.
    library: {
      behind(x, y) { drawBooks.call(this, x, y, true); },
      front(x, y) { drawBooks.call(this, x, y, false); },
    },

    // An actor comes out, bows deeply and goes in again.
    theatre: {
      front(x, y) {
        const now = this.time % 15;
        const out = smooth(shareOf(now, 1, 0.9)) * (1 - smooth(shareOf(now, 7.4, 0.9)));
        if (out === 0) return;
        const { painter } = this;
        const look = { hair: 'black', top: 'purple', legs: 'black', hat: 'cap', hatColor: 'red' };
        const bow = arch(shareOf(now, 2.6, 1)) + arch(shareOf(now, 4.4, 1.4));
        painter.within(x - 3 - 6 * out, y - 20, 6 + 12 * out, 23, () => {
          const actor = tinyDrawing(look, 'stand', now > 4);
          painter.stamp(actor, x - 5.5, y + 1 - TINY.footY + bow * 1.6 - (1 - out));
        });
        if (now < 3 || now > 6.6 || wantsLessMotion.matches) return;
        for (let i = 0; i < 5; i += 1) { // flowers from the crowd
          const share = shareOf(now, 3 + i * 0.5, 0.8);
          if (share === 0 || share === 1) continue;
          const from = i % 2 ? 16 : -16;
          const [left, top] = [x + from * (1 - share) + (i - 2), y + 8 - share * 6 - arch(share) * 12];
          painter.rect(left, top, 2, 2, [PALETTE.rose[3], PALETTE.gold[4], PALETTE.red[3]][i % 3]);
          painter.rect(left + 0.5, top + 2, 1, 2, PALETTE.leaf[2]);
        }
      },
    },

    // Steam, and bubbles that think that they are balloons.
    bathhouse: {
      behind(x, y) {
        if (wantsLessMotion.matches) return;
        for (let i = 0; i < 6; i += 1) {
          const share = (this.time * 0.17 + i / 6) % 1;
          const size = 2 + share * 3;
          this.painter.faded(0.75 * (1 - share), () => this.painter.rect(x + 11 + Math.sin(share * 5 + i) * 2.4, y - 28 - share * 20, size, size, '#ffffff'));
        }
      },
      front(x, y) {
        if (wantsLessMotion.matches) return;
        const bubble = once('bubble', () => { const layer = new PixelLayer(4, 4); layer.map(['.bb.', 'bwpb', 'bppb', '.bb.'], { w: '#ffffff', b: PALETTE.blue[4], p: 'rgba(255, 255, 255, .45)' }, 0, 0); return layer; });
        for (let i = 0; i < 4; i += 1) {
          const share = (this.time * 0.12 + i * 0.27) % 1;
          if (share > 0.94) continue;
          this.painter.stamp(bubble, x - 6 + i * 3 + Math.sin(share * 9 + i * 2) * 4, y - 13 - share * 34);
        }
      },
    },

    observatory: {
      front(x, y) {
        const look = wantsLessMotion.matches ? 0 : Math.sin(this.time * 0.5) * 2.2 + Math.sin(this.time * 0.23);
        this.painter.stamp(once('telescope', drawTelescope), x - 1, y - 39 + look);
        const share = shareOf(this.time % 7, 1, 0.9);
        if (share === 0 || share === 1) return;
        const size = Math.round(arch(share) * 3);
        const [left, top] = [x + 21, y - 41 + look];
        this.painter.rect(left - size, top, size * 2 + 1, 1, PALETTE.gold[4]);
        this.painter.rect(left, top - size, 1, size * 2 + 1, PALETTE.gold[4]);
      },
      still(x, y) { this.painter.stamp(once('telescope', drawTelescope), x - 1, y - 39); },
    },

    clinic: {
      front(x, y) {
        if (wantsLessMotion.matches) return;
        const heart = once('heart', () => flying(HEART_ROWS, { r: PALETTE.red[3], R: '#ffffff' }));
        for (let i = 0; i < 2; i += 1) {
          const share = ((this.time + i * 3.1) % 6.2) / 2.8;
          if (share > 1) continue;
          this.painter.faded(Math.min(1, 4 * (1 - share)), () => this.painter.stamp(heart, x + 7 + Math.sin(share * 6 + i) * 2.5, y - 42 - share * 13));
        }
      },
    },

    // Three musicians. They nod in time, and the notes know where the sky is.
    bandstand: {
      behind(x, y) {
        const { painter, time } = this;
        painter.rect(x - 14, y - 22, 28, 17, PALETTE.black[1]);
        [-9, 0, 9].forEach((left, i) => {
          const beat = wantsLessMotion.matches ? 0 : Math.max(0, Math.sin(time * 5.4 + i * 2.1)) * 1.1;
          const look = [{ hair: 'white', top: 'red' }, { hair: 'black', skin: 'umber', top: 'gold' }, { hair: 'orange', top: 'blue', skirt: true }][i];
          painter.stamp(tinyDrawing(look, 'stand', i === 2), x + left - 5.5, y - 5 - TINY.footY + beat);
          painter.rect(x + left - 3, y - 12 + beat, 5, 3, [PALETTE.gold[3], PALETTE.wood[3], PALETTE.red[3]][i]);
          painter.rect(x + left - 3, y - 12 + beat, 5, 1, [PALETTE.gold[4], PALETTE.wood[4], PALETTE.red[4]][i]);
        });
      },
      front(x, y) {
        if (wantsLessMotion.matches) return;
        for (let i = 0; i < 4; i += 1) {
          const share = (this.time * 0.22 + i * 0.25) % 1;
          const side = i % 2 ? 1 : -1;
          const color = [PALETTE.purple[2], PALETTE.red[2], PALETTE.blue[2], PALETTE.green[2]][i];
          this.painter.faded(Math.min(1, share * 6, 4 * (1 - share)), () => this.painter.stamp(noteDrawing(color), x + side * (13 + share * 7) + Math.sin(share * 11 + i) * 2 - 3, y - 22 - share * 26));
        }
      },
    },

    // Somebody lies up there and holds a cloud on a string.
    clouds: {
      front(x, y) {
        const { painter, time } = this;
        const drift = wantsLessMotion.matches ? 0 : Math.sin(time * 0.4) * 3;
        const bob = wantsLessMotion.matches ? 0 : Math.sin(time * 0.9) * 0.8;
        painter.stamp(tinyDrawing({ hair: 'orange', top: 'teal', hat: 'straw' }, 'stand', false), x - 7, y - 35 - TINY.footY + 1);
        const [cloudX, cloudY] = [x + 5 + drift, y - 50 + bob];
        for (let i = 0; i <= 10; i += 1) painter.rect(x - 1 + ((cloudX - x + 1) * i) / 10, y - 40 + ((cloudY + 5 - y + 40) * i) / 10 + arch(i / 10) * 1.5, 0.7, 1.3, '#ffffff');
        const cloud = once('small cloud', () => outlinedThing(20, 12, (part) => part.map(['.....wwww.......', '...wwwwwwwww....', '.wwwwwwwwwwwww..', 'wwwwEwwwwEwwwwww', 'wwwwwwEEwwwwwwww', 'wwwwwwwwwwwwwwwl', '.lllllllllllllll', '..lll..llll.ll..'], { w: '#ffffff', l: PALETTE.blue[4], E: OUTLINE }, 2, 2)));
        painter.stamp(cloud, cloudX - 9, cloudY - 5);
      },
    },

    // A neck comes out of every window, but never out of all of them together.
    geese: {
      front(x, y) {
        const goose = once('goose', drawGooseNeck);
        const turned = once('goose turned', () => mirrored(goose));
        [[-14, -20], [-3, -20], [8, -20], [-14, -6], [8, -6]].forEach(([left, up], i) => {
          const now = (this.time + noiseAt(i, 2, 16) * 9) % (6.5 + i * 0.8);
          const out = wantsLessMotion.matches ? (i % 2) : overshoot(shareOf(now, 0, 0.35)) * (1 - smooth(shareOf(now, 2.6 + (i % 3), 0.25)));
          if (now > 5 && !wantsLessMotion.matches) return;
          const [windowX, sill] = [x + left, y + up];
          this.painter.within(windowX - 4, sill - 20, 14, 20, () => {
            if (out > 0.02) this.painter.stamp(i % 2 ? goose : turned, windowX - 2.5, sill - out * 11);
          });
        });
      },
    },

    fountain: {
      front(x, y, level) { drawWater.call(this, x, y, level); },
      still(x, y) { this.painter.rect(x - 14, y - 7, 28, 1, PALETTE.stone[2]); },
    },
  };

  function drawSchoolBell(x, y) {
    const bell = once('school bell', () => { const layer = new PixelLayer(5, 5); layer.map(['..y..', '.gyo.', '.gyo.', 'gyyoo', '..o..'], { y: PALETTE.gold[4], g: PALETTE.gold[3], o: PALETTE.gold[2] }, 0, 0); return layer; });
    const since = this.time - (this.bellRings ?? -99);
    const swing = since < 2.4 && !wantsLessMotion.matches ? Math.sin(since * 13) * 1.4 * (1 - since / 2.4) : 0;
    this.painter.stamp(bell, x - 2.5 + swing, y - 36);
  }

  function drawBooks(x, y, isBehind) {
    if (wantsLessMotion.matches) return;
    [0, 1, 2].forEach((i) => {
      const angle = this.time * (0.7 + i * 0.13) + i * 2.1;
      if (Math.sin(angle) < 0 !== isBehind) return;
      const color = [PALETTE.blue[2], PALETTE.green[1], PALETTE.red[2]][i];
      const flap = Math.floor(this.time * 9 + i * 1.4) % BIRD_BOOK.length;
      const book = once(`book${i}${flap}`, () => { const layer = new PixelLayer(7, 4); layer.map(BIRD_BOOK[flap], { w: '#ffffff', b: color, c: OUTLINE }, 0, 0); return layer; });
      this.painter.stamp(book, x + Math.cos(angle) * (15 + i * 2) - 3.5, y - 36 - i * 3 + Math.sin(angle) * 4 + Math.sin(this.time * 2.1 + i) * 1.4);
    });
  }

  // Every drop flies in a curve from the bowl into the basin.
  function drawWater(x, y, level) {
    const { painter, time } = this;
    const { blue } = PALETTE;
    const now = wantsLessMotion.matches ? 0.4 : time;
    painter.rect(x - 14, y - 7, 28, 2, blue[3]);
    painter.rect(x - 14, y - 7, 28, 1, blue[4]);
    for (let i = 0; i < 4; i += 1) painter.rect(x - 13 + ((i * 8 + now * 3) % 24), y - 6, 3, 1, '#ffffff');
    painter.rect(x - 2, y - 17, 5, 1, blue[4]);
    const drops = level === 2 ? 22 : 16;
    for (let i = 0; i < drops; i += 1) {
      const share = (now * 0.9 + i / drops) % 1;
      const side = i % 2 ? 1 : -1;
      const reach = (level === 2 ? 12 : 10) * (0.72 + 0.28 * noiseAt(i, 1, 17));
      const [left, top] = [x + side * share * reach, y - 19 - (level === 2 ? 2 : 0) - arch(share) * 5 * (1 - share * 0.4) + share * share * 12];
      painter.rect(left, top, 1, share > 0.5 ? 2 : 1, i % 3 ? blue[4] : '#ffffff');
    }
    if (level === 1) { // the jet in the middle
      const high = 5 + Math.sin(now * 5) * 0.8;
      painter.rect(x - 0.5, y - 23 - high, 2, high, blue[4]);
      painter.rect(x - 0.5, y - 23 - high, 1, high, '#ffffff');
    }
    for (let i = 0; i < this.part.coinsSeen; i += 1) { // the coins in the water
      const left = x - 11 + ((i * 7) % 22);
      painter.rect(left, y - 6 + (i % 2) * 0.6, 2, 1, PALETTE.gold[3]);
      if (Math.floor(now * 1.6 + i * 1.7) % 5 === 0) painter.rect(left, y - 7, 1, 2, '#ffffff');
    }
  }

  ROOMS.square = SquarePlace;
}
