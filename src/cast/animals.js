{ // Animals that queue before the king. Everything faces right and stands on y = 49.
  const FLOOR = 49;
  // Letters every picture may use. Digits 0-4 are the animal's own ramp, dark to light.
  const LETTERS = {
    k: OUTLINE, K: PALETTE.black[1], j: PALETTE.black[2], J: PALETTE.black[3],
    W: '#ffffff', w: PALETTE.white[2], v: PALETTE.white[1],
    r: PALETTE.red[3], q: PALETTE.red[2], Q: PALETTE.red[1],
    y: PALETTE.gold[3], g: PALETTE.gold[2], G: PALETTE.gold[1], Y: PALETTE.gold[4],
    o: PALETTE.orange[3], O: PALETTE.orange[2],
    p: PALETTE.pink[3], P: PALETTE.pink[2], i: PALETTE.pink[4],
    b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
    n: PALETTE.wood[4], N: PALETTE.wood[3], m: PALETTE.wood[2], M: PALETTE.wood[1],
    t: PALETTE.teal[2], T: PALETTE.teal[3], h: PALETTE.teal[1],
    l: PALETTE.leaf[3], L: PALETTE.leaf[2], H: PALETTE.leaf[1],
    u: PALETTE.purple[3], U: PALETTE.purple[2],
    s: PALETTE.stone[3], S: PALETTE.stone[2], z: PALETTE.stone[4],
    f: PALETTE.plaster[3], F: PALETTE.plaster[2], d: PALETTE.plaster[1],
  };

  // Draws text rows. X/e = a tall eye (the upper square closes), x = a small eye.
  function art(layer, pose, rows, ramp, left, top, extra = {}) {
    const lid = extra.lid || ramp[3];
    const eyes = pose.eyesClosed ? { X: lid, e: OUTLINE, x: ramp[1] } : { X: OUTLINE, e: OUTLINE, x: OUTLINE };
    const own = { 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] };
    const colors = { ...LETTERS, ...own, ...eyes, ...extra };
    layer.map(rows, colors, left, top);
  }

  // A ball with clean bands of colour, lit from the top left.
  function ball(layer, centerX, centerY, radiusX, radiusY, ramp, bias = 0) {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const depth = Math.sqrt(1 - distance);
        const brightness = 0.46 - nx * 0.26 - ny * 0.4 + depth * 0.26 + bias;
        const step = Math.floor(brightness * ramp.length);
        layer.dot(x, y, ramp[clamp(step, 1, 4)]);
      }
    }
  }

  // A long body with cut corners: light back, dark belly.
  function trunk(layer, x, y, width, height, ramp, cut = 2) {
    for (let row = 0; row < height; row += 1) {
      const fromEdge = Math.min(row, height - 1 - row);
      const inset = Math.max(cut - fromEdge, 0);
      const isBelly = row >= height * 0.7;
      const rowColor = isBelly ? ramp[2] : ramp[3];
      layer.rect(x + inset, y + row, width - inset * 2, 1, rowColor);
    }
    layer.rect(x + cut, y, Math.round(width * 0.6), 1, ramp[4]);
    layer.rect(x + cut - 1, y + 1, 3, 1, ramp[4]);
    layer.rect(x + width - 2, y + cut, 1, height - cut * 2, ramp[2]);
  }

  // A slanted neck from (bottomX, bottomY) up to (topX, topY), darker at the throat.
  function neck(layer, topX, topY, topWidth, bottomX, bottomY, bottomWidth, ramp) {
    for (let y = topY; y <= bottomY; y += 1) {
      const along = (y - topY) / (bottomY - topY);
      const x = Math.round(topX + (bottomX - topX) * along);
      const width = Math.round(topWidth + (bottomWidth - topWidth) * along);
      layer.rect(x, y, width, 1, ramp[3]);
      layer.rect(x + width - 2, y, 2, 1, ramp[2]);
    }
  }

  // places: [x, isFar]. Far legs are darker. The legs swap a little while walking.
  function legs(layer, pose, places, top, width, near, far, foot, footHeight = 1) {
    places.forEach(([x, isFar], index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      const swing = { stride: direction, pass: -direction }[pose.legs] || 0;
      const isLifted = pose.legs === 'pass' && isFar;
      const bottom = isLifted ? FLOOR - 1 : FLOOR;
      const height = bottom - top + 1;
      layer.rect(x + swing, top, width, height, isFar ? far : near);
      if (foot) layer.rect(x + swing, bottom - footHeight + 1, width, footHeight, foot);
    });
  }

  // Two bird legs with toes that point forward.
  function birdLegs(layer, pose, xs, top, color, toes = 2) {
    xs.forEach((x, index) => {
      const direction = index === 0 ? -1 : 1;
      const swing = { stride: direction, pass: -direction }[pose.legs] || 0;
      layer.rect(x + swing, top, 1, FLOOR - top + 1, color);
      layer.rect(x + swing, FLOOR, toes, 1, color);
    });
  }

  // ---------------------------------------------------------------- birds of the yard
  const whiteHen = (layer, pose) => {
    birdLegs(layer, pose, [21, 25], 46, PALETTE.gold[2]);
    art(layer, pose, [
      '..........r.r...',
      '.4........rrr...',
      '444......4333...',
      '4443.....43x3yy.',
      '34433...44333r..',
      '.3444444444333..',
      '.3444433333332..',
      '.3343333333332..',
      '..33333333332...',
      '..22333333222...',
      '....2222222.....',
    ], PALETTE.white, 16, 36);
  };
  addCharacter('animals', { name: 'Henrietta Fluff', look: { animal: whiteHen }, quest: {
    words: 'Cluck! (She fluffs up all her feathers. She would like a slightly warmer henhouse.)',
    thanks: 'Cluck-cluck! (She bows so low that she pecks the carpet.)', sorry: 'Bawk. (She tucks her beak under her wing and leaves.)', change: { wood: -4, bread: 4 } } });

  const brownHen = (layer, pose) => {
    birdLegs(layer, pose, [21, 25], 47, PALETTE.gold[2]);
    art(layer, pose, [
      '33................',
      '343.........rr....',
      '3433.......3333...',
      '34433.....333x3yy.',
      '.3444333334333r...',
      '.33444433333333...',
      '.33344443333332...',
      '.33322222333332...',
      '..333222233332....',
      '..222333333222....',
      '....22222222......',
    ], PALETTE.brown, 15, 37);
  };
  addCharacter('animals', { name: 'Dotty Brownfeather', look: { animal: brownHen }, quest: {
    words: 'Bk-bk-bk! (She lays an egg on the carpet and asks for a very small stall at the market.)',
    thanks: 'Bk-AWK! (She counts her eggs again, this time with pride.)', sorry: 'Bk... (She rolls her egg home, very slowly.)', change: { wood: -4, gold: 20 } } });

  const rooster = (layer, pose) => {
    birdLegs(layer, pose, [23, 27], 45, PALETTE.gold[2], 3);
    art(layer, pose, [
      '...................r.rr.',
      '..................rrrrr.',
      '.....TTTT.........yrrr..',
      '...TTttttTT......yyyyy..',
      '..TtttTTttTT.....yyyXy..',
      '.TttTTttTTttT....yyyeyoo',
      '.TtTtttttTTtT...yyyyyoo.',
      '.TtTt..tttTTtT..yyygrr..',
      '.tt.Tt..ttTTtT.yygyyrr..',
      '.t..Tt...tTTtT3yygyygr..',
      '....tt...ttTt333ygyygy..',
      '.....t....tt33333gyyg...',
      '..........h33333333g3...',
      '...........3322223333...',
      '...........2332222332...',
      '...........2333333322...',
      '............22333222....',
      '..............2222......',
    ], PALETTE.brown, 11, 28, { T: PALETTE.green[2], t: PALETTE.green[1] });
  };
  addCharacter('animals', { name: 'Captain Cockadoodle', look: { animal: rooster }, quest: {
    words: 'Cock-a-doodle-DOO! (He wants to wake the whole town. Ear plugs for everybody are terribly expensive.)',
    thanks: 'DOO! (Tomorrow at four in the morning, then.)', sorry: '...doo. (He will practise under your window instead.)', change: { gold: -100 } } });

  const duckFamily = (layer, pose) => {
    birdLegs(layer, pose, [31, 35], 47, PALETTE.orange[3], 3);
    art(layer, pose, [
      '............LLLL...',
      '...........LllLLL..',
      '...........LlLXLL..',
      '...........LLLeLLyy',
      '...........LLLLyyyg',
      '............LLLL...',
      '............WWWw...',
      '2..........433332..',
      '43...444444333332..',
      '344443333333333322.',
      '.344zzzzz3333332...',
      '..33szzzss333322...',
      '...22sss3333322....',
      '.....2222222.......',
    ], PALETTE.dirt, 24, 34, { lid: PALETTE.leaf[2] });
    const chick = ['..yyy.', '..yxy.', '..yyoo', 'yyyyg.', '.yygg.', '..g.g.'];
    [8, 16].forEach((x, index) => {
      const isHopping = pose.legs !== 'stand' && index % 2 === 0;
      art(layer, pose, chick, PALETTE.gold, x, isHopping ? 43 : 44);
    });
  };
  addCharacter('animals', { name: 'Papa Waddle', look: { animal: duckFamily }, quest: {
    words: 'Quack! Peep, peep, peep! (They have been counted. A pond for all of them costs a beakful of coins.)',
    thanks: 'Quack! (All of them try to bow. One falls over.)', sorry: 'Quack. (They leave in a line, the smallest one last.)', change: { gold: -15 } } });

  const goose = (layer, pose) => {
    birdLegs(layer, pose, [21, 26], 46, PALETTE.orange[2], 3);
    art(layer, pose, [
      '.................4443....',
      '................444333...',
      '................4443X3...',
      '................4443eooo.',
      '................4433oooo.',
      '................4433.OO..',
      '.................443.....',
      '.................443.....',
      '.................443.....',
      '.................443.....',
      '.................443.....',
      '................4443.....',
      '44.............4443......',
      '444..........44433.......',
      '34444...444444433332.....',
      '.3444444444444333332.....',
      '..34443333333443332......',
      '..334443333224333322.....',
      '...334444222433332.......',
      '....2233333333322........',
      '......22222222...........',
    ], PALETTE.white, 11, 26);
  };
  addCharacter('animals', { name: 'Gregory Honk', look: { animal: goose }, quest: {
    words: 'HONK. (He already guards your gate. Some people dropped their purses and ran. May he go on?)',
    thanks: 'Honk! (The guards look a little worried.)', sorry: 'HONK! (He stares at you all the way to the door.)', change: { gold: 25 } } });

  // ---------------------------------------------------------------- cats
  const tabbyCat = (layer, pose) => {
    const fur = PALETTE.orange;
    legs(layer, pose, [[16, true], [19, false], [25, true], [28, false]], 46, 2, fur[3], fur[2], '#ffffff');
    art(layer, pose, [
      '.33............3.....3..',
      '3233...........33...33..',
      '...3...........3p333p3..',
      '...33.........332323233.',
      '...22.........333333332.',
      '...33.........33X333X32.',
      '...33.........33e333e32.',
      '...22.........3WWWpWW32.',
      '...3344444444433WWWWW2..',
      '...33323332333333333332.',
      '...3332333233323333332..',
      '...3332333233323333332..',
      '...333333333333WW3332...',
      '...2233333333WWWW332....',
      '....2222222222222222....',
    ], fur, 12, 32);
  };
  addCharacter('animals', { name: 'Marmalade', look: { animal: tabbyCat }, quest: {
    words: 'Meow? (She would like to live in the royal kitchen, near the fish. She eats like a bird. Often a bird.)',
    thanks: 'Purrrr. (She is already sitting on the butter.)', sorry: 'Mew. (She pushes a cup off the table and goes.)', change: { bread: -3 } } });

  const sockCat = (layer, pose) => {
    const eye = pose.eyesClosed ? PALETTE.black[2] : PALETTE.gold[3];
    art(layer, pose, [
      '........3......3...',
      '........33....32...',
      '........3p3333p2...',
      '.......3332222222..',
      '.......3222E22E22..',
      '.......3222D22D22..',
      '.......1222WWpW21..',
      '........122WWWW1...',
      '.........rrrryr....',
      '333.....32222gW1...',
      '3.33...322222WW1...',
      '...3..3222222WW1...',
      '..32..3222222W21...',
      '..32.32222222221...',
      '..32232222221221...',
      '...3232222221221...',
      '....322222221221...',
      '.....122222W1WW1...',
      '.....WWWW22W1WWW...',
      '.....WWWWW1WWWWWW..',
    ], PALETTE.black, 14, 30, { E: eye, D: PALETTE.gold[3], lid: PALETTE.black[2] });
  };
  addCharacter('animals', { name: 'Midnight Mittens', look: { animal: sockCat }, quest: {
    words: 'Mrow. (He asks for a law: black cats bring GOOD luck. There is already a lucky purse on your chair.)',
    thanks: 'Mrow! (He walks across your path. Twice.)', sorry: 'Hmpf. (He was going to ignore the answer anyway.)', change: { gold: 15 } } });

  const fatCat = (layer, pose) => {
    const fur = PALETTE.grey;
    layer.rect(9, 46, 7, 3, fur[2]);
    layer.rect(8, 45, 3, 4, fur[3]);
    ball(layer, 22, 42, 10, 7.6, fur);
    [[15, 36], [18, 35]].forEach(([x, y]) => layer.rect(x, y, 2, 4, fur[1]));
    ball(layer, 26, 44, 6, 4.6, PALETTE.white, 0.1);
    const step = pose.legs === 'stand' ? 0 : 1;
    layer.rect(17 - step, 47, 5, 3, fur[3]);
    layer.rect(27 + step, 47, 5, 3, fur[3]);
    art(layer, pose, [
      '.3.......3.',
      '.33.....33.',
      '.3p33133p3.',
      '33333133333',
      '33333333332',
      '333X333X332',
      '333e333e332',
      '33WWWpWWW32',
      '.3WWWWWWW2.',
      '..UUUUUUU..',
    ], fur, 24, 31);
  };
  addCharacter('animals', { name: 'Baron Whiskers', look: { animal: fatCat }, quest: {
    words: 'Mrrrow. (He has had only one breakfast today. This must be a mistake. The second one may be small.)',
    thanks: 'Prrrt! (He tries to jump on your lap. He decides against it.)', sorry: 'MROW. (He lies down in the doorway. Nobody can get out.)', change: { bread: -3 } } });

  const fluffyCat = (layer, pose) => {
    const fur = PALETTE.white;
    const step = pose.legs === 'stand' ? 0 : 1;
    layer.rect(17 - step, 48, 3, 2, fur[2]);
    layer.rect(27 + step, 48, 3, 2, fur[2]);
    art(layer, pose, [
      '..444...................',
      '.44444.......4.....4....',
      '444444.......44...44....',
      '444443......44p444p44...',
      '444443......444444444...',
      '.44443.....4444X444X43..',
      '.444433....4444e444e43..',
      '..44433...444444pp44433.',
      '..344334444444444444433.',
      '...34444444444444444332.',
      '...344444444444444444332',
      '..4444444444434444333322',
      '..444444444433444433332.',
      '..3444344443344433332...',
      '..333433344333433333....',
      '...33.3333.3333.333.....',
    ], fur, 12, 33, { lid: fur[4] });
  };
  addCharacter('animals', { name: 'Duchess Snowpuff', look: { animal: fluffyCat }, quest: {
    words: 'Miaow. (One silk cushion, for a bag of gold. She has already told the shop that you will pay.)',
    thanks: 'Miaow. (She leaves half of her fur on your cloak, as a gift.)', sorry: 'Miaow! (She will simply use your throne tonight.)', change: { gold: -60 } } });

  // ---------------------------------------------------------------- dogs
  const terrier = (layer, pose) => {
    const coat = PALETTE.wood;
    legs(layer, pose, [[15, true], [18, false], [22, true], [25, false]], 45, 2, coat[3], coat[2], coat[4]);
    art(layer, pose, [
      '............2...2....',
      '............22.22....',
      '.44.........23333....',
      '.34........333333f...',
      '.33........3333X33...',
      '.33........3333effkk.',
      '.3444444444333ffffFk.',
      '.33333333333rfffffF..',
      '.333333333333rrfFf...',
      '.333333333332..F.F...',
      '.233333333332........',
      '.222222222222........',
    ], coat, 14, 33);
  };
  addCharacter('animals', { name: 'Scruff McBark', look: { animal: terrier }, quest: {
    words: 'Woof! (He has brought back your left slipper. For the right one he wants a whole ham.)',
    thanks: 'Woof woof! (He is digging already.)', sorry: 'Arf... (The right slipper stays a secret.)', change: { bread: -8 } } });

  const dachshund = (layer, pose) => {
    const coat = PALETTE.brown;
    legs(layer, pose, [[12, true], [15, false], [27, true], [30, false]], 47, 2, coat[3], coat[2], coat[4]);
    art(layer, pose, [
      '......................3333....',
      '.....................333333...',
      '3...................2233X33...',
      '43..................2233e3333k',
      '.43.................22233344kk',
      '..4444444444444444442223333...',
      '..333333333333333333222322....',
      '..33333333333333333332rrr.....',
      '..33333333333333333333332.....',
      '..2222222222222222222222......',
    ], coat, 9, 37);
  };
  addCharacter('animals', { name: 'Longfellow', look: { animal: dachshund }, quest: {
    words: 'Wuff. (His front has arrived. The rest asks for a longer basket. Even that long, it costs little.)',
    thanks: 'Wuff! (The good news reaches his tail a moment later.)', sorry: 'Wuff... (He turns around. This takes a while.)', change: { gold: -20 } } });

  const sheepdog = (layer, pose) => {
    legs(layer, pose, [[14, true], [17, false], [24, true], [28, false]], 45, 3, PALETTE.white[3], PALETTE.white[1], PALETTE.white[2]);
    art(layer, pose, [
      '..............44444.....',
      '............444444443...',
      '...........s4444444443..',
      '.s.........ss4444434443.',
      'sss.......sss4434434443.',
      'sssszzzzzzsss44344344kk.',
      '.sssssssssssss4444444kk.',
      '.sssssssss44ss444444443.',
      '.ssssssss44444s4444ppw..',
      '.ssSsssSs444444444.p....',
      '.ssSssSSs444434443......',
      '.SsSSsSSS443444433......',
      '.SSSSSSSS443443433......',
      '.SSSSSSSS344343433......',
      '..SS.SSS.344.34.3.......',
    ], PALETTE.white, 12, 31);
  };
  addCharacter('animals', { name: 'Big Moppy', look: { animal: sheepdog }, quest: {
    words: 'Boof? (He bows to the curtain. He needs a haircut. The barber takes a small fee, and a big broom.)',
    thanks: 'BOOF! (He hugs the guard, thinking it is you.)', sorry: 'Boof. (He walks out through the wrong door.)', change: { gold: -25 } } });

  const hound = (layer, pose) => {
    const coat = PALETTE.white;
    const spot = PALETTE.brown;
    legs(layer, pose, [[14, true], [17, false], [25, true], [28, false]], 44, 2, coat[3], coat[1], coat[2]);
    art(layer, pose, [
      '...............sssss......',
      '4.............sssssss.....',
      '4.............SSs4444.....',
      '34............SSs44X4.....',
      '.34...........SSs44e444kk.',
      '.34...........SSs444444kk.',
      '..34..........SSS4444443..',
      '..344444444444SSS444333...',
      '..34sssss44444SSS443......',
      '..33sssss4444444443.......',
      '..33sssss44444444433......',
      '..3334444444444443........',
      '..3333344444444433........',
      '..333333...3333333........',
    ], coat, 11, 31, { s: spot[3], S: spot[2] });
  };
  addCharacter('animals', { name: 'Spotless Fred', look: { animal: hound }, quest: {
    words: 'Sniff... AROOO! (He has followed a small sausage all the way to your throne. He would like to have it.)',
    thanks: 'Arooo! (The sausage was in your pocket all along.)', sorry: 'Aroo. (He puts his nose down and goes to ask the cook.)', change: { bread: -3 } } });

  const puppy = (layer, pose) => {
    const coat = PALETTE.gold;
    const wag = pose.legs === 'stand' ? 0 : 1;
    layer.rect(12, 41 - wag, 2, 5, coat[3]);
    layer.rect(11, 40 - wag, 2, 3, coat[4]);
    art(layer, pose, [
      '....33333333.....',
      '..333444433333...',
      '.GG34443333333GG.',
      'GGG33333333333GGG',
      'GGG33333333333GGG',
      'GGG333X3333X33GGG',
      'GGG333e3333e33GGG',
      'GGG33WWWkkWWW3GG.',
      '.GG3WWWWkkWWWW2..',
      '....WWWWppWWWW...',
      '.....wWWppWWw....',
      '...33rrrrrrrr....',
      '..3333333yY332...',
      '..3333333WW332...',
      '.33333333WW32....',
      '.332333233232....',
      '.333WW2233WWW....',
      '..WWWW.2.WWWW....',
    ], coat, 14, 32);
  };
  addCharacter('animals', { name: 'Button', look: { animal: puppy }, quest: {
    words: 'Yip! (He is very small, very good, and has no home. A bowl and a basket cost as little as he weighs.)',
    thanks: 'Yip yip yip! (He wags so hard that he sits down.)', sorry: 'Yip? (He tilts his head. He will ask again tomorrow.)', change: { gold: -20 } } });

  // ---------------------------------------------------------------- farm animals
  const pig = (layer, pose) => {
    const skin = PALETTE.pink;
    legs(layer, pose, [[13, true], [16, false], [24, true], [27, false]], 45, 3, skin[3], skin[2], skin[1]);
    layer.rect(9, 38, 2, 1, skin[3]);
    layer.rect(8, 39, 1, 2, skin[3]);
    layer.rect(9, 41, 3, 1, skin[3]);
    ball(layer, 21.5, 41, 10.5, 6.6, skin, 0.05);
    art(layer, pose, [
      '.22.....22.',
      '.233333322.',
      '33333333332',
      '333X333X332',
      '333e333e332',
      '33iiiiiii32',
      '33iPiiiPi32',
      '.2iiiiiii2.',
      '..2222222..',
    ], skin, 27, 34);
  };
  addCharacter('animals', { name: 'Petunia Trotter', look: { animal: pig }, quest: {
    words: 'Oink! (A beauty contest! The stage costs a great heap of gold. She has also picked the winner.)',
    thanks: 'Oink oink! (She practises her surprised face.)', sorry: 'Oink. (She will hold it in the pigsty, then.)', change: { gold: -150 } } });

  const muddyPiglet = (layer, pose) => {
    const skin = PALETTE.pink;
    const mud = PALETTE.dirt;
    legs(layer, pose, [[17, true], [20, false], [26, true], [29, false]], 46, 2, mud[2], mud[1], mud[0]);
    art(layer, pose, [
      '............3......3...',
      '...........33.....33...',
      '...........D3D333333...',
      '3.3........DDD3333332..',
      '.3........DDDD3X33X32..',
      '3.3.......3DD33e33e32..',
      '..3.33333333333iiiii2..',
      '...3334443333D3iPiPi2..',
      '...3344433333D3DiiiiD..',
      '..DD333DD333DDDD22DDD..',
      '..DDDDDDDDDDDDDDDDDD...',
      '..CDDDDDDDDDDDDDDDD....',
      '...CCDDDCCDDDDDDDC.....',
      '....CCCCCCCCCCCCC......',
    ], skin, 13, 33, { D: mud[2], C: mud[1] });
  };
  addCharacter('animals', { name: 'Puddles', look: { animal: muddyPiglet }, quest: {
    words: 'Squee! (Sorry about the carpet. Could the village have a bigger puddle? It costs a few muddy coins.)',
    thanks: 'Squeeee! (Now the wall is muddy as well.)', sorry: 'Squee. (Little brown footprints lead sadly to the door.)', change: { gold: -10 } } });

  const cow = (layer, pose) => {
    const coat = PALETTE.white;
    const patch = PALETTE.black;
    legs(layer, pose, [[11, true], [15, false], [24, true], [28, false]], 43, 3, coat[3], coat[1], patch[2], 2);
    layer.rect(9, 34, 1, 7, coat[2]);
    layer.rect(8, 40, 2, 3, patch[2]);
    layer.rect(18, 43, 5, 2, PALETTE.pink[3]);
    trunk(layer, 10, 33, 22, 11, coat, 2);
    layer.rect(13, 33, 7, 6, patch[2]);
    layer.rect(22, 37, 5, 4, patch[2]);
    art(layer, pose, [
      '.f.......f.',
      '.fjj444jjf.',
      'jjjj444jjjj',
      '.pjj444jjp.',
      '..jX444Xj..',
      '..je444ej..',
      '..jj444jj..',
      '..ppppppp..',
      '..pPpppPp..',
      '..PPPPPPP..',
      '...rryrr...',
      '.....yy....',
    ], coat, 27, 30, { lid: patch[2] });
  };
  addCharacter('animals', { name: 'Buttercup', look: { animal: cow }, quest: {
    words: 'Moo. (The grass behind the wall is greener. She has checked. She would like a little gate.)',
    thanks: 'Moooo! (She licks your crown. It is a compliment.)', sorry: 'Moo. (She keeps chewing and thinks about it.)', change: { wood: -5, bread: 20 } } });

  const calf = (layer, pose) => {
    const coat = PALETTE.brown;
    legs(layer, pose, [[14, true], [17, false], [24, true], [27, false]], 44, 2, coat[3], coat[2], '#ffffff');
    layer.rect(12, 38, 1, 5, coat[2]);
    layer.rect(11, 42, 2, 2, PALETTE.white[3]);
    trunk(layer, 13, 37, 17, 8, coat, 2);
    art(layer, pose, [
      '..334WW33..',
      '22334WW3322',
      '.p33WWW33p.',
      '..3XWWWX3..',
      '..3eWWWe3..',
      '..33WWW33..',
      '..ppppppp..',
      '..pPpppPp..',
      '...PPPPP...',
    ], coat, 25, 33);
  };
  addCharacter('animals', { name: 'Little Moo', look: { animal: calf }, quest: {
    words: 'Mmmoo? (She picked a daisy for you, but ate it on the way. Would you like her milk instead?)',
    thanks: 'Moo! (She jumps, and all four legs land in different places.)', sorry: 'Moo... (She goes to look for another daisy, just in case.)', change: { bread: 5 } } });

  const sheep = (layer, pose) => {
    const wool = PALETTE.white;
    const skin = PALETTE.black;
    legs(layer, pose, [[15, true], [18, false], [23, true], [26, false]], 44, 2, skin[2], skin[1], null);
    [[14, 40, 4, 4], [18, 37.5, 4.5, 4], [24, 37.5, 4.5, 4], [27, 40, 4, 4], [17, 43, 4, 3], [24, 43, 5, 3]]
      .forEach(([x, y, radiusX, radiusY]) => ball(layer, x, y, radiusX, radiusY, wool, 0.14));
    ball(layer, 21, 40, 7.5, 4.5, wool, 0.2);
    art(layer, pose, [
      '..WWW....',
      '.WWWWW...',
      '33WWW3333',
      '.3333333.',
      '.3X33X32.',
      '.3e33e32.',
      '.3333332.',
      '..33332..',
      '..22222..',
    ], skin, 28, 34);
  };
  addCharacter('animals', { name: 'Woolly Winnie', look: { animal: sheep }, quest: {
    words: 'Baa. (She cannot fall asleep. When she counts sheep, she gets to one. A big pillow is not expensive.)',
    thanks: 'Baaa... zzz. (She is asleep on her feet.)', sorry: 'Baa. (One. One. One...)', change: { gold: -15 } } });

  const blackRam = (layer, pose) => {
    const wool = PALETTE.black;
    const face = PALETTE.stone;
    legs(layer, pose, [[13, true], [16, false], [23, true], [26, false]], 44, 3, face[2], face[1], wool[0]);
    const dark = [wool[0], wool[1], wool[1], wool[2], wool[3]];
    [[14, 39, 5, 5], [19, 37.5, 5.5, 5], [25, 38, 5, 5], [15, 42, 5, 3.6], [23, 42, 6, 3.8]]
      .forEach(([x, y, radiusX, radiusY]) => ball(layer, x, y, radiusX, radiusY, dark, 0.05));
    ball(layer, 20, 40, 7, 4.5, dark, 0.05);
    art(layer, pose, [
      '....JJJ.....',
      '.ffffJ33....',
      'fFFFFf333...',
      'fFddFf3333..',
      'fFdFFf33X33.',
      'fFddFf33e333',
      '.fFFFd333322',
      '..ddd333332k',
      '...3333322..',
      '....33333...',
      '.....jjj....',
      '......jj....',
    ], face, 25, 31);
  };
  addCharacter('animals', { name: 'Old Curlyhorn', look: { animal: blackRam }, quest: {
    words: 'BAA. (He has heard of an old cellar door that will not open. He would like to try.)',
    thanks: 'BAA! (The door lies flat. Behind it lies a forgotten purse.)', sorry: 'Baa. (He knocks on the wall, just to stay in practice.)', change: { gold: 40 } } });

  const goat = (layer, pose) => {
    const coat = PALETTE.plaster;
    const chew = pose.mouthOpen ? 1 : 0;
    legs(layer, pose, [[11, true], [14, false], [21, true], [24, false]], 43, 2, coat[2], coat[1], PALETTE.brown[1], 2);
    layer.rect(9, 33, 2, 4, coat[4]);
    trunk(layer, 10, 36, 18, 8, coat, 2);
    art(layer, pose, [
      '.zs........',
      'zs.zs......',
      'z...zs.....',
      'zs.444s....',
      '.s4444443..',
      'mm4444X33..',
      '.m4444e333.',
      '...44443333',
      '...4444kkk.',
      '...44433W..',
      '..4443NN...',
      '..4433.N...',
      '.44433.....',
      '.4443......',
    ], coat, 22, 27);
    art(layer, pose, [
      '.kkkkk.',
      'kWWWWWk',
      'kWmmmWk',
      'kWWWWWk',
      'kWmmWWk',
      'kWWWWWk',
      'kWmmmWk',
      'kWWWWWk',
      'kWWWrwk',
      'kWWwwwk',
      '.WW.ww.',
    ], coat, 31, 34 + chew);
  };
  addCharacter('animals', { name: 'Nibbles', look: { special: true, animal: goat }, quest: {
    words: 'Meh-eh-eh. (He had a very good letter for you. It was also delicious. A new one costs small change.)',
    thanks: 'Meh! (He is now looking at your curtains.)', sorry: 'Meh. (He takes the answer home in writing, and eats it.)', change: { gold: -10 } } });

  const donkey = (layer, pose) => {
    const coat = PALETTE.stone;
    legs(layer, pose, [[11, true], [15, false], [23, true], [27, false]], 43, 3, coat[2], coat[1], PALETTE.black[1], 2);
    layer.rect(9, 36, 1, 6, coat[2]);
    layer.rect(8, 41, 2, 3, PALETTE.black[2]);
    trunk(layer, 10, 35, 21, 9, coat, 2);
    art(layer, pose, [
      '...22.33....',
      '...2p.3p....',
      '...2p.3p....',
      '...22.33....',
      '..jj33333...',
      '..jj33333...',
      '..jj333X33..',
      '..jj333e333.',
      '..j3333333WW',
      '.jj33333WWWW',
      '.j333332WWkW',
      '.3333332.ww.',
      '.333332.....',
    ], coat, 26, 30);
  };
  addCharacter('animals', { name: 'Patient Percy', look: { animal: donkey }, quest: {
    words: 'Hee-haw. (He has carried a sack of bread since Monday. He would like to sit down and eat it.)',
    thanks: 'Hee-HAW! (He sits down at once, right on the carpet.)', sorry: 'Haw. (He sighs so deeply that the candles flicker.)', change: { bread: -10 } } });

  const horse = (layer, pose) => {
    const coat = PALETTE.brown;
    const mane = PALETTE.black;
    legs(layer, pose, [[12, true], [16, false], [24, true], [28, false]], 42, 3, coat[3], coat[2], '#ffffff', 2);
    layer.rect(9, 35, 3, 11, mane[2]);
    layer.rect(9, 36, 1, 8, mane[3]);
    trunk(layer, 11, 34, 21, 9, coat, 2);
    art(layer, pose, [
      '....j3.3....',
      '...jj333....',
      '..jj33333...',
      '..jj333X33..',
      '.Jj4333e333.',
      '.Jj433333333',
      '.Jj433333222',
      'Jjj43333.2k2',
      'Jjj4333.....',
      'Jj43332.....',
      'Jj33332.....',
      'j.33332.....',
    ], coat, 27, 30);
  };
  addCharacter('animals', { name: 'Chestnut', look: { animal: horse }, quest: {
    words: 'Neigh! (She has been a good horse for nine years. She would like a few apples.)',
    thanks: 'Neeeigh! (She nods. Horses are very good at nodding.)', sorry: 'Pfrrrt. (She blows your papers off the table.)', change: { bread: -3 } } });

  const pony = (layer, pose) => {
    const coat = PALETTE.dirt;
    const mane = PALETTE.plaster;
    legs(layer, pose, [[13, true], [17, false], [23, true], [27, false]], 45, 3, coat[3], coat[2], mane[3]);
    layer.rect(10, 39, 3, 9, mane[3]);
    layer.rect(12, 40, 1, 7, mane[2]);
    trunk(layer, 12, 38, 19, 8, coat, 2);
    art(layer, pose, [
      '....3..3....',
      '...ff3ff....',
      '..fffffff...',
      '.ffFf3fX33..',
      '.fFf333e333.',
      'ffFf33333333',
      'fFff33333ddd',
      'fFf4333.ddMd',
      'fFf4333..dd.',
      'fff333......',
      '.ff333......',
    ], coat, 26, 34);
  };
  addCharacter('animals', { name: 'Thimble', look: { animal: pony }, quest: {
    words: 'Nicker! (He would like to be called a horse from now on. In writing. The seal is surprisingly cheap.)',
    thanks: 'NEIGH! (He stands on his toes, if ponies have toes.)', sorry: 'Pff. (He shakes his hair so nobody sees his face.)', change: { gold: -15 } } });

  // ---------------------------------------------------------------- animals of the forest and the pond
  const rabbit = (layer, pose) => {
    const fur = PALETTE.warm;
    const step = pose.legs === 'stand' ? 0 : 1;
    ball(layer, 14, 45, 3, 3, PALETTE.white, 0.2);
    ball(layer, 20, 43, 6.5, 6.4, fur, 0.12);
    layer.rect(24, 39, 3, 8, '#ffffff');
    layer.rect(18 + step, 48, 10, 2, fur[3]);
    layer.rect(24, 45, 2, 5, fur[3]);
    art(layer, pose, [
      '..44...44....',
      '..4p4..4p4...',
      '..4p4..4p4...',
      '..4p4..4p4...',
      '..44444444...',
      '.4444444443..',
      '.44444X44X3..',
      '.44444e44e3..',
      '.44444WWpWW..',
      '.344444WWW3..',
      '..33344433...',
    ], fur, 16, 28);
  };
  addCharacter('animals', { name: 'Clover Hopwell', look: { animal: rabbit }, quest: {
    words: '(Sniff, sniff.) (She dreams of carrots, and points at a small corner of a very big field.)',
    thanks: '(Hop! Hop! Hop!) (She has told all forty cousins.)', sorry: '(Her ears go down. First one, then the other.)', change: { bread: -3 } } });

  const hedgehog = (layer, pose) => {
    const spikes = PALETTE.brown;
    const step = pose.legs === 'stand' ? 0 : 1;
    [17 - step, 27 + step].forEach((x) => layer.rect(x, 47, 3, 3, PALETTE.wood[3]));
    art(layer, pose, [
      '.....3...3...3...',
      '..3..33..33..33..',
      '..33333333333333.',
      '..3333333333333..3',
      '3..32332332332333.',
      '.33233233233233233',
      '..3323323323323fff.',
      '33233233233233ffXff',
      '.3323323323323ffeffff',
      '2332332332332ffffffkk',
      '.232232232232ffpffff.',
      '..2222222222ffffff..',
      '...222222222FFFFF...',
    ], spikes, 13, 35, { lid: PALETTE.plaster[3] });
  };
  addCharacter('animals', { name: 'Prickle', look: { animal: hedgehog }, quest: {
    words: 'Snuffle. (Nobody has hugged him lately. He cannot think why. Thick gloves cost a pawful of coins.)',
    thanks: 'Snuffle! (You hug him very, very carefully.)', sorry: 'Snuf. (He rolls up into a ball and rolls home.)', change: { gold: -10 } } });

  const fox = (layer, pose) => {
    const fur = PALETTE.orange;
    art(layer, pose, [
      '...................j.......j..',
      '...................jj.....jj..',
      '...................3j3...3j3..',
      '..WWW..............333333333..',
      '.WWWWW.............333333332..',
      '.WWWWWW...........33333333332.',
      '.3W3WW33..........333X333X332.',
      '.33333333.........WW3e333eWW2.',
      '.333333333........WWWWW3WWWW..',
      '..333333333........WWWWkkWW...',
      '..2333333333........WWWkWW....',
      '...233333333......33WWWW33....',
      '...2233333333.....33WWWW33....',
      '....223333333...3333WWWW3332..',
      '.....223333333.33333WWWW3323..',
      '......22333333333333WWWW2.332.',
      '.......2333333333333WWWW2..jj.',
      '........2333333333333WW32..j..',
      '.........233333333333W332.....',
      '..........22333333323332......',
      '...........2233333322332......',
      '............222333j.2jj.......',
      '..............3jjjj.jjjj......',
    ], fur, 8, 27);
  };
  addCharacter('animals', { name: 'Honest Rusty', look: { animal: fox }, quest: {
    words: 'Yip. (He promises to behave, and brings a purse to prove it. There are feathers in it.)',
    thanks: 'Yip yip! (He walks past the henhouse and whistles.)', sorry: 'Yip... (He truly meant it. Until about dinner time.)', change: { gold: 20 } } });

  const squirrel = (layer, pose) => {
    const fur = PALETTE.roof;
    art(layer, pose, [
      '...33333..............',
      '..3444433.............',
      '.344333333...3...3....',
      '.343222333...33.33....',
      '.332..2333..333333....',
      '.332...333..3443333...',
      '..2...2333.34433X33...',
      '.....23333.34333e333..',
      '....233333.33333ff3kk.',
      '...2333333..3333ffff..',
      '...2343333...2333f....',
      '..23443333..3333fff...',
      '..23433333.333332333..',
      '..23433333332333222...',
      '..2333333333322333f...',
      '..2233333333332ffff...',
      '...223333333333fff....',
      '....2223333333ff3.....',
      '......2223333333......',
      '........22233333333...',
    ], fur, 13, 30);
  };
  addCharacter('animals', { name: 'Filbert Quicktail', look: { animal: squirrel }, quest: {
    words: 'Chk-chk! (He buried 300 acorns and found one. Digging up the garden costs a cheekful of coins. May he?)',
    thanks: 'Chk! (A tulip flies past. Then a second one.)', sorry: 'Chk... (He hides the last acorn, and forgets where.)', change: { gold: -30 } } });

  const owl = (layer, pose) => {
    const coat = PALETTE.dirt;
    const lid = pose.eyesClosed ? PALETTE.plaster[2] : OUTLINE;
    art(layer, pose, [
      '..3.........3..',
      '..33.......33..',
      '..333333333332.',
      '.3333333333332.',
      '.3ffff333ffff2.',
      '.3fDDff3ffDDf2.',
      '.3fkkffoffkkf2.',
      '.3ffff3o3fff32.',
      '.3333fffff3332.',
      '333fffffffff322',
      '333fFFfFFfFf322',
      '333fffffffff322',
      '333fFFfFFfFf222',
      '.33fffffffff22.',
      '.233fffffff222.',
      '..2222222222...',
      '...ooo..ooo....',
    ], coat, 16, 33, { D: lid });
  };
  addCharacter('animals', { name: 'Professor Hoot', look: { animal: owl }, quest: {
    words: 'Hoo? (He would like to open a night school, at midnight. The candles cost a clawful of coins. May he?)',
    thanks: 'Hoo-hoo! (He gives you homework.)', sorry: 'Hoo. (He writes something down about you.)', change: { gold: -30 } } });

  const crow = (layer, pose) => {
    birdLegs(layer, pose, [19, 23], 45, PALETTE.stone[2], 3);
    art(layer, pose, [
      '........................zW..',
      '.......................zWWz.',
      '.......................WWzz.',
      '.............3333......Wzzs.',
      '............322222.....zzzs.',
      '...........3222E22......zs..',
      '...........32222211.....z...',
      '...........3222221111111z11.',
      '...........1222221111111z1..',
      '..........32222221.....z....',
      '........33322222.......z....',
      '......33bb322222.......zz...',
      '.....3BBBBb32222............',
      '....3BB2BBB22222............',
      '...22B2BB2B2221.............',
      '..222222B222221.............',
      '.222211222221...............',
      '22221..1111.................',
      '221.........................',
    ], PALETTE.black, 10, 27, { E: pose.eyesClosed ? PALETTE.black[3] : '#ffffff', 1: PALETTE.stone[1] });
  };
  addCharacter('animals', { name: 'Glint', look: { special: true, animal: crow }, quest: {
    words: 'Kraa! (One shiny spoon, almost new. He would swap it for a few shiny coins and a look at your crown.)',
    thanks: 'Kraa! (The cook says it was our spoon anyway.)', sorry: 'Kraa. (He looks at your buttons for a long time.)', change: { gold: -10 } } });

  const frog = (layer, pose) => {
    art(layer, pose, [
      '.....4444...4444.....',
      '....44WW4..44WW43....',
      '....4WWX4444WWX43....',
      '....4WWe3334WWe33....',
      '...334433333443333...',
      '...3333333333333332..',
      '...3111333333311332..',
      '...333311111113333...',
      '..43333fffffff33332..',
      '.443333ffffffff2332..',
      '.433323fffffff323332.',
      '.33332.3ffff3.233332.',
      '.33322233.3323.22332.',
      '44443.4444.4444.44443',
    ], PALETTE.green, 14, 36, { lid: '#ffffff' });
  };
  addCharacter('animals', { name: 'Hoppington Green', look: { animal: frog }, quest: {
    words: 'Ribbit. (His choir meets every night, under your window. Very small song books have very small prices.)',
    thanks: 'RIBBIT! (Sixty voices answer from the garden.)', sorry: 'Ribbit. (Then he will sing alone. Loudly.)', change: { gold: -20 } } });

  const turtle = (layer, pose) => {
    const skin = PALETTE.green;
    const shell = PALETTE.wood;
    legs(layer, pose, [[12, true], [16, false], [25, true], [29, false]], 45, 4, skin[3], skin[2], skin[4]);
    layer.rect(6, 44, 4, 2, skin[3]);
    art(layer, pose, [
      '......2244442222.....',
      '....22443324433222...',
      '...2443322443322332..',
      '..244332244332233232.',
      '..243322443322433322.',
      '.2222222222222222222.',
      '.2433224433224433221.',
      '.2332224332224332211.',
      '444444444444444444444',
      '.3333333333333333333.',
    ], shell, 9, 36);
    art(layer, pose, [
      '...4433..',
      '..444433.',
      '..4444X3.',
      '..4444e3.',
      '..3444333',
      '..344111.',
      '..344433.',
      '..34432..',
      '.33432...',
      '33332....',
    ], skin, 28, 34);
  };
  addCharacter('animals', { name: 'Slow Solomon', look: { animal: turtle }, quest: {
    words: '...Hello. (He set out in spring with your New Year\'s present. It is for this year. Or is it?)',
    thanks: '...Thank... you. (It is evening when he finishes.)', sorry: '...Oh. (He has already started turning around.)', change: { gold: 30 } } });

  const mouse = (layer, pose) => {
    const fur = PALETTE.grey;
    art(layer, pose, [
      '....333....333.......',
      '...3ppp3..3ppp3......',
      '...3pPp3333pPp3......',
      '...3ppp4433ppp3......',
      '....33444333332......',
      '.....344X33X33.......',
      '.....334e33e3PP......',
      '.....23333WWWW.......',
      '......2333WW2..YYYY..',
      '......333333.YYYYyyy.',
      'P....33333343YyyyyyyG',
      'P....333333444yGGyyyG',
      '.P..23333WW3YyyGGyyyG',
      '.P..23333WW.YyyyyyGyG',
      '..PP233333W.YyGyyyyyG',
      '....2233333.ggggggggG',
      '......444.444........',
    ], fur, 13, 33);
  };
  addCharacter('animals', { name: 'Crumb', look: { special: true, animal: mouse }, quest: {
    words: 'Squeak! (She offers this cheese for peace with the cats. All of it. Nearly.)',
    thanks: 'Squeak! (She signs with a very small paw.)', sorry: 'Eek. (She leaves by the hole behind your throne.)', change: { bread: 5 } } });

  const deer = (layer, pose) => {
    const coat = PALETTE.wood;
    legs(layer, pose, [[12, true], [15, false], [24, true], [27, false]], 42, 2, coat[3], coat[2], PALETTE.brown[0], 2);
    layer.rect(10, 34, 2, 3, '#ffffff');
    trunk(layer, 11, 35, 19, 8, coat, 2);
    [[15, 37], [19, 36], [22, 38]].forEach(([x, y]) => layer.rect(x, y, 2, 1, PALETTE.plaster[3]));
    art(layer, pose, [
      '.d..d...d..d.',
      '.d..d...d..d.',
      '.dd.d...d.dd.',
      '..ddd...ddd..',
      '....dd.dd....',
      '.....d.d.....',
      '22..44443.22.',
      '.22444443322.',
      '....4444X33..',
      '....4444e333.',
      '....34443333k',
      '....3444.WWW.',
      '....3443.....',
      '...33443.....',
      '...33432.....',
      '..334332.....',
      '..334332.....',
    ], coat, 25, 24);
  };
  addCharacter('animals', { name: 'Fern Lightfoot', look: { animal: deer }, quest: {
    words: '(He bows his antlers.) (Could the hunting horns play after breakfast? The hunters want a few coins.)',
    thanks: '(He leaves without a sound. Nobody saw him go.)', sorry: '(He looks at you with those eyes. Oh dear.)', change: { gold: -20 } } });

  const badger = (layer, pose) => {
    const coat = PALETTE.stone;
    const glint = pose.eyesClosed ? PALETTE.black[3] : '#ffffff';
    legs(layer, pose, [[11, true], [15, false], [22, true], [26, false]], 46, 4, PALETTE.black[2], PALETTE.black[1], null);
    layer.rect(8, 40, 3, 3, coat[4]);
    trunk(layer, 9, 37, 22, 10, coat, 3);
    layer.rect(12, 45, 17, 2, PALETTE.black[2]);
    art(layer, pose, [
      '.jj.....jj.',
      '.WjjWWWjjW.',
      '.WjjWWWjjW.',
      'WWjjWWWjjWW',
      'WWjGWWWGjWW',
      'WWjjWWWjjWW',
      '.wWjWWWjWw.',
      '.wWWWWWWWw.',
      '..wWkkkWw..',
      '...wwkww...',
    ], coat, 27, 34, { G: glint });
  };
  addCharacter('animals', { name: 'Mister Burrows', look: { animal: badger }, quest: {
    words: 'Grumph. (Your cellar is in his way. May he have a stack of wood to prop it up, and turn left?)',
    thanks: 'Grumph! (Something under the floor says thank you.)', sorry: 'Grumph. (He turns right. There goes the pantry.)', change: { wood: -10 }, changeIfRefused: { bread: -10 } } });

  const bear = (layer, pose) => {
    const fur = PALETTE.brown;
    const step = pose.legs === 'stand' ? 0 : 1;
    ball(layer, 23.5, 42, 9.5, 8, fur, 0.05);
    [15 - step, 32 + step].forEach((x) => {
      ball(layer, x, 46.5, 4, 3.5, fur, 0.12);
      layer.rect(x - 1, 46, 3, 2, PALETTE.wood[4]);
    });
    art(layer, pose, [
      '.333.......333.',
      '34N3.......3N32',
      '33N333333333N32',
      '.3334443333332.',
      '..34444333332..',
      '..34433333332..',
      '..333X333X332..',
      '..333e333e332..',
      '..33nnnnnnn32..',
      '..23nnkkknn32..',
      '...2nnnknnn2...',
      '....2222222....',
    ], fur, 16, 26);
    art(layer, pose, [
      '....yyyyyyy....',
      '....WWWyWWy....',
      '.333bbbybBB333.',
      '3443bbbbbBB3443',
      '3333bbbbbBB3332',
      '.222bbbbbBB222.',
      '.....bbbBB.....',
    ], fur, 16, 39);
  };
  addCharacter('animals', { name: 'Honeybun', look: { special: true, animal: bear }, quest: {
    words: 'Grrumble? (That was his tummy, not a growl. He has brought honey to share.)',
    thanks: 'Mmmrr! (He shakes your hand. It will be sticky all day.)', sorry: 'Mrrr. (He hugs the pot. The pot understands.)', change: { bread: 8 } } });

  const peacock = (layer, pose) => {
    const fan = PALETTE.green;
    const centerX = 23;
    const centerY = 37;
    const angles = [0, 1, 2, 3, 4, 5, 6].map((feather) => (Math.PI * feather) / 6);
    const placeAt = (angle, radius) => [Math.round(centerX - Math.cos(angle) * radius), Math.round(centerY - Math.sin(angle) * radius)];
    ball(layer, centerX, centerY, 14, 14, [fan[1], fan[1], fan[1], fan[1], fan[2]]);
    layer.context.clearRect(0, 43, 48, 13);
    birdLegs(layer, pose, [22, 26], 45, PALETTE.gold[2], 3);
    angles.forEach((angle) => {
      const [tipX, tipY] = placeAt(angle, 13);
      layer.line(centerX, centerY, tipX, tipY, fan[2]);
      layer.rect(tipX - 2, tipY - 3, 5, 7, fan[2]);
      layer.rect(tipX - 3, tipY - 2, 7, 5, fan[2]);
      layer.rect(tipX - 1, tipY - 2, 3, 5, PALETTE.gold[3]);
      layer.rect(tipX - 2, tipY - 1, 5, 3, PALETTE.gold[3]);
      layer.rect(tipX - 1, tipY - 1, 3, 3, PALETTE.blue[2]);
      layer.rect(tipX - 1, tipY - 1, 2, 1, PALETTE.blue[3]);
    });
    art(layer, pose, [
      '...y.y.y...',
      '...k.k.k...',
      '....kkk....',
      '...k444k...',
      '..k44333k..',
      '..k43X333kk',
      '..k43e33yyy',
      '..k44333gk.',
      '...k443kk..',
      '...k443k...',
      '..k4433k...',
      '.k444333k..',
      'k44443333k.',
      'k44443333k.',
      'k44433332k.',
      'k34333332k.',
      '.k3333322k.',
      '..k22222k..',
    ], [PALETTE.blue[0], PALETTE.blue[1], PALETTE.blue[1], PALETTE.blue[2], PALETTE.blue[3]], 18, 28, { lid: PALETTE.blue[2] });
  };
  addCharacter('animals', { name: 'Magnifico', look: { special: true, animal: peacock }, quest: {
    words: 'Meee-AWW! (He needs a bigger mirror. It costs a bulging purse. The lake is too small for all of him.)',
    thanks: 'Mee-AWW! (He turns around slowly, so everybody can see.)', sorry: 'Mee. (He folds up his tail. It takes four minutes.)', change: { gold: -60, people: 3 } } });

  const bumblebee = (layer, pose) => {
    const lift = { stride: -1, pass: 1 }[pose.legs] || 0;
    art(layer, pose, [
      '..ccc.ccc...........',
      '.cWWWcWWWc...j....j.',
      '.cWWWcWWWc...j....j.',
      '..cWWcWWc...yyyyyyy.',
      '..yjjyyyjj.yyyyyyyyy',
      '.jyjjyyyjjyyyyXyyXyy',
      'jjyjjyyyjjyyyyeyyeyy',
      '.jgjjyyyjjyyyykyykyy',
      '..gKKgggKKgyyyykkyy.',
      '...KKgggKK..ggggggg.',
    ], PALETTE.gold, 13, 33 + lift);
  };
  addCharacter('animals', { name: 'Bumbles', look: { animal: bumblebee }, quest: {
    words: 'Bzzz! (He is too round to fly, but nobody told him. More flowers, please? They cost a pinch of gold.)',
    thanks: 'Bzzzzz! (He bumps into the window, very happily.)', sorry: 'Bzz. (He sits down on your nose to think.)', change: { gold: -15 } } });
}
