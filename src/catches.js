// What can be caught in the harbour: the drawings, what everything is worth and how it leaves the water, the letters in
// the bottles, and the window that shows what the king has found so far. The fishing itself is in fishing.js.
//
// grade: how seldom it comes, see GRADES. weight: how often it comes compared with the others.
// way: how it comes out, see CATCH_WAYS. end: where it goes then, see WAYS_HOME in fishing.js; "king" is given to him.
// shout: is called out over the fisher. note: is written on the card and in the window. hint: for those who miss it.
// "isSlow": only slow hands find it. "isOnce": there is only one in the whole sea.
const GRADES = {
  common: { title: 'Common', cheer: 'Well, well!', quick: 1 }, // "quick": how much more often quick hands get it
  uncommon: { title: 'Not so common', cheer: 'Oh, look!', quick: 1.2 },
  rare: { title: 'Rare', cheer: 'How rare!', quick: 1.9 },
  once: { title: 'Once in a life', cheer: 'A wonder!', quick: 1.9 },
};
const CATCH_WAYS = { // seconds: the fight before it comes out, its way up, how long it is shown; and how many squares it jumps too high
  flip: { fight: 0, up: 0.42, show: 1.3, jump: 9 },
  drip: { fight: 0, up: 0.42, show: 1.7, jump: 3 },
  heave: { fight: 0.75, up: 0.6, show: 1.9, jump: 5 },
  fight: { fight: 2.3, up: 0.5, show: 2.6, jump: 11 },
  wonder: { fight: 3.2, up: 1.3, show: 4.6, jump: 0 },
};
const CATCHES = [
  {
    id: 'boot', name: 'Old boot', grade: 'common', weight: 11, isSlow: true, way: 'drip', end: 'sea', sound: 'boot',
    shout: 'An old boot!', note: 'Nobody is at home in it.', hint: 'Only slow hands find it.',
  },
  {
    id: 'otherBoot', name: 'The other boot', grade: 'uncommon', weight: 9, isSlow: true, way: 'drip', end: 'king', sound: 'heart', change: { gold: 6 },
    shout: 'The OTHER boot!', note: 'A pair at last! They hugged.', hint: 'Somewhere a boot is not alone.', isPossible: ({ boot = 0, otherBoot = 0 }) => boot > otherBoot,
  },
  {
    id: 'herring', name: 'Herring', grade: 'common', weight: 17, isFish: true, way: 'flip', end: 'bucket', sound: 'catch', change: { bread: 2 },
    shout: 'A herring!', note: 'It was late for school.', hint: 'It is on its way to school.',
  },
  {
    id: 'sardines', name: 'Sardine family', grade: 'common', weight: 9, isFish: true, way: 'flip', end: 'bucket', sound: 'catch', change: { bread: 3 },
    shout: 'A sardine family!', note: 'They never go out alone.', hint: 'They travel with Grandma.',
  },
  {
    id: 'driftwood', name: 'Driftwood', grade: 'common', weight: 15, way: 'drip', end: 'king', sound: 'log2', change: { wood: 2 },
    shout: 'Driftwood!', note: 'It has seen the whole world.', hint: 'It took the long way round.',
  },
  {
    id: 'flatfish', name: 'Flat fish', grade: 'common', weight: 7, isFish: true, way: 'drip', end: 'bucket', sound: 'hush', change: { bread: 3 },
    shout: 'A flat fish!', note: 'It is very offended.', hint: 'Somebody sat on it once.',
  },
  {
    id: 'seaweed', name: 'Seaweed wig', grade: 'common', weight: 7, way: 'drip', end: 'head', sound: 'hush', worms: 1,
    shout: 'A wig! No, seaweed!', note: 'A worm lived in it.', hint: 'Every bald mermaid looks for it.',
  },
  {
    id: 'cod', name: 'Huge cod', grade: 'uncommon', weight: 9, isFish: true, way: 'heave', end: 'bucket', sound: 'catch', change: { bread: 5 },
    shout: 'A huge cod!', note: 'It says that you were lucky.', hint: 'It eats what the herrings leave.',
  },
  {
    id: 'beam', name: 'Whole beam', grade: 'uncommon', weight: 6, way: 'heave', end: 'king', sound: 'log1', change: { wood: 7 },
    shout: 'A whole beam!', note: 'Now some ship has a hole.', hint: 'Some ship misses it a lot.',
  },
  {
    id: 'barrel', name: 'Barrel', grade: 'uncommon', weight: 5, way: 'heave', end: 'king', sound: 'chest',
    shout: 'A barrel!', note: 'Something rattles inside.', hint: 'Shake it, and then listen.',
    inside: [
      { note: 'It is full of pickles.', change: { bread: 6 } }, { note: 'Full of smaller barrels.', change: { wood: 6 } },
      { note: 'Full of golden buttons!', change: { gold: 6 } }, { note: 'Somebody was asleep in it.', change: { people: 1, wood: 2 } },
    ],
  },
  {
    id: 'crab', name: 'Honest crab', grade: 'uncommon', weight: 5, way: 'flip', end: 'quay', sound: 'pair', worms: 2,
    shout: 'A crab!', note: 'It gave two worms back.', hint: 'It never takes what is not its own.',
  },
  {
    id: 'bottle', name: 'Bottle post', grade: 'uncommon', weight: 7, way: 'drip', end: 'king', sound: 'scroll',
    shout: 'A bottle with a letter!', note: 'Somebody wrote to you.', hint: 'The sea has a letter for you.',
  },
  {
    id: 'umbrella', name: 'Umbrella', grade: 'uncommon', weight: 4, way: 'drip', end: 'glide', sound: 'whoosh', change: { gold: 3 },
    shout: 'An umbrella!', note: 'It is wet inside. How odd.', hint: 'It rains in the sea, too.',
  },
  {
    id: 'purse', name: 'Lost purse', grade: 'uncommon', weight: 5, way: 'drip', end: 'king', sound: 'pouch', change: { gold: 5 },
    shout: 'A lost purse!', note: 'Fish have no pockets.', hint: 'A sailor cannot pay for his soup.',
  },
  {
    id: 'spoon', name: "The old king's spoon", grade: 'uncommon', weight: 3, way: 'flip', end: 'king', sound: 'shipbell', change: { gold: 3, bread: 1 },
    shout: "The old king's spoon!", note: 'He stirred the sea with it.', hint: 'Somebody thought the sea was soup.',
  },
  {
    id: 'pearl', name: 'Pearl', grade: 'rare', weight: 1.7, way: 'fight', end: 'king', sound: 'shimmer', change: { gold: 10 },
    shout: 'A pearl!', note: 'The oyster wants a bill.', hint: 'Something round, in a bed.',
  },
  {
    id: 'octopus', name: 'Octopus in a tea cup', grade: 'rare', weight: 1.5, way: 'fight', end: 'king', sound: 'heart', change: { people: 2, gold: 4 },
    shout: 'An octopus in a tea cup!', note: 'It wants eight biscuits.', hint: 'Somebody small is having tea.',
  },
  {
    id: 'castaway', name: 'Castaway on a door', grade: 'rare', weight: 1.4, way: 'fight', end: 'walk', sound: 'cheer', change: { people: 2, wood: 5 },
    shout: 'A castaway on a door!', note: 'He knocked first.', hint: 'Knock, knock. Who is there?',
  },
  {
    id: 'crown', name: "Somebody else's crown", grade: 'rare', weight: 1.2, way: 'fight', end: 'king', sound: 'fanfare', change: { gold: 12 },
    shout: "Somebody else's crown!", note: 'It is too small. Shh!', hint: 'Another king leaned over too far.',
  },
  {
    id: 'goldfish', name: 'Golden fish', grade: 'rare', weight: 1.2, isFish: true, way: 'fight', end: 'leap', sound: 'shimmer', isWish: true,
    shout: 'A golden fish!', note: 'It knew what you needed.', hint: 'It knows what you need.',
  },
  {
    id: 'treasure', name: 'Treasure chest', grade: 'once', weight: 0.35, isOnce: true, way: 'wonder', end: 'king', sound: 'chest', change: { gold: 50, wood: 4 },
    shout: 'A TREASURE CHEST!', note: 'It was not even locked.', hint: 'Every map has a cross for it.',
  },
  {
    id: 'star', name: 'Fallen star', grade: 'once', weight: 0.35, isOnce: true, way: 'wonder', end: 'sky', sound: 'shimmer', change: { people: 12, gold: 12 },
    shout: 'A star fell into the sea!', note: 'It flew home. We waved.', hint: 'One is missing in the sky.',
  },
];
// How the king's promises call it, see errands.js.
const deedsOf = ({ id, isFish }) => [id === 'otherBoot' ? 'boot' : id, isFish && 'fish'].filter(Boolean);
const isSeldom = ({ grade }) => grade === 'rare' || grade === 'once';
const WISH_OF_A_GOLDFISH = { gold: 12, bread: 10, wood: 12 }; // as much of it as the king needs most
const PATIENCE = 45; // catches; after so many the seldom things come twice as often, after twice as many three times
const WANTED = 2.4; // how much more often comes what somebody has asked the king for
const GOLDEN_ROD = { worms: 2, change: { gold: 40, people: 10 } }; // a present of the fisher for the king who has found everything: two more worms every day

// The letters, one after the other. "luck": the next catch is something seldom.
const LETTERS = [
  { text: 'Help! I am on a desert island. The food is great. Do not hurry.' },
  { text: 'I live under your pier. It drips. May I move into the town? I have packed.', change: { people: 1 } },
  { text: 'Hint: slow hands catch boots, quick hands catch better things.' },
  { text: 'Three worms wanted to go on a cruise. Please be nice to them.', worms: 3 },
  { text: 'You owe me one bottle.' },
  { text: 'Hint: something big sleeps right under your float. Be quick!', luck: true },
  { text: 'My raft is too long for me. Please keep half of it.', change: { wood: 7 } },
  { text: 'Dear sea, please send back my left boot. The right one is lonely.' },
  { text: 'Here is a coin for the postman. Oh. There is no postman.', change: { gold: 5 } },
  { text: 'I am a fish. A friend wrote this for me. We have a question about the hooks.' },
  { text: 'Soup for one hundred: one sea, one fire, one hundred spoons.', change: { bread: 4 } },
  { text: 'This is the wrong bottle. Yours is the green one, further left.' },
  { text: 'We are two sisters on a barrel and like your lighthouse. We are coming!', change: { people: 2 } },
  { text: 'If you can read this, the cork was good. Buy corks from Carl!', change: { gold: 3 } },
];

// ---- which one it is. "luck" is a number from 0 to 1: the higher, the more seldom. The same luck brings something better
// to quick hands. "wanted" are the deeds that somebody waits for. For a lucky king only the seldom things are in the sea.
function drawLot(luck, { isQuick, caught, wanted = [], isLucky = false }) {
  const count = Object.values(caught).reduce((sum, times) => sum + times, 0);
  const isLeft = ({ id, isOnce, isSlow, isPossible }) => !(isOnce && caught[id]) && !(isSlow && isQuick) && (!isPossible || isPossible(caught));
  const lots = CATCHES.filter((entry) => isLeft(entry) && (!isLucky || isSeldom(entry))).map((entry) => {
    const { quick } = GRADES[entry.grade];
    const patience = isSeldom(entry) && !caught[entry.id] ? 1 + count / PATIENCE : 1;
    return { entry, weight: entry.weight * (isQuick ? quick : 1) * patience * (deedsOf(entry).some((deed) => wanted.includes(deed)) ? WANTED : 1) };
  });
  let left = luck * lots.reduce((sum, { weight }) => sum + weight, 0);
  return (lots.find(({ weight }) => { left -= weight; return left < 0; }) ?? lots[0]).entry;
}

// What a catch brings: { change, note, worms, letter, luck }. Barrels, bottles and golden fish are different every time.
function openCatch({ change, note, worms = 0, inside, isWish, id }, { amounts, letters }) {
  if (inside) return { worms, ...oneOf(inside) };
  if (id === 'bottle') {
    const { text, ...more } = LETTERS[letters % LETTERS.length];
    return { note, worms, letter: text, ...more };
  }
  if (!isWish) return { change, note, worms };
  const needed = ['wood', 'bread', 'gold'].sort((one, other) => amounts[one] - amounts[other])[0];
  return { change: { [needed]: WISH_OF_A_GOLDFISH[needed] }, note, worms };
}

// ---- the drawings. They look to the right; the size is without the outline.
const seaInk = (names) => Object.fromEntries(Object.entries(names).map(([letter, [ramp, tone]]) => [letter, PALETTE[ramp][tone]]));
const BOOT_ROWS = [
  'hhhhh.....', 'mmmmd.....', 'mhmmd.....', 'mhmdd.....', 'mhmmd.....', 'mhmmdd....', 'mhmmmmmmd.', 'mmmmmmsssd', 'mmmmmmmssd', 'kkkkkkkkkk', 'kkk..kkkkk',
];
const BOOT_INK = seaInk({ h: ['brown', 4], m: ['brown', 3], d: ['brown', 2], k: ['brown', 0], s: ['skin', 3] });
const CATCH_DRAWINGS = {
  boot: { size: [10, 11], draw: (part) => part.map(BOOT_ROWS, BOOT_INK, 1, 1) },
  // With their laces tied together.
  otherBoot: {
    size: [23, 13],
    draw(part) {
      part.map(BOOT_ROWS, BOOT_INK, 14, 3);
      part.map(BOOT_ROWS, { ...BOOT_INK, s: PALETTE.brown[3] }, 1, 3, true);
      part.line(9, 4, 14, 4, PALETTE.plaster[3]);
      part.map(['r.r', 'rrr', '.r.'], { r: PALETTE.red[3] }, 10, 1);
    },
  },
  herring: {
    size: [17, 8],
    draw: (part) => part.map([
      '.......dd........', 'd.....dbbbdd.....', 'bd..dbbbbbbbbd...', '.bdbblblblbWebb..', '.bblllwwwwwllbbb.', 'bl..lwwwwwwwwll..', 'l.....lwwwwl.....', '........l........',
    ], { ...seaInk({ d: ['blue', 1], b: ['blue', 2], l: ['blue', 3], w: ['blue', 4], W: ['white', 4] }), e: OUTLINE }, 1, 1),
  },
  // Mother, father and a small one that is proud to come along.
  sardines: {
    size: [23, 15],
    draw(part) {
      const ink = { ...seaInk({ d: ['stone', 2], b: ['stone', 3], l: ['white', 2], w: ['white', 4] }), e: OUTLINE };
      const big = ['d....ddd.....', 'bd.ddbbbbdd..', '.bbblblblbeb.', 'bl.llwwwwwll.', 'l....lwwl....'];
      part.map(big, ink, 1, 1);
      part.map(big, ink, 10, 6);
      part.map(['d..dd..', 'bbbbbe.', 'l.lww..'], ink, 3, 11);
    },
  },
  driftwood: {
    size: [25, 10],
    draw: (part) => part.map([
      '....................hh...', '...hh.............hhm....', '..hmm............hmm..h..', '...mmh......hhhhhmmdhhm..', '.hhhhmmhhhhhhmmmmmmmmmd..', 'hmmmmmmmdmmmmmmmdmmmmd...', '.dddmmmmmmmdmmmmmmmdd....', '.....ddddddddmmdddd......', '.............hmd.........', '..............hm.........',
    ], seaInk({ h: ['warm', 4], m: ['warm', 3], d: ['warm', 2] }), 1, 1),
  },
  // It looks at us and wants to speak to somebody.
  flatfish: {
    size: [23, 14],
    draw(part) {
      part.blob(10.5, 7.5, 9.5, 6, PALETTE.dirt, 0.12);
      part.map(['..m', '.mm', 'mml', 'mll', 'mml', '.mm', '..m'], seaInk({ m: ['dirt', 2], l: ['dirt', 4] }), 20, 4);
      [[5, 4], [14, 10], [16, 5], [4, 9], [11, 12]].forEach(([x, y]) => part.rect(x, y, 2, 1, PALETTE.orange[3]));
      [[6, 5], [11, 5]].forEach(([x, y]) => { part.rect(x, y, 4, 4, '#ffffff'); part.rect(x, y, 4, 1, PALETTE.dirt[1]); part.rect(x + 2, y + 2, 2, 2, OUTLINE); });
      part.map(['.oooo.', 'o....o'], { o: OUTLINE }, 8, 10);
    },
  },
  seaweed: {
    size: [18, 16],
    draw(part) {
      part.map([
        '......hhhhh......', '....hhllllmhh....', '...hllmllmlmmh...', '..hllmllmllmlmd..', '..hlmllmllmllmd..', '.hlmllmlldmllmmd.', '.hlmlmd...dmllmd.', '.hllmd.....dmlmd.', 'hlmlm.......mlmmd', 'hlmmd.......dmlmd', 'llmd.........mlmd', 'hlm...........mld', 'lmmd.........mlmd', '.lm..........dml.', '.md...........md.', '..d...........d..',
      ], seaInk({ h: ['leaf', 4], l: ['leaf', 3], m: ['leaf', 2], d: ['leaf', 1] }), 1, 1);
      part.map(['.pp', 'pPe', 'p..', 'pp.'], { p: PALETTE.rose[3], P: PALETTE.rose[4], e: OUTLINE }, 14, 2); // the worm that lives there
    },
  },
  cod: {
    size: [28, 15],
    draw: (part) => part.map([
      '..........ddddd..............', 'd.......dddbbbbddd...........', 'bd.....dbbbbbbbbbbbddd.......', 'bbd..dbbbsbbbbbsbbbbbbd......', '.bbddbbbbbbbsbbbbbbbbbbbd....', '.bbbbbbsbbbbbbbbbsbbbWWbbd...', '..bbbbbbbbbbbbbbbbbbbWEbbbd..', '..lllllllllllllllllllllllbbb.', '.bbllwwwwwwwwwwwwwwwwwmmmmm..', '.bl..wwwwwwwwwwwwwwwwwwmmm...', 'bl....lwwwwwwwwwwwwwwwwwll...', 'l.......lllwwwwwwwwwwll.d....', '...........dllllll......d....', '...........dd..........dd....',
    ], { ...seaInk({ d: ['teal', 0], b: ['teal', 2], s: ['teal', 1], l: ['teal', 3], w: ['teal', 4], W: ['white', 4], m: ['red', 1] }), E: OUTLINE }, 1, 1),
  },
  beam: {
    size: [30, 9],
    draw(part) {
      const { wood, plaster, stone } = PALETTE;
      part.rect(1, 1, 24, 2, wood[4]);
      part.rect(1, 3, 24, 5, wood[3]);
      part.rect(1, 7, 24, 2, wood[2]);
      [[3, 4, 7], [12, 5, 9], [6, 6, 5], [17, 3, 5]].forEach(([x, y, long]) => part.rect(x, y, long, 1, wood[2]));
      part.map(['.ppppp', 'pqqqqp', 'pqppqp', 'pqpqqp', 'pqppqp', 'pqqqqp', 'pppppp', 'pppppp'], { p: plaster[2], q: plaster[0] }, 24, 1);
      [2, 20].forEach((x) => { part.rect(x, 1, 2, 8, stone[1]); part.dot(x, 2, stone[4]); });
    },
  },
  barrel: {
    size: [15, 17],
    draw(part) {
      const { wood, stone, brown } = PALETTE;
      part.shape([[3, 3], [13, 3], [15.5, 9], [13, 16], [3, 16], [0.5, 9]], wood);
      part.rect(3, 1, 10, 3, brown[1]);
      part.rect(3, 1, 10, 1, wood[4]);
      [6, 10].forEach((x) => part.rect(x, 4, 1, 12, wood[1]));
      [[2, 5, 12], [1, 11, 14]].forEach(([x, y, long]) => { part.rect(x, y, long, 2, stone[1]); part.rect(x + 2, y, 3, 1, stone[3]); });
      part.rect(8, 8, 2, 2, brown[0]);
      part.rect(9, 8, 1, 1, '#ffffff'); // somebody looks out
    },
  },
  // It holds up what it has found.
  crab: {
    size: [23, 15],
    draw(part) {
      const { red, rose } = PALETTE;
      part.blob(12, 10, 6.5, 4.4, red, 0.1);
      part.map(['rr..R', 'rrrrR', '.rrR.', '..r..', '..rr.'], { r: red[3], R: red[2] }, 2, 3);
      part.map(['R..rr', 'Rrrrr', '.Rrr.', '..r..', '.rr..'], { r: red[3], R: red[2] }, 17, 3);
      [[4, 11], [3, 13], [18, 11], [19, 13]].forEach(([x, y]) => part.rect(x, y, 3, 1, red[2]));
      [9, 14].forEach((x) => { part.rect(x, 4, 1, 3, red[2]); part.rect(x - 1, 2, 3, 3, '#ffffff'); part.rect(x, 3, 1, 1, OUTLINE); });
      part.map(['o..o', '.oo.'], { o: red[0] }, 10, 10);
      part.map(['.pp', 'pp.', '.pp'], { p: rose[4] }, 1, 1);
    },
  },
  bottle: {
    size: [25, 10],
    draw(part) {
      const { green, plaster, wood, red } = PALETTE;
      part.rect(2, 1, 15, 9, green[3]);
      part.rect(1, 2, 1, 7, green[2]);
      part.rect(3, 1, 13, 1, green[4]);
      part.rect(2, 9, 15, 1, green[2]);
      part.rect(17, 2, 1, 7, green[3]);
      part.rect(18, 3, 1, 5, green[2]);
      part.rect(19, 4, 3, 3, green[3]);
      part.rect(22, 3, 1, 5, green[4]);
      part.rect(23, 4, 2, 3, wood[4]);
      part.rect(4, 3, 11, 5, plaster[4]);
      part.rect(4, 7, 11, 1, plaster[2]);
      [[5, 4, 7], [5, 6, 5]].forEach(([x, y, long]) => part.rect(x, y, long, 1, plaster[0]));
      part.rect(13, 4, 2, 3, red[3]);
      part.rect(3, 2, 6, 1, '#ffffff');
    },
  },
  umbrella: {
    size: [21, 19],
    draw(part) {
      const { red, white, wood } = PALETTE;
      for (let row = 0; row < 8; row += 1) {
        const half = Math.round(Math.sqrt(1 - ((8 - row - 0.5) / 8.4) ** 2) * 10);
        for (let x = -half; x <= half; x += 1) {
          const stripe = Math.floor((x / Math.max(1, half)) * 2.5 + 2.5);
          part.dot(11 + x, 2 + row, stripe % 2 ? white[x > 4 ? 2 : 4] : red[x > 4 ? 2 : 3]);
        }
      }
      [1, 5, 9, 13, 17, 21].forEach((x) => part.clearDot(x, 9));
      part.rect(11, 1, 1, 1, wood[4]);
      part.rect(11, 10, 1, 8, wood[3]);
      part.map(['...w', 'w..w', '.ww.'], { w: wood[4] }, 8, 16);
    },
  },
  purse: {
    size: [15, 15],
    draw(part) {
      const { orange, red, gold } = PALETTE;
      part.blob(8, 10, 6.8, 5.4, orange, 0.02);
      part.rect(5, 4, 6, 2, red[2]);
      part.rect(5, 4, 3, 1, red[4]);
      part.map(['o.oo.o', 'oooooo', '.oooo.'], { o: orange[3] }, 5, 1);
      part.map(['.gg.', 'gGgg', 'gggy', '.yy.'], { g: gold[3], G: gold[4], y: gold[2] }, 6, 8);
      part.map(['.gg', 'gGg', '.yy'], { g: gold[3], G: gold[4], y: gold[2] }, 12, 12);
    },
  },
  // As long as an arm: he liked soup.
  spoon: {
    size: [27, 9],
    draw(part) {
      const { white, stone, gold, red } = PALETTE;
      part.blob(6.6, 5, 5.6, 4.2, [stone[2], stone[3], white[2], white[4]], 0.02);
      part.blob(7, 5.4, 3.4, 2.2, [stone[1], stone[2], stone[3]], 0.05);
      part.rect(11, 4, 11, 2, white[2]);
      part.rect(11, 4, 11, 1, white[4]);
      part.map(['g.g.g', 'ggggg', 'gyryg', 'yyyyy'], { g: gold[3], y: gold[2], r: red[3] }, 22, 3);
    },
  },
  pearl: {
    size: [18, 16],
    draw: (part) => part.map([
      '......hhhhhh......', '....hhmhmmhmhh....', '..hhmmhmmmmhmmhd..', '.hmmhmmhmmhmmhmmd.', '.hmmmhmhmmhmhmmmd.', '.dddddddddddddddd.', '..kkkkkwwwwkkkkk..', '..kkkkwWWwwskkkk..', '..kkkwWWwwwwskkk..', '..kkkwWwwwwwskkk..', '..rrrwwwwwwssrrr..', '.pppppwwwwssppppp.', '.hrrrrrssssrrrrrd.', '..hmmhmmhmmhmmhd..', '...hmhmmhmmhmhd...', '.....dddddddd.....',
    ], seaInk({ h: ['purple', 4], m: ['purple', 3], d: ['purple', 2], k: ['purple', 0], w: ['white', 3], W: ['white', 4], s: ['white', 1], p: ['rose', 4], r: ['rose', 2] }), 1, 1),
  },
  octopus: {
    size: [21, 17],
    draw: (part) => part.map([
      '.....ppppppp.........', '...pPPPpppppp........', '..pPPppppppppr....pp.', '..pPpppppppppr...prrp', '..pp##ppp##ppr...r..p', '..pp#kppp#kprr......p', '..ppppkkkppprr.....pr', '...ppppppppprr...ppr.', 'wwwwppwwwwppwwwwwpp..', 'wWWpPpWWWWpPpWWWWw...', '.bbppqbbbbppqbbbbwww.', '.WWpPrWWWWpPrWWWw...w', '.WWWrpWWWWrpWWWWw..ww', '..WWWWWWWWWWWWWwwww..', '..WWWWWWWWWWWWWw.....', '...WWWWWWWWWWWw......', '.....wwwwwwwww.......',
    ], { ...seaInk({ P: ['rose', 4], p: ['rose', 3], r: ['rose', 2], q: ['rose', 2], w: ['white', 2], W: ['white', 4], b: ['blue', 3], '#': ['white', 4] }), k: OUTLINE }, 1, 1),
  },
  castaway: {
    size: [30, 25],
    draw(part) {
      const { wood, gold, skin } = PALETTE;
      drawBust(part, CASTAWAY_LOOK, 7, 5, false);
      part.map(['.s.', 'sss', 'sS.', '.S.', '.S.', '.S.'], { s: skin[3], S: skin[2] }, 20, 7);
      part.rect(1, 19, 28, 6, wood[2]);
      part.rect(1, 19, 28, 1, wood[4]);
      part.rect(1, 24, 28, 1, wood[1]);
      [[3, 21, 10, 2], [16, 21, 9, 2]].forEach(([x, y, width, height]) => { part.rect(x, y, width, height, wood[3]); part.rect(x, y, width, 1, wood[1]); });
      part.rect(27, 21, 1, 2, gold[3]);
    },
  },
  // It hung on a rock for some years.
  crown: {
    size: [19, 14],
    draw(part) {
      const { gold, purple, teal, leaf } = PALETTE;
      part.map([
        'g.......g.......g', 'gy.....gGy.....gy', 'gy....gGgyy....gy', 'gGy..gGggyyy..gGy', 'gGgyggGgggyyygggy', 'gGgggggggggyyygyy', 'gGggggggggggyyyyy', 'yyyyyyyyyyyyyyyyy', 'gGggpggtggpggtgyy', 'gGgppgttgppgttgyy', 'yyyyyyyyyyyyyyyyy',
      ], { G: gold[4], g: gold[3], y: gold[2], p: purple[3], t: teal[2] }, 2, 2);
      [2, 10, 18].forEach((x, i) => part.rect(x - (i === 2 ? 1 : 0), 1, 2, 2, [purple[4], teal[3], purple[4]][i]));
      part.map(['l..', 'll.', '.ll', '.l.', 'll.', 'l..'], { l: leaf[3] }, 15, 8);
    },
  },
  goldfish: {
    size: [23, 15],
    draw: (part) => part.map([
      '...........yyy.........', '.........yygggy........', 'yy.....yyggggggyy......', 'yGy...yggGgGgGgggyy....', '.yGgy.gGgGgGgGggggWWy..', '..yGggGgGgGgGgGgggWEgg.', '...yGgGgGgGgGgGggggggg.', '..yGggGGGGGGGGGGgggrr..', '.yGgy.gGwwwwwwwGgggg...', 'yGy...yggwwwwwwwggy....', 'yy.....yyyggggyyy......', '..........yGy..........', '...........yy..........',
    ], { ...seaInk({ y: ['gold', 2], g: ['gold', 3], G: ['gold', 4], w: ['white', 4], W: ['white', 4], r: ['red', 3] }), E: OUTLINE }, 1, 2),
  },
  treasure: {
    size: [25, 19],
    draw(part) {
      const { red, gold, wood, blue, white } = PALETTE;
      part.rect(2, 1, 21, 5, red[1]);
      part.rect(3, 1, 19, 1, red[3]);
      part.rect(3, 6, 19, 3, wood[0]);
      [3, 11, 20].forEach((x) => part.rect(x, 1, 2, 5, gold[2]));
      for (let row = 0; row < 5; row += 1) {
        const half = 10 - Math.round(row * 1.4);
        for (let x = 12 - half; x <= 12 + half; x += 1) part.dot(x, 9 - row, noiseAt(x, row, 4) > 0.5 ? gold[3] : gold[noiseAt(x, row, 6) > 0.4 ? 4 : 2]);
      }
      part.rect(6, 6, 2, 2, blue[3]);
      part.rect(16, 7, 2, 2, red[3]);
      part.rect(12, 5, 2, 2, white[4]);
      part.rect(2, 10, 21, 9, red[2]);
      part.rect(2, 10, 21, 1, red[4]);
      part.rect(2, 17, 21, 2, red[1]);
      [3, 20].forEach((x) => part.rect(x, 10, 2, 9, gold[2]));
      part.rect(10, 11, 5, 5, gold[3]);
      part.rect(10, 11, 5, 1, gold[4]);
      part.rect(12, 13, 1, 2, wood[0]);
    },
  },
  star: {
    size: [21, 20],
    draw: (part) => part.map([
      '.........gg.........', '........gGGy........', '........gGGy........', '.......gGGGgy.......', '.......gGGGgy.......', 'ggggggggGGGgyyyyyyyy', 'gGGGGGGGGGGgggggggy.', '.gGGGGGGGGGGgggggy..', '..gGGGeGGGGeGgggy...', '...gGGeGGGGeGggy....', '....grGGGGGGrgy.....', '....gGGeGGeGggy.....', '...gGGGGeeGGgggy....', '...gGGGGGGGggggy....', '..gGGGGGgyyggggy....', '..gGGGgyy..yyggyy...', '.gGGgyy......yygyy..', '.ggyy..........yyy..',
    ], { G: PALETTE.gold[4], g: PALETTE.gold[3], y: PALETTE.gold[2], r: PALETTE.orange[3], e: OUTLINE }, 1, 1),
  },
};
const CASTAWAY_LOOK = { hair: 'brown', skin: 'tan', top: 'plaster', legs: 'blue', beard: 'brown' };
const CATCH_PEOPLE = { castaway: CASTAWAY_LOOK }; // who walks to the town

function drawCatchPicture(id) {
  const { size: [width, height], draw } = CATCH_DRAWINGS[id];
  return outlinedThing(width + 2, height + 2, draw);
}

// The dark shape of something that nobody has seen yet.
function shadowOf(layer, color = PALETTE.black[3]) {
  const shape = new PixelLayer(layer.width, layer.height);
  shape.stamp(layer);
  shape.context.globalCompositeOperation = 'source-in';
  shape.rect(0, 0, layer.width, layer.height, color);
  return shape;
}

// ---- a duck that likes the float
const DUCK_ROWS = ['....ggg....', '....gGgk...', '....gggoo..', '.w..www....', '.wwwwwwww..', '.wWwwddwww.', '..wwddwwww.', '...wwwwww..'];
const drawFloatDuck = () => outlinedThing(13, 10, (part) => part.map(DUCK_ROWS, { g: PALETTE.green[2], G: PALETTE.green[3], k: OUTLINE, o: PALETTE.orange[3], w: PALETTE.warm[3], W: PALETTE.warm[4], d: PALETTE.warm[2] }, 1, 1));

// ---- the window with everything that lives in the sea. What the king has not found yet is a dark shape with a hint.
class CatchWindow {
  constructor(fleet) {
    this.fleet = fleet;
    this.dialog = null; // built when it is opened for the first time
  }

  build() {
    const dialog = document.createElement('dialog');
    dialog.className = 'wardrobe catches';
    dialog.setAttribute('aria-labelledby', 'catches-title');
    dialog.innerHTML = '<header class="wardrobe-top"><h2 id="catches-title"></h2><button class="answer accept" type="button"><span class="face">Close</span></button></header><ul class="catch-list"></ul><p class="catch-note" aria-live="polite"></p>';
    this.title = dialog.querySelector('h2');
    this.note = dialog.querySelector('.catch-note');
    this.tiles = CATCHES.map((entry) => this.buildTile(entry));
    dialog.querySelector('.catch-list').append(...this.tiles.map(({ button }) => button.parentElement));
    dialog.querySelector('header button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => sound.play('button'));
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
    document.getElementById('map').after(dialog);
    this.dialog = dialog;
  }

  buildTile(entry) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'catch-tile';
    document.createElement('li').append(button);
    ['pointerenter', 'focus', 'click'].forEach((kind) => button.addEventListener(kind, () => this.describe(entry)));
    return { entry, button, isShown: null };
  }

  open() {
    if (!this.dialog) this.build();
    const { fleet, title, tiles } = this;
    title.textContent = `Catches: ${fleet.found} of ${CATCHES.length}`;
    tiles.forEach((tile) => this.fillTile(tile));
    this.describe(null);
    this.dialog.showModal();
    sound.play('panel');
  }

  fillTile(tile) {
    const { entry, button } = tile;
    const isFound = Boolean(this.fleet.caught[entry.id]);
    button.setAttribute('aria-label', isFound ? entry.name : `Not found yet, ${GRADES[entry.grade].title.toLowerCase()}`);
    if (tile.isShown === isFound) return;
    tile.isShown = isFound;
    const picture = drawCatchPicture(entry.id);
    button.innerHTML = pictureOf(isFound ? picture : shadowOf(picture));
    button.style.setProperty('--squares', picture.width);
    button.classList.toggle('is-found', isFound);
    button.classList.add(`is-${entry.grade}`);
  }

  describe(entry) {
    const { fleet } = this;
    const about = document.createElement('b');
    if (!entry) {
      about.textContent = fleet.hasFoundAll ? 'You have found everything!' : 'What is that? Tap a shape for a hint.';
      this.note.replaceChildren(about, fleet.hasGoldenRod ? ' With the golden rod you have two more worms every day.' : '');
      return;
    }
    const times = fleet.caught[entry.id] || 0;
    about.textContent = times ? entry.name : '???';
    const count = times === 1 ? 'Once' : times === 2 ? 'Twice' : `${times} times`;
    this.note.replaceChildren(about, times ? ` ${count}. ${entry.note}` : ` ${GRADES[entry.grade].title}. ${entry.hint}`);
  }
}
