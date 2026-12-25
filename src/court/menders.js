// Who comes to the hall after a bad night. What was taken is gone, but somebody knows how the thief, the river or the geese can be
// kept away the next time, and wants to be paid for it. After a yes the trouble comes back soon, and he stands there and drives
// it away. After a no it may come back as well, and then nobody does. Not everybody who offers help is one: some of them bring a
// bad idea, and some had a very good look at the trouble because they are a part of it. One can see it, or hear it in the words.
// Those who came later are in menders-more.js. What they cost stands in court/words/menders.js, what they do in the dark in
// court/words/nights.js, and when a trouble comes back in nights.js.
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], u: P.purple[2], U: P.purple[3], V: P.purple[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows) => rowsItem(left, top, INK, rows);

  // ================================================================ what they bring along
  Object.assign(ITEMS, {
    menderYarn: held(12, 9, ['..rrrr..', '.rIrrIR.', 'rIrrIrrR', 'rrrIrrRR', 'rrIrrRrq', '.RrrRRq.', '..qqqq..', '......I.', '.....I..', '....II..', '..II....', 'II......']),
    menderSock: held(13, 9, ['rrrr', 'WWWW', 'rrrr', 'WWWw', 'rrrR', 'WWWw', 'rrrrr.', 'WWWWWW', '.RRRRR']),
    menderBucket: held(11, 8, ['...nnnn...', '..n....n..', '.n......n.', 'SccccccccS', 'sSbbbbbbSs', 'xsSSSSSSsx', '.xssssssx.', '.xssssssx.', '.xsssssxx.', '..xxxxxx..']),
    menderPowder: held(12, 6, ['...WW..W.', '.W.wWW...', '..WWwW.W.', '...ww....', '..mmmmm..', '.nFFFFFf.', 'nFFrrFFfA', 'nFrFFrFfA', 'nFFrrFFfA', 'nFFFFFffA', '.AfffffA.']),
    menderFlute: held(3, 11, ['.........nnnnnnnnnnn', 'yynnnknnknnknnknnnnY', '.........mmmmmmmmmmm']),
    menderPaintPot: held(12, 5, ['.....n..', '....n...', '...nn...', '..WW....', '.WWWw...', 'SSSSSSS.', 'sWWWWWs.', 'sWsssWs.', 'xWsssss.', 'xssWsss.', '.xxxxx..']),
    menderStone: held(11, 9, ['..SSSSS...', '.SSSSsss..', 'SSSSsssss.', 'SSSsssssxx', 'SSssssssxx', 'sssssssxxX', '.ssssxxxX.', '..xxxxXX..']),
    menderLetter: held(12, 5, ['FFFFFFFF', 'FKKFKKFf', 'FFFFFFFf', 'FKKKKFFf', 'FFFFFFFf', 'FKFKKKFf', 'FFFFFFFf', 'FFFrrFFf', 'FFFrRFFf', '.fffffff']),
    menderSmallDog: held(12, 14, ['.d.....d', '.dd...dd', '.ddddddd', '.dkddkdd', '.dddKddD', '..dFFFD.', '..rrrr..', '.ddFFddD', '.dd..ddD']),
    menderMustard: held(12, 6, ['.....n..', '....n...', '...nn...', '.gyYYyg.', 'gyyyyyyG', '.yyyyyG.', 'SFFFFFFs', 'SFooooFs', 'SFFFFFFs', 'sFFFFFfs', '.sssss..']),
    menderSandsack: held(11, 8, ['...mm.....', '..fFFf....', '.nmmmmn...', '.nnnnnnN..', 'nnnnnnnnN.', 'nnNnnnnnNm', 'nnnnnnNnNm', 'nnnNnnnnNm', '.NNNNNNNm.', '..mmmmmm..']),
    menderCork: held(12, 7, ['.dnnnnnd.', 'dnnnnnnnD', '.ndnnndN.', '.nnnndnN.', '.nndnnnN.', '..nnnnN..', '..ndnnN..', '..nnnnN..', '...DDD...']),
    menderBuoy: held(11, 3, ['...gyg...', '..gyyyG..', '..yYyyG..', '.gyYyyyG.', '.yYyyyyG.', 'gyyyyyyGG', '...GKG...', '..nnnnN..', '.rrrrrrR.', 'rrrrrrrRR', 'WWWWWWWww', 'rrrrrrrRR', '.RRRRRRR.']),
    menderHole: held(11, 7, ['...jjjjj..', '..KKKKKKj.', '.KKkkkkKKj', '.KkkkkkkKj', '.KkkkkkkKj', '.KkkkkkkKj', '.KKkkkkKKj', '..KKKKKKj.', '...jjjjj..']),
    menderNotebook: held(12, 6, ['.......y', '......y.', 'mFFFFyFf', 'mFKKoFFf', 'mFFFFFFf', 'mFKKKFFf', 'mFFFFFFf', 'mFKKKKFf', 'mFFFFFFf', 'mAAAAAAA']),
    menderTrumpet: held(12, 4, ['.......yY', '......yyY', 'yyyyyyyyY', '..g.g.yyG', '..yyyy.gG', '...RRR...', '...RrR...', '....R....']),
    menderCoffee: held(11, 4, ['...w.......', '....w......', '...w..w....', '..yyyy.....', '.gyyyyg....', '..rrrr..RR.', '.rrrrrRR.R.', '.rIrrrrR.R.', 'rrrrrrRR.R.', '.rrrrrrRR..', '.RRRRRRR...']),
    menderOx: held(12, 6, ['n.........n', 'nn..ddd..nn', '.nddddddnn.', '..ddddddd..', '..dkdddkd..', '..ddddddd..', '..IIIIIII..', '..IkIIIkI..', '...IIIII...', '..dddddddd.', '.ddddddddDD', '.ddFFdddDDD', '.dd.dd..DDD']),
    menderPaintedFox: held(12, 4, ['mmmmmmmmm', 'mFoFFFoFm', 'mFooFooFm', 'mFoooooFm', 'mFokokoFm', 'mFoooooFm', 'mFWWkWWFm', 'mFFWWWFFm', 'mFFFFFFFm', 'mmmmmmmmm', '....m....', '....m....']),
    menderGoose: held(12, 7, ['.WW.......', 'oWkW......', 'OOWW......', '..WW......', '..WW......', '..WWWWWW..', '..WWWWWWWW', '..wWWWWWw.', '...wwwww..', '....o.o...', '...oo.oo..']),
    menderPoker: held(13, 0, ['..a', '.ao', '.oO', '.xx', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', '.x.', 'XxX']),
    menderCake: held(11, 7, ['....r.....', '...rIr....', '.pppppppp.', 'pWWpWWpWWp', 'pppppppppQ', 'aaaaaaaaaO', 'pWpWpWpWpQ', 'aaaaaaaaaO', 'SSSSSSSSSS', '..xxxxxx..']),
    menderRope: held(12, 6, ['..nNnN..', '.N....n.', 'n.nNnN.N', 'N.n..N.n', 'n.NnNn.N', '.N....n.', '..nNnN..', '...N....', '....n...', '...N....', '..nn....']),
    menderLittleBell: held(12, 7, ['...nn...', '...nn...', '..gyyg..', '.gyYyyG.', '.yYyyyG.', '.yYyyyG.', 'gyYyyyGG', 'gggggGGG', '...KK...']),
    menderCandle: held(13, 3, ['..Y..', '.YWY.', '..a..', '..k..', '.FFf.', '.FFf.', '.FFf.', '.FFf.', '.FFf.', 'gyyyG', '.gGG.']),
  });

  Object.assign(HATS, {
    // Half of him is a rat, and the hat has holes for the ears.
    menderRatHat(brush, look) {
      HATS.tall(brush, look);
      [[-1, -1], [9, -1]].forEach(([x, y]) => { brush(x, y, 4, 4, P.stone[2]); brush(x + 1, y + 1, 2, 2, P.pink[3]); });
      [[11, 7], [12, 9], [11, 11]].forEach(([x, y]) => brush(x, y, 4, 1, P.white[2])); // whiskers
    },
    // The wind has been in it, for years.
    menderWindHair(brush) {
      draw(brush, -8, -4, ['..WWW...WWWW....', 'WW..WWWWWWWWWW..', '..WWWWWWWWWWWWW.', 'WWWWWwWWwWWWWWWw', '...WWWwwWWwwWWw.', '.WWWWw..........', 'WW.WWw..........', '...Ww...........']);
      brush(6, 5, 3, 3, P.blue[4]);
      brush(10, 5, 3, 3, P.blue[4]);
      brush(9, 6, 1, 1, OUTLINE);
    },
    menderSailor(brush) {
      brush(0, -1, 12, 3, '#ffffff');
      brush(0, 1, 12, 1, P.blue[2]);
      brush(2, -2, 8, 1, '#ffffff');
      brush(9, 0, 2, 1, P.white[2]);
      draw(brush, -4, 1, ['BBBB', '.BB.', 'BB..', 'B...']);
    },
    menderPlume(brush) {
      HATS.helmet(brush);
      draw(brush, -4, -10, ['....rrrr....', '..rrrrrrrr..', '.rrRrrRrrrr.', 'rrR..RrrRrr.', 'rR....rrRrR.', 'R.....rR.R..']);
    },
  });

  const moustache = (hair) => (brush) => FACES.moustache(brush, { hair });
  const ratTail = (brush) => draw(brush, -9, 13, ['pp.......', '.pp......', '..pp.....', '...pp...p', '....ppppp', '.....QQQ.']);
  const apronOf = (color) => (brush) => { brush(3, 11, 7, 9, color[3]); brush(3, 11, 1, 9, color[4]); brush(5, 15, 3, 2, color[2]); };
  const paintSpots = (brush) => [[2, 11, 'r'], [7, 12, 'b'], [4, 14, 'y'], [9, 15, 'l'], [2, 17, 'p'], [6, 17, 'o']].forEach(([x, y, color]) => brush(x, y, 2, 1, INK[color]));
  const halfRed = (brush) => { brush(6, 10, 5, 8, P.red[3]); brush(9, 10, 2, 8, P.red[2]); };
  const medals = (brush) => { [2, 5, 8].forEach((x) => draw(brush, x, 12, ['rb', 'yy', 'gy'])); brush(0, 17, 12, 1, P.gold[3]); };
  const sootSpots = (brush) => [[3, 11], [8, 13], [5, 16], [2, 15]].forEach(([x, y]) => brush(x, y, 2, 1, P.black[2]));
  const coilOnShoulder = (brush) => { draw(brush, -2, 9, ['.nNnN...', 'n....N..', 'N.nN..n.', '.n..N..N', '..N..n.n', '...n..N.', '....NnN.']); };

  // ================================================================ who they are: trouble -> the ones who come after it
  const WHO = {
    thief: [
      {
        id: 'thief-string', name: 'Lotte Loop', voice: 'henny', tone: -1.4,
        look: { build: 'old', hair: 'white', style: 'bun', top: 'rose', skirt: true, face: FACES.glasses, item: 'menderYarn' },
        words: 'I tie a thread to every chimney, dear, and the other end to my big toe. If he steps on it, I get up. Forty coins for the wool?',
        thanks: 'Now I must only find my toe. It is far away these days.', sorry: 'As you like, dear. Then I knit him a sack. He seems to need one.', answers: { yes: 'Tie them', no: 'No thread' },
      },
      {
        id: 'thief-expert', name: 'Konrad Quick', voice: 'stranger', tone: 1.4, mark: 'tiptoe', isLie: true,
        look: { hair: 'black', top: 'black', legs: 'black', hat: 'cap', capColor: 'black', item: 'menderSock' },
        words: 'I know this thief well, Majesty. I was very close to him, all night. Fifty coins, and I tell him to stay in bed.',
        thanks: 'He says thank you. He WILL say thank you.', sorry: 'A pity. He has such cold feet. One of them.', answers: { yes: 'Tell him', no: 'Go away' },
      },
    ],
    fire: [
      {
        id: 'fire-buckets', name: 'Bertram Brim', voice: 'woody', tone: -1.2, mark: 'splash',
        look: { hair: 'brown', top: 'red', legs: 'blue', hat: 'bandana', capColor: 'red', beard: 'brown', item: 'menderBucket' },
        words: 'Nine buckets stood in nine cellars last night, sire. I would hang a full one at every door. Six logs, for the hooks?',
        thanks: 'Do not wash your socks in them. Everybody asks me that.', sorry: 'Then we run down to the cellar again. It is good for the legs.', answers: { yes: 'Hang them', no: 'No buckets' },
      },
      {
        id: 'fire-powder', name: 'Phineas Puff', voice: 'basil', tone: 1.2, mark: 'pouch', isLie: true,
        look: { hair: 'orange', style: 'curly', top: 'purple', legs: 'gold', hat: 'tall', item: 'menderPowder' },
        words: 'Dry water, Your Majesty! This powder puts out every fire. One only has to add a bucket of water. Forty coins?',
        thanks: 'Keep it dry! Then it stays wet!', sorry: 'Then I sell it to the next town. They have a river, too.', answers: { yes: 'Buy it', no: 'No powder' },
      },
    ],
    rats: [
      {
        id: 'rats-flute', name: 'Pippa Reed', voice: 'robin', tone: 2.2, mark: 'whistle',
        look: { hair: 'red', style: 'braids', top: 'gold', front: halfRed, legs: 'red', hat: 'beret', capColor: 'red', item: 'menderFlute' },
        words: 'My grandfather once led them out of a town with this flute, and nobody paid him. Thirty coins, please. Before I play.',
        thanks: 'Thank you. You have no idea what this saves you.', sorry: 'They always say that. I will not tell you how it ended.', answers: { yes: 'Pay first', no: 'No flute' },
      },
      {
        id: 'rats-doctor', name: 'Doctor Ratliff', voice: 'mouse', tone: -3.5, mark: 'crunch', isLie: true,
        look: { hair: 'stone', top: 'stone', legs: 'black', hat: 'menderRatHat', capColor: 'black', back: ratTail, item: 'crookMoonCheese' },
        words: 'The rats only want your bread, Majesty. So give it to me! Ten loaves, and I hide them. Under the floor. Behind the hole.',
        thanks: 'A wise man! We shall... I shall guard it with my teeth.', sorry: 'Squeak. That was my shoe.', answers: { yes: 'Hide them', no: 'Mind the tail' },
      },
    ],
    bridge: [
      {
        id: 'bridge-knock', name: 'Egon Plumb', voice: 'dwarf', tone: 0.8, mark: 'hammer',
        look: { build: 'old', hair: 'grey', top: 'blue', legs: 'brown', style: 'bald', beard: 'grey', front: apronOf(P.wood), item: 'hammer' },
        words: 'I knocked on what is left of the bridge, sire. It said: not today. Ten logs, and I ask it again, more politely.',
        thanks: 'Good wood. It says yes before one asks.', sorry: 'Then use it one at a time. And no cabbages.', answers: { yes: 'Ten logs', no: 'Too much' },
      },
      {
        id: 'bridge-paint', name: 'Leonie Varnish', voice: 'poppy', tone: 1.4,
        look: { hair: 'black', style: 'topBun', top: 'white', legs: 'purple', hat: 'beret', capColor: 'pink', front: paintSpots, item: 'menderPaintPot' },
        words: 'I paint the bridge, Majesty, and it looks like new! The hole as well. Nobody will see it. Thirty coins?',
        thanks: 'White, with little flowers! They will look only at the flowers.', sorry: 'Then it stays honest and ugly.', answers: { yes: 'Paint it', no: 'Not the hole' },
      },
    ],
    storm: [
      {
        id: 'storm-stones', name: 'Thea Tiler', voice: 'marla', tone: -1,
        look: { hair: 'brown', style: 'ponytail', top: 'green', legs: 'brown', hat: 'bandana', capColor: 'gold', item: 'menderStone' },
        words: 'In the mountains every roof wears a stone, sire. The wind can count them, but it cannot lift them. Thirty coins for the cart?',
        thanks: 'Then I go and choose. Flat ones, with patience.', sorry: 'Then the roofs go for a walk again. I wave to them.', answers: { yes: 'Stones', no: 'No stones' },
      },
      {
        id: 'storm-letter', name: 'Professor Huffnagel', voice: 'quill', tone: -1.2, mark: 'scroll', isLie: true,
        look: { hair: 'white', top: 'brown', legs: 'black', hat: 'menderWindHair', item: 'menderLetter' },
        words: 'I am writing to the wind, Majesty! It has answered twice, but the letters blew away. Forty coins for a heavy stamp?',
        thanks: 'I throw it out of the window at once! That is where the wind lives!', sorry: 'Then I must write smaller. It has very good eyes.', answers: { yes: 'Write to it', no: 'No stamp' },
      },
    ],
    wolves: [
      {
        id: 'wolves-crumb', name: 'Hedda Crook', voice: 'hazel', tone: -1, mark: 'hound-ask',
        look: { hair: 'gold', style: 'braid', top: 'leaf', skirt: true, hat: 'hood', capColor: 'green', item: 'menderSmallDog' },
        words: 'This is Crumb. He is small, but he does not know it, and he tells it to everybody. Five loaves, and he sleeps at your fence?',
        thanks: 'Did you hear, Crumb? He is already growling at the fence.', sorry: 'Come, Crumb. Do not look at him like that. He is only a king.', answers: { yes: 'Good dog', no: 'Too small' },
      },
    ],
    boars: [
      {
        id: 'boars-mustard', name: 'Berta Radish', voice: 'tilda', tone: -0.6,
        look: { build: 'round', hair: 'orange', top: 'orange', skirt: true, hat: 'scarf', scarf: 'gold', apron: true, item: 'menderMustard' },
        words: 'Boars hate mustard, my king. I paint the whole fence with it, the hot kind. Twenty coins. And nobody should lean on it.',
        thanks: 'My husband leaned on it once. He is still in the pond.', sorry: 'Then they eat the turnips without it. That is their taste.', answers: { yes: 'Paint it', no: 'No mustard' },
      },
    ],
    flood: [
      {
        id: 'flood-sacks', name: 'Silas Sandbag', voice: 'gus', tone: -2.4,
        look: { build: 'old', hair: 'grey', top: 'brown', legs: 'blue', hat: 'oilskin', beard: 'grey', item: 'menderSandsack' },
        words: 'I put sacks of sand in front of the doors, sire. A river does not climb over somebody who is asleep. Six logs, for the shovels?',
        thanks: 'I tuck them in myself. The big one is called Martha.', sorry: 'Then lift the beds a little. And the baker.', answers: { yes: 'Six logs', no: 'No sacks' },
      },
      {
        id: 'flood-cork', name: 'Kuno Stopple', voice: 'ben', tone: 2.4, isLie: true,
        look: { hair: 'brown', top: 'green', legs: 'stone', hat: 'tall', capColor: 'green', item: 'menderCork' },
        words: 'Every river has a hole where it comes out, Majesty! And I have the cork! It only smells a little of wine. Forty coins?',
        thanks: 'I put it in tonight! Upstream! Far upstream! Do not wait for me!', sorry: 'Then I put it back into the barrel. The barrel has missed it.', answers: { yes: 'Cork it', no: 'It smells' },
      },
    ],
    ship: [
      {
        id: 'ship-bell', name: 'Betsy Buoy', voice: 'mira', tone: -2.6, mark: 'shipbell',
        look: { hair: 'red', style: 'curly', top: 'blue', legs: 'white', hat: 'menderSailor', item: 'menderBuoy' },
        words: 'That rock is not bad, sire. It only cannot call out. I hang a bell on it. Thirty coins, and it never sits alone in the dark again.',
        thanks: 'It will be so happy. It has had only visitors who stayed.', sorry: 'Then it goes on saying nothing. Poor rock.', answers: { yes: 'A bell', no: 'No bell' },
      },
    ],
    hole: [
      {
        id: 'hole-hill', name: 'Gustav Fillmore', voice: 'bear', tone: 2, mark: 'dig',
        look: { build: 'round', skin: 'tan', hair: 'black', top: 'warm', legs: 'brown', hat: 'straw', face: moustache('black'), item: 'craftsShovel' },
        words: 'I looked for what was in the hole, sire. There is nothing. That is the whole trouble. I have a hill too many. Thirty coins?',
        thanks: 'It is only a small hill. It has always wanted to live in town.', sorry: 'Then put a rope around it. And a lamp. And the mayor.', answers: { yes: 'Fill it', no: 'Leave it' },
      },
      {
        id: 'hole-sack', name: 'Zita Round', voice: 'lilac', tone: 2, mark: 'pouch', isLie: true,
        look: { skin: 'brown', hair: 'black', style: 'long', top: 'red', skirt: true, hat: 'turban', capColor: 'purple', item: 'menderHole' },
        words: 'I carry holes away, Majesty! This is one from last week. Do not put your hand in. Forty coins, and yours goes, too!',
        thanks: 'You will not see it any more! You must only not look there!', sorry: 'Then keep it. It will be bigger tomorrow. They always are.', answers: { yes: 'Take it', no: 'It is paint' },
      },
    ],
    pots: [
      {
        id: 'pots-listener', name: 'Ida Harken', voice: 'ambrose', tone: 2.6,
        look: { build: 'old', hair: 'grey', style: 'topBun', top: 'teal', skirt: true, face: FACES.glasses, item: 'menderNotebook' },
        words: 'They take pots because nobody has ears, sire. I sit down at the well and write everything down. Twenty coins for the paper?',
        thanks: 'It will be a thick book. You are in it quite often.', sorry: 'That is the first thing I write down.', answers: { yes: 'Listen', no: 'No paper' },
      },
      {
        id: 'pots-trumpets', name: 'Major Blare', voice: 'giant', tone: 3, mark: 'fanfare',
        look: { hair: 'brown', top: 'red', legs: 'white', hat: 'menderPlume', face: moustache('brown'), front: medals, item: 'menderTrumpet' },
        words: 'THEY ARE LOUD, SIRE! THEN WE ARE LOUDER! NINE TRUMPETS AT YOUR WINDOW, AT THREE IN THE MORNING! FORTY COINS!',
        thanks: 'THEY WILL NOT SLEEP FOR A WEEK! THAT TEACHES THEM!', sorry: 'WHAT? I DID NOT HEAR YOU! IT IS THE TRUMPETS!', answers: { yes: 'Louder!', no: 'Please, no' },
      },
    ],
    tired: [
      {
        id: 'tired-lullaby', name: 'Nanny Lull', voice: 'lilac', tone: -3,
        look: { build: 'round', hair: 'white', style: 'bun', top: 'blue', skirt: true, hat: 'townNannyCap', apron: true, item: 'menderCandle' },
        words: 'I have put nine children to bed, and one bishop. I walk through your lanes and sing the second verse. Twenty coins, my dear?',
        thanks: 'And you go to bed as well. I can see you yawn from here.', sorry: 'Then stay up. But nobody gets a story.', answers: { yes: 'Sing', no: 'No song' },
      },
      {
        id: 'tired-coffee', name: 'Timon Bean', voice: 'chatter', tone: 0.6,
        look: { hair: 'black', style: 'spiky', top: 'orange', legs: 'brown', hat: 'goggles', item: 'menderCoffee' },
        words: 'They cannot sleep? I have something hot and black! One cup, and nobody thinks of his bed any more! Thirty coins! I had nine cups!',
        thanks: 'Everybody gets two! I bring it at midnight! I run! I always run!', sorry: 'Good good good! Then I drink it! It is only a barrel!', answers: { yes: 'A cup each', no: 'No, no, no' },
      },
    ],
    mill: [
      {
        id: 'mill-ox', name: 'Frieda Cog', voice: 'marla', tone: 1.6, mark: 'cow-ask',
        look: { hair: 'brown', style: 'topBun', top: 'stone', legs: 'blue', hat: 'scarf', scarf: 'white', apron: true, item: 'menderOx' },
        words: 'A mill needs a brake, sire. Mine is a rope, and this ox. He has not been in a hurry since he was born. Eight logs for his shed?',
        thanks: 'He is pleased. You can see it. No? Wait until Thursday.', sorry: 'Then come, Herbert. In your own time. Yes. Now.', answers: { yes: 'Good ox', no: 'No brake' },
      },
    ],
    geese: [
      {
        id: 'geese-fox', name: 'Dorothy Dabb', voice: 'poppy', tone: -1.4,
        look: { hair: 'gold', style: 'long', top: 'purple', skirt: true, hat: 'beret', capColor: 'orange', front: paintSpots, item: 'menderPaintedFox' },
        words: 'Geese open every door, sire, but they cannot read. So I paint a fox on it. He looks at them wherever they go. Twenty coins?',
        thanks: 'I give him big eyes, and a small smile. The smile does it.', sorry: 'Then paint a plate. They will come anyway.', answers: { yes: 'A fox', no: 'No fox' },
      },
      {
        id: 'geese-feeder', name: 'Gerda Gander', voice: 'goose', tone: 1, mark: 'goose-ask',
        look: { build: 'round', hair: 'white', style: 'curly', top: 'white', skirt: true, hat: 'scarf', scarf: 'orange', item: 'menderGoose' },
        words: 'They are only hungry, Majesty! I feed them at your pantry every evening, and then they never come back! They stay! Six loaves?',
        thanks: 'Did you hear, my loves? We live here now!', sorry: 'He has no heart, my loves. But he has a window. Remember it.', answers: { yes: 'Feed them', no: 'No bread' },
      },
    ],
    cold: [
      {
        id: 'cold-stove', name: 'Hilda Ember', voice: 'agatha', tone: -0.8, mark: 'flame',
        look: { skin: 'tan', hair: 'black', style: 'bun', top: 'brown', skirt: true, face: FACES.soot, front: sootSpots, item: 'menderPoker' },
        words: 'Forty stoves for forty noses, that is a waste, sire. I build one big one in the square. Eight logs, and everybody brings a chair?',
        thanks: 'Bring your chair, too. The one with the high back keeps off the wind.', sorry: 'Then forty stoves it is. The forest sends its regards.', answers: { yes: 'One stove', no: 'Forty' },
      },
    ],
    leaving: [
      {
        id: 'leaving-cake', name: 'Wanda Welcome', voice: 'tilda', tone: 1.8,
        look: { build: 'round', hair: 'gold', style: 'curly', top: 'pink', skirt: true, hat: 'baker', apron: true, item: 'menderCake' },
        words: 'When somebody leaves, sire, nobody ever asks him why. I would ask. With cake. Five loaves worth of flour, and I sit at the gate?',
        thanks: 'It takes two pieces. After the second one everybody talks.', sorry: 'Then I ask you. Why? No? Have a piece.', answers: { yes: 'Ask them', no: 'No cake' },
      },
    ],
    bell: [
      {
        id: 'bell-knot', name: 'Nell Halyard', voice: 'robin', tone: -0.8, mark: 'shipbell',
        look: { hair: 'black', style: 'ponytail', skin: 'brown', top: 'white', legs: 'blue', hat: 'menderSailor', back: coilOnShoulder, item: 'menderRope' },
        words: 'I looked at the knot, sire. It was a bow, like on a present. Thirty coins, and I tie it the way we tie an anchor.',
        thanks: 'It will hold longer than the tower. You should have a look at the tower.', sorry: 'Then walk along the wall. The other wall.', answers: { yes: 'Tie it', no: 'A bow is nice' },
      },
      {
        id: 'bell-workshop', name: 'Otto Ding', voice: 'ambrose', tone: -2.2, mark: 'bell', isLie: true,
        look: { hair: 'grey', top: 'gold', legs: 'black', hat: 'cap', capColor: 'brown', face: moustache('grey'), item: 'menderLittleBell' },
        words: 'I repair bells, Majesty. I must take it with me, only for a short time. My workshop is on a ship. Forty coins?',
        thanks: 'You will hear from it! From very far away!', sorry: 'Then it stays here. The ship cannot wait. The WORKSHOP cannot wait.', answers: { yes: 'Take it', no: 'It stays' },
      },
    ],
  };
  const PATIENCE = 3; // days after the night; later nobody speaks of it any more

  const people = new Map(Object.entries(WHO).flatMap(([trouble, list]) => list.map((person) => [person.id, { ...person, trouble }])));
  const paidFor = (sign) => new Set(NIGHT_TEXTS.join('\n').split('\n').filter((row) => row.startsWith(`${sign} yes mender:`)).map((row) => /mender:(\S+)/.exec(row)[1]));
  const helpsAgainst = paidFor('+');
  const makesItWorse = paidFor('%');

  function requestOf(name) {
    const person = people.get(name);
    if (!person) return null;
    const { trouble, look, ...rest } = person;
    return { ...rest, id: specialId('mender', name), look: { ...look, id: `mender-${name}` } };
  }

  class Menders {
    constructor() {
      this.example = { met: [''] };
      this.met = []; // ids. A bad idea is heard only once
    }

    // More people for a trouble, see menders-more.js.
    join(trouble, list) {
      WHO[trouble] = [...(WHO[trouble] ?? []), ...list];
      list.forEach((person) => people.set(person.id, { ...person, trouble }));
    }

    // The next one for the last bad night, if he can be paid and does not stand here already.
    next(present, day) {
      const nights = kingdom.part('night-events');
      const { trouble } = nights;
      if (!trouble || trouble.isTaken || day <= trouble.day || day - trouble.day > PATIENCE) return null;
      const isFree = ({ id, name }) => !present.includes(name) && (helpsAgainst.has(id) || !this.met.includes(id)) && courtScales.missingFor(courtScales.weigh(requestOf(id))).length === 0;
      const list = (WHO[trouble.id] ?? []).filter(isFree);
      if (list.length === 0) return null;
      const { id } = list[Math.floor(Math.random() * list.length)];
      if (!this.met.includes(id)) this.met.push(id);
      nights.trouble = { ...trouble, isTaken: true };
      return requestOf(id);
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'mender') return;
      const person = people.get(request.id.split(':')[2]);
      if (person) kingdom.part('night-events').willReturn(person.trouble, kingdom.day, accepted && (helpsAgainst.has(person.id) || makesItWorse.has(person.id)));
    }

    pack() {
      return { met: this.met };
    }

    unpack({ met }) {
      this.met = met.filter((id) => people.has(id));
    }
  }

  const menders = kingdom.add('menders', new Menders());
  Object.assign(menders, { people, helpsAgainst, makesItWorse, ink: INK }); // for the tests, and for menders-more.js
  SPECIALS.mender = { from: 3, every: 1, isUrgent: true, next: (present, day) => menders.next(present, day), requestOf };
}
