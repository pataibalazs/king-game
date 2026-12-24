// The royal court: ten people who ask for work at the castle (SPECIALS.job). Up to four serve at once, standing in the
// hall without covering anybody, reacting to the king's answers, drawing daily wages and telling their small stories.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MAX_COURT = 4;
  const STAFF_SCALE = 11; // crisp integer scale (~15% smaller than visitors, like the king is 15% larger)
  const STORY_DAYS = [4, 10]; // days served before step 1 and step 2 of a staff member's story

  // Four spots clear of king, guard, hen, queue, bubbles and all keepsakes. A phone shows the first three (x = 24..148).
  const COURT_SPOTS = [
    { x: 31, y: 88, flipped: false }, // left throne step
    { x: 64, y: 88, flipped: false }, // right throne step
    { x: 88, y: 80, flipped: false }, // between the throne and whoever speaks
    { x: 17, y: 79, flipped: false }, // under the left window, behind the guard
  ];

  // ---- pixel-art craft helpers (matching src/guests/townsfolk.js and src/guests/feasts.js)
  const INK = {
    o: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    a: P.orange[3], A: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    l: P.leaf[3], L: P.leaf[4], k: P.leaf[2], K: P.leaf[1],
    e: P.green[3], E: P.green[2], j: P.green[1],
    p: P.pink[3], P: P.pink[2], i: P.pink[4],
    t: P.wood[3], T: P.wood[4], u: P.wood[2], U: P.wood[1],
    f: P.plaster[3], F: P.plaster[4], d: P.plaster[2], D: P.plaster[1],
    s: P.stone[3], S: P.stone[4], m: P.stone[2], M: P.stone[1],
    n: P.black[2], N: P.black[1], z: P.purple[2], Z: P.purple[3], x: P.purple[1],
    h: P.teal[3], H: P.teal[2],
  };

  const rowsAt = (brush, left, top, rows, extra) => brushRows(brush, rows, extra ? { ...INK, ...extra } : INK, left, top);

  const stampEdged = (layer, part) => {
    const { width, height } = layer;
    const pixelsOf = ({ context }) => context.getImageData(0, 0, width, height).data;
    const own = pixelsOf(part);
    const under = pixelsOf(layer);
    const isFilled = (pixels, x, y) => x >= 0 && y >= 0 && x < width && y < height && pixels[(y * width + x) * 4 + 3] > 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (isFilled(own, x, y) || !isFilled(under, x, y)) continue;
        if (isFilled(own, x - 1, y) || isFilled(own, x + 1, y) || isFilled(own, x, y - 1) || isFilled(own, x, y + 1)) layer.dot(x, y, OUTLINE);
      }
    }
    layer.stamp(part);
  };

  const edgedItem = (hand, ...draws) => (layer, x, y, side) => {
    draws.forEach((draw) => {
      const part = new PixelLayer(layer.width, layer.height);
      draw(itemBrush(part, x, y, side, hand));
      stampEdged(layer, part);
    });
  };

  const mapLayer = (rows, extra) => {
    const width = Math.max(...rows.map((r) => r.length));
    const layer = new PixelLayer(width + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, extra ? { ...INK, ...extra } : INK, 1, 1));
    return layer;
  };

  // ---- custom hats and items for all 10 court staff
  Object.assign(HATS, {
    staffCookHat(brush) {
      rowsAt(brush, 0, -5, [
        '..WWW..WWW..', '.WWWWWWWWWW.', 'WWWWwWWwWWww', 'WWWWwWWwWWww', '.WWwwwwwwwW.', '..RRRRRRRR..', '..WwwwwwwW..',
      ]);
    },
    staffJesterHat(brush) {
      rowsAt(brush, -3, -5, [
        'Y..rr......rr..Y', 'g.rrRr....rRrr.g', '..rRRrr..rrRRr..', '...rRRrrrrRRr...', '...rRRzzzzRRr...', '...yrrzzzzrry...',
      ]);
    },
    staffSpyHood(brush) {
      rowsAt(brush, -1, -2, [
        '...zzzzzz...', '..zZZZZZZz..', '.zZZzzzzzzx.', 'zZZzxxxxxx..', 'zZz........x', 'zZz........x', 'zz..........',
      ]);
    },
    staffTreasurerHat(brush) {
      rowsAt(brush, 0, -3, [
        '..eeeeeee...', '.eEEEEEEEe..', '.eEEeeeeEE..', 'yyyyyyyyyyyyy', '.GGeeeeeeEEE.',
      ]);
    },
    staffGardenerHat(brush) {
      rowsAt(brush, -2, -5, [
        '.......r........', '......lLl.......', '.......l........', '....yyyyyyyy....', '...yYYYYyyyyg...', 'yyyyYYYYyyyygggg', '.gggggggggggggg.',
      ]);
    },
    staffDoctorMirror(brush) {
      rowsAt(brush, 1, -2, [
        '....sSSs....', '...sSWWSs...', 'nnnsSWWSsnnn', '....sSSs....',
      ]);
    },
    staffHeraldCap(brush) {
      rowsAt(brush, -1, -6, [
        '........WWw..', '.......WWWWw.', '......WWww...', '.rrrrrrrrrr..', 'rRRRRRRRRRRr.', 'rRRrrrrrrRRr.', 'yyyyyyyyyyyy.',
      ]);
    },
    staffApprenticeHat(brush) {
      rowsAt(brush, -3, -6, [
        '.....bb.........', '....bBBb........', '...bBBYBb.......', '....bBBBBb......', '....bBbbBBb.....', '...bBBbYbbBb....', '.bbBBBBBBBBbb...', 'bBByyyyyyyyBBb..',
      ]);
    },
    staffNightcap(brush) {
      rowsAt(brush, -5, -4, [
        '......bbbbbb.....', '....bbWWbbWWbb...', '...bWWbbWWbbWWb..', '..bWbbWWbbWWbb...', '.WWb.............', 'WWw..............', '.w...............',
      ]);
    },
    staffTrainerCap(brush) {
      rowsAt(brush, 0, -5, [
        '........WW..', '.......WWw..', '......WWw...', '..eeeeeee...', '.eEEEEEEEe..', 'eEEEeeeeEEe.', '.jjjjjjjjjj.',
      ]);
    },
  });

  Object.assign(ITEMS, {
    staffCookPot: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 7, [
        '..W...W..', '...W.W...', '.tT..yY..', '..tTyyyY.', 'aAAAAAAAA', 'aAaaAAAaa', 'aAaaAAAaa', '.aaaaaaa.', '..AAAAA..',
      ]);
    }),
    staffBauble: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 5, [
        'r..rr..r', '.rYFFYr.', '..FoFo..', '..FFFF..', '..yyyy..', '...tu...', '...tu...', '...tu...', '...tu...', '...tu...',
      ]);
    }),
    staffPeriscope: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 6, [
        '..yyycc', '..yYYcW', '..yyycc', '..yYg..', '..yYg..', '..yYg..', '..yYg..', 'yyyYg..', 'ggggg..',
      ]);
    }),
    staffAbacus: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 12, 9, [
        'TTTTTTTT', 't.rr.yyu', 't.yy.rru', 't.rr.bbu', 't.bb.yyu', 't.yy.rru', 'uuuuuuuu',
      ]);
    }),
    staffWaterCan: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 9, [
        '..aaaa....', '.a....a..s', '.aAAAAa.sS', 'aaAAaaasS.', '.aAAAAaa..', '.aAAAAa...', '..aaaa....',
      ]);
    }),
    staffDoctorSpoon: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 6, [
        '..tTTt..', '.tTTTTt.', '.tTeeeTt', '..tTTt..', '...tu...', '...tu...', '...tu...', '...tu...', '...tu...',
      ]);
    }),
    staffTrumpet: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 9, [
        '........Y', '.......YY', 'yyyyyyYYY', 'gggggggyY', '...rrrr.g', '...ryyr..', '...rrrr..', '....rr...',
      ]);
    }),
    staffWand: edgedItem(GUEST_CHILD_HAND, (brush) => {
      rowsAt(brush, 11, 4, [
        '....Y..', '...YYi.', '..Y.i..', '...t...', '..tu...', '.tu....', 'tu.....', 'u......',
      ]);
    }),
    staffPillow: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 10, 9, [
        'y.ppppbb.y', '.pPPppBBb.', '.pPPppBBb.', '.yYYyyLLl.', '.yYYyyLLl.', 'y.yyyyll.y',
      ]);
    }),
    staffBaton: edgedItem(GUEST_HAND, (brush) => {
      rowsAt(brush, 11, 7, [
        '..yY..', '.yYYg.', '..yg..', '..tu..', '..tu..', '..tu..', '..tu..', '..tu..', '..uu..',
      ]);
    }),
  });

  // ---- the 10 court staff definitions
  const STAFF_LIST = [
    {
      id: 'cook', name: 'Nora the Royal Cook', role: 'Royal Cook',
      voice: 'henny', tone: 5.3, mark: 'egg', rank: 'court',
      wage: { bread: 1 }, wageText: '1 bread a day',
      abilityText: 'Kitchen baking brings +40% more bread.',
      grumble: 'Nora grumbles: No taste loaf, no secret recipe today!',
      look: {
        id: 'staff-cook', build: 'round', skin: 'tan', hair: 'brown', style: 'bun', top: 'white', skirt: true, hat: 'staffCookHat', item: 'staffCookPot',
        front(brush) {
          brush(3, 10, 6, 2, P.red[3]);
          brush(5, 11, 2, 2, P.red[2]);
          [[3, 13], [8, 13], [3, 15], [8, 15]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[3]));
          brush(2, 17, 8, 1, P.red[2]);
        },
      },
      hire: {
        words: 'Your Majesty, my soup makes ovens sing! May I serve as your Royal Cook for one loaf a day?',
        thanks: 'Put the kettle on! Your kitchen will bake way more now!',
        sorry: 'My ladle will wait by the gate, Your Majesty.',
        change: { bread: 4 },
      },
      stories: [
        {
          words: 'Your Majesty, may I bake a giant crown-shaped soup loaf to cheer up the whole market?',
          thanks: 'Golden crust and warm broth! Everybody is beaming.',
          sorry: 'Fair enough. Ordinary round loaves it is.',
          change: { wood: -2, bread: 10, people: 2 },
          news: 'Nora baked a crown-shaped loaf big enough for twelve tables.',
        },
        {
          words: 'I found the lost royal spice drawer behind the oven! May I host a grand soup tasting?',
          thanks: 'Cinnamon and thyme! Even the guard asked for thirds.',
          sorry: 'Then the secret nutmeg sleeps another year.',
          change: { bread: -4, gold: 8, people: 6 },
          news: 'Nora hosted a royal soup tasting. Nobody went home hungry.',
        },
      ],
    },
    {
      id: 'jester', name: 'Bibo the Court Jester', role: 'Court Jester',
      voice: 'robin', tone: 4.7, mark: 'lute', rank: 'court',
      wage: { gold: 1 }, wageText: '1 gold a day',
      abilityText: 'Once a day, a refused guest laughs and leaves a small gift.',
      grumble: 'Bibo sighs: My bells refuse to jingle without a shiny coin!',
      look: {
        id: 'staff-jester', skin: 'light', hair: 'gold', top: 'red', legs: 'purple', hat: 'staffJesterHat', item: 'staffBauble',
        front(brush) {
          brush(6, 10, 4, 8, P.purple[2]);
          brush(7, 10, 2, 8, P.purple[3]);
          rowsAt(brush, 1, 10, ['y.y.y.y.y.', '.y.y.y.y..']);
          brush(2, 16, 8, 1, P.gold[3]);
        },
      },
      hire: {
        words: 'Your Majesty, even a No is funnier with bells! Hire me as Court Jester for one gold a day?',
        thanks: 'Jingle-jangle! Watch me turn frowns into coins!',
        sorry: 'Aw, not even one small cartwheel? Next time!',
        change: { people: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, my left bell fell into the soup! May I buy a louder brass bell?',
          thanks: 'DING! Now they hear my jokes from the harbour!',
          sorry: 'Then I shall jingle on one side only.',
          change: { gold: -3, people: 5 },
          news: 'Bibo got a new brass bell. Half the town giggled.',
        },
        {
          words: 'I sewed a tiny puppet play about your royal crown! May I put on a show in the hall?',
          thanks: 'Encore! The puppet king nodded three times!',
          sorry: 'The little velvet puppets will wait in my pocket.',
          change: { gold: -2, people: 8 },
          news: 'Bibo staged a puppet show. Even the cat watched.',
        },
      ],
    },
    {
      id: 'spy', name: 'Sora the Royal Spy', role: 'Royal Spy',
      voice: 'stranger', tone: -4.6, mark: 'hush', rank: 'court',
      wage: { gold: 2 }, wageText: '2 gold a day',
      abilityText: 'Shows icons in the bubble of what each wish will change.',
      grumble: 'Sora whispers: No coin in the shadows, no secrets today.',
      look: {
        id: 'staff-spy', skin: 'dark', hair: 'black', top: 'purple', legs: 'black', hat: 'staffSpyHood', item: 'staffPeriscope',
        back(brush) {
          rowsAt(brush, -3, 10, ['..zz', '.zZz', 'zZZz', 'zZzx', 'zzxx', 'zxxx', 'xxxx', '.xxx', '..xx']);
        },
        front(brush) {
          brush(2, 11, 2, 6, P.black[1]);
          brush(4, 13, 2, 2, P.black[1]);
          brush(6, 15, 2, 2, P.black[1]);
          brush(5, 13, 2, 2, P.gold[3]);
        },
      },
      hire: {
        words: 'Your Majesty, I spot what guests hide in their pockets! Hire me as Spy for two gold a day?',
        thanks: 'Say no more. Watch the speech bubble closely.',
        sorry: 'I was never here. Look, a shiny curtain!',
        change: { gold: -1 },
      },
      stories: [
        {
          words: 'Psst, Your Majesty! A smuggler dropped a gold purse on the roof. May I borrow a ladder?',
          thanks: 'Up and down in ten seconds. The treasury is heavier!',
          sorry: 'Then the chimney sweeps will have a lucky day.',
          change: { wood: -2, gold: 10 },
          news: 'A forgotten gold purse quietly found its way to the vault.',
        },
        {
          words: 'I found a dusty secret passage behind the pantry shelf! Shall I oil the hinges?',
          thanks: 'Silent as a moth, and stacked with old planks and flour!',
          sorry: 'Then the spiders may keep their hallway.',
          change: { gold: -2, bread: 6, wood: 4 },
          news: 'Sora unlocked a dusty shortcut packed with old supplies.',
        },
      ],
    },
    {
      id: 'treasurer', name: 'Orson the Treasurer', role: 'Royal Treasurer',
      voice: 'ambrose', tone: -4.2, mark: 'coin1', rank: 'court',
      wage: { gold: 2 }, wageText: '2 gold a day',
      abilityText: 'Earns 1 gold per 25 saved at dusk, up to 5 gold.',
      grumble: 'Orson taps his ledger: My abacus stays shut without my two coins!',
      look: {
        id: 'staff-treasurer', build: 'old', skin: 'light', hair: 'grey', beard: 'grey', top: 'green', legs: 'black', hat: 'staffTreasurerHat', item: 'staffAbacus',
        face(brush) {
          brush(4, 4, 3, 1, P.gold[3]);
          brush(8, 4, 3, 1, P.gold[3]);
          brush(4, 7, 3, 1, P.gold[3]);
          brush(8, 7, 3, 1, P.gold[3]);
          brush(7, 5, 1, 1, P.gold[2]);
        },
        front(brush) {
          brush(3, 11, 6, 7, P.green[1]);
          brush(4, 11, 4, 6, P.green[2]);
          brush(4, 14, 4, 1, P.gold[3]);
          brush(5, 15, 2, 1, P.gold[4]);
        },
      },
      hire: {
        words: 'Your Majesty, idle coins should make little coins! Hire me as Treasurer for two gold a day?',
        thanks: 'Every twenty-five gold shall earn one more each evening!',
        sorry: 'My abacus weeps quietly, Your Majesty.',
        change: { gold: 3 },
      },
      stories: [
        {
          words: 'Your Majesty, neat wooden coin trays will stop stray coins rolling off. May we build some?',
          thanks: 'Sorted by shine! Nine loose gold coins were under the rug.',
          sorry: 'Then the loose coins can keep rolling under the steps.',
          change: { wood: -3, gold: 9 },
          news: 'Orson built wooden coin trays and found nine stray coins.',
        },
        {
          words: 'I discovered an old royal tax jar under the floorboards! Shall we add it to the vault?',
          thanks: 'Twelve antique pieces, polished and counted twice!',
          sorry: 'Saving it for historians? Very patient, Your Majesty.',
          change: { gold: 12, people: 2 },
          news: 'Orson uncovered a forgotten jar of shiny royal coins.',
        },
      ],
    },
    {
      id: 'gardener', name: 'Caleb the Gardener', role: 'Royal Gardener',
      voice: 'woody', tone: 4.0, mark: 'squirrel', rank: 'court',
      wage: { bread: 1 }, wageText: '1 bread a day',
      abilityText: 'Waters the castle garden daily and adds +1 wood from forest rounds.',
      grumble: 'Caleb yawns: Even a gardener needs a crust before watering!',
      look: {
        id: 'staff-gardener', skin: 'tan', hair: 'brown', top: 'leaf', legs: 'brown', hat: 'staffGardenerHat', item: 'staffWaterCan',
        back(brush) {
          rowsAt(brush, -4, 3, ['t.t.t', 'tTTTt', '..tu.', '..tu.', '..tu.', '..tu.', '..tu.', '..tu.']);
        },
        front(brush) {
          brush(2, 10, 2, 7, P.wood[2]);
          brush(8, 10, 2, 7, P.wood[2]);
          brush(2, 14, 8, 4, P.wood[2]);
          brush(3, 15, 3, 2, P.plaster[4]);
          brush(7, 15, 2, 2, P.gold[3]);
        },
      },
      hire: {
        words: 'Your Majesty, my watering can never misses a sprout! Hire me as Gardener for one bread?',
        thanks: 'Every bed watered by dawn, and neat twigs bundled too!',
        sorry: 'I will go chat with the cabbages outside the gate.',
        change: { wood: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, may I plant sweet mint along the castle wall so the hall smells fresh?',
          thanks: 'Mint tea for everyone! Even the mice smell lovely.',
          sorry: 'Plain stone walls it is, Your Majesty.',
          change: { gold: -2, bread: 5, people: 3 },
          news: 'Fresh mint now grows all along the castle wall.',
        },
        {
          words: 'I grew a pumpkin as wide as a cart wheel! May we carve it into soup for the whole town?',
          thanks: 'Sixty bowls of pumpkin soup, and the shell is a tiny boat!',
          sorry: 'Then I will enter it in the village heavy-melon show.',
          change: { bread: 8, people: 4 },
          news: 'Caleb fed the whole street from one enormous pumpkin.',
        },
      ],
    },
    {
      id: 'doctor', name: 'Doctor Selma', role: 'Court Doctor',
      voice: 'tilda', tone: 4.5, mark: 'sneeze', rank: 'court',
      wage: { gold: 2 }, wageText: '2 gold a day',
      abilityText: 'Counts sneezes, softens people losses by 1, and adds +1 people at dusk.',
      grumble: 'Doctor Selma frowns: No fee today, so my spoon stays in my bag!',
      look: {
        id: 'staff-doctor', skin: 'light', hair: 'black', style: 'topBun', top: 'white', skirt: true, hat: 'staffDoctorMirror', item: 'staffDoctorSpoon',
        back(brush) {
          rowsAt(brush, -4, 13, ['tttt', 'tTTu', 'trru', 'uuuu']);
        },
        front(brush) {
          brush(4, 10, 4, 8, P.teal[3]);
          brush(5, 11, 2, 1, P.red[3]);
          brush(5, 13, 2, 3, P.red[3]);
          brush(4, 14, 4, 1, P.red[3]);
        },
      },
      hire: {
        words: 'Your Majesty, I count every sneeze and keep people well! Hire me as Doctor for two gold?',
        thanks: 'Splendid! Open wide and say ahh, Your Majesty.',
        sorry: 'Keep your royal feet warm until we meet again!',
        change: { people: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, the castle guard has a squeaky cough! May I brew him honey tea?',
          thanks: 'One mug of honey tea, and his halberd stopped rattling!',
          sorry: 'I will tell him to wear two wool scarves instead.',
          change: { bread: -3, gold: -2, people: 6 },
          news: 'Doctor Selma cured the guard with warm honey tea.',
        },
        {
          words: 'I made a sweet berry tonic that people actually ask for twice! May I bottle it for town?',
          thanks: 'Healthy cheeks all round, and six gold from the market!',
          sorry: 'More berry tonic for the royal medicine chest, then.',
          change: { bread: -2, gold: 6, people: 5 },
          news: 'Doctor Selma sold out of sweet berry tonic by noon.',
        },
      ],
    },
    {
      id: 'herald', name: 'Dorian the Herald', role: 'Royal Herald',
      voice: 'gus', tone: 6.1, mark: 'fanfare', rank: 'court',
      wage: { gold: 2 }, wageText: '2 gold a day',
      abilityText: 'Announces at evening who comes tomorrow, and nobles bring +1 gold.',
      grumble: 'Dorian clears his throat: My trumpet is silent without two gold!',
      look: {
        id: 'staff-herald', skin: 'brown', hair: 'black', style: 'curly', top: 'red', legs: 'gold', hat: 'staffHeraldCap', item: 'staffTrumpet',
        front(brush) {
          brush(2, 10, 4, 4, P.gold[3]);
          brush(6, 14, 4, 4, P.gold[3]);
          brush(3, 11, 2, 2, P.red[3]);
          brush(7, 15, 2, 2, P.red[3]);
          brush(2, 16, 8, 1, P.brown[1]);
        },
      },
      hire: {
        words: 'Your Majesty, I know who walks up the hill before dawn! Hire me as Herald for two gold?',
        thanks: 'TA-DA! Listen every evening for tomorrow\'s guest list!',
        sorry: 'A quiet farewell toot, Your Majesty. Toot.',
        change: { people: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, my trumpet banner is frayed from all the cheering! May I sew silk tassels?',
          thanks: 'Shimmering crimson and gold! Nobles bow twice as low now.',
          sorry: 'Then I will polish the brass until it blinds pigeons.',
          change: { gold: -4, people: 6 },
          news: 'Dorian\'s new silk trumpet banner dazzled the whole square.',
        },
        {
          words: 'I practised a grand three-note flourish for breakfast! May I announce your morning toast?',
          thanks: 'BEHOLD THE ROYAL JAM! The crowd outside applauded!',
          sorry: 'Very well. Quiet marmalade it shall be.',
          change: { gold: 4, people: 5 },
          news: 'Dorian announced breakfast so loudly that four traders stopped by.',
        },
      ],
    },
    {
      id: 'apprentice', name: 'Kip the Apprentice', role: 'Wizard Apprentice',
      voice: 'poppy', tone: 4.8, mark: 'shimmer', rank: 'court',
      wage: { gold: 1 }, wageText: '1 gold a day',
      abilityText: 'Once a day, turns 2 spare bread into 3 wood (or 4 gold).',
      grumble: 'Kip pouts: My wand only sparks grey smoke without one gold!',
      look: {
        id: 'staff-apprentice', build: 'child', skin: 'light', hair: 'orange', top: 'purple', legs: 'blue', hat: 'staffApprenticeHat', item: 'staffWand',
        front(brush) {
          brush(2, 13, 8, 1, P.gold[3]);
          [[3, 11], [7, 12], [5, 14]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4]));
        },
      },
      hire: {
        words: 'Your Majesty, I can turn spare bread into wood, mostly! Hire me as Apprentice for one gold?',
        thanks: 'Abraca-loaf! Watch out for harmless purple sparks!',
        sorry: 'Oops, I just turned my own shoelace into a noodle.',
        change: { wood: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, I accidentally turned a well bucket into warm soup! May we share it in town?',
          thanks: 'Best mistake this week! Everybody brought a bowl.',
          sorry: 'I will try to turn it back into water. Probably.',
          change: { gold: -2, bread: 8 },
          news: 'Kip turned a whole bucket into warm soup. Nobody complained.',
        },
        {
          words: 'I finally learned a mending spell for cracked castle planks! May I buy a jar of star dust?',
          thanks: 'POOF! Nine fresh oak beams without swinging an axe!',
          sorry: 'Then I shall practise turning pebbles into buttons.',
          change: { gold: -3, wood: 9 },
          news: 'Kip mended nine solid beams with one loud purple poof.',
        },
      ],
    },
    {
      id: 'sleeper', name: 'Niels the Royal Sleeper', role: 'Royal Sleeper',
      voice: 'ben', tone: -5.4, mark: 'hush', rank: 'court',
      wage: { bread: 1 }, wageText: '1 bread a day',
      abilityText: 'Takes your tiredness: nights are shorter and bring +1 people.',
      grumble: 'Niels mumbles: Too hungry to nap properly today...',
      look: {
        id: 'staff-sleeper', build: 'round', skin: 'light', hair: 'gold', top: 'blue', legs: 'white', hat: 'staffNightcap', item: 'staffPillow',
        face(brush) {
          brush(4, 5, 2, 1, P.skin[2]);
          brush(8, 5, 2, 1, P.skin[2]);
        },
        front(brush) {
          [11, 13, 15].forEach((y) => brush(1, y, 10, 1, WHITE));
          [12, 14].forEach((y) => brush(5, y, 2, 1, P.gold[3]));
        },
      },
      hire: {
        words: 'Yawn... Your Majesty, I nap so you stay rested! Hire me as Royal Sleeper for one bread?',
        thanks: 'Zzz... shorter nights and brighter mornings start soon...',
        sorry: 'Fair enough... I will nap on a sunny bench outside...',
        change: { people: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, my backup nap pillow went flat! May I buy three gold worth of goose down?',
          thanks: 'Like sleeping on a cloud! Everybody wakes smiling now.',
          sorry: 'I will fold my spare nightcap under my ear instead.',
          change: { gold: -3, people: 5 },
          news: 'Niels got a plump new pillow and slept for fourteen hours.',
        },
        {
          words: 'Your Majesty, I dreamed of a sunny shortcut to the pier and drew a map! Shall we clear it?',
          thanks: 'What a dream! Traders found eight gold and spare timber.',
          sorry: 'Then I will keep dreaming of cheese sandwiches.',
          change: { gold: 8, wood: 3 },
          news: 'Niels\'s sleepy map led straight to a hidden cove.',
        },
      ],
    },
    {
      id: 'goose', name: 'Beryl the Goose Trainer', role: 'Goose Trainer',
      voice: 'mira', tone: 5.0, mark: 'whistle', rank: 'court',
      wage: { bread: 1 }, wageText: '1 bread a day',
      abilityText: 'Geese save 1 bread at supper and fetch +1 wood each morning.',
      grumble: 'Beryl sighs: No crumbs for the flock, so the geese are on strike!',
      look: {
        id: 'staff-goose', skin: 'tan', hair: 'grey', style: 'braids', top: 'green', legs: 'brown', hat: 'staffTrainerCap', item: 'staffBaton',
        front(brush) {
          brush(3, 10, 6, 7, P.wood[2]);
          brush(4, 11, 4, 5, P.wood[3]);
          brush(5, 11, 2, 2, P.gold[3]);
          brush(5, 13, 2, 1, P.gold[4]);
        },
        back(brush) {
          // Proud little white goose standing right on the floor beside her boots
          rowsAt(brush, -12, 13, [
            '..WWoWaa', '..WWWW..', '..WWWW..', '..WWWw..', '.WWWWWw.', 'WWWWWWWw', '.wwwww..', '..a..a..', '..a..a..',
          ]);
        },
      },
      hire: {
        words: 'Your Majesty, my trained geese guard bread and fetch sticks! Hire me for one bread a day?',
        thanks: 'HONK! Left, right, march! Watch those twigs roll in!',
        sorry: 'At ease, Honkers. We will march back to the pond.',
        change: { wood: 2 },
      },
      stories: [
        {
          words: 'Your Majesty, may I build tiny wooden hurdles so the geese can practise jumping?',
          thanks: 'Up and over! Visitors threw seven gold coins to watch!',
          sorry: 'Then they shall jump over my spare boots instead.',
          change: { wood: -3, gold: 7, people: 4 },
          news: 'Beryl\'s geese cleared six tiny hurdles to loud cheers.',
        },
        {
          words: 'My lead goose learned to salute every trader at the gate! May we award her a tin ribbon?',
          thanks: 'Salute, Honkers! Traders left six extra gold at the gate.',
          sorry: 'She still salutes, only with slightly louder honking.',
          change: { gold: 6, people: 6 },
          news: 'A saluting goose welcomed everyone at the castle gate.',
        },
      ],
    },
  ];

  const STAFF_BY_ID = Object.fromEntries(STAFF_LIST.map((member) => [member.id, member]));

  // ---- small hall reaction sprites (built once)
  const buildFxSprites = () => ({
    grumble: mapLayer(['..rr..', '..rr..', '..rr..', '......', '..rr..']),
    zzz: mapLayer(['bbbb', '..b.', '.b..', 'bbbb']),
    note: mapLayer(['..yy', '..y.', 'yyy.', 'yy..']),
    spark: mapLayer(['..Z..', '.ZYZ.', '..Z..']),
    heart: mapLayer(['r.r', 'rrr', '.r.']),
    sneeze: mapLayer(['.WW.', 'WccW', '.WW.']),
  });

  // ---- tight-cropped single-layer cache for fast court drawing (avoids blitting empty 48x56 margins every frame)
  const tightCache = new WeakMap();
  const tightOf = (layer) => {
    if (tightCache.has(layer)) return tightCache.get(layer);
    const { width, height } = layer;
    const { data } = layer.context.getImageData(0, 0, width, height);
    let left = width;
    let right = 0;
    let top = height;
    let bottom = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] === 0) continue;
        if (x < left) left = x;
        if (x + 1 > right) right = x + 1;
        if (y < top) top = y;
        if (y + 1 > bottom) bottom = y + 1;
      }
    }
    const cw = Math.max(1, right - left);
    const ch = Math.max(1, bottom - top);
    const cropped = new PixelLayer(cw, ch);
    cropped.context.drawImage(layer.canvas, left, top, cw, ch, 0, 0, cw, ch);
    const entry = { layer: cropped, shaded: shadedLayer(cropped), dx: left - SPRITE.footX, dy: top - SPRITE.footY };
    tightCache.set(layer, entry);
    return entry;
  };

  // ---- main Court part
  class Court {
    constructor() {
      this.example = {
        hired: [{ id: '', since: wholeFrom(1), story: wholeFrom(0) }],
        met: [''],
        working: listed(false),
        paidDay: wholeFrom(0),
        jesterDay: wholeFrom(0),
        kipDay: wholeFrom(0),
        selmaDay: wholeFrom(0),
        sneezes: wholeFrom(0),
        nextOfferIndex: wholeFrom(0),
        refusedOn: listed(wholeFrom(0)),
      };
      this.hired = []; // [{ id, since, story }] in order of slots 0..3
      this.met = [];
      this.working = {}; // id -> boolean (paid today)
      this.paidDay = 0;
      this.jesterDay = 0;
      this.kipDay = 0;
      this.selmaDay = 0;
      this.sneezes = 0;
      this.nextOfferIndex = 0;
      this.refusedOn = {};
      this.time = 0;
      this.reactions = {}; // id -> { kind, time }
      this.fx = null;
      this.spyBar = null;
      this.confirmFire = null;
      this.hooked = false;
    }

    isHired(id) {
      return this.hired.some((entry) => entry.id === id);
    }

    isWorking(id) {
      return this.isHired(id) && this.working[id] !== false;
    }

    slotOf(id) {
      const idx = this.hired.findIndex((entry) => entry.id === id);
      return idx >= 0 ? COURT_SPOTS[idx] : null;
    }

    start() {
      this.fx = buildFxSprites();
      this.registerBonuses();
      this.buildSpyPeek();
      this.installHooks();
      // Ensure every hired staff member has a working flag on fresh load of an old save
      this.hired.forEach(({ id }) => {
        if (!(id in this.working)) this.working[id] = true;
      });
    }

    registerBonuses() {
      bonuses.add('kitchen', 'Nora the Royal Cook', (amount) => (this.isWorking('cook') ? Math.ceil(amount * 1.4 - 1e-9) : amount));
      bonuses.add('garden', 'Caleb the Gardener', (amount) => (this.isWorking('gardener') ? Math.ceil(amount * 1.3 - 1e-9) : amount));
      bonuses.add('forest', 'Caleb the Gardener', (amount) => (this.isWorking('gardener') && amount > 0 ? amount + 1 : amount));
      bonuses.add('supper', 'Beryl the Goose Trainer', (amount) => (this.isWorking('goose') ? Math.max(0, amount - 1) : amount));
      bonuses.add('visitor', 'Doctor Selma', (change) => {
        if (!this.isWorking('doctor') || !change || !(change.people < 0)) return change;
        const next = { ...change, people: change.people + 1 };
        if (next.people === 0) delete next.people;
        return next;
      });
      bonuses.add('visitor', 'Dorian the Herald', (change, { request, accepted }) => {
        if (!this.isWorking('herald') || !accepted || !change) return change;
        if (request.rank !== 'noble' && request.rank !== 'court') return change;
        return { ...change, gold: (change.gold ?? 0) + 1 };
      });
    }

    buildSpyPeek() {
      const bubble = document.getElementById('bubble');
      const answers = bubble?.querySelector('.answers');
      if (!bubble || !answers) return;
      const bar = document.createElement('div');
      bar.className = 'spy-peek';
      bar.hidden = true;
      bar.setAttribute('aria-label', 'Spy report');
      answers.before(bar);
      this.spyBar = bar;
    }

    installHooks() {
      if (this.hooked) return;
      this.hooked = true;
      const self = this;
      const origAsk = SpeechBubble.prototype.ask;
      SpeechBubble.prototype.ask = function ask(visitor) {
        origAsk.call(this, visitor);
        self.updateSpyPeek(visitor.request);
        self.checkSneeze(visitor);
      };
      const origReply = SpeechBubble.prototype.reply;
      SpeechBubble.prototype.reply = function reply(accepted, delay) {
        if (self.spyBar) self.spyBar.hidden = true;
        origReply.call(this, accepted, delay);
      };
      const origClose = SpeechBubble.prototype.close;
      SpeechBubble.prototype.close = function close() {
        if (self.spyBar) self.spyBar.hidden = true;
        origClose.call(this);
      };
    }

    // ---- Spy ability: crisp icons showing what the visitor's wish will change before answering
    updateSpyPeek(request) {
      if (!this.spyBar) return;
      if (!this.isWorking('spy') || !request) {
        this.spyBar.hidden = true;
        return;
      }
      const yesChange = request.change ? bonuses.amount('visitor', request.change, { request, accepted: true }) : null;
      const noChange = request.changeIfRefused ? bonuses.amount('visitor', request.changeIfRefused, { request, accepted: false }) : null;
      const formatList = (obj) => Object.entries(obj ?? {})
        .filter(([, v]) => v !== 0)
        .map(([key, v]) => `<span class="spy-item ${v > 0 ? 'is-plus' : 'is-minus'}">${iconPicture(key)}<b>${v > 0 ? `+${v}` : `\u2212${Math.abs(v)}`}</b></span>`)
        .join('');
      const yesHtml = formatList(yesChange);
      const noHtml = formatList(noChange);
      if (!yesHtml && !noHtml) {
        this.spyBar.hidden = true;
        return;
      }
      const parts = [];
      if (yesHtml) parts.push(`<span class="spy-side"><span class="spy-tag">Yes:</span>${yesHtml}</span>`);
      if (noHtml) parts.push(`<span class="spy-side"><span class="spy-tag">No:</span>${noHtml}</span>`);
      this.spyBar.innerHTML = `<span class="spy-label">Sora whispers</span>${parts.join('')}`;
      this.spyBar.hidden = false;
      this.triggerReaction('spy', 'peek');
    }

    // ---- Doctor Selma: counts sneezes on visitors and keeps them well
    checkSneeze(visitor) {
      if (!this.isWorking('doctor') || !visitor) return;
      const seed = (kingdom.day * 13 + kingdom.game.decisions * 7) % 5;
      if (seed !== 2) return;
      this.sneezes += 1;
      sound.play('sneeze', { volume: 0.25, delay: 0.35 });
      this.triggerReaction('doctor', 'sneeze');
      if (this.selmaDay !== kingdom.day) {
        this.selmaDay = kingdom.day;
        const spot = this.slotOf('doctor');
        kingdom.give({ people: 1 }, spot ? { x: spot.x, y: spot.y - 12 } : MORNING_WINDOW);
        kingdom.places?.announce(`Achoo! Doctor Selma counted sneeze #${this.sneezes} (+1 people)`);
      }
    }

    // ---- Morning wages & daily court gifts (gardener, sleeper, goose trainer)
    morning(day) {
      if (this.paidDay === day) return;
      this.paidDay = day;
      this.hired.forEach(({ id }, idx) => {
        const member = STAFF_BY_ID[id];
        if (!member) return;
        const spot = COURT_SPOTS[idx] ?? MORNING_WINDOW;
        const hand = { x: spot.x, y: spot.y - 11 };
        if (kingdom.canPay(member.wage)) {
          kingdom.pay(member.wage, hand);
          this.working[id] = true;
        } else {
          this.working[id] = false;
          kingdom.places?.announce(member.grumble);
          this.triggerReaction(id, 'grumble');
        }
      });

      if (this.isWorking('gardener')) this.waterGarden();
      if (this.isWorking('sleeper')) {
        const spot = this.slotOf('sleeper');
        kingdom.give({ people: 1 }, spot ? { x: spot.x, y: spot.y - 11 } : MORNING_WINDOW);
      }
      if (this.isWorking('goose')) {
        const spot = this.slotOf('goose');
        kingdom.give({ wood: 1 }, spot ? { x: spot.x, y: spot.y - 11 } : MORNING_WINDOW);
      }
    }

    visited(place) {
      if (place === 'garden' && this.isWorking('gardener')) this.waterGarden();
    }

    waterGarden() {
      const garden = kingdom.part('garden');
      if (!garden) return;
      if (typeof garden.waterAll === 'function') {
        garden.waterAll();
        return;
      }
      if (Array.isArray(garden.beds)) {
        garden.beds.forEach((bed) => {
          if (!bed || !bed.plant) return;
          if ('wet' in bed) bed.wet = true;
          if ('watered' in bed) bed.watered = true;
        });
      }
    }

    // ---- Reactions & felt abilities on answers
    answered(request, accepted, differences) {
      if (isSpecial(request) && specialKind(request) === 'job') {
        this.handleJobAnswer(request, accepted);
      }

      // Trigger lively hall reactions for every hired staff member
      this.hired.forEach(({ id }) => {
        if (!this.isWorking(id)) return;
        if (id === 'jester') this.triggerReaction(id, accepted ? 'clap' : 'laugh');
        else if (id === 'cook') this.triggerReaction(id, accepted ? 'happy' : 'sad');
        else if (id === 'treasurer') {
          const goldDiff = differences.find((d) => d.key === 'gold')?.difference ?? 0;
          if (goldDiff !== 0) this.triggerReaction(id, goldDiff > 0 ? 'happy' : 'sad');
        } else if (id === 'herald' && (request.rank === 'noble' || request.rank === 'court' || accepted)) {
          this.triggerReaction(id, 'toot');
        } else if (id === 'apprentice') this.triggerReaction(id, accepted ? 'spark' : 'puff');
        else if (id === 'sleeper') this.triggerReaction(id, 'wake');
        else if (id === 'goose') this.triggerReaction(id, accepted ? 'honk' : 'puff');
        else this.triggerReaction(id, accepted ? 'happy' : 'sad');
      });

      // Jester ability: once a day, a refused visitor laughs and leaves something anyway!
      if (!accepted && this.isWorking('jester') && this.jesterDay !== kingdom.day) {
        this.jesterDay = kingdom.day;
        const gifts = [{ gold: 2 }, { bread: 2 }, { wood: 1 }];
        const gift = gifts[(kingdom.day + kingdom.game.decisions) % gifts.length];
        const [key, amount] = Object.entries(gift)[0];
        const visitor = kingdom.game?.queue?.first;
        kingdom.give(gift, visitor?.hands ?? MORNING_WINDOW);
        sound.play('lute', { volume: 0.25, tone: 4, delay: 0.35 });
        kingdom.places?.announce(`Bibo made them laugh! They left +${amount} ${key}.`);
      }

      // Wizard's apprentice ability: once a day on the 3rd answer, transmutes 2 spare bread into 3 wood (or 4 gold)!
      if (this.isWorking('apprentice') && this.kipDay !== kingdom.day && kingdom.game?.decisions >= 3) {
        if (kingdom.canPay({ bread: 2 })) {
          this.kipDay = kingdom.day;
          const spot = this.slotOf('apprentice');
          const hand = spot ? { x: spot.x, y: spot.y - 11 } : MORNING_WINDOW;
          const wantsWood = kingdom.stockBar.amountOf('wood') < 22;
          const gain = wantsWood ? { wood: 3 } : { gold: 4 };
          kingdom.pay({ bread: 2 }, hand);
          kingdom.give(gain, hand);
          sound.play('shimmer', { volume: 0.3, delay: 0.2 });
          this.triggerReaction('apprentice', 'spark');
          kingdom.places?.announce(wantsWood ? 'Kip turned 2 bread into 3 wood! Poof!' : 'Kip turned 2 bread into 4 gold! Poof!');
        }
      }
    }

    handleJobAnswer(request, accepted) {
      const rest = request.id.split(':').slice(2).join(':');
      if (rest.startsWith('hire:')) {
        const id = rest.slice(5);
        if (!this.met.includes(id)) this.met.push(id);
        if (accepted) {
          if (!this.isHired(id) && this.hired.length < MAX_COURT) {
            this.hired.push({ id, since: kingdom.day, story: 0 });
            this.working[id] = true;
            sound.play('fanfare', { volume: 0.28, delay: 0.2 });
            kingdom.storybook.news.push(`${STAFF_BY_ID[id].name} joined the royal court.`);
          }
        } else {
          this.refusedOn[id] = kingdom.day;
        }
      } else if (rest.startsWith('story:')) {
        const [, id, stepText] = rest.split(':');
        const step = Number(stepText);
        const entry = this.hired.find((item) => item.id === id);
        if (entry && entry.story <= step) entry.story = step + 1;
      }
    }

    // ---- Evening abilities: Treasurer interest, Doctor healthy bonus, Herald tomorrow's guests
    evening() {
      if (this.isWorking('treasurer')) {
        const interest = Math.min(5, Math.floor(kingdom.stockBar.amountOf('gold') / 25));
        if (interest > 0) {
          const spot = this.slotOf('treasurer');
          kingdom.give({ gold: interest }, spot ? { x: spot.x, y: spot.y - 11 } : MORNING_WINDOW);
          kingdom.storybook.news.push(`Orson earned ${interest} gold in interest for the treasury.`);
        }
      }
      if (this.isWorking('doctor') && kingdom.stockBar.amountOf('bread') > 0) {
        const spot = this.slotOf('doctor');
        kingdom.give({ people: 1 }, spot ? { x: spot.x, y: spot.y - 11 } : MORNING_WINDOW);
      }
      if (this.isWorking('herald')) {
        const names = this.peekTomorrow();
        if (names.length > 0) {
          kingdom.storybook.news.push(`Dorian announces tomorrow: ${names.join(', ')}.`);
          sound.play('fanfare', { volume: 0.22, delay: 0.2 });
          this.triggerReaction('herald', 'toot');
        }
      }
    }

    peekTomorrow() {
      const audience = kingdom.audience;
      if (!audience) return [];
      const gb = audience.guestBook;
      if (gb.plannedDay <= kingdom.day) gb.planNextDay();
      const coming = [];
      const add = (name) => {
        if (name && !coming.includes(name) && coming.length < 3) coming.push(name);
      };
      // First look at queued visitors for tomorrow (beyond what's left today), then guestBook.requests
      (kingdom.game?.queue?.visitors ?? []).slice(1).forEach(({ request }) => add(request.name));
      gb.requests.forEach(({ name }) => add(name));
      audience.storybook.waiting.forEach(({ name }) => add(name));
      return coming;
    }

    // ---- SPECIALS.job: hiring interviews and 4-day / 10-day staff stories
    nextSpecial(present, day) {
      // First check if any hired staff member has a story step due (after 4 days, then after 10 days)
      for (const entry of this.hired) {
        const member = STAFF_BY_ID[entry.id];
        if (!member || present.includes(member.name)) continue;
        const daysHere = day - entry.since;
        if (entry.story < STORY_DAYS.length && daysHere >= STORY_DAYS[entry.story]) {
          return this.requestOf(`story:${entry.id}:${entry.story}`);
        }
      }
      // Otherwise offer an unhired candidate if there is room at court
      if (this.hired.length >= MAX_COURT) return null;
      const total = STAFF_LIST.length;
      for (let i = 0; i < total; i += 1) {
        const idx = (this.nextOfferIndex + i) % total;
        const member = STAFF_LIST[idx];
        if (this.isHired(member.id) || present.includes(member.name)) continue;
        if ((this.refusedOn[member.id] ?? -99) + 12 > day) continue;
        this.nextOfferIndex = (idx + 1) % total;
        return this.requestOf(`hire:${member.id}`);
      }
      return null;
    }

    requestOf(name) {
      if (name.startsWith('hire:')) {
        const id = name.slice(5);
        const member = STAFF_BY_ID[id];
        if (!member) return null;
        return {
          name: member.name,
          voice: member.voice,
          tone: member.tone,
          mark: member.mark,
          rank: member.rank,
          look: member.look,
          id: specialId('job', name),
          ...member.hire,
        };
      }
      if (name.startsWith('story:')) {
        const [, id, stepText] = name.split(':');
        const member = STAFF_BY_ID[id];
        const step = member?.stories?.[Number(stepText)];
        if (!step) return null;
        return {
          name: member.name,
          voice: member.voice,
          tone: member.tone,
          mark: member.mark,
          rank: member.rank,
          look: member.look,
          id: specialId('job', name),
          words: step.words,
          thanks: step.thanks,
          sorry: step.sorry,
          change: step.change,
          news: step.news ? { yes: step.news } : undefined,
        };
      }
      return null;
    }

    // ---- Animation & drawing in the hall
    triggerReaction(id, kind) {
      this.reactions[id] = { kind, time: 0 };
    }

    update(delta) {
      this.time += delta;
      Object.entries(this.reactions).forEach(([id, state]) => {
        state.time += delta;
        if (state.time > 2.2) delete this.reactions[id];
      });
      // Royal Sleeper makes the night pass twice as quickly
      const game = kingdom.game;
      if (game && game.state === 'night' && game.darkness === 1 && this.isWorking('sleeper')) {
        game.nightLeft = Math.max(0, game.nightLeft - delta * 1.1);
      }
    }

    get standing() {
      const queueNames = new Set((kingdom.game?.queue?.everyone() ?? []).map(({ request }) => request.name));
      return this.hired.map(({ id }, index) => {
        const member = STAFF_BY_ID[id];
        const spot = COURT_SPOTS[index];
        if (!member || !spot || queueNames.has(member.name)) return null;
        return {
          y: spot.y,
          draw: (painter, levels, light) => this.drawMember(painter, member, spot, index, levels, light),
        };
      }).filter(Boolean);
    }

    drawMember(painter, member, spot, index, levels, light) {
      const { id, look } = member;
      const working = this.working[id] !== false;
      const react = this.reactions[id];
      const phase = this.time + index * 2.3;
      const isBlinking = phase % 9.5 < 0.14;
      const isAsleep = id === 'sleeper' && (!react || react.kind !== 'wake');
      const pose = {
        ...STANDING,
        eyesClosed: isAsleep || isBlinking || (react?.kind === 'sad'),
        smiling: react && ['happy', 'laugh', 'clap', 'spark', 'toot', 'honk'].includes(react.kind),
        mouthOpen: react && ['laugh', 'toot', 'honk'].includes(react.kind) && Math.floor(react.time * 8) % 2 === 0,
        headTurned: !react && (phase % 19 > 17.4),
      };
      const full = castSprite(look, pose, spot.flipped, levels.bread);
      const { layer: tight, shaded, dx, dy } = tightOf(full);

      // Gentle staggered idle motion + lively reactions
      let lift = 0;
      let sink = 0;
      if (!wantsLessMotion.matches) {
        if (react) {
          if (react.kind === 'laugh' || react.kind === 'honk' || react.kind === 'happy') {
            const hop = arch(shareOf(react.time, 0, 0.38)) + 0.6 * arch(shareOf(react.time, 0.44, 0.32));
            lift = 3.2 * hop;
          } else if (react.kind === 'wake') {
            lift = 2.4 * arch(shareOf(react.time, 0, 0.3));
          } else if (react.kind === 'sad' || react.kind === 'grumble') {
            sink = 1.4 * smooth(shareOf(react.time, 0, 0.4));
          } else if (react.kind === 'toot' || react.kind === 'sneeze' || react.kind === 'spark') {
            lift = 1.5 * arch(shareOf(react.time, 0, 0.35));
          }
        }
      }

      const ratio = STAFF_SCALE / ROOM_SCALE;
      const sx = spot.x + dx * ratio;
      const sy = spot.y + (dy + sink) * ratio - lift;
      const dim = light?.dim ?? 0;

      drawShadow(painter, spot.x, spot.y, 5.5 - lift * 0.3, 0.3);
      painter.stamp(tight, sx, sy, STAFF_SCALE);
      if (dim > 0) painter.faded(dim, () => painter.stamp(shaded, sx, sy, STAFF_SCALE));

      // Tiny overhead visual reaction cue (grumble, sleeper zzz, jester note, apprentice spark, doctor sneeze)
      if (!this.fx) return;
      const headTop = spot.y - 25 * ratio - lift;
      if (!working) {
        const bob = wantsLessMotion.matches ? 0 : Math.sin(this.time * 5) * 1.2;
        painter.stamp(this.fx.grumble, spot.x - 3, headTop - 8 + bob);
      } else if (isAsleep && !wantsLessMotion.matches) {
        const zt = (this.time * 0.55 + index) % 1;
        painter.faded(1 - zt, () => painter.stamp(this.fx.zzz, spot.x + 2 + zt * 3, headTop - 4 - zt * 7));
      } else if (react && react.time < 1.3 && !wantsLessMotion.matches) {
        const rise = react.time * 6;
        const alpha = clamp(1 - react.time / 1.3, 0, 1);
        const icon = {
          laugh: this.fx.note, toot: this.fx.note, spark: this.fx.spark, sneeze: this.fx.sneeze, happy: this.fx.heart,
        }[react.kind];
        if (icon) painter.faded(alpha, () => painter.stamp(icon, spot.x - 2, headTop - 6 - rise));
      }
    }

    // ---- King's Book page: Court (order 4)
    portraitOf(look) {
      const sprite = personSprite(look, { ...STANDING, smiling: true }, false, 1);
      const box = new PixelLayer(40, 34);
      Object.values(sprite).forEach((part) => box.stamp(part, -4, -19));
      return pictureOf(box);
    }

    dismiss(id) {
      const member = STAFF_BY_ID[id];
      this.hired = this.hired.filter((entry) => entry.id !== id);
      delete this.working[id];
      this.confirmFire = null;
      sound.play('scroll', { volume: 0.4 });
      if (member) {
        kingdom.places?.announce(`${member.name} waved goodbye with a warm smile.`);
        kingdom.storybook.news.push(`${member.name} left the royal court on good terms.`);
      }
      if (this.spyBar && id === 'spy') this.spyBar.hidden = true;
      kingsBook.turnTo('court');
    }

    showBookPage(body, foot) {
      const head = document.createElement('p');
      head.className = 'court-summary';
      head.textContent = `${this.hired.length} of ${MAX_COURT} court places filled.`;
      body.append(head);

      const grid = document.createElement('div');
      grid.className = 'court-grid';

      for (let i = 0; i < MAX_COURT; i += 1) {
        const entry = this.hired[i];
        const card = document.createElement('article');
        if (!entry) {
          card.className = 'court-card is-empty';
          card.innerHTML = `<div class="court-empty-label">Open place #${i + 1}</div><p>A candidate may ask for work soon.</p>`;
          grid.append(card);
          continue;
        }
        const member = STAFF_BY_ID[entry.id];
        const days = Math.max(1, kingdom.day - entry.since + 1);
        const working = this.working[entry.id] !== false;
        const extra = entry.id === 'doctor' ? ` Sneezes counted: ${this.sneezes}.` : '';
        card.className = `court-card${working ? '' : ' is-unpaid'}`;
        card.innerHTML = `
          <span class="court-portrait">${this.portraitOf(member.look)}</span>
          <div class="court-info">
            <h3>${member.name}</h3>
            <p class="court-role">${member.role} &middot; Here for ${days} ${days === 1 ? 'day' : 'days'}</p>
            <p class="court-ability">${member.abilityText}${extra}</p>
            <p class="court-wage">Wage: ${member.wageText} ${working ? '' : '<strong class="court-unpaid-tag">Resting today (unpaid)</strong>'}</p>
          </div>`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'answer refuse court-bye';
        const isConfirming = this.confirmFire === entry.id;
        btn.innerHTML = `<span class="face">${isConfirming ? 'Really goodbye?' : 'Say goodbye'}</span>`;
        btn.addEventListener('click', () => {
          if (this.confirmFire === entry.id) {
            this.dismiss(entry.id);
          } else {
            this.confirmFire = entry.id;
            sound.play('button', { volume: 0.4 });
            kingsBook.turnTo('court');
          }
        });
        card.append(btn);
        grid.append(card);
      }
      body.append(grid);

      const others = STAFF_LIST.filter((m) => !this.isHired(m.id) && this.met.includes(m.id));
      if (others.length > 0) {
        const note = document.createElement('p');
        note.className = 'court-met';
        note.textContent = `Previously met: ${others.map((m) => m.name).join(', ')}.`;
        body.append(note);
      }
      foot.textContent = 'Wages are paid each morning. Unpaid staff grumble and rest for the day.';
    }

    pack() {
      return {
        hired: this.hired,
        met: this.met,
        working: this.working,
        paidDay: this.paidDay,
        jesterDay: this.jesterDay,
        kipDay: this.kipDay,
        selmaDay: this.selmaDay,
        sneezes: this.sneezes,
        nextOfferIndex: this.nextOfferIndex,
        refusedOn: this.refusedOn,
      };
    }

    unpack(saved) {
      this.hired = saved.hired.filter((e) => e.id in STAFF_BY_ID).slice(0, MAX_COURT).map((e) => ({ ...e }));
      this.met = saved.met.filter((id) => id in STAFF_BY_ID);
      this.working = { ...saved.working };
      this.paidDay = saved.paidDay;
      this.jesterDay = saved.jesterDay;
      this.kipDay = saved.kipDay;
      this.selmaDay = saved.selmaDay;
      this.sneezes = saved.sneezes;
      this.nextOfferIndex = saved.nextOfferIndex % STAFF_LIST.length;
      this.refusedOn = { ...saved.refusedOn };
    }
  }

  const court = kingdom.add('staff', new Court());
  SPECIALS.job = {
    from: 7,
    every: 4,
    next: (present, day) => court.nextSpecial(present, day),
    requestOf: (name) => court.requestOf(name),
  };
  kingsBook.addPage({
    id: 'court',
    title: 'Court',
    order: 4,
    isShown: () => court.hired.length > 0 || court.met.length > 0,
    hasNews: () => court.hired.some(({ id }) => court.working[id] === false),
    show: (body, foot) => court.showBookPage(body, foot),
  });
}
