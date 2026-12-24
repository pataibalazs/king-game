'use strict';
// The royal trophy room: a round tower gallery of everything the guests have brought and the kingdom has found.
// Shelves on two floors, glass display cases, a rolling brass ladder, a big dusty mirror where the king makes faces,
// floating dust in the sunlight, a feather duster (did('dust')), and tour visitors (+1 gold each morning per 6 trophies).
const TROPHY_GIFTS = {};
{
  const { wood, plaster, gold, green, red, blue, purple, white, black, stone, grass, leaf, orange, rose, teal, brown, warm, pink, skin } = PALETTE;
  const DYNASTY_KEY = 'king-game-dynasty';

  // ---- Clarence Plume's feather duster item and builder registration (day 10)
  const DUSTER_COLORS = {
    t: wood[3], T: wood[4], u: wood[2], g: gold[3], G: gold[4],
    p: plaster[4], P: plaster[3], w: white[4], r: rose[3], R: rose[4],
  };
  ITEMS.duster = (layer, x, y, side) => {
    layer.line(x, y + 3, x + 6 * side, y - 8, wood[3]);
    layer.dot(x + side, y + 3, gold[3]);
    const rows = [
      '...w.R...', '..wWRRr..', '.wWWpPRr.', 'wWppPPRrr', '.ppPPgPr.', '..pPggP..', '...gg....',
    ];
    const left = side > 0 ? x + 2 : x - 2 - rows[0].length + 1;
    layer.map(rows, DUSTER_COLORS, left, y - 14, side < 0);
  };

  const curator = {
    name: 'Clarence Plume', voice: 'ambrose', tone: -5.5,
    look: { hair: 'white', top: 'purple', legs: 'brown', apron: true, hat: 'beret', capColor: 'purple', face: 'glasses', beard: 'white', item: 'duster' },
  };
  addBuilder({
    place: 'trophies', fact: 'trophies-open', day: 10, person: curator,
    words: 'Your Majesty, the tower shelves are full of dust! May I open a trophy room up there?',
    wordsAgain: 'Your Majesty, the dust has grown a beard! May I clean the tower for a trophy room?',
    thanks: 'Fetch the velvet cushions! Not a speck shall survive.',
    sorry: 'I shall polish the keyhole from outside, then.',
    news: 'The tower room was dusted from floor to rafters.',
    change: { gold: -10, wood: -4 },
  });

  // ---- inks for the 24 guest gift trophies and harbour catches (at most 20 x 18 squares inside a 22 x 20 canvas)
  const inks = {
    k: OUTLINE, s: stone[2], S: stone[4], d: stone[1], D: stone[3],
    w: white[2], W: white[4], p: plaster[3], P: plaster[4], q: plaster[2],
    t: wood[2], T: wood[3], U: wood[4], u: wood[1], b: brown[2], B: brown[3],
    r: red[1], R: red[3], c: red[2], o: orange[2], O: orange[3], f: orange[4],
    g: gold[2], G: gold[3], y: gold[4], e: gold[1],
    v: purple[2], V: purple[3], l: purple[4],
    a: teal[2], A: teal[3], z: teal[4],
    n: blue[2], N: blue[3], m: blue[4],
    h: green[2], H: green[3], j: green[4],
    i: leaf[2], I: leaf[3], L: leaf[4],
    x: rose[3], X: rose[4], K: pink[3], E: black[1], M: black[2],
    C: skin[3], Q: skin[2],
  };

  function defineGift(id, title, line, hint, joke, rows, opts = {}) {
    const width = Math.max(...rows.map((r) => r.length));
    const left = Math.floor((20 - width) / 2);
    const top = Math.max(1, 17 - rows.length);
    TROPHY_GIFTS[id] = {
      id, title, line, hint, joke,
      cushion: opts.cushion ?? 'red',
      draw: (part) => part.map(rows, inks, left, top),
    };
  }

  defineGift('portrait', "Paloma's Masterpiece", 'It cost a fortune and still refuses to look at you.', 'A painter with a very large price tag carries this.', 'portrait', [
    'yyyyyyyyyyyy', 'yGggggggggGy', 'yGnnnnnnnnGy', 'yGnnCCCCCnGy', 'yGnnCkCkCnGy', 'yGnnCCCCCnGy',
    'yGnRRRRRRnGy', 'yGnRrrrrRnGy', 'yGnRrrrrRnGy', 'yGggggggggGy', 'yeeeeeeeeeey',
  ], { cushion: 'purple' });

  defineGift('helmet', 'The Dented Helmet', 'Tested with a hammer. Still has a tickle inside.', 'A stuck knight or a proud blacksmith knows this helmet.', 'helmet', [
    '....RRR.....', '...RRRRr....', '....rRr.....', '..sSSSSSSs..', '.sSWWSSSSSs.', 'sSWSSSDDDSSs',
    'sSSSkkkkSSSs', 'sSSSk..kSSSs', 'sSSSkkkkSSSs', '.dSSSSSSSSd.', '..dddddddd..',
  ], { cushion: 'blue' });

  defineGift('mug', 'Great Foam Mug', 'Still has a faint smell of pretzels and tuba.', 'Someone who loves a foam feast brings a giant mug.', 'mug', [
    '..WWWWW.....', '.WWWWWWW....', 'WWwwwwwWW...', '.yTTTTTTy...', '.TUUUUuTTgg.', '.TUUUUuTT.g.',
    '.gggggggggg.', '.TUUUUuTT.g.', '.TUUUUuTTgg.', '.tuuuuuut...', '..uuuuuu....',
  ], { cushion: 'gold' });

  defineGift('cheese', 'Almost-Walking Cheese', 'Three months old. Keep the latch shut at night.', 'A cheesemaker sells wheels that nearly walk away.', 'cheese', [
    '.....yyyyy..', '...yyyyyyyy.', '..yyGyyGyyyy', '.yyyyyyGyyyG', 'yyyyGGyyyyGG', 'GGGGGGGGGGGG',
    'GGgGGGGGgGGG', 'GGGGgGGGGGGG', 'GGGgGGGGGGgG', 'gggggggggggg',
  ], { cushion: 'red' });

  defineGift('key', 'Key to Somewhere', 'Fits exactly one lock. Nobody remembers which.', 'Look down a deep well or trade with a shiny crow.', 'key', [
    '..yyyG........', '.yG..Gg.......', 'yG....g.......', 'yG....GyyyyyyG', 'GG....gggggggg',
    '.Gggggg..gg.gg', '..gggg...gg.g.',
  ], { cushion: 'purple' });

  defineGift('nest', 'Royal Pigeon Nest', 'Three twigs, a button, and a bird with opinions.', 'Roofs, crows, and a pecking hen leave nests behind.', 'nest', [
    '....WW..W...', '...WPPWWPW..', '....PP..P...', '.tTttTttTtt.', 'tTttTttTttTt', 'utTuutTuutTu',
    '.uuttuuttuu.', '..uuuuuuuu..',
  ], { cushion: 'green' });

  defineGift('beehive', 'Jar of Moat Honey', 'Golden, sticky, and guarded by one proud bee.', 'A beekeeper by the moat makes too much honey.', 'beehive', [
    '....yyyy....', '..yyGGGGyy..', '.yGGGGGGGGy.', '.eeeeeeeeee.', 'yGGGGGGGGGGy', 'yGGyGGGGGGGy',
    'eeeeeeeeeeee', 'yGGGGGGGGGGy', '.yGGGkkGGGy.', '..eeeeeeee..',
  ], { cushion: 'gold' });

  defineGift('fish', 'Gerald the Second', 'Mounted on velvet. Likes to be admired on ice.', 'A fishwife brings Gerald straight from the pier.', 'fish', [
    '......nn....', '..n.nnNNnn..', '.nNnNmmNNNn.', 'nNNNmmNkNNNn', '.nNNNNNNNNn.', '..n.WWWWww..',
    '.....nnnn...', 'TTTTTTTTTTTT', 'tuuuuuuuuuut',
  ], { cushion: 'blue' });

  defineGift('pumpkin', "Odo's Prize Pumpkin", 'Has a little front door. Someone knocks back.', 'A grower who cannot put down his pumpkin brings this.', 'pumpkin', [
    '.....II.....', '....iiI.....', '..ooOOOOoo..', '.oOOfOOfOOo.', 'oOOfOtuOfOOo', 'oOOfOtUOfOOo',
    'oOOfOtUOfOOo', 'oOOoOtuOoOOo', '.ooOOOOOOoo.', '..oooooooo..',
  ], { cushion: 'green' });

  defineGift('bell', 'The Very Loud Bell', 'Even Sir Honk bit it once. It still rings.', 'A goose, a bell-ringer, or a shouting elder knows this.', 'bell', [
    '....ggg.....', '....g.g.....', '...yGGgg....', '..yGGGGgg...', '..yGGGGgg...', '.yGGGGGGgg..',
    '.yGGGGGGgg..', 'yGGGGGGGGgg.', 'gggggggggggg', '....gGg.....',
  ], { cushion: 'red' });

  defineGift('stump', 'Singing Moss Stump', 'Hums a small tune whenever rain is near.', 'Forest folk who talk to stumps and snails leave this.', 'stump', [
    '...LLII.....', '..LIIIIi....', '..TppppT....', '.TTpTTpTT...', '.TtuTTutT...', '.TtuTTutT.I.',
    'TTtuTTutTII.', 'ttuuttuutt..',
  ], { cushion: 'green' });

  defineGift('map', 'Beard Map', 'Shows the shortest route to a very old left ear.', 'Search a very long beard or follow a wandering monk.', 'map', [
    'TT..........', 'TppppppppppT', 'TpPpppppPpPT', 'TppRpppppPpT', 'TpppRppRRppT', 'TppppRRppRpT',
    'TpppppppRppT', 'TpqppppqqpqT', 'TTqqqqqqqqTT',
  ], { cushion: 'purple' });

  defineGift('chest', 'Dug-Up Treasure Chest', 'Full of clinks, dust, and one honest coin.', 'A digging dog, mole, dwarf, or gossip finds a chest.', 'chest', [
    '..yyyyyyyy..', '.yTTTTTTTTy.', 'yTttttttttTy', 'yyyyyyyyyyyy', 'yTttGkkGttTy', 'yTttGyyGttTy',
    'yTtttGGtttTy', 'yuuuuuuuuuuy', '.eeeeeeeeee.',
  ], { cushion: 'red' });

  defineGift('flower', 'Pressed Royal Rose', 'The prickliest bloom from the castle wall.', 'A flower festival, a wedding, or a tree spirit gives this.', 'flower', [
    '....RRxR....', '...RxxRRR...', '...RRRRrR...', '....rRRr....', '.....II.....', '..II.II.II..',
    '...IIIIII...', '.....II.....', '...uuuuuu...', '....uuuu....',
  ], { cushion: 'purple' });

  defineGift('house', 'Tiny Model House', 'Wobbly roof, warm chimney, happy miniature mice.', 'A carpenter or newlyweds leave a model house.', 'house', [
    '.....rr.....', '....rRRr....', '...rRRRRr...', '..rRRRRRRr..', '.rRRRRRRRRr.', '..pppppppp..',
    '..pNNpTTpp..', '..pNNpTupp..', '..ppppTTpp..', '..uuuuuuuu..',
  ], { cushion: 'blue' });

  defineGift('lantern', 'Night Watch Lantern', 'So bright that even the walls stop moving.', 'The night watch or a stargazer brings a lantern.', 'lantern', [
    '....ddd.....', '...d...d....', '..ddddddd...', '..dyyyyyd...', '..dyWWyyd...', '..dyWWyyd...',
    '..dyGGyyd...', '..ddddddd...', '...ddddd....',
  ], { cushion: 'blue' });

  defineGift('pot', 'Midnight Coffee Pot', 'One sniff and nobody sleeps until Tuesday.', 'An ambassador pours a drink so black nobody sleeps.', 'pot', [
    '.....y......', '....yGg.....', '...yGGGg....', '..yGyyGGgg..', '.yGGGGGGg.g.', 'yyGGGGGGg.g.',
    '.yGGGGGGgg..', '..yGGGGg....', '...gggg.....', '..yGGGGg....',
  ], { cushion: 'purple' });

  defineGift('boot', 'The 212th Found Sock', 'Fetched by falcon. Still looking for its twin.', 'A falconer collects hundreds of missing socks.', 'boot', [
    '...RRRRR....', '...RxxxR....', '...nnnnn....', '...nNNnn....', '...nNNnn....', '...nNNnn....',
    '..nnNNNNn...', '.nnNNNNNNn..', '.nnnnnnnnn..',
  ], { cushion: 'gold' });

  defineGift('cat', "Marmalade's Cushion", 'Warm, furry, and strictly reserved for naps.', 'A kitchen cat who likes fish claims a royal cushion.', 'cat', [
    '...o...o....', '...oo.oo....', '..ooooooo...', '..oEoooEo...', '..ooKooKo...', '.ooOOOOOoo..',
    'gRRRRRRRRRg.', 'RrrrrrrrrrR.', '.rrrrrrrrr..',
  ], { cushion: 'red' });

  defineGift('hourglass', "Slow Solomon's Glass", 'The sand falls only on Thursdays.', 'A midnight owl or a very slow tortoise brings time.', 'hourglass', [
    '.TTTTTTTTT..', '..gGGGGgg...', '..gWyyyWg...', '...gWyyg....', '....gGg.....', '...gWyyg....',
    '..gWyyyWg...', '..gyyyyyg...', '.TTTTTTTTT..',
  ], { cushion: 'purple' });

  defineGift('wheat', 'Golden Wheat Sheaf', 'Mice sold separately. Mostly.', 'A cheerful farmer brings sacks from the harvest.', 'wheat', [
    '..y..y..y...', '.yG.yG.yG...', '.Gy.Gy.Gy...', '..yG.yG.y...', '..Gy.Gy.G...', '...RRRRR....',
    '...gGGGg....', '..gG.gG.g...', '..g..g..g...',
  ], { cushion: 'green' });

  defineGift('loaf', 'Royal Face Bun', 'Everybody tries to eat the nose first.', 'A baker bakes buns shaped like the king.', 'loaf', [
    '....y.y.y...', '...yyyyyyy..', '..ooOOOOoo..', '.oOOfOOfOOo.', 'oOOkOOOkOOOo', 'oOOOoOOkOOOo',
    'oOOOooooOOOo', '.oOOOOOOOOo.', '..oooooooo..',
  ], { cushion: 'red' });

  defineGift('lute', 'Forty-Two-Verse Lute', 'Plays itself if you leave the window open.', 'A bard with forty-two verses leaves his lute.', 'lute', [
    '........TT..', '.......TT...', '......TT....', '....tTT.....', '...TTUUU....', '..TTUkkUT...',
    '.TTUkkkkUT..', '.TTUUUUUUT..', '..TTTTTTT...', '...ttttt....',
  ], { cushion: 'gold' });

  defineGift('shell', "Gordon's Holiday Shell", 'Spits a tiny drop of rainwater if you listen closely.', 'A roof gargoyle back from the sea brings a shell.', 'shell', [
    '....xxxx....', '..xxXXXXxx..', '.xXXWWWWXXx.', 'xXXWxxxxWXXx', 'xXWxxXXxxWXx', 'xXWxXxxXxWXx',
    '.xXXxxxxXXx.', '..xxxxxxxx..',
  ], { cushion: 'blue' });

  // Harbour catches (tracked via chronicle.deeds & fleet)
  const HARBOUR_TROPHIES = {
    'harbour-cod': {
      title: 'Trophy Cod', line: 'Caught off the royal quay. Still smells of glory.',
      hint: 'Catch a huge cod off the harbour quay.', joke: 'fish', cushion: 'blue',
      isFound: () => (chronicle.deeds.cod ?? 0) >= 1,
      draw: (part) => part.map([
        '......aA....', '..a..aAAaa..', '.aAaaAzzAAa.', 'aAAAAzAkAAAa', '.aAAAAAAAAa.', '..a..WWWWww.',
        '.....aaaa...', 'TTTTTTTTTTTT', 'tuuuuuuuuuut',
      ], inks, 4, 7),
    },
    'harbour-boot': {
      title: 'Harbour Finest Boot', line: 'Pulled up slowly. A tiny crab left a thank-you note.',
      hint: 'Pull an old boot from the sea with slow hands.', joke: 'boot', cushion: 'gold',
      isFound: () => (chronicle.deeds.boot ?? 0) >= 1,
      draw: (part) => part.map([
        '....RRR.....', '...R.R.R....', '..ttTTTt....', '..tTttt.....', '..tTttt.....', '..tTtttttt..',
        '.ttTTTTTTtt.', '.uuuuuuuuuu.',
      ], inks, 4, 8),
    },
    'harbour-fleet': {
      title: 'Golden Ship Bell', line: 'Rung when three royal ships sail out together.',
      hint: 'Build a fleet of three ships in the harbour.', joke: 'bell', cushion: 'blue',
      isFound: () => (kingdom.fleet?.ships.length ?? 0) >= 3,
      draw: (part) => part.map([
        '...yyyyy....', '....g.g.....', '...yGGgg....', '..yGnnGgg...', '..yGnnGgg...', '.yGGGGGGgg..',
        'yGGGGGGGGgg.', 'eeeeeeeeeeee', '....gGg.....',
      ], inks, 4, 7),
    },
  };

  // ---- dynasty storage helper (shared with life/reign.js for past kings' portraits & heirlooms)
  function readDynasty() {
    try {
      const data = JSON.parse(localStorage.getItem(DYNASTY_KEY));
      if (data && typeof data === 'object') {
        return {
          kings: Array.isArray(data.kings) ? data.kings.slice(-8) : [],
          pendingHeirloom: data.pendingHeirloom ?? null,
        };
      }
    } catch {}
    return { kings: [], pendingHeirloom: null };
  }

  function writeDynasty(data) {
    if (kingdomSave.isOff) return;
    try { localStorage.setItem(DYNASTY_KEY, JSON.stringify(data)); } catch {}
  }

  // ---- persistent kingdom part: accepted guest gifts, dusting progress, morning tour entry gold
  const isGiftEntry = (v) => fits(v, { by: '', day: wholeFrom(0) });
  class Trophies {
    constructor() {
      this.example = {
        gifts: listed(isGiftEntry),
        heirlooms: [''],
        dusted: [''],
        dustDay: wholeFrom(0),
        paidDay: wholeFrom(0),
        seenCount: wholeFrom(0),
      };
      this.gifts = {};
      this.heirlooms = [];
      this.dusted = [];
      this.dustDay = 0;
      this.paidDay = 0;
      this.seenCount = 0;
    }

    start() {
      this.scanHistory();
      this.claimHeirloom();
      if (this.dustDay !== kingdom.day) {
        this.dustDay = kingdom.day;
        this.dusted = [];
      }
    }

    // Recover gifts from saves made before this part existed (or from guestBook visitsDone).
    scanHistory() {
      const { guestBook } = kingdom.audience;
      guestBook.planner.history.forEach((past, id) => {
        if (!past.visitsDone) return;
        const guest = guestBook.guests.get(id);
        if (!guest) return;
        const day = chronicle.people[id]?.first ?? 1;
        if (guest.kind === 'gamble') {
          if (guest.visits[0]?.gift) this.addGift(guest.visits[0].gift, guest.name, day);
          if (past.visitsDone >= 2 && guest.visits[past.ending]?.gift) this.addGift(guest.visits[past.ending].gift, guest.name, day);
        } else {
          const upto = Math.min(past.visitsDone, guest.visits.length);
          for (let i = 0; i < upto; i += 1) {
            if (guest.visits[i]?.gift) this.addGift(guest.visits[i].gift, guest.name, day);
          }
        }
        if (id === 'gordon-drizzle' && past.visitsDone >= 2) this.addGift('shell', guest.name, day);
      });
    }

    claimHeirloom() {
      if (kingdom.day > 2) return;
      const dynasty = readDynasty();
      const heirloom = dynasty.pendingHeirloom;
      if (!heirloom) return;
      if (heirloom.kind === 'trophy' && heirloom.id && Object.hasOwn(TROPHY_GIFTS, heirloom.id)) {
        this.addGift(heirloom.id, heirloom.from || 'The Previous King', 1);
        if (!this.heirlooms.includes(heirloom.id)) this.heirlooms.push(heirloom.id);
        kingdom.learn('trophies-open');
        kingdom.places?.announce(`Heirloom kept: ${TROPHY_GIFTS[heirloom.id].title}!`, { isKept: true });
      } else if (heirloom.kind === 'keepsake' && heirloom.id) {
        kingdom.learn(heirloom.id);
        kingdom.places?.announce(`Heirloom kept from the last reign!`, { isKept: true });
      }
      dynasty.pendingHeirloom = null;
      writeDynasty(dynasty);
    }

    addGift(giftId, by, day) {
      if (!Object.hasOwn(TROPHY_GIFTS, giftId)) return;
      if (!this.gifts[giftId]) this.gifts[giftId] = { by, day };
    }

    answered(request, accepted) {
      if (!accepted) return;
      if (request.gift) this.addGift(request.gift, request.name, kingdom.day);
      if (request.id === 'gordon-drizzle') {
        const past = kingdom.audience.guestBook.planner.history.get('gordon-drizzle');
        if (past && past.visitsDone >= 2) this.addGift('shell', request.name, kingdom.day);
      }
    }

    morning(day) {
      if (this.dustDay !== day) {
        this.dustDay = day;
        this.dusted = [];
      }
      if (!kingdom.has('trophies-open') || this.paidDay === day) return;
      const count = this.collectedCount();
      const entryGold = Math.floor(count / 6);
      if (entryGold <= 0) return;
      this.paidDay = day;
      kingdom.give({ gold: entryGold }, MORNING_WINDOW);
      const news = entryGold === 1
        ? 'Visitors toured the trophy room and paid 1 gold at the door.'
        : `Tour groups filled the trophy room and paid ${entryGold} gold!`;
      if (day % 3 === 0 || count === 6) kingdom.storybook.news.push(news);
    }

    // Collect every trophy slot from all available sources (using typeof checks for other parts).
    catalogue() {
      const items = [];
      for (const [id, info] of Object.entries(TROPHY_GIFTS)) {
        const meta = this.gifts[id];
        items.push({
          key: `gift:${id}`,
          bay: 'gifts',
          title: info.title,
          line: info.line,
          hint: info.hint,
          joke: info.joke,
          cushion: info.cushion,
          draw: info.draw,
          found: Boolean(meta),
          origin: meta ? `Brought by ${meta.by} on day ${meta.day}` : info.hint,
        });
      }
      for (const [id, info] of Object.entries(HARBOUR_TROPHIES)) {
        const found = info.isFound();
        items.push({
          key: `harbour:${id}`,
          bay: 'rotunda',
          title: info.title,
          line: info.line,
          hint: info.hint,
          joke: info.joke,
          cushion: info.cushion,
          draw: info.draw,
          found,
          origin: found ? 'Won at the royal harbour' : info.hint,
        });
      }
      const addExternal = (table, ids, prefix, bay, originFound, originHint, skip = []) => {
        if (!table || typeof table !== 'object') return;
        const ownedSet = new Set(Array.isArray(ids) ? ids : []);
        for (const [id, entry] of Object.entries(table)) {
          if (skip.includes(id) || !entry || typeof entry.draw !== 'function') continue;
          const found = ownedSet.has(id);
          items.push({
            key: `${prefix}:${id}`,
            bay,
            title: entry.title || id,
            line: entry.line || 'A curious find from the kingdom.',
            hint: originHint,
            joke: 'curio',
            cushion: bay === 'market' ? 'purple' : bay === 'cellar' ? 'gold' : 'green',
            draw: entry.draw,
            found,
            origin: found ? originFound : originHint,
          });
        }
      };
      if (typeof MARKET_THINGS !== 'undefined') {
        addExternal(MARKET_THINGS, kingdom.part('market')?.owned, 'market', 'market', 'Bought at Willa\'s curiosity stall', 'Check the curiosity stall at the market.', ['worms', 'axe', 'pin']);
      }
      if (typeof CELLAR_THINGS !== 'undefined') {
        addExternal(CELLAR_THINGS, kingdom.part('cellar')?.found, 'cellar', 'cellar', 'Dug up in the castle cellar', 'Dig deeper beneath the castle cellar.');
      }
      if (typeof GARDEN_THINGS !== 'undefined') {
        addExternal(GARDEN_THINGS, kingdom.part('garden')?.found, 'garden', 'garden', 'Grown in the castle garden', 'Water strange seeds in the castle garden.');
      }
      // Optional external tables if added by other parts (best friends' presents / rare catches)
      if (typeof HARBOUR_THINGS !== 'undefined') {
        addExternal(HARBOUR_THINGS, kingdom.part('harbour')?.found, 'harbourx', 'rotunda', 'Pulled from the deep sea', 'Try fishing off the harbour pier.');
      }
      if (typeof FRIEND_THINGS !== 'undefined') {
        addExternal(FRIEND_THINGS, kingdom.part('neighbours')?.found ?? kingdom.part('stable')?.found, 'friend', 'rotunda', 'A gift from a best friend', 'Make a true friend in the kingdom.');
      }
      return items;
    }

    collectedCount() {
      return this.catalogue().filter((item) => item.found).length;
    }

    get hasNew() {
      return kingdom.has('trophies-open') && this.collectedCount() > this.seenCount;
    }

    pack() {
      return {
        gifts: this.gifts,
        heirlooms: this.heirlooms,
        dusted: this.dusted,
        dustDay: this.dustDay,
        paidDay: this.paidDay,
        seenCount: this.seenCount,
      };
    }

    unpack(saved) {
      this.gifts = structuredClone(saved.gifts);
      this.heirlooms = [...saved.heirlooms];
      this.dusted = [...saved.dusted];
      this.dustDay = saved.dustDay;
      this.paidDay = saved.paidDay;
      this.seenCount = saved.seenCount;
    }
  }
  const trophies = kingdom.add('trophies', new Trophies());
  PLACES.trophies.giftNow = () => (trophies.hasNew ? 'gold' : null);

  // ---- drawing helpers for the tower gallery
  function dustSilhouette(source) {
    const layer = new PixelLayer(source.width, source.height);
    const data = source.context.getImageData(0, 0, source.width, source.height).data;
    const isOn = (x, y) => x >= 0 && y >= 0 && x < source.width && y < source.height && data[(y * source.width + x) * 4 + 3] > 0;
    for (let y = 0; y < source.height; y += 1) {
      for (let x = 0; x < source.width; x += 1) {
        if (!isOn(x, y)) continue;
        const edge = !isOn(x - 1, y) || !isOn(x + 1, y) || !isOn(x, y - 1) || !isOn(x, y + 1);
        const speckled = (x + y) % 2 === 0;
        if (edge) layer.dot(x, y, warm[1]);
        else if (speckled) layer.dot(x, y, warm[2]);
        else layer.dot(x, y, mixColors(warm[1], warm[2], 0.5));
      }
    }
    return layer;
  }

  function drawCushion(rampName) {
    const ramp = PALETTE[rampName] ?? red;
    return outlinedThing(22, 8, (part) => {
      part.rect(3, 2, 16, 4, ramp[2]);
      part.rect(4, 1, 14, 2, ramp[3]);
      part.rect(5, 1, 10, 1, ramp[4]);
      part.rect(3, 5, 16, 1, ramp[1]);
      part.rect(1, 3, 2, 3, gold[3]);
      part.rect(19, 3, 2, 3, gold[3]);
      part.dot(1, 3, gold[4]);
      part.dot(19, 3, gold[4]);
    });
  }

  function drawGlassCase() {
    const layer = new PixelLayer(26, 24);
    // brass frame
    layer.rect(1, 1, 24, 1, gold[3]);
    layer.rect(1, 2, 24, 1, gold[1]);
    layer.rect(1, 1, 1, 22, gold[3]);
    layer.rect(24, 1, 1, 22, gold[2]);
    layer.rect(1, 22, 24, 1, gold[2]);
    // corner caps
    [[0, 0], [23, 0], [0, 21], [23, 21]].forEach(([x, y]) => {
      layer.rect(x, y, 3, 3, gold[3]);
      layer.dot(x, y, gold[4]);
      layer.dot(x + 2, y + 2, gold[1]);
    });
    // glass sheen (flat pixel diagonal streaks, crisp retro look)
    layer.context.globalAlpha = 0.22;
    layer.rect(2, 3, 22, 19, blue[4]);
    layer.context.globalAlpha = 0.55;
    for (let i = 0; i < 6; i += 1) {
      layer.dot(4 + i, 9 - i, white[4]);
      layer.dot(5 + i, 9 - i, white[4]);
      layer.dot(15 + i, 19 - i, white[4]);
    }
    layer.context.globalAlpha = 1;
    return layer;
  }

  function drawDustPatch(seed) {
    const layer = new PixelLayer(22, 10);
    for (let i = 0; i < 18; i += 1) {
      const x = 2 + Math.floor(noiseAt(i, seed, 1) * 18);
      const y = 1 + Math.floor(noiseAt(i, seed, 2) * 7);
      layer.rect(x, y, i % 3 ? 2 : 1, 1, i % 2 ? plaster[3] : warm[3]);
    }
    return layer;
  }

  function drawDustBunny(frame) {
    return outlinedThing(13, 11, (part) => {
      const hop = frame === 1 ? -1 : 0;
      part.blob(6.5, 6.5 + hop, 4.5, 3.2, warm, 0.25);
      part.rect(3, 2 + hop, 2, 3, warm[4]);
      part.rect(8, 2 + hop, 2, 3, warm[4]);
      part.dot(5, 6 + hop, OUTLINE);
      part.dot(8, 6 + hop, OUTLINE);
      part.dot(6, 7 + hop, pink[3]);
      if (frame === 2) { // sneezing!
        part.dot(10, 5, white[4]);
        part.dot(11, 4, plaster[4]);
      }
    });
  }

  function drawLadder() {
    return outlinedThing(16, 68, (part) => {
      part.rect(2, 2, 2, 61, wood[3]);
      part.rect(2, 2, 1, 61, wood[4]);
      part.rect(12, 2, 2, 61, wood[2]);
      part.rect(12, 2, 1, 61, wood[3]);
      // brass rail hooks at top
      part.rect(1, 0, 4, 3, gold[3]);
      part.rect(11, 0, 4, 3, gold[3]);
      part.dot(2, 0, gold[4]);
      part.dot(12, 0, gold[4]);
      // rungs
      for (let y = 8; y < 60; y += 7) {
        part.rect(4, y, 8, 2, wood[3]);
        part.rect(4, y, 8, 1, wood[4]);
      }
      // wheels at bottom
      for (const x of [1, 11]) {
        part.rect(x, 63, 4, 4, gold[2]);
        part.rect(x + 1, 63, 2, 2, gold[4]);
        part.dot(x + 1, 64, wood[0]);
      }
    });
  }

  // ---- The King's reflection in the Big Dusty Mirror: 6 hilarious pixel faces!
  const MIRROR_FACES = [
    { name: 'Royal Smile', line: 'A very handsome crown. The king approves.', sound: 'king-yes', tone: 1 },
    { name: 'Cheeky Tongue', line: 'Nobody is watching. Stick it out a bit more!', sound: 'hop', tone: 4 },
    { name: 'Puffed Cheeks', line: 'Holding his breath like a very royal frog.', sound: 'hush', tone: -2 },
    { name: 'Cross-Eyed', line: 'If the wind changes, the throne stays like this!', sound: 'squirrel', tone: -1 },
    { name: 'Crooked Crown', line: 'Whoa! Nearly tipped the crown into the dust.', sound: 'bell', tone: 5 },
    { name: 'Big Royal Yawn', line: 'Even looking majestic is tiring work.', sound: 'king-no', tone: -3 },
  ];

  function drawMirrorKing(faceIndex) {
    const layer = new PixelLayer(24, 30);
    const cols = kingColors();
    const rows = [
      '....g...g...g.....',
      '....gg.ggg.gg.....',
      '....lgggggggG.....',
      '....gBggRggBG.....',
      '....ggggggggG.....',
      '...HHhSSSSSSs.....',
      '...HHhSjjSSjj.....',
      '...HssSSESSES.....',
      '...HssSSESSES.....',
      '...HhhSSSnnSS.....',
      '...HHHHHHHHHHh....',
      '....HHHHHrrHHh....',
      '....hHHHHHHHHh....',
      '..WWWhHHHHHHhWW...',
      '.WWkWWhHHHHhWkWw..',
      '.QPWWWWhHHhWWWwp..',
      '.QPPPPPCChCCPPpp..',
      '.QPPPPPCCCCCPPpp..',
      '.QPpPPPCCCCCPpPp..',
      '.WWpbbbbbggbbpWWw.',
    ];
    const crownShift = faceIndex === 4 ? 2 : 0;
    const crownLift = faceIndex === 4 ? -1 : 0;
    layer.outlined((part) => {
      // body & head
      part.map(rows.slice(5), cols, 3, 9);
      // crown (shifted on Crooked Crown)
      part.map(rows.slice(0, 5), cols, 3 + crownShift, 4 + crownLift);
      // face variations
      if (faceIndex === 1) { // Tongue out + wink
        part.rect(9, 11, 2, 2, skin[3]);
        part.rect(9, 12, 2, 1, OUTLINE);
        part.rect(12, 15, 2, 3, rose[3]);
        part.dot(12, 15, rose[4]);
      } else if (faceIndex === 2) { // Puffed cheeks
        part.rect(7, 13, 3, 2, rose[3]);
        part.rect(14, 13, 3, 2, rose[3]);
        part.rect(11, 15, 2, 1, OUTLINE);
      } else if (faceIndex === 3) { // Cross-eyed
        part.rect(9, 11, 6, 2, skin[3]);
        part.rect(10, 11, 1, 2, white[4]);
        part.rect(11, 11, 1, 2, OUTLINE);
        part.rect(12, 11, 1, 2, OUTLINE);
        part.rect(13, 11, 1, 2, white[4]);
        part.rect(11, 15, 3, 1, rose[3]);
      } else if (faceIndex === 4) { // Surprised O-mouth
        part.rect(9, 11, 1, 1, white[4]);
        part.rect(13, 11, 1, 1, white[4]);
        part.rect(11, 14, 2, 3, red[0]);
      } else if (faceIndex === 5) { // Big yawn
        part.rect(9, 11, 5, 2, skin[3]);
        part.rect(9, 12, 2, 1, OUTLINE);
        part.rect(13, 12, 2, 1, OUTLINE);
        part.rect(10, 14, 4, 3, red[0]);
        part.rect(11, 16, 2, 1, rose[3]);
      }
    });
    return layer;
  }

  // ---- Old King Portrait Frame (for ancestor kings from "The next king")
  function drawAncestorFrame(kingEntry, index) {
    const layer = new PixelLayer(24, 28);
    const bg = [red, blue, purple, green][index % 4];
    layer.outlined((part) => {
      part.rect(1, 1, 22, 26, gold[2]);
      part.rect(1, 1, 22, 2, gold[4]);
      part.rect(1, 25, 22, 2, gold[1]);
      part.rect(3, 3, 18, 22, bg[1]);
      part.rect(4, 4, 16, 20, bg[2]);
      if (kingEntry) {
        const cols = kingColors();
        const mini = [
          '...g..g..g...', '...ggggggg...', '..HHSSSSSS...', '..HSSESSES...', '..HSSSSSSS...',
          '..HHHHHHHH...', '...HHHHHH....', '.WWWhHHhWW...', '.PPPCChCPP...', '.PPPCCCPPP...',
        ];
        part.map(mini, cols, 6, 7);
        part.rect(5, 20, 14, 3, gold[3]);
        part.rect(6, 21, 12, 1, gold[1]);
      } else {
        // reserved plaque
        part.rect(6, 8, 12, 10, warm[2]);
        part.rect(7, 9, 10, 8, plaster[3]);
        part.map(['.kk.', 'k..k', '..k.', '..k.', '....', '..k.'], { k: warm[0] }, 10, 10);
      }
    });
    return layer;
  }

  // ---- Feather duster sprite for canvas overlay
  function drawDusterTool(tilt) {
    return outlinedThing(22, 22, (part) => {
      const dx = tilt * 2;
      part.line(3, 19, 11 + dx, 9, wood[3]);
      part.line(4, 19, 12 + dx, 9, wood[4]);
      part.rect(10 + dx, 8, 3, 2, gold[3]);
      part.blob(14 + dx, 6, 5, 4, plaster, 0.2);
      part.blob(15 + dx, 5, 3.5, 2.8, rose, 0.15);
      part.dot(12 + dx, 4, white[4]);
      part.dot(16 + dx, 4, white[4]);
    });
  }

  // ---- Tower room background builder (drawn once into a panoramic PixelLayer)
  const CEIL_TOP = -CEILING_HEIGHT;
  const WINDOW_XS = [126, 494];
  const MIRROR_X = 310;
  const MIRROR_Y = 44;

  function drawTowerWindow(layer, cx) {
    const win = { x: cx, width: 26, top: 14, base: 72 };
    // sky and drifting clouds through the window
    const sky = [blue[3], blue[4], '#c9eef8', '#f4f6d8'];
    for (let y = win.top; y < win.base; y += 1) {
      const half = windowHalfWidth(win, y);
      if (half < 0) continue;
      for (let x = Math.floor(cx - half); x <= Math.ceil(cx + half); x += 1) {
        layer.dot(x, y, toneAt(sky, (y - win.top) / (win.base - win.top), x, y, 0.8));
      }
    }
    // distant cloud stripe + hills
    layer.rect(cx - 10, 30, 14, 3, '#ffffff');
    layer.rect(cx - 7, 28, 8, 2, '#ffffff');
    layer.rect(cx - 13, 58, 26, 14, grass[3]);
    layer.rect(cx - 13, 64, 26, 8, grass[2]);
    // stone arch frame
    const frame = { ...win, width: win.width + 6, top: win.top - 4 };
    for (let y = frame.top; y < win.base; y += 1) {
      const inner = windowHalfWidth(win, y);
      const outer = windowHalfWidth(frame, y);
      if (outer < 0) continue;
      for (let x = Math.floor(cx - outer); x <= Math.ceil(cx + outer); x += 1) {
        const dist = Math.abs(x + 0.5 - cx);
        if (dist < inner) continue;
        const edge = dist > outer - 1 || dist < inner + 1;
        layer.dot(x, y, edge ? OUTLINE : x < cx ? plaster[4] : warm[3]);
      }
    }
    // Gothic mullions
    layer.rect(cx, win.top + 2, 1, win.base - win.top - 2, plaster[4]);
    [win.top + 20, win.top + 38].forEach((barY) => {
      const half = windowHalfWidth(win, barY);
      if (half > 0) layer.rect(cx - half, barY, half * 2, 1, plaster[4]);
    });
    // stone sill
    layer.rect(cx - 17, win.base, 34, 3, warm[3]);
    layer.rect(cx - 17, win.base, 34, 1, plaster[4]);
    layer.rect(cx - 17, win.base + 3, 34, 1, OUTLINE);
  }

  function buildTowerScene(worldW, slots) {
    const layer = new PixelLayer(worldW, PLACE_HEIGHT);
    layer.context.translate(0, CEILING_HEIGHT);

    // Warm tower stone wall with gentle cylindrical shading near the ends
    drawBricks(layer, 0, CEIL_TOP, worldW, 92, warm);
    for (let x = 0; x < worldW; x += 1) {
      const edge = Math.min(x, worldW - 1 - x);
      if (edge < 22) {
        layer.context.globalAlpha = (1 - edge / 22) * 0.25;
        layer.rect(x, CEIL_TOP, 1, 92, black[0]);
        layer.context.globalAlpha = 1;
      }
    }

    // Warm oak wainscoting behind the lower floor
    drawPlanks(layer, 0, 56, worldW, 38, 9);
    layer.rect(0, 55, worldW, 2, wood[4]);
    layer.rect(0, 57, worldW, 1, wood[1]);

    // Polished wooden tower floor with a crimson velvet runner rug down the middle
    drawPlanks(layer, 0, 92, worldW, 22, 5);
    layer.rect(0, 91, worldW, 1, OUTLINE);
    // Runner carpet
    layer.rect(12, 98, worldW - 24, 10, red[2]);
    layer.rect(12, 98, worldW - 24, 1, gold[3]);
    layer.rect(12, 107, worldW - 24, 1, gold[3]);
    layer.rect(14, 100, worldW - 28, 6, red[1]);
    for (let x = 20; x < worldW - 24; x += 18) {
      layer.rect(x, 102, 4, 2, gold[2]);
    }

    // Timber ceiling beams & curved vault ribs
    layer.rect(0, CEIL_TOP, worldW, 7, wood[1]);
    layer.rect(0, CEIL_TOP + 6, worldW, 2, wood[3]);
    layer.rect(0, CEIL_TOP + 8, worldW, 1, OUTLINE);
    for (let x = 32; x < worldW; x += 62) {
      // wooden pilaster column
      layer.rect(x - 3, CEIL_TOP + 7, 6, 85, wood[1]);
      layer.rect(x - 2, CEIL_TOP + 7, 4, 85, wood[2]);
      layer.rect(x - 2, CEIL_TOP + 7, 1, 85, wood[3]);
      layer.rect(x - 4, 34, 8, 3, gold[2]);
      layer.rect(x - 4, 34, 8, 1, gold[4]);
    }

    // Upper mezzanine gallery floor & turned wooden balcony railing
    layer.rect(0, 34, worldW, 4, wood[2]);
    layer.rect(0, 34, worldW, 1, wood[4]);
    layer.rect(0, 38, worldW, 1, OUTLINE);
    // Brass rolling rail for the library ladder!
    layer.rect(6, 39, worldW - 12, 2, gold[3]);
    layer.rect(6, 39, worldW - 12, 1, gold[4]);
    layer.rect(6, 41, worldW - 12, 1, gold[1]);
    for (let x = 14; x < worldW - 10; x += 28) {
      layer.rect(x, 38, 2, 4, gold[2]);
    }

    // Two tall arched tower windows (clear out pilasters behind them)
    WINDOW_XS.forEach((cx) => drawTowerWindow(layer, cx));

    // Hanging brass lamps in the upper archways
    for (let x = 64; x < worldW - 40; x += 124) {
      layer.rect(x, 2, 1, 7, black[1]);
      layer.outlined((p) => {
        p.rect(x - 3, 9, 7, 2, gold[2]);
        p.rect(x - 2, 11, 5, 4, gold[4]);
        p.rect(x - 1, 12, 3, 2, white[4]);
        p.rect(x - 3, 15, 7, 1, gold[1]);
      });
    }

    // Shelf planks & glass cabinet pedestals for every shelf row
    const tiers = [
      { y: 31, woodBoard: true },
      { y: 63, woodBoard: true },
      { y: 89, woodBoard: false },
    ];
    for (const slot of slots) {
      const { x, y, tier } = slot;
      if (tier < 2) {
        // sturdy oak wall shelf with carved brackets
        layer.outlined((p) => {
          p.rect(x - 13, y, 26, 3, wood[3]);
          p.rect(x - 13, y, 26, 1, wood[4]);
          p.rect(x - 10, y + 3, 3, 4, wood[2]);
          p.rect(x + 7, y + 3, 3, 4, wood[2]);
          // tiny brass nameplate under the shelf
          p.rect(x - 5, y + 1, 10, 2, gold[3]);
          p.dot(x - 4, y + 1, gold[4]);
        });
      } else {
        // carved lower oak pedestal for glass case
        layer.outlined((p) => {
          p.rect(x - 13, y, 26, 6, wood[2]);
          p.rect(x - 14, y, 28, 2, wood[4]);
          p.rect(x - 11, y + 2, 22, 3, wood[3]);
          p.rect(x - 4, y + 3, 8, 2, gold[3]);
        });
      }
    }

    // Center Rotunda: The Big Dusty Mirror frame & carved stand (at MIRROR_X)
    layer.outlined((p) => {
      // carved base
      p.rect(MIRROR_X - 18, 86, 36, 7, wood[2]);
      p.rect(MIRROR_X - 19, 85, 38, 2, wood[4]);
      p.rect(MIRROR_X - 15, 88, 30, 3, red[2]);
      // ornate gold oval/arched mirror surround
      p.rect(MIRROR_X - 16, MIRROR_Y + 6, 32, 36, gold[2]);
      p.blob(MIRROR_X, MIRROR_Y + 8, 16, 10, gold, 0.1);
      // crown ornament on top of mirror
      p.map(['g..g..g', 'ggggggg', 'gRgggRg'], { g: gold[4], R: red[3] }, MIRROR_X - 3, MIRROR_Y - 5);
      // inner bevel
      p.rect(MIRROR_X - 13, MIRROR_Y + 8, 26, 32, gold[1]);
      p.blob(MIRROR_X, MIRROR_Y + 9, 13, 8, [gold[1]]);
    });
    // mirror glass surface (cool silver-blue sheen)
    layer.rect(MIRROR_X - 12, MIRROR_Y + 9, 24, 30, blue[4]);
    layer.blob(MIRROR_X, MIRROR_Y + 10, 12, 7, [blue[4], '#e8f7fc', '#e8f7fc', '#e8f7fc', '#ffffff'], 0.2);
    layer.rect(MIRROR_X - 12, MIRROR_Y + 10, 24, 29, '#cde8f4');
    // subtle reflection stripes
    layer.line(MIRROR_X - 10, MIRROR_Y + 18, MIRROR_X - 2, MIRROR_Y + 10, '#ffffff');
    layer.line(MIRROR_X - 9, MIRROR_Y + 19, MIRROR_X - 1, MIRROR_Y + 11, '#ffffff');
    layer.line(MIRROR_X + 2, MIRROR_Y + 34, MIRROR_X + 10, MIRROR_Y + 26, '#ffffff');

    // Velvet rope stanchions on the rotunda floor
    for (const sx of [MIRROR_X - 38, MIRROR_X + 38]) {
      layer.outlined((p) => {
        p.rect(sx - 2, 92, 5, 2, gold[2]);
        p.rect(sx, 82, 1, 10, gold[3]);
        p.blob(sx + 0.5, 81, 1.8, 1.8, gold);
      });
    }

    // Soft tower tint (gentle, keeping warm wood rich and cosy)
    layer.context.setTransform(1, 0, 0, 1, 0, 0);
    tintLayer(layer, 0.18);
    return layer;
  }

  // ---- Tour visitors who stroll through the tower when 6+ trophies are collected
  const TOURISTS = [
    { hair: 'gold', top: 'blue', skirt: true, hat: 'scarf', scarf: 'rose' },
    { hair: 'brown', skin: 'tan', top: 'green', legs: 'brown', hat: 'cap', capColor: 'gold' },
    { hair: 'white', top: 'purple', legs: 'black', face: 'glasses', hat: 'beret', capColor: 'red' },
  ];

  class TourGuest extends Walker {
    constructor(look, minX, maxX, y, delay) {
      super(look, minX + 15, y);
      this.minX = minX;
      this.maxX = maxX;
      this.roam(delay);
    }

    roam(delay) {
      const target = randomBetween(this.minX, this.maxX);
      this.walk([{ x: target, y: this.y }], {
        delay,
        speed: randomBetween(10, 14),
        onArrive: () => {
          this.lookAround();
          this.roam(randomBetween(2.5, 5.5));
        },
      });
    }
  }

  // ---- TrophyPlace: the interactive panoramic tower room
  class TrophyPlace extends Place {
    constructor(tools) {
      super('trophies', tools);
      this.isPlaying = false;
      this.camX = 206;
      this.targetCamX = 206;
      this.drag = null;
      this.keysHeld = new Set();
      this.dusterOn = false;
      this.pointer = { x: 104, y: 56, inside: false };
      this.faceIndex = 0;
      this.faceAnim = 0;
      this.ladderX = 165;
      this.ladderTarget = 165;
      this.spiderY = 18;
      this.spiderScared = 0;
      this.inspect = null; // { slot, time, animTime, spinTime }
      this.hoverSlot = null;
      this.noteTimer = 0;
      this.tourists = [];
      this.curator = null;
      this.items = [];
      this.slots = [];
      this.ancestors = [];
      this.dustSpots = [];
      this.sprites = new Map();
      this.ghosts = new Map();
      this.cushions = Object.fromEntries(['red', 'blue', 'purple', 'gold', 'green'].map((c) => [c, drawCushion(c)]));
      this.glassCase = drawGlassCase();
      this.ladder = drawLadder();
      this.dustBunnies = [0, 1, 2].map(drawDustBunny);
      this.dustPatches = [0, 1, 2, 3].map(drawDustPatch);
      this.dusters = [-1, 0, 1].map(drawDusterTool);
      this.mirrorKings = MIRROR_FACES.map((_, i) => drawMirrorKing(i));
      this.glow = Keepsakes.kit.drawGlow([12, 8, 5], '255, 224, 130', 0.14);
      this.sparkStar = outlinedThing(7, 7, (p) => {
        p.rect(3, 1, 1, 5, gold[4]);
        p.rect(1, 3, 5, 1, gold[4]);
        p.dot(3, 3, white[4]);
      });
      this.buildHud();
      this.attachEvents();
    }

    buildHud() {
      this.tally = this.add('p', 'tally trophy-tally');
      this.tally.setAttribute('aria-live', 'polite');

      this.caption = this.add('p', 'tally trophy-caption');
      this.caption.setAttribute('role', 'status');
      this.caption.hidden = true;

      // Top/bottom toolbar: bay jumps + feather duster toggle + mirror button
      this.bar = this.add('div', 'trophy-bar');
      this.bays = [
        { id: 'gifts', label: 'Gifts', x: 112 },
        { id: 'rotunda', label: 'Mirror', x: MIRROR_X },
        { id: 'finds', label: 'Finds', x: 500 },
      ];
      this.bayButtons = this.bays.map(({ id, label, x }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'book-tab trophy-bay';
        btn.textContent = label;
        btn.addEventListener('click', () => {
          sound.play('scroll', { volume: 0.25 });
          this.focusWorldX(x);
        });
        this.bar.append(btn);
        return { id, btn, x };
      });

      this.dusterBtn = document.createElement('button');
      this.dusterBtn.type = 'button';
      this.dusterBtn.className = 'answer accept trophy-duster';
      this.dusterBtn.innerHTML = '<span class="face">Feather duster</span>';
      this.dusterBtn.setAttribute('aria-pressed', 'false');
      this.dusterBtn.addEventListener('click', () => this.toggleDuster());
      this.bar.append(this.dusterBtn);

      this.startButton = this.dusterBtn;

      // Inspection modal overlay (shown when tapping a found trophy)
      this.modal = this.add('section', 'panel trophy-inspect');
      this.modal.hidden = true;
      this.modal.addEventListener('pointerdown', (e) => e.stopPropagation());
      this.modal.setAttribute('role', 'dialog');
      this.modal.setAttribute('aria-label', 'Trophy close-up');
      this.modal.innerHTML = `
        <span class="frame" aria-hidden="true"><i></i><i></i><i></i></span>
        <div class="trophy-inspect-stage">
          <canvas width="72" height="58" aria-hidden="true"></canvas>
          <div class="trophy-inspect-text">
            <h3></h3>
            <p class="trophy-origin"></p>
            <p class="trophy-line"></p>
          </div>
        </div>
        <div class="trophy-inspect-actions">
          <button type="button" class="answer trophy-prev"><span class="face">Prev</span></button>
          <button type="button" class="answer accept trophy-again"><span class="face">Again!</span></button>
          <button type="button" class="answer trophy-next"><span class="face">Next</span></button>
          <button type="button" class="answer refuse trophy-close"><span class="face">Back</span></button>
        </div>`;
      this.inspectCanvas = this.modal.querySelector('canvas');
      this.inspectCtx = this.inspectCanvas.getContext('2d');
      this.inspectCtx.imageSmoothingEnabled = false;
      this.inspectTitle = this.modal.querySelector('h3');
      this.inspectOrigin = this.modal.querySelector('.trophy-origin');
      this.inspectLine = this.modal.querySelector('.trophy-line');
      this.modal.querySelector('.trophy-again').addEventListener('click', () => this.replayJoke());
      this.modal.querySelector('.trophy-prev').addEventListener('click', () => this.stepInspect(-1));
      this.modal.querySelector('.trophy-next').addEventListener('click', () => this.stepInspect(1));
      this.modal.querySelector('.trophy-close').addEventListener('click', () => this.closeInspect());
    }

    attachEvents() {
      const isActive = () => this.root.classList.contains('is-here') && !document.querySelector('dialog[open]') && !kingdom.places?.veil?.isClosing;
      window.addEventListener('pointerup', () => { this.finishDrag(); });
      window.addEventListener('pointercancel', () => { this.finishDrag(); });
      document.addEventListener('wheel', (event) => {
        if (!isActive() || this.inspect) return;
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (!delta) return;
        event.preventDefault();
        this.targetCamX = clamp(this.targetCamX + delta * 0.16, this.minCamX, this.maxCamX);
      }, { passive: false });
      document.addEventListener('keydown', (event) => {
        if (!isActive()) return;
        if (this.inspect) {
          if (event.key === 'Escape') {
            event.stopImmediatePropagation();
            this.closeInspect();
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            this.stepInspect(-1);
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            this.stepInspect(1);
          } else if (event.key === ' ') {
            event.preventDefault();
            this.replayJoke();
          }
          return;
        }
        if (event.key === 'd' || event.key === 'D') {
          this.toggleDuster();
        } else if (event.key === 'm' || event.key === 'M') {
          this.focusWorldX(MIRROR_X);
          this.makeFace();
        }
      }, true);
    }

    get minCamX() {
      return isPhoneUpright.matches ? -22 : 0;
    }

    get maxCamX() {
      return isPhoneUpright.matches ? this.worldW - 148 : Math.max(0, this.worldW - VIEW.width);
    }

    viewCenterOffset() {
      return isPhoneUpright.matches ? 86 : VIEW.width / 2;
    }

    focusWorldX(wx) {
      this.targetCamX = clamp(wx - this.viewCenterOffset(), this.minCamX, this.maxCamX);
    }

    // Build all shelf coordinates dynamically so any number of trophies (from 24 to 80+) fits with zero overlap.
    layoutRoom() {
      this.items = trophies.catalogue();
      const gifts = this.items.filter((it) => it.bay === 'gifts');
      const rotunda = this.items.filter((it) => it.bay === 'rotunda');
      const finds = this.items.filter((it) => it.bay === 'market' || it.bay === 'cellar' || it.bay === 'garden');

      // Compute east wing width needed for finds (3 rows, 28 squares spacing, clear around east window)
      const findCols = Math.max(7, Math.ceil(finds.length / 3)) + 3;
      const eastStart = 398;
      this.worldW = Math.max(620, eastStart + findCols * 28 + 20);
      this.bays[2].x = eastStart + Math.min(findCols * 10, 140);

      this.slots = [];
      const rowY = [31, 63, 89];

      // West wing: 24 guest gifts (avoid window center x = 126 on tier 1)
      const westXs = [
        [24, 52, 80, 104, 148, 174, 200, 226],
        [24, 52, 80, 158, 184, 210, 232],
        [24, 52, 80, 108, 136, 164, 192, 220, 246],
      ];
      let gi = 0;
      for (let tier = 0; tier < 3; tier += 1) {
        for (const x of westXs[tier]) {
          if (gi >= gifts.length) break;
          this.slots.push({ x, y: rowY[tier], tier, item: gifts[gi], index: this.slots.length });
          gi += 1;
        }
      }
      // Rotunda showcase pedestals (flanking the mirror on upper gallery & lower floor)
      const rotCoords = [
        { x: 266, y: 31, tier: 0 }, { x: 294, y: 31, tier: 0 }, { x: 326, y: 31, tier: 0 }, { x: 354, y: 31, tier: 0 },
        { x: 274, y: 89, tier: 2 }, { x: 346, y: 89, tier: 2 },
      ];
      rotunda.forEach((item, i) => {
        const pos = rotCoords[i] ?? { x: eastStart + findCols * 28, y: rowY[i % 3], tier: i % 3 };
        this.slots.push({ ...pos, item, index: this.slots.length });
      });

      // East wing: finds (Market, Cellar, Garden) across 3 rows, keeping the east arched window clear
      let fi = 0;
      for (let col = 0; col < findCols + 2 && fi < finds.length; col += 1) {
        const x = eastStart + col * 28;
        for (let tier = 0; tier < 3 && fi < finds.length; tier += 1) {
          if (tier < 2 && Math.abs(x - WINDOW_XS[1]) < 24) continue;
          this.slots.push({ x, y: rowY[tier], tier, item: finds[fi], index: this.slots.length });
          fi += 1;
        }
      }

      // Build cached sprites & dust silhouettes
      for (const slot of this.slots) {
        const { key, draw } = slot.item;
        if (!this.sprites.has(key)) {
          const sprite = outlinedThing(22, 20, (part) => {
            part.context.save();
            part.context.translate(1, 1);
            draw(part);
            part.context.restore();
          });
          this.sprites.set(key, sprite);
          this.ghosts.set(key, dustSilhouette(sprite));
        }
      }

      // Ancestor portraits flanking the mirror
      const { kings } = readDynasty();
      const spots = [
        { x: MIRROR_X - 46, y: 45 },
        { x: MIRROR_X + 22, y: 45 },
      ];
      this.ancestors = spots.map((pos, i) => {
        const entry = kings[kings.length - 1 - i] ?? null;
        return { ...pos, entry, frame: drawAncestorFrame(entry, i) };
      });

      // Daily dusty spots (mirror + 6 shelves/cases)
      const daySeed = kingdom.day || 1;
      const dusty = [{ id: 'mirror', x: MIRROR_X, y: MIRROR_Y + 22, isMirror: true }];
      for (let i = 0; i < Math.min(7, this.slots.length); i += 1) {
        const idx = Math.floor(noiseAt(i, daySeed, 17) * this.slots.length);
        const s = this.slots[idx];
        const id = `slot-${idx}`;
        if (!dusty.some((d) => d.id === id)) {
          dusty.push({ id, x: s.x, y: s.y - 6, slot: s, bunny: i < 2 });
        }
      }
      this.dustSpots = dusty.filter((d) => !trophies.dusted.includes(d.id));

      // Pre-render panoramic background once
      this.scene = buildTowerScene(this.worldW, this.slots);
    }

    enter() {
      this.layoutRoom();
      const count = this.items.filter((i) => i.found).length;
      trophies.seenCount = count;
      this.inspect = null;
      this.modal.hidden = true;
      this.dusterOn = false;
      this.dusterBtn.setAttribute('aria-pressed', 'false');
      this.dusterBtn.classList.remove('is-active');
      this.sparks = [];
      this.keysHeld.clear();
      this.focusWorldX(MIRROR_X);
      this.camX = this.targetCamX;
      this.ladderX = 240;
      this.ladderTarget = 240;

      // Tour visitors appear when 6+ trophies are on the shelves
      const groupSize = Math.min(TOURISTS.length, Math.floor(count / 6));
      this.tourists = TOURISTS.slice(0, groupSize).map((look, i) => new TourGuest(look, 36 + i * 160, 190 + i * 160, 103 + (i % 2) * 3, 0.5 + i * 1.1));
      this.curator = new TourGuest(curator.look, 250, 370, 105, 1.8);

      this.refreshTally();
      const welcome = count === 0
        ? 'Empty velvet shelves waiting for gifts! Try the dusty mirror or grab the feather duster.'
        : count < 6
          ? `${count} of ${this.items.length} trophies. Tap any item, drag to look around, or tap the mirror!`
          : `${count} trophies on display! Tour visitors bring +${Math.floor(count / 6)} gold every morning.`;
      this.say(welcome, 5);
    }

    leave() {
      this.inspect = null;
      this.modal.hidden = true;
      this.drag = null;
      this.keysHeld.clear();
      this.dusterOn = false;
      this.root.classList.remove('is-dusting');
    }

    refreshTally() {
      const count = this.items.filter((i) => i.found).length;
      const goldMorning = Math.floor(count / 6);
      const nextAt = (goldMorning + 1) * 6;
      const tour = goldMorning > 0
        ? `${goldMorning} gold a morning`
        : `${nextAt - count} more for a tour`;
      this.tally.textContent = `${count} of ${this.items.length}: ${tour}`;
    }

    say(text, seconds = 3.5) {
      this.caption.textContent = text;
      this.caption.hidden = false;
      this.noteTimer = seconds;
    }

    toggleDuster() {
      if (this.inspect) this.closeInspect();
      this.dusterOn = !this.dusterOn;
      this.dusterBtn.setAttribute('aria-pressed', String(this.dusterOn));
      this.dusterBtn.classList.toggle('is-active', this.dusterOn);
      this.root.classList.toggle('is-dusting', this.dusterOn);
      sound.play('whoosh', { volume: 0.3, tone: this.dusterOn ? 4 : -2 });
      if (this.dusterOn) {
        const left = this.dustSpots.length;
        this.say(left ? `Swipe over dusty shelves or the mirror! ${left} dusty spots left.` : 'Everything gleams! Swipe anywhere just for the breeze.', 3.8);
      } else {
        this.say('Feather duster tucked away.', 1.8);
      }
    }

    sweepDust(wx, wy) {
      // Scare the corner spider if near it
      if (Math.abs(wx - 44) < 16 && Math.abs(wy - this.spiderY) < 14) {
        this.spiderScared = 2.5;
        sound.play('hop', { volume: 0.25, tone: 7 });
      }
      const hitIndex = this.dustSpots.findIndex((d) => Math.abs(wx - d.x) < (d.isMirror ? 16 : 14) && Math.abs(wy - d.y) < (d.isMirror ? 20 : 12));
      if (hitIndex < 0) return false;
      const spot = this.dustSpots.splice(hitIndex, 1)[0];
      if (!trophies.dusted.includes(spot.id)) trophies.dusted.push(spot.id);
      this.did('dust', 1);
      const sx = spot.x - this.camX;
      this.puff(sx, spot.y, plaster[4], 7, { spread: 16, rise: 11, size: 3, seconds: 0.7 });
      this.scatter(sx, spot.y - 3, gold, 4, 0.55);
      sound.play('whoosh', { volume: 0.32, tone: 5 });
      if (spot.bunny) {
        sound.play('sneeze', { volume: 0.25, tone: 8, delay: 0.06 });
        this.showGain(sx, spot.y - 10, 'Achoo!', 'is-name');
      } else if (spot.isMirror) {
        sound.play('shimmer', { volume: 0.32, delay: 0.08 });
        this.say('Mirror spotless! Tap it to make a face.', 3);
      } else if (this.dustSpots.length === 0) {
        sound.play('shimmer', { volume: 0.4, delay: 0.08 });
        this.say('Not a single speck left! Clarence is beaming.', 4);
      } else {
        this.say(`Dusted! ${this.dustSpots.length} dusty ${this.dustSpots.length === 1 ? 'spot' : 'spots'} left.`, 2.2);
      }
      return true;
    }

    makeFace() {
      this.faceIndex = (this.faceIndex + 1) % MIRROR_FACES.length;
      this.faceAnim = 0.45;
      const face = MIRROR_FACES[this.faceIndex];
      sound.play(face.sound, { volume: 0.35, tone: face.tone });
      this.scatter(MIRROR_X - this.camX, MIRROR_Y + 14, gold, 5, 0.5);
      this.say(`${face.name}: ${face.line}`, 3.8);
    }

    // ---- inspection of a found trophy
    openInspect(slot) {
      if (!slot.item.found) {
        sound.play('step1', { volume: 0.22, tone: 2 });
        this.puff(slot.x - this.camX, slot.y - 6, warm[3], 4, { spread: 10, rise: 7, size: 2, seconds: 0.5 });
        this.say(`Empty spot: ${slot.item.hint}`, 4);
        return;
      }
      if (slot.tier === 0) this.ladderTarget = clamp(slot.x, 22, this.worldW - 22);
      this.inspect = { slot, time: 0, spin: 0.55, joke: 0 };
      this.inspectTitle.textContent = slot.item.title;
      this.inspectOrigin.textContent = slot.item.origin;
      this.inspectLine.textContent = slot.item.line;
      this.modal.hidden = false;
      this.modal.classList.add('is-open');
      this.playJokeSound(slot.item.joke);
      this.modal.querySelector('.trophy-again')?.focus({ focusVisible: false });
    }

    replayJoke() {
      if (!this.inspect) return;
      this.inspect.spin = 0.5;
      this.inspect.joke = 0;
      this.playJokeSound(this.inspect.slot.item.joke);
    }

    stepInspect(dir) {
      if (!this.inspect) return;
      const found = this.slots.filter((s) => s.item.found);
      if (found.length <= 1) return;
      const idx = found.indexOf(this.inspect.slot);
      const next = found[(idx + dir + found.length) % found.length];
      this.focusWorldX(next.x);
      this.openInspect(next);
    }

    closeInspect() {
      if (!this.inspect) return;
      this.inspect = null;
      this.modal.classList.remove('is-open');
      this.modal.hidden = true;
      sound.play('button', { volume: 0.3 });
    }

    playJokeSound(joke) {
      if (joke === 'helmet') sound.play('sneeze', { volume: 0.42, tone: 2, delay: 0.25 });
      else if (joke === 'portrait') sound.play('step1', { volume: 0.3, tone: 4, delay: 0.2 });
      else if (joke === 'bell') sound.play('bell', { volume: 0.45, delay: 0.12 });
      else if (joke === 'lute') sound.play('lute', { volume: 0.45, delay: 0.1 });
      else if (joke === 'fish') sound.play('catch', { volume: 0.4, delay: 0.18 });
      else if (joke === 'chest') sound.play('chest', { volume: 0.42, delay: 0.18 });
      else if (joke === 'nest') sound.play('cluck', { volume: 0.35, tone: 4, delay: 0.2 });
      else if (joke === 'cheese') sound.play('hop', { volume: 0.3, tone: 5, delay: 0.2 });
      else if (joke === 'cat') sound.play('heart', { volume: 0.35, delay: 0.15 });
      else sound.play('shimmer', { volume: 0.32, delay: 0.12 });
    }

    // ---- pointer & keyboard input
    hitSlot(wx, wy) {
      return this.slots.find((s) => Math.abs(wx - s.x) <= 12 && wy >= s.y - 22 && wy <= s.y + 4) ?? null;
    }

    point(x, y) {
      this.pointer = { x, y, inside: x >= 0 && x <= VIEW.width && y >= CEIL_TOP && y <= VIEW.height };
      if (this.inspect) return;
      const wx = x + this.camX;
      if (this.dusterOn && this.drag) {
        this.sweepDust(wx, y);
        return;
      }
      if (this.drag) {
        const dx = x - this.drag.lastX;
        this.drag.moved += Math.abs(dx);
        this.drag.lastX = x;
        this.targetCamX = clamp(this.targetCamX - dx, this.minCamX, this.maxCamX);
        this.camX = this.targetCamX;
        return;
      }
      this.hoverSlot = this.hitSlot(wx, y);
    }

    tap(x, y) {
      if (this.inspect) return;
      if (y > 96 || y < CEIL_TOP) return;
      const wx = x + this.camX;
      if (this.dusterOn) {
        this.drag = { startX: x, lastX: x, moved: 0, startY: y };
        if (!this.sweepDust(wx, y)) {
          this.puff(x, y, plaster[4], 3, { spread: 10, rise: 7, size: 2, seconds: 0.4 });
          sound.play('whoosh', { volume: 0.2, tone: 6 });
        }
        return;
      }
      this.drag = { startX: x, lastX: x, moved: 0, startY: y, wx, wy: y };
    }

    finishDrag() {
      if (!this.drag) return;
      const { moved, wx, wy } = this.drag;
      this.drag = null;
      if (this.dusterOn || moved > 5) return;
      // Check mirror tap
      if (Math.abs(wx - MIRROR_X) <= 17 && wy >= MIRROR_Y - 2 && wy <= MIRROR_Y + 42) {
        this.makeFace();
        return;
      }
      // Check ancestor portrait tap
      const anc = this.ancestors.find((a) => wx >= a.x && wx <= a.x + 24 && wy >= a.y && wy <= a.y + 28);
      if (anc) {
        sound.play('scroll', { volume: 0.3 });
        if (anc.entry) {
          this.say(`${anc.entry.endingTitle || 'Old King'} (Reign #${anc.entry.number}): ruled ${anc.entry.days} days.`, 4.5);
        } else {
          this.say('Space reserved for the portrait of a future ancestor king.', 3.5);
        }
        return;
      }
      // Check shelf slot tap
      const slot = this.hitSlot(wx, wy);
      if (slot) {
        this.openInspect(slot);
        return;
      }
      // Tap rolling ladder to give it a nudge
      if (Math.abs(wx - this.ladderX) <= 10 && wy >= 34 && wy <= 98) {
        this.ladderTarget = clamp(this.ladderX + (wx > this.camX + 104 ? -56 : 56), 24, this.worldW - 24);
        sound.play('step1', { volume: 0.25, tone: -3 });
        this.say('Wheee! The brass ladder rolls along the gallery.', 2.5);
      }
    }

    hold(key, pressed) {
      if (pressed) this.keysHeld.add(key);
      else this.keysHeld.delete(key);
    }

    // ---- frame update
    update(delta) {
      super.update(delta);
      if (this.noteTimer > 0) {
        this.noteTimer -= delta;
        if (this.noteTimer <= 0) this.caption.hidden = true;
      }
      if (!this.inspect) {
        const panSpeed = 135;
        if (this.keysHeld.has('ArrowLeft') || this.keysHeld.has('a') || this.keysHeld.has('A')) {
          this.targetCamX = clamp(this.targetCamX - panSpeed * delta, this.minCamX, this.maxCamX);
        }
        if (this.keysHeld.has('ArrowRight')) {
          this.targetCamX = clamp(this.targetCamX + panSpeed * delta, this.minCamX, this.maxCamX);
        }
      }
      // Soft camera glide
      const factor = wantsLessMotion.matches ? 1 : Math.min(1, delta * 9);
      this.camX += (this.targetCamX - this.camX) * factor;

      // Rolling ladder motion
      const lDiff = this.ladderTarget - this.ladderX;
      if (Math.abs(lDiff) > 0.3) this.ladderX += lDiff * Math.min(1, delta * 4.5);

      // Mirror face bounce
      if (this.faceAnim > 0) this.faceAnim = Math.max(0, this.faceAnim - delta);

      // Corner spider gentle bob
      if (this.spiderScared > 0) {
        this.spiderScared = Math.max(0, this.spiderScared - delta);
        this.spiderY += (6 - this.spiderY) * Math.min(1, delta * 8);
      } else if (!wantsLessMotion.matches) {
        const targetY = 17 + Math.sin(this.time * 0.9) * 5;
        this.spiderY += (targetY - this.spiderY) * Math.min(1, delta * 3);
      }

      // Tour visitors & curator
      if (!wantsLessMotion.matches) {
        this.tourists.forEach((t) => t.update(delta));
        this.curator?.update(delta);
      }

      // Active bay highlight
      const centerW = this.camX + this.viewCenterOffset();
      const activeBay = centerW < 245 ? 'gifts' : centerW > 380 ? 'finds' : 'rotunda';
      this.bayButtons.forEach(({ id, btn }) => btn.setAttribute('aria-pressed', String(id === activeBay)));

      // Update inspection turntable & joke animation
      if (this.inspect) {
        this.inspect.time += delta;
        this.inspect.joke += delta;
        if (this.inspect.spin > 0) this.inspect.spin = Math.max(0, this.inspect.spin - delta);
        this.drawInspect();
      }
    }

    // ---- rendering the panoramic tower room
    draw() {
      const { painter } = this;
      const cam = Math.round(this.camX);
      const low = wantsLessMotion.matches;

      // 1. Background panoramic wall, shelves, windows, mirror frame (slice only visible viewport!)
      const srcX = clamp(cam, 0, Math.max(0, this.worldW - 1));
      const dstX = (srcX - cam) * ROOM_SCALE;
      const srcW = Math.min(VIEW.width - (srcX - cam), this.worldW - srcX);
      if (srcX > cam) painter.rect(0, CEIL_TOP, srcX - cam, PLACE_HEIGHT, wood[0]);
      if (srcW > 0) {
        painter.context.drawImage(this.scene.canvas, srcX, 0, srcW, PLACE_HEIGHT, Math.round(dstX), 0, Math.round(srcW * ROOM_SCALE), PLACE_HEIGHT * ROOM_SCALE);
      }
      if (srcX - cam + srcW < VIEW.width) painter.rect(srcX - cam + srcW, CEIL_TOP, VIEW.width, PLACE_HEIGHT, wood[0]);

      // 2. Old Kings' Portraits flanking the mirror
      for (const anc of this.ancestors) {
        const sx = anc.x - cam;
        if (sx < -30 || sx > VIEW.width + 10) continue;
        painter.stamp(anc.frame, sx, anc.y);
      }

      // 3. The King inside the Big Dusty Mirror!
      const mx = MIRROR_X - cam;
      if (mx > -25 && mx < VIEW.width + 25) {
        const bob = low ? 0 : Math.sin(this.time * 2.1) * 0.5;
        const bounce = low ? 0 : arch(shareOf(0.45 - this.faceAnim, 0, 0.45)) * 2.5;
        painter.within(mx - 12, MIRROR_Y + 9, 24, 30, () => {
          painter.stamp(this.mirrorKings[this.faceIndex], mx - 12, MIRROR_Y + 13 - bounce + bob);
        });
        // Dust on the mirror glass if not cleaned yet
        if (this.dustSpots.some((d) => d.isMirror)) {
          painter.faded(0.85, () => {
            painter.stamp(this.dustPatches[0], mx - 11, MIRROR_Y + 13);
            painter.stamp(this.dustPatches[2], mx - 9, MIRROR_Y + 26);
          });
        }
      }

      // 4. Rolling brass library ladder (behind trophies on lower floor, in front of wall)
      const lx = this.ladderX - cam - 8;
      if (lx > -20 && lx < VIEW.width + 20) {
        painter.stamp(this.ladder, lx, 38);
      }

      // 5. All shelves' cushions, trophies (or dust silhouettes), and glass cases
      for (const slot of this.slots) {
        const sx = slot.x - cam;
        if (sx < -24 || sx > VIEW.width + 24) continue;
        const isHover = !this.dusterOn && !this.inspect && this.hoverSlot === slot;
        const lift = isHover ? (low ? 1 : 1.5 + Math.sin(this.time * 6) * 0.6) : 0;

        // Velvet cushion under each slot
        painter.stamp(this.cushions[slot.item.cushion] ?? this.cushions.red, sx - 11, slot.y - 5);

        if (slot.item.found) {
          const sprite = this.sprites.get(slot.item.key);
          // Subtle living idle micro-motion for special items
          let dx = 0;
          let dy = 0;
          if (!low) {
            if (slot.item.joke === 'cheese' && Math.floor(this.time * 0.8 + slot.index) % 7 === 0) dx = Math.sin(this.time * 12) * 0.7;
            if (slot.item.joke === 'bell' && Math.floor(this.time * 0.7 + slot.index) % 9 === 0) dx = Math.sin(this.time * 14) * 0.6;
            if (slot.item.joke === 'lantern') painter.faded(0.45 + 0.25 * Math.sin(this.time * 3.2), () => painter.stamp(this.glow, sx - 12, slot.y - 24));
          }
          painter.stamp(sprite, sx - 11 + dx, slot.y - 21 - lift + dy);
          // Subtle sparkle glint on hover
          if (isHover) painter.stamp(this.sparkStar, sx + 4, slot.y - 24 - lift);
        } else {
          // Dust shape of what could stand here
          const ghost = this.ghosts.get(slot.item.key);
          painter.faded(isHover ? 0.8 : 0.55, () => painter.stamp(ghost, sx - 11, slot.y - 21));
        }

        // Glass case covering lower-tier pedestals
        if (slot.tier === 2) {
          painter.stamp(this.glassCase, sx - 13, slot.y - 22);
        }
      }

      // 6. Dusty spots & sleeping dust bunnies
      for (const spot of this.dustSpots) {
        if (spot.isMirror) continue;
        const sx = spot.x - cam;
        if (sx < -20 || sx > VIEW.width + 20) continue;
        painter.faded(0.8, () => painter.stamp(this.dustPatches[spot.slot.index % 4], sx - 11, spot.y - 3));
        if (spot.bunny) {
          const frame = low ? 0 : (Math.floor(this.time * 1.4 + spot.slot.index) % 6 === 0 ? 1 : 0);
          painter.stamp(this.dustBunnies[frame], sx - 6, spot.y - 9);
        }
      }

      // 7. Tiny friendly spider in the upper west corner
      const spiderX = 44 - cam;
      if (spiderX > -10 && spiderX < VIEW.width + 10) {
        painter.rect(spiderX, 2, 1, Math.max(1, Math.round(this.spiderY - 2)), plaster[4]);
        painter.rect(spiderX - 2, this.spiderY, 5, 3, black[1]);
        painter.rect(spiderX - 1, this.spiderY + 1, 1, 1, white[4]);
        painter.rect(spiderX + 1, this.spiderY + 1, 1, 1, white[4]);
      }

      // 8. Warm diagonal sunbeams & floating golden dust motes from the two tower windows
      WINDOW_XS.forEach((wx, wIdx) => {
        const sx = wx - cam;
        if (sx < -60 || sx > VIEW.width + 60) return;
        painter.faded(0.11, () => {
          for (let row = 0; row < 76; row += 2) {
            const left = sx - 12 + row * 0.42;
            const width = 24 + row * 0.18;
            painter.rect(left, 18 + row, width, 2, gold[4]);
          }
        });
        // Floating dust motes drifting lazily in the beam
        for (let i = 0; i < 14; i += 1) {
          const seed = wIdx * 31 + i;
          const t = low ? 0 : this.time * (0.25 + noiseAt(seed, 3) * 0.35);
          const prog = (noiseAt(seed, 1) + t * 0.15) % 1;
          const my = 20 + prog * 70;
          const mx2 = sx - 8 + prog * 34 + Math.sin(t * 2 + seed) * 3 + (noiseAt(seed, 2) - 0.5) * 18;
          const alpha = 0.25 + 0.45 * arch(prog);
          painter.faded(alpha, () => painter.rect(mx2, my, 1, 1, i % 3 ? gold[4] : white[4]));
        }
      });

      // 9. Tour visitors & curator strolling along the velvet runner
      const walkers = [...this.tourists, ...(this.curator ? [this.curator] : [])].sort((a, b) => a.y - b.y);
      for (const person of walkers) {
        const sx = person.x - cam;
        if (sx < -24 || sx > VIEW.width + 24) continue;
        drawShadow(painter, sx, person.y, 7, 0.26);
        const pose = person.pose();
        const sprite = personSprite(person.look, pose, person.flipped, 1);
        stampPerson(painter, sprite, sx, person.y, { sink: pose.legs === 'stride' ? 1 : 0 });
      }

      // 10. Sparks & dust puffs
      this.drawSparks();

      // 11. Feather duster tool following pointer when active
      if (this.dusterOn && this.pointer.inside && !this.inspect) {
        const tilt = low ? 0 : Math.round(Math.sin(this.time * 12));
        painter.stamp(this.dusters[tilt + 1], this.pointer.x - 14, this.pointer.y - 6);
      }
    }

    // ---- animated close-up turntable & joke renderer for the inspection panel
    drawInspect() {
      const { slot, time, spin, joke } = this.inspect;
      const ctx = this.inspectCtx;
      const low = wantsLessMotion.matches;
      const w = 72;
      const h = 58;
      ctx.clearRect(0, 0, w, h);

      // Warm showcase backdrop with subtle sunburst stripes
      ctx.fillStyle = warm[0];
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = warm[1];
      ctx.fillRect(2, 2, w - 4, h - 4);
      ctx.fillStyle = plaster[2];
      ctx.fillRect(3, 3, w - 6, h - 18);
      // Warm diagonal light band
      ctx.fillStyle = plaster[3];
      for (let y = 3; y < h - 15; y += 1) {
        ctx.fillRect(10 + Math.floor((y - 3) * 0.45), y, 22, 1);
      }
      // Shelf floor
      ctx.fillStyle = wood[2];
      ctx.fillRect(2, h - 15, w - 4, 13);
      ctx.fillStyle = wood[4];
      ctx.fillRect(2, h - 15, w - 4, 2);

      // Velvet cushion in center (scaled 2x)
      const cushion = this.cushions[slot.item.cushion] ?? this.cushions.red;
      ctx.drawImage(cushion.canvas, 14, 34, cushion.width * 2, cushion.height * 2);

      // Compute turntable scaleX and joke offsets
      const sprite = this.sprites.get(slot.item.key);
      let scaleX = 1;
      let ox = 0;
      let oy = 0;
      const kind = slot.item.joke;
      if (!low && spin > 0) {
        const p = 1 - spin / 0.55;
        scaleX = Math.cos(p * Math.PI * 2);
        oy -= Math.round(arch(p) * 5);
      } else if (!low) {
        // Joke animation beats!
        if (kind === 'helmet' && joke > 0.15 && joke < 1.1) {
          if (joke < 0.35) ox = Math.sin(joke * 50) * 1.5; // tickle shiver
          else if (joke < 0.75) {
            const p = (joke - 0.35) / 0.4;
            oy -= Math.round(arch(p) * 9); // ACHOO hop!
          }
        } else if (kind === 'cheese') {
          ox = Math.round(Math.sin(joke * 5) * 4);
          oy = -Math.abs(Math.round(Math.sin(joke * 10) * 2));
        } else if (kind === 'bell' && joke < 1.2) {
          ox = Math.round(Math.sin(joke * 18) * 3 * (1 - joke / 1.2));
        } else if (kind === 'fish' && joke < 1.1) {
          oy = -Math.round(arch((joke * 2) % 1) * 6);
          ox = Math.round(Math.sin(joke * 16) * 2);
        } else if (kind === 'boot') {
          oy = -Math.round(Math.abs(Math.sin(joke * 7)) * 3);
        } else if (kind === 'cat') {
          oy = Math.round(Math.sin(joke * 3) * 1);
        } else {
          oy = -Math.round(Math.sin(time * 2.5) * 1);
        }
      }

      // Draw trophy sprite at 2x pixel scale (with crisp horizontal flip for turntable)
      const drawW = Math.max(2, Math.round(Math.abs(scaleX) * sprite.width * 2));
      const drawH = sprite.height * 2;
      const cx = Math.round(w / 2 + ox);
      const topY = Math.round(40 - drawH + oy);
      ctx.save();
      ctx.translate(cx, topY);
      if (scaleX < 0) ctx.scale(-1, 1);
      ctx.drawImage(sprite.canvas, -Math.floor(drawW / 2), 0, drawW, drawH);
      ctx.restore();

      // Joke-specific pixel overlays!
      if (!low) {
        if (kind === 'portrait' && spin <= 0) {
          // The portrait's eyes shift cleanly inside the painted face to look away from the king!
          const shift = Math.sin(joke * 2.4) > 0 ? 2 : -2;
          ctx.fillStyle = skin[3];
          ctx.fillRect(32, 22, 10, 2);
          ctx.fillStyle = OUTLINE;
          ctx.fillRect(34 + shift, 22, 2, 2);
          ctx.fillRect(38 + shift, 22, 2, 2);
        } else if (kind === 'helmet' && joke > 0.35 && joke < 0.95) {
          // Sneeze puffs!
          const p = (joke - 0.35) / 0.6;
          ctx.fillStyle = white[4];
          ctx.fillRect(Math.round(42 + p * 16), Math.round(20 - p * 5), 4, 4);
          ctx.fillRect(Math.round(46 + p * 12), Math.round(26 + p * 2), 3, 3);
        } else if (kind === 'beehive') {
          // Tiny circling bee
          const bx = Math.round(36 + Math.cos(time * 4.5) * 18);
          const by = Math.round(16 + Math.sin(time * 4.5) * 6);
          ctx.fillStyle = gold[4];
          ctx.fillRect(bx, by, 3, 2);
          ctx.fillStyle = OUTLINE;
          ctx.fillRect(bx + 1, by, 1, 2);
          ctx.fillStyle = white[4];
          ctx.fillRect(bx + 1, by - 1, 2, 1);
        } else if ((kind === 'lute' || kind === 'stump') && joke < 1.8) {
          // Floating musical notes
          for (let i = 0; i < 3; i += 1) {
            const p = (time * 0.7 + i * 0.33) % 1;
            const nx = Math.round(28 + i * 9 + Math.sin(p * 6) * 2);
            const ny = Math.round(26 - p * 18);
            ctx.fillStyle = i % 2 ? gold[4] : red[3];
            ctx.fillRect(nx, ny, 2, 2);
            ctx.fillRect(nx + 1, ny - 4, 1, 4);
            ctx.fillRect(nx + 1, ny - 4, 3, 1);
          }
        } else if ((kind === 'chest' || kind === 'curio' || kind === 'key' || kind === 'flower') && joke < 1.3) {
          // Golden sparkles
          for (let i = 0; i < 4; i += 1) {
            const p = shareOf(joke, i * 0.14, 0.55);
            if (p <= 0 || p >= 1) continue;
            const sx2 = Math.round(18 + i * 12);
            const sy2 = Math.round(18 - p * 10 + (i % 2) * 5);
            ctx.fillStyle = p < 0.5 ? white[4] : gold[4];
            ctx.fillRect(sx2 - 1, sy2, 3, 1);
            ctx.fillRect(sx2, sy2 - 1, 1, 3);
          }
        } else if (kind === 'pot' || kind === 'loaf' || kind === 'house' || kind === 'mug') {
          // Cozy rising steam / foam bubbles
          for (let i = 0; i < 3; i += 1) {
            const p = (time * 0.65 + i * 0.33) % 1;
            ctx.fillStyle = white[4];
            ctx.fillRect(Math.round(31 + i * 5 + Math.sin(p * 5) * 2), Math.round(20 - p * 14), 2, 2);
          }
        } else if (kind === 'nest' && joke > 0.15 && joke < 1.2) {
          // Tiny beak pops up and chirps!
          ctx.fillStyle = gold[4];
          ctx.fillRect(35, 16, 4, 2);
          ctx.fillStyle = orange[3];
          ctx.fillRect(39, 16, 2, 2);
        } else if (kind === 'pumpkin' && joke > 0.2 && joke < 1.2) {
          // Tiny glowing eyes inside the pumpkin's door
          ctx.fillStyle = OUTLINE;
          ctx.fillRect(33, 24, 6, 8);
          ctx.fillStyle = gold[4];
          ctx.fillRect(34, 27, 1, 1);
          ctx.fillRect(37, 27, 1, 1);
        }
      }
    }
  }

  ROOMS.trophies = TrophyPlace;
}
