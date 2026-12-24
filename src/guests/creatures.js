{ // Animals and creatures with a body of their own. Everything faces right and stands on y = 49.
  const FLOOR = 49;
  // The letters of cast/animals.js. Digits 0-4 are the creature's own ramp, dark to light.
  const LETTERS = {
    k: OUTLINE, K: PALETTE.black[1], j: PALETTE.black[2], J: PALETTE.black[3],
    W: '#ffffff', w: PALETTE.white[2], v: PALETTE.white[1],
    r: PALETTE.red[3], q: PALETTE.red[2], R: PALETTE.red[4],
    y: PALETTE.gold[3], g: PALETTE.gold[2], G: PALETTE.gold[1], Y: PALETTE.gold[4],
    o: PALETTE.orange[3], O: PALETTE.orange[2],
    p: PALETTE.pink[3], P: PALETTE.pink[2], i: PALETTE.pink[4],
    b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
    n: PALETTE.wood[4], N: PALETTE.wood[3], m: PALETTE.wood[2], M: PALETTE.wood[1],
    t: PALETTE.teal[2], h: PALETTE.teal[1],
    l: PALETTE.leaf[3], L: PALETTE.leaf[2],
    s: PALETTE.stone[3], z: PALETTE.stone[4],
    f: PALETTE.plaster[3], F: PALETTE.plaster[2], d: PALETTE.plaster[1],
  };
  const MOUTH = '#7a1f2e';

  // Rows of letters. X/e = a tall eye (the upper square closes), u = the mouth.
  const art = (layer, pose, rows, ramp, left, top, extra = {}) => {
    const lid = extra.lid || ramp[3];
    const own = { 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] };
    const face = { X: pose.eyesClosed ? lid : OUTLINE, e: OUTLINE, u: pose.mouthOpen ? MOUTH : ramp[3] };
    layer.map(rows, { ...LETTERS, ...own, ...face, ...extra }, left, top);
  };

  // A ball with clean bands of colour, lit from the top left.
  const ball = (layer, centerX, centerY, radiusX, radiusY, ramp, bias = 0) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.46 - nx * 0.26 - ny * 0.4 + Math.sqrt(1 - distance) * 0.26 + bias;
        layer.dot(x, y, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  };

  // How far something swings while somebody walks.
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // places: [x, isFar]. Far legs are darker.
  const drawLegs = (layer, pose, places, top, width, near, far, foot, footHeight = 1) => {
    places.forEach(([x, isFar], index) => {
      const left = x + swingOf(pose) * (index % 2 === 0 ? -1 : 1);
      const bottom = pose.legs === 'pass' && isFar ? FLOOR - 1 : FLOOR;
      layer.rect(left, top, width, bottom - top + 1, isFar ? far : near);
      if (foot) layer.rect(left, bottom - footHeight + 1, width, footHeight, foot);
    });
  };

  // ---------------------------------------------------------------- animals
  const penguin = (layer, pose) => {
    const { black, orange } = PALETTE;
    const step = swingOf(pose);
    layer.rect(16 - step, 48, 5, 2, orange[3]);
    layer.rect(23 + step, 48, 5, 2, orange[3]);
    art(layer, pose, [
      '........ww...........',
      '.......wWWw..........',
      '........ww...........',
      '......rrrrrr.........',
      '.....RRrrrrrr........',
      '....RRrrrrrrrq.......',
      '....WWvWWvWWvWw......',
      '....WwvwwvwwvWw......',
      '....4333333333.......',
      '...433WWW33WWW3......',
      '...43WWXWWWWXWW......',
      '...43WWeWWWWeWW......',
      '...43WWWWooooWW......',
      '...433WWWuuOOW3......',
      '....433WWWWWW33......',
      '...3433yYWWYy333.....',
      '..333yYWWWWWWy333....',
      '.33333WWWWWWWW3333...',
      '333333WWWWWWWWW3333..',
      '333.33WWWWWWWWWw3333.',
      '33..33WWWWWWWWWw3.333',
      '....33WWWWWWWWWw2..33',
      '....33WWWWWWWWWw2....',
      '....33WWWWWWWWww2....',
      '....333WWWWWWWw22....',
      '.....33WWWWWWww2.....',
      '......22wwwwww2......',
    ], [black[0], black[0], black[1], black[2], black[3]], 11, 22, { u: pose.mouthOpen ? MOUTH : orange[2], lid: '#ffffff' });
    art(layer, pose, [
      '...MMMM...',
      '...M..M...',
      'nnnnnnnnnn',
      'nNccNNNrNm',
      'nNccNNrrNm',
      'nNNNNNNNNm',
      'nNYYNNttNm',
      'mmmmmmmmmM',
    ], black, 30, 42);
  };
  LOWER_FEET['umberto-wrongturn'] = 41; // the suitcase stays on the floor
  addGuest('animals', { name: 'Umberto Wrongturn', look: { animal: penguin }, quest: {
    words: 'Wark! (He turned left at the last iceberg. Is this the South Pole, please?)',
    thanks: 'Wark! (He unpacks his suitcase. It is full of snow.)', sorry: 'Wark... (He turns his map around. And around again.)', change: { people: 2, bread: -1 } },
  voice: { voice: 'duck', tone: -4 }, story: `series | 4 | odd | sometimes
    Wark. (For a South Pole, it is rather warm. May he move into your ice cellar?) | Wark! (He writes his name on the door, above "butter".) | (He opens his suitcase and sits down in the snow.) | w-2 p3
    Wark! (He sent a postcard home. Two hundred penguins are at your gate. May they come in?) | WARK! (They walk in, two by two. All of them bow.) | (Two hundred penguins turn around and say sorry.) | b-5 p6
    Wark! (Your stairs would make a fine ice slide. The penguins have a bucket ready. May they?) | WHEEE! (The queue goes twice around the castle.) | (They slide down the roof instead. Quietly.) | g6 w-2` });

  const crab = (layer, pose) => {
    const shell = PALETTE.red;
    const step = swingOf(pose);
    [[12, -2], [15, -1], [18, 0], [27, 0], [30, 1], [33, 2]].forEach(([x, lean], index) => {
      const swing = index % 2 === 0 ? step : -step;
      layer.rect(x, 44, 3, 3, shell[2]);
      layer.rect(x + lean + swing, 46, 2, 4, shell[index % 2 === 0 ? 2 : 1]);
    });
    layer.rect(10, 37, 4, 3, shell[2]);
    layer.rect(11, 39, 5, 3, shell[2]);
    layer.rect(34, 37, 4, 3, shell[2]);
    layer.rect(32, 39, 5, 3, shell[2]);
    ball(layer, 24, 42, 11, 5.6, shell, 0.12);
    art(layer, pose, [
      '..WWWW...WWWW.',
      '..WWXXW..WWXXW',
      '..WWeeW..WWeeW',
      '..WWWW...WWWW.',
      '...33.....33..',
      '...33.....33..',
      '..............',
      '..............',
      '..............',
      '...k.....k....',
      '....kkkkk.....',
    ], shell, 17, 32, { W: '#ffffff', X: pose.eyesClosed ? '#ffffff' : OUTLINE });
    if (pose.mouthOpen) layer.rect(22, 42, 3, 2, MOUTH);
    const claw = pose.mouthOpen ? [
      '.........',
      '...33.33.',
      '.4433.333',
      '44333.333',
      '44333.333',
      '444333333',
      '.4333333.',
      '..33332..',
      '...322...',
    ] : [
      '...33....',
      '.3333....',
      '4433..33.',
      '443...333',
      '444..3333',
      '444433333',
      '.4333333.',
      '..33332..',
      '...322...',
    ];
    layer.map(claw, { 2: shell[2], 3: shell[3], 4: shell[4] }, 7, 28);
    layer.map(claw, { 2: shell[2], 3: shell[3], 4: shell[3] }, 32, 28, true);
  };
  addGuest('animals', { name: 'Sidney Sidestep', look: { animal: crab }, quest: {
    words: 'Clack! (The carpet goes forwards. He does not. May he lay a second one, sideways?)',
    thanks: 'Clack clack! (He bows to the side, into a pillar.)', sorry: 'Clack. (He leaves as he came, along the wall.)', change: { gold: -20, people: 4 } },
  voice: { voice: 'chatter', tone: -4.5 }, needs: 'harbour-open', story: `varied | 5 | odd | sometimes
    Clack, clack! (He cuts ribbons, ropes and beards. Would you like a haircut?) | Snip! (Very short on the left. By noon it is the fashion.) | Snap. (He trims the curtain. It is a skirt now.) | g4 p-1
    Clack! (Your guards march sideways now. They need a much wider gate. May he build one?) | Clack! (They all come in at once. It looks lovely.) | Clack... (They all squeeze in. It takes until supper.) | w-3 p4
    Clack! (He held a pirate by the nose until he dropped his purse. Would you like it?) | Clack! (The pirate is still running. Straight ahead.) | Clack? (He goes to give it back. It takes days.) | g7 p-1` });

  const flamingo = (layer, pose) => {
    const { rose, gold } = PALETTE;
    const step = swingOf(pose);
    const lift = pose.legs === 'pass' ? 1 : 0;
    if (step) {
      layer.rect(26 + step, 33, 1, 15, rose[2]);
      layer.rect(26 + step, 48, 4, 1, rose[2]);
    } else {
      layer.line(26, 33, 31, 37, rose[2]);
      layer.line(31, 37, 25, 39, rose[2]);
      layer.rect(22, 39, 3, 1, rose[2]);
    }
    layer.rect(21, 33, 1, 12, rose[3]);
    art(layer, pose, ['Yyy...', 'Yyy...', 'Yyy...', 'Yyyyy.', 'yyyyyg', 'GGGGGG'], gold, 20, 44 - lift);
    art(layer, pose, [
      '................3333......',
      '...............344333.....',
      '...............34433X3....',
      '...............3443e33ww..',
      '..............3443.33wwkk.',
      '..............343...uWkkk.',
      '.............3443.....kk..',
      '.............343..........',
      '.............343..........',
      '.............3443.........',
      '..............3443........',
      '...............3443.......',
      '................3443......',
      '................3443......',
      '....444444......3443......',
      '..4444444444....3443......',
      '.444444444444..44433......',
      '2344444444444444433.......',
      '2333444444444444333.......',
      '22333344444433333332......',
      '.222333333322233333.......',
      '...2223332222333332.......',
      '......2222222222222.......',
      '.........2222222..........',
    ], rose, 11, 10, { u: pose.mouthOpen ? MOUTH : null });
  };
  addGuest('animals', { name: 'Sabrina Stilts', look: { animal: flamingo }, quest: {
    words: 'Hronk! (One leg is plenty, she says. May she teach your guards to stand like that?)',
    thanks: 'Hronk! (Lesson one: do not laugh. Lesson two: ouch.)', sorry: 'Hronk. (She looks at your two feet. What a waste.)', change: { people: 3, gold: -5 } },
  voice: { voice: 'goose', tone: 4.5 }, story: `gamble | 5 | odd | sometimes
    Hronk! (It works! Thirty guards need only thirty boots. May she sell the other thirty?) | Hronk! (All for the left foot. Somebody bought them!) | (She plants a tulip in every boot. It looks nice.) | g8
    Hronk... (One guard sneezed. All thirty fell over, one by one. Will you pay for the vases?) | (Next time, she will put them further apart.) | (She hides the pieces under one wing.) | g-5 p1` });

  const walrus = (layer, pose) => {
    const { dirt, gold, red, blue } = PALETTE;
    const step = swingOf(pose);
    layer.rect(9 + step, 46, 9, 3, dirt[2]);
    layer.rect(8 + step, 43, 4, 4, dirt[2]);
    ball(layer, 22.5, 42.5, 12, 7.8, dirt, 0.05);
    ball(layer, 23, 36, 9.5, 10, dirt, 0.08);
    layer.rect(13 - step, 47, 8, 3, dirt[3]);
    layer.rect(26 + step, 47, 8, 3, dirt[2]);
    layer.rect(13 - step, 47, 6, 1, dirt[4]);
    art(layer, pose, [
      '......33333333......',
      '....344433333333....',
      '...34443333333333...',
      '...34433333333332...',
      '...3433X33333X332...',
      '...3333e33333e332...',
      '...33333jjjj33332...',
      '...33333333333332...',
    ], dirt, 14, 20);
    if (pose.mouthOpen) layer.rect(21, 34, 5, 2, MOUTH);
    [[17, 33], [27, 33]].forEach(([x, y]) => {
      layer.rect(x, y, 3, 7, '#ffffff');
      layer.rect(x + 2, y, 1, 7, PALETTE.white[1]);
      layer.rect(x + 1, y + 7, 1, 1, PALETTE.white[1]);
    });
    art(layer, pose, [
      '.ff....................ff.',
      'ff......................ff',
      'ff.......fffjjfff.......ff',
      'fff...ffffffffffffff...fff',
      '.ffffffffffFFffffffffffFF.',
      '..ffffFFfffFFfffffFFfffF..',
      '...FFFFffFF..FFffffFFFF...',
      '.....FFFF......FFFFF......',
    ], dirt, 11, 24, { f: gold[4], F: gold[3] });
    layer.map(['.qrr.', 'qrRrr', 'qrrrr', '.qqr.', '.b.b.', '.b.b.'], { q: red[2], r: red[3], R: gold[4], b: blue[3] }, 21, 40);
    layer.map(['yYyyyyg', 'y.Yyg.g', 'y.Yyg.g', '.yYygg.', '...y...', '..yyg..', '.MMMMM.'], LETTERS, 34, 43); // the cup
  };
  LOWER_FEET['walter-tuskington'] = 42; // and so does his cup
  addGuest('animals', { name: 'Walter Tuskington', look: { animal: walrus }, quest: {
    words: 'Hrrumf! (He won a moustache contest and lost his comb. May he use your garden rake?)',
    thanks: 'Hrrumf! (He combs for an hour. The rake is so proud.)', sorry: 'Hrrumf. (He looks at your hedge. It turns pale.)', change: { people: 4, wood: -2 } },
  voice: { voice: 'bear', tone: -4 }, story: `same | 5 | odd | sometimes
    Hrrumf. (The one who came second cries every night. May he have a cup as well?) | Hrrumf! (It says "Best Moustache on Land".) | Hrrumf. (He lends him the left half of his own.) | g-4 p5
    Hrrumf! (People pay one fish to touch the moustache. He has too many fish. Want some?) | (He waves goodbye. So does the moustache.) | (He sits down on the fish. They are quite soft.) | b7 g-1` });

  // One ladybird looks to the right. Bigger ones carry smaller ones.
  const LADYBIRDS = {
    big: [
      '.....44443...j.j.',
      '...444433333.j.j.',
      '..44jj3333jjjjjj.',
      '.444jj33333jWWWjj',
      '.4333333jj3jWWXjj',
      '43jj3333jj3jWWejj',
      '43jj33333333jjuu.',
      '2222jj2222222jj..',
      '...j...j...j.....',
    ],
    middle: [
      '....4443...j.j',
      '..444333333j.j',
      '.44jj333jjjjj.',
      '.43jj333jWWWjj',
      '43333jj3jWWXjj',
      '43333jj33WWej.',
      '.2222222.juu..',
      '..j...j..j....',
    ],
    small: [
      '...443....j.',
      '.444333jjjj.',
      '.4jj33jWWWjj',
      '43jj33jWWXjj',
      '4333jj3WWej.',
      '.2222222uu..',
      '..j...j.....',
    ],
  };
  const LADYBIRD_TOWER = [['big', 15, 41], ['middle', 17, 34], ['middle', 14, 27, true], ['small', 19, 21], ['small', 16, 15]];
  const ladybirds = (layer, pose) => {
    const { red, black } = PALETTE;
    const step = swingOf(pose);
    const colors = { 2: red[2], 3: red[3], 4: red[4], j: black[2], W: '#ffffff', X: pose.eyesClosed ? '#ffffff' : OUTLINE, e: OUTLINE, u: pose.mouthOpen ? red[4] : black[2] };
    LADYBIRD_TOWER.forEach(([size, x, y, isTurned = false], floor) => {
      const sway = floor === 0 ? 0 : step * (floor % 2 === 0 ? 1 : -1);
      const { context } = layer;
      context.globalCompositeOperation = 'source-atop'; // a dark line on the one below
      layer.map(LADYBIRDS[size].map((row) => row.replace(/[^.]/g, 'e')), colors, x + sway, y + 1, isTurned);
      context.globalCompositeOperation = 'source-over';
      layer.map(LADYBIRDS[size], colors, x + sway, y, isTurned);
    });
  };
  LOWER_FEET['ruby-plus-four'] = 47;
  addGuest('animals', { name: 'Ruby Plus Four', look: { animal: ladybirds }, quest: {
    words: 'Bzip! (They had to climb on each other to see you. May they sit on your armrest?)',
    thanks: 'Bzip! (They walk up your sleeve, the smallest first.)', sorry: 'Bzip. (They climb down. Everybody steps on somebody.)', change: { people: 2 } },
  voice: { voice: 'bee', tone: 6 }, story: `changer | 5 | plain | sometimes
    Bzip! (They eat what eats your cabbages. May they move into the kitchen garden?) | Bzip! (They tie on their napkins. Red ones, with dots.) | (They fly off. The caterpillars cheer.) | b4 w-1 | | bread
    Bzip! (The one at the bottom would like to be on top for once. Will you hold the others?) | (She sees you now! She thought you were taller.) | (She sighs. The whole tower goes up and down.) | p3` });

  const elephant = (layer, pose) => {
    const { black, white, red } = PALETTE;
    const skin = [black[2], black[3], white[0], white[1], white[2]];
    drawLegs(layer, pose, [[10, true], [14, false], [22, true], [26, false]], 43, 4, skin[3], skin[2], '#ffffff');
    layer.rect(6, 38, 2, 1, skin[2]);
    layer.rect(5, 39, 2, 3, skin[2]);
    layer.rect(5, 42, 1, 2, skin[1]);
    ball(layer, 18, 40, 11, 7, skin, 0.05);
    art(layer, pose, ['...rrrrrr', '.rrRRrrrr', 'rrrrrrrrr', 'rrYrrrYrr', 'yyyyyyyyy', '.y..y..y.'], red, 8, 33);
    art(layer, pose, [
      '...............1.1............',
      '..............1.1.............',
      '..3333.....4444444333.........',
      '.344433..44444444433333.......',
      '344iii33.444444433333333.333..',
      '34iiiip334444444333333332ii33.',
      '34iiipp334443X33333X33332ip332',
      '34iiipp334443e33333e33332pp332',
      '33iippp334444333333333332pp332',
      '.33ippp324ii33333333ii322p332.',
      '..33pp3323ii33333333ii322332..',
      '...33332.23333333333332.222...',
      '.....22...22333333333222......',
      '............222222222.........',
    ], skin, 10, 23);
    const isTooting = pose.mouthOpen || pose.smiling;
    const trunk = isTooting ? [
      '...........2332',
      '...........4432',
      '............432',
      '............432',
      '...........4432',
      '4444.....444332',
      '444444444443322',
      '.44333333333322',
      '..33333333322..',
      '....2222222....',
    ] : [
      '444433.......',
      '4444443......',
      '24444444.....',
      '..2344443....',
      '....34443....',
      '.....4443....',
      '.....4443....',
      '.....4432....',
      '.....443..33.',
      '.....4443443.',
      '.....2344432.',
      '......22222..',
    ];
    art(layer, pose, trunk, skin, 24, isTooting ? 25 : 31);
    if (isTooting) layer.rect(26, 35, 4, 2, MOUTH);
  };
  addGuest('animals', { name: 'Tuppence Toot', look: { animal: elephant }, quest: {
    words: 'Toot! (She is afraid of nothing. Nothing at all! Is Crumb the mouse here today?)',
    thanks: 'TOOT! (She hides behind you. You can see most of her.)', sorry: 'Toot. (She relaxes. Then somebody drops a crumb.)', change: { people: 3, wood: -2 } },
  voice: { voice: 'donkey', tone: 4.5 }, story: `series | 4 | odd | sometimes
    Toot! (She watered your garden with her nose. The gardener, too. Shall she go on?) | Toot! (The beans are happy. The gardener has a boat now.) | Toot. (She waters the carpet. A small flower grows.) | b6 g-2
    Toot... (She would like to say hello to the mouse, but she is shy. Will you come along?) | (Nose and paw! They both shook a little.) | (She practises on a potato with two ears.) | w5 p1 b-2` });

  const seal = (layer, pose) => {
    const { black, stone, red, blue, gold } = PALETTE;
    const skin = [black[1], black[2], black[3], black[4], stone[3]];
    const step = swingOf(pose);
    const isClapping = pose.mouthOpen || pose.smiling;
    art(layer, pose, [
      '...................22.....',
      '...................333....',
      '...........444....3333....',
      '..........44433..33333....',
      '.........444333333333.....',
      '.........4433X333333......',
      '.........4433e33333.......',
      '.........44333333uuz......',
      '.........4433333zzz.......',
      '.........443333zzz........',
      '.........443333zzz........',
      '........4443333zzzz.......',
      '.......44433333zzzz.......',
      '......444333333zzzz.......',
      '3.33.4443333333zzzz.......',
      '3333444333333333zzz.......',
      '.33344433333333zzz........',
      '..333333333333333322......',
      '...2333333333333322.......',
      '.....222222222222.........',
    ], skin, 9, 30, { u: pose.mouthOpen ? MOUTH : stone[4], z: stone[4] });
    if (isClapping) {
      const gap = pose.mouthOpen ? 0 : 2;
      layer.rect(28, 40 - gap, 4, 2, skin[3]);
      layer.rect(31, 39 - gap, 6, 2, skin[4]);
      layer.rect(28, 41 + gap, 9, 2, skin[3]);
    } else {
      layer.rect(27 + step, 47, 8, 3, skin[3]);
      layer.rect(28 + step, 44, 3, 4, skin[3]);
      layer.rect(20 - step, 48, 6, 2, skin[2]);
    }
    layer.map([
      '...WWW...',
      '.WWWbbbB.',
      '.rWWbbBB.',
      'rrrWbBBBY',
      'rrrrgyyyY',
      'qrrrWwwyg',
      '.qrWWwwg.',
      '.qqWwwwv.',
      '...wwv...',
    ], { W: '#ffffff', w: PALETTE.white[2], v: PALETTE.white[1], r: red[3], q: red[2], b: blue[3], B: blue[2], y: gold[3], Y: gold[3], g: gold[2] }, 25, 21);
  };
  addGuest('animals', { name: 'Yolanda Clapper', look: { animal: seal }, quest: {
    words: 'Arf! Arf! (She claps at everything you say. May she stay for your next speech?)',
    thanks: 'Arf! (She claps, because you said yes.)', sorry: 'Arf! (She claps. It was a very good no.)', change: { people: 3, bread: -2 } },
  voice: { voice: 'dog', tone: 4 }, story: `varied | 4 | odd | sometimes
    Arf! (One seal is not a crowd, so she brought nine friends. Do you have some fish?) | (Twenty flippers! Your ears ring until Friday.) | (They clap very, very slowly. That is worse.) | b-5 p6
    Arf! (There is nothing that she cannot balance on her nose. May she try your crown?) | (Round and round it goes. It never looked so good.) | (She balances a guard. He salutes.) | g5
    Arf! (People walk for miles to hear her clap. May she have wood for a stage?) | Arf! (The show lasts two hours. It is all clapping.) | (She claps in the kitchen. The plates join in.) | w-4 g7` });

  const sloth = (layer, pose) => {
    const { dirt, wood, gold, leaf } = PALETTE;
    const step = swingOf(pose);
    layer.rect(10, 14, 3, 32, wood[2]); // a pole with a branch, on a little cart
    layer.rect(10, 14, 1, 32, wood[3]);
    layer.rect(8, 14, 32, 3, wood[2]);
    layer.rect(8, 14, 32, 1, wood[3]);
    [[7, 12], [15, 11], [38, 12], [36, 17], [21, 12]].forEach(([x, y]) => {
      layer.rect(x, y, 3, 2, leaf[3]);
      layer.rect(x + 1, y + 1, 2, 1, leaf[2]);
    });
    layer.rect(8, 44, 26, 3, wood[3]);
    layer.rect(8, 46, 26, 1, wood[2]);
    [9, 28].forEach((x) => {
      layer.rect(x + 1, 45, 3, 5, wood[1]);
      layer.rect(x, 46, 5, 3, wood[1]);
      layer.rect(x + (step === 0 ? 2 : 1), 47, 1, 1, gold[3]);
    });
    art(layer, pose, [
      '..kk..kk.......kk..kk...',
      '..33..33.......33..33...',
      '..33..32.......33..32...',
      '..33..32.......33..32...',
      '..33..32.......33..32...',
      '..333.332......33..32...',
      '..333..32.....333.332...',
      '..333..32.....33..332...',
      '...333.332...333.332....',
      '...3333333...3333332....',
      '...43333333.33333333....',
      '..44333333333ffffff33...',
      '..4433333333ffffffff32..',
      '.43333333333fjjffjjff2..',
      '.4333llW3333jjXffXjjf2..',
      '.433lLllW333fjeffejff2..',
      '..433Lll3333ffffkkfff2..',
      '..33333333333fuffffu22..',
      '...3333333333ffuuuuf2...',
      '....33333333333ffff2....',
      '.....222333333222222....',
      '.......22222222.........',
    ], dirt, 14, 14, { X: pose.eyesClosed ? dirt[2] : '#ffffff', j: dirt[2], u: pose.mouthOpen ? MOUTH : dirt[1] });
  };
  addGuest('animals', { name: 'Zebulon Soon', look: { animal: sloth }, quest: {
    words: 'Goooo... (He has begun a sentence. It may take some days. Would you like the rest?)',
    thanks: '(He is so glad! You will see it on his face soon.)', sorry: '(He nods. The nod arrives after you have left.)', change: { people: 2, bread: -1 } },
  voice: { voice: 'tortoise', tone: -4 }, story: `series | 3 | odd | sometimes
    ...ood moooor... (This is still the same sentence. He needs a break. May he have a leaf?) | (He opens his mouth. The leaf has time to grow.) | (A leaf falls off his branch. He misses it by a day.) | b-2 p4
    ...ning! (Done! It was "good morning". It is evening now. May he begin another one?) | Hoooo... (This one will be "How are you?") | (He is relieved. He did not know what to say.) | p3` });

  // ---------------------------------------------------------------- creatures who can talk
  const mole = (layer, pose) => {
    const { black, dirt, leaf, gold } = PALETTE;
    const fur = [black[0], black[1], black[2], black[3], black[4]];
    const step = swingOf(pose);
    const eye = pose.eyesClosed ? '#ffffff' : OUTLINE;
    art(layer, pose, [
      '.....444444........',
      '...4443333333......',
      '..444333333333.....',
      '..443333yyy3yyy....',
      '.44333yyWWWyWWWy...',
      '.44333yWWWWyWWWWy..',
      '.44333yWXXWyWXXWy..',
      '.43333yWeeWyWeeWypp',
      '.433333yWWWyWWWyppP',
      '.4333333yyy3yyy3ppP',
      '.43333333333333333.',
      '.433333333333333...',
      '.4333333uWWu33.....',
      '.43333rr2rr3.......',
      '.43333rqrqr333.....',
      '433333rr2rr3333....',
      '433333333333333....',
      '433333333333333....',
      '333333333333333....',
    ], fur, 14, 21, { X: eye, u: pose.mouthOpen ? MOUTH : pose.smiling ? fur[1] : fur[3] });
    ball(layer, 23.5, 50, 15.5, 10.5, dirt, 0.02);
    layer.context.clearRect(0, FLOOR + 1, SPRITE.width, 6);
    [[10, 45], [16, 43], [30, 44], [35, 47], [22, 46], [13, 48], [27, 48]].forEach(([x, y]) => layer.rect(x + step, y, 2, 1, dirt[1]));
    [[18, 42], [33, 43], [25, 44], [12, 46]].forEach(([x, y]) => layer.rect(x - step, y, 2, 1, dirt[4]));
    [15, 28].forEach((x) => { // big pink hands on the rim
      layer.rect(x, 39, 5, 3, PALETTE.pink[3]);
      layer.rect(x, 39, 5, 1, PALETTE.pink[4]);
      [0, 2, 4].forEach((finger) => layer.rect(x + finger, 42, 1, 1, '#ffffff'));
    });
    layer.rect(36, 39, 1, 5, leaf[2]);
    layer.rect(37, 41, 2, 1, leaf[3]);
    art(layer, pose, ['.W.', 'WyW', '.W.'], gold, 35, 36);
  };
  addGuest('creatures', { name: 'Reginald Blinkley', look: { animal: mole }, quest: {
    words: 'Good day, dear cupboard! I am looking for His Majesty the king. Is he at home?',
    thanks: 'Splendid! Then I shall wait here, next to you.', sorry: 'What a pity. And what a well-spoken cupboard!', change: { people: 3, bread: -1 } },
  voice: { voice: 'ambrose', tone: 6.8, mark: 'snuffle-ask' }, story: `series | 5 | odd | often
    Still no king, dear cupboard! May I take a biscuit out of you while I wait? | How modern! I will leave a coin in your drawer. | Locked! Very wise. The world is full of mice. | b-2 g5
    New glasses! So you ARE the king, Your Majesty. May I still talk to the cupboard, please? | Dear cupboard! There is a king here. Do not stare. | I understand. It must be busy, holding cups. | p3` });

  const llama = (layer, pose) => {
    const { warm, plaster, brown, gold } = PALETTE;
    const wool = [warm[1], warm[2], warm[4], plaster[4], '#ffffff'];
    drawLegs(layer, pose, [[13, true], [16, false], [25, true], [28, false]], 43, 3, wool[3], wool[2], brown[2]);
    layer.rect(9, 32, 3, 5, wool[3]);
    layer.rect(9, 32, 2, 3, wool[4]);
    art(layer, pose, [
      '..444444444444433.....',
      '.4444444444444333333..',
      '444444444444443333333.',
      '4444444444444433333332',
      '3444444444444333333332',
      '3344443444433333333332',
      '3334433344333333333322',
      '2333333333333333333322',
      '2233332333322333333222',
      '.22222222222222222222.',
      '..22.222..222.222.22..',
    ], wool, 11, 33);
    art(layer, pose, ['rrrrrrrr', 'yyyyyyyy', 'tttttttt', 'bbbbbbbb', 'yyyyyyyy', 'rrrrrrrr', '.r.r.r.r'], wool, 14, 32);
    art(layer, pose, [ // Nope looks back, Yep looks at the king
      '...4.4............3.3...',
      '...44.4..........4.33...',
      '...444444......444433...',
      '..4444444......4444433..',
      '..3N44444......44443X3..',
      '.33e44444......44443e33.',
      '.k3344444......44443333k',
      '.33k44444......44443uu3.',
      '..3334444......4444333..',
      '....BBBBB......qqqqq....',
      '....44444......44433....',
      '....44444.....444433....',
      '....444444....444433....',
      '.....444444..444433.....',
      '......4444444444433.....',
      '.......44444444433......',
      '........444444433.......',
    ], wool, 15, 17, { u: pose.mouthOpen || pose.smiling ? MOUTH : wool[2], N: pose.eyesClosed || pose.smiling ? wool[3] : OUTLINE });
    layer.rect(19, 27, 2, 2, gold[3]);
    layer.rect(33, 27, 2, 2, gold[3]);
  };
  addGuest('creatures', { name: 'Yep and Nope', look: { animal: llama }, quest: {
    words: 'We love it here, Your Majesty! We do not! May we stay for dinner? Say yes! Say no!',
    thanks: 'Hooray! How awful! What is for dinner?', sorry: 'What a shame! At last, somebody listens to me!', change: { bread: -3, people: 4 } },
  voice: { voice: 'goat', tone: 4 }, story: `varied | 5 | odd | often
    Left! Right! We stood at your gate for three days, Your Majesty. May we have a signpost? | It points both ways! Finally! Oh no! | Then we stay! Then we go! Then we stay! | w-3 p4
    We sell our wool, Your Majesty! Nope is asleep, so please be quick. Will you buy it? | Done! Shhh! ... Brrr. WHO TOOK MY COAT? | I heard that! I only sleep with one ear! | g-3 p4
    We wrote you a poem, Your Majesty! I crossed it out! Will you read what is left? | It says "the". A lovely "the"! A terrible "the"! | It was too good! It was too bad! It was short! | p3
    We agree on something, Your Majesty: you are nice! May we sit down before it is over? | Aah! It is over! It is not! But thank you! | He said no! I like him now! I do not! | p3` });

  const jelly = (layer, pose) => {
    const { rose, stone } = PALETTE;
    const step = swingOf(pose);
    const wobble = step || (pose.mouthOpen ? 1 : 0);
    layer.rect(17 - step, 47, 4, 3, rose[1]);
    layer.rect(27 + step, 47, 4, 3, rose[1]);
    const widths = [10, 12, 14, 14, 13, 16, 18, 19, 20, 20, 19, 22, 23, 24, 25, 25, 25, 25];
    widths.forEach((width, row) => { // five soft ribs on three steps
      const lean = Math.round(wobble * (1 - row / widths.length) * 2);
      const left = 24 - Math.floor(width / 2) + lean;
      const isEdge = [4, 10].includes(row);
      for (let x = 0; x < width; x += 1) {
        const rib = ((x + 0.5) / width) * 5;
        const across = rib % 1;
        const tone = (across < 0.3 ? 4 : across < 0.8 ? 3 : 2) - (rib > 4 || isEdge ? 1 : 0);
        layer.dot(left + x, 27 + row, rose[Math.max(tone, 2)]);
      }
    });
    art(layer, pose, [
      '......M....',
      '.....M.....',
      '....rrr....',
      '...rRrrr...',
      '...rrrrq...',
      '.WWWqqqWWw.',
      'WWWWWWWWWWw',
      '.WW.WWW.Ww.',
    ], rose, 18 + wobble * 2, 20);
    art(layer, pose, [
      '..kk.....kk..',
      '.k.........k.',
      '..WWW...WWW..',
      '..WWX...WWX..',
      '..WWe...WWe..',
      '..WWW...WWW..',
      '.............',
      ...(pose.smiling ? ['....u...u....', '.....uuu.....'] : ['.....uuu.....', '....u...u....']),
    ], rose, 18 + wobble, 32, { X: pose.eyesClosed ? '#ffffff' : OUTLINE, u: pose.mouthOpen ? MOUTH : rose[0] });
    layer.rect(8, 45, 32, 2, stone[4]);
    layer.rect(8, 45, 20, 1, '#ffffff');
    layer.rect(11, 47, 26, 1, stone[2]);
  };
  addGuest('creatures', { name: 'Trudy Tremble', look: { animal: jelly }, quest: {
    words: 'I came on my own plate, Your Majesty. Could all the spoons please leave the room?',
    thanks: 'Thank you. One, two, three... Where is number four?', sorry: 'I am not afraid! I always shake like this.', change: { people: 3, gold: -5 } },
  voice: { voice: 'octopus', tone: 5 }, story: `series | 5 | odd | often
    The cook said "Hello, sweet thing", Your Majesty! May I sleep in the treasure room? | Gold is wonderful company. It is never hungry. | Then I will hide among the pickles. As one of them. | g4 b-1
    A small boy wants to be my friend, Your Majesty. He has a spoon! Shall I trust him? | He only wanted to dig a hole! We dug it together. | Then I will wobble away. With style, I hope. | p3 b-1` });

  // Four hundred moths in a coat. They have begun to eat it.
  const MOTH = { up: ['a...a', 'aa.aa', '.aba.', '..b..'], down: ['.....', '.aba.', 'aabaa', 'a...a'] };
  const mothMan = (layer, pose) => {
    const { black, plaster, warm, stone, gold, blue, red } = PALETTE;
    const beat = swingOf(pose) + (pose.mouthOpen ? 1 : 0) + (pose.smiling ? 1 : 0);
    const tones = [[plaster[3], warm[2]], [warm[3], warm[1]], [stone[4], stone[2]]];
    const moth = (x, y, index) => {
      const [a, b] = tones[index % tones.length];
      const isUp = (index + beat) % 2 === 0;
      layer.map(isUp ? MOTH.up : MOTH.down, { a, b }, x, y - (isUp ? 1 : 0));
    };
    layer.map(TROUSER_ROWS[pose.legs] || TROUSER_ROWS.stand, { P: black[2], p: black[1], K: PALETTE.brown[1], k: PALETTE.brown[0] }, 18, 44);
    layer.rect(18, 21, 12, 11, black[1]);
    [[17, 22, 0], [22, 21, 1], [26, 23, 2], [16, 27, 2], [21, 29, 0], [27, 27, 1]].forEach(([x, y, index]) => moth(x, y, index));
    [21, 26].forEach((x) => {
      layer.rect(x, 25, 3, 3, black[1]);
      layer.rect(x, 25, 2, 2, pose.eyesClosed ? black[1] : gold[4]);
      if (pose.eyesClosed) layer.rect(x, 27, 2, 1, gold[4]);
    });
    layer.map([
      '...2222211111...',
      '..221qq.qq1111..',
      '.2221rrqrr11110.',
      '22111rr.rr111110',
      '2211111y11111110',
      '211kkk111111.110',
      '21.kkkk11111.110',
      '21.1kk11y111.110',
      '21.111111kk1.110',
      '...1111111kk....',
      '...11111y1k1....',
      '..111111111100..',
      '..1.11.111.100..',
    ], { 0: blue[0], 1: blue[1], 2: blue[2], k: black[1], q: red[2], r: red[3], y: gold[3] }, 16, 32);
    [[11, 41, 1], [31, 41, 0], [33, 23, 0], [10, 25, 1], [37, 34, 2], [7, 33, 0], [35, 14, 1], [11, 16, 2]].forEach(([x, y, index]) => moth(x, y, index));
    layer.map([
      '..jJJjjjjj..',
      '..jJjjjjjK..',
      '..jJjjjjjK..',
      '..jJjjjjjK..',
      '..jJjjjjjK..',
      '..rrrrrrrq..',
      'jJJJjjjjjjjK',
    ], LETTERS, 18, 15);
  };
  addGuest('creatures', { name: 'Vincent Notmoth', look: { animal: mothMan }, quest: {
    words: 'I am one normal man, Your Majesty, and not four hundred moths. May I stand by the lamp?',
    thanks: 'We thank you! I mean I. One I. With two legs.', sorry: 'Then we fly home. Walk! I walk home. On feet.', change: { people: 4, gold: -5 } },
  voice: { voice: 'spirit', tone: 5 }, story: `varied | 5 | odd | often
    I bought a wool coat, as men do. It was delicious. May I have another, Your Majesty? | I will wear it at once! Well, after lunch. | A scarf, then? A glove? Half a sock? | g-3 p4
    My left arm flew into the kitchen, Your Majesty. Every man knows this. May I go and get it? | Found it! It was sitting around a candle. | Never mind. I will make a new one from my knee. | p3 b-1
    It is spring, Your Majesty, and some of me got married. May all of me stay here? | All of me is crying! It is one very small tear each. | Then some of me will go. The rest will write. | p4 b-3` });

  const stone = (layer, pose) => {
    const rock = PALETTE.stone;
    const { wood, red } = PALETTE;
    const isWalking = pose.legs !== 'stand';
    const lift = isWalking ? 3 : 0; // he has feet, but only while he walks
    const step = swingOf(pose);
    if (isWalking) {
      [[15, 1], [28, -1]].forEach(([x, side]) => {
        layer.rect(x + step * side, 46, 3, 4, rock[3]);
        layer.rect(x + step * side, 48, 6, 2, rock[4]);
      });
    }
    const top = 27 - lift;
    layer.rect(27, top - 9, 1, 11, wood[2]);
    layer.line(27, top - 4, 23, top - 7, wood[2]);
    art(layer, pose, [
      '......lll...',
      '.....lLLll..',
      '.lll..LLL...',
      'llLLl..lll..',
      '.LLL..lLLll.',
      '.......LLL..',
    ], rock, 18, top - 13);
    art(layer, pose, [
      '.........33333333.........',
      '......334444433333333.....',
      '....33444444333333333332..',
      '...344444443333333333332..',
      '..34444444333333333333322.',
      '..34444443333333333333322.',
      '.344444433333333333333322.',
      '.344444333333333333333222.',
      '3444443333333333333333222.',
      '3444433333333333333332222.',
      '34443333333333333333322222',
      '34433333333333333333222222',
      '34333333333333333332222222',
      '33333333333333333322222222',
      '33333333333333333322222221',
      '33333333333333333222222221',
      '23333333333333332222222211',
      '22333333333333322222222111',
      '.222223333332222222221111.',
      '..2222222222222222111111..',
    ], rock, 11, top);
    layer.rect(11, 47 - lift, 26, 1, rock[2]);
    layer.rect(12, 48 - lift, 24, 2, rock[1]);
    layer.map([
      '...llllll.....',
      '.lllllLllll...',
      'llLlllLLllLll.',
      '.L.LlL.LlL.L..',
      '....L...L.....',
    ], LETTERS, 16, top - 1);
    [[33, 44], [35, 45]].forEach(([x, y], index) => {
      layer.rect(x, y - lift, 1, 3, '#ffffff');
      layer.rect(x - 1, y - 2 - lift, 3, 2, red[index === 0 ? 3 : 2]);
    });
    layer.map([
      '.kk.....kk..',
      '............',
      '.WWWW...WWWW',
      '.WWXX...WWXX',
      '.WWee...WWee',
      '............',
      '............',
      pose.smiling ? '.....uuuuu..' : '.......uu...',
    ], { k: rock[0], W: '#ffffff', X: pose.eyesClosed ? '#ffffff' : OUTLINE, e: OUTLINE, u: pose.mouthOpen ? MOUTH : rock[0] }, 19, top + 6);
  };
  addGuest('creatures', { name: 'Rollo Stayput', look: { animal: stone }, quest: {
    words: 'I am a stone, Your Majesty. I have always been here. Did you see me come in?',
    thanks: 'Oh. Then please look out of the window for a moment.', sorry: 'Good! Because nobody came in.', change: { people: 2 } },
  voice: { voice: 'woody', tone: -4.6 }, story: `series | 5 | odd | often
    Yesterday I was by the door, Your Majesty. Nobody can explain it. May I stay over here? | Good. Now watch me. I am not moving. You see? | Then close your eyes and count to nine hundred. | w-1 p3
    People sit on me and tell me secrets, Your Majesty. Do you want to know who ate the pie? | It was you. You sat on me on Monday. | Wise! Then we both say nothing about Monday. | g5 b-1
    Standing still is hard work, Your Majesty. After six hundred years, may I have a chair? | Ah! Do I look any different? No? Perfect. | Then I will stand still standing up. As always. | w-2 g4` });

  const sockMonster = (layer, pose) => {
    const { teal, plaster, red, gold, blue, white, stone } = PALETTE;
    const step = swingOf(pose);
    const horn = ['4...', '44..', '443.', '443.', '4433', '.443', '.433', '..43', '..43', '..33', '..33', '..33'];
    const hornColors = { 4: plaster[4], 3: plaster[2] };
    layer.map(horn, hornColors, 11, 16);
    layer.map(horn, hornColors, 33, 16, true);
    layer.rect(15, 18, 18, 1, stone[4]);
    const socks = [ // [rows, two colours, x]
      [['aa.', 'bb.', 'aa.', 'bb.', 'aaa.', 'aaab'], red[3], '#ffffff', 16],
      [['aa.', 'aa.', 'aa.', 'aaaa', 'abab'], gold[3], gold[1], 22],
      [['ba.', 'ab.', 'ba.', 'ab.', 'baba', 'abab'], blue[3], white[3], 28],
    ];
    socks.forEach(([rows, a, b, x]) => layer.map(rows, { a, b }, x + step, 19));
    layer.rect(14 - step, 47, 7, 3, teal[1]);
    layer.rect(26 + step, 47, 7, 3, teal[1]);
    art(layer, pose, [
      '......4..4..4..3..3.....',
      '.....444444433333333....',
      '....44444443333333333...',
      '...4444444433333333333..',
      '..444WWWW433WWWWWW3333..',
      '..444WWWX43WWWWWWWW333..',
      '.4444WWWe43WWWWWXXW3332.',
      '.4444WWWW33WWWWWeeW3332.',
      '44444333333WWWWWeeW33322',
      '444443333333WWWWWW333322',
      '44443333333333333333322.',
      ...(pose.mouthOpen ? [
        '4444kkkkkkkkkkkkkkk33322',
        '44443kWWuuuuuuuWWk333322',
        '44433kWWuuuuuuuWWk333222',
        '.44333kuuuuuuuuuk333322.',
        '444333kuupppppuuk33322..',
        '4433333kpppppppk3333222.',
        '43333333kkkkkkk3333222..',
      ] : [
        '4444kkkkkkkkkkkkkkk33322',
        '44443kWWuuuuuuuWWk333322',
        '44433kWWuupppuuWWk333222',
        '.443333kkpppppkk3333322.',
        '4443333333kkkk333333322.',
        '44333333333333333333222.',
        '4333333333333333333222..',
      ]),
      '33333333333333333332222.',
      '.333333333333333332222..',
      '.3323332333233323322.2..',
      '..32.332.332.322.22.....',
    ], teal, 12, 27, { u: MOUTH, X: pose.eyesClosed ? '#ffffff' : OUTLINE });
  };
  addGuest('creatures', { name: 'Snaffle Leftsock', look: { animal: sockMonster }, quest: {
    words: 'I took one sock from every pair in town, Your Majesty! May I give them back?',
    thanks: 'There! Nine hundred socks. I kept one. Or six.', sorry: 'Then I must grow a lot more feet.', change: { people: 4, gold: -5 } },
  voice: { voice: 'dwarf', tone: 4 }, story: `series | 5 | odd | often
    Now every sock has a partner, Your Majesty, and washing day is boring. May I mix them up? | Stripes with dots! Dots with ducks! It is art! | Then I will only mix yours. At night. A little. | g5 p-1
    I found a sock with no partner at all, Your Majesty. I know how that feels. May I keep it? | Look, we hang side by side! His name is Lefty. | Then keep it warm. It likes a story at bedtime. | p3` });
}
