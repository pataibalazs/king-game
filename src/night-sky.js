// The picture behind the end-of-day results: a night sky with stars, a moon and a few lit houses.
const SKY_SIZE = { width: 132, height: 76 };
const SKY_COLORS = ['#1a1644', '#241c58', '#33266c', '#483280', '#66438f'];
const MOON_COLORS = ['#e8d6b0', '#fff1c4', '#fff8e0', '#ffffff'];
const STAR_COUNT = 110;
const TEXT_AREA = { left: 24, right: 108, top: 6 }; // no stars behind the words
const HOUSE_PLACES = [[10, 60], [19, 62], [98, 61], [108, 59], [118, 62]];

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

function drawMoon(layer) {
  layer.blob(120, 13, 7, 7, MOON_COLORS, 0.2);
  layer.rect(117, 10, 2, 2, MOON_COLORS[0]);
  layer.rect(121, 15, 3, 2, MOON_COLORS[0]);
}

function drawNightHills(layer) {
  for (let x = 0; x < SKY_SIZE.width; x += 1) {
    const far = Math.round(63 + Math.sin(x / 15) * 3);
    const near = Math.round(70 + Math.sin(x / 11 + 2) * 2);
    layer.rect(x, far, 1, SKY_SIZE.height - far, '#2a2258');
    layer.rect(x, near, 1, SKY_SIZE.height - near, '#1a1540');
  }
}

function drawNightHouse(layer, x, y) {
  layer.rect(x, y, 7, 6, '#1a1540');
  for (let row = 0; row < 4; row += 1) layer.rect(x + 3 - row, y - 4 + row, 1 + row * 2, 1, '#120e30');
  layer.rect(x + 2, y + 2, 2, 2, '#fccb42');
}

// drawMore: draws what is new in the sky, see lasting/night.js.
function nightSkyAddress(drawMore = null) {
  const layer = new PixelLayer(SKY_SIZE.width, SKY_SIZE.height);
  drawNightSky(layer);
  drawStars(layer);
  drawMoon(layer);
  drawMore?.(layer);
  drawNightHills(layer);
  HOUSE_PLACES.forEach(([x, y]) => drawNightHouse(layer, x, y));
  return layer.canvas.toDataURL();
}
