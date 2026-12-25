// More people who come to the hall after a bad night, for the troubles of nights-more.js. Who they are is told in menders.js.
// Here is only what they look like. What they say and what they cost stands in court/words/menders.js.
{
  const menders = kingdom.part('menders');
  const { ink: INK } = menders;
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows) => rowsItem(left, top, INK, rows);

  // ================================================================ what they bring along
  Object.assign(ITEMS, {
    menderGoat: held(11, 7, ['...nn..nn....', '..nn..nn.....', '..n..nn......', '..WWWWWW.....', '.WWkWWWWv....', 'WWWWWWWWv....', 'IIWWWWWv.....', '..vWWWWWWWWW.', '..nvWWWWWWWWW', '..n.WWWWWWWWv', '..n.WWWWWWWvv', '....vWWWWWWv.', '....WW...WWv.', '....WW...Wv..', '....xx...xx..', '....XX...XX..']),
    menderSoup: held(11, 6, ['....W..W..n', '...W..W..n.', '........n..', '.aaOaaOanS.', 'SaaaaaaaaaS', 'XSssssssssX', 'xSsssssssxx', 'xSsssssssxx', '.sssssssxx.', '..xxxxxxx..']),
    menderCannon: held(11, 8, ['........jJj', '......jjkkJ', '....KJJjkkj', '...KJjjjjj.', '..KJjjjKK..', '.oKjjjK....', '..nNKKnn...', '.nNmNnNnN..', '.NnmmnNmN..', '.nNmNnnNn..', '..nnn..nn..']),
    menderGarland: held(12, 7, ['..WW...pp..', '.WyyW.pyyp.', 'l.WW...pp.l', 'WWl.....lcc', 'yyW.....cyy', 'WWl.....lcc', '.l.......l.', 'ppl.....lWW', 'yyp.....Wyy', 'ppl.WW..lWW', '..lWyyWll..', '....WW.....']),
    menderCape: held(11, 4, ['nnnnnnnnnn.', 'rrRrrrRrrr.', 'rrRrrrRrrr.', 'rrRrrrRrrrr', 'rrqrrrRrrrr', 'rrqrrRRrrrr', '.rqrrRrrrrr', '.rrrrRrrrrr', '.rRrrRrrRrr', '.rRrrrrrRrr', '..RrrrqrRr.', '..rrrRqrrr.', '..RR.RR.RR.']),
    menderSupper: held(11, 6, ['...W...W...', '..W...W....', '...W...W...', '....aaa....', '..aoaaoaa..', '.gaOaOaaog.', 'SSSSSSSSSSS', '.xWWWWWWWx.', '...XXXXX...']),
    menderWindow: held(11, 6, ['nnnnnnnnnnn', 'nccccNccccm', 'nccWcNcccWm', 'ncWccNccWcm', 'nccccNccccm', 'nNNNNNNNNNm', 'nccccNccccm', 'nccWcNccccm', 'ncWccNcWccm', 'nccccNccccm', 'nmmmmmmmmmm']),
    menderMould: held(13, 8, ['..SSSSSS..', '..nnnnnn..', '.c.....lc.', '.cLl.lLlc.', '.lWklWkLl.', '.lLllLlll.', '.zllzzllz.', '.lZkkkZlz.', '.czllzlzc.', '..cccccc..']),
    menderBitten: held(12, 7, ['...YYYY...', '..YyyyyY..', '.YyygyyyY.', 'YyygGgyyy.', 'Yyygggy...', 'Yyyygg....', 'yyyGgy....', '.yyygyyy.G', '..gyyyyg..', '...GGGG...']),
    menderWateringCan: held(11, 7, ['....yyyy....', '...y....y...', 'y..YYYYYyy..', 'yy.YyyyygGy.', '.yyYyyyyg.y.', '..yYyyyyg.y.', '...YyyyygGy.', '...yyyyygg..', '...GGGGGGG..']),
    menderBigLamp: held(12, 0, ['...gg...', '..gyyg..', '.GGGGGG.', '.gYWWYg.', '.gWWWWg.', '.gWWWWg.', '.gYWWYg.', '.GGGGGG.', '...mm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...', '...nm...']),
    menderLemons: held(11, 6, ['......l....', '...yy.Zyy..', '..yYyyyYyy.', '.yyyygyyyyg', '.yYyyyYyygg', 'nyyygyyyygn', 'mnNnNnNnNnm', '.nNnNnNnNm.', '.mNnNnNnNm.', '..mmmmmmm..']),
    menderQuestions: held(12, 2, ['mFFFFFFm', 'AFKKKFFA', '.FKFFKF.', '.FFFFKF.', '.FFKKFF.', '.FFFFFF.', '.FFKFFF.', '.FFFFFF.', '.FKFKKF.', '.FFFFFF.', '.FKKFKF.', '.FFFFFF.', '.FKKKFF.', '.FFFFFF.', '.FKFKKF.', '.FFFFFF.', '.AFFFFFA', '..mFFFFm', '...AAAA.']),
    menderCog: held(12, 6, ['...gyg...', '.y.yyy.g.', '.yyyyyyg.', '..yGGGg..', 'yyyG.Ggyg', 'yyyG.Ggyg', 'gyyGGGggG', '..yyyyg..', '.yyygygg.', '.g.yyg.G.', '...GGG...']),
    menderTea: held(12, 8, ['..W..W...', '...W..W..', '..W..W...', 'FFFFFFF..', 'FpFpFpFff', 'FFpFpFF.f', '.FFFFFff.', '..ffff...', 'SSSSSSSSS', '.xxxxxxx.']),
    menderReceipt: held(12, 4, ['..rr.pp..', '.rrqrpQp.', '..rrlpp..', '...lll...', '....l....', 'FFFFFFFF.', 'FKKKFKFf.', 'FFFFFFFf.', 'FKFKKKFf.', 'FFFFFrrf.', '.fffffRf.']),
  });

  // ================================================================ what they wear
  const moth = (brush, x, y) => draw(brush, x, y, ['FA.AF', 'fFkFf', '.f.f.']);
  Object.assign(HATS, {
    menderDaisies(brush) {
      draw(brush, 0, -3, ['.WW..pp.WW..', 'WyyWpyypyyWl', '.WWllppWWlll', '.lllllllllll']);
    },
    menderBullfighter(brush) { // black, with a knob over each ear
      draw(brush, -1, -2, ['.KK......KK...', 'KjjKKKKKKjjK..', 'KjJjjjjjjjjK..', '.KKKKKKKKKKK..']);
    },
    menderGale(brush, look) { // her scarf has been in the wind for a hundred years
      HATS.scarf(brush, look);
      draw(brush, -13, 7, ['..bb........cb', 'bbccbb...bbccb', 'cBbbccbbbccbbB', '...BBbbccbbBB.', 'bb...BBBBBB...', 'cbbb.bbcb.....', '..BcccbB......']);
    },
    menderDraught(brush) { // hair that stands in the wind of an open window
      draw(brush, -9, -5, ['.....oo..oooo.....', '..ooaaooooaaaoo...', 'ooooooaoooooaaoo..', '...OoooooaoooooooO', 'oooaaooooooooooOO.', '..OOooOoooooooO...', 'ooooO.ooooOOO.....', '...OOoooO.........', '.oooOOO...........']);
    },
    menderMushroom(brush) {
      draw(brush, 0, -6, ['....rrrr....', '..rrWrrrrr..', '.rrrrrrWWrR.', '.rWWrrrrrrR.', '.RRRRRRRRRR.', '...lFFFFl...', '.lLlllLlllz.', 'llllLllllzzz']);
    },
    menderOneTooth(brush) {
      brush(5, 9, 4, 1, OUTLINE);
      brush(6, 9, 2, 3, '#ffffff');
    },
    menderLeafHat(brush) {
      draw(brush, -1, -6, ['.........yY...', '...zzzzz.gyY..', '..zlllllzgyy..', '..zlLlllzyg...', '..zlllllzg....', '..yyyyyyy.....', '.zzzzzzzzzzz..', 'zlllllllllllz.']);
    },
    menderMothCap(brush, look) {
      HATS.cap(brush, look);
      moth(brush, -2, -4);
      moth(brush, 6, -6);
      moth(brush, 10, 1);
    },
    menderSourBun(brush, look) {
      FACES.glasses(brush, look);
      draw(brush, 2, -6, ['....l...', '..yyyyZ.', 'gyYyyyyg', '.gyyyyg.', '...GG...']);
    },
    menderPencil(brush, look) {
      FACES.glasses(brush, look);
      draw(brush, -3, 3, ['p.....', '.yy...', '..yyy.', '....yn', '.....k']);
    },
    menderClockHat(brush) {
      draw(brush, 1, -9, ['...gyyg...', '..gFFFFg..', '.gFFkFFFg.', '.yFFkFFFy.', '.yFFkkkFy.', '.gFFFFFFg.', '..gFFFFg..', '...gyyg...', 'mnnnnnnnnm', 'mmmmmmmmmm']);
    },
    menderFineHat(brush) { // sits perfectly straight
      draw(brush, -3, -6, ['..........VV......', '.....UUUUVVV......', '....UUUUUVV.......', '....uUUUUUU.......', '....WWWWWWW.......', '.UUUUUUUUUUUUUUU..', '..uuuuuuuuuuuuu...']);
    },
    menderMaskUp(brush, look) { // he has only pushed it up
      HATS.tall(brush, look);
      draw(brush, 0, 2, ['KKKKKKKKKKK', 'KKKWkKWkKK.']);
    },
  });

  // ================================================================ what is seen in front of them or behind them
  const moustache = (letter) => (brush) => draw(brush, 3, 6, ['m......m', 'mm.mm.mm', '.mmmmmm.'].map((row) => row.replaceAll('m', letter)));
  const soot = (brush) => draw(brush, 1, 4, ['..j....j..', '.jj.......', '.......jj.', '..j.......', '.......j..', '..........', '..jj......', '........j.', '..........', '...j...jj.']);
  const goldBraid = (brush) => { [3, 8].forEach((x) => draw(brush, x, 10, ['y', 'Y', 'y', 'Y', 'y', 'Y', 'y'])); brush(0, 11, 2, 1, INK.y); brush(10, 11, 2, 1, INK.y); };
  const leafInSleeve = (brush) => { draw(brush, -3, 14, ['.oa.', 'oaOa', '.oOo', '..Oo']); draw(brush, 2, 17, ['.y', 'yY']); };
  const moss = (brush) => { [[1, 11], [8, 12], [3, 16], [7, 18], [10, 14]].forEach(([x, y]) => brush(x, y, 2, 1, INK.l)); brush(5, 14, 1, 1, INK.r); };
  const watchOnBelly = (brush) => draw(brush, 3, 12, ['.gyyg.', 'gFFkFg', 'yFFkFy', 'yFkFFy', 'gFFFFg', '.gyyg.']);
  const neatBow = (brush) => draw(brush, 3, 10, ['VV.VV', 'VuVuV', 'VV.VV']);
  const robberVest = (brush) => { [11, 13, 15].forEach((y) => brush(2, y, 8, 1, INK.W)); draw(brush, 3, 10, ['rr.rr', '.rrr.', 'rr.rr']); };

  // ================================================================ who they are: trouble -> the ones who come after it
  const MORE = {
    troll: [{
      id: 'troll-goat', name: 'Greta Gruff', voice: 'hazel', tone: -2, mark: 'goat-ask', answers: { yes: 'Good goat', no: 'No goat' },
      look: { build: 'round', hair: 'grey', style: 'braids', top: 'leaf', skirt: true, hat: 'scarf', scarf: 'red', item: 'menderGoat' },
    }],
    chimneys: [{
      id: 'chimneys-soup', name: 'Cosima Ladle', voice: 'agatha', tone: 1.4, answers: { yes: 'Pea soup', no: 'No soup' },
      look: { build: 'round', skin: 'brown', hair: 'black', style: 'bun', top: 'orange', skirt: true, hat: 'bandana', capColor: 'leaf', apron: true, item: 'menderSoup' },
    }, {
      id: 'chimneys-cannon', name: 'Baldwin Boom', voice: 'giant', tone: 1, mark: 'bang', answers: { yes: 'Boom!', no: 'No cannons' },
      look: { hair: 'orange', style: 'spiky', top: 'stone', legs: 'black', hat: 'goggles', front: soot, item: 'menderCannon' },
    }],
    bull: [{
      id: 'bull-daisy', name: 'Rosa Meadow', voice: 'lilac', tone: 1, answers: { yes: 'Flowers', no: 'No flowers' },
      look: { hair: 'red', style: 'long', top: 'pink', skirt: true, hat: 'menderDaisies', item: 'menderGarland' },
    }, {
      id: 'bull-cape', name: 'Don Ramiro', voice: 'hugo', tone: 1.4, mark: 'fanfare', answers: { yes: 'Dance!', no: 'No red cape' },
      look: { skin: 'tan', hair: 'black', top: 'red', legs: 'white', hat: 'menderBullfighter', face: moustache('K'), front: goldBraid, item: 'menderCape' },
    }],
    ghostship: [{
      id: 'ghostship-wife', name: 'Philomena Gale', voice: 'mira', tone: -4, mark: 'whoosh', answers: { yes: 'Call him', no: 'Let him sail' },
      look: { build: 'old', hair: 'grey', style: 'bun', top: 'teal', skirt: true, hat: 'menderGale', scarf: 'blue', item: 'menderSupper' },
    }],
    mould: [{
      id: 'mould-wind', name: 'Winnie Draught', voice: 'poppy', tone: 0.6, mark: 'whoosh', answers: { yes: 'Fresh air', no: 'No windows' },
      look: { hair: 'orange', top: 'blue', legs: 'white', hat: 'menderDraught', item: 'menderWindow' },
    }, {
      id: 'mould-friend', name: 'Professor Mossbeard', voice: 'quill', tone: -2.6, mark: 'bubble', answers: { yes: 'Feed it', no: 'It is mould' },
      look: { build: 'old', hair: 'green', top: 'brown', legs: 'brown', hat: 'menderMushroom', beard: 'leaf', front: moss, item: 'menderMould' },
    }],
    leaves: [{
      id: 'leaves-bite', name: 'Ezra Bitewell', voice: 'gus', tone: 1.4, mark: 'crunch', answers: { yes: 'Bite them', no: 'No biting' },
      look: { build: 'old', hair: 'white', style: 'bald', top: 'purple', legs: 'stone', hat: 'menderOneTooth', item: 'menderBitten' },
    }, {
      id: 'leaves-gardener', name: 'Silvan Goldleaf', voice: 'basil', tone: -0.6, mark: 'shimmer', isLie: true, answers: { yes: 'Teach them', no: 'Your sleeve!' },
      look: { hair: 'gold', style: 'curly', top: 'green', legs: 'gold', hat: 'menderLeafHat', face: moustache('g'), front: leafInSleeve, item: 'menderWateringCan' },
    }],
    moths: [{
      id: 'moths-lamp', name: 'Ludo Wick', voice: 'ben', tone: -1.4, mark: 'flame', answers: { yes: 'Light it', no: 'No lamp' },
      look: { skin: 'dark', hair: 'black', top: 'warm', legs: 'brown', hat: 'menderMothCap', capColor: 'brown', item: 'menderBigLamp' },
    }],
    lovewell: [{
      id: 'lovewell-lemon', name: 'Gesa Sour', voice: 'agatha', tone: 3, mark: 'grumble', answers: { yes: 'Lemons', no: 'I like love' },
      look: { hair: 'black', style: 'bun', top: 'gold', skirt: true, hat: 'menderSourBun', item: 'menderLemons' },
    }],
    nightmarket: [{
      id: 'nightmarket-list', name: 'Agnes Morrow', voice: 'sybil', tone: -0.6, mark: 'scroll', answers: { yes: 'Ask them', no: 'No questions' },
      look: { build: 'old', hair: 'brown', style: 'bun', top: 'stone', skirt: true, hat: 'menderPencil', item: 'menderQuestions' },
    }],
    thirteen: [{
      id: 'thirteen-tock', name: 'Tessa Tock', voice: 'robin', tone: 1.2, mark: 'gears', answers: { yes: 'Mend it', no: 'Leave it' },
      look: { skin: 'brown', hair: 'black', style: 'ponytail', top: 'warm', legs: 'green', hat: 'menderClockHat', front: watchOnBelly, item: 'menderCog' },
    }],
    polite: [{
      id: 'polite-manners', name: 'Philippa Please', voice: 'soraya', tone: 0.8, mark: 'plates', answers: { yes: 'Yes, please', no: 'No, thank you' },
      look: { hair: 'white', style: 'topBun', top: 'purple', skirt: true, hat: 'menderFineHat', front: neatBow, item: 'menderTea' },
    }, {
      id: 'polite-sixth', name: 'Sir Percival Pardon', voice: 'stranger', tone: 2.6, mark: 'tiptoe', isLie: true, answers: { yes: 'Ask them', no: 'Your mask!' },
      look: { hair: 'brown', top: 'black', legs: 'black', hat: 'menderMaskUp', capColor: 'black', front: robberVest, item: 'menderReceipt' },
    }],
  };
  // The words stand only once, in court/words/menders.js.
  Object.entries(MORE).forEach(([trouble, list]) => menders.join(trouble, list.map((person) => {
    const { words, thanks, sorry } = courtScales.rows.get(specialId('mender', person.id));
    return { ...person, words, thanks, sorry };
  })));
}
