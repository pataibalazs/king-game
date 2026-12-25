// The small royal task: always exactly one, on a paper that hangs under the goods. It is reached within some answers and brings
// a small reward, and then the next one comes. So the king sometimes says no for another reason than usual. About
// every second one is a row of answers, and a row brings the better things. Nothing can be lost: a row that breaks begins again,
// and a task that nobody helps with leaves by itself after some days.
//
// TASK_KINDS.no = {
//   wants      two tasks after each other never want the same
//   picture    what the paper shows, see TASK_PICTURES
//   sizes      [3, 5, 8]: how much, small to large. isLarge: they are written for a hamlet and grow with the kingdom
//   say(n)     one line, 40 signs at most
//   prize      goods that it can bring, see PRIZES. A row brings something from ROW_PRIZES instead
// and one of these:
//   who(request), answer   an answer to such a visitor counts; answer: true or false when only a yes or a no does
//   step(entry)            what an answer adds, or AGAIN when a row breaks. entry: { request, accepted, change, wasPossible }
//   evening(day), morning(day), deed      is looked at when the day ends or begins, or when something is done in a place
//   level()                the number itself is looked at. inTheEvening: it only counts at the end of a day
//   isRow      so many answers of one kind after each other. The paper shows a chain with a link for each of them, and it falls
//              apart when one does not fit. marks: what the next links want, true for a yes and false for a no.
//              again(entry): how many links the breaking answer is worth in the next chain
//   isOfDay    a row as long as a day: it begins in the morning, and when it breaks it rests until the next one
// goals()  other sizes, made from what the kingdom has now. can() is false as long as it cannot be reached.
// isSeldom: it comes less often. face(task) other numbers than 3/8: { text, share }
// }
const royalTasks = (() => {
  const AGAIN = 'again';
  const TIMES = { answer: 0.9, evening: 0.2, told: 2.5, first: 3.2, stamp: 0.75, paid: 0.3, reached: 2.6, leaving: 0.3, look: 0.5 }; // seconds: until the paper opens, how long it stays open, until the stamp falls, until the reward flies, how long the stamp is seen
  const LONGEST = { idle: 2, begun: 4 }; // days; then a task goes away, sooner when nothing has moved in it
  const LESSON_DAYS = 3; // later nobody needs the first tasks any more
  const UNKNOWN = 5; // kinds, until one of them may come again
  const OFTEN = 3; // how much more often than the seldom ones, which take a whole day
  const ROWS = { afterRow: 0.3, afterOther: 0.72 }; // how likely the next task is a row, so about every second one is
  const BREAK = { words: ['Clink! The chain is in pieces.', 'It broke. Pick up the links!', 'Oh no. Begin again, slowly.', 'Snap! Nobody saw it. Again!'], resting: ['It broke. Tomorrow is a new day.', 'Snap! Try again tomorrow.'], loud: 3, fall: 620, gap: 45 }; // from so many links on it is loud; milliseconds
  const NOTICED = 7; // answers in a row, until everybody in the hall talks about it
  const LOUD_NOTICE = {
    no: ['Seven noes in a row! The queue whispers now.', 'Seven noes! Somebody at the end of the queue goes home.'],
    yes: ['Seven yeses in a row! The queue gets longer.', 'Seven yeses! People wake up their cousins.'],
    guard: { no: 'Seven noes in a row! The guard comes to look at you.', yes: 'Seven yeses in a row! The guard comes to see it himself.' },
  };
  const FAVOUR_PAYS = 150; // gold in a hamlet; so much the town pays at most
  const HOPE = { fewest: 3, most: 10, share: 0.5, memory: 0.04 }; // answers that a task should take, how often the king gives the right answer to the right visitor, and how fast the kingdom learns who comes
  const PRICE = { gold: 40, bread: 8, wood: 8 }; // what somebody asks for, in a hamlet
  const PLACE_DAYS = 3; // days: tasks about a place only come when the king was there lately
  const PRIZES = { gold: [50, 70, 90], bread: [10, 14, 18], wood: [10, 14, 18], people: [3, 4, 6], mood: [4, 6, 8] }; // for a small, a middle and a large task in a hamlet
  // What a row can bring: the change of the goods by its size, or something that waits for its moment. from: only for this size and larger
  // ones. often: how likely, note: what the paper says about it.
  const ROW_PRIZES = {
    purse: { often: 6, pictures: ['purse1', 'purse2', 'purse3'], rewards: [{ gold: 50 }, { gold: 80 }, { gold: 120 }] },
    band: { often: 2, pictures: ['band'], rewards: [{ mood: 4 }, { mood: 5 }, { mood: 7 }], note: 'The band plays for the town', can: () => court.mood < SMILES },
    families: { often: 2, from: 1, pictures: ['families'], rewards: [{ people: 5 }, { people: 6 }, { people: 8 }], note: 'Two families thank you and move in' },
    favour: { often: 2, from: 1, pictures: ['favour'], label: 'A favour', note: 'The town pays the next one who wants gold', can: () => tasks.favours === 0 },
    quiet: { often: 2, from: 1, pictures: ['quiet'], label: 'Quiet night', note: 'The next trouble of a morning stays outside', can: () => tasks.quiets === 0 },
    chest: { often: 3, from: 1, pictures: ['chest'], label: '1 of 3', note: 'Three things, and one is yours' },
  };
  const CHEST_GRADES = ['small', 'middle', 'large']; // see PRESENT_WORTH in presents.js
  const SMILES = 60; // above it nobody needs more mood
  const FIRST = [{ kind: 'answers', goal: 3, reward: { gold: 30 } }, { kind: 'no', goal: 1, reward: { gold: 30 } }, { kind: 'bread', goal: 1, reward: { bread: 6 } }]; // they teach the game

  const rowOf = ({ court: row }) => row ?? {};
  const isSort = (...sorts) => (request) => sorts.includes(rowOf(request).sort);
  const isKind = (...kinds) => (request) => isSpecial(request) && kinds.includes(specialKind(request));
  const isLiar = (request) => Boolean(request.isLie || rowOf(request).promise);
  const isRogue = (request) => isLiar(request) || rowOf(request).sort === 'trap';
  const isPossible = (request) => courtScales.missingFor(request).length === 0;
  const isFreshDay = (wrong) => tasks.today[wrong] === 0 && kingdom.game.decisions <= 2 && kingdom.game.decisionsWanted <= 9; // later nobody could reach it today
  const bringsSomething = (change) => PRICE_GOODS.some((key) => (change[key] ?? 0) > 0);
  const loses = (change, ...keys) => keys.some((key) => (change[key] ?? 0) < 0);
  const WALTZ = [true, false, false];
  const asksFor = (key) => (request) => courtScales.askedBy(request).includes(key);
  const isOpen = (place) => kingdom.has(`${place}-open`) && kingdom.day - (tasks.visits[place] ?? -99) <= PLACE_DAYS;
  const hasFor = (key, n) => court.amountOf(key) >= n * PRICE[key] * court.size; // an empty chest cannot say yes
  const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
  const roundTo = (step, number) => Math.max(step, Math.round(number / step) * step);
  const balanceOf = ({ yes, no }) => (yes + no === 0 ? 0 : Math.min(yes, no) / Math.max(yes, no));
  const moodOfToday = () => court.amountOf('happiness') - kingdom.game.morningStock.happiness;

  // A wrong answer may finish the beginning of another try. Keep the longest such beginning.
  function pattern(letters, words) {
    const marks = [...letters].map((letter) => letter === 'Y');
    return {
      isRow: true, isSeldom: true, surprise: true, wants: 'turns', picture: 'turns', sizes: [marks.length],
      // A village can afford a longer run. Save the longest rows for a town.
      can: () => court.rank >= Math.min(2, marks.length - 4),
      prizeSize: marks.length > 5 ? 2 : 1, say: () => words, marks: (i) => marks[i],
      step: ({ accepted }, task) => accepted === marks[task.count] ? 1 : AGAIN,
      again({ accepted }, task) {
        const attempt = [...marks.slice(0, task.count), accepted];
        for (let length = attempt.length - 1; length > 0; length -= 1) {
          if (attempt.slice(-length).every((answer, i) => answer === marks[i])) return length;
        }
        return 0;
      },
    };
  }

  const TASK_KINDS = {
    sandwich: pattern('NYYN', 'No, yes, yes, no'),
    bookends: pattern('YNNNY', 'A yes at each end of three noes'),
    doubleStep: pattern('YYNNYY', 'Two yeses, two noes, two yeses'),
    shy: pattern('NNNY', 'Three noes, then a yes'),
    echo: pattern('NYYNYY', 'Twice in a row: no, yes, yes'),
    narrowGate: pattern('NNNYNNN', 'Three noes, a yes, three more noes'),
    answers: { wants: 'any', picture: 'bubble', sizes: [5, 7, 9], say: (n) => `Answer ${n} people`, prize: ['gold', 'bread'], step: () => 1 },
    no: { isRow: true, wants: 'no', picture: 'cross', sizes: [3, 5, 7], say: (n) => (n === 1 ? 'Say no once. Politely.' : `Say no ${n} times in a row${n > 5 ? '. Be strong!' : ''}`), step: ({ accepted }) => (accepted ? AGAIN : 1), marks: () => false },
    yes: { isRow: true, wants: 'yes', picture: 'tick', sizes: [3, 4, 6], say: (n) => `Say yes ${n} times in a row. Smile!`, step: ({ accepted, wasPossible }) => (accepted ? 1 : wasPossible ? AGAIN : 0), marks: () => true, can: (n) => hasFor('gold', n / 3) }, // an empty chest breaks nothing
    turns: { isRow: true, wants: 'turns', picture: 'turns', sizes: [4, 5, 6], say: (n) => `Yes, no, yes: take turns, ${n} in a row`, step: ({ accepted }, task) => (task.count === 0 || task.last !== accepted ? 1 : AGAIN), again: () => 1, marks: (i, { count, last }) => (count === 0 ? null : (i - count) % 2 === 0 ? !last : last) },
    waltz: { isRow: true, wants: 'turns', picture: 'notes', sizes: [3, 6], say: (n) => `Dance ${times(n / 3)}: yes, no, no`, step: ({ accepted }, task) => (accepted === WALTZ[task.count % 3] ? 1 : AGAIN), again: ({ accepted }) => Number(accepted), marks: (i) => WALTZ[i % 3] },
    calm: { isRow: true, wants: 'mood', picture: 'heart', sizes: [3, 4, 5], say: (n) => `${n} in a row, and nobody gets grumpy`, step: ({ change }) => (loses(change, 'happiness') ? AGAIN : 1) },
    thrift: { isRow: true, wants: 'gold', picture: 'purse', sizes: [4, 5, 7], say: (n) => `${n} in a row, and spend no gold`, step: ({ change }) => (loses(change, 'gold') ? AGAIN : 1) },
    pantry: { isRow: true, wants: 'bread', picture: 'lock', sizes: [4, 5, 6], say: (n) => `${n} in a row, and touch no bread or wood`, step: ({ change }) => (loses(change, 'bread', 'wood') ? AGAIN : 1) },
    gains: { isRow: true, wants: 'gains', picture: 'hand', isSeldom: true, sizes: [2, 3], prizeSize: 1, say: (n) => `${n} in a row that bring you something`, step: ({ change }) => (bringsSomething(change) ? 1 : isSpecialDay(kingdom.day) ? 0 : AGAIN) }, // on a day of its own only the evening brings something
    rogues: { isRow: true, wants: 'liar', picture: 'mask', patience: 2.5, sizes: [2, 3], say: (n) => `Send ${n} rogues away, one after the other`, who: isRogue, answer: false, step: ({ request, accepted }) => (!isRogue(request) ? 0 : accepted ? AGAIN : 1), prizeSize: 2 },
    noDay: { isRow: true, isOfDay: true, wants: 'no', picture: 'gate', isSeldom: true, prizeSize: 2, goals: () => [kingdom.game.decisionsWanted], can: () => isFreshDay('yes'), say: () => 'A whole day without one yes', step: ({ accepted }) => (accepted ? AGAIN : 1), marks: () => false },
    yesDay: { isRow: true, isOfDay: true, wants: 'yes', picture: 'party', isSeldom: true, prizeSize: 2, goals: () => [kingdom.game.decisionsWanted], can: () => isFreshDay('no') && hasFor('gold', 2), say: () => 'A whole day without one no', step: ({ accepted }) => (accepted ? 1 : AGAIN), marks: () => true },
    bread: { wants: 'yes', picture: 'basket', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Say yes to somebody who asks for bread' : `Say yes to ${n} people who ask for bread`), prize: ['gold', 'mood', 'people'], who: asksFor('bread'), answer: true, can: (n) => hasFor('bread', n) },
    wood: { wants: 'yes', picture: 'saw', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Say yes to somebody who asks for wood' : `Say yes to ${n} people who ask for wood`), prize: ['gold', 'mood', 'people'], who: asksFor('wood'), answer: true, can: (n) => hasFor('wood', n) },
    gold: { wants: 'yes', picture: 'pouch', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Say yes to somebody who asks for gold' : `Say yes to ${n} people who ask for gold`), prize: ['bread', 'mood', 'people'], who: asksFor('gold'), answer: true, can: (n) => hasFor('gold', n) },
    liar: { wants: 'liar', picture: 'liar', sizes: [1, 2], say: (n) => (n === 1 ? 'Somebody will lie to you. Say no!' : `Say no to ${n} liars. Look closely!`), prize: ['gold', 'mood'], who: isLiar, answer: false },
    trap: { wants: 'no', picture: 'bomb', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Say no to a really bad idea' : `Say no to ${n} really bad ideas`), prize: ['gold', 'mood'], who: isSort('trap'), answer: false },
    gift: { wants: 'no', picture: 'gift', sizes: [1, 2], say: (n) => (n === 1 ? 'Refuse a gift. Kings can do that.' : `Refuse ${n} gifts. Your shelves are full.`), prize: ['gold', 'bread', 'wood'], who: isSort('gift'), answer: false },
    noble: { wants: 'no', picture: 'crown', sizes: [1, 2], say: (n) => (n === 1 ? 'Say no to somebody very noble' : `Say no to ${n} very noble people`), prize: ['gold', 'mood'], who: ({ rank }) => rank === 'noble', answer: false },
    risk: { wants: 'risk', picture: 'die', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Take a risk. What can go wrong?' : `Take ${n} risks. Cross your fingers!`), prize: ['gold', 'mood'], who: isSort('risk'), answer: true },
    animal: { wants: 'animal', picture: 'paw', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Say yes to an animal' : `Say yes to ${n} animals. They talk!`), prize: ['wood', 'bread', 'mood'], who: ({ look }) => Boolean(look?.animal), answer: true },
    settle: { wants: 'any', picture: 'scales', sizes: [1, 2], say: (n) => (n === 1 ? 'Settle a quarrel. Somebody must.' : `Settle ${n} quarrels. Bring earplugs.`), prize: ['mood', 'people', 'gold'], who: (request) => Boolean(request.isQuarrel || isKind('quarrel', 'question')(request)) },
    ruler: { wants: 'yes', picture: 'letter', sizes: [1, 2], say: (n) => (n === 1 ? 'Say yes to another king or queen' : `Say yes to other rulers ${times(n)}`), prize: ['gold', 'mood'], who: isKind('letter', 'trial'), answer: true },
    story: { wants: 'any', picture: 'book', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Hear what comes next in a long story' : `Hear ${n} parts of the long stories`), prize: ['mood', 'people'], who: ({ id }) => kingdom.storybook.sagaOf.has(id) },
    earn: { wants: 'gold', picture: 'gold', sizes: [50, 80, 120], isLarge: true, say: (n) => `Get ${n} gold from your answers`, prize: ['bread', 'people', 'mood'], step: ({ change }) => Math.max(0, change.gold ?? 0) },
    logs: { wants: 'wood', picture: 'wood', isSeldom: true, sizes: [3, 4, 6], isLarge: true, say: (n) => `Get ${n} wood from your answers`, prize: ['gold', 'people'], step: ({ change }) => Math.max(0, change.wood ?? 0) },
    grow: { wants: 'people', picture: 'people', sizes: [2, 3, 4], isLarge: true, say: (n) => `Let ${n} more people move in`, prize: ['bread', 'wood', 'gold'], level: (task) => court.amountOf('people') - task.start, startOf: () => court.amountOf('people') },
    mood: {
      wants: 'mood', picture: 'happiness', isSeldom: true, say: (n) => `Bring the happiness up to ${n}`, prize: ['gold', 'people'], level: () => court.amountOf('happiness'), startOf: () => court.amountOf('happiness'),
      goals: () => [3, 5, 8].map((more) => court.mood + more).filter((goal) => goal <= SMILES),
    },
    brighter: {
      wants: 'mood', picture: 'sun', isSeldom: true, sizes: [1], prizeSize: 1, say: () => 'End a day happier than it began', prize: ['gold', 'people'], evening: () => moodOfToday() > 0,
      face: () => ({ text: moodOfToday() === 0 ? '0' : signed(moodOfToday()), share: Number(moodOfToday() > 0) }),
    },
    balance: {
      wants: 'turns', picture: 'balance', isSeldom: true, sizes: [1], prizeSize: 1, say: () => 'End a day with as many yes as no', prize: ['gold', 'mood', 'wood'], evening: () => Math.abs(tasks.today.yes - tasks.today.no) <= 1,
      face: () => ({ text: `${tasks.today.yes}:${tasks.today.no}`, share: balanceOf(tasks.today) }),
    },
    loaves: {
      wants: 'bread', picture: 'bread', isSeldom: true, say: (n) => `Go to bed with ${n} loaves`, prize: ['gold', 'mood'], level: () => court.amountOf('bread'), inTheEvening: true,
      can: () => court.amountOf('bread') >= 16 * court.size, goals: () => [-8, -4, 0].map((more) => roundTo(5, court.amountOf('bread') + more * court.size)),
    },
    news: { wants: 'news', picture: 'horn', isSeldom: true, sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Hear what came of an old answer' : `Hear what came of ${n} old answers`), prize: ['gold', 'mood'], morning: () => court.report?.news.length ?? 0, can: (n) => court.later.filter(({ day }) => day <= kingdom.day + 2).length >= n },
    fish: { wants: 'place', picture: 'fish', sizes: [1, 2, 3], say: (n) => (n === 1 ? 'Catch a fish. Any fish.' : `Catch ${n} fish. Boots do not count.`), prize: ['gold', 'mood'], deed: 'fish', can: () => isOpen('harbour') && kingdom.fleet.worms > 0 },
    cards: { wants: 'place', picture: 'cards', sizes: [1], say: () => 'Finish a game of cards at the inn', prize: ['gold', 'mood'], deed: 'cardGame', can: () => isOpen('inn') },
  };
  // How many of ten or a hundred visitors are such people, before the kingdom has found out by itself.
  const USUAL = { bread: 0.2, wood: 0.14, gold: 0.25, liar: 0.09, trap: 0.12, rogues: 0.2, gift: 0.12, noble: 0.12, risk: 0.13, animal: 0.15, settle: 0.07, ruler: 0.02, story: 0.12 };

  // ---- the pictures, all in the same box
  const PICTURE = { width: 16, height: 14 };
  const { gold, red, green, blue, purple, wood, stone, white, plaster, brown, orange } = PALETTE;
  const TASK_PICTURES = {
    bubble: [{ w: white[4], v: white[2], k: OUTLINE }, ['.wwwwwwwwww.', 'wwwwwwwwwwww', 'wwkkwkkwkkww', 'wwkkwkkwkkww', 'wwwwwwwwwwww', '.vvwwwvvvvv.', '...www......', '...ww.......', '...w........']],
    tick: [{ l: green[4], g: green[3], d: green[2] }, ['.........lg', '........lgg', '.......lggd', 'lg....lggd.', 'lgg..lggd..', '.lgglggd...', '..lgggd....', '...ggd.....', '....d......']],
    cross: [{ l: red[4], r: red[3], d: red[2] }, ['ll.....lr', 'lrr...lrr', '.lrr.lrd.', '..lrrrd..', '...rrr...', '..lrrrd..', '.lrd.rrd.', 'lrd...rrd', 'dd.....dd']],
    turns: [{ g: green[3], G: green[2], r: red[3], R: red[2] }, ['....g........', '...gG........', 'g.gG.........', 'ggG..........', '.G......r..r.', '........rRrR.', '.........rR..', '........rRrR.', '.......rR..R.']],
    heart: [{ w: white[4], r: red[3], d: red[2] }, ['.rrr...rrr.', 'rwwrr.rrrrr', 'rwrrrrrrrrd', 'rrrrrrrrrrd', 'rrrrrrrrrdd', '.rrrrrrrdd.', '..rrrrrdd..', '...rrrdd...', '....rdd....', '.....d.....']],
    purse: [{ b: wood[3], B: wood[2], l: wood[4], y: gold[3], Y: gold[4] }, ['....Y..y....', '....yy.y....', '...bbbbbb...', '....yyyy....', '...lbbbbB...', '..lbbbbbbB..', '.lbbbbbbbbB.', '.lbbbbbbbbB.', '.bbbbbbbbBB.', '..BBBBBBBB..']],
    basket: [{ o: orange[3], O: orange[2], y: gold[4], b: wood[4], B: wood[2], w: wood[3] }, ['...oooo.....', '..oyooOooo..', '.oooooooyoO.', '.oooOooooOO.', 'bbbbbbbbbbbb', '.wBwBwBwBwB.', '.BwBwBwBwBw.', '..wBwBwBwB..', '..BBBBBBBB..']],
    saw: [{ s: stone[4], S: stone[3], h: wood[4], H: wood[3] }, ['.........hhh.', '........hh.hh', 'ssssssssh...h', 'sssssssshh.hh', 'SsssssssSHhh.', 'S.SsssssSHH..', '...S.SssS....', '......S.S....']],
    pouch: [{ y: gold[3], Y: gold[4], g: gold[2], p: purple[3], P: purple[2] }, ['....Yy.......', '...Yyyg.Yy...', '...yyg.Yyyg..', '.pppppppyg...', 'ppPPPPPPpp...', 'pppppppppP.Yy', '.pppppppPPYyy', '.ppppppPPPyyg', '..PPPPPPP..g.']],
    liar: [{ h: brown[3], H: brown[2], s: PALETTE.skin[3], S: PALETTE.skin[2], n: orange[4], N: orange[3], k: OUTLINE, r: red[2] }, ['..hhhhhh.....', '.hhhhhhhh....', '.hHsssssh....', '.hsksskss....', '.HsksskSNnnnn', '.ssssssSNNNNN', '.Ssssssss....', '..srrrrs.....', '..Ssssss.....', '....SSS......']],
    bomb: [{ k: PALETTE.black[2], K: PALETTE.black[1], w: PALETTE.black[4], f: wood[4], y: gold[4], o: orange[2] }, ['.......y.o.', '.....ff.y..', '....f...oy.', '...kkk.....', '..kkkkkk...', '.kwwkkkkK..', '.kwkkkkkK..', '.kkkkkkkK..', '.kkkkkkKK..', '..kkKKKK...', '...KKKK....']],
    gift: [{ r: red[3], R: red[2], y: gold[3], Y: gold[4] }, ['..YY...YY..', '..y.Y.Y.y..', '...yyYyy...', 'rrrryYyrrrr', 'rrrryYyrrrR', '.RRRyYyRRR.', '.rrryYyrrR.', '.rrryYyrrR.', '.rrryYyrrR.', '.RRRyyyRRR.']],
    crown: [{ y: gold[3], Y: gold[4], g: gold[2], r: red[3], b: blue[3] }, ['Y....Y....Y', 'yY..YyY..Yy', 'yyYYyyyYYyy', 'yyyyyyyyyyg', 'yryyybyyyrg', 'yyyyyyyyygg', 'ggggggggggg']],
    die: [{ w: white[4], v: white[2], V: white[1], k: OUTLINE }, ['..wwwwwwww..', '.wwwwwwwwwv.', '.wkkwwwkkwv.', '.wkkwwwkkwv.', '.wwwwkkwwwv.', '.wwwwkkwwwv.', '.wkkwwwkkwv.', '.wkkwwwkkwv.', '.wwwwwwwwwV.', '..vvvvvvvV..']],
    paw: [{ b: brown[4], B: brown[3] }, ['...bb..bb...', '..bbb..bbb..', '..bbB..bbB..', 'bb.B....B.bb', 'bbb..bb..bbb', '.bB.bbbb.bB.', '...bbbbbb...', '..bbbbbbbb..', '..bbbbbbbB..', '...BB..BB...']],
    scales: [{ w: white[4], v: white[2], r: red[3], b: blue[3], k: OUTLINE }, ['rrrrrrr......', 'rrkrkrr......', 'rrrrrrr......', '.rr...bbbbbbb', '.r....bbkbkbb', '......bbbbbbb', '.........bb..', '..........b..']],
    letter: [{ w: plaster[4], v: plaster[2], V: plaster[1], r: red[2], R: red[3] }, ['vwwwwwwwwwwv', 'wvwwwwwwwwvw', 'wwvwwwwwwvww', 'wwwvwRrwvwww', 'wwwwvrrvwwww', 'wwwvwrrwvwww', 'wwvwwwwwwvww', 'wvwwwwwwwwvw', 'VVVVVVVVVVVV']],
    book: [{ w: plaster[4], v: plaster[2], r: red[2], R: red[1], k: stone[1] }, ['..www...www..', 'rwwwwwvwwwwwr', 'rwkkkwvwkkkwr', 'rwwwwwvwwwwwr', 'rwkkkwvwkkkwr', 'rwwwwwvwwwwwr', 'rwkkwwvwkkwwr', 'rwwwwwvwwwwwr', 'rrrvvvRvvvrrr', '.....RRR.....']],
    sun: [{ y: gold[3], Y: gold[4], o: orange[3], k: OUTLINE }, ['......o......', '..o...o...o..', '...o.....o...', '....yYYYy....', '...yYYYYYy...', 'oo.YYkYkYY.oo', '...yYYYYYy...', '...yYkkkYy...', '....yyyyy....', '...o.....o...', '..o...o...o..', '......o......']],
    balance: [{ y: gold[3], Y: gold[4], g: gold[2], G: green[3], r: red[3] }, ['......Y......', '.yyyyyYyyyyy.', '.y....y....y.', '.G....y....r.', 'GGG...y...rrr', 'YYYY..y..YYYY', '.gg...y...gg.', '......y......', '......y......', '....yyyyy....']],
    horn: [{ y: gold[3], Y: gold[4], g: gold[2], r: red[3], R: red[2] }, ['..........Yy.', '.......YYYyy.', 'Y..YYYYYyyyy.', 'yyyyyyyyyyyy.', 'g..gggggyyyy.', '...r.r.gggyy.', '...rrr....gg.', '...rRr.......', '...rRr.......', '....R........']],
    fish: [{ b: blue[3], B: blue[2], l: blue[4], k: OUTLINE, w: white[4] }, ['.....lll.....', 'b...lbbbbb...', 'bb.lbbbbbbbb.', '.bbbbbBbbwkb.', '.bbbbbBbbbbbb', 'bb.BbbbbbbbB.', 'B...BbbbBB...', '.....BB......']],
    notes: [{ p: purple[3], P: purple[2], g: gold[3], G: gold[2] }, ['....ppppppp.', '....pppppPp.', '....p.....p.', '....p.....p.', '....p.....p.', '.gg.p..pp.p.', 'ggggp.ppppp.', 'gggG..pppP..', '.GG....PP...']],
    lock: [{ s: stone[4], S: stone[2], y: gold[3], Y: gold[4], g: gold[2], k: OUTLINE }, ['...ssss...', '..ss..SS..', '..s....S..', '..s....S..', 'YYYYYYYYYg', 'Yyyykkyyyg', 'Yyyykkyyyg', 'Yyyyykyyyg', 'yyyyyyyyyg', 'gggggggggg']],
    hand: [{ s: PALETTE.skin[3], S: PALETTE.skin[2], y: gold[3], Y: gold[4], g: gold[2], r: red[2], R: red[3] }, ['.....YYy.....', '....YyyYg....', '....yyyyg....', '.....ggg.....', '..........ss.', 'rr.ssssssss..', 'rRssssssss...', 'rRsssssSS....', 'rRSSSSS......', 'rr...........']],
    mask: [{ k: PALETTE.black[2], K: PALETTE.black[1], w: white[4], e: OUTLINE, r: red[3], R: red[2] }, ['.kkk.....kkk..', 'kkkkkkkkkkkkk.', 'kkwwwkkkwwwkkr', 'kkwewkkkwewkRr', 'kkkwwkkkwwkkRr', '.KkkkkKkkkkK.R', '..KKKK.KKKK...']],
    gate: [{ b: wood[3], B: wood[2], l: wood[4], s: stone[3], S: stone[4], y: gold[3] }, ['...SSSSSS...', '..Ssssssss..', '.SslbBlbBss.', '.sslbBlbBss.', '.Ssyyyyyyss.', '.sslbBlbBss.', '.SslbByyBss.', '.sslbBlbBss.', '.Ssyyyyyyss.', '.sslbBlbBss.']],
    party: [{ y: gold[3], r: red[3], b: blue[3], g: green[3], k: wood[2] }, ['kkkkkkkkkkkkk', 'rrrr.yyyy.bbb', 'rrrr.yyyy.bbb', '.rr...yy...b.', '.............', '......y......', '.....yyy.....', '...yyyyyyy...', '....yyyyy....', '....yy.yy....']],
    // ---- the prizes of the rows
    purse1: [{ b: red[2], B: red[1], l: red[3], y: gold[3], Y: gold[4] }, ['...bb.b...', '....bbb...', '...yYyy...', '..lbbbbB..', '.lbbyybbB.', '.bbbyybbB.', '..BBBBBB..']],
    purse2: [{ b: red[2], B: red[1], l: red[3], y: gold[3], Y: gold[4], g: gold[2] }, ['...bb.bb....', '....bbbb....', '...yYyyy....', '..lbbbbbB...', '.lbbbybbbB..', '.lbbyyybbB..', '.bbbbybbbB.y', '.bbbbbbbbByY', '..BBBBBBB.gy']],
    purse3: [{ b: red[2], B: red[1], l: red[3], y: gold[3], Y: gold[4], g: gold[2] }, ['....y.Y.y.....', '...YyyyyyY....', '..bbyYyyybb...', '...yYYyyyy....', '..lbbbbbbbB...', '.lbbbbybbbbB..', 'lbbbbyyybbbbB.', 'lbbbbbybbbbbB.', 'bbbbbbbbbbbbBy', 'BbbbbbbbbbbByY', '.BBBBBBBBBB.gy']],
    band: [{ r: red[3], R: red[2], w: white[4], y: gold[3], g: gold[2], b: wood[4], k: OUTLINE }, ['b..........b.', '.b........b..', '..b......b...', '..wwwwwwww...', '.wwwwwwwwww..', '.yyyyyyyyyy..', '.rwrRrwrRrw..', '.wrRrwrRrwr..', '.rRrwrRrwrR..', '.gggggggggg..']],
    families: [{ w: plaster[4], v: plaster[2], V: plaster[1], r: red[3], h: gold[3], s: PALETTE.skin[3], b: blue[3], g: green[3], H: brown[3] }, ['......r......', '.....rrr.....', '....rrrrr....', '...rrrrrrr...', '..rrrrrrrrr..', '..wwwwwwwww..', '..whhwwwHHw..', '..wsswwwssw..', '..wbbwwwggw..', '..vbbvvvggv..']],
    favour: [{ w: plaster[4], v: plaster[2], V: plaster[1], r: red[3], R: red[2], k: stone[2] }, ['.wwwwwwwwwv.', '.wkkkkkkkwv.', '.wwwwwwwwwv.', '.wkkkkkwwwv.', '.wwwwwwrrrv.', '.wkkkwrrRrr.', '.wwwwwrRrRr.', '.vvvvvrrRrr.', '.......rrr..', '......Rr.rR.', '......R...R.']],
    quiet: [{ y: gold[4], Y: gold[3], g: gold[2], w: white[4], b: blue[3], k: OUTLINE }, ['....yyyy.....', '..yyyyY......', '.yyyyY...wwww', '.yyyY......w.', 'yyyyY.....w..', 'yyykY....wwww', 'yyyyY........', '.yyyYg.....y.', '.yyyyYgg.yyY.', '..yyyyyyyyY..', '....YYYYY....']],
    chest: [{ w: wood[4], b: wood[3], B: wood[2], y: gold[3], Y: gold[4], g: gold[2], k: OUTLINE }, ['..wwwwwwwww..', '.wbybbbbbybB.', '.bbybbbbbybB.', '.YYYYYYYYYYg.', '.BByBygyByBB.', '.bbybykybybB.', '.bbybyyybybB.', '.bbybbbbbybB.', '.BBgBBBBBgBB.']],
  };
  const FROM_THE_HUD = ['gold', 'bread', 'wood', 'people', 'happiness', 'cards']; // see icons.js

  function drawPicture(name) {
    if (FROM_THE_HUD.includes(name)) return iconPicture(name);
    const [colors, rows] = TASK_PICTURES[name];
    const layer = new PixelLayer(PICTURE.width, PICTURE.height);
    layer.outlined((part) => part.map(rows, colors, Math.floor((PICTURE.width - rows[0].length) / 2), Math.floor((PICTURE.height - rows.length) / 2)));
    return pictureOf(layer);
  }

  // One link of the chain. mark: true wants a yes, false a no, null does not mind.
  const LINK = { width: 9, height: 7, rows: ['.lllll.', 'l.....m', 'l.....m', 'l.....m', '.mmmmm.'], hole: ['.....', '.eee.', '.....'] };
  const MOST_LINKS_IN_A_LINE = 5;
  const drawnLinks = new Map();
  function linkPicture(isOn, mark) {
    const name = `${isOn}${mark}`;
    if (!drawnLinks.has(name)) {
      const layer = new PixelLayer(LINK.width, LINK.height);
      const colors = isOn ? { l: gold[4], m: gold[2] } : { l: stone[4], m: stone[3] };
      layer.outlined((part) => part.map(LINK.rows, colors, 1, 1));
      if (!isOn && mark !== null) layer.rect(3, 3, 3, 1, (mark ? green : red)[3]);
      drawnLinks.set(name, pictureOf(layer));
    }
    return drawnLinks.get(name);
  }

  // ---- the paper under the goods. It only shows; what counts is in the class below.
  class TaskPaper {
    constructor(hud, { onSwap }) {
      this.root = document.createElement('div');
      this.root.className = 'royal-task';
      this.root.hidden = true;
      this.root.innerHTML = `<button class="task-sheet" type="button" aria-expanded="false">
          <span class="task-rod"></span>
          <span class="task-top"><span class="task-picture"></span><b class="task-count"></b><span class="task-gift"></span></span>
          <span class="task-chain"></span><span class="task-bar"><i></i></span>
          <span class="task-more"><span><span class="task-words"></span><span class="task-prize"></span><span class="task-note"></span></span></span>
          <span class="task-seal" aria-hidden="true">Done!</span>
        </button><button class="task-swap" type="button">Another one</button><span class="task-kept"></span>`;
      [this.sheet, this.swap] = this.root.children;
      const part = (name) => this.root.querySelector(`.task-${name}`);
      Object.assign(this, { picture: part('picture'), count: part('count'), fill: part('bar').firstElementChild, words: part('words'), prize: part('prize'), chain: part('chain'), gift: part('gift'), note: part('note'), kept: part('kept'), isPinned: false });
      // The keys belong to the hall, so none of the two keeps the focus.
      this.root.addEventListener('pointerdown', (event) => event.preventDefault());
      this.sheet.addEventListener('click', () => {
        this.pin(!this.isPinned);
        sound.play('card', { volume: 0.4 });
        this.sheet.blur();
      });
      this.swap.addEventListener('click', () => {
        this.swap.blur();
        this.pin(false);
        onSwap();
      });
      document.addEventListener('click', (event) => {
        if (this.isPinned && !this.root.contains(event.target)) this.pin(false);
      });
      hud.append(this.root);
    }

    pin(isPinned) {
      this.isPinned = isPinned;
      this.root.classList.toggle('is-pinned', isPinned);
      this.showState();
    }

    open(isOpen) {
      if (!isOpen && this.sentence) this.words.textContent = this.sentence;
      this.isTold = isOpen;
      this.showState();
    }

    showState() {
      const isOpen = Boolean(this.isTold || this.isPinned);
      this.root.classList.toggle('is-open', isOpen);
      this.sheet.setAttribute('aria-expanded', String(isOpen));
    }

    // Another task hangs there from now on.
    hang() {
      this.root.hidden = false;
      this.root.classList.remove('is-stamped', 'is-leaving');
      if (!wantsLessMotion.matches) this.root.animate([{ transform: 'scaleY(.05)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2, .8, .3, 1)' });
    }

    // prize: [{ picture, text, spoken }], the first one is seen on the folded paper as well.
    write({ picture, words, prize, note = '' }) {
      this.sentence = words;
      this.picture.innerHTML = drawPicture(picture);
      this.gift.innerHTML = drawPicture(prize[0].picture);
      this.words.textContent = words;
      this.note.textContent = note;
      this.prize.innerHTML = prize.map((one) => `<span>${drawPicture(one.picture)}<b></b></span>`).join('');
      this.prize.querySelectorAll('b').forEach((text, i) => {
        text.textContent = prize[i].text;
        text.classList.toggle('is-words', Boolean(prize[i].isWords));
      });
      this.name = `${words}. Reward: ${prize.map(({ spoken }) => spoken).join(', ')}${note && `. ${note}`}`;
      this.shownLinks = '';
    }

    show({ text, share, links = null }, canSwap) {
      this.root.classList.toggle('is-row', links !== null);
      if (links) this.showChain(links);
      this.count.textContent = text;
      this.count.classList.toggle('is-long', text.length > 4);
      this.fill.style.width = `${Math.round(clamp(share, 0, 1) * 100)}%`;
      this.root.classList.toggle('is-full', share >= 1);
      this.swap.hidden = !canSwap;
      this.sheet.setAttribute('aria-label', `Royal task: ${this.name}. ${text}`);
    }

    // links: [{ isOn, mark }]. The new ones click into their place, and the last one that is missing glows.
    showChain(links) {
      const written = JSON.stringify(links);
      if (written === this.shownLinks || this.isFalling) return;
      const before = this.shownLinks ? JSON.parse(this.shownLinks).filter(({ isOn }) => isOn).length : links.length;
      const missing = links.filter(({ isOn }) => !isOn).length;
      this.shownLinks = written;
      this.chain.style.setProperty('--links', links.length > MOST_LINKS_IN_A_LINE ? Math.ceil(links.length / 2) : links.length);
      this.chain.replaceChildren(...links.map(({ isOn, mark }, i) => {
        const link = document.createElement('i');
        const isLast = missing === 1 && !isOn && links.length > 1;
        link.className = `${isOn ? 'is-on' : ''}${isLast ? ' is-last' : ''}`;
        link.innerHTML = linkPicture(isOn, mark);
        if (isOn && i >= before && !wantsLessMotion.matches) link.animate([{ transform: 'translateY(-.9em) scale(1.7)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: 0.7 }, { transform: 'none' }], { duration: 300, easing: 'ease-in' });
        return link;
      }));
    }

    // The chain falls apart, the last link first. Then "then" shows the empty one.
    breakChain(words, isLoud, then) {
      const links = [...this.chain.querySelectorAll('.is-on')].reverse();
      this.words.textContent = words;
      sound.play('armour', { volume: isLoud ? 0.6 : 0.35, tone: isLoud ? -4 : 3 });
      if (isLoud) sound.play('gasp', { volume: 0.35, delay: 0.25 });
      if (wantsLessMotion.matches || links.length === 0) {
        then();
        return;
      }
      this.isFalling = true;
      const end = () => {
        if (!this.isFalling) return;
        this.isFalling = false;
        then();
      };
      links.forEach((link, i) => {
        const side = i % 2 ? 1 : -1;
        const fall = link.animate([
          { transform: 'none', opacity: 1 }, { transform: `translate(${side * 0.3}em, -.7em) rotate(${side * 25}deg)`, opacity: 1, offset: 0.25 },
          { transform: `translate(${side * 1.3}em, 5em) rotate(${side * 150}deg)`, opacity: 0 },
        ], { duration: BREAK.fall, delay: i * BREAK.gap, easing: 'ease-in', fill: 'both' });
        if (i === links.length - 1) fall.onfinish = end;
      });
      setTimeout(end, BREAK.fall + links.length * BREAK.gap + 200); // also when the page is hidden
    }

    // What waits for its moment hangs under the paper: [{ picture, title }].
    keep(list) {
      const written = list.map(({ picture }) => picture).join();
      if (written === this.shownKept) return;
      this.shownKept = written;
      this.kept.innerHTML = list.map(({ picture }) => `<i role="img">${drawPicture(picture)}</i>`).join('');
      this.kept.querySelectorAll('i').forEach((seal, i) => {
        seal.title = list[i].title;
        seal.setAttribute('aria-label', list[i].title);
      });
    }

    jump() {
      if (!wantsLessMotion.matches) this.count.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 320, easing: SPRING });
    }

    stamp() {
      this.root.classList.add('is-stamped');
    }

    leave() {
      this.root.classList.add('is-leaving');
    }
  }

  const isReward = (value) => isObject(value) && Object.entries(value).every(([key, amount]) => (key in STOCK_EXAMPLE || key === 'mood') && Number.isInteger(amount));

  // ---- what counts
  class RoyalTasks {
    constructor() {
      this.example = {
        task: maybe({ kind: '', goal: wholeFrom(1), count: Number.isInteger, size: wholeFrom(0, 2), reward: isReward, thing: maybe(''), isResting: maybe(false), since: wholeFrom(1), start: Number.isInteger, last: false, isReached: false, isPaid: false }),
        favours: maybe(wholeFrom(0)), quiets: maybe(wholeFrom(0)), stayedOut: maybe(''), streak: maybe({ accepted: false, count: wholeFrom(0) }),
        recent: [''], taught: wholeFrom(0), reached: wholeFrom(0), swappedOn: wholeFrom(0), chances: listed(0), visits: listed(wholeFrom(0)), today: { day: wholeFrom(0), yes: wholeFrom(0), no: wholeFrom(0) },
      };
      this.task = null;
      this.recent = []; // kinds, the last one at the end
      this.taught = 0; // how many of FIRST have come
      this.reached = 0;
      this.swappedOn = 0; // the day of the last "Another one"
      this.chances = { ...USUAL }; // how likely the next visitor is one of those
      this.visits = {}; // place -> day
      this.today = { day: 0, yes: 0, no: 0 };
      this.favours = 0; // the town pays for so many who ask for gold
      this.quiets = 0; // so many troubles of a morning stay outside
      this.stayedOut = ''; // whose trouble stayed outside in this night, until the king has heard it
      this.streak = { accepted: false, count: 0 }; // the same answer again and again, with a task or without one
      this.broken = 0; // links that have just fallen off
      this.paper = null;
      this.wait = Infinity; // until the paper tells what is new
      this.openLeft = 0;
      this.stage = 'calm'; // calm | stamping | paying | stamped | leaving
      this.stageLeft = 0;
      this.untilLook = 0;
    }

    start() {
      this.paper = new TaskPaper(document.querySelector('.hud'), { onSwap: () => this.swap() });
      if (this.today.day !== kingdom.day) this.today = { day: kingdom.day, yes: 0, no: 0 };
      if (kingdom.day > LESSON_DAYS) this.taught = FIRST.length; // whoever has ruled for a while knows how it works
      if (this.task) this.hang();
      if (this.task?.isReached) this.wait = TIMES.answer;
    }

    get kind() {
      return TASK_KINDS[this.task.kind];
    }

    // In the first days there are only the founders and their troubles, and no paper beside them.
    get isTooEarly() {
      return Boolean(kingdom.part('founders')?.isAlone(kingdom.day));
    }

    // ---- which one comes next
    draw() {
      const [first] = kingdom.day > LESSON_DAYS ? [] : FIRST.slice(this.taught);
      this.taught += 1;
      const found = first ? this.lesson(first) : this.choose();
      const kind = TASK_KINDS[found.kind];
      this.recent = [...this.recent, found.kind].slice(-UNKNOWN);
      this.task = { count: 0, size: 0, since: kingdom.day, start: kind.startOf?.() ?? 0, last: false, isReached: false, isPaid: false, ...found };
      this.broken = 0;
      if (kind.level) this.task.count = this.levelOf(kind);
      if (kind.isOfDay) this.task.count = kingdom.game.decisions; // the answers before it have all been right, see isFreshDay()
      this.hang();
      this.openLeft = TIMES.first;
      this.paper.open(true);
      sound.play('scroll', { volume: 0.25 });
    }

    // On the first day somebody has to stand there who asks for the bread, or else for something else.
    lesson(first) {
      if (first.kind !== 'bread') return first;
      const isHere = (kind) => kingdom.game.openRequests.some((request) => TASK_KINDS[kind].who(request));
      return { ...first, kind: ['bread', 'gold', 'wood'].find(isHere) ?? 'gold' };
    }

    choose() {
      const before = TASK_KINDS[this.recent.at(-1)];
      const wantsRow = Math.random() < (before?.isRow ? ROWS.afterRow : ROWS.afterOther);
      const list = (isStrict, isRow = null) => Object.entries(TASK_KINDS)
        .filter(([id, kind]) => !this.recent.includes(id) && (!isStrict || kind.wants !== before?.wants) && (isRow === null || Boolean(kind.isRow) === isRow))
        .flatMap(([id, kind]) => {
          const goals = this.goalsOf(id, kind);
          const often = (kind.isSeldom ? 1 : OFTEN) * (kind.who && this.waitingFor(kind) > 0 ? 2 : 1); // somebody already stands in the hall
          return goals.length > 0 ? Array(often).fill({ id, kind, ...oneOf(goals) }) : [];
        });
      const found = oneOf([list(true, wantsRow), list(true), list(false)].find((some) => some.length > 0));
      const size = found.kind.prizeSize ?? found.size;
      if (found.kind.surprise) return { kind: found.id, goal: found.goal, size, thing: 'chest', reward: {} };
      return { kind: found.id, goal: found.goal, size: found.size, ...(found.kind.isRow ? this.rowPrize(size) : { reward: this.prizeFor(found.kind, size) }) };
    }

    // { thing, reward } for a row.
    rowPrize(size) {
      const things = Object.entries(ROW_PRIZES).filter(([, { from = 0, can }]) => size >= from && (can?.() ?? true)).flatMap(([thing, { often }]) => Array(often).fill(thing));
      const thing = oneOf(things);
      return { thing, reward: { ...ROW_PRIZES[thing].rewards?.[size] } };
    }

    // The sizes that can be reached now, in a good time.
    goalsOf(id, kind) {
      const sizes = kind.goals?.() ?? kind.sizes.map((size) => Math.round(size * (kind.isLarge ? court.size : 1)));
      const waiting = this.waitingFor(kind);
      const isGood = (goal) => {
        if (kind.can && !kind.can(goal)) return false;
        if (!kind.who) return true;
        const answers = Math.max(0, goal - waiting * HOPE.share) / ((this.chances[id] ?? 0.01) * HOPE.share);
        return answers <= HOPE.most * (kind.patience ?? 1) && (answers >= HOPE.fewest || goal === Math.max(...sizes) || waiting > 0);
      };
      return sizes.map((goal, size) => ({ goal, size: Math.min(size, 2) })).filter(({ goal }, i) => isGood(goal) && sizes.indexOf(goal) === i);
    }

    waitingFor({ who }) {
      return who ? kingdom.game.openRequests.filter(who).length : 0;
    }

    prizeFor(kind, size) {
      const key = oneOf(kind.prize.filter((good) => good !== 'mood' || court.mood < SMILES));
      return { [key]: PRIZES[key][size] };
    }

    // What the paper shows of it.
    get prize() {
      const goods = Object.entries(court.scaled(this.task.reward)).map(([key, difference]) => ({ picture: key, text: signed(difference), spoken: `${difference} ${key}` }));
      const { pictures, label } = ROW_PRIZES[this.task.thing] ?? {};
      if (!pictures) return goods;
      const picture = pictures[Math.min(pictures.length - 1, this.kind.prizeSize ?? this.task.size)];
      return [{ picture, isWords: Boolean(label), text: label ?? goods[0].text, spoken: label ?? goods[0].spoken }];
    }

    swap() {
      if (!this.canSwap) return;
      this.swappedOn = kingdom.day;
      this.taught = Math.max(this.taught, FIRST.length);
      this.draw();
    }

    get canSwap() {
      return this.swappedOn < kingdom.day && this.stage === 'calm' && !this.task?.isReached;
    }

    // ---- what the paper shows
    hangWords() {
      const { say, picture } = this.kind;
      this.sizeShown = court.size;
      this.paper.write({ picture, words: say(this.task.goal), prize: this.prize, note: ROW_PRIZES[this.task.thing]?.note });
    }

    hang() {
      this.hangWords();
      this.paper.hang();
      this.stage = 'calm';
      this.wait = Infinity;
      this.show();
    }

    show() {
      if (this.sizeShown !== court.size) this.hangWords(); // a larger kingdom gets more for the same task
      const { goal, count, isReached, isResting } = this.task;
      const { isRow, marks } = this.kind;
      const face = isReached ? null : this.kind.face?.();
      const shown = isReached ? goal : clamp(count, 0, goal);
      const links = isRow && goal > 1 ? Array.from({ length: goal }, (_, i) => ({ isOn: i < shown, mark: marks?.(i, this.task) ?? null })) : null;
      this.paper.show(face ?? { text: isResting ? 'Tomorrow' : `${shown}/${goal}`, share: shown / goal, links }, this.canSwap);
      this.paper.root.classList.toggle('is-resting', Boolean(isResting));
      this.showKept();
    }

    showKept() {
      this.paper.keep([
        ...(this.favours > 0 ? [{ picture: 'favour', title: ROW_PRIZES.favour.note }] : []),
        ...(this.quiets > 0 ? [{ picture: 'quiet', title: ROW_PRIZES.quiet.note }] : []),
      ]);
    }

    // The paper opens a moment after the answer, when the goods of the visitor are on their way.
    tell(wait = TIMES.answer) {
      this.wait = Math.min(this.wait, wait);
    }

    // ---- what happens
    answered(request, accepted, differences) {
      Object.entries(TASK_KINDS).forEach(([id, { who }]) => {
        if (who) this.chances[id] = (this.chances[id] ?? 0) * (1 - HOPE.memory) + Number(who(request)) * HOPE.memory;
      });
      if (this.today.day !== kingdom.day) this.today = { day: kingdom.day, yes: 0, no: 0 };
      const change = Object.fromEntries(differences.map(({ key, difference }) => [key, difference]));
      if (!request.isForced) {
        this.today[accepted ? 'yes' : 'no'] += 1;
        this.watchStreak(accepted);
      }
      // Barnaby borrows the hook for his slate. Taking his offer never costs a link or uses a favour.
      if (request.isWager && accepted) {
        if (this.task && this.kind.isOfDay) this.task.isResting = true;
        return;
      }
      if (accepted && (change.gold ?? 0) < 0) this.useFavour(-change.gold);
      if (!this.isCounting || this.task.isResting) return;
      const { who, answer, step, isRow, isOfDay } = this.kind;
      if (isOfDay) this.task.goal = kingdom.game.decisionsWanted;
      const entry = { request, accepted, change, wasPossible: accepted || isPossible(request) };
      if (request.isForced && isRow) this.add(Number(Boolean(isOfDay))); // nobody can break a row by force
      else if (step) this.add(step(entry, this.task), undefined, entry);
      else if (who) this.add(Number(who(request) && (answer ?? accepted) === accepted));
      this.task.last = accepted;
      this.look();
    }

    get isCounting() {
      return Boolean(this.task && !this.task.isReached && !kingdom.part('bets')?.active);
    }

    // "entry" is the answer that has led to it. The one that breaks a row can be the first of the next.
    add(amount, wait, entry = null) {
      const { task, kind } = this;
      if (amount === AGAIN) {
        const before = task.count;
        task.count = kind.again?.(entry, task) ?? 0;
        task.isResting = Boolean(kind.isOfDay);
        this.broken = before > task.count ? before : 0;
        if (this.broken > 0 || task.isResting) this.tell(wait);
      } else if (amount > 0) {
        task.count += amount;
        this.tell(wait);
      }
      if (task.count >= task.goal) this.reach(wait);
    }

    // ---- what waits for its moment
    // The town gives back what the king has just paid.
    useFavour(price) {
      if (this.favours === 0) return;
      this.favours -= 1;
      const differences = kingdom.stockBar.apply({ gold: Math.min(price, FAVOUR_PAYS * court.size) });
      kingdom.game.goods.carry(differences, MORNING_WINDOW, true, 1.3);
      kingdom.places.announce('A favour is a favour: the town pays for it.');
      sound.play('cheer', { volume: 0.3, delay: 1.2 });
    }

    // Whether a trouble stays outside tonight. Whoever wants to bring one asks here first, with his name.
    keepsOut(name) {
      if (this.quiets === 0) return false;
      this.quiets -= 1;
      this.stayedOut = name;
      return true;
    }

    // The court has just written down what the morning brings, see Court.night() in rank.js. The worst of it does not come.
    night() {
      const { report } = court;
      if (this.quiets === 0 || !report) return;
      const [worst] = report.news.map((event) => ({ event, weight: weightOfMoves(event.change) })).filter(({ weight }) => weight < 0).sort((one, other) => one.weight - other.weight);
      if (!worst || !this.keepsOut(worst.event.name)) return;
      report.news = report.news.filter((event) => event !== worst.event);
      Object.entries(worst.event.change).forEach(([key, amount]) => { report.change[key] -= amount; });
    }

    // The same answer seven times: the hall notices it, whether it was a task or not.
    watchStreak(accepted) {
      const { streak } = this;
      this.streak = { accepted, count: streak.accepted === accepted ? streak.count + 1 : 1 };
      if (this.streak.count % NOTICED !== 0) return;
      const { game, places } = kingdom;
      const answer = accepted ? 'yes' : 'no';
      sound.play('drumroll', { volume: 0.35, delay: 0.5 });
      sound.play(accepted ? 'applause' : 'gasp', { volume: 0.45, delay: 1.9 });
      if (game.hasGuard) game.guard.enter();
      places.announce(game.hasGuard ? LOUD_NOTICE.guard[answer] : oneOf(LOUD_NOTICE[answer]));
    }

    reach(wait) {
      this.task.isReached = true;
      this.reached += 1;
      this.tell(wait);
    }

    levelOf({ level }) {
      return Math.round(level(this.task));
    }

    // Numbers that move by themselves are only shown, until they are reached.
    look() {
      if (!this.isCounting || !this.kind.level) return;
      this.task.count = this.levelOf(this.kind);
      if (this.task.count >= this.task.goal && !this.kind.inTheEvening) this.reach();
    }

    evening() {
      if (!this.isCounting) return;
      const { evening, inTheEvening, isOfDay } = this.kind;
      this.look();
      const isWholeDay = isOfDay && !this.task.isResting && this.task.count > 0 && this.task.count >= kingdom.game.decisions && kingdom.game.isDayOver; // the last guest can have fallen asleep, see pocket.js
      if (isWholeDay) {
        this.reach(TIMES.evening);
        return;
      }
      if (evening?.() || (inTheEvening && this.task.count >= this.task.goal)) this.reach(TIMES.evening);
    }

    morning(day) {
      if (this.task && kingdom.part('bets')?.active) {
        this.task.since += 1;
        if (this.kind.isOfDay) this.task.isResting = true;
      }
      if (this.task && isSpecialDay(day - 1)) this.task.since += 1; // nobody asked for bread or told a story yesterday, so that day does not count
      this.today = { day, yes: 0, no: 0 };
      if (this.stayedOut) {
        kingdom.places.announce(`A quiet night! The trouble from ${this.stayedOut} stayed outside.`);
        this.stayedOut = '';
      }
      if (!this.isCounting) return;
      if (this.kind.isOfDay) Object.assign(this.task, { count: 0, isResting: false, goal: kingdom.game.decisionsWanted });
      const news = this.kind.morning?.() ?? 0;
      if (news > 0) this.add(news);
      if (!this.isCounting) return;
      const isBegun = !this.kind.level && this.task.count > 0;
      if (day - this.task.since >= (isBegun ? LONGEST.begun : LONGEST.idle)) this.stage = 'leaving';
    }

    did(deed, amount = 1) {
      if (this.isCounting && this.kind.deed === deed) this.add(Math.max(1, amount));
    }

    visited(place, day) {
      this.visits[place] = day;
    }

    // The day was set by hand, see moveDays() in kingdom.js.
    moved(difference) {
      this.visits = movedDays(this.visits, difference);
      this.today.day = Math.max(0, this.today.day + difference);
      this.swappedOn = Math.max(0, this.swappedOn + difference);
      if (this.task) this.task.since = Math.max(1, this.task.since + difference);
    }

    // ---- every frame, but only while the king sits in the hall and no window is open
    update(delta) {
      const { state } = kingdom.game;
      if (kingdom.part('bets')?.active) return;
      if (!this.paper || kingdom.places.now !== 'hall' || document.querySelector('dialog[open]')) return;
      const isDay = ['arriving', 'asking', 'reacting', 'evening'].includes(state);
      if (!this.task) {
        if (state === 'asking' && !this.isTooEarly) this.draw();
        return;
      }
      this.untilLook -= delta;
      if (this.untilLook <= 0) {
        this.untilLook = TIMES.look;
        this.look();
        if (this.stage === 'calm' && this.wait === Infinity) this.show();
      }
      this.updatePaper(delta);
      if (isDay) this.updateTelling(delta);
      if (this.stage !== 'calm') this.updateStage(delta, state, isDay);
    }

    updatePaper(delta) {
      if (this.openLeft <= 0) return;
      this.openLeft -= delta;
      if (this.openLeft <= 0) this.paper.open(false);
    }

    updateTelling(delta) {
      if (this.wait === Infinity) return;
      this.wait -= delta;
      if (this.wait > 0) return;
      this.wait = Infinity;
      const { task, broken } = this;
      this.paper.open(true);
      this.openLeft = TIMES.told;
      this.broken = 0;
      if (broken > 0 && !task.isReached) {
        this.paper.breakChain(oneOf(task.isResting ? BREAK.resting : BREAK.words), broken >= BREAK.loud, () => this.show());
        return;
      }
      this.show();
      this.paper.jump();
      sound.play('row', { volume: 0.35, tone: Math.round(clamp(task.count / task.goal, 0, 1) * 9) });
      if (this.kind.isRow && !task.isReached && task.goal - task.count === 1 && task.goal > 3) sound.play('drumroll', { volume: 0.25, delay: 0.2 }); // one more!
      if (!task.isReached || this.stage !== 'calm') return;
      if (task.isPaid) this.go('stamped', TIMES.reached); // the page was closed before the next one came
      else this.go('stamping', TIMES.stamp);
    }

    go(stage, seconds = 0) {
      this.stage = stage;
      this.stageLeft = seconds;
    }

    updateStage(delta, state, isDay) {
      this.stageLeft -= delta;
      if (this.stageLeft > 0) return;
      if (this.stage === 'stamping') {
        this.paper.stamp();
        this.openLeft = TIMES.reached;
        sound.play('stamp', { volume: 0.5 });
        sound.play('pair', { volume: 0.35, delay: 0.12 });
        this.go('paying', TIMES.paid);
      } else if (this.stage === 'paying' && isDay) this.pay();
      else if (this.stage === 'stamped' && (state === 'arriving' || state === 'asking')) this.goAway(); // the visitor has gone
      else if (this.stage === 'leaving' && (state === 'arriving' || state === 'asking')) this.draw();
    }

    goAway() {
      this.paper.leave();
      this.paper.open(false);
      this.go('leaving', TIMES.leaving);
    }

    pay() {
      const { goods } = kingdom.game;
      const spot = goods.placeOf(this.paper.prize);
      const { reward, thing, size } = this.task;
      this.task.isPaid = true;
      if (thing === 'favour') this.favours += 1;
      else if (thing === 'quiet') this.quiets += 1;
      else if (thing === 'chest' && !kingdom.game.outcome.bringChest(CHEST_GRADES[this.kind.prizeSize ?? size])) kingdom.give(court.scaled(ROW_PRIZES.purse.rewards[size]), { x: spot.x, y: spot.y - CEILING_HEIGHT }); // another present still waits
      if (Object.keys(reward).length > 0) kingdom.give(court.scaled(reward), { x: spot.x, y: spot.y - CEILING_HEIGHT });
      if (thing === 'band') sound.play('lute', { volume: 0.5 });
      if (thing === 'families') sound.play('cheer', { volume: 0.4, delay: 0.3 });
      if (!wantsLessMotion.matches) goods.burst(spot.x, spot.y, 0);
      this.showKept();
      this.go('stamped', TIMES.reached - TIMES.paid);
    }

    // For a kingdom without a picture, see tools/balance: what is reached is paid at once, and the next task comes.
    settle() {
      if (kingdom.part('bets')?.active) return;
      if (this.task?.isReached && !this.task.isPaid) this.pay();
      if (!this.isTooEarly && (!this.task || this.task.isPaid || this.stage === 'leaving')) this.draw();
    }

    pack() {
      const { task, recent, taught, reached, swappedOn, chances, visits, today, favours, quiets, stayedOut, streak } = this;
      return { ...(task && { task }), recent, taught, reached, swappedOn, chances, visits, today, favours, quiets, stayedOut, streak };
    }

    unpack({ task = null, chances, ...saved }) {
      const isKnownPrize = !task?.thing ? Object.keys(task?.reward ?? {}).length > 0 : Object.hasOwn(ROW_PRIZES, task.thing) && Boolean(ROW_PRIZES[task.thing].label || Object.keys(task.reward).length > 0);
      const isKnown = task && Object.hasOwn(TASK_KINDS, task.kind) && isKnownPrize;
      Object.assign(this, saved, { task: isKnown ? task : null, chances: { ...USUAL, ...chances } });
    }
  }

  const tasks = new RoyalTasks();
  Object.assign(tasks, { kinds: TASK_KINDS, drawPicture, linkPicture });
  return kingdom.add('royal-tasks', tasks);
})();
