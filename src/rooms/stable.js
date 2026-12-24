// The royal stable: the kingdom's animals live here, roam in quiet comedy, eat bread, learn tricks, leave morning
// presents in a basket by the door, and hold shows once two of them reach five hearts.
{
  const MAX_INSIDE = 8;
  const MAX_HEARTS = 5;
  const DAILY_GOODS_CAP = 6;
  const DOOR = { x: 86, left: 70, top: 23, width: 32, height: 48 };
  const BASKET_POS = { x: 112, y: 76 };
  const BEAM_CAT = { x: 52, y: 3 };
  const FLOOR_BOUNDS = { left: 28, right: 144, wideLeft: 24, wideRight: 176, top: 76, bottom: 96 };
  const STALLS = [
    { x: 26, y: 42, w: 19, plateX: 35.5 },
    { x: 47, y: 42, w: 19, plateX: 56.5 },
    { x: 106, y: 42, w: 19, plateX: 115.5 },
    { x: 127, y: 42, w: 19, plateX: 136.5 },
  ];
  const LANTERNS = [46, 126, 174];
  const CONFETTI_COLORS = [PALETTE.gold[4], PALETTE.red[3], PALETTE.blue[4], PALETTE.green[4], PALETTE.rose[4], '#ffffff'];

  // ---- Jethro's pitchfork and builder entry (day 8)
  ITEMS.stableFork = (layer, x, y, side) => {
    const { wood, stone } = PALETTE;
    layer.line(x, y + 6, x + 4 * side, y - 10, wood[3]);
    layer.line(x + side, y + 6, x + 5 * side, y - 10, wood[2]);
    const headX = x + 4 * side;
    layer.rect(headX - 2, y - 11, 5, 1, stone[3]);
    [-2, 0, 2].forEach((offset) => layer.rect(headX + offset, y - 16, 1, 5, stone[4]));
  };

  addBuilder({
    place: 'stable',
    day: 8,
    fact: 'stable-open',
    person: {
      name: 'Jethro the Stablehand',
      voice: 'gus',
      tone: -4.8,
      mark: 'horse-ask',
      look: { hair: 'brown', skin: 'tan', top: 'green', legs: 'brown', apron: true, hat: 'straw', item: 'stableFork' },
    },
    words: 'Your Majesty, the animals sleep in the rain! May I build them a warm wooden stable?',
    wordsAgain: 'A goose just stole my raincoat, Your Majesty! May I build that warm stable now?',
    thanks: 'Wait till they see the fresh hay! Even the goose smiled.',
    sorry: 'I will knit them little umbrellas, Your Majesty.',
    change: { wood: -6, gold: -20 },
    news: 'Jethro built a warm wooden stable for the animals.',
  });

  // ---- animal habits, gift types and tricks (14 distinct habits)
  const SPECIES_TABLE = {
    // bossy march & herding
    'gregory-honk': { habit: 'bossy', gift: 'button', trick: 'salute', size: 'small', note: 'Bosses bigger beasts around' },
    'sabrina-stilts': { habit: 'bossy', gift: 'button', trick: 'salute', size: 'tall', note: 'Struts on very long legs' },
    'peregrine-gulp': { habit: 'bossy', gift: 'egg', trick: 'salute', size: 'med', note: 'Inspects pockets for fish' },
    // dreamy hay chewers
    buttercup: { habit: 'chew', gift: 'stick', trick: 'bow', size: 'big', note: 'Chews hay with solemn dignity' },
    'little-moo': { habit: 'chew', gift: 'stick', trick: 'bow', size: 'med', note: 'Practices tiny polite moos' },
    chestnut: { habit: 'chew', gift: 'stick', trick: 'bow', size: 'big', note: 'Trots with royal posture' },
    thimble: { habit: 'chew', gift: 'stick', trick: 'bow', size: 'med', note: 'Prances on neat little hooves' },
    'patient-percy': { habit: 'chew', gift: 'stick', trick: 'bow', size: 'big', note: 'Thinks long thoughts about oats' },
    // fluffy hop & wool shake
    'woolly-winnie': { habit: 'fluff', gift: 'wool', trick: 'vault', size: 'med', note: 'Shakes clouds of soft wool' },
    'old-curlyhorn': { habit: 'fluff', gift: 'wool', trick: 'vault', size: 'med', note: 'Butts imaginary fences' },
    nibbles: { habit: 'fluff', gift: 'wool', trick: 'vault', size: 'med', note: 'Tests if boots are tasty' },
    'yep-and-nope': { habit: 'fluff', gift: 'wool', trick: 'vault', size: 'big', note: 'Agrees and disagrees at once' },
    // scratching & tail wag
    'scruff-mcbark': { habit: 'scratch', gift: 'stick', trick: 'spin', size: 'small', note: 'Fetches the best oak sticks' },
    longfellow: { habit: 'scratch', gift: 'stick', trick: 'spin', size: 'med', note: 'Stretches across two stalls' },
    'big-moppy': { habit: 'scratch', gift: 'stick', trick: 'spin', size: 'big', note: 'Sheds fluff like a gentle cloud' },
    'spotless-fred': { habit: 'scratch', gift: 'stick', trick: 'spin', size: 'big', note: 'Sniffs out lost slippers' },
    button: { habit: 'scratch', gift: 'stick', trick: 'spin', size: 'small', note: 'Chases its own eager tail' },
    'honest-rusty': { habit: 'scratch', gift: 'button', trick: 'spin', size: 'med', note: 'Collects shiny trinkets politely' },
    // curled nap & purr
    marmalade: { habit: 'nap', gift: 'button', trick: 'regal', size: 'small', note: 'Naps in every sunbeam' },
    'midnight-mittens': { habit: 'nap', gift: 'poem', trick: 'regal', size: 'small', note: 'Writes poems in the dust' },
    'baron-whiskers': { habit: 'nap', gift: 'button', trick: 'regal', size: 'med', note: 'Judges the hay with one eye' },
    'duchess-snowpuff': { habit: 'nap', gift: 'wool', trick: 'regal', size: 'small', note: 'Grooms her royal whiskers' },
    honeybun: { habit: 'nap', gift: 'stick', trick: 'bow', size: 'big', note: 'Dreams of warm honey loaves' },
    'ursula-halfawake': { habit: 'nap', gift: 'stick', trick: 'bow', size: 'big', note: 'Snores softly until spring' },
    'zebulon-soon': { habit: 'nap', gift: 'poem', trick: 'inch', size: 'med', note: 'Plans to move next Tuesday' },
    // pecking & floor scratching
    pip: { habit: 'peck', gift: 'egg', trick: 'salute', size: 'small', note: 'Pecks with duchess manners' },
    'henrietta-fluff': { habit: 'peck', gift: 'egg', trick: 'salute', size: 'small', note: 'Counts every straw twice' },
    'dotty-brownfeather': { habit: 'peck', gift: 'egg', trick: 'salute', size: 'small', note: 'Clucks news to the rafters' },
    'captain-cockadoodle': { habit: 'peck', gift: 'egg', trick: 'salute', size: 'small', note: 'Crows at slightly wrong hours' },
    'olga-headfirst': { habit: 'peck', gift: 'egg', trick: 'salute', size: 'tall', note: 'Checks her own shy hole' },
    // snuffling & rooting in straw
    'petunia-trotter': { habit: 'root', gift: 'stick', trick: 'playdead', size: 'med', note: 'Roots joyfully through the hay' },
    puddles: { habit: 'root', gift: 'stick', trick: 'playdead', size: 'small', note: 'Finds mud in a dry barn' },
    prickle: { habit: 'root', gift: 'stick', trick: 'playdead', size: 'small', note: 'Snuffles for crunchy beetles' },
    'mister-burrows': { habit: 'root', gift: 'stick', trick: 'playdead', size: 'med', note: 'Tidies straw into neat rows' },
    'reginald-blinkley': { habit: 'root', gift: 'stick', trick: 'playdead', size: 'small', note: 'Peers closely at every boot' },
    // waddle & splash-shake
    'papa-waddle': { habit: 'waddle', gift: 'egg', trick: 'salute', size: 'small', note: 'Leads his parade in single file' },
    'umberto-wrongturn': { habit: 'waddle', gift: 'button', trick: 'spin', size: 'small', note: 'Checks the compass once more' },
    'yolanda-clapper': { habit: 'waddle', gift: 'button', trick: 'spin', size: 'med', note: 'Claps for every visitor' },
    'walter-tuskington': { habit: 'waddle', gift: 'stick', trick: 'bow', size: 'big', note: 'Rests his splendid whiskers' },
    'sidney-sidestep': { habit: 'waddle', gift: 'button', trick: 'spin', size: 'small', note: 'Scuttles sideways everywhere' },
    // springy leapers
    'hoppington-green': { habit: 'leap', gift: 'poem', trick: 'superhop', size: 'small', note: 'Leaps over puddles and boots' },
    'clover-hopwell': { habit: 'leap', gift: 'wool', trick: 'superhop', size: 'small', note: 'Twitches nose at every apple' },
    'fern-lightfoot': { habit: 'leap', gift: 'stick', trick: 'superhop', size: 'big', note: 'Steps quieter than falling snow' },
    // wise swivellers & talkers
    'professor-hoot': { habit: 'swivel', gift: 'poem', trick: 'accept', size: 'small', note: 'Lectures the rafters at dusk' },
    glint: { habit: 'swivel', gift: 'button', trick: 'accept', size: 'small', note: 'Collects buttons and royal words' },
    magnifico: { habit: 'swivel', gift: 'button', trick: 'regal', size: 'med', note: 'Shows off his grand tail' },
    // slow dignified crawlers
    'slow-solomon': { habit: 'crawl', gift: 'poem', trick: 'inch', size: 'small', note: 'Races nobody and wins peace' },
    'nigel-nextplease': { habit: 'crawl', gift: 'poem', trick: 'inch', size: 'small', note: 'Files tiny straw permits' },
    'rollo-stayput': { habit: 'crawl', gift: 'stick', trick: 'inch', size: 'med', note: 'Sits firmly like a loyal stone' },
    // quick nibblers & darters
    crumb: { habit: 'dart', gift: 'button', trick: 'superhop', size: 'small', note: 'Scampers faster than a blink' },
    'filbert-quicktail': { habit: 'dart', gift: 'stick', trick: 'superhop', size: 'small', note: 'Hides acorns in every corner' },
    'snaffle-leftsock': { habit: 'dart', gift: 'button', trick: 'spin', size: 'small', note: 'Hunts for spare left socks' },
    'violet-freshair': { habit: 'dart', gift: 'poem', trick: 'spin', size: 'small', note: 'Spritzes hay with lavender' },
    // hoverers & buzzers
    bumbles: { habit: 'hover', gift: 'button', trick: 'superhop', size: 'small', note: 'Dances figure-eights in midair' },
    'twinkle-and-sons': { habit: 'hover', gift: 'button', trick: 'superhop', size: 'small', note: 'Spells tiny glowing greetings' },
    'ruby-plus-four': { habit: 'hover', gift: 'button', trick: 'superhop', size: 'small', note: 'Counts spots with the family' },
    'vincent-notmoth': { habit: 'hover', gift: 'poem', trick: 'superhop', size: 'med', note: 'Admires the lanterns politely' },
    // oddball wobblers
    'tuppence-toot': { habit: 'wobble', gift: 'stick', trick: 'bow', size: 'big', note: 'Toots cheerfully with her trunk' },
    'trudy-tremble': { habit: 'wobble', gift: 'button', trick: 'spin', size: 'small', note: 'Wobbles to her own secret beat' },
    'stanley-ouch': { habit: 'wobble', gift: 'button', trick: 'inch', size: 'med', note: 'Guards his balloons with care' },
    'vera-simmerdown': { habit: 'wobble', gift: 'stick', trick: 'bow', size: 'med', note: 'Keeps a very calm warm glow' },
    'rupert-blendwell': { habit: 'wobble', gift: 'poem', trick: 'spin', size: 'small', note: 'Matches the hay almost well' },
  };

  const HABIT_LABELS = {
    bossy: 'Bossy strutter',
    chew: 'Happy hay chewer',
    fluff: 'Fluffy bouncer',
    scratch: 'Eager scratcher',
    nap: 'Sunbeam napper',
    peck: 'Busy floor pecker',
    root: 'Straw snuffer',
    waddle: 'Proud waddler',
    leap: 'Springy leaper',
    swivel: 'Wise watcher',
    crawl: 'Dignified stroller',
    dart: 'Quick nibbler',
    hover: 'Airy dancer',
    wobble: 'Joyful wobbler',
  };

  const SILLY_POEMS = [
    'Oats are gold, hay is neat, / Your Majesty has the finest feet.',
    'One warm loaf, a gentle pat, / Even the goose approves of that.',
    'The barn is dry, the lanterns glow, / Who ate the bucket? Nobody will know.',
    'Roses are red, apples are sweet, / We wrote this poem with muddy feet.',
    'Dear King, your crown is shiny and tall, / Please bring two loaves next time you call.',
    'A sheep, a cow, a stately hen: / We rate this royal stable ten of ten.',
    'Click clack hooves upon the floor, / Drop one crumb and we beg for more.',
    'The moon is round, the straw is deep, / Two loud snores and we fall asleep.',
  ];

  const GIFT_INFO = {
    stick: { goods: { wood: 1 }, labels: ['a fine oak stick', 'a tidy bundle of twigs', 'a stout barn branch'] },
    button: { goods: { gold: 1 }, labels: ['a shiny brass button', 'a lucky lost coin', 'a bright buckle'] },
    wool: { goods: { gold: 1 }, labels: ['a warm tuft of wool', 'a combed fleece puff', 'a soft ball of yarn'] },
    egg: { goods: { bread: 1 }, labels: ['a speckled fresh egg', 'a warm barn egg', 'a prized breakfast egg'] },
    poem: { goods: {}, labels: ['a slightly chewed poem'] },
  };

  function speciesOf(id) {
    return SPECIES_TABLE[id] || { habit: 'wobble', gift: 'stick', trick: 'spin', size: 'med', note: 'Enjoys the warm barn hay' };
  }

  function voiceOf(id) {
    if (id === 'pip') return { voice: 'hen', tone: 2.5 };
    const entry = CAST_VOICES[id];
    if (entry && entry.voice) return entry;
    return { voice: 'sheep', tone: 0 };
  }

  function animalCatalog() {
    const list = CAST.filter((entry) => (entry.group === 'animals' || entry.group === 'creatures') && entry.look && entry.look.animal);
    return list;
  }

  function residentInfo(id) {
    if (id === 'pip') return { id: 'pip', name: 'Pip the Hen', look: null, isPip: true };
    const found = CAST.find((entry) => entry.id === id);
    if (!found) return null;
    return { id: found.id, name: found.name, look: found.look, isPip: false };
  }

  // ---- persistent kingdom part: hearts, feeding, inside/meadow roster, morning gifts, show bets
  class StablePart {
    constructor() {
      this.example = {
        hearts: listed(wholeFrom(0, MAX_HEARTS)),
        fedDay: listed(wholeFrom(0)),
        heartDay: listed(wholeFrom(0)),
        inside: [''],
        starterGiven: false,
        lastVisitDay: wholeFrom(0),
        basketDay: wholeFrom(0),
        basket: [{ from: '', kind: '', label: '', goods: isGift, poem: '' }],
        betDay: wholeFrom(0),
        showsDone: wholeFrom(0),
        raceSeed: wholeFrom(0),
      };
      this.reset();
    }

    reset() {
      this.hearts = {};
      this.fedDay = {};
      this.heartDay = {};
      this.inside = [];
      this.starterGiven = false;
      this.lastVisitDay = 0;
      this.basketDay = 0;
      this.basket = [];
      this.betDay = 0;
      this.showsDone = 0;
      this.raceSeed = 1;
    }

    start() {
      if (kingdom.has('stable-open')) {
        this.ensureResidents();
        if (this.basketDay < kingdom.day) this.makeMorningGifts(kingdom.day);
      }
    }

    learned(fact) {
      if (fact === 'stable-open') {
        this.ensureResidents();
        if (this.basketDay === 0) this.basketDay = kingdom.day;
      }
      if (fact === 'pip-lives-here') this.ensureResidents();
    }

    answered() {
      if (kingdom.has('stable-open')) this.ensureResidents();
    }

    morning(day) {
      if (!kingdom.has('stable-open')) return;
      this.ensureResidents();
      if (this.basketDay < day) this.makeMorningGifts(day);
    }

    // All animals the king accepted + Pip + starter pair if none yet when built.
    allResidentIds() {
      const ids = [];
      const people = kingdom.part('chronicle')?.people ?? {};
      animalCatalog().forEach((entry) => {
        if ((people[entry.id]?.yes ?? 0) > 0) ids.push(entry.id);
      });
      if (kingdom.has('pip-lives-here')) ids.push('pip');
      if (this.starterGiven) {
        ['woolly-winnie', 'gregory-honk'].forEach((id) => {
          if (!ids.includes(id)) ids.unshift(id);
        });
      }
      return ids;
    }

    ensureResidents() {
      let ids = this.allResidentIds();
      if (ids.length === 0 && kingdom.has('stable-open')) {
        this.starterGiven = true;
        ids = this.allResidentIds();
      }
      const valid = new Set(ids);
      this.inside = this.inside.filter((id) => valid.has(id));
      ids.forEach((id) => {
        if (!(id in this.hearts)) this.hearts[id] = 0;
        if (this.inside.length < MAX_INSIDE && !this.inside.includes(id)) this.inside.push(id);
      });
      return ids;
    }

    heartsOf(id) {
      return clamp(this.hearts[id] ?? 0, 0, MAX_HEARTS);
    }

    isFedToday(id) {
      return (this.fedDay[id] ?? 0) === kingdom.day;
    }

    canGainHeartToday(id) {
      return this.heartsOf(id) < MAX_HEARTS && (this.heartDay[id] ?? 0) < kingdom.day;
    }

    giveHeart(id) {
      if (!this.canGainHeartToday(id)) return false;
      this.hearts[id] = this.heartsOf(id) + 1;
      this.heartDay[id] = kingdom.day;
      return true;
    }

    markFed(id) {
      this.fedDay[id] = kingdom.day;
      return this.giveHeart(id);
    }

    setInside(id, wantIn) {
      const ids = this.ensureResidents();
      if (!ids.includes(id)) return false;
      const isIn = this.inside.includes(id);
      if (wantIn === isIn) return true;
      if (wantIn) {
        if (this.inside.length >= MAX_INSIDE) return false;
        this.inside.push(id);
      } else {
        this.inside = this.inside.filter((other) => other !== id);
      }
      return true;
    }

    fiveHeartIds() {
      return this.ensureResidents().filter((id) => this.heartsOf(id) >= MAX_HEARTS);
    }

    // Deterministic morning gifts from residents with 3+ hearts; capped at 6 goods/day, favouring wood & gold.
    makeMorningGifts(day) {
      this.basketDay = day;
      const ids = this.ensureResidents().filter((id) => this.heartsOf(id) >= 3);
      if (ids.length === 0) return;
      const existingGoods = this.basket.reduce((sum, item) => sum + Object.values(item.goods).reduce((a, b) => a + b, 0), 0);
      let budget = Math.max(0, DAILY_GOODS_CAP - existingGoods);
      let breadLeft = Math.max(0, 1 - this.basket.reduce((sum, item) => sum + (item.goods.bread ?? 0), 0));
      let hasPoem = this.basket.some((item) => item.kind === 'poem');
      const ranked = ids.map((id, i) => ({
        id,
        hearts: this.heartsOf(id),
        roll: noiseAt(day * 13 + i, id.length * 7 + id.charCodeAt(0), 19),
      })).sort((a, b) => b.hearts - a.hearts || a.roll - b.roll);

      ranked.forEach(({ id, hearts, roll }, idx) => {
        const chance = hearts >= 5 ? 0.9 : hearts === 4 ? 0.72 : 0.55;
        if (roll > chance) return;
        const spec = speciesOf(id);
        let kind = spec.gift;
        if (kind === 'egg' && breadLeft <= 0) kind = roll < 0.35 ? 'stick' : 'button';
        if (kind === 'poem') {
          if (hasPoem) kind = 'button';
          else hasPoem = true;
        }
        const info = GIFT_INFO[kind];
        const baseGoods = { ...info.goods };
        const baseCount = Object.values(baseGoods).reduce((a, b) => a + b, 0);
        if (baseCount > 0) {
          if (budget <= 0) return;
          const key = Object.keys(baseGoods)[0];
          const extra = hearts >= 5 && key !== 'bread' && budget >= 2 && noiseAt(day, idx, 31) > 0.55 ? 2 : 1;
          const raw = Math.min(budget, extra);
          const finalAmount = Math.min(budget, Math.max(1, Math.round(bonuses.amount('stable', raw))));
          baseGoods[key] = finalAmount;
          budget -= finalAmount;
          if (key === 'bread') breadLeft -= finalAmount;
        }
        const label = info.labels[Math.floor(noiseAt(day, idx, 43) * info.labels.length)];
        const poem = kind === 'poem' ? SILLY_POEMS[Math.floor(noiseAt(day, idx, 59) * SILLY_POEMS.length)] : '';
        const who = residentInfo(id)?.name ?? id;
        this.basket.push({ from: who, kind, label, goods: baseGoods, poem });
      });
      // Rare extra silly poem from a 5-heart friend if none yet.
      if (!hasPoem && ranked.some((r) => r.hearts >= 5) && noiseAt(day, 9, 71) > 0.6) {
        const poet = ranked.find((r) => r.hearts >= 5);
        const who = residentInfo(poet.id)?.name ?? poet.id;
        const poem = SILLY_POEMS[Math.floor(noiseAt(day, 3, 83) * SILLY_POEMS.length)];
        this.basket.push({ from: who, kind: 'poem', label: 'a royal barn poem', goods: {}, poem });
      }
    }

    basketTotals() {
      const totals = {};
      this.basket.forEach(({ goods }) => {
        Object.entries(goods).forEach(([key, amount]) => {
          if (amount > 0) totals[key] = (totals[key] ?? 0) + amount;
        });
      });
      return totals;
    }

    takeBasket() {
      const taken = this.basket;
      this.basket = [];
      return taken;
    }

    giftNow() {
      if (!kingdom.has('stable-open') || this.basket.length === 0) return null;
      const totals = this.basketTotals();
      if ((totals.wood ?? 0) >= (totals.gold ?? 0) && (totals.wood ?? 0) > 0) return 'wood';
      if ((totals.gold ?? 0) > 0) return 'gold';
      if ((totals.bread ?? 0) > 0) return 'bread';
      return 'gold';
    }

    nextRaceWinner() {
      this.raceSeed += 1;
      return noiseAt(this.raceSeed, kingdom.day, 97) < 0.5 ? 0 : 1;
    }

    pack() {
      return {
        hearts: this.hearts,
        fedDay: this.fedDay,
        heartDay: this.heartDay,
        inside: this.inside,
        starterGiven: this.starterGiven,
        lastVisitDay: this.lastVisitDay,
        basketDay: this.basketDay,
        basket: this.basket,
        betDay: this.betDay,
        showsDone: this.showsDone,
        raceSeed: this.raceSeed,
      };
    }

    unpack(saved) {
      this.hearts = { ...saved.hearts };
      this.fedDay = { ...saved.fedDay };
      this.heartDay = { ...saved.heartDay };
      this.inside = [...saved.inside];
      this.starterGiven = saved.starterGiven;
      this.lastVisitDay = saved.lastVisitDay;
      this.basketDay = saved.basketDay;
      this.basket = saved.basket.map((item) => ({ ...item, goods: { ...item.goods } }));
      this.betDay = saved.betDay;
      this.showsDone = saved.showsDone;
      this.raceSeed = saved.raceSeed;
    }
  }

  const stable = kingdom.add('stable', new StablePart());
  PLACES.stable.giftNow = () => stable.giftNow();

  // ---- pixel art drawings of the stable scene (same hand as inn.js and kitchen.js)
  function drawStableWall(layer) {
    const { wood, plaster, stone, dirt, gold } = PALETTE;
    drawPlaster(layer, 0, -CEILING_HEIGHT, VIEW.width, 50 + CEILING_HEIGHT);
    // Warm timber framing on upper plaster wall
    [22, 66, 106, 148, 186].forEach((x) => {
      layer.rect(x, 0, 4, 50, wood[2]);
      layer.rect(x, 0, 1, 50, wood[3]);
      layer.rect(x + 3, 0, 1, 50, wood[1]);
    });
    // Diagonal corner braces under ceiling beam
    [[26, 20, 35, 11], [65, 20, 56, 11], [110, 20, 119, 11], [147, 20, 138, 11]].forEach(([x0, y0, x1, y1]) => {
      layer.line(x0, y0, x1, y1, wood[2]);
      layer.line(x0, y0 - 1, x1, y1 - 1, wood[3]);
    });
    // Lower wooden barn boards and stone footing
    for (let x = 0; x < VIEW.width; x += 1) {
      const board = Math.floor(x / 6);
      const tone = x % 6 === 0 ? 1 : 2 + (noiseAt(board, 11) > 0.55 ? 1 : 0);
      layer.rect(x, 48, 1, 20, wood[tone]);
    }
    layer.rect(0, 47, VIEW.width, 2, wood[3]);
    layer.rect(0, 47, VIEW.width, 1, wood[4]);
    layer.rect(0, 49, VIEW.width, 1, wood[1]);
    drawBricks(layer, 0, 67, VIEW.width, 6, stone);
    // Ceiling planks & thick rafters
    drawPlanks(layer, 0, -CEILING_HEIGHT, VIEW.width, 8, 8);
    [20, 64, 104, 146, 184].forEach((x) => {
      layer.rect(x, -CEILING_HEIGHT, 8, 11, wood[2]);
      layer.rect(x, -CEILING_HEIGHT, 2, 11, wood[3]);
      layer.rect(x, 5, 8, 1, wood[0]);
    });
    // Barn floor: warm timber planks like the inn, dusted with golden barn straw
    drawPlankFloor(layer, PALETTE.wood, false);
    for (let i = 0; i < 68; i += 1) {
      const sx = 8 + Math.floor(noiseAt(i, 3, 5) * (VIEW.width - 16));
      const sy = FLOOR_Y + 3 + Math.floor(noiseAt(i, 7, 5) * 35);
      const len = 2 + (i % 3);
      layer.rect(sx, sy, len, 1, i % 3 === 0 ? gold[4] : plaster[2]);
    }
  }

  function drawHayMound(part, cx, cy, rx, ry) {
    const { gold, orange } = PALETTE;
    const hayRamp = [orange[1], orange[2], gold[2], gold[3], gold[4]];
    part.blob(cx, cy, rx, ry, hayRamp, 0.08);
    for (let i = 0; i < Math.round(rx * 1.4); i += 1) {
      const ox = Math.round((noiseAt(cx + i, cy, 4) - 0.5) * rx * 1.7);
      const oy = Math.round((noiseAt(cx, cy + i, 9) - 0.4) * ry * 1.4);
      part.rect(cx + ox, cy + oy, 2, 1, i % 2 ? gold[4] : orange[2]);
    }
  }

  function drawStallBox(layer, { x, y, w }) {
    const { wood, gold, stone, plaster } = PALETTE;
    layer.outlined((part) => {
      // Back wooden rails
      part.rect(x + 2, y + 3, w - 4, 2, wood[2]);
      part.rect(x + 2, y + 8, w - 4, 2, wood[2]);
      // Cozy hay bedding peeking over the front
      drawHayMound(part, x + w / 2, y + 13, w / 2 - 2, 4);
      // Front half-wall boards
      for (let bx = x + 1; bx < x + w - 1; bx += 1) {
        const isGap = (bx - x) % 4 === 0;
        part.rect(bx, y + 13, 1, 18, isGap ? wood[1] : wood[2]);
        if (!isGap && (bx - x) % 4 === 1) part.rect(bx, y + 13, 1, 18, wood[3]);
      }
      // Top rail and corner posts
      part.rect(x, y + 11, w, 3, wood[3]);
      part.rect(x, y + 11, w, 1, wood[4]);
      part.rect(x, y + 13, w, 1, wood[1]);
      [x, x + w - 3].forEach((px) => {
        part.rect(px, y, 3, 31, wood[2]);
        part.rect(px, y, 1, 31, wood[3]);
        part.rect(px, y - 1, 3, 1, wood[4]);
      });
      // Iron latch
      part.rect(x + w - 4, y + 16, 3, 2, stone[2]);
      part.dot(x + w - 3, y + 16, stone[4]);
      // Wooden name plate mounted on the front
      const px = x + 3;
      const py = y + 16;
      part.rect(px, py, w - 6, 5, wood[1]);
      part.rect(px + 1, py + 1, w - 8, 3, plaster[4]);
      part.dot(px + 1, py + 2, gold[3]);
      part.dot(px + w - 8, py + 2, gold[3]);
    });
  }

  function drawBarnDoorFrame(layer) {
    const { wood, stone, gold } = PALETTE;
    const { left, top, width, height } = DOOR;
    layer.outlined((part) => {
      // Heavy lintel and posts
      part.rect(left - 3, top - 4, width + 6, 4, wood[3]);
      part.rect(left - 3, top - 4, width + 6, 1, wood[4]);
      part.rect(left - 3, top - 1, width + 6, 1, wood[1]);
      part.rect(left - 3, top, 3, height, wood[2]);
      part.rect(left - 3, top, 1, height, wood[3]);
      part.rect(left + width, top, 3, height, wood[2]);
      part.rect(left + width, top, 1, height, wood[3]);
      // Open barn door wings swung out to each side
      [[left - 8, 1], [left + width + 3, -1]].forEach(([dx]) => {
        part.rect(dx, top + 1, 5, height - 2, wood[2]);
        part.rect(dx, top + 1, 1, height - 2, wood[3]);
        part.rect(dx, top + 6, 5, 2, wood[1]);
        part.rect(dx, top + height - 9, 5, 2, wood[1]);
        part.line(dx, top + 8, dx + 4, top + height - 10, wood[3]);
        part.rect(dx + 1, top + 7, 3, 1, stone[2]);
        part.rect(dx + 1, top + height - 8, 3, 1, stone[2]);
      });
      // Lucky horseshoe above the door
      const hx = left + width / 2;
      const hy = top - 8;
      part.rect(hx - 2, hy, 5, 1, stone[3]);
      part.rect(hx - 3, hy + 1, 2, 4, stone[3]);
      part.rect(hx + 2, hy + 1, 2, 4, stone[2]);
      part.dot(hx - 2, hy + 1, stone[4]);
      part.dot(hx + 2, hy + 4, gold[3]);
    });
  }

  function drawBarnLantern(part, x, topY) {
    const { stone, gold, orange } = PALETTE;
    part.rect(x, topY, 1, 4, stone[1]);
    part.rect(x - 2, topY + 4, 5, 1, stone[2]);
    part.rect(x - 3, topY + 5, 7, 1, stone[3]);
    part.rect(x - 2, topY + 6, 5, 5, gold[4]);
    part.rect(x - 1, topY + 7, 3, 3, orange[4]);
    part.rect(x - 2, topY + 6, 1, 5, stone[1]);
    part.rect(x + 2, topY + 6, 1, 5, stone[1]);
    part.rect(x - 3, topY + 11, 7, 2, stone[2]);
    part.rect(x - 2, topY + 11, 5, 1, stone[3]);
  }

  function drawStableThings(layer) {
    const { wood, stone, red, gold, brown, plaster, green } = PALETTE;
    // Left hayloft and wooden ladder
    layer.outlined((part) => {
      drawHayMound(part, 10, 17, 11, 6);
      part.rect(0, 21, 22, 3, wood[3]);
      part.rect(0, 21, 22, 1, wood[4]);
      part.rect(0, 23, 22, 1, wood[1]);
      part.rect(18, 24, 2, 4, wood[2]);
      // Ladder leaning up to loft
      part.line(15, 22, 10, 72, wood[3]);
      part.line(21, 22, 16, 72, wood[2]);
      for (let r = 0; r < 7; r += 1) {
        const ry = 27 + r * 6;
        const rx = Math.round(15 - r * 0.65);
        part.rect(rx, ry, 6, 2, wood[4]);
      }
    });
    // Four stall boxes with name plates
    STALLS.forEach((stall) => drawStallBox(layer, stall));
    // Extra cozy tack & hay nook on the right wall for desktop richness
    layer.outlined((part) => {
      // Wall shelf with grooming brushes and oat jars (clear below the right lantern)
      part.rect(152, 36, 32, 3, wood[3]);
      part.rect(152, 36, 32, 1, wood[4]);
      [155, 180].forEach((sx) => part.rect(sx, 39, 2, 3, wood[2]));
      // Oat jar, tonic bottle, grooming brush
      part.rect(155, 29, 6, 7, plaster[3]);
      part.rect(156, 29, 2, 7, plaster[4]);
      part.rect(155, 27, 6, 2, red[3]);
      part.rect(164, 30, 4, 6, green[3]);
      part.rect(165, 28, 2, 2, green[2]);
      part.rect(171, 32, 9, 4, wood[4]);
      part.rect(171, 34, 9, 2, plaster[2]);
      // Bridle hanging on a peg
      part.rect(191, 26, 2, 2, stone[3]);
      part.rect(189, 28, 6, 9, brown[2]);
      part.rect(190, 29, 4, 7, plaster[2]);
      part.rect(190, 36, 4, 2, gold[3]);
      // Saddle on a wooden horse rack
      part.rect(156, 56, 2, 16, wood[2]);
      part.rect(174, 56, 2, 16, wood[2]);
      part.rect(154, 54, 24, 3, wood[3]);
      part.rect(159, 49, 14, 7, red[3]);
      part.rect(159, 49, 14, 2, red[4]);
      part.rect(161, 47, 10, 6, brown[3]);
      part.rect(162, 46, 4, 2, brown[4]);
      part.rect(168, 46, 3, 2, brown[4]);
      // Leaning broom & pitchfork
      part.line(196, 44, 192, 72, wood[3]);
      part.shape([[189, 66], [195, 66], [197, 73], [187, 73]], gold, 0.05);
      part.line(202, 42, 200, 72, wood[2]);
      part.rect(199, 40, 5, 1, stone[3]);
      [199, 201, 203].forEach((tx) => part.rect(tx, 35, 1, 5, stone[4]));
    });
    // Barn door frame and horseshoe
    drawBarnDoorFrame(layer);
    // Long horizontal oak ceiling beam for the barn cat & lanterns
    layer.outlined((part) => {
      part.rect(20, 11, 168, 4, wood[2]);
      part.rect(20, 11, 168, 1, wood[4]);
      part.rect(20, 14, 168, 1, wood[1]);
    });
    // Three hanging wrought-iron lanterns (clear of the horseshoe above the door)
    LANTERNS.forEach((lx) => layer.outlined((part) => drawBarnLantern(part, lx, 14)));
    // Hanging dried corn & braided hay bunches from the beam
    [[31, 'gold'], [143, 'orange'], [193, 'gold']].forEach(([cx, ramp]) => layer.outlined((part) => {
      part.rect(cx, 15, 1, 3, wood[1]);
      part.blob(cx - 1, 20, 2, 3, PALETTE[ramp], 0.1);
      part.blob(cx + 2, 21, 2, 3, PALETTE[ramp], 0.02);
      part.rect(cx - 1, 17, 4, 2, PALETTE.leaf[2]);
    }));
  }

  function drawHayBale(part, x, y, w, h) {
    const { gold, orange, brown } = PALETTE;
    part.rect(x, y, w, h, gold[3]);
    part.rect(x, y, w, 2, gold[4]);
    part.rect(x, y + h - 2, w, 2, orange[2]);
    part.rect(x + w - 3, y, 3, h, gold[2]);
    for (let i = 0; i < w; i += 2) {
      part.dot(x + i, y + 2 + (i % Math.max(2, h - 4)), i % 4 ? gold[4] : orange[2]);
    }
    [Math.floor(w * 0.28), Math.floor(w * 0.72)].forEach((tw) => {
      part.rect(x + tw, y, 1, h, brown[2]);
    });
  }

  function drawStableFront(layer) {
    const { wood, stone, blue, red, leaf } = PALETTE;
    // Left foreground: stacked hay bales & wooden water bucket
    layer.outlined((part) => {
      drawHayBale(part, -2, 86, 20, 12);
      drawHayBale(part, 1, 76, 16, 10);
    });
    layer.outlined((part) => {
      part.shape([[13, 94], [25, 94], [24, 106], [14, 106]], wood, 0.04);
      part.rect(14, 94, 10, 2, blue[3]);
      part.rect(15, 94, 4, 1, blue[4]);
      part.rect(13, 97, 12, 1, stone[2]);
      part.rect(14, 103, 10, 1, stone[2]);
    });
    // Right foreground: apple barrel & hay bale
    layer.outlined((part) => {
      drawHayBale(part, 188, 91, 22, 12);
    });
    layer.outlined((part) => {
      [[183, 81], [189, 80], [195, 81], [186, 78], [192, 78]].forEach(([ax, ay]) => part.blob(ax, ay, 3.2, 3.2, red, 0.1));
      part.rect(189, 74, 1, 2, wood[1]);
      part.rect(190, 74, 2, 1, leaf[3]);
      part.shape([[180, 82], [198, 82], [200, 92], [198, 103], [180, 103], [178, 92]], wood, 0.03);
      [184, 189, 194].forEach((sx) => part.rect(sx, 82, 1, 21, wood[1]));
      [86, 98].forEach((hy) => { part.rect(179, hy, 20, 2, stone[2]); part.rect(179, hy, 20, 1, stone[3]); });
    });
  }

  function drawStableShade(layer) {
    const lights = LANTERNS.map((x) => ({ x, y: 26, size: 54 }));
    lights.push({ x: DOOR.x, y: 58, size: 68 });
    const colors = ['rgba(255, 196, 106, 0.18)', 'rgba(255, 196, 106, 0.08)', null, `rgba(${SHADE_COLOR}, 0.12)`, `rgba(${SHADE_COLOR}, 0.22)`];
    for (let y = 0; y < PLACE_HEIGHT; y += 1) {
      for (let x = 0; x < VIEW.width; x += 1) {
        const dist = Math.min(...lights.map((l) => Math.hypot(x - l.x, (y - l.y) * 1.15) / l.size));
        const color = toneAt(colors, dist * 0.48, x, y, 0.2);
        if (color) layer.dot(x, y, color);
      }
    }
  }

  function buildStableScene() {
    const scene = buildScene(drawStableWall);
    scene.stamp(buildScene(drawStableThings, true, 0.44));
    drawStableShade(scene);
    scene.stamp(buildScene(drawStableFront, true, 0.18));
    // Clear the doorway opening so the live seasonal meadow shows cleanly inside it.
    scene.context.clearRect(DOOR.left, DOOR.top + CEILING_HEIGHT, DOOR.width, DOOR.height);
    return scene;
  }

  // Seasonal meadow visible through the open barn double door.
  function drawMeadow(season) {
    const { blue, grass, leaf, wood, white, gold, orange, rose } = PALETTE;
    const layer = new PixelLayer(DOOR.width, DOOR.height);
    const skies = {
      spring: [blue[3], blue[4], '#d0f2f8', '#f6f8da'],
      summer: [blue[3], blue[4], '#c9eef8', '#f4f6d8'],
      autumn: [blue[2], blue[3], '#e8d8c8', '#f8e3b2'],
      winter: [blue[2], '#8eb8dc', '#d2e6f2', '#f2f6fa'],
    };
    const sky = skies[season] || skies.summer;
    for (let y = 0; y < DOOR.height; y += 1) {
      for (let x = 0; x < DOOR.width; x += 1) {
        layer.dot(x, y, toneAt(sky, y / DOOR.height, x, y, 0.9));
      }
    }
    // Fluffy white cloud
    [[7, 8, 5, 3], [13, 7, 6, 4], [19, 9, 4, 2]].forEach(([cx, cy, rx, ry]) => {
      layer.blob(cx, cy, rx, ry, [white[2], white[3], '#ffffff'], 0.25);
    });
    // Sun in summer/spring
    if (season === 'summer' || season === 'spring') {
      layer.blob(26, 6, 3.2, 3.2, [gold[3], gold[4], '#ffffff'], 0.25);
    }
    // Rolling meadow hills tinted by season
    const farColor = { spring: grass[3], summer: grass[3], autumn: gold[2], winter: white[3] }[season] || grass[3];
    const nearColor = { spring: grass[2], summer: grass[2], autumn: orange[2], winter: white[2] }[season] || grass[2];
    const treeRamp = { spring: leaf, summer: leaf, autumn: orange, winter: white }[season] || leaf;
    for (let x = 0; x < DOOR.width; x += 1) {
      const farY = Math.round(27 - 3 * Math.sin(x / 8 + 0.5));
      const nearY = Math.round(35 - 2 * Math.sin(x / 10 + 3));
      layer.rect(x, farY, 1, DOOR.height - farY, farColor);
      layer.rect(x, nearY, 1, DOOR.height - nearY, nearColor);
    }
    // Tiny distant trees on the far hill
    [[6, 25], [24, 26]].forEach(([tx, ty]) => {
      layer.rect(tx, ty - 3, 2, 4, wood[1]);
      layer.blob(tx + 0.5, ty - 6, 4, 3.6, treeRamp, 0.05);
    });
    // Spring blossoms or wildflowers
    if (season === 'spring' || season === 'summer') {
      const flower = season === 'spring' ? rose[4] : gold[4];
      [[5, 39], [14, 38], [22, 41], [27, 37]].forEach(([fx, fy]) => layer.dot(fx, fy, flower));
    }
    // Rustic wooden paddock fence across the lower doorway
    layer.rect(0, 41, DOOR.width, 2, wood[3]);
    layer.rect(0, 41, DOOR.width, 1, wood[4]);
    layer.rect(0, 45, DOOR.width, 2, wood[2]);
    [4, 15, 27].forEach((px) => {
      layer.rect(px, 38, 2, 10, wood[2]);
      layer.rect(px, 38, 1, 10, wood[3]);
    });
    tintLayer(layer, TINT.view * 0.55);
    return layer;
  }

  // ---- small sprites: barn cat on beam, gift basket, food items, pixel emotes
  const BEAM_CAT_FRAMES = [
    // curled snoozing
    [
      '...................tt',
      '....o...o..oooooo..t.',
      '....oo.oo.oooooooo.t.',
      '...oooooooodooodooot.',
      '...okkokkoodooodooo..',
      '...ooopoooooooooood..',
      '....wwwooooooooooo...',
      '.....wwwdddddddddd...',
    ],
    // awake watching with tail lifted
    [
      '..................tt.',
      '....o...o..oooooo..t.',
      '....oo.oo.oooooooo.t.',
      '...oooooooodooodooot.',
      '...oEooEooodooodooo..',
      '...ooopoooooooooood..',
      '....wwwooooooooooo...',
      '.....wwwdddddddddd...',
    ],
    // happy purring
    [
      '..................t..',
      '....o...o..oooooo.tt.',
      '....oo.oo.oooooooo.t.',
      '...oooooooodooodooot.',
      '...o^oo^ooodooodooo..',
      '...ooopoooooooooood..',
      '....wwwooooooooooo...',
      '.....wwwdddddddddd...',
    ],
  ];

  function drawBeamCatFrames() {
    const { orange, white, rose } = PALETTE;
    const colors = { o: orange[3], d: orange[2], w: white[4], k: OUTLINE, E: OUTLINE, '^': orange[1], p: rose[4], t: orange[4] };
    return BEAM_CAT_FRAMES.map((rows) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, colors, 1, 1)));
  }

  function drawGiftBasket(hasGifts) {
    return outlinedThing(22, 17, (part) => {
      const { wood, white, gold, orange, plaster } = PALETTE;
      if (hasGifts) {
        // Fluffy wool tuft, speckled egg, oak stick, glinting gold button, scroll
        part.blob(6, 6, 3.2, 2.8, white, 0.15);
        part.blob(11, 5.5, 2.3, 3, plaster, 0.2);
        part.dot(10, 5, wood[2]);
        part.line(12, 7, 18, 2, wood[3]);
        part.line(12, 8, 18, 3, wood[2]);
        part.rect(14, 5, 3, 3, gold[3]);
        part.dot(15, 5, gold[4]);
      }
      // Woven basket body
      part.rect(2, 7, 18, 2, wood[4]);
      part.rect(3, 9, 16, 6, wood[3]);
      for (let y = 9; y < 15; y += 2) {
        for (let x = 3 + (y % 4 ? 0 : 2); x < 19; x += 4) part.rect(x, y, 2, 1, wood[2]);
      }
      part.rect(4, 14, 14, 1, wood[1]);
      // Side handle loops
      part.rect(1, 8, 2, 3, orange[2]);
      part.rect(19, 8, 2, 3, orange[2]);
    });
  }

  function drawAppleSprite() {
    return outlinedThing(13, 13, (part) => {
      const { red, leaf, wood } = PALETTE;
      part.blob(6.5, 7.5, 4.4, 4.2, red, 0.1);
      part.rect(6, 2, 1, 3, wood[1]);
      part.rect(7, 2, 3, 2, leaf[3]);
      part.dot(8, 2, leaf[4]);
      part.rect(4, 5, 1, 2, '#ffffff');
    });
  }

  function drawLoafSprite() {
    return outlinedThing(16, 12, (part) => {
      const { orange, gold } = PALETTE;
      part.blob(8, 6.5, 6.5, 4.2, orange, 0.12);
      [4, 8, 11].forEach((x) => {
        part.rect(x, 3, 1, 2, gold[4]);
        part.rect(x - 1, 5, 1, 1, gold[4]);
      });
    });
  }

  function drawHeartSprite(ramp) {
    const rows = [
      '.rr.rr.',
      'rLrrrrr',
      'rrrrrrr',
      '.rrrrr.',
      '..rrr..',
      '...r...',
    ];
    return outlinedThing(9, 8, (part) => part.map(rows, { r: ramp[3], L: ramp[4] }, 1, 1));
  }

  function drawEmoteSprites() {
    const { red, gold, blue, white } = PALETTE;
    const make = (rows, colors) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, colors, 1, 1));
    return {
      heart: drawHeartSprite(red),
      goldHeart: drawHeartSprite(gold),
      emptyHeart: drawHeartSprite(PALETTE.stone),
      zzz: make(['bbbb', '..b.', '.b..', 'bbbb'], { b: blue[4] }),
      bang: make(['gg', 'gg', 'gg', '..', 'gg'], { g: gold[4] }),
      note: make(['..gggg', '..g..g', '..g..g', 'ggg..g', 'gg.ggg', '...gg.'], { g: gold[4] }),
      crown: make(['g.g.g', 'ggggg', 'ggrgg'], { g: gold[4], r: red[3] }),
      spark: drawSparkFrame(SPARK_FRAMES[0]),
      accept: make(['ggggg', 'g...g', 'ggggg', 'g...g'], { g: white[4] }),
    };
  }

  // Portrait thumbnail for roster & show windows, using the exact game sprite.
  const portraitCache = new Map();
  function portraitDataUrl(id) {
    if (portraitCache.has(id)) return portraitCache.get(id);
    const info = residentInfo(id);
    const box = new PixelLayer(26, 26);
    if (info?.isPip) {
      const hen = drawHen(1);
      box.stamp(hen.body, 3, 5);
      box.stamp(hen.head, 3, 5);
    } else if (info?.look) {
      const sprite = personSprite(info.look, { ...STANDING, smiling: true }, false, 1);
      const whole = new PixelLayer(SPRITE.width, SPRITE.height);
      [sprite.legs, sprite.body, sprite.head].forEach((part) => whole.stamp(part));
      const bounds = boundsOf(whole);
      const bw = Math.max(1, bounds.right - bounds.left);
      const bh = Math.max(1, SPRITE.footY - bounds.top);
      const scale = Math.min(24 / bw, 24 / bh, 1);
      const dw = Math.max(1, Math.round(bw * scale));
      const dh = Math.max(1, Math.round(bh * scale));
      box.context.imageSmoothingEnabled = false;
      box.context.drawImage(whole.canvas, bounds.left, bounds.top, bw, bh, Math.floor((26 - dw) / 2), Math.floor((26 - dh) / 2), dw, dh);
    }
    const large = document.createElement('canvas');
    large.width = 78;
    large.height = 78;
    const ctx = large.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(box.canvas, 0, 0, 78, 78);
    const url = large.toDataURL();
    portraitCache.set(id, url);
    return url;
  }

  // ---- an animal living on the barn floor
  class StableAnimal {
    constructor(id, x, y, pipSprites) {
      const info = residentInfo(id);
      this.id = id;
      this.name = info.name;
      this.look = info.look;
      this.isPip = info.isPip;
      this.pipSprites = pipSprites;
      this.species = speciesOf(id);
      this.voice = voiceOf(id);
      this.x = x;
      this.y = y;
      this.flipped = noiseAt(x, y, 2) > 0.5;
      this.time = randomBetween(0, 14);
      this.walked = 0;
      this.target = null; // { x, y, speed, onArrive }
      this.state = 'idle'; // idle | walk | habit | eat | stroke | trick | pair | show
      this.stateTime = 0;
      this.stateLength = randomBetween(1.4, 3.6);
      this.emote = null; // { kind, left, y }
      this.speech = null; // { text, left }
      this.pendingFood = null;
      this.strokeCooldown = 0;
      this.trickKind = null;
      this.trickStart = null;
      this.trickJumpTo = null;
      this.pairRole = null;
      this.showData = null;
      const fig = this.isPip ? { front: 8, back: 8, height: 14, shadow: { x: 0, radius: 6 } } : figureOf(this.look);
      this.figure = fig;
    }

    get isBusy() {
      return this.state === 'eat' || this.state === 'trick' || this.state === 'show';
    }

    setEmote(kind, seconds = 1.4) {
      this.emote = { kind, left: seconds, age: 0 };
    }

    say(text, seconds = 2.4) {
      this.speech = { text, left: seconds };
    }

    playVoice(volume = 0.52, delay = 0) {
      const { voice, tone = 0 } = this.voice;
      if (voice) sound.play(`${voice}-happy`, { volume, tone, delay });
    }

    walkTo(x, y, speed = 22, onArrive = null) {
      this.target = { x, y, speed, onArrive };
      if (this.state === 'idle' || this.state === 'habit') {
        this.state = 'walk';
        this.stateTime = 0;
      }
    }

    hitTest(px, py) {
      const left = this.x - Math.max(9, this.figure.back + 3);
      const right = this.x + Math.max(9, this.figure.front + 3);
      const top = this.y - Math.max(16, this.figure.height + 3);
      return px >= left && px <= right && py >= top && py <= this.y + 4;
    }

    update(delta, place) {
      this.time += delta;
      this.stateTime += delta;
      this.strokeCooldown = Math.max(0, this.strokeCooldown - delta);
      if (this.emote) {
        this.emote.left -= delta;
        this.emote.age += delta;
        if (this.emote.left <= 0) this.emote = null;
      }
      if (this.speech) {
        this.speech.left -= delta;
        if (this.speech.left <= 0) this.speech = null;
      }
      if (this.state === 'show') return;
      if (this.target) this.stepTarget(delta);
      if (this.state === 'eat') this.updateEat(delta, place);
      else if (this.state === 'stroke') {
        if (this.stateTime > 0.75) this.returnIdle();
      } else if (this.state === 'trick') this.updateTrick(delta, place);
      else if (this.state === 'pair') {
        if (this.stateTime > this.stateLength) this.returnIdle();
      } else if (this.state === 'habit') this.updateHabit(delta, place);
      else if (this.state === 'idle' && !this.target && this.stateTime > this.stateLength) {
        this.pickNextActivity(place);
      }
    }

    returnIdle() {
      this.state = 'idle';
      this.stateTime = 0;
      this.stateLength = randomBetween(1.6, 4.2);
      this.trickKind = null;
      this.pairRole = null;
    }

    stepTarget(delta) {
      const { x, y, speed, onArrive } = this.target;
      const dx = x - this.x;
      const dy = y - this.y;
      const dist = Math.hypot(dx, dy);
      if (Math.abs(dx) > 0.5 && this.species.habit !== 'waddle') this.flipped = dx < 0;
      else if (Math.abs(dx) > 0.5 && this.id !== 'sidney-sidestep') this.flipped = dx < 0;
      const moveSpeed = this.species.habit === 'crawl' && this.state !== 'eat' ? Math.min(speed, 9) : speed;
      const step = moveSpeed * delta;
      if (dist > step) {
        this.x += (dx / dist) * step;
        this.y += (dy / dist) * step;
        this.walked += step;
        return;
      }
      this.x = x;
      this.y = y;
      this.target = null;
      if (onArrive) onArrive();
      else if (this.state === 'walk') this.returnIdle();
    }

    pickNextActivity(place) {
      if (Math.random() < 0.52) {
        const bounds = place.roamBounds();
        let tx = randomBetween(bounds.left, bounds.right);
        let ty = randomBetween(bounds.top, bounds.bottom);
        // The least crowded of some spots, counted from where the others are going, so they do not stand in a heap
        let bestDist = -1;
        for (let k = 0; k < 9; k += 1) {
          const cx = randomBetween(bounds.left, bounds.right);
          const cy = randomBetween(bounds.top, bounds.bottom);
          const near = place.animals.reduce((min, other) => (other === this ? min : Math.min(min, Math.hypot((other.target?.x ?? other.x) - cx, ((other.target?.y ?? other.y) - cy) * 0.8))), 999);
          if (near > bestDist) { bestDist = near; tx = cx; ty = cy; }
        }
        const speed = this.species.habit === 'dart' ? 38 : this.species.habit === 'crawl' ? 8 : randomBetween(16, 25);
        this.walkTo(tx, ty, speed);
      } else {
        this.state = 'habit';
        this.stateTime = 0;
        this.stateLength = this.species.habit === 'nap' ? randomBetween(4, 7) : randomBetween(1.8, 3.4);
        this.habitBeat = 0;
        if (this.species.habit === 'nap') this.setEmote('zzz', this.stateLength);
      }
    }

    updateHabit(delta, place) {
      const h = this.species.habit;
      const beat = Math.floor(this.stateTime * 2.5);
      if (beat !== this.habitBeat) {
        this.habitBeat = beat;
        if (h === 'fluff' && beat === 2) place.puff(this.x, this.y - 8, PALETTE.white[4], 3, { spread: 14, rise: 10, size: 2, seconds: 0.65 });
        if (h === 'scratch' && (beat === 2 || beat === 4)) place.puff(this.x, this.y - 2, PALETTE.plaster[3], 2, { spread: 12, rise: 6, size: 2, seconds: 0.4 });
        if (h === 'peck' && beat % 2 === 1) place.scatter(this.x + (this.flipped ? -6 : 6), this.y, PALETTE.gold, 2, 0.35);
        if (h === 'root' && beat % 2 === 1) place.scatter(this.x + (this.flipped ? -7 : 7), this.y, PALETTE.dirt, 3, 0.4);
        if (h === 'chew' && beat === 2) place.scatter(this.x + (this.flipped ? -6 : 6), this.y - 9, PALETTE.gold, 2, 0.25);
        if (h === 'waddle' && beat === 2) place.scatter(this.x, this.y - 8, PALETTE.blue, 3, 0.35);
        if (h === 'wobble' && beat === 2) place.puff(this.x, this.y - 11, PALETTE.gold[4], 2, { spread: 10, rise: 12, size: 2, seconds: 0.6 });
        if (h === 'hover' && beat % 2 === 0) place.puff(this.x, this.y - 10, PALETTE.gold[4], 1, { spread: 8, rise: 6, size: 1, seconds: 0.5 });
      }
      if (h === 'swivel' && Math.floor(this.stateTime * 1.4) % 2 === 1) this.flipped = !this.flipped && this.stateTime < 1.2 ? true : this.flipped;
      if (this.stateTime > this.stateLength) this.returnIdle();
    }

    updateEat(delta, place) {
      if (this.target) return;
      const chomp = Math.floor(this.stateTime / 0.26);
      if (chomp > this.chompsDone && chomp <= 3) {
        this.chompsDone = chomp;
        if (chomp === 1) sound.play('crunch', { volume: 0.5, tone: randomBetween(-1, 2) });
        const ramp = this.pendingFood?.kind === 'apple' ? PALETTE.red : PALETTE.orange;
        place.scatter(this.x + (this.flipped ? -6 : 6), this.y - 7, ramp, 5, 0.55);
        if (chomp === 3 && this.pendingFood) {
          this.pendingFood.eaten = true;
          this.pendingFood = null;
          this.playVoice(0.55);
          sound.play('heart', { volume: 0.42, tone: 2, delay: 0.08 });
          this.setEmote(stable.heartsOf(this.id) >= MAX_HEARTS ? 'goldHeart' : 'heart', 1.8);
          place.puff(this.x, this.y - this.figure.height - 2, PALETTE.red[4], 3, { spread: 14, rise: 14, size: 2, seconds: 0.8 });
        }
      }
      if (this.stateTime > 1.2) this.returnIdle();
    }

    startTrick(place) {
      const hearts = stable.heartsOf(this.id);
      this.state = 'trick';
      this.stateTime = 0;
      this.target = null;
      this.trickKind = this.species.trick;
      this.trickStart = { x: this.x, y: this.y };
      this.trickJumpTo = null;
      const isGrand = hearts >= MAX_HEARTS;
      const caption = this.trickCaption(place, isGrand);
      place.showCaption(caption);
      if (this.trickKind === 'vault') {
        const partner = place.animals.find((other) => other !== this && !other.isBusy && (other.id === 'gregory-honk' || other.species.size === 'small'));
        const bounds = place.roamBounds();
        const dir = partner ? Math.sign(partner.x - this.x) || 1 : (this.x > 86 ? -1 : 1);
        const destX = partner ? clamp(partner.x + dir * 13, bounds.left, bounds.right) : clamp(this.x + dir * 24, bounds.left, bounds.right);
        const destY = partner ? partner.y : this.y;
        this.flipped = destX < this.x;
        this.trickJumpTo = { x: destX, y: destY };
        sound.play('hop', { volume: 0.5, tone: 2, delay: 0.18 });
      } else if (this.trickKind === 'playdead') {
        sound.play('sit', { volume: 0.48, delay: 0.15 });
        sound.play('hop', { volume: 0.42, tone: 4, delay: 1.45 });
      } else if (this.trickKind === 'accept') {
        this.say('Accept!', 2.2);
        this.playVoice(0.6);
        sound.play('stamp', { volume: 0.35, delay: 0.15 });
      } else if (this.trickKind === 'superhop') {
        [0.12, 0.52, 0.92].forEach((d, i) => sound.play('hop', { volume: 0.42, tone: i * 3, delay: d }));
      } else {
        this.playVoice(0.55);
        sound.play('pair', { volume: 0.35, tone: isGrand ? 4 : 1, delay: 0.12 });
      }
      if (isGrand) {
        sound.play('shimmer', { volume: 0.35, delay: 0.25 });
        place.burstConfetti(this.x, this.y - this.figure.height, 12);
      }
      this.setEmote(isGrand ? 'crown' : 'note', 1.8);
    }

    trickCaption(place, isGrand) {
      const grand = isGrand ? ' (Best friend trick!)' : '';
      if (this.trickKind === 'vault') {
        const partner = place.animals.find((other) => other !== this && !other.isBusy && (other.id === 'gregory-honk' || other.species.size === 'small'));
        return partner ? `${this.name} leaped right over ${partner.name}!${grand}` : `${this.name} did a lofty wool vault!${grand}`;
      }
      if (this.trickKind === 'playdead') return `${this.name} plays dead... until bread appears!${grand}`;
      if (this.trickKind === 'accept') return `${this.name} squawks "Accept!" just like a king.${grand}`;
      if (this.trickKind === 'bow') return `${this.name} gives Your Majesty a grand royal bow.${grand}`;
      if (this.trickKind === 'spin') return `${this.name} spins twice for an invisible biscuit!${grand}`;
      if (this.trickKind === 'regal') return `${this.name} blinks once and appoints you royal butler.${grand}`;
      if (this.trickKind === 'salute') return `${this.name} marches in a crisp royal parade!${grand}`;
      if (this.trickKind === 'superhop') return `${this.name} bounces higher than a hay bale!${grand}`;
      return `${this.name} takes one heroic two-pixel stride!${grand}`;
    }

    updateTrick(delta, place) {
      const t = this.stateTime;
      if (this.trickKind === 'vault' && this.trickJumpTo) {
        const share = shareOf(t, 0.18, 0.62);
        if (share > 0 && share < 1) {
          this.x = this.trickStart.x + (this.trickJumpTo.x - this.trickStart.x) * share;
          this.y = this.trickStart.y + (this.trickJumpTo.y - this.trickStart.y) * share;
        } else if (share >= 1 && !this.trickLanded) {
          this.trickLanded = true;
          this.x = this.trickJumpTo.x;
          this.y = this.trickJumpTo.y;
          place.puff(this.x, this.y, PALETTE.plaster[3], 4, { spread: 16, rise: 6, size: 2, seconds: 0.45 });
        }
        if (t > 1.1) { this.trickLanded = false; this.returnIdle(); }
      } else if (this.trickKind === 'playdead') {
        if (t > 1.85) this.returnIdle();
      } else if (this.trickKind === 'spin') {
        this.flipped = Math.floor(t * 7) % 2 === 0;
        if (t > 1.15) this.returnIdle();
      } else if (t > 1.35) {
        this.returnIdle();
      }
    }

    pose() {
      const isMoving = Boolean(this.target);
      const isSleeping = this.state === 'habit' && this.species.habit === 'nap';
      const isDead = this.state === 'trick' && this.trickKind === 'playdead' && this.stateTime > 0.25 && this.stateTime < 1.45;
      const isChew = this.state === 'habit' && this.species.habit === 'chew' && Math.floor(this.stateTime * 5) % 2 === 0;
      const isEat = this.state === 'eat' && !this.target && Math.floor(this.stateTime * 8) % 2 === 0;
      const isAccept = this.state === 'trick' && this.trickKind === 'accept' && this.stateTime < 0.8;
      const isBlink = this.time % 9 < BLINK_LENGTH;
      return {
        ...STANDING,
        legs: isMoving ? walkingLegs(this.walked) : (this.isPip ? 'stand' : restingLegs(this.look, this.time)),
        eyesClosed: isBlink || isSleeping || isDead || this.state === 'stroke',
        mouthOpen: isChew || isEat || isAccept,
        smiling: this.state === 'stroke' || this.state === 'eat' || this.state === 'show',
        headTurned: this.state === 'habit' && this.species.habit === 'swivel' && Math.floor(this.stateTime * 2) % 2 === 1,
      };
    }

    motion() {
      const motion = { lift: 0, sink: 0, headDrop: 0, lean: 0 };
      if (wantsLessMotion.matches) {
        if (this.state === 'show' && this.showData?.lift) motion.lift = this.showData.lift;
        return motion;
      }
      if (!this.isPip) motion.lift += hoverOf(this.look, this.time);
      if (this.target) {
        motion.sink += walkingSink(this.walked);
        if (this.species.habit === 'waddle') motion.lean = Math.sin(this.walked * 0.9) * 1.1;
        if (this.species.habit === 'leap') motion.lift += 4 * Math.abs(Math.sin(this.walked * 0.45));
      }
      if (this.state === 'habit') {
        const t = this.stateTime;
        const h = this.species.habit;
        if (h === 'nap') motion.sink += 1.6 + 0.35 * Math.sin(t * 2.2);
        else if (h === 'fluff') {
          motion.lift += 3.5 * arch(shareOf(t, 0.1, 0.35));
          if (t > 0.55 && t < 1.1) motion.lean = Math.sin(t * 42) * 1.4;
        } else if (h === 'scratch') motion.lean = Math.sin(t * 26) * 1.1;
        else if (h === 'peck') motion.headDrop += 3.2 * smooth(arch((t * 2.2) % 1));
        else if (h === 'root') { motion.headDrop += 2.2; motion.lean = Math.sin(t * 14) * 0.9; }
        else if (h === 'bossy') { motion.lift += 1.2 * Math.abs(Math.sin(t * 7)); motion.headDrop -= 0.8; }
        else if (h === 'leap') motion.lift += 7 * arch(shareOf(t, 0.25, 0.48));
        else if (h === 'hover') motion.lift += 2.5 + 1.5 * Math.sin(t * 5);
        else if (h === 'wobble') motion.lean = Math.sin(t * 10) * 1.3;
        else if (h === 'chew') motion.headDrop += 0.7 * Math.sin(t * 6);
      } else if (this.state === 'stroke') {
        motion.sink += 1.4 * arch(shareOf(this.stateTime, 0, 0.28));
        motion.lift += 3 * arch(shareOf(this.stateTime, 0.26, 0.35));
      } else if (this.state === 'eat' && !this.target) {
        motion.headDrop += 1.8 * Math.abs(Math.sin(this.stateTime * 12));
        motion.lift += 2.8 * arch(shareOf(this.stateTime, 0.8, 0.35));
      } else if (this.state === 'trick') {
        const t = this.stateTime;
        if (this.trickKind === 'vault') {
          motion.sink += 1.6 * arch(shareOf(t, 0, 0.18));
          motion.lift += 22 * arch(shareOf(t, 0.18, 0.62));
          motion.sink += 1.4 * arch(shareOf(t, 0.8, 0.18));
        } else if (this.trickKind === 'playdead') {
          if (t < 0.25) motion.lean = Math.sin(t * 48) * 1.8;
          else if (t < 1.45) { motion.sink += 3; motion.headDrop += 2.2; }
          else motion.lift += 6 * arch(shareOf(t, 1.45, 0.35));
        } else if (this.trickKind === 'bow') {
          motion.headDrop += 2.8 * smooth(arch(shareOf(t, 0.1, 1.0)));
          motion.sink += 1.2 * smooth(arch(shareOf(t, 0.1, 1.0)));
        } else if (this.trickKind === 'superhop') {
          motion.lift += 6 * arch(shareOf(t, 0.12, 0.34)) + 10 * arch(shareOf(t, 0.52, 0.36)) + 14 * arch(shareOf(t, 0.92, 0.4));
        } else if (this.trickKind === 'salute') {
          motion.lift += 2.5 * Math.abs(Math.sin(t * 10));
        } else if (this.trickKind === 'accept') {
          motion.lift += 3 * arch(shareOf(t, 0, 0.45));
        }
      } else if (this.state === 'show' && this.showData) {
        motion.lift += this.showData.lift ?? 0;
        motion.sink += this.showData.sink ?? 0;
        motion.headDrop += this.showData.headDrop ?? 0;
        motion.lean += this.showData.lean ?? 0;
      }
      return motion;
    }

    draw(painter, emotes, isSelected) {
      const m = this.motion();
      const shadowR = Math.max(4, this.figure.shadow.radius - m.lift * 0.28);
      drawShadow(painter, this.x + (this.flipped ? -this.figure.shadow.x : this.figure.shadow.x), this.y, shadowR);
      if (this.isPip) {
        const sprite = this.flipped ? this.pipSprites.left : this.pipSprites.right;
        const left = this.x - HEN_SPRITE.width / 2;
        const top = this.y - HEN_SPRITE.floor - m.lift;
        painter.stamp(sprite.body, left + m.lean, top + m.sink);
        painter.stamp(sprite.head, left + m.lean * 1.2, top + m.sink + m.headDrop);
      } else {
        const sprite = personSprite(this.look, this.pose(), this.flipped, 1);
        stampLeaning(painter, sprite, this.x, this.y, m);
      }
      // Subtle golden marker above a selected animal
      if (isSelected) {
        const topY = this.y - this.figure.height - 9 - m.lift + (wantsLessMotion.matches ? 0 : Math.sin(this.time * 5) * 0.8);
        painter.stamp(emotes.crown, this.x - 3.5, topY);
      }
      // Floating emote sprite
      if (this.emote) {
        const pic = emotes[this.emote.kind];
        if (pic) {
          const rise = wantsLessMotion.matches ? 2 : Math.min(7, this.emote.age * 5);
          const alpha = shareOf(this.emote.left, 0, 0.35);
          painter.faded(alpha, () => painter.stamp(pic, this.x - pic.width / 2, this.y - this.figure.height - 8 - rise - m.lift));
        }
      }
    }
  }

  // ---- the stable room itself
  class StablePlace extends Place {
    constructor(tools) {
      super('stable', tools);
      this.upright = window.matchMedia('(max-aspect-ratio: 1/1)');
      this.scene = buildStableScene();
      this.meadows = {};
      this.sunbeam = buildBeam({ half: 14, lean: 14, foot: 4 }, 86 + CEILING_HEIGHT, 0.42);
      this.beamCat = drawBeamCatFrames();
      this.baskets = { empty: drawGiftBasket(false), full: drawGiftBasket(true) };
      this.foodSprites = { loaf: drawLoafSprite(), apple: drawAppleSprite() };
      this.emotes = drawEmoteSprites();
      this.pipSprites = { left: drawHen(-1), right: drawHen(1) };
      this.lanternFlames = [['g.', 'gg', 'og'], ['.g', 'gg', 'go'], ['..', 'g.', 'gg']].map((rows) => {
        const layer = new PixelLayer(2, 3);
        layer.map(rows, { g: PALETTE.gold[4], o: PALETTE.orange[3] }, 0, 0);
        return layer;
      });
      this.animals = [];
      this.foods = []; // treats flying or lying on the floor
      this.confetti = [];
      this.selectedFood = null; // 'loaf' | 'apple' | null
      this.dragFood = null; // { kind, x, y, moved }
      this.selectedId = null;
      this.show = null; // active show state
      this.catPurrLeft = 0;
      this.untilPair = 5;
      this.captionLeft = 0;
      this.hasInteracted = false;
      this.pointer = { x: DOOR.x, y: 84 };

      this.buildUI();
      this.buildWindows();
      this.listenDrag();
    }

    roamBounds() {
      return this.upright.matches
        ? { left: FLOOR_BOUNDS.left, right: FLOOR_BOUNDS.right, top: FLOOR_BOUNDS.top, bottom: FLOOR_BOUNDS.bottom }
        : { left: FLOOR_BOUNDS.wideLeft, right: FLOOR_BOUNDS.wideRight, top: FLOOR_BOUNDS.top, bottom: FLOOR_BOUNDS.bottom };
    }

    meadowOf(season) {
      if (!this.meadows[season]) this.meadows[season] = drawMeadow(season);
      return this.meadows[season];
    }

    buildUI() {
      this.tip = this.add('p', 'stable-tip', 'Feed or stroke an animal!');
      this.caption = this.add('p', 'stable-say');
      this.caption.setAttribute('aria-live', 'polite');

      // Basket button over the woven basket by the door
      this.basketButton = this.add('button', 'stable-basket');
      this.basketButton.type = 'button';
      this.basketButton.setAttribute('aria-label', 'Collect morning presents from the basket');
      this.basketButton.innerHTML = '<b>Gifts!</b>';
      this.put(this.basketButton, BASKET_POS.x, BASKET_POS.y);
      this.basketButton.addEventListener('click', (event) => {
        event.stopPropagation();
        this.collectBasket();
      });

      // Keyboard-accessible animal buttons layered over their spots
      this.animalButtonsRoot = this.add('div', 'stable-animals');

      // Selected animal info card
      this.card = this.add('div', 'stable-card');
      this.card.hidden = true;

      // Bottom action bar
      this.bar = this.add('div', 'stable-bar');
      this.loafBtn = this.makeTool('loaf', 'Loaf', '1 bread', pictureOf(this.foodSprites.loaf));
      this.appleBtn = this.makeTool('apple', 'Apple', '1 bread', pictureOf(this.foodSprites.apple));
      this.rosterBtn = this.makeTool('roster', 'Meadow', '0 inside', iconPicture('list'));
      this.showBtn = this.makeTool('show', 'Show', 'Need 2 at 5 hearts', pictureOf(this.emotes.crown));

      this.loafBtn.addEventListener('pointerdown', (e) => this.startFoodPress('loaf', e));
      this.appleBtn.addEventListener('pointerdown', (e) => this.startFoodPress('apple', e));
      this.loafBtn.addEventListener('click', (e) => { e.stopPropagation(); this.toggleFood('loaf'); });
      this.appleBtn.addEventListener('click', (e) => { e.stopPropagation(); this.toggleFood('apple'); });
      this.rosterBtn.addEventListener('click', (e) => { e.stopPropagation(); this.rosterWindow.open(); });
      this.showBtn.addEventListener('click', (e) => { e.stopPropagation(); this.openShowWindow(); });
      this.bar.append(this.loafBtn, this.appleBtn, this.rosterBtn, this.showBtn);
      this.startButton = this.loafBtn;
    }

    makeTool(id, title, sub, iconHtml) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `stable-tool stable-tool-${id}`;
      btn.innerHTML = `<span class="stable-tool-face">${iconHtml}<span class="stable-tool-text"><b>${title}</b><small>${sub}</small></span></span>`;
      return btn;
    }

    buildWindows() {
      this.rosterWindow = new KingdomWindow({ id: 'stable-roster', title: 'Stalls and meadow', close: 'Done', className: 'stable-roster' });
      this.rosterWindow.onOpen = () => this.renderRoster();
      this.rosterWindow.onClose = () => this.syncAnimals();

      this.showWindow = new KingdomWindow({ id: 'stable-show', title: 'Stable show', close: 'Close', className: 'stable-show-win' });
      this.showWindow.onOpen = () => this.renderShowPicker();
    }

    listenDrag() {
      const placeOf = ({ clientX, clientY }) => {
        const box = this.root.parentElement.parentElement.querySelector('#room').getBoundingClientRect();
        return [((clientX - box.left) / box.width) * VIEW.width, ((clientY - box.top) / box.height) * PLACE_HEIGHT - CEILING_HEIGHT];
      };
      document.addEventListener('pointermove', (event) => {
        if (!this.root.classList.contains('is-here')) return;
        const [x, y] = placeOf(event);
        this.pointer = { x, y };
        if (this.dragFood) {
          if (Math.hypot(x - this.dragFood.startX, y - this.dragFood.startY) > 3) this.dragFood.moved = true;
          this.dragFood.x = x;
          this.dragFood.y = y;
        } else if (event.buttons === 1 && !this.selectedFood && !document.querySelector('dialog[open]')) {
          // Sweeping across an animal strokes it smoothly
          const hit = this.animalAt(x, y);
          if (hit && hit.strokeCooldown <= 0) this.strokeAnimal(hit);
        }
      });
      const finishDrag = (event) => {
        if (!this.dragFood) return;
        const drag = this.dragFood;
        this.dragFood = null;
        if (!drag.moved) return;
        const [x, y] = placeOf(event);
        const target = this.nearestAnimal(x, y, 24);
        if (target) this.feedAnimal(target, drag.kind, x, y);
        else sound.play('button', { volume: 0.25 });
        this.selectedFood = null;
        this.updateBar();
      };
      document.addEventListener('pointerup', finishDrag);
      document.addEventListener('pointercancel', () => { this.dragFood = null; });
    }

    enter() {
      stable.ensureResidents();
      if (stable.basketDay < this.game.day) stable.makeMorningGifts(this.game.day);
      const prevVisit = stable.lastVisitDay;
      const daysAway = prevVisit > 0 ? this.game.day - prevVisit : 0;
      stable.lastVisitDay = this.game.day;
      this.foods = [];
      this.confetti = [];
      this.show = null;
      this.selectedFood = null;
      this.dragFood = null;
      this.captionLeft = 0;
      this.caption.classList.remove('is-open');
      this.syncAnimals();
      this.prepareSounds();
      this.updateBar();
      this.updateBasketUI();
      if (daysAway >= 2 && this.animals.length > 0) this.greetAbsence(daysAway);
    }

    leave() {
      if (this.show) {
        const { stake, cheered, winner, betIndex } = this.show;
        if (stake && !cheered && winner === betIndex) this.move({ gold: 2 }, { x: DOOR.x, y: 82 }); // the race goes on without him
        this.endShow();
      }
      this.foods = [];
      this.confetti = [];
      this.dragFood = null;
      this.selectedFood = null;
      if (this.rosterWindow.isOpen) this.rosterWindow.close();
      if (this.showWindow.isOpen) this.showWindow.close();
    }

    prepareSounds() {
      ['bite', 'heart', 'hop', 'cheer', 'fanfare', 'whistle', 'lute', 'chest', 'egg', 'coin1', 'pair', 'whoosh', 'cat-happy', 'sit', 'shimmer', 'stamp'].forEach((s) => sound.prepare(s));
      this.animals.forEach((a) => {
        if (a.voice.voice) sound.prepare(`${a.voice.voice}-happy`);
      });
    }

    syncAnimals() {
      stable.ensureResidents();
      const wanted = stable.inside;
      const existing = new Map(this.animals.map((a) => [a.id, a]));
      const bounds = this.roamBounds();
      this.animals = wanted.map((id, i) => {
        if (existing.has(id)) return existing.get(id);
        const cols = Math.max(3, Math.ceil(wanted.length / 2));
        const col = i % cols;
        const row = Math.floor(i / cols);
        const share = (col + 0.5) / cols;
        const x = clamp(bounds.left + 6 + share * (bounds.right - bounds.left - 12) + (row ? 8 : 0), bounds.left, bounds.right);
        const y = clamp(FLOOR_BOUNDS.top + 3 + row * 12 + (col % 2) * 4, FLOOR_BOUNDS.top, FLOOR_BOUNDS.bottom);
        return new StableAnimal(id, x, y, this.pipSprites);
      });
      if (!this.animals.some((a) => a.id === this.selectedId)) this.selectedId = this.animals[0]?.id ?? null;
      this.rebuildAnimalButtons();
      this.updateCard();
      this.updateBar();
    }

    rebuildAnimalButtons() {
      this.animalButtonsRoot.replaceChildren();
      this.animalButtons = this.animals.map((animal) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stable-animal-btn';
        btn.dataset.id = animal.id;
        this.put(btn, animal.x, animal.y);
        btn.addEventListener('focus', () => {
          this.selectedId = animal.id;
          this.updateCard();
        });
        btn.addEventListener('click', (event) => {
          event.stopPropagation();
          this.interactWith(animal);
        });
        this.animalButtonsRoot.append(btn);
        return btn;
      });
      this.refreshAnimalLabels();
    }

    refreshAnimalLabels() {
      if (!this.animalButtons) return;
      this.animalButtons.forEach((btn, i) => {
        const a = this.animals[i];
        if (!a) return;
        const h = stable.heartsOf(a.id);
        const fed = stable.isFedToday(a.id) ? 'fed today' : 'hungry';
        const act = this.selectedFood ? `Feed ${this.selectedFood} to ${a.name}` : `Stroke ${a.name}`;
        btn.setAttribute('aria-label', `${act}, ${h} of ${MAX_HEARTS} hearts, ${fed}`);
      });
    }

    greetAbsence(daysAway) {
      const greeter = this.animals[Math.floor(noiseAt(this.game.day, daysAway, 13) * this.animals.length)];
      greeter.flipped = false;
      greeter.setEmote('bang', 2.8);
      greeter.playVoice(0.55, 0.25);
      const lines = daysAway <= 3
        ? `${greeter.name}: "${daysAway} whole days away, Your Majesty! We nearly forgot what a crown looks like."`
        : daysAway <= 7
          ? `${greeter.name}: "${daysAway} days gone! The goose held a council and nearly elected herself."`
          : `${greeter.name}: "${daysAway} long days, Your Majesty! We counted every single straw while waiting."`;
      this.showCaption(lines, 4.6);
    }

    showCaption(text, seconds = 3.2) {
      this.caption.textContent = text;
      this.caption.classList.add('is-open');
      this.captionLeft = seconds;
    }

    // ---- input: drag, tap, stroke, keyboard
    startFoodPress(kind, event) {
      if (this.show) return;
      if (this.stockBar.amountOf('bread') < 1) return;
      const box = this.root.parentElement.parentElement.querySelector('#room').getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * VIEW.width;
      const y = ((event.clientY - box.top) / box.height) * PLACE_HEIGHT - CEILING_HEIGHT;
      this.dragFood = { kind, startX: x, startY: y, x, y, moved: false };
    }

    toggleFood(kind) {
      if (this.show) return;
      if (this.stockBar.amountOf('bread') < 1) {
        this.showCaption('The pantry is out of bread! Visit the kitchen for fresh loaves.');
        sound.play('refuse', { volume: 0.3 });
        return;
      }
      this.selectedFood = this.selectedFood === kind ? null : kind;
      sound.play('button', { volume: 0.35 });
      this.updateBar();
      this.refreshAnimalLabels();
    }

    tap(x, y) {
      if (this.show) return;
      // Tapping the barn cat on the beam
      if (x >= BEAM_CAT.x - 2 && x <= BEAM_CAT.x + 24 && y >= BEAM_CAT.y - 2 && y <= BEAM_CAT.y + 12) {
        this.catPurrLeft = 2.4;
        sound.play('cat-happy', { volume: 0.45, tone: 2 });
        this.puff(BEAM_CAT.x + 10, BEAM_CAT.y + 2, PALETTE.rose[4], 3, { spread: 10, rise: 10, size: 2, seconds: 0.7 });
        this.showCaption('The barn cat purrs loudly from the rafters.');
        return;
      }
      // Tapping the open meadow door opens the roster
      if (x >= DOOR.left && x <= DOOR.left + DOOR.width && y >= DOOR.top && y <= DOOR.top + DOOR.height - 4 && !this.animalAt(x, y)) {
        this.rosterWindow.open();
        return;
      }
      const hit = this.animalAt(x, y);
      if (hit) {
        this.interactWith(hit, x, y);
        return;
      }
      // If a treat is selected and tapped near an animal on the floor, toss it to the nearest hungry one
      if (this.selectedFood && y >= FLOOR_BOUNDS.top - 10) {
        const near = this.nearestAnimal(x, y, 36);
        if (near) {
          this.feedAnimal(near, this.selectedFood, x, y);
          return;
        }
      }
      this.selectedFood = null;
      this.updateBar();
    }

    interactWith(animal, x = animal.x, y = animal.y) {
      this.selectedId = animal.id;
      this.hasInteracted = true;
      this.tip.hidden = true;
      if (this.selectedFood) this.feedAnimal(animal, this.selectedFood, x, y);
      else this.strokeAnimal(animal);
      this.updateCard();
    }

    animalAt(x, y) {
      const sorted = [...this.animals].sort((a, b) => b.y - a.y);
      return sorted.find((a) => a.hitTest(x, y)) || null;
    }

    nearestAnimal(x, y, maxDist) {
      let best = null;
      let bestDist = maxDist;
      this.animals.forEach((a) => {
        const d = Math.hypot(a.x - x, (a.y - 8) - y);
        if (d < bestDist) { bestDist = d; best = a; }
      });
      return best;
    }

    feedAnimal(animal, kind, dropX, dropY) {
      if (this.show) return;
      this.hasInteracted = true;
      this.tip.hidden = true;
      if (stable.isFedToday(animal.id)) {
        animal.playVoice(0.45);
        this.showCaption(`${animal.name} is still happily full from today's meal!`);
        return;
      }
      if (this.stockBar.amountOf('bread') < 1) {
        this.showCaption('No bread left! Catch some warm rolls in the kitchen.');
        sound.play('refuse', { volume: 0.35 });
        this.selectedFood = null;
        this.updateBar();
        return;
      }
      const spot = { x: animal.x, y: animal.y - 10 };
      this.move({ bread: -1 }, spot);
      const gainedHeart = stable.markFed(animal.id);
      this.did('feed', 1);
      const bounds = this.roamBounds();
      const side = animal.x > 86 ? -1 : 1;
      const landX = clamp(dropX ? (animal.x + dropX) * 0.5 : animal.x + side * 12, bounds.left + 4, bounds.right - 4);
      const landY = clamp(animal.y + 1, FLOOR_BOUNDS.top + 2, FLOOR_BOUNDS.bottom);
      const food = { kind, fromX: dropX ?? animal.x, fromY: Math.min(dropY ?? animal.y - 18, landY - 12), x: landX, y: landY, time: 0, flight: 0.28, eaten: false };
      this.foods.push(food);
      sound.play('whoosh', { volume: 0.28, tone: kind === 'apple' ? 3 : 0 });
      sound.play('log1', { volume: 0.18, tone: 5, delay: food.flight });
      animal.pendingFood = food;
      animal.state = 'eat';
      animal.stateTime = 0;
      animal.chompsDone = 0;
      const standX = clamp(landX + (animal.x < landX ? -8 : 8), bounds.left, bounds.right);
      animal.walkTo(standX, landY, 38, () => {
        animal.flipped = landX < animal.x;
        animal.stateTime = 0;
      });
      const h = stable.heartsOf(animal.id);
      if (gainedHeart) {
        const msg = h === 2 ? `${animal.name} reached 2 hearts and learned a trick!`
          : h === 3 ? `${animal.name} reached 3 hearts and will leave morning gifts!`
            : h === 5 ? `${animal.name} reached 5 hearts! Ready for a grand show!`
              : `${animal.name} loved the ${kind}! (+1 heart)`;
        this.showGain(animal.x, animal.y - animal.figure.height - 6, '+1 heart');
        this.showCaption(msg);
      } else {
        this.showGain(animal.x, animal.y - animal.figure.height - 6, 'Yum!', 'is-name');
        this.showCaption(`${animal.name} munches the ${kind} happily.`);
      }
      if (this.stockBar.amountOf('bread') < 1) this.selectedFood = null;
      this.selectedId = animal.id;
      this.updateBar();
      this.updateCard();
      this.refreshAnimalLabels();
    }

    strokeAnimal(animal) {
      if (this.show || animal.strokeCooldown > 0) return;
      this.hasInteracted = true;
      this.tip.hidden = true;
      animal.strokeCooldown = 1.1;
      this.did('stroke', 1);
      const hearts = stable.heartsOf(animal.id);
      // If animal is still shy (0 hearts) or pantry is empty, a gentle stroke can grant its daily heart too.
      let gained = false;
      if ((hearts === 0 || this.stockBar.amountOf('bread') === 0) && stable.canGainHeartToday(animal.id)) {
        gained = stable.giveHeart(animal.id);
      }
      if (hearts >= 2 && !animal.isBusy) {
        animal.startTrick(this);
      } else {
        animal.state = 'stroke';
        animal.stateTime = 0;
        animal.target = null;
        animal.playVoice(0.55);
        animal.setEmote('heart', 1.5);
        this.puff(animal.x, animal.y - animal.figure.height - 2, PALETTE.rose[4], 3, { spread: 14, rise: 12, size: 2, seconds: 0.7 });
        if (gained) {
          this.showGain(animal.x, animal.y - animal.figure.height - 6, '+1 heart');
          this.showCaption(`${animal.name} leans right into your hand! (+1 heart)`);
        } else if (!stable.isFedToday(animal.id)) {
          this.showCaption(`${animal.name} is delighted, and eyes the loaf tray hungrily.`);
        } else {
          this.showCaption(`${animal.name} beams happily at Your Majesty.`);
        }
      }
      this.selectedId = animal.id;
      this.updateBar();
      this.updateCard();
      this.refreshAnimalLabels();
    }

    press(key) {
      if (key !== ' ' || this.show) return;
      const focused = this.animals.find((a) => a.id === this.selectedId) || this.animals[0];
      if (focused) this.interactWith(focused);
    }

    hold(key, isDown) {
      if (!isDown || this.show || this.animals.length === 0) return;
      const step = { ArrowLeft: -1, ArrowRight: 1 }[key];
      if (!step) return;
      const ordered = [...this.animals].sort((a, b) => a.x - b.x);
      const idx = Math.max(0, ordered.findIndex((a) => a.id === this.selectedId));
      const next = ordered[(idx + step + ordered.length) % ordered.length];
      this.selectedId = next.id;
      this.updateCard();
      const btn = this.animalButtons?.find((b) => b.dataset.id === next.id);
      btn?.focus({ focusVisible: true });
    }

    // ---- morning gift basket
    updateBasketUI() {
      const count = stable.basket.length;
      this.basketButton.classList.toggle('has-gifts', count > 0);
      this.basketButton.querySelector('b').textContent = count === 1 ? '1 gift!' : `${count} gifts!`;
      this.basketButton.setAttribute('aria-label', count > 0 ? `Collect ${countOf(count, 'present')} from the basket` : 'Gift basket, empty for now');
    }

    collectBasket() {
      if (stable.basket.length === 0) {
        this.showCaption('Presents from friends with 3 or more hearts wait here each morning.');
        sound.play('button', { volume: 0.3 });
        return;
      }
      const totals = stable.basketTotals();
      const items = stable.takeBasket();
      if (Object.keys(totals).length > 0) this.move(totals, BASKET_POS);
      sound.play('chest', { volume: 0.5 });
      if (totals.bread) sound.play('egg', { volume: 0.35, delay: 0.14 });
      this.scatter(BASKET_POS.x, BASKET_POS.y - 6, PALETTE.gold, 14, 1);
      const poemItem = items.find((item) => item.poem);
      const names = items.slice(0, 3).map((item) => item.label).join(', ');
      const extra = items.length > 3 ? ` and ${items.length - 3} more` : '';
      const text = poemItem
        ? `Basket gifts: ${names}${extra}. Poem from ${poemItem.from}: "${poemItem.poem}"`
        : `Collected from the basket: ${names}${extra}!`;
      this.showCaption(text, poemItem ? 5.8 : 3.8);
      this.updateBasketUI();
      this.updateBar();
    }

    // ---- bar, selected card, roster window
    updateBar() {
      const bread = this.stockBar.amountOf('bread');
      const poor = bread < 1;
      [this.loafBtn, this.appleBtn].forEach((btn, i) => {
        const kind = i === 0 ? 'loaf' : 'apple';
        btn.setAttribute('aria-pressed', String(this.selectedFood === kind));
        btn.classList.toggle('is-poor', poor);
        btn.querySelector('small').textContent = poor ? 'No bread' : `1 bread (${bread})`;
      });
      const total = stable.allResidentIds().length;
      const inCount = stable.inside.length;
      const outCount = Math.max(0, total - inCount);
      this.rosterBtn.querySelector('small').textContent = outCount > 0 ? `${inCount} in, ${outCount} out` : `${inCount} inside`;
      const stars = stable.fiveHeartIds().length;
      this.showBtn.classList.toggle('is-glow', stars >= 2 && !this.show);
      this.showBtn.querySelector('small').textContent = stars >= 2 ? `${stars} stars ready!` : `${stars}/2 at 5 hearts`;
    }

    updateCard() {
      const animal = this.animals.find((a) => a.id === this.selectedId);
      if (!animal) { this.card.hidden = true; return; }
      this.card.hidden = false;
      const hearts = stable.heartsOf(animal.id);
      const heartImgs = Array.from({ length: MAX_HEARTS }, (_, i) => pictureOf(i < hearts ? (hearts === MAX_HEARTS ? this.emotes.goldHeart : this.emotes.heart) : this.emotes.emptyHeart)).join('');
      const fed = stable.isFedToday(animal.id) ? 'Full today' : 'Hungry';
      this.card.innerHTML = `<div class="stable-card-info"><b>${animal.name}</b><div class="stable-hearts" aria-label="${hearts} of ${MAX_HEARTS} hearts">${heartImgs}</div><small>${HABIT_LABELS[animal.species.habit]} - ${fed}</small></div>`;
    }

    renderRoster() {
      const ids = stable.ensureResidents();
      const inCount = stable.inside.length;
      this.rosterWindow.body.innerHTML = '';
      const note = document.createElement('p');
      note.className = 'stable-roster-note';
      note.textContent = `${inCount} of ${MAX_INSIDE} stalls filled. ${Math.max(0, ids.length - inCount)} grazing on the meadow.`;
      this.rosterWindow.body.append(note);
      const grid = document.createElement('div');
      grid.className = 'stable-grid';
      ids.forEach((id) => {
        const info = residentInfo(id);
        if (!info) return;
        const isIn = stable.inside.includes(id);
        const hearts = stable.heartsOf(id);
        const spec = speciesOf(id);
        const card = document.createElement('div');
        card.className = `stable-entry${isIn ? ' is-in' : ''}`;
        const heartIcons = Array.from({ length: MAX_HEARTS }, (_, i) => pictureOf(i < hearts ? (hearts === MAX_HEARTS ? this.emotes.goldHeart : this.emotes.heart) : this.emotes.emptyHeart)).join('');
        card.innerHTML = `
          <span class="stable-pic"><img src="${portraitDataUrl(id)}" alt=""></span>
          <b>${info.name}</b>
          <span class="stable-meta">${spec.note}</span>
          <div class="stable-entry-foot">
            <span class="stable-hearts" aria-label="${hearts} hearts">${heartIcons}</span>
            <button type="button" class="answer ${isIn ? 'refuse' : 'accept'} stable-toggle"><span class="face">${isIn ? 'To meadow' : 'Bring in'}</span></button>
          </div>`;
        const btn = card.querySelector('button');
        if (!isIn && inCount >= MAX_INSIDE) {
          btn.disabled = true;
          btn.querySelector('.face').textContent = 'Stalls full';
        }
        btn.addEventListener('click', () => {
          stable.setInside(id, !isIn);
          sound.play('button', { volume: 0.35 });
          this.syncAnimals();
          this.renderRoster();
        });
        grid.append(card);
      });
      this.rosterWindow.body.append(grid);
    }

    // ---- shows for two 5-heart animals: Pyramid, Barn Dance, Very Slow Race (with 1-gold bet)
    openShowWindow() {
      if (this.show) return;
      const stars = stable.fiveHeartIds();
      if (stars.length < 2) {
        this.showCaption('Reach 5 hearts with two animals to hold a stable show!');
        sound.play('refuse', { volume: 0.3 });
        return;
      }
      this.chosenStars = stars.slice(0, 2);
      this.showWindow.open();
    }

    renderShowPicker() {
      const stars = stable.fiveHeartIds();
      if (!this.chosenStars || this.chosenStars.length < 2) this.chosenStars = stars.slice(0, 2);
      this.showWindow.body.innerHTML = '';

      const starBar = document.createElement('div');
      starBar.className = 'stable-show-stars';
      starBar.innerHTML = '<span>Pick two stars:</span>';
      stars.forEach((id) => {
        const info = residentInfo(id);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'stable-star-chip';
        chip.setAttribute('aria-pressed', String(this.chosenStars.includes(id)));
        chip.innerHTML = `<img src="${portraitDataUrl(id)}" alt="">${info.name}`;
        chip.addEventListener('click', () => {
          if (this.chosenStars.includes(id)) return;
          this.chosenStars = [this.chosenStars[1], id];
          sound.play('button', { volume: 0.3 });
          this.renderShowPicker();
        });
        starBar.append(chip);
      });
      this.showWindow.body.append(starBar);

      const [firstId, secondId] = this.chosenStars;
      const firstName = residentInfo(firstId).name;
      const secondName = residentInfo(secondId).name;
      const canBet = stable.betDay < this.game.day && this.stockBar.amountOf('gold') >= 1;
      const betNote = stable.betDay === this.game.day
        ? 'Today\'s 1-gold bet is done; race for pure glory!'
        : this.stockBar.amountOf('gold') < 1
          ? 'No gold to wager, so this race is just for fun!'
          : 'Bet 1 gold on a racer; win 2 gold back!';

      const grid = document.createElement('div');
      grid.className = 'stable-shows';

      const makeCard = (title, desc, buttons) => {
        const card = document.createElement('div');
        card.className = 'stable-show-card';
        card.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
        const row = document.createElement('div');
        row.className = buttons.length > 1 ? 'stable-bet-row' : '';
        buttons.forEach(([label, action]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'answer accept';
          btn.innerHTML = `<span class="face">${label}</span>`;
          btn.addEventListener('click', () => {
            this.showWindow.close();
            action();
          });
          row.append(btn);
        });
        card.append(row);
        grid.append(card);
      };

      const h0 = residentInfo(firstId)?.look ? figureOf(residentInfo(firstId).look).height : 14;
      const h1 = residentInfo(secondId)?.look ? figureOf(residentInfo(secondId).look).height : 14;
      const [pyrBase, pyrTop] = h1 > h0 ? [secondName, firstName] : [firstName, secondName];
      makeCard('The Pyramid', `${pyrTop} leaps right onto ${pyrBase}'s back!`, [
        ['Start Pyramid', () => this.startShow('pyramid', [firstId, secondId])],
      ]);
      makeCard('The Barn Dance', `${firstName} and ${secondName} spin to a merry jig.`, [
        ['Start Dance', () => this.startShow('dance', [firstId, secondId])],
      ]);
      makeCard('Very Slow Race', betNote, [
        [canBet ? `Bet: ${firstName.split(' ')[0]}` : `Cheer: ${firstName.split(' ')[0]}`, () => this.startShow('race', [firstId, secondId], 0, canBet)],
        [canBet ? `Bet: ${secondName.split(' ')[0]}` : `Cheer: ${secondName.split(' ')[0]}`, () => this.startShow('race', [firstId, secondId], 1, canBet)],
      ]);
      this.showWindow.body.append(grid);
    }

    ensureStarInside(id) {
      if (!stable.inside.includes(id)) {
        if (stable.inside.length >= MAX_INSIDE) stable.inside.splice(stable.inside.findLastIndex((other) => !this.chosenStars.includes(other)), 1); // never the other star
        stable.inside.push(id);
        this.syncAnimals();
      }
      return this.animals.find((a) => a.id === id);
    }

    startShow(kind, starIds, betIndex = 0, isPaidBet = false) {
      const stars = starIds.map((id) => this.ensureStarInside(id)).filter(Boolean);
      if (stars.length < 2) return;
      this.selectedFood = null;
      this.dragFood = null;
      this.foods = [];
      let stake = false;
      if (kind === 'race' && isPaidBet && this.stockBar.amountOf('gold') >= 1) {
        this.move({ gold: -1 }, { x: DOOR.x, y: 82 });
        stable.betDay = this.game.day;
        stake = true;
      }
      stable.showsDone += 1;
      const [a, b] = stars;
      // Put bigger animal on the bottom for pyramid
      const ordered = kind === 'pyramid' && b.figure.height > a.figure.height ? [b, a] : [a, b];
      ordered.forEach((star) => {
        star.state = 'show';
        star.target = null;
        star.showData = { lift: 0, sink: 0, headDrop: 0, lean: 0 };
      });
      const winner = kind === 'race' ? stable.nextRaceWinner() : 0;
      const crowd = this.animals.filter((other) => !ordered.includes(other));
      crowd.forEach((viewer, i) => {
        viewer.target = null;
        viewer.state = 'show';
        viewer.showData = { isCrowd: true, phase: i * 0.7, lift: 0, sink: 0, headDrop: 0, lean: 0 };
        if (kind === 'race') {
          // Watching crowd lines up cleanly along the back stalls so the race track in front stays wide open
          const share = (i + 0.5) / Math.max(1, crowd.length);
          viewer.x = 32 + share * 106;
          viewer.y = 75 + (i % 2) * 2;
          viewer.flipped = false;
        } else {
          const side = i % 2 === 0 ? -1 : 1;
          const rank = Math.floor(i / 2);
          viewer.x = side < 0 ? 30 + rank * 11 : 144 - rank * 11;
          viewer.y = 77 + (rank % 2) * 7;
          viewer.flipped = side > 0;
        }
      });

      this.show = {
        kind,
        stars: ordered,
        crowd,
        time: 0,
        beat: -1,
        betIndex,
        stake,
        winner,
        cheered: false,
        finishX: 136,
        startX: 36,
        racePos: [36, 36],
        raceLog: '',
      };

      if (kind === 'pyramid') {
        ordered[0].x = DOOR.x - 24; ordered[0].y = 89; ordered[0].flipped = false;
        ordered[1].x = DOOR.x + 26; ordered[1].y = 89; ordered[1].flipped = true;
        this.showCaption(`Showtime! ${ordered[1].name} prepares to climb ${ordered[0].name}!`, 4.6);
        sound.play('whistle', { volume: 0.4 });
      } else if (kind === 'dance') {
        ordered[0].x = DOOR.x - 16; ordered[0].y = 89; ordered[0].flipped = false;
        ordered[1].x = DOOR.x + 16; ordered[1].y = 89; ordered[1].flipped = true;
        this.showCaption(`Showtime! ${ordered[0].name} and ${ordered[1].name} begin the Barn Dance!`, 4.6);
        sound.play('lute', { volume: 0.5 });
      } else {
        ordered[0].x = 36; ordered[0].y = 85; ordered[0].flipped = false;
        ordered[1].x = 36; ordered[1].y = 94; ordered[1].flipped = false;
        this.showCaption(`On your marks! Very Slow Race: ${ordered[0].name} vs ${ordered[1].name}!`, 4.2);
        sound.play('whistle', { volume: 0.45 });
      }
      this.updateBar();
    }

    updateShow(delta) {
      const s = this.show;
      if (!s) return;
      s.time += delta;
      const t = s.time;
      const [a, b] = s.stars;
      // Watching animals bounce cheerily
      s.crowd.forEach((viewer) => {
        viewer.showData.lift = s.cheered && !wantsLessMotion.matches ? 2.6 * Math.abs(Math.sin(t * 7 + viewer.showData.phase)) : 0;
      });

      if (s.kind === 'pyramid') {
        if (t < 0.9) {
          const p = smooth(t / 0.9);
          a.x = DOOR.x - 24 + 24 * p;
          b.x = DOOR.x + 26 - 10 * p;
          a.walked += delta * 24;
          b.walked += delta * 14;
        } else if (t < 1.2) {
          a.x = DOOR.x;
          b.x = DOOR.x + 16;
          b.showData.sink = 2 * smooth((t - 0.9) / 0.3);
          a.showData.sink = 1 * smooth((t - 0.9) / 0.3);
        } else if (t < 1.8) {
          const p = (t - 1.2) / 0.6;
          const topLift = Math.max(9, Math.min(15, Math.round(a.figure.height * 0.62)));
          b.x = DOOR.x + 16 * (1 - p);
          b.y = a.y + 0.1;
          b.showData.lift = topLift * p + 12 * arch(p);
          b.showData.sink = 0;
          if (s.beat < 1) { s.beat = 1; sound.play('hop', { volume: 0.5, tone: 2 }); }
        } else if (t < 3.9) {
          const topLift = Math.max(9, Math.min(15, Math.round(a.figure.height * 0.62)));
          const wobble = wantsLessMotion.matches ? 0 : Math.sin((t - 1.8) * 6) * 1.1;
          a.x = DOOR.x;
          b.x = DOOR.x + wobble;
          b.y = a.y + 0.1;
          a.showData.sink = 1.4;
          b.showData.lift = topLift;
          b.showData.lean = wobble * 0.8;
          if (!s.cheered) {
            s.cheered = true;
            this.celebrateShow(DOOR.x, 64, `Magnificent! A royal pyramid of ${a.name} and ${b.name}!`);
            a.playVoice(0.5);
            b.playVoice(0.5, 0.2);
          }
        } else if (t < 4.5) {
          const p = (t - 3.9) / 0.6;
          const topLift = Math.max(9, Math.min(15, Math.round(a.figure.height * 0.62)));
          b.x = DOOR.x + 20 * p;
          b.showData.lift = topLift * (1 - p) + 8 * arch(p);
          a.showData.sink = 1.4 * (1 - p);
          if (s.beat < 2) { s.beat = 2; sound.play('hop', { volume: 0.4, tone: -1 }); }
        } else {
          this.endShow();
        }
      } else if (s.kind === 'dance') {
        const beat = Math.floor(t / 0.48);
        if (beat !== s.beat && t < 4.4) {
          s.beat = beat;
          const tones = [0, 4, 7, 4, 9, 7, 12, 7, 12];
          sound.play('lute', { volume: 0.4, tone: tones[beat % tones.length] - 4 });
          sound.play('hop', { volume: 0.25, tone: beat % 2 ? 3 : 0 });
          a.setEmote('note', 0.6);
          b.setEmote('note', 0.6);
        }
        if (t < 4.4) {
          const angle = t * 2.4;
          const radius = 15 * Math.cos(t * 0.9);
          a.x = DOOR.x - Math.cos(angle) * 15;
          b.x = DOOR.x + Math.cos(angle) * 15;
          a.y = 86 + Math.sin(angle) * 4;
          b.y = 86 - Math.sin(angle) * 4;
          a.flipped = a.x > b.x;
          b.flipped = b.x > a.x;
          const hop = 4.5 * arch((t / 0.48) % 1);
          a.showData.lift = hop;
          b.showData.lift = hop;
          a.showData.lean = Math.sin(t * 9) * 1.4;
          b.showData.lean = -Math.sin(t * 9) * 1.4;
          if (t > 2.2 && !s.cheered) {
            s.cheered = true;
            this.celebrateShow(DOOR.x, 70, `Bravo! What footwork from ${a.name} and ${b.name}!`);
            a.playVoice(0.45);
            b.playVoice(0.45, 0.18);
          }
        } else {
          this.endShow();
        }
      } else if (s.kind === 'race') {
        const finish = s.finishX;
        const duration = 5.4;
        if (!s.cheered) {
          // Hilariously slow progress with pauses and tiny bursts
          const p = Math.min(1, t / duration);
          const curves = [
            // winner: slow, dramatic pause at 0.35, cheeky sprint at end
            (u) => (u < 0.3 ? u * 0.85 : u < 0.46 ? 0.255 : 0.255 + ((u - 0.46) / 0.54) * 0.745),
            // runner-up: quick start, gets distracted at 0.68, finishes 4px behind
            (u) => (u < 0.55 ? u * 1.15 : u < 0.78 ? 0.6325 : 0.6325 + ((u - 0.78) / 0.22) * 0.31),
          ];
          const c0 = s.winner === 0 ? curves[0](p) : curves[1](p);
          const c1 = s.winner === 1 ? curves[0](p) : curves[1](p);
          const prev0 = a.x;
          const prev1 = b.x;
          a.x = s.startX + (finish - s.startX) * c0;
          b.x = s.startX + (finish - s.startX) * c1;
          const moved0 = a.x - prev0;
          const moved1 = b.x - prev1;
          a.walked += moved0 * 1.6;
          b.walked += moved1 * 1.6;
          a.showData.sink = moved0 > 0.02 ? walkingSink(a.walked) : 0.8;
          b.showData.sink = moved1 > 0.02 ? walkingSink(b.walked) : 0.8;
          // Silly mid-race commentary
          if (t > 1.7 && s.beat < 1) {
            s.beat = 1;
            const pauser = s.stars[s.winner];
            pauser.setEmote('zzz', 0.9);
            this.showCaption(`${pauser.name} stopped to admire a very interesting piece of straw!`);
          } else if (t > 3.5 && s.beat < 2) {
            s.beat = 2;
            const loser = s.stars[1 - s.winner];
            loser.setEmote('bang', 0.9);
            this.showCaption(`${loser.name} waved at the crowd and lost the lead!`);
          }
          if (p >= 1) {
            s.cheered = true;
            const champ = s.stars[s.winner];
            const wonBet = s.stake && s.winner === s.betIndex;
            if (wonBet) {
              this.move({ gold: 2 }, { x: champ.x, y: champ.y - 10 });
              this.showGain(champ.x, champ.y - 22, '+2 gold!');
            }
            const msg = wonBet
              ? `${champ.name} wins by a nose! Your Majesty wins 2 gold!`
              : s.stake
                ? `${champ.name} wins the Very Slow Race! Better luck tomorrow.`
                : `${champ.name} wins the Very Slow Race to thunderous cheers!`;
            this.celebrateShow(champ.x, champ.y - 18, msg);
            champ.playVoice(0.6);
            champ.setEmote('crown', 2.2);
          }
        } else if (t > duration + 2.0) {
          this.endShow();
        }
      }
    }

    celebrateShow(x, y, text) {
      sound.play('cheer', { volume: 0.45 });
      sound.play('fanfare', { volume: 0.35, delay: 0.1 });
      sound.play('gallop', { volume: 0.3, delay: 0.5 });
      this.burstConfetti(x, y, 28);
      this.showCaption(text, 4.2);
    }

    endShow() {
      const bounds = this.roamBounds();
      this.animals.forEach((a, i) => {
        a.showData = null;
        a.returnIdle();
        const cols = Math.min(this.animals.length, 5);
        const tx = clamp(bounds.left + 8 + ((i % cols) + 0.5) / cols * (bounds.right - bounds.left - 16), bounds.left, bounds.right);
        const ty = clamp(FLOOR_BOUNDS.top + 3 + Math.floor(i / cols) * 11, FLOOR_BOUNDS.top, FLOOR_BOUNDS.bottom);
        a.walkTo(tx, ty, 20);
      });
      this.show = null;
      this.updateBar();
    }

    burstConfetti(x, y, count) {
      if (wantsLessMotion.matches) return;
      for (let i = 0; i < count; i += 1) {
        this.confetti.push({
          x: x + randomBetween(-14, 14),
          y: y + randomBetween(-8, 6),
          vx: randomBetween(-34, 34),
          vy: randomBetween(-52, -16),
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          left: randomBetween(1.1, 2.0),
          phase: randomBetween(0, 6),
        });
      }
    }

    // ---- quiet comedy pair interactions between two idle animals
    tryPairComedy() {
      const free = this.animals.filter((a) => !a.isBusy && !a.target && a.state !== 'pair');
      if (free.length < 2) return;
      // Prefer a bossy bird bossing a bigger animal (e.g. goose bosses cow!)
      const boss = free.find((a) => a.species.habit === 'bossy');
      const big = free.find((a) => a !== boss && (a.species.size === 'big' || a.species.size === 'med'));
      if (boss && big && Math.random() < 0.65) {
        const dir = boss.x < big.x ? 1 : -1;
        const bounds = this.roamBounds();
        boss.state = 'pair';
        boss.stateTime = 0;
        boss.stateLength = 2.6;
        boss.walkTo(clamp(big.x - dir * 13, bounds.left, bounds.right), big.y, 26, () => {
          boss.flipped = dir < 0;
          boss.setEmote('bang', 1.3);
          boss.playVoice(0.28);
          big.state = 'pair';
          big.stateTime = 0;
          big.stateLength = 2.0;
          big.walkTo(clamp(big.x + dir * 16, bounds.left, bounds.right), big.y, 16);
        });
        return;
      }
      // Otherwise two random animals greet nose-to-nose
      const a = free[Math.floor(Math.random() * free.length)];
      const others = free.filter((o) => o !== a);
      const b = others[Math.floor(Math.random() * others.length)];
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      a.state = 'pair'; a.stateTime = 0; a.stateLength = 2.4;
      b.state = 'pair'; b.stateTime = 0; b.stateLength = 2.4;
      a.walkTo(midX - 9, midY, 18, () => { a.flipped = false; a.setEmote('note', 1.3); });
      b.walkTo(midX + 9, midY, 18, () => { b.flipped = true; b.setEmote('heart', 1.3); });
    }

    // ---- frame update
    update(delta) {
      super.update(delta);
      this.catPurrLeft = Math.max(0, this.catPurrLeft - delta);
      this.tip.hidden = this.hasInteracted || Boolean(document.getElementById('toast')?.classList.contains('is-open'));
      if (this.captionLeft > 0) {
        this.captionLeft -= delta;
        if (this.captionLeft <= 0) this.caption.classList.remove('is-open');
      }
      if (this.show) {
        this.updateShow(delta);
      } else {
        this.untilPair -= delta;
        if (this.untilPair <= 0) {
          this.untilPair = randomBetween(5.5, 9.5);
          this.tryPairComedy();
        }
      }
      this.animals.forEach((animal, i) => {
        animal.update(delta, this);
        // Eagerly face dragged food
        if (this.dragFood && !animal.isBusy && !stable.isFedToday(animal.id)) {
          if (Math.hypot(animal.x - this.dragFood.x, animal.y - this.dragFood.y) < 42) {
            animal.flipped = this.dragFood.x < animal.x;
          }
        }
        const btn = this.animalButtons?.[i];
        if (btn) this.put(btn, animal.x, animal.y);
      });
      this.foods.forEach((food) => { food.time += delta; });
      this.foods = this.foods.filter((food) => !food.eaten && food.time < 6);
      this.confetti.forEach((c) => {
        c.left -= delta;
        c.vy += 65 * delta;
        c.vx *= 1 - 1.6 * delta;
        c.x += (c.vx + Math.sin(this.time * 6 + c.phase) * 12) * delta;
        c.y += c.vy * delta;
      });
      this.confetti = this.confetti.filter((c) => c.left > 0 && c.y < VIEW.height + 4);
    }

    // ---- drawing
    draw() {
      const { painter } = this;
      const isStill = wantsLessMotion.matches;
      const t = isStill ? 0 : this.time;

      // 1. Seasonal meadow behind the open barn door + tiny grazing dots if animals are outside
      const meadow = this.meadowOf(seasonNow());
      painter.stamp(meadow, DOOR.left, DOOR.top);
      this.drawMeadowDots(t);

      // 2. Main pre-baked barn scene
      painter.stamp(this.scene, 0, -CEILING_HEIGHT);

      // 3. Soft sunbeam slanting through the open barn door
      const beamStrength = 0.72 + 0.14 * Math.sin(t * 0.7);
      painter.faded(beamStrength, () => painter.stamp(this.sunbeam.layer, DOOR.x + 2 - this.sunbeam.x, 86 - this.sunbeam.y));

      // 4. Flickering lantern flames
      LANTERNS.forEach((lx, i) => {
        const frame = this.lanternFlames[[0, 0, 1, 0, 2, 1][Math.floor(t * 5 + i * 2) % 6]];
        painter.stamp(frame, lx - 1, 21);
      });

      // 5. Barn cat on the overhead beam
      const catFrame = this.catPurrLeft > 0 ? 2 : (!isStill && Math.floor(t / 3.5) % 3 === 1 ? 1 : 0);
      painter.stamp(this.beamCat[catFrame], BEAM_CAT.x, BEAM_CAT.y);

      // 6. Stall name plate tiny painted initials
      this.drawStallMarks();

      // 7. Show floor markings (race start/finish or stage spotlight)
      if (this.show) this.drawShowProps(t);

      // 8. Woven gift basket by the door
      const hasGifts = stable.basket.length > 0;
      painter.stamp(hasGifts ? this.baskets.full : this.baskets.empty, BASKET_POS.x - 11, BASKET_POS.y - 14);
      if (hasGifts && !isStill && Math.floor(t * 6) % 3 === 0) {
        painter.stamp(this.emotes.spark, BASKET_POS.x + (Math.floor(t * 2) % 2 ? 3 : -7), BASKET_POS.y - 16);
      }

      // 9. Floor treats & depth-sorted animals
      const items = [
        ...this.foods.map((food) => ({ y: food.y, draw: () => this.drawFood(food) })),
        ...this.animals.map((animal) => ({ y: animal.y, draw: () => animal.draw(painter, this.emotes, animal.id === this.selectedId && !this.show) })),
      ];
      items.sort((a, b) => a.y - b.y).forEach((entry) => entry.draw());

      // 10. Sparks, confetti, and dragged treat under pointer
      this.drawSparks();
      this.confetti.forEach((c) => painter.rect(c.x, c.y, Math.sin(t * 10 + c.phase) > 0 ? 2 : 1, 2, c.color));
      if (this.dragFood && this.dragFood.moved) {
        const sprite = this.foodSprites[this.dragFood.kind];
        painter.stamp(sprite, this.dragFood.x - sprite.width / 2, this.dragFood.y - sprite.height / 2);
      }
    }

    drawMeadowDots(t) {
      const outCount = Math.max(0, stable.allResidentIds().length - stable.inside.length);
      if (outCount === 0) return;
      const spots = [[78, 57, PALETTE.white[4]], [90, 56, PALETTE.orange[4]], [84, 59, PALETTE.plaster[4]]];
      for (let i = 0; i < Math.min(3, outCount); i += 1) {
        const [sx, sy, col] = spots[i];
        const hop = Math.floor(t * 2 + i) % 4 === 0 ? -1 : 0;
        this.painter.rect(sx, sy + hop, 3, 2, col);
        this.painter.rect(sx, sy + 2 + hop, 1, 1, OUTLINE);
        this.painter.rect(sx + 2, sy + 2 + hop, 1, 1, OUTLINE);
      }
    }

    drawStallMarks() {
      const { wood } = PALETTE;
      STALLS.forEach((stall, i) => {
        const occupant = this.animals[i];
        if (!occupant) return;
        const left = stall.x + 6;
        const top = stall.y + 18;
        // Little pixel script dashes representing the animal's name on its wooden plate
        const len = Math.min(7, Math.max(4, Math.floor(occupant.name.length / 2)));
        for (let dx = 0; dx < len; dx += 1) {
          if (dx % 3 !== 2) this.painter.rect(left + dx, top, 1, 1, wood[1]);
        }
      });
    }

    drawShowProps(t) {
      const { painter, show } = this;
      if (show.kind === 'race') {
        // Start & finish chalk lines + checkered finish flag on the clear front track
        for (let y = 80; y < 98; y += 2) {
          painter.rect(show.startX + 4, y, 1, 1, PALETTE.white[3]);
          painter.rect(show.finishX, y, 2, 1, y % 4 === 0 ? '#ffffff' : OUTLINE);
        }
        // Checkered flag pole at finish
        painter.rect(show.finishX + 1, 66, 1, 15, OUTLINE);
        for (let fy = 0; fy < 6; fy += 2) {
          for (let fx = 0; fx < 8; fx += 2) {
            const wave = Math.round(Math.sin(t * 6 + fx * 0.6) * 0.5);
            painter.rect(show.finishX + 2 + fx, 66 + fy + wave, 2, 2, (fx + fy) % 4 === 0 ? '#ffffff' : OUTLINE);
          }
        }
      } else {
        // Warm spotlight on center stage
        painter.faded(0.38, () => painter.stamp(this.sunbeam.layer, DOOR.x - this.sunbeam.x, 90 - this.sunbeam.y));
      }
    }

    drawFood(food) {
      const sprite = this.foodSprites[food.kind];
      const share = Math.min(1, food.time / food.flight);
      const x = food.fromX + (food.x - food.fromX) * share;
      const y = food.fromY + (food.y - food.fromY) * share - 14 * arch(share);
      drawShadow(this.painter, x, food.y + 1, 4, 0.25);
      this.painter.stamp(sprite, x - sprite.width / 2, y - sprite.height + 2);
    }
  }

  ROOMS.stable = StablePlace;
}
