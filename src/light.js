// Light in the hall: it gets darker while somebody speaks, a beam falls on the speaker and one on the king.
const LIGHT_SPEED = 2.6; // how fast the light comes and goes, per second
const SHADE_COLOR = '24, 14, 46';
const BEAM_COLOR = '255, 232, 170';
const BEAM_STEPS = [{ share: 1, light: 0.35 }, { share: 0.76, light: 0.3 }, { share: 0.53, light: 0.35 }];
const SPEAKER_BEAM = { half: 17, lean: 14, foot: 3 };
const KING_BEAM = { half: 30, lean: -10, foot: 5 };
// How strong each part of the light is, from 0 to 1; othersBack is in squares of the room.
const LIGHT = { hallDark: 0.18, beam: 0.48, speaker: 0.48, king: 0.48, othersDim: 0.27, othersBack: 11 };
const NIGHT_STATES = ['summary', 'night', 'morning'];

// Draws the whole hall with its light.
class HallLight {
  constructor(game) {
    this.game = game;
    this.strength = 0; // light on the speaker: 0 is off, 1 is fully on
    this.kingStrength = 1; // the king is lit all day
    this.speaker = null;
    this.beam = new PixelLayer(VIEW.width, VIEW.height + CEILING_HEIGHT);
    this.speakerLayer = new PixelLayer(VIEW.width, VIEW.height);
    this.litSpeaker = new PixelLayer(VIEW.width, VIEW.height);
    this.litKing = new PixelLayer(game.kingCorner.width, game.kingCorner.height);
    this.rim = new PixelLayer(VIEW.width, VIEW.height);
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

  // The beam is a leaning column with stepped edges and a bright patch on the floor.
  drawBeam({ half, lean, foot }, x, floor, strength) {
    if (strength === 0) return;
    const { context } = this.beam;
    BEAM_STEPS.forEach(({ share, light }) => {
      const reach = half * share;
      context.fillStyle = `rgba(${BEAM_COLOR}, ${strength * light * 0.75})`;
      for (let y = 0; y < floor; y += 1) {
        const down = y / floor;
        const width = Math.round(reach * (0.45 + down * 0.55));
        const center = Math.round(x + (1 - down) * lean);
        context.fillRect(center - width, y, width * 2, 1);
      }
      for (let row = -foot; row <= foot; row += 1) {
        const width = Math.round((reach + 3) * Math.sqrt(1 - (row / (foot + 1)) ** 2));
        context.fillRect(Math.round(x) - width, floor + row, width * 2, 1);
      }
    });
  }

  shade(context, width, height, share) {
    context.fillStyle = `rgba(${SHADE_COLOR}, ${share})`;
    context.fillRect(0, 0, width, height);
  }

  // Copies a drawing with light on it: brighter colours inside the beam and, with a rim, a bright edge where the light
  // comes from. The king has no rim, so his design stays exactly the same.
  shineOn(source, target, { x, half, strength, hasRim }) {
    const { context } = target;
    target.clear();
    target.stamp(source);
    if (strength === 0) return;
    context.globalCompositeOperation = 'overlay';
    BEAM_STEPS.forEach(({ share, light }) => {
      const reach = Math.round(half * share);
      context.fillStyle = `rgba(${BEAM_COLOR}, ${strength * light * (hasRim ? 0.9 : 0.55)})`;
      context.fillRect(Math.round(x) - reach, 0, reach * 2, target.height);
    });
    context.globalCompositeOperation = 'destination-in';
    target.stamp(source);
    context.globalCompositeOperation = 'source-over';
    if (!hasRim) return;
    this.drawRim(source, x, half);
    context.globalAlpha = strength * 0.85;
    target.stamp(this.rim);
    context.globalAlpha = 1;
  }

  drawRim(source, x, half) {
    const { context } = this.rim;
    this.rim.clear();
    this.rim.stamp(source);
    context.globalCompositeOperation = 'destination-out';
    this.rim.stamp(source, -1, 1);
    context.globalCompositeOperation = 'source-in';
    context.fillStyle = '#fff0b8';
    const reach = Math.round(half * 0.8);
    context.fillRect(Math.round(x) - reach, 0, reach * 2, this.rim.height);
    context.globalCompositeOperation = 'source-over';
  }

  drawPeople() {
    const { game } = this;
    const frontRope = { y: ROPE.frontY, draw: (layer) => layer.stamp(game.frontRope) };
    const treasure = { y: TREASURE_Y, draw: (layer) => layer.stamp(game.treasure) };
    const others = game.queue.everyone().filter((visitor) => visitor !== this.speaker);
    const standing = [...others, frontRope, treasure];
    if (game.hasGuard) standing.push(game.guard);
    const fromBackToFront = standing.sort((a, b) => a.y - b.y);
    const shift = Math.round(LIGHT.othersBack * this.strength);
    game.people.clear();
    fromBackToFront.forEach((thing) => {
      const isWaiting = game.queue.visitors.includes(thing);
      if (!isWaiting) {
        thing.draw(game.people, game.levels);
        return;
      }
      const place = { x: thing.x, y: thing.y };
      thing.x += shift;
      thing.y -= Math.round(shift / 2);
      thing.draw(game.people, game.levels);
      Object.assign(thing, place);
    });
    const { context, width, height } = game.people;
    context.globalCompositeOperation = 'source-atop';
    this.shade(context, width, height, LIGHT.othersDim * this.strength);
    context.globalCompositeOperation = 'source-over';
    this.speakerLayer.clear();
    this.speaker.draw(this.speakerLayer, game.levels);
    const strength = LIGHT.speaker * this.strength;
    this.shineOn(this.speakerLayer, this.litSpeaker, { x: this.speaker.x, half: 20, strength, hasRim: true });
  }

  drawKing() {
    const { game } = this;
    const strength = LIGHT.king * this.kingStrength;
    game.drawKingCorner();
    this.shineOn(game.kingCorner, this.litKing, { x: THRONE.x, half: KING_BEAM.half, strength, hasRim: false });
    game.kingCorner.clear();
    game.kingCorner.stamp(this.litKing);
  }

  draw() {
    const { game } = this;
    const { output } = game;
    const { width, height } = output.canvas;
    const speakerBeam = LIGHT.beam * this.strength;
    const kingBeam = LIGHT.king * this.kingStrength;
    this.drawKing();
    this.drawPeople();
    this.beam.clear();
    this.drawBeam(KING_BEAM, KING_PLACE.x, KING_PLACE.y + CEILING_HEIGHT, kingBeam);
    this.drawBeam(SPEAKER_BEAM, this.speaker.x, this.speaker.y + CEILING_HEIGHT, speakerBeam);
    game.place(game.ceiling, 0, 0, ROOM_SCALE);
    game.place(game.backdrop, 0, CEILING_HEIGHT, ROOM_SCALE);
    this.shade(output, width, height, LIGHT.hallDark);
    game.place(this.beam, 0, 0, ROOM_SCALE);
    game.placeKingCorner();
    game.place(game.people, 0, CEILING_HEIGHT, ROOM_SCALE);
    game.place(this.litSpeaker, 0, CEILING_HEIGHT, ROOM_SCALE);
    output.fillStyle = `rgba(${NIGHT_COLOR}, ${game.darkness})`;
    output.fillRect(0, 0, width, height);
  }
}
