// The great story: who sat in the seventh chair? Five parts, one for every rank of the kingdom.
//
// Lucian Vane is the chamberlain of the Round Table. He keeps the empty chair clean, and he helps the king exactly when it is
// needed. Each time he takes something small with him, and from then on it hangs on his coat ("hold"). The people who knew the
// old king cost something and bring nothing but a piece of the truth ("proofs"). In the city Vane makes his move, and how bad
// it is depends on hold. In the capital the story ends in one of four ways:
//   osmund    three proofs, a doctor for the tower, and a no to Vane now and then: the old king comes down himself
//   exposed   enough proofs, and everything is told: at least two, and one more for everything he holds above three
//   forgiven  the king lets him go
//   reign     he gets the chair for some days, and then he gives it back by himself
// What is true: Osmund the Mild could not say no. So he left by the window, went up the bell tower and played deaf. The letter
// for the boy who polished his chair got lost in a wall. The boy was Lucian, and the seventh stroke of the bell was for him.
//
// Nothing here decides about the chair itself, see rank.js. What the answers move stands in court/words/rival.js.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[0], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], p: P.pink[3], Q: P.pink[2], I: P.pink[4], h: P.skin[3], H: P.skin[2], d: P.brown[3], D: P.brown[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // ================================================================ how they look
  // ---- Lucian Vane: tall and thin, black and purple, white gloves, and a cloth in the hand. Everything he has got can be seen.
  const THINGS = { // in the order in which he can get them. name: with "your" before it
    key: { name: 'key', left: 19, top: 39, rows: ['.yy.', 'yGGy', '.yy.', '.y..', '.yy.', '.y..', '.yy.'] },
    sheet: { name: 'name', left: 10, top: 34, rows: ['.FFFrFFF', 'FfFFRFFF', '.AAArAAA'] },
    whistle: { name: 'guards', left: 19, top: 31, rows: ['rr........', 'Rrr.......', '.Rrr......', '..Rrr.....', '...Rrr....', '....Rrr...', '.....RrSSs', '......RSks', '.......ss.'] },
    knife: { name: 'letters', left: 25, top: 38, rows: ['.n.', '.N.', 'yyg', 'WSs', 'WSs', '.S.'] },
    seal: { name: 'seal', left: 24, top: 32, rows: ['.rrr.', 'rYyYR', 'ryyyR', 'rrrRR', '.RRR.', '.q.q.'] },
    ermine: { name: 'fur collar', left: 15, top: 29, rows: ['..WW..........WW..', '.WWWWWw....wWWWWw.', 'WWkWWWWWWWWWWWkWWw', 'WWWWWkWWWWkWWWWWWw', '.wWWWWWWWWWWWWWww.', '...wwWWkWWWWww....'] },
  };
  const vanesLook = { hair: 'black', top: 'black', legs: 'black', face(brush, pose) {
    brush(3, 1, 5, 1, P.black[4]); // combed until it shines
    brush(2, 3, 2, 3, P.grey[3]);
    brush(5, 3, 3, 1, P.black[2]);
    brush(4, 4, 2, 1, P.black[1]); brush(8, 3, 2, 1, P.black[1]); // one brow is always higher
    brush(3, 8, 2, 1, P.black[1]); brush(7, 8, 2, 1, P.black[1]);
    if (!pose.mouthOpen) brush(5, 8, 2, 1, P.skin[1]);
    brush(5, 9, 2, 1, P.black[1]); brush(5, 10, 3, 1, P.black[1]); brush(6, 11, 1, 1, P.black[1]);
  } };
  const COAT = [
    '...uK......Ku...', '...uKKwWWwKKu...', '...KKKKwWKKKK...', '..jKKKKwwKKKKK..', '.jKKjKKyKKKKKKK.', '.jKKjKKKKKKKKKK.', '.jKKjKKyKKKKKKK.', '.jKKjKKKKKKKKKK.', '.jKKjKKyKKKKKKK.',
    '.jKKMMMgMMMMKKK.', '.WWKjKKKKKKKKWW.', '.WwjjKKKKKKKKWw.', '...jjKKKKKKKK...', '..ujjKKK.KKKKu..', '..ujjKK...KKKu..', '..uujK.....KKu..', '..uuj.......Ku..', '...u.........u..',
  ];
  const CROWN = ['y....y....y', 'yy..yYy..yy', 'YyyyyyyyyyG', 'yBygrrrgyBG', 'YyyyyyyyyGG'];
  const vane = (things, hasCrown) => (layer, pose) => {
    const step = swingOf(pose);
    const brush = (x, y, width, height, color) => layer.rect(x, y, width, height, color);
    const wear = (id) => { if (things.includes(id)) draw(brush, THINGS[id].left, THINGS[id].top, THINGS[id].rows); };
    wear('sheet');
    [[21 - step, 1], [26 + step, 2]].forEach(([x, tone]) => {
      layer.rect(x, 41, 3, 7, P.stone[tone]);
      layer.rect(x, 48, 4, 2, P.black[tone - 1]);
    });
    drawCastHead(layer, vanesLook, pose, castColors(vanesLook, pose), 18, 19, false);
    draw(brush, 16, 28, COAT);
    draw(brush, 23, 28, ['KKK', '.K.']); // the point of his beard lies on the collar
    if (hasCrown) draw(brush, 18, 16, CROWN);
    draw(brush, 29, 38, ['.WWWw.', 'WWWWWw', 'WbWWWw', 'WWbWWw', '.WWbWw', '.WWWw.', '..Ww..']); // the cloth
    ['whistle', 'ermine', 'seal', 'key', 'knife'].forEach(wear);
  };
  const vaneLook = (hold, hasCrown = false) => ({ id: `rival-vane-${hold.join('-') || 'nothing'}${hasCrown ? '-crown' : ''}`, animal: vane(hold, hasCrown) });

  // ---- Old Quince, bent like his tree
  HATS.rivalQuince = (brush, look) => {
    HATS.straw(brush, look);
    draw(brush, 7, -6, ['...LL.', '.LLl..', '.rrzl.', 'rWrR..', 'rrrR..', '.RR...']);
  };
  const soilOnKnees = (brush) => { draw(brush, 2, 12, ['zllllllz', 'zllllllz', 'zlnnnnlz', 'zlnmmnlz', 'zllllllz', '.zzzzzz.']); };
  Object.assign(ITEMS, {
    rivalCan: held(12, 7, ['....xxx....', '...x...x...', '.sSSSSsx..S', '.sSsssxx.SS', '.sSsssxxSs.', '.sSsssxss..', '.sssssxx...', '..xxxxx....']),
    rivalApple: held(12, 7, ['....z..', '...zLL.', '.rrzrr.', 'rWWrrrR', 'rWrrrrR', 'rrrrrRR', '.rrrRR.', '..RRR..']),
    rivalBox: held(12, 6, ['nNNNNNNNNN', 'NnnnnnnnnM', 'mmmmmmmmmM', 'nNNNyyNNNM', 'NNNNyGNNNM', 'nNNNNNNNNM', 'mmmmmmmmmM']),
    // the shirt of a king, held by the shoulders
    rivalShirt: held(12, 3, ['.WW.....Ww.', 'WWWWwwwWWWw', 'WWWWWWWWWWw', 'WwWWWWWWWwW', '..WyWyWyw..', '..WyyyyYw..', '..WgggggW..', '..WWWWWWw..', '..WWWWWWw..', '..WWWWWWw..', '..WwWWwWw..']),
    rivalBag: held(12, 7, ['..NN...', '.fAAf..', '..NN...', '.fFFA..', 'fFFFFA.', 'fFFfFA.', 'fFfFFAA', '.AAAAA.']),
    rivalRope: held(13, -3, ['nN.....', '.nN....', 'nN.....', '.nN....', 'nN.....', '.nN....', 'nN.....', '.nN....', 'nN.....', '.nN....', 'nN.....', '..gg...', '.yYyg..', '.yYyg..', '.yyyg..', 'yYyyyg.', 'GGGGGG.', '..xx...']),
    rivalLantern: held(12, 8, ['.xx..', 'x..x.', 'xxxxx', 'xYYYx', 'xYWYx', 'xYYyx', 'xxxxx'], GUEST_CHILD_HAND),
    rivalSpoon: held(12, 3, ['.SS.', 'SSSs', 'SSss', '.ss.', '.s..', '.s..', '.s..', '.s..'], GUEST_CHILD_HAND),
    rivalLetter: held(12, 7, ['FFFFFFF.', 'FkkFkkFF', 'FFFFFF..', 'FkFkkFFF', 'FFFFFFF.', 'FkkFFFFF', 'AAAAAA..'], GUEST_CHILD_HAND),
  });

  // ---- Nanny Starch, with pegs on her cap and a basket on her back
  HATS.rivalStarch = (brush) => {
    draw(brush, 0, -3, ['...WWWWWW...', '.WWWWWWWWWw.', 'WWWWWWWWWWWw', 'BBBBBBBBBBBB']);
    [2, 6, 10].forEach((x) => { brush(x, -5, 1, 4, P.wood[4]); brush(x + 1, -5, 1, 4, P.wood[2]); });
  };
  const laundry = (brush) => draw(brush, -9, 7, ['..WWW...', '.WWpWWw.', 'WbWWWWWw', 'nNnNnNnN', 'NmNmNmNm', 'nNnNnNnN', 'NmNmNmNm', 'nNnNnNnN', '.mMmMmMm']);

  // ---- Old Clapper. A cap for the ears, so that nobody asks him anything, and below it King Osmund.
  HATS.rivalClapper = (brush) => {
    draw(brush, 0, -4, ['.....RR.....', '...rrrrRR...', '..rRrrRrRR..', '.rrrrrrrrRR.', '.qqqqqqqqqq.']);
    draw(brush, -2, 3, ['.WWw.', 'WWWWw', 'WWWWw', 'wWWww', '.www.']);
    draw(brush, 10, 3, ['WWw', 'WWw', 'Www']);
  };
  const longBeard = (brush) => draw(brush, 2, 9, ['WWWWWWWw', 'WWWWWWWw', '.WWWWWw.', '.WwWWww.', '..WWWw..', '..WwWw..', '...Ww...']);
  const crownOnShirt = (brush) => {
    longBeard(brush);
    draw(brush, 7, 13, ['y.y.y', 'yyyyy', 'ggggg']);
    [[3, 19], [8, 20]].forEach(([x, y]) => brush(x, y, 2, 1, P.white[2]));
  };
  const clapper = { id: 'rival-clapper', skin: 'light', hair: 'white', beard: 'white', top: 'brown', legs: 'stone', hat: 'rivalClapper', front: longBeard, item: 'rivalRope' };
  const osmund = { id: 'rival-osmund', skin: 'light', hair: 'white', beard: 'white', style: 'long', top: 'white', skirt: true, front: crownOnShirt };

  // ---- Linnet, who asks
  const linnetWith = (item) => ({ id: `rival-linnet-${item}`, build: 'child', hair: 'orange', style: 'braids', top: 'teal', skirt: true, face(brush) {
    [[3, 7], [5, 8], [9, 7]].forEach(([x, y]) => brush(x, y, 1, 1, P.skin[1]));
    brush(3, -1, 4, 2, P.red[3]); brush(4, -1, 1, 1, P.red[4]);
  }, item });

  // ---- the king in the queue before his own throne: a nightcap and slippers
  const kingInQueue = (layer, pose) => {
    const colors = kingColors();
    const step = swingOf(pose);
    const rows = KING_ROWS.slice(5, 30);
    if (pose.eyesClosed) rows[2] = rows[2].replaceAll('E', 'S');
    [[19 - step, 1], [26 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 47, 5, 3, P.pink[tone + 1]); layer.rect(x + 1, 46, 3, 1, P.pink[4]); });
    layer.map(rows, colors, 15, 22);
    layer.map(['....cbbbbb......', '...cbbbbbbbB....', '..WWWWWWWWWWw...', '...wwwwwwwwww...'], INK, 16, 19);
    layer.map(['..bb.', '.bbB.', '.bB..', '.bB..', 'WWw..', 'WWw..'], INK, 14, 20);
  };

  // ---- Lucian Vane on the throne. The same squares as the king has, see king.js.
  const SEATED = [
    '....g...g...g.....', '....gg.ggg.gg.....', '....YgggggggG.....', '....gBggRggBG.....', '...YYggggggggG....', '...YggggggggGG....', '...KKhhhkkhkk.....', '...KhhhhkhhkH.....',
    '...KhhhhkhhkH.....', '...KhhhhhHHhh.....', '....hhhKKhKK......', '....HhhhrrhH......', '.....HhKKKH.......',
    '..WWWW.KKK.WWWw...', '.WWkWWWKKKWWkWWw..', '.jKWWWWwKWWWWwKK..', '.jKKKKKwwKKKKKKK..', '.jKKKKKyKKKKKKKK..', '.jKjKKKKKKKKKKiK..', '.jKjKKKyKKKKKKiK..', '.uujMMMggMMMMMuuu.', '.WWKKKKKKKKKKKWW..',
    '..WjKKKKKKKKKKW...', '...jjKKKuuKKKKi...', '...jjKKKuuKKKKi...', '...ujKKKuuKKKKi...', '...ujKKKuuKKKKu...', '...uxxxX.xxxXu....', '....xxxX.xxxX.....', '....xxxX.xxxX.....', '....kkkk.kkkkk....', '....kkkkkkkkkkk...',
  ].map((row) => row.replaceAll('g', 'e'));
  const seatedVane = new Map();
  function seatedSprite(eyesClosed) {
    if (!seatedVane.has(eyesClosed)) {
      const colors = { ...INK, e: P.gold[3] };
      const [head, body, finished] = [0, 1, 2].map(() => new PixelLayer(24, 40));
      const face = SEATED.slice(0, KING_HEAD_ROW_COUNT).map((row, i) => (eyesClosed && i === 7 ? row.replaceAll('k', 'h') : row));
      body.map(SEATED.slice(KING_HEAD_ROW_COUNT), colors, 3, 6 + KING_HEAD_ROW_COUNT);
      head.map(face, colors, 3, 6);
      finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
      seatedVane.set(eyesClosed, splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body'));
    }
    return seatedVane.get(eyesClosed);
  }

  // ================================================================ who they are
  const VANE = { name: 'Lord Lucian Vane', voice: 'stranger', rank: 'noble', mark: 'hush' };
  const QUINCE = { name: 'Old Quince', voice: 'gus', tone: -2, look: { id: 'rival-quince', build: 'old', skin: 'tan', hair: 'grey', beard: 'white', top: 'brown', legs: 'green', hat: 'rivalQuince', front: soilOnKnees, item: 'rivalCan' } };
  const STARCH = { name: 'Nanny Starch', voice: 'henny', tone: -2, look: { id: 'rival-starch', build: 'round', hair: 'grey', top: 'blue', skirt: true, apron: true, hat: 'rivalStarch', back: laundry, item: 'rivalShirt' } };
  const CLAPPER = { name: 'Old Clapper', voice: 'ambrose', tone: -3, mark: 'bell', look: clapper };
  const OSMUND = { name: 'King Osmund', voice: 'ambrose', tone: -3, rank: 'noble', mark: 'bell', look: osmund };
  const LINNET = { name: 'Linnet', voice: 'child', tone: 1 };
  const carrying = (person, item) => ({ ...person, look: { ...person.look, id: `${person.look.id}-${item}`, item } });
  const YES_NO = { yes: 'Yes', no: 'No' };

  // ================================================================ all the visits, in their order
  // part: the rank from which on it comes. takes: what a yes puts on his coat, proof: what a yes teaches the king.
  // needs(story): whether it can come at all. low: a good he brings; when that runs out, this visit comes first.
  // isCatchUp: only for a kingdom that was older than this story, it tells what the king has missed.
  // must: it never gets lost, and it does not wait long. end(accepted): the story is over. words can be a function of the story.
  const VISITS = {
    // ---- a hamlet
    card: {
      part: 0, who: VANE, takes: 'key', low: 'gold', answers: { yes: 'Take it', no: 'No key' },
      words: 'Lucian Vane. I keep the seventh chair clean. Sixty coins, as a welcome! I only take the small key to your bread.',
      thanks: 'It is already on my belt. You will not feel it.', sorry: 'Careful. I like that. I have already written it down.',
      news: { yes: 'Lucian Vane left a heavy purse and took a small key. He polished the door handle.', no: 'Lucian Vane went home without a key. He had already dusted your doorstep.' },
    },
    tree: {
      part: 0, who: QUINCE, proof: 'name', answers: { yes: 'Prop it up', no: 'Let it go' },
      words: 'My apple tree leans, sire. Four planks, or it lies down tonight. A king has planted it. He asked the ground first.',
      thanks: 'It says thank you. Slowly. It is a tree.', sorry: 'Then I sit with it tonight. Nobody should fall alone.',
      news: { yes: 'The old apple tree stands straight again. In its bark is a name: Osmund.', no: 'The old apple tree lay down in the night. Old Quince held one of its branches.' },
    },
    beam: {
      part: 0, who: VANE, answers: { yes: 'Mend it', no: 'It holds' },
      words: 'I have counted your roof beams. The ninth one breaks this week. Five logs, and no price. I simply hate dust.',
      thanks: 'The man with the saw is already on the roof.', sorry: 'Then look up now and then. I always do.',
      news: { yes: 'The ninth beam is new. In the old one there was a hole, and in it a very calm mouse.', no: 'On his way out Lucian Vane counted the beams again. At the ninth he walked faster.' },
    },
    sheet: {
      part: 0, who: VANE, takes: 'sheet', low: 'bread', answers: { yes: 'Sign it', no: 'Not empty' },
      words: 'Twelve loaves stand at your door already. Sign here, please. The sheet is empty, but I write very quickly.',
      thanks: 'What a fine name. What it stands under, I tell you in time.', sorry: 'Then the loaves go home. They had looked forward to you.',
      news: { yes: 'The loaves came in. An empty sheet with your name on it went out.', no: 'The loaves went home again. The children folded a boat.' },
    },
    late: {
      part: 1, isCatchUp: true, who: VANE, takes: ['key', 'sheet'], needs: ({ from }) => from > 0, answers: { yes: 'Keep them', no: 'Give back' },
      words: 'Lucian Vane, I clean the seventh chair. I found your key and your name. May I keep them, for eighty coins?',
      thanks: 'They are already in my pocket. They like it there.', sorry: 'Of course. I only wanted to see if you count.',
      news: { yes: 'Lucian Vane has your key now, and a sheet with your name. You have a purse.', no: 'A key came home today. It had been polished.' },
    },
    tell: {
      part: 2, isCatchUp: true, who: QUINCE, proof: ['name', 'shirt', 'bell', 'window'], needs: ({ from }) => from > 1, answers: { yes: 'Tell me', no: 'Not now' },
      words: 'You are new here, sire, and I am old. Sixty coins for my knees, and I tell you who sat in the seventh chair.',
      thanks: 'I was his page, at forty. He could not say no to me either.', sorry: 'Then I tell the beans. They have ears, too. Sort of.',
      news: { yes: 'He was Osmund the Mild. He could never say no, so one night he left by the window.', no: 'Old Quince told the beans who sat in the seventh chair. They will not tell.' },
    },

    // ---- a village
    whistle: {
      part: 1, who: VANE, takes: 'whistle', low: 'gold', answers: { yes: 'They stay', no: 'Go home' },
      words: 'My guards caught three robbers at your mill. Their purse is yours. May the guards stay? They listen to my whistle.',
      thanks: 'I whistle seldom. But I whistle very well.', sorry: 'As you wish. I had already bought them hats.',
      news: { yes: 'Your guard wears a red sash now, and turns around when somebody whistles.', no: "Vane's guards marched home. The purse of the robbers marched with them." },
    },
    shirt: {
      part: 1, who: STARCH, proof: 'shirt', answers: { yes: 'New kettle', no: 'No kettle' },
      words: 'Each Monday a bag flies through my window. In this shirt is a crown, sewn inside! But my kettle leaks. Thirty coins?',
      thanks: 'I wash it like an egg. He eats alone, dear. I know it from the stains.', sorry: 'Then it stays grey. He will think that nobody cares, poor man.',
      news: { yes: 'The shirt with the crown is white again. Somebody in this town still wears it.', no: 'A grey shirt hangs on the line. It has been turned, so nobody sees the crown.' },
    },
    birthday: {
      part: 1, who: VANE, answers: { yes: 'Sit down', no: 'Not today' },
      words: 'It is my birthday. For thirty years nobody has noticed. I keep a list. May I eat a soup here? I bring nothing for it.',
      thanks: 'With noodles. Somebody once knew that I like the noodles.', sorry: 'It was only a question. I have already eaten. Nearly.',
      news: { yes: 'The bell rang. Lucian Vane put down his spoon and counted: seven, at six o\'clock.', no: 'Lucian Vane ate on the steps outside. When the bell rang he stopped, and counted.' },
    },
    rope: {
      part: 1, who: CLAPPER, proof: 'bell', answers: { yes: 'New rope', no: 'It holds' },
      words: 'WHAT? YES! The rope! It is thinner than I am! Forty coins, or the bell comes down to visit you!',
      thanks: 'YES! Thank you! YES!', sorry: 'WHAT? ...No? A good word. I never learned that one.',
      news: { yes: "The bell strikes seven at six o'clock. One is for a boy who is late for supper.", no: 'The bell hangs by its last thread. It rang today, but on tiptoe.' },
    },
    knife: {
      part: 1, who: VANE, takes: 'knife', low: 'gold', answers: { yes: 'Open them', no: 'I read' },
      words: 'Ninety letters, and you have read eleven. There is money in some! I open them for you. I have a knife with me.',
      thanks: 'Cut, cut, cut. You will only get the nice ones.', sorry: 'Then read. The first one begins with the word: finally.',
      news: { yes: 'Lucian Vane opens your letters now. You get the nice ones, with a ribbon.', no: 'The king reads his letters himself. He has begun with the smallest.' },
    },
    lantern: {
      part: 1, who: { ...LINNET, look: linnetWith('rivalLantern') }, answers: { yes: 'Go and ask', no: 'Stay here' },
      words: 'Why does the bell ring seven at six? Why does nobody ask? May I go up and ask? Can I have oil for twenty coins? Why not?',
      thanks: 'Why are you so nice? I will ask him that as well!', sorry: 'Why not? ...See? That is always the best question.',
      news: { yes: 'Linnet climbed the bell tower. She came down with soup on her chin.', no: 'Linnet climbed the bell tower without oil. The stairs heard a lot of questions.' },
    },

    // ---- a town
    apples: {
      part: 2, who: carrying(QUINCE, 'rivalApple'), needs: ({ said }) => said.tree === true, answers: { yes: 'Eat it', no: 'Keep it' },
      words: 'Your tree has carried, sire. Seven apples, one for each chair, he used to say. Six are in the kitchen. Will you eat his?',
      thanks: 'He always gave his away, that one. And then he was hungry.', sorry: 'I put it on the wall, then. He would have done that, too.',
      news: { yes: 'The king has eaten the seventh apple. Old Quince has asked for the core.', no: 'The seventh apple lay on the wall by the tower. In the evening it was gone.' },
    },
    stump: {
      part: 2, who: carrying(QUINCE, 'rivalBox'), proof: 'name', needs: ({ said }) => said.tree === false, answers: { yes: 'Buy it', no: 'Keep it' },
      words: 'I have made a box of the old tree. A name was in the bark, so I kept that piece. Thirty coins, and it stays with you?',
      thanks: 'Osmund, it says. He planted it for a boy who was too small to climb.', sorry: 'Then my seeds sleep in it. They cannot read.',
      news: { yes: 'A box of apple wood stands in the hall. On its lid is a name: Osmund.', no: "Old Quince keeps his beans in a box. It has a king's name on it." },
    },
    seal: {
      part: 2, who: VANE, takes: 'seal', low: 'gold', answers: { yes: 'Lend it', no: 'It stays' },
      words: 'I have sold your oldest debts. Do not ask how. 150 coins for you! Lend me your seal, and next time it goes even faster.',
      thanks: 'How heavy. It suits me. I mean, it suits my pocket.', sorry: 'Then wait for your stamps, as everybody does.',
      news: { yes: 'The royal seal hangs on the coat of Lucian Vane. He breathes on it and rubs it.', no: 'The seal stays in its drawer. Lucian Vane has only dusted the drawer.' },
    },
    wall: {
      part: 2, who: { ...LINNET, look: linnetWith('rivalSpoon') }, proof: 'letter', answers: { yes: 'Break it', no: 'Leave it' },
      words: 'There is a letter in the kitchen wall! Can you break the wall? Only a bit? Six logs hold up the rest. Do walls eat letters?',
      thanks: 'It is torn! Why is it torn? Where is the other half?', sorry: 'Then I ask the wall again tomorrow. Walls get tired, too.',
      news: { yes: 'The letter says: I did not go far. Keep my chair clean. It is cold up here.', no: 'There is a letter in the kitchen wall. The cook says that it rustles when it rains.' },
    },
    gardener: {
      part: 2, who: VANE, answers: { yes: 'Send him', no: 'He stays' },
      words: 'Old Quince talks to trees, and about kings. I have found him a house, far away. Take eighty coins for your trouble. Yes?',
      thanks: 'He is already packed. He has asked if you would wave.', sorry: 'Then he stays, and talks. I have warned you very politely.',
      news: { yes: 'Old Quince went over the hill with his wheelbarrow. He looked back twice.', no: 'Old Quince stays. He has told a tree about it, and it rustled all evening.' },
    },
    bridge: {
      part: 2, who: VANE, answers: { yes: 'Mend it', no: 'It holds' },
      words: 'The bridge breaks tonight. Eight logs. There is no price this time: I hate wet shoes, and children run across it.',
      thanks: 'The carpenter already stands in the river.', sorry: 'Then I stand there myself tonight, with a lantern.',
      news: { yes: 'They mended the bridge at night. Lucian Vane held the lamp, up to his knees in water.', no: 'Lucian Vane stood at the bridge and sent everybody home. Nearly everybody.' },
    },
    window: {
      part: 2, who: QUINCE, proof: 'window', needs: ({ said }) => said.gardener !== true && said.tell !== true, answers: { yes: 'A doctor', no: 'Not now' },
      words: 'My knees want a doctor, sire. Seventy coins. And I must tell somebody about the window, before I forget it.',
      thanks: 'I held the curtain. He cried, and then he laughed.', sorry: 'Then it stays with me. Old knees, old stories. We creak.',
      news: { yes: 'Osmund could not say no. He gave everything away, and then he left by the window.', no: 'Old Quince waters the garden sitting down now. He tells his story to the beans.' },
    },

    // ---- a city
    ermine: {
      part: 3, who: VANE, takes: 'ermine', low: 'gold', answers: { yes: 'Go for me', no: 'I go' },
      words: 'The Table meets tonight, and it pays well. You look tired! I could go for you. Only your fur collar is missing.',
      thanks: 'It fits. How strange. It fits very well.', sorry: 'Then do not fall asleep. I always pinch my hand.',
      news: { yes: 'Somebody in your fur collar made six rulers laugh. You were asleep.', no: 'You sat with the six rulers on a kitchen chair. The seventh was empty, and very clean.' },
    },
    monday: {
      part: 3, who: carrying(STARCH, 'rivalBag'), answers: { yes: 'A doctor', no: 'He is fine' },
      words: 'No bag came this Monday, dear. The first time in thirty years! And his handkerchiefs coughed. A doctor costs ninety coins!',
      thanks: 'I send soup up the tower as well. With noodles. He always asks for noodles.', sorry: 'Then I go up myself. Two hundred steps, and I am mostly bread.',
      news: { yes: "The doctor climbed the tower. Old Clapper says yes to every medicine, even the horse's.", no: "The bell did not ring today. At six o'clock people stood in the street and looked up." },
    },
    'blow-much': {
      part: 3, who: VANE, must: true, needs: (story) => story.hold.length > 3 && !story.hasBlown, answers: { yes: 'I get up', no: 'I stay' }, costs: { yes: { gold: 0.45, mood: 4 }, no: { gold: 0.3, people: 0.08, mood: 6 } },
      words: (story) => `I have your ${story.listOfThings}. Now I want your throne and your gold. Will you get up?`,
      thanks: 'Thank you. I have already warmed the slippers for you.', sorry: 'Brave! Then I wait until you sleep. Guards? The chest, please.',
      news: { yes: 'Lucian Vane has your throne. The chest is much lighter, and your bed is in the hall.', no: 'Lucian Vane waited until you slept. Then he left with gold, and some people went with him.' },
    },
    'blow-some': {
      part: 3, who: VANE, must: true, needs: (story) => story.hold.length > 1 && story.hold.length < 4 && !story.hasBlown, answers: { yes: 'Run!', no: 'Let it go' }, costs: { yes: { gold: 0.1, people: 0.03, mood: -3 }, no: { gold: 0.25, mood: 3 } },
      words: (story) => `I have your ${story.listOfThings}. It opens your chest. My cart is full of your gold. Will you run after it?`,
      thanks: 'Run, run! I have already oiled the wheels.', sorry: 'Very wise. Nobody should run with a crown on.',
      news: { yes: 'The whole town ran after the cart. Most of the gold is back. Not all the people are.', no: 'You did not run. The cart of Lucian Vane rolled away with a part of your gold.' },
    },
    'blow-little': {
      part: 3, who: VANE, must: true, needs: (story) => story.hold.length < 2 && !story.hasBlown, answers: { yes: 'Once more', no: 'Out!' }, costs: { yes: { mood: -6 }, no: { mood: -3 } },
      words: 'Guards! Take this king away! ...Guards? Nobody? Oh. May I go out and say my speech again?',
      thanks: 'Guards! ...No. It was better before the mirror.', sorry: 'I go. I had already planned to go.',
      news: { yes: 'Lucian Vane made his great speech three times. The third time there was applause.', no: 'Lucian Vane left by the wrong door. He stood in the broom cupboard until supper.' },
    },
    throne: {
      part: 3, must: true, who: { name: 'You, in the queue', voice: 'ben', tone: -2, look: { id: 'rival-king-in-queue', animal: kingInQueue } }, needs: ({ said }) => 'blow-much' in said, answers: { yes: 'Get up!', no: 'Please?' },
      words: 'Next, please! says Lucian Vane. He sits on my throne, and my crown sits on his ears. What do I say to him?',
      thanks: 'That is MY chair! ...My voice broke a little, but it was loud.', sorry: 'Please, may I sit down? ...I think nobody has ever asked him so nicely.',
      news: { yes: 'The guards wanted their wages before they changed sides. Then he had to get up.', no: 'Lucian Vane looked at you for a long time. Then he moved over, and then he got up.' },
    },
    half: {
      part: 3, who: { ...LINNET, look: linnetWith('rivalLetter') }, needs: ({ said }) => said.wall === true, answers: { yes: 'Bring it', no: 'I keep it' },
      words: 'The other half fell out of the wall! It begins: Dear Lucian. Do I know a Lucian? Shall I bring it to him, or is it proof?',
      thanks: 'He read it standing. Then he sat down on the floor. Why?', sorry: 'Then it is a secret. Why do secrets itch?',
      news: { yes: 'It said: Dear Lucian, come up when it rings seven. The wall had kept it for 30 years.', no: 'The letter lies in your drawer. Dear Lucian, it says. The drawer feels heavy.' },
    },

    // ---- the capital
    down: {
      part: 4, who: CLAPPER, needs: (story) => story.proofs.length > 2 && story.isWell && story.hold.length < 5 && !('last' in story.said), answers: { yes: 'Come down', no: 'Ring on' },
      words: 'I was never deaf. A deaf man is asked less. I am Osmund. The stairs need 100 coins. Shall I come down to the boy?',
      thanks: 'Good. Two hundred steps. I have counted them often, but only up.', sorry: 'No? What a beautiful word. I practise it up there.',
      news: { yes: 'King Osmund the Mild came down from the tower, after thirty years. He took his time.', no: "The bell strikes seven at six o'clock. Now you know who pulls it, and for whom." },
    },
    table: {
      part: 4, who: OSMUND, partner: VANE, must: true, needs: ({ said }) => said.down === true, answers: { yes: 'I sit down', no: 'You sit' }, end: () => 'osmund', fact: 'rival-rope',
      dialogue: [
        { side: 'left', words: 'I am Osmund, Lucian. Every evening I rang seven times. The seventh was for you.', to: 'partner' },
        { side: 'right', words: 'I counted it every evening. I thought that the bell was broken. Please stay now.', to: 'partner' },
      ],
      words: 'I could never say no, so I was a bad king. You can say it. Will you take my seventh chair?',
      thanks: 'Good. And you, Lucian, come to supper. There are noodles.', sorry: 'NO! ...Did you hear that, Lucian? I have said it! It works!',
      news: { yes: 'Osmund gave you his chair, and took Lucian to supper. Only thirty years too late.', no: 'Osmund said no, four times, and loudly. Then he took Lucian to supper.' },
    },
    last: {
      part: 4, who: VANE, needs: ({ said }) => said.down !== true, answers: { yes: 'I stay here', no: 'I come' },
      words: (story) => `Tomorrow the Table looks at the seventh chair. Stay in bed! 200 coins${story.hold.length > 0 ? ', and all your things back' : ', and nobody asks you anything'}. I am already dressed.`,
      thanks: 'Sleep well. I tell them that you have a cold. They know that.', sorry: 'Then we both go. I walk faster, but do try.',
      news: { yes: 'The Round Table heard that you have a cold. King Lucian sits in the seventh chair.', no: 'Tomorrow there are two men for one chair. Somebody has polished it twice.' },
    },
    'judge-strong': {
      part: 4, who: 'marsh', partner: VANE, must: true, needs: (story) => story.said.last === false && story.canProve && !('judge-weak' in story.said), answers: { yes: 'Tell it all', no: 'Let him go' },
      end: (accepted) => (accepted ? 'exposed' : 'forgiven'), fact: { yes: 'rival-hooks', no: 'rival-chair' },
      dialogue: [
        { side: 'left', words: 'For thirty years Lucian Vane wrote to us, dear: King Osmund has a cold.', to: 'king' },
        { side: 'right', words: 'It was a long cold. I kept his chair free. I did not want to lose it.', to: 'king' },
      ],
      words: 'That was a lie. You can prove it, dear. Shall we hear it all? Or do you let him go?',
      thanks: 'Then read, dear. Slowly. I have brought biscuits.', sorry: 'Mercy! That is rarer than a dry frog.',
      news: { yes: 'Page after page was read out. Lucian Vane put your things on the table, one by one.', no: 'Lucian Vane keeps chairs free for people who are late. Nobody can do it better.' },
    },
    'judge-weak': {
      part: 4, who: 'marsh', partner: VANE, must: true, needs: (story) => story.said.last === false && !story.canProve, answers: { yes: 'Tell it all', no: 'Let him go' },
      end: (accepted) => (accepted ? '' : 'forgiven'), fact: { no: 'rival-chair' },
      dialogue: [
        { side: 'left', words: 'For thirty years Lucian Vane wrote to us, dear: King Osmund has a cold.', to: 'king' },
        { side: 'right', words: 'I have a signed paper for each year. Please do not send me away.', to: 'king' },
      ],
      words: (story) => `He has many papers, dear. You have ${['none', 'one', 'two'][story.evidence] ?? 'too few'}. Shall we hear it all? Or do you let him go?`,
      thanks: 'Read, dear. ...Is that all? Oh dear. Then he may sit down.', sorry: 'Good, dear. A paper cannot forgive anybody.',
      news: { yes: 'Lucian Vane had a paper against every word. King Lucian sits in the seventh chair.', no: 'Lucian Vane has a new post: he keeps chairs free for people who come too late.' },
    },
    king: {
      part: 4, who: VANE, must: true, needs: ({ said, reignFrom }, day) => (said.last === true || said['judge-weak'] === true) && day >= reignFrom + REIGN_DAYS, answers: { yes: 'I take it', no: 'Stay a bit' }, end: () => 'reign', fact: 'rival-picture',
      words: 'There is no cushion! And everybody asks me something, all day long! How do you do it? Please, take the chair back.',
      thanks: 'It is still warm. I have cleaned it. Naturally.', sorry: 'Yes. Of course. Yes. ...I can only say yes up there! It is terrible!',
      news: { yes: 'King Lucian ruled for some days. He gave away eleven bridges that he did not have.', no: 'King Lucian stayed for one more night. Then he left by the window, down the curtain.' },
    },
  };
  // One of his things comes back for money. It fills the days when nothing else of the story is due.
  Object.keys(THINGS).forEach((thing) => {
    VISITS[`back-${thing}`] = {
      part: 0, who: VANE, gives: thing, isBetween: true, needs: () => false, answers: { yes: 'Buy it', no: 'Too dear' },
      words: `Honest people give things back. ${{ key: 'Your key', sheet: 'The sheet with your name', whistle: 'The whistle for your guards', knife: 'The knife for your letters', seal: 'Your seal', ermine: 'Your fur collar' }[thing]}, for sixty coins. The polish is a present.`,
      thanks: 'There. I miss it already.', sorry: 'Then it stays with me. It has got used to me.',
      news: { yes: `${{ key: 'Your key is', sheet: 'Your name is', whistle: 'Your guards are', knife: 'Your letters are', seal: 'Your seal is', ermine: 'Your fur collar is' }[thing]} yours again. Lucian Vane has one thing less on his coat.`, no: 'Lucian Vane went home with everything that he had come with.' },
    };
  });
  const REIGN_DAYS = 3;
  const PARTS = 5;
  const BETWEEN = 6; // days until he sells something back
  const PATIENCE = 3; // days that somebody may stand in the queue before the story goes on without him
  const GUARDS_AWAY = 6; // days, after the great blow
  const STORY = 'The Seventh Chair';
  const PROOFS = {
    name: 'Osmund the Mild sat in the seventh chair. His name is in the bark of an apple tree.',
    shirt: 'Somebody in this town still wears his shirt. He eats alone.',
    bell: "The bell strikes seven at six o'clock. One is for a boy who is late for supper.",
    letter: 'He wrote: I did not go far. Keep my chair clean. It is cold up here.',
    window: 'Nobody pushed him. He could not say no, so he left by the window.',
  };
  const OLD_PROOFS = { 2: 3, 3: 4, 4: 4 }; // how many Quince can tell to a king who has missed the parts before this one
  // friends: the rulers who raise their hands sooner now, see trials.please().
  const ENDS = {
    osmund: { name: 'The Seventh Stroke', friends: ['woods', 'snow', 'hills'] },
    exposed: { name: 'Six Empty Hooks', friends: ['marsh', 'isle'] },
    forgiven: { name: 'A Chair for Whoever Is Late', friends: ['snow', 'dunes'] },
    reign: { name: 'King Lucian the Short', friends: ['hills', 'marsh'] },
  };
  const asArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);
  const joined = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', your ')} and your ${names.at(-1)}`);

  // ================================================================ the story as a part of the kingdom
  class RivalStory {
    constructor() {
      this.example = { said: listed(false), hold: [''], proofs: [''], end: '', from: wholeFrom(0, CAPITAL), hasBegun: false, called: '', calledOn: wholeFrom(0), backOn: wholeFrom(0), reignFrom: wholeFrom(0), guardsBackOn: wholeFrom(0) };
      this.said = {}; // visit -> the answer
      this.hold = []; // what Vane has got
      this.proofs = [];
      this.end = ''; // one of ENDS
      this.from = 0; // the rank in which the story met this kingdom
      this.hasBegun = false;
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.backOn = 0; // the last day when he wanted to sell something back
      this.reignFrom = 0;
      this.guardsBackOn = 0;
    }

    start() {
      if (!this.hasBegun) Object.assign(this, { hasBegun: true, from: court.rank });
      kingsBook.addPage({ id: 'rival', title: 'Vane', order: 2.5, isShown: () => Object.keys(this.said).length > 0, show: (page) => this.showPage(page) });
    }

    // ---- what the visits ask
    get hasBlown() {
      return ['much', 'some', 'little'].some((size) => `blow-${size}` in this.said);
    }

    get isWell() {
      return this.said.monday === true || (this.from > 3 && !('monday' in this.said));
    }

    // A letter that was given away proves nothing any more.
    get evidence() {
      return this.proofs.length - (this.said.half === true ? 1 : 0);
    }

    get canProve() {
      return this.evidence >= Math.max(2, this.hold.length - 1);
    }

    get listOfThings() {
      return joined(Object.keys(THINGS).filter((thing) => this.hold.includes(thing)).slice(0, 4).map((thing) => THINGS[thing].name));
    }

    // ---- who comes next
    canCome([id, { part, needs, must, isBetween, isCatchUp }], day) {
      if (id in this.said || isBetween || part > court.rank) return false;
      const isTooOld = part < Math.max(this.from, court.rank - 1) && !must && !isCatchUp; // the kingdom has grown over it
      return !isTooOld && (!needs || needs(this, day));
    }

    choose(day) {
      if (this.end) return null;
      const open = Object.entries(VISITS).filter((entry) => this.canCome(entry, day));
      const [first] = open;
      if (!first) return this.chooseBetween(day);
      const isFirstPart = ([, { part }]) => part === first[1].part;
      const isNeeded = ([, { low }]) => low && kingdom.stockBar.amountOf(low) < LOW[low] * court.size;
      return (open.filter(isFirstPart).slice(0, 3).find(isNeeded) ?? first)[0];
    }

    chooseBetween(day) {
      const isTime = this.hold.length > 0 && court.rank < CAPITAL && day >= this.backOn + BETWEEN;
      return isTime ? `back-${this.hold.at(-1)}` : null;
    }

    next(present, day) {
      if (['child', 'queen'].some((story) => kingdom.part(story)?.calledOn === day)) return null; // only one long story is told on a day
      const isWaiting = this.called && day < this.calledOn + PATIENCE;
      const id = isWaiting ? null : this.choose(day);
      if (!id) return null;
      const request = this.requestOf(id);
      if ([request.name, request.partner?.name].some((name) => present.includes(name))) return null;
      Object.assign(this, { called: id, calledOn: day, ...(VISITS[id].isBetween && { backOn: day }) });
      return request;
    }

    get isPressing() {
      const id = this.choose(kingdom.day + 1);
      return Boolean(id && VISITS[id].must);
    }

    // The same request again, for a saved queue.
    requestOf(id) {
      if (!Object.hasOwn(VISITS, id)) return null;
      const { part, who, partner, takes, gives, proof, low, needs, must, isBetween, isCatchUp, end, costs, fact, words, ...said } = VISITS[id];
      const spoken = typeof words === 'function' ? words(this) : words;
      const request = {
        ...this.personOf(who, id), ...said, id: specialId('rival', id), words: spoken, isExact: false,
        ...(partner && { partner: this.personOf(partner, id), dialogue: [...said.dialogue, { side: 'left', words: spoken, to: 'king' }] }),
        ...(fact && { fact: typeof fact === 'string' ? { yes: fact, no: fact } : fact }), ...(end && { isLast: true }),
      };
      if (!costs) return request;
      // The blow takes a part of what is there. It is counted anew whenever somebody looks at it.
      Object.defineProperties(request, {
        change: { enumerable: true, configurable: true, get: () => this.shareOfAll(costs.yes) },
        changeIfRefused: { enumerable: true, configurable: true, get: () => this.shareOfAll(costs.no) },
      });
      request.court = { id: request.id, sort: 'both', yes: {}, no: {}, promise: null, later: { yes: [], no: [] }, isExact: true };
      return request;
    }

    personOf(who, id) {
      if (who === 'marsh') return { ...RULER_VOICES.marsh, name: 'Queen Sybil', rank: 'noble', look: { id: 'ruler-marsh', animal: (layer, pose) => roundTable.drawFigure('marsh', layer, pose) } };
      return who === VANE ? { ...VANE, look: vaneLook(Object.keys(THINGS).filter((thing) => this.hold.includes(thing)), id === 'king') } : who;
    }

    shareOfAll({ gold = 0, people = 0, mood = 0 }) {
      const part = (key, share, step) => -Math.round((Math.max(0, court.amountOf(key)) * share) / step) * step;
      return Object.fromEntries(Object.entries({ gold: part('gold', gold, 10), people: part('people', people, 1), mood: -mood }).filter(([, amount]) => amount !== 0));
    }

    // ---- what an answer leads to
    answered(request, accepted, differences = []) {
      if (!isSpecial(request) || specialKind(request) !== 'rival') return;
      const id = request.id.split(':')[2];
      const visit = VISITS[id];
      if (this.called === id) this.called = '';
      if (!visit || id in this.said || this.end) return; // it stood twice in a queue
      if (!visit.isBetween) this.said[id] = accepted;
      if (accepted) this.take(visit);
      if (id === 'blow-much') this.guardsBackOn = kingdom.day + GUARDS_AWAY;
      if (['last', 'judge-weak'].includes(id) && accepted) Object.assign(this, { reignFrom: kingdom.day, hold: [] });
      const end = visit.end?.(accepted);
      if (end) this.finish(end);
      this.tell(visit, request, accepted, differences);
    }

    // What the king has said to the same person before this visit, see talk.js.
    lastAnswerTo({ id, name }) {
      const nameOf = (visit) => VISITS[visit]?.who.name;
      const last = Object.keys(this.said).filter((visit) => specialId('rival', visit) !== id && nameOf(visit) === name).at(-1);
      return last ? this.said[last] : null;
    }

    take({ takes, gives, proof }) {
      this.hold = [...new Set([...this.hold, ...asArray(takes)])].filter((thing) => thing !== gives);
      const proofs = Array.isArray(proof) ? proof.slice(0, OLD_PROOFS[this.from]) : asArray(proof);
      this.proofs = [...new Set([...this.proofs, ...proofs])];
    }

    finish(end) {
      Object.assign(this, { end, hold: [], guardsBackOn: 0 });
      ENDS[end].friends.forEach((ruler) => trials.please(ruler, FRIENDLIER));
      court.tales += 1;
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell({ part }, request, accepted, differences) {
      const { ribbon } = kingdom.game.outcome;
      const text = request.news[accepted ? 'yes' : 'no'];
      const { end } = this;
      const ending = end && { name: ENDS[end].name, isNew: foundEndings.add(`rival:${end}`), found: Object.keys(ENDS).filter((other) => foundEndings.names.has(`rival:${other}`)).length, all: Object.keys(ENDS).length };
      const now = this.partOf(part);
      ribbon.tellTale?.({ title: STORY, part: now, rest: PARTS - now, isGoingOn: !end, isLost: false, ending: ending || undefined }, { text: courtScales.sized(text, request), goods: differences });
    }

    // Counted from 1, and every rank of the kingdom has its own part.
    partOf(part) {
      return this.end ? PARTS : Math.max(part, Math.min(court.rank, PARTS - 1)) + 1;
    }

    // The same while somebody still asks, see tales.js.
    taleOf({ id }) {
      const part = this.partOf(VISITS[id.split(':')[2]].part);
      return { first: 'rival', title: STORY, part, rest: PARTS - part };
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return Object.entries(this.said).map(([id, isYes]) => ({ request: courtScales.weigh(this.requestOf(id)), answer: isYes ? 'yes' : 'no' }));
    }

    // The admin panel has set another day. A day that is 0 has not come yet.
    moved(difference) {
      ['calledOn', 'backOn', 'reignFrom', 'guardsBackOn'].filter((name) => this[name] > 0).forEach((name) => { this[name] = Math.max(1, this[name] + difference); });
    }

    pack() {
      const { said, hold, proofs, end, from, hasBegun, called, calledOn, backOn, reignFrom, guardsBackOn } = this;
      return { said, hold, proofs, end, from, hasBegun, called, calledOn, backOn, reignFrom, guardsBackOn };
    }

    unpack(saved) {
      const known = (list, all) => list.filter((name) => Object.hasOwn(all, name));
      Object.assign(this, saved, {
        said: Object.fromEntries(Object.entries(saved.said).filter(([id]) => Object.hasOwn(VISITS, id))),
        hold: known(saved.hold, THINGS), proofs: known(saved.proofs, PROOFS), end: Object.hasOwn(ENDS, saved.end) ? saved.end : '', called: Object.hasOwn(VISITS, saved.called) ? saved.called : '',
      });
    }

    // ---- the page in the king's book
    showPage(page) {
      const add = (title, lines) => {
        const story = document.createElement('article');
        story.className = 'album-story';
        const text = document.createElement('div');
        const heading = document.createElement('h3');
        heading.textContent = title;
        text.append(heading, ...lines.map((line) => Object.assign(document.createElement('p'), { textContent: line })));
        story.append(text);
        page.append(story);
      };
      const { proofs, hold, end } = this;
      kingsBook.note.textContent = `${proofs.length} of ${Object.keys(PROOFS).length} pieces of the truth`;
      if (end) add(`The end: ${ENDS[end].name}`, [{ osmund: 'Osmund and Lucian eat noodles in the tower.', exposed: 'Lucian Vane has given everything back.', forgiven: 'Lucian Vane keeps chairs free for people who are late.', reign: 'King Lucian has left by the window.' }[end]]);
      add('Who sat in the seventh chair?', proofs.length > 0 ? proofs.map((name) => PROOFS[name]) : ['Nobody has told you yet. Some old people may know.']);
      if (!end) add('What Lucian Vane has got', hold.length > 0 ? [`Your ${joined(Object.keys(THINGS).filter((thing) => hold.includes(thing)).map((thing) => THINGS[thing].name))}.`] : ['Nothing. He smiles, and he waits.']);
      foundEndings.learn();
      const names = Object.keys(ENDS).filter((other) => other !== end && foundEndings.names.has(`rival:${other}`)).map((other) => ENDS[other].name);
      if (names.length > 0) add('Also found', [names.join(', ')]);
    }

    // ================================================================ in the hall
    // He sits on the throne as long as the king can be seen in the queue.
    get isOnThrone() {
      const { queue } = kingdom.game;
      return [...queue.visitors].some(({ request, x }) => request.id === specialId('rival', 'throne') && x < VIEW.width + SPRITE.width / 2) && !NIGHT_STATES.includes(kingdom.game.state);
    }

    update() {
      if (!kingdom.isReady || !this.guardsBackOn) return;
      const { game } = kingdom;
      if (kingdom.day < this.guardsBackOn) game.hasGuard = false;
      else {
        this.guardsBackOn = 0;
        game.welcomeGuard();
      }
    }

    // The king is drawn right after this, and everybody else before drawInFront(). So he is only another one for that moment.
    drawBehindPeople() {
      if (!kingdom.isReady || !this.isOnThrone) return;
      const { king } = kingdom.game;
      this.before = { feeling: king.feeling, hat: king.hat };
      Object.assign(king, { hat: null, feeling: { ...CALM, sprite: seatedSprite(king.time % 5 < 0.14) } });
    }

    drawInFront() {
      if (this.before) Object.assign(kingdom.game.king, this.before);
      this.before = null;
    }

    drawOnWall(painter) {
      if (this.stays('rival-rope')) drawBellRope(painter, kingdom.game.king.time);
    }

    // What an end leaves in the hall. It is there as soon as its card has been seen.
    stays(fact) {
      return kingdom.isReady && kingdom.has(fact) && kingdom.game.outcome.seen.has(fact);
    }

    get standing() {
      if (!kingdom.isReady) return [];
      const things = Object.keys(LEFT_BEHIND).filter((fact) => this.stays(fact)).map((fact, i) => ({ y: LEFT_AT.y, draw: (painter, levels, { dim = 0 }) => drawLeftBehind(painter, fact, LEFT_AT.x - i * 20, dim) }));
      const { guard, hasGuard } = kingdom.game;
      const isSashed = hasGuard && this.hold.includes('whistle') && !guard.feeling.isAway;
      return isSashed ? [...things, { y: guard.y + 0.1, draw: (painter, levels, { dim = 0 }) => stampShaded(painter, sash(), guard.x - guard.distanceLeft - 6, guard.y - 14 + guard.feeling.sink - guard.feeling.lift, dim) }] : things;
    }
  }
  const LOW = { gold: 80, bread: 14 }; // in a hamlet; with less of it he knows before you that you need it

  // ---- the guard who listens to a whistle
  let sashLayer = null;
  function sash() {
    if (!sashLayer) {
      sashLayer = new PixelLayer(12, 9);
      sashLayer.map(['..rr........', '..Rrr.......', '...Rrr......', '....Rrr.....', '.....Rrr....', '......Rrr...', '.......Rr...'], INK, 0, 0);
    }
    return sashLayer;
  }

  // ---- what stays
  const { pictureOf: outlinedRows, tintDecor } = Keepsakes.kit;
  const LEFT_AT = { x: 184, y: 109 };
  const LEFT_BEHIND = {
    // everything that he had, on hooks, and each hook has a label
    'rival-hooks': [
      '.......nn...............', '.nnnnnnnnnnnnnnnnnnnnnn.', 'NnNNNNNNNNNNNNNNNNNNNNNm', '.y..y...y...y...y...y..m', '.y.FFF.rr...S...N..WWW..', 'yGyFfF..rr..S..rrr.WkWw.', '.y.FFF...rr.S.rYyYRWWWw.', '.yyFfF....SS..ryyyRWWkw.', '.y.AAA...SkS...RRR..ww..',
      '..........S.............', '...nN..............nN...', '...nN..............nN...', '...nN..............nN...', '...nN..............nN...', '..nnNm............nnNm..', '.nn..mm..........nn..mm.',
    ],
    // the cleanest chair of the kingdom, and his cloth
    'rival-chair': [
      '..yy......yy..', '..yYyyyyyyyg..', '..nrrrrrrrrN..', '..nrrRrrRrrN..', '..nrrrrrrrrN..', '..nrrRrrRrWWw.', '..nrrrrrrrWbWw', '..nRRRRRRRWWbw', '.nnnnnnnnnnWWw', '.nrrrrrrrrrrw.', '.NRRRRRRRRRRm.', '.nN........Nm.', '.nN........Nm.', '.nN........Nm.', '.nN........Nm.', '.yg........yg.',
    ],
    // his picture. The crown did not quite fit on it.
    'rival-picture': [
      '...gYYYYYYYYYYg...', '...Yuyuuyuuyuug...', '...YuyyyyyyyyuG...', '...YuyByryByyuG...', '...YUUKhhhhhuuG...', '...YUUKhkhkhuuG...', '...YUUUhhhHhuuG...', '...YUUUKKhKKuuG...', '...YUUUhKKhuuuG...', '...YUWWWKKWWWuG...', '...YWkWWWWWkWWG...', '...gGGGGGGGGGGG...',
      '...NnnnnnnnnnnNm..', '....n...NN...Nm...', '...n....NN....Nm..', '...n....NN....Nm..', '..n.....NN.....Nm.', '..n......N.....Nm.',
    ],
  };
  const leftBehind = new Map();
  function drawLeftBehind(painter, fact, x, dim) {
    if (!leftBehind.has(fact)) leftBehind.set(fact, tintDecor(outlinedRows(LEFT_BEHIND[fact], INK)));
    const layer = leftBehind.get(fact);
    drawShadow(painter, x, LEFT_AT.y - 1, layer.width / 2 - 1, 0.22);
    stampShaded(painter, layer, x - Math.round(layer.width / 2), LEFT_AT.y - layer.height + 1, dim);
  }

  // The rope of the tower comes down into the hall now, with a wooden handle. At times somebody up there pulls it.
  const ROPE_AT = { x: 164, top: -CEILING_HEIGHT, length: 58 };
  const PULL = { every: 14, seconds: 2.8 };
  const ROPE_HANDLE = ['..nN..', '.nNNm.', 'rrrrrR', 'yyyyyg', 'nNNNNm', 'nNNNNm', '.rRRr.', '.r.r.r', '.R.R.R'];
  let ropeLayer = null;
  function drawBellRope(painter, time) {
    if (!ropeLayer) ropeLayer = tintDecor(outlinedRows([...Array.from({ length: ROPE_AT.length }, (_, i) => ['..nN..', '..Nm..', '..mn..'][i % 3]), ...ROPE_HANDLE], INK));
    const share = shareOf(time % PULL.every, 0, PULL.seconds);
    const isPulled = share > 0 && share < 1 && !wantsLessMotion.matches;
    const down = isPulled ? Math.round(Math.max(0, Math.sin(share * Math.PI * 7)) * 4 * (1 - share * 0.4)) : 0;
    painter.within(ROPE_AT.x - 5, -CEILING_HEIGHT, 12, VIEW.height, () => painter.stamp(ropeLayer, ROPE_AT.x - 4, ROPE_AT.top - 6 + down));
  }

  const onCard = (rows) => () => outlinedRows(rows, INK);
  Object.entries(LEFT_BEHIND).forEach(([fact, rows]) => { Keepsakes.cards[fact] = onCard(rows); });
  Keepsakes.cards['rival-rope'] = onCard([...Array.from({ length: 18 }, (_, i) => ['..nN..', '..Nm..', '..mn..'][i % 3]), ...ROPE_HANDLE]);
  Object.assign(KEEPSAKE_SPOTS, { 'rival-hooks': { x: 184, y: 98 }, 'rival-chair': { x: 184, y: 98 }, 'rival-picture': { x: 184, y: 98 }, 'rival-rope': { x: 164, y: 58 } });
  Object.assign(KEEPSAKE_GIFTS, {
    'rival-hooks': { name: 'Six hooks', about: 'All your things hang there. Visitors pay a coin to see the knife.', gift: { gold: 3 }, news: 'Somebody has paid to see the hooks. He polished one before he left.' },
    'rival-chair': { name: 'A chair for whoever is late', about: 'It is always free, and always clean. Some who sit down stay.', gift: { people: 1 }, news: 'Somebody was late, and there was a chair for him. He has moved in.' },
    'rival-picture': { name: 'King Lucian the Short', about: 'He sent it himself. People pay to see the shortest reign of all.', gift: { gold: 3 }, news: 'Three people have laughed at the picture. They have paid for each laugh.' },
    'rival-rope': { name: 'The rope of the bell', about: 'Seven strokes at supper. Nobody comes late, and no loaf gets cold.', gift: { bread: 3 }, news: 'Everybody came to supper at the seventh stroke. Three loaves are left over.' },
  });

  // What happens in the hall, see happenings-plan.js.
  const does = (name, more) => ({ name, ...more });
  const scenes = {
    card: { yes: does('sparkle', { color: 'gold' }) },
    beam: { no: does('cloud', { color: 'dust' }) },
    rope: { yes: does('shout', { size: 'big', echo: true }), no: does('shout', { size: 'big' }) },
    'blow-much': { yes: does('dark', { isShort: true }), no: does('quake', { strength: 0.6, hops: 3 }) },
    'blow-some': { yes: does('chase'), no: does('toss', { what: 'coin', count: 14 }) },
    'blow-little': { yes: does('spotlight'), no: does('quake', { strength: 0.3, hops: 1 }) },
    throne: { yes: does('shout', { size: 'big' }), no: does('rise', { what: 'heart', count: 1 }) },
    down: { yes: does('spotlight') },
    table: { yes: [does('rise', { what: 'heart', count: 9 }), does('fall', { what: 'confetti', count: 46 })], no: [does('shout', { size: 'big', echo: true }), does('rise', { what: 'heart', count: 9 })] },
    'judge-strong': { yes: [does('toss', { what: 'page', count: 16 }), does('fall', { what: 'confetti', count: 46 })], no: does('rise', { what: 'heart', count: 9 }) },
    'judge-weak': { yes: does('fall', { what: 'page', count: 22 }), no: does('rise', { what: 'heart', count: 9 }) },
    king: { yes: does('fall', { what: 'confetti', count: 46 }), no: does('crowd', { count: 7 }) },
  };
  Object.entries(scenes).forEach(([id, scene]) => { CHAPTER_HAPPENINGS[specialId('rival', id)] = scene; });

  const story = kingdom.add('rival', new RivalStory());
  story.names = Object.keys(VISITS); // for tests and sheets
  SPECIALS.rival = {
    from: 3, isUrgent: true, get every() { return story.isPressing ? 1 : 2; }, next: (present, day) => story.next(present, day), requestOf: (id) => story.requestOf(id),
  };
}
