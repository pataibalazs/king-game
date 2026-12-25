// People of the castle, the nobility, the church and the town guard: quiet figures, close to the first eight.
{
  const WHITE = '#ffffff';
  const { stone, wood, plaster, dirt, leaf, red, blue, gold, green, orange, purple, roof, brown, black, white, grey, pink, teal } = PALETTE;

  // The five tones of a ramp under the digits 0-4, for the text rows below.
  const tones = (ramp) => ({ 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] });

  // Draws text rows with a mirroring brush: every run of one letter becomes one stroke.
  function paint(brush, x, y, rows, colors) {
    rows.forEach((row, rowIndex) => {
      const runs = row.matchAll(/([^.\s])\1*/g);
      for (const run of runs) {
        const letters = run[0];
        const color = colors[letters[0]];
        brush(x + run.index, y + rowIndex, letters.length, 1, color);
      }
    });
  }

  // Makes an item from text rows. left and top count from the hand, forward and down.
  function paintedItem(left, top, rows, colors) {
    return (layer, handX, handY, side) => {
      const brush = (x, y, width, height, color) => {
        const column = side > 0 ? handX + x : handX - x - width;
        layer.rect(column, handY + y, width, height, color);
      };
      paint(brush, left, top, rows, colors);
    };
  }

  const collar = (brush, light, dark) => {
    brush(2, 10, 8, 1, light);
    brush(8, 10, 2, 1, dark);
  };
  const blush = (brush) => {
    brush(3, 7, 2, 1, pink[3]);
    brush(9, 7, 1, 1, pink[3]);
  };

  // ---------------------------------------------------------------- hats
  HATS.courtFoolCap = (brush) => {
    paint(brush, -2, -3, [
      '...333....222...', '.33333332222222.', '3332333322221222', '33.3333322222.22', 'yy.3333322222.yy', '...yyyyyyyyyy...',
    ], { 3: red[3], 2: green[2], 1: green[1], y: gold[3] });
  };
  HATS.courtToque = (brush) => {
    brush(1, -4, 10, 1, WHITE);
    brush(0, -3, 12, 3, WHITE);
    brush(9, -3, 3, 3, white[2]);
    brush(1, 0, 10, 2, white[2]);
  };
  HATS.courtFlatCap = (brush) => {
    brush(1, -1, 10, 3, black[2]);
    brush(-1, -2, 14, 2, black[2]);
    brush(-1, -2, 9, 1, black[4]);
    brush(9, 1, 2, 1, black[1]);
  };
  HATS.courtBeret = (brush) => {
    brush(1, -2, 9, 1, blue[3]);
    brush(-1, -1, 12, 2, blue[2]);
    brush(-1, -1, 6, 1, blue[3]);
    brush(0, 1, 11, 1, blue[1]);
  };
  HATS.courtFeltHat = (brush) => {
    brush(2, -2, 8, 3, green[2]);
    brush(2, -2, 4, 2, green[3]);
    brush(-1, 1, 14, 2, green[2]);
    brush(-1, 1, 7, 1, green[3]);
    brush(2, 0, 8, 1, brown[1]);
  };
  HATS.courtWideHat = (brush) => {
    brush(2, -3, 8, 3, blue[1]);
    brush(2, -3, 4, 2, blue[2]);
    brush(2, 0, 8, 1, gold[3]);
    brush(-2, 1, 16, 2, blue[1]);
    brush(-2, 1, 8, 1, blue[2]);
    brush(0, -3, 2, 3, orange[3]);
    brush(-1, -1, 2, 2, orange[3]);
  };
  HATS.courtTurban = (brush) => {
    paint(brush, -1, -3, [
      '...44443333...', '.443333322333.', '44333224433322', '43322443333222', '.224433333322.', '..2222222222..',
    ], tones(plaster));
    brush(8, -1, 2, 2, teal[2]);
  };
  HATS.courtOpenHelm = (brush) => {
    brush(2, -2, 8, 1, stone[4]);
    brush(1, -1, 10, 4, stone[3]);
    brush(1, -1, 5, 2, stone[4]);
    brush(0, 2, 3, 7, stone[3]);
    brush(9, 2, 2, 7, stone[2]);
    brush(3, 3, 7, 1, stone[2]);
    brush(3, 9, 6, 1, stone[3]);
  };
  HATS.courtHeraldCap = (brush) => {
    brush(1, -2, 10, 3, purple[2]);
    brush(1, -2, 6, 2, purple[3]);
    brush(1, 1, 10, 1, gold[3]);
  };
  HATS.courtMitre = (brush) => {
    paint(brush, 1, -4, ['...4yy3...', '..44yy33..', '.444yy332.', '4444yy3322', '4444yy3322', 'yyyyyyyyyy'], { 4: WHITE, 3: white[3], 2: white[2], y: gold[3] });
  };
  HATS.courtVeil = (brush) => {
    brush(1, -1, 10, 3, black[2]);
    brush(2, -1, 5, 1, black[4]);
    brush(0, 1, 3, 10, black[2]);
    brush(9, 1, 2, 9, black[1]);
    brush(3, 2, 7, 1, WHITE);
    brush(3, 3, 1, 7, WHITE);
  };
  HATS.courtNightCap = (brush) => {
    brush(3, -3, 6, 1, red[3]);
    brush(1, -2, 10, 1, WHITE);
    brush(1, -1, 10, 1, red[3]);
    brush(-1, -1, 3, 3, red[3]);
    brush(-2, 2, 2, 3, red[2]);
    brush(-2, 5, 3, 2, WHITE);
    brush(1, 0, 10, 2, WHITE);
    brush(8, 0, 3, 2, white[2]);
  };
  HATS.courtDoctorHat = (brush) => {
    brush(2, -4, 8, 4, black[2]);
    brush(2, -4, 3, 4, black[3]);
    brush(2, 0, 8, 1, red[3]);
    brush(0, 1, 12, 1, black[2]);
    brush(0, 1, 5, 1, black[3]);
  };
  HATS.courtEarWool = (brush) => {
    brush(0, 4, 2, 3, WHITE);
    brush(10, 4, 2, 3, white[2]);
  };
  HATS.courtQuiff = (brush) => {
    paint(brush, 1, -3, ['...444433..', '.4443333332', '44333333322', '33333222222'], tones(pink));
  };
  HATS.courtHairband = (brush) => {
    brush(1, 1, 10, 1, gold[3]);
  };

  // ---------------------------------------------------------------- the four special ones
  HATS.courtHennin = (brush) => {
    for (let step = 0; step < 12; step += 1) {
      const width = 10 - Math.floor(step * 0.65);
      const left = 1 - Math.floor(step * 0.4);
      const y = 2 - step;
      const isBand = step < 2;
      const ramp = isBand ? gold : pink;
      brush(left, y, width, 1, ramp[2]);
      brush(left, y, Math.ceil(width * 0.4), 1, ramp[3]);
    }
    brush(-5, -10, 3, 4, WHITE);
    brush(-6, -7, 3, 5, WHITE);
    brush(-4, -6, 1, 4, white[2]);
  };
  HATS.courtShipHair = (brush) => {
    paint(brush, 0, -14, ['.....ff....', '..ww.mww...', '.wwW.mwwW..', '.....m.....', 'bbbbbbbbbbb', '.BBBBBBBBB.'], { w: WHITE, W: white[2], b: wood[2], B: wood[1], m: wood[3], f: red[3] });
    paint(brush, 0, -8, [
      '..4444333...', '.444333332..', '.332222233..', '.443333332..', '444433333322', '333222223332', '444333333322', '443333333322', '444433333322', '443333333222',
    ], tones(grey));
    brush(0, 2, 2, 7, grey[3]);
    brush(0, 5, 2, 1, grey[2]);
    brush(0, 8, 2, 1, grey[2]);
  };
  HATS.courtNest = (brush) => {
    paint(brush, -1, -9, [
      '......bbb.....', '.....bbbEb....', 'b....bbbbbyy..', 'BBb.bbbooo....', '.BBbbbBooo....', '..bbbBBooo....', '.4433443344.3.', '43322332233422', '.332233223322.', '..2222222222..',
    ], { ...tones(wood), b: blue[3], B: blue[2], o: orange[3], y: gold[3], E: OUTLINE });
  };
  const hugeMoustache = (brush) => {
    paint(brush, -6, 4, [
      '.333................222.', '33.33..............22.22', '33....................22', '333.....33333333.....222', '.3333333333333333333222.', '..33333333.3333332222...',
    ], tones(orange));
  };

  // ---------------------------------------------------------------- things in the hand
  const palm = PALETTE.skin[3];
  ITEMS.courtMarotte = paintedItem(0, -9, ['rr.gg', 'yrgry', '.SSS.', '.ESE.', '.SSS.', '.yyy.', '..w..', '..w..', '..w..', '..w..', '..w..'],
    { r: red[3], g: green[2], y: gold[3], S: palm, E: OUTLINE, w: wood[4] });
  ITEMS.courtLadle = paintedItem(1, -10, ['.444.', '44433', '44332', '43322', '.322.', '..w..', '..w..', '..w..', '..w..', '..w..', '..w..', '..w..', '..w..'], { ...tones(stone), w: wood[4] });
  ITEMS.courtBooks = paintedItem(0, -6, ['.rrrrrrr', '.Rpppppp', '.rrrrrrr', 'bbbbbbb.', 'Bpppppp.', 'bbbbbbb.', '.ggggggg', '.Gpppppp', '.ggggggg'],
    { r: red[3], R: red[1], b: blue[2], B: blue[1], g: green[2], G: green[1], p: plaster[4] });
  ITEMS.courtChest = paintedItem(-1, -5, ['.yyYYyy..', '444444443', '33s33s332', '222yy2221', '33s33s332', '22s22s221', '111111111'], { ...tones(wood), y: gold[3], Y: gold[4], s: stone[3] });
  ITEMS.courtSpyglass = paintedItem(0, -8, ['......33.', '....yy332', '...yyyg2.', '..yyygg..', '.yyygg...', '33ygg....', '332g.....', '.22......'], { ...tones(wood), y: gold[3], g: gold[2] });
  ITEMS.courtPlan = paintedItem(0, -10, ['444', '223', '443', '443', '443', '443', 'rrR', '443', '443', '443', '443', '443', '443'], { 4: plaster[4], 3: plaster[2], 2: plaster[1], r: red[3], R: red[2] });
  ITEMS.courtApple = paintedItem(0, -4, ['...g..', '..wg..', '.3322.', '334222', '333222', '332221', '.2221.'], { ...tones(red), 4: red[4], g: green[3], w: wood[1] });
  ITEMS.courtMirror = paintedItem(0, -8, ['.gggg.', 'gawwbg', 'gwwbbg', 'gwbbbg', '.gggg.', '..gG..', '..gG..', '..gG..', '..gG..'], { g: gold[3], G: gold[1], a: WHITE, w: blue[4], b: blue[3] });
  ITEMS.courtSweet = paintedItem(0, -9, ['.pppp.', 'pwwwwp', 'pwppwp', 'pwpwwp', 'pwpppp', '.pwww.', '..s...', '..s...', '..s...', '..s...', '..s...'], { p: pink[2], w: WHITE, s: plaster[3] });
  ITEMS.courtFrog = paintedItem(1, -5, ['.wE.wE.', '.33.33.', '3333333', '3444442', '3333322', '33...22'], { ...tones(green), E: OUTLINE, w: WHITE });
  ITEMS.courtPot = paintedItem(0, -7, ['...yG....', '..yyGG...', '...yG...y', '..yyGG.yy', '.yyyGGyG.', '.yyyGGG..', '.yyyGGG..', '..yyGG...', '.ddddd...'], { y: gold[3], G: gold[2], d: gold[1] });
  ITEMS.courtCane = paintedItem(0, -4, ['.333.', '33.33', '3...3', '3....', '3....', '3....', '3....', '3....', '3....', '3....', '3....', '3....', '3....'], tones(wood));
  ITEMS.courtShield = paintedItem(-1, -6, ['sssssssss', 'sbbbwwwws', 'sbbbwwwws', 'sbbbwwwws', 'swwwbbbbs', 'swwwbbbbs', 'swwwbbbbs', '.swwbbbs.', '..swbbs..', '...sss...'], { s: stone[4], b: blue[2], w: white[3] });
  ITEMS.courtTrumpet = paintedItem(0, -4, ['........y', '.......yy', 'yyyyyyyyy', 'ggggggggy', '..pppp.gg', '..pppp..g', '..pyyp...', '..pppp...', '..p..p...'], { y: gold[3], g: gold[1], p: purple[2] });
  ITEMS.courtFalcon = paintedItem(0, -9, ['...333..', '..33wEy.', '..333wy.', '.333www.', '.332wbw.', '3332www.', '332wbw..', '32..ww..', '2..y.y..', '.gggggg.', '.GGGGG..'], { ...tones(dirt), w: plaster[4], b: dirt[3], y: gold[3], E: OUTLINE, g: wood[3], G: wood[1] });
  ITEMS.courtBush = paintedItem(1, -11, ['.33.33...', '.32.32...', '.32.32...', '.44332...', '.4E3E2...', '.33332...', '4443332..', '4433322..', '3333222..', '.33221...', '...w.....', 'rrrrrrr..', '.rrrRR...', '.rrrRR...'], { ...tones(leaf), E: OUTLINE, w: wood[2], r: roof[3], R: roof[1] });
  ITEMS.courtHandBell = paintedItem(1, -4, ['..ww..', '..ww..', '..33..', '.4332.', '.4332.', '.4332.', '443322', '111111', '..ss..'], { 4: gold[3], 3: gold[2], 2: gold[1], 1: gold[0], w: wood[3], s: stone[1] });
  ITEMS.courtBible = paintedItem(0, -5, ['3333332', '333y332', '33yyy32', '333y332', '333y332', '3333332', 'pppppp2', '2222221'], { ...tones(red), 3: red[2], 2: red[1], 1: red[0], y: gold[3], p: plaster[4] });
  ITEMS.courtSoup = paintedItem(-1, -5, ['...o..gg.', '..ooo.g..', '444444444', '.3332222.', '.3332222.', '.3322221.', '..22211..'], { ...tones(black), 4: stone[3], 3: black[4], 2: black[3], 1: black[2], o: orange[3], g: green[3] });
  ITEMS.courtSongBook = paintedItem(-1, -6, ['.www.www.', 'rwwwswwwr', 'rwllswllr', 'rwwwswwwr', 'rwllswllr', 'rwwwswwwr', 'rrrrrrrrr'], { w: plaster[4], s: plaster[1], l: wood[3], r: red[2] });
  ITEMS.courtLantern = paintedItem(0, -4, ['..ss..', '.s..s.', 'ssssss', 'syYYys', 'syWYys', 'syYYys', 'syyygs', 'ssssss', '.dddd.'], { s: black[3], d: black[1], y: gold[3], Y: gold[4], W: WHITE, g: gold[2] });
  ITEMS.courtLeechJar = paintedItem(0, -7, ['.wwwwww.', '.WWWWWW.', '.aabbbb.', 'aabbbbbc', 'abgggbbc', 'abgEgbbc', 'abggggbc', 'abbggggc', '.cccccc.'], { w: wood[3], W: wood[1], a: WHITE, b: blue[4], c: blue[3], g: green[2], E: OUTLINE });
  ITEMS.courtScissors = paintedItem(1, -8, ['4.....3', '44...33', '.44.33.', '.44433.', '..433..', 'ttt.TTT', 't.t.T.T', 'ttt.TTT'], { 4: stone[4], 3: stone[3], t: teal[3], T: teal[2] });

  // ---------------------------------------------------------------- the people
  addCharacter('court', {
    name: 'Jingle the Jester',
    rank: 'court',
    look: {
      hair: 'orange', top: 'red', legs: 'green', hat: 'courtFoolCap', item: 'courtMarotte',
      front(brush) { collar(brush, gold[3], gold[2]); },
    },
    quest: {
      words: 'I have a new joke, Your Majesty! A goose, a ladder, your crown and some small change. May I?',
      thanks: 'Splendid! Somebody bring me the goose!',
      sorry: 'Then I shall tell it to the goose. She always laughs.',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Gaston Bigladle',
    rank: 'court',
    look: {
      build: 'round', skin: 'tan', hair: 'black', top: 'stone', legs: 'black', apron: true, hat: 'courtToque', item: 'courtLadle',
      face(brush) { brush(3, 7, 7, 1, black[2]); },
    },
    quest: {
      words: 'Forty eggs, eight loaves, one brave taster! A feast tonight is one hundred and fifty gold. May I?',
      thanks: 'Wonderful! Loosen your belt, Your Majesty!',
      sorry: 'Then it is porridge. Again. My ladle weeps.',
      change: { gold: -150, bread: -8 },
    },
  });

  addCharacter('court', {
    name: 'Chancellor Quillby',
    rank: 'court',
    look: {
      skin: 'brown', hair: 'grey', top: 'black', skirt: true, hat: 'courtFlatCap', item: 'courtBooks',
      front(brush) {
        collar(brush, WHITE, white[2]);
        brush(5, 12, 2, 4, gold[3]);
      },
      face(brush) { brush(1, 4, 2, 5, grey[3]); },
    },
    quest: {
      words: 'These are only the short laws. A shelf for the long ones is four logs and twenty gold. May we?',
      thanks: 'My back thanks you, Your Majesty. Both halves of it.',
      sorry: 'Then I shall keep walking. Please hold the door.',
      change: { gold: -20, wood: -4 },
    },
  });

  addCharacter('court', {
    name: 'Dame Tally Coffers',
    rank: 'court',
    look: {
      build: 'round', skin: 'dark', hair: 'black', style: 'topBun', top: 'green', skirt: true, item: 'courtChest',
      front(brush) { collar(brush, gold[3], gold[2]); },
    },
    quest: {
      words: 'I counted all night, and one coin is missing! Twenty gold for candles, and I count again. May I?',
      thanks: 'One, two, three... please do not talk to me now.',
      sorry: 'I shall count in my dreams, then. I always do.',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Celeste Farsight',
    rank: 'court',
    look: {
      skin: 'brown', hair: 'black', style: 'long', top: 'blue', skirt: true, item: 'courtSpyglass',
      front(brush) {
        brush(4, 12, 2, 2, gold[3]);
        brush(1, 21, 10, 1, gold[3]);
      },
    },
    quest: {
      words: 'I found a new star, round and shiny! For a pocketful of coins it is named after your belly. May I?',
      thanks: 'Tonight it will shine twice as proudly!',
      sorry: 'Then it shall be called Kevin.',
      change: { gold: -30 },
    },
  });

  addCharacter('court', {
    name: 'Orlando Archwright',
    rank: 'court',
    look: {
      skin: 'tan', hair: 'black', top: 'roof', legs: 'blue', beard: 'black', hat: 'courtBeret', item: 'courtPlan',
    },
    quest: {
      words: 'A new tower! Two hundred gold and ten logs, and it will lean only a little. May I begin?',
      thanks: 'Perfect! Please never stand on its left side.',
      sorry: 'Then I shall build it for the pigeons. In small.',
      change: { gold: -200, wood: -10 },
    },
  });

  addCharacter('court', {
    name: 'Florian Holdstill',
    rank: 'court',
    look: {
      hair: 'gold', style: 'curly', top: 'blue', legs: 'white', item: 'courtApple',
      front(brush) {
        brush(1, 10, 10, 2, WHITE);
        brush(8, 10, 3, 2, white[2]);
      },
      face(brush) { blush(brush); },
    },
    quest: {
      words: 'I have stood still for three weeks. If I scratch my nose, the painter wants twenty gold more. May I?',
      thanks: 'Ahhh! That was worth more than any painting.',
      sorry: 'As you wish. (His nose twitches sadly.)',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Duchess Wilhelmina of Highcone',
    rank: 'noble',
    look: {
      special: true, hair: 'orange', top: 'teal', skirt: true, hat: 'courtHennin',
      front(brush) { collar(brush, gold[3], gold[2]); },
      face(brush) { blush(brush); },
    },
    quest: {
      words: 'My hat is stuck in your door again. A taller door is a few boards, and gold not worth mentioning.',
      thanks: 'At last! I have been ducking since spring.',
      sorry: 'Then I must arrive lying down. How very undignified.',
      change: { gold: -40, wood: -5 },
    },
  });

  addCharacter('court', {
    name: 'Dowager Augusta Billows',
    rank: 'noble',
    look: {
      special: true, build: 'old', hair: 'grey', top: 'warm', skirt: true, hat: 'courtShipHair',
      front(brush) {
        brush(2, 10, 9, 2, WHITE);
        brush(9, 10, 2, 2, white[2]);
      },
      face(brush) { blush(brush); },
    },
    quest: {
      words: 'My hair will set sail on your pond! Crew and brass band cost a fortune, but one never says so. May I?',
      thanks: 'All aboard! Mind the hairpins.',
      sorry: 'Then I shall wait for rain, like a proper captain.',
      change: { gold: -150 },
    },
  });

  addCharacter('court', {
    name: 'Count Valentin Plumeworth',
    rank: 'noble',
    look: {
      skin: 'tan', hair: 'black', style: 'long', top: 'orange', legs: 'blue', hat: 'courtWideHat', item: 'courtMirror',
      front(brush) { collar(brush, WHITE, white[2]); },
      face(brush) {
        brush(3, 7, 3, 1, black[1]);
        brush(7, 7, 3, 1, black[1]);
      },
    },
    quest: {
      words: 'This mirror shows only half of my beauty, Your Majesty. A bigger one is a mere trifle. May I?',
      thanks: 'You have excellent taste! Nearly as good as mine.',
      sorry: 'Then half of me is deeply hurt. The left half.',
      change: { gold: -30 },
    },
  });

  addCharacter('court', {
    name: 'Baron Bristlewick',
    rank: 'noble',
    look: {
      special: true, build: 'round', hair: 'orange', style: 'bald', top: 'green', legs: 'white',
      front(brush) {
        brush(5, 12, 2, 1, gold[3]);
        brush(5, 14, 2, 1, gold[3]);
      },
      face(brush) { hugeMoustache(brush); },
    },
    quest: {
      words: 'A moustache contest! It empties a royal treasury, but I promise to look surprised when I win. May I?',
      thanks: 'Ha! Bring the wax! Bring all the wax!',
      sorry: 'My moustache is drooping. Look what you have done.',
      change: { gold: -500 },
    },
  });

  addCharacter('court', {
    name: 'Prince Tibbles the Small',
    rank: 'noble',
    look: {
      build: 'child', hair: 'gold', top: 'purple', legs: 'white', item: 'courtSweet',
      front(brush) {
        brush(1, 10, 10, 1, WHITE);
        brush(5, 11, 2, 1, gold[3]);
      },
      face(brush) {
        brush(4, 4, 2, 1, gold[1]);
        brush(8, 4, 2, 1, gold[1]);
        blush(brush);
      },
    },
    quest: {
      words: 'I want a pony! A blue one! It costs seventy-five gold, and it must know my name! Please?',
      thanks: 'Finally! ...Can it be a dragon instead?',
      sorry: 'I am going to hold my breath! ...Tomorrow.',
      change: { gold: -75 },
    },
  });

  addCharacter('court', {
    name: 'Princess Rosabel',
    rank: 'noble',
    look: {
      skin: 'dark', hair: 'black', style: 'curly', top: 'pink', skirt: true, hat: 'courtHairband', item: 'courtFrog',
      front(brush) { collar(brush, WHITE, white[2]); },
    },
    quest: {
      words: 'This frog says he is a rich prince, Your Majesty. May he have the guest room?',
      thanks: 'He says ribbit, and he pays for a week. Royal manners!',
      sorry: 'He says ribbit. I shall not translate that.',
      change: { gold: 20 },
    },
  });

  addCharacter('court', {
    name: 'Ambassador Idris Sandrose',
    rank: 'noble',
    look: {
      skin: 'brown', hair: 'black', top: 'teal', skirt: true, beard: 'black', hat: 'courtTurban', item: 'courtPot',
      front(brush) { brush(2, 15, 8, 2, orange[3]); brush(8, 15, 2, 2, orange[2]); },
    },
    quest: {
      words: 'From my land: a drink so black that nobody sleeps! Seventy-five gold, Your Majesty, pot included.',
      thanks: 'Sip slowly. Your left ear may dance a little.',
      sorry: 'Then I drink it alone, and count sheep until Tuesday.',
      change: { gold: -75, bread: 5 },
    },
  });

  addCharacter('court', {
    name: 'Sir Cedric Clatterby',
    rank: 'noble',
    look: {
      hair: 'brown', top: 'stone', legs: 'stone', hat: 'courtOpenHelm',
      front(brush) {
        brush(0, 11, 3, 3, stone[4]);
        brush(9, 11, 3, 3, stone[3]);
        brush(4, 11, 3, 4, stone[4]);
        brush(3, 20, 3, 1, stone[4]);
        brush(7, 20, 3, 1, stone[4]);
      },
    },
    quest: {
      words: 'Stuck in this armour since Easter, Your Majesty! The smith wants twenty gold to open it. May he?',
      thanks: 'Hooray! Stand back, please. It may smell a little.',
      sorry: 'Then pass me the soup. With a very long straw.',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Sir Osbert Rustwick',
    rank: 'noble',
    look: {
      build: 'old', hair: 'white', top: 'roof', legs: 'brown', beard: 'white', item: 'courtCane',
      front(brush) {
        brush(0, 11, 3, 3, stone[3]);
        brush(9, 11, 3, 3, stone[2]);
        brush(3, 20, 3, 1, stone[3]);
      },
    },
    quest: {
      words: 'I squeak on every stair, Your Majesty. May I have a drop of gold for oil? It is for my knees.',
      thanks: 'Listen! Silence! I can sneak up on breakfast again!',
      sorry: 'Squeak, then. At least the mice think I am family.',
      change: { gold: -10 },
    },
  });

  addCharacter('court', {
    name: 'Wendel Manyshields',
    rank: 'court',
    look: {
      build: 'child', skin: 'brown', hair: 'black', top: 'leaf', legs: 'wood', item: 'courtShield',
    },
    quest: {
      words: 'The knights said "just hold this", Your Majesty. On Monday! May I put it down?',
      thanks: 'Thank you! (CLANG. ...Clang.)',
      sorry: 'It is fine. I cannot feel my arms anyway.',
      change: { wood: 5 },
    },
  });

  addCharacter('court', {
    name: 'Tamsin Loudwell',
    rank: 'court',
    look: {
      skin: 'dark', hair: 'black', style: 'braids', top: 'gold', legs: 'purple', hat: 'courtHeraldCap', item: 'courtTrumpet',
    },
    quest: {
      words: 'TA-DAAA! Pardon, Your Majesty. For twenty gold I announce your breakfast every day at five. May I?',
      thanks: 'TA-DAAA! That one was for joy.',
      sorry: 'Ta-da... (It is the saddest little toot.)',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Isolde Kestrel',
    rank: 'court',
    look: {
      skin: 'tan', hair: 'red', style: 'ponytail', top: 'leaf', legs: 'dirt', item: 'courtFalcon',
    },
    quest: {
      words: 'My falcon brings back only socks, Your Majesty. May we practise in your garden?',
      thanks: 'Off you go, Swift! No socks! ...Oh. But this one jingles.',
      sorry: 'Then we must keep hunting on washing day.',
      change: { gold: 20 },
    },
  });

  addCharacter('court', {
    name: 'Fergus Hedgeley',
    rank: 'court',
    look: {
      hair: 'orange', top: 'plaster', legs: 'dirt', beard: 'orange', apron: true, apronColor: 'dirt', hat: 'courtFeltHat', item: 'courtBush',
    },
    quest: {
      words: 'This was meant to be a lion, Your Majesty. Fifty gold, and I try again on the big hedge. May I?',
      thanks: 'You will see! It will roar! ...Or hop.',
      sorry: 'Do not listen, Bunny. You are a very fine lion.',
      change: { gold: -50, wood: 6 },
    },
  });

  addCharacter('court', {
    name: 'Alfred Dongworth',
    rank: 'church',
    look: {
      build: 'round', hair: 'brown', top: 'wood', legs: 'blue', hat: 'courtEarWool', item: 'courtHandBell',
      face(brush) { brush(3, 7, 7, 1, brown[2]); },
    },
    quest: {
      words: 'WHAT? SPEAK UP, YOUR MAJESTY! A NEW ROPE FOR THE BIG BELL IS TWENTY GOLD! MAY I?',
      thanks: 'NO THANK YOU, I HAVE EATEN! ...OH! A ROPE! BLESS YOU!',
      sorry: 'YES, LOVELY WEATHER! GOODBYE!',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Bishop Barnabas',
    rank: 'church',
    look: {
      skin: 'dark', hair: 'white', top: 'purple', skirt: true, beard: 'white', hat: 'courtMitre', item: 'courtBible',
      front(brush) {
        brush(5, 13, 2, 9, gold[3]);
      },
    },
    quest: {
      words: 'The church roof leaks right onto my hat! A cartload of wood mends it, and you get the collection plate.',
      thanks: 'Bless you! My hat was growing mushrooms.',
      sorry: 'Then I shall preach under an umbrella. A holy one.',
      change: { gold: 75, wood: -12, people: 2 },
    },
  });

  addCharacter('court', {
    name: 'Sister Philippa',
    rank: 'church',
    look: {
      build: 'round', hair: 'brown', top: 'black', skirt: true, hat: 'courtVeil', item: 'courtSoup',
      front(brush) { brush(3, 10, 7, 2, WHITE); brush(8, 10, 2, 2, white[2]); },
      face(brush) { blush(brush); },
    },
    quest: {
      words: 'The soup is ready, but the hungry want bread. May I have twelve loaves? The rich pay for seconds.',
      thanks: 'Bless you! Sit down, you look thin. Well, almost.',
      sorry: 'Then I will feed them on the stairs. They are warm.',
      change: { gold: 50, bread: -12, people: 2 },
    },
  });

  addCharacter('court', {
    name: 'Little Lucian Lark',
    rank: 'church',
    look: {
      build: 'child', skin: 'brown', hair: 'brown', top: 'red', skirt: true, item: 'courtSongBook',
      front(brush) {
        brush(1, 10, 10, 4, WHITE);
        brush(8, 10, 3, 4, white[2]);
        brush(5, 10, 2, 2, red[2]);
      },
      face(brush) { brush(5, 8, 2, 2, '#7a1f2e'); },
    },
    quest: {
      words: 'Laaaa! For a few small coins I hold this note until supper, Your Majesty. Shall I show you?',
      thanks: 'Laaaaaaaaaaaaaaaaaaaaaaaaa! (Breath.) aaaa!',
      sorry: 'La. (He closes the book very quietly.)',
      change: { gold: -10 },
    },
  });

  addCharacter('court', {
    name: 'Hollis of the Hollow Oak',
    rank: 'church',
    look: {
      special: true, build: 'old', skin: 'tan', hair: 'grey', top: 'dirt', skirt: true, beard: 'grey', hat: 'courtNest',
      face(brush) { brush(3, 12, 6, 2, grey[2]); brush(4, 14, 4, 1, grey[2]); },
    },
    quest: {
      words: 'I said nothing for ten years. Now the bird talks! May I have a few seeds, Your Majesty?',
      thanks: 'She says you are nice. She says it very often.',
      sorry: 'Shh. No, not you, Your Majesty. The bird.',
      change: { bread: -4 },
    },
  });

  addCharacter('court', {
    name: 'Humphrey Lampwick',
    rank: 'court',
    look: {
      hair: 'brown', top: 'blue', legs: 'black', hat: 'courtNightCap', item: 'courtLantern',
      face(brush, pose) {
        brush(4, 7, 2, 1, purple[4]);
        brush(8, 7, 2, 1, purple[4]);
        if (pose.eyesClosed) return;
        brush(5, 5, 1, 1, PALETTE.skin[2]);
        brush(8, 5, 1, 1, PALETTE.skin[2]);
      },
    },
    quest: {
      words: 'All is well... yaaawn... May I watch the night with my eyes closed, Your Majesty, for a small wage?',
      thanks: 'You will not even notice... zzz...',
      sorry: 'Yes, Your Majesty. Wide awake. (He is asleep.)',
      change: { gold: -20 },
    },
  });

  addCharacter('court', {
    name: 'Doctor Mendlesham',
    rank: 'court',
    look: {
      skin: 'brown', hair: 'white', top: 'red', skirt: true, hat: 'courtDoctorHat', item: 'courtLeechJar',
      front(brush) { collar(brush, WHITE, white[2]); },
      face(brush) { brush(4, 9, 4, 2, WHITE); brush(5, 11, 2, 1, white[2]); },
    },
    quest: {
      words: 'Say "aah", Your Majesty! This is Lionel, my best leech. One nibble is forty gold. May he?',
      thanks: 'Lionel says you are healthy, and a little salty.',
      sorry: 'Poor Lionel! He had put on his good smile.',
      change: { gold: -40 },
    },
  });

  addCharacter('court', {
    name: 'Maestro Pompadello',
    rank: 'court',
    look: {
      skin: 'tan', hair: 'pink', top: 'teal', legs: 'black', apron: true, hat: 'courtQuiff', item: 'courtScissors',
      face(brush) { brush(3, 7, 6, 1, pink[1]); },
    },
    quest: {
      words: 'That beard is calling me, Your Majesty! Ten gold for a little snip? Or for a big one?',
      thanks: 'Magnificent! Do not breathe, do not sneeze!',
      sorry: 'Then I shall trim the carpets. They never say no.',
      change: { gold: -10 },
    },
  });
}
