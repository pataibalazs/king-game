// What the king is here for. Six rulers sit at the Round Table, and the seventh chair is empty. Five ranks lead there:
// a hamlet becomes a village when enough people live in it and they are in a good mood. Then a ruler comes with one hard
// question (trials.js), and the answer is a law for good. In the capital four of the six have to raise their hands.
//
// How happy the people are follows the rules of realm-rules.js: the unhappy leave by themselves, and angry villagers come to the
// hall. Here a good mood is worth something: people move in and pay more taxes. When nobody is happy any more the town packs its
// things, and after three days the king gives his crown to his heir.
const COURT_RANKS = [ // people, gold: what the next rank needs, and what is built with the gold. size: so many times larger is what an answer moves
  { id: 'hamlet', title: 'Commune', people: 40, gold: 150, work: 'a gate', size: 1 },
  { id: 'village', title: 'Village', people: 120, gold: 350, work: 'a market hall', size: 1.5 },
  { id: 'town', title: 'Town', people: 300, gold: 900, work: 'a town wall', size: 2 },
  { id: 'city', title: 'City', people: 600, gold: 1800, work: 'a great bridge', size: 3 },
  { id: 'capital', title: 'Capital', people: null, gold: 0, work: '', size: 4 },
];
const CAPITAL = COURT_RANKS.length - 1;
const MOOD = { trial: HAPPINESS_RULES.calmFrom, saved: 15, laws: 0.2, days: 3 }; // so happy the people have to be for a new rank (trial) and before the town unpacks (saved), laws: the part of their effect in one night, days: until the king has to go
const TAXES = { place: 5, person: 0.13, least: 0.5, mood: 0.6 }; // gold in a morning: for the size of the place and for everybody who lives there, and a bad mood pays only a part
const WAGES = { place: 24, person: 0.28 }; // gold in a morning for the guard, the clerks, the cooks and the candles
const GREED = { from: 150, slow: 180, most: 3 }; // gold for the size of the place: people see how full the chest is, and from here on they ask for more
const ENVY = { from: 400, step: 200, most: 4 }; // gold for the size of the place: from here on people ask what the full chest is for, and every step costs one point of happiness in the night
const HARVEST = { place: 3.5, person: 0.045 }; // loaves in a morning, for the size of the place and for everybody who works on the fields
const MOVING = { from: 36, slow: 4, share: 0.01, full: 0.2 }; // people come above this mood, one more for every four, and more to a place where many live. When there are enough for the next rank the houses fill up, and at last only the part "full" of them finds a bed
const HANDS_NEEDED = 4; // at the Round Table
const COUNCIL_EVERY = 5; // days
const SAILORS_LUCK = 0.25; // for every point of fleet.luck a captain tries twice, and the better end counts
const HOW_FAR_DAYS = [3, 6]; // evenings that tell a hamlet how much it still needs
const TOLD_IN_A_MORNING = 4; // things that came of earlier answers; the others wait a day
const HEIR = { people: 0.7, goods: 0.5, least: 25 }; // what a new king finds: a part of the people for the next rank, a part of the goods, and always so much

// The places of the map and the special visitors that only come to a larger kingdom, see specials.js.
const PLACES_FROM_RANK = { post: 1, cellar: 3 };
const VISITORS_FROM_RANK = { letter: 1, job: 1, country: 1 };
const NEW_WITH_RANK = [
  '',
  'Somebody wants to build a snail post. The neighbours write letters now. And your town may build in stone.',
  'The houses of your town can grow as high as they like now.',
  'Somebody wants to dig a cellar under your hall.',
  'The Round Table looks at you now. Four of the six rulers must raise their hands.',
];

// Who sits at the table, and what each of them looks for in a king.
const TABLE_RULERS = [
  { id: 'hills', name: 'King Duncan', title: 'King Duncan of the Hills', wish: 'A king must have a full table. For me, mostly.', task: 'loaves in the store', goal: 250, now: () => court.amountOf('bread') },
  { id: 'isle', name: 'Queen Soraya', title: 'Queen Soraya of the Isle', wish: 'Show me a deep chest. I will bring my own spoon.', task: 'gold in the chest', goal: 600, now: () => court.amountOf('gold') },
  { id: 'snow', name: 'King Hugo', title: 'King Hugo of the Snow', wish: 'I want to hear singing in your streets. Warm singing.', task: 'happiness in the town', goal: 54, most: 60, now: () => court.mood },
  { id: 'marsh', name: 'Queen Sybil', title: 'Queen Sybil of the Marsh', wish: 'People lie to kings. Do you notice it, dear?', task: 'liars seen through', goal: 8, now: () => court.caught },
  { id: 'woods', name: 'King Alder', title: 'King Alder of the Woods', wish: 'A tree that says yes to every wind... falls over.', task: 'times you said no', goal: 60, now: () => court.noes },
  { id: 'dunes', name: 'Queen Amara', title: 'Queen Amara of the Dunes', wish: 'Good kings listen to a story until the very end.', task: 'long tales finished', goal: 4, now: () => court.tales },
];
// What a calm town says about a day, from a mood on. About the others see eveningLineAbout() in realm-rules.js.
const EVENING_VERDICTS = [{ from: 57, kind: 'glad' }, { from: 0, kind: 'good' }];
const EVENING_WORDS_OF = {
  full: ['The chest does not close any more. People ask what it is for.', 'Somebody asked what a king does with so much gold. Nobody knew.', 'The guards sit on the lid to keep it shut. The town has seen it.'],
  glad: ['Everybody sings. People come from far away!', 'What a mood! The inn has no bed left.', 'They love you. Even the geese are polite.'],
  good: ['People are happy, and new ones move in.', 'A good day. New neighbours carry in their beds.', 'People smile. Somebody new is asking for a house.'],
};
const FRIENDLIER = 0.75; // a trial that has pleased a ruler makes the wish smaller, and one that has not, larger
const STRICTER = 1.25;

const ENOUGH_TO_BE_CHEERFUL = 30; // gold; after debts the band waits for this much
const YOUNG_DAYS = 2;
const LAST_LESSON = 'chair'; // the advisor speaks of the seventh chair on the first evening

// So much larger is an amount in a larger kingdom. Nothing becomes nothing, and gold stays round, because people name it.
function grown(key, amount, size) {
  if (amount === 0 || size === 1) return amount;
  const larger = Math.abs(amount) * size;
  const whole = key === 'gold' && larger >= 10 ? Math.round(larger / 10) * 10 : Math.max(1, Math.round(larger));
  return whole * Math.sign(amount);
}

const COURT_KEYS = [...Object.values(COURT_GOODS), 'happiness'];
const isChange = (change) => isObject(change) && Object.entries(change).every(([key, amount]) => COURT_KEYS.includes(key) && Number.isInteger(amount));
const isUnevenChange = (change) => isObject(change) && Object.entries(change).every(([key, amount]) => COURT_KEYS.includes(key) && Number.isFinite(amount)); // older saves have half a log in the report of an heir

class Court {
  constructor() {
    this.example = {
      rank: wholeFrom(0, CAPITAL), laws: [''], yeses: wholeFrom(0), noes: wholeFrom(0), caught: wholeFrom(0), tales: wholeFrom(0), kings: wholeFrom(1),
      later: [{ day: wholeFrom(1), change: isChange, news: '', id: '', name: '', look: {} }], favour: listed(0),
      trialDay: wholeFrom(0), trial: '', rises: [{ rank: wholeFrom(0, CAPITAL), law: '' }], councilDay: wholeFrom(0), isSeated: false, graceLeft: wholeFrom(0, MOOD.days), isPacking: false, hasBegun: false,
      report: maybe({ day: wholeFrom(1), change: isUnevenChange, taxes: 0, wages: maybe(0), moved: Number.isInteger, news: [{ id: '', name: '', text: '', change: isChange, look: {} }] }), fallen: maybe(wholeFrom(0, CAPITAL)), vote: maybe([{ id: '', isWon: false }]),
    };
    this.rank = 0;
    this.laws = []; // ids, see COURT_LAWS in trials.js
    this.yeses = 0;
    this.noes = 0;
    this.caught = 0; // how many liars got a no
    this.tales = 0; // long stories that have come to an end
    this.kings = 1; // how many have ruled here
    this.later = []; // what will come of the answers: { day, change, news, id, name, look }
    this.favour = {}; // id of a ruler -> how much larger or smaller the wish is
    this.trialDay = 0; // the day when a ruler comes with a question
    this.trial = ''; // which one
    this.rises = []; // new ranks that the king has not seen yet
    this.councilDay = 0; // the last day when the Round Table has met
    this.isSeated = false;
    this.isPacking = false; // the mood was at nothing
    this.graceLeft = 0; // days
    this.hasBegun = false; // the king has heard what he is here for
    this.report = null; // of the morning that comes, until the king has read it: { day, change, taxes, wages, moved, news }
    this.toldOn = 0; // the day of the last report
    this.fallen = undefined; // the rank after a king had to go, until he has seen it
    this.vote = undefined; // what the Round Table has said, until he has seen that: [{ id, isWon }]
  }

  // ---- what the others may ask
  get size() {
    return COURT_RANKS[this.rank].size;
  }

  get title() {
    return COURT_RANKS[this.rank].title;
  }

  // How happy the people are, from 0 to 100, and 50 is average, see realm-rules.js.
  get mood() {
    return kingdom.isReady ? this.amountOf('happiness') : HAPPINESS_RULES.average;
  }

  amountOf(key) {
    return kingdom.isReady ? kingdom.stockBar.amountOf(key) : 0;
  }

  has(law) {
    return this.laws.includes(law);
  }

  // A change that was written for a hamlet, as large as this kingdom needs it. The mood has a scale of its own.
  scaled(change = {}, size = this.size) {
    const { mood = 0, ...goods } = change;
    const larger = Object.fromEntries(Object.entries(goods).map(([key, amount]) => [key, key === 'happiness' ? amount : grown(key, amount, size)]));
    return withoutPoints({ ...larger, mood }, { happiness: this.mood });
  }

  // So many times more somebody asks for because the chest is full. It is looked at in the morning, so a price never changes
  // while he stands here.
  get greed() {
    const gold = kingdom.game?.morningStock?.gold ?? 0;
    return clamp(1 + (gold - GREED.from * this.size) / (GREED.slow * this.size), 1, GREED.most);
  }

  // So much happiness is lost tonight, because the king sits on his gold.
  get envy() {
    const over = this.amountOf('gold') / this.size - ENVY.from;
    return over > 0 ? Math.min(ENVY.most, Math.ceil(over / ENVY.step)) : 0;
  }

  // What the laws add up to, for example lawsOn('taxes'): each of them says 0.2 or -0.1.
  lawsOn(what) {
    return this.laws.reduce((sum, id) => sum + (COURT_LAWS[id]?.effect[what] ?? 0), 0);
  }

  // What is missing for the next rank: { people, mood, gold } with now, goal and isDone each. In the capital there is no next one.
  get needs() {
    const { people, gold } = COURT_RANKS[this.rank];
    if (people === null) return null;
    const need = (now, goal) => ({ now, goal, isDone: now >= goal });
    const here = this.amountOf('people');
    return { people: need(here, people), mood: need(this.mood, MOOD.trial), gold: need(this.amountOf('gold'), gold) };
  }

  get rulers() {
    return TABLE_RULERS.map(({ id, name, title, wish, task, goal, most = Infinity, now }) => {
      const wanted = Math.min(most, Math.round(goal * (this.favour[id] ?? 1)));
      return { id, name, title, wish, task, now: now(), goal: wanted, isWon: now() >= wanted };
    });
  }

  get hands() {
    return this.rulers.filter(({ isWon }) => isWon).length;
  }

  // ---- what happens in the hall
  start() {
    if (this.rises.length > 0) this.showRises('calm');
    if (this.fallen !== undefined) this.showFall('calm');
    if (this.vote) this.showVote(kingdom.game.isDayOver ? 'evening' : 'calm');
    if (this.report) this.tellReport();
    courtPlate.start();
    this.keepCalm();
    // A new king hears it from his advisor on the first evening. Somebody who has ruled for a while is told at once.
    const isTaught = kingdom.day === 1 && specials.lesson(LAST_LESSON);
    if (!this.hasBegun && !isTaught) windowQueue.add('calm', () => courtWindows.begin());
  }

  answered(request, accepted) {
    const { court: row } = request;
    if (accepted) this.yeses += 1;
    else if (courtScales.missingFor(request).length === 0) this.noes += 1; // an empty chest says no by itself
    const isLie = Boolean(request.isLie || row?.promise);
    if (isLie && !accepted) {
      this.caught += 1;
      courtPlate.praise(this.caught);
    }
    const tale = kingdom.game.outcome.tales.read(request, accepted);
    if (tale && !tale.isGoingOn && !tale.isLost && this.storybook.sagaOf.has(request.id)) this.tales += 1;
    if (row) this.expect(request, row.later[accepted ? 'yes' : 'no']);
    if (request.trial) trials.answered(request, accepted);
    if (!this.hasBegun && request.id === specials.lesson(LAST_LESSON)?.id) windowQueue.add('evening', () => courtWindows.begin());
    this.watchMood();
    courtPlate.show();
  }

  // One of the things that can come of an answer, or nothing.
  expect({ id, name, look = {} }, outcomes) {
    const draw = () => {
      let luck = Math.random() * 100;
      return outcomes.find(({ chance }) => {
        luck -= chance;
        return luck < 0;
      });
    };
    const worthOf = (outcome) => Object.values(outcome?.change ?? {}).reduce((sum, amount) => sum + amount, 0);
    const hasLuck = String(id).startsWith('special:captain:') && Math.random() < kingdom.fleet.luck * SAILORS_LUCK; // good sails and a lighthouse
    const found = (hasLuck ? [draw(), draw()].sort((a, b) => worthOf(b) - worthOf(a)) : [draw()])[0];
    if (found) this.later.push({ day: kingdom.day + found.days, change: found.change, news: found.news, id, name, look: look.animal ? {} : look });
  }

  // As soon as nobody is happy any more the town begins to pack.
  watchMood() {
    if (this.isPacking && this.mood >= MOOD.saved) {
      this.isPacking = false;
      this.graceLeft = 0;
      kingdom.game.outcome.ribbon.tell({ text: 'The town unpacks again. Somebody even hangs up curtains.', name: 'They stay!' });
      sound.play('applause', { volume: 0.4, delay: 0.6 });
    } else if (!this.isPacking && this.mood <= 0) {
      this.isPacking = true;
      this.graceLeft = MOOD.days;
      kingdom.game.outcome.ribbon.tell({ text: `The town packs its things. Cheer it up within ${MOOD.days} days!`, name: 'Nobody smiles!' });
      sound.play('grumble', { volume: 0.6, delay: 0.6 });
    }
  }

  // The last visitor has gone. Is the kingdom ready for something larger?
  evening(day) {
    if (this.trial && this.rises.length > 0) this.showRises('evening');
    const { needs } = this;
    const isBusyTomorrow = ['hard-times', 'special-days', 'cases', 'journey'].some((name) => kingdom.part(name)?.keepsRulersAway(day + 1));
    if (needs && !this.trial && !isBusyTomorrow && Object.values(needs).every(({ isDone }) => isDone)) {
      const { gold, work } = COURT_RANKS[this.rank];
      this.trial = trials.choose(this.rank);
      this.trialDay = day + 1;
      kingdom.stockBar.apply({ gold: -gold }).forEach(({ key, difference }) => kingdom.stockBar.move(key, difference));
      this.storybook.news.push(`${gold} gold went into ${work}. ${trials.rulerOf(this.trial).title} comes tomorrow with one question.`);
    }
    if (this.rank === 0 && !this.trial && HOW_FAR_DAYS.includes(day)) this.tellHowFar();
    if (this.rank === CAPITAL && !this.isSeated) this.holdCouncil(day);
    courtPlate.show();
  }

  // On the first evenings: what is still missing until the hamlet is a village.
  tellHowFar() {
    const { people, mood, gold } = this.needs;
    const missing = [
      !people.isDone && `${people.goal - people.now} more people`,
      !mood.isDone && 'happier people',
      !gold.isDone && `${gold.goal - gold.now} more gold`,
    ].filter(Boolean);
    if (missing.length > 0) this.storybook.news.push(`Your commune is not a village yet. It needs ${missing.join(' and ')}.`);
  }

  get storybook() {
    return kingdom.storybook;
  }

  // The Round Table meets when enough hands are ready, and every few days to see how the king gets on.
  holdCouncil(day) {
    this.councilDay ||= day; // the first look is some days after the kingdom became a capital
    const isWon = this.hands >= HANDS_NEEDED;
    if (!isWon && day < this.councilDay + COUNCIL_EVERY) return;
    this.vote = this.rulers.map((ruler) => ({ id: ruler.id, isWon: ruler.isWon }));
    this.councilDay = day;
    this.isSeated = isWon;
    this.showVote('evening');
  }

  // It counts as seen when the king has closed the window, so nobody loses his great evening by a reload.
  showVote(moment) {
    const { vote, isSeated } = this;
    const results = this.rulers.map((ruler) => ({ ...ruler, isWon: Boolean(vote.find(({ id }) => id === ruler.id)?.isWon) }));
    windowQueue.add(moment, () => {
      const shown = roundTable.vote(results, isSeated);
      shown.dialog.addEventListener('close', () => { this.vote = undefined; }, { once: true });
      return shown;
    });
  }

  // After a trial, see trials.js. The kingdom has its new rank at once, and in the evening it is seen.
  rise(law) {
    this.rank += 1;
    this.rises.push({ rank: this.rank, law });
  }

  showRises(moment) {
    const rises = [...this.rises];
    this.trial = '';
    rises.forEach(({ rank, law }) => windowQueue.add(moment, () => {
      this.rises = this.rises.filter((rise) => rise.rank !== rank);
      return roundTable.celebrate(rank, { law, opens: NEW_WITH_RANK[rank] });
    }));
  }

  // ---- the night. Everything that the next morning brings is known when the king falls asleep, so it can be saved.
  night(day) {
    const { size } = this;
    if (this.isPacking) this.graceLeft -= 1;
    if (this.isPacking && this.graceLeft <= 0) {
      this.crownTheHeir();
      return;
    }
    const { taxes, wages, moved } = this.forecast;
    const arriving = arrivalsFor(kingdom.stockBar.amounts()); // they come anyway, see amountsOfMorning() in realm-rules.js
    const change = {
      gold: taxes - wages, bread: Math.round((HARVEST.place + this.lawsOn('bread')) * size + HARVEST.person * this.amountOf('people')), wood: Math.round(this.lawsOn('wood') * size), people: moved - arriving,
      ...this.scaled({ mood: Math.round(this.lawsOn('mood') * MOOD.laws) - this.envy }),
    };
    const due = this.later.filter((event) => event.day <= day + 1).slice(0, TOLD_IN_A_MORNING);
    this.later = this.later.filter((event) => !due.includes(event));
    const news = due.map(({ id, name, look, news: text, change: written }) => ({ id, name, look, text: courtScales.sized(text, { change: written, isExact: true }), change: this.scaled(written) }));
    news.forEach((event) => Object.entries(event.change).forEach(([key, amount]) => { change[key] = (change[key] ?? 0) + amount; }));
    this.report = { day: day + 1, change, taxes, wages, moved, news };
  }

  // What the town will do tonight because of its mood.
  get forecast() {
    const { size, mood } = this;
    const people = this.amountOf('people');
    const share = kingdom.part('founders')?.wages ?? 1;
    return { wages: Math.round(WAGES.place * size * share + WAGES.person * people), taxes: Math.round((TAXES.place * size + TAXES.person * people) * (TAXES.least + (TAXES.mood * mood) / HAPPINESS_RULES.average) * (1 + this.lawsOn('taxes'))), moved: this.newcomersAt(mood) };
  }

  // The day in one sentence, for the window in the evening: { kind, text, goods }.
  verdict(day) {
    const { taxes, wages, moved } = this.forecast;
    const { kind } = EVENING_VERDICTS.find(({ from }) => this.mood >= from) ?? EVENING_VERDICTS.at(-1);
    const lines = EVENING_WORDS_OF[this.envy > 0 ? 'full' : kind];
    const goods = [{ key: 'people', difference: moved }, { key: 'gold', difference: taxes }, { key: 'gold', difference: -wages }].filter(({ difference }) => difference !== 0);
    return { kind, text: lines[day % lines.length], goods };
  }

  // Who leaves is counted in realm-rules.js, and so are some of those who come in any case.
  newcomersAt(mood) {
    const wishes = Math.max(0, mood - MOVING.from) / MOVING.slow;
    const wanted = COURT_RANKS[this.rank].people;
    const beds = wanted === null ? 1 : clamp(2 - this.amountOf('people') / wanted, MOVING.full, 1);
    const wanting = Math.round((this.size + MOVING.share * this.amountOf('people')) * wishes * beds * (1 + this.lawsOn('people')));
    const isUnknown = kingdom.part('founders')?.isAlone(kingdom.day); // in the first days nobody has heard of the place yet, only a few find it
    return Math.max(arrivalsFor({ people: this.amountOf('people'), happiness: mood }), isUnknown ? 0 : wanting);
  }

  // The king goes fishing, and his heir begins one rank lower. The stories, the places and the endings stay.
  crownTheHeir() {
    const amounts = kingdom.stockBar.amounts();
    this.rank = Math.max(0, this.rank - 1);
    this.laws = this.laws.slice(0, this.rank);
    this.kings += 1;
    Object.assign(this, { isPacking: false, graceLeft: 0, trial: '', trialDay: 0, councilDay: 0, rises: [], later: [], fallen: this.rank });
    const least = Math.round(HEIR.least * this.size);
    const wanted = {
      gold: Math.max(least, Math.round(amounts.gold * HEIR.goods)), bread: Math.max(least, Math.round(amounts.bread * HEIR.goods)), wood: Math.max(least, Math.round(amounts.wood * HEIR.goods)),
      people: this.rank === 0 ? Math.max(10, Math.min(amounts.people, 28)) : Math.round(COURT_RANKS[this.rank].people * HEIR.people),
    };
    const change = Object.fromEntries(Object.entries(wanted).map(([key, amount]) => [key, amount - amounts[key]]));
    change.happiness = HAPPINESS_RULES.average - amounts.happiness; // a new king begins with people who are content
    this.report = { day: kingdom.day + 1, change, taxes: 0, wages: 0, moved: 0, news: [] };
    this.showFall('morning');
  }

  showFall(moment) {
    windowQueue.add(moment, () => {
      const rank = this.fallen;
      this.fallen = undefined;
      return rank === undefined ? null : roundTable.fall({ rank });
    });
  }

  // What the morning brings besides the gifts, see pack() and wakeUp() in game.js.
  get nextMorning() {
    return withoutPoints(this.report?.change, { happiness: this.mood });
  }

  // In the first days the picture has only what a new king needs.
  keepCalm() {
    document.querySelector('.stage').classList.toggle('is-young', kingdom.day <= YOUNG_DAYS);
  }

  morning() {
    this.keepCalm();
    this.tellReport();
    courtPlate.show();
  }

  // Everything that somebody has to hear of. The taxes alone are no news.
  tellReport() {
    const { report } = this;
    if (!report || this.toldOn === report.day) return;
    this.toldOn = report.day;
    if (report.news.length > 0) {
      windowQueue.add('morning', () => {
        this.report = null;
        return courtWindows.tellNews(report);
      });
    } else this.report = null;
    if (this.isPacking) kingdom.places.announce(this.graceLeft === 1 ? 'The town leaves tonight. Make them smile!' : `The town leaves in ${this.graceLeft} days. Make them smile!`);
  }

  // A ruler who is announced still comes, and the news of earlier answers are as far away as before.
  moved(difference) {
    this.toldOn += difference;
    if (this.trial) this.trialDay += difference;
    if (this.councilDay > 0) this.councilDay = Math.max(1, this.councilDay + difference);
    this.later = this.later.map((event) => ({ ...event, day: Math.max(1, event.day + difference) }));
  }

  update(delta) {
    courtPlate.update(delta);
    sound.playForRank(this.rank, { isWorried: this.isTroubled() });
  }

  // Debts and unrest can be heard. It has to get really better before the band plays its cheerful tunes again.
  isTroubled() {
    const amounts = kingdom.stockBar.amounts();
    this.wasTroubled = amounts.gold < (this.wasTroubled ? ENOUGH_TO_BE_CHEERFUL : 0) || moodOf(amounts) === 'unrest';
    return this.wasTroubled;
  }

  // ---- in the queue: on the day of a trial a ruler is the last visitor
  extraPlaces(day) {
    return day === this.trialDay && this.trial ? 1 : 0;
  }

  callerAt(day, place, count) {
    return this.extraPlaces(day) > 0 && place === count - 1 ? trials.requestOf(this.trial) : null;
  }

  pack() {
    const { rank, laws, yeses, noes, caught, tales, kings, later, favour, trialDay, trial, rises, councilDay, isSeated, isPacking, graceLeft, hasBegun, report, fallen, vote } = this;
    return { rank, laws, yeses, noes, caught, tales, kings, later, favour, trialDay, trial, rises, councilDay, isSeated, isPacking, graceLeft, hasBegun, ...(report && { report }), ...(fallen !== undefined && { fallen }), ...(vote && { vote }) };
  }

  unpack(saved) {
    Object.assign(this, { report: null, fallen: undefined, vote: undefined, ...saved });
    if (this.report) this.report.change = Object.fromEntries(Object.entries(this.report.change).map(([key, amount]) => [key, Math.round(amount)]));
    if (this.trial && !trials.has(this.trial)) Object.assign(this, { trial: '', trialDay: 0 });
  }
}

const court = kingdom.add('court', new Court());
