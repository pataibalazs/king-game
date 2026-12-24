// The people and animals of the cast move like everybody else: feet, body and head are cut apart (see motion.js), so
// they can sink, hop and nod. The drawings themselves stay as they are in cast/kit.js.
const ANIMAL_FEET = 44; // from this row on an animal's drawing stays on the floor when the body sinks
const LOWER_FEET = { 'papa-waddle': 47 }; // his chicks are very small
const THINGS_ON_FLOOR = 46; // the same for a stick, a goose or a twin next to a person
const LAST_ROW = SPRITE.footY - 1;

// The kit asks how much lower a body or a head is drawn. Here the parts move, so the drawing stays upright.
const bodyDropOf = () => 0;
const headDropOf = () => 0;

function blankSprite(draw) {
  const layer = new PixelLayer(SPRITE.width, SPRITE.height);
  draw?.(layer);
  return layer;
}

// Only the rows of a drawing between two of them.
function rowsOf({ canvas }, from, to = SPRITE.height) {
  const { width } = SPRITE;
  return blankSprite((layer) => layer.context.drawImage(canvas, 0, from, width, to - from, 0, from, width, to - from));
}

// An animal nods with everything above its feet.
function animalPieces({ id }, finished) {
  return [[finished, 'head'], [rowsOf(finished, LOWER_FEET[id] ?? ANIMAL_FEET), 'legs'], [blankSprite(), 'body']];
}

// The same places as in drawCastPerson(), from back to front.
function personPieces(look, pose, flipped) {
  const colors = castColors(look, pose);
  const isChild = look.build === 'child';
  const isOld = look.build === 'old';
  const isRound = look.build === 'round';
  const side = flipped ? -1 : 1;
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24 + (isChild ? 5 : 0);
  const headFlipped = pose.headTurned ? !flipped : flipped;
  const drawItem = pose.itemHidden ? null : ITEMS[look.item];
  let legRows = look.skirt ? SKIRT_ROWS[pose.legs] : TROUSER_ROWS[pose.legs];
  if (isChild) legRows = pickRows(legRows, [0, -3, -2, -1]);
  if (isRound) legRows = legRows.map(widenRow);
  const legTop = SPRITE.footY - legRows.length;
  const drawLegs = (layer) => {
    layer.map(legRows, colors, isRound ? left - 1 : left, legTop, flipped);
    const apronEnd = top + 12 + (isChild ? 5 : 9);
    if (look.apron) gridBrush(layer, left, legTop, flipped)(4, 0, isRound ? 6 : 5, apronEnd - legTop, OUTLINE); // only its place counts
  };
  return [
    ...carried((layer) => look.back?.(gridBrush(layer, left, top, flipped), pose)),
    [blankSprite(drawLegs), 'legs'],
    ...carried((layer) => look.front?.(gridBrush(layer, left, top, flipped), pose)),
    [blankSprite((layer) => drawCastHead(layer, look, pose, colors, left + (isOld ? 2 * side : 0), top + (isOld ? 2 : 0), headFlipped)), 'head'],
    ...carried((layer) => drawItem?.(layer, flipped ? left : left + 12, top + (isChild ? 13 : 15), side)),
  ];
}

// What somebody has moves with the body, but whatever stands on the floor stays there.
function carried(draw) {
  const thing = blankSprite(draw);
  const isOnFloor = thing.context.getImageData(0, LAST_ROW - 1, SPRITE.width, 1).data.some((value) => value > 0);
  if (!isOnFloor) return [[thing, 'body']];
  return [[rowsOf(thing, 0, THINGS_ON_FLOOR), 'body'], [rowsOf(thing, THINGS_ON_FLOOR), 'legs']];
}

// Takes everything away from a layer that lies behind another one.
function cutOut(layer, { canvas }) {
  const { context } = layer;
  context.save();
  context.globalCompositeOperation = 'destination-out';
  context.drawImage(canvas, 0, 0);
  context.restore();
}

function outlinedBack(look, pose, flipped) {
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24 + (look.build === 'child' ? 5 : 0);
  return blankSprite((sprite) => sprite.outlined((layer) => look.back(gridBrush(layer, left, top, flipped), pose)));
}

// Everybody in a group is cut apart alone. The heads of a group are drawn last (see stampPerson), so whatever is behind
// the legs or the body of somebody in front has to go. What is behind a head stays: it is seen when the head sinks.
function groupParts({ members }, pose, flipped, breadLevel) {
  const group = { legs: blankSprite(), body: blankSprite(), head: blankSprite() };
  members.forEach(({ look, x, y }) => {
    const person = drawCharacter(look, pose, flipped, breadLevel);
    const own = splitDrawing(person, personPieces(look, pose, flipped), 'body');
    const inPlace = (layer) => blankSprite((place) => place.stamp(layer, flipped ? -x : x, y));
    const moved = { legs: inPlace(own.legs), body: inPlace(own.body), head: inPlace(own.head) };
    if (look.back) group.body.stamp(inPlace(outlinedBack(look, pose, flipped))); // also what the own head hides of it
    cutOut(group.body, moved.legs);
    cutOut(group.head, moved.legs);
    cutOut(group.head, moved.body);
    Object.entries(moved).forEach(([part, layer]) => group[part].stamp(layer));
  });
  return group;
}

function partsOf(look, pose, flipped, breadLevel, finished) {
  if (look.members) return groupParts(look, pose, flipped, breadLevel);
  const pieces = look.animal ? animalPieces(look, finished) : personPieces(look, pose, flipped);
  return splitDrawing(finished, pieces, 'body');
}

const castPartsKnown = new WeakMap();
function castParts(look, pose, flipped, breadLevel) {
  const finished = castSprite(look, pose, flipped, breadLevel);
  if (!castPartsKnown.has(finished)) castPartsKnown.set(finished, partsOf(look, pose, flipped, breadLevel, finished));
  return castPartsKnown.get(finished);
}

// Whoever has left takes the drawings along: those of all the guests together would fill the memory of a phone.
function forgetDrawings({ id }) {
  if (!id) return;
  const start = `[${JSON.stringify(id)},`;
  [...castSprites.keys()].filter((key) => key.startsWith(start)).forEach((key) => castSprites.delete(key));
}

// ---- how much room somebody takes, in squares from the middle: { front, back, height, shadow: { x, radius } }.
// The front is where the face is.
const PERSON_SHADOW = { x: 0, radius: 7 };
const figuresKnown = new WeakMap();

function figureOf(look) {
  if (!figuresKnown.has(look)) figuresKnown.set(look, measureFigure(look));
  return figuresKnown.get(look);
}

function measureFigure(look) {
  const whole = blankSprite((layer) => Object.values(personSprite(look, STANDING, false, 1)).forEach((part) => layer.stamp(part)));
  const { left, right, top } = boundsOf(whole);
  const feet = boundsOf(whole, LAST_ROW - 2);
  const isWide = (look.animal || look.back || look.members) && feet.right > feet.left; // the bee has no feet on the floor
  const shadow = isWide ? { x: (feet.left + feet.right) / 2 - SPRITE.footX, radius: Math.max(7, (feet.right - feet.left) / 2 + 1) } : PERSON_SHADOW;
  return { front: right - SPRITE.footX, back: SPRITE.footX - left, height: SPRITE.footY - top, shadow };
}

// The edges of what is drawn from a row on; right is the first empty column behind it.
function boundsOf(layer, firstRow = 0) {
  const { width, height } = layer;
  const { data } = layer.context.getImageData(0, 0, width, height);
  const bounds = { left: width, right: 0, top: height };
  for (let i = firstRow * width; i < width * height; i += 1) {
    if (data[i * 4 + 3] === 0) continue;
    const x = i % width;
    bounds.left = Math.min(bounds.left, x);
    bounds.right = Math.max(bounds.right, x + 1);
    bounds.top = Math.min(bounds.top, Math.floor(i / width));
  }
  return bounds;
}

// ---- two guests never keep quite still: the bee hovers, and the fish swims from side to side in its bowl
const BEE = { id: 'bumbles', height: 1.3, speed: 4.4 };
const FISH = { id: 'goldie-the-wish-fish', turnEvery: 0.8 }; // seconds

const restingLegs = ({ id }, time) => (id === FISH.id ? STEP_DRAWINGS[Math.floor(time / FISH.turnEvery) % STEP_DRAWINGS.length] : 'stand');
const hoverOf = ({ id }, time) => (id === BEE.id ? BEE.height * (0.5 + 0.5 * Math.sin(time * BEE.speed)) : 0);
