// The picture behind the end-of-day results: a night sky with stars and a few lit houses. The moon is a picture of its own.
const SKY_SIZE = { width: 132, height: 76 };
const SKY_COLORS = ['#1a1644', '#241c58', '#33266c', '#483280', '#66438f'];
const MOON_COLORS = ['#e8d6b0', '#fff1c4', '#fff8e0', '#ffffff'];
const MOON_SIZE = 14;
const STAR_COUNT = 110;
const TEXT_AREA = { left: 24, right: 108, top: 6 }; // no stars behind the words
const HOUSES_AT = [10, 20, 97, 108, 118];
const HOUSE_SIZE = { width: 7, height: 6 };

function drawNightSky(layer) {
  for (let y = 0; y < SKY_SIZE.height; y += 1) {
    for (let x = 0; x < SKY_SIZE.width; x += 1) {
      const color = toneAt(SKY_COLORS, y / 78, x, y);
      layer.dot(x, y, color);
    }
  }
}

function drawStars(layer) {
  for (let i = 0; i < STAR_COUNT; i += 1) {
    const x = Math.floor(noiseAt(i, 1) * SKY_SIZE.width);
    const y = Math.floor(noiseAt(i, 2) * 44);
    const isBehindText = x > TEXT_AREA.left && x < TEXT_AREA.right && y > TEXT_AREA.top;
    if (isBehindText) continue;
    const isBright = noiseAt(i, 3) > 0.6;
    layer.dot(x, y, isBright ? '#ffffff' : '#b7a4e6');
  }
}

// The sky is stretched to the window, but a moon has to be round. So it hangs before the sky, see .moon in style.css.
// drawMore: draws what is new on it, see lasting/night.js.
function moonAddress(drawMore = null) {
  const layer = new PixelLayer(MOON_SIZE, MOON_SIZE);
  const middle = MOON_SIZE / 2;
  layer.blob(middle, middle, middle, middle, MOON_COLORS, 0.2);
  layer.rect(4, 4, 2, 2, MOON_COLORS[0]);
  layer.rect(8, 9, 3, 2, MOON_COLORS[0]);
  drawMore?.(layer);
  return layer.canvas.toDataURL();
}

const farNightHillTop = (x) => Math.round(63 + Math.sin(x / 15) * 3);

function drawNightHills(layer) {
  for (let x = 0; x < SKY_SIZE.width; x += 1) {
    const far = farNightHillTop(x);
    const near = Math.round(70 + Math.sin(x / 11 + 2) * 2);
    layer.rect(x, far, 1, SKY_SIZE.height - far, '#2a2258');
    layer.rect(x, near, 1, SKY_SIZE.height - near, '#1a1540');
  }
}

// The whole lower edge of a house touches the ground, also where the hill goes down.
function drawNightHouse(layer, x) {
  const { width, height } = HOUSE_SIZE;
  const lowestGround = Math.max(farNightHillTop(x), farNightHillTop(x + width - 1));
  const y = lowestGround + 1 - height;
  layer.rect(x, y, width, height, '#1a1540');
  for (let row = 0; row < 4; row += 1) layer.rect(x + 3 - row, y - 4 + row, 1 + row * 2, 1, '#120e30');
  layer.rect(x + 2, y + 2, 2, 2, '#fccb42');
}

// drawMore: draws what is new in the sky, see lasting/night.js.
function nightSkyAddress(drawMore = null) {
  const layer = new PixelLayer(SKY_SIZE.width, SKY_SIZE.height);
  drawNightSky(layer);
  drawStars(layer);
  drawMore?.(layer);
  drawNightHills(layer);
  HOUSES_AT.forEach((x) => drawNightHouse(layer, x));
  return layer.canvas.toDataURL();
}
