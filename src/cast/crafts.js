// Craftspeople and traders. All drawings use the person's own grid: x 0-11 is the body, y 0 is the top of
// the head, y 23 is the floor (y 18 for a child), x grows towards the side the person looks at.
{
  const P = PALETTE;
  const TOOL_HAND = { x: 12, y: 15 };
  const CHILD_HAND = { x: 12, y: 13 };

  // Turns the hand position of an item into the same grid that hats, fronts and backs use.
  const itemGrid = (layer, handX, handY, side, hand = TOOL_HAND) => (x, y, width, height, color) => {
    const across = x - hand.x;
    const left = side > 0 ? handX + across : handX - across - width;
    layer.rect(left, handY + y - hand.y, width, height, color);
  };

  // Text rows drawn through a brush, so they are mirrored with the person.
  const art = (brush, rows, colors, left, top) => {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (color) brush(left + letterIndex, top + rowIndex, 1, 1, color);
      });
    });
  };

  // An item that is only text rows: its place in the grid, its colours and its rows.
  const artItem = (left, top, colors, rows, hand) => (layer, x, y, side) => {
    const brush = itemGrid(layer, x, y, side, hand);
    art(brush, rows, colors, left, top);
  };

  // ---- blacksmith
  const bareArms = (brush, skin, isRound) => {
    const backArm = isRound ? -1 : 0;
    const frontArm = isRound ? 11 : 10;
    brush(backArm, 12, 2, 4, skin[3]);
    brush(frontArm, 12, 2, 4, skin[2]);
  };
  ITEMS.craftsSledge = (layer, x, y, side) => {
    const brush = itemGrid(layer, x, y, side);
    brush(14, -1, 2, 20, P.wood[4]);
    brush(15, -1, 1, 20, P.wood[3]);
    brush(9, -10, 13, 9, P.stone[2]);
    brush(9, -10, 13, 2, P.stone[4]);
    brush(9, -8, 3, 6, P.stone[3]);
    brush(19, -8, 3, 7, P.stone[1]);
    brush(13, 14, 4, 2, SKIN_TONES.tan[3]);
  };
  addCharacter('crafts', {
    name: 'Bruna the Blacksmith',
    look: {
      build: 'round', skin: 'tan', hair: 'orange', style: 'ponytail', top: 'stone', legs: 'black', apron: true, apronColor: 'brown', item: 'craftsSledge',
      face: (brush) => { brush(1, 2, 10, 2, P.red[3]); brush(8, 2, 3, 2, P.red[2]); },
      front: (brush) => bareArms(brush, SKIN_TONES.tan, true),
    },
    quest: {
      words: 'I hit my anvil once, Your Majesty. Just once! A stronger one is fifty gold. May I?',
      thanks: 'Splendid! I promise to hit this one gently.',
      sorry: 'Then I shall hammer on a rock. A quiet rock.',
      change: { gold: -50 },
    },
  });

  // ---- butcher
  ITEMS.craftsSausages = artItem(12, 11, { R: P.roof[3], r: P.roof[2], d: P.roof[0] }, [
    '.RRr', 'RRrr', 'RRrr', '.d..', 'RRr.', 'RRrr', '.Rrr', '..d.', 'RRrr', 'RRrr', '.rr.',
  ]);
  addCharacter('crafts', {
    name: 'Big Otto the Butcher',
    look: {
      build: 'round', skin: 'light', hair: 'black', style: 'bald', top: 'red', legs: 'black', apron: true, item: 'craftsSausages',
      face: (brush) => { brush(3, 7, 7, 1, P.black[2]); brush(2, 6, 1, 1, P.black[2]); brush(10, 6, 1, 1, P.black[2]); },
    },
    quest: {
      words: 'A sausage contest! The longest goes twice round the well. You give fifteen loaves, the guests pay. Yes?',
      thanks: 'You shall be the judge! Come hungry.',
      sorry: 'Then I must wear them all myself.',
      change: { gold: 100, bread: -15 },
    },
  });

  // ---- fishmonger (special: Gerald the fish)
  ITEMS.craftsBigFish = (layer, x, y, side) => {
    const brush = itemGrid(layer, x, y, side);
    const colors = { B: P.blue[3], b: P.blue[2], W: P.white[4], E: OUTLINE, F: P.gold[3], f: P.gold[2] };
    const rows = [
      '...WBB...', '..WWBBb..', '..WWBBb..', '.WWEBBbb.', '.WWEBBbb.', '.WWBBBbb.', '.WWBBBbbF', '.WFFBBbbF', '.WFFBBbbF', '.WWFBBbbf',
      '.WWBBBbbf', '.WWBBBbb.', '..WWBBb..', '..WWBBb..', '...WBb...', '...WBb...', '..FFFff..', '.FFFffff.', '.FF...ff.',
    ];
    art(brush, rows, colors, 12, 0);
    brush(11, 14, 3, 2, SKIN_TONES.tan[3]);
  };
  addCharacter('crafts', {
    name: 'Marnie the Fishwife',
    look: { special: true, skin: 'tan', hair: 'black', skirt: true, top: 'orange', apron: true, hat: 'scarf', scarf: 'teal', item: 'craftsBigFish' },
    quest: {
      words: 'The lake is full of fish, but there is no pier! One hundred and fifty gold and eight logs. May we?',
      thanks: 'Come and visit me there! Bring a warm hat.',
      sorry: 'Come, Gerald. We will try the puddle again.',
      change: { gold: -150, wood: -8, bread: 8 },
    },
  });

  // ---- beekeeper
  HATS.craftsVeil = (brush) => {
    brush(0, 3, 2, 7, P.white[2]);
    brush(10, 3, 2, 7, P.white[1]);
    HATS.straw(brush);
  };
  ITEMS.craftsHoney = artItem(12, 9, { P: P.plaster[4], p: P.plaster[2], G: P.gold[3], g: P.gold[2], d: P.gold[1] }, [
    'PPPPPPpp', '.pppppp.', '.GGGggd.', 'GGGGgggd', 'GGGGgggd', 'GGGGgggd', '.GGgggd.',
  ]);
  addCharacter('crafts', {
    name: 'Linus Hum',
    look: { skin: 'brown', hair: 'grey', top: 'plaster', legs: 'wood', hat: 'craftsVeil', item: 'craftsHoney' },
    quest: {
      words: 'My bees made you honey! Now they want the meadow by the moat. The farmer asks fifty gold for it.',
      thanks: 'Hooray! Take this hive, so they can visit you.',
      sorry: 'I shall tell them gently. They take things personally.',
      change: { gold: -50, bread: 6 },
    },
  });

  // ---- roof tiler
  ITEMS.craftsTile = artItem(12, 9, { R: P.roof[4], O: P.roof[3], o: P.roof[2], d: P.roof[0] }, [
    'RRROOOoo', 'OOOOOooo', 'dddddddd', 'RRROOOoo', 'OOOOOooo', 'dddddddd', 'RRROOOoo', 'OOOOOooo',
  ]);
  addCharacter('crafts', {
    name: 'Kit Ridgeway',
    look: { skin: 'light', hair: 'brown', style: 'ponytail', top: 'blue', legs: 'brown', item: 'craftsTile', front: (brush) => brush(3, 10, 6, 1, P.gold[3]) },
    quest: {
      words: 'Half the village sleeps under umbrellas, Your Majesty. May I mend their roofs, with ten logs?',
      thanks: 'Up I go! Nobody look at my socks.',
      sorry: 'Then I will sell bigger umbrellas.',
      change: { wood: -10, people: 5 },
    },
  });

  // ---- well digger, a very short person
  ITEMS.craftsShovel = artItem(12, 1, { S: P.stone[4], s: P.stone[3], d: P.stone[2], W: P.wood[4] }, [
    '.SSs.', 'SSssd', 'SSssd', 'SSssd', 'SSssd', '..W..', '..W..', '..W..', '..W..', '..W..', '..W..', '..W..', '..W..', '..W..', '..W..',
  ], CHILD_HAND);
  addCharacter('crafts', {
    name: 'Doug Deepwell',
    look: { build: 'child', skin: 'tan', hair: 'brown', beard: 'brown', top: 'teal', legs: 'dirt', item: 'craftsShovel' },
    quest: {
      words: 'I dug so deep that somebody down there said hello. May I dig a second well?',
      thanks: 'Down I go! Send soup on the rope at noon.',
      sorry: 'Then I will just say goodbye to the fellow below.',
      change: { people: 4 },
    },
  });

  // ---- cheese maker
  ITEMS.craftsCheese = artItem(12, 8, { Y: P.gold[4], G: P.gold[3], g: P.gold[2], o: P.gold[1], R: P.orange[2] }, [
    '......YY.', '....YYYYG', '..YYYYYGG', 'YYYYYYGGG', 'GGGGGGGGg', 'GooGGGGog', 'GooGGoGGg', 'GGGGGGGGg', 'RRRRRRRRR',
  ]);
  addCharacter('crafts', {
    name: 'Greta Goldenrind',
    look: { build: 'round', skin: 'light', hair: 'gold', style: 'braids', skirt: true, top: 'green', apron: true, hat: 'scarf', scarf: 'blue', item: 'craftsCheese' },
    quest: {
      words: 'My best cheese, Your Majesty! It is only a little bit alive. A wheel is forty gold. Will you buy one?',
      thanks: 'Keep it in the dark, and never turn your back on it!',
      sorry: 'Then it will ripen under my bed. My poor husband.',
      change: { gold: -40, bread: 15 },
    },
  });

  // ---- brewer
  HATS.craftsBrewerHat = (brush) => {
    brush(0, 1, 13, 2, P.leaf[1]);
    brush(2, -2, 8, 3, P.leaf[2]);
    brush(2, -2, 5, 1, P.leaf[3]);
  };
  ITEMS.craftsMug = artItem(12, 8, { F: P.white[4], f: P.white[2], W: P.wood[4], w: P.wood[3], d: P.wood[2], S: P.stone[3] }, [
    '.FFFFF...', 'FFFFFFf..', 'FFFfFff..', 'WwwwwdWW.', 'Wwwwwd.W.', 'SSSSSS.W.', 'WwwwwdWW.', 'Wwwwwd...', 'Wwwwwd...',
  ]);
  addCharacter('crafts', {
    name: 'Hopkin Barleybrew',
    look: { build: 'round', skin: 'tan', hair: 'brown', beard: 'brown', top: 'gold', legs: 'brown', hat: 'craftsBrewerHat', item: 'craftsMug' },
    quest: {
      words: 'The Great Foam Feast! Songs, pretzels, giant mugs. One hundred and fifty gold, foam included.',
      thanks: 'Cheers! Everybody is coming, and this mug is yours.',
      sorry: 'Then I will have to sing alone. (He hums sadly.)',
      change: { gold: -150, people: 5 },
    },
  });

  // ---- rope maker (special: wound up in the rope)

  // ---- hat maker (special: five hats)
  const stackedHat = (brush, brim, crown, ramp) => {
    const [brimLeft, brimTop, brimWidth] = brim;
    const [crownLeft, crownWidth] = crown;
    brush(crownLeft, brimTop - 3, crownWidth, 3, ramp[2]);
    brush(crownLeft, brimTop - 3, crownWidth - 2, 1, ramp[3]);
    brush(brimLeft, brimTop, brimWidth, 1, ramp[3]);
    brush(brimLeft, brimTop + 1, brimWidth, 1, OUTLINE);
  };
  HATS.craftsFiveHats = (brush) => {
    HATS.straw(brush);
    stackedHat(brush, [0, -3, 12], [2, 8], P.green);
    stackedHat(brush, [2, -8, 10], [4, 6], P.red);
    stackedHat(brush, [0, -13, 10], [2, 6], P.blue);
    stackedHat(brush, [3, -18, 7], [4, 4], P.purple);
  };
  addCharacter('crafts', {
    name: 'Hattie Brimble',
    look: { special: true, skin: 'tan', hair: 'brown', style: 'long', skirt: true, top: 'pink', hat: 'craftsFiveHats' },
    quest: {
      words: 'I only have five hats on, Your Majesty. I feel so bare! May I have five logs for a hat shop?',
      thanks: 'Oh joy! I tip my hats to you. One at a time.',
      sorry: 'Is it the crown? Do you fear the competition?',
      change: { gold: 50, wood: -5 },
    },
  });

  // ---- painter
  HATS.craftsBeret = (brush) => {
    brush(1, 0, 10, 2, P.red[1]);
    brush(-1, -2, 11, 2, P.red[2]);
    brush(1, -3, 8, 1, P.red[3]);
    brush(-1, -2, 5, 1, P.red[3]);
    brush(4, -4, 2, 1, P.red[1]);
  };
  ITEMS.craftsPalette = artItem(11, 7, { W: P.wood[4], w: P.wood[3], b: P.wood[2], H: P.gold[4], R: P.red[3], B: P.blue[3], G: P.green[3], Y: P.gold[3], T: P.wood[2], P: P.pink[2] }, [
    '......PP.', '......PP.', '......T..', '.WWWWWT..', 'WRRWBBTW.', 'WRRWBBTWw', 'WWWWWWWWw', 'WYYWGGW.w', 'wYYWGGWww', '.wwwwwww.',
  ]);
  addCharacter('crafts', {
    name: 'Paloma Daub',
    look: {
      skin: 'tan', hair: 'black', top: 'white', legs: 'purple', hat: 'craftsBeret', item: 'craftsPalette',
      face: (brush) => { brush(1, 3, 2, 6, P.black[2]); brush(9, 7, 1, 1, P.pink[2]); },
      front: (brush) => { brush(3, 10, 6, 1, P.blue[3]); brush(4, 13, 2, 1, P.gold[3]); brush(6, 15, 2, 1, P.blue[3]); },
    },
    quest: {
      words: 'My finest painting, Your Majesty! It does nothing at all, and it costs one hundred gold. Yes?',
      thanks: 'You have an eye for art! Hang it a little crooked.',
      sorry: 'One day they will call it priceless. Today it had a price.',
      change: { gold: -100 },
    },
  });
}
