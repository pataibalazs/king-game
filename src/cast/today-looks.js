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
  HATS.todayHelm = (brush) => {
    brush(1, -2, 10, 6, P.stone[4]);
    brush(1, -2, 4, 5, P.white[4]);
    brush(9, -1, 2, 5, P.stone[3]);
    brush(0, 3, 3, 6, P.stone[4]);
    brush(10, 3, 1, 6, P.stone[3]);
    brush(1, 3, 10, 1, P.gold[3]);
    brush(3, -6, 4, 4, P.red[3]);
    brush(-1, -7, 6, 3, P.red[3]);
    brush(-3, -6, 4, 5, P.red[2]);
    brush(-4, -3, 3, 5, P.red[2]);
  };
  TODAYS_LOOKS['sir-cedric-clatterby'] = {
    hair: 'brown', top: 'stone', legs: 'stone', hat: 'todayHelm',
    back: (brush) => {
      brush(-3, 10, 8, 12, P.red[2]);
      brush(-4, 14, 4, 9, P.red[2]);
      brush(-4, 14, 1, 9, P.red[3]);
      brush(-1, 12, 1, 10, P.red[1]);
    },
    face: (brush) => dots(brush, [[4, 4], [5, 4], [8, 4], [9, 4]], P.brown[1]),
    front: (brush) => {
      brush(2, 10, 8, 7, P.stone[4]);
      brush(2, 10, 3, 6, P.white[4]);
      brush(8, 11, 2, 6, P.stone[3]);
      brush(-1, 10, 4, 3, P.stone[4]);
      brush(9, 10, 4, 3, P.stone[3]);
      brush(5, 12, 2, 3, P.gold[3]);
      brush(2, 16, 8, 1, P.gold[2]);
      brush(3, 18, 3, 4, P.stone[4]);
      brush(7, 18, 3, 4, P.stone[3]);
      brush(12, 11, 3, 3, P.stone[3]);
      brush(14, -9, 2, 18, P.white[4]);
      brush(15, -9, 1, 18, P.stone[4]);
      dots(brush, [[14, -10]], P.white[4]);
      brush(12, 9, 6, 1, P.gold[3]);
      brush(14, 10, 2, 4, P.wood[2]);
      hand(brush, 13, 11);
    },
  };

  // A pumpkin of any size, lit from the left, with ribs.
  const pumpkin = (brush, left, top, width, height) => {
    for (let y = 0; y < height; y += 1) {
      const fromMiddle = Math.abs((y + 0.5) / height - 0.5) * 2;
      const inset = Math.round((1 - Math.sqrt(1 - fromMiddle ** 3)) * width * 0.34);
      for (let x = inset; x < width - inset; x += 1) {
        const isRib = (x + 2) % 5 === 0;
        const isShaded = x > width * 0.74 || y > height * 0.86;
        const isLit = x < width * 0.3 && y < height * 0.3;
        const tone = isRib || isShaded ? 2 : isLit ? 4 : 3;
        brush(left + x, top + y, 1, 1, P.orange[tone]);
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
  TODAYS_LOOKS['odo-bigpumpkin'] = { ...farmer, hat: 'straw', front: (brush) => { overalls(brush); pumpkin(brush, 4, 9, 18, 13); hand(brush, 5, 19); hand(brush, 12, 20); } };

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

  // ---- Velvet: an elegant lady with wonderful hair
  const ladyFace = (lips = 'red') => (brush, pose) => {
    dots(brush, [[4, 4], [6, 4], [8, 4], [10, 4]], OUTLINE);
    if (!pose.mouthOpen) brush(6, 8, 3, 1, P[lips][2]);
    dots(brush, [[3, 7]], P.pink[3]);
  };
  const bareShoulders = (brush, skin) => {
    brush(2, 10, 8, 2, SKIN_TONES[skin][3]);
    brush(8, 10, 2, 2, SKIN_TONES[skin][2]);
    brush(0, 12, 2, 4, SKIN_TONES[skin][3]);
    brush(10, 12, 2, 4, SKIN_TONES[skin][2]);
  };
  const longHair = (color) => (brush) => {
    brush(-3, 1, 7, 13, P[color][2]);
    brush(-4, 4, 5, 13, P[color][3]);
    brush(-5, 9, 4, 9, P[color][3]);
    brush(-3, 4, 1, 10, P[color][4]);
    brush(-6, 16, 3, 3, P[color][2]);
  };
  const fringe = (brush, color) => {
    brush(0, -2, 10, 3, P[color][3]);
    brush(2, -3, 7, 1, P[color][4]);
    brush(9, -1, 3, 4, P[color][3]);
    brush(0, 1, 3, 4, P[color][3]);
  };
  const ROSE = ['.rrr.', 'rrRrr', 'rRRRr', '.rrr.'];
  TODAYS_LOOKS['florian-holdstill'] = { hair: 'roof', top: 'red', skirt: true, back: longHair('roof'), face: (brush, pose) => { fringe(brush, 'roof'); ladyFace()(brush, pose); dots(brush, [[2, 9]], P.gold[3]); },
      front: (brush) => { bareShoulders(brush, 'light'); brush(2, 16, 8, 1, P.gold[3]); brush(12, 8, 1, 7, P.green[2]); paint(brush, ROSE, { r: P.red[3], R: P.red[1] }, 10, 4); hand(brush, 11, 14); } };

  // ---- Giga Chadwick: all muscles and jaw, and no shirt
  const jaw = (brush, pose, { hair = 'black', stubble = true } = {}) => {
    const skin = SKIN_TONES.light;
    brush(1, -2, 9, 3, P[hair][2]);
    brush(3, -3, 8, 2, P[hair][3]);
    brush(9, -2, 3, 2, P[hair][2]);
    brush(1, 7, 11, 4, skin[3]);
    brush(2, 11, 10, 1, skin[2]);
    brush(1, 7, 1, 4, skin[2]);
    brush(3, 4, 3, 1, P[hair][1]);
    brush(8, 4, 3, 1, P[hair][1]);
    dots(brush, [[3, 8], [4, 9], [7, 11]], skin[1]);
    if (stubble) dots(brush, [[3, 10], [5, 10], [7, 10], [9, 10], [11, 10], [4, 11], [6, 11], [9, 11]], P[hair][3]);
    if (pose.mouthOpen) brush(6, 9, 4, 1, '#7a1f2e');
    else brush(6, 9, 5, 1, skin[0]);
  };
  const chest = (brush) => {
    const skin = SKIN_TONES.light;
    brush(-1, 11, 14, 3, skin[3]);
    brush(0, 12, 12, 3, skin[3]);
    brush(2, 15, 8, 3, skin[3]);
    brush(1, 12, 4, 1, skin[4]);
    brush(7, 12, 3, 1, skin[4]);
    brush(1, 14, 5, 1, skin[1]);
    brush(7, 14, 4, 1, skin[1]);
    brush(6, 12, 1, 6, skin[2]);
    brush(3, 16, 7, 1, skin[2]);
    brush(9, 15, 1, 3, skin[2]);
  };
  const armsDown = (brush) => {
    const skin = SKIN_TONES.light;
    [[-4, 3], [12, 2]].forEach(([x, tone]) => {
      brush(x, 11, 4, 5, skin[tone]);
      brush(x, 12, 1, 2, skin[4]);
      brush(x + 1, 16, 3, 3, skin[tone]);
      brush(x + 1, 15, 3, 1, skin[1]);
    });
    brush(0, 14, 1, 5, OUTLINE);
    brush(11, 15, 1, 4, OUTLINE);
  };
  const chad = { hair: 'black', top: 'skin', legs: 'black' };
  TODAYS_LOOKS['count-valentin-plumeworth'] = { ...chad, hair: 'gold', legs: 'white', face: (brush, pose) => {
      jaw(brush, pose, { hair: 'gold', stubble: false });
      [[0, 1], [2, 0], [4, 1], [6, 0], [8, 1], [10, 0]].forEach(([x, y]) => brush(x, y, 2, 1, P.green[3]));
    }, front: (brush) => {
      chest(brush);
      armsDown(brush);
      brush(1, 17, 10, 5, P.white[4]);
      [3, 6, 9].forEach((x) => brush(x, 18, 1, 4, P.white[2]));
      [[8, 11], [7, 12], [6, 13], [5, 14], [4, 15], [3, 16]].forEach(([x, y]) => brush(x, y, 3, 1, P.white[4]));
    } };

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
  TODAYS_LOOKS['doc-tremor'] = {
    build: 'round', skin: 'tan', hair: 'teal', style: 'spiky', beard: 'teal', top: 'orange', legs: 'purple',
    face: (brush, pose) => { dots(brush, [[4, 5], [6, 6], [8, 6], [10, 5]], OUTLINE); if (!pose.mouthOpen) brush(5, 8, 4, 1, P.white[4]); },
    front: (brush) => {
      [[2, 'pink'], [5, 'green'], [8, 'blue']].forEach(([x, color]) => { brush(x, 12, 2, 1, P.wood[3]); brush(x, 13, 2, 4, P[color][3]); dots(brush, [[x, 13]], P.white[4]); });
      brush(1, 17, 10, 1, P.wood[1]);
      paint(brush, ['...kk...', '..gwwg..', '...gg...', '..gppg..', '.gppppg.', 'gpwpppPg', 'gppppPPg', 'gpppPPPg', '.gggggg.'], { k: P.wood[3], g: P.white[2], w: P.white[4], p: P.pink[3], P: P.pink[2] }, 12, 7);
      dots(brush, [[15, 5], [17, 3], [14, 2]], P.pink[4]);
      hand(brush, 12, 15, 'tan');
    },
  };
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
  // The eyebrows fall towards the nose and the corners of the mouth hang down. When they talk, they shout.
  const MOUTH_COLOR = '#5a1020';
  const angryFace = (browColor, skinTone = 'light') => (brush, pose) => {
    const skin = SKIN_TONES[skinTone];
    brush(3, 4, 7, 5, skin[3]); // the usual face looks straight ahead
    dots(brush, [[4, 7]], P.red[3]);
    [[4, 2], [5, 3], [8, 3], [9, 2]].forEach(([x, y]) => brush(x, y, 2, 1, browColor));
    const eyeHeight = pose.eyesClosed ? 1 : 2;
    [6, 9].forEach((x) => brush(x, 6 - eyeHeight, 1, eyeHeight, OUTLINE));
    if (pose.mouthOpen) {
      brush(6, 7, 4, 1, MOUTH_COLOR);
      brush(5, 8, 5, 2, MOUTH_COLOR);
      brush(7, 9, 2, 1, P.red[3]);
      return;
    }
    const mouthY = pose.smiling ? 7 : 8;
    brush(6, mouthY, 4, 1, MOUTH_COLOR);
    if (!pose.smiling) dots(brush, [[5, 9]], MOUTH_COLOR);
  };
  const strongMan = { build: 'round', skin: 'tan', hair: 'black', style: 'bald', top: 'brown', legs: 'black', face: angryFace(P.black[0], 'tan') };
  const redhead = { hair: 'orange', style: 'spiky', top: 'green', legs: 'brown', face: angryFace(P.orange[1]) };
  const woman = { skin: 'brown', hair: 'black', style: 'braids', top: 'gold', skirt: true, apron: true, face: angryFace(P.black[0], 'brown') };
  const boy = { build: 'child', hair: 'gold', style: 'spiky', top: 'blue', legs: 'brown', face: angryFace(P.gold[1]) };
  const ANGRY_LOOK = { id: 'angry-villagers', members: [
    { x: -11, y: -3, look: { ...redhead, front: (brush) => { fork(brush, -3, -11); hand(brush, -3, 12); } } },
    { x: 12, y: -3, look: { ...woman, front: (brush) => { torch(brush, 13, -12); hand(brush, 12, 12, 'brown'); } } },
    { x: 1, y: -6, look: { ...strongMan, front: (brush) => { fork(brush, 13, -13); hand(brush, 12, 11, 'tan'); } } },
    { x: -4, y: 1, look: boy },
  ] };
  REALM_LOOKS['angry-villagers'] = ANGRY_LOOK;

  Object.entries(TODAYS_LOOKS).forEach(([id, look]) => { look.id = `today-${id}`; });
}
