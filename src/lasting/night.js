// What can only be seen in the dark: the lantern of the night watch, the light in the pumpkin and the king's own star.
const LANTERN_ROAD = { evening: 186, night: 95, speed: 5, y: 67 };
const WATCHMAN = '#1a1540';
const ROYAL_STAR_ROWS = [
  '.....w.....',
  '...........',
  '....www....',
  '...wYYww...',
  '..wYwwwww..',
  'w.wwwwwww.w',
  '..wwwwwww..',
  '...wwwww...',
  '....www....',
  '...........',
  '.....w.....',
];
const ROYAL_STAR_COLORS = { w: '#fff1c4', Y: '#ffffff' };

function drawPumpkinLight(painter) {
  const { x, y } = PUMPKIN_WINDOW;
  painter.rect(x - 1, y - 1, 3, 3, LAMP.glow);
  painter.rect(x, y, 1, 1, LAMP.color);
}

// Round and shiny, like the belly it is named after.
function drawWindowStar(painter) {
  painter.rect(76, 30, 6, 5, LAMP.glow);
  painter.rect(77, 29, 4, 7, LAMP.glow);
  painter.rect(77, 31, 4, 3, ROYAL_STAR_COLORS.w);
  painter.rect(78, 30, 2, 5, ROYAL_STAR_COLORS.w);
  painter.rect(78, 31, 1, 1, ROYAL_STAR_COLORS.Y);
}

// Humphrey walks through the meadow in front of the houses, with small steps.
function drawWatchman(painter, x) {
  const { y } = LANTERN_ROAD;
  painter.rect(x, y - 5, 2, 2, WATCHMAN);
  painter.rect(x, y - 3, 3, 4, WATCHMAN);
  painter.rect(x - 6, y - 4, 7, 5, LAMP.glow);
  painter.rect(x - 5, y - 5, 5, 7, LAMP.glow);
  painter.rect(x - 4, y - 3, 3, 3, LAMP.glow);
  painter.rect(x - 3, y - 2, 1, 1, LAMP.color);
}

// ---- the big night sky behind the results of a day
function drawStarOfTheKing(layer) {
  layer.map(ROYAL_STAR_ROWS, ROYAL_STAR_COLORS, 7, 8);
}

// Celeste brought a piece of the moon home, so there is a round hole at its edge.
const MOON_BITE = { x: 126, y: 8, radius: 4 };

function biteMoon(layer) {
  const { x: biteX, y: biteY, radius } = MOON_BITE;
  for (let y = biteY - radius; y <= biteY + radius; y += 1) {
    for (let x = biteX - radius; x <= biteX + radius; x += 1) {
      const distance = Math.hypot(x - biteX, y - biteY);
      if (distance > radius) continue;
      const color = toneAt(SKY_COLORS, y / 78, x, y);
      layer.dot(x, y, color);
    }
  }
}

function decorateNightSky(layer, things) {
  if (things.star >= 1) drawStarOfTheKing(layer);
  if (things.star >= 3) biteMoon(layer);
}
