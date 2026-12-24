// Four who show that an answer does not end with the evening, among the regulars of court/regulars.js.
//   Baron Velvet     offers a fortune for what the king loves, and only for that. Whatever is sold is really gone from the hall
//   Dagny Underfoot  digs for silver under the yard: three times money and no sleep, and then the harvest. And then deeper?
//   Wim Wetfoot      warms his feet for one log. Weeks later he comes back, and he has forgotten nothing
//   Moth             is a thief with a reason. Whoever lets her go twice gets the best guard that a night can have
// What an answer moves, and what they say before their question, stands in court/words/echoes.js.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4], b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4], E: P.purple[1], t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2],
    1: P.grey[1], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ how they look
  // ---- Baron Velvet: round, soft, with a fur collar, and a glass bell for whatever does not want to come along
  HATS.echoBeret = (brush) => {
    draw(brush, -2, -5, ['..........tT....', '.........tVbT...', '........tTbYT...', '...VUUUUUtTT....', '.VUUUUUUUUuT....', 'VUUUUUUUUuuuu...', 'UUUUUUUuuuuuu...', '.EuuuuuuuuuE....']);
    draw(brush, 7, 4, ['.yy.', 'yWcy', 'ycky', '.yy.', '...y', '...y']); // the round glass for one eye, on its chain
  };
  const furAndGold = (brush) => {
    draw(brush, 0, 9, ['.FfFfFfFfFf.', 'FfFFfFFfFFfF', '.fF.fy.FfFf.', '..f..y..f...']);
    [14, 17].forEach((y) => brush(5, y, 2, 1, P.gold[3]));
  };
  // The bell is as high as somebody who sits. What is in it looks out.
  const GLASS = ['.....yy.....', '....gyyg....', '...cWWccb...', '..cW....cb..', '.cW......cb.', '.cW......cb.', '.c........b.', '.cW.......b.', '.c........b.', '.c........b.', '.c........b.', 'nNNNNNNNNNNm', 'mMMMMyyMMMMM'];
  const IN_THE_GLASS = {
    puppy: [4, 7, ['.dd...', 'dDDd..', 'DkDdd.', '.DDDDd']],
    cat: [4, 6, ['f..f..', 'ffff..', 'fkff.f', '.FFff.f', '.fFfff.']],
    hen: [4, 6, ['.rr...', '.WW...', 'oWkW.W', '.WWWWW', '..WWW.']],
    goose: [4, 5, ['.WW...', 'okW...', '..W...', '..WWWW', '..WWWW', '...oo.']],
    ghost: [4, 5, ['.WWW..', 'WWWWW.', 'WkWkW.', 'WWWWW.', 'WWWWW.', 'W.W.W.']],
    dragon: [3, 6, ['l......', 'llL....', 'lkll.l.', '.llllll', '..LLLl.']],
  };
  const glassWith = (thing) => (layer, x, y, side) => {
    held(9, 6, GLASS)(layer, x, y, side);
    const [left, top, rows] = IN_THE_GLASS[thing] ?? [];
    if (rows) held(8 + left, 6 + top - 1, rows)(layer, x, y, side);
  };
  ITEMS.echoGlass = glassWith(null);
  Object.keys(IN_THE_GLASS).forEach((thing) => { ITEMS[`echoGlass-${thing}`] = glassWith(thing); });
  ITEMS.echoCushion = held(9, 12, ['.y........y.', 'yUUVVVVUUUy.', '.UVVVVVVUUU.', '.UUUUUUUUuu.', 'yuUUUUUUuuy.', '.y........y.']);
  const velvet = (more) => ({ build: 'round', hair: 'grey', style: 'curly', top: 'purple', legs: 'black', hat: 'echoBeret', front: furAndGold, ...more });

  // ---- Dagny Underfoot: a candle on the helmet, earth on everything else
  HATS.echoMiner = (brush) => {
    draw(brush, -1, -7, ['......a......', '......aa.....', '.....oYY.....', '......Yy.....', '......WW.....', '....sSWWSs...', '..sSSSssSsss.', '.sSSssssssxx.', '.xxxxxxxxxxxx']);
    draw(brush, 0, 5, ['.e........e.', '.....e......', '.......ee...']); // earth in the face
  };
  const overalls = (brush) => {
    draw(brush, 2, 10, ['D......D', 'D......D', 'DDDDDDDD', 'DdDDDDeD', 'DdyDDyeD', 'DdDDDDeD', 'DDDDDDDD']);
    draw(brush, 0, 16, ['...e...e....', '.....e......']);
  };
  const rope = (brush) => draw(brush, -4, 9, ['..nNn.', '.nm.mn', '.N...N', '.nm.mn', '..nNn.']);
  ITEMS.echoShovel = held(12, -1, ['..nnn...', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '...N....', '.sSSSs..', '.sSssx..', '.sSssx..', '.sSssx..', '..ssx...', '...x....']);
  ITEMS.echoSpoon = held(12, 3, ['..SS..', '.SssS.', '.Sssx.', '.Sssx.', '..sx..', '..s...', '..s...', '..s...', '..s...', '..s...', '..s...', '..s...']);
  ITEMS.echoSilver = held(10, 10, ['....W.....', '..SWWS.S..', '.SWSSWSSs.', 'sSSWSsSWSs', 'nNNNNNNNNm', 'nNmNNmNNmm', '.NNmNNmNm.', '.NNNNNNNm.', '..mmmmmm..']);
  ITEMS.echoBoot = held(12, 11, ['.nNNm...', '.nWNm...', '.nNWm...', '.nWNm...', '.nNWNNm.', '.nNNNNNm', '.NNNNNNm', '.kkkkkkk']);
  const dagny = (more) => ({ hair: 'orange', style: 'braids', top: 'warm', legs: 'brown', hat: 'echoMiner', front: overalls, back: rope, item: 'echoShovel', ...more });

  // ---- Wim Wetfoot: first the river runs out of his shoes, and then he has a ship
  const dripping = (brush) => {
    draw(brush, 0, 9, ['..c......c..', '......c.....', '.c.......c..', '....c.......']);
  };
  HATS.echoWetHair = (brush) => draw(brush, 0, -1, ['...CBBBBC...', '..CBbBBBBC..', '.CBBBBBBBBC.', '.CBCBBCBBCBC', '.CB.CB.CB.C.', '.C..C..C....', '.c.......c..']);
  ITEMS.echoWetShoes = held(11, 12, ['..nn...', '.n..n..', 'DDe.DDe', 'DDDeDDD', 'eeeeeee', '.c...c.', '..c....', '.....c.'], GUEST_CHILD_HAND);
  HATS.echoCaptain = (brush) => draw(brush, -3, -6, ['......KKKKKK......', '....KKjjyjKKKK....', '...KjjjjyjKKKKK...', '..KjjjyjyjyKKKKK..', '.yKjjjjyyyKKKKKKy.', '.yyKKKKKKKKKKKKyy.', '...yyyyyyyyyyyy...']);
  const captainCoat = (brush) => {
    draw(brush, -1, 10, ['.yYy..WW..yYy.', 'BbB..WWWW..BBC', 'BbBy.WWWW.yBBC', 'BbBy..WW..yBBC', 'BbBBrrrrrrBBBC', 'yyyBBByyBBByyy', '.BbBBBBBBBBBC.', '.BbBB....BBBC.', '.BbB......BBC.']);
  };
  ITEMS.echoChest = held(8, 9, ['.nNNNNNNNm.', 'nNYyNNNyYNm', 'yyyyyyyyyyg', 'nNNNyYyNNNm', 'nNNNygyNNNm', 'nNNNNNNNNNm', 'yyyyyyyyyyg', '.mmmmmmmmm.'], GUEST_CHILD_HAND);
  ITEMS.echoGlassLong = held(11, 9, ['......yYy', '...yYYggy', 'nNNyggg..', 'hh.......'], GUEST_CHILD_HAND);
  const wimWet = { build: 'child', hair: 'blue', top: 'stone', legs: 'brown', hat: 'echoWetHair', front: dripping, item: 'echoWetShoes' };
  const wimCaptain = (item) => ({ build: 'child', hair: 'blue', top: 'blue', legs: 'white', hat: 'echoCaptain', front: captainCoat, item });

  // ---- Moth: a cloak with two eyes on it, and a mask that she pushes up when she speaks with a king
  const wings = (brush) => draw(brush, -9, 6, [
    '.......AAA........AAA.........', '....AAAfffA......AfffAAA......', '..AAffffffAA....AAffffffAA....', '.AffffdddffA....AffdddffffA...', 'AfffdYYYdffA....AffdYYYdfffA..', 'AffdYKKKYdfA....AfdYKKKYdffA..', 'AffdYKWKYdfA....AfdYKWKYdffA..',
    'AffdYKKKYdfA....AfdYKKKYdffA..', 'AfffdYYYdffA....AffdYYYdfffA..', '.AfffdddfffA....AfffdddfffA...', '.AdffffffffA....AffffffffdA...', '..AdfAffAffA....AffAffAfdA....', '..AAAffAdffA....AffdAffAAA....', '....AfA.AdfA....AfdA.AfA......', '.....A...AAA....AAA...A.......',
  ]);
  HATS.echoMask = (brush) => {
    draw(brush, 0, -5, ['..4......4..', '...3....3...', '....3..3....', '.....33.....']); // two thin hairs that never lie down
    draw(brush, 0, 1, ['.KKKKKKKKKK.', '.KKWWKKWWKK.', '..KKK..KKK..']);
  };
  ITEMS.echoCandlestick = held(12, 2, ['...a...', '..aYa..', '...W...', '...W...', '..yYy..', '...y...', '.yYyYy.', '...y...', '..gyg..', '...y...', '..ygy..', '.yYyyg.', 'yyyyyyg']);
  ITEMS.echoLoaves = held(10, 10, ['..oo.oo..', '.oaaoaao.', '.oOooOoo.', 'oaaoaaoo.', 'oOooOooO.', '.OOOOOO..']);
  ITEMS.echoPurse = held(12, 10, ['..yy...', '.dDDd..', '..yy...', '.dDDe..', 'dDDDDe.', 'dDyDDe.', 'DDDDDe.', '.eeee..']);
  ITEMS.echoWatchLamp = held(12, 7, ['..xx...', '.x..x..', '.xxxx..', '.aYYa..', '.YWWY..', '.YWWY..', '.aYYa..', '.xxxx..']);
  const moth = (item) => ({ hair: 'black', style: 'long', top: 'grey', legs: 'black', hat: 'echoMask', back: wings, item });

  // ================================================================ what the baron has taken along
  const PIP = 'pip-lives-here'; // the hen can also have come with one of the old stories
  const LOVED = { puppy: {}, cat: {}, hen: {}, goose: {}, ghost: { fact: 'ghost-in-hall' }, dragon: { fact: 'dragon-in-hall' } };
  const HOME_ALONE = { puppy: 9 }; // days: what he does not give back can walk home by itself

  class SoldThings {
    constructor() {
      this.example = { sold: listed(wholeFrom(0)), homeOn: listed(wholeFrom(1)) };
      this.sold = {}; // name -> how often its giver had got a yes by then. With one more yes there is another one
      this.homeOn = {}; // name -> the day when it comes back by itself
    }

    countOf(name, { guestBook, storybook } = kingdom.audience) {
      const count = countKeepsakes(guestBook.planner.history)[name];
      return name === 'hen' && storybook.facts.has(PIP) ? Math.max(1, count) : count;
    }

    // Asked by lasting/lasting.js: is it with the baron? While the page loads the kingdom is not connected yet, so it brings its
    // own audience.
    isAway(name, audience) {
      return Object.hasOwn(this.sold, name) && (LOVED[name].fact || this.countOf(name, audience) <= this.sold[name]);
    }

    // Whether the baron has the animal that this guest had brought.
    hasTaken(guestId) {
      return Object.keys(this.sold).some((name) => KEEPSAKE_GIVERS[name] === guestId && this.isAway(name));
    }

    isHere(name) {
      const { fact } = LOVED[name];
      return fact ? kingdom.storybook.facts.has(fact) : this.countOf(name) > 0 && !this.isAway(name);
    }

    get here() {
      return kingdom.isReady ? Object.keys(LOVED).filter((name) => this.isHere(name)) : [];
    }

    // It is gone at once, and everybody in the hall can see the empty place.
    take(name) {
      const { fact } = LOVED[name];
      const { game, storybook } = kingdom;
      this.sold[name] = fact ? 1 : this.countOf(name);
      if (fact) {
        storybook.facts.delete(fact);
        game.keepsakes?.lose(name);
      } else game.lasting?.lose(name);
    }

    // It has its place again on the next morning.
    giveBack(name) {
      const { fact } = LOVED[name];
      delete this.sold[name];
      delete this.homeOn[name];
      if (fact) kingdom.storybook.facts.add(fact);
    }

    answered({ id }, accepted) {
      const [, step, name] = /^special:regular:velvet-(offer|more|back)-(\w+)$/.exec(id) ?? [];
      if (!step) return;
      if (step !== 'back') {
        if (accepted) this.take(name);
      } else if (accepted) this.giveBack(name);
      else if (HOME_ALONE[name]) this.homeOn[name] = kingdom.day + HOME_ALONE[name];
    }

    night(day) {
      Object.keys(this.homeOn).filter((name) => day + 1 >= this.homeOn[name]).forEach((name) => this.giveBack(name));
    }

    moved(difference) {
      this.homeOn = Object.fromEntries(Object.entries(this.homeOn).map(([name, day]) => [name, Math.max(1, day + difference)]));
    }

    pack() {
      return { sold: this.sold, homeOn: this.homeOn };
    }

    unpack({ sold, homeOn }) {
      const known = (list) => Object.fromEntries(Object.entries(list).filter(([name]) => Object.hasOwn(LOVED, name)));
      Object.assign(this, { sold: known(sold), homeOn: known(homeOn) });
    }
  }
  const soldThings = kingdom.add('sold-things', new SoldThings());

  // ================================================================ who they are, and all that they say
  const all = (visits, more) => Object.fromEntries(Object.entries(visits).map(([id, visit]) => [id, { ...more, ...visit }]));
  const GONE = 30; // days that somebody stays away who was sent away for good

  const velvetPerson = {
    name: 'Baron Velvet', voice: 'stranger', tone: 0.8, rank: 'noble', mark: 'hush', from: 7, early: 2, every: 6,
    isReady: () => soldThings.here.length > 0,
    lookOf(visit) {
      const [step, thing] = visit.split('-');
      if (step === 'back') return [visit, velvet({ item: `echoGlass-${thing}` })];
      return ['offer', 'more'].includes(step) ? ['glass', velvet({ item: 'echoGlass' })] : ['cushion', velvet({ item: 'echoCushion' })];
    },
    visits: {
      ...all({
        'offer-puppy': {
          words: 'Baron Velvet. I collect what other people love. That small dog at your feet: 300 coins. I have a glass case in his size.',
          thanks: 'Come, number 901. Do not wag. It makes marks on the glass.', sorry: 'Of course. He is not loved enough yet. I can wait.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'offer-cat': {
          words: 'Baron Velvet. I collect what other people love. That cat despises me! 260 coins, and she gets a cushion behind glass.',
          thanks: 'Number 902. She has scratched my name off the label.', sorry: 'She smiled just now. Did you see it? She has won.', answers: { yes: 'Sell her', no: 'Never' },
        },
        'offer-hen': {
          words: 'Baron Velvet. A hen, and a whole hall walks around her! I have forty crowns, and nobody walks around them. 220 coins?',
          thanks: 'Number 903. Does she always talk so much?', sorry: 'She has understood every word. Look how proud she is.', answers: { yes: 'Sell her', no: 'Never' },
        },
        'offer-goose': {
          words: 'Baron Velvet. Your goose has bitten me, and he meant it! Nobody has meant anything with me for years. 280 coins for him?',
          thanks: 'Number 904. Ow. Wonderful.', sorry: 'He bites me once more for goodbye. Ow. Thank you.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'offer-ghost': {
          words: 'Baron Velvet. Your grandfather is dead, and still he cooks for you! None of mine ever came back. 500 coins for him?',
          thanks: 'He has walked through the glass, twice. I have asked him to pretend.', sorry: 'He is holding your sleeve. I can see it.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'offer-dragon': {
          words: 'Baron Velvet. A dragon, so small, and he sneezes when you laugh! All of mine are stuffed. 600 coins? I have brought a bucket.',
          thanks: 'Number 905. Please breathe to the other side.', sorry: 'No. He has just put his tail on your foot. I see.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'more-puppy': {
          words: 'Velvet. I have not slept. 480 coins for the small dog. I have never said please before. Please.',
          thanks: 'He looks back. They always look back.', sorry: 'No. I knew it on the stairs. I came up all the same.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'more-cat': {
          words: 'Velvet. I went home, and nobody there despised me. It was so quiet. 420 coins for the cat?',
          thanks: 'She walks in front. It looks as if she had bought me.', sorry: 'She has turned her back to me. For the last time. I shall miss it.', answers: { yes: 'Sell her', no: 'Never' },
        },
        'more-hen': {
          words: 'Velvet. I have bought another hen, a better one. Nobody walks around her. 350 coins for yours?',
          thanks: 'Make room! Make room, everybody! Yes. That is it.', sorry: 'Then I shall walk around you, just once. Thank you.', answers: { yes: 'Sell her', no: 'Never' },
        },
        'more-goose': {
          words: 'Velvet. The bite is nearly gone. I look for it every evening. 440 coins for the goose?',
          thanks: 'He has my hat already. We begin well.', sorry: 'Then only one more bite, please. The other hand.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'more-ghost': {
          words: 'Velvet. I put out a bowl for my own grandfather, three nights long. 800 coins for yours?',
          thanks: 'Mind the step, sir. Oh. You do not need it.', sorry: 'Yes. I would not sell him, either. If I had him.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'more-dragon': {
          words: 'Velvet. I laughed at home, to try it. Nothing sneezed. 950 coins for the dragon?',
          thanks: 'He looks at you. Please laugh once more, so that he knows how it goes.', sorry: 'Then laugh now, please. Only once. I will stand over here.', answers: { yes: 'Sell him', no: 'Never' },
        },
        'back-puppy': {
          words: 'Velvet. He does not eat. He lies at the door and looks at the light under it. Take him back, for 200 coins?',
          thanks: 'He has pulled me all the way here. I am not used to being pulled.', sorry: 'Then I sit down beside him. It is a cold floor.', answers: { yes: 'Home!', no: 'Keep him' },
        },
        'back-cat': {
          words: 'Velvet. She sits with her back to me. I walk around the case, and she turns, too. Take her back, for 170 coins?',
          thanks: 'She has looked at me! At the door! One second!', sorry: 'She has heard it. She does not turn around any more.', answers: { yes: 'Home!', no: 'Keep her' },
        },
        'back-hen': {
          words: 'Velvet. She has laid nine eggs behind the glass. There is no room left for her head. Take her back, for 140 coins?',
          thanks: 'Look, she goes to her place, and everybody walks around her!', sorry: 'Then I must buy a bigger glass. And then a bigger one.', answers: { yes: 'Home!', no: 'Keep her' },
        },
        'back-goose': {
          words: 'Velvet. He shouts at his own face in the glass, day and night, and he is losing. Take him back, for 180 coins?',
          thanks: 'He has saluted the guard. Me he has never saluted.', sorry: 'Then I hang a cloth over it. He will think that it is always night.', answers: { yes: 'Home!', no: 'Keep him' },
        },
        'back-ghost': {
          words: 'Velvet. He cooks for two now, and he sets three places. The third one is yours. Take him back, for 320 coins?',
          thanks: 'He has given me the soup to take along. It is for my grandfather.', sorry: 'Then I sit down at the third place. He will notice it.', answers: { yes: 'Home!', no: 'Keep him' },
        },
        'back-dragon': {
          words: 'Velvet. He has not made one spark since he left. A dragon can go out, the doctor says. Take him back, for 400 coins?',
          thanks: 'He sneezed! On the stairs already! My eyebrows! WONDERFUL!', sorry: 'I will tell him jokes. I only know three.', answers: { yes: 'Home!', no: 'Keep him' },
        },
      }),
      sit: {
        words: 'Velvet. I buy nothing today. May I sit on your step for a while? I know that you give your guests bread. Two loaves?',
        thanks: 'Something warm has sat down on my foot. I shall not move until Friday.', sorry: 'Then I listen at the door for a while. One can hear it breathing in here.', answers: { yes: 'Sit down', no: 'Not today' },
      },
      'sit-2': {
        words: 'Velvet. I have brought my own cushion. At home everything stands behind glass, and nothing breathes. Three loaves, for supper?',
        thanks: 'I have never sat so low. One sees all the faces from below.', sorry: 'Then I eat at home. There are nine hundred of us. Nobody talks.', answers: { yes: 'Stay', no: 'Not today' },
      },
      'sit-3': {
        words: 'Velvet. I took the glass off one thing, only one. It fell over, and now I know how it sounds! May I tell somebody?',
        thanks: 'Cling! Like that! And then it rolled, all by itself!', sorry: 'It can wait. I say it to myself on the way home. Cling.', answers: { yes: 'Tell me', no: 'Not now' },
      },
      gives: {
        words: 'Velvet. I have opened all 900 cases. Most of it flew, or ran. This was too heavy to run. It is for you. It has no number.',
        thanks: 'Put it where somebody can fall over it.', sorry: 'Then it stays with me, and I put a plant on it. A live one.', answers: { yes: 'Thank you', no: 'Keep it' },
      },
    },
    // One offer, a higher one, and then he only sits there for once. Until there is something new that the king loves.
    choose(self, others, nextOf) {
      const last = self.seen.at(-1) ?? '';
      const [step, thing] = last.split('-');
      if (['offer', 'more'].includes(step)) {
        if (Object.hasOwn(soldThings.sold, thing)) return `back-${thing}`;
        if (step === 'offer' && soldThings.isHere(thing)) return `more-${thing}`;
      }
      const isRested = last === '' || step === 'sit' || step === 'gives';
      const dear = soldThings.here.find((name) => !self.seen.includes(`offer-${name}`));
      if (isRested && dear) return `offer-${dear}`;
      return nextOf(self, ['sit', 'sit-2', 'gives', 'sit-3'], ['sit', 'sit-2', 'sit-3']);
    },
  };

  const DEPTH = 3; // so many times she needs money
  const dagnyPerson = {
    name: 'Dagny Underfoot', voice: 'bear', tone: 2.2, mark: 'hammer', from: 6, early: 2,
    every: (self) => (self.seen.at(-1) === 'spoon' && !self.said ? GONE : self.seen.includes('deep') ? 14 : 4),
    lookOf(visit) {
      if (visit.startsWith('vein')) return ['silver', dagny({ item: 'echoSilver' })];
      if (visit === 'spoon') return ['spoon', dagny({ item: 'echoSpoon' })];
      return visit === 'boot' ? ['boot', dagny({ item: 'echoBoot' })] : ['shovel', dagny()];
    },
    visits: {
      ...all({
        'dig-1': {
          words: 'Dagny Underfoot! Under your yard lies SILVER! It is asleep! For 60 coins, three times or so, I wake it up!',
          thanks: 'You will not hear me! You will hear the stones!', sorry: 'It heard that! Now it is pretending to be a stone!', answers: { yes: 'Dig!', no: 'No holes' },
        },
        'dig-2': {
          words: 'Dagny! There is water down here, and I have found a boot! A left one! 90 coins and three logs for a pump!',
          thanks: 'It goes flup! You get used to it! I am told!', sorry: 'Then I hold my breath! I have a lot of it!', answers: { yes: 'Pump!', no: 'Stop it' },
        },
        'dig-3': {
          words: 'Dagny! Now it RINGS when I knock! 140 coins and five logs, the last ones! I have said that before, but not so loudly!',
          thanks: 'Put your cups on the floor tonight! They fall down anyway!', sorry: 'So close! I can smell it! It smells of spoons!', answers: { yes: 'Go on!', no: 'Stop it' },
        },
        spoon: {
          words: 'Dagny! You said no, so I have gone on with a soup spoon! It takes longer! 50 coins, and I get a shovel back?',
          thanks: 'The spoon was a good spoon! It is a ladle now!', sorry: 'Then I put the earth back! In the right order! I remember it!', answers: { yes: 'A shovel', no: 'Fill it in' },
        },
      }, { counts: true }),
      'vein-1': {
        words: 'SILVER! As thick as my arm! If I dig by night, too, it is twice as much! But nobody sleeps! Or only by day?',
        thanks: 'Tell the town to sing! Then it does not hear us!', sorry: 'Good! Then I sleep, too! I have forgotten how it goes!', answers: { yes: 'Day and night', no: 'Only by day' },
      },
      'vein-2': {
        words: 'Dagny! It goes on, around the corner! By day and night again? The neighbours have sent me a pillow. For my hammer!',
        thanks: 'I sit on the pillow! It is a good one!', sorry: 'They have clapped! I heard it through the floor!', answers: { yes: 'Day and night', no: 'Only by day' },
      },
      'vein-3': {
        words: 'Dagny! That is the end of the silver! Shall we hurry through one more night, or do we do it nicely?',
        thanks: 'Hurry it is! Hold the windows!', sorry: 'Nicely, then! I will say goodbye to every piece!', answers: { yes: 'Hurry', no: 'Nicely' },
      },
      deep: {
        words: 'Dagny. Behind the silver something breathes, and it shines yellow. 380 coins, I would say. Two more blows with the pick?',
        thanks: 'One. Listen. And...', sorry: 'Good. I have put the stone back. I said sorry, too.', answers: { yes: 'Two blows', no: 'Leave it' },
      },
      boot: {
        words: 'Dagny! I have found the OTHER boot! After so many years! 20 coins, and they get new laces and a place by the fire?',
        thanks: 'Look how close together they stand!', sorry: 'Then I wear them! One is much older now!', answers: { yes: 'New laces', no: 'Not today' },
      },
      floor: {
        words: 'Dagny! I took a wrong turn, and now I am under your throne! 30 coins for a beam? Or do you want to sit lightly?',
        thanks: 'Done! You can lean back again! Slowly!', sorry: 'Then no heavy thoughts, please! And no cake!', answers: { yes: 'A beam', no: 'Sit lightly' },
      },
    },
    choose(self, others, nextOf) {
      const last = self.seen.at(-1) ?? '';
      if (self.yeses < DEPTH) return last.startsWith('dig') && !self.said && !self.seen.includes('spoon') ? 'spoon' : `dig-${self.yeses + 1}`;
      return nextOf(self, ['vein-1', 'vein-2', 'vein-3', 'deep'], ['boot', 'floor']);
    },
  };

  const WEEKS_AT_SEA = 20; // days
  const wimPerson = {
    name: 'Wim Wetfoot', voice: 'child', tone: -0.6, mark: 'splash', from: 2, early: 2, every: (self) => (self.seen.at(-1) === 'warm' ? WEEKS_AT_SEA : 9),
    lookOf: (visit) => (visit === 'warm' ? ['wet', wimWet] : visit === 'captain' ? ['chest', wimCaptain('echoChest')] : ['captain', wimCaptain('echoGlassLong')]),
    visits: {
      warm: {
        words: 'I am Wim. My shoes are full of river. May I stand by your fire until they are quiet? It costs one log.',
        thanks: 'Ssss. Did you hear? That was the left one.', sorry: 'Then I walk on. They are only loud. They are not cold. Not very.', answers: { yes: 'Come in', no: 'Not here' },
      },
      captain: {
        words: 'Captain Wetfoot. You gave me one log. With dry shoes I ran so fast that I caught a ship. It is mine now. This is for the log.',
        thanks: '150 coins, and the lid squeaks. That is on purpose.', sorry: 'Then I put it by the fire, in the place where I stood.', answers: { yes: 'Thank you', no: 'Keep it' },
      },
      closed: {
        words: 'Captain Wetfoot. I asked you for one log once, and you were busy. Now I have a ship and nine men. Three loaves, and I sit down?',
        thanks: 'Good. Then that is the second log. I only count the second one.', sorry: 'I see. I wanted to know if it was me, or the door.', answers: { yes: 'Sit down', no: 'I am busy' },
      },
      storm: {
        words: 'Captain Wetfoot. A storm is coming, and I have nine men and a goat. One night on your floor, and nine loaves?',
        thanks: 'The goat sleeps standing up. Do not worry if it stands on you.', sorry: 'Then we sail through it. The goat will be angry with you.', answers: { yes: 'Everybody in', no: 'No room' },
      },
      salt: {
        words: 'Captain Wetfoot. I know an island without one tree. Give me ten logs, and I bring you back 80 coins. If I come back.',
        thanks: 'Wave, please. Nobody ever waves at the small ones.', sorry: 'Then they go on sitting on stones. They are used to it.', answers: { yes: 'Ten logs', no: 'No logs' },
      },
    },
    choose(self, others, nextOf) {
      if (self.seen.length === 0) return 'warm';
      if (self.seen.at(-1) === 'warm') return self.said ? 'captain' : 'closed';
      return nextOf(self, ['storm', 'salt'], ['storm', 'salt']);
    },
  };

  const JOB = ['purse', 'bars']; // the visits when she asks for work
  const ON_THE_ROOF = ['uncle', 'mill', 'nothing'];
  const THIEF_BY_DAY = 11; // from then on she comes even when nobody has ever stolen anything here
  const isWatching = ({ seen, said }) => seen.some((visit) => ON_THE_ROOF.includes(visit)) || (JOB.includes(seen.at(-1)) && said);
  const mothPerson = {
    name: 'Moth', voice: 'lilac', tone: -0.8, mark: 'tiptoe', from: 5, early: 2,
    isReady: () => kingdom.day >= THIEF_BY_DAY || Boolean(kingdom.part('night-events')?.last.thief),
    every: (self) => (JOB.includes(self.seen.at(-1)) && !self.said ? GONE : isWatching(self) ? 8 : 4),
    lookOf(visit) {
      const item = { caught: 'echoCandlestick', bread: 'echoLoaves', chair: null, purse: 'echoPurse', bars: 'echoSpoon' }[visit];
      return item === undefined ? ['watch', moth('echoWatchLamp')] : [visit, moth(item)];
    },
    visits: {
      ...all({
        caught: {
          words: 'They have caught me, king. It was only a candlestick, and it was ugly. I am Moth. The door, or the dungeon?',
          thanks: 'You should count your spoons, king. Not today. In general.', sorry: 'All right. Is it the one with the window?',
        },
        bread: {
          words: 'Me again, king. Four loaves, yes. There are four small ones at the mill, too, and I can count. The door, or the dungeon?',
          thanks: 'They say thank you. They do not know whom to say it to.', sorry: 'Then somebody else must carry these to the mill. Now, please. They are still warm.',
        },
        chair: {
          words: 'I climbed in last night, king, and I sat down in your chair. Only once. Then I was asleep. The door, or the dungeon?',
          thanks: 'It is a hard chair, king. I had thought that it was soft.', sorry: 'Good. I have slept already.',
        },
      }, { answers: { yes: 'The door', no: 'The dungeon' }, counts: true }),
      purse: {
        words: 'That is your purse, king. I took it on Monday, and nothing is missing. You have a night, and nobody who knows it. 50 coins?',
        thanks: 'Then I am on the roof. If you hear something, it is not me.', sorry: 'No. I would have said that, too. Count your purse, king.', answers: { yes: 'Guard it', no: 'Stay away' },
      },
      bars: {
        words: 'Your lock down there opens with a spoon, king. I stayed because it was warm. Have you got some work for me? 50 coins?',
        thanks: 'Then I sleep by day now. Like the owls, and your guard.', sorry: 'Then I shall not wait for the soup.', answers: { yes: 'Guard it', no: 'No work' },
      },
      uncle: {
        words: 'Tonight one of the good ones comes over the roofs, king. He taught me everything. He is my uncle. Shall I look away, once?',
        thanks: 'He takes only what he needs. I have told him. He said: you have become expensive.', sorry: 'Yes. I knew that you would say it. That is why I asked you.', answers: { yes: 'Look away', no: 'Do your work' },
      },
      mill: {
        words: 'The four small ones at the mill have no light, king. I can see it from up there, because I see nothing. 20 coins for candles?',
        thanks: 'Tonight I shall see four windows.', sorry: 'Then I tell them what I see. They like the one with the chimneys.', answers: { yes: 'Four candles', no: 'Not today' },
      },
      nothing: {
        words: 'I have counted the chimneys, king. There is one more than last week. It is a good town. Am I allowed to say that?',
        thanks: 'Then I say it once more, up there. Louder.', sorry: 'All right. I have only said it to you.', answers: { yes: 'You are', no: 'Back to work' },
      },
    },
    // Twice let go, then she comes in through the door by herself. Locked up, she asks for work from down there.
    choose(self, others, nextOf) {
      if (isWatching(self)) return nextOf(self, ON_THE_ROOF, ON_THE_ROOF);
      if (self.yeses >= 2) return 'purse';
      return self.noes >= 1 && self.seen.length >= 2 ? 'bars' : nextOf(self, ['caught', 'bread', 'chair'], ['bread', 'chair']);
    },
  };

  Object.assign(COURT_REGULARS, { velvet: velvetPerson, dagny: dagnyPerson, wim: wimPerson, moth: mothPerson });
}
