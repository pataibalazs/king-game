// Secret guests: twelve rare visitors who arrive only when something odd has been done in the kingdom.
// Exports SECRET_GUESTS (id -> { name, look, riddle, isDue }) for the guest book and connects SPECIALS.secret.
const SECRET_GUESTS = {};

const secrets = (() => {
  const TOUR_DAYS = 14; // one place an evening; "visitDay" is the first day of the tour, and "placesToday" are the places since then
  const IDLE_NEEDED = 120; // two quiet minutes in the hall until the king's own shadow gets bored
  const SPARKLE_SECONDS = 1.6;

  // All 12 secret visitors: 6 with a 2-visit mini-story and 6 with one unforgettable visit.
  const DEFINITIONS = [
    {
      id: 'nope-collector',
      name: 'Baroness Naught',
      rank: 'noble',
      voice: { voice: 'lilac', tone: -2.2, mark: 'stamp' },
      riddle: 'Say no ten times in a row, and a stern admirer will knock.',
      present: { title: 'The Velvet No-Stamp', note: 'Seals every polite refusal in dark crimson wax.' },
      visits: [
        {
          words: 'Ten times NO in a row! Exquisite! May I add your royal refusal to my museum?',
          thanks: 'Bravo! Take my Velvet No-Stamp in honour of your chin.',
          sorry: 'Eleven! Oh, you spoil me! A masterpiece!',
          change: { gold: 40, people: 3 },
          changeIfRefused: { gold: 20, people: 2 },
          news: { yes: 'Baroness Naught framed the king\'s tenth no in velvet.', no: 'Baroness Naught wept with joy over an eleventh no.' },
        },
        {
          words: 'I said no to a sneeze and floated three feet, Your Majesty! Teach me one YES?',
          thanks: 'Yes! Oh, my nose feels free! Here is my lucky timber!',
          sorry: 'No again! Very well, I shall hover home in dignity.',
          change: { wood: 6, gold: 20 },
          changeIfRefused: { gold: 30 },
          news: { yes: 'Baroness Naught said yes once and landed safely.', no: 'Baroness Naught drifted home past the upper windows.' },
        },
      ],
    },
    {
      id: 'yes-chorus',
      name: 'Dandelion Nod',
      rank: 'common',
      voice: { voice: 'mira', tone: 5.5, mark: 'whoosh' },
      riddle: 'Say yes ten times in a row, and someone who agrees with the wind appears.',
      present: { title: 'The Ever-Nodding Bloom', note: 'A golden flower that agrees with every breeze.' },
      visits: [
        {
          words: 'Ten times YES in a row! The breeze blew mine into the pond. May I borrow one?',
          thanks: 'Hooray! Take this Ever-Nodding Bloom for your crown!',
          sorry: 'Oh! A no! How crunchy! I shall keep it in a jar.',
          change: { people: 7, gold: 30 },
          changeIfRefused: { bread: 3, people: 2 },
          news: { yes: 'Dandelion Nod carried a spare royal yes into the wind.', no: 'Dandelion Nod caught her very first no in a glass jar.' },
        },
        {
          words: 'I planted your spare yes, Your Majesty, and it grew a singing bush! Want seeds?',
          thanks: 'They hum whenever someone smiles! Watch the square!',
          sorry: 'Then the sparrows get the whole chorus to themselves.',
          change: { people: 6, wood: 5 },
          changeIfRefused: { gold: 20 },
          news: { yes: 'Singing yellow bushes bloomed along the castle walk.', no: 'Sparrows learned to nod politely in the garden.' },
        },
      ],
    },
    {
      id: 'bored-shadow',
      name: 'Your Own Shadow',
      rank: 'court',
      voice: { voice: 'stranger', tone: -3.5, mark: 'hush' },
      riddle: 'Sit quite still in the hall for two minutes until your own shadow gets bored.',
      present: { title: 'A Spare Pocket Shadow', note: 'Keeps the royal boots cool even at high noon.' },
      visits: [
        {
          words: 'Two whole minutes without moving, Your Majesty! My knees hurt. May I take a walk?',
          thanks: 'Stretch! Keep my Pocket Shadow until I get back!',
          sorry: 'Fine. I will lie down and count the ceiling beams.',
          change: { people: 6, gold: 30 },
          changeIfRefused: { wood: 3 },
          news: { yes: 'The king\'s own shadow strolled through town waving.', no: 'The king\'s shadow sighed flatly behind the throne.' },
        },
        {
          words: 'Everyone bowed to me at the market, Your Majesty! Shall we trade places Tuesdays?',
          thanks: 'Deal! I will wear the dark crown and handle the speeches!',
          sorry: 'Fair enough. At least bring a warmer rug for my toes.',
          change: { gold: 50, people: 4 },
          changeIfRefused: { wood: 4, people: 2 },
          news: { yes: 'The royal shadow agreed to cover boring Tuesday speeches.', no: 'The royal shadow asked for a soft cushion behind the seat.' },
        },
      ],
    },
    {
      id: 'seventy-seven',
      name: 'Caspian Sevenfold',
      rank: 'noble',
      voice: { voice: 'quill', tone: 2.2, mark: 'coinfinal' },
      riddle: 'End a day with seventy-seven gold, not one coin more or less.',
      present: { title: 'The Seven-Sided Coin', note: 'Always lands upright on its lucky brass edge.' },
      visits: [
        {
          words: 'Seventy-seven gold at dusk! Pure harmony! May I polish your seventy-seventh coin?',
          thanks: 'Gleaming! Accept this Seven-Sided Coin for your vault!',
          sorry: 'Untouched perfection! I bow seven times and withdraw.',
          change: { gold: 40, people: 4 },
          changeIfRefused: { gold: 40 },
          news: { yes: 'Caspian Sevenfold buffed coin seventy-seven to a shine.', no: 'Caspian Sevenfold bowed seven times to the royal chest.' },
        },
      ],
    },
    {
      id: 'loyal-seat',
      name: 'Cushion the Elder',
      rank: 'noble',
      voice: { voice: 'ambrose', tone: 4.5, mark: 'sit' },
      riddle: 'Sit on the very same seat for twenty days without changing it.',
      present: { title: 'The Royal Tassel', note: 'Makes even a plain wooden stool feel like velvet.' },
      visits: [
        {
          words: 'Twenty days on one noble seat! True devotion! May I measure your royal cushion?',
          thanks: 'A fine dent! Take my Royal Tassel of Steadfast Sitting!',
          sorry: 'A king guards his posture well. I respect that deeply.',
          change: { gold: 40, people: 5 },
          changeIfRefused: { wood: 4, people: 2 },
          news: { yes: 'Cushion the Elder awarded the throne a gold tassel.', no: 'Cushion the Elder praised the king\'s loyal posture.' },
        },
        {
          words: 'I stitched a tiny backup pillow shaped just like your dent! May I tuck it in?',
          thanks: 'Soft as a cloud! Your knees will thank you all winter!',
          sorry: 'Then I shall ride home on it myself. Very cosy!',
          change: { people: 5, wood: 5 },
          changeIfRefused: { gold: 20 },
          news: { yes: 'A custom-fitted velvet pillow graced the royal seat.', no: 'Cushion the Elder drifted out on a spare velvet pillow.' },
        },
      ],
    },
    {
      id: 'fidget-seat',
      name: 'Perrin Bounce',
      rank: 'common',
      voice: { voice: 'ben', tone: 3.2, mark: 'hop' },
      riddle: 'Try five different seats in one single day to summon the chair tinker.',
      present: { title: 'The Ever-Soft Spring', note: 'Squeaks politely whenever a grand duke sits down.' },
      visits: [
        {
          words: 'Five seats in one day! I heard the thumps across town! May I tune your floor?',
          thanks: 'Boing! Take my Ever-Soft Spring and eight fine oak legs!',
          sorry: 'All right, keep hopping! My ears love a lively throne!',
          change: { wood: 8, people: 4 },
          changeIfRefused: { gold: 20, people: 2 },
          news: { yes: 'Perrin Bounce oiled the throne floor to a gentle spring.', no: 'Perrin Bounce left a cheerful brass spring on the step.' },
        },
      ],
    },
    {
      id: 'empty-pockets',
      name: 'Mote of the Pantry',
      rank: 'common',
      voice: { voice: 'henny', tone: 4.5, mark: 'shimmer' },
      riddle: 'Go to sleep with no gold, no bread and no wood left at all.',
      present: { title: 'The Bottomless Thimble', note: 'Always holds one last emergency crumb and a coin.' },
      visits: [
        {
          words: 'Not a coin, not a loaf, not a log! My dream home! May I share what I swept up?',
          thanks: 'Found behind the skirting board! Plus my lucky Thimble!',
          sorry: 'Keeping it tidy and empty! Take a few sticks anyway.',
          change: { gold: 50, bread: 6, wood: 6 },
          changeIfRefused: { wood: 4, bread: 3 },
          news: { yes: 'Mote of the Pantry emptied his pockets for a bare castle.', no: 'Mote of the Pantry admired the spotless empty chests.' },
        },
        {
          words: 'Your chests are filling up nicely, Your Majesty! May I still nap in one corner?',
          thanks: 'Cosy! I will polish every gold coin while I snore!',
          sorry: 'Then I am off to find an empty boot. Good luck, Sire!',
          change: { gold: 40, people: 3 },
          changeIfRefused: { wood: 4 },
          news: { yes: 'Mote of the Pantry moved into the corner of the vault.', no: 'Mote of the Pantry tipped his copper thimble and left.' },
        },
      ],
    },
    {
      id: 'hundred-loaves',
      name: 'Saffron Loafcrown',
      rank: 'common',
      voice: { voice: 'poppy', tone: -1.8, mark: 'heart' },
      riddle: 'Fill the royal pantry with a hundred loaves of bread at once.',
      present: { title: 'The Warm-Crust Crown', note: 'Smells faintly of cinnamon on every rainy morning.' },
      visits: [
        {
          words: 'One hundred loaves! I smelled your pantry from three hills away! Trade five for gold?',
          thanks: 'Warm and golden! Take my Warm-Crust Crown in return!',
          sorry: 'Keep every crumb! A proud baker keeps every loaf!',
          change: { bread: -5, gold: 60, people: 5 },
          changeIfRefused: { people: 5, gold: 20 },
          news: { yes: 'Saffron Loafcrown crowned the pantry with cinnamon scent.', no: 'Saffron Loafcrown bowed to a mountain of fresh loaves.' },
        },
      ],
    },
    {
      id: 'two-boots',
      name: 'Soleman Deepstep',
      rank: 'common',
      voice: { voice: 'gus', tone: -2.4, mark: 'boot' },
      riddle: 'Fish up a matching pair of old boots from the harbour sea.',
      present: { title: 'The Dry-Toe Sea Boot', note: 'Never lets in a drop of rain or puddle water.' },
      visits: [
        {
          words: 'You fished up BOTH my dancing boots from the bay! May I check if the left squeaks?',
          thanks: 'Squeak! Good as new! Take this Dry-Toe Boot and driftwood!',
          sorry: 'Keep them as flowerpots! They grow lovely seaweed!',
          change: { wood: 7, gold: 30 },
          changeIfRefused: { gold: 30, people: 2 },
          news: { yes: 'Soleman Deepstep danced a squeaky jig on the harbour pier.', no: 'Soleman Deepstep saluted his two boots from the door.' },
        },
        {
          words: 'I danced so hard on the pier that an old sea chest floated up! Split it with me?',
          thanks: 'Half for the crown, half for fresh boot polish! Aye!',
          sorry: 'Then I will toss it back for the crabs to open!',
          change: { gold: 50, people: 4 },
          changeIfRefused: { bread: 4, people: 2 },
          news: { yes: 'Soleman shared a barnacle-covered sea chest with the king.', no: 'Soleman left a tiny barnacle on the throne steps.' },
        },
      ],
    },
    {
      id: 'midnight-guest',
      name: 'Vesper of the Night Sky',
      rank: 'church',
      voice: { voice: 'spirit', tone: -1.5, mark: 'shimmer' },
      riddle: 'Hold court in the midnight hour on the real clock outside your window.',
      present: { title: 'A Bottle of Midnight', note: 'Twinkles quietly inside the king\'s coat pocket.' },
      visits: [
        {
          words: 'Awake at midnight, Your Majesty? The stars wondered who still sat up! Trade a story?',
          thanks: 'What a tale! Keep this Bottle of Midnight by your pillow.',
          sorry: 'Rest well, night owl. The moon will watch the gate.',
          change: { gold: 50, people: 6 },
          changeIfRefused: { people: 4, wood: 3 },
          news: { yes: 'Vesper of the Night Sky gifted the hall a bottle of stars.', no: 'The midnight stars shone extra bright over the castle.' },
        },
      ],
    },
    {
      id: 'grand-tour',
      name: 'Atlas Stride',
      rank: 'court',
      voice: { voice: 'robin', tone: 2.8, mark: 'mapopen' },
      riddle: 'Visit every open place on your map within two weeks.',
      present: { title: 'The Honest Compass', note: 'Always points straight toward the nearest warm loaf.' },
      visits: [
        {
          words: 'I tried to follow your footsteps across every place these two weeks! May I map your shortcuts?',
          thanks: 'Splendid! Take my Honest Compass and fresh road timber!',
          sorry: 'Keep your secret paths! My boots need a nap anyway.',
          change: { wood: 7, people: 6 },
          changeIfRefused: { gold: 30, people: 3 },
          news: { yes: 'Atlas Stride drew royal shortcuts onto every town map.', no: 'Atlas Stride sat down to patch three worn-out boots.' },
        },
      ],
    },
    {
      id: 'hundredth-guest',
      name: 'Jubilee Hundred',
      rank: 'court',
      voice: { voice: 'tilda', tone: 3.4, mark: 'fanfare' },
      riddle: 'Answer ninety-nine visitors, and the hundredth will arrive with trumpets.',
      present: { title: 'The Hundredth Ribbon', note: 'Woven from one bright thread of every guest\'s cloak.' },
      visits: [
        {
          words: 'Number one hundred, Your Majesty! Confetti everywhere! Ready for a hundred more?',
          thanks: 'TA-DA! Take the Hundredth Ribbon and the crowd\'s cheers!',
          sorry: 'A short nap first? Wise! Take the confetti anyway!',
          change: { gold: 50, people: 8, wood: 4 },
          changeIfRefused: { gold: 30, people: 4 },
          news: { yes: 'Jubilee Hundred blew trumpets for the hundredth visitor.', no: 'Jubilee Hundred tucked golden confetti behind the throne.' },
        },
      ],
    },
  ];

  const BY_ID = Object.fromEntries(DEFINITIONS.map((def) => [def.id, def]));

  class Secrets {
    constructor() {
      this.example = {
        unlocked: listed(false),
        met: listed(false),
        secondDue: listed(wholeFrom(0)),
        secondDone: listed(false),
        presents: listed(false),
        seatId: '',
        seatDays: wholeFrom(0),
        seatChangesToday: wholeFrom(0),
        lastMorningDay: wholeFrom(0),
        visitDay: wholeFrom(0),
        placesToday: [''],
      };
      this.unlocked = {};
      this.met = {};
      this.secondDue = {};
      this.secondDone = {};
      this.presents = {};
      this.seatId = '';
      this.seatDays = 0;
      this.seatChangesToday = 0;
      this.lastMorningDay = 0;
      this.visitDay = 0;
      this.placesToday = [];
      this.idleSeconds = 0;
      this.clockTimer = 0;
      this.sparkleTime = -1;
      this.sparkleSpot = { x: 125, y: 80 };
      this.bubbleObserved = null;
    }

    start() {
      const currentSeat = kingdom.game?.seat?.id ?? 'royal-steps';
      if (!this.seatId) {
        this.seatId = currentSeat;
        this.seatDays = 1;
      }
      if (!this.lastMorningDay) this.lastMorningDay = kingdom.day;
      const resetIdle = () => { this.idleSeconds = 0; };
      document.addEventListener('pointerdown', resetIdle);
      document.addEventListener('keydown', resetIdle);
      this.checkAll();
    }

    morning(day) {
      if (day > this.lastMorningDay) {
        this.lastMorningDay = day;
        this.seatDays += 1;
        this.seatChangesToday = 0;
      }
      this.idleSeconds = 0;
      this.checkAll();
    }

    evening() {
      this.checkStockConditions(true);
    }

    visited(place, day) {
      this.idleSeconds = 0;
      if (day >= this.visitDay + TOUR_DAYS) { // a new tour begins
        this.visitDay = day;
        this.placesToday = [];
      }
      if (!this.placesToday.includes(place)) this.placesToday.push(place);
      const openAway = kingdom.places?.openPlaces?.filter((name) => name !== 'hall') ?? [];
      if (openAway.length >= 4 && openAway.every((name) => this.placesToday.includes(name))) {
        this.unlock('grand-tour');
      }
    }

    did(deed) {
      if (deed === 'boot' && (chronicle.deeds.boot ?? 0) >= 2) this.unlock('two-boots');
    }

    unlock(id) {
      if (this.unlocked[id]) return;
      this.unlocked[id] = true;
    }

    // Checks live conditions against chronicle, stock and real clock.
    checkConditionNow(id) {
      if (this.unlocked[id]) return true;
      const stock = kingdom.stockBar;
      if (id === 'nope-collector') return chronicle.bestRow.no >= 10 || (chronicle.row.answer === 'no' && chronicle.row.length >= 10);
      if (id === 'yes-chorus') return chronicle.bestRow.yes >= 10 || (chronicle.row.answer === 'yes' && chronicle.row.length >= 10);
      if (id === 'bored-shadow') return this.idleSeconds >= IDLE_NEEDED;
      if (id === 'seventy-seven') return kingdom.game?.state === 'summary' && stock?.amountOf('gold') === 77;
      if (id === 'loyal-seat') return this.seatDays >= 20;
      if (id === 'fidget-seat') return this.seatChangesToday >= 5;
      if (id === 'empty-pockets') {
        const atNight = ['summary', 'bedtime', 'night'].includes(kingdom.game?.state);
        return atNight && stock?.amountOf('gold') === 0 && stock?.amountOf('bread') === 0 && stock?.amountOf('wood') === 0;
      }
      if (id === 'hundred-loaves') return (stock?.amountOf('bread') ?? 0) >= 100;
      if (id === 'two-boots') return (chronicle.deeds.boot ?? 0) >= 2;
      if (id === 'midnight-guest') return new Date().getHours() === 0;
      if (id === 'grand-tour') {
        const openAway = kingdom.places?.openPlaces?.filter((name) => name !== 'hall') ?? [];
        return openAway.length >= 4 && openAway.every((name) => this.placesToday.includes(name));
      }
      if (id === 'hundredth-guest') return chronicle.yes + chronicle.no >= 99;
      return false;
    }

    checkStockConditions(isEvening = false) {
      const stock = kingdom.stockBar;
      if (!stock) return;
      if (stock.amountOf('bread') >= 100) this.unlock('hundred-loaves');
      if (isEvening || ['summary', 'bedtime', 'night'].includes(kingdom.game?.state)) {
        if (stock.amountOf('gold') === 77) this.unlock('seventy-seven');
        if (stock.amountOf('gold') === 0 && stock.amountOf('bread') === 0 && stock.amountOf('wood') === 0) {
          this.unlock('empty-pockets');
        }
      }
    }

    checkAll() {
      DEFINITIONS.forEach(({ id }) => {
        if (!this.unlocked[id] && this.checkConditionNow(id)) this.unlock(id);
      });
    }

    isDue(id) {
      if (this.met[id]) return false;
      if (this.checkConditionNow(id)) this.unlock(id);
      return Boolean(this.unlocked[id]);
    }

    isMet(id) {
      return Boolean(this.met[id]);
    }

    update(delta) {
      const { game, places } = kingdom;
      if (!game) return;
      // Track seat changes cleanly without modifying wardrobe.js.
      const seatNow = game.seat?.id;
      if (seatNow && seatNow !== this.seatId) {
        this.seatId = seatNow;
        this.seatDays = 1;
        this.seatChangesToday += 1;
        if (this.seatChangesToday >= 5) this.unlock('fidget-seat');
      }
      // Track quiet time in the hall for the king's bored shadow.
      const isIdleInHall = !places?.isAway && game.state === 'asking' && !document.querySelector('dialog[open]');
      if (isIdleInHall) {
        this.idleSeconds += delta;
        if (this.idleSeconds >= IDLE_NEEDED) this.unlock('bored-shadow');
      } else {
        this.idleSeconds = 0;
      }
      // Style the speech bubble with a golden secret trim while a secret guest speaks.
      const firstReq = game.queue?.first?.request;
      const isSecretTalking = (game.state === 'asking' || game.state === 'reacting')
        && Boolean(firstReq && isSpecial(firstReq) && specialKind(firstReq) === 'secret');
      if (isSecretTalking !== this.bubbleObserved) {
        this.bubbleObserved = isSecretTalking;
        game.bubble?.root?.classList.toggle('is-secret', isSecretTalking);
      }
      // Throttle clock and stock checks to once per second so frame time stays tiny.
      this.clockTimer += delta;
      if (this.clockTimer >= 1) {
        this.clockTimer = 0;
        this.checkStockConditions(false);
        if (new Date().getHours() === 0) this.unlock('midnight-guest');
        if (chronicle.yes + chronicle.no >= 99) this.unlock('hundredth-guest');
      }
      if (this.sparkleTime >= 0) {
        this.sparkleTime += delta;
        if (this.sparkleTime >= SPARKLE_SECONDS) this.sparkleTime = -1;
      }
    }

    // Crisp pixel-art star shimmer when a secret guest gifts their rare present.
    drawInFront(painter) {
      if (this.sparkleTime < 0 || wantsLessMotion.matches) return;
      const age = this.sparkleTime / SPARKLE_SECONDS;
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2 + 0.3;
        const dist = 5 + slowDown(age) * (14 + noiseAt(i, 4, 7) * 10);
        const x = Math.round(this.sparkleSpot.x + Math.cos(angle) * dist);
        const y = Math.round(this.sparkleSpot.y - 12 + Math.sin(angle) * dist * 0.7 - age * 6);
        const size = age < 0.7 ? (i % 2 === 0 ? 2 : 1) : 1;
        const color = i % 3 === 0 ? '#ffffff' : PALETTE.gold[4];
        painter.faded(1 - age, () => {
          painter.rect(x - size, y, size * 2 + 1, 1, color);
          painter.rect(x, y - size, 1, size * 2 + 1, color);
        });
      }
    }

    buildRequest(id, visitIndex) {
      const def = BY_ID[id];
      if (!def) return null;
      const visit = def.visits[visitIndex];
      if (!visit) return null;
      const isLast = visitIndex >= def.visits.length - 1;
      return {
        id: specialId('secret', `${id}:${visitIndex}`),
        secretId: id,
        secretVisit: visitIndex,
        name: def.name,
        rank: def.rank,
        look: SECRET_ART.LOOKS[id],
        ...def.voice,
        words: visit.words,
        thanks: visit.thanks,
        sorry: visit.sorry,
        change: visit.change,
        changeIfRefused: visit.changeIfRefused,
        news: visit.news,
        gift: visitIndex === 0 ? def.present.title : undefined,
        fact: visitIndex === 0 ? { yes: `secret-present-${id}` } : undefined,
        isLast,
      };
    }

    next(present, day) {
      this.checkAll();
      // 1. Any due second visit of an already-met secret guest.
      for (const def of DEFINITIONS) {
        const due = this.secondDue[def.id] ?? 0;
        if (due > 0 && day >= due && !this.secondDone[def.id] && !present.includes(def.name)) {
          return this.buildRequest(def.id, 1);
        }
      }
      // 2. Any unlocked, not-yet-met secret guest.
      for (const def of DEFINITIONS) {
        if (this.isDue(def.id) && !present.includes(def.name)) {
          return this.buildRequest(def.id, 0);
        }
      }
      return null;
    }

    requestOf(name) {
      const [id, visitRaw] = String(name).split(':');
      const visitIndex = Number(visitRaw ?? 0);
      return this.buildRequest(id, Number.isInteger(visitIndex) ? visitIndex : 0);
    }

    answered(request, accepted) {
      this.idleSeconds = 0;
      this.checkAll();
      if (!isSpecial(request) || specialKind(request) !== 'secret') return;
      const { secretId: id, secretVisit: visitIndex } = request;
      const def = BY_ID[id];
      if (!def) return;
      if (visitIndex === 0) {
        this.met[id] = true;
        if (accepted) {
          this.presents[id] = true;
          this.sparkleTime = 0;
          this.sparkleSpot = { x: kingdom.game.queue.first?.x ?? 125, y: kingdom.game.queue.first?.y ?? QUEUE_Y };
          kingdom.places?.announce(`Rare present: ${def.present.title}!`, { isKept: true });
          sound.play('shimmer', { volume: 0.45, delay: 0.25 });
          if (def.visits.length > 1) this.secondDue[id] = kingdom.day + 4;
        }
      } else {
        this.secondDone[id] = true;
      }
    }

    pack() {
      return {
        unlocked: this.unlocked,
        met: this.met,
        secondDue: this.secondDue,
        secondDone: this.secondDone,
        presents: this.presents,
        seatId: this.seatId,
        seatDays: this.seatDays,
        seatChangesToday: this.seatChangesToday,
        lastMorningDay: this.lastMorningDay,
        visitDay: this.visitDay,
        placesToday: this.placesToday,
      };
    }

    unpack(saved) {
      Object.assign(this, {
        unlocked: { ...saved.unlocked },
        met: { ...saved.met },
        secondDue: { ...saved.secondDue },
        secondDone: { ...saved.secondDone },
        presents: { ...saved.presents },
        seatId: saved.seatId,
        seatDays: saved.seatDays,
        seatChangesToday: saved.seatChangesToday,
        lastMorningDay: saved.lastMorningDay,
        visitDay: saved.visitDay,
        placesToday: [...saved.placesToday],
      });
    }
  }

  const part = kingdom.add('secrets', new Secrets());
  part.definitions = DEFINITIONS;

  // Export SECRET_GUESTS: id -> { name, look, riddle, isDue() } for the guest book.
  DEFINITIONS.forEach((def) => {
    SECRET_GUESTS[def.id] = {
      name: def.name,
      look: SECRET_ART.LOOKS[def.id],
      riddle: def.riddle,
      present: def.present,
      isDue: () => part.isDue(def.id),
      isMet: () => part.isMet(def.id),
    };
  });

  SPECIALS.secret = {
    from: 2,
    every: 1,
    isUrgent: true,
    next: (present, day) => part.next(present, day),
    requestOf: (name) => part.requestOf(name),
  };
  return part;
})();
