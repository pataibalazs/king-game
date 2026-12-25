// Ordinary village people of every age, as quiet as the eight who are already in the game. Four are special.
{
  const GROUP = 'village';
  const P = PALETTE;
  const TAN = SKIN_TONES.tan;
  const BROWN = SKIN_TONES.brown;
  const LIGHT = SKIN_TONES.light;

  // ---- brushes that work through the mirrored grid brush
  // A shaded ball in clear bands of one ramp, lit from the top left.
  const ball = (brush, centerX, centerY, radiusX, radiusY, ramp, bias = 0, lastRow = 99) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY && y <= lastRow; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const depth = Math.sqrt(1 - distance);
        const brightness = 0.42 - nx * 0.3 - ny * 0.36 + depth * 0.3 + bias;
        const index = clamp(Math.floor(brightness * ramp.length), 1, ramp.length - 1);
        brush(x, y, 1, 1, ramp[index]);
      }
    }
  };
  const path = (brush, x0, y0, x1, y1, color, size = 1) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i += 1) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      brush(x, y, size, size, color);
    }
  };
  const paint = (brush, rows, colors, left, top) => {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (color) brush(left + letterIndex, top + rowIndex, 1, 1, color);
      });
    });
  };

  // Turns a drawing on the body grid into an item. Where it covers the person it gets its own dark edge.
  const onBody = (draw, handRow = 15) => (layer, x, y, side) => {
    const part = new PixelLayer(layer.width, layer.height);
    const left = side > 0 ? x - 12 : x;
    const top = y - handRow;
    const brush = gridBrush(part, left, top, side < 0);
    draw(brush);
    const own = part.context.getImageData(0, 0, part.width, part.height).data;
    const under = layer.context.getImageData(0, 0, layer.width, layer.height).data;
    const isFilled = (pixels, column, row) => {
      const inside = column >= 0 && row >= 0 && column < layer.width && row < layer.height;
      return inside && pixels[(row * layer.width + column) * 4 + 3] > 0;
    };
    for (let row = 0; row < layer.height; row += 1) {
      for (let column = 0; column < layer.width; column += 1) {
        const isEdge = !isFilled(own, column, row) && isFilled(under, column, row);
        if (!isEdge) continue;
        const besideX = isFilled(own, column - 1, row) || isFilled(own, column + 1, row);
        const besideY = isFilled(own, column, row - 1) || isFilled(own, column, row + 1);
        if (besideX || besideY) layer.dot(column, row, OUTLINE);
      }
    }
    layer.stamp(part);
  };
  const onChild = (draw) => onBody(draw, 13);

  // A small thing in the hand: 0,0 is the hand, x grows forward, y grows down.
  const inHand = (draw) => (layer, x, y, side) => {
    const left = side > 0 ? x : x - 12;
    const brush = gridBrush(layer, left, y, side < 0);
    draw(brush);
  };
  const smallBasket = (brush, top) => {
    brush(-1, top, 10, 5, P.wood[3]);
    brush(-1, top, 10, 1, P.wood[4]);
    brush(0, top + 5, 8, 1, P.wood[2]);
    [1, 5].forEach((x) => brush(x, top + 2, 2, 1, P.wood[2]));
  };
  const cheeks = (color) => (brush) => { brush(3, 7, 2, 1, color); brush(9, 7, 1, 1, color); };
  const moustache = (hair) => (brush) => {
    brush(4, 7, 6, 1, hair[3]);
    brush(3, 8, 2, 1, hair[2]);
    brush(9, 8, 2, 1, hair[2]);
  };

  // ---- small things for the hand
  ITEMS.villagePumpkin = inHand((brush) => {
    ball(brush, 3.5, 0, 5.5, 4, P.orange, 0.05);
    [1, 5].forEach((x) => brush(x, -2, 1, 5, P.orange[2]));
    brush(3, -6, 2, 2, P.green[2]);
    brush(5, -5, 2, 1, P.green[3]);
  });
  ITEMS.villageTurnip = inHand((brush) => {
    brush(0, -8, 2, 4, P.leaf[3]);
    brush(3, -9, 2, 6, P.leaf[2]);
    brush(6, -8, 2, 4, P.leaf[3]);
    brush(1, -5, 6, 2, P.leaf[2]);
    ball(brush, 4, 1, 4, 4, P.white, 0.1);
    ball(brush, 4, 1, 4, 4, P.purple, 0.08, -1);
    brush(3, 5, 2, 1, P.white[2]);
  });
  ITEMS.villageLamb = inHand((brush) => {
    brush(0, 3, 1, 3, P.black[2]);
    brush(5, 3, 1, 3, P.black[2]);
    ball(brush, 3, 0.5, 5, 3.6, P.white, 0.15);
    brush(5, -5, 4, 3, P.white[4]);
    brush(6, -4, 4, 4, P.plaster[2]);
    brush(6, -4, 3, 3, P.plaster[3]);
    brush(8, -3, 1, 1, OUTLINE);
    brush(4, -3, 2, 1, P.pink[3]);
  });
  ITEMS.villageBucket = inHand((brush) => {
    brush(0, -3, 7, 1, P.stone[3]);
    brush(-1, -2, 1, 4, P.stone[3]);
    brush(7, -2, 1, 4, P.stone[3]);
    brush(-1, 2, 9, 2, P.white[4]);
    brush(-1, 4, 9, 4, P.wood[2]);
    brush(-1, 4, 3, 4, P.wood[3]);
    brush(0, 8, 7, 1, P.wood[1]);
    brush(-1, 6, 9, 1, P.stone[4]);
  });
  ITEMS.villageGosling = inHand((brush) => {
    brush(1, 2, 1, 2, P.orange[2]);
    brush(4, 2, 1, 2, P.orange[2]);
    ball(brush, 3, 0, 4.4, 3, P.white, 0.15);
    brush(5, -7, 2, 7, P.white[4]);
    brush(5, -9, 3, 3, P.white[4]);
    brush(8, -8, 2, 1, P.orange[3]);
    brush(6, -8, 1, 1, OUTLINE);
  });
  ITEMS.villageApples = inHand((brush) => {
    [[0, -3], [4, -3], [2, -5]].forEach(([x, y]) => {
      brush(x, y, 4, 4, P.red[2]);
      brush(x, y, 3, 3, P.red[3]);
      brush(x + 1, y + 1, 1, 1, P.red[4]);
    });
    smallBasket(brush, 0);
  });
  ITEMS.villageGrapes = inHand((brush) => {
    brush(3, -5, 1, 2, P.wood[3]);
    brush(4, -5, 3, 2, P.leaf[3]);
    [[-1, -3], [2, -3], [5, -3], [1, 0], [4, 0], [2, 3]].forEach(([x, y]) => {
      brush(x, y, 3, 3, P.purple[2]);
      brush(x, y, 2, 2, P.purple[3]);
      brush(x, y, 1, 1, P.purple[4]);
    });
  });
  ITEMS.villageMushroom = inHand((brush) => {
    brush(2, -2, 3, 6, P.plaster[4]);
    brush(4, -2, 1, 6, P.plaster[2]);
    ball(brush, 3.5, -3, 5, 4, P.wood, 0.1, -2);
  });
  ITEMS.villageCrow = inHand((brush) => {
    brush(-3, 1, 3, 1, P.black[1]);
    ball(brush, 2.5, -1, 4, 3, P.black, 0.05);
    brush(4, -6, 4, 4, P.black[2]);
    brush(4, -6, 2, 2, P.black[3]);
    brush(8, -4, 2, 1, P.gold[2]);
    brush(6, -5, 1, 1, P.white[4]);
    brush(2, 2, 1, 1, P.gold[2]);
  });
  ITEMS.villageCane = inHand((brush) => {
    brush(3, -4, 1, 13, P.wood[4]);
    brush(0, -5, 4, 1, P.wood[4]);
    brush(0, -4, 1, 2, P.wood[3]);
    brush(0, 0, 4, 2, LIGHT[3]);
  });
  ITEMS.villageHorn = inHand((brush) => {
    brush(-1, 0, 3, 2, P.gold[2]);
    brush(2, -1, 2, 4, P.gold[2]);
    brush(4, -3, 2, 7, P.gold[3]);
    brush(6, -4, 2, 9, P.gold[4]);
    brush(7, -3, 1, 7, P.gold[1]);
  });
  ITEMS.villageBook = inHand((brush) => {
    brush(-1, -5, 8, 9, P.red[2]);
    brush(-1, -5, 2, 9, P.red[1]);
    brush(1, -5, 6, 1, P.red[3]);
    brush(0, 3, 7, 1, P.plaster[4]);
    brush(3, -2, 2, 2, P.gold[3]);
  });
  ITEMS.villageKite = inHand((brush) => {
    for (let row = 0; row < 11; row += 1) {
      const half = row < 5 ? row + 1 : Math.ceil((11 - row) * 0.8);
      const isTop = row < 5;
      brush(4 - half, -10 + row, half, 1, isTop ? P.red[3] : P.gold[3]);
      brush(4, -10 + row, half, 1, isTop ? P.gold[2] : P.red[2]);
    }
    brush(4, 1, 1, 2, P.plaster[4]);
    brush(3, 3, 3, 1, P.blue[3]);
  });
  ITEMS.villageHoop = inHand((brush) => {
    const rows = ['...LLL...', '.LL...WW.', '.L.....W.', 'L.......W', 'L.......W', 'L.......W', '.W.....W.', '.WW...WW.', '...WWW...'];
    paint(brush, rows, { L: P.wood[4], W: P.wood[3] }, -1, -4);
  });
  ITEMS.villageFrog = inHand((brush) => {
    const rows = ['...GG.GG', '...GE.GE', '..GGGGGG', '.GGGGGGG', 'GGGLDDDD', 'GgGLLLLL', 'gggGLLL.', 'GGg..GGg'];
    paint(brush, rows, { G: P.leaf[3], g: P.leaf[2], L: P.leaf[4], D: P.leaf[1], E: OUTLINE }, -1, -5);
  });
  ITEMS.villageHobbyhorse = inHand((brush) => {
    brush(1, -3, 1, 9, P.wood[4]);
    const rows = ['.NW.....', 'NWWWW...', 'NWWEWWW.', 'NWWWWWWw', 'NWWw.www', '.WWw....', '.RRR....'];
    paint(brush, rows, { N: P.gold[2], W: P.white[3], w: P.white[2], E: OUTLINE, R: P.red[3] }, 0, -9);
  });
  ITEMS.villageNest = inHand((brush) => {
    const rows = ['...BB...', '..BBBB..', '..BBEBY.', 'DBBBWW..', '.DBBWW..'];
    paint(brush, rows, { B: P.blue[3], D: P.blue[2], W: P.orange[3], E: OUTLINE, Y: P.gold[3] }, 0, -6);
    brush(-1, -1, 10, 2, P.wood[3]);
    brush(-1, -1, 5, 1, P.wood[4]);
    brush(0, 1, 8, 1, P.wood[2]);
    brush(6, -2, 2, 1, P.white[3]);
  });
  ITEMS.villageBaby = inHand((brush) => {
    ball(brush, 1, 0, 5, 3.5, P.orange, 0.12);
    brush(2, -4, 5, 5, P.white[3]);
    brush(3, -3, 4, 4, BROWN[3]);
    brush(4, -2, 1, 1, OUTLINE);
    brush(6, -2, 1, 1, OUTLINE);
  });
  ITEMS.villageCandle = inHand((brush) => {
    brush(-1, 0, 8, 2, P.gold[2]);
    brush(-1, 0, 4, 1, P.gold[3]);
    brush(2, -5, 3, 5, P.white[3]);
    brush(4, -5, 1, 5, P.white[1]);
    brush(2, -8, 3, 2, P.orange[3]);
    brush(3, -9, 1, 3, P.gold[4]);
  });
  ITEMS.villageLaundry = inHand((brush) => {
    brush(1, -5, 6, 3, P.blue[3]);
    brush(1, -5, 3, 1, P.blue[4]);
    brush(0, -2, 9, 2, P.white[3]);
    brush(6, -2, 3, 3, P.white[2]);
    smallBasket(brush, 0);
  });
  ITEMS.villageBouquet = inHand((brush) => {
    brush(1, -1, 2, 4, P.green[2]);
    brush(-1, -4, 7, 3, P.green[3]);
    [[-1, -6, P.red], [2, -8, P.gold], [5, -6, P.red]].forEach(([x, y, petals]) => {
      brush(x, y, 3, 3, petals[3]);
      brush(x + 1, y + 1, 1, 1, petals[4]);
    });
  });
  ITEMS.villageSpoon = inHand((brush) => {
    brush(1, -5, 1, 9, P.wood[4]);
    brush(0, -11, 4, 6, P.wood[4]);
    brush(-1, -10, 6, 4, P.wood[4]);
    brush(1, -10, 2, 4, P.wood[2]);
  });

  // ---- simple hats, no bigger than the ones in the game
  HATS.villageFelt = (brush) => {
    brush(-1, 2, 14, 1, P.wood[2]);
    brush(2, -2, 8, 4, P.wood[2]);
    brush(2, -2, 5, 2, P.wood[3]);
    brush(2, 1, 8, 1, P.green[2]);
  };
  HATS.villageBonnet = (brush) => {
    brush(1, -1, 10, 3, P.white[3]);
    brush(2, -2, 7, 1, P.white[4]);
    brush(0, 1, 2, 6, P.white[2]);
    brush(0, 2, 12, 1, P.white[2]);
  };
  HATS.villageVine = (brush) => {
    brush(0, 1, 12, 1, P.leaf[1]);
    [[-1, 0], [2, -2], [6, -2], [10, 0]].forEach(([x, y]) => {
      brush(x, y, 3, 3, P.leaf[2]);
      brush(x, y, 2, 2, P.leaf[3]);
    });
    brush(5, 0, 2, 2, P.purple[3]);
  };
  HATS.villageRagged = (brush) => {
    brush(-1, 2, 14, 1, P.warm[1]);
    brush(2, -1, 8, 3, P.warm[2]);
    brush(2, -3, 5, 2, P.warm[2]);
    brush(0, -4, 4, 2, P.warm[1]);
    brush(7, -1, 2, 2, P.red[3]);
  };
  HATS.villageNightcap = (brush) => {
    brush(1, 1, 10, 2, P.white[3]);
    brush(1, -2, 9, 3, P.blue[3]);
    brush(-1, -3, 6, 2, P.blue[3]);
    brush(-2, -2, 2, 5, P.blue[2]);
    brush(-2, 3, 2, 2, P.white[3]);
  };
  HATS.villageKerchief = (brush) => {
    brush(1, -1, 10, 4, P.gold[3]);
    brush(9, 0, 2, 3, P.gold[2]);
    brush(-1, 2, 2, 3, P.gold[2]);
  };
  HATS.villageDotted = (brush) => {
    HATS.scarf(brush, { scarf: 'purple' });
    [[3, 0], [7, 0], [1, 5]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[3]));
  };
  HATS.villagePaperCrown = (brush) => {
    brush(1, -1, 10, 3, P.gold[3]);
    [1, 5, 9].forEach((x) => brush(x, -3, 2, 2, P.gold[3]));
    brush(9, -1, 2, 3, P.gold[2]);
    brush(5, 0, 2, 1, P.red[2]);
  };
  HATS.villageWreath = (brush) => {
    brush(1, 0, 10, 2, P.leaf[2]);
    [[1, P.pink], [5, P.white], [9, P.pink]].forEach(([x, petals]) => brush(x, -1, 2, 2, petals[3]));
  };

  // ---- 1. farmers
  addCharacter(GROUP, { name: 'Odo Bigpumpkin',
    look: { build: 'round', hair: 'brown', top: 'blue', legs: 'wood', item: 'villagePumpkin', face: moustache(P.brown) },
    quest: { words: 'I grew it, I lifted it, and now I cannot put it down. Thirty gold, and you may hold it. Quick!',
      thanks: 'Ahh! I can feel my arms again!', sorry: 'Then please hold the door. Both doors.', change: { gold: -30 } } });
  addCharacter(GROUP, { name: 'Nell Turnipseed',
    look: { hair: 'orange', style: 'topBun', top: 'red', skirt: true, item: 'villageTurnip', face: cheeks(P.red[4]) },
    quest: { words: 'It took me, my husband, the dog and the cat to pull this out. Eight logs, and we roast and sell it?',
      thanks: 'Turnip soup, turnip pie, turnip cake!', sorry: 'Oh. The cat will be so upset.', change: { gold: 75, wood: -8 } } });
  addCharacter(GROUP, { name: 'Corin Woolley',
    look: { skin: 'tan', hair: 'black', beard: 'black', top: 'green', legs: 'warm', hat: 'villageFelt', item: 'villageLamb' },
    quest: { words: 'This lamb refuses to walk, Your Majesty. May we graze closer, on the castle hill?',
      thanks: 'She says baa. That means the milk is for you.', sorry: 'Then I carry her home again. My poor arms.', change: { bread: 5 } } });
  addCharacter(GROUP, { name: 'Dilly Creamer',
    look: { hair: 'gold', style: 'braids', top: 'blue', skirt: true, apron: true, hat: 'villageBonnet', item: 'villageBucket' },
    quest: { words: 'Two buckets a day, Your Majesty, and I spill only one! May I bring milk to the castle?',
      thanks: 'I will walk very, very slowly.', sorry: 'Then the kittens will have a lucky day.', change: { bread: 4 } } });
  addCharacter(GROUP, { name: 'Gwen Goosegirl',
    look: { build: 'child', hair: 'orange', style: 'long', top: 'green', skirt: true, item: 'villageGosling' },
    quest: { words: 'Sir Honk thinks he is a guard. Could he watch your gate, Your Majesty? His uniform is twenty gold.',
      thanks: 'Hear that, Sir Honk? Stand up straight!', sorry: 'Do not look at him now. He is hissing.', change: { gold: -20 } } });
  addCharacter(GROUP, { name: 'Abena Appleby',
    look: { skin: 'brown', hair: 'black', style: 'curly', top: 'gold', legs: 'green', item: 'villageApples' },
    quest: { words: 'The best apples hang over your wall, Your Majesty. My basket and I would like to visit.',
      thanks: 'One for you, one for me, one for the basket!', sorry: 'Then I will stand below and wait for wind.', change: { bread: 5 } } });
  const drawPurpleFeet = (brush, pose) => {
    const rows = TROUSER_ROWS[pose.legs].map((row, index) => {
      if (index === 0) return row;
      if (index < 2) return row.replaceAll('P', 'S').replaceAll('p', 's');
      return row.replace(/[PK]/g, 'V').replace(/[pk]/g, 'v');
    });
    const colors = { P: P.green[2], p: P.green[1], S: TAN[3], s: TAN[2], V: P.purple[3], v: P.purple[2] };
    paint(brush, rows, colors, 0, 18);
  };
  addCharacter(GROUP, { name: 'Basil Purplefoot',
    look: { skin: 'tan', hair: 'brown', top: 'white', legs: 'green', hat: 'villageVine', item: 'villageGrapes', front: drawPurpleFeet, face: moustache(P.brown) },
    quest: { words: 'I dance on grapes all day. May we have one dance on a real floor? The soap for my feet is cheap.',
      thanks: 'I promise to wash my feet first. Twice!', sorry: 'Back to the tub, then. Squish, squish.', change: { gold: -10 } } });
  addCharacter(GROUP, { name: 'Morwen Mossycap',
    look: { build: 'old', hair: 'grey', top: 'leaf', skirt: true, apron: true, apronColor: 'plaster', hat: 'scarf', scarf: 'roof', item: 'villageMushroom' },
    quest: { words: 'The best mushrooms and snails hide deep in your woods. A path is one hundred and fifty gold. May I?',
      thanks: 'I will save you the ones without snails.', sorry: 'Hmph. The snails liked you, too.', change: { gold: -150, bread: 5 } } });
  addCharacter(GROUP, { name: 'Wurzel Strawsleeve',
    look: { skin: 'tan', hair: 'gold', top: 'orange', legs: 'warm', hat: 'villageRagged', item: 'villageCrow', front: (brush) => { brush(3, 19, 2, 2, P.blue[3]); brush(4, 10, 5, 1, P.gold[3]); } },
    quest: { words: 'I stand here to scare the crows. Now they bring me lunch! A real scarecrow costs a sleeve of coins.',
      thanks: 'Did you hear, Kra? You are out of work!', sorry: 'Well. The lunches are rather good.', change: { gold: -40, bread: 20 } } });

  // ---- 2. elders
  // Special: a scarf that is much too long.
  const glasses = (brush) => {
    [4, 8].forEach((x) => {
      brush(x, 5, 3, 3, P.white[4]);
      brush(x + 1, 5, 1, 2, OUTLINE);
    });
    brush(7, 5, 1, 1, P.gold[1]);
    brush(2, 5, 2, 1, P.gold[1]);
  };
  const stripedBar = (brush, left, top, width, height, shift = 0) => {
    for (let x = 0; x < width; x += 1) {
      const cloth = Math.floor((x + shift) / 3) % 2 ? P.gold : P.red;
      brush(left + x, top, 1, height, cloth[2]);
      brush(left + x, top, 1, Math.ceil(height / 2), cloth[3]);
    }
  };
  ITEMS.villageScarf = onChild((brush) => {
    stripedBar(brush, -10, 16, 10, 3);
    stripedBar(brush, -4, 13, 6, 3, 1);
    stripedBar(brush, -1, 11, 14, 3, 2);
    stripedBar(brush, 0, 9, 12, 2);
  });
  addCharacter(GROUP, { name: 'Granny Purl',
    look: { special: true, build: 'child', hair: 'grey', style: 'topBun', top: 'purple', skirt: true, face: glasses, item: 'villageScarf' },
    quest: { words: 'I only wanted to knit a small scarf, dear. May I have a little wool money, just to finish it?',
      thanks: 'Lovely! It will reach the river by spring.', sorry: 'Then you get no socks for your birthday.', change: { gold: -20 } } });
  const longBeard = (brush, pose) => {
    brush(2, 8, 8, 3, P.white[3]);
    brush(2, 11, 8, 4, P.white[3]);
    brush(3, 15, 6, 2, P.white[2]);
    brush(8, 9, 2, 6, P.white[2]);
    brush(4, 17, 4, 1, P.white[2]);
    brush(5, 8, 2, pose.mouthOpen ? 2 : 1, LIGHT[1]);
    brush(4, 4, 2, 1, P.white[3]);
    brush(8, 4, 2, 1, P.white[3]);
  };
  addCharacter(GROUP, { name: 'Grandpa Whiskerby',
    look: { build: 'old', hair: 'white', style: 'bald', top: 'blue', legs: 'black', face: longBeard, item: 'villageCane' },
    quest: { words: 'I lost my comb in this beard, forty years ago. Would somebody go in and look, for a small tip?',
      thanks: 'Bring a lamp, lad. And a sandwich.', sorry: 'No hurry. I think I also have a spoon in there.', change: { gold: -10 } } });
  const whiskers = (brush) => { brush(1, 5, 2, 4, P.white[3]); brush(9, 7, 2, 2, P.white[2]); brush(4, 4, 2, 1, P.white[3]); brush(8, 4, 2, 1, P.white[3]); };
  addCharacter(GROUP, { name: 'Old Eustace',
    look: { build: 'old', hair: 'white', style: 'bald', top: 'red', legs: 'stone', face: whiskers, item: 'villageHorn' },
    quest: { words: 'WHAT? No, I did not shout! A LOUDER church bell costs hardly anything. Could we have it, Your Majesty?',
      thanks: 'PRANKS? At your age? Well, thank you!', sorry: 'SNOW? In this weather? Dear me.', change: { gold: -20 } } });
  addCharacter(GROUP, { name: 'Mother Taleweaver',
    look: { build: 'round', hair: 'grey', style: 'bun', top: 'teal', skirt: true, apron: true, apronColor: 'gold', item: 'villageBook' },
    quest: { words: 'Once upon a time a king gave an old lady a warm room and a little firewood, for telling tales...',
      thanks: '...and he lived happily ever after!', sorry: '...and then his soup was always cold. The end.', change: { wood: -5, people: 2 } } });

  // ---- 3. children
  addCharacter(GROUP, { name: 'Finn Highwind',
    look: { build: 'child', hair: 'gold', style: 'spiky', top: 'teal', legs: 'brown', item: 'villageKite' },
    quest: { words: 'Your tower is the windiest place in the world! May I fly my kite from up there? String is ten gold.',
      thanks: 'Wheee! I will wave to you!', sorry: 'I will just run very fast, then.', change: { gold: -10 } } });
  addCharacter(GROUP, { name: 'Zuri Hoopla',
    look: { build: 'child', skin: 'dark', hair: 'black', style: 'braids', top: 'pink', skirt: true, item: 'villageHoop', face: (brush) => brush(1, 2, 10, 1, P.gold[3]) },
    quest: { words: 'My hoop rolls everywhere but our bumpy street. Could you make it flat, Your Majesty, for fifteen gold?',
      thanks: 'I will race you! You may start first.', sorry: 'Bump, bump, bump. All the way home.', change: { gold: -15 } } });
  // Special: the twins, who always stand close together.
  const TWIN_FRECKLES = [3, 9];
  const drawTwin = (brush, pose) => {
    const left = -11;
    const legs = pickRows(TROUSER_ROWS[pose.legs], [0, -3, -2, -1]);
    const torso = pickRows(TORSO_ROWS, [0, 1, 3, 5, 6]);
    const head = [...HEAD_ROWS];
    if (pose.eyesClosed) head[5] = head[5].replaceAll('E', 'S');
    if (pose.smiling) Object.assign(head, SMILE_ROWS);
    const hair = P.orange;
    const colors = { H: hair[3], h: hair[2], S: LIGHT[3], s: LIGHT[2], m: LIGHT[1], E: OUTLINE, C: P.green[2], c: P.green[1], L: P.green[3],
      B: P.brown[1], b: P.brown[0], P: P.wood[2], p: P.wood[1], K: P.brown[1], k: P.brown[0] };
    paint(brush, legs, colors, left, 15);
    paint(brush, torso, colors, left, 10);
    paint(brush, head, colors, left, 0);
    TWIN_FRECKLES.forEach((x) => brush(left + x, 7, 1, 1, P.orange[2]));
  };
  HATS.villagePigtails = (brush) => {
    [-1, 11].forEach((x) => brush(x, 2, 2, 4, P.orange[3]));
    [0, 11].forEach((x) => brush(x, 2, 1, 1, P.green[3]));
  };
  addCharacter(GROUP, { name: 'Tib and Tab',
    look: { special: true, build: 'child', hair: 'orange', top: 'green', skirt: true, hat: 'villagePigtails', back: drawTwin, face: (brush) => TWIN_FRECKLES.forEach((x) => brush(x, 7, 1, 1, P.orange[2])) },
    quest: { words: 'I am Tib. No, I am Tib! Could you decide which of us is Tib? Two name badges are ten gold.',
      thanks: 'Hooray! Now we both know. Right, Tib?', sorry: 'Then tomorrow we will both be Tab.', change: { gold: -10 } } });
  // Special: a cooking pot for a helmet.
  HATS.villagePot = (brush) => {
    const copper = P.roof;
    brush(-7, -1, 8, 2, P.stone[2]);
    brush(-7, -1, 8, 1, P.stone[3]);
    brush(1, -5, 10, 1, copper[3]);
    brush(0, -4, 12, 7, copper[2]);
    brush(0, -4, 4, 7, copper[3]);
    brush(1, -3, 2, 5, copper[4]);
    brush(9, -4, 3, 7, copper[1]);
    brush(-1, 3, 14, 1, copper[3]);
  };
  addCharacter(GROUP, { name: 'Sir Pip of the Pot',
    look: { special: true, build: 'child', hair: 'brown', top: 'orange', legs: 'blue', hat: 'villagePot' },
    quest: { words: 'I am a very brave knight! Mother needs the pot back at noon. May I guard you, for three loaves?',
      thanks: 'Nobody shall pass! Except for lunch.', sorry: 'I will be bigger on Thursday. Ask me then.', change: { bread: -3 } } });
  addCharacter(GROUP, { name: 'Toby Tadpole',
    look: { build: 'child', skin: 'tan', hair: 'brown', top: 'blue', legs: 'dirt', item: 'villageFrog' },
    quest: { words: 'This is Morton. He says "ribbit", which means he would like a pond. Digging one is fifteen gold.',
      thanks: 'Ribbit! (Morton is very moved.)', sorry: 'Ribbit. (Morton needs a moment alone.)', change: { gold: -15 } } });
  addCharacter(GROUP, { name: 'Lina Gallop',
    look: { build: 'child', skin: 'brown', hair: 'brown', style: 'ponytail', top: 'purple', legs: 'black', item: 'villageHobbyhorse' },
    quest: { words: 'Thunder is the fastest horse here, and he is still wood! Is your stable free? Real hay is ten gold.',
      thanks: 'Giddy up, Thunder! Mind the carpet!', sorry: 'He says he will sleep in my bed again.', change: { gold: -10 } } });
  addCharacter(GROUP, { name: 'Rowan Nesthead',
    look: { build: 'child', hair: 'brown', style: 'curly', top: 'gold', legs: 'green', item: 'villageNest' },
    quest: { words: 'I stood still and a bird moved in. May I sit in your park till they hatch? Seeds cost next to nothing.',
      thanks: 'Shh! Thank you. We are whispering now.', sorry: 'Then I will walk home... very... carefully.', change: { gold: -10 } } });
  addCharacter(GROUP, { name: 'Queen Mimi the Small',
    look: { build: 'child', skin: 'tan', hair: 'black', style: 'long', top: 'red', skirt: true, hat: 'villagePaperCrown' },
    quest: { words: 'I am queen of our back garden. May I try your throne? I need three loaves, to put under my feet.',
      thanks: 'Bring me a pancake! Oh, this is good.', sorry: 'My kingdom will hear about this. Both hens.', change: { bread: -3 } } });

  // ---- 4. families and neighbours
  addCharacter(GROUP, { name: 'Sefa Lullaby',
    look: { skin: 'dark', hair: 'black', style: 'bun', top: 'teal', skirt: true, item: 'villageBaby', face: (brush) => brush(1, 2, 10, 1, P.gold[3]) },
    quest: { words: 'Shh, he has just fallen asleep! May I ask, very quietly, for four logs? They will be a cradle.',
      thanks: 'Thank you. (She says it without a sound.)', sorry: 'Oh no. Now he is awake. Sing something!', change: { wood: -4 } } });
  // Special: the toddler on the shoulders.
  const TODDLER_HEAD = ['..HHHHHH..', '.HHHHHHHH.', '.HSSSSSSH.', 'HSSSESSES.', 'HSSSESSES.', '.SSSSSSSS.', '..SSmmSS..'];
  ITEMS.villageToddler = onBody((brush) => {
    const colors = { H: P.gold[3], S: LIGHT[3], E: OUTLINE, m: LIGHT[1] };
    brush(2, -5, 8, 5, P.red[2]);
    brush(2, -5, 3, 5, P.red[3]);
    paint(brush, TODDLER_HEAD, colors, 1, -12);
    [1, 9].forEach((x) => brush(x, -1, 2, 2, LIGHT[3]));
    [-1, 11].forEach((x) => {
      brush(x, 3, 2, 6, P.red[2]);
      brush(x, 9, 2, 2, LIGHT[3]);
    });
  });
  addCharacter(GROUP, { name: 'Bram and Little Bee',
    look: { special: true, skin: 'tan', hair: 'brown', beard: 'brown', top: 'plaster', legs: 'roof', item: 'villageToddler' },
    quest: { words: 'She will not come down, Your Majesty. It is day three. May we have five logs for a swing?',
      thanks: 'Hear that, Bee? Bee? She says "again!"', sorry: 'Day four, then. Hold on to my ears, Bee.', change: { wood: -5 } } });
  const sleepyFace = (brush) => {
    brush(4, 5, 6, 2, LIGHT[3]);
    brush(4, 6, 2, 1, OUTLINE);
    brush(8, 6, 2, 1, OUTLINE);
  };
  addCharacter(GROUP, { name: 'Norbert Nodd',
    look: { hair: 'brown', top: 'white', skirt: true, hat: 'villageNightcap', face: sleepyFace, item: 'villageCandle' },
    quest: { words: 'The rooster crows at four. Four! A nightcap for him is a few... zzz... coins. Oh! Good morning.',
      thanks: 'Good night, Your Majesty. Zzz...', sorry: 'Then may I lie down here? Just a minute.', change: { gold: -15 } } });
  addCharacter(GROUP, { name: 'Bertha Sudds',
    look: { build: 'round', hair: 'brown', top: 'purple', skirt: true, apron: true, hat: 'villageKerchief', item: 'villageLaundry', face: cheeks(P.red[4]) },
    quest: { words: 'The whole village has only clean socks to wear! May I hang these on your walls? I pay by the sock.',
      thanks: 'The prettiest flags you ever had!', sorry: 'Then I must ask for good weather elsewhere.', change: { gold: 15 } } });
  addCharacter(GROUP, { name: 'Prudence Tattle',
    look: { hair: 'brown', top: 'gold', skirt: true, hat: 'villageDotted' },
    quest: { words: 'Psst! I never gossip, but I know who ate the mayor\'s pie. May I have a small bench by the well?',
      thanks: 'You did not hear it from me. It was the mayor!', sorry: 'Well! Everybody will hear about this.', change: { wood: -4 } } });
  addCharacter(GROUP, { name: 'Rosalind Merryweather',
    look: { skin: 'tan', hair: 'black', style: 'long', top: 'white', skirt: true, hat: 'villageWreath', item: 'villageBouquet' },
    quest: { words: 'I marry the miller\'s son today! Would you bring fifteen loaves and dance with my grandma?',
      thanks: 'She has waited for this since Tuesday!', sorry: 'Then she will dance with the goat again.', change: { bread: -15, people: 4 } } });
  addCharacter(GROUP, { name: 'Gilbert Spoonwell',
    look: { build: 'round', skin: 'tan', hair: 'black', style: 'bald', top: 'leaf', legs: 'red', apron: true, face: moustache(P.black), item: 'villageSpoon' },
    quest: { words: 'I followed a smell, Your Majesty. Is it soup? I only want a spoonful. I brought my own spoon.',
      thanks: 'Only one bowl! Then only one more.', sorry: 'I will just stand here and smell it.', change: { bread: -3 } } });
}
