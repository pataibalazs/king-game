// The looks of the four guests who came after the evening of December 26, 2026: the climber with his bar, the man with the beetles,
// the owner of two networks, and Don Banana, who is a banana. The same grid as in mission-looks.js: x 0-11 is the body, y 0 the
// top of the head, y 24 the floor, everybody looks to the right.
{
  const P = PALETTE;
  const T = SKIN_TONES;
  const { dots, paint, headOf, figure, chest, shortHair } = LOOK_TOOLS;
  const person = ({ skin = T.light, hair = P.brown, cloth, legsOf = P.dirt, arms, clothes, onHead, extra, behind, chin = 6, hairOf = shortHair }) => figure((brush, pose, legs) => {
    behind?.(brush, skin);
    legs(legsOf);
    chest(brush, cloth, skin, arms);
    clothes?.(brush, skin);
    headOf(brush, pose, { skin, chin });
    hairOf(brush, hair);
    onHead?.(brush, pose, skin);
    extra?.(brush, skin);
  });

  // ---- Adam Wondra: a piece of his wall stands beside him
  const HOLDS = [P.red[3], P.green[3], P.gold[3], P.blue[3], P.pink[3], P.orange[3]];
  const PLACES_OF_HOLDS = [[18, -5, 0], [23, -2, 1], [19, 3, 2], [24, 7, 3], [18, 12, 4], [23, 16, 5], [19, 20, 0]];
  const tankTop = (ramp) => (brush, skin) => { brush(1, 10, 2, 4, skin[3]); brush(8, 10, 3, 4, skin[2]); brush(5, 10, 2, 2, skin[3]); brush(3, 10, 1, 8, ramp[4]); brush(8, 12, 1, 6, ramp[2]); };
  const climbingShoes = (brush, ramp) => { brush(2, 22, 4, 2, ramp[3]); brush(7, 22, 4, 2, ramp[2]); };
  const chalkBag = (brush, ramp) => { brush(0, 17, 4, 4, ramp[3]); brush(0, 17, 4, 1, P.white[4]); brush(3, 18, 1, 3, ramp[1]); };
  const wall = (brush) => {
    brush(16, -8, 12, 32, P.plaster[3]);
    brush(16, -8, 2, 32, P.plaster[4]);
    brush(26, -8, 2, 32, P.plaster[2]);
    PLACES_OF_HOLDS.forEach(([x, y, color]) => brush(x, y, 3, 2, HOLDS[color]));
  };
  TODAYS_LOOKS['adam-wondra'] = person({ skin: T.tan, hair: P.black, cloth: P.gold, legsOf: P.black, clothes: tankTop(P.gold), arms: { sleeve: T.tan }, extra: (brush, skin) => {
    climbingShoes(brush, P.red);
    wall(brush);
    brush(13, 13, 5, 2, skin[3]);
    chalkBag(brush, P.blue);
  } });

  // ---- Barnaby Bugg: he would like to be a ladybird
  const SPOTS = [[-3, 13], [0, 17], [-4, 20], [10, 13], [10, 19]];
  const wings = (brush) => { for (let row = 0; row < 14; row += 1) brush(-3 - Math.floor(row / 4), 9 + row, 14 + Math.floor(row / 2), 1, P.red[3]); };
  const spottedCoat = (brush) => {
    brush(-1, 9, 4, 14, P.red[3]);
    brush(9, 9, 3, 14, P.red[2]);
    SPOTS.forEach(([x, y]) => brush(x, y, 2, 2, OUTLINE));
  };
  const feelers = (brush) => { [[4, 3], [8, 8]].forEach(([x, tip]) => { brush(x, -5, 1, 3, OUTLINE); brush(tip, -6, 2, 1, OUTLINE); }); };
  TODAYS_LOOKS['barnaby-bugg'] = person({ hair: P.black, cloth: P.black, legsOf: P.black, behind: wings, clothes: spottedCoat, onHead: feelers });

  // ---- Zark Muckerberg: the emperor of his own networks
  const NET = ['#0f2350', '#1c4594', '#2c68d0', '#5d94ee', '#a5c6fa'];
  const curls = (brush, ramp) => { brush(1, -1, 9, 3, ramp[2]); brush(1, 1, 2, 4, ramp[2]); dots(brush, [[2, -2], [4, -2], [6, -2], [8, -2], [2, 0], [4, 0], [6, 0], [8, 0]], ramp[3]); dots(brush, [[3, -1], [5, -1], [7, -1]], ramp[4]); };
  const LEAVES = [[1, 0], [3, -1], [5, -2], [7, -1], [9, 0]];
  const toga = (brush) => {
    brush(1, 10, 10, 13, P.white[3]);
    brush(1, 10, 2, 13, P.white[4]);
    for (let step = 0; step < 10; step += 1) brush(1 + step, 10 + Math.floor(step * 1.1), 3, 2, NET[2]);
    [4, 7].forEach((x) => brush(x, 17, 1, 6, P.white[1]));
  };
  const wreath = (brush) => LEAVES.forEach(([x, y]) => brush(x, y, 2, 1, P.gold[3]));
  TODAYS_LOOKS['zark-muckerberg'] = person({ hair: P.brown, hairOf: curls, cloth: P.white, legsOf: P.white, clothes: toga, onHead: wreath, arms: { sleeve: T.light }, extra: (brush, skin) => {
    brush(14, 8, 4, 7, P.black[1]);
    brush(15, 9, 2, 5, NET[3]);
    brush(13, 13, 2, 2, skin[3]);
  } });

  // ---- Don Banana
  const PEEL = [P.gold[0], P.gold[1], P.gold[2], P.gold[3], P.gold[4]];
  // He stands upright, with only a light curve. Returns [left, wide] of every row.
  const banana = (brush, { x = -1, top = -11, long = 32, half = 6, ramp = PEEL, bend = 0.8, stalk = true } = {}) => {
    const rows = [];
    for (let row = 0; row < long; row += 1) {
      const along = row / (long - 1);
      const middle = x + half + 1 - bend * Math.sin(along * Math.PI);
      const thick = Math.max(3, Math.round(half * 2 * Math.sqrt(Math.sin(Math.min(1, along * 0.79 + 0.1) * Math.PI))));
      const left = Math.round(middle - thick / 2);
      const shade = Math.max(1, Math.round(thick * 0.24));
      brush(left, top + row, thick, 1, ramp[3]);
      brush(left, top + row, Math.max(1, Math.round(thick * 0.18)), 1, ramp[4]);
      brush(left + thick - shade, top + row, shade, 1, ramp[2]);
      if (thick > 6) brush(left + Math.round(thick * 0.42), top + row, 1, 1, ramp[2]);
      rows.push([left, thick]);
    }
    if (stalk) { const [left, thick] = rows[0]; const at = left + Math.floor(thick / 2); brush(at, top - 4, 2, 4, P.brown[2]); brush(at, top - 4, 2, 1, P.brown[1]); }
    return rows;
  };
  const face = (brush, pose, x, y, { white = true, mouth = '#7a1f2e' } = {}) => {
    [x, x + 4].forEach((left) => { if (pose.eyesClosed) { brush(left, y + 1, 2, 1, PEEL[1]); return; } if (white) brush(left - 1, y - 1, 3, 4, P.white[4]); brush(left, y, white ? 2 : 1, 2, OUTLINE); });
    brush(x + 1, y + 5, 4, pose.mouthOpen ? 2 : 1, mouth);
  };
  const hat = (brush, x, y, cloth, band) => { brush(x, y, 15, 2, cloth[2]); brush(x, y, 15, 1, cloth[3]); brush(x + 3, y - 5, 9, 5, cloth[3]); brush(x + 3, y - 5, 4, 1, cloth[4]); brush(x + 10, y - 5, 2, 5, cloth[2]); brush(x + 3, y - 1, 9, 1, band); };
  const arm = (brush, at, y, ramp = PEEL) => { const x = at + 2; brush(x, y, 5, 2, ramp[2]); brush(x + 4, y - 1, 3, 3, P.white[4]); };
  const armDown = (brush, at, y, ramp = PEEL) => { const x = at + 2; brush(x, y, 2, 6, ramp[2]); brush(x - 1, y + 6, 3, 3, P.white[4]); };
  // A jacket over the lower half, with a shirt and a tie.
  const jacketOf = (brush, rows, top, from, ramp, tie, stripes) => rows.forEach(([left, wide], row) => {
    const y = top + row;
    if (y < from || y > 18) return;
    brush(left, y, wide, 1, ramp[2]); brush(left, y, 2, 1, ramp[3]); brush(left + wide - 2, y, 2, 1, ramp[1]);
    if (stripes) for (let x = left + 1; x < left + wide; x += 3) brush(x, y, 1, 1, stripes);
    const open = Math.max(0, 5 - Math.floor((y - from) / 1.4));
    const middle = left + Math.floor(wide * 0.6);
    if (open > 0) brush(middle - Math.floor(open / 2), y, open, 1, P.white[4]);
    if (y < from + 7) brush(middle, y, 1, 1, tie);
  });
  TODAYS_LOOKS['don-banana'] = figure((brush, pose, legs) => {
    legs(P.black);
    const rows = banana(brush);
    jacketOf(brush, rows, -11, 7, P.black, P.red[3], P.grey[1]);
    face(brush, pose, 3, -3);
    hat(brush, -3, -8, P.black, P.gold[3]);
    armDown(brush, -4, 9, P.black);
    arm(brush, 7, 10, P.black);
    brush(15, 8, 1, 16, P.wood[2]);
    brush(14, 7, 3, 2, P.gold[3]);
  });

  ['adam-wondra', 'barnaby-bugg', 'zark-muckerberg', 'don-banana'].forEach((id) => { TODAYS_LOOKS[id].id = `today-${id}`; });
}
