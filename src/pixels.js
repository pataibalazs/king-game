// PixelLayer: a small canvas with pixel-art brushes. Everything in the world is drawn with these.
const BAYER_MATRIX = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

// Repeatable "random" number between 0 and 1 for a position, so textures never flicker.
function noiseAt(x, y = 0, seed = 0) {
  const mixed = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return mixed - Math.floor(mixed);
}

function ditherAt(x, y) {
  const index = (y & 3) * 4 + (x & 3);
  return (BAYER_MATRIX[index] + 0.5) / 16 - 0.5;
}

// Picks a ramp colour for a brightness between 0 and 1.
function toneAt(ramp, brightness, x, y, dither = 0.7) {
  const step = Math.floor(brightness * ramp.length + ditherAt(x, y) * dither);
  const index = clamp(step, 0, ramp.length - 1);
  return ramp[index];
}

class PixelLayer {
  constructor(width, height) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = width;
    this.canvas.height = height;
    this.width = width;
    this.height = height;
    this.context = this.canvas.getContext('2d', { willReadFrequently: true });
  }

  rect(x, y, width, height, color) {
    this.context.fillStyle = color;
    this.context.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  dot(x, y, color) {
    this.rect(x, y, 1, 1, color);
  }

  clearDot(x, y) {
    this.context.clearRect(x, y, 1, 1);
  }

  clear() {
    this.context.clearRect(0, 0, this.width, this.height);
  }

  stamp(layer, x = 0, y = 0) {
    this.context.drawImage(layer.canvas, Math.round(x), Math.round(y));
  }

  line(x0, y0, x1, y1, color) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i += 1) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = y0 + ((y1 - y0) * i) / steps;
      this.dot(x, y, color);
    }
  }

  // Shaded ball or ellipse, lit from the top left.
  blob(centerX, centerY, radiusX, radiusY, ramp, bias = 0) {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const depth = Math.sqrt(1 - distance);
        const brightness = 0.42 - nx * 0.36 - ny * 0.42 + depth * 0.3 + bias;
        this.dot(x, y, toneAt(ramp, brightness, x, y));
      }
    }
  }

  // Convex polygon shaded like a cylinder: lighter on the left, darker on the right.
  shape(points, ramp, bias = 0) {
    const heights = points.map((point) => point[1]);
    const top = Math.floor(Math.min(...heights));
    const bottom = Math.max(...heights);
    for (let y = top; y < bottom; y += 1) {
      const crossings = this.crossingsAt(points, y + 0.5);
      if (crossings.length < 2) continue;
      const [left, right] = crossings;
      const width = Math.max(1, right - left);
      for (let x = Math.round(left); x < Math.round(right); x += 1) {
        const across = (x - left) / width;
        const brightness = 0.78 - Math.abs(across - 0.3) * 0.85 + bias;
        this.dot(x, y, toneAt(ramp, brightness, x, y, 0.6));
      }
    }
  }

  crossingsAt(points, y) {
    const crossings = [];
    points.forEach((from, i) => {
      const to = points[(i + 1) % points.length];
      const crosses = from[1] <= y !== to[1] <= y;
      if (!crosses) return;
      const along = (y - from[1]) / (to[1] - from[1]);
      crossings.push(from[0] + along * (to[0] - from[0]));
    });
    return crossings.sort((a, b) => a - b);
  }

  // Draws text rows as pixels; each letter is looked up in colors, unknown letters stay empty.
  map(rows, colors, x, y, flipped = false) {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (!color) return;
        const column = flipped ? row.length - 1 - letterIndex : letterIndex;
        this.dot(x + column, y + rowIndex, color);
      });
    });
  }

  // Everything drawn inside the callback gets one common outline.
  outlined(draw, color = OUTLINE) {
    const part = new PixelLayer(this.width, this.height);
    draw(part);
    const pixels = part.context.getImageData(0, 0, this.width, this.height).data;
    const isFilled = (x, y) => {
      const inside = x >= 0 && y >= 0 && x < this.width && y < this.height;
      return inside && pixels[(y * this.width + x) * 4 + 3] > 0;
    };
    for (let y = 0; y < this.height; y += 1) {
      for (let x = 0; x < this.width; x += 1) {
        if (isFilled(x, y)) continue;
        const touches = isFilled(x - 1, y) || isFilled(x + 1, y) || isFilled(x, y - 1) || isFilled(x, y + 1);
        if (touches) this.dot(x, y, color);
      }
    }
    this.stamp(part);
  }
}
