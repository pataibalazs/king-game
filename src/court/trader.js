// Tilda Twopenny, a trader who happens to be passing whenever something is missing, and who knows the cellar better than the king.
// She sells bread or wood when there is too little of it, buys them when the chest is empty, and lends gold when there is
// nothing left to sell. Her prices are honest and high, so whoever saves too long pays more. What she takes and gives stands in
// court/words/trader.js, one row for each kind.
{
  const P = PALETTE;
  const INK = { n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2], r: P.red[3], R: P.red[2], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2], s: P.stone[3], S: P.stone[4], x: P.stone[2], T: P.teal[2], t: P.teal[3], W: '#ffffff', w: P.white[2] };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);

  // A wooden frame on her back, higher than her hat: a roll of cloth, logs, two loaves, a pan, and a lantern on a stick.
  const LOAD = [
    '....mm........', '...mTTTTTTTm..', '..mTtttttttTm.', '..mTttttttTTm.', '...mTTTTTTTm..', '.nNmnNmnNm.m..', '.NmMNmMNmM.m..', '..nNmnNmnNmm..', '..NmMNmMNmMm..',
    '...ooo..oooom.', '..oyyoooyyoom.', '..oooOoooOOom.', '...OOO..OOO.m.', '.sssmnnnnnnnm.', 'sSSSsm.....mm.', 'sSxxsnnnnnnnm.', 'sSxxsm.....mm.', '.sss.nnnnnnnm.',
  ];
  const load = (brush) => {
    draw(brush, -9, -6, LOAD);
    brush(-9, -9, 1, 9, P.wood[2]);
    draw(brush, -11, -3, ['.GGG.', 'GyYyG', 'GYWYG', 'GyYyG', '.GGG.']);
  };
  HATS.traderHat = (brush) => {
    brush(-1, 1, 14, 2, P.leaf[1]);
    brush(2, -3, 8, 4, P.leaf[2]);
    brush(2, -3, 5, 1, P.leaf[3]);
    brush(2, 0, 8, 1, P.gold[3]);
    draw(brush, 8, -5, ['..rr', '.rR.', 'rR..']); // a feather, and the price of it still hangs there
    brush(12, -4, 2, 2, '#ffffff');
  };
  ITEMS.traderScale = rowsItem(12, 4, INK, [
    '....g....', '....y....', '.yyyYyyy.', '.g..y..g.', 'g.g.y.g.g', 'g.g.y.g.g', 'GGG.y.GGG', '.G..y..G.', '....y....', '....g....', '...ggg...',
  ]);
  const TILDA = {
    name: 'Tilda Twopenny', voice: 'agatha', tone: 0.8, mark: 'pouch',
    look: { id: 'trader-tilda', hair: 'red', style: 'braid', top: 'gold', skirt: true, hat: 'traderHat', back: load, item: 'traderScale' },
  };

  // ---- what she says. The numbers in the words grow with the kingdom, see courtScales.sized().
  const OFFERS = {
    bread: {
      isWanted: ({ bread }, { supper }) => bread < supper * 1.3,
      visits: [
        { words: 'Twenty loaves for sixty gold, Majesty. Tomorrow it may be more. I would hate that. For you.', thanks: 'Still warm! The top ones, I mean.', sorry: 'As you like. I shall eat one outside, where people can see it.', answers: { yes: 'Buy bread', no: 'Too dear' } },
        { words: 'Your cook is boiling a wooden spoon. I have twenty loaves, and they cost sixty gold. The spoon he may keep.', thanks: 'Take the spoon out first, dear!', sorry: 'Then let it boil for one more hour. Oak is tough.', answers: { yes: 'Buy bread', no: 'More spoon' } },
        { words: 'Twenty loaves, sixty gold. My cousin asks for more, and he sits on them while he waits.', thanks: 'A good choice. You have not seen my cousin.', sorry: 'He will be here on Thursday. Look at the loaves from below.', answers: { yes: 'Buy bread', no: 'No bread' } },
        { words: 'I count nine mice in your pantry, and they are packing. Twenty loaves for sixty gold, and they stay for sure.', thanks: 'Unpack, children! He has paid!', sorry: 'I could take the mice along. They are good company.', answers: { yes: 'Buy bread', no: 'Farewell' } },
      ],
    },
    wood: {
      isWanted: ({ wood }, { fire }) => wood < fire * 2,
      visits: [
        { words: 'Fifteen logs for forty gold, dry as an old joke. Or you burn the chairs. You sit on the last one, I believe.', thanks: 'You may stand up without fear, Majesty.', sorry: 'It is a pretty chair. It will give a pretty light.', answers: { yes: 'Buy wood', no: 'Too dear' } },
        { words: 'I can see your breath in here, Majesty, and it is shivering. Fifteen logs for forty gold?', thanks: 'Look, now it stretches its legs!', sorry: 'Then breathe less. That helps a little.', answers: { yes: 'Buy wood', no: 'We freeze' } },
        { words: 'Fifteen logs, forty gold. My grandfather carried them down the mountain. He says that they were lighter in the shop.', thanks: 'He will sit down now. For a week.', sorry: 'Then he carries them up again. You tell him, please.', answers: { yes: 'Buy wood', no: 'No wood' } },
      ],
    },
    breadout: {
      isWanted: ({ gold, bread }, { size, supper }) => gold < 50 * size && bread > supper * 2 + 15 * size,
      visits: [
        { words: 'Your chest is empty, but your pantry leans to one side. I take fifteen loaves off it, for fifty gold.', thanks: 'There, now it stands straight again.', sorry: 'Then do not walk under the top shelf.', answers: { yes: 'Sell bread', no: 'Keep bread' } },
        { words: 'I buy fifteen loaves for fifty gold, and I do not ask how old they are. You see, I am a lady.', thanks: 'I tell people that they are from today. It is always today.', sorry: 'Good. The green one looked at me, anyway.', answers: { yes: 'Sell bread', no: 'Keep bread' } },
      ],
    },
    woodout: {
      isWanted: ({ gold, wood }, { size }) => gold < 50 * size && wood > 24 * size,
      visits: [
        { words: 'So much wood, and not one coin! I give fifty gold for fifteen logs. A shipbuilder dreams of them.', thanks: 'He will name the boat after you. It is a small boat.', sorry: 'I tell him to dream of something else. Soup, perhaps.', answers: { yes: 'Sell wood', no: 'Keep wood' } },
        { words: 'I had to climb over your logs to get in, Majesty. Fifty gold for fifteen of them? My knee says thank you.', thanks: 'A door! There was a door here all the time!', sorry: 'Then I climb out again. Hold my hat.', answers: { yes: 'Sell wood', no: 'Keep wood' } },
      ],
    },
    loan: {
      isWanted: ({ gold }, { size }) => gold < 25 * size,
      visits: [
        { words: 'I heard your chest from the road. It rattled like one button. I lend you eighty gold, and in four days I take it back, and half as much again.', thanks: 'Four days, Majesty. I am never late. It is my worst habit.', sorry: 'Clever. My husband said yes, and look where he is. On my back, under the pans.', answers: { yes: 'Borrow', no: 'No loan' } },
        { words: 'Eighty gold today. In four days I want it back, and half as much again. Do not look at me like that. Look at your chest like that.', thanks: 'I have already written it down. In ink. In two books.', sorry: 'Then I wish you a rich uncle.', answers: { yes: 'Borrow', no: 'No loan' } },
      ],
    },
  };
  const ORDER = ['breadout', 'woodout', 'bread', 'wood', 'loan']; // whoever has nothing in the chest sells first
  const visitOf = (kind, turn) => ({ ...TILDA, ...OFFERS[kind].visits[turn % OFFERS[kind].visits.length], id: specialId('trader', `${kind}-${turn % OFFERS[kind].visits.length}`) });

  class Trader {
    constructor() {
      this.example = { turns: listed(wholeFrom(0)) };
      this.turns = {}; // kind -> how often she has come with it
    }

    // What she looks at before she comes in.
    get household() {
      const { size } = court;
      return { size, supper: SUPPER.place * size + SUPPER.person * court.amountOf('people'), fire: (seasonNow() === 'winter' ? FIRE.winter : FIRE.place) * size };
    }

    next(present) {
      if (present.includes(TILDA.name)) return null;
      const amounts = kingdom.stockBar.amounts();
      const { household } = this;
      const canPay = (one) => courtScales.missingFor(courtScales.weigh(visitOf(one, 0))).length === 0; // whoever cannot buy may still borrow
      const kind = ORDER.find((one) => OFFERS[one].isWanted(amounts, household) && canPay(one));
      if (!kind) return null;
      const turn = this.turns[kind] ?? 0;
      this.turns[kind] = turn + 1;
      return visitOf(kind, turn);
    }

    requestOf(name) {
      const [kind, turn] = name.split('-');
      return Object.hasOwn(OFFERS, kind) && /^\d+$/.test(turn) ? visitOf(kind, Number(turn)) : null;
    }

    pack() {
      return { turns: this.turns };
    }

    unpack({ turns }) {
      this.turns = Object.fromEntries(Object.entries(turns).filter(([kind]) => Object.hasOwn(OFFERS, kind)));
    }
  }
  const trader = kingdom.add('trader', new Trader());
  Object.assign(trader, { visits: ORDER.flatMap((kind) => OFFERS[kind].visits.map((_, i) => `${kind}-${i}`)) }); // for the tests
  SPECIALS.trader = { from: 3, every: 2, isUrgent: true, next: (present) => trader.next(present), requestOf: (name) => trader.requestOf(name) };
}
