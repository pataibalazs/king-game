// Shared help for everything that moves: soft curves, and a painter that can place a drawing between two squares.
const wantsLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Every curve takes and returns a share between 0 and 1.
const smooth = (share) => share * share * (3 - 2 * share); // starts and stops softly
const slowDown = (share) => 1 - (1 - share) ** 3; // arrives softly
const overshoot = (share) => 1 + 2.7 * (share - 1) ** 3 + 1.7 * (share - 1) ** 2; // goes a bit too far, then settles
const arch = (share) => 4 * share * (1 - share); // up and down again, like a jump

// The same feeling for the parts of the page that the browser moves.
const SPRING = 'cubic-bezier(.3, 1.7, .5, 1)';

// How far a moment is between a start and an end, from 0 to 1.
const shareOf = (time, start, length) => clamp((time - start) / length, 0, 1);

// What a happening in the hall does to somebody for a moment, see happenings.js. Most of the time nobody feels anything.
const CALM = Object.freeze({ lift: 0, sink: 0, headDrop: 0, headX: 0, eyesClosed: false, headTurned: false, mouthOpen: false, smiling: false, isAway: false });

// Paints on the big canvas. Places are in room squares, but they may have fractions: the squares keep their
// size (the scale is a whole number), only their place is finer, so walking and nodding look smooth.
class RoomPainter {
  constructor(context) {
    this.context = context;
  }

  stamp(layer, x = 0, y = 0, scale = ROOM_SCALE) {
    const left = Math.round(x * ROOM_SCALE);
    const top = Math.round((y + CEILING_HEIGHT) * ROOM_SCALE);
    this.context.drawImage(layer.canvas, left, top, layer.width * scale, layer.height * scale);
  }

  // Only some rows of a layer that is as wide as the room.
  stampRows(layer, firstRow, rowCount, x = 0) {
    const left = Math.round(x * ROOM_SCALE);
    const top = (firstRow + CEILING_HEIGHT) * ROOM_SCALE;
    const width = layer.width * ROOM_SCALE;
    this.context.drawImage(layer.canvas, 0, firstRow, layer.width, rowCount, left, top, width, rowCount * ROOM_SCALE);
  }

  rect(x, y, width, height, color) {
    const left = Math.round(x * ROOM_SCALE);
    const top = Math.round((y + CEILING_HEIGHT) * ROOM_SCALE);
    this.context.fillStyle = color;
    this.context.fillRect(left, top, Math.round(width * ROOM_SCALE), Math.round(height * ROOM_SCALE));
  }

  // Everything painted inside the callback stays within this part of the room.
  within(x, y, width, height, paint) {
    const { context } = this;
    context.save();
    context.beginPath();
    context.rect(x * ROOM_SCALE, (y + CEILING_HEIGHT) * ROOM_SCALE, width * ROOM_SCALE, height * ROOM_SCALE);
    context.clip();
    paint();
    context.restore();
  }

  faded(opacity, paint) {
    this.context.globalAlpha = opacity;
    paint();
    this.context.globalAlpha = 1;
  }
}

// Cuts one finished drawing into parts that can move on their own, for example a head and a body.
// pieces: [layer with only that piece and no outline, name of its part], from back to front.
// An outline square goes to the part it touches; between two parts it stays with the main one.
// Put together in place, the parts give the finished drawing again.
function splitDrawing(finished, pieces, mainPart) {
  const { width, height } = finished;
  const { data } = finished.context.getImageData(0, 0, width, height);
  const fills = pieces.map(([layer, part]) => ({ part, pixels: layer.context.getImageData(0, 0, width, height).data }));
  const isFilled = ({ pixels }, x, y) => {
    const inside = x >= 0 && y >= 0 && x < width && y < height;
    return inside && pixels[(y * width + x) * 4 + 3] > 0;
  };
  const isNextTo = (fill, x, y) => isFilled(fill, x - 1, y) || isFilled(fill, x + 1, y) || isFilled(fill, x, y - 1) || isFilled(fill, x, y + 1);
  const ownerOf = (x, y) => {
    const covering = fills.findLast((fill) => isFilled(fill, x, y));
    if (covering) return covering.part;
    const neighbours = new Set(fills.filter((fill) => isNextTo(fill, x, y)).map(({ part }) => part));
    return neighbours.size === 1 ? [...neighbours][0] : mainPart;
  };
  const images = {};
  pieces.forEach(([, part]) => { images[part] = new ImageData(width, height); });
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const start = (y * width + x) * 4;
      if (data[start + 3] === 0) continue;
      images[ownerOf(x, y)].data.set(data.subarray(start, start + 4), start);
    }
  }
  const parts = {};
  Object.entries(images).forEach(([part, image]) => {
    parts[part] = new PixelLayer(width, height);
    parts[part].context.putImageData(image, 0, 0);
  });
  return parts;
}
