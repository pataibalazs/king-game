// Sixteen seasonal guests (four for each season), each with two or three visits. They only come during their season
// (needs: 'season-spring' | 'season-summer' | 'season-autumn' | 'season-winter'), set and cleared by life/seasons.js.
{
  const P = PALETTE;
  const W = '#ffffff';
  const MOUTH = '#7a1f2e';
  const FLOOR = 49;

  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3],
    W, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4],
    p: P.pink[3], P: P.pink[2], i: P.pink[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], u: P.brown[1],
    t: P.teal[3], T: P.teal[2], h: P.teal[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    e: P.green[3], E: P.green[2],
    s: P.stone[3], S: P.stone[4], x: P.stone[2],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    V: P.purple[3], U: P.purple[2],
  };

  const art = (layer, pose, rows, ramp, left, top, extra = {}) => {
    const lid = extra.lid || ramp[3];
    const own = { 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] };
    const face = { X: pose.eyesClosed ? lid : OUTLINE, e: OUTLINE, m: pose.mouthOpen ? MOUTH : (extra.closedMouth || ramp[2]) };
    layer.map(rows, { ...INK, ...own, ...face, ...extra }, left, top);
  };

  const ball = (layer, cx, cy, rx, ry, ramp, bias = 0) => {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y += 1) {
      for (let x = Math.floor(cx - rx); x <= cx + rx; x += 1) {
        const nx = (x + 0.5 - cx) / rx;
        const ny = (y + 0.5 - cy) / ry;
        const d = nx * nx + ny * ny;
        if (d > 1) continue;
        const light = 0.46 - nx * 0.26 - ny * 0.4 + Math.sqrt(1 - d) * 0.26 + bias;
        layer.dot(x, y, ramp[clamp(Math.floor(light * ramp.length), 1, 4)]);
      }
    }
  };

  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);
  const rowsAt = (brush, left, top, rows, extra) => brushRows(brush, rows, extra ? { ...INK, ...extra } : INK, left, top);
  const cheeks = (color) => (brush) => { brush(3, 7, 2, 1, color); brush(9, 7, 1, 1, color); };

  // ================================================================ SPRING
  // 1. Pippin Wingpack - a swallow with travel luggage
  const swallow = (layer, pose) => {
    const coat = P.blue;
    const step = swingOf(pose);
    const bob = pose.smiling || pose.mouthOpen ? -1 : 0;
    // Feet attached directly under her belly
    layer.rect(17 - step, 45, 2, 5, P.orange[2]);
    layer.rect(22 + step, 45, 2, 5, P.orange[2]);
    layer.rect(17 - step, 49, 4, 1, P.orange[3]);
    layer.rect(22 + step, 49, 4, 1, P.orange[3]);
    // Forked swallow tail, sweeping left
    art(layer, pose, [
      '.......1122.',
      '....1112222.',
      '..1122211...',
      '1122....11..',
      '..........11',
    ], coat, 4, 41 + bob);
    // Body & head
    art(layer, pose, [
      '......ggggg......',
      '.....gYYYYYg.....',
      '....11222221.....',
      '...1223333221....',
      '..12233WW32221...',
      '..1223WXW3rrrr...',
      '..1223WeW3rrryyy.',
      '..12223333rrrmgg.',
      '...122333rrrrr...',
      '..12233WWWWrr....',
      '.12233WWWWWWw....',
      '12223WWWWWWWWw...',
      '12233WWWWWWWWw...',
      '12223WWWWWWWWw...',
      '.1223WWWWWWWw....',
      '..122WWWWWWw.....',
      '...122wwww2......',
    ], coat, 12, 29 + bob, { lid: W, closedMouth: P.gold[2] });
    // Folded wing with bright sheen
    art(layer, pose, [
      '..3322...',
      '.332221..',
      '2222111..',
      '.22111...',
    ], coat, 13, 41 + bob);
    // Little travel suitcase on the floor beside her
    art(layer, pose, [
      '...uuu...',
      '...u.u...',
      'NNNNNNNNN',
      'NmYYNNrrM',
      'NmYYNNrrM',
      'NNNNNNNNM',
      'NmccNNllM',
      'MMMMMMMMu',
    ], P.wood, 30, 42);
  };
  LOWER_FEET['pippin-wingpack'] = 41;
  addGuest('animals', {
    name: 'Pippin Wingpack',
    needs: 'season-spring',
    look: { animal: swallow },
    voice: { voice: 'robin', tone: 6.2 },
    quest: {
      words: 'Chirp! (She flew three thousand miles with two bags. May she nest above your door?)',
      thanks: 'Chirp! (She hangs up a tiny curtain and a doorbell.)',
      sorry: 'Chirp. (She checks her map and folds her wings.)',
      change: { people: 3, wood: -1 },
    },
    story: `series | 2 | odd | often
      Chirp! (Her bags went to the wrong castle. May she borrow a ribbon for her nest?) | Chirp! (The nest now looks like a tiny royal hat.) | Chirp. (She uses a stray hair from the royal cat.) | g-2 p4
      Chirp! (Her sister arrived with four trunks and a harp. May they take the left sill?) | Chirp! (The hall has free music every sunrise now.) | Chirp. (They check into the church tower instead.) | b-2 p5`,
  });

  // 2. Bramwell Budwake - wakes sleepy tulips with a brass bell
  HATS.seasonBlossomCap = (brush) => {
    brush(-1, 1, 14, 2, P.leaf[2]);
    brush(1, -2, 10, 3, P.leaf[3]);
    brush(2, -2, 5, 1, P.leaf[4]);
    rowsAt(brush, 1, -4, ['.ip.Y.', 'pWi.y.']);
  };
  ITEMS.seasonFlowerBell = rowsItem(11, 8, INK, [
    '...rr...',
    '..rYr...',
    '..gYY...',
    '.gYYYg..',
    '.gYYYg..',
    'gYYYYgg.',
    'ggggggg.',
    '...k....',
  ]);
  addGuest('seasons', {
    name: 'Bramwell Budwake',
    needs: 'season-spring',
    look: { hair: 'brown', top: 'green', legs: 'brown', hat: 'seasonBlossomCap', item: 'seasonFlowerBell', face: cheeks(P.pink[3]) },
    voice: { voice: 'fox', tone: 2.5 },
    quest: {
      words: 'The tulips will not get out of bed, Your Majesty! May I ring this bell in your garden?',
      thanks: 'Ding! Six tulips sat right up and yawned!',
      sorry: 'Then spring will be late by at least an hour.',
      change: { bread: 3, gold: -5 },
    },
    story: `series | 2 | plain | often
      One daisy snores so loudly the worms complain, Your Majesty. May I give it a pillow? | Sweet dreams, little daisy! The worms thank you. | Then I will teach the worms to hum along. | g-2 p4
      Every flower in the meadow woke up at once, Your Majesty! Will you buy a bouquet? | It smells like sunshine and freshly washed frogs! | No matter! The bees already ordered twelve. | g-3 b5`,
  });

  // 3. Mavis Breezeweaver - catches spring winds in bright kites
  HATS.seasonRibbonBonnet = (brush) => {
    brush(0, -1, 12, 3, P.pink[3]);
    brush(1, -2, 9, 1, P.pink[4]);
    brush(0, 1, 12, 1, P.pink[2]);
    brush(-2, 2, 2, 4, P.gold[3]);
  };
  ITEMS.seasonKite = rowsItem(10, 3, INK, [
    '....r....',
    '...rRr...',
    '..rYYRr..',
    '.rYWWYRr.',
    'rYWWWWYRr',
    '.rYWWYRr.',
    '..rYYRr..',
    '...rRr...',
    '....n....',
    '...n.b...',
    '..n...Y..',
    '.n.......',
  ]);
  addGuest('seasons', {
    name: 'Mavis Breezeweaver',
    needs: 'season-spring',
    look: { skin: 'tan', hair: 'black', style: 'ponytail', top: 'teal', skirt: true, hat: 'seasonRibbonBonnet', item: 'seasonKite' },
    voice: { voice: 'frog', tone: 3.0 },
    quest: {
      words: 'Spring wind is free, Your Majesty! May I fly my big kite from your highest tower?',
      thanks: 'Up it goes! It waved at two clouds and a duck!',
      sorry: 'Then I will fly it from a very tall molehill.',
      change: { people: 3, gold: -5 },
    },
    story: `series | 2 | plain | often
      My kite caught the baker's best apron on the wind, Your Majesty! May I lend him a new one? | He looks dashing in pink! The rolls rose higher. | Then he must chase it across three meadows. | g-2 b4
      The wind carried ten kites into a neat rainbow, Your Majesty! May we sell tickets to watch? | Half the town lay on the grass and cheered! | Free show, then! Even the cows applauded. | g6 w-1`,
  });

  // 4. Nestor Nestwright - builds tiny palaces with balconies for sparrows
  HATS.seasonTwigCap = (brush) => {
    brush(1, -1, 10, 3, P.wood[2]);
    brush(2, -2, 8, 1, P.wood[3]);
    brush(8, -4, 1, 3, P.wood[1]);
    brush(9, -5, 2, 2, P.leaf[3]);
    brush(7, -3, 2, 1, P.leaf[4]);
  };
  ITEMS.seasonBirdhouse = rowsItem(10, 5, INK, [
    '....r....',
    '...rRr...',
    '..rRRRr..',
    '.rRRRRRr.',
    '..nNNNn..',
    '..nNkNn..',
    '..nNNNn..',
    '.mmmmmmm.',
    '....m....',
    '....m....',
  ]);
  addGuest('seasons', {
    name: 'Nestor Nestwright',
    needs: 'season-spring',
    look: { hair: 'grey', beard: 'grey', top: 'wood', legs: 'blue', hat: 'seasonTwigCap', item: 'seasonBirdhouse' },
    voice: { voice: 'woody', tone: 4.0 },
    quest: {
      words: 'Sparrows deserve balconies too, Your Majesty! May I take two logs for a bird palace?',
      thanks: 'Wait until they see the tiny spiral staircase!',
      sorry: 'Then they must sleep in plain nests like peasants.',
      change: { wood: -2, people: 4 },
    },
    story: `series | 3 | plain | often
      The sparrows want a roof garden on their bird palace, Your Majesty. May I build one? | They planted three seeds and invited a finch! | Very well. They will have to sit on the chimney. | w-2 g6`,
  });

  // ================================================================ SUMMER
  // 5. Freya Frostjar - sells last year's snow in summer!
  ITEMS.seasonSnowJar = rowsItem(10, 6, INK, [
    '..mmmm..',
    '.BccccB.',
    'BcWWWWcB',
    'BcWWcWcB',
    'BcWWWWcB',
    'BcWcWWcB',
    'BcWWWWcB',
    '.BBBBBB.',
  ]);
  addGuest('seasons', {
    name: 'Freya Frostjar',
    needs: 'season-summer',
    look: { hair: 'white', style: 'braids', top: 'blue', skirt: true, hat: 'scarf', scarf: 'white', item: 'seasonSnowJar' },
    voice: { voice: 'mira', tone: 5.0 },
    quest: {
      words: 'Fresh snow from last January, Your Majesty! Kept in a jar! Want a chilly scoop?',
      thanks: 'One spoon on the neck and July feels like May!',
      sorry: 'Hurry next time. By noon it is last year\'s water.',
      change: { gold: -20, people: 4 },
    },
    story: `series | 2 | odd | often
      The baker wants my last jar of snow for his kitchen, Your Majesty! May I sell it to him? | He made cold pies! The whole street is lined up. | Then I will sell it to a very hot sheepdog. | b5 g-2
      My last snow melted into a polite puddle, Your Majesty. May I sell it as summer dew? | Bottled and sold! Everybody loves expensive water. | I will freeze it in my cellar until next summer. | g6 p-1`,
  });

  // 6. Samson Sunshade - rents shade under a giant striped umbrella
  ITEMS.seasonSunShade = (layer, x, y, side) => {
    layer.line(x, y + 4, x + 6 * side, y - 12, P.wood[4]);
    rowsItem(11, -2, INK, [
      '.....Y.....',
      '...rrYrr...',
      '.rrYYrrYYr.',
      'rYYrrYYrrYr',
      'R..Y..R..Y.',
    ])(layer, x, y, side);
  };
  addGuest('seasons', {
    name: 'Samson Sunshade',
    needs: 'season-summer',
    look: { skin: 'tan', hair: 'black', top: 'orange', legs: 'blue', hat: 'straw', item: 'seasonSunShade' },
    voice: { voice: 'deer', tone: 2.0 },
    quest: {
      words: 'Too hot to think, Your Majesty! May I rent shade to your guards under my big umbrella?',
      thanks: 'Two coins an hour! Even the halberds look cooler.',
      sorry: 'No rush. By noon the shade will cost twice as much.',
      change: { gold: -10, people: 4 },
    },
    story: `series | 2 | plain | often
      Twelve folk squeezed under my umbrella, Your Majesty! May I buy wood for a bigger one? | It covers half the square! Even the ducks moved in. | Then everybody must stand on one foot in the shade. | w-3 g7
      A gust lifted my giant umbrella over the meadow, Your Majesty! May I charge for rides? | Best view in the kingdom! Landings are mostly soft. | I will tie it to a heavy cow before it leaves. | g6 p2`,
  });

  // 7. Rosalie Berrychin - bakes huge summer berry tarts
  ITEMS.seasonBerryBasket = rowsItem(10, 8, INK, [
    '..rr.r.r..',
    '.rRrrRrrR.',
    'rrRrrrRrRr',
    'NNNNNNNNNN',
    '.NmNmNmNm.',
    '.mNmNmNmN.',
    '..mmmmmm..',
  ]);
  addGuest('seasons', {
    name: 'Rosalie Berrychin',
    needs: 'season-summer',
    look: {
      build: 'round', hair: 'brown', top: 'rose', skirt: true, apron: true, hat: 'bandana', capColor: 'gold', item: 'seasonBerryBasket',
      face(brush) { brush(3, 7, 2, 1, P.purple[3]); brush(8, 7, 2, 1, P.purple[3]); },
    },
    voice: { voice: 'hen', tone: 3.5 },
    quest: {
      words: 'The summer berries are bursting, Your Majesty! May I bake a royal tart for your hall?',
      thanks: 'Careful! The filling is sweeter than a compliment.',
      sorry: 'More for my spoon! My chin is already purple.',
      change: { bread: 5, gold: -10 },
    },
    story: `series | 3 | plain | often
      My berry pie drew forty wasps and a cheerful bear, Your Majesty. May we share it outside? | The bear brought honey! Best picnic of the year. | Then I will run very fast with a very heavy pie. | b-2 p5`,
  });

  // 8. Dorian Cricketbow - a dapper summer cricket with a tiny fiddle
  const cricket = (layer, pose) => {
    const body = P.grass;
    const step = swingOf(pose);
    const play = pose.mouthOpen || pose.smiling ? 1 : 0;
    // Springy back leg connected to lower body
    layer.line(18, 39, 12, 33, body[1]);
    layer.line(18, 40, 13, 34, body[2]);
    layer.line(12, 33, 14 - step, 48, body[2]);
    layer.rect(13 - step, 48, 4, 2, body[1]);
    // Standing front legs connected directly to abdomen
    layer.rect(20 - step, 41, 2, 9, body[2]);
    layer.rect(25 + step, 41, 2, 9, body[2]);
    layer.rect(20 - step, 49, 4, 1, body[1]);
    layer.rect(25 + step, 49, 4, 1, body[1]);
    // Long curled antennae
    layer.line(21, 21, 17, 15, body[1]);
    layer.line(26, 21, 30, 15, body[1]);
    layer.dot(16, 15, body[3]);
    layer.dot(31, 15, body[3]);
    // Head, dapper bow-tie, and upright cricket body down to y = 43
    art(layer, pose, [
      '..3444433..',
      '.344444332.',
      '.34WX3WX32.',
      '.34We3We32.',
      '.34444m432.',
      '..3333322..',
      '..rrYrrr...',
      '.344443322.',
      '.344443322.',
      '3444443322.',
      '3444433322.',
      '3444433222.',
      '3444333222.',
      '.344333222.',
      '.33333322..',
      '..333322...',
      '...2222....',
      '....22.....',
    ], body, 18, 22, { lid: W, closedMouth: body[1] });
    // Tiny fiddle & moving bow held against his shoulder
    art(layer, pose, [
      '....nN.',
      '...nNN.',
      '..nNNm.',
      '.nNNmm.',
      'nNNmm..',
      '.nmm...',
    ], P.wood, 26, 30 + play);
    layer.line(26, 37 - play * 2, 36, 33 - play, P.plaster[4]);
  };
  addGuest('animals', {
    name: 'Dorian Cricketbow',
    needs: 'season-summer',
    look: { animal: cricket },
    voice: { voice: 'chatter', tone: 3.0 },
    quest: {
      words: 'Chirp-ziiing! (He plays summer evening songs on his fiddle. May he perform on your sill?)',
      thanks: 'Ziiing! (Even the moon slows down to listen.)',
      sorry: 'Chirp. (He packs his bow and plays for a turnip.)',
      change: { people: 3, bread: -1 },
    },
    story: `series | 2 | odd | often
      Zing! (Fifty crickets joined his band. They need a tiny roof over the bush. Spare wood?) | Ziiing! (The summer concert sells out every night!) | Chirp... (They sit under a big cabbage leaf instead.) | w-2 g6
      Zing! (The frog choir wants to join his concert, Your Majesty. Shall he say yes?) | CROAK-ZING! (Loud, strange, and strangely wonderful.) | Chirp! (The frogs start their own band in the moat.) | p5 g-1`,
  });

  // ================================================================ AUTUMN
  // 9. Joris Leafbrush - paints the autumn leaves by hand and is late!
  ITEMS.seasonLeafBrush = rowsItem(11, 3, INK, [
    '.rrYr.',
    'rroYYr',
    'roYYor',
    '.ssss.',
    '..NN..',
    '..Nm..',
    '..Nm..',
    '..Nm..',
    '..mm..',
  ]);
  addGuest('seasons', {
    name: 'Joris Leafbrush',
    needs: 'season-autumn',
    look: {
      hair: 'brown', top: 'orange', legs: 'brown', apron: true, hat: 'beret', capColor: 'red', item: 'seasonLeafBrush',
      face(brush) { brush(3, 6, 2, 1, P.red[3]); brush(9, 7, 1, 1, P.gold[3]); },
      front(brush) { brush(5, 14, 2, 2, P.gold[3]); brush(7, 17, 2, 2, P.red[3]); },
    },
    voice: { voice: 'raven', tone: 2.5 },
    quest: {
      words: 'I am three oaks behind, Your Majesty! Autumn starts today! May I buy red paint from you?',
      thanks: 'Bless you! Those oaks will be crimson by supper!',
      sorry: 'Then the oak by the gate stays green till December.',
      change: { gold: 20, wood: -1 },
    },
    story: `series | 2 | odd | often
      I painted a squirrel orange by mistake, Your Majesty! May I offer him a nut as a sorry? | He forgave me! Now he thinks he is a tiny fox. | He is glaring at me from the reddest branch. | b-2 p4
      I ran out of gold paint, Your Majesty! Only purple is left. Shall the last tree be purple? | Magnificent! Tourists are already sketching it! | Fine. I will mix mud and butter and hope for gold. | g6 p-1`,
  });

  // 10. Hilda Ciderpress - presses warm apple cider
  ITEMS.seasonCiderJug = rowsItem(10, 7, INK, [
    '...z....',
    '..rRr...',
    '..rrrr..',
    '.NNNNN..',
    'nNNNNmm.',
    'nNYNNm.m',
    'nNNNNmm.',
    '.mmmmm..',
  ]);
  addGuest('seasons', {
    name: 'Hilda Ciderpress',
    needs: 'season-autumn',
    look: { build: 'round', hair: 'grey', style: 'bun', top: 'red', skirt: true, apron: true, item: 'seasonCiderJug', face: cheeks(P.pink[3]) },
    voice: { voice: 'henny', tone: 5.2 },
    quest: {
      words: 'Too many apples fell on my roof, Your Majesty! May I press warm cider for the whole town?',
      thanks: 'One cup warms your toes right through your boots!',
      sorry: 'Then I will build a small fort out of apples.',
      change: { bread: 4, wood: -2 },
    },
    story: `series | 2 | plain | often
      My cider is so sweet the wasps formed a choir, Your Majesty! May I sell a cask at court? | The guards drank two cups and hugged a pillar. | More for the bakers! Apple rolls all week! | g-3 p5
      One giant apple rolled through the bakery wall, Your Majesty! May we bake it where it sits? | A pie the size of a cart! Everybody got a slice. | We rolled it to the pigs. They built a shrine. | b6 g-2`,
  });

  // 11. Otis Quillbasket - an autumn hedgehog wearing fallen leaves and apples on his quills
  const hedgehog = (layer, pose) => {
    const quills = P.brown;
    const faceRamp = P.plaster;
    const step = swingOf(pose);
    // Tiny paws
    layer.rect(14 - step, 47, 4, 3, quills[1]);
    layer.rect(24 + step, 47, 4, 3, quills[1]);
    // Spiky back dome
    ball(layer, 20, 40, 11, 8, quills, -0.05);
    // Spiky quill fringe
    [[10, 35], [12, 32], [16, 30], [21, 30], [26, 32], [10, 40], [11, 44]].forEach(([x, y]) => {
      layer.rect(x, y, 2, 2, quills[1]);
      layer.dot(x, y, quills[3]);
    });
    // Fallen autumn leaves & a bright red apple speared on his quills!
    layer.map(['.z.', 'rRr', 'rrr'], INK, 17, 28);
    layer.map(['YY.', 'YoO'], INK, 11, 32);
    layer.map(['.oo', 'oYY'], INK, 23, 30);
    // Snout & cheerful face on the right
    art(layer, pose, [
      '..3443....',
      '.344433...',
      '344X4433..',
      '344e4443k.',
      '34444mm3..',
      '.333332...',
    ], faceRamp, 25, 39, { closedMouth: quills[1] });
  };
  LOWER_FEET['otis-quillbasket'] = 46;
  addGuest('animals', {
    name: 'Otis Quillbasket',
    needs: 'season-autumn',
    look: { animal: hedgehog },
    voice: { voice: 'mouse', tone: 3.5 },
    quest: {
      words: 'Snff! (He rolled through your orchard and kept three apples on his back. May he keep them?)',
      thanks: 'Snff! (He adds a golden leaf and bows politely.)',
      sorry: 'Snff... (He shakes. Two apples and a pear drop off.)',
      change: { bread: -1, people: 3 },
    },
    story: `series | 2 | odd | often
      Snff! (He needs dry leaves for his winter bed. May he rake the ones behind your throne?) | Snff! (Your floor is spotless! His back is a haystack.) | Snff. (He borrows one red curtain tassel instead.) | w3 g-1
      Snff! (He accidentally speared a lost gold purse on his quills. Is it yours, Your Majesty?) | Snff! (He shakes it loose and gets a shiny apple!) | Snff? (He opens a tiny hedgehog bank under a bush.) | g6 b-1`,
  });

  // 12. Corvus Strawhat - a holiday scarecrow with a friendly crow on his hat
  const scarecrow = (layer, pose) => {
    const step = swingOf(pose);
    // Wooden pole legs with straw cuffs, joined smoothly to his coat
    layer.rect(18 - step, 38, 3, 12, P.wood[2]);
    layer.rect(25 + step, 38, 3, 12, P.wood[2]);
    layer.rect(18 - step, 48, 4, 2, P.brown[1]);
    layer.rect(25 + step, 48, 4, 2, P.brown[1]);
    layer.rect(17 - step, 41, 4, 2, P.gold[3]);
    layer.rect(25 + step, 41, 4, 2, P.gold[3]);
    // Outstretched sleeves with straw hands
    layer.rect(9, 29, 28, 4, P.blue[2]);
    layer.rect(9, 29, 28, 1, P.blue[3]);
    layer.rect(6, 29, 3, 4, P.gold[3]);
    layer.rect(37, 29, 3, 4, P.gold[3]);
    // Patched blue coat reaching y = 41
    art(layer, pose, [
      '..33333333..',
      '.3344333322.',
      '.33443oo322.',
      '.33333oo322.',
      '.3333333322.',
      '..yyyyyyyy..',
      '.33rr333322.',
      '.33rr333322.',
      '.3333333322.',
      '.3333333322.',
      '..22222222..',
      '..y.yy.yy.y.',
    ], P.blue, 17, 29);
    // Burlap head
    art(layer, pose, [
      '.3444432.',
      '34X44X432',
      '34e44e432',
      '344oo4432',
      '34kmmmk32',
      '.3333322.',
    ], P.plaster, 19, 22, { closedMouth: OUTLINE });
    // Floppy straw hat + little black crow on the brim!
    art(layer, pose, [
      '....KKK.....',
      '...KWKKy....',
      '....KKK.....',
      '..3444432...',
      '.344rr4432..',
      '34444444432.',
    ], P.gold, 17, 15);
  };
  addGuest('animals', {
    name: 'Corvus Strawhat',
    needs: 'season-autumn',
    look: { animal: scarecrow },
    voice: { voice: 'shape', tone: -2.0 },
    quest: {
      words: 'The wheat is in, Your Majesty! I have two weeks off! May I sit down for the first time?',
      thanks: 'Ooh! Knees! I had forgotten how nice bending is.',
      sorry: 'Back to waving at crows, then. They are lovely.',
      change: { people: 3, bread: -1 },
    },
    story: `series | 3 | odd | often
      A crow moved into my hat, Your Majesty, and pays rent in buttons. May we open a shop? | Three coats fixed already! The crow counts change. | The crow says you drive a very hard bargain. | g5 w-1`,
  });

  // ================================================================ WINTER
  // 13. Chilly Puddlefoot - a snowman looking for a cooler place!
  const snowman = (layer, pose) => {
    const ice = [SNOW[0], SNOW[1], SNOW[2], SNOW[3], SNOW[4]];
    const step = swingOf(pose);
    // Slight puddle at base & three stacked snowballs
    layer.rect(14, 48, 20, 2, P.blue[4]);
    ball(layer, 24, 43, 8.5, 6.2, ice, 0.12);
    ball(layer, 24, 32, 6.6, 5.4, ice, 0.14);
    ball(layer, 24, 22, 5.2, 4.8, ice, 0.16);
    // Twig arms
    layer.line(17, 32, 10, 27 - step, P.wood[1]);
    layer.line(12, 29 - step, 10, 24 - step, P.wood[1]);
    layer.line(31, 32, 38, 27 + step, P.wood[1]);
    layer.line(36, 29 + step, 38, 24 + step, P.wood[1]);
    // Coal buttons & bright red winter scarf
    layer.rect(24, 32, 2, 2, OUTLINE);
    layer.rect(24, 37, 2, 2, OUTLINE);
    layer.rect(19, 26, 10, 3, P.red[3]);
    layer.rect(19, 26, 10, 1, P.red[4]);
    layer.rect(27, 29, 3, 5, P.red[2]);
    // Face: coal eyes, carrot nose, smile
    layer.dot(22, 20, pose.eyesClosed ? SNOW[2] : OUTLINE);
    layer.dot(27, 20, pose.eyesClosed ? SNOW[2] : OUTLINE);
    layer.rect(25, 22, 5, 2, P.orange[3]);
    layer.rect(25, 22, 3, 1, P.orange[4]);
    if (pose.mouthOpen) layer.rect(22, 24, 3, 2, OUTLINE);
    else if (pose.smiling) { layer.dot(21, 24, OUTLINE); layer.rect(22, 25, 3, 1, OUTLINE); layer.dot(25, 24, OUTLINE); }
    else layer.rect(22, 24, 3, 1, OUTLINE);
    // Tilted tin bucket hat
    layer.map([
      '.sssss..',
      '.sSSSs..',
      'sSSSSsx.',
      'sSSSSsx.',
      'xxxxxxx.',
    ], INK, 20, 13);
  };
  LOWER_FEET['chilly-puddlefoot'] = 47;
  addGuest('animals', {
    name: 'Chilly Puddlefoot',
    needs: 'season-winter',
    look: { animal: snowman },
    voice: { voice: 'spirit', tone: -5.0 },
    quest: {
      words: 'Your hall has a fire, Your Majesty, and my nose is slipping! May I stand in the cellar?',
      thanks: 'Brrr! Perfect! I am firm as a turnip down here.',
      sorry: 'Then I shall keep one foot outside the window.',
      change: { people: 3, wood: -1 },
    },
    story: `series | 2 | odd | often
      The cellar is lovely, Your Majesty, so I built a wife out of frost! May she have a scarf? | She looks dashing! Now the cheeses feel underdressed. | She borrowed a leek instead. Very fashionable. | g-2 p4
      A mouse ate half my carrot nose, Your Majesty! May I have a fresh one from the kitchen? | Sniff! Twice as long! I can smell spring coming. | I will use a pinecone. It tickles when I sneeze. | b-2 g5`,
  });

  // 14. Signe Woolknot - knits absurdly long winter scarves
  HATS.seasonBeanie = (brush) => {
    brush(4, -5, 4, 3, W);
    brush(2, -3, 8, 3, P.red[3]);
    brush(1, -1, 10, 2, P.gold[3]);
    brush(1, 1, 10, 2, W);
  };
  ITEMS.seasonScarf = rowsItem(11, 9, INK, [
    's....s',
    '.s..s.',
    '.rrrr.',
    '.YYYY.',
    '.rrrr.',
    '.YYYY.',
    '.rrrr.',
    '.r..r.',
  ]);
  addGuest('seasons', {
    name: 'Signe Woolknot',
    needs: 'season-winter',
    look: { hair: 'gold', style: 'braids', top: 'purple', skirt: true, hat: 'seasonBeanie', item: 'seasonScarf', face: cheeks(P.pink[3]) },
    voice: { voice: 'tilda', tone: 4.5 },
    quest: {
      words: 'I knitted a scarf thirty feet long, Your Majesty! May I wrap it around your castle gate?',
      thanks: 'The gate looks cosy! Even the hinges stopped creaking.',
      sorry: 'Then I will wrap the fountain. It was shivering.',
      change: { gold: -20, wood: 4 },
    },
    story: `series | 2 | plain | often
      Six folk wore the same scarf to market and got tangled, Your Majesty! May we cut it? | Snip! Six happy necks, and one spare for a goat. | They say they do not mind. They are best friends now. | p5 g-2
      Winter is cold on the ears, Your Majesty! Will you buy woolly hats for the whole guard? | Pom-poms on helmets! The bravest look in town. | Then I will knit tiny earmuffs for the pigeons. | g-3 p6`,
  });

  // 15. Tobias Iciclebell - plays winter music on hanging icicles
  HATS.seasonFurCap = (brush) => {
    brush(0, 0, 12, 3, W);
    brush(1, -3, 10, 3, P.blue[2]);
    brush(2, -3, 5, 1, P.blue[3]);
    brush(0, 2, 2, 3, P.white[2]);
    brush(10, 2, 2, 3, P.white[2]);
  };
  ITEMS.seasonIcicle = rowsItem(11, 5, INK, [
    '.WWcW.',
    '.WccW.',
    '..ccW.',
    '..cc..',
    '...c..',
    '...c..',
    '..m...',
    '.mN...',
    'm.....',
  ]);
  addGuest('seasons', {
    name: 'Tobias Iciclebell',
    needs: 'season-winter',
    look: { hair: 'white', beard: 'white', top: 'blue', legs: 'black', hat: 'seasonFurCap', item: 'seasonIcicle' },
    voice: { voice: 'owl', tone: 2.0 },
    quest: {
      words: 'Your eaves grew twelve musical icicles, Your Majesty! May I play a winter tune on them?',
      thanks: 'Tink-tonk! Everybody stopped to clap with mittens!',
      sorry: 'A shame. The middle one is a very rare F-sharp.',
      change: { people: 3, gold: -5 },
    },
    story: `series | 3 | odd | often
      The sun melted my high note, Your Majesty! May I hang a wet bucket on the roof tonight? | By dawn I will have a brand-new chorus! | Then tonight's song will be strictly low notes. | w-1 g5`,
  });

  // 16. Soren Sledrunner - delivers winter mail by sled down the hill
  ITEMS.seasonSled = rowsItem(11, 5, INK, [
    '..fff..',
    '.fRrff.',
    '..fff..',
    'NNNNNNN',
    'mmmmmmm',
    '.s...s.',
    'sssssss',
    'S......',
  ]);
  addGuest('seasons', {
    name: 'Soren Sledrunner',
    needs: 'season-winter',
    look: { skin: 'tan', hair: 'white', beard: 'white', top: 'red', legs: 'brown', hat: 'goggles', item: 'seasonSled' },
    voice: { voice: 'hound', tone: 2.0 },
    quest: {
      words: 'The roads are pure ice, Your Majesty! May I deliver the royal mail by sled down the hill?',
      thanks: 'Whoosh! Three letters arrived before they were sent!',
      sorry: 'Then I will crawl on my knees with the postcards.',
      change: { gold: 30, wood: -2 },
    },
    story: `series | 2 | plain | often
      My sled went into the baker's snowbank, Your Majesty! May I buy a proper brake? | Now I stop within three feet of any doorway! | No problem! The snowbank is getting quite soft. | g-3 b5
      Everyone wants a ride back up the hill, Your Majesty! May I hire two cheerful goats? | The goats love bells and pull faster than horses! | Then passengers must push. Good for the ankles. | g6 p2`,
  });
}
