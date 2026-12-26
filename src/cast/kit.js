// The kit for new characters. They are drawn with the game's own people, squares and colours.
// Everything is drawn facing RIGHT; the kit mirrors it when somebody faces the king on the left.
const CAST = []; // every character: { id, name, group, rank, look, quest }

const SKIN_TONES = {
  light: PALETTE.skin,
  tan: ['#74342f', '#a65a3c', '#cf8650', '#e9ae74', '#f7cf9e'],
  brown: ['#4a2028', '#74402f', '#99603c', '#b97f4e', '#d6a26e'],
  dark: ['#2e151f', '#4f2a28', '#6d4030', '#8b573c', '#a97450'],
  green: ['#2c4a2a', '#4b7a3a', '#6fa548', '#97c95f', '#c3e68a'], // only for creatures
  pale: ['#7f7ba6', '#a9a5c4', '#cfcadd', '#ebe7f0', '#ffffff'], // only for ghosts and the like
};
const EXTRA_COLORS = {
  grey: ['#3d3a4c', '#5f5b70', '#8a8698', '#b5b1be', '#dcd9e0'], // hair and beards of old people
  pink: ['#6d2147', '#a83a68', '#dd6a92', '#f59bb4', '#ffd0da'],
  teal: ['#0f3440', '#1b5964', '#2c8b8c', '#58bbae', '#a3e3cd'],
};
Object.assign(PALETTE, EXTRA_COLORS);

// ---- hair styles. The brush uses the 12 squares wide grid of the head: rows 0-9, face on the right side.
const HAIR_STYLES = {
  long(brush, hair) { brush(0, 3, 3, 10, hair[2]); brush(0, 3, 2, 9, hair[3]); brush(10, 2, 2, 9, hair[2]); },
  bun(brush, hair) { brush(-2, 0, 4, 4, hair[2]); brush(-2, 0, 3, 3, hair[3]); },
  topBun(brush, hair) { brush(4, -3, 4, 3, hair[3]); brush(7, -3, 1, 3, hair[2]); },
  braids(brush, hair) { [0, 10].forEach((x) => { brush(x, 5, 2, 8, hair[3]); brush(x, 7, 2, 1, hair[1]); brush(x, 10, 2, 1, hair[1]); }); },
  ponytail(brush, hair) { brush(-2, 2, 3, 2, hair[3]); brush(-3, 4, 3, 6, hair[2]); brush(-3, 4, 2, 5, hair[3]); },
  curly(brush, hair) { [[-1, 1], [2, -2], [6, -2], [9, 0], [-1, 5]].forEach(([x, y]) => { brush(x, y, 4, 4, hair[2]); brush(x, y, 3, 3, hair[3]); }); },
  bald(brush, hair, skin) { brush(1, 1, 10, 4, skin[3]); brush(3, 0, 6, 1, skin[3]); brush(9, 1, 2, 4, skin[2]); brush(3, 1, 3, 1, skin[4]); brush(1, 5, 1, 3, hair[2]); },
  spiky(brush, hair) { [[1, -2], [4, -3], [7, -2], [10, -1]].forEach(([x, y]) => brush(x, y, 2, 3 - (y === -3 ? 0 : 1), hair[3])); },
};

const pickRows = (rows, indexes) => indexes.map((index) => (index < 0 ? rows[rows.length + index] : rows[index]));
const widenRow = (row) => `${row.slice(0, 6)}${row[5]}${row[6]}${row.slice(6)}`;

// Whoever holds something up has no second arm hanging down: look.raised is 'left' or 'right', and look.front draws the arm.
const ARM_ROWS = [3, 4, 5, 6]; // of TORSO_ROWS
function withoutArm(rows, side) {
  return rows.map((row, index) => {
    if (!ARM_ROWS.includes(index)) return row;
    return side === 'left' ? `..${row.slice(2)}` : `${row.slice(0, 10)}..`;
  });
}

// look.build: adult (default) | child | round | old
function castColors(look, pose) {
  const colors = personColors(look, pose);
  const skin = SKIN_TONES[look.skin || 'light'];
  return { ...colors, S: skin[3], s: skin[2], m: pose.mouthOpen ? '#7a1f2e' : skin[1] };
}
function drawCastPerson(look, pose, flipped) {
  const sprite = new PixelLayer(SPRITE.width, SPRITE.height);
  const colors = castColors(look, pose);
  const isChild = look.build === 'child';
  const isRound = look.build === 'round';
  const isOld = look.build === 'old';
  const side = flipped ? -1 : 1;
  const drop = isChild ? 5 : 0;
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24 + drop + bodyDropOf(pose);
  const headLeft = left + (isOld ? 2 * side : 0);
  const headTop = SPRITE.footY - 24 + drop + headDropOf(pose) + (isOld ? 2 : 0);
  const headFlipped = pose.headTurned ? !flipped : flipped;
  if (look.back) sprite.outlined((layer) => look.back(gridBrush(layer, left, top, flipped), pose));
  sprite.outlined((layer) => {
    const legRows = look.skirt ? SKIRT_ROWS[pose.legs] : TROUSER_ROWS[pose.legs];
    let torso = look.skirt ? TORSO_ROWS.slice(0, 7) : TORSO_ROWS;
    let legs = legRows;
    if (look.raised) torso = withoutArm(torso, look.raised);
    if (isChild) {
      torso = pickRows(TORSO_ROWS, [0, 1, 3, 5, 6]);
      legs = pickRows(legRows, [0, -3, -2, -1]);
    }
    if (isRound) {
      torso = torso.map(widenRow);
      legs = legs.map(widenRow);
    }
    const bodyLeft = isRound ? left - 1 : left;
    layer.map(legs, colors, bodyLeft, SPRITE.footY - legs.length, flipped);
    layer.map(torso, colors, bodyLeft, top + 10, flipped);
    const brush = gridBrush(layer, left, top, flipped);
    if (look.apron) {
      const long = isChild ? 5 : 9;
      const cloth = PALETTE[look.apronColor || 'white'];
      brush(4, 12, isRound ? 6 : 5, long, cloth[2]);
      brush(4, 12, 2, long, cloth[4]);
    }
    if (look.front) look.front(brush, pose);
    drawCastHead(layer, look, pose, colors, headLeft, headTop, headFlipped);
    const drawItem = pose.itemHidden ? null : ITEMS[look.item];
    if (!drawItem) return;
    const handX = flipped ? left : left + 12;
    drawItem(layer, handX, top + (isChild ? 13 : 15), side);
  });
  return sprite;
}
function drawCastHead(layer, look, pose, colors, left, top, flipped) {
  const brush = gridBrush(layer, left, top, flipped);
  const skin = SKIN_TONES[look.skin || 'light'];
  const hair = PALETTE[look.hair || 'brown'];
  const headColors = look.style === 'bald' ? { ...colors, H: null, h: null } : colors;
  drawHead(layer, { ...look, hat: null }, pose, headColors, left, top, flipped);
  const drawHair = HAIR_STYLES[look.style];
  if (drawHair) drawHair(brush, hair, skin);
  if (look.face) look.face(brush, pose); // glasses, moustache, eye patch, freckles
  const drawHat = HATS[look.hat];
  if (drawHat) drawHat(brush, look);
}

// Animals and creatures draw themselves: draw(layer, pose), facing right, standing on y = 49, middle at x = 24.
function drawCastAnimal(look, pose, flipped) {
  const sprite = new PixelLayer(SPRITE.width, SPRITE.height);
  if (look.isWithoutOutline) look.animal(sprite, pose); // drawn in another style than all the others
  else sprite.outlined((layer) => look.animal(layer, pose));
  if (!flipped) return sprite;
  const mirrored = new PixelLayer(SPRITE.width, SPRITE.height);
  mirrored.context.translate(SPRITE.width, 0);
  mirrored.context.scale(-1, 1);
  mirrored.context.drawImage(sprite.canvas, 0, 0);
  return mirrored;
}

// A hungry kingdom has pale people, a well-fed one has healthy faces. Level 1 is the skin as it was drawn.
function colorSkinForBread(sprite, look, breadLevel) {
  const tone = look.skin || 'light';
  const skin = SKIN_TONES[tone];
  const isLight = tone === 'light';
  if (breadLevel === 1) return;
  if (breadLevel > 1 && !isLight) return;
  const paleSkin = isLight ? PALE_SKIN : mixRamp(skin, PALE_SKIN[2], 0.3);
  const newSkin = breadLevel === 0 ? paleSkin : HEALTHY_SKIN;
  const swaps = skin.map((color, i) => [color, newSkin[i]]);
  swapColors(sprite, swaps);
}

// Several people who come as one guest: look.members is [{ look, x, y }] from back to front, x and y in squares from
// the middle of the group. Everybody has an own outline, so they stay apart.
function drawCastGroup(look, pose, flipped, breadLevel) {
  const sprite = new PixelLayer(SPRITE.width, SPRITE.height);
  look.members.forEach((member) => {
    const person = drawCastPerson(member.look, pose, flipped);
    colorSkinForBread(person, member.look, breadLevel);
    sprite.stamp(person, flipped ? -member.x : member.x, member.y);
  });
  return sprite;
}

function drawCharacter(look, pose, flipped, breadLevel) {
  if (look.members) return drawCastGroup(look, pose, flipped, breadLevel);
  if (look.animal) return drawCastAnimal(look, pose, flipped);
  const sprite = drawCastPerson(look, pose, flipped);
  colorSkinForBread(sprite, look, breadLevel);
  return sprite;
}

// Each character and pose is drawn once and then reused.
const castSprites = new Map();
function castSprite(look, pose, flipped, breadLevel) {
  const key = JSON.stringify([look.id, pose, flipped, breadLevel]);
  if (!castSprites.has(key)) castSprites.set(key, drawCharacter(look, pose, flipped, breadLevel));
  return castSprites.get(key);
}

const idOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function addCharacter(group, { name, id = idOf(name), rank, look, quest }) {
  CAST.push({ id, name, group, rank, look: { ...look, id }, quest });
}
