// Light in the hall: it gets darker while somebody speaks, a beam falls on the speaker and one on the king.
const LIGHT_SPEED = 2.6; // how fast the light comes and goes, per second
const SHADE_COLOR = '24, 14, 46';
const BEAM_COLOR = '255, 232, 170';
const BEAM_STEPS = [{ share: 1, light: 0.35 }, { share: 0.76, light: 0.3 }, { share: 0.53, light: 0.35 }];
const BEAM_EXTRA_ROWS = 24; // above the ceiling, for a speaker who walks towards us out of the light
const SPEAKER_BEAM = { half: 17, lean: 14, foot: 3 };
const KING_BEAM = { half: 30, lean: -10, foot: 5 };
// How strong each part of the light is, from 0 to 1.
const LIGHT = { hallDark: 0.34, beam: 0.48, speaker: 0.48, king: 0.48, othersDim: 0.4 };
const NIGHT_STATES = ['news', 'summary', 'bedtime', 'night', 'morning'];

// The beam is a leaning column with stepped edges and a bright patch on the floor. The middle of its patch is at (x, y).
function buildBeam({ half, lean, foot }, floor, strength) {
  const middle = half + Math.abs(lean) * 2 + 6;
  const bottom = BEAM_EXTRA_ROWS + floor;
  const layer = new PixelLayer(middle * 2, bottom + foot + 1);
  const { context } = layer;
  BEAM_STEPS.forEach(({ share, light }) => {
    const reach = half * share;
    context.fillStyle = `rgba(${BEAM_COLOR}, ${strength * light * 0.75})`;
    for (let y = -BEAM_EXTRA_ROWS; y < floor; y += 1) {
      const down = y / floor;
      const width = Math.round(reach * (0.45 + down * 0.55));
      const center = Math.round(middle + (1 - down) * lean);
      context.fillRect(center - width, BEAM_EXTRA_ROWS + y, width * 2, 1);
    }
    for (let row = -foot; row <= foot; row += 1) {
      const width = Math.round((reach + 3) * Math.sqrt(1 - (row / (foot + 1)) ** 2));
      context.fillRect(middle - width, bottom + row, width * 2, 1);
    }
  });
  return { layer, x: middle, y: bottom };
}

// Copies a drawing with light on it: brighter colours inside the beam and, with a rim, a bright edge where the light
// comes from. The king has no rim, so his design stays exactly the same.
function shineOn(source, { x, half, strength, hasRim }) {
  const lit = new PixelLayer(source.width, source.height);
  const { context } = lit;
  lit.stamp(source);
  context.globalCompositeOperation = 'overlay';
  BEAM_STEPS.forEach(({ share, light }) => {
    const reach = Math.round(half * share);
    context.fillStyle = `rgba(${BEAM_COLOR}, ${strength * light * (hasRim ? 0.9 : 0.55)})`;
    context.fillRect(Math.round(x) - reach, 0, reach * 2, source.height);
  });
  context.globalCompositeOperation = 'destination-in';
  lit.stamp(source);
  context.globalCompositeOperation = 'source-over';
  if (!hasRim) return lit;
  context.globalAlpha = strength * 0.85;
  lit.stamp(rimOf(source, x, half));
  context.globalAlpha = 1;
  return lit;
}

function rimOf(source, x, half) {
  const rim = new PixelLayer(source.width, source.height);
  const { context } = rim;
  rim.stamp(source);
  context.globalCompositeOperation = 'destination-out';
  rim.stamp(source, -1, 1);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = '#fff0b8';
  const reach = Math.round(half * 0.8);
  context.fillRect(Math.round(x) - reach, 0, reach * 2, rim.height);
  return rim;
}

// Every drawing is lit and shaded once, then only its strength changes.
function remembered(make) {
  const known = new WeakMap();
  return (source, ...details) => {
    if (!known.has(source)) known.set(source, make(source, ...details));
    return known.get(source);
  };
}

const litLayer = remembered(shineOn);
const shadedLayer = remembered((source) => {
  const shade = new PixelLayer(source.width, source.height);
  shade.stamp(source);
  shade.context.globalCompositeOperation = 'source-in';
  shade.context.fillStyle = `rgb(${SHADE_COLOR})`;
  shade.context.fillRect(0, 0, source.width, source.height);
  return shade;
});

// The parts of a person or of the king: the light falls on the whole figure, then it is cut up again.
const litParts = remembered((parts, beam) => {
  const all = Object.entries(parts);
  const [, { width, height }] = all[0];
  const whole = new PixelLayer(width, height);
  all.forEach(([, part]) => whole.stamp(part));
  const lit = shineOn(whole, beam);
  return Object.fromEntries(all.map(([name, part]) => {
    const piece = new PixelLayer(width, height);
    piece.stamp(lit);
    piece.context.globalCompositeOperation = 'destination-in';
    piece.stamp(part);
    return [name, piece];
  }));
});
const shadedParts = remembered((parts) => Object.fromEntries(Object.entries(parts).map(([name, part]) => [name, shadedLayer(part)])));

const PERSON_BEAM = { x: SPRITE.footX, half: 20, strength: LIGHT.speaker, hasRim: true };
const KING_FIGURE_BEAM = { x: 12, half: KING_BEAM.half, strength: LIGHT.king, hasRim: false };
const SEAT_BEAM = { x: THRONE.x, half: KING_BEAM.half, strength: LIGHT.king, hasRim: false };

// Draws the whole hall with its light.
class HallLight {
  constructor(game) {
    this.game = game;
    this.strength = 0; // light on the speaker: 0 is off, 1 is fully on
    this.kingStrength = 1; // the king is lit all day
    this.speaker = null;
    this.kingBeam = buildBeam(KING_BEAM, Math.round(KING_PLACE.y) + CEILING_HEIGHT, LIGHT.king);
    this.speakerBeam = buildBeam(SPEAKER_BEAM, QUEUE_Y + CEILING_HEIGHT, LIGHT.beam);
  }

  update(delta) {
    const { state, queue } = this.game;
    const step = delta * LIGHT_SPEED;
    if (this.strength === 0) this.speaker = queue.first;
    const isTalk = state === 'asking' || state === 'reacting';
    const isOn = isTalk && this.speaker === queue.first;
    const isDay = !NIGHT_STATES.includes(state);
    this.strength = clamp(this.strength + (isOn ? step : -step), 0, 1);
    this.kingStrength = clamp(this.kingStrength + (isDay ? step : -step), 0, 1);
  }

  drawBeam(painter, beam, x, y, strength) {
    if (strength === 0) return;
    painter.faded(smooth(strength), () => painter.stamp(beam.layer, x - beam.x, y - beam.y));
  }

  drawPeople(painter, room) {
    const { game } = this;
    const { levels } = room;
    const dim = LIGHT.othersDim * smooth(this.strength);
    const still = (layer) => ({ draw: () => stampShaded(painter, layer, 0, 0, dim) });
    const standing = [...game.queue.visitors, { y: ROPE.frontY, ...still(room.frontRope) }];
    if (game.hasGuard) standing.push(game.guard);
    if (game.hen && game.lasting.isHenHere) standing.push(game.hen);
    standing.push(...game.lasting.residents, ...game.keepsakes.standing, ...kingdom.standing);
    const fromBackToFront = [...standing.sort((a, b) => a.y - b.y), ...game.queue.leaving]; // those who walk away are in front of everybody
    const lit = smooth(this.strength);
    fromBackToFront.forEach((thing) => thing.draw(painter, levels, thing === this.speaker ? { lit } : { dim }));
  }

  draw(painter, room) {
    const { game } = this;
    painter.stamp(game.ceiling, 0, -CEILING_HEIGHT);
    painter.stamp(room.hall);
    game.keepsakes.drawOnWall(painter);
    kingdom.tell('drawOnWall', painter);
    painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, `rgba(${SHADE_COLOR}, ${LIGHT.hallDark})`);
    this.drawBeam(painter, this.kingBeam, KING_PLACE.x, Math.round(KING_PLACE.y), this.kingStrength);
    if (this.speaker) this.drawBeam(painter, this.speakerBeam, this.speaker.x, this.speaker.y, this.strength);
    game.keepsakes.drawBehindPeople(painter);
    kingdom.tell('drawBehindPeople', painter);
    game.drawKingCorner(room, smooth(this.kingStrength));
    this.drawPeople(painter, room);
  }
}

// A drawing with some shade on it, from 0 to 1.
function stampShaded(painter, layer, x, y, dim) {
  painter.stamp(layer, x, y);
  if (dim > 0) painter.faded(dim, () => painter.stamp(shadedLayer(layer), x, y));
}
