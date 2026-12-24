// Guests from fairy tales and from the night. Nearly all of them have a body of their own, and nobody here is dangerous.
// Every creature faces right and stands on y = 49.
{
  const { stone, wood, plaster, dirt, leaf, red, blue, gold, green, orange, purple, brown, black, white, grey, pink, teal } = PALETTE;
  const PALE = SKIN_TONES.pale;
  const FLOOR = 49;
  const SNOW = '#ffffff';
  const MOUTH = '#7a1f2e';

  // The five tones of a ramp under the digits 0-4. k is the dark of the outline, for lines inside a drawing.
  const tones = (ramp, more = {}) => ({ ...Object.fromEntries(ramp.map((color, i) => [i, color])), k: OUTLINE, W: SNOW, ...more });

  // The same ramp in the shade, for the foot that is further away.
  const shaded = (ramp) => [ramp[0], ...ramp.slice(0, 4)];

  // A ball with clean bands of colour, lit from the top left. "keep" may leave squares out.
  function ball(layer, centerX, centerY, radiusX, radiusY, ramp, keep = () => true) {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1 || !keep(x, y)) continue;
        const brightness = 0.46 - nx * 0.26 - ny * 0.4 + Math.sqrt(1 - distance) * 0.26;
        layer.dot(x, y, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  }

  // Draws a part in front of what is there already, with a dark line where the two meet. The line around the whole
  // creature comes later, so nothing gets a double one.
  function over(layer, draw) {
    const { width, height } = layer;
    const part = new PixelLayer(width, height);
    draw(part);
    const [below, above] = [layer, part].map(({ context }) => context.getImageData(0, 0, width, height).data);
    const isFilled = (data, x, y) => x >= 0 && y >= 0 && x < width && y < height && data[(y * width + x) * 4 + 3] > 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!isFilled(below, x, y) || isFilled(above, x, y)) continue;
        const touches = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([across, down]) => isFilled(above, x + across, y + down));
        if (touches) layer.dot(x, y, OUTLINE);
      }
    }
    layer.stamp(part);
  }

  // How far the back foot and the front foot are from their places: [across, up] for each.
  const FOOT_STEPS = {
    stand: [[0, 0], [0, 0]], stride: [[-2, 0], [2, 0]], push: [[-1, 1], [1, 0]], pass: [[0, 2], [0, 0]], reach: [[1, 1], [-1, 0]],
  };
  function feet(pose, backX, frontX, draw) {
    const [back, front] = FOOT_STEPS[pose.legs];
    draw(backX + back[0], FLOOR - back[1], true);
    draw(frontX + front[0], FLOOR - front[1], false);
  }

  // Two eyes, one square wide and two high like those of the people. The upper square closes.
  function eyes(layer, pose, xs, y, lid) {
    xs.forEach((x) => {
      layer.rect(x, y, 1, 2, OUTLINE);
      if (pose.eyesClosed) layer.dot(x, y, lid);
    });
  }

  // A mouth: a short line, an open one, or a smile with corners.
  function mouth(layer, pose, x, y, width, color) {
    layer.rect(x, y, width, 1, color);
    if (pose.mouthOpen) layer.rect(x, y, width, 2, MOUTH);
    if (pose.smiling) [x - 1, x + width].forEach((corner) => layer.dot(corner, y - 1, color));
  }

  // ---- a troll who always stands under a bridge, because she carries it on her head
  const BRIDGE = [
    '..........4444144444..........',
    '......44443333133333144.......',
    '...4441333333313333331333144..',
    '.4433313333311111113331333313.',
    '43333313111122222221111333313t',
    '11111112233322333223331211111T',
    '43331222222..........22231333t',
    '3333132211............1122313.',
    '1lL1322................122lLl.',
  ];
  const TROLL_HEAD = [
    '.....hh..hh...hh....',
    '..hhhHhhhHhhhhHhhh..',
    '.hhHhhhHhhhhHhhhHhh.',
    '.hHhhHhhhhhhhhhHhhh.',
    '.hhhh44433333hhhhhh.',
    '4.hh4443333333hhh.3.',
    '34344XXX3333XXX32332',
    '33344XXe3333XXe32322',
    '.3344XXe3334XXe3222.',
    '..23443344444433222.',
    '...4433444444443322.',
    '...4433344444432322.',
    '...33332333333223222',
    '...33mmmmmmmmmmm322.',
    '....33W3333333W322..',
    '.....333333332222...',
  ];
  function trollUnderBridge(layer, pose) {
    const skin = SKIN_TONES.green;
    feet(pose, 15, 24, (x, y, isBack) => {
      layer.rect(x, y - 4, 6, 4, skin[isBack ? 1 : 2]);
      layer.rect(x - 1, y - 1, 9, 2, skin[isBack ? 2 : 3]);
      [1, 4, 7].forEach((toe) => layer.dot(x + toe - 1, y, skin[4]));
    });
    over(layer, (part) => { // both arms hold the bridge
      [[10, 3], [34, 2]].forEach(([x, tone]) => {
        part.rect(x, 20, 4, 15, skin[tone]);
        part.rect(x === 10 ? 11 : 32, 33, 5, 4, skin[tone]);
        part.rect(x, 20, 1, 13, skin[tone + 1]);
      });
    });
    over(layer, (part) => { // a dress like a sack, with a patch
      ball(part, 24, 40, 9, 7, dirt);
      part.map(['1l1l', 'lLLl', 'lLLl', '1l1l'], { l: leaf[2], L: leaf[3], 1: dirt[1] }, 18, 41);
    });
    const colors = tones(skin, { h: orange[2], H: orange[3], X: SNOW, e: OUTLINE, m: pose.mouthOpen ? MOUTH : skin[0] });
    if (pose.eyesClosed) Object.assign(colors, { X: skin[3], e: skin[1] });
    over(layer, (part) => {
      part.map(TROLL_HEAD, colors, 14, 20);
      if (pose.mouthOpen) part.rect(20, 33, 9, 2, MOUTH);
      if (pose.smiling) part.map(['m.............m', 'mm...........mm'], colors, 16, 31);
    });
    over(layer, (part) => part.map(BRIDGE, tones(stone, { t: wood[3], T: wood[4] }), 9, 12));
  }

  // ---- the small moon. A big ball with a bite taken out of it, in a cap for the night with a star on it
  const MOONLIGHT = [gold[1], gold[2], gold[3], gold[4], plaster[4]];
  function smallMoon(layer, pose) {
    feet(pose, 17, 23, (x, y, isBack) => {
      layer.rect(x, y - 4, 2, 4, gold[isBack ? 1 : 2]);
      layer.rect(x - 1, y - 1, 5, 2, blue[isBack ? 1 : 2]);
    });
    ball(layer, 22, 31, 14, 14, MOONLIGHT, (x, y) => (x - 31) ** 2 + (y - 28) ** 2 > 126);
    [[11, 36, 3, 2], [18, 40, 2, 1], [10, 25, 2, 1]].forEach(([x, y, width, height]) => layer.rect(x, y, width, height, gold[3]));
    eyes(layer, pose, [12, 17], 28, gold[4]);
    mouth(layer, pose, 14, 32, 2, orange[1]);
    [10, 18].forEach((x) => layer.rect(x, 31, 2, 1, pink[3]));
    over(layer, (part) => part.map([
      '.......3333333....', '....443333333332..', '...43333333333222.', '..433333322222.22.', '.WW33333222.....1.', '.wWWW3322.......y.', '..wwWWW2.......yYy', '....wwWW........y.', '......ww..........',
    ], tones(blue, { w: white[2], y: gold[3], Y: gold[4] }), 14, 15));
  }

  // ---- a skeleton in everything warm that he could find
  function coldSkeleton(layer, pose) {
    const bone = [white[0], plaster[1], plaster[3], plaster[4], SNOW];
    const wool = { r: red[3], R: red[2], W: SNOW, w: white[2], b: blue[2], B: blue[3], c: blue[1] };
    feet(pose, 19, 26, (x, y, isBack) => {
      layer.rect(x, y - 9, 2, 8, bone[isBack ? 2 : 3]);
      layer.rect(x - 1, y - 7, 4, 2, bone[isBack ? 1 : 2]);
      layer.map(['rrr.', 'WWW.', 'rrrr', 'RRRR'], isBack ? { r: red[2], W: white[2], R: red[1] } : wool, x - 1, y - 3);
    });
    layer.map(['.444443333.', '.kkkk4kkkk.', '.444443332.', '.kkkk4kkkk.', '..4444332..', '..kkk4kkk..', '....432....', '..4444332..', '..44kk332..'], tones(bone), 19, 32);
    layer.map(['.44', '43.', '43.', '43.', '433', 'BBB', 'BbB', 'bbb'], tones(bone, wool), 16, 32);
    layer.map(['33.', '.33', '.33', '.33', '333', 'BBb', 'bBb', 'bbc'], tones(bone, wool), 29, 32);
    over(layer, (part) => {
      part.map(['......rrWWrrWWr.', '....rrrrWWrrWWrr', '..WWrrRrWWrrwwrR', '.rWWRR..........', 'rrwwR...........', 'WrRR............', 'WW..............', 'WW..............'], wool, 13, 28);
    });
    over(layer, (part) => {
      part.map([
        '..44444443..', '.4444444433.', '.4kkk4kkk33.', '.4kkk4kkk33.', '.4kek4kek33.', '.44444k4432.', '...444444...', '...k4k4k4...', '...444433...',
      ], tones(bone, { e: pose.eyesClosed ? OUTLINE : gold[4] }), 19, 20);
      if (pose.mouthOpen) part.map(['.kkkkkk.', '..4443..'], tones(bone), 21, 28);
      if (pose.smiling) [20, 28].forEach((x) => part.rect(x, 25, 2, 1, pink[3]));
      part.map(['....WW......', '....WW......', '...BBbb.....', '..BBbbbbb...', '.BBbbbbbbc..', 'WWWWWWWWwww.', 'WWWWWWWWwww.'], wool, 19, 14);
    });
  }

  // ---- the left boot of a giant, with somebody at home. Her own feet stick out below
  const BOOT_LADY = { hair: 'gold', top: 'red', hat: 'scarf', scarf: 'red' };
  function bootHouse(layer, pose) {
    feet(pose, 17, 27, (x, y, isBack) => {
      layer.map(['WW', 'rr', 'WW'], isBack ? { W: white[2], r: red[1] } : { W: SNOW, r: red[3] }, x, y - 4);
      layer.rect(x - 1, y - 1, 5, 2, blue[isBack ? 1 : 2]);
    });
    layer.rect(9, 15, 3, 9, stone[2]); // the chimney
    layer.rect(9, 15, 1, 9, stone[3]);
    layer.rect(8, 13, 5, 2, stone[1]);
    drawHead(layer, BOOT_LADY, pose, personColors(BOOT_LADY, pose), 14, 10, false);
    over(layer, (part) => {
      ball(part, 30, 41, 8, 7, brown, (x, y) => y < 44);
      part.rect(11, 23, 17, 21, brown[3]);
      part.rect(11, 23, 2, 21, brown[4]);
      part.rect(24, 24, 3, 11, brown[2]);
      part.rect(10, 43, 28, 3, brown[1]);
      part.rect(10, 43, 28, 1, brown[2]);
      part.rect(22, 45, 4, 1, OUTLINE);
      [26, 29, 32].forEach((y) => part.map(['p..p', '.pp.'], { p: plaster[4] }, 23, y)); // laces
      part.map(['mmmmmmm', 'mYYmyym', 'mYymyym', 'mmmmmmm', 'myymyym', 'mmmmmmm'], { m: wood[1], y: gold[3], Y: gold[4] }, 14, 27);
      part.map(['.ggg.', 'gGggg', 'gGggg', 'gGgyg', 'gGggg', 'gGggg', 'gGggg'], { g: green[2], G: green[3], y: gold[3] }, 14, 36);
    });
    over(layer, (part) => { // the edge of the boot, and her hands on it
      part.rect(10, 21, 19, 3, brown[4]);
      part.rect(10, 23, 19, 1, brown[2]);
      [13, 24].forEach((x) => part.rect(x, 21, 3, 2, PALETTE.skin[3]));
    });
  }

  // ---- a father and his two boys, all of them toadstools
  const SMALL_CAP = ['...4433...', '..43WW33..', '.4333333W.', '4WW333332.', '333333W222', '.22222222.'];
  function smallToadstool(layer, pose, x, ramp, hops) {
    const y = hops.includes(pose.legs) ? FLOOR - 1 : FLOOR;
    layer.rect(x - 3, y, 2, 1, brown[2]);
    layer.rect(x + 1, y, 2, 1, brown[2]);
    layer.map(['.4333.', '443332', '4e3e32', '4e3e32', '443332', '.3322.'], { ...tones(plaster), e: OUTLINE }, x - 3, y - 6);
    if (pose.eyesClosed) layer.map(['3.3'], tones(plaster), x - 2, y - 4);
    layer.rect(x - 1, y - 2, pose.smiling ? 2 : 1, 1, pose.mouthOpen ? MOUTH : plaster[1]);
    over(layer, (part) => part.map(SMALL_CAP, tones(ramp), x - 5, y - 11));
  }
  function toadstoolFamily(layer, pose) {
    feet(pose, 20, 26, (x, y) => layer.rect(x - 1, y - 1, 5, 2, brown[2]));
    layer.rect(18, 32, 12, 15, plaster[3]);
    layer.rect(18, 32, 3, 15, plaster[4]);
    layer.rect(27, 32, 3, 15, plaster[2]);
    eyes(layer, pose, [22, 27], 36, plaster[3]);
    layer.map(['..mm.mm..', '.mmmmmmm.', 'mm.....mm'], { m: brown[2] }, 20, 39);
    if (pose.mouthOpen) layer.rect(23, 41, 3, 2, MOUTH);
    if (pose.smiling) layer.map(['m...m', '.mmm.'], { m: plaster[0] }, 22, 41);
    over(layer, (part) => {
      ball(part, 24, 32, 13, 12, red, (x, y) => y < 32);
      part.rect(12, 32, 24, 2, red[1]);
      part.rect(14, 33, 20, 1, plaster[1]);
      [[14, 25, 5, 4], [22, 21, 4, 3], [21, 27, 4, 3], [28, 25, 5, 5], [32, 22, 3, 3]].forEach(([x, y, width, height]) => {
        part.rect(x + 1, y, width - 2, height, SNOW);
        part.rect(x, y + 1, width, height - 2, SNOW);
      });
    });
    over(layer, (part) => smallToadstool(part, pose, 13, orange, ['pass', 'push']));
    over(layer, (part) => smallToadstool(part, pose, 35, pink, ['stride', 'reach']));
  }

  // ---- a werewolf on the polite side of his life
  const WOLF_HEAD = [
    '.2..........2......',
    '.23........32......',
    '.2p3......3p2......',
    '.2pp3....3pp3......',
    '.233333333333......',
    '33333333333333.....',
    '343XX333XX3333.....',
    '343Xe333Xe33344....',
    '3433333333344444kk.',
    '33443333344444444k.',
    '.344444444444444...',
    '.23444444kkkkkk4...',
    '..2344444444444....',
    '....2222222........',
  ];
  function politeWolf(layer, pose) {
    const fur = grey;
    feet(pose, 18, 25, (x, y, isBack) => {
      layer.rect(x, y - 7, 4, 7, black[isBack ? 1 : 2]);
      layer.rect(x - 1, y - 1, 7, 2, fur[isBack ? 1 : 2]);
    });
    layer.map(['.44....', '4433...', '43333..', '.33332.', '..33332', '...3222'], tones(fur), 9, 34); // the tail
    over(layer, (part) => {
      ball(part, 24, 36, 8, 8, fur);
      part.rect(18, 33, 12, 10, purple[2]);
      part.rect(18, 33, 3, 10, purple[3]);
      part.rect(22, 31, 5, 7, SNOW);
      [35, 38, 41].forEach((y) => part.dot(24, y, gold[3]));
    });
    over(layer, (part) => part.map(['.33', '333', '332', '332', '332', '333', '.33'], tones(fur), 15, 33));
    over(layer, (part) => part.map(['332....', '3333.33', '.333332', '..3332.'], tones(fur), 29, 32));
    layer.map(['WWWWW.', 'bbbbbW', 'WWWWWW', '.www..', 'wwwwww'], { W: SNOW, w: white[2], b: blue[3] }, 34, 28);
    const colors = tones(fur, { p: pink[2], X: SNOW, e: OUTLINE });
    if (pose.eyesClosed) Object.assign(colors, { X: fur[3], e: OUTLINE });
    over(layer, (part) => {
      part.map(WOLF_HEAD, colors, 15, 17);
      if (pose.mouthOpen) part.map(['mmmmmm', '.mmmm.'], { m: MOUTH }, 24, 28);
      if (pose.smiling) part.map(['k..', '.kk'], { k: OUTLINE }, 21, 26);
    });
    over(layer, (part) => part.map(['rr.rr', 'rRRRr', 'rr.rr'], { r: red[3], R: red[2] }, 22, 31));
    over(layer, (part) => part.map(['..kKkk..', '.kKkkkk.', '.rrrrrr.', 'kKkkkkkk'], { k: black[2], K: black[4], r: red[2] }, 18, 15));
  }

  // ---- a mirror that cannot lie
  function honestMirror(layer, pose) {
    feet(pose, 16, 26, (x, y, isBack) => {
      layer.map(['.333.', '43333', '4k3k3'], tones(isBack ? shaded(gold) : gold), x, y - 2);
      layer.rect(x + 1, y - 5, 3, 3, gold[isBack ? 1 : 2]);
    });
    layer.map(['.22.', '2442', '2442', '.22.'], tones(gold), 10, 25);
    layer.map(['.22.', '2442', '2442', '.22.'], tones(gold), 34, 25);
    layer.map(['....33....', '.3.4rr3.3.', '43344333.2', '.44333322.'], tones(gold, { r: red[3] }), 19, 10);
    const isInside = (x, y, radiusX, radiusY) => (Math.abs(x + 0.5 - 24) / radiusX) ** 2.6 + (Math.abs(y + 0.5 - 29) / radiusY) ** 2.6 <= 1;
    ball(layer, 24, 29, 16, 22, gold, (x, y) => isInside(x, y, 11, 16));
    over(layer, (part) => {
      const isGlass = (x, y) => isInside(x, y, 8, 13);
      for (let y = 14; y < 45; y += 1) {
        for (let x = 14; x < 34; x += 1) {
          if (!isGlass(x, y)) continue;
          const slope = x + y;
          const isShine = (slope >= 37 && slope <= 39) || slope === 41;
          part.dot(x, y, isShine ? SNOW : blue[slope > 62 ? 3 : 4]);
        }
      }
      const line = blue[1];
      part.rect(19, 22, 4, 1, line); // very honest eyebrows
      part.rect(26, 21, 4, 1, line);
      eyes(part, pose, [21, 28], 25, blue[4]);
      part.map(['.3', '.3', '33'], tones(blue), 24, 27);
      mouth(part, pose, 21, 34, 7, line);
      [18, 29].forEach((x) => part.rect(x, 29, 2, 1, pink[3]));
    });
  }

  // ---- a snowman who has just seen his first crocus
  function worriedSnowman(layer, pose) {
    const step = { stride: 1, reach: -1 }[pose.legs] || 0;
    layer.rect(9 + step, 48, 28, 2, blue[4]);
    layer.rect(14 + step, 49, 20, 1, blue[3]);
    [[9, 25, 1], [38, 25, -1]].forEach(([x, y, side]) => { // twigs for arms, high up in the air
      layer.line(x, y, x + 7 * side, y + 7, wood[1]);
      layer.line(x + side, y, x + 7 * side, y + 6, wood[2]);
      layer.line(x + 2 * side, y + 3, x + 4 * side, y - 1, wood[1]);
      layer.line(x + 2 * side, y + 3, x - side, y + 3, wood[1]);
    });
    ball(layer, 24, 41, 11, 8.5, white);
    over(layer, (part) => ball(part, 24, 31, 8, 6.5, white));
    [[24, 30], [24, 33], [24, 39], [24, 43]].forEach(([x, y]) => layer.rect(x, y, 2, 2, black[1]));
    over(layer, (part) => {
      ball(part, 24, 21, 8, 7, white);
      eyes(part, pose, [19, 25], 17, white[4]);
      const corners = pose.smiling ? [[18, 23], [19, 24], [21, 25], [23, 25], [25, 24]] : [[18, 25], [19, 24], [21, 23], [23, 24], [25, 25]];
      if (pose.mouthOpen) part.map(['.kkk.', 'kkkkk', '.kkk.'], { k: black[1] }, 19, 23);
      else corners.forEach(([x, y]) => part.dot(x, y, black[1]));
    });
    over(layer, (part) => part.map(['Ooooo....', 'OOOOOoooo', 'qOqqq....'], { o: orange[4], O: orange[3], q: orange[2] }, 26, 21));
    over(layer, (part) => part.map(['..4433322...', '.14433322.1.', '..44433221.1', '..44433322.1', '.44433332211', '4444433333222'], tones(stone), 16, 9));
    over(layer, (part) => part.map(['u.y.u', 'uuyuu', '.uuU.', '..l..', 'l.l.l', '.lll.'], { u: purple[3], U: purple[2], y: gold[3], l: leaf[3] }, 34, 44));
  }

  // ---- a genie who moved from an old lamp into a jar of strawberry jam
  const JAM = [pink[0], red[1], pink[1], pink[2], pink[3]];
  function jamGenie(layer, pose) {
    const lean = { stride: 1, reach: -1 }[pose.legs] || 0;
    const colors = tones(JAM, { X: SNOW, e: OUTLINE, y: gold[3], Y: gold[4], c: black[0] });
    if (pose.eyesClosed) Object.assign(colors, { X: JAM[3], e: JAM[1] });
    layer.map(['.433332..', '..43332..', '...4332..', '...4332..', '..4332...', '.4332....', '..4332...', '..43332..'], colors, 19 + lean, 31); // the tail
    layer.map(['...33333333...', '..4333333332..', '..4433333332..', '..4433333322..', '..4433333222..', '...43333322...', '...43333222...', '....333222....'], colors, 17 + lean, 24);
    layer.map(['yYYyyyyy', '.yYyyyy.', '...rr...'], { ...colors, r: red[2] }, 20 + lean, 25); // a collar of gold
    over(layer, (part) => { // folded arms
      part.map(['.44..........33.', '4443........3332', '4433........3322', '4433........3322', '4433333443333322', '.44333334443322.', '..222....22222..'], colors, 16 + lean, 25);
    });
    over(layer, (part) => {
      part.map(['...44333...', '..4433333..', '.443333332.', 'y4XX33XX32y', 'y4Xe33Xe32y', '.443443332.', 'c43c44c332c', '.cccc3cccc.', '..3333332..', '...33322...'], colors, 18 + lean, 14);
      if (pose.mouthOpen) part.rect(22 + lean, 22, 4, 1, MOUTH);
      else part.rect(22 + lean, 22, 3, 1, pose.smiling ? SNOW : JAM[1]);
    });
    over(layer, (part) => { // the cloth from the lid, with its ribbon
      part.map(['...rWrWrW...', '..rWrWrWrW..', '.rWrWrWrWrW.', '.yyyyyyyyyy.', 'rW.Wr.rW.rWr'], { W: SNOW, r: red[2], y: gold[3] }, 17 + lean, 10);
    });
    over(layer, (part) => { // the jar
      part.rect(16, 38, 17, 2, blue[3]);
      part.rect(16, 38, 15, 1, blue[4]);
      part.rect(14, 41, 21, 8, red[2]);
      part.rect(15, 40, 19, 10, red[2]);
      part.rect(15, 40, 19, 1, SNOW);
      part.rect(14, 41, 1, 8, blue[4]);
      part.rect(15, 41, 1, 9, blue[4]);
      part.rect(17, 42, 1, 6, red[4]);
      part.rect(33, 41, 2, 8, red[1]);
      part.rect(16, 49, 18, 1, red[1]);
      part.map(['pppppppppp', 'pppllllppp', 'pprrlrrrpp', 'pprrrgrrpp', 'pppgrrrppp', 'pppprrpppp', 'PPPPPPPPPP'], { p: plaster[4], P: plaster[2], l: leaf[2], r: red[3], g: gold[4] }, 20, 42);
    });
  }

  // ---- a small ghost out of a lamp, who does not like the dark
  const GHOST_HEMS = {
    stand: ['4443333333333322', '.44.333..333.22.', '......3......2..'], stride: ['4443333333333322', '444.333.333.222.', '.4...3...3...2..'], reach: ['4443333333333322', '.444.333.33.2222', '..4...3...3...2.'],
  };
  function lampGhost(layer, pose) {
    const hem = GHOST_HEMS[pose.legs] || GHOST_HEMS.stand;
    layer.map([
      '...4444333333...', '..444443333333..', '.44444333333332.', '.44444333333332.', ...Array(8).fill('4444433333333322'), ...Array(11).fill('4444333333333322'), ...hem,
    ], tones(PALE), 15, 21);
    [[18, 41], [23, 44], [27, 40]].forEach(([x, y]) => layer.rect(x, y, 1, 4, PALE[2])); // folds
    const dark = blue[0];
    [[18, 28], [25, 28]].forEach(([x, y]) => { // eyes as big as plates
      if (pose.eyesClosed) layer.rect(x, y + 2, 4, 1, dark);
      else {
        layer.rect(x, y, 4, 4, dark);
        layer.rect(x + 2, y, 2, 2, SNOW);
      }
    });
    if (pose.mouthOpen) layer.rect(22, 34, 3, 3, dark);
    else layer.map(pose.smiling ? ['k...k', '.kkk.'] : ['.k.k.', 'k.k.k'], { k: dark }, 21, 34);
    [17, 28].forEach((x) => layer.rect(x, 33, 2, 1, pink[3]));
    over(layer, (part) => part.map(['.443', '4433', '.432'], tones(PALE), 14, 37));
    over(layer, (part) => { // a candle, held far out in front
      part.map(['..Y..', '.YY..', '.YWy.', '.yWy.', '..y..', '.WWw.', '.WWw.', '.WWw.', '.WWw.', '.WWw.', 'ggggG', '.gGG.'], { Y: gold[4], y: gold[3], W: SNOW, w: white[2], g: gold[2], G: gold[1] }, 34, 25);
      part.map(['3333333.', '4333332.', '.44333..'], tones(PALE), 28, 36);
    });
    over(layer, (part) => { // her lampshade
      part.rect(22, 9, 3, 2, gold[2]);
      for (let row = 0; row < 11; row += 1) {
        const half = 5 + Math.floor(row * 0.6);
        const isBand = row === 0 || row === 10;
        part.rect(23 - half, 11 + row, half * 2 + 1, 1, isBand ? gold[2] : orange[3]);
        part.rect(23 - half, 11 + row, Math.floor(half * 0.8), 1, isBand ? gold[4] : orange[4]);
        part.rect(23 + half - 2, 11 + row, 3, 1, isBand ? gold[1] : orange[2]);
      }
      for (let x = 12; x < 35; x += 2) part.dot(x, 22, gold[2]);
    });
  }

  // ---- a gargoyle on holiday, with a straw hat and a ring for swimming
  function holidayGargoyle(layer, pose) {
    const wing = ['4.........', '43........', '443..44...', '4433443...', '34433333..', '334333332.', '333433332.', '3.3333333.', '.33.33333.', '.3...3333.', '......33..'];
    layer.map(wing, tones(stone), 9, 22);
    layer.map(wing.map((row) => [...row].reverse().join('')), tones(shaded(stone)), 30, 22);
    feet(pose, 17, 26, (x, y, isBack) => {
      layer.map(['.3332..', '333332.', '4343433'], tones(isBack ? shaded(stone) : stone), x - 1, y - 2);
    });
    over(layer, (part) => {
      ball(part, 24, 40, 9, 8, stone);
      part.map(['ll..', 'LlL.', '.LL.'], { l: leaf[3], L: leaf[2] }, 17, 43); // moss
    });
    over(layer, (part) => { // the ring
      const ring = ['...wwwrrrrwwwwrrrr...', '.rrwwwwrrrrwwwwrrrrw.', 'rrrrwwwrrrrwwwwrrrwww', 'RRRRvvvRRRRvvvvRRRvvv', '.RRRvvvvRRRvvvRRRRvv.'];
      part.map(ring, { r: red[3], R: red[2], w: SNOW, v: white[2] }, 14, 37);
    });
    over(layer, (part) => part.map(['.332', '4332', '4332', '433.', '343.'], tones(stone), 12, 34));
    over(layer, (part) => part.map(['332.', '3322', '3322', '.332', '.323'], tones(stone), 33, 34));
    const colors = tones(stone, { X: SNOW, e: OUTLINE, m: pose.mouthOpen ? MOUTH : stone[0] });
    if (pose.eyesClosed) Object.assign(colors, { X: stone[2], e: stone[0] });
    over(layer, (part) => {
      part.map([
        '3................3', '43.44433333333..33', '.44443333333332332', '.44411333331133322', '..44XX13331XX3322.', '..44Xe33333Xe3222.', '..443334443333222.', '..444344k4k433222.', '.4443333333333322.',
        '.443W333333333W22.', '.444WmmmmmmmmmW22.', '..4433333333332222', '...33333322222222.', '.....2222222222...',
      ], colors, 15, 22);
      if (pose.smiling) part.map(['k............k', 'k............k'], tones(stone), 17, 30);
    });
    over(layer, (part) => { // horns, and the hat between them
      part.map(['4....', '43...', '433..', '.433.', '..433'], tones(stone), 11, 14);
      part.map(['....3', '...32', '..322', '.322.', '322..'], tones(stone), 32, 14);
    });
    over(layer, (part) => part.map([
      '......44443333......', '.....4443433332.....', '....444343333332....', '....rrrrrrrrRRRR....', '..444433333333332...', '44443434343333333222', '.222222222222222222.',
    ], tones(gold, { r: red[3], R: red[2] }), 14, 15));
  }

  // ---- three little men in one long coat
  const PEEKING = ['.KKKKKKKK.', 'KKSSSSSSsK', 'KSSESSESsK', 'KSSESSESsK', 'KKrSqqSrsK', '.KKKKKKKK.'];
  function threeInACoat(layer, pose) {
    const sway = { stride: 1, reach: -1 }[pose.legs] || 0;
    const skin = PALETTE.skin;
    feet(pose, 18, 25, (x, y, isBack) => {
      layer.rect(x, y - 4, 4, 4, brown[isBack ? 1 : 2]);
      layer.rect(x - 1, y - 1, 6, 2, black[isBack ? 1 : 2]);
    });
    over(layer, (part) => { // the coat, with one bulge for each of them
      const edges = [[18, 13], [16, 17], [15, 19], [15, 19], [15, 19], [15, 19], [16, 17], [16, 17], [15, 19], [14, 21], [14, 21], [14, 21], [14, 21], [15, 19], [15, 19], [14, 21], [13, 23], [13, 23], [13, 23], [13, 23], [13, 23], [13, 23]];
      edges.forEach(([x, width], row) => {
        const y = 24 + row;
        const shift = row < 8 ? sway : 0;
        part.rect(x + shift, y, width, 1, teal[2]);
        part.rect(x + shift, y, 3, 1, teal[3]);
        part.rect(x + width - 4 + shift, y, 4, 1, teal[1]);
      });
      part.rect(24, 24, 1, 22, teal[0]);
    });
    const faceColors = { K: teal[0], S: skin[3], s: skin[2], E: OUTLINE, q: skin[1], r: pose.smiling ? pink[3] : skin[3] };
    const blink = pose.eyesClosed ? PEEKING.map((row, i) => (i === 2 ? row.replaceAll('E', 'S') : row)) : PEEKING;
    layer.map(blink, faceColors, 19, 29);
    layer.map(blink, { ...faceColors, S: SKIN_TONES.brown[3], s: SKIN_TONES.brown[2], q: SKIN_TONES.brown[0], r: pose.smiling ? pink[1] : SKIN_TONES.brown[3] }, 19, 38);
    [36, 44].forEach((y) => layer.rect(22, y, 2, 1, gold[3]));
    over(layer, (part) => { // arms at two heights, because they belong to two of them
      part.map(['.332', '3322', '3322', '3322', '332.', 'SSs.', 'SS..'], tones(teal, { S: skin[3], s: skin[2] }), 11 + sway, 26);
    });
    over(layer, (part) => {
      part.map(['322.....', '33322...', '.333222b', '...3222b', '......BB'], tones(teal, { b: SKIN_TONES.brown[3], B: SKIN_TONES.brown[2] }), 31, 33);
    });
    over(layer, (part) => { // a walking stick, for looking like a gentleman
      part.map(['.44.', '4..3', '4..3', '4...', '4...', '4...', '4...', '4...', '4...', '4...', '4...', '4...', '4...', '4...'], tones(wood), 38, 35);
    });
    const look = { hair: 'orange', top: 'teal' };
    over(layer, (part) => {
      drawHead(part, look, pose, personColors(look, pose), 18 + sway, 15, false);
      if (pose.mouthOpen) part.rect(22 + sway, 24, 3, 1, MOUTH);
      part.map(['.mm.mm..', 'mmmmmmm.', 'm.....mm'], { m: black[1] }, 20 + sway, 22); // glued on, a little crooked
    });
    over(layer, (part) => part.map(['..KKkkkkkk..', '..KKkkkkkk..', '..KKkkkkkk..', '..pppppppp..', 'KKKKkkkkkkkk'], { K: black[4], k: black[2], p: purple[3] }, 18 + sway, 12));
  }

  // ---- a cursed chest. It bites, but only a little
  const bands = (layer, y, height) => [12, 32].forEach((x) => {
    layer.rect(x, y, 4, height, gold[2]);
    layer.rect(x, y, 1, height, gold[4]);
    layer.rect(x + 3, y, 1, height, gold[1]);
  });
  function cursedChest(layer, pose) {
    const lift = pose.mouthOpen ? 2 : 0;
    feet(pose, 14, 29, (x, y, isBack) => {
      layer.map(['.33..', '3332.', '43434'], tones(isBack ? shaded(wood) : wood), x, y - 2);
    });
    layer.rect(12, 26 - lift, 24, 12 + lift, black[0]); // it is dark in there
    const eye = pose.eyesClosed ? ['.....', '.....', 'yyyyy'] : ['.YYy.', 'YYeey', 'Yyeey', '.yyy.'];
    [16, 27].forEach((x) => layer.map(eye, { y: gold[3], Y: gold[4], e: OUTLINE }, x, 29 - Math.round(lift / 2)));
    over(layer, (part) => { // the box with its lower teeth
      part.rect(10, 36, 28, 11, wood[2]);
      part.rect(10, 36, 28, 1, wood[4]);
      part.rect(10, 37, 28, 3, wood[3]);
      part.rect(10, 43, 28, 1, wood[1]);
      part.rect(10, 46, 28, 1, wood[1]);
      bands(part, 36, 11);
      [17, 21, 25, 29].forEach((x) => part.map(['.W.', 'WWw'], { W: SNOW, w: white[2] }, x, 34));
    });
    over(layer, (part) => { // the lid with the upper ones
      const y = 17 - lift;
      [[13, 22], [11, 26], [10, 28], [9, 30], [9, 30], [9, 30], [9, 30], [9, 30]].forEach(([x, width], row) => {
        part.rect(x, y + row, width, 1, wood[row < 2 ? 4 : row < 5 ? 3 : 2]);
      });
      part.rect(9, y + 8, 30, 1, wood[1]);
      bands(part, y + 1, 8);
      [12, 17, 22, 27, 32].forEach((x) => part.map(['WWWw', '.Ww.'], { W: SNOW, w: white[2] }, x, y + 9));
    });
    over(layer, (part) => { // tongue
      const out = pose.smiling ? 2 : 0;
      part.rect(22, 35, 6, 6 + out, pink[2]);
      part.rect(23, 41 + out, 4, 1, pink[2]);
      part.rect(22, 35, 2, 6 + out, pink[3]);
      part.rect(25, 35, 1, 5 + out, pink[1]);
    });
    layer.map(['yYYyy', 'yYkyg', 'yykyg', '.ygg.'], { y: gold[3], Y: gold[4], g: gold[2], k: OUTLINE }, 22, 18 - lift); // the lock
  }

  // ---- two who are nearly like everybody else: a count with a beetroot, and a fairy with far too many teeth
  ITEMS.taleBeetroot = rowsItem(12, 4, {
    r: red[3], W: SNOW, l: leaf[2], L: leaf[3], g: leaf[4], 4: pink[2], 3: pink[1], 2: pink[0], 1: purple[0],
  }, [
    '..Wr.........', '....r........', '....W...LL...', '....r.L.lLg..', '....W.lLlL...', '....rL.lll...', '....W.l33....', '...443333l...', '..4433333322.', '..4333333322.', '..4333333222.', '...33333222..', '....332222...', '......21.....', '......1......',
  ]);
  const batCape = (brush) => {
    [[-4, 1, 1, 10], [-3, 3, 1, 8], [-2, 5, 2, 6]].forEach(([x, y, width, height], i) => { // a collar like two wings
      const color = i === 0 ? black[1] : red[i];
      brush(x, y, width, height, color);
      brush(12 - x - width, y, width, height, color);
    });
    for (let row = 0; row < 12; row += 1) {
      const wide = Math.min(5, 2 + Math.floor(row / 2));
      brush(-wide, 11 + row, 12 + wide * 2, 1, black[1]);
      if (row > 1) brush(3 - wide, 11 + row, 6 + wide * 2, 1, red[1]);
      if (row > 1) brush(3 - wide, 11 + row, 2, 1, red[2]);
    }
    [-5, -2, 1, 9, 12, 15].forEach((x) => brush(x, 23, 2, 1, black[1])); // the hem of a bat
  };
  const vampireFace = (brush, pose) => {
    brush(3, 0, 6, 1, black[4]);
    brush(5, 3, 3, 1, black[3]);
    brush(6, 4, 1, 1, black[3]);
    if (pose.mouthOpen) brush(5, 8, 3, 1, MOUTH);
    [5, 7].forEach((x) => brush(x, 9, 1, 1, SNOW));
    [[0, 5, 1, 2], [-1, 4, 1, 2]].forEach(([x, y, width, height]) => brush(x, y, width, height, PALE[2])); // a pointed ear
  };
  const countFront = (brush) => {
    brush(4, 10, 5, 6, SNOW);
    brush(8, 10, 1, 6, white[2]);
    brush(4, 10, 5, 1, red[2]);
    brush(6, 11, 1, 2, red[3]);
    brush(1, 11, 3, 6, purple[1]);
    brush(9, 11, 2, 6, purple[0]);
  };

  ITEMS.taleMolar = rowsItem(12, 1, tones(white), [
    '.444...443.', '44444444433', '44444444432', '44444444432', '44444444332', '.444444432.', '.444333432.', '.443...332.', '.443...332.', '..43...32..', '..4....3...',
  ], GUEST_CHILD_HAND);
  const WING = ['.444.....', '44444....', '434444...', '4334444..', '.43334444', '..4433344', '...444444', '.44333344', '4333344..', '43344....', '.44......'];
  const fairyWings = (brush) => WING.forEach((row, y) => [...row].forEach((letter, x) => {
    if (letter === '.') return;
    [x - 8, 19 - x].forEach((place) => brush(place, y + 5, 1, 1, letter === '4' ? blue[4] : SNOW));
  }));
  HATS.taleToothCrown = (brush) => {
    brush(1, 0, 10, 2, gold[3]);
    brush(1, 0, 5, 1, gold[4]);
    [1, 9].forEach((x) => brush(x, -1, 2, 1, gold[3]));
    brush(4, -4, 4, 3, SNOW);
    brush(7, -3, 1, 2, white[2]);
    brush(4, -1, 1, 1, SNOW);
    brush(7, -1, 1, 1, white[2]);
  };
  const toothNecklace = (brush) => {
    [3, 5, 7].forEach((x, i) => brush(x, i === 1 ? 12 : 11, 1, 2, SNOW));
  };

  // ---------------------------------------------------------------- who comes, with what, and what happened then
  addGuest('tales', {
    name: 'Hulda Underbridge', look: { animal: trollUnderBridge }, voice: { voice: 'hazel', tone: -4.8, mark: 'build' },
    quest: {
      words: 'My bridge ends in the middle of the river, Your Majesty! May I have some more wood?',
      thanks: 'Good! The fish were tired of catching people.', sorry: 'Then people must jump the rest. Or bring a towel.', change: { wood: -4, people: 6 },
    },
    story: `series | 5 | odd | often
Now it is too long, Your Majesty. It ends in a kitchen! May I ask for a toll there? | One pancake for each crossing! It is on the way. | Then everybody gets a free breakfast. Poor woman. | b6 p-1
Everybody says hello to me now, Your Majesty. Me, a troll! May I growl once a day? | Grrr! ...Oh no. Are you all right? Do sit down. | Then I will wave. But with a very angry face. | g4 b-1`,
  });

  addGuest('tales', {
    name: 'Count Jasper Beetroot', rank: 'noble', voice: { voice: 'quill', tone: -3.8, mark: 'hush' },
    look: { skin: 'pale', hair: 'black', top: 'black', legs: 'black', back: batCape, front: countFront, face: vampireFace, item: 'taleBeetroot' },
    quest: {
      words: 'I only drink beetroot juice, Your Majesty, I swear! May I work in your field at night?',
      thanks: 'Ah! If you hear digging at midnight, it is just me.', sorry: 'Then I must ask a carrot. How low I have fallen.', change: { bread: 5, gold: -10 },
    },
    story: `varied | 5 | odd | often
Garlic bread on your table, Your Majesty! May I hide behind the throne till it is gone? | You ate it ALL? For me? My hero! Please breathe that way. | Then I will hang from the lamp again. It is fine. | g4 b-2
No mirror will show me, Your Majesty. Tell me, as a friend: is my hair all right? | Thank goodness! I have worried for three hundred years. | I knew it! Since when? Since WHEN? | g3
I cannot sleep at noon, Your Majesty. The birds are so happy! May I have thicker curtains? | Black ones, please! With small bats on them. | Then I sleep in the cupboard, between the coats. | g-3 b5`,
  });

  addGuest('tales', {
    name: 'Juno the Small Moon', look: { animal: smallMoon }, voice: { voice: 'mira', tone: 7, mark: 'shimmer' },
    quest: {
      words: 'I leaned out to look at you, Your Majesty, and fell down. May I have a very long ladder?',
      thanks: 'Thank you! Please hold it. It wobbles near the clouds.', sorry: 'Then I will shine down here. In your bedroom.', change: { wood: -4, gold: 30 },
    },
    story: `series | 4 | odd | sometimes
The ladder was one step too short, Your Majesty. Could all your guards throw me, please? | One... two... three... Wheeeee! | Then the owls must read without a lamp tonight. | b-1 p3
I am up again, Your Majesty! I only came to ask: may I look in at your window at night? | You snore so nicely. All the stars listen. | Then close the curtains. I am small, but curious. | g4
On Friday I will be big and round, Your Majesty! May everybody stay up late and look? | I will wear my best light! Bring cake. | Then I will be round all by myself. | p4 b-2`,
  });

  addGuest('tales', {
    name: 'Knut Rattleby', look: { animal: coldSkeleton }, voice: { voice: 'quill', tone: 2.75, mark: 'squirrel' },
    quest: {
      words: 'The wind blows right through me, Your Majesty! May I have some wool for a jumper?',
      thanks: 'Listen! My teeth have stopped. ...No, there they go.', sorry: 'Then I will run in circles. Clack, clack, clack.', change: { gold: -20, people: 4 },
    },
    story: `series | 5 | odd | often
I tried hot soup, Your Majesty, but it all ran into my socks. May I have thicker soup? | Mashed potatoes! They stay where you put them. | Well, at least my feet were warm for once. | b-3 w5
I danced to get warm, and one bone flew off! A dog has it now. May your guards ask him? | Good dog! ...Good dog? ...He is running away with me! | Then he may keep it. I have two hundred more. | p3`,
  });

  addGuest('tales', {
    name: 'Fenella Molar', voice: { voice: 'hazel', tone: 6.1, mark: 'pouch' },
    look: { build: 'child', hair: 'pink', style: 'braids', top: 'teal', skirt: true, back: fairyWings, front: toothNecklace, hat: 'taleToothCrown', item: 'taleMolar' },
    quest: {
      words: 'I have nine thousand teeth at home, Your Majesty, and no idea why. May I keep some here?',
      thanks: 'I pay rent! One coin a day, under your pillow.', sorry: 'Then I go on sleeping on them. Ouch. And ouch.', change: { wood: -2, people: 2 },
    },
    story: `changer | 5 | odd | sometimes |  | gold
This one is from a giant, Your Majesty! It does not fit under any pillow. May I roll it in? | Mind the hole in it. He loved sweets. | Then I must take it back. He bites, you know. | g6 w-2
I built a wall of teeth, Your Majesty. So white! But it bites the milkman. May I keep it? | I will teach it to say good morning first. | Then it becomes a piano. It has all the keys. | w6 p-2`,
  });

  addGuest('tales', {
    name: 'Ingrid Insole', look: { animal: bootHouse }, voice: { voice: 'hazel', tone: 2.6, mark: 'boot' },
    quest: {
      words: 'I live in a giant\'s left boot, Your Majesty, and it rains in! May I have a roof?',
      thanks: 'Dry at last! Now only the smell is left.', sorry: 'Then I go on cooking in the rain. My soup never ends.', change: { wood: -3, people: 4 },
    },
    story: `series | 5 | odd | sometimes
Somebody tried on my house last night, Your Majesty! May I put up a sign? | "This is a home. Please take out your foot." | Then I will tickle the next foot. | w-1 g4
I found the right boot, Your Majesty! It has a lake view. May my sister move in? | Now we can walk to town together. Left, right, left! | Then she must go on living in a glove. | g4 p2 w-1`,
  });

  addGuest('tales', {
    name: 'Hubert Toadstool', look: { animal: toadstoolFamily }, voice: { voice: 'dwarf', tone: 5, mark: 'hop' },
    quest: {
      words: 'A lady with a frying pan is following us, Your Majesty. May we live in your cellar?',
      thanks: 'Come, boys! It is dark, wet and smelly. Paradise!', sorry: 'Walk on, boys. And stop smelling so good.', change: { people: 3, bread: -1 },
    },
    story: `once | 6 | odd | sometimes
My boys stood in a circle, Your Majesty, and now fairies dance in it! May they go on? | They pay well, but in very, very small coins. | Stand in a square, boys. Fairies hate corners. | g5 b-2`,
  });

  addGuest('tales', {
    name: 'Fenwick Furlong', look: { animal: politeWolf }, voice: { voice: 'quill', tone: -4.6, mark: 'hound-ask' },
    quest: {
      words: 'At full moon I turn into a very polite man, Your Majesty. It is awful! May I hide here?',
      thanks: 'Quick, lock the door! ...Please. Oh no, it has begun!', sorry: 'Then I must walk the streets and hold doors open.', change: { gold: 30, bread: -2 },
    },
    story: `same | 7 | odd | sometimes
Last time I wrote nine thank-you letters, Your Majesty. It is full moon again! May I hide? | Do not open, even if I ask nicely. I WILL ask nicely. | Then excuse me. Aroo... I mean, good evening. | p3 g1`,
  });

  addGuest('tales', {
    name: 'Frank Glassby', look: { animal: honestMirror }, voice: { voice: 'quill', tone: 4.3 },
    quest: {
      words: 'I always tell the truth, Your Majesty, so nobody keeps me long. May I hang in your hall?',
      thanks: 'A good choice! Your crown is on back to front.', sorry: 'That is fair. You also have egg on your chin.', change: { gold: 20, people: -1 },
    },
    story: `varied | 5 | odd | often
Your guards asked me who is the strongest, Your Majesty. It is the cook. May I tell them? | They cried, all six. Then she gave them cake. | Then I say nothing. But my face says it all. | b6 p-2
People pay me for kind words, Your Majesty. I have none! May I take coins to be quiet? | One of them has paid me twice already! | Then: brave hat, two left shoes, odd socks. Next! | g7 p-2
A pale count looked into me, Your Majesty, and I only saw a beetroot! Am I broken? | Then polish me, please. With the soft cloth. | Then it was a very elegant beetroot. | b5 g-2`,
  });

  addGuest('tales', {
    name: 'Fridolin Flurry', look: { animal: worriedSnowman }, voice: { voice: 'quill', tone: 7.3, mark: 'sneeze' },
    quest: {
      words: 'Everybody talks about spring, Your Majesty. I have never met her. May I stay and say hello?',
      thanks: 'Lovely! I hope she is a cool person, like me.', sorry: 'Then I will leave her a carrot and a short letter.', change: { people: 3, wood: -1 },
    },
    story: `gamble | 6 | odd | sometimes
I met spring, Your Majesty! She put a bee on my nose. May I stay for summer, too? | I will need a fan. And eleven carts of ice. | Then please tell me how the year ends. | p3 w-1
I became a lake in your hall, Your Majesty! The children built me again. May I stay? | This time I will sit on a towel. Promise! | You are right. I still feel a bit thin in the middle. | g-5 p2`,
  });

  addGuest('tales', {
    name: 'Jellaby of the Jar', look: { animal: jamGenie }, voice: { voice: 'octopus', tone: 3, mark: 'egg' },
    quest: {
      words: 'You opened my jar, Your Majesty! You get three wishes, but only about jam. All right?',
      thanks: 'Wish one: jam! A classic. I expected nothing less.', sorry: 'Then please close the lid. It is windy out here.', change: { bread: 5, gold: -5 },
    },
    story: `series | 4 | odd | sometimes
Wish two, Your Majesty! I can put jam on your bread, or on EVERYTHING. Everything, yes? | Done! Do not lean on anything until Sunday. | Bread it is. You live a wild life, Your Majesty. | b8 p-2
Last wish, Your Majesty! My jar is empty now and it echoes. Will you wish me a big one? | With two rooms! One for me and one for the jam. | Then I move in with the mustard. She is very sharp. | g-3 b6`,
  });

  addGuest('tales', {
    name: 'Gloria Glimmer', look: { animal: lampGhost }, voice: { voice: 'spirit', tone: 3.5, volume: 0.7 },
    quest: {
      words: 'People have seen a ghost here, Your Majesty! I am so scared. May I sleep in your room?',
      thanks: 'Thank you! I need no bed. I will just hang over the chair.', sorry: 'Then I will shut my eyes. No! It is dark in there too!', change: { wood: -2, people: 4 },
    },
    story: `series | 5 | odd | often
I met a ghost last night, Your Majesty! In the hall mirror! Shall I tell it to go home? | I told it! It told me the same. At the same time! | You are right. It looked more afraid than I was. | g3
The children want to learn how to be brave, Your Majesty. From ME! May I teach them? | Lesson one: hide behind somebody bigger. | Good. To be honest, I am a bit afraid of them. | p3 b-1`,
  });

  addGuest('tales', {
    name: 'Gordon Drizzle', look: { animal: holidayGargoyle }, voice: { voice: 'dwarf', tone: -3.5, mark: 'bell' },
    quest: {
      words: 'I have spat rain off the church roof for 400 years, Your Majesty. May I have a week off?',
      thanks: 'I will send you a card! It will be made of stone.', sorry: 'Back up I go, then. Rain at three, as always.', change: { wood: 4, people: -1 },
    },
    story: `collector | 7 | odd | sometimes
I am back from the sea, Your Majesty. I swim like a stone! Do you want this shell? | Hold it to your ear. That is me, snoring. | Then the pigeons will get it. They get everything. | w5 g-1
A bucket does my job now, Your Majesty, and does it better! May I stay on holiday? | Hooray! Please turn me over. This side is done. | Then I must have a word with that bucket. | w4 p1`,
  });

  addGuest('tales', {
    name: 'Hob, Nob and Jib', look: { animal: threeInACoat }, voice: { voice: 'quill', tone: 5.75, mark: 'step1' },
    quest: {
      words: 'We are three men and we have only one coat, Your Majesty! May we have two more?',
      thanks: 'Hooray! ...But now nobody is tall! Quick, back in!', sorry: 'All right. But tomorrow Jib is the feet again.', change: { gold: -20, people: 5 },
    },
    story: `varied | 5 | odd | often
My belly and my feet had a fight, Your Majesty. Now we walk in circles! May we have a bench? | Ahh! Everybody sit down. Not on ME, Nob! | Then I go on standing on Nob. Sorry, Nob. | w-3 g5
We can look over your gate and under it, all at once, Your Majesty! May we guard it? | And through it! Nob has his own little window. | A shame! Jib has already polished our shoes. | g-3 p4
It is Jib's birthday, Your Majesty! He is the feet. May he have a cake, but very low down? | Blow, Jib, blow! ...Oh. There goes my shoelace. | Then we will buy him a bun and pass it down. | b-3 g5`,
  });

  addGuest('tales', {
    name: 'Ignatius Lock', look: { animal: cursedChest }, voice: { voice: 'tortoise', tone: -3, mark: 'chest' },
    quest: {
      words: 'I am a cursed chest, Your Majesty. I bite, but only a little! May I guard your gold?',
      thanks: 'Your gold is safe now. Even from you!', sorry: 'I understand. It is the tongue, is it not?', change: { gold: -20, people: 3 },
    },
    story: `gamble | 5 | odd | sometimes
A thief put his hand in me, Your Majesty, and left all this behind! Shall we keep it? | He also left a glove. It was delicious. | Then I will spit it out by the gate. Ptoo. | g10 p-1
I ate some gold last night, Your Majesty. Only the top layer! Do you forgive me? | You are sweet! No, no, I will not taste. I promise. | Then I will cough. Hem! Look, a button! | g-6 p2`,
  });
}
