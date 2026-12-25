// Everything the king can sit on. The first one is the default, the others can be picked behind the gear button.
const SEAT_FLOOR = 97; // where the seats stand inside the throne layer
const HIGHEST_THRONE_TOP = 12;
const THRONE_TOWERS = [0, 5, 6, 6, 9, 9, 9]; // what stands above the throne's back at each gold level

// ---- the default: three wide steps with a runner
const ROYAL_STEP_COUNT = 3;
const ROYAL_STEP_HEIGHT = 6;
const royalSteps = {
  id: 'royalSteps', title: 'Royal Steps', seat: SEAT_FLOOR - ROYAL_STEP_COUNT * ROYAL_STEP_HEIGHT + 1, shadow: 70,
  back(layer, base, look, level) {
    const { ramp, trim, gem, isBroken } = DAIS_LOOKS[level];
    const firstTop = base - ROYAL_STEP_COUNT * ROYAL_STEP_HEIGHT;
    const edge = trim || ramp[1];
    layer.outlined((part) => {
      for (let i = 0; i < ROYAL_STEP_COUNT; i += 1) {
        const top = firstTop + i * ROYAL_STEP_HEIGHT;
        const half = 26 + i * 4;
        part.rect(MID - half, top, half * 2, ROYAL_STEP_HEIGHT, ramp[3]);
        part.rect(MID - half, top, half * 2, 1, ramp[4]);
        part.rect(MID - half, top + ROYAL_STEP_HEIGHT - 1, half * 2, 1, edge);
        for (let x = 4; gem && x < half * 2 - 4; x += 8) part.rect(MID - half + x, top + 2, 2, 2, gem);
        drawRunner(part, top, 11 + i * 2, look);
      }
      if (isBroken) breakEdge(part, [[MID - 26, firstTop, 5, 2], [MID + 19, firstTop + 6, 5, 2], [MID - 28, firstTop + 14, 4, 2]]);
    });
  },
};

function drawRunner(part, top, half, look) {
  const goldEdge = accentOf(look)[3];
  part.rect(MID - half, top, half * 2, ROYAL_STEP_HEIGHT, look.cloth[2]);
  part.rect(MID - half, top, half * 2, 1, look.cloth[3]);
  part.rect(MID - half, top + ROYAL_STEP_HEIGHT - 1, half * 2, 1, look.cloth[1]);
  part.rect(MID - half, top, 1, ROYAL_STEP_HEIGHT, goldEdge);
  part.rect(MID + half - 1, top, 1, ROYAL_STEP_HEIGHT, goldEdge);
}

const SEATS = [
  royalSteps,
  grandStairs, roundSteps, sideStairs, terrace, column, lions, drapedStage, canopy, niche, sun,
  pulpit, bench, stand, lectern, balcony, tower, gate, crownBase, heap, rock,
  books, stump, cake, mushroom, ship, cloud, ice, carriage, pillows, flowerHill,
];
const seatById = (id) => SEATS.find((seat) => seat.id === id) || royalSteps;

// On a high seat the throne's back gets shorter, so it does not go through the ceiling.
function drawThroneOn(layer, seat, level) {
  const look = THRONE_LOOKS[level];
  const fullHeight = look.height;
  const freeHeight = seat.seat - HIGHEST_THRONE_TOP - THRONE_TOWERS[level];
  look.height = Math.min(fullHeight, freeHeight);
  drawThroneFor(layer, THRONE.x, seat.seat, level);
  look.height = fullHeight;
}

// behind and front go behind and before the king; kingY is where he sits.
function buildSeatLayers(seat, level) {
  const behind = new PixelLayer(96, VIEW.height);
  const front = new PixelLayer(96, VIEW.height);
  const look = seatMaterials[level];
  drawFloorShadow(behind, SEAT_FLOOR, seat.shadow);
  seat.back?.(behind, SEAT_FLOOR, look, level);
  const isThroneAway = seat.hasThrone !== false && HALL_PIECES.isAway('throne');
  if (isThroneAway) HALL_PIECES.instead.throne(behind, seat);
  else if (seat.hasThrone !== false) drawThroneOn(behind, seat, level);
  seat.front?.(front, SEAT_FLOOR, look, level);
  return { behind, front, kingY: seat.seat - 3 };
}
