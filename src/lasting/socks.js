// The third gift of Granny Purl: one pair of socks for the guard. There is only one size, and it is very big.
const SOCK_COLORS = { X: PALETTE.red[3], x: PALETTE.red[2], Y: PALETTE.gold[3], y: PALETTE.gold[2] };

// The lower rows of the legs get stripes and are a bit wider than the shoes.
function putOnSocks(legRows) {
  return legRows.map((row, i) => {
    if (i < 1) return row;
    const isGold = i % 2 === 0;
    const light = isGold ? 'Y' : 'X';
    const dark = isGold ? 'y' : 'x';
    const lightLegs = row.replace(/[PK]/g, light);
    return lightLegs.replace(/[pk]/g, dark);
  });
}
