// Three kinds of special visitors for a king who has to think (see specials.js):
//   crook      people who lie, and honest ones who only look like liars. Every lie can be found in the words.
//   captain    the captains of the king's own ships, with offers and worries from the sea
//   question   two people who do not agree, and a great question that has no right answer
// What a yes and a no cost, and what comes of it days later, stands in court/words/visitors.js, by the ids.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4],
    W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], E: P.orange[1], a: P.orange[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4],
    t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  // The same brush for somebody who is drawn as one whole figure.
  const brushOn = (layer, left = 0, top = 0) => (x, y, width, height, color) => layer.rect(left + x, top + y, width, height, color);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // ================================================================ the moustache of Fabian Falseface
  // It is always the same one, and it is always glued on a little crooked: low at the back, high at the front. Whoever has it
  // on his face is Fabian, and nobody else in this file has a moustache.
  const MOUSTACHE = [
    '.............dd..',
    '............d..d.',
    '............d.d..',
    '.....DDee.eeDd...',
    '.dd.eeeeeeee.....',
    'd..deeee.........',
    'd.d.dd...........',
    '.d...............',
  ];
  const moustache = (brush) => draw(brush, -3, 4, MOUSTACHE);
  // Hats are drawn after the face. So the moustache is put on last, over every veil and hood.
  const disguise = (name, drawHat) => { HATS[name] = (brush, look) => { drawHat(brush, look); moustache(brush); }; };

  disguise('crookDoctor', (brush) => {
    brush(1, 1, 10, 1, P.black[1]);
    draw(brush, 5, -3, ['.sSs.', 'sWccs', 'SccBS', 'sccBs', '.sSs.']); // the mirror of a doctor
  });
  disguise('crookDuchess', (brush) => {
    // A mountain of false curls with a small crown on top.
    draw(brush, -3, -10, [
      '......y.y.y.....', '......yYyYy.....', '.....FFFFFFFf...', '....FFfFFFfFFf..', '....FfAfFfAfFf..', '....fFFFfFFFff..', '...FFfFFFfFFFfA.', '...FfAfFfAfFffA.',
      '...fFFFFFFFFffA.', '..FFFfFFFFfFFfA.', '..FfAfFF........', '..fFFfA.........', '.FFfFA..........', '.FfAf...........', '.fFFA...........', '.FFfA...........', '.FfA............', '..fA............',
    ]);
  });
  disguise('crookInspector', (brush, look) => HATS.tall(brush, look));
  disguise('crookMonk', (brush, look) => HATS.hood(brush, look));
  disguise('crookFortune', (brush) => {
    HATS.turban(brush, { capColor: 'purple' });
    [[1, 2], [4, 2], [7, 2], [10, 2]].forEach(([x, y]) => brush(x, y, 1, 2, P.gold[4]));
    brush(0, 3, 2, 9, P.purple[3]);
    brush(0, 3, 1, 9, P.purple[4]);
    brush(1, 8, 1, 3, P.gold[3]);
  });
  disguise('crookChildCap', (brush) => {
    brush(1, -1, 10, 3, P.blue[3]);
    brush(2, -2, 7, 1, P.blue[4]);
    brush(8, 1, 6, 1, P.blue[1]);
    brush(5, -4, 2, 2, P.red[3]);
  });
  disguise('crookTwin', (brush) => {
    brush(-1, 1, 14, 1, P.leaf[1]);
    brush(1, -3, 10, 4, P.leaf[2]);
    brush(2, -3, 5, 1, P.leaf[3]);
    brush(1, 0, 10, 1, P.gold[3]);
    draw(brush, -1, -8, ['rr...', '.rr..', '.rrR.', '..rR.', '..RR.']);
  });
  disguise('crookMoon', (brush) => {
    brush(1, 0, 10, 2, P.stone[4]);
    draw(brush, 0, -12, ['....yYYY..', '..yYYYy...', '.yYYy.....', '.YYY......', 'yYYy......', 'yYYy......', 'yYYYy.....', '.YYYYy...y', '.yYYYYyyYy', '..yYYYYYy.', '....yyyy..', '....ss....']);
  });
  disguise('crookPaperCrown', (brush) => {
    draw(brush, -1, -6, ['.F....F....F.', '.Ff..FFf...Ff', '.FFf.FFff.FFf', '.FFFFFFFFFFFf', '.FrFFFbFFFrFf', '.FFFFFFFFFFFf', '.AfAAfAAfAAfA', '..A.....AA...']);
  });

  // ---- what he brings along
  Object.assign(ITEMS, {
    crookSoupBottle: held(13, 7, ['..NN...', '..WW...', '..WW...', '.WLLw..', 'WLllzw.', 'WLlLzw.', 'WFFFFw.', 'WFrrFw.', 'WFrrFw.', 'WlllZw.', '.wzZw..']),
    crookFan: held(12, 7, ['...IIIII...', '.IIpIpIpII.', 'IpIpIpIpIpI', 'QpQpQpQpQpQ', '.QpQpQpQpQ.', '..QpQpQpQ..', '...QpQpQ...', '....QpQ....', '.....n.....', '.....n.....', '.....n.....']),
    crookBill: held(13, 6, ['fFFFFFFf', 'AFFFFFFA', '.FKKKKF.', '.FFFFFF.', '.FKKKFF.', '.FFFFFF.', '.FKKKKF.', '.FFFFFF.', '.FKKFFF.', '.FFFFFF.', '.FKKKKF.', '.FFFrrF.', '.FFrRRr.', '.FFFRRF.', 'fFFFFFFf', 'AFFFFFFA']),
    crookOnion: held(12, 6, ['....l....', '...lz....', '....l....', '...nnn...', '..nFFnN..', '.nFWFnnN.', '.nWFFnnN.', '.nFFFnnN.', '..nnnNN..', '.uUUUUUu.', 'uUUUUUUUu', '.uuuuuuu.']),
    crookHandMirror: held(13, 6, ['..yYYy..', '.YccccyG', 'YccWcccy', 'YcWccccy', 'YccccBcy', '.YccBcyG', '..yyyy..', '...yg...', '...yg...', '...yg...', '...yg...']),
    crookGlue: held(12, 5, [...MOUSTACHE.slice(0, 6), 'd.d.dd.W.W', '.d.....W', '.......W'].map((row) => row.slice(0, 16))),
    crookMoonCheese: held(12, 8, ['...yyyyy...', '.yYYYYYyyg.', 'yYYgYYYYyyg', 'yYYYYYggyyg', 'yYgYYYggyyg', 'gyyyygyyygg', '.ggggggggg.']),
    crookRollingPin: held(13, 4, ['..yy..', '.yYYg.', '..gg..', '..NN..', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '.nnNm.', '..NN..', '..NN..', '..NN..', '..NN..', '..NN..']),
  });
  const doctorsCoat = (brush) => {
    brush(2, 17, 8, 4, P.white[3]);
    brush(8, 17, 2, 4, P.white[2]);
    draw(brush, 3, 12, ['..r..', '..r..', 'rrrrr', '..r..', '..r..']);
  };
  const frills = (brush) => draw(brush, -4, 10, [
    '......WwWwWw........', '.....WWyyyWWw.......', '......wWWWw.........', '....................', '....................', '......QQQQQQ........', '....IppppppppQ......', '...IppppppppppQ.....', '..WIppWppWppWpQw....', '.IpWppWppWppWppWQ...',
    '.IppppppppppppppQ...', 'WpWppWppWppWppWpQw..', 'IppWppWppWppWppWpQ..', 'WwWwWwWwWwWwWwWwWw..',
  ]);
  const officialChain = (brush) => { [[2, 11], [3, 12], [4, 13], [5, 14], [6, 13], [7, 12], [8, 11]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[3])); draw(brush, 4, 15, ['yYy', 'yry', '.y.']); };
  const ropeBelt = (brush) => { brush(2, 16, 8, 1, P.plaster[3]); brush(4, 17, 1, 4, P.plaster[3]); brush(4, 21, 1, 1, P.plaster[2]); };
  const necklaces = (brush) => { draw(brush, 2, 11, ['y..y..y', '.y.y.y.', '..yYy..', '...r...']); [1, 4, 7, 10].forEach((x) => brush(x, 20, 1, 1, P.gold[4])); };
  const checked = (brush) => [[2, 11], [6, 11], [4, 13], [8, 13], [2, 15], [6, 15]].forEach(([x, y]) => brush(x, y, 2, 2, P.gold[3]));
  const moonCoat = (brush) => { brush(4, 10, 1, 8, P.white[4]); [[2, 12], [7, 11], [8, 15], [2, 16]].forEach(([x, y]) => { brush(x - 1, y, 3, 1, P.gold[4]); brush(x, y - 1, 1, 3, P.gold[4]); }); };
  // Cotton wool with ink spots, and a bath towel as a cloak.
  const cottonErmine = (brush) => { draw(brush, 0, 10, ['WWWWWWWWWWw', 'WkWWWkWWWkw', '.WWkWWWkWw.', '....WWw....', '....WkW....', '....WWw....', '....kWW....', '....WWw....', '....WWk....', '....WWw....', '....WkW....', '....WWw....']); };
  const towel = (brush) => { brush(-4, 11, 7, 12, P.red[2]); brush(-4, 11, 2, 12, P.red[3]); brush(-4, 19, 7, 1, WHITE); brush(-4, 21, 7, 1, WHITE); [-4, -2, 0, 2].forEach((x) => brush(x, 23, 1, 1, WHITE)); };

  // "Two children in one coat". The upper one is Fabian, and the lower one is a turnip.
  const coatOfTwo = (layer, pose) => {
    const step = swingOf(pose);
    const look = { hair: 'black', top: 'dirt', hat: 'crookChildCap' };
    [[17 - step, 1], [27 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 45, 4, 3, P.blue[tone]); layer.rect(x, 47, 6, 3, P.brown[tone]); });
    layer.shape([[17, 19], [31, 19], [35, 46], [13, 46]], P.dirt, 0.12);
    layer.rect(13, 45, 22, 1, P.dirt[1]);
    layer.rect(24, 20, 1, 25, P.dirt[1]);
    [[26, 23], [26, 27], [26, 42]].forEach(([x, y]) => layer.rect(x, y, 2, 2, P.gold[3]));
    const brush = brushOn(layer);
    [[11, 22, 2], [34, 22, 1]].forEach(([x, y, tone]) => { layer.rect(x, y, 4, 9, P.dirt[tone + 1]); layer.rect(x, y + 9, 4, 3, P.skin[tone + 1]); });
    // The hole between the buttons, with the face of the turnip. Somebody has painted a smile on it.
    layer.rect(18, 30, 13, 11, P.dirt[0]);
    draw(brush, 19, 27, ['...z..l.z..', '....zlz....', '...VVVVu...', '..VVVVVVu..', '.FFFFFFFFf.', '.FkFFFkFFf.', '.FkFFFkFFf.', '.pFFFFFFpf.', '.FkFFFkFf..', '..FkkkFf...', '....Ff.....', '.....f.....']);
    draw(brush, 36, 21, ['.rrrr.', 'rWWWWr', 'rWrrWr', 'rWrWWr', 'rWrrrr', '.rrrr.', '..FF..', '..FF..', '..FF..', '..FF..', '..FF..', '..FF..']); // a lollipop, for the look of it
    drawCastHead(layer, look, pose, castColors(look, pose), 18, 10, false);
  };

  // The ghost: a bed sheet that still has the pegs from the washing line on it, boots, and the moustache outside.
  const sheetGhost = (layer, pose) => {
    const step = swingOf(pose);
    [[17 - step, 1], [26 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 44, 4, 4, P.black[tone]); layer.rect(x, 47, 7, 3, P.brown[tone]); });
    const brush = brushOn(layer);
    const edges = [[21, 28], [19, 30], [18, 31], [17, 32], [17, 32], [17, 32], [17, 32], [17, 32], [17, 32], [17, 32], [17, 32], [16, 32], [15, 33], [14, 34], [14, 35], [13, 35], [13, 35], [13, 36], [12, 36], [12, 36], [12, 36], [12, 36], [11, 36], [11, 37]];
    edges.forEach(([left, right], i) => {
      layer.rect(left, 22 + i, right - left, 1, P.white[3]);
      layer.rect(left, 22 + i, 2, 1, WHITE);
      layer.rect(right - 3, 22 + i, 3, 1, P.white[2]);
    });
    [[15, 37, 9], [21, 39, 7], [28, 36, 10]].forEach(([x, y, long]) => layer.rect(x, y, 1, long, P.white[2]));
    [11, 17, 23, 29, 34].forEach((x) => layer.rect(x, 46, 3, 1, P.white[2]));
    layer.rect(24, 26, 2, pose.eyesClosed ? 1 : 3, OUTLINE);
    layer.rect(28, 26, 2, pose.eyesClosed ? 1 : 3, OUTLINE);
    if (pose.mouthOpen) layer.rect(25, 34, 3, 2, MOUTH);
    [[19, 20], [28, 20]].forEach(([x, y]) => { layer.rect(x, y, 1, 4, P.wood[4]); layer.rect(x + 1, y, 1, 4, P.wood[3]); });
    layer.rect(13, 34, 2, 6, WHITE);
    moustache(brushOn(layer, 19, 22));
    draw(brush, 35, 31, ['WWWw......', 'WWWWw.....', '.WWw.dDe..', '....d..De.', '...DdD.dD.', '....Dd..dD', '......DdD.', '.....dDe..', '....dD....', '....DdD...', '......dD..']); // half a sausage chain in his hand
  };

  // He keeps his own voice under every coat. Only the tone is another one, so a good ear knows him.
  const FABIAN_VOICE = 'sly';
  const DISGUISES = [
    {
      id: 'fabian-doctor', name: 'Doctor Felix Fever', tone: -1, mark: 'sneeze',
      look: { hair: 'black', top: 'white', legs: 'black', hat: 'crookDoctor', front: doctorsCoat, item: 'crookSoupBottle' },
      words: 'Your whole town has the purple hiccups, Your Majesty! I have been a doctor since breakfast. Forty coins?',
      thanks: 'One big spoon a day! It is not pea soup. Nobody said pea soup.', sorry: 'Nobody is ill? Then I was even quicker than I thought!',
      news: { yes: 'The new medicine is green, and there is a piece of ham in it.', no: "In the doctor's hat the guard found a spoon, a pea and a pot of glue." },
    },
    {
      id: 'fabian-duchess', name: 'Duchess Francesca of Frills', tone: 4, rank: 'noble',
      look: { hair: 'gold', top: 'pink', skirt: true, hat: 'crookDuchess', front: frills, item: 'crookFan' },
      words: 'My golden coach is stuck, Your Majesty! Lend me some coins. My wife, I mean my husband, pays back double!',
      thanks: 'How kind! I shall curtsy. Oh! My knee is not used to it.', sorry: 'Then a duchess must walk! In these boots! In these slippers!',
      news: { yes: 'The golden coach was a wheelbarrow. The duchess pushed it away herself.', no: "In the duchess's wig the guard found a razor and a pipe." },
    },
    {
      id: 'fabian-inspector', name: 'Inspector Ferdinand Fee', tone: -3, rank: 'court', mark: 'stamp',
      look: { hair: 'black', top: 'black', legs: 'stone', hat: 'crookInspector', front: officialChain, item: 'crookBill' },
      words: 'Every king pays king tax, Your Majesty! Fifty coins, today. The law is so new that only I have read it.',
      thanks: 'Here is your receipt. Please do not read it.', sorry: 'Then I must be very strict! Next time. From far away.',
      news: { yes: 'On the receipt stands: one fish, two onions. It is a shopping list.', no: "In the inspector's hat the guard found four coins of other kings." },
    },
    {
      id: 'fabian-monk', name: 'Brother Fidelis', tone: -4, rank: 'church', mark: 'bell',
      look: { hair: 'black', top: 'brown', skirt: true, hat: 'crookMonk', front: ropeBelt, item: 'lantern' },
      words: 'I have not spoken for ten years, Your Majesty! I tell that to everybody. Ten loaves for my silent brothers?',
      thanks: 'Bless you! We shall eat them loudly. Silently!', sorry: 'Then I say no more! For a minute.',
      news: { yes: 'The silent brothers were nine seagulls. They were not silent.', no: "In the monk's hood the guard found three rolls and a book of drinking songs." },
    },
    {
      id: 'fabian-fortune', name: 'Madame Fortuna Fog', tone: 3, mark: 'shimmer',
      look: { hair: 'black', top: 'purple', skirt: true, hat: 'crookFortune', front: necklaces, item: 'crookOnion' },
      words: 'I see a man who tricks you, Your Majesty. He has NO moustache! Bring six logs for my fire, and I see more.',
      thanks: 'I see wood! I see my own warm feet!', sorry: 'I knew that you would say yes! No! I knew that too.',
      news: { yes: 'The glass ball was an onion. Everybody cried when it was cut.', no: "In Madame Fog's turban the guard found the teapot of the castle." },
    },
    {
      id: 'fabian-children', name: 'Little Fritz and Franz', tone: 6, mark: 'hop',
      look: { animal: coatOfTwo },
      words: 'We are two poor little children in one coat, Your Majesty! I am the upper one. May we have ten loaves?',
      thanks: 'Thank you, uncle king! Franz is shy. He is a turnip. He is ASLEEP!', sorry: 'Then we both cry! Franz cries very quietly.',
      news: { yes: 'The lower child was a turnip, and the upper one was forty.', no: 'In the little cap the guard found a pipe and the key of an inn.' },
    },
    {
      id: 'fabian-ghost', name: 'Fitzgerald the Faded', tone: -6, mark: 'whoosh',
      look: { animal: sheetGhost },
      words: 'Whooo! I am the ghost of your grandfather, or your grandmother! Twelve loaves, or I walk here every night!',
      thanks: 'Whooo! And some butter! Whooo!', sorry: 'Whooo... ouch! Who has put a wall there?',
      news: { yes: 'The ghost left crumbs behind, and boot prints, size eleven.', no: 'In the hat under the sheet the guard found the washing of nine families.' },
    },
    {
      id: 'fabian-twin', name: 'Filbert Falseface', tone: 1.5,
      look: { hair: 'black', top: 'blue', legs: 'red', hat: 'crookTwin', front: checked, item: 'crookHandMirror' },
      words: 'I am the honest twin of Fabian Falseface, Your Majesty! Fifty coins, and I catch him. We are never in one room.',
      thanks: 'I shall find him! I know where I sleep. Where HE sleeps!', sorry: 'He will be so glad! Angry! He will be so angry!',
      news: { yes: 'The honest twin looked into his mirror, waved, and ran.', no: "In the twin's hat the guard found a second hat. In it stands: Fabian." },
    },
    {
      id: 'fabian-moon', name: 'His Brightness Fulgor of the Moon', tone: -2, rank: 'noble', mark: 'shimmer',
      look: { hair: 'black', top: 'stone', legs: 'stone', hat: 'crookMoon', front: moonCoat, item: 'crookMoonCheese' },
      words: 'I come from the moon, Your Majesty! Nobody has paid for it. Seventy coins, or it goes out in the morning!',
      thanks: 'You will have it every night! Not in the day. That costs more.', sorry: 'Then it goes out! Oh. It has not heard me.',
      news: { yes: 'The man from the moon rode home on a donkey. He went left.', no: "In the moon man's hat the guard found a candle and three cheese rolls." },
    },
    {
      id: 'fabian-king', name: 'King Fabulon the Only', tone: -0.5, rank: 'noble', mark: 'fanfare',
      look: { hair: 'black', top: 'red', skirt: true, hat: 'crookPaperCrown', front: cottonErmine, back: towel, item: 'crookRollingPin' },
      words: 'There is a mistake, Your Majesty! I am the king here, and you are me. May I have my chair and my chest back?',
      thanks: 'At last! Sit over there, please. And do not touch my crown, it is wet.', sorry: 'Then I go on being king at the inn!',
      news: { yes: 'For one hour the wrong king sat on the chair. He gave himself a purse.', no: 'In the paper crown the guard found ten name tags. On one stands: Fabian.' },
    },
  ].map((visit) => ({ ...visit, voice: FABIAN_VOICE, isLie: true }));

  // The last visit, only for a king who has seen through him often enough. The moustache is in his hand now.
  const TIRED_AFTER = 5; // noes
  const HIMSELF = {
    id: 'fabian-himself', name: 'Fabian Falseface', voice: FABIAN_VOICE, tone: 0,
    look: {
      hair: 'black', top: 'plaster', legs: 'brown', item: 'crookGlue',
      face: (brush) => { brush(4, 7, 5, 1, P.red[3]); brush(3, 7, 1, 1, P.pink[3]); }, // the sore lip
      front: (brush) => { brush(3, 10, 1, 7, P.brown[2]); brush(8, 10, 1, 7, P.brown[2]); draw(brush, 5, 14, ['bb', 'bB']); },
    },
    words: 'It is only me, Your Majesty. Fabian. My lip hurts, and I am tired of glue. Have you got honest work for me?',
    thanks: 'You will not be sorry! That was the first true thing I said this week.', sorry: 'I understand. I would not believe me either.',
    answers: { yes: 'Hire him', no: 'Send him off' },
    news: { yes: 'Fabian hung his moustache on a nail, and asked for a broom.', no: 'Fabian left by the front door, for the first time in his life.' },
  };

  // ================================================================ other people who lie
  Object.assign(HATS, {
    crookFeather(brush) {
      brush(-3, 1, 17, 2, P.teal[2]);
      brush(1, -3, 10, 4, P.teal[3]);
      brush(1, 0, 10, 1, P.gold[3]);
      draw(brush, -5, -9, ['..WWw.....', '.WWWWw....', 'WWwWWWw...', 'Ww..wWWw..', 'w....wWw..', '......Ww..', '......w...']);
    },
    crookPainted(brush) { HATS.pointed(brush, { capColor: 'gold' }); [[3, -1], [7, -3], [5, 1]].forEach(([x, y]) => brush(x, y, 2, 1, P.gold[4])); },
    crookFur(brush) {
      draw(brush, -1, -5, ['.dd......dd..', 'dDDd....dDDd.', 'dpDddddddDpd.', 'dDdddddddddDd', 'ddddddddddddD', 'dDdDdDdDdDdDD', 'DDDDDDDDDDDDe']);
      brush(-1, 2, 2, 6, P.brown[2]);
    },
    crookLily(brush) { brush(0, 0, 12, 2, P.leaf[2]); brush(0, 0, 12, 1, P.leaf[3]); draw(brush, 3, -5, ['..W.W..', 'W.IWI.W', 'IWIyIWI', '.IWyWI.', '..III..']); },
    crookRain(brush) { HATS.oilskin(brush); draw(brush, -2, -9, ['....WWWw....', '..WWWWWWw...', '.WWWWWWWWWw.', 'wWWWWWWWWWWw', '.wwwwwwwwww.', '..b...b..b..']); },
    crookNightcap(brush) { draw(brush, -4, -4, ['.....WrrWr..', '....rrWrrWrr', '...rWrrWrrWr', '..rrW.......', '.WWr........', 'WWWW........', 'wWWw........', '.ww.........']); },
  });
  Object.assign(ITEMS, {
    crookSpoonBag: held(11, 5, ['.S..S.S..', 'SsSSsSsS.', 'SsSs.sSsS', '.s.s.s.s.', '.s.s.s.s.', 'uUUUUUUUu', 'uUVUUUUuu', 'uUUyyUUuu', 'uUUygUUuu', 'uUUUUUUuu', '.uuuuuuu.']),
    crookBridge: held(11, 9, ['..sSs.....sSs.', '..sxs.....sxs.', 'SSSSSSSSSSSSSS', 'sxsssxsssxsssx', 'ss.....s.....s', 's...........xs', 'mmmmmmmmmmmmmm', '.FFF......FFF.']),
    crookGoldLog: held(11, 6, ['.yYyyyyyyg.', 'yYYYyyyygNN', 'YnNnYyyygmN', 'YNnNYyyygNm', 'yYYYyyygNmN', '.gyyyyyggG.', '..y...g....', '......y....']),
    crookWoodSword: held(12, -4, ['...nN.', '..nnN.', '..nNN.', '..nNN.', '..nNN.', '..nNN.', '..nWN.', '..nWN.', '..nNN.', '..nNN.', '..nNN.', '..nNN.', '..nNN.', 'mMMMMm', '..MM..', '..MM..', '..MM..']),
    crookBiscuits: held(11, 8, ['..yYy..yYy..', '.yYnYyyYnYy.', '.gyyygyyyyg.', 'yYy.yYy.yYy.', 'YnYyYnYyYnYg', 'gyyggyyggyyg', 'SSSSSSSSSSSS', '.xxxxxxxxxx.']),
    crookFrogBottle: held(12, 3, ['...NN...', '...WW...', '..WccW..', '.WcccbW.', 'WcllccbW', 'WlWlWcbW', 'WlklkcbW', 'WllllLbW', 'WqqqlcbW', 'WllllbbW', '.WbbbbW.', '..WWWW..']),
    // The wolf on his leash. It stands on the floor and wears a ribbon.
    crookWolf: held(12, 9, [
      'K...............', '.K......x...x...', '..K.....sx.xs...', '...K....sssss...', '....K...skskss..', '.....K..ssssssk.', '..x...KrRrRFWF..', '..xs..rrRrr.p...', '..xssssssss.....', '...sssssssS.....', '...ssssssSS.....', '...sx.ss.sS.....', '...sx.sx.sS.....', '...sx.sx.sS.....', '...ss.ss.ss.....',
    ]),
    crookHanger: held(12, 1, ['....SS....', '...S..S...', '......S...', '.....S....', '....nn....', '..nnNNnn..', 'nn......NN', 'nNNNNNNNNm', '..........', 'Y........Y', '..........', 'Y...Y....Y', '..........', 'Y...Y....Y', '..........', 'Y..Y..Y..Y']),
    crookSafe: held(11, 6, ['...xxxx...', '..x....x..', 'XXXXXXXXXX', 'XsssssssxX', 'XsyYssyYxX', 'XsygssygxX', 'XsssyYssxX', 'XsssygssxX', 'XxxxxxxxxX', 'XXXXXXXXXX']),
    crookWateringCan: held(12, 8, ['..xx......SS', '.x..x....SSs', 'x.ssssss.s.b', 'x.SsssssS..b', 'x.SsssssS.b.', '.xSsssssx..b', '..Ssssssx.b.', '..xxxxxxx...']),
  });
  const wetToTheKnee = (brush) => { [[2, 18, 'c'], [7, 17, 'c'], [4, 16, 'b'], [9, 19, 'b']].forEach(([x, y, color]) => brush(x, y, 1, 2, INK[color])); brush(3, 20, 3, 1, P.blue[1]); brush(7, 20, 3, 1, P.blue[1]); };
  const pearls = (brush) => { [2, 3, 5, 7, 8].forEach((x, i) => brush(x, 11 + (i % 2), 1, 1, WHITE)); brush(5, 13, 1, 1, WHITE); brush(2, 17, 8, 1, P.gold[3]); };
  // Two men under a brown blanket. From the front they are nearly a horse.
  const blanketHorse = (brush) => draw(brush, -16, 1, [
    '.D.D.............', '.dDd.............', 'ddddDM...........', 'dkddDMM..........', 'dddddDMM.........', 'dddddDMM.........', 'dDddDDMM.........', '.DD.dDDddddddddD.', '....dddddddddddDD', '....ddFddddddddDD', '....dFFfdddddddDM', '....ddFdddWWddddM', '....dddddWWWWdddM', '....ddddddWWdddDM', '....DddddddddddD.', '....DD.DDDDD.DDD.', '.....hh.....hh...', '.....hh.....hh...', '.....hh.....hh...', '.....hh.....hh...', '....KKK....KKK...', '...KKKK...KKKK...',
  ]);
  const pillowOnBack = (brush) => draw(brush, -7, 9, ['.WWWWWWw', 'WWWWWWWw', 'WbWWbWWw', 'WWWWWWWw', 'WWbWWbWw', 'WWWWWWWw', '.wwwwwww']);
  const paintedHands = (brush) => { [[0, 14], [10, 15], [3, 12], [6, 14], [4, 17]].forEach(([x, y]) => brush(x, y, 2, 1, P.gold[4])); };
  const tornShawl = (brush) => { draw(brush, 0, 10, ['sSssSsssSssx', '.sssSssSssx.', '..ssSsssx...', '...s.sx.....']); draw(brush, 6, 17, ['oo', 'oO']); };
  const whistleAndChain = (brush) => { brush(4, 10, 1, 4, WHITE); draw(brush, 5, 13, ['YYy', 'YGy']); brush(2, 16, 8, 1, P.gold[3]); };
  const flourSpots = (brush) => [[3, 11], [7, 13], [5, 16], [2, 15]].forEach(([x, y]) => brush(x, y, 2, 1, WHITE));
  const tape = (brush) => { [2, 8].forEach((x) => { brush(x, 10, 1, 7, P.gold[4]); [11, 13, 15].forEach((y) => brush(x, y, 1, 1, P.red[2])); }); };
  const manyKeys = (brush) => { brush(2, 16, 8, 1, P.stone[1]); [2, 5, 8].forEach((x) => draw(brush, x, 17, ['yy', 'yy', 'y.', 'yy'])); };

  const LIARS = [
    {
      id: 'cellar-man', name: 'Kester Dampley', voice: 'ben', tone: -2.2, mark: 'hush',
      look: { skin: 'tan', hair: 'brown', top: 'warm', legs: 'stone', hat: 'cap', capColor: 'green', front: wetToTheKnee, item: 'lantern' },
      words: 'I have never been in your cellar, Your Majesty, and it is very damp there! May I dry it for fifty coins?',
      thanks: 'Good! I know the way. I mean, somebody will show me.', sorry: 'As you like. Mind the third step, it is loose.',
      news: { yes: 'Kester went down without a light. He knew every step.', no: "In Kester's cap the guard found your cellar key and a slice of ham." },
    },
    {
      id: 'spoon-lady', name: 'Lady Perpetua Pearl', voice: 'lilac', tone: -1.5, rank: 'noble', mark: 'pouch',
      look: { hair: 'red', style: 'bun', top: 'teal', skirt: true, hat: 'crookFeather', front: pearls, item: 'crookSpoonBag' },
      words: 'There is a thief here, Your Majesty! Eleven silver spoons are in my bag, I mean, are gone! Thirty coins to find them?',
      thanks: 'I shall look everywhere! Clink. That was my knee.', sorry: 'Then I must go! Clink, clink. New shoes.',
      news: { yes: 'At supper the whole court ate the soup with forks.', no: "In the lady's hat the guard found eleven spoons and a sugar bowl." },
    },
    {
      id: 'horse-dealer', name: 'Alwin Countwell', voice: 'gus', tone: 1.8, mark: 'horse-ask',
      look: { skin: 'tan', hair: 'gold', top: 'green', legs: 'brown', hat: 'straw', back: blanketHorse, item: 'scroll' },
      words: 'Three fine horses for forty coins, Your Majesty! They have ten legs, all together. They will pull your wood!',
      thanks: 'A good choice! Do not lift the blanket of the third one.', sorry: 'Then come, my dears. You too, Peter. I mean, horse!',
      news: { yes: 'The third horse took off its head and asked for the way home.', no: "In the dealer's hat the guard found a tail and a needle." },
    },
    {
      id: 'bridge-seller', name: 'Sylvia Steadman', voice: 'marla', tone: 0.4,
      look: { hair: 'black', style: 'ponytail', top: 'orange', skirt: true, hat: 'beret', capColor: 'purple', item: 'crookBridge' },
      words: 'This bridge can be yours for fifty coins, Your Majesty! I have sold it four times, and everybody was happy with it!',
      thanks: 'You are the best owner it ever had. This week.', sorry: 'Then I ask the next king. He has not got it yet, I think.',
      news: { yes: 'Five people stand on your bridge. Each of them has a paper.', no: 'In her beret the guard found one bridge, on twelve papers.' },
    },
    {
      id: 'gold-maker', name: 'Magister Orlo Glint', voice: 'ambrose', tone: 1.6, mark: 'shimmer',
      look: { hair: 'white', style: 'long', top: 'purple', skirt: true, hat: 'crookPainted', front: paintedHands, item: 'crookGoldLog' },
      words: 'I turn wood into gold, Your Majesty! Bring me twelve logs. And one coin for soup, please, for I am very poor.',
      thanks: 'It will be gold by Friday! Do not touch it. Do not wash it.', sorry: 'Then I stay poor. It is a secret why.',
      news: { yes: 'The gold maker left with your logs. The gate is yellow where he touched it.', no: 'In his hat the guard found four logs and a wet brush.' },
    },
    {
      id: 'dragon-hero', name: 'Sir Hartmut Stout', voice: 'stranger', tone: -3.4, rank: 'noble', mark: 'armour',
      look: { build: 'round', hair: 'brown', top: 'stone', legs: 'stone', hat: 'helmet', tabard: true, back: pillowOnBack, item: 'crookWoodSword' },
      words: 'I fought a dragon for you on Monday, Your Majesty! I was in bed all Monday. Forty coins for a new sword?',
      thanks: 'To the dragon! Which way is the other way?', sorry: 'Then I shall fight nobody. As always.',
      news: { yes: 'The hero did not buy a sword. He bought a second pillow.', no: "In the hero's helmet the guard found a bread roll and warm socks." },
    },
    {
      id: 'silent-husband', name: 'Mother Agnes Hush', voice: 'henny', tone: -2.3,
      look: { build: 'old', hair: 'grey', top: 'brown', skirt: true, hat: 'scarf', scarf: 'stone', front: tornShawl, item: 'basket' },
      words: 'My husband has lost his voice and cannot say a word, Your Majesty. He says that we need ten loaves!',
      thanks: 'He says thank you! With his hands. Very loudly.', sorry: 'He says that you are mean! I mean, he looks it.',
      news: { yes: 'The man without a voice sells your bread. You can hear him from the tower.', no: 'In her scarf the guard found a list: Monday no voice, Tuesday no legs.' },
    },
    {
      id: 'holiday-man', name: 'Kasimir Goldwater', voice: 'basil', tone: -0.7, mark: 'whistle',
      look: { hair: 'orange', top: 'gold', legs: 'white', hat: 'tall', front: whistleAndChain, item: 'craftsShovel' },
      words: 'Sixty coins, Your Majesty, if your people come on holiday with me! They only need a shovel and a lamp.',
      thanks: 'Wonderful! The rest begins at four in the morning.', sorry: 'Then I must dig my holiday alone!',
      news: { yes: 'The guests went on holiday, two by two, down a ladder.', no: "In Kasimir's hat the guard found a bill for twenty shovels." },
    },
    {
      id: 'warm-coins', name: 'Melchior Crisp', voice: 'quill', tone: 5.2, mark: 'coin1',
      look: { skin: 'brown', hair: 'black', top: 'red', legs: 'brown', apron: true, hat: 'baker', front: flourSpots, item: 'crookBiscuits' },
      words: 'Thirteen new gold coins for your old bell, Your Majesty! They are still warm. Please do not bite them.',
      thanks: 'A pleasure! Keep them dry, and away from mice.', sorry: 'Then I eat them myself. KEEP them! I keep them!',
      news: { yes: 'The bell left on a cart. Nobody knows when it is noon now.', no: "In Melchior's hat the guard found gold paint and a rolling pin." },
    },
    {
      id: 'young-water', name: 'Nerissa Clearwell', voice: 'mira', tone: 2.2, mark: 'frog-ask',
      look: { hair: 'gold', style: 'long', top: 'blue', skirt: true, hat: 'crookLily', item: 'crookFrogBottle' },
      words: 'This water makes you young, Your Majesty! I have sold it for a hundred years, and I am fifty. Forty coins?',
      thanks: 'Only small sips, or you will need a cradle!', sorry: 'As you like. Come, Lars. That is the water. Not the frog.',
      news: { yes: 'The water of youth comes from the duck pond. The ducks are very old.', no: 'In her hat the guard found a frog. He wants his pond back.' },
    },
    {
      id: 'wolf-man', name: 'Ulf Fangley', voice: 'woody', tone: -2.8, mark: 'hound-ask',
      look: { skin: 'tan', hair: 'black', top: 'brown', legs: 'black', hat: 'crookFur', item: 'crookWolf' },
      words: 'Bad wolves are coming, Your Majesty! I know it, I feed them. Six loaves and twenty coins, and they all go away!',
      thanks: 'You heard the king, Rosie! We go! Good girl!', sorry: 'Then be afraid! Rosie, look bad. No, not the paw.',
      news: { yes: 'The bad wolves left the town in a line, behind a man with a loaf.', no: "In Ulf's hat the guard found a dog brush and a red ribbon." },
    },
    {
      id: 'fine-tailor', name: 'Tibault Threadneedle', voice: 'robin', tone: -3.6, rank: 'court',
      look: { hair: 'black', style: 'curly', top: 'rose', legs: 'black', hat: 'beret', capColor: 'black', front: tape, item: 'crookHanger' },
      words: 'Only clever people can see this coat, Your Majesty! What colour is it? I have forgotten to look. Fifty coins?',
      thanks: 'It fits like air! Do not sit near a window.', sorry: 'Then I hang it up again. Where is it? Ah. No.',
      news: { yes: 'The king wore his fine new coat on the balcony. It was a cold day.', no: 'In his beret the guard found nothing. It was a very fine scarf, he said.' },
    },
    {
      id: 'safe-keeper', name: 'Dorothea Lockhart', voice: 'tilda', tone: -1.8, mark: 'chest',
      look: { hair: 'brown', style: 'topBun', skin: 'brown', top: 'stone', skirt: true, hat: 'beret', capColor: 'blue', front: manyKeys, item: 'crookSafe' },
      words: 'Give me your gold, Your Majesty, and I hide it well! Nobody has ever found the last chest. Not even its king.',
      thanks: 'It will be so safe that you will never see it!', sorry: 'Then it stays here, where YOU can find it? How careless!',
      news: { yes: 'Your gold is in a safe place now. Nobody can say in which one.', no: 'In her hat the guard found nine keys, and three coins that stick to honey.' },
    },
    {
      id: 'rain-maker', name: 'Ilse Raincloud', voice: 'hazel', tone: 2.8, mark: 'whoosh',
      look: { skin: 'dark', hair: 'black', style: 'braids', top: 'blue', legs: 'gold', hat: 'crookRain', item: 'crookWateringCan' },
      words: 'I make the rain, Your Majesty! Last week I was ill, so it rained by itself. Seven loaves, and it stays dry!',
      thanks: 'Dry it is! But take an umbrella, only for the look.', sorry: 'Then it will rain! One day. When it wants to.',
      news: { yes: 'The rain maker left in the rain. She held the bread over her head.', no: 'In her hat the guard found a small watering can. It was still dripping.' },
    },
  ].map((visit) => ({ ...visit, isLie: true }));

  // ================================================================ people who only look like liars
  Object.assign(HATS, {
    crookBlackHood(brush) {
      brush(1, -2, 10, 12, P.black[1]);
      brush(2, -3, 7, 1, P.black[2]);
      brush(0, 5, 12, 6, P.black[1]);
      brush(1, -2, 3, 9, P.black[2]);
      brush(4, 4, 6, 3, P.black[0]);
      [[5, 5], [8, 5]].forEach(([x, y]) => { brush(x - 1, y, 2, 2, WHITE); brush(x, y, 1, 2, OUTLINE); });
      brush(4, 8, 5, 1, P.red[3]); // a stitched smile
    },
    crookLowBrim(brush) { brush(-3, 3, 18, 2, P.black[1]); brush(1, -3, 10, 6, P.black[1]); brush(2, -3, 4, 6, P.black[2]); brush(1, 1, 10, 2, P.stone[1]); },
    crookVeil(brush) {
      brush(-2, 0, 16, 2, P.black[1]);
      brush(1, -3, 10, 3, P.black[2]);
      draw(brush, 3, -8, ['...R...', '..RrR..', '.RrrrR.', '..RRR..', '...z...']);
      brush(2, 2, 9, 1, P.black[2]);
      [2, 4, 6, 8, 10].forEach((x) => brush(x, 3, 1, 1, P.black[2])); // the lace
    },
    crookTorn(brush) { draw(brush, -3, -4, ['......NNNN......', '....NNNnnNN.....', '....NnnnnnN.bb..', '....NnnMnnN.b...', '....RRRRRRR.....', '.NNNNNNNNNNNNN..', 'mm.mmmmm.mmmmmm.']); },
    crookSmoke(brush) { draw(brush, -2, -10, ['...ss.......', '..sSSs..ss..', '...ss..sSSs.', '....s...ss..', '...s...s....', '............', '...K..K..K..', '..KK.KK.KK.K', '..KKKKKKKKKK', '.KKKKKKKKKKK', '..KKKKKKKKK.']); },
  });
  Object.assign(ITEMS, {
    crookPurse: held(12, 9, ['..yy...', '.dyyd..', '..dd...', '.dddD..', 'ddWdDD.', 'dWdddDD', 'dddddDD', '.DDDDD.']),
    crookLongList: held(12, 2, ['FFFFFF', 'FKKKFf', 'FFFFFf', 'FKKFFf', 'FFFFFf', 'FKKKFf', 'FFFFFf', 'FKFFFf', 'FFFFFf', 'FKKKFf', 'FFFFFf', 'FKKFFf', 'FFFFFf', 'FKKKFf', 'FFFFFf', 'FKKFFf', 'FFFFFFF', '.fFKKFFf', '..ffffff']),
    crookPoison: held(12, 3, ['...NN...', '...VV...', '..VUUu..', '.VUUUUu.', 'VUWWWUUu', 'VWWWWWUu', 'VWkWkWUu', 'VUWWWUUu', 'VUWkWUUu', 'VUUUUUUu', '.uuuuuu.']),
    crookSpoonLock: held(12, 1, ['..SSS....', '.SsssS...', '.SsssS...', '..SSS....', '...s.....', '...s.....', '...s.....', '...s.....', '...s.xx..', '...sx..x.', '...yYYYYy', '...yYkkYg', '...yYYkYg', '...gggggg']),
    crookRaven: held(10, 0, ['....KKK..', '...KKWkK.', '...KKKKyy', '..KKKKK..', '.KjKKKK..', 'KjjKKK...', 'KjjKK....', 'KKKK.....', '..y.y....']),
    crookMap: held(11, 7, ['AffffffffA', 'fzzffffRfR', 'fzzfDfffRf', 'ffffDDfRfR', 'fbbfffDfff', 'ffbbbfffff', 'AffffbbffA', '.AAAAAAAA.']),
    crookKeg: held(12, 4, ['.......aY', '......Yo.', '.....n...', '....n....', '.RrrrrR..', 'RrrrrrrQ', 'xxxxxxxx', 'RrWWWrrQ', 'RWkWkWrQ', 'RrWWWrrQ', 'xxxxxxxx', 'RrrrrrrQ', '.QQQQQQ.'].map((row) => row.replaceAll('Q', 'q'))),
    crookCheeseAxe: held(11, -4, ['..........SSS', '.......nNSSSS', '.......nNSSSs', '.......nNSSSs', '.......nN.SSs', '.......nN....', '.......nN....', '.......nN....', '.......nN....', '.......nN....', '.......nN....', '.....yyyN....', '...yyYYYy....', '.yyYYgYYy....', 'yYYYYYYgy....', 'gggggggggg...', 'yYgYYYYYyg...', 'yYYYYgYYyg...', 'gggggggggg...']),
  });
  const cheeseApron = (brush) => { brush(3, 13, 6, 8, P.white[3]); brush(3, 13, 2, 8, WHITE); [[5, 15], [7, 18]].forEach(([x, y]) => brush(x, y, 2, 1, P.gold[3])); };
  const stripes = (brush) => { [11, 13, 15].forEach((y) => brush(2, y, 8, 1, P.black[1])); };
  const washingSack = (brush) => draw(brush, -13, 6, ['...rr.bb.....', '...rW.bW.....', '....FFFFF....', '...FfffffA...', '..FffffffAA..', '.FffffffffAA.', '.FfffffffffA.', 'FfffffffffAA.', 'FffffffffffAA', 'FffffffffffAA', '.ffffffffffA.', '.AffffffffAA.', '..AAAAAAAAA..']);
  const thiefMask = (brush) => { brush(2, 4, 9, 4, P.black[1]); [[4, 5], [7, 5]].forEach(([x, y]) => { brush(x, y, 2, 2, WHITE); brush(x + 1, y, 1, 2, OUTLINE); }); };
  const pegLeg = (brush) => { brush(7, 18, 5, 6, P.wood[1]); brush(8, 18, 2, 6, P.wood[4]); brush(10, 18, 1, 6, P.wood[2]); brush(2, 12, 8, 1, WHITE); brush(2, 14, 8, 1, WHITE); };
  const wart = (brush) => { draw(brush, 9, 6, ['LL', '.L']); brush(4, 7, 1, 1, P.leaf[1]); brush(4, 9, 1, 1, WHITE); };
  const nightCloak = (brush) => { brush(-1, 9, 13, 13, P.black[1]); brush(0, 10, 3, 12, P.black[2]); brush(2, 8, 9, 3, P.black[2]); brush(5, 11, 2, 2, P.gold[3]); };
  const upTurnedNose = (brush) => { HATS.crookNoseOnly(brush); };
  HATS.crookNoseOnly = (brush) => { FACES.glasses(brush, {}); draw(brush, 8, 5, ['.rrrr.', 'raarrr', 'rarrrR', 'rrrrrR', '.rrRR.']); };
  const bundle = (brush) => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach((i) => brush(-8 + i, 1 + i, 1, 2, P.wood[3])); draw(brush, -13, 1, ['..RR....', '.rrrR...', 'rWrrrR..', 'rrrWrR..', 'rrrrrR..', '.RWRR...', '..RR....']); };
  const patches = (brush) => { draw(brush, 2, 12, ['ooo', 'oOo', 'ooo']); draw(brush, 7, 14, ['bb', 'bB']); };
  const oddBoots = (brush) => { brush(2, 21, 4, 3, P.red[2]); brush(7, 21, 4, 3, P.leaf[2]); };
  const singed = (brush) => { [[3, 11], [7, 12], [5, 15], [8, 16]].forEach(([x, y]) => { brush(x, y, 2, 2, P.black[1]); brush(x, y, 1, 1, P.orange[3]); }); };

  // Grugg: a hill of brown fur with a new bench under one arm.
  const grugg = (layer, pose) => {
    const step = swingOf(pose);
    const fur = P.brown;
    [[13 - step, 1], [25 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 43, 7, 6, fur[tone]); layer.rect(x, 48, 9, 2, P.skin[tone]); });
    layer.blob(23, 33, 13, 14, fur, 0.05);
    layer.blob(25, 19, 10, 9, fur, 0.1);
    for (let i = 0; i < 34; i += 1) { const x = 12 + Math.floor(noiseAt(i, 1, 9) * 22); const y = 24 + Math.floor(noiseAt(i, 2, 9) * 20); layer.rect(x, y, 1, 2, fur[noiseAt(i, 3, 9) > 0.5 ? 1 : 3]); }
    const brush = brushOn(layer);
    draw(brush, 21, 13, ['MMMM.MMMMM', '.MMM.MMMM.', '.WWW..WWW.', '.WkW..WkW.', '.WkW..WkW.', '....dd....', '...dddd...']);
    if (pose.eyesClosed) { layer.rect(22, 15, 3, 3, fur[2]); layer.rect(27, 15, 3, 3, fur[2]); }
    layer.rect(22, 22, 9, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : fur[0]);
    layer.rect(22, 20, 2, 3, WHITE);
    layer.rect(29, 20, 2, 3, WHITE);
    draw(brush, 14, 8, ['...p.....', '..pyp....', '...pz....', '....z....']); // somebody has given him a flower
    draw(brush, 9, 35, ['nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn', 'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNm', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmM', '..Nm.....................Nm....', '..Nm.....................Nm....', '..Nm.....................Nm....', '..Nm.....................Nm....']);
    layer.rect(28, 30, 6, 5, fur[3]);
    layer.rect(28, 33, 6, 5, fur[2]);
    [28, 30, 32].forEach((x) => layer.rect(x, 38, 1, 1, P.plaster[4]));
  };

  const HONEST = [
    {
      id: 'masked-cheese', name: 'Black Bartel', voice: 'bear', tone: 2, mark: 'chop',
      look: { build: 'round', skin: 'light', hair: 'black', top: 'black', legs: 'black', hat: 'crookBlackHood', front: cheeseApron, item: 'crookCheeseAxe' },
      words: 'Do not mind the mask and the axe, Your Majesty. The cheese smells! Try a piece first. May I build a stall?',
      thanks: 'Mild on the left, strong on the right. Very strong behind me.', sorry: 'Then keep the piece. It was a present.',
      news: { yes: 'The man with the axe cut forty slices, all the same.', no: 'Black Bartel left. The piece of cheese was very good.' },
    },
    {
      id: 'sack-man', name: 'Snatch Pickett', voice: 'robin', tone: -1.2, mark: 'pouch',
      look: { hair: 'brown', top: 'white', legs: 'black', hat: 'cap', capColor: 'black', front: stripes, face: thiefMask, back: washingSack, item: 'crookPurse' },
      words: 'This is your purse, Your Majesty. It lay at the gate. Fifty coins are in it, and one hole. Count them, please!',
      thanks: 'All nine? Good! The sack? That is my washing. Look, socks!', sorry: 'Not yours? Then I put it back where it was.',
      news: { yes: 'The man with the sack has also mended the hole in your purse.', no: 'Your purse lies at the gate again. Everybody walks around it.' },
    },
    {
      id: 'peg-leg', name: 'Peg-Leg Petronella', voice: 'witch', tone: 3, mark: 'row',
      look: { skin: 'tan', hair: 'red', style: 'braids', top: 'red', legs: 'blue', hat: 'bandana', capColor: 'black', front: pegLeg, face: (brush) => FACES.patch(brush), item: 'crookLongList' },
      words: 'I was a pirate, Your Majesty. Here is a list of all that I took, with your spoon. May I stay and work it off?',
      thanks: 'I start with number one: a very heavy anchor. Sorry!', sorry: 'I understand. I put your no on the list, too.',
      news: { yes: 'The old pirate scrubs the harbour steps. She sings, but quietly.', no: 'The old pirate left her spoon money at the gate, and hopped away.' },
    },
    {
      id: 'poison-woman', name: 'Morgana Blackpot', voice: 'witch', tone: 0, mark: 'cat-ask',
      look: { skin: 'green', hair: 'black', style: 'long', top: 'black', skirt: true, hat: 'pointed', capColor: 'black', face: wart, item: 'crookPoison' },
      words: 'This is poison, Your Majesty! It says so, in big letters. It is for your rats. Thirty coins, but only if it works.',
      thanks: 'Good. Wash your hands. Wash them again!', sorry: 'As you like. Say hello to the rats. There are many.',
      news: { yes: 'The woman with the poison put up signs for the children first.', no: 'The rats have heard your answer. They clapped with their small hands.' },
    },
    {
      id: 'lock-man', name: 'Jasper Nightly', voice: 'stranger', tone: -4.6, mark: 'hush',
      look: { hair: 'black', top: 'black', legs: 'black', hat: 'crookLowBrim', front: nightCloak, item: 'crookSpoonLock' },
      words: 'Psst! Your lock opens with a spoon, Your Majesty. Look! And I have shut it again. A new one for thirty coins?',
      thanks: 'Psst. Here are all the keys. No, I have kept none. Count!', sorry: 'Psst. Then please count your spoons.',
      news: { yes: 'The gate has a new lock. The guard has locked himself out twice.', no: 'The gate still opens with a spoon. A small one is enough.' },
    },
    {
      id: 'grugg', name: 'Grugg', voice: 'giant', tone: 0, mark: 'step1',
      look: { animal: grugg },
      words: 'Grugg look bad. Grugg sat on king bench, bench broke. Grugg make new bench! Can Grugg eat and live here?',
      thanks: 'King good! Grugg not hug. Grugg learned that.', sorry: 'Grugg sad. Grugg leave bench. Bench still good.',
      news: { yes: 'Grugg moved in by the river. The new bench holds eleven people.', no: 'Grugg went back into the wood. The new bench stands at the gate.' },
    },
    {
      id: 'bad-news', name: 'Corva Grimwald', voice: 'marla', tone: -5, mark: 'raven-ask',
      look: { skin: 'light', hair: 'black', style: 'long', top: 'black', skirt: true, hat: 'crookVeil', item: 'crookRaven' },
      words: 'I only bring bad news, Your Majesty, so nobody lets me in. Your mill roof has a hole. Go and look! Six logs?',
      thanks: 'You are welcome. I also have a cold for you. No? Good.', sorry: 'It will rain on Thursday. That was the other news.',
      news: { yes: 'There was a hole in the mill roof, as big as a pig.', no: 'It drips into the mill. The miller works in a bath tub.' },
    },
    {
      id: 'real-nose', name: 'Nestor Nosegay', voice: 'gus', tone: 3, mark: 'sneeze',
      look: { hair: 'orange', style: 'bald', top: 'leaf', legs: 'warm', hat: 'crookNoseOnly', back: bundle, front: patches, item: 'soupless' },
      words: 'The nose is real, Your Majesty. Pull it! Ouch. We are nine, and our house burnt down. Will you give us seven loaves?',
      thanks: 'Everybody in! And no, small Anna, not everybody may pull it.', sorry: 'Then we walk on. The nose goes first, as always.',
      news: { yes: 'Nine tired people came in at the gate, behind one big nose.', no: 'Nine people walked on in the rain. The nose was already cold.' },
    },
    {
      id: 'treasure-map', name: 'One-Eyed Walburga', voice: 'henny', tone: -5, mark: 'mapopen',
      look: { build: 'old', skin: 'tan', hair: 'white', style: 'braids', top: 'leaf', legs: 'brown', hat: 'crookTorn', face: (brush) => FACES.patch(brush), front: oddBoots, item: 'crookMap' },
      words: 'I do not sell my treasure map, Your Majesty! Give me six loaves for the way, and we share. It may be nothing.',
      thanks: 'Half for you, half for me, and the boots are mine!', sorry: 'Then I go hungry. The treasure is used to waiting.',
      news: { yes: 'Walburga marched off with six loaves and two different boots.', no: 'Walburga sits at the road and turns her map round and round.' },
    },
    {
      id: 'bang-man', name: 'Boris Bangwell', voice: 'dwarf', tone: 1, mark: 'treefall',
      look: { hair: 'black', top: 'orange', legs: 'black', hat: 'crookSmoke', face: (brush) => FACES.soot(brush), front: singed, item: 'crookKeg' },
      words: 'I blow things up, Your Majesty! I say it BEFORE, not after. A rock blocks your road. Twenty coins? Hold your ears!',
      thanks: 'WHAT? Yes? Good! Everybody behind the wall!', sorry: 'WHAT? No? Then I put it out. Where is my water? Quick!',
      news: { yes: 'BANG. All the windows said good morning at the same time.', no: 'The rock still lies on the road. The carts have to climb over it.' },
    },
  ];
  ITEMS.soupless = held(11, 9, ['..s.s.....', '...s.s....', 'xxxxxxxx..', 'XSssssxXx.', 'XSssssxX.x', '.XSsssX.x.', '..XXXX....']); // an empty pot that is still warm

  const CROOKS = new Map([...DISGUISES, HIMSELF, ...LIARS, ...HONEST].map((visit) => [visit.id, visit]));

  // ================================================================ the captains of the king's own ships
  Object.assign(HATS, {
    captainRollo(brush) {
      draw(brush, -4, -6, ['......KKKK.........', '....KKjjKKKK.......', '...KjjjjjKKKK...KK.', '.KKKjjWjWjKKKKKKKK.', 'KKjjjjjWjjKKKKKKK..', 'yyyyyyyyyyyyyyyyy..', '.KKKKKKKKKKKKKKK...']);
      // A beard that is so big that a small ship lives in it.
      draw(brush, -2, 7, ['.rr......rrr..', 'rrrrr..rrrrrr.', 'rrrrrrrrrrrrrr', 'RrrrWrrrrrrrrR', 'RrrrWWrrrrrrRR', 'rRrrWWWrrrrrRr', '.RrmmmmmrrrRR.', '.RRrmmmrrrRr..', '..RRrrrrrRR...', '...rRRRRRr....', '....R.RR......']);
    },
    captainOdd(brush) {
      brush(-1, 0, 14, 2, P.teal[1]);
      brush(1, -3, 10, 3, P.teal[2]);
      draw(brush, -3, -9, ['.....bbbb.......', 'c..bbccccbb.....', 'cb.bccccccWkb...', '.cbbccccccckb...', 'cb.bbccccccbb...', 'c...WWWWWWb.....', '......cc........']); // the fish chose this place itself
    },
    captainZenobia(brush) {
      HATS.turban(brush, { capColor: 'red' });
      draw(brush, 5, -10, ['..tc..', '.tcbt.', '.tbBt.', '..tt..', '..z...']);
      [[1, 9], [1, 10]].forEach(([x, y]) => brush(x, y, 2, 1, P.gold[4]));
    },
  });
  Object.assign(ITEMS, {
    captainAnchor: held(11, -2, ['...SSS...', '..S...s..', '...SSs...', '.nNNNNNm.', '....s....', '....s....', '....s....', '....s....', '....s....', '....s....', '....s....', 'S...s...s', 'Ss..s..ss', 'SSs.s.sss', '.SSsssss.', '..SSsss..', '....s....']),
    captainShell: held(11, 3, ['....II....', '..IIppI...', '.IpppQpI..', 'IppQQppQI.', 'IpQFFQpQp.', 'IpQFAFQpp.', '.IpQFFFpQ.', '..IppppQ..', '...IQQQ...', '....Q.....']),
    captainKnotRope: held(12, 7, ['.nnn...', 'n.N.n..', 'nN.Nn..', '.nnn...', '..n....', '.nnn...', 'nNnNn..', '.nnn...', '..n....', '.nnn...', 'nNnNn..', '.nnn...', '..n....', '...n...']),
    captainScale: held(12, 2, ['......y......', '.yyyyyYyyyyy.', '.g....y....g.', 'g.g...y...g.g', 'g.g...y...g.g', 'YYY...y...sss', 'yYy...y...sss', 'yyyyy.y.gyyyy', '.ggg..y..ggg.', '......y......', '......y......', '......y......', '.....yyy.....']),
  });
  const lifeRing = (brush) => draw(brush, -1, 10, ['....rrWWWrr...', '..rrrWWWWrrr..', '.rrr.....rrrr.', '.WW.......WWW.', '.WWW.....WWWw.', '..rrrWWWWrrr..', '....rRWWwRR...']);
  const goldButtons = (brush) => { [[4, 12], [7, 12], [4, 15], [7, 15]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); };
  const goldLace = (brush) => { draw(brush, 1, 10, ['yY..Y..Yyy', 'YyYyYyYyYy', '.y.Y.Y.y..']); [18, 20].forEach((y) => { for (let x = 1; x < 11; x += 2) brush(x, y, 1, 1, P.gold[4]); }); brush(1, 22, 10, 1, P.gold[3]); };
  const seaweed = (brush) => { [[1, 10, 8], [3, 11, 5], [9, 10, 9]].forEach(([x, y, long]) => { for (let i = 0; i < long; i += 1) brush(x + (i % 4 < 2 ? 0 : 1), y + i, 1, 1, P.leaf[i % 3 ? 2 : 3]); }); draw(brush, 5, 13, ['.a.', 'aoa', 'a.a']); };

  // Each of them can be known: Keel counts everything and is right, Thunderbeard says that all is safe, Mackerel listens
  // to the sea, and Goldlace smells gold.
  const CAPTAINS = {
    keel: { name: 'Captain Prudence Keel', voice: 'tilda', tone: -0.6, rank: 'court', mark: 'shipbell', look: { hair: 'grey', style: 'bun', top: 'blue', legs: 'white', hat: 'captain', front: lifeRing, face: (brush) => FACES.glasses(brush, {}), item: 'captainKnotRope' } },
    thunderbeard: { name: 'Captain Rollo Thunderbeard', voice: 'captain', tone: -2, rank: 'court', mark: 'shipbell', look: { build: 'round', skin: 'tan', hair: 'red', top: 'green', legs: 'black', hat: 'captainRollo', front: goldButtons, item: 'captainAnchor' } },
    mackerel: { name: 'Captain Odd Mackerel', voice: 'captain', tone: 2.5, rank: 'court', mark: 'gull', look: { hair: 'white', style: 'long', top: 'teal', legs: 'teal', hat: 'captainOdd', front: seaweed, item: 'captainShell' } },
    goldlace: { name: 'Captain Zenobia Goldlace', voice: 'marla', tone: -2, rank: 'court', mark: 'coin2', look: { skin: 'dark', hair: 'black', style: 'long', top: 'purple', skirt: true, hat: 'captainZenobia', front: goldLace, item: 'captainScale' } },
  };
  const OFFERS = [
    {
      id: 'storm-knee', who: 'keel',
      words: 'My knee says storm in three days, Your Majesty. It has never been wrong. Eight logs to make the ships strong?',
      thanks: 'Good. Every rope twice, and every knot three times.', sorry: 'Then we must hope. I do not like hope. It has no numbers.',
      news: { yes: 'The ships in the harbour wear new beams, like belts.', no: "The captain's knee has said it again, a little louder." },
    },
    {
      id: 'homesick', who: 'keel', answers: { yes: 'Let him go', no: 'He sails' },
      words: 'My best sailor cries into the soup, Your Majesty. He misses his goat. Shall he go home, or sail and earn?',
      thanks: 'He has packed already. The soup will need salt now.', sorry: 'Then I sit next to him at supper. With a towel.',
      news: { yes: 'A sailor ran up the hill. Something on top said MEH.', no: 'The ship sailed on time. One man looked back until it was dark.' },
    },
    {
      id: 'rocks', who: 'keel', answers: { yes: 'Save them', no: 'Save cloth' },
      words: 'Four people sit on the rocks, Your Majesty. We have room for them, or for our cloth. Another ship may come. Or not.',
      thanks: 'The cloth is in the sea. Four wet people say thank you.', sorry: 'We have left them bread and a lamp. I did not wave.',
      news: { yes: 'Four people came in from the sea, in blankets.', no: 'The cloth came home dry. Nobody on the ship has talked since.' },
    },
    {
      id: 'small-hole', who: 'keel',
      words: 'My ship has a small hole, Your Majesty. Four boards now, or a big hole in two weeks. I have drawn a picture of it.',
      thanks: 'Four boards, sixteen nails. I have brought the nails.', sorry: 'Then I count the fish that come in. One. Two.',
      news: { yes: 'The small hole is shut. A small fish is a little offended.', no: 'In the hole of the ship sits a cork now, and on it a sailor.' },
    },
    {
      id: 'fog', who: 'thunderbeard',
      words: 'I know a shortcut through the fog, Your Majesty! Completely safe! I lost only one ship there. Or three! Shall I?',
      thanks: 'HA! Who needs eyes? Full speed!', sorry: 'The long way, then! With a view! Boring, but wet!',
      news: { yes: 'A ship sailed into the fog. One could hear it laugh for a long time.', no: 'Captain Thunderbeard took the long way, and yawned at every wave.' },
    },
    {
      id: 'whale', who: 'thunderbeard', answers: { yes: 'Pay her', no: 'Push past' },
      words: 'A whale sleeps across the bay, Your Majesty! She wants nine loaves to move. Or we push past her! We are late!',
      thanks: 'Nine loaves for one yawn! I have seen her teeth. She has none!', sorry: 'HA! Hold on to your hats! Tickle her, boys!',
      news: { yes: 'The whale ate nine loaves and moved one whole whale to the left.', no: 'The ships went past the whale on their toes, and sold everything in time.' },
    },
    {
      id: 'race', who: 'thunderbeard', ships: 2,
      words: 'Keel says that her ship is faster than mine, Your Majesty! A race! Twenty coins for flags! The pier is strong, is it?',
      thanks: 'To the flags! Where are the brakes? Has a ship got brakes?', sorry: 'Then I race alone, and win!',
      news: { yes: 'Two captains polish their ships and do not look at each other.', no: 'There is no race. Both captains say that they have won it.' },
    },
    {
      id: 'cheese-cannon', who: 'thunderbeard',
      words: 'My cannon shoots cheese to the next market, Your Majesty! Sixty coins! It flies only over the bed of one king!',
      thanks: 'FIRE! Oh, that was a big one. Who wants to look?', sorry: 'Then I must CARRY the cheese? Like a mouse?',
      news: { yes: 'Four big cheeses flew over the sea. The gulls turned round and followed.', no: 'The cheese cannon is full of flowers now. It looks ashamed.' },
    },
    {
      id: 'humming-crate', who: 'mackerel', answers: { yes: 'Open it', no: 'Back to sea' },
      words: 'We pulled a crate out of the sea, Your Majesty. It hums. It stops when I eat, so I gave it bread. Shall we open it?',
      thanks: 'Quietly now. It is in the middle of a song.', sorry: 'I sing it to sleep, and then I let it go.',
      news: { yes: 'The lid of the crate is loose. The humming has become louder.', no: 'The crate went back to sea. It hummed until nobody could see it.' },
    },
    {
      id: 'herrings', who: 'mackerel', answers: { yes: 'Let them be', no: 'Fish on' },
      words: 'The herrings say that our nets hurt, Your Majesty. If we rest for a week, they bring friends. Do we trust fish?',
      thanks: 'They nod. It is hard to see, but they nod.', sorry: 'I shall tell them. I must look away when I do.',
      news: { yes: 'The nets hang on the wall. There is soup again, without the fish.', no: 'The nets are full. Captain Mackerel says sorry to each fish.' },
    },
    {
      id: 'island-child', who: 'mackerel',
      words: 'A letter came in a bottle, Your Majesty. A child on a small island has no candles, and it is dark at four. Thirty coins?',
      thanks: 'I sail tonight. The waves know the way.', sorry: 'Then I send her my own candle. It is a short one.',
      news: { yes: 'A ship left with a hundred candles and one honey cake.', no: 'Far out at sea there is a small island that nobody can see at night.' },
    },
    {
      id: 'turtle', who: 'mackerel',
      words: 'I found an island that breathes, Your Majesty. It is a turtle. Three families want to build on it. It sleeps. Now.',
      thanks: 'They must build softly. No nails, only knots.', sorry: 'Good night, then, old island. Dream on.',
      news: { yes: 'On the turtle stand three huts, and nobody there wears shoes.', no: 'The turtle island sleeps alone, with a seagull on its nose.' },
    },
    {
      id: 'island-sale', who: 'goldlace', answers: { yes: 'Buy it', no: 'Leave it' },
      words: 'An island is for sale, Your Majesty! Sixty coins, two palms, and a man who says that nobody has asked him.',
      thanks: 'Yours! He can keep the second palm. For now.', sorry: 'A pity. The next king will not ask about the man.',
      news: { yes: 'Your flag stands on a small island. A man has hung his shirt on it.', no: 'A small island is still for sale. The man there has begun to smile.' },
    },
    {
      id: 'silk', who: 'goldlace',
      words: 'A ship with a black flag sells silk for almost nothing, Your Majesty! Other names are sewn into it. Seventy coins for us!',
      thanks: 'Quick, before it gets light! I mean, before the price goes up.', sorry: 'Clean hands, then. They are so empty.',
      news: { yes: 'The silk was sold by noon. On your new curtains stands: Hilda.', no: 'The ship with the black flag was gone before the sun came up.' },
    },
    {
      id: 'pepper', who: 'goldlace',
      words: 'Pepper costs nothing in the south, Your Majesty! Fifty coins now, a hill of gold later! If the crew does not sneeze.',
      thanks: 'I smell gold! Or is it already the... ah... no. Gold!', sorry: 'Then your soup stays boring, and so does your chest.',
      news: { yes: 'A ship went south with nine coins and forty handkerchiefs.', no: 'The soup tastes of soup. Captain Goldlace looked into it and sighed.' },
    },
    {
      id: 'biscuits', who: 'goldlace',
      words: 'One biscuit less a day for each sailor, Your Majesty, and we save fifty coins! They will not see it. Do not tell them!',
      thanks: 'Hush! If somebody asks, the mice were hungry.', sorry: 'As you wish. They will never know how good you are.',
      news: { yes: 'The biscuit tins on the ships rattle more than before.', no: 'Every sailor still has six biscuits. One of them keeps his for Sunday.' },
    },
  ];

  // ================================================================ the great questions
  // Two at the court and two from the town. The one on the left is for the yes, the one on the right is for the no.
  Object.assign(HATS, {
    askerTowerHair(brush) { draw(brush, 0, -9, ['...WWWWw...', '..WWWwWWw..', '..WwWWWWv..', '.WWWWwWWWw.', '.WwWWWWWwv.', '.bBbBbBbBb.', '.WWWwWWWWw.', 'WWWWWWWwWWv', 'WWwWWWWWWWv']); draw(brush, 8, -10, ['..W', '.Wn', 'Wn.', 'n..']); },
    askerSmallWig(brush) { draw(brush, -1, -2, ['..wWWWWWw....', '.WWWWWWWWw...', 'wWWwwwwwWw...', 'WWw..........', 'wWw..........', 'WWw..........', 'wWw..........', 'WWw..........', '.k...........', 'k.k..........']); },
    askerPaper(brush) { draw(brush, -1, -6, ['......F......', '.....FFf.....', '....FFfff....', '...FFfKfff...', '..FFKfffKff..', 'FFFFFFFFFffff', '.AAAAAAAAAAA.']); },
  });
  Object.assign(ITEMS, {
    askerTrumpet: held(12, 1, ['.....yYY', '....yYYg', '...yYyGg', '...yyygg', '..yyg.g.', '..yy....', '.yy.....', '.yy.....', 'yy......', 'yy......', 'yy......', 'yy......', 'yg......', 'yg......']),
    askerBigBook: held(10, 9, ['.ffffff.ffffff.', 'fFFFFFfFFFFFFf', 'fFKKKFfFKKFKFf', 'fFFFFFfFFFFFFf', 'fFKKFFfFKKKFFf', 'fFFFFFfFFFFFFf', 'RRRRRRRRRRRRRR', '.qqqqqqqqqqqq.']),
    askerHourglass: held(12, 6, ['nnnnnnn', '.WccccW', '.WyyycW', '..WyyW.', '...WW..', '..WyW..', '.WcyccW', '.WyyyyW', '.WyyyyW', 'nnnnnnn'].map((row) => row.padEnd(7, '.'))),
    askerPinwheel: held(12, -4, ['..rr...bb.', '..rrr.bbb.', '...rr.bb..', '....rBb...', '.yyyYYlll.', 'yyyy.Y.lll', '.....n....', '.....n....', '....n.....', '....n.....', '....n.....', '...n......', '...n......', '...n......', '..n.......', '..n.......', '..n.......', '.n........'], GUEST_CHILD_HAND),
  });
  const PEOPLE_WHO_ASK = {
    iffley: { name: 'Dame Honoria Iffley', voice: 'tilda', tone: -2.4, rank: 'court', look: { id: 'asker-iffley', hair: 'white', top: 'blue', skirt: true, hat: 'askerTowerHair', item: 'askerTrumpet', front: (brush) => { draw(brush, 1, 10, ['WwWwWwWwWw', '.wWwWwWwW.']); brush(4, 12, 3, 5, P.blue[4]); [19, 21].forEach((y) => brush(1, y, 10, 1, P.blue[4])); } } },
    butts: { name: 'Sir Barnard Butts', voice: 'ambrose', tone: -2.5, rank: 'court', look: { id: 'asker-butts', build: 'round', hair: 'white', style: 'bald', top: 'red', legs: 'black', hat: 'askerSmallWig', item: 'askerBigBook', face: (brush) => { brush(7, 4, 4, 1, P.gold[3]); brush(7, 7, 4, 1, P.gold[3]); brush(7, 5, 1, 2, P.gold[3]); brush(10, 5, 1, 2, P.gold[3]); }, front: (brush) => { [11, 13, 15].forEach((y) => brush(5, y, 1, 1, P.gold[4])); brush(3, 10, 5, 1, WHITE); } } },
    yester: { name: 'Granny Yester', voice: 'henny', tone: -0.6, look: { id: 'asker-yester', build: 'old', skin: 'brown', hair: 'grey', style: 'bun', top: 'purple', skirt: true, item: 'askerHourglass', face: (brush) => FACES.glasses(brush, { skin: 'brown' }), front: (brush) => { draw(brush, 0, 10, ['ototototototo'.slice(0, 12), '.otototototo'.slice(0, 11), '..ototototo', '...o.o.o.o']); } } },
    morrow: { name: 'Tom Morrow', voice: 'child', tone: 0, look: { id: 'asker-morrow', build: 'child', skin: 'light', hair: 'orange', style: 'spiky', top: 'leaf', legs: 'blue', hat: 'askerPaper', item: 'askerPinwheel', face: (brush) => { [[3, 7], [5, 8], [8, 7]].forEach(([x, y]) => brush(x, y, 1, 1, P.skin[2])); } } },
  };
  const COURT = ['iffley', 'butts'];
  const TOWN = ['yester', 'morrow'];
  const QUESTIONS = [
    {
      id: 'bridge', who: COURT, answers: { yes: 'Free', no: 'One coin' },
      left: 'We have a new bridge, Your Majesty! I want it free for everybody, rich and poor!',
      right: 'But a bridge needs new boards every year! Everybody who crosses it must pay a coin!',
      words: 'Poor people have no coin, Your Majesty. Shall the bridge be free?',
      thanks: 'Free! Come, Butts, we cross it twice!', sorry: 'One coin! I hold the box. And the pen. And the umbrella.',
      news: { yes: 'The bridge is free. The first one to cross it was a goose.', no: 'At the bridge stand a box, a man and a long queue.' },
    },
    {
      id: 'soldiers', who: COURT, answers: { yes: 'Sleep', no: 'Stand watch' },
      left: 'Your soldiers are so tired! They say good evening to the doors! Let them sleep!',
      right: 'No! Somebody must guard the wall at night, or robbers will come!',
      words: 'May the soldiers sleep tonight, Your Majesty?',
      thanks: 'Hush! They sleep already. Two of them are standing.', sorry: 'Eyes open, men! Both of them!',
      news: { yes: 'From the wall comes a deep and happy snoring.', no: 'Twelve soldiers stand on the wall. They hold each other up.' },
    },
    {
      id: 'cake', who: TOWN, answers: { yes: 'The oldest', no: 'The hungry' },
      left: 'There is only one cake left, dear king! I am eighty, and I want it so much!',
      right: 'But we children are hungry! We have waited since breakfast! Give it to us!',
      words: 'I am the oldest one in town. Shall I get the cake, dear king?',
      thanks: 'With a fork, please. I want it to last until Sunday.', sorry: 'Mmmf! Fank you! Mmmf!',
      news: { yes: 'The oldest woman in town ate a whole cake, very slowly, at a window.', no: 'The last cake was gone in nine seconds. It took four children.' },
    },
    {
      id: 'bell', who: TOWN, answers: { yes: 'Ring it', no: 'Keep quiet' },
      left: 'A child is lost in the fog, dear king! The great bell can call it home!',
      right: 'But the baker is sick and must sleep! If the bell rings, we get no bread!',
      words: 'Shall we ring the bell all night for the child, dear king?',
      thanks: 'Ding! Dong! Come home, little one!', sorry: 'Then we look with lamps. On tiptoe. Everybody!',
      news: { yes: 'The great bell rings. All windows have a light, and nobody sleeps.', no: 'The town looks for a child with forty lamps, and nobody shouts.' },
    },
    {
      id: 'oak', who: COURT, answers: { yes: 'Fell it', no: 'Leave it' },
      left: 'We need a hospital, Your Majesty! The only dry place is under the old oak tree!',
      right: 'But everybody loves that oak! Your grandparents kissed under it! Leave it alone!',
      words: 'Sick people need a dry house, Your Majesty. Shall we cut down the old oak?',
      thanks: 'I shall count its rings. And then I shall sit down for a moment.', sorry: 'Good. I have a heart in that tree. With initials.',
      news: { yes: 'The old oak fell. It was very quiet, and then all the birds spoke.', no: 'The oak may stay. The hospital looks for another place.' },
    },
    {
      id: 'share-bread', who: COURT, answers: { yes: 'Share it', no: 'Keep it' },
      left: 'The people in the next town are hungry, Your Majesty! They have no bread left!',
      right: 'But we have only enough for us! If we give half away, we have only half!',
      words: 'I can hear their stomachs from here, Your Majesty. Shall we share our bread?',
      thanks: 'The carts are ready! I baked a small letter into one loaf.', sorry: 'Then I lock the store, and I will not look out of the window.',
      news: { yes: 'Ten carts of bread rolled over the hill. The hill cheered.', no: 'The bread stays here. The road to the next town is very empty.' },
    },
    {
      id: 'brave-son', who: COURT, answers: { yes: 'The truth', no: 'A kind lie' },
      left: 'A mother asks if her son was brave at sea. He hid in a barrel, Your Majesty!',
      right: 'She has baked a cake for a hero! Tell her that he was brave! Let her be happy!',
      words: 'A lie is a lie, even a kind one. Shall we tell the mother the truth, Your Majesty?',
      thanks: 'I shall tell her gently. And I bring a handkerchief.', sorry: 'He fought like a lion! In a very round place.',
      news: { yes: 'The mother heard the truth, and cut the cake into very small pieces.', no: 'The town has a new hero. He goes red when somebody says barrel.' },
    },
    {
      id: 'wolf', who: TOWN, answers: { yes: 'Let him go', no: 'Lock him up' },
      left: 'We caught the wolf who ate the sheep. He has five little ones at home, dear king!',
      right: 'But he ate four sheep! One was my friend Susan! Lock him up!',
      words: 'His children wait for him. Shall we let the wolf go home, dear king?',
      thanks: 'Off you go, wolf! And eat your vegetables!', sorry: 'That was for Susan!',
      news: { yes: 'The wolf went home. At the edge of the wood he looked back.', no: 'The wolf sits in prison. He is polite, but he howls at supper.' },
    },
    {
      id: 'school', who: TOWN, answers: { yes: 'School', no: 'Harvest' },
      left: 'I never learned to read, dear king. I want the children to go to school this summer!',
      right: 'But we must bring in the harvest! The teacher has small arms! Without us it rots!',
      words: 'Reading helps for a whole life. Shall the children go to school, dear king?',
      thanks: 'I sit in the last row! What is the first letter?', sorry: 'To the field! A, B, C, WHEAT!',
      news: { yes: 'Forty children and one granny sit in the summer school.', no: 'The harvest is in. The books in the school have a spider.' },
    },
    {
      id: 'bread-thief', who: COURT, answers: { yes: 'Forgive him', no: 'The law' },
      left: 'A father stole a loaf for his hungry children, Your Majesty. He took no butter!',
      right: 'But stealing is against the law! If we forgive him, soon everybody will steal!',
      words: 'He did it only for his children. Shall we forgive him, Your Majesty?',
      thanks: 'I have told him. He could not say anything. I heard it well.', sorry: 'The law is the law. I wish that it had no children.',
      news: { yes: 'The father went home, with twelve loaves and a very red face.', no: 'A father sits in prison. The law sleeps well, but Sir Butts does not.' },
    },
    {
      id: 'poet-goats', who: TOWN, answers: { yes: 'The poet', no: 'The goats' },
      left: 'We have a warm room for the winter. I want it for a poor, cold poet, dear king!',
      right: 'But eleven goats are cold, too! And goats give milk! A poem gives no milk!',
      words: 'The poet writes about my youth. Shall he get the warm room, dear king?',
      thanks: 'He says: O king! Then he fell asleep. It is so warm.', sorry: 'Meh! That means thank you. Eleven times!',
      news: { yes: 'There is a light in the warm room, and somebody walks up and down.', no: 'Eleven goats moved into the warm room. The poet writes about the cold.' },
    },
    {
      id: 'clock', who: TOWN, answers: { yes: 'Set it right', no: 'Leave it' },
      left: 'The town clock is ten minutes slow, dear king! The bread is late every day!',
      right: 'But that is ten minutes more to play, every day! Everybody loves the slow clock!',
      words: 'A clock must tell the right time. Shall we set it right, dear king?',
      thanks: 'Tick! Finally. I have been early for thirty years.', sorry: 'Hooray! It is still not bedtime!',
      news: { yes: 'The clock is right. Everybody came ten minutes late to everything.', no: 'The clock stays slow, and the evening is a little longer.' },
    },
    {
      id: 'feast', who: COURT, answers: { yes: 'The feast', no: 'Save it' },
      left: 'I want one great feast, Your Majesty! With lamps in every tree and food for all!',
      right: 'But that will cost all our winter gold! Let us save it, or we have nothing later!',
      words: 'They will tell their grandchildren about it! Shall we pay for the feast, Your Majesty?',
      thanks: 'I dance with everybody! Butts, hold my trumpet!', sorry: 'I have put it in a sock, and the sock in a sock.',
      news: { yes: 'There were lamps in every tree. An owl asked for a table.', no: 'The winter money lies in two socks. It is a very quiet evening.' },
    },
    {
      id: 'old-promise', who: COURT, answers: { yes: 'We pay', no: 'It is over' },
      left: 'Your grandfather promised the monks wood, every year. We must keep his word!',
      right: 'But he is dead, Your Majesty! We did not promise it! Let us keep our wood!',
      words: 'A promise is a promise. Shall we still send the wood to the monks, Your Majesty?',
      thanks: 'He would be proud. He would also ask who has moved his chair.', sorry: 'I close the old book. Oh, look, a pressed flower.',
      news: { yes: 'Fourteen logs went up the hill to the monks, as every year.', no: 'The monks waited at the road all day. Then they went in and sang.' },
    },
    {
      id: 'dam', who: COURT, answers: { yes: 'Build it', no: 'Keep it wild' },
      left: 'Let us build a dam in the wild river! Then the mill can work all day. More bread!',
      right: 'But then the river is only mud further down! How shall the fishers catch fish?',
      words: 'Bread for the whole town, Your Majesty! Shall we build the dam?',
      thanks: 'Splendid! A beaver has already asked for work.', sorry: 'The river says thank you. It says it very loudly.',
      news: { yes: 'The dam is ready. The river stands in front of it and thinks.', no: 'The river stays wild. The miller pushes his wheel by hand.' },
    },
    {
      id: 'runaway', who: TOWN, answers: { yes: 'Welcome him', no: 'No bed' },
      left: 'A young soldier ran away from the battle. Now he is back and wants his bed.',
      right: 'But his friends were afraid, too, and they stayed! He must not get his bed back!',
      words: 'He is only nineteen, dear king. At nineteen I was afraid of soup! May he come back?',
      thanks: 'Come in, boy. Wipe your boots. And then your nose.', sorry: 'I said no to him. He nodded. That was the worst thing.',
      news: { yes: 'The runaway sleeps in his old bed. The bed next to it was moved away.', no: 'The runaway put his helmet down at the gate, and left.' },
    },
    {
      id: 'wall-music', who: COURT, answers: { yes: 'The wall', no: 'The music' },
      left: 'I want a high wall around the town, Your Majesty! It keeps the robbers out!',
      right: 'I want music in every street! Who needs a wall around a sad town?',
      words: 'We need wood for a wall, or gold for music. Shall we build the wall, Your Majesty?',
      thanks: 'High and thick! Leave a small hole, so that I can look out.', sorry: 'Um-pa-pa! Forgive me. It was stronger than I am.',
      news: { yes: 'The new wall is so high that the sun comes later.', no: 'There is a fiddle in every street, and the washing swings in time.' },
    },
    {
      id: 'donkey', who: TOWN, answers: { yes: 'He stays', no: 'He must go' },
      left: 'The old donkey cannot work any more. But he carried every stone of this town!',
      right: 'He eats as much as three and does nothing! We need his stable for a cow!',
      words: 'He has worked enough, dear king. May the old donkey keep his warm stable?',
      thanks: 'He says I-A. That means yes, but in both directions.', sorry: 'I take him to the meadow. He may have my hat. To eat.',
      news: { yes: 'The old donkey keeps his stable. He has put on his Sunday ears.', no: 'The old donkey stands on the meadow, and looks at the town.' },
    },
    {
      id: 'pay', who: TOWN, answers: { yes: 'All the same', no: 'By the work' },
      left: 'Everybody has a stomach, dear king! So everybody must get the same pay!',
      right: 'But I picked nine baskets of apples, and Rolf picked his nose! I want more than he gets!',
      words: 'Rolf is hungry, too. Shall everybody get the same pay, dear king?',
      thanks: 'The same for all! Even for Rolf. Poor boy.', sorry: 'Nine baskets, nine pennies! Goodbye, Rolf!',
      news: { yes: 'Everybody earns the same now. Rolf was the first to shout hooray.', no: 'Who does more gets more. Rolf has picked his first basket.' },
    },
    {
      id: 'proud-gift', who: TOWN, answers: { yes: 'Take it', no: 'Keep pride' },
      left: 'A rich man will give gold for the poor. But they must sing him a thank-you song!',
      right: 'Every morning, with his name in it! That is not kind! Send his gold back!',
      words: 'Proud people get hungry, too, dear king. Shall we take his gold?',
      thanks: 'I sing the low part. For soup I sing anything.', sorry: 'Ha! He can sing it himself! He knows the words!',
      news: { yes: 'The poor sing for the rich man every morning. He sits at the window.', no: 'The rich man took his gold home. It was a long and quiet walk.' },
    },
  ];

  // ================================================================ who comes next
  const idAs = (kind, id) => `${kind}-${id}`; // of a look: every drawing is kept by it
  const requestAs = {
    crook({ look, ...visit }) {
      return { ...visit, id: specialId('crook', visit.id), look: { ...look, id: idAs('crook', visit.id) } };
    },
    captain({ who, ships, ...offer }) {
      const captain = CAPTAINS[who];
      return { ...captain, ...offer, id: specialId('captain', offer.id), look: { ...captain.look, id: idAs('captain', who) } };
    },
    // They stand there as two and speak in turns, like those in life/quarrels.js. The one who gets his way has the last word.
    question({ who: [one, other], left, right, ...question }) {
      const { [one]: asker, [other]: partner } = PEOPLE_WHO_ASK;
      const dialogue = [{ side: 'left', words: left, act: 'cross' }, { side: 'right', words: right, act: 'shake' }, { side: 'left', words: question.words, to: 'king' }];
      return { ...asker, ...question, id: specialId('question', question.id), partner, dialogue, isQuarrel: true, loserMood: 'sad', leaveStyle: 'winner-first' };
    },
  };
  const LISTS = { crook: CROOKS, captain: new Map(OFFERS.map((offer) => [offer.id, offer])), question: new Map(QUESTIONS.map((question) => [question.id, question])) };
  const namesOf = ({ name, partner }) => [name, ...(partner ? [partner.name] : [])];
  const anyOf = (list) => list[Math.floor(Math.random() * list.length)];

  class CourtVisitors {
    constructor() {
      this.example = { met: { crook: [''], captain: [''], question: [''] }, seenThrough: wholeFrom(0) };
      this.met = { crook: [], captain: [], question: [] }; // ids in the order in which they came; captains and questions begin again when all have come
      this.seenThrough = 0; // how often the king has said no to Fabian
    }

    // The same request again, also the disguise: everything stands in the lists above.
    requestOf(kind, name) {
      const entry = LISTS[kind].get(name);
      return entry ? requestAs[kind](entry) : null;
    }

    isFree(kind, { id }, present) {
      return namesOf(this.requestOf(kind, id)).every((name) => !present.includes(name));
    }

    meet(kind, entry) {
      if (!entry) return null;
      this.met[kind].push(entry.id);
      return this.requestOf(kind, entry.id);
    }

    // How many have come since the last one of a list.
    since(kind, list) {
      const last = this.met[kind].findLastIndex((id) => list.some((entry) => entry.id === id));
      return this.met[kind].length - 1 - last;
    }

    // Fabian comes in his own order, and once more without the moustache when the king has seen through him often enough.
    get nextFabian() {
      const next = DISGUISES.find(({ id }) => !this.met.crook.includes(id));
      if (next) return next;
      return this.seenThrough >= TIRED_AFTER && !this.met.crook.includes(HIMSELF.id) ? HIMSELF : null;
    }

    // About two liars, then an honest one, but nobody can count on it. Fabian lets two others go first.
    nextCrook(present) {
      const isOpen = (entry) => !this.met.crook.includes(entry.id) && this.isFree('crook', entry, present);
      const [liars, honest] = [LIARS.filter(isOpen), HONEST.filter(isOpen)];
      const { nextFabian } = this;
      const fabian = nextFabian && this.isFree('crook', nextFabian, present) ? [nextFabian] : [];
      const lies = this.since('crook', HONEST);
      const others = this.since('crook', [...DISGUISES, HIMSELF]);
      const isFirst = this.met.crook.length === 0;
      const isHonestsTurn = !isFirst && Math.random() < ([0, 0.2, 0.55][lies] ?? 1);
      const isFabiansTurn = isFirst || (others === 2 && Math.random() < 0.75) || others >= 3;
      const order = isHonestsTurn ? [honest, liars, fabian] : isFabiansTurn ? [fabian, liars, honest] : [liars, honest, fabian];
      return this.meet('crook', anyOf(order.find((list) => list.length > 0) ?? []));
    }

    // Those who have not come yet. When all of them have, it begins again, but not with the last one.
    openOf(kind, list) {
      const open = list.filter(({ id }) => !this.met[kind].includes(id));
      if (open.length > 0) return open;
      const last = this.met[kind].at(-1);
      this.met[kind] = [];
      return list.filter(({ id }) => id !== last);
    }

    // The captains come in turn.
    nextOffer(present) {
      const possible = OFFERS.filter(({ ships = 1 }) => kingdom.fleet.ships.length >= ships);
      const captains = Object.keys(CAPTAINS);
      const last = captains.indexOf(LISTS.captain.get(this.met.captain.at(-1))?.who);
      const open = this.openOf('captain', possible).filter((offer) => this.isFree('captain', offer, present));
      const next = captains.map((_, i) => captains[(last + 1 + i) % captains.length]).find((who) => open.some((offer) => offer.who === who));
      return this.meet('captain', anyOf(open.filter(({ who }) => who === next)));
    }

    nextQuestion(present) {
      return this.meet('question', anyOf(this.openOf('question', QUESTIONS).filter((question) => this.isFree('question', question, present))));
    }

    answered(request, accepted) {
      if (accepted || !isSpecial(request) || specialKind(request) !== 'crook') return;
      if (DISGUISES.some(({ id }) => specialId('crook', id) === request.id)) this.seenThrough += 1;
    }

    pack() {
      return { met: this.met, seenThrough: this.seenThrough };
    }

    unpack({ met, seenThrough }) {
      Object.keys(LISTS).forEach((kind) => { this.met[kind] = met[kind].filter((id) => LISTS[kind].has(id)); });
      this.seenThrough = seenThrough;
    }
  }

  const visitors = kingdom.add('court-visitors', new CourtVisitors());
  Object.assign(visitors, { crooks: [...CROOKS.keys()], offers: OFFERS.map(({ id }) => id), questions: QUESTIONS.map(({ id }) => id) });
  SPECIALS.crook = { from: 2, every: 2, next: (present) => visitors.nextCrook(present), requestOf: (name) => visitors.requestOf('crook', name) };
  SPECIALS.captain = { from: 4, every: 3, next: (present) => (kingdom.has('harbour-open') ? visitors.nextOffer(present) : null), requestOf: (name) => visitors.requestOf('captain', name) };
  SPECIALS.question = { from: 5, every: 3, next: (present) => visitors.nextQuestion(present), requestOf: (name) => visitors.requestOf('question', name) };
}
