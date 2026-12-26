// The looks of the five guests of December 26, 2026 and of the tax collector's company. Whole figures, drawn on the grid of the
// people kit: x 0-11 is the body, y 0 the top of the head, y 24 the floor, everybody looks to the right.
const LOOK_TOOLS = {}; // what the later looks are drawn with, too
{
  const P = PALETTE;
  const T = SKIN_TONES;
  const SICK = ['#46552f', '#75884a', '#a3b566', '#c6d389', '#e4ebba'];
  const dots = (brush, places, color) => places.forEach(([x, y]) => brush(x, y, 1, 1, color));
  const paint = (brush, rows, colors, left, top) => {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (color) brush(left + letterIndex, top + rowIndex, 1, 1, color);
      });
    });
  };
  const headOf = (brush, pose, { skin, eye = OUTLINE, lips, lashes, chin = 6, nose = false }) => {
    brush(2, 1, 8, 7, skin[3]);
    brush(2, 1, 1, 7, skin[2]);
    brush(6 - Math.floor(chin / 2), 8, chin, 1, skin[3]);
    brush(6 - Math.floor(chin / 2), 8, 1, 1, skin[2]);
    if (!pose.eyesClosed) { brush(5, 4, 1, 2, eye); brush(8, 4, 1, 2, eye); }
    else { brush(5, 5, 1, 1, skin[1]); brush(8, 5, 1, 1, skin[1]); }
    if (lashes) dots(brush, [[4, 4], [9, 4]], OUTLINE);
    if (nose) { brush(10, 5, 1, 2, skin[3]); dots(brush, [[10, 6]], skin[2]); }
    if (pose.mouthOpen) brush(6, 7, 2, 2, '#7a1f2e');
    else brush(6, 7, 2, 1, lips ?? skin[1]);
  };
  const figure = (draw, tall = 0) => ({
    animal: (layer, pose) => {
      const left = SPRITE.footX - 6;
      const top = SPRITE.footY - 24 - tall + bodyDropOf(pose);
      const brush = gridBrush(layer, left, top, false);
      const legs = (ramp, shoe = P.black) => {
        const rows = TROUSER_ROWS[pose.legs];
        layer.map(rows, { P: ramp[3], p: ramp[2], K: shoe[1], k: shoe[0] }, left, SPRITE.footY - rows.length, false);
      };
      draw(brush, pose, legs);
    },
  });
  // Chest and arms. An arm hangs down, reaches out to hold something, or is not seen at all.
  const chest = (brush, cloth, skin, { left = 'down', right = 'out', sleeve = cloth, long = 9 } = {}) => {
    brush(5, 9, 2, 2, skin[2]);
    brush(2, 10, 8, long, cloth[3]);
    brush(1, 11, 10, 3, cloth[3]);
    brush(8, 11, 2, long - 1, cloth[2]);
    brush(3, 11, 1, long - 3, cloth[4]);
    if (left === 'down') { brush(0, 11, 2, 5, sleeve[3]); brush(0, 16, 2, 2, skin[3]); brush(2, 12, 1, 6, cloth[1]); }
    if (right === 'down') { brush(10, 11, 2, 5, sleeve[2]); brush(10, 16, 2, 2, skin[2]); brush(9, 12, 1, 6, cloth[1]); }
    if (right === 'out') { brush(8, 13, 5, 2, sleeve[3]); brush(8, 15, 5, 1, sleeve[1]); brush(13, 13, 2, 2, skin[3]); }
  };
  const shortHair = (brush, ramp) => {
    brush(2, -2, 8, 3, ramp[3]);
    brush(1, -1, 3, 6, ramp[2]);
    brush(3, -2, 5, 1, ramp[4]);
    brush(9, -1, 2, 3, ramp[2]);
  };
  const purse = (brush, x, y) => {
    paint(brush, ['..tt..', '..rr..', '.dddd.', 'dllddd', 'dlggdd', 'ddggdD', '.dddD.'], { t: P.dirt[4], r: P.red[2], d: P.dirt[3], l: P.dirt[4], D: P.dirt[2], g: P.gold[3] }, x, y);
  };

  // ---- Telon Pusk with his cupboard full of thinking boxes
  const pusk = ({ clothes, extra, behind, legsOf = P.black }) => figure((brush, pose, legs) => {
    const skin = T.light;
    behind?.(brush);
    legs(legsOf);
    clothes(brush, skin);
    headOf(brush, pose, { skin, chin: 6 });
    dots(brush, [[2, 8], [9, 8]], skin[2]);
    shortHair(brush, P.brown);
    brush(4, 3, 2, 1, P.brown[1]);
    brush(8, 3, 2, 1, P.brown[1]);
    if (!pose.mouthOpen) { brush(6, 7, 3, 1, skin[1]); dots(brush, [[9, 6]], skin[1]); } // half a smile
    extra?.(brush, skin);
  }, 2);
  const jacket = (brush, skin, cloth = P.black, shirt = P.grey) => {
    chest(brush, cloth, skin);
    brush(5, 10, 2, 8, shirt[3]);
    brush(4, 10, 1, 4, cloth[4]);
    brush(7, 10, 1, 4, cloth[1]);
  };
  const server = (brush, x, y, floors) => { // a cupboard full of thinking boxes
    const height = floors * 4 + 1;
    brush(x, y, 11, height, P.stone[1]);
    brush(x, y, 1, height, P.stone[3]);
    for (let floor = 0; floor < floors; floor += 1) {
      const row = y + 1 + floor * 4;
      brush(x + 1, row, 9, 3, P.black[1]);
      brush(x + 2, row + 1, 4, 1, P.stone[2]);
      dots(brush, [[x + 7, row + 1]], floor % 2 ? P.red[3] : P.green[4]);
      dots(brush, [[x + 8, row + 1]], P.blue[4]);
    }
  };
  TODAYS_LOOKS['telon-pusk'] = pusk({ clothes: (brush, skin) => { jacket(brush, skin, P.stone, P.black); }, behind: (brush) => server(brush, -13, -1, 6), extra: (brush, skin) => { // always a wire in the hand
      brush(14, 11, 2, 3, P.black[2]); dots(brush, [[14, 10], [15, 9]], P.gold[3]); brush(13, 16, 1, 5, P.orange[2]); brush(2, 21, 11, 1, P.orange[2]); brush(-2, 20, 4, 1, P.orange[2]); brush(13, 13, 2, 2, skin[3]);
    } });

  // ---- Dozy Dave in his pyjamas
  const sleepyEyes = (brush, skin) => { // the lids hang half down
    dots(brush, [[5, 4], [8, 4]], skin[2]);
    brush(4, 3, 2, 1, skin[1]);
    brush(8, 3, 2, 1, skin[1]);
    dots(brush, [[5, 6], [8, 6]], skin[2]);
  };
  const nightCap = (brush, ramp, bobble) => {
    brush(1, 0, 10, 2, P.white[3]);
    brush(2, -3, 8, 3, ramp[3]);
    brush(0, -5, 7, 3, ramp[3]);
    brush(-3, -5, 4, 4, ramp[2]);
    brush(-4, -2, 3, 5, ramp[2]);
    brush(3, -3, 4, 1, ramp[4]);
    brush(-5, 3, 4, 3, bobble);
  };
  const stripes = (brush, color) => [12, 14, 16].forEach((y) => brush(2, y, 8, 1, color));
  const slippers = (brush, ramp) => { brush(2, 22, 4, 2, ramp[3]); brush(7, 22, 4, 2, ramp[2]); };
  const dozer = ({ cloth, skin = T.light, hair = P.brown, clothes, onHead, extra, behind, feet = P.pink, beard = true }) => figure((brush, pose, legs) => {
    behind?.(brush);
    legs(cloth, feet);
    chest(brush, cloth, skin);
    clothes?.(brush);
    headOf(brush, pose, { skin });
    if (!pose.eyesClosed) sleepyEyes(brush, skin);
    if (beard) dots(brush, [[3, 7], [4, 8], [8, 8], [9, 7], [7, 9]], hair[3]); // has not shaved since spring
    shortHair(brush, hair);
    onHead?.(brush);
    slippers(brush, feet);
    extra?.(brush, skin);
  });
  const teddy = (brush, x, y) => paint(brush, ['b..b.', 'bbbb.', 'bkbkb', 'bblbb', '.bbb.', 'bbllb', 'bblbb', '.bbb.', 'bb.bb'], { b: P.dirt[3], l: P.dirt[4], k: OUTLINE }, x, y);
  TODAYS_LOOKS['dozy-dave'] = dozer({ cloth: P.blue, clothes: (brush) => stripes(brush, P.white[4]), onHead: (brush) => nightCap(brush, P.blue, P.white[4]), extra: (brush) => teddy(brush, 13, 11), feet: P.red });

  // ---- Shady Sid opens his coat
  const hood = (brush, cloth, eyes, { pointed = false } = {}) => {
    brush(1, -2, 10, 12, cloth[2]);
    brush(0, 1, 12, 9, cloth[2]);
    brush(2, -3, 7, 1, cloth[2]);
    if (pointed) { brush(1, -5, 6, 3, cloth[2]); brush(-1, -7, 5, 3, cloth[2]); brush(-3, -8, 3, 2, cloth[2]); }
    brush(1, -1, 2, 9, cloth[3]);
    brush(4, 1, 7, 8, OUTLINE);
    brush(5, 0, 5, 1, OUTLINE);
    if (eyes) { brush(5, 4, 2, 1, eyes); brush(8, 4, 2, 1, eyes); }
  };
  const robe = (brush, cloth, wide = 0) => {
    brush(1 - wide, 10, 10 + wide * 2, 14, cloth[2]);
    brush(0 - wide, 15, 12 + wide * 2, 9, cloth[2]);
    brush(1 - wide, 11, 2, 12, cloth[3]);
    brush(9 + wide, 12, 2, 12, cloth[1]);
    brush(5, 11, 1, 13, cloth[1]);
  };
  const dealer = ({ cloth = P.black, eyes = P.gold[4], pointed, wide, draw, behind, tall = 1 }) => figure((brush, pose) => {
    behind?.(brush);
    robe(brush, cloth, wide);
    hood(brush, cloth, pose.eyesClosed ? null : eyes, { pointed });
    draw(brush, pose);
  }, tall);
  const NIGHT = ['#0d0a18', '#1f1a33', '#332b4b', '#4d4368', '#6b6088']; // a bit lighter than the outline
  TODAYS_LOOKS['shady-sid'] = dealer({ cloth: NIGHT, draw: (brush) => { // opens the coat: everything is for sale
      brush(3, 11, 13, 11, P.red[1]); brush(14, 10, 3, 13, NIGHT[3]); brush(3, 11, 13, 1, P.red[2]);
      dots(brush, [[5, 13], [5, 14], [9, 13], [9, 14], [13, 13], [13, 14]], P.gold[2]);
      [4, 8, 12].forEach((x) => { brush(x, 15, 3, 3, P.gold[3]); dots(brush, [[x + 1, 16]], P.white[4]); });
      brush(4, 19, 2, 3, P.green[3]); brush(8, 19, 2, 3, P.purple[3]); brush(12, 19, 2, 3, P.blue[3]);
      brush(16, 14, 2, 2, T.tan[3]);
    } });

  // ---- Coughing Carl in the hat of better days, with flies
  const illFace = (brush, pose, skin) => {
    headOf(brush, pose, { skin });
    if (!pose.eyesClosed) sleepyEyes(brush, skin);
    brush(4, 6, 2, 1, P.purple[3]); brush(8, 6, 2, 1, P.purple[3]);
    brush(10, 5, 1, 2, P.red[3]);
  };
  const spots = (brush, places) => places.forEach(([x, y]) => brush(x, y, 1, 1, P.red[2]));
  const patient = ({ skin = SICK, cloth, hair = P.brown, onHead, clothes, extra, behind, legsOf = P.dirt, marks = [[3, 3], [8, 2], [3, 6], [7, 8]] }) => figure((brush, pose, legs) => {
    behind?.(brush);
    legs(legsOf);
    chest(brush, cloth, skin);
    clothes?.(brush, skin);
    illFace(brush, pose, skin);
    shortHair(brush, hair);
    spots(brush, marks);
    onHead?.(brush);
    extra?.(brush, skin);
  });
  const flies = (brush, places) => places.forEach(([x, y]) => { brush(x, y, 1, 1, OUTLINE); });
  TODAYS_LOOKS['coughing-carl'] = patient({ cloth: P.black, skin: SICK, hair: P.grey, onHead: (brush) => { // the hat of better days, with flies
      brush(-1, 0, 14, 1, P.black[2]); brush(2, -6, 8, 6, P.black[2]); brush(2, -6, 2, 5, P.black[3]); brush(2, -2, 8, 1, P.red[2]);
    }, extra: (brush) => { purse(brush, 13, 12); brush(15, 19, 1, 5, P.wood[3]); }, clothes: (brush) => { brush(5, 10, 2, 7, P.white[3]); paint(brush, ['g.g', 'ggg'], { g: P.green[3] }, 4, 10); }, behind: (brush) => { flies(brush, [[-4, 2], [14, -5], [-3, -7]]); }, marks: [[3, 3], [8, 2], [3, 6], [7, 8], [9, 3], [5, 8]] });

  // ---- Brother Gabriel, a wanderer with a staff
  const longRobe = (brush, cloth, belt) => {
    brush(2, 10, 8, 13, cloth[3]);
    brush(1, 16, 10, 7, cloth[3]);
    brush(8, 11, 2, 12, cloth[2]);
    brush(3, 11, 1, 11, cloth[4]);
    brush(6, 17, 1, 6, cloth[2]);
    brush(0, 11, 2, 5, cloth[3]);
    brush(2, 12, 1, 5, cloth[1]);
    brush(8, 13, 5, 2, cloth[3]);
    brush(8, 15, 5, 1, cloth[1]);
    brush(2, 16, 8, 1, belt);
    brush(4, 17, 1, 4, belt);
  };
  const sandals = (brush, skin) => { [3, 7].forEach((x) => { brush(x, 22, 3, 2, skin[3]); brush(x, 23, 4, 1, P.wood[1]); }); };
  const fullBeard = (brush, pose, ramp, long = 3) => {
    brush(2, 6, 8, 3, ramp[3]);
    brush(3, 9, 6, long, ramp[3]);
    brush(4, 9 + long, 4, 1, ramp[2]);
    brush(2, 6, 1, 3, ramp[2]);
    brush(6, 7, 2, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? '#7a1f2e' : ramp[1]);
  };
  const longHair = (brush, ramp) => { brush(0, 0, 4, 10, ramp[2]); brush(1, -2, 9, 3, ramp[3]); brush(0, 0, 2, 8, ramp[3]); brush(9, -1, 2, 4, ramp[2]); brush(3, -2, 4, 1, ramp[4]); };
  const crook = (brush, x) => { brush(x, -4, 1, 28, P.wood[3]); brush(x, -7, 4, 1, P.wood[3]); brush(x, -6, 1, 2, P.wood[3]); brush(x + 3, -6, 1, 3, P.wood[3]); };
  const apostle = ({ skin = T.tan, robe: cloth, belt = P.wood[3], hair, beard, behind, over, item, isBald }) => figure((brush, pose) => {
    behind?.(brush);
    longRobe(brush, cloth, belt);
    sandals(brush, skin);
    over?.(brush);
    headOf(brush, pose, { skin });
    if (isBald) { brush(2, -1, 8, 2, skin[3]); brush(3, -1, 3, 1, skin[4]); brush(1, 3, 2, 4, hair[2]); }
    else longHair(brush, hair);
    if (beard) fullBeard(brush, pose, hair, beard);
    item(brush);
    brush(13, 13, 2, 2, skin[3]);
  }, 1);
  TODAYS_LOOKS['brother-gabriel'] = apostle({ robe: P.dirt, hair: P.brown, beard: 2, belt: P.plaster[2], item: (brush) => { crook(brush, 14); } });

  // ---- Mortimer Grabb with somebody strong, who carries the chest with him
  const { look: mortimer } = REALM_LOOKS['tax-collector'].members[0];
  const carrier = (skin, hair, front) => ({ build: 'round', skin, hair, style: 'bald', top: 'gold', legs: 'purple', front, raised: 'right' });
  const chestBox = (brush, x, y) => { brush(x, y, 15, 9, P.wood[2]); brush(x, y, 15, 2, P.wood[3]); brush(x, y + 3, 15, 1, P.gold[2]); [x + 1, x + 12].forEach((left) => brush(left, y, 2, 9, P.gold[2])); brush(x + 6, y + 2, 3, 3, P.gold[4]); };
  REALM_LOOKS['tax-collector'] = { id: 'tax-collector', members: [{ look: carrier('light', 'brown', (brush) => { brush(10, 13, 3, 2, P.gold[1]); brush(12, 13, 2, 2, T.light[3]); }), x: -12, y: -1 }, { look: { ...mortimer, back: (brush) => { chestBox(brush, -11, 14); brush(-6, 13, 7, 1, P.gold[3]); brush(-5, 12, 4, 1, P.gold[4]); } }, x: 7, y: 0 }] };

  ['telon-pusk', 'dozy-dave', 'shady-sid', 'coughing-carl', 'brother-gabriel'].forEach((id) => { TODAYS_LOOKS[id].id = `today-${id}`; });
  Object.assign(LOOK_TOOLS, { dots, paint, headOf, figure, chest, shortHair, fullBeard });
}
