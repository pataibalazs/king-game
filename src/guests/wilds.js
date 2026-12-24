// Guests from the wild: plants, weather, mountains and small animals. Nearly all of them have a body of their own.
// Every creature faces right and stands on y = 49.
{
  const { stone, wood, plaster, dirt, leaf, red, blue, gold, green, orange, purple, brown, black, white, grey, pink, teal, rose, warm } = PALETTE;
  const FLOOR = 49;
  const SNOW = '#ffffff';
  const MOUTH = '#7a1f2e';

  // The five tones of a ramp under the digits 0-4. k is the dark of the outline, for lines inside a drawing.
  const tones = (ramp, more = {}) => ({ ...Object.fromEntries(ramp.map((color, i) => [i, color])), k: OUTLINE, W: SNOW, ...more });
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
  const swayOf = ({ legs }) => ({ stride: 1, reach: -1 }[legs] || 0);

  // Two eyes, one square wide and two high like those of the people. The upper square closes.
  function eyes(layer, pose, xs, y, lid) {
    xs.forEach((x) => {
      layer.rect(x, y, 1, 2, OUTLINE);
      if (pose.eyesClosed) layer.dot(x, y, lid);
    });
  }

  // ---- a cactus who sells balloons. He began with ninety
  const BALLOON = ['..3333..', '.344333.', '34433332', '34333332', '33333332', '33333322', '.333322.', '..3322..', '...33...', '..2..2..'];
  function cactusColumn(layer, x, y, width, height, round) {
    for (let row = 0; row < height; row += 1) {
      const cut = Math.max(0, round - row);
      for (let i = cut; i < width - cut; i += 1) {
        const rib = [3, 4, 3, 2][i % 4];
        layer.dot(x + i, y + row, leaf[i >= width - 2 ? 1 : rib]);
      }
    }
  }
  function balloonCactus(layer, pose) {
    const sway = swayOf(pose);
    const hand = [35, 25];
    [[29, 6, red], [37, 3, gold], [37, 14, blue]].forEach(([x, y, ramp], i) => {
      const lean = x - sway * (i === 1 ? 2 : 1);
      layer.line(hand[0], hand[1], lean + 3, y + 9, white[2]);
      layer.map(BALLOON, tones(ramp), lean, y);
    });
    layer.line(10, 28, 7, 25, white[2]); // this one went pop
    layer.line(7, 25, 6, 31, white[2]);
    layer.map(['3.32', '3332', '.33.', '3.32', '...3'], tones(purple), 5, 31);
    feet(pose, 17, 24, (x, y, isBack) => {
      layer.rect(x, y - 1, 5, 2, brown[isBack ? 1 : 2]);
    });
    cactusColumn(layer, 10, 28, 5, 11, 1);
    layer.rect(12, 35, 7, 4, leaf[2]);
    layer.rect(12, 35, 6, 1, leaf[4]);
    cactusColumn(layer, 32, 24, 5, 12, 1);
    layer.rect(28, 32, 6, 4, leaf[2]);
    layer.rect(29, 32, 4, 1, leaf[4]);
    over(layer, (part) => cactusColumn(part, 16, 24, 14, 20, 3));
    [[15, 29], [30, 28], [9, 32], [37, 29], [31, 40], [15, 41], [9, 36]].forEach(([x, y]) => layer.dot(x, y, SNOW)); // spines
    [[18, 40], [23, 27], [27, 39], [12, 31], [34, 28], [22, 39]].forEach(([x, y]) => layer.dot(x, y, SNOW));
    [[19, 30], [25, 30]].forEach(([x, y]) => {
      layer.rect(x, y, 4, 4, pose.eyesClosed ? leaf[3] : SNOW);
      if (pose.eyesClosed) layer.rect(x, y + 2, 4, 1, OUTLINE);
      else layer.rect(x + 2, y, 2, 2, OUTLINE); // he looks up to them
    });
    if (pose.mouthOpen) layer.rect(22, 36, 4, 2, MOUTH);
    else if (pose.smiling) layer.map(['k....k', '.kkkk.'], { k: OUTLINE }, 21, 35);
    else layer.map(['.kkk.', 'k...k'], { k: OUTLINE }, 22, 36);
    over(layer, (part) => part.map(['.33.33.', '3443443', '.34y43.', '3433443', '.32.32.'], tones(pink, { y: gold[3] }), 19, 20));
    over(layer, (part) => { // the pot
      part.rect(14, 41, 18, 2, orange[3]);
      part.rect(14, 41, 8, 1, orange[4]);
      part.rect(16, 43, 14, 4, orange[2]);
      part.rect(16, 43, 3, 4, orange[3]);
      part.rect(27, 43, 3, 4, orange[1]);
    });
  }

  // ---- a dandelion who is afraid of every breath
  const TOOTHED_LEAF = ['..........33', '........3.32', '......333322', '....3.33222.', '..3.333322..', '..33332212..', '.33332212...', '3333212.1...', '33222.1.....', '222.1.......'];
  function dandelion(layer, pose) {
    const sway = swayOf(pose);
    feet(pose, 18, 26, (x, y, isBack) => layer.map(['.33.', '3332', '32.2'], tones(isBack ? shaded(wood) : wood), x, y - 2));
    layer.rect(23, 30, 3, 17, green[2]);
    layer.rect(23, 30, 1, 17, green[3]);
    over(layer, (part) => part.map(TOOTHED_LEAF, tones(green), 11, 37 - 1)); // a skirt of leaves
    over(layer, (part) => part.map(TOOTHED_LEAF, tones(shaded(green)), 25, 36, true));
    const top = 17;
    const center = 24 + sway;
    for (let y = 3; y < 32; y += 1) {
      for (let x = 9; x < 40; x += 1) {
        const dx = x + 0.5 - center;
        const dy = y + 0.5 - top;
        const angle = Math.atan2(dy, dx);
        const distance = Math.hypot(dx, dy);
        const spoke = Math.cos(angle * 18);
        if (distance > (spoke > 0.35 ? 12.6 : 11.4)) continue;
        const isBetween = distance > 9 && spoke < -0.3;
        const light = dx + dy * 1.2;
        const tone = isBetween ? (light > 5 ? 1 : 2) : light > 9 ? 2 : light > 2 ? 3 : 4;
        layer.dot(x, y, white[tone]);
      }
    }
    [[17, 9], [23, 7], [30, 10], [15, 21], [33, 20], [27, 26], [20, 26]].forEach(([x, y]) => layer.map(['.2.', '212', '.2.'], tones(white), x - 1 + sway, y - 1));
    [[20, 15], [27, 15]].forEach(([x, y]) => {
      const left = x + sway;
      layer.rect(left, y, 3, 4, OUTLINE);
      if (pose.eyesClosed) layer.rect(left, y, 3, 3, white[3]);
      else layer.rect(left + 1, y, 1, 2, SNOW);
    });
    [18, 31].forEach((x) => layer.rect(x + sway, 20, 2, 1, pink[3]));
    if (pose.mouthOpen) layer.rect(24 + sway, 21, 2, 3, MOUTH);
    else if (pose.smiling) layer.map(['k..k', '.kk.'], { k: OUTLINE }, 23 + sway, 21);
    else layer.map(['.kk.', 'k..k'], { k: OUTLINE }, 23 + sway, 21);
    over(layer, (part) => part.map(['4333333332', '.333333322', '.....332..', '.....332..', '.....3.2..'], tones(red), 20, 30));
    layer.map(['W.W.W', '.WWW.', '..w..', '..w..', '..n..'], { W: SNOW, w: white[1], n: wood[2] }, 39, 5 + sway); // one is away already
    over(layer, (part) => part.map(['.....33', '....332', '.3.332.', '.33332.', '.33322.', '3.332..', '.332...'], tones(green), 32, 27));
    over(layer, (part) => part.map(['.....33', '....332', '.3.332.', '.33332.', '.33322.', '3.332..', '.332...'], tones(green), 10, 27, true));
  }

  // ---- a volcano who tries very hard to stay calm. She has a cork
  const LAVA_ROCK = ['#2e1b30', '#4b3547', '#70535e', '#967774', '#b99c88'];
  function calmVolcano(layer, pose) {
    const lift = pose.smiling ? 3 : pose.mouthOpen ? 1 : 0;
    const lava = tones(orange, { y: gold[3], Y: gold[4] });
    const rock = LAVA_ROCK;
    feet(pose, 15, 27, (x, y, isBack) => layer.map(['.33333.', '3333332'], tones(isBack ? shaded(rock) : rock), x, y - 1));
    for (let y = 19; y < 48; y += 1) {
      const half = 7 + Math.floor((y - 20) * 0.33 + Math.max(0, y - 36) * 0.14);
      for (let x = -half; x < half; x += 1) {
        const across = (x + half) / (half * 2);
        const wobble = ((y >> 2) % 2) * 0.07;
        const tone = across < 0.13 + wobble ? 4 : across < 0.5 - wobble ? 3 : across < 0.82 + wobble ? 2 : 1;
        layer.dot(24 + x, y, rock[tone]);
      }
    }
    layer.map([
      'yYYyyyyyyyyyy3', 'yYYyyyyyyyyy33', 'yyy3yyy33yy332', '3y3.3yy3.33.32', '33..33y3.33.3.', '.3...333..3.2.', '.3...33...3...', '.2...33...2...', '.....3........', '.....2........',
    ], lava, 17, 18);
    layer.map(['3..', '33.', '.33', '.3.', '33.', '3..'], lava, 32, 40);
    layer.map(['..3', '.33', '33.', '3..'], lava, 13, 42);
    [[12, 9, -1], [32, 8, 1]].forEach(([x, y, side]) => layer.map(['..WWw.', '.WWWWw', 'WWWWww', '.wwww.'], { W: SNOW, w: white[1] }, x - 4 * (side < 0) + side * lift, y + 5 - lift));
    over(layer, (part) => {
      const y = 9 - lift;
      if (lift > 1) part.rect(20, 18, 8, 2, gold[4]);
      part.rect(18, y, 12, 4, wood[4]);
      part.rect(19, y + 4, 10, 6, wood[4]);
      part.rect(26, y, 4, 4, wood[3]);
      part.rect(25, y + 4, 4, 6, wood[3]);
      part.rect(18, y, 8, 1, plaster[3]);
      [[20, 2], [23, 5], [27, 3], [21, 8], [26, 8]].forEach(([x, down]) => part.dot(x, y + down, wood[2]));
    });
    [[17, 31], [26, 31]].forEach(([x, y], i) => {
      layer.rect(x, y, 5, 4, pose.eyesClosed ? rock[3] : SNOW);
      if (pose.eyesClosed) layer.rect(x, y + 3, 5, 1, OUTLINE);
      else layer.rect(x + 2, y + 1, 2, 2, OUTLINE);
      layer.map(i === 0 ? ['kk....', '.kkkk.', '...kkk'] : ['....kk', '.kkkk.', 'kkk...'], { k: OUTLINE }, x - (i === 0 ? 1 : 0), y - 3);
    });
    [12, 32].forEach((x) => layer.map(['.33.', '3443', '.33.'], tones(red), x, 36));
    if (pose.mouthOpen) layer.map(['kkkkkkkkkkk', 'kmmmmmmmmmk', 'kmmmmmmmmmk', '.kkkkkkkkk.'], { k: OUTLINE, m: MOUTH }, 18, 37);
    else if (pose.smiling) layer.map(['kk.......kk', 'kWkkkkkkkWk', 'kWWWWWWWWWk', '.kmmmmmmmk.', '..kkkkkkk..'], { k: OUTLINE, W: SNOW, m: MOUTH }, 18, 35);
    else layer.map(['k.........k', 'kkkkkkkkkkk', 'kWWkWWkWWWk', 'kWWkWWkWWWk', '.kkkkkkkkk.'], { k: OUTLINE, W: SNOW }, 18, 36);
    over(layer, (part) => { // tea, against excitement
      part.map(['.3333', '33332'], tones(rock), 34, 42);
      part.map(['tttttt..', 'WWWWWwbb', 'bbbbbB.b', 'WWWWWw.b', 'bbbbbBbb', '.WWWw...'], { W: SNOW, w: white[2], b: blue[3], B: blue[2], t: gold[2] }, 36, 37);
    });
    over(layer, (part) => part.map(['..33..', '.3332.', '.3322.', '333222', '..11..', '..11..'], tones(leaf, { 1: wood[1] }), 8, 30));
  }

  // ---- a chameleon who has been a picnic since May
  const CHECKS = [[SNOW, white[2]], [pink[3], pink[2]], [red[2], red[1]]];
  function checked(layer, rows, left, top, colors = {}) {
    rows.forEach((row, y) => [...row].forEach((letter, x) => {
      if (letter === '.') return;
      const across = Math.floor((left + x) / 2) % 2;
      const down = Math.floor((top + y) / 2) % 2;
      layer.dot(left + x, top + y, colors[letter] ?? CHECKS[across + down][letter === 'b' ? 1 : 0]);
    }));
  }
  function picnicChameleon(layer, pose) {
    const [back, front] = FOOT_STEPS[pose.legs];
    [[14, back, true], [26, front, true], [17, front, false], [29, back, false]].forEach(([x, [across, up], isFar]) => {
      const left = x + across;
      layer.rect(left, 42, 3, 6 - up, red[isFar ? 1 : 2]);
      layer.map(['.33.', '33.33'], { 3: red[isFar ? 1 : 2] }, left - 1, 48 - up);
    });
    checked(layer, [
      '...aaaaa....', '.aaaaaaaaa..', '.aaa...aaaa.', 'aaa.....aaa.', 'aa..aaa..aa.', 'aa.aaaaa.aab', 'aa.aa.aa.abb', 'aaa...aa.bb.', '.aaaaaaabbb.', '..aaaaabbb..',
    ], 5, 26);
    over(layer, (part) => checked(part, [
      '..................aaaa..........', '.................aaaaaa.........', '................aaaaaaaaa.......', '................aaaaaaaaaaa.....', '................aaaaaaaaaaaa....', '....aaaaaaaa...aaaaaaaaaaaaaa...', '..aaaaaaaaaaaaaaaaaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'aaaaaaaaaaaaaaaaaaaaaaaakkkkkkkk', 'aaaaaaaaaaaaaaaaaaaaaabbbbbbbbb.', 'aaaaaaaaaaaaaaaaaaaaabbbbbbbb...', '.aaaaaaaaaaaaaaaaabbbbbbbb......', '..bbbbbbbbbbbbbbbbbbb...........', '....bbbbbbbbbbbb................',
    ], 11, 29, { k: OUTLINE }));
    over(layer, (part) => {
      part.map(['.3333.', '344333', '343333', '333333', '333332', '.3322.'], tones(gold), 32, 31);
      if (pose.eyesClosed) part.rect(33, 34, 4, 1, OUTLINE);
      else {
        part.rect(34, 32, 3, 4, SNOW);
        part.rect(35, 33, 2, 2, OUTLINE);
      }
    });
    if (pose.mouthOpen) layer.rect(36, 39, 5, 2, MOUTH);
    if (pose.smiling) layer.map(['k.', '.k'], { k: OUTLINE }, 32, 37);
    over(layer, (part) => { // people put things on him
      part.map(['....rr....', '...rRrr...', '..WWWWWw..', '.WWWWWWWw.', '.pppppppd.', '.nnnnnnnN.', '.pppppppd.', 'ZZZZZZZZZz', '.zzzzzzzz.'], { r: red[3], R: red[4], W: SNOW, w: white[2], p: plaster[4], d: plaster[2], n: pink[2], N: pink[1], Z: SNOW, z: white[1] }, 16, 25);
    });
    const step = swayOf(pose); // and the ants have found him
    layer.map(['.rR.....', '.rr.....', 'kkkk.kkk', '.k.k..k.'], { k: OUTLINE, r: red[3], R: red[4] }, 3 + Math.max(0, step), 46);
  }

  // ---- a caterpillar, next in line for wings
  const SHOES = [
    ['rrr..', 'rrrr.', 'WWWWW'], ['bb...', 'bWbb.', 'bbbbb'], ['yy...', 'yyyy.', 'YYYYY'], ['ppW..', 'pppp.', 'PPPPP'], ['gg...', 'gWgg.', 'kkkkk'], ['vvv..', 'vvvv.', 'VVVVV'],
  ];
  function formCaterpillar(layer, pose) {
    const shoe = { r: red[3], W: SNOW, b: blue[3], y: gold[3], Y: gold[1], p: pink[3], P: pink[1], g: teal[3], k: teal[1], v: purple[3], V: purple[1] };
    const segments = [[9, 39], [16, 37], [23, 39], [28, 34]];
    const beat = ['stand', 'pass'].includes(pose.legs) ? 0 : 1;
    [3, 8, 13, 18, 23, 28].forEach((x, i) => over(layer, (part) => {
      const y = FLOOR - 2 - (beat && i % 2 === 0 ? 1 : 0);
      part.rect(x + 1, y - 3, 2, 3, leaf[1]);
      part.map(SHOES[i], shoe, x, y);
    }));
    segments.forEach(([x, y], i) => over(layer, (part) => {
      const ramp = i % 2 === 0 ? leaf : [leaf[0], leaf[2], leaf[3], leaf[4], gold[4]];
      ball(part, x, y - (beat && i === 1 ? 1 : 0), 5.4, 5.6, ramp);
    }));
    over(layer, (part) => {
      part.line(25, 17, 23, 12, leaf[1]);
      part.line(33, 17, 35, 12, leaf[1]);
      part.map(['.33.', '3433', '3332', '.32.'], tones(red), 21, 8);
      part.map(['.33.', '3433', '3332', '.32.'], tones(red), 34, 8);
      ball(part, 29, 23, 8, 7.5, leaf);
    });
    const glass = pose.eyesClosed ? leaf[4] : SNOW;
    [24, 31].forEach((x) => {
      layer.map(['.yyyy.', 'yWWWWy', 'yWWWWy', 'yWWWWy', '.yyyy.'], { y: gold[2], W: glass }, x, 19);
      if (pose.eyesClosed) layer.rect(x + 1, 21, 4, 1, OUTLINE);
      else layer.rect(x + 3, 20, 1, 2, OUTLINE);
    });
    layer.rect(30, 21, 1, 1, gold[2]);
    if (pose.mouthOpen) layer.rect(29, 26, 4, 2, MOUTH);
    else layer.map(pose.smiling ? ['k.....k', '.kkkkk.'] : ['.......', '..kkkk.'], { k: OUTLINE }, 28, 25);
    over(layer, (part) => part.map([
      'WWWWWWWWW', 'WttttttWW', 'WWWWWWWWW', 'WttttWttW', 'WWWWWWWWW', 'WttWWrrrW', 'WWWWWrrrW', 'WttWWrrrW', 'WWWWWWWWW',
    ], { W: SNOW, t: white[1], r: red[2] }, 34, 30));
    over(layer, (part) => part.map(['.332', '3332', '.332'], tones(leaf), 32, 34));
  }

  // ---- an old tree with many tenants
  function landlordTree(layer, pose) {
    const sway = swayOf(pose);
    const bark = tones(wood, { l: leaf[3], L: leaf[2] });
    feet(pose, 14, 25, (x, y, isBack) => layer.map(['...3333..', '.3333333.', '33.333.33'], tones(isBack ? shaded(wood) : wood), x, y - 2));
    layer.rect(16, 24, 16, 24, wood[3]);
    layer.rect(16, 24, 2, 24, wood[4]);
    layer.rect(28, 24, 4, 24, wood[2]);
    [[19, 45, 2], [26, 45, 3], [30, 41, 3], [22, 44, 2], [30, 27, 3]].forEach(([x, y, height]) => layer.rect(x, y, 1, height, wood[1]));
    layer.line(31, 32, 39, 28, wood[2]); // a branch on each side
    layer.line(31, 33, 39, 29, wood[1]);
    layer.line(16, 32, 7, 29, wood[3]);
    layer.line(16, 33, 7, 30, wood[2]);
    layer.map(['rrr.WWWW', 'rrr.WbbW', 'r.r.WWWW', 'r.r.WbbW'], { r: red[3], W: SNOW, b: blue[3] }, 6, 31); // washing day
    [[19, 30], [26, 30]].forEach(([x, y]) => {
      layer.rect(x, y, 4, 4, pose.eyesClosed ? wood[2] : SNOW);
      if (pose.eyesClosed) layer.rect(x, y + 3, 4, 1, OUTLINE);
      else layer.rect(x + 2, y + 1, 2, 2, OUTLINE);
      layer.map(['lllll', 'LLLLL'], bark, x - (x < 22 ? 1 : 0), y - 3);
    });
    if (pose.mouthOpen) layer.rect(22, 41, 5, 3, MOUTH);
    else if (pose.smiling) layer.map(['k....k', '.kkkk.'], bark, 21, 41);
    over(layer, (part) => part.map(['..llll.lll..', '.lllllllllL.', 'llLLLlLLLLLL', 'L..........L'], bark, 18, 37));
    over(layer, (part) => part.map(['.443', '4433', '4432', '.322'], bark, 23, 33)); // his nose
    over(layer, (part) => {
      [[13, 18, 8, 6.5], [35, 18, 8, 6.5], [24, 20, 10, 5.5], [17, 12, 8, 6.5], [31, 12, 9, 6.5], [24, 10, 7, 5]].forEach(([x, y, radiusX, radiusY]) => ball(part, x + sway, y, radiusX, radiusY, leaf));
    });
    [[9, 15], [34, 9]].forEach(([x, y]) => over(layer, (part) => part.map(['nnnnn', 'nYyYn', 'nYyYn', 'nnnnn'], { n: wood[2], Y: gold[4], y: gold[2] }, x + sway, y)));
    over(layer, (part) => ball(part, 24 + sway, 16, 5, 5, wood, (x, y) => (x + 0.5 - 24 - sway) ** 2 + (y + 0.5 - 16) ** 2 > 0)); // somebody looks out of a hole
    layer.map(['..kkkk..', '.kkkkkk.', 'kkkkkkkk', 'kkkkkkkk', '.kkkkkk.', '..kkkk..'], bark, 20 + sway, 13);
    layer.map(['.bbbb..', 'bbbWkb.', 'bbbWkyy', 'bbccb..', '.cccc..'], { b: blue[3], c: plaster[4], y: gold[3], W: pose.eyesClosed ? blue[3] : SNOW, k: OUTLINE }, 21 + sway, 14);
    over(layer, (part) => part.map(['..nnn...', '.nnnkyy.', 'nnnrrr..', 'nnrrrr..', '.nrrr...'], { n: wood[2], r: red[3], k: OUTLINE, y: gold[3] }, 13 + sway, 3));
    over(layer, (part) => part.map(['...R...', '..RrR..', '.RrrrR.', 'RrrrrrR', '.wwwww.', '.wkkww.', '.wkkww.', '.wwwww.'], { R: red[2], r: red[3], w: plaster[3], k: OUTLINE }, 36, 27));
  }

  // ---- a bear who should be asleep until spring, with her doll. It looks like somebody we know
  const NIGHT_KING = ['.y.y.y.', '.yyyyy.', '.SSSSS.', '.SkSkS.', '.WWWWW.', 'rrWWWrr', 'rRrWrRr', 'rrryrrr', '.rrrrr.', '.k...k.'];
  function sleepyBear(layer, pose) {
    const fur = dirt;
    const cotton = [blue[1], blue[3], blue[4], '#d3eefb', SNOW];
    feet(pose, 15, 26, (x, y, isBack) => { // slippers with ears
      const wool = isBack ? shaded(pink) : pink;
      layer.rect(x + 1, y - 7, 5, 5, cotton[isBack ? 1 : 2]);
      over(layer, (part) => part.map(['.44..44.', '.43..43.', '43333333', '4333k33k', '33333333'], tones(wool), x - 1, y - 4));
    });
    over(layer, (part) => {
      ball(part, 23, 36, 10, 9.5, cotton);
      [16, 20, 24, 28].forEach((x) => { // stripes
        for (let y = 27; y < 46; y += 1) {
          const { data } = part.context.getImageData(x, y, 1, 1);
          if (data[3]) part.dot(x, y, cotton[1]);
        }
      });
      [31, 35, 39].forEach((y) => part.rect(26, y, 2, 2, gold[3]));
    });
    over(layer, (part) => part.map(['.332.', '33332', '33332', '33332', '.3322', '.111.', '4333.', '.333.'], tones(cotton, { 1: cotton[1], 4: fur[3], 3: cotton[3] }), 11, 29));
    layer.map(NIGHT_KING, { y: gold[3], S: PALETTE.skin[3], k: OUTLINE, W: SNOW, r: red[3], R: red[2] }, 34, 35 + (pose.mouthOpen ? 1 : 0));
    over(layer, (part) => part.map(['3322...', '333322.', '.333332', '...3332', '....FF.'], tones(cotton, { F: fur[3] }), 29, 31));
    const colors = tones(fur, { p: pink[2] });
    over(layer, (part) => {
      ball(part, 14, 19, 3.8, 3.8, fur);
      ball(part, 34, 19, 3.8, 3.8, fur);
      ball(part, 24, 24, 11.5, 9, fur);
      part.map(['.pp', 'ppp', '.p.'], colors, 12, 18);
    });
    over(layer, (part) => ball(part, 29, 29, 5, 3.6, plaster));
    layer.map(['kkkk', '.kk.'], colors, 29, 26);
    if (pose.mouthOpen) layer.map(['.mmmm.', 'mmmmmm', 'mppppm', '.mmmm.'], { m: MOUTH, p: pink[2] }, 26, 29);
    else layer.map(pose.smiling ? ['k....k', '.kkkk.'] : ['..kk..', '.k..k.'], colors, 27, 29);
    [19, 28].forEach((x) => { // heavy eyes
      layer.rect(x, 21, 5, 1, fur[1]);
      layer.rect(x, 22, 5, 1, OUTLINE);
      if (pose.eyesClosed) return;
      layer.rect(x, 23, 5, 1, SNOW);
      layer.rect(x + 2, 23, 2, 1, OUTLINE);
    });
    over(layer, (part) => { // the cap falls over her ear
      part.map([
        '..........4433.....', '.......44443333....', '.....44443333332...', '...444433333333322.', '..44433.2222222222.', '.4433..............', '.433...............', 'WWW................', 'WWWw...............', '.ww................',
      ], tones(cotton, { 2: cotton[1], 3: cotton[2], 4: cotton[3], w: white[1] }), 9, 11);
      part.rect(17, 15, 14, 3, SNOW);
      part.rect(17, 17, 14, 1, white[2]);
      [[21, 12], [26, 13]].forEach(([x, y]) => part.rect(x, y, 1, 1, gold[3]));
    });
  }

  // ---- a pelican who takes guests along in his beak. One of them has moved in
  function pelicanFerry(layer, pose) {
    feet(pose, 16, 23, (x, y, isBack) => {
      layer.rect(x + 1, y - 7, 2, 7, orange[isBack ? 1 : 2]);
      layer.rect(x, y - 1, 5, 1, orange[isBack ? 1 : 2]);
      layer.rect(x, y, 7, 1, orange[isBack ? 2 : 3]);
    });
    ball(layer, 19, 34, 12, 8.5, white);
    layer.map(['ww...', 'wwww.', 'kwwww', '.kkww'], { w: white[2], k: black[2] }, 5, 29);
    layer.map(['..4443..', '.444433.', '.44433..', '.4443...', '.4443...', '.44433..', '..44433.', '...4443.', '....4443', '....4443'], tones(white, { 3: white[3], 4: SNOW }), 20, 17);
    over(layer, (part) => { // the wing
      part.map(['...444444...', '.4443333333.', '444333333333', '443333333322', '.4333333222.', '..kkkkk2k2..', '.kk.kk.kk...'], tones(white, { k: black[2] }), 9, 31);
    });
    const up = pose.mouthOpen ? 1 : 0;
    const isWaving = pose.smiling || pose.mouthOpen;
    // the upper half of the beak, then the guest, then the bag
    layer.map(['......yyyy', '..yyyyYYYy', 'yyYYYYyyoo', 'YYyyyooo..', 'yyooo.....'], { y: gold[3], Y: gold[4], o: orange[3] }, 31, 13 - up);
    over(layer, (part) => {
      part.map([
        '..ggggg.', '..gGGgg.', '.rrrrrr.', 'gggggggg', '.hSSSSS.', '.hSkSkS.', '.SSSSSs.', '..WWWW..', '..SmSS..', '.bbbbbb.', '.bBbbbb.', '.bBbbbb.',
      ], { g: teal[2], G: teal[3], r: red[2], h: wood[2], S: PALETTE.skin[3], s: PALETTE.skin[2], k: pose.eyesClosed ? PALETTE.skin[2] : OUTLINE, W: grey[4], m: MOUTH, b: purple[2], B: purple[3] }, 33, 17);
      if (isWaving) part.map(['SS', 'SS', 'bb', 'bb', 'bb'], { S: PALETTE.skin[3], b: purple[2] }, 41, 21);
    });
    over(layer, (part) => {
      part.map([
        'yYYYYYYYYYYYYYy', '.oOOOOOOOOOOOo.', '.oOYOOOOOOOooo.', '..oOYOOOOOooo..', '..oOOOOOOooo...', '...oOOOOooo....', '....ooooo......',
      ], { y: gold[2], Y: gold[4], O: orange[3], o: orange[2] }, 29, 27);
      if (!isWaving) part.rect(40, 26, 2, 2, PALETTE.skin[3]);
      part.rect(33, 26, 2, 2, PALETTE.skin[3]);
    });
    over(layer, (part) => { // his head, with a pilot's cap
      ball(part, 26, 18, 6, 5.5, white);
      part.map(['...bbbbb...', '.bBBBbbbbb.', 'bBBbbbbbbbb', 'bbbbbbbb...', 'bbb........', 'bbb........', '.bb........'], { b: brown[2], B: brown[3] }, 20, 11);
      part.map(['kkkkkkk', 'kcckcck', 'kkkkkkk'], { k: black[1], c: blue[4] }, 23, 11);
    });
    layer.rect(27, 18, 2, 2, OUTLINE);
    if (pose.eyesClosed) layer.rect(27, 18, 2, 1, SNOW);
  }

  // ---- an ostrich who is so shy that she always brings her own hole
  function shyOstrich(layer, pose) {
    const skin = [pink[0], pink[1], pink[2], pink[3], pink[4]];
    const isUp = pose.smiling;
    feet(pose, 13, 20, (x, y, isBack) => {
      const tone = isBack ? 2 : 3;
      layer.rect(x + 1, y - 15, 2, 14, skin[tone]);
      layer.rect(x, y - 8, 4, 2, skin[tone]);
      layer.rect(x, y - 1, 7, 2, skin[tone]);
    });
    layer.map(['..444...', '.44443..', '4443344.', '.443444.', '4444433.', '.44333..', '444433..', '.43333..', '..333...'], tones(white), 3, 19); // tail feathers
    ball(layer, 18.5, 27, 11, 8.5, [black[0], black[1], black[2], black[3], black[4]]);
    [[13, 24], [18, 22], [16, 28], [21, 26], [11, 28], [23, 30], [18, 32]].forEach(([x, y]) => layer.map(['1..1', '.11.'], { 1: black[1] }, x, y));
    over(layer, (part) => part.map(['...22222..', '.222222222', '4422222223', '4444422333', '.44444333.', '..4444433.'], tones(black, { 2: black[3], 4: SNOW, 3: white[2] }), 10, 26));
    const neck = (points, part) => points.slice(1).forEach((to, i) => {
      const from = points[i];
      [[0, skin[4]], [1, skin[3]], [2, skin[2]]].forEach(([across, color]) => part.line(from[0] + across, from[1], to[0] + across, to[1], color));
    });
    const bucket = (part) => {
      part.map([
        '..YyyYyyyy..', '.yyyyyyyyyy.', 'zZZZZZZZZZzs', '.zZZzzzzzss.', '.zZZzzzzzss.', '.rrrrrrrrRR.', '.rrrrrrrrRR.', '..zZzzzzss..', '..zZzzzzss..', '..zZzzzzss..', '..zzzzzsss..',
      ], { Y: gold[4], y: gold[3], z: stone[3], Z: stone[4], s: stone[2], r: red[3], R: red[2] }, 31, 39);
    };
    if (isUp) {
      over(layer, (part) => {
        neck([[26, 26], [29, 21], [30, 14]], part);
        part.map(['..kk.kk....', '.444444....', '4444443....', '44WWW3WWW..', '44WkW3WkWy.', '444443yyyyy', '34444ooooo.', '.33333.....'], tones(skin, { y: gold[3], o: gold[2] }), 26, 8);
        part.map(['y..y.y', 'yyyyy.'], { y: gold[3] }, 26, 7); // some sand is still on her head
        if (pose.mouthOpen) part.rect(32, 14, 4, 1, MOUTH);
      });
      layer.map(['.ppp.', 'pPPPp'], { p: pink[2], P: pink[3] }, 26, 15);
      over(layer, bucket);
      return;
    }
    over(layer, (part) => {
      neck([[25, 24], [28, 17], [31, 14]], part);
      neck([[31, 14], [34, 15], [36, 20], [36, 40]], part);
    });
    over(layer, bucket);
    if (pose.mouthOpen) [[33, 36], [41, 35], [43, 37], [32, 34]].forEach(([x, y]) => layer.rect(x, y, 1, 1, gold[3])); // muffled words
  }
  LOWER_FEET['olga-headfirst'] = 37; // her bucket stays on the floor

  // ---- three hundred fireflies who make signs. The youngest is always a bit late
  const LIGHT_SIGNS = {
    arrow: [[8, 27], [15, 27], [22, 27], [29, 27], [37, 27], [31, 20], [25, 13], [31, 34], [25, 41]],
    heart: [[24, 43], [17, 37], [31, 37], [11, 30], [37, 30], [9, 22], [39, 22], [15, 15], [33, 15], [24, 20]],
  };
  const FIREFLY = {
    up: ['..w.w.', '..www.', '.yy.j.', 'yWYyje', 'yYYyjj', '.yy...'], down: ['......', '.wwww.', '.yywj.', 'yWYyje', 'yYYyjj', '.yy...'],
  };
  function lightSigns(layer, pose) {
    const beat = ['stride', 'pass'].includes(pose.legs) ? 1 : 0;
    const sign = LIGHT_SIGNS[pose.smiling ? 'heart' : 'arrow'];
    const fly = (x, y, i, isOn, more = {}) => {
      const isUp = (i + beat) % 2 === 0;
      const lamp = isOn ? { W: SNOW, Y: gold[4], y: gold[3] } : { W: grey[2], Y: grey[1], y: grey[1] };
      layer.map(FIREFLY[isUp ? 'up' : 'down'], { w: blue[4], j: black[2], e: SNOW, ...lamp, ...more }, x - 3, y - 3 - (isUp ? 0 : 1));
    };
    sign.forEach(([x, y], i) => fly(x, y, i, !pose.eyesClosed && !(pose.mouthOpen && i % 2 === 0)));
    if (!pose.smiling) fly(9, 40, 1, !pose.eyesClosed, { j: red[2] }); // he comes! He comes!
  }

  // ---- a family of raindrops. They do not like to get wet
  const DROP_ROWS = {
    father: ['......4......', '......43.....', '.....443.....', '.....4433....', '....44333....', '....444333...', '...4443333...', '..444433333..', '..444333333..', '.44443333333.', '.44433333333.', '4444333333332', '4443333333332', '4443333333332', '4433333333322', '3433333333322', '.33333333322.', '.33333333222.', '..333332222..', '....22222....'],
    mother: ['.....4.....', '.....43....', '....443....', '....4433...', '...44333...', '..4443333..', '..4433333..', '.444333333.', '.444333333.', '44433333332', '44333333332', '34333333322', '.333333322.', '.333333222.', '..3332222..', '....222....'],
    child: ['...4...', '...43..', '..443..', '..4333.', '.444333', '4433333', '4433332', '3433322', '.33222.'],
  };
  function rainFamily(layer, pose) {
    const water = [blue[1], blue[2], blue[3], blue[4], SNOW];
    const deep = [blue[0], blue[1], blue[2], blue[3], blue[4]];
    const [back, front] = FOOT_STEPS[pose.legs];
    const boot = (x, [across, up], ramp) => layer.map(['33.', '33.', '432'], tones(ramp), x + Math.sign(across), FLOOR - 2 - up);
    layer.rect(24, 9, 1, 28, wood[3]);
    boot(10, back, red);
    boot(16, front, red);
    boot(29, back, orange);
    boot(34, front, orange);
    over(layer, (part) => part.map(DROP_ROWS.father, tones(deep), 8, 27));
    over(layer, (part) => part.map(DROP_ROWS.mother, tones(water), 27, 30));
    eyes(layer, pose, [13, 18], 37, deep[3]);
    eyes(layer, pose, [31, 35], 39, water[3]);
    layer.map(['.WW.WW.', 'WWWWWWW', 'WW...WW'], { W: SNOW }, 12, 40); // a moustache of foam
    if (pose.mouthOpen) layer.rect(14, 42, 3, 2, MOUTH);
    if (pose.smiling) layer.map(['k...k', '.kkk.'], { k: deep[0] }, 13, 43);
    layer.map(pose.smiling ? ['k..k', '.kk.'] : ['....', '.kk.'], { k: blue[1] }, 31, 41);
    [29, 37].forEach((x) => layer.rect(x, 41, 1, 1, pink[3]));
    over(layer, (part) => part.map(['pp.pp', 'ppPpp', 'pp.pp'], { p: pink[2], P: pink[4] }, 28, 31));
    over(layer, (part) => part.map(['3333', '.222'], tones(deep), 20, 35)); // his hand on the stick
    [[19, back, teal], [38, front, purple]].forEach(([x, [, up], ramp]) => {
      const hop = up ? 1 : 0;
      [x + 1, x + 4].forEach((left) => layer.map(['3.', '32'], tones(gold), left, FLOOR - 1));
      over(layer, (part) => part.map(DROP_ROWS.child, tones(ramp), x, 39 - hop));
      eyes(layer, pose, [x + 2, x + 5], 43 - hop, ramp[3]);
      if (pose.smiling || pose.mouthOpen) layer.rect(x + 3, 46 - hop, 2, 1, ramp[0]);
    });
    over(layer, (part) => { // the umbrella
      for (let row = 0; row < 9; row += 1) {
        const half = [5, 9, 12, 14, 16, 17, 18, 18, 18][row];
        for (let x = -half; x <= half; x += 1) {
          const panel = Math.floor(((x + half) / (half * 2 + 1)) * 5);
          const isDark = x > half * 0.55;
          part.dot(24 + x, 8 + row, panel % 2 === 0 ? red[isDark ? 2 : 3] : isDark ? white[2] : SNOW);
        }
      }
      [6, 13, 20, 28, 35, 42].forEach((x) => part.rect(x, 17, 1, 1, red[2]));
      part.rect(24, 6, 1, 2, wood[4]);
    });
  }

  // ---- a yeti who has very big feet and very small steps
  function shyYeti(layer, pose) {
    const fur = [blue[2], '#8fb4dc', '#c3dcf0', '#e6f3fb', SNOW];
    const skin = [blue[0], blue[1], blue[2], blue[3], blue[4]];
    feet(pose, 6, 24, (x, y, isBack) => over(layer, (part) => { // his socks are too small as well
      const wool = isBack ? shaded(purple) : purple;
      part.map([
        '...3333........', '...yyyyy.......', '..33333333.....', '.yyyyyyyyyy....', '333333333333...', 'yyyyyyyyyySSS..', '333333333SSSSS.', 'yyyyyyyyySSsSsS', '222222222sSsSsS',
      ], { 2: wool[1], 3: wool[3], y: isBack ? gold[2] : gold[3], S: skin[isBack ? 2 : 3], s: skin[isBack ? 1 : 2] }, x, y - 8);
    }));
    over(layer, (part) => {
      ball(part, 24, 27, 13, 17, fur, (x, y) => y < 40);
      [[11, 33], [13, 37], [17, 39], [21, 40], [25, 40], [29, 39], [33, 37], [35, 33]].forEach(([x, y]) => part.map(['222', '.2.'], tones(fur), x, y));
      [[17, 9], [22, 8], [27, 9]].forEach(([x, y]) => part.map(['.4.', '444'], tones(fur), x, y));
    });
    [[15, 36], [21, 38], [28, 38], [32, 35], [14, 25], [32, 24], [16, 14], [29, 13]].forEach(([x, y]) => layer.map(['1..1', '.11.'], tones(fur, { 1: fur[2] }), x, y));
    layer.map(['..3.33.33.3...', '.3333333333333', '33333333333333', '33333333333333', '33333333333333', '33333333333332', '.333333333322.', '..3333333322..'], tones(skin), 18, 15); // his face
    [[20, 17], [27, 17]].forEach(([x, y]) => {
      layer.rect(x, y, 4, 4, pose.eyesClosed ? skin[3] : SNOW);
      if (pose.eyesClosed) layer.rect(x, y + 2, 4, 1, OUTLINE);
      else layer.rect(x + 2, y + 2, 2, 2, OUTLINE); // he looks at the floor
    });
    [18, 30].forEach((x) => layer.rect(x, 21, 2, 1, pink[3]));
    if (pose.mouthOpen) layer.rect(24, 21, 3, 2, MOUTH);
    else layer.map(pose.smiling ? ['W....W', '.WWWW.'] : ['.k..k.', '..kk..'], { k: skin[0], W: SNOW }, 22, 21);
    over(layer, (part) => { // and he never knows where to put his hands
      part.map(['.443......', '44433.....', '444333....', '.444333...', '..4443332.', '...444333.', '.....4333.'], tones(fur), 11, 25);
      part.map(['......332.', '.....33222', '....333222', '...333222.', '.3332222..', '.333222...', '.3322.....'], tones(fur), 28, 25);
    });
    over(layer, (part) => part.map(['.33.33.', '3343433', '3k3k3k3', '.33233.'], tones(skin), 21, 30));
  }

  // ---- a man whom every lightning knows by name
  HATS.wildsLightningRod = (brush) => {
    brush(0, 0, 12, 3, stone[2]);
    brush(0, 0, 6, 3, stone[3]);
    brush(2, -3, 8, 3, stone[2]);
    brush(2, -3, 4, 3, stone[3]);
    brush(4, -5, 4, 2, stone[2]);
    brush(5, -18, 2, 13, orange[2]);
    brush(5, -18, 1, 13, orange[3]);
    brush(4, -20, 4, 4, gold[2]);
    brush(4, -20, 2, 2, gold[4]);
    brushRows(brush, ['........YYy', '......YYYy.', '....YYYy...', '...YYYYYYy.', '.......YYy.', '.....YYy...', '...YYy.....', '..YYy......', '.WYy.......', '.Wy........'], { Y: gold[4], y: gold[3], W: SNOW }, 7, -24);
  };
  ITEMS.wildsJar = rowsItem(11, 7, { n: wood[3], N: wood[2], c: blue[4], C: '#d3eefb', y: gold[4], Y: gold[3] }, [
    '..nnnnN..', '..nnnnN..', '.CccccccC', 'Ccccyycc.', 'Cccyyccc.', 'Ccyyyyyc.', 'CcccyYcc.', 'Cccyyccc.', 'Cccycccc.', '.Cccccc..',
  ].map((row) => row.slice(0, 9)));
  const burntFace = (brush, pose) => {
    [[-2, 2], [-3, 5], [12, 3], [12, 6]].forEach(([x, y]) => { // his hair goes everywhere
      brush(x, y, 3, 2, orange[3]);
      brush(x < 0 ? x - 1 : x + 2, y - 1, 2, 1, orange[3]);
    });
    brush(3, 7, 2, 1, black[2]);
    brush(8, 4, 2, 1, black[2]);
    brush(4, 8, 1, 1, black[2]);
    if (pose.mouthOpen) brush(5, 8, 3, 1, MOUTH);
  };
  const burntCoat = (brush) => {
    brush(2, 13, 2, 2, black[1]);
    brush(7, 15, 2, 2, black[1]);
    brush(3, 13, 1, 1, orange[3]);
    brush(6, 10, 1, 8, gold[3]);
  };
  const smoke = (brush) => {
    brushRows(brush, ['..44..', '.4443.', '.4433.', '..33..', '......', '4443..', '44433.', '.333..', '......', '..443.', '..4433', '...33.'], { 4: white[2], 3: white[1] }, -8, 4);
    brush(-3, 17, 1, 6, orange[2]); // a wire that leads the lightning into the floor
    brush(-6, 22, 4, 1, orange[2]);
  };

  // ---- a skunk who sells perfume. She has brought pegs
  function perfumeSkunk(layer, pose) {
    const fur = [black[0], black[1], black[2], black[2], black[3]];
    const sway = swayOf(pose);
    over(layer, (part) => { // the tail
      part.map([
        '....44442....', '..244WWWW42..', '.24WWWWWWW42.', '.4WWWW44WWW4.', '24WWW4224WW42', '4WWW422.24W42', '4WWW42...442.', '4WWW42.......', '4WWWW42......', '24WWWW42.....', '.4WWWW42.....', '.24WWWW42....', '..4WWWWW42...', '..24WWWW42...', '...4WWWWW42..', '...24WWWW42..', '....4WWWW442.', '....24WWWW42.', '.....24WWW42.', '......244442.',
      ], tones(fur, { 2: black[1], 4: black[2] }), 5 - sway, 16);
    });
    feet(pose, 18, 25, (x, y, isBack) => {
      layer.rect(x, y - 4, 4, 4, black[isBack ? 1 : 2]);
      layer.rect(x - 1, y - 1, 7, 2, black[isBack ? 1 : 2]);
    });
    over(layer, (part) => {
      ball(part, 24, 38, 7.5, 8.5, fur);
      part.map(['.www.', 'wwwww', 'wwwww', 'wwwww', '.www.'], { w: white[3] }, 26, 36);
    });
    over(layer, (part) => {
      ball(part, 25, 25, 9, 7, fur);
      part.map(['.33.', '3pp3'], tones(fur, { 3: black[2], p: pink[2] }), 17, 17);
      part.map(['.33.', '3pp3'], tones(fur, { 3: black[2], p: pink[2] }), 28, 17);
      part.map(['WWWW', '.WWWW', '..WWWW', '..WWWW', '..WWWWW', '...WWWWWW', '...WWWWWWWW', '....WWWWWWWW', '.....WWWWWW.'], { W: SNOW }, 22, 18);
    });
    [[21, 24], [28, 23]].forEach(([x, y]) => {
      layer.rect(x, y, 3, 3, pose.eyesClosed ? black[2] : SNOW);
      if (pose.eyesClosed) layer.rect(x, y + 1, 3, 1, black[4]);
      else layer.rect(x + 1, y + 1, 2, 2, OUTLINE);
    });
    layer.map(pose.mouthOpen ? ['.mmmm.', '..mm..'] : pose.smiling ? ['W....W', '.WWWW.'] : ['w....w', '.wwww.'], { m: red[2], W: SNOW, w: black[4] }, 26, 28);
    layer.map(['.pp', 'ppp'], { p: pink[2] }, 33, 26);
    over(layer, (part) => part.map(['nn.NN', 'nn.NN', 'sssss', 'nn.NN', '.n.N.', '.n.N.'], { n: gold[3], N: gold[2], s: stone[4] }, 32, 20)); // a peg on her own nose
    over(layer, (part) => part.map(['.3.3.', '33y33', '.333.', '3.3.3'], tones(rose, { y: gold[3] }), 18, 17));
    over(layer, (part) => { // her tray
      part.map(['.n.....n....n.', '.n....ggg...n.', 'pPp...gGg..vvv', 'pppp.gGggg.vVv', 'pppp.ggggg.vvv', 'pppp.ggggg.vvv'], { n: gold[3], p: pink[2], P: pink[4], g: teal[3], G: teal[4], v: purple[3], V: purple[4] }, 27, 32);
      part.rect(25, 38, 18, 3, wood[3]);
      part.rect(25, 38, 18, 1, wood[4]);
      part.rect(25, 40, 18, 1, wood[2]);
      [[29, red], [34, gold], [39, blue]].forEach(([x, ramp]) => part.map(['3.2', '3.2', 'sss', '3.2', '3.2'], tones(ramp, { s: stone[4] }), x, 40)); // pegs for the customers
    });
    layer.line(20, 32, 26, 38, red[2]);
    over(layer, (part) => part.rect(24, 37, 4, 2, black[3]));
  }

  // ---------------------------------------------------------------- who comes, with what, and what happened then
  addGuest('creatures', {
    name: 'Stanley Ouch', look: { animal: balloonCactus }, voice: { voice: 'woody', tone: 5 },
    quest: {
      words: 'I had ninety balloons this morning, Your Majesty. Now I have three. Will you buy one?',
      thanks: 'Here, the blue one! Do not come too near my... Pop.', sorry: 'Then I keep them. Pop. Then I keep two.', change: { gold: -10, people: 3 },
    },
    story: `series | 4 | odd | often
The tailor says that I have talent, Your Majesty! He needs a pin cushion. May I try it? | Eight hundred pins, and I did not feel a thing! | Then he goes on losing pins. In your trousers. | g5
I met a hedgehog, Your Majesty! We shook hands. We both said ouch. May he visit me? | At last, a friend! Ouch! A good friend! Ouch! | Then we will only wave. From two different hills. | p3 b-1
One balloon has stayed with me for a week, Your Majesty! She is so brave. May we marry? | I do! And she... Shhh. Please, nobody clap. | Then we stay friends. I will buy her a longer string. | p4 g-1`,
  });

  addGuest('tales', {
    name: 'Ophelia Wisp', look: { animal: dandelion }, voice: { voice: 'spirit', tone: 7, mark: 'hush', volume: 0.7 },
    quest: {
      words: 'Please, nobody sneeze! May I stand in your hall until the wind goes home, Your Majesty?',
      thanks: 'Thank you! Could you breathe a bit more to the left?', sorry: 'Then I go out again. With both hands on my hair.', change: { people: 3, wood: -1 },
    },
    story: `gamble | 5 | odd | sometimes
Five days, and nobody sneezed, Your Majesty! A little girl wants to blow and wish. May she? | Whoosh! ...Oh, my ears are cold. She wished for a pig. | Thank you. I have only just done my hair. | p3 g2
Somebody sneezed, Your Majesty! Now your garden has four hundred of me. Is that all right? | We thank you! Please mind where you put your feet. | Then somebody must pull me out. Four hundred times. | b-4 p3`,
  });

  addGuest('creatures', {
    name: 'Vera Simmerdown', look: { animal: calmVolcano }, voice: { voice: 'octopus', tone: -3.5 },
    quest: {
      words: 'I am a very calm volcano, Your Majesty. I count to ten. May I do it in your cool cellar?',
      thanks: 'One... two... WHO IS HUMMING? ...One... two...', sorry: 'That is fine. That is FINE! One... two... three...', change: { wood: -2, people: 3 },
    },
    story: `series | 5 | odd | often
I got to nine, Your Majesty! Then a fly came. Your cellar has no roof now. May I try again? | One... two... What a nice view we have in here! | Then I will count in the sea. Hisss. Oh, that is nice. | w-2 p3
I can bake bread in one second, Your Majesty! I only think of my aunt. May I help the cook? | She never says thank you! NEVER! ...Ding. It is done. | Then I will think of a nice, cold lake. Ahhh. | b9 g-1
I reached TEN, Your Majesty! I am so happy that it tickles. May I take out my cork, once? | POP! Look, warm stones for everybody! One for each bed! | You are right. I will keep it in for your birthday. | w6 p-1`,
  });

  addGuest('creatures', {
    name: 'Rupert Blendwell', look: { animal: picnicChameleon }, voice: { voice: 'dwarf', tone: 2 },
    quest: {
      words: 'In May I sat on a picnic cloth, Your Majesty. I still look like one! May I try your carpet?',
      thanks: 'Red... redder... There! Hello? Can you still see me?', sorry: 'Then I stay a picnic. Please take that fork off me.', change: { people: 3, gold: -5 },
    },
    story: `series | 4 | odd | often
I still look like a picnic, Your Majesty, and ants have found me! May I sit on your lamp? | Up here they can never... Oh. They have a ladder. | Then I will lie down flat. Would anybody like an egg? | b5 g-1
My mother is here, Your Majesty. She is better at this than me. May I look for her? | Mother? No, that is a chair. Mother? ...Yes, it is! | Then please, nobody sit down today. | p4
A family sat down on me with six pies, Your Majesty. It was lovely! May I stay a picnic? | Every Sunday, from twelve to four! I get the crumbs. | Then who will hold the pie? ...Fine. I will try blue. | b6 w-1`,
  });

  addGuest('creatures', {
    name: 'Nigel Nextplease', look: { animal: formCaterpillar }, voice: { voice: 'octopus', tone: 7, mark: 'stamp' },
    quest: {
      words: 'I am next in line for wings, Your Majesty! A king must sign this form. Will you do it?',
      thanks: 'And here. And here. And the back. And here, please.', sorry: 'Then I go to the end of the line. Behind that hill.', change: { people: 2, gold: -5 },
    },
    story: `series | 4 | odd | often
They stamped my form, Your Majesty! But now it says FINS. May I have a new one, please? | W, I, N, G, S. Please write slowly. And dry. | Then I must learn to like water. Blub. | p3 w-1
My wings are here, Your Majesty! But I just bought twelve new shoes. May the wings wait? | They stay in the box. I look at them on Sundays. | But I have only just learned to tie them! All twelve! | g4 p-1
Everybody asks me how to get wings, Your Majesty. The mole, too! May I open an office? | Next, please! ...A cow? Again? | Then somebody else must tell the cow. | g7 w-2`,
  });

  addGuest('tales', {
    name: 'Sylvester Rentfree', look: { animal: landlordTree }, voice: { voice: 'tortoise', tone: -5.5, mark: 'squirrel' },
    quest: {
      words: 'Eleven families of birds live in me, Your Majesty, and nobody pays rent! May I ask for it?',
      thanks: 'They have paid! With my own nuts.', sorry: 'Then they pay in songs. It is the one about the worm.', change: { gold: 20, people: -1 },
    },
    story: `varied | 5 | odd | sometimes
The woodpecker wants a new window, Your Majesty. Right in my nose! May I say no to him? | He has stopped! Now he only knocks to say sorry. | Oh well. Then I can smell the flowers better. | w5 p-1
My owl comes home when my robin gets up, Your Majesty. What a noise! May I make rules? | Rule one: after midnight, please hoot into a pillow. | Then I will drop a nut now and then. By accident. | w5 b-2
It is autumn, and my roof is falling off, Your Majesty! May my birds move in with you? | Wipe your feet, all of you! And not on the king! | Then I must knit. Well, I do have enough sticks. | w6 b-3`,
  });

  addGuest('animals', {
    name: 'Ursula Halfawake', look: { animal: sleepyBear }, voice: { voice: 'bear', tone: 2 }, needs: 'forest-open',
    quest: {
      words: 'Grroah? (Somebody chops wood next to her bed. May the forest be quiet until spring?)',
      thanks: '(She nods. She is asleep before her head comes up.)', sorry: '(She takes your pillow. You were not using it.)', change: { wood: -3, people: 4 },
    },
    story: `series | 5 | odd | sometimes
Grroah. (She walked in her sleep and cooked soup for thirty. Would you like some?) | (It is honey in honey. You will not sleep until Friday.) | (She eats all thirty bowls. She is still asleep.) | b7
Mrrf? (Her doll cannot sleep without a story, she says. Will you read to it?) | (You read one page. You all wake up on Thursday.) | (She reads to it herself. The book is upside down.) | p4 g-1
GROAH! (It is spring! She wants to dance with everybody. It is also midnight. May she?) | (The whole town dances. Now the whole town is tired.) | (She looks outside. It is January. Good night!) | p4 b-2`,
  });

  addGuest('animals', {
    name: 'Peregrine Gulp', look: { animal: pelicanFerry }, voice: { voice: 'goose', tone: -3.5 }, needs: 'harbour-open',
    quest: {
      words: 'Mrrrk! (He flies guests across the bay in his beak. It is a bit damp. May he land here?)',
      thanks: '(From inside his beak, somebody says thank you.)', sorry: '(He swallows. Something in his beak says OUCH.)', change: { gold: 30, bread: -1 },
    },
    story: `series | 4 | odd | sometimes
Mrrk. (The guests say that there is only fish on board. May they have some bread?) | (A small hand takes the bread. Then it asks for salt.) | (Then it is fish. The fish in seat two is shocked.) | g6 b-3
Mrrrk! (A whole brass band wants to fly, with the big drum. May he try it?) | (He is up! Every time he swallows, it goes BOOM.) | (The drum must swim. It plays a little on the waves.) | p4 w-1
Mrrk. (One guest will not get out any more. He has put up a shelf. May he live in the beak?) | (He waves out of the beak. He has his slippers on.) | (Ptoo! He lands in your lap, with his shelf.) | p4 w-1`,
  });

  addGuest('animals', {
    name: 'Olga Headfirst', look: { animal: shyOstrich }, voice: { voice: 'peacock', tone: -4, volume: 0.6 },
    quest: {
      words: 'Mmmf! (She is very shy, so she brings her own hole. May she stand here and hide a little?)',
      thanks: '(She looks out to say thank you. Plop, back she goes.)', sorry: '(She did not hear you. Her ears are full of sand.)', change: { people: 3 },
    },
    story: `series | 5 | odd | sometimes
Mmmf! (There is a gold coin in her bucket! May she have more sand and look deeper?) | (She comes up with seven coins and sand on her nose.) | (She blushes. The sand gets quite warm.) | g7 w-1
Mmmf! (She plays hide and seek with the guards. She has counted since Monday. May she look?) | (Found you! No, that is a pillar. But what a brave try!) | (Then your guards stay hidden. One is in the cake.) | p3 b-1
Mmmf. (She would like to see the king. For one second! Will you smile when she looks up?) | (Two big eyes! One big smile! Plop, gone again.) | (She draws you in the sand. With a big smile.) | p3`,
  });

  addGuest('animals', {
    name: 'Twinkle and Sons', look: { animal: lightSigns }, voice: { voice: 'bee', tone: 3, mark: 'shimmer', volume: 0.6 },
    quest: {
      words: 'Blink! (They make signs for lost people. This one means SOUP. May they shine at your gate?)',
      thanks: '(Now they are a heart. The last one has just arrived.)', sorry: '(All the lights go out. You hear seven small bumps.)', change: { people: 3, bread: -1 },
    },
    story: `varied | 4 | odd | sometimes
Blink! (A whole wedding followed the arrow into your kitchen. May they all stay and eat?) | (The bride dances with the cook. He still has his spoon.) | (The arrow points at the baker now. Poor baker.) | p7 b-4
Blink. (The smallest son is always last. Just once, he would like to go first. May he?) | (He flies left. They all fly left. He is so proud!) | (He is last again. But he does it very well.) | p3
BLINK! (They wrote your name in the sky, with one mistake. Do you want to keep it?) | (You are now called Kign. It looks lovely at night.) | (They try it again. Now it says SOUP.) | g5 p-1`,
  });

  addGuest('tales', {
    name: 'The Plop Family', look: { animal: rainFamily }, voice: { voice: 'fish', tone: 4 },
    quest: {
      words: 'We fell out of a cloud, Your Majesty, and we hate to get wet! May we come in and dry?',
      thanks: 'Come, children! And do not hug the carpet!', sorry: 'Out again, children. Oh, look! It is raining aunts!', change: { people: 2, wood: -1 },
    },
    story: `changer | 4 | odd | sometimes
We want to go home to our cloud, Your Majesty. May we all sit down on your hot stove? | One, two, three, hisss! Wheee! See you on Monday! | Then we take the stairs. How many are there? ALL? | g4 w-2
Our cloud is full, Your Majesty. Grandma brought the whole sea! May we rain on your fields? | Hold hands, children! One, two, and... JUMP! | Then we wait. But Grandpa has begun to drip. | b4 g-1 | | bread
Our eldest came home as a snowflake, Your Majesty! With SIX corners! May she stay like that? | Nobody breathe on her! She worked on it all night. | It is only a phase. By supper she is a drop again. | p4`,
  });

  addGuest('tales', {
    name: 'Yannick Softstep', look: { animal: shyYeti }, voice: { voice: 'dwarf', tone: -5.6, mark: 'boot' },
    quest: {
      words: 'Everybody knows my footprints, Your Majesty, but nobody knows ME. May I come to a party?',
      thanks: 'I will bring a cake! And I will put on my small feet.', sorry: 'Then I go home. On my toes. Thud. Thud. Thud.', change: { people: 3, bread: -1 },
    },
    story: `series | 5 | odd | often
I danced at the party, Your Majesty! I only stepped on one house. May I have wood for it? | It was a low house. I will make it a very tall one. | Then it is a carpet now. A nice one, with a door. | p4 w-3
The children walk to school in my footprints, Your Majesty! Shall I make some more of them? | Thud, the school! Thud, the baker! Thud... sorry, cat! | Then only one, to your kitchen. I know the way. | b4 p2
A man came to measure my feet, Your Majesty, and he asked for my NAME! May he stay for tea? | His feet are big, too! We put them up, side by side. | Then I write it in the snow for him. With one toe. | w4 p1 b-1`,
  });

  addGuest('townsfolk', {
    name: 'Zacharias Zapp', voice: { voice: 'stranger', tone: 6, mark: 'burnt' },
    look: { hair: 'orange', style: 'spiky', top: 'blue', legs: 'brown', back: smoke, front: burntCoat, face: burntFace, hat: 'wildsLightningRod', item: 'wildsJar' },
    quest: {
      words: 'Lightning always hits me and never the house, Your Majesty! May I stand next to yours?',
      thanks: 'Good! If you smell toast, that is only me.', sorry: 'Then I stand on my hill. ZAPP! Good morning to you!', change: { people: 3, gold: -10 },
    },
    story: `same | 5 | plain | sometimes
I caught a bit of lightning in this jar, Your Majesty. Shall I hang it over your table? | So bright! Please do not pass the salt over it. | Then I read in bed with it. My wife wears a hat. | g5 b-1
No storm for three weeks, Your Majesty! I miss it so much. May we all bang some pots? | BOOM! It heard us! Hello, my dear! ZAPP! | Then I rub my feet on your carpet. Zip! Aaah. | w6 b-2
My hat has melted again, Your Majesty. They always do! May I have a new one? | This time I will not give it a name. | Then I put on the soup pot. Hot soup at last! | p4 g-2`,
  });

  addGuest('creatures', {
    name: 'Violet Freshair', look: { animal: perfumeSkunk }, voice: { voice: 'lilac', tone: -2.5, mark: 'whoosh' },
    quest: {
      words: 'First a peg for your nose, Your Majesty. And now: would you like to buy my perfume?',
      thanks: 'It is called "Behind the Barn". It lasts for years.', sorry: 'But you have not even... Oh. You took off the peg.', change: { gold: -10, people: 2 },
    },
    story: `varied | 4 | odd | often
Nobody ever stays until the end of my sentence, Your Majesty! Will you? I can be very qui... | ...ck. Thank you! That was my first whole one! | And there you go again. Everybody always lea... | p4
Six thieves ran away when I said hello, Your Majesty! May I say hello at your treasure door? | Good evening! ...You see? The guards ran, too. | Then I say goodbye. That works just as well. | g8 p-2
I made a perfume that smells of nothing, Your Majesty! It took ten years. Will you try it? | You smell nothing? NOTHING? Oh, I could cry! | No? And nobody even noticed that I have it on. | g5 w-1`,
  });
}
