// Four more long stories: a circus, a cuckoo clock, a statue of the king and the parliament of the mice. They work like
// those in stories-sagas.js. What they leave behind are the facts circus-outside, clock-in-hall, statue-outside and
// mouse-door.
// ---- the people of these stories, with their hats and things. Everything is drawn facing right.
{
  const P = PALETTE;
  const FLOOR = SPRITE.footY - 1;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const tones = (ramp) => Object.fromEntries(ramp.map((color, i) => [i, color]));

  // Rows of letters through the brush of a person, so they turn with him.
  const rowsAt = (brush, rows, left, top, colors = THING_COLORS) => rows.forEach((row, y) => [...row].forEach((letter, x) => {
    if (colors[letter]) brush(left + x, top + y, 1, 1, colors[letter]);
  }));

  Object.assign(HATS, {
    // A circus tent for one head.
    fairTent(brush) {
      rowsAt(brush, [
        '......Ugg......', '......Uggg.....', '......RW.......', '.....RRWW......', '....rRRWWrR....', '..rrRRWWWWrRR..', 'rrrRRWWWWwwrRRR',
        'rrRRWWWWWWwwrRR', 'gGgGgGgGgygygyg', '.g...g...g...g.',
      ], -1, -7);
    },
    fairPlume(brush) {
      rowsAt(brush, ['....hhHh..', '..hHHhhhj.', '.hHhhj.hj.', '.hhj...j..', '.hj.......', '.jh.......'], -4, -6);
      brush(0, 0, 11, 2, P.gold[3]);
      brush(0, 0, 6, 1, P.gold[4]);
      brush(3, 0, 2, 2, P.blue[3]);
    },
    // The helmet of the guards, with a daisy that somebody has put there.
    fairDaisyHelmet(brush) {
      HATS.helmet(brush);
      rowsAt(brush, ['.W.', 'WgW', '.W.'], 1, -4);
      brush(2, -1, 1, 1, P.leaf[2]);
    },
    // Every clock doctor needs a small clock on the forehead.
    fairClockBand(brush) {
      brush(1, 1, 10, 2, P.brown[1]);
      rowsAt(brush, ['.ggg.', 'gpEpg', 'gpEEg', 'gpppg', '.yyy.'], 5, -2);
    },
    fairPaperHat(brush) {
      rowsAt(brush, ['......pP......', '.....ppPP.....', '....pppPPP....', 'p..ppDpPDPP..P', 'pppppppPPPPPPP', '.pDDpDpPDPDDP.', '..PPPPPPPPPP..'], -1, -5);
      brush(-1, 4, 2, 1, P.wood[4]); // a chisel behind the ear
      brush(-3, 5, 2, 1, P.stone[4]);
    },
    // The town votes into the hat of its clerk.
    fairBallotBox(brush) {
      rowsAt(brush, ['...pppp......', '...pRpp......', '...ppRp......', 'TTTTTTTTTTTTu', 'tEEEEEEEttttu', 'ttttttttttttu', 'ttttppppttttu', 'ttttpRpRttttu', 'uuuuuuuuuuuuU'], -1, -7);
    },
    fairPot(brush) {
      brush(0, -2, 12, 5, P.stone[2]);
      brush(0, -2, 5, 5, P.stone[3]);
      brush(1, -3, 10, 1, P.stone[4]);
      brush(-1, 3, 14, 1, P.stone[1]);
      brush(-6, 1, 6, 1, P.wood[2]);
    },
  });

  const PIE = ['...rr...', '..WWWw..', '.WWWWww.', 'WWWWwWww', 'TtTtTtTu', '.ttttuu.'];
  // What an invisible elephant wears: a cap with a feather, a blanket, a bell and four rings around the feet.
  const NOBODY = [
    '.............hH..', '............hHh..', '............hh...', '...........gGGg..', '..........gbbbbg.', '..........yyyyyy.', '.................', '.gggggggg........', 'grRrrrrRrg..y....', 'grrrGGrrrg.y.....',
    'grrGggGrrg.yy....', 'grrrGGrrrg..yy...', 'grRrrrrRrg...gG..', 'gggggggggg...gg..', 'y.y.y..y.y....y..', '.................', '.................', '.................', '.................', '.................', '.................',
    '.gG.gG.....gG.gG.', '.yg.yg.....yg.yg.',
  ];
  const CUCKOO_CLOCK = [
    '......r......', '.....lTl.....', '....lTttl....', '...lTttttl...', '..lTtEEttul..', '.lTttEggtttl.', 'lUUUUUooUUUUl', '..tTpppptu...', '..tppEpppu...', '..tppEEppu...', '..tuppppuu...', '..uuuuuuuu...', '...D....D....', '...D....D....', '...uu...uu...', '...uu...uu...',
  ];
  Object.assign(ITEMS, {
    fairPie: thing(PIE, -1, 5),
    fairPies: thing([...PIE.slice(0, 5), ...PIE.slice(3, 5), ...PIE.slice(3)], -1, 9),
    fairNobody(layer, x, y, side) {
      layer.line(x, y - 1, x + 11 * side, y - 7, P.white[2]);
      thing(NOBODY, 0, 14)(layer, x, y, side);
    },
    fairBandage: thing(['..WWWWw.', '.WwwWWWw', 'WWwEwWWw', 'WwWWwWWw', '.WwwWWw.', '..WWWWWW', '.......W', '......WW', '......W.', '.....rW.', '......W.'], -1, 5),
    fairClock: thing(CUCKOO_CLOCK, -1, 9),
    fairSockTray: thing(['.WWWWw......', '.WWWWw......', '.rrrrR......', '.rrrrR......', '.WWWWw......', '.rrrrR......', '.rrrrrRR....', '.WrrrrrrWw..', '.WWrrrrrWWw.', '.wwRRRRRwww.', 'SSSSSSSSSSSs', '.ssssssssss.'], -1, 10),
    // The other guard has tied a ribbon around it.
    fairSpear(layer, x, y, side) {
      layer.line(x, y + 8, x, y - 19, P.wood[4]);
      layer.rect(x - 1, y - 25, 2, 6, P.stone[4]);
      layer.rect(side > 0 ? x + 1 : x - 4, y - 19, 4, 5, P.stone[4]);
      layer.rect(side > 0 ? x + 1 : x - 4, y - 15, 4, 1, P.stone[2]);
      thing(['j.HH.HH.', 'hhHhhhh.', '.jhhhhh.', 'h..hhh..', 'j...h...'], 0, 12)(layer, x, y, side);
    },
    fairCog: thing([
      '....GGg....', '.Gg.GGg.gg.', '.gGGGggggy.', '..GGyyygg..', 'GGGyEEEyggg', 'GGgyEEEygyy', 'gggyEEEyyyy', '..ggyyygy..', '.gggggyyyy.', '.gg.ggy.yy.', '....ggy....',
    ], -1, 6),
    fairStoneNose: thing([
      '....WWw....', '....WWwP...', '....WWwP...', '...WWwwP...', '...WWwwPP..', '...WWwwwP..', '..WWWwwwPP.', '.WWWWwwwwPP', 'WWWWwwwwPPP', 'WWEEWwwEEPd', 'wWEEEwEEEPd', '.wPPPPPPdd.', '....ddd....',
    ], 0, 8),
    fairDuckVote: thing(['ppppppppp', 'pppppggpp', 'pppppgEqp', 'pgppgggpp', 'pggggggpp', 'ppggggypp', 'ppppqpppp', 'ppppppppp', 'pDDDpDDpp', 'PPPPPPPPP'], 0, 4),
    // The admiral with his whole ship.
    fairNutshell: thing(['.....UWWWw..', '.....UWrWWw.', '.....UWWWWw.', '.ss.sUWWWw..', '.sssSU......', '.ESEsU......', '..SSbU......', 'uTTtbbttttuu', '.uttTttttuu.', '..uuTtuuuu..'], 1, 7),
    fairBiscuit: thing(['.tTtTt.', 'tTTTTTu', 'TTUTTtt', 'tTTTUTu', 'TUTTTtt', 'tTTTtTu', '.tutut.'], -1, 5),
    fairSmallCone: thing(['.hH.', '.hh.', 'TtTu', '.Tt.', '.t..'], 1, 4),
  });

  // ---- three with a body of their own, on y = 49. The letters X and e are an eye, the upper square closes.
  const paint = (layer, pose, rows, left, top, colors, lid) => layer.map(rows, { ...THING_COLORS, X: pose.eyesClosed ? lid : OUTLINE, e: OUTLINE, ...colors }, left, top);
  const stepOf = ({ legs }) => ({ stride: 2, push: 1, pass: -1 }[legs] || 0);

  // The bird lives in the clock and does the talking. The hands are a fork and a spoon.
  const CLOCK_ROWS = [
    '............rr............', '...........rRRr...........', '.........l.TTtu.l.........', '........lLTTttuulL........', '.......lLTTttttuulL.......', '......lLTTttttttuulL......', '.....lLTTEEEEEEEEuulL.....', '....lLTTtEEEEEEEEtuulL....', '...lLTTttEEEEEEEEttuulL...',
    '..lLTTtttEEEEEEEEtttuulL..', '.LlTTttttEEEEEEEEttttuulL.', 'lLTTtttttEEEEEEEEtttttuulL', 'UUUUUUUUuuuuuuuuuuUUUUUUUU', '...TTtttttttttttttttuu....', '...TTtttyyyyyyyyyttttu....', '...TttyyppprrppppyyttU....',
    '...TtyppppppLppppppytU....', '...TtyppkpkpppppppkyyU....', '...TyppppkkkpppppkkkyU....', '...TyppppkkppppppkkpyU....', '...TyqppppkkpppkkpphyU....', '...TyqpppppkgGkpppphyU....', '...TyppppppggGppppppyU....', '...Tyypppppppppppppyyu....',
    '...TtypppppppppppppyTu....', '...TttyypppbbpppyyytTu....', '...TttttyyyyyyyyytttTu....', '...uuuuuuuuuuuuuuuuuuu....', '....UUUUUUUUUUUUUUUUU.....',
  ];
  const CLOCK_BIRD = {
    quiet: ['...BB...', '..bbBb..', '.bbbbbb.', '.bbbXbb.', '.bbbebgg', '.bbbbbyy', 'cbbWbb..'],
    loud: ['..B.B....', '..BBbb...', '.bbbbbb..', '.bbbXbbgg', '.bbbebgg.', '.bbbbbMM.', 'cbbbbbggg', 'cbWWbb...'],
  };
  function clockOnFeet(layer, pose) {
    const step = stepOf(pose);
    [[16, 10], [30, 13]].forEach(([x, long], i) => { // two cones on chains, one is always lower
      const hang = 34 + long - (step > 0 ? i : 0);
      layer.line(x, 38, x, hang - 5, P.stone[2]);
      layer.map(['.tt.', 'tTtu', 'uttu', 'tTuU', '.uU.'], THING_COLORS, x - 2, hang - 4);
    });
    [[21, -step, P.orange[2]], [26, step, P.orange[3]]].forEach(([x, across, color], i) => {
      const lift = pose.legs === 'pass' && i === 0 ? 1 : 0;
      layer.rect(x + across, 39, 2, 10 - lift, color);
      layer.rect(x + across - 1, FLOOR - lift, 5, 1, color);
      layer.rect(x + across + 1, FLOOR - 1 - lift, 2, 1, color);
    });
    paint(layer, pose, CLOCK_ROWS, 11, 12, { k: P.black[1] });
    const isLoud = pose.mouthOpen;
    paint(layer, pose, CLOCK_BIRD[isLoud ? 'loud' : 'quiet'], isLoud ? 22 : 20, isLoud ? 16 : 17, { M: MOUTH }, P.blue[3]);
    if (pose.smiling) layer.rect(isLoud ? 25 : 23, 21, 1, 1, P.rose[3]);
  }

  // A pigeon in office: a hat, a sash and an order for sitting still.
  const PIGEON_ROWS = [
    '..............uTttt.......', '.............uTttttt......', '.............uttttttu.....', '............qRRRRRRRRR....', '..........uuuuuuuuuuuuu...', '.............3444433......', '............34433333......', '............344Xo333WW....', '............344eo333oooq..', '............23333333mmoq..',
    '............2n333333......', '............nNnhhhn3......', '...........nnNnhHhhn......', '..........2nnnnhhhhnn.....', '........222nNnnnhhhnnn....', '......33222rrnnnnnnnnn....', '....33333222rrr444443332..', '...3344433322rrrr4444333..', '..334444333322Rrrr444333..', '.33444443333222Rrrr44333..',
    '1334444433333222RrrrgG33..', '1133344433331122.RrrgyG3..', '.1113333333111222.RRyyg2..', '1.11113331110222233.gg22..', '11..11111110022223333322..', '.111..1110002222222332....', '..1111....2222222222......', '............22222222......',
  ];
  function pigeon(layer, pose) {
    const step = stepOf(pose);
    [[20, -step, P.red[2]], [25, step, P.red[3]]].forEach(([x, across, color], i) => {
      const lift = pose.legs === 'pass' && i === 0 ? 1 : 0;
      layer.rect(x + across, 43, 2, 6 - lift, color);
      layer.rect(x + across - 2, FLOOR - lift, 6, 1, color);
    });
    paint(layer, pose, PIGEON_ROWS, 10, 17, { ...tones(P.grey), k: P.black[2], m: pose.mouthOpen ? MOUTH : P.orange[2] }, P.grey[3]);
    if (pose.mouthOpen) layer.rect(30, 27, 3, 1, P.orange[2]);
  }

  // The speaker stands on a crate, and his party carries it. Somebody looks out through the hole. He is still very small.
  const CRATE_ROWS = [
    'TTTTTTTTTTTTTTTTTTTu', 'tttEEEEEttttgggttttu', 'ttEEGEGEEttgggggtttu', 'tttEEEEEttgyggggyttu', 'uuuuuuuuuuuuuuuuuuuU', 'UUUUUUUUUUUUUUUUUUUU',
  ];
  const SPEAKER_ROWS = [
    '....SSs......', '....SdSs.....', '44..SSds..44.', '4ii4rrrrR4ii3', '4iP443333.iP3', '.3344333333..', '..34X33X33...', '..34e33e33...', '..233333444i.', '...2334444...', '..WWWWWWWWW..', '.rWkgWWWgkWR.', '.rrRgGGggrRR.', '3rRrrgGgrrRRs',
    '3.rrrrgrrrR.s', '..rrrrrrrRR..', '..WkWWkWWkW..',
  ];
  const LIST_ROWS = ['pppppP', 'pDDDpP', 'pppppP', 'pDDppP', 'pppppP', 'pDDDpP', 'pppppP', 'prrppP', 'pppppP', 'pDDDpP', 'pppppP', 'pDpppP', 'pppppPp', 'pDDDpPPp', 'pppppPpp', '.PPPPPP.'];
  function speakerOnCrate(layer, pose) {
    const step = stepOf(pose);
    [14, 19, 23, 28].forEach((x, i) => {
      const across = i % 2 === 0 ? step : -step;
      layer.rect(x + across, 46, 2, 3, P.grey[i % 2 === 0 ? 2 : 3]);
      layer.rect(x + across - 1, FLOOR, 4, 1, P.pink[i % 2 === 0 ? 2 : 3]);
    });
    layer.map(['j....', 'jj...', '.jj..', '..jjj'], { j: P.pink[2] }, 7, 42); // somebody's tail
    paint(layer, pose, CRATE_ROWS, 12, 40, {});
    paint(layer, pose, SPEAKER_ROWS, 15, 23, { ...tones(P.grey), i: P.pink[3], P: P.pink[2], k: P.black[1] }, P.grey[3]);
    if (pose.mouthOpen) layer.rect(22, 32, 2, 1, MOUTH);
    if (pose.smiling) [18, 24].forEach((x) => layer.dot(x, 31, P.pink[3]));
    paint(layer, pose, LIST_ROWS, 29, 34, {}); // his demands go down to the floor
    layer.map(['34', '33'], tones(P.grey), 28, 35); // a paw holds them
  }
  Object.assign(LOWER_FEET, { 'fair-fipps': 47, 'fair-hourace': 47, 'fair-coo': 46 });

  // "voice" and "tone" as in people-more.js.
  Object.assign(NEW_PEOPLE, {
    fandango: { // he holds one pie in each hand, and that is his whole problem
      name: 'Ringmaster Fandango', voice: 'basil', tone: -4.1,
      look: {
        id: 'fair-fandango', hair: 'brown', top: 'red', legs: 'white', hat: 'fairTent', item: 'fairPie',
        back(brush) { rowsAt(brush, PIE, -8, 11); brush(-1, 17, 5, 5, P.red[1]); brush(-1, 17, 2, 5, P.red[2]); },
        front(brush) { brush(4, 11, 4, 6, P.white[4]); brush(7, 11, 1, 6, P.white[2]); brush(4, 11, 4, 1, P.black[1]); [12, 14].forEach((y) => { brush(3, y, 1, 1, P.gold[4]); brush(8, y, 1, 1, P.gold[3]); }); brush(0, 11, 2, 1, P.gold[3]); brush(9, 11, 2, 1, P.gold[2]); },
        face(brush) { brush(4, 7, 6, 1, P.black[1]); brush(3, 6, 1, 1, P.black[1]); brush(10, 6, 1, 1, P.black[1]); },
      },
    },
    ombretta: {
      name: 'Madame Ombretta', voice: 'lilac', tone: -1.4,
      look: {
        id: 'fair-ombretta', style: 'topBun', hair: 'black', skin: 'brown', top: 'teal', skirt: true, hat: 'fairPlume', item: 'fairNobody',
        front(brush) { brush(2, 10, 8, 2, P.white[3]); brush(7, 11, 3, 1, P.white[2]); [[4, 13], [7, 14], [3, 18], [6, 19], [9, 18], [4, 21], [8, 21]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); },
        face(brush) { brush(9, 7, 1, 1, P.black[0]); },
      },
    },
    wigbert: {
      name: 'Wigbert the Guard', voice: 'ben', tone: 3.15, volume: 0.42, rank: 'court',
      look: {
        id: 'fair-wigbert', hair: 'brown', top: 'blue', legs: 'black', hat: 'fairDaisyHelmet', item: 'fairSpear',
        front(brush) { brush(4, 11, 4, 1, P.stone[4]); brush(4, 13, 1, 1, P.gold[3]); brush(6, 13, 1, 1, P.gold[3]); brush(4, 14, 4, 1, P.gold[3]); },
        face(brush) { brush(3, 7, 2, 1, P.red[4]); brush(9, 7, 1, 1, P.red[4]); }, // she has just looked at him
      },
    },
    hourace: { name: 'Hourace the Clock', voice: 'owl', tone: 5, look: { id: 'fair-hourace', animal: clockOnFeet } },
    ticklewit: {
      name: 'Doctor Ticklewit', voice: 'ambrose', tone: 4.5, rank: 'court',
      look: {
        id: 'fair-ticklewit', style: 'curly', hair: 'grey', top: 'white', legs: 'purple', hat: 'fairClockBand', item: 'fairCog',
        front(brush) { brush(3, 10, 1, 5, P.black[2]); brush(8, 10, 1, 4, P.black[2]); brush(3, 15, 2, 2, P.gold[3]); brush(1, 18, 10, 3, P.white[2]); brush(9, 18, 2, 3, P.white[1]); [[5, 18, P.wood[3]], [7, 18, P.red[3]]].forEach(([x, y, color]) => brush(x, y, 1, 2, color)); },
        face(brush) { brush(4, 7, 5, 1, P.black[1]); brush(3, 6, 1, 1, P.black[1]); brush(2, 5, 1, 1, P.black[1]); brush(1, 4, 1, 1, P.black[1]); brush(9, 6, 1, 1, P.black[1]); brush(10, 5, 1, 1, P.black[1]); }, // ten past ten
      },
    },
    ulrika: {
      name: 'Ulrika the Sculptor', voice: 'tilda', tone: 1,
      look: {
        id: 'fair-ulrika', style: 'braids', hair: 'red', skin: 'tan', top: 'stone', legs: 'blue', apron: true, apronColor: 'wood', hat: 'fairPaperHat', item: 'fairStoneNose',
        front(brush) { brush(-1, 17, 2, 3, P.stone[4]); brush(0, 18, 1, 5, P.wood[4]); [[2, 13], [9, 12], [3, 19]].forEach(([x, y]) => brush(x, y, 1, 1, WHITE)); },
        face(brush) { brush(3, 4, 2, 1, WHITE); brush(9, 7, 1, 1, WHITE); }, // dust
      },
    },
    egbert: {
      name: 'Egbert the Town Clerk', voice: 'gus', tone: -0.9, rank: 'court',
      look: {
        id: 'fair-egbert', hair: 'gold', top: 'white', legs: 'brown', hat: 'fairBallotBox', item: 'fairDuckVote',
        front(brush) { brush(3, 11, 7, 6, P.leaf[1]); brush(3, 11, 3, 6, P.leaf[2]); brush(6, 11, 1, 4, WHITE); brush(5, 11, 3, 1, P.red[2]); brush(0, 13, 2, 1, P.black[1]); brush(10, 13, 2, 1, P.black[1]); },
        face(brush) { brush(9, 5, 3, 1, P.skin[3]); brush(9, 6, 4, 2, P.skin[3]); brush(10, 5, 2, 1, P.skin[4]); brush(11, 6, 1, 1, P.skin[4]); brush(9, 8, 4, 1, P.skin[2]); brush(13, 7, 1, 1, P.skin[2]); }, // the finest nose in town
      },
    },
    coo: { name: 'Councillor Coo', voice: 'owl', tone: -3.5, rank: 'noble', look: { id: 'fair-coo', animal: pigeon } },
    fipps: { name: 'Mister Speaker Fipps', voice: 'mouse', tone: -2.5, rank: 'noble', look: { id: 'fair-fipps', animal: speakerOnCrate } },
  });
}

const FAIR_CHAPTERS = {
  // ---- the circus that nobody has ever clapped for. The ringmaster gives everybody a pie for each hand.
  'fair-circus': {
    who: 'fandango', mark: 'fanfare', once: true, words: 'Nine hundred shows, and nobody has ever clapped for my circus! Will you come tonight?',
    thanks: 'First row! And a big pie for each hand, like everybody.', sorry: 'Then I keep your seat free. And your two pies warm.',
    change: { bread: 4, gold: -10 }, then: { yes: 'fair-circus-hands', no: 'fair-circus-cow' },
    news: { yes: 'The king saw the circus. He did not clap, either.', no: 'Show number 901. Nobody clapped, but one heard them chew.' },
  },
  'fair-circus-hands': {
    who: 'surely', look: { item: 'fairBandage' }, words: 'Nobody claps? Then their hands are broken. I am quite sure! Shall I put them in bandages?',
    thanks: 'Three hundred bandages! And still no clapping. How odd.', sorry: 'Then please shake hands softly. They might come off!',
    change: { gold: -20, people: 3 }, after: 4, then: { yes: 'fair-circus-elephant', no: 'fair-circus-elephant' },
    news: { yes: 'Three hundred people wear bandages. Soup is difficult.', no: 'The Professor checked all hands. They were fine, but sticky.' },
  },
  'fair-circus-cow': {
    who: 'gus', mark: 'cow-ask', look: { item: null }, words: 'Your seat at the circus was free, so my cow took it! May she go again, every night?',
    thanks: 'She has bought a big hat. Nobody behind her sees a thing.', sorry: 'Then she plays circus at home. I am the lion.',
    change: { gold: -10, bread: 4 }, after: 4, then: { yes: 'fair-circus-feet', no: 'fair-circus-elephant' },
    news: { yes: 'A cow goes to the circus every night. She stamps her feet.', no: 'Farmer Gus was a lion last night. The cow has seen better.' },
  },
  'fair-circus-elephant': {
    who: 'ombretta', mark: 'whoosh', words: 'My elephant made himself invisible, and now I cannot find him! May I look in your hall?',
    thanks: 'Found him! Please get off his foot, Your Majesty.', sorry: 'Then please do not sit down too fast. Anywhere.',
    change: { wood: 4, people: 1 }, changeIfRefused: { bread: -3 }, after: 5, then: { yes: 'fair-circus-pies', no: 'fair-circus-pies' },
    news: { yes: 'An invisible elephant was found. They say he is handsome.', no: "Somebody big and invisible ate the king's flower bed." },
  },
  'fair-circus-pies': {
    who: 'plum', look: { item: 'fairPies' }, words: 'Everybody at the circus gets two of my pies, dear, one for each hand. May I make it three?',
    thanks: 'They can hold the third one with their teeth, dear!', sorry: 'You are right, dear, I bake too much. One each, then.',
    change: { gold: 30, bread: -3 }, changeIfRefused: { bread: 4 }, after: 5, then: { yes: 'fair-circus-feet', no: 'fair-circus-clap' },
    news: { yes: 'Three pies for each guest now. One goes between the teeth.', no: 'Only one pie for each guest now. One hand is free.' },
  },
  'fair-circus-feet': {
    who: 'rosa', words: 'Every night the whole circus stamps, and my mugs jump off the shelf! May I nail them down?',
    thanks: 'There! Nobody can drop them now. Or drink from them.', sorry: 'Then my guests must hold them all. One in each hand.',
    change: { wood: -2, gold: 30 }, changeIfRefused: { gold: -10 }, after: 4, then: { yes: 'fair-circus-cold', no: 'fair-circus-cold' },
    news: { yes: 'The mugs at the inn are nailed down. People drink like cats.', no: 'At the inn everybody holds two mugs. Nobody can pay now.' },
  },
  'fair-circus-cold': {
    who: 'fandango', words: 'Still nobody claps. They only stamp. The poor things are cold! May our warm tent stay here?',
    comesBack: 'The socks did not help. They stamp in socks! May our warm tent stay here after all?',
    thanks: 'A stove in each corner! Oh dear, now they stamp even more.', sorry: 'Then give them socks, please! It breaks our hearts.',
    change: { gold: 80, people: 5, wood: -4 }, after: 4, isLast: true, fact: { yes: 'circus-outside' },
    news: { yes: 'The circus stays for good. Please bring your loud feet.', no: 'The circus gave everybody socks. It is much quieter now.' },
  },
  'fair-circus-clap': {
    who: 'fandango', words: 'They CLAPPED! We thought it was a storm and ran into the forest. May we come back, for good?',
    comesBack: 'We play for the squirrels now, but they clap with nuts in their hands! May we come back?',
    thanks: 'But softly, please! The lion is still up a tree.', sorry: 'Then we play for the squirrels. They clapped. We ran.',
    change: { gold: 60, wood: 6, people: 4, bread: -4 }, after: 5, isLast: true, fact: { yes: 'circus-outside' },
    news: { yes: 'With one hand each, people clap in pairs. Ten got married.', no: 'A whole circus sits up in the trees. The lion is at the top.' },
  },
  // ---- the cuckoo clock that is right about everything, except the time
  'fair-clock': {
    who: 'marla', mark: 'bell', once: true, look: { item: 'fairClock' }, words: 'This clock never knows the time, but it calls me a LIAR all day! Do you want it? For free?',
    thanks: 'Free! I have never said that word before. It hurts.', sorry: 'Then I hang it on your gate. Good luck, everybody!',
    change: { people: 2 }, then: { yes: 'fair-clock-sock', no: 'fair-clock-guards' }, givesItem: true,
    news: { yes: 'The new clock said it was half past burnt soup. It was.', no: 'A clock on the gate tells everybody what is in their teeth.' },
  },
  'fair-clock-sock': {
    who: 'butterworth', look: { id: 'fair-butterworth-sock', item: 'fairSockTray' },
    words: 'Sire, the clock told the bishop what you say about his singing. May I put a sock over it?',
    thanks: 'It only says MMPF now. I fear it was about my hair, sire.', sorry: 'Very good, sire. Now it says that I do not mean that.',
    change: { gold: 20 }, changeIfRefused: { people: 2 }, after: 4, then: { yes: 'fair-clock-doctor', no: 'fair-clock-guards' },
    news: { yes: 'The royal clock wears a red sock. It says MMPF.', no: 'The bishop sings louder now. He does it on purpose.' },
  },
  'fair-clock-guards': {
    who: 'wigbert', mark: 'heart', words: 'The clock says I love the guard on the left side of the gate! May I stand on the left, too?',
    thanks: 'She said hello! In nine years we never had the time.', sorry: 'Then I will go on waving at her. With my spear.',
    change: { people: 3, bread: -1 }, changeIfRefused: { people: 1 }, after: 4, then: { yes: 'fair-clock-friday', no: 'fair-clock-friday' },
    news: { yes: 'Both guards stand on the left now. They share one spear.', no: 'Two guards wave with their spears all day. Mind your hat.' },
  },
  'fair-clock-doctor': {
    who: 'ticklewit', words: 'Your clock only says MMPF! Nobody knows clocks like me. Shall I give it nine new wheels?',
    thanks: 'Done! I also took out a red sock. All clocks have one.', sorry: 'Then give it tea at four. If it knows when that is.',
    change: { gold: -20, people: 3 }, changeIfRefused: { people: 2 }, after: 4, then: { yes: 'fair-clock-ill', no: 'fair-clock-friday' },
    news: { yes: 'The clock has nine new wheels. It looks very serious.', no: 'The clock had tea. Then it took off its sock and burped.' },
  },
  'fair-clock-friday': {
    who: 'edgar', mark: 'armour', look: { hat: 'fairPot' }, words: 'The clock says something big will fall on Friday at four! Shall we wear pots on our heads?',
    thanks: 'Pots on! It is nearly four. Are you yawning, Your Majesty?', sorry: 'Then I will hold up the ceiling. With both hands!',
    change: { gold: -10, people: 3 }, changeIfRefused: { wood: 4 }, after: 5, then: { yes: 'fair-clock-stay', no: 'fair-clock-stay' },
    news: { yes: 'Something big fell on Friday at four: the king fell asleep.', no: 'The ceiling did not fall on Friday. The king did. Asleep.' },
  },
  'fair-clock-ill': {
    who: 'eulalia', words: 'Your clock said FOUR today, dear, and it WAS four! It must be very ill. May I put it to bed?',
    thanks: 'There, there. It just mumbled GRAVY. It will live!', sorry: 'Then it goes on like that. Five. Six. Seven. How sad!',
    change: { bread: -1, people: 3 }, after: 5, then: { yes: 'fair-clock-stay', no: 'fair-clock-late' },
    news: { yes: 'The clock slept for two days. It snores on the hour.', no: 'The royal clock is right all day long. People are worried.' },
  },
  'fair-clock-late': {
    who: 'poppy', words: 'Your clock tells the right time, so the whole town wants bread at seven! May half be late?',
    thanks: 'Lovely! I will tell them at seven. Oh. No, at ten!', sorry: 'Then I need nine more arms. Or one very long bun.',
    change: { gold: 50, bread: 6 }, changeIfRefused: { bread: 11, gold: 20 }, after: 5, isLast: true,
    news: { yes: 'Half of the town is late by law. Everybody looks so rested.', no: 'The whole town eats the same bun at the same time. Munch.' },
  },
  'fair-clock-stay': {
    who: 'hourace', mark: 'bell', words: 'Cuckoo! Soon somebody will sneeze, and you will say yes. May I hang in your hall for good?',
    comesBack: 'I was wrong about you, and I have not slept since! But today you will say yes. May I stay?',
    thanks: 'I knew it! Cuckoo! And now the sneeze. There! The cook.', sorry: 'No? I was WRONG? Cuckoo... I must sit down.',
    change: { gold: 60, wood: 5, people: 2 }, after: 6, isLast: true, fact: { yes: 'clock-in-hall' },
    news: { yes: 'The clock in the hall says it is ten past biscuit.', no: 'A clock walked around the pond all night. It was wrong once.' },
  },
  // ---- the statue of the king. It begins with a nose.
  'fair-statue': {
    who: 'ulrika', mark: 'hammer', once: true, words: 'The town wants a statue of you in stone! I always begin with the nose. May I measure yours?',
    thanks: 'Hold still, please! Nearly... nearly... oh. Bless you!', sorry: "Then I borrow my uncle's nose. He has enough of it.",
    change: { people: 3, gold: -10 }, then: { yes: 'fair-statue-library', no: 'fair-statue-uncle' },
    news: { yes: 'The royal nose was measured in the middle of a sneeze.', no: "A stone nose stands in the square. It is not the king's." },
  },
  'fair-statue-library': {
    who: 'oswin', words: 'Your stone nose is as big as a house, and it blocks the library! May we go in through it?',
    thanks: 'Left to go in, right to go out. And please, no pepper!', sorry: 'Then the books must come out by the window. Duck!',
    change: { gold: 20, people: 1 }, changeIfRefused: { people: 2 }, after: 4, then: { yes: 'fair-statue-rest', no: 'fair-statue-vote' },
    news: { yes: "The way to the library goes through the king's nose.", no: 'It rained books in the square. A stone nose was in the way.' },
  },
  'fair-statue-uncle': {
    who: 'egbert', words: 'My niece put MY nose on your statue, and now the whole town bows to me! May I wave back?',
    thanks: 'Like this? Or more from the elbow? Good people! Hello!', sorry: 'I will only nod, then. They love it even more!',
    change: { gold: 20 }, changeIfRefused: { gold: 10, people: 1 }, after: 4, then: { yes: 'fair-statue-vote', no: 'fair-statue-vote' },
    news: { yes: 'The town clerk waves all day. Nobody got a letter this week.', no: 'The town clerk may only nod. He nods at lamp posts now.' },
  },
  'fair-statue-rest': {
    who: 'ulrika', mark: 'hammer', words: 'Everybody loves the stone nose, and nobody asks for the rest of you! Shall I still carve it?',
    thanks: 'Good! But the nose took all the stone. You will be short.', sorry: 'How wise! A nose like that needs nobody behind it.',
    change: { gold: -30, people: 5 }, changeIfRefused: { gold: 60, people: 5 }, after: 5, then: { yes: 'fair-statue-pigeon' },
    news: { yes: 'A king is growing behind the royal nose. A rather small one.', no: 'The royal nose stands in the square, alone. It has a slide.' },
  },
  'fair-statue-vote': {
    who: 'egbert', words: 'The town voted on the stone nose: 99 too big, 99 too small, one DUCK. Shall we vote again?',
    thanks: 'Good! And this time the duck must sign his name.', sorry: 'Then the duck decides. Somebody go and ask him!',
    change: { people: 3, wood: -1 }, changeIfRefused: { bread: -1, people: 3 }, after: 5, then: { yes: 'fair-statue-pigeon', no: 'fair-statue-pigeon' },
    news: { yes: 'The second vote: 98 too big, 98 too small, and three DUCK.', no: 'The duck looked at the statue and said quack. So be it.' },
  },
  'fair-statue-pigeon': {
    who: 'coo', words: 'Coo! Nobody asked US! We will sit on that statue for a hundred years. May the crown be flat?',
    thanks: 'Coo! A flat crown, with a small wall. And a sea view!', sorry: 'Coo. Then we sit under the nose, all forty in a row.',
    change: { wood: 4 }, changeIfRefused: { wood: 2 }, after: 5, then: { yes: 'fair-statue-sneeze', no: 'fair-statue-sneeze' },
    news: { yes: 'The stone crown is flat now. Forty pigeons have a balcony.', no: 'Forty pigeons sit under the stone nose. A fine moustache!' },
  },
  'fair-statue-sneeze': {
    who: 'zahir', mark: 'sneeze', words: 'An odd statue, they say? I sell pepper! That is a king one second before ACHOO! May it stay?',
    comesBack: 'Your stone king still waits for his sneeze, under a sheet! May he stand in the square now?',
    thanks: 'You see? The same face! Bless you, both of you!', sorry: 'Then he must hold it in. Oh, the poor thing!',
    change: { gold: 70, people: 5, bread: -3 }, after: 5, isLast: true, fact: { yes: 'statue-outside' },
    news: { yes: 'The king has a statue. Strangers say "bless you" to it.', no: 'The statue stands under a sheet. The sheet looks nervous.' },
  },
  // ---- the parliament of the mice
  'fair-mouse': {
    who: 'fipps', mark: 'hush', once: true, words: 'Down here! We, the mice in your walls, want your navy, your crown and all Thursdays. Yes?',
    thanks: 'Yes? YES? Nobody ever said yes. What do we do now?', sorry: 'Then we want a biscuit! No? Then we go on strike!',
    change: { people: 3, bread: -1 }, then: { yes: 'fair-mouse-thursday', no: 'fair-mouse-strike' },
    news: { yes: 'The mice in the walls got all Thursdays. They are shocked.', no: 'The mice are on strike. At night, nobody scratches.' },
  },
  'fair-mouse-thursday': {
    who: 'gaston', look: { item: 'fairSmallCone' }, words: 'Thursday belongs to the mice, so my ice cream must be tiny! May we have two Wednesdays?',
    thanks: 'Happy Wednesday! And tomorrow: happy Wednesday!', sorry: 'Then it is one drop of vanilla each. No licking twice!',
    change: { gold: 30, bread: -3 }, changeIfRefused: { people: 2 }, after: 4, then: { yes: 'fair-mouse-navy', no: 'fair-mouse-navy' },
    news: { yes: 'The week has two Wednesdays now. Monday is jealous.', no: 'On Thursdays the whole town walks on tiptoe. It is the law.' },
  },
  'fair-mouse-navy': {
    who: 'barnaby', mark: 'shipbell', look: { item: 'fairNutshell' }, words: 'You gave our navy to the mice! An admiral as big as my thumb shouts at me. Must I salute?',
    thanks: 'Aye aye, sir! He salutes back. With his tail!', sorry: 'Then I must walk his plank. It is a toothpick.',
    change: { bread: 5, wood: -1 }, changeIfRefused: { people: 2 }, after: 5, then: { yes: 'fair-mouse-visit', no: 'fair-mouse-visit' },
    news: { yes: 'The mouse navy put to sea: nine nutshells and a whistle.', no: 'The mouse admiral took a duck prisoner. The duck likes it.' },
  },
  'fair-mouse-strike': {
    who: 'basil', look: { item: 'fairBiscuit' }, words: 'The mice are on strike, and I stand in crumbs up to my knees! May I give them a biscuit?',
    thanks: 'One biscuit, and 400 small thank-yous. That took a while!', sorry: 'Then I need a rowing boat. Or a very big hen.',
    change: { bread: -1, gold: 20 }, changeIfRefused: { bread: 4 }, after: 4, then: { yes: 'fair-mouse-visit', no: 'fair-mouse-cat' },
    news: { yes: 'The mice work again. There is not one crumb in the castle.', no: 'The cook lost a shoe in the crumbs. And then the other one.' },
  },
  'fair-mouse-cat': {
    who: 'felix', mark: 'cat-ask', look: { item: 'letter' }, words: 'I sent my best cat into the wall to catch the mice. They made him a minister! May he stay?',
    thanks: 'He has a tiny desk now. He sat on it. It is gone.', sorry: 'Then he comes home. But he keeps the tiny hat.',
    change: { people: 3, wood: -1 }, changeIfRefused: { gold: 20 }, after: 4, then: { yes: 'fair-mouse-visit', no: 'fair-mouse-visit' },
    news: { yes: 'A cat is Minister of Cheese. The mice feel very safe.', no: 'A cat came out of the wall. He has a tiny hat and big plans.' },
  },
  'fair-mouse-visit': {
    who: 'griselda', mark: 'shimmer', words: 'The mice invite you, but you are too big! I can make you small, for one hour. Shall I?',
    thanks: 'There! Where is he? Do not move, anybody!', sorry: 'Then lie on your belly and put one ear in the hole.',
    change: { people: 3, gold: -5 }, changeIfRefused: { people: 2 }, after: 5, then: { yes: 'fair-mouse-door', no: 'fair-mouse-door' },
    news: { yes: 'The king was tiny for an hour. A moth asked him to dance.', no: 'The king lay on the floor with one ear in a mouse hole.' },
  },
  'fair-mouse-door': {
    who: 'fipps', mark: 'hush', words: 'Nobody hears small wishes, so I shouted big ones. We only want a door, with a lamp. May we?',
    comesBack: 'We voted again! We want the sun, the sea and all Sundays. Or a small door with a lamp. Yes?',
    thanks: 'At last! Holes are for cheese. Please knock softly!', sorry: 'Then we go back to the crown and the navy. LOUDLY!',
    change: { gold: 70, people: 5, wood: -2 }, after: 6, isLast: true, fact: { yes: 'mouse-door' },
    news: { yes: 'The mice have a door and a lamp. They knock from the inside.', no: 'The mice voted all night. Now they want the sun, too.' },
  },
};
Object.assign(CHAPTERS, FAIR_CHAPTERS);
SAGA_OPENERS.push('fair-mouse', 'fair-clock', 'fair-circus', 'fair-statue');
