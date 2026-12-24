// What can be seen of the mood of the people in the view outside. mood: 'calm' | 'grumbling' | 'unrest', time in seconds.
// brightness is 0 by day; at night this is called once more with the light of the lamps, for everything that shines.
const UNREST_SIGNS = { grumbling: [76, 128], unrest: [70, 78, 122, 130] }; // x
const UNREST_TORCHES = [74, 82, 118, 126]; // x
const UNREST_BARRICADE = { x: 96, width: 14 };

function drawUnrestSign(painter, x) {
  const ground = farHillTop(x) + 4;
  painter.rect(x, ground - 5, 1, 5, FAR.wood[2]);
  painter.rect(x - 2, ground - 9, 5, 4, FAR.wall[4]);
  painter.rect(x - 1, ground - 7, 3, 1, FAR.red[1]);
}

function drawUnrestTorch(painter, x, time, brightness) {
  const ground = farHillTop(x) + 4;
  const flicker = Math.floor(time * 5 + x) % 2;
  if (brightness === 0) painter.rect(x, ground - 5, 1, 5, FAR.wood[1]);
  else painter.rect(x - 2, ground - 10, 5, 5, LAMP.glow);
  painter.rect(x, ground - 7 - flicker, 1, 2 + flicker, PALETTE.gold[4]);
}

function drawUnrestBarricade(painter) {
  const { x, width } = UNREST_BARRICADE;
  const ground = farHillTop(x) + 5;
  painter.rect(x, ground - 3, width, 1, FAR.wood[3]);
  painter.rect(x + 1, ground - 1, width - 2, 1, FAR.wood[2]);
  [x + 2, x + 7, x + 11].forEach((post) => painter.rect(post, ground - 5, 1, 5, FAR.wood[1]));
}

function drawUnrest(painter, mood, time, brightness) {
  if (mood === 'calm') return;
  const isNight = brightness > 0;
  if (!isNight) UNREST_SIGNS[mood].forEach((x) => drawUnrestSign(painter, x));
  if (mood !== 'unrest') return;
  if (!isNight) drawUnrestBarricade(painter);
  UNREST_TORCHES.forEach((x) => drawUnrestTorch(painter, x, time, brightness));
}
