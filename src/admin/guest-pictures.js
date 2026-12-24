// Small pictures of the guests, drawn by the game itself. Each one is drawn once and kept as an image.
const FLOOR = SPRITE.footY + 1; // the outline of the shoes is one row lower
const WIDE = 35; // squares; on a phone five of these would not fit side by side
const picturesKnown = new Map(); // id -> { address, width, height } in squares

export function drawGuest(look) {
  const parts = personSprite(look, STANDING, false, 1);
  const whole = new PixelLayer(SPRITE.width, SPRITE.height);
  [parts.legs, parts.body, parts.head].forEach((part) => whole.stamp(part));
  return whole;
}

function hasSomethingFrom(drawing, row) {
  const { right } = boundsOf(drawing, row);
  return right > 0;
}

// The part of a drawing that is not empty. It always reaches down to the floor, so everybody stands at the same height.
function trimmed(drawing) {
  const { left, right, top } = boundsOf(drawing);
  let bottom = SPRITE.height;
  while (bottom > FLOOR && !hasSomethingFrom(drawing, bottom - 1)) bottom -= 1;
  const width = right - left;
  const height = bottom - top;
  const picture = new PixelLayer(width, height);
  picture.stamp(drawing, -left, -top);
  return picture;
}

export function pictureOf({ id, look }) {
  if (!picturesKnown.has(id)) {
    const drawing = drawGuest(look);
    const { canvas, width, height } = trimmed(drawing);
    const address = canvas.toDataURL();
    picturesKnown.set(id, { address, width, height });
    forgetDrawings(look);
  }
  return picturesKnown.get(id);
}

// How big one square of a drawing is, the style sheet decides with --square. Everybody is drawn to the same scale.
export function guestImage(guest) {
  const { address, width, height } = pictureOf(guest);
  const image = new Image();
  image.src = address;
  image.alt = '';
  image.draggable = false;
  image.style.setProperty('--width', width);
  image.style.setProperty('--height', height);
  const frame = document.createElement('span');
  frame.className = width > WIDE ? 'picture is-wide' : 'picture';
  frame.append(image);
  return frame;
}
