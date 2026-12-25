// The decree of the day: Alden the Scribe brings the custom on day 5. Each morning a scroll offers three decrees;
// twenty-four of the thirty-six can be seen or heard in the hall, and all thirty-six move the kingdom's numbers honestly.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const COOLDOWN_DAYS = 10;
  const REST_DAYS = 4; // between two mornings with new decrees
  const NOTICE_SPOT = { x: 64, y: 38, width: 10, height: 14 }; // on the wall between throne and window 4
  const KING_CROWN_OFFSET = { x: -12, y: -38 }; // matches King.draw in king.js

  // ---- small pixel-art drawing helpers (same squares and colours as the rest of the game)
  const INK = {
    o: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    a: P.orange[3], A: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    l: P.leaf[3], L: P.leaf[4], k: P.leaf[2], K: P.leaf[1],
    p: P.rose[3], P: P.rose[2], i: P.rose[4],
    t: P.wood[3], T: P.wood[4], u: P.wood[2], U: P.wood[1],
    f: P.plaster[3], F: P.plaster[4], e: P.plaster[2], E: P.plaster[1],
    s: P.stone[3], S: P.stone[4], d: P.stone[2], D: P.stone[1],
    n: P.black[2], N: P.black[1], z: P.purple[2], Z: P.purple[3],
  };

  const mapLayer = (rows, extra) => {
    const width = Math.max(...rows.map((row) => row.length));
    const layer = new PixelLayer(width + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, extra ? { ...INK, ...extra } : INK, 1, 1));
    return layer;
  };

  const iconLayer = (draw) => {
    const layer = new PixelLayer(22, 18);
    layer.outlined(draw);
    return layer;
  };

  const iconImg = (draw) => pictureOf(iconLayer(draw));

  // ---- Alden the Scribe: blue-and-gold cap, spectacles, scroll quiver on back, feathered quill
  HATS.decreeScribeCap = (brush) => {
    brush(1, -2, 10, 4, P.blue[2]);
    brush(2, -3, 7, 2, P.blue[3]);
    brush(0, 1, 12, 1, P.gold[3]);
    brush(2, -2, 3, 1, P.blue[4]);
    brush(9, -4, 2, 4, WHITE);
    brush(10, -5, 1, 2, P.plaster[4]);
  };
  ITEMS.decreeQuill = (layer, x, y, side) => {
    const brush = itemBrush(layer, x, y, side);
    brushRows(brush, [
      '.....WW', '....WWw', '...Www.', '..wWW..', '.wWW...', '..y....', '.y.....', 'o......',
    ], INK, 11, 5);
    brushRows(brush, [
      'FFFFF', 'FeeeF', 'FrrFF', 'FFFFe', 'eeeee',
    ], INK, 10, 13);
  };
  const SCRIBE_LOOK = {
    id: 'scribe-alden',
    skin: 'light',
    hair: 'grey',
    top: 'blue',
    legs: 'black',
    hat: 'decreeScribeCap',
    item: 'decreeQuill',
    face(brush) {
      brush(4, 4, 3, 1, P.gold[3]);
      brush(8, 4, 3, 1, P.gold[3]);
      brush(4, 7, 3, 1, P.gold[3]);
      brush(8, 7, 3, 1, P.gold[3]);
      brush(7, 5, 1, 1, P.gold[2]);
      brush(3, 5, 1, 2, P.gold[2]);
      brush(10, 5, 1, 2, P.gold[2]);
    },
    back(brush) {
      brushRows(brush, [
        '..FF..', '.FrrF.', 'ttFFtt', 'tTtttu', 'tTtttu', 'tTtttu', 'tTtttu', 'uuuuuu',
      ], INK, -5, 6);
    },
    front(brush) {
      brush(4, 11, 4, 7, P.gold[3]);
      brush(5, 11, 2, 7, P.gold[4]);
      brush(3, 16, 6, 1, P.brown[1]);
      brush(5, 16, 2, 1, P.gold[4]);
    },
  };
  const SCRIBE_PERSON = {
    name: 'Alden the Scribe',
    voice: 'quill',
    tone: -5.6,
    mark: 'scroll',
    rank: 'court',
    look: SCRIBE_LOOK,
  };

  // ---- small helpers for visitor bonus maths (never mutating the original object)
  const addVisitor = (change, delta) => {
    const out = { ...change };
    Object.entries(delta).forEach(([key, amount]) => {
      out[key] = (out[key] ?? 0) + amount;
      if (out[key] === 0) delete out[key];
    });
    return out;
  };
  const yesAdd = (delta) => (change, { accepted }) => (accepted && change ? addVisitor(change, delta) : change);
  const noAdd = (delta) => (change, { accepted }) => (!accepted ? addVisitor(change ?? {}, delta) : change);

  // ---- 36 decrees (24 visible/audible in the hall + 12 clever rules)
  const DECREES = [
    // --- 24 visible or audible in the hall
    {
      id: 'hop', name: 'Hopping Day', visible: true,
      line: 'Everybody hops instead of walking today.',
      effectText: 'It is so funny that people move here. Hopping makes hungry, too.',
      bonuses: { visitor: yesAdd({ people: 1, bread: -1 }) },
      news: 'Half the village still hops to the bakery after dusk.',
      icon(part) {
        part.map(['....yy....', '...yyyy...', '..yy..yy..', '....yy....', '..bb..bb..', '.bb....bb.'], INK, 6, 2);
        part.map(['.tTTt...tTTt.', 'tTTTTt.tTTTTt', 'uuuuuu.uuuuuu'], INK, 4, 11);
      },
    },
    {
      id: 'upside-hats', name: 'Upside-Down Hats', visible: true,
      line: 'All hats and crowns are worn upside down.',
      effectText: 'Coins fall out of the hats. The bakers cannot see their ovens.',
      bonuses: { visitor: yesAdd({ gold: 1, bread: -1 }) },
      followUp: {
        words: 'Your Majesty, coins fell out of every upside-down hat! May I sweep them up?',
        thanks: 'A shiny harvest! Not a single penny left on the stones.',
        sorry: 'Then the pigeons will be very rich by noon.',
        change: { gold: 6, people: 1 },
        changeIfRefused: { people: 2 },
        news: 'Alden swept six shiny coins from the castle courtyard.',
      },
      icon(part) {
        part.map([
          'rrrrrrrrrrrr', '.RRrrrrrrRR.', '..RRrrrrRR..', '...RRrrRR...', '....YYYY....', '....gYYg....', '.....gg.....',
        ], INK, 5, 5);
      },
    },
    {
      id: 'size-order', name: 'Order of Size', visible: true,
      line: 'The queue lines up from shortest to tallest.',
      effectText: 'The tall people in front can reach the best trees.',
      bonuses: { forest: (amount) => Math.ceil(amount * 1.25 - 1e-9) },
      icon(part) {
        part.map([
          '............tt', '............Tu', '......bb....tu', '......BB....Tu', '..rr..bb....tu', '..RR..bb....Tu', '..rr..bb....tu',
        ], INK, 4, 5);
        part.rect(3, 13, 15, 2, P.wood[2]);
      },
    },
    {
      id: 'whisper', name: 'Whispering Only', visible: true,
      line: 'Nobody may speak above a whisper today.',
      effectText: 'Whoever whispers eats less.',
      bonuses: { supper: (amount) => Math.max(0, amount - 2) },
      icon(part) {
        part.map([
          '..FFFFFFF...', '.FFFFFFFFF..', 'FFsFFsFFsFF.', 'FFFFFFFFFFF.', '.FFFFFFFFF..', '...FF.......', '..F.........',
        ], INK, 5, 4);
      },
    },
    {
      id: 'bubbles', name: 'Soap Bubble Day', visible: true,
      line: 'Soap bubbles float through the whole hall.',
      effectText: 'The guests at the inn want to stay for ever.',
      bonuses: { inn: (amount) => Math.ceil(amount * 1.3 - 1e-9) },
      icon(part) {
        part.blob(8, 10, 5, 5, P.blue, 0.25);
        part.dot(6, 8, WHITE);
        part.dot(7, 8, WHITE);
        part.blob(15, 6, 3.5, 3.5, P.rose, 0.25);
        part.dot(14, 5, WHITE);
      },
    },
    {
      id: 'opposite', name: 'Opposite Day', visible: true,
      line: 'Accept and Refuse swap places on the bubble.',
      effectText: 'People pay to see it. Some are lost for good.',
      bonuses: { visitor: yesAdd({ gold: 2, people: -1 }) },
      icon(part) {
        part.map([
          '...ll.......', '..lll.......', '.lllllllll..', '..lll.......', '...ll.......', '.......rr...', '.......rrr..', '..rrrrrrrrr.', '.......rrr..', '.......rr...',
        ], INK, 5, 4);
      },
    },
    {
      id: 'cushions', name: 'Bring a Cushion', visible: true,
      line: 'Everybody brings a soft velvet cushion.',
      effectText: 'Whoever is sent home leaves his cushion money.',
      bonuses: { visitor: noAdd({ gold: 1 }) },
      news: 'Nobody wanted to stand up again after Cushion Day.',
      icon(part) {
        part.map([
          'y..rrrrrrrr..y', '.yrRRRRRRRRry.', '.rrrrrrrrrrrr.', '.rRRRRRRRRRRr.', 'y.qqqqqqqqqq.y',
        ], INK, 4, 7);
      },
    },
    {
      id: 'goose-knights', name: 'Goose Knights', visible: true,
      line: 'All geese wear shining helmets in the hall.',
      effectText: 'People come for the geese. Helmets for geese are not cheap.',
      bonuses: { visitor: yesAdd({ people: 1, gold: -1 }) },
      followUp: {
        words: 'Sir Honks-a-Lot refuses to take off his helmet, Your Majesty! May we build him a perch?',
        thanks: 'He saluted with both wings. Truly a noble bird.',
        sorry: 'Then he shall keep marching on the royal rug.',
        change: { wood: -2, people: 5 },
        changeIfRefused: { gold: 2 },
        news: 'Sir Honks-a-Lot got a wooden perch by the gate.',
      },
      icon(part) {
        part.map([
          '....rr......', '...sSSs.....', '...sSSs.....', '...WWoWaa...', '...WWWW.....', '..WWWWWWw...', '.WWWWWWWWw..', '..wwwwwww...', '....a..a....',
        ], INK, 5, 4);
      },
    },
    {
      id: 'candlelight', name: 'Candlelight Only', visible: true,
      line: 'The hall is lit only by warm flickering candles.',
      effectText: 'The lamps in the cellar last longer, and love makes people generous.',
      bonuses: {
        cellar: (amount) => Math.ceil(amount * 1.3 - 1e-9),
        visitor: yesAdd({ gold: 1 }),
      },
      news: 'The candle maker bought a small boat after Candlelight Day.',
      icon(part) {
        part.map([
          '....Y....', '...Yaa...', '...aYa...', '....o....', '...FFF...', '...FFe...', '...FFe...', '...FFe...', '..gyyyg..', '.ggggggg.',
        ], INK, 6, 3);
      },
    },
    {
      id: 'paper-crown', name: 'Paper Crown Day', visible: true,
      line: 'The king wears a folded paper crown today.',
      effectText: 'Everybody wants to live where everybody is a king. Paper costs a little.',
      bonuses: { visitor: yesAdd({ people: 2, gold: -1 }) },
      followUp: {
        words: 'Children folded two hundred paper crowns, Your Majesty! May we hang them in town?',
        thanks: 'Every rooftop now looks a little bit royal!',
        sorry: 'Then they will crown the village ducks instead.',
        change: { gold: -2, people: 6 },
        changeIfRefused: { bread: 2 },
        news: 'Paper crowns fluttered from every window in town.',
      },
      icon(part) {
        part.map([
          '..F....FF....F..', '..FF..FFFF..FF..', '.FFFFFFFFFFFFFF.', '.FFFeFFrFFFeFFF.', '.eeeeeeeeeeeeee.',
        ], INK, 3, 6);
      },
    },
    {
      id: 'music-walk', name: 'March to Music', visible: true,
      line: 'Everybody marches to bright lute notes.',
      effectText: 'They march to the inn, and they pay the band.',
      bonuses: {
        inn: (amount) => Math.ceil(amount * 1.25 - 1e-9),
        visitor: yesAdd({ gold: 1 }),
      },
      icon(part) {
        part.map([
          '....yyyyyy', '....yyyyyy', '....yy..yy', '....yy..yy', '....yy..yy', '..yyyy..yy', '.yyyyy.yyy', '..yyy..yyy',
        ], INK, 5, 4);
      },
    },
    {
      id: 'no-e', name: 'No Letter E', visible: true,
      line: 'Nobody may say that fifth glyph in this hall.',
      effectText: 'It is so hard that people pay to talk. The baker forgets his bread over it.',
      bonuses: { visitor: yesAdd({ gold: 2, bread: -1 }) },
      news: 'A bard sang a song without that fifth glyph. Two dogs clapped.',
      icon(part) {
        part.map([
          'rrrrr..rrr', 'rr....r...r', 'rrrr..r.o.r', 'rr....r...r', 'rrrrr..rrr',
        ], INK, 5, 6);
      },
    },
    {
      id: 'confetti', name: 'Confetti Shower', visible: true,
      line: 'Coloured paper rains through the hall all day.',
      effectText: 'The cook sings and bakes, and people like to stay.',
      bonuses: {
        kitchen: (amount) => Math.ceil(amount * 1.2 - 1e-9),
        visitor: yesAdd({ people: 1 }),
      },
      icon(part) {
        [[4, 4, P.red[3]], [9, 3, P.gold[3]], [14, 5, P.blue[3]], [6, 9, P.leaf[3]], [12, 9, P.rose[3]], [16, 11, P.gold[4]], [5, 13, P.blue[4]], [11, 13, P.red[3]]].forEach(([x, y, c]) => {
          part.rect(x, y, 2, 2, c);
        });
      },
    },
    {
      id: 'silly-hats', name: 'Teapot Hat Day', visible: true,
      line: 'Everybody balances a teacup on their head.',
      effectText: 'With so much tea the cook bakes more bread.',
      bonuses: { kitchen: (amount) => Math.ceil(amount * 1.3 - 1e-9) },
      followUp: {
        words: 'People still wear teacups on their heads and spill tea! Shall we hand out dry towels?',
        thanks: 'Dry heads and happy tea drinkers across the realm!',
        sorry: 'At least everybody smells faintly of chamomile.',
        change: { gold: -3, bread: 5, people: 3 },
        changeIfRefused: { gold: 2 },
        news: 'Tea towels sold out before breakfast.',
      },
      icon(part) {
        part.map([
          '...W..W....', '..bbbbbbb..', '..bWWbWWbb.', '..bbbbbb.b.', '...bbbbb.b.', '..bbbbbbb..', '.WWWWWWWWW.',
        ], INK, 5, 5);
      },
    },
    {
      id: 'giant-bows', name: 'Deep Bow Day', visible: true,
      line: 'Every guest bows low to the floor.',
      effectText: 'Whoever bows low is kind, and pays. Some heads hit the tables.',
      bonuses: { visitor: yesAdd({ gold: 1, people: 1, wood: -1 }) },
      icon(part) {
        part.map([
          '.....yyyy...', '....yyyyyy..', '...bBBBBbbb.', '..bBBBBBBb..', '..bb....bb..', '.tt......tt.',
        ], INK, 5, 6);
      },
    },
    {
      id: 'sparkle-floor', name: 'Polished Floor', visible: true,
      line: 'The floor is waxed so guests glide right in.',
      effectText: 'Everything goes faster now, even the ships.',
      bonuses: {
        ships: (amount) => amount + 2,
        visitor: yesAdd({ gold: 1 }),
      },
      icon(part) {
        part.map([
          '....W.......', '...WWW....Y.', '....W....YYY', '..........Y.', '.cccccccccc.', 'bbbbbbbbbbbb',
        ], INK, 4, 5);
      },
    },
    {
      id: 'flower-day', name: 'Flower Garlands', visible: true,
      line: 'Fresh garlands hang across the hall.',
      effectText: 'Everything grows better, in the garden and in the oven.',
      bonuses: {
        garden: (amount) => Math.ceil(amount * 1.25 - 1e-9),
        kitchen: (amount) => Math.ceil(amount * 1.25 - 1e-9),
      },
      icon(part) {
        part.map([
          'l............l', 'll...rr.....ll', '.ll.rYr.pp.ll.', '..ll.r.pYp.l..', '...lll.ll.l...', '.....llll.....',
        ], INK, 4, 6);
      },
    },
    {
      id: 'tiny-voices', name: 'Squeaky Voices', visible: true,
      line: 'Everybody speaks in a tiny, squeaky voice.',
      effectText: 'Not even a no sounds bad now. People like that.',
      bonuses: { visitor: noAdd({ people: 1 }) },
      icon(part) {
        part.map([
          '......yy...', '....y.yy...', '...yy.yy.y.', '..yyy....yy', '...yy.y....', '....y......',
        ], INK, 5, 6);
      },
    },
    {
      id: 'booming-voices', name: 'Royal Echo Day', visible: true,
      line: 'Every voice booms deep and echoes twice.',
      effectText: 'A loud yes makes people pay. It breaks a chair now and then.',
      bonuses: { visitor: yesAdd({ gold: 2, wood: -1 }) },
      icon(part) {
        part.map([
          '......y...y.', '.....y...y..', '..yy..y...y.', '.yyy..y...y.', '..yy..y...y.', '.....y...y..', '......y...y.',
        ], INK, 4, 5);
      },
    },
    {
      id: 'red-carpet', name: 'Grand Red Carpet', visible: true,
      line: 'A plush golden-trimmed carpet fills the hall.',
      effectText: 'Whoever walks on red pays like a lord. And he eats like one.',
      bonuses: { visitor: yesAdd({ gold: 2, bread: -1 }) },
      icon(part) {
        part.map([
          '...yyyyyyyyyy...', '..yRRRRRRRRRRy..', '.yRRRRyyyyRRRRy.', 'yRRRRRyyyyRRRRRy', 'yyyyyyyyyyyyyyyy',
        ], INK, 3, 6);
      },
    },
    {
      id: 'umbrellas', name: 'Indoor Umbrellas', visible: true,
      line: 'Everybody holds a bright umbrella inside.',
      effectText: 'Everybody leaves his old umbrella here. Wood is wood. The cloakroom costs a little.',
      bonuses: { visitor: yesAdd({ wood: 1, gold: -1 }) },
      icon(part) {
        part.map([
          '.....rr.....', '...rrWWrr...', '.rrWWrrWWrr.', 'rWWrrWWrrWWr', '.....tt.....', '.....tt.....', '.....tt.t...', '......tt....',
        ], INK, 5, 4);
      },
    },
    {
      id: 'butterflies', name: 'Butterfly Hall', visible: true,
      line: 'Painted butterflies flutter round the hall.',
      effectText: 'People look up, forget their supper, and want to stay.',
      bonuses: {
        supper: (amount) => Math.max(0, amount - 1),
        visitor: yesAdd({ people: 1 }),
      },
      icon(part) {
        part.map([
          '.yy.....yy.', 'yYYy.o.yYYy', 'yYYy.o.yYYy', '.yyp.o.pyy.', '..pp.o.pp..',
        ], INK, 5, 6);
      },
    },
    {
      id: 'backwards-day', name: 'Face the Door', visible: true,
      line: 'Waiting guests face away until their turn.',
      effectText: 'The woodcutters see the trees behind them, too.',
      bonuses: { forest: (amount) => Math.ceil(amount * 1.2 - 1e-9) },
      icon(part) {
        part.map([
          '....bb....', '...bbbb...', '..bbbbbb..', '....bb....', '..rrrrrr..', '...rrrr...', '....rr....',
        ], INK, 6, 5);
      },
    },
    {
      id: 'snow-globe', name: 'Paper Snowflakes', visible: true,
      line: 'Cut paper snowflakes drift through the hall.',
      effectText: 'It looks so cold that guests ask for smaller loaves.',
      bonuses: {
        visitor: (change, { accepted }) => (accepted && change?.bread < 0 ? addVisitor(change, { bread: 1 }) : change),
      },
      icon(part) {
        part.map([
          '....W....', '.W..W..W.', '..W.W.W..', 'WWWWcWWWW', '..W.W.W..', '.W..W..W.', '....W....',
        ], INK, 6, 5);
      },
    },

    // --- 12 clever small-rule decrees
    {
      id: 'baker-bonus', name: 'Warm Crust Day', visible: false,
      line: 'Bakers pass out extra crusts across town.',
      effectText: 'The oven works harder, and the town eats more.',
      bonuses: {
        kitchen: (amount) => Math.ceil(amount * 1.35 - 1e-9),
        supper: (amount) => amount + 1,
      },
      icon(part) {
        part.blob(11, 10, 7, 5, P.orange, 0.12);
        [7, 11, 14].forEach((x) => part.rect(x, 7, 1, 3, P.gold[4]));
      },
    },
    {
      id: 'timber-tax', name: 'Spare Plank Day', visible: false,
      line: 'Every accepted guest drops off a spare plank.',
      effectText: 'Every guest brings some wood, and you pay his porter.',
      bonuses: { visitor: yesAdd({ wood: 1, gold: -1 }) },
      icon(part) {
        part.rect(3, 6, 15, 6, P.wood[2]);
        part.rect(3, 6, 15, 2, P.wood[3]);
        part.rect(3, 6, 3, 6, P.wood[4]);
      },
    },
    {
      id: 'kind-no', name: 'Biscuit Refusals', visible: false,
      line: 'Every refusal comes with a kind biscuit.',
      effectText: 'Whoever gets a no gets a biscuit, too. Nobody goes away angry.',
      bonuses: { visitor: noAdd({ people: 1, bread: -1 }) },
      icon(part) {
        part.blob(11, 9, 6, 5, P.gold, 0.05);
        [[9, 7], [13, 8], [10, 11], [13, 11]].forEach(([x, y]) => part.dot(x, y, P.brown[1]));
      },
    },
    {
      id: 'generous-yes', name: 'Double Handshake', visible: false,
      line: 'Two firm handshakes sweeten every gold deal.',
      effectText: 'The guests pay more when you shake both their hands. Then they want lunch.',
      bonuses: {
        visitor: (change, { accepted }) => (accepted && change?.gold > 0 ? addVisitor(change, { gold: 2, bread: -1 }) : change),
      },
      icon(part) {
        part.blob(8, 9, 4.5, 4.5, P.gold, 0.15);
        part.blob(14, 9, 4.5, 4.5, P.gold, 0.05);
      },
    },
    {
      id: 'thrift-day', name: 'Penny Pinch Day', visible: false,
      line: 'The king trims one coin from every bill.',
      effectText: 'Everything that guests ask for is a little cheaper.',
      bonuses: {
        visitor: (change, { accepted }) => (accepted && change?.gold < 0 ? addVisitor(change, { gold: 1 }) : change),
      },
      icon(part) {
        part.blob(11, 9, 5.5, 5.5, P.gold, 0.12);
        part.rect(9, 8, 5, 2, P.gold[1]);
      },
    },
    {
      id: 'wood-saver', name: 'Careful Sawing', visible: false,
      line: 'Carpenters waste not a single splinter today.',
      effectText: 'You need less wood, and the forest gives more.',
      bonuses: {
        forest: (amount) => Math.ceil(amount * 1.2 - 1e-9),
        visitor: (change, { accepted }) => (accepted && change?.wood < 0 ? addVisitor(change, { wood: 1 }) : change),
      },
      icon(part) {
        part.map(['tt........', 'ttSSSSSSSS', 'ttssssssss', 'ttd.d.d.d.'], INK, 5, 7);
      },
    },
    {
      id: 'feast-day', name: 'Second Supper', visible: false,
      line: 'Everybody gets a second bowl at supper.',
      effectText: 'The town eats twice tonight. Word gets around.',
      bonuses: { supper: (amount) => amount + 2 },
      onEvening() {
        kingdom.give({ people: 3 }, MORNING_WINDOW);
      },
      icon(part) {
        part.map(['..W..W..W..', '.bbbbbbbbb.', '..bBBBBBb..', '...bbbbb...'], INK, 5, 6);
      },
    },
    {
      id: 'fast-day', name: 'Light Broth Night', visible: false,
      line: 'Clear broth for supper spares the royal pantry.',
      effectText: 'You save bread tonight. Some people walk to the next town for supper.',
      bonuses: {
        supper: (amount) => Math.max(0, amount - 3),
        visitor: (change, { accepted }) => (accepted && change?.people > 0 ? addVisitor(change, { people: -1 }) : change),
      },
      icon(part) {
        part.map(['...sssss...', '..sSSSSSs..', '.sllLLllss.', '..sssssss..'], INK, 5, 7);
      },
    },
    {
      id: 'early-worms', name: 'Early Bird Bait', visible: false,
      line: 'Extra worms wiggle out along the pier.',
      effectText: 'There are more worms for the fishing rod today.',
      bonuses: { worms: (amount) => amount + 3 },
      onPick() {
        if (kingdom.fleet) kingdom.fleet.worms += 3;
      },
      icon(part) {
        part.map(['..pp....', '.pPPp...', '..pp.pp.', '...pPPp.', '....pp..'], INK, 7, 6);
      },
    },
    {
      id: 'fair-wind', name: 'Fair Wind Decree', visible: false,
      line: 'Every banner blows briskly towards the sea.',
      effectText: 'The ships come home fuller tonight.',
      bonuses: { ships: (amount) => amount + 3 },
      icon(part) {
        part.map(['....W.....', '...WWW....', '..WWWWW...', '.WWWWWWW..', '....t.....', '.tttttttt.', '..uuuuuu..'], INK, 6, 4);
      },
    },
    {
      id: 'double-market', name: 'Bargain Bell Day', visible: false,
      line: 'Stalls ring the bell for richer trades.',
      effectText: 'The guests pay a little more, and the lamps in the cellar last longer.',
      bonuses: {
        cellar: (amount) => Math.ceil(amount * 1.2 - 1e-9),
        visitor: (change, { accepted }) => (accepted && change?.gold > 0 ? addVisitor(change, { gold: 1 }) : change),
      },
      icon(part) {
        part.map(['....yy....', '...yYYy...', '..yYYYYy..', '.yYYYYYYy.', 'yyyyyyyyyy', '....gg....'], INK, 6, 5);
      },
    },
    {
      id: 'royal-pardon', name: 'Bread for Timber', visible: false,
      line: 'Visitors trade warm loaves for logs and coins.',
      effectText: 'The guests pay for bread with wood and coins.',
      bonuses: { visitor: yesAdd({ gold: 1, wood: 1, bread: -2 }) },
      icon(part) {
        part.rect(3, 5, 8, 5, P.wood[3]);
        part.rect(3, 5, 8, 1, P.wood[4]);
        part.blob(14, 11, 4, 4, P.gold, 0.1);
      },
    },
  ];

  const DECREE_BY_ID = Object.fromEntries(DECREES.map((decree) => [decree.id, decree]));

  // ---- pre-built pixel-art sprites for visible decrees (built once, zero cost per frame)
  const buildSprites = () => {
    const notice = mapLayer([
      'TTTTTTTT', 'uuuuuuuu', '.FFFFFF.', '.FssssF.', '.FFFFFF.', '.FssssF.', '.FFrrFF.', '.FFrrFF.', '.FFFFFF.', '.eeeeee.', 'TTTTTTTT', 'uuuuuuuu',
    ]);
    const cushion = mapLayer([
      'y..rrrrrrrr..y', '.yrRRRRRRRRry.', '.rrrrrrrrrrrr.', '.rRRRRRRRRRRr.', 'y.qqqqqqqqqq.y',
    ]);
    const paperCrown = mapLayer([
      '..F....FF....F..', '..FF..FFFF..FF..', '.FFFFFFFFFFFFFF.', '.FFFeFFrFFFeFFF.', '.eeeeeeeeeeeeee.',
    ]);
    const kingUpsideCrown = mapLayer([
      'gGGGGGGGGGGg', '.lggggggggG.', '.ggBggRggBG.', '..gg.ggg.gg.', '..g...g...g.',
    ], { g: P.gold[3], G: P.gold[2], l: P.gold[4], B: P.blue[3], R: P.red[3] });
    const teacup = mapLayer([
      '..bbbbbb.', '.bWWbWWbb', '.bbbbbb.b', '..bbbbb.b', 'WWWWWWWWW',
    ]);
    const teapot = mapLayer([
      '....rr....', '..rrWWrr..', 'rrWWrrWWrr', 'r.rrWWrr.r', 'r.rRRRRr.r', '..rrrrrr..',
    ]);
    const gooseStep = [
      mapLayer(['....rr......', '...sSSs.....', '...sSSs.....', '...WWoWaa...', '...WWWW.....', '..sSSWWWw...', '.sSSSWWWWw..', '..ssswwww...', '....a...a...']),
      mapLayer(['....rr......', '...sSSs.....', '...sSSs.....', '...WWoWaa...', '...WWWW.....', '..sSSWWWw...', '.sSSSWWWWw..', '..ssswwww...', '.....a.a....']),
    ];
    const gooseRight = gooseStep.map((src) => {
      const layer = new PixelLayer(src.width, src.height);
      layer.context.translate(src.width, 0);
      layer.context.scale(-1, 1);
      layer.context.drawImage(src.canvas, 0, 0);
      return layer;
    });
    const candle = mapLayer([
      '..FFF..', '..FFe..', '..FFe..', '..FFe..', '.gyyyg.', 'ggggggg',
    ]);
    const flames = [
      mapLayer(['.Y.', 'YaY', '.a.']),
      mapLayer(['..Y', 'YaY', '.a.']),
    ];
    const umbrellas = [
      ['r', 'W'], ['b', 'y'], ['l', 'F'], ['p', 'W'],
    ].map(([a, b]) => mapLayer([
      `.....${a}${a}.....`, `...${a}${a}${b}${b}${a}${a}...`, `.${a}${a}${b}${b}${a}${a}${b}${b}${a}${a}.`, `${a}${b}${b}${a}${a}${b}${b}${a}${a}${b}${b}${a}`, '.....tt.....', '.....tt.....', '.....tt.....',
    ]));
    const notes = ['y', 'r', 'b', 'l'].map((c) => mapLayer([`..${c}${c}${c}`, `..${c}..`, `..${c}..`, `${c}${c}${c}..`, `${c}${c}...`]));
    const bubbles = [
      { size: 5, ramp: P.blue }, { size: 7, ramp: P.rose }, { size: 9, ramp: P.gold },
    ].map(({ size, ramp }) => {
      const layer = new PixelLayer(size + 2, size + 2);
      const mid = (size + 2) / 2;
      const rad = size / 2;
      for (let y = 0; y < size + 2; y += 1) {
        for (let x = 0; x < size + 2; x += 1) {
          const d = Math.hypot(x + 0.5 - mid, y + 0.5 - mid);
          if (d > rad + 0.6) continue;
          if (d > rad - 0.5) layer.dot(x, y, OUTLINE);
          else if (d > rad - 1.5) layer.dot(x, y, ramp[4]);
          else layer.dot(x, y, 'rgba(255, 255, 255, 0.35)');
        }
      }
      layer.dot(Math.floor(mid - rad * 0.4), Math.floor(mid - rad * 0.4), WHITE);
      return layer;
    });
    const butterflies = [P.gold, P.blue, P.rose, P.orange].map((ramp) => [
      mapLayer(['aa...aa', 'aAa.aAa', '.aa.aa.'], { a: ramp[3], A: ramp[4] }),
      mapLayer(['.a.a.', 'aAoAa', '.a.a.'], { a: ramp[3], A: ramp[4] }),
    ]);
    const measurePost = mapLayer([
      'yTTy', '.tu.', 'rrTu', '.tu.', 'yyTu', '.tu.', 'rrTu', '.tu.', 'yyTu', '.tu.', 'rrTu', '.tu.', 'yyTu', '.tu.', 'rrTu', '.tu.', 'yyTu', '.tu.', 'rrTu', '.tu.', 'yyTu', '.tu.', 'uuuu', 'uuuu',
    ]);
    const turnSign = mapLayer([
      'TTTTTTTTTT', 'tFFbbbbFFt', 'tFbbbbbbFt', 'tFFbbbbFFt', 'uuuuuuuuuu', '....tu....', '....tu....', '....uu....',
    ]);
    const waveArc = mapLayer(['..yy', '.yY.', 'yY..', 'yY..', 'yY..', '.yY.', '..yy']);
    const squeakMark = mapLayer(['pp', 'pp', '..', 'pp']);
    const bowSpark = mapLayer(['..Y..', '.YYY.', '..Y..']);
    return { notice, cushion, paperCrown, kingUpsideCrown, teacup, teapot, gooseStep, gooseRight, candle, flames, umbrellas, notes, bubbles, butterflies, measurePost, turnSign, waveArc, squeakMark, bowSpark };
  };

  // Flips the hat region of a head layer upside down (cached in a WeakMap so zero cost per frame).
  const flippedHeadCache = new WeakMap();
  const upsideDownHead = (headLayer) => {
    if (flippedHeadCache.has(headLayer)) return flippedHeadCache.get(headLayer);
    const { width, height } = headLayer;
    const { data } = headLayer.context.getImageData(0, 0, width, height);
    let topRow = height;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] > 0) { topRow = y; break; }
      }
      if (topRow < height) break;
    }
    const hatHeight = clamp(SPRITE.footY - 21 - topRow, 4, 11);
    const copy = new PixelLayer(width, height);
    copy.stamp(headLayer);
    copy.context.clearRect(0, topRow, width, hatHeight);
    copy.context.save();
    copy.context.translate(0, topRow * 2 + hatHeight);
    copy.context.scale(1, -1);
    copy.context.drawImage(headLayer.canvas, 0, topRow, width, hatHeight, 0, topRow, width, hatHeight);
    copy.context.restore();
    flippedHeadCache.set(headLayer, copy);
    return copy;
  };

  // ---- main Decrees part
  // Where the head of a guest ends, whatever they hold up in their hands: { x, height } from the feet.
  const crownSpots = new WeakMap();
  const crownSpotOf = (look) => {
    if (!crownSpots.has(look)) {
      const { left, right, top } = boundsOf(personSprite(look, STANDING, false, 1).head);
      const isEmpty = right <= left; // some animals are drawn in one piece
      crownSpots.set(look, isEmpty ? { x: 0, height: figureOf(look).height } : { x: (left + right) / 2 - SPRITE.footX, height: SPRITE.footY - top });
    }
    return crownSpots.get(look);
  };

  class Decrees {
    constructor() {
      this.example = {
        unlocked: false,
        refusedOn: wholeFrom(0),
        active: '',
        activeDay: wholeFrom(0),
        offeredDay: wholeFrom(0),
        offered: [''],
        lastUsed: listed(wholeFrom(0)),
        counts: listed(wholeFrom(0)),
        pendingFollowUp: '',
        followUpDay: wholeFrom(0),
        doneFollowUps: [''],
        wormsGivenDay: wholeFrom(0),
      };
      this.unlocked = false;
      this.refusedOn = 0;
      this.active = '';
      this.activeDay = 0;
      this.offeredDay = 0;
      this.offered = [];
      this.lastUsed = {};
      this.counts = {};
      this.pendingFollowUp = '';
      this.followUpDay = 0;
      this.doneFollowUps = [];
      this.wormsGivenDay = 0;
      this.time = 0;
      this.sprites = null;
      this.particles = [];
      this.seenDay = 0;
      this.geese = [
        { x: 86, y: 101, dir: 1, phase: 0 },
        { x: 138, y: 104, dir: -1, phase: 1.7 },
        { x: 174, y: 100, dir: 1, phase: 3.1 },
      ];
      this.hooked = false;
      this.window = null;
      this.noticeWindow = null;
      this.pinButton = null;
    }

    get current() {
      return this.active ? DECREE_BY_ID[this.active] ?? null : null;
    }

    get givenCount() {
      return Object.values(this.counts).filter((count) => count > 0).length;
    }

    start() {
      this.sprites = buildSprites();
      this.registerBonuses();
      this.buildWindows();
      this.buildNoticePin();
      this.installHallHooks();
      this.syncBubbleClasses();
      if (this.unlocked && this.activeDay !== kingdom.day && this.offeredDay === kingdom.day && this.offered.length > 0 && !this.active) {
        this.queueMorningScroll();
      }
    }

    registerBonuses() {
      const targets = ['visitor', 'kitchen', 'forest', 'inn', 'ships', 'worms', 'supper', 'cellar', 'garden'];
      targets.forEach((target) => {
        bonuses.add(target, 'Royal decree', (amount, details) => {
          const fn = this.current?.bonuses?.[target];
          return fn ? fn(amount, details) : amount;
        });
      });
    }

    buildWindows() {
      this.window = new KingdomWindow({ id: 'decrees-scroll', title: "Today's royal decree", close: 'No decree today', className: 'decree-window' });
      this.window.mustChoose = false;
      this.window.onOpen = () => this.renderMorningScroll();
      this.window.onClose = () => { this.offered = []; }; // or a reload would bring the scroll again

      this.noticeWindow = new KingdomWindow({ id: 'decree-notice', title: "Today's decree", close: 'Close', className: 'decree-notice-window' });
      this.noticeWindow.onOpen = () => this.renderNoticeWindow();
    }

    buildNoticePin() {
      const stage = document.querySelector('.stage');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'decree-pin';
      button.hidden = true;
      button.setAttribute('aria-label', "Read today's decree");
      button.addEventListener('click', () => {
        if (!this.current || kingdom.places?.isAway) return;
        this.noticeWindow.open();
      });
      stage.append(button);
      this.pinButton = button;
    }

    // ---- Morning scroll & selection
    morning(day) {
      this.active = '';
      this.activeDay = 0;
      this.particles = [];
      this.syncBubbleClasses();
      if (!this.unlocked) return;
      if (day < this.offeredDay + REST_DAYS && this.offeredDay !== day) return; // the scribe needs some days for three new ones
      if (this.offeredDay !== day || this.offered.length !== 3) {
        this.offered = this.pickThree(day);
        this.offeredDay = day;
      }
      this.queueMorningScroll();
    }

    queueMorningScroll() {
      windowQueue.add('morning', () => {
        if (!this.unlocked || this.activeDay === kingdom.day || this.offeredDay !== kingdom.day || this.offered.length === 0) return null;
        this.window.open();
        return this.window;
      });
    }

    pickThree(day) {
      const ready = DECREES.filter(({ id }) => !(id in this.lastUsed) || day - this.lastUsed[id] >= COOLDOWN_DAYS);
      const pool = ready.length >= 3 ? [...ready] : [...DECREES];
      const chosen = [];
      // Favourites (chosen more often) have higher weight; at least one visible decree is always offered
      for (let i = 0; i < 3 && pool.length > 0; i += 1) {
        const mustBeVisible = i === 0 && pool.some((d) => d.visible);
        const candidates = mustBeVisible ? pool.filter((d) => d.visible) : pool;
        const weights = candidates.map((d) => 1 + (this.counts[d.id] ?? 0) * 1.4);
        const total = weights.reduce((sum, w) => sum + w, 0);
        let roll = Math.random() * total;
        const pick = candidates.find((_, idx) => { roll -= weights[idx]; return roll <= 0; }) ?? candidates[0];
        chosen.push(pick.id);
        pool.splice(pool.indexOf(pick), 1);
      }
      return chosen;
    }

    choose(id) {
      const decree = DECREE_BY_ID[id];
      if (!decree || this.activeDay === kingdom.day) return;
      this.active = id;
      this.activeDay = kingdom.day;
      this.lastUsed[id] = kingdom.day;
      this.counts[id] = (this.counts[id] ?? 0) + 1;
      if (decree.followUp && !this.doneFollowUps.includes(id) && !this.pendingFollowUp) {
        this.pendingFollowUp = id;
        this.followUpDay = kingdom.day + 1;
      }
      if (decree.onPick && this.wormsGivenDay !== kingdom.day) {
        this.wormsGivenDay = kingdom.day;
        decree.onPick();
      }
      this.applyOrderOfSize();
      this.syncBubbleClasses();
      this.seedParticles();
      sound.play('seal', { volume: 0.7 });
      sound.play('paper', { volume: 0.5, delay: 0.3 });
      sound.play('fanfare', { volume: 0.32, delay: 0.7 });
      this.window.dialog.classList.add('is-leaving');
      const finish = () => this.window.close();
      if (wantsLessMotion.matches) finish();
      else setTimeout(finish, 200);
    }

    renderMorningScroll() {
      const cards = this.offered.map((id, index) => {
        const decree = DECREE_BY_ID[id];
        const count = this.counts[id] ?? 0;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'decree-card';
        if (index === 0) button.setAttribute('autofocus', '');
        const fav = count >= 2 ? '<span class="decree-fav">Favourite</span>' : '';
        button.innerHTML = `<span class="decree-art">${iconImg(decree.icon)}</span><span class="decree-copy"><strong>${decree.name} ${fav}</strong><span class="decree-line">${decree.line}</span><span class="decree-effect">${decree.effectText}</span></span>`;
        button.addEventListener('click', () => this.choose(id));
        return button;
      });
      this.window.body.replaceChildren(...cards);
      const hint = document.createElement('p');
      hint.className = 'decree-hint';
      hint.textContent = 'Pick one decree for today, or close the scroll for an ordinary day.';
      this.window.foot.replaceChildren(hint);
    }

    renderNoticeWindow() {
      const decree = this.current;
      if (!decree) return;
      const box = document.createElement('div');
      box.className = 'decree-notice-card';
      const times = this.counts[decree.id] ?? 1;
      box.innerHTML = `<span class="decree-art">${iconImg(decree.icon)}</span><div><h3>${decree.name}</h3><p class="decree-line">${decree.line}</p><p class="decree-effect">${decree.effectText}</p><p class="decree-meta">Given ${times} ${times === 1 ? 'time' : 'times'}.</p></div>`;
      this.noticeWindow.body.replaceChildren(box);
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'answer accept';
      allBtn.innerHTML = '<span class="face">Open decree book</span>';
      allBtn.addEventListener('click', () => {
        this.noticeWindow.close();
        kingsBook.open('decrees');
      });
      this.noticeWindow.foot.replaceChildren(allBtn);
    }

    // ---- Special visitor: Alden the Scribe (day 5 intro + follow-ups after memorable decrees)
    nextSpecial(present, day) {
      if (present.includes(SCRIBE_PERSON.name)) return null;
      if (!this.unlocked) {
        if (this.refusedOn > 0 && day < this.refusedOn + 3) return null;
        return this.requestOf('intro');
      }
      if (this.pendingFollowUp && day >= this.followUpDay) {
        return this.requestOf(`after:${this.pendingFollowUp}`);
      }
      return null;
    }

    requestOf(name) {
      if (name === 'intro') {
        const words = this.refusedOn > 0
          ? 'Your Majesty, my quill is still ready! Would you like to give a royal decree now and then?'
          : 'Your Majesty, every great reign needs silly laws! May I bring three decrees now and then?';
        return {
          ...SCRIBE_PERSON,
          id: specialId('scribe', 'intro'),
          words,
          thanks: 'Splendid! My first scroll will be ready at dawn.',
          sorry: 'No rush, Your Majesty. I will tidy my ink pots.',
          change: { people: 2 },
          fact: { yes: 'decrees-open' },
          news: { yes: 'Alden the Scribe will bring royal decrees every few days.' },
        };
      }
      if (name.startsWith('after:')) {
        const id = name.slice(6);
        const decree = DECREE_BY_ID[id];
        if (!decree?.followUp) return null;
        return {
          ...SCRIBE_PERSON,
          id: specialId('scribe', name),
          ...decree.followUp,
          news: decree.followUp.news ? { yes: decree.followUp.news } : undefined,
        };
      }
      return null;
    }

    answered(request, accepted) {
      if (isSpecial(request) && specialKind(request) === 'scribe') {
        const kind = request.id.split(':').slice(2).join(':');
        if (kind === 'intro') {
          if (accepted) this.unlocked = true;
          else this.refusedOn = kingdom.day;
        } else if (kind.startsWith('after:')) {
          const id = kind.slice(6);
          if (!this.doneFollowUps.includes(id)) this.doneFollowUps.push(id);
          if (this.pendingFollowUp === id) this.pendingFollowUp = '';
        }
      }
      // Visible reactions to answers under active decrees
      if (this.active === 'confetti' && accepted && !wantsLessMotion.matches) {
        for (let i = 0; i < 16; i += 1) {
          this.particles.push({
            kind: 'confetti',
            x: 47 + randomBetween(-14, 70),
            y: randomBetween(18, 42),
            vx: randomBetween(-18, 18),
            vy: randomBetween(-22, -4),
            color: [P.red[3], P.gold[3], P.blue[3], P.leaf[3], P.rose[3]][i % 5],
            size: i % 2 ? 2 : 3,
            age: 0,
            life: randomBetween(2, 3.6),
          });
        }
      }
      if (this.active === 'music-walk' && !wantsLessMotion.matches) {
        for (let i = 0; i < 4; i += 1) {
          this.particles.push({
            kind: 'note', x: 47 + randomBetween(-8, 8), y: 48, vx: randomBetween(-6, 6), vy: -14 - i * 3,
            note: i % 4, age: 0, life: 1.5,
          });
        }
      }
      if (this.active === 'goose-knights') {
        sound.play('cluck', { volume: 0.16, tone: accepted ? 2 : -2, delay: 0.25 });
      }
      if (this.active === 'size-order') {
        this.applyOrderOfSize();
      }
    }

    evening() {
      const decree = this.current;
      if (!decree) return;
      if (decree.news) kingdom.storybook.news.push(decree.news);
      decree.onEvening?.();
    }

    // ---- Hall hooks (cleanly wrapped once, active only when the matching decree is on)
    installHallHooks() {
      if (this.hooked) return;
      this.hooked = true;
      const self = this;

      const origMotion = Visitor.prototype.motion;
      Visitor.prototype.motion = function motion() {
        const m = origMotion.call(this);
        const id = self.active;
        if (!id) return m;
        if (id === 'hop' && !wantsLessMotion.matches) {
          if (this.isWalking) {
            const phase = (this.walkedDistance % 9) / 9;
            m.lift += 5.5 * arch(phase);
          } else {
            const cycle = (this.time * 1.1 + (this.x % 7) * 0.23) % 2.1;
            if (cycle < 0.42) m.lift += 4.2 * arch(cycle / 0.42);
            else if (cycle > 1.98) m.sink += 1;
          }
        }
        if (id === 'cushions' && !this.isWalking) {
          m.lift += 3;
        }
        if (id === 'giant-bows' && !wantsLessMotion.matches) {
          const bow = this.reaction ? 1 : (0.35 + 0.65 * Math.sin(this.time * 1.9 + this.x * 0.1) ** 2);
          m.sink += 3.6 * bow;
          m.headDrop += 4.6 * bow;
        }
        if (id === 'music-walk' && !wantsLessMotion.matches) {
          m.lift += 1.4 * Math.abs(Math.sin(this.time * 5.2 + this.x * 0.08));
        }
        return m;
      };

      const origPose = Visitor.prototype.pose;
      Visitor.prototype.pose = function pose() {
        const p = origPose.call(this);
        if (self.active === 'sparkle-floor' && this.isWalking) {
          p.legs = 'stand';
        }
        return p;
      };

      const origDraw = Visitor.prototype.draw;
      Visitor.prototype.draw = function draw(painter, levels, light) {
        const id = self.active;
        const queue = kingdom.game?.queue;
        const isWaiting = queue && queue.visitors.indexOf(this) > 0;
        const savedFlipped = this.flipped;
        if ((id === 'backwards-day' || id === 'opposite') && isWaiting && !this.isWalking) {
          this.flipped = false;
        }
        if (id === 'cushions' && self.sprites) {
          const cx = this.x - Math.floor(self.sprites.cushion.width / 2);
          const cy = this.y - 4;
          painter.stamp(self.sprites.cushion, cx, cy);
        }
        if (id === 'upside-hats') {
          const sprite = personSprite(this.look, this.pose(), this.flipped, levels.bread);
          const flippedSprite = { ...sprite, head: upsideDownHead(sprite.head) };
          const motion = this.motion();
          const { shadow } = figureOf(this.look);
          drawShadow(painter, this.x + (this.flipped ? -shadow.x : shadow.x), this.y, shadow.radius - motion.lift * 0.5);
          stampPerson(painter, flippedSprite, this.x, this.y, motion, light);
        } else {
          origDraw.call(this, painter, levels, light);
        }
        if (id === 'silly-hats' && self.sprites) {
          const motion = this.motion();
          const spot = crownSpotOf(this.look);
          const cup = self.sprites.teacup;
          const x = this.x + (this.flipped ? -spot.x : spot.x) + motion.headX + motion.headShift + motion.bodyShift;
          painter.stamp(cup, x - cup.width / 2, this.y - spot.height - cup.height + 3 - motion.lift + motion.sink + motion.headDrop);
        }
        if (id === 'umbrellas' && self.sprites) {
          const motion = this.motion();
          const tall = crownSpotOf(this.look).height;
          const idx = Math.abs([...String(this.request?.name ?? '')].reduce((s, ch) => s + ch.charCodeAt(0), 0)) % self.sprites.umbrellas.length;
          const umb = self.sprites.umbrellas[idx];
          painter.stamp(umb, this.x - umb.width / 2, this.y - tall - umb.height + 3 - motion.lift + motion.sink);
        }
        this.flipped = savedFlipped;
      };

      const origStep = GameSound.prototype.step;
      GameSound.prototype.step = function step() {
        if (self.active === 'hop') {
          this.play('hop', { volume: 0.16, tone: randomBetween(-1, 3) });
          return;
        }
        if (self.active === 'music-walk') {
          const notes = [0, 2, 4, 7, 9, 12];
          this.play('lute', { volume: 0.14, tone: notes[Math.floor(self.time * 4) % notes.length] });
          return;
        }
        if (self.active === 'sparkle-floor') {
          this.play('whoosh', { volume: 0.08, tone: 4 });
          return;
        }
        origStep.call(this);
      };

      const origSay = GameSound.prototype.say;
      GameSound.prototype.say = function say(voice, mood, delay = 0, tone = 0, volume = VOICE_VOLUME) {
        if (self.active === 'whisper') {
          this.play('hush', { volume: 0.14, delay });
          return origSay.call(this, voice, mood, delay, tone, volume * 0.24);
        }
        if (self.active === 'tiny-voices') {
          return origSay.call(this, voice, mood, delay, tone + 6, volume * 0.9);
        }
        if (self.active === 'booming-voices') {
          const length = origSay.call(this, voice, mood, delay, tone - 5, volume);
          if (voice && !this.isSilent) this.play(`${voice}-${mood}`, { volume: volume * 0.35, delay: delay + 0.22, tone: tone - 5 });
          return length;
        }
        return origSay.call(this, voice, mood, delay, tone, volume);
      };

      const origPlaceLetters = SpeechBubble.prototype.placeLetters;
      SpeechBubble.prototype.placeLetters = function placeLetters(words) {
        origPlaceLetters.call(this, words);
        if (self.active === 'no-e') {
          this.letters.forEach((span) => {
            if (span.textContent === 'e' || span.textContent === 'E') {
              span.textContent = '.';
              span.classList.add('decree-no-e');
            }
          });
        }
      };

      const origStepForward = Queue.prototype.stepForward;
      Queue.prototype.stepForward = function stepForward() {
        if (self.active === 'size-order') self.sortWaiting(this);
        origStepForward.call(this);
      };
    }

    sortWaiting(queue) {
      if (!queue || queue.visitors.length < 3) return;
      const head = queue.visitors[0];
      const rest = queue.visitors.slice(1).sort((a, b) => figureOf(a.look).height - figureOf(b.look).height);
      queue.visitors = [head, ...rest];
    }

    applyOrderOfSize() {
      const queue = kingdom.game?.queue;
      if (this.active !== 'size-order' || !queue) return;
      this.sortWaiting(queue);
      const places = queue.places();
      queue.visitors.slice(1).forEach((visitor, i) => {
        visitor.walk([places[i + 1]], { delay: i * 0.08 });
      });
    }

    syncBubbleClasses() {
      const bubble = document.getElementById('bubble');
      if (!bubble) return;
      bubble.classList.toggle('is-opposite', this.active === 'opposite');
      bubble.classList.toggle('is-whisper', this.active === 'whisper');
      bubble.classList.toggle('is-squeaky', this.active === 'tiny-voices');
      bubble.classList.toggle('is-booming', this.active === 'booming-voices');
      let tag = bubble.querySelector('.decree-bubble-tag');
      const label = {
        opposite: 'Opposite Day!', whisper: 'Whispering...', 'tiny-voices': 'Squeak!', 'booming-voices': 'ECHO!', 'no-e': 'No letter E!',
      }[this.active];
      if (label) {
        if (!tag) {
          tag = document.createElement('span');
          tag.className = 'decree-bubble-tag';
          bubble.append(tag);
        }
        tag.textContent = label;
      } else {
        tag?.remove();
      }
    }

    seedParticles() {
      this.particles = [];
      const id = this.active;
      if (id === 'bubbles') {
        for (let i = 0; i < 16; i += 1) {
          this.particles.push({
            kind: 'bubble',
            x: 18 + noiseAt(i, 1, 7) * 178,
            y: 16 + noiseAt(i, 2, 7) * 90,
            size: i % 3,
            speed: 7 + noiseAt(i, 3, 7) * 8,
            wobble: noiseAt(i, 4, 7) * 6,
          });
        }
      } else if (id === 'music-walk') {
        for (let i = 0; i < 9; i += 1) {
          this.particles.push({
            kind: 'noteLoop',
            x: 36 + i * 20,
            y: 26 + noiseAt(i, 2, 5) * 62,
            speed: 9 + (i % 3) * 3,
            sway: i * 1.1,
            note: i % 4,
          });
        }
      } else if (id === 'confetti' || id === 'flower-day' || id === 'snow-globe') {
        const count = id === 'confetti' ? 44 : id === 'flower-day' ? 32 : 28;
        for (let i = 0; i < count; i += 1) {
          this.particles.push({
            kind: id,
            x: noiseAt(i, 1, 3) * VIEW.width,
            y: noiseAt(i, 2, 3) * VIEW.height,
            speed: (id === 'snow-globe' ? 8 : 12) + noiseAt(i, 3, 3) * 10,
            sway: noiseAt(i, 4, 3) * 6,
            color: id === 'snow-globe'
              ? (i % 3 === 0 ? P.blue[4] : WHITE)
              : id === 'flower-day'
                ? [P.rose[4], P.rose[3], P.gold[4], P.red[3]][i % 4]
                : [P.red[3], P.gold[3], P.blue[3], P.leaf[3], P.rose[3]][i % 5],
            size: id === 'confetti' ? (i % 2 === 0 ? 3 : 2) : (i % 2 === 0 ? 2 : 1),
          });
        }
      } else if (id === 'butterflies') {
        for (let i = 0; i < 8; i += 1) {
          this.particles.push({
            kind: 'butterfly',
            cx: 38 + i * 22,
            cy: 42 + (i % 3) * 14,
            rx: 14 + (i % 3) * 6,
            ry: 7 + (i % 2) * 5,
            speed: 0.7 + (i % 4) * 0.22,
            phase: i * 1.1,
            color: i % 4,
          });
        }
      }
    }

    update(delta) {
      this.time += delta;
      if (this.pinButton) {
        const showPin = Boolean(this.current) && !kingdom.places?.isAway && !['summary', 'bedtime', 'night'].includes(kingdom.game?.state);
        if (this.pinButton.hidden !== !showPin) this.pinButton.hidden = !showPin;
        const label = showPin ? `Decree: ${this.current.name}` : '';
        if (label && this.pinButton.title !== label) this.pinButton.title = label;
      }
      const id = this.active;
      if (!id) return;
      if (this.particles.length === 0 && ['bubbles', 'confetti', 'flower-day', 'snow-globe', 'butterflies', 'music-walk'].includes(id)) {
        this.seedParticles();
      }
      if (wantsLessMotion.matches) return;

      if (id === 'goose-knights') {
        this.geese.forEach((g) => {
          g.x += g.dir * 14 * delta;
          if (g.x > 192) { g.x = 192; g.dir = -1; }
          if (g.x < 78) { g.x = 78; g.dir = 1; }
        });
      }
      if (id === 'music-walk') {
        kingdom.game?.queue?.everyone().forEach((v) => {
          if (v.isWalking && Math.random() < delta * 4.5) {
            this.particles.push({
              kind: 'note', x: v.x + randomBetween(-4, 4), y: v.y - 16, vx: randomBetween(-4, 4), vy: -14,
              note: Math.floor(Math.random() * 4), age: 0, life: 1.4,
            });
          }
        });
      }
      if (id === 'sparkle-floor') {
        kingdom.game?.queue?.everyone().forEach((v) => {
          if (v.isWalking && Math.random() < delta * 10) {
            this.particles.push({
              kind: 'spark', x: v.x + randomBetween(-4, 4), y: v.y - 1, vx: 0, vy: -3, age: 0, life: 0.45,
            });
          }
        });
      }
      this.particles.forEach((p) => {
        if (p.kind === 'bubble') {
          p.y -= p.speed * delta;
          if (p.y < -8) p.y = VIEW.height + 6;
        } else if (p.kind === 'noteLoop') {
          p.y -= p.speed * delta;
          if (p.y < 10) p.y = 92;
        } else if (p.kind === 'confetti' && p.life) {
          p.age += delta;
          p.x += p.vx * delta;
          p.y += p.vy * delta;
          p.vy += 45 * delta;
        } else if (p.kind === 'confetti' || p.kind === 'flower-day' || p.kind === 'snow-globe') {
          p.y += p.speed * delta;
          if (p.y > VIEW.height + 2) p.y = -4;
        } else if (p.kind === 'note' || p.kind === 'spark') {
          p.age += delta;
          p.x += p.vx * delta;
          p.y += p.vy * delta;
        }
      });
      this.particles = this.particles.filter((p) => !p.life || p.age < p.life);
    }

    // ---- Drawing in the hall
    drawOnWall(painter) {
      if (!this.sprites) return;
      if (this.current) {
        const { x, y } = NOTICE_SPOT;
        painter.stamp(this.sprites.notice, x, y);
        // Tiny coloured accent mark on the hanging decree notice
        const dotColor = this.current.visible ? P.gold[3] : P.blue[3];
        painter.rect(x + 4, y + 7, 2, 2, dotColor);
      }
      if (this.active === 'flower-day') {
        // Lush leafy flower garlands draped along every window sill & upper wall
        WINDOWS.forEach((w, i) => {
          for (let dx = -2; dx <= w.width + 2; dx += 2) {
            const x = w.x - w.width / 2 + dx;
            const dip = Math.round(2 * arch(clamp(dx / w.width, 0, 1)));
            painter.rect(x, w.base - 2 + dip, 3, 2, dx % 4 === 0 ? P.leaf[3] : P.leaf[2]);
            painter.rect(x, w.base + dip, 2, 1, P.leaf[1]);
            if (dx % 6 === 2) {
              painter.rect(x, w.base - 3 + dip, 3, 3, [P.rose[3], P.gold[3], P.red[3]][(i + dx) % 3]);
              painter.rect(x + 1, w.base - 2 + dip, 1, 1, P.gold[4]);
            }
          }
        });
      }
      if (this.active === 'snow-globe') {
        WINDOWS.forEach((w) => {
          painter.rect(w.x - w.width / 2 - 2, w.base - 1, w.width + 4, 2, WHITE);
          painter.rect(w.x - w.width / 2 - 1, w.base + 1, w.width + 2, 1, P.blue[4]);
        });
      }
    }

    drawBehindPeople(painter) {
      const id = this.active;
      if (!id || !this.sprites) return;
      if (id === 'red-carpet') {
        // Grand royal crimson runner with gold border & woven crown diamonds
        painter.rect(66, 75, 142, 25, P.red[2]);
        painter.rect(66, 75, 142, 2, P.gold[3]);
        painter.rect(66, 98, 142, 2, P.gold[3]);
        painter.rect(66, 77, 142, 1, P.red[1]);
        painter.rect(66, 97, 142, 1, P.red[1]);
        for (let x = 74; x < 204; x += 14) {
          painter.rect(x, 86, 4, 3, P.gold[3]);
          painter.rect(x + 1, 85, 2, 5, P.gold[4]);
          painter.rect(x + 1, 87, 2, 1, P.red[3]);
        }
      }
      if (id === 'sparkle-floor') {
        const shift = wantsLessMotion.matches ? 0 : Math.floor(this.time * 18) % 24;
        for (let i = 0; i < 6; i += 1) {
          const sx = 64 + i * 26 + (shift % 14);
          painter.rect(sx, 75, 10, 2, 'rgba(255, 255, 255, 0.58)');
          painter.rect(sx - 3, 79, 13, 2, 'rgba(200, 240, 255, 0.45)');
          painter.rect(sx - 7, 85, 15, 2, 'rgba(255, 255, 255, 0.38)');
          painter.rect(sx - 11, 94, 14, 2, 'rgba(200, 240, 255, 0.36)');
          painter.rect(sx - 15, 103, 12, 2, 'rgba(255, 255, 255, 0.35)');
        }
        // Twinkling floor stars
        for (let i = 0; i < 10; i += 1) {
          const fx = 24 + Math.floor(noiseAt(i, 5, 2) * 176);
          const fy = 78 + Math.floor(noiseAt(i, 6, 2) * 28);
          const on = wantsLessMotion.matches || Math.sin(this.time * 5 + i * 1.7) > -0.2;
          if (on) {
            painter.rect(fx - 1, fy, 3, 1, WHITE);
            painter.rect(fx, fy - 1, 1, 3, P.gold[4]);
          }
        }
      }
      if (id === 'size-order') {
        painter.stamp(this.sprites.measurePost, 104, 62);
      }
      if (id === 'backwards-day') {
        painter.stamp(this.sprites.turnSign, 140, 71);
      }
      if (id === 'flower-day') {
        // Lush flower garland along the throne steps and back rope
        for (let x = 20; x <= 74; x += 4) {
          painter.rect(x, 94, 4, 2, P.leaf[3]);
          painter.rect(x, 96, 4, 1, P.leaf[1]);
          if (x % 8 === 0) {
            painter.rect(x + 1, 93, 3, 3, x % 16 === 0 ? P.rose[3] : P.gold[3]);
            painter.rect(x + 2, 94, 1, 1, WHITE);
          }
        }
        for (let x = 88; x <= 198; x += 6) {
          painter.rect(x, 76, 5, 2, P.leaf[3]);
          if (x % 12 === 4) painter.rect(x + 1, 75, 3, 3, x % 24 === 4 ? P.red[3] : P.rose[4]);
        }
      }
    }

    drawInFront(painter) {
      const id = this.active;
      if (!id || !this.sprites) return;
      const game = kingdom.game;
      if (!game) return;

      // Armored goose knights patrolling prominently across the foreground floor
      if (id === 'goose-knights') {
        this.geese.forEach((g) => {
          const frame = wantsLessMotion.matches ? 0 : Math.floor(this.time * 6 + g.phase) % 2;
          const layer = g.dir > 0 ? this.sprites.gooseRight[frame] : this.sprites.gooseStep[frame];
          drawShadow(painter, g.x, g.y + 8, 5, 0.3);
          painter.stamp(layer, g.x - 6, g.y - 2);
        });
      }

      // King headgear overlays tracked cleanly to King.pose() at KING_SCALE
      if (id === 'paper-crown' || id === 'upside-hats' || id === 'silly-hats') {
        const { left, top } = game.kingCorner();
        const growth = KING_SCALE / ROOM_SCALE;
        const height = game.seatHeightNow();
        const { headX, headY } = game.king.pose();
        const kx = left + (game.king.x + KING_CROWN_OFFSET.x + headX) * growth;
        const ky = top + (game.king.y + KING_CROWN_OFFSET.y + headY) * growth - height;
        if (id === 'paper-crown') {
          painter.stamp(this.sprites.paperCrown, kx + 1 * growth, ky + 1 * growth, KING_SCALE);
        } else if (id === 'upside-hats') {
          painter.stamp(this.sprites.kingUpsideCrown, kx + 2 * growth, ky + 1 * growth, KING_SCALE);
        } else if (id === 'silly-hats') {
          painter.stamp(this.sprites.teapot, kx + 1 * growth, ky - 1.6 * growth, KING_SCALE);
        }
      }

      if (id === 'cushions') {
        const { left, top } = game.kingCorner();
        const growth = KING_SCALE / ROOM_SCALE;
        const height = game.seatHeightNow();
        painter.stamp(this.sprites.cushion, left + (game.king.x - 9) * growth, top + (game.king.y - 6) * growth - height, KING_SCALE);
      }

      if (id === 'giant-bows') {
        game.queue?.visitors.forEach((v, i) => {
          const bob = wantsLessMotion.matches ? 0 : Math.sin(this.time * 3 + i) * 1.5;
          painter.stamp(this.sprites.bowSpark, v.x - 3, v.y - 24 + bob);
        });
      }

      if (id === 'tiny-voices' && game.queue.first) {
        const v = game.queue.first;
        const bob = wantsLessMotion.matches ? 0 : Math.sin(this.time * 8) * 1.5;
        painter.stamp(this.sprites.squeakMark, v.x - 13, v.y - 24 + bob);
        painter.stamp(this.sprites.squeakMark, v.x - 18, v.y - 27 - bob);
      }

      if (id === 'candlelight') {
        painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, 'rgba(32, 16, 48, 0.34)');
        const spots = [[20, 62], [75, 62], [116, 62], [150, 62], [186, 62], [60, 88]];
        spots.forEach(([cx, cy], i) => {
          const flick = wantsLessMotion.matches ? 0 : Math.floor(this.time * 7 + i * 1.3) % 2;
          const halo = 11 + flick * 2;
          painter.rect(cx - halo, cy - halo, halo * 2 + 1, halo * 2, 'rgba(255, 224, 130, 0.14)');
          painter.rect(cx - 6, cy - 6, 13, 12, 'rgba(255, 236, 160, 0.22)');
          painter.stamp(this.sprites.candle, cx - 4, cy - 1);
          painter.stamp(this.sprites.flames[flick], cx - 2, cy - 5);
        });
      }

      if (id === 'booming-voices' && game.queue.first && (game.state === 'asking' || game.queue.first.isTalking)) {
        const v = game.queue.first;
        const phase = wantsLessMotion.matches ? 0.35 : (this.time * 2.4) % 1;
        for (let ring = 0; ring < 3; ring += 1) {
          const p = (phase + ring / 3) % 1;
          const reach = Math.round(7 + p * 22);
          const alpha = clamp((1 - p) * 1.1, 0.2, 1);
          painter.faded(alpha, () => painter.stamp(this.sprites.waveArc, v.x - 6 - reach, v.y - 22));
        }
      }

      if (id === 'whisper' && game.queue.first?.isTalking) {
        const v = game.queue.first;
        const bob = wantsLessMotion.matches ? 0 : Math.sin(this.time * 6) * 1.5;
        painter.rect(v.x - 11, v.y - 22 + bob, 2, 1, P.white[3]);
        painter.rect(v.x - 15, v.y - 24 + bob, 2, 1, P.white[2]);
        painter.rect(v.x - 19, v.y - 25 + bob, 1, 1, P.white[2]);
      }

      // Particles: bubbles, confetti, petals, snowflakes, butterflies, notes, sparkles
      this.particles.forEach((p) => {
        if (p.kind === 'bubble') {
          const sx = p.x + Math.sin(this.time * 1.8 + p.wobble) * 3;
          painter.stamp(this.sprites.bubbles[p.size], sx, p.y);
        } else if (p.kind === 'noteLoop') {
          const sx = p.x + Math.sin(this.time * 2.2 + p.sway) * 4;
          painter.stamp(this.sprites.notes[p.note], sx, p.y);
        } else if (p.kind === 'confetti' || p.kind === 'flower-day') {
          const sx = p.life ? p.x : p.x + Math.sin(this.time * 2.1 + p.sway) * 4;
          painter.rect(sx, p.y, p.size, p.size > 1 ? 2 : 1, p.color);
        } else if (p.kind === 'snow-globe') {
          const sx = p.x + Math.sin(this.time * 1.4 + p.sway) * 4;
          if (p.size === 2) {
            painter.rect(sx - 1, p.y, 3, 1, p.color);
            painter.rect(sx, p.y - 1, 1, 3, p.color);
          } else {
            painter.rect(sx, p.y, 1, 1, p.color);
          }
        } else if (p.kind === 'butterfly') {
          const t = this.time * p.speed + p.phase;
          const bx = p.cx + Math.cos(t) * p.rx;
          const by = p.cy + Math.sin(t * 2) * p.ry;
          const flap = wantsLessMotion.matches ? 0 : Math.floor(this.time * 10 + p.phase) % 2;
          painter.stamp(this.sprites.butterflies[p.color][flap], bx, by);
        } else if (p.kind === 'note') {
          const alpha = clamp(1 - p.age / p.life, 0, 1);
          painter.faded(alpha, () => painter.stamp(this.sprites.notes[p.note], p.x, p.y));
        } else if (p.kind === 'spark') {
          painter.rect(p.x, p.y, 2, 1, WHITE);
          painter.rect(p.x + 1, p.y - 1, 1, 3, P.gold[4]);
        }
      });
    }

    // ---- King's Book page: Decrees (order 5)
    showBookPage(body, foot) {
      this.seenDay = kingdom.day;
      const top = document.createElement('div');
      top.className = 'decree-book-head';
      const todayHtml = this.current
        ? `<div class="decree-today"><span class="decree-art">${iconImg(this.current.icon)}</span><div><strong>Today: ${this.current.name}</strong><p>${this.current.line} <em>${this.current.effectText}</em></p></div></div>`
        : '<p class="decree-none">No royal decree is active today.</p>';
      const favs = DECREES.filter((d) => (this.counts[d.id] ?? 0) >= 2)
        .sort((a, b) => (this.counts[b.id] ?? 0) - (this.counts[a.id] ?? 0))
        .slice(0, 3)
        .map((d) => d.name);
      const favText = favs.length ? ` Favourites: ${favs.join(', ')}.` : '';
      top.innerHTML = `${todayHtml}<p class="decree-counter"><strong>${this.givenCount} of ${DECREES.length}</strong> decrees given.${favText}</p>`;
      body.append(top);

      const grid = document.createElement('div');
      grid.className = 'decree-grid';
      DECREES.forEach((decree) => {
        const times = this.counts[decree.id] ?? 0;
        const card = document.createElement('article');
        card.className = `decree-tile${times > 0 ? ' is-known' : ' is-unknown'}${this.active === decree.id ? ' is-today' : ''}`;
        if (times > 0) {
          const star = times >= 2 ? ' <span class="decree-fav">Favourite</span>' : '';
          card.innerHTML = `<span class="decree-art">${iconImg(decree.icon)}</span><div class="decree-copy"><h3>${decree.name}${star}</h3><p class="decree-line">${decree.line}</p><p class="decree-effect">${decree.effectText}</p><span class="decree-times">Given ${times}x</span></div>`;
        } else {
          card.innerHTML = `<span class="decree-art is-shadow">${iconImg(decree.icon)}</span><div class="decree-copy"><h3>???</h3><p class="decree-line">Not yet given.</p></div>`;
        }
        grid.append(card);
      });
      body.append(grid);
      foot.textContent = 'Decrees wait ten days before appearing on the morning scroll again.';
    }

    pack() {
      return {
        unlocked: this.unlocked,
        refusedOn: this.refusedOn,
        active: this.active,
        activeDay: this.activeDay,
        offeredDay: this.offeredDay,
        offered: this.offered,
        lastUsed: this.lastUsed,
        counts: this.counts,
        pendingFollowUp: this.pendingFollowUp,
        followUpDay: this.followUpDay,
        doneFollowUps: this.doneFollowUps,
        wormsGivenDay: this.wormsGivenDay,
      };
    }

    unpack(saved) {
      Object.assign(this, {
        unlocked: saved.unlocked,
        refusedOn: saved.refusedOn,
        active: saved.active in DECREE_BY_ID ? saved.active : '',
        activeDay: saved.activeDay,
        offeredDay: saved.offeredDay,
        offered: saved.offered.filter((id) => id in DECREE_BY_ID),
        lastUsed: { ...saved.lastUsed },
        counts: { ...saved.counts },
        pendingFollowUp: saved.pendingFollowUp in DECREE_BY_ID ? saved.pendingFollowUp : '',
        followUpDay: saved.followUpDay,
        doneFollowUps: [...saved.doneFollowUps],
        wormsGivenDay: saved.wormsGivenDay,
      });
    }
  }

  const decrees = kingdom.add('decrees', new Decrees());
  SPECIALS.scribe = {
    from: 10,
    every: 3,
    get isUrgent() { return !decrees.unlocked; },
    next: (present, day) => decrees.nextSpecial(present, day),
    requestOf: (name) => decrees.requestOf(name),
  };
  kingsBook.addPage({
    id: 'decrees',
    title: 'Decrees',
    order: 5,
    isShown: () => decrees.unlocked || decrees.givenCount > 0,
    hasNews: () => Boolean(decrees.current) && decrees.seenDay !== kingdom.day,
    show: (body, foot) => decrees.showBookPage(body, foot),
  });
}
