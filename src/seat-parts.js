// Shared pieces for everything the king can sit on: materials for each gold level, ledges, panels, the coat of arms.
const MID = 46; // the middle of the king's place
const seatMaterials = [
  { body: DAIS_LOOKS[0].ramp, trim: DAIS_LOOKS[0].ramp, cloth: PALETTE.brown, isBroken: true },
  { body: PALETTE.wood, trim: PALETTE.wood, cloth: PALETTE.red },
  { body: PALETTE.warm, trim: PALETTE.warm, cloth: PALETTE.purple },
  { body: PALETTE.warm, trim: PALETTE.gold, cloth: PALETTE.purple },
  { body: PALETTE.wood, trim: PALETTE.gold, cloth: PALETTE.purple },
  { body: PALETTE.gold, trim: PALETTE.gold, cloth: PALETTE.purple, gem: PALETTE.red[3] },
  { body: PALETTE.gold, trim: PALETTE.gold, cloth: PALETTE.red, gem: PALETTE.blue[3] },
];

// Small ornaments are golden as soon as the throne is.
const accentOf = (look) => (look.cloth === PALETTE.purple ? PALETTE.gold : look.trim);

// A straight ledge with a light top edge and a dark lower edge.
function drawLedge(part, left, top, width, height, ramp) {
  part.rect(left, top, width, height, ramp[3]);
  part.rect(left, top, width, 1, ramp[4]);
  part.rect(left, top + height - 1, width, 1, ramp[1]);
}

function drawInset(part, left, top, width, height, look) {
  part.rect(left, top, width, height, look.body[1]);
  part.rect(left + 1, top + 1, width - 1, height - 1, look.body[3]);
  part.rect(left + 1, top + 1, width - 2, height - 2, look.body[2]);
  if (!look.gem) return;
  const middleX = left + Math.floor(width / 2) - 1;
  const middleY = top + Math.floor(height / 2) - 1;
  part.rect(middleX, middleY, 2, 2, look.gem);
}

function drawPanelRow(part, left, top, width, height, count, look) {
  const step = width / count;
  for (let i = 0; i < count; i += 1) {
    const from = Math.round(left + i * step) + 1;
    const to = Math.round(left + (i + 1) * step) - 1;
    drawInset(part, from, top, to - from, height, look);
  }
}

// Only a few stones are marked, so a big wall stays calm.
function markStones(part, left, top, width, height, look) {
  for (let y = 0; y < height; y += 5) {
    const shift = (y / 5) % 2 === 0 ? 0 : 5;
    for (let x = shift; x < width; x += 10) {
      const random = noiseAt(x, y, 3);
      if (random < 0.45) continue;
      const stoneWidth = Math.min(8, width - x - 1);
      if (stoneWidth < 3) continue;
      part.rect(left + x, top + y + 3, stoneWidth, 1, look.body[1]);
      part.rect(left + x + stoneWidth - 1, top + y + 1, 1, 3, look.body[1]);
    }
  }
}

function breakEdge(part, places) {
  places.forEach(([x, y, width, height]) => part.context.clearRect(x, y, width, height));
}

const CREST_ROWS = ['ttttttttttt', 'tcccccccccT', 'tcycyyycycT', 'tcyyyyyyycT', 'tcyyycyyycT', 'tcyyyyyyycT', 'tcccccccccT', '.tcccccccT.', '..tcccccT..', '...tcccT...', '....tTT....'];
function drawCrest(part, left, top, look) {
  const accent = accentOf(look);
  const colors = { t: accent[4], T: accent[2], c: look.cloth[2], y: accent[3] };
  part.map(CREST_ROWS, colors, left, top);
}

function drawFloorShadow(layer, base, width = 78) {
  const left = MID - width / 2;
  layer.rect(left, base, width, 2, 'rgba(52, 28, 72, 0.3)');
  layer.rect(left + 4, base + 2, width - 8, 1, 'rgba(52, 28, 72, 0.3)');
}
