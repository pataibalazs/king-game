// Who comes to the hall in a small case, and what one can see on them. Nearly all of them are guests whom the king knows. The game itself
// is in cases.js, the words are in court/words/cases.js.

// The names in the words, and the ids of the guest book. An own person has a name, a voice and a look.
const CASE_PEOPLE = {
  poppy: 'poppy-the-baker', gus: 'farmer-gus', otto: 'big-otto-the-butcher', greta: 'greta-goldenrind', toby: 'toby-tadpole',
  robin: 'robin-the-bard', ben: 'ben-the-carpenter', woody: 'woody-the-woodcutter', florian: 'florian-holdstill', humphrey: 'humphrey-lampwick',
  granny: 'granny-purl', gilbert: 'gilbert-spoonwell', marnie: 'marnie-the-fishwife', prudence: 'prudence-tattle', wilhelmina: 'duchess-wilhelmina-of-highcone',
  gwen: 'gwen-goosegirl', jingle: 'jingle-the-jester', lilac: 'lady-lilac', wurzel: 'wurzel-strawsleeve', tally: 'dame-tally-coffers',
  norbert: 'norbert-nodd', henny: 'henny-penny', bertha: 'bertha-sudds', alfred: 'alfred-dongworth',
  finn: 'finn-highwind', bastian: 'bastian-paddlefoot', pip: 'sir-pip-of-the-pot', celeste: 'celeste-farsight', cedric: 'sir-cedric-clatterby',
  hattie: 'hattie-brimble', basil: 'basil-purplefoot', gaston: 'gaston-bigladle',
  bruna: 'bruna-the-blacksmith', doug: 'doug-deepwell', kit: 'kit-ridgeway', paloma: 'paloma-daub', linus: 'linus-hum', fergus: 'fergus-hedgeley',
  ambrose: 'brother-ambrose', barnabas: 'bishop-barnabas', hopkin: 'hopkin-barleybrew', pompadello: 'maestro-pompadello', philippa: 'sister-philippa', quillby: 'chancellor-quillby',
  sefa: 'sefa-lullaby', dilly: 'dilly-creamer', tamsin: 'tamsin-loudwell',
  rowan: 'rowan-nesthead', dagmar: 'dagmar-deepboot', morwen: 'morwen-mossycap', rosabel: 'princess-rosabel',
  abena: 'abena-appleby', odo: 'odo-bigpumpkin', valentin: 'count-valentin-plumeworth',
};

const casePeople = (() => {
  const P = PALETTE;
  const HAND = 15; // the row of the hands
  const CHILD_HAND = 13;
  const dots = (brush, list, color) => list.forEach(([x, y]) => brush(x, y, 1, 1, color));

  // ---- what can be seen on somebody. "front" is on the body, "face" on the head. Whatever is not here is only said.
  // Each is called with (brush, the row of the hands, the row of the shoes).
  const onHands = (ramp) => ({ front: (brush, hand) => { [-1, 10].forEach((x) => { brush(x, hand - 1, 3, 3, ramp[2]); brush(x, hand - 1, 2, 2, ramp[3]); }); } });
  const MARKS = {
    gap: { face: (brush) => { brush(5, 8, 4, 2, P.white[4]); brush(6, 8, 2, 2, '#2b1225'); } },
    blue: onHands(P.blue),
    orange: onHands(P.orange),
    gloves: onHands(P.white), glove: { front: (brush, hand) => { brush(-1, hand - 1, 3, 3, P.white[2]); brush(-1, hand - 1, 2, 2, P.white[4]); } },
    butter: onHands(P.gold),
    mud: { front: (brush, hand, shoe) => { brush(1, shoe - 1, 10, 2, P.wood[1]); dots(brush, [[3, shoe - 2], [5, shoe - 3], [8, shoe - 2], [9, shoe - 4], [2, shoe - 4]], P.wood[2]); } },
    wet: { front: (brush, hand, shoe) => { brush(-1, shoe, 14, 1, P.blue[3]); brush(1, shoe, 4, 1, P.blue[4]); dots(brush, [[2, shoe - 2], [8, shoe - 2], [5, shoe - 1], [10, shoe - 1]], P.blue[4]); } },
    sawdust: { front: (brush, hand) => { dots(brush, [[0, hand - 2], [1, hand - 1], [0, hand], [2, hand - 3], [10, hand - 2], [11, hand], [1, hand + 2], [4, hand + 3], [-1, hand + 1]], P.gold[4]); } },
    wool: { front: (brush, hand) => { dots(brush, [[2, hand - 2], [3, hand - 1], [3, hand], [4, hand + 1], [5, hand + 1], [6, hand], [7, hand - 1]], P.red[3]); } },
    bump: { face: (brush) => { brush(6, -4, 5, 4, P.red[2]); brush(7, -5, 3, 4, P.red[3]); brush(7, -4, 1, 1, P.red[4]); } },
    daisy: { face: (brush) => { [[0, 1], [4, -2], [9, 0]].forEach(([x, y]) => { brush(x, y, 3, 1, P.white[4]); brush(x + 1, y - 1, 1, 3, P.white[4]); brush(x + 1, y, 1, 1, P.gold[3]); }); } },
    raisin: { front: (brush, hand) => { dots(brush, [[8, hand + 1], [9, hand + 3], [7, hand + 4], [10, hand + 5]], P.brown[1]); } },
    feather: { front: (brush, hand) => { [[1, hand - 4], [7, hand - 2], [3, hand + 2]].forEach(([x, y]) => { brush(x, y, 1, 3, P.white[4]); brush(x + 1, y + 1, 1, 2, P.white[2]); }); }, face: (brush) => { brush(2, -1, 1, 3, P.white[4]); brush(3, 0, 1, 2, P.white[2]); } },
    peg: { front: (brush, hand) => { brush(7, hand - 5, 1, 4, P.wood[4]); brush(9, hand - 5, 1, 4, P.wood[4]); brush(7, hand - 4, 3, 1, P.stone[4]); } },
    soap: { front: (brush, hand) => { dots(brush, [[0, hand - 3], [9, hand - 4], [2, hand + 2]], P.white[4]); [[-2, hand - 1], [10, hand - 2]].forEach(([x, y]) => { brush(x, y, 3, 2, P.blue[4]); brush(x, y, 1, 1, P.white[4]); }); } },
    wax: { front: (brush, hand) => { [[0, 2], [1, 1], [10, 3], [11, 1]].forEach(([x, long]) => brush(x, hand - 2, 1, long + 1, P.gold[4])); } },
    hay: { front: (brush, hand) => { [[0, hand - 4], [6, hand - 3], [3, hand + 2], [8, hand + 3]].forEach(([x, y]) => { brush(x, y, 3, 1, P.gold[3]); brush(x + 2, y - 1, 1, 1, P.gold[4]); }); }, face: (brush) => { brush(1, 1, 4, 1, P.gold[3]); brush(4, 0, 1, 1, P.gold[4]); } },
    violet: { front: (brush, hand) => { brush(7, hand - 4, 3, 1, P.purple[3]); brush(8, hand - 5, 1, 3, P.purple[4]); brush(8, hand - 2, 1, 2, P.leaf[3]); } },
  };
  Object.assign(MARKS, { straw: MARKS.hay });

  // ---- those whom nobody knows yet. The polite thief is always the one with the thin moustache.
  Object.assign(HATS, {
    caseTopHat(brush) { brush(2, -9, 8, 8, P.black[2]); brush(2, -9, 3, 8, P.black[3]); brush(2, -3, 8, 2, P.purple[3]); brush(-1, -1, 14, 2, P.black[2]); brush(-1, -1, 6, 1, P.black[3]); },
    casePlume(brush) { brush(3, -5, 1, 5, P.stone[4]); brush(1, -8, 4, 5, P.pink[3]); brush(0, -7, 3, 5, P.pink[4]); brush(4, -4, 3, 4, P.pink[2]); },
    caseCogCap(brush) { brush(1, -3, 10, 4, P.stone[2]); brush(1, -3, 5, 3, P.stone[3]); brush(0, 0, 13, 1, P.stone[1]); brush(5, -5, 3, 3, P.gold[3]); brush(6, -4, 1, 1, P.gold[1]); },
    caseFoam(brush) { [[0, -2], [3, -5], [6, -3], [9, -1], [4, -1]].forEach(([x, y]) => { brush(x, y, 4, 4, P.blue[4]); brush(x, y, 3, 3, P.white[4]); }); },
  });
  const thinMoustache = (brush) => { brush(4, 7, 6, 1, P.black[1]); brush(3, 6, 1, 1, P.black[1]); brush(10, 6, 1, 1, P.black[1]); };
  const evening = (brush) => { brush(4, 10, 4, 5, P.white[4]); brush(5, 10, 2, 1, P.purple[3]); MARKS.violet.front(brush, HAND); MARKS.gloves.front(brush, HAND); };
  Object.assign(ITEMS, {
    caseTape: rowsItem(12, 12, HARD_INK, ['.yyy', 'ykky', '.yyy', '..y.', '..k.', '.y..', '.y..', '.k..', '.yy.']),
    caseSoap: rowsItem(11, 11, HARD_INK, ['..W.c.', '.c.W..', 'IIIIII', 'pIIIIp', 'pppppp', 'QQQQQQ']),
    caseFan: rowsItem(12, 9, HARD_INK, ['.p.I.p', 'pIpIpI', 'IpIpIp', '.pIpI.', '..IpI.', '..gg..', '..g...']),
    caseClock: rowsItem(11, 9, HARD_INK, ['.gyyg.', 'gWWkWg', 'yWWkWy', 'yWWkky', 'gWWWWg', '.gyyg.', '.m..m.']),
    caseCard: rowsItem(12, 11, HARD_INK, ['WWWWW', 'WukkW', 'WWWWW', 'vvvvv']),
  });
  const OWN = {
    pardon: { name: 'Percival Pardon', voice: 'basil', tone: 1.4, look: { hair: 'black', top: 'purple', legs: 'black', hat: 'caseTopHat', face: thinMoustache, front: evening, item: 'caseCard' } },
    needle: { name: 'Nicholas Needle', voice: 'basil', tone: 1.4, look: { hair: 'brown', style: 'curly', top: 'stone', legs: 'blue', scarf: 'red', item: 'caseTape' } },
    soap: { name: 'Rufina Bubble', voice: 'agatha', tone: 0.6, look: { build: 'round', skin: 'brown', hair: 'black', top: 'pink', skirt: true, apron: true, hat: 'caseFoam', item: 'caseSoap' } },
    pirouette: { name: 'Madame Pirouette', voice: 'basil', tone: 3.4, look: { hair: 'gold', style: 'bun', top: 'pink', skirt: true, hat: 'casePlume', item: 'caseFan' } },
    tock: { name: 'Tobiah Tock', voice: 'ambrose', tone: 1.6, look: { build: 'old', hair: 'white', top: 'brown', legs: 'stone', beard: 'white', hat: 'caseCogCap', item: 'caseClock' } },
  };

  // The advisor brings the suspects in the evening.
  const captain = () => specials.requestOf({ id: specialId('regular', 'advisor-hello') });

  // { name, voice, tone, rank, look }, with the signs that can be seen on him and with another thing in the hand.
  function personOf(key, signs = [], item = undefined) {
    const known = OWN[key] ?? (key === 'captain' ? captain() : CAST.find(({ id }) => id === CASE_PEOPLE[key]) ?? kingdom.audience.guestBook.guests.get(CASE_PEOPLE[key])); // as they were before some of them got a new face
    const { name, voice, tone, rank } = { ...known, ...CAST_VOICES[CASE_PEOPLE[key]] };
    return { name, voice, tone, rank, look: marked(known.look, key, signs.filter((sign) => sign in MARKS), item) };
  }

  function marked(look, key, signs, item) {
    const isChild = look.build === 'child';
    const [hand, shoe] = [isChild ? CHILD_HAND : HAND, isChild ? 18 : 23];
    const over = (part) => {
      const { [part]: own } = look;
      const drawers = signs.map((sign) => MARKS[sign][part]).filter(Boolean);
      return drawers.length === 0 ? own : (brush, pose) => { own?.(brush, pose); drawers.forEach((draw) => draw(brush, hand, shoe)); };
    };
    return { ...look, front: over('front'), face: over('face'), ...(item && { item }), id: ['case', key, ...signs, ...(item ? [item] : [])].join('-') };
  }

  return { personOf, has: (key) => key in OWN || key in CASE_PEOPLE || key === 'captain', marks: MARKS };
})();
