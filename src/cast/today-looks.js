// The looks of those who were drawn anew for the small cast of quests/todays-cast.js. Drawn with the people kit (kit.js).
// Grid: x 0-11 is the body, y 0 the top of the head, y 24 the floor.
const TODAYS_LOOKS = {};
{
  const P = PALETTE;
  const paint = (brush, rows, colors, left, top) => {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (color) brush(left + letterIndex, top + rowIndex, 1, 1, color);
      });
    });
  };
  const hand = (brush, x, y, skin = 'light') => brush(x, y, 2, 2, SKIN_TONES[skin][3]);
  const dots = (brush, places, color) => places.forEach(([x, y]) => brush(x, y, 1, 1, color));

  // ---- Diogenes: lives in a barrel and wears it, too; a lantern in the middle of the day
  TODAYS_LOOKS['a-quiet-stranger'] = {
    skin: 'tan', hair: 'grey', style: 'bald', top: 'dirt', legs: 'dirt', beard: 'grey',
    face: (brush) => { brush(3, 4, 3, 1, P.grey[4]); brush(8, 4, 3, 1, P.grey[4]); },
    front: (brush) => {
      brush(3, 18, 3, 5, SKIN_TONES.tan[3]);
      brush(7, 18, 3, 5, SKIN_TONES.tan[2]);
      brush(3, 23, 4, 1, SKIN_TONES.tan[2]);
      brush(7, 23, 4, 1, SKIN_TONES.tan[1]);
      brush(1, 9, 2, 4, P.dirt[1]);
      brush(9, 9, 2, 4, P.dirt[1]);
      paint(brush, ['.wwWwwWwwWdd.', 'wwwWwwWwwWddd', 'sssssssssssss', 'wwwWwwWwwWddd', 'wwwWwwWwwWddd', 'wwwWwwWwwWddd', 'sssssssssssss', 'wwwWwwWwwWddd', '.wwWwwWwwWdd.'], { w: P.wood[3], W: P.wood[2], d: P.wood[2], s: P.stone[2] }, 0, 12);
      brush(4, 11, 5, 3, P.grey[3]); // the beard hangs over the edge
      brush(5, 14, 3, 2, P.grey[2]);
      brush(12, 10, 3, 2, SKIN_TONES.tan[3]);
      brush(14, 8, 2, 3, SKIN_TONES.tan[3]);
      paint(brush, ['..kk..', '.k..k.', 'kkkkkk', 'kyYYyk', 'kyYYyk', 'kyYYyk', 'kkkkkk'], { k: P.stone[1], y: P.gold[3], Y: P.gold[4] }, 13, 9);
    },
  };

  // ---- Captain Forgetbeard: big hat, red beard, knots so that he remembers, and the map upside down
  HATS.todayTricorn = (brush) => {
    brush(-3, 0, 18, 2, P.black[1]);
    brush(-2, -2, 16, 2, P.black[1]);
    brush(1, -5, 10, 4, P.black[1]);
    brush(1, -5, 4, 3, P.black[2]);
    brush(-3, -1, 18, 1, P.gold[3]);
    brush(5, -4, 3, 2, P.white[4]);
    dots(brush, [[5, -3], [7, -3]], OUTLINE);
  };
  TODAYS_LOOKS['scarlet-the-pirate'] = {
    skin: 'tan', hair: 'red', beard: 'red', top: 'blue', legs: 'white', hat: 'todayTricorn',
    back: (brush) => {
      brush(-5, 4, 2, 18, P.wood[3]); // the spade
      brush(-7, 2, 6, 2, P.wood[2]);
      brush(-7, 18, 6, 5, P.stone[4]);
      brush(-6, 23, 4, 1, P.stone[3]);
    },
    face: (brush) => {
      brush(3, 5, 3, 2, OUTLINE);
      brush(1, 4, 10, 1, OUTLINE);
      brush(1, 8, 10, 3, P.red[3]);
      brush(5, 8, 3, 1, '#7a1f2e');
    },
    front: (brush) => {
      brush(1, 10, 10, 3, P.red[2]);
      brush(2, 13, 2, 3, P.red[2]);
      brush(5, 13, 2, 4, P.red[2]);
      brush(8, 13, 2, 3, P.red[2]);
      [[2, 15], [5, 16], [8, 15]].forEach(([x, y]) => brush(x, y, 2, 1, P.gold[3])); // the knots
      brush(2, 17, 8, 1, P.gold[2]);
      paint(brush, ['pppppppppp', 'pqqppppprp', 'pprprppppp', 'pppppdpppp', 'ppppppdppp', 'pppdddpppp', 'pbpppppppp', 'bbbppppqqp', 'pppppppppp'], { p: P.plaster[3], q: P.plaster[1], r: P.red[2], d: P.wood[1], b: P.blue[3] }, 13, 9);
      hand(brush, 12, 14, 'tan');
    },
  };

  // ---- Sir Bastian Steele: shining armour, red plume and cape, sword up
  const armour = (brush, metal = P.stone, trim = P.gold) => {
    brush(2, 10, 8, 7, metal[3]);
    brush(3, 11, 2, 4, metal[4]);
    brush(8, 11, 2, 5, metal[2]);
    brush(6, 11, 1, 5, metal[2]);
    brush(0, 13, 2, 3, metal[2]);
    brush(10, 13, 2, 3, metal[1]);
    [[-1, 3], [9, 2]].forEach(([x, tone]) => {
      brush(x, 9, 4, 3, metal[tone]);
      brush(x + 1, 9, 2, 1, metal[4]);
      brush(x, 12, 4, 1, metal[1]);
    });
    brush(2, 16, 8, 1, trim[3]);
    brush(5, 16, 2, 1, trim[4]);
    brush(2, 17, 3, 2, metal[3]);
    brush(7, 17, 3, 2, metal[2]);
  };
  HATS.todayHelm = (brush) => {
    brush(4, -5, 4, 3, P.red[3]); // the plume
    brush(0, -7, 6, 4, P.red[3]);
    brush(-3, -6, 4, 5, P.red[2]);
    brush(-4, -3, 3, 6, P.red[2]);
    brush(1, -7, 4, 1, P.red[4]);
    brush(-4, 2, 2, 3, P.red[1]);
    brush(2, -2, 8, 2, P.stone[3]);
    brush(1, -1, 10, 4, P.stone[3]);
    brush(3, -2, 3, 3, P.stone[4]);
    brush(9, -1, 2, 4, P.stone[2]);
    brush(1, 3, 3, 6, P.stone[3]);
    brush(1, 3, 1, 6, P.stone[2]);
    brush(2, 9, 3, 1, P.stone[2]);
    brush(1, 2, 10, 1, P.gold[3]);
  };
  TODAYS_LOOKS['sir-cedric-clatterby'] = {
    hair: 'brown', top: 'stone', legs: 'stone', hat: 'todayHelm',
    back: (brush) => {
      brush(-2, 10, 9, 5, P.red[2]);
      brush(-3, 14, 9, 5, P.red[2]);
      brush(-4, 18, 9, 5, P.red[2]);
      brush(-2, 11, 1, 5, P.red[3]);
      brush(-3, 15, 1, 5, P.red[3]);
      brush(-4, 19, 1, 4, P.red[3]);
      brush(0, 15, 1, 8, P.red[1]);
    },
    face: (brush) => { brush(4, 4, 2, 1, P.brown[1]); brush(7, 4, 3, 1, P.brown[1]); },
    front: (brush) => {
      armour(brush);
      brush(14, -8, 2, 18, P.white[4]);
      brush(15, -7, 1, 17, P.white[1]);
      brush(12, 10, 6, 1, P.gold[3]);
      brush(14, 11, 2, 3, P.wood[2]);
      brush(14, 14, 2, 1, P.gold[3]);
      brush(12, 11, 3, 2, P.stone[3]);
      brush(12, 12, 3, 1, P.stone[1]);
    },
  };

  // ---- Sir Evenfall and Sir Oddbright: the same knight twice, with every colour turned into its opposite
  const MOON = ['..mm..', '.mm...', '.mm...', '..mm..'];
  const SUN = ['m.mm.m', '.mmmm.', '.mmmm.', 'm.mm.m'];
  const twinKnight = ({ metal, coat, horns, blade, trim, eyes, sign, signColor, hat }) => {
    HATS[hat] = (brush) => {
      brush(2, -2, 8, 1, metal[3]);
      brush(1, -1, 10, 10, metal[3]);
      brush(2, 9, 8, 1, metal[2]);
      brush(2, -1, 3, 9, metal[4]);
      brush(9, 0, 2, 9, metal[2]);
      brush(3, 3, 9, 1, trim[3]);
      brush(4, 4, 8, 2, OUTLINE);
      dots(brush, [[6, 4], [9, 4]], eyes);
      brush(8, 6, 1, 3, OUTLINE);
      dots(brush, [[6, 7], [10, 7]], OUTLINE);
      [[-1, -2], [10, 11]].forEach(([low, high]) => {
        brush(low, -3, 2, 3, horns[2]);
        brush(high, -6, 2, 4, horns[3]);
      });
    };
    const cape = (brush) => {
      brush(-3, 10, 9, 5, coat[2]);
      brush(-4, 14, 9, 5, coat[2]);
      brush(-5, 18, 9, 5, coat[2]);
      brush(-3, 11, 1, 5, coat[3]);
      brush(-4, 15, 1, 5, coat[3]);
      brush(-5, 19, 1, 4, coat[3]);
      brush(-1, 15, 1, 8, coat[1]);
    };
    const front = (brush) => {
      armour(brush, metal, trim);
      brush(2, 11, 8, 10, coat[3]);
      brush(8, 11, 2, 10, coat[2]);
      brush(2, 16, 8, 1, trim[2]);
      brush(2, 20, 8, 1, trim[3]);
      paint(brush, sign, { m: signColor }, 3, 11);
      brush(14, -9, 2, 19, blade[4]);
      brush(15, -8, 1, 18, blade[1]);
      brush(12, 10, 6, 1, trim[3]);
      brush(14, 11, 2, 3, P.wood[2]);
      brush(14, 14, 2, 1, trim[3]);
      brush(12, 11, 3, 2, metal[3]);
      brush(12, 12, 3, 1, metal[1]);
    };
    return { hair: 'black', top: 'black', legs: 'black', hat, back: cape, front };
  };
  const NIGHT = { metal: P.black, coat: P.black, horns: P.white, blade: P.white, trim: P.red, eyes: P.red[3], sign: MOON, signColor: P.white[4], hat: 'todayNight' };
  const DAY = { metal: P.white, coat: P.white, horns: P.black, blade: P.black, trim: P.blue, eyes: P.blue[4], sign: SUN, signColor: P.gold[2], hat: 'todayDay' };
  TODAYS_LOOKS['sir-evenfall'] = twinKnight(NIGHT);
  TODAYS_LOOKS['sir-oddbright'] = { ...twinKnight(DAY), top: 'white', legs: 'white' };

  // A pumpkin of any size, lit from the left, with ribs.
  const LIT_PUMPKIN = '#f9a850'; // the lightest orange of the palette looks like skin
  const pumpkin = (brush, left, top, width, height) => {
    for (let y = 0; y < height; y += 1) {
      const fromMiddle = Math.abs((y + 0.5) / height - 0.5) * 2;
      const inset = Math.round((1 - Math.sqrt(1 - fromMiddle ** 3)) * width * 0.34);
      for (let x = inset; x < width - inset; x += 1) {
        const isRib = (x + 2) % 5 === 0;
        const isShaded = x > width * 0.74 || y > height * 0.86;
        const isLit = x < width * 0.3 && y < height * 0.3;
        const color = isRib || isShaded ? P.orange[2] : isLit ? LIT_PUMPKIN : P.orange[3];
        brush(left + x, top + y, 1, 1, color);
      }
    }
    const stem = left + Math.floor(width / 2) - 1;
    brush(stem, top - 2, 2, 2, P.green[2]);
    brush(stem + 2, top - 3, 2, 1, P.green[3]);
    brush(stem - 3, top - 1, 3, 1, P.green[3]);
  };

  // ---- Big Gourdon
  const moustache = (color) => (brush) => {
    brush(4, 7, 6, 2, P[color][3]);
    brush(3, 8, 1, 2, P[color][2]);
    brush(10, 8, 1, 2, P[color][2]);
  };
  const overalls = (brush) => {
    brush(3, 13, 6, 5, P.blue[2]);
    brush(3, 10, 1, 4, P.blue[2]);
    brush(8, 10, 1, 4, P.blue[1]);
  };
  const farmer = { hair: 'brown', top: 'red', legs: 'blue', face: moustache('brown') };
  // The pumpkin stands beside him, and his arms hang down.
  TODAYS_LOOKS['odo-bigpumpkin'] = { ...farmer, hat: 'straw', front: (brush) => { overalls(brush); pumpkin(brush, 9, 9, 18, 15); } };

  // ---- Brock Chain
  const darkGlasses = (color = 'blue') => (brush, pose) => {
    brush(3, 5, 9, 1, OUTLINE);
    brush(3, 5, 4, 2, OUTLINE);
    brush(8, 5, 4, 2, OUTLINE);
    dots(brush, [[4, 5], [9, 5]], P[color][3]);
    if (!pose.mouthOpen) brush(5, 8, 4, 1, P.white[4]);
  };
  const chain = (brush, y = 10) => {
    dots(brush, [[3, y], [4, y + 1], [5, y + 2], [8, y], [8, y + 1], [7, y + 2]], P.gold[3]);
    brush(5, y + 3, 3, 3, P.gold[3]);
    dots(brush, [[6, y + 4]], P.gold[1]);
  };
  const bigCoin = (brush, x, y) => {
    paint(brush, ['..gggg..', '.gyyyyg.', 'gyybbyyg', 'gyybyyyg', 'gyybbyyg', 'gyybbyyg', '.gyyyyg.', '..gggg..'], { g: P.gold[2], y: P.gold[3], b: P.gold[0] }, x, y);
  };
  const sneakers = (brush) => { brush(4, 22, 3, 1, P.white[4]); brush(8, 22, 4, 1, P.white[4]); };
  TODAYS_LOOKS['griselda-the-witch'] = { build: 'round', skin: 'tan', hair: 'brown', top: 'purple', legs: 'black', face: darkGlasses('gold'),
      hat: 'todayCrownCap',
      front: (brush) => {
        [[-1, 9], [2, 10], [8, 10], [11, 9]].forEach(([x, y]) => { brush(x, y, 4, 4, P.white[3]); dots(brush, [[x + 1, y + 1], [x + 2, y + 3]], P.black[2]); });
        chain(brush, 11);
        chain(brush, 14);
        bigCoin(brush, 14, 10);
        hand(brush, 13, 15, 'tan');
        sneakers(brush);
      } };
  HATS.todayCrownCap = (brush) => {
    brush(1, -1, 10, 3, P.gold[3]);
    [1, 5, 9].forEach((x) => brush(x, -4, 2, 3, P.gold[3]));
    dots(brush, [[2, 0], [6, 0], [10, 0]], P.red[2]);
    brush(1, 1, 10, 1, P.gold[2]);
  };

  // ---- people drawn whole, because they are slim, wide or tall
  // Skin, eyes and mouth. The eyes shut and the mouth opens as with everybody else.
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

  // ---- Isabella Rose: an elegant lady in green, with a long braid and a rose
  // A slim waist and a gown down to the floor. "wide" is how far it spreads at the hem.
  const gown = (brush, cloth, { skin, wide = 2, sleeves = false, belt = P.gold[3] }) => {
    brush(5, 9, 2, 2, skin[2]);
    brush(3, 10, 6, 2, skin[3]);
    brush(8, 10, 1, 2, skin[2]);
    brush(3, 12, 6, 3, cloth[3]);
    brush(8, 12, 1, 3, cloth[2]);
    dots(brush, [[5, 11], [3, 11], [8, 11]], cloth[3]);
    brush(4, 15, 4, 1, belt);
    const arm = sleeves ? cloth : skin;
    brush(2, 11, 1, 5, arm[3]);
    brush(9, 11, 1, 3, arm[2]);
    brush(10, 13, 2, 1, arm[3]);
    for (let y = 16; y < 24; y += 1) {
      const spread = Math.round(((y - 15) / 8) * wide + (y > 16 ? 1 : 0));
      const [from, width] = [4 - spread, 4 + spread * 2];
      brush(from, y, width, 1, cloth[3]);
      brush(from + width - 2 - Math.floor(spread / 2), y, 2 + Math.floor(spread / 2), 1, cloth[2]);
      brush(from + 1, y, 1, 1, cloth[4]);
      if (spread > 1) brush(6, y, 1, 1, cloth[2]);
    }
  };
  const partedHair = (brush, ramp) => { // round the face, parted at the side
    brush(2, -1, 7, 2, ramp[3]);
    brush(1, 0, 9, 2, ramp[3]);
    brush(3, -1, 4, 1, ramp[4]);
    brush(1, 2, 2, 7, ramp[3]);
    brush(9, 1, 2, 4, ramp[2]);
    brush(3, 2, 2, 1, ramp[3]);
  };
  const rose = (brush, x, y) => {
    paint(brush, ['.rr.', 'rRrr', 'rrRr', '.rr.'], { r: P.red[3], R: P.red[1] }, x, y);
    brush(x + 1, y + 4, 1, 6, P.green[2]);
    dots(brush, [[x + 2, y + 6]], P.green[3]);
  };
  const longBraid = (brush) => {
    brush(-1, 1, 4, 7, P.brown[2]);
    [6, 9, 12, 15].forEach((y, index) => {
      const x = -2 + (index % 2);
      brush(x, y, 3, 3, P.brown[3]);
      dots(brush, [[x + 1, y + 2]], P.brown[1]);
    });
    brush(-1, 18, 2, 1, P.gold[3]);
  };
  TODAYS_LOOKS['florian-holdstill'] = figure((brush, pose) => {
    const skin = SKIN_TONES.light;
    longBraid(brush);
    gown(brush, P.green, { skin, sleeves: true, wide: 3 });
    headOf(brush, pose, { skin, lips: P.red[2], lashes: true, chin: 4 });
    dots(brush, [[4, 6], [9, 6]], P.pink[3]);
    partedHair(brush, P.brown);
    rose(brush, 10, 5);
  });

  // ---- Bridget Again: always a bride, with a long veil, a small crown and flowers
  const veil = (brush) => {
    brush(-3, -1, 7, 19, P.white[2]);
    brush(-3, -1, 1, 19, P.white[3]);
    brush(-5, 16, 6, 7, P.white[2]);
  };
  const smallCrown = (brush) => {
    brush(3, -2, 7, 1, P.gold[3]);
    dots(brush, [[3, -3], [5, -3], [8, -3], [6, -4]], P.gold[3]);
    dots(brush, [[6, -3]], P.red[3]);
  };
  const BOUQUET = ['.r.p.', 'rprpr', 'prprp', '.ggg.', '..g..'];
  TODAYS_LOOKS['bridget-again'] = figure((brush, pose) => {
    const skin = SKIN_TONES.light;
    veil(brush);
    gown(brush, P.white, { skin, wide: 4 });
    headOf(brush, pose, { skin, lips: P.red[2], lashes: true, chin: 4 });
    dots(brush, [[4, 6], [9, 6]], P.pink[3]);
    partedHair(brush, P.roof);
    smallCrown(brush);
    paint(brush, BOUQUET, { r: P.red[3], p: P.pink[4], g: P.green[3] }, 9, 9);
  });

  // ---- Giga Chadwick
  // Broad shoulders and a narrow waist, two squares taller than the others, and a jaw that is strong but not swollen.
  const gladJaw = (brush, pose, skin, ramp) => {
    headOf(brush, pose, { skin, chin: 8, nose: false });
    brush(3, 9, 7, 1, skin[3]);
    brush(4, 9, 1, 1, skin[2]);
    brush(7, 9, 1, 1, skin[2]);
    brush(4, 3, 2, 1, ramp[1]);
    brush(7, 3, 3, 1, ramp[1]);
    if (!pose.mouthOpen) { brush(6, 7, 3, 1, P.white[4]); dots(brush, [[5, 7]], skin[1]); }
  };
  const quiff = (brush, ramp) => {
    brush(1, -2, 8, 3, ramp[2]);
    brush(3, -4, 8, 3, ramp[3]);
    brush(5, -4, 5, 1, ramp[4]);
    brush(1, 0, 2, 5, ramp[2]);
    brush(9, -1, 2, 2, ramp[3]);
  };
  const torso = (brush, main, shade, light) => {
    brush(0, 11, 12, 4, main);
    brush(1, 15, 10, 2, main);
    brush(2, 17, 8, 3, main);
    brush(1, 11, 4, 1, light);
    brush(9, 12, 2, 5, shade);
    brush(8, 17, 2, 3, shade);
  };
  const bigArms = (brush, upper, skin) => {
    brush(-2, 11, 3, 4, upper[3]); brush(-2, 11, 1, 3, upper[4]);
    brush(-2, 15, 3, 4, skin[3]); brush(-1, 19, 2, 1, skin[2]); brush(1, 13, 1, 6, OUTLINE);
    brush(11, 11, 3, 4, upper[2]);
    brush(11, 15, 3, 4, skin[2]); brush(11, 19, 2, 1, skin[1]); brush(10, 14, 1, 5, OUTLINE);
  };
  const openShirt = (brush, skin) => {
    torso(brush, P.white[3], P.white[2], P.white[4]);
    bigArms(brush, P.white, skin);
    brush(4, 11, 4, 5, skin[3]);
    brush(5, 16, 2, 2, skin[3]);
    brush(5, 12, 1, 5, skin[2]);
    dots(brush, [[4, 14], [7, 14]], skin[1]);
    brush(2, 19, 8, 1, P.wood[2]);
    brush(5, 19, 2, 1, P.gold[3]);
  };
  TODAYS_LOOKS['count-valentin-plumeworth'] = figure((brush, pose, legs) => {
    const skin = SKIN_TONES.light;
    legs(P.black);
    brush(4, 9, 4, 3, skin[2]);
    openShirt(brush, skin);
    gladJaw(brush, pose, skin, P.gold);
    quiff(brush, P.gold);
  }, 2);

  // ---- the magicians: what they bring changes the whole picture for a while
  const mushroom = (brush, x, y, wide = 9) => {
    const middle = x + Math.floor(wide / 2);
    brush(middle - 1, y + 4, 3, 4, P.white[3]);
    brush(middle + 1, y + 4, 1, 4, P.white[1]);
    brush(x, y + 2, wide, 3, P.red[2]);
    brush(x + 1, y + 1, wide - 2, 2, P.red[3]);
    brush(x + 2, y, wide - 4, 1, P.red[3]);
    brush(x + 2, y + 1, 2, 2, P.white[4]);
    brush(x + wide - 3, y + 2, 2, 2, P.white[4]);
  };
  HATS.todayMushroom = (brush) => {
    brush(-4, 0, 20, 4, P.purple[2]);
    brush(-3, -3, 18, 4, P.purple[3]);
    brush(-1, -5, 14, 2, P.purple[3]);
    brush(2, -6, 8, 1, P.purple[4]);
    [[-2, -2], [4, -4], [10, -2], [2, 1], [13, 1]].forEach(([x, y]) => brush(x, y, 2, 2, P.green[4]));
    brush(-4, 3, 20, 1, P.purple[1]);
  };
  TODAYS_LOOKS.fungilina = {
    build: 'old', skin: 'light', hair: 'green', style: 'long', top: 'purple', skirt: true, hat: 'todayMushroom',
    face: (brush, pose) => {
      brush(11, 6, 2, 2, P.skin[2]); // the nose
      dots(brush, [[12, 6]], P.green[2]);
      if (!pose.mouthOpen) brush(5, 8, 4, 1, P.white[4]);
    },
    front: (brush) => { brush(2, 16, 8, 1, P.green[3]); mushroom(brush, 12, 8); hand(brush, 13, 15); },
  };
  // Tall and thin, a long white coat, and hair that stands up.
  const coat = (brush, ramp, shirt) => {
    brush(2, 11, 8, 13, ramp[3]);
    brush(2, 11, 2, 12, ramp[4]);
    brush(8, 12, 2, 12, ramp[2]);
    brush(5, 11, 2, 8, shirt[3]);
    brush(6, 11, 1, 8, shirt[2]);
    brush(4, 11, 1, 4, ramp[2]);
    brush(7, 11, 1, 4, ramp[1]);
    brush(5, 19, 2, 5, P.black[2]);
    brush(1, 12, 1, 7, ramp[3]);
    brush(8, 14, 5, 2, ramp[3]);
    brush(8, 16, 5, 1, ramp[1]);
    brush(3, 18, 2, 1, ramp[1]);
  };
  const wildHair = (brush, ramp, spikes) => {
    brush(1, -1, 9, 3, ramp[3]);
    brush(1, 1, 2, 6, ramp[2]);
    spikes.forEach(([x, y, width, height]) => { brush(x, y, width, height, ramp[3]); brush(x, y, 1, height, ramp[4]); });
    brush(2, 1, 6, 1, ramp[2]);
  };
  const flask = (brush, x, y, ramp) => {
    paint(brush, ['..ww..', '..ww..', '..ww..', '.wppw.', 'wpppPw', 'wpPppw', '.wwww.'], { w: P.white[4], p: ramp[3], P: ramp[4] }, x, y);
    dots(brush, [[x + 2, y - 2], [x + 4, y - 4], [x + 1, y - 5]], ramp[4]);
  };
  const HAIR_ON_END = [[0, -4, 2, 4], [2, -7, 2, 7], [5, -9, 2, 8], [7, -6, 2, 6], [9, -4, 2, 4], [-1, 0, 2, 3]];
  TODAYS_LOOKS['doc-tremor'] = figure((brush, pose, legs) => {
    const skin = SKIN_TONES.light;
    legs(P.wood);
    brush(5, 9, 2, 2, skin[2]);
    coat(brush, P.white, P.purple);
    headOf(brush, pose, { skin, chin: 4, nose: true });
    if (!pose.mouthOpen) brush(5, 7, 4, 1, P.white[4]); // a grin that knows too much
    dots(brush, [[4, 6], [5, 6], [8, 6]], skin[1]);
    wildHair(brush, P.white, HAIR_ON_END);
    brush(4, 3, 3, 1, P.white[1]);
    brush(7, 2, 3, 1, P.white[1]);
    brush(13, 14, 2, 2, skin[3]);
    flask(brush, 12, 8, P.green);
  }, 4);

  // ---- the angry villagers: two pitchforks and a torch. Even with their gold they do not smile.
  const FLAME = ['...r...', '..rr...', '..ror..', '.rooor.', '.royor.', 'royyyor', 'royyyor', '.rooor.'];
  const FLAME_COLORS = { r: P.red[3], o: P.orange[3], y: P.gold[4] };
  const torch = (brush, x, y, length = 17) => {
    brush(x, y + 8, 1, length, P.wood[3]);
    brush(x - 1, y + 7, 3, 3, P.wood[1]);
    paint(brush, FLAME, FLAME_COLORS, x - 3, y);
  };
  const fork = (brush, x, y, length = 24) => {
    brush(x, y + 5, 1, length, P.wood[3]);
    brush(x - 3, y + 5, 7, 2, P.stone[3]);
    [-3, 0, 3].forEach((shift) => brush(x + shift, y, 1, 6, P.stone[4]));
  };
  // All of them stare at the king: eyes, eyebrows and mouth stand at the front of the face, only one cheek is seen.
  // The eyebrows fall towards the nose and the mouth is only a short, tight line.
  const MOUTH_COLOR = '#5a1020';
  const angryFace = (browColor, skinTone = 'light') => (brush, pose) => {
    const skin = SKIN_TONES[skinTone];
    brush(3, 4, 7, 5, skin[3]); // the usual face looks straight ahead
    dots(brush, [[4, 7]], P.red[3]);
    [[4, 2], [5, 3], [8, 3], [9, 2]].forEach(([x, y]) => brush(x, y, 2, 1, browColor));
    const eyeHeight = pose.eyesClosed ? 1 : 2;
    [6, 9].forEach((x) => brush(x, 6 - eyeHeight, 1, eyeHeight, OUTLINE));
    if (pose.mouthOpen) {
      brush(7, 7, 2, 2, MOUTH_COLOR);
      return;
    }
    const mouthY = pose.smiling ? 7 : 8;
    brush(7, mouthY, 2, 1, skin[1]);
  };
  const strongMan = { build: 'round', skin: 'tan', hair: 'black', style: 'bald', top: 'brown', legs: 'black', face: angryFace(P.black[0], 'tan') };
  const redhead = { hair: 'orange', top: 'green', legs: 'brown', face: angryFace(P.orange[1]) };
  const woman = { skin: 'brown', hair: 'black', style: 'braids', top: 'gold', skirt: true, apron: true, face: angryFace(P.black[0], 'brown') };
  const boy = { build: 'child', hair: 'gold', top: 'blue', legs: 'brown', face: angryFace(P.gold[1]) };
  const ANGRY_LOOK = { id: 'angry-villagers', members: [
    { x: -11, y: -3, look: { ...redhead, raised: 'left', front: (brush) => { fork(brush, -3, -11); brush(-1, 12, 3, 2, P.green[2]); hand(brush, -3, 12); } } },
    { x: 12, y: -3, look: { ...woman, raised: 'right', front: (brush) => { torch(brush, 13, -12); brush(10, 12, 2, 2, P.gold[1]); hand(brush, 12, 12, 'brown'); } } },
    { x: 1, y: -6, look: { ...strongMan, raised: 'right', front: (brush) => { fork(brush, 13, -13); brush(10, 12, 3, 2, P.brown[1]); brush(11, 14, 2, 3, P.brown[1]); hand(brush, 12, 11, 'tan'); } } },
    { x: -4, y: 1, look: boy },
  ] };
  REALM_LOOKS['angry-villagers'] = ANGRY_LOOK;

  Object.entries(TODAYS_LOOKS).forEach(([id, look]) => { look.id = `today-${id}`; });
}
