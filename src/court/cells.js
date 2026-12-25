// The three cells under the stairs. From the eighth day on, every five or six days, the guard brings somebody whom he has caught:
// first those who have really cheated this king, then people of its own. The king locks them up or lets them run. Whoever sits there
// has something to say, and once a day the king may listen to one of them (the door and the window are in court/cells-view.js).
//
// Each prisoner has one law, and nobody explains it:
//   Lame Jory           lies only to a king who has believed in his leg
//   Doctor Balm         whoever pours the green bottle away makes an honest man of him
//   Silas Sprout        everything that he shows is painted. With real paint he does something real
//   Konrad Quick        with two warm feet he keeps his word
//   Fingers Flynn       digs when he has a picture and a spoon, but only as long as he is bored
//   Lucian Fairweather  every nice word is a lie. After three times no he stops smiling, and that once he tells the truth
//   Amos Tuck           does not want to go home
//   Dot Crumb           took one cake, for her mother
//   Hal Penny           is two brothers
//   Sir Percival Stark, Bertil Moss and Maud Hopkins have done nothing, and one can see or hear it when the guard brings them
//   the Magpie          always says what she does next, and leaves by herself
//   Rosalind Glove      sells nothing, also from in here
// The cat lies down beside whoever tells the truth, and turns her back on the others.
//
// The visits are called "who-visit", and all their words are in court/words/cells.js.
const CELL_PEOPLE = {}; // a short name -> { name, story, law, ... }, see "the fourteen" below
{
  const FIRST_DAY = 8;
  const PLACES = 3;
  const REST = [5, 6]; // days until the guard brings the next one, in turn
  const PATIENCE = 3; // days that somebody may stand in the queue
  const LONGEST = 11; // days in a cell, unless he has a time of his own
  const INNOCENT = { every: 4, first: 1 }; // the second one, the sixth...
  const WHISPER = { after: 3, out: 6 }; // evenings side by side until they are heard, and until they go through the wall
  const TIP_LASTS = 4; // days
  const FULL = 'full';
  const WHISPERS = 'whisper';
  const MEAL = { bread: -1 }; // for each of them, every evening

  const yes = (self, visit) => self.said[visit] === true;
  const no = (self, visit) => self.said[visit] === false;
  const isPainter = (self) => yes(self, 'paint') && !yes(self, 'mouse');
  const regular = (who) => kingdom.part('regulars').people[who];
  const villains = () => kingdom.part('villains');

  // ================================================================ the fourteen
  // known()    he has cheated this king before, so he comes first. "waits" says that nobody else may come for him until then
  // story      the visits in their order; a condition says whether this one is asked at all
  // own        what he has made of his cell by himself
  // things     what stands in the cell after a yes
  // lies       the visits in which he does not tell the truth; the cat knows it
  // law        what an answer leads to: { end, back, tip, stays, half }
  //              end    he goes, and this is told: a name in CELLS_WORDS.ends, or 'left' when the row has told it already
  //              back   [visit, days]: he comes to the hall
  //              tip    'true' or 'false': the next liar wears a small mark, or somebody honest does
  const OUT = { end: 'left' };
  Object.assign(CELL_PEOPLE, {
    jory: {
      name: 'Poor Lame Jory', voice: 'robin', tone: 1.6, his: 'him', own: 'crutch', isKnown: () => Boolean(regular('jory')?.seen.length), isRegular: true, isBad: true,
      lies: ['soup', 'tale'],
      story: [['soup'], ['pipe'], ['tip', (self) => no(self, 'soup')], ['tale', (self) => yes(self, 'soup')], ['work']],
      law: { tip: { yes: { ...OUT, tip: 'true' } }, tale: { yes: { ...OUT, tip: 'false' } }, work: { yes: { ...OUT, back: ['back', 6] } } },
    },
    balm: {
      name: 'Doctor Prosper Balm', voice: 'ambrose', tone: 1.4, his: 'him', own: 'shelf', isKnown: () => Boolean(regular('balm')?.seen.length), isRegular: true,
      story: [['green'], ['cold'], ['gold', (self) => no(self, 'green')], ['truth']], things: { green: 'green', gold: 'golden' },
      law: { truth: { yes: (self) => (no(self, 'green') ? { end: 'balm-honest', back: ['back', 6] } : { end: 'balm-again' }) } },
    },
    sprout: {
      name: 'Silas Sprout', voice: 'gus', tone: 1, his: 'him', own: 'frogs', isKnown: () => kingdom.part('pocket').isSold, isBad: true,
      lies: (self) => (isPainter(self) ? ['mouse'] : ['mouse', 'free']),
      story: [['paint'], ['mouse'], ['door'], ['free']], things: { paint: 'window', door: 'door' },
      law: { free: { yes: (self) => (isPainter(self) ? { end: 'sprout-gate', back: ['back', 6] } : { end: 'sprout-gold' }) } },
    },
    expert: {
      name: 'Konrad Quick', voice: 'stranger', tone: 1.4, his: 'him', own: 'fish', isKnown: (cells) => cells.met.includes('expert'), isBad: true,
      lies: (self) => (yes(self, 'sock') ? [] : ['dice', 'watch']),
      story: [['sock'], ['lock'], ['dice'], ['watch']], things: { sock: 'socks' },
      law: {
        dice: { yes: (self) => (yes(self, 'sock') ? { news: 'expert-lost' } : { end: 'expert-won' }) },
        watch: { yes: (self) => (yes(self, 'sock') ? { end: 'expert-watch', back: ['back', 5] } : { end: 'expert-robs' }) },
      },
    },
    glove: {
      name: 'Rosalind Glove', voice: 'lilac', tone: 0.6, his: 'her', own: 'curtains', isKnown: () => (regular('glove')?.yeses ?? 0) > 0 && !regular('glove').seen.includes('barrel'), isRegular: true, comesHome: true, isBad: true,
      lies: ['lock', 'mouse', 'honest'],
      story: [['lock'], ['tea'], ['mouse'], ['honest']], things: { tea: 'cup' }, law: { honest: { yes: { end: 'glove-friday' } } },
    },
    magpie: {
      name: 'The Magpie', voice: 'poppy', tone: 1, his: 'her', own: 'nest', isKnown: () => Boolean(regular('magpie')?.seen.length) && !villains().ends.magpie, isRegular: true, comesHome: true,
      story: [['button'], ['tip'], ['keys'], ['thursday']], law: { tip: { yes: { tip: 'true' } }, thursday: { yes: OUT, no: OUT } },
    },
    flynn: {
      name: 'Fingers Flynn', voice: 'robin', tone: 2, his: 'him', own: 'sand', isBad: true,
      lies: ['picture', 'spoon'],
      story: [['picture'], ['spoon'], ['hand'], ['way']], things: { picture: 'picture', hand: 'potatoes' },
      law: { hand: { no: (self) => (yes(self, 'picture') && yes(self, 'spoon') ? { end: 'flynn-dug' } : {}) }, way: { yes: { end: 'flynn-honest', back: ['back', 6] } } },
    },
    lucian: {
      name: 'Lucian Fairweather', voice: 'sly', tone: 1, his: 'him', own: 'mirror', from: 12, isBad: true,
      lies: ['neighbour', 'letter', 'guard', 'new'],
      story: [['neighbour', (self, cells) => cells.nextTo(self).length > 0], ['letter'], ['guard'], ['mask', (self) => !Object.values(self.said).includes(true)], ['new']],
      law: { letter: { yes: OUT }, guard: { yes: { end: 'lucian-keys' } }, new: { yes: { end: 'lucian-robs' }, no: { end: 'lucian-gone' } } },
    },
    amos: {
      name: 'Amos Tuck', voice: 'woody', tone: -2, his: 'him', own: 'slippers',
      story: [['soup'], ['chess'], ['daughter'], ['home']], things: { chess: 'chess' },
      law: { home: { yes: { end: 'amos-goes', back: ['back', 4] }, no: { stays: true } } },
    },
    dot: {
      name: 'Dot Crumb', voice: 'mira', tone: 3, his: 'her', own: 'scribbles', longest: 8,
      story: [['lamp'], ['plate'], ['drawing'], ['mother']], things: { lamp: 'lamp' }, law: { mother: { yes: { end: 'dot-home', back: ['back', 5] } } },
    },
    twins: {
      name: 'Hal Penny', voice: 'dwarf', tone: 1, his: 'him', own: 'chalkLine',
      lies: ['bowl', 'bed', 'quarrel'],
      story: [['bowl'], ['bed'], ['quarrel'], ['one', (self) => yes(self, 'quarrel')]], things: { bowl: 'bowls', bed: 'bed' },
      law: { quarrel: { yes: { half: true } }, one: { yes: { end: 'twins-two', back: ['back', 5] } } },
    },
    percival: {
      name: 'Sir Percival Stark', voice: 'bear', tone: -1, his: 'him', own: 'books', isInnocent: true,
      story: [['straw'], ['ask'], ['letter'], ['sorry']], things: { letter: 'paper' }, law: { sorry: { yes: { end: 'percival-free' } } },
    },
    bertil: {
      name: 'Bertil Moss', voice: 'woody', tone: 1, his: 'him', own: 'toadstools', isInnocent: true,
      story: [['hat'], ['mushroom'], ['soup'], ['look']], things: { mushroom: 'mushroom' }, law: { look: { yes: { end: 'bertil-free', back: ['back', 6] } } },
    },
    maud: {
      name: 'Maud Hopkins', voice: 'bear', tone: 2, his: 'her', own: 'washing', isInnocent: true,
      story: [['song'], ['window'], ['cat'], ['wash']], things: { song: 'notes' }, law: { wash: { yes: { end: 'maud-free', back: ['back', 5] } } },
    },
  });
  // Whoever comes to the hall: in the clothes of the prisoner, or somebody else.
  const VISITORS = {
    lunch: { name: 'Elsbeth Stark', voice: 'mira', tone: 1 },
    true: { name: 'Gideon Reed', voice: 'sly', tone: 0, isLie: true },
  };
  const IN_THE_HALL = ['caught', 'back', ...Object.keys(VISITORS)];
  const GUARD = { name: 'Your guard', voice: 'bear', tone: 0, mark: 'armour' };

  const idOf = (name) => specialId('cells', name);
  const placesApart = (one, other) => Math.abs(one.place - other.place);

  class Cells {
    constructor() {
      this.example = {
        prisoners: [{ who: '', place: wholeFrom(0, PLACES - 1), since: wholeFrom(0), heardOn: wholeFrom(0), said: listed(false), stays: false, isHalf: false }],
        brought: [''], met: [''], called: '', calledOn: wholeFrom(0), guest: '', nextOn: wholeFrom(0), listenedOn: wholeFrom(0),
        ended: listed({ day: wholeFrom(0), end: '' }), coming: [{ visit: '', day: wholeFrom(0) }], traces: listed(''),
        tip: maybe({ isTrue: false, until: wholeFrom(0), key: '' }), together: wholeFrom(0), hasWhispered: false,
      };
      this.prisoners = []; // whoever sits there: since is his first day, heardOn the last day when the king has listened to him
      this.brought = []; // everybody whom the guard has caught, in this order
      this.met = []; // who has cheated the king before, when nobody else remembers it
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.guest = ''; // whom the guard holds while all cells are full
      this.nextOn = FIRST_DAY; // from this day on he brings the next one
      this.listenedOn = 0;
      this.ended = {}; // who -> when and how it ended
      this.coming = []; // the visits to the hall that still wait
      this.traces = {}; // number of a cell -> what the last one has left on its wall
      this.tip = undefined; // a small mark on the next liar: the key is empty until he is there
      this.together = 0; // evenings that two bad ones have sat side by side
      this.hasWhispered = false;
    }

    // ---- what the others may ask
    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    // The door is there as soon as somebody has sat behind it.
    get hasDoor() {
      return this.isHere && (this.prisoners.length > 0 || Object.values(this.ended).some(({ end }) => end !== 'run'));
    }

    // Every few days the girl from the basket sits before the door, see court/child-looks.js.
    get hasListener() {
      return this.isHere && this.prisoners.length > 0 && kingdom.day % 3 === 0;
    }

    // One of the old regulars cannot sit in a cell and stand in the hall. Two of them go on with their own stories afterwards.
    isAway(who) {
      const person = CELL_PEOPLE[who];
      if (!person?.isRegular) return false;
      const isGone = who in this.ended && this.ended[who].end !== 'run' && !person.comesHome;
      return isGone || Boolean(this.prisonerCalled(who)) || this.called === `${who}-caught` || (this.called === FULL && this.guest === who);
    }

    prisonerCalled(who) {
      return this.prisoners.find((self) => self.who === who);
    }

    prisonerAt(place) {
      return this.prisoners.find((self) => self.place === place);
    }

    nextTo(self) {
      return this.prisoners.filter((other) => placesApart(self, other) === 1);
    }

    isOwn({ id }) {
      return String(id).startsWith(idOf(''));
    }

    // ---- the visits in the hall
    isOrdinary(day) {
      const isTrial = court.trial !== '' && court.trialDay === day;
      const isFeast = kingdom.part('seasons')?.isFeastOn(day) || (kingdom.part('feast-days')?.placeOn(day) ?? -1) >= 0;
      return !isTrial && !isFeast && !isSpecialDay(day);
    }

    next(present, day) {
      if (!this.isHere || !this.isOrdinary(day)) return null;
      if (this.called && day < this.calledOn + PATIENCE) return null;
      Object.assign(this, { called: '', guest: '' });
      const visit = this.visitOn(day, present);
      if (!visit) return null;
      Object.assign(this, { called: visit, calledOn: day });
      return this.requestOf(visit);
    }

    visitOn(day, present) {
      const due = this.coming.find((event) => event.day <= day && this.canCome(event.visit, present));
      if (due) return due.visit;
      if (day < this.nextOn) return null;
      const who = this.choose(day, present);
      if (!who || this.prisoners.length < PLACES) return who && `${who}-caught`;
      if (!this.oldest) return null;
      this.guest = who;
      return FULL;
    }

    // Elsbeth comes as long as her father sits there. Old Amos wants a bed.
    canCome(visit, present) {
      const [who, name] = visit.split('-');
      if (present.includes(this.personOf(who, name).name)) return false;
      if (name === 'lunch') return Boolean(this.prisonerCalled(who));
      return !(who === 'amos' && this.prisoners.length === PLACES);
    }

    personOf(who, visit) {
      return VISITORS[visit] ?? CELL_PEOPLE[who];
    }

    // Those who have really cheated him come first, then the others by chance. Every fourth one has done nothing.
    choose(day, present) {
      const isFree = (who) => !this.brought.includes(who) && !present.includes(CELL_PEOPLE[who].name) && day >= (CELL_PEOPLE[who].from ?? 0);
      const free = Object.keys(CELL_PEOPLE).filter(isFree);
      const innocent = free.filter((who) => CELL_PEOPLE[who].isInnocent);
      const known = free.filter((who) => CELL_PEOPLE[who].isKnown?.(this));
      const others = free.filter((who) => !CELL_PEOPLE[who].isInnocent && !CELL_PEOPLE[who].isKnown);
      const isInnocentsTurn = this.brought.length % INNOCENT.every === INNOCENT.first;
      const order = isInnocentsTurn ? [innocent, known, others] : [known, others, innocent];
      const group = order.find(({ length }) => length > 0);
      return group ? group[Math.floor(Math.random() * group.length)] : null;
    }

    // The one who has sat there longest makes room. Whoever lives there stays.
    get oldest() {
      return this.prisoners.filter(({ stays }) => !stays).sort((a, b) => a.since - b.since)[0];
    }

    // ---- what they say. The words come from the rows, and the two buttons from CELLS_WORDS
    requestOf(name) {
      if (name === FULL) return this.fullRequest();
      if (name === WHISPERS) return this.whisperRequest();
      const [who, visit] = name.split('-');
      if (!Object.hasOwn(CELL_PEOPLE, who) || !courtScales.rows.has(idOf(name))) return null;
      const [accept, refuse] = CELLS_WORDS.buttons[name] ?? (visit === 'caught' ? CELLS_WORDS.locks[CELL_PEOPLE[who].his] : CELLS_WORDS.open);
      const person = visit === 'caught' ? GUARD : this.personOf(who, visit);
      return { ...this.saidBy(person), id: idOf(name), look: CellLooks.lookOf(who, visit), answers: { yes: accept, no: refuse } };
    }

    saidBy({ name, voice, tone, mark, isLie }) {
      return { name, voice, tone, ...(mark && { mark }), ...(isLie && { isLie }) };
    }

    // The two names are only known when all cells are full.
    fullRequest() {
      const { words, thanks, sorry, yes: accept, no: refuse } = CELLS_WORDS.full;
      const nameOf = (who, instead) => CELL_PEOPLE[who]?.name ?? instead;
      const said = words.replace('{old}', nameOf(this.oldest?.who, 'the old one')).replace('{new}', nameOf(this.guest, 'the new one'));
      return { ...this.saidBy(GUARD), id: idOf(FULL), look: CellLooks.lookOf(this.guest || 'flynn', 'caught'), words: said, thanks, sorry, answers: { yes: accept, no: refuse } };
    }

    whisperRequest() {
      const [{ who }] = this.friends ?? [{ who: 'flynn' }];
      const [accept, refuse] = CELLS_WORDS.buttons[WHISPERS];
      return { ...this.saidBy(CELL_PEOPLE[who]), id: idOf(WHISPERS), look: CellLooks.lookOf(who, 'cell'), answers: { yes: accept, no: refuse } };
    }

    // ---- in the cells
    // What he would like to say today, or null: one thing a day from each, and the first one on the day after his arrival.
    waitingFrom(self) {
      if (!self || kingdom.day <= Math.max(self.since, self.heardOn)) return null;
      if (this.friends?.[0] === self && this.together >= WHISPER.after && !this.hasWhispered) return WHISPERS;
      const { story } = CELL_PEOPLE[self.who];
      const next = story.find(([visit, isAsked]) => !(visit in self.said) && (isAsked?.(self, this) ?? true));
      return next ? `${self.who}-${next[0]}` : null;
    }

    // Whether the cat lies down beside him.
    isHonest(self) {
      const { lies = [] } = CELL_PEOPLE[self.who];
      const visit = this.waitingFrom(self)?.split('-')[1];
      return !(typeof lies === 'function' ? lies(self) : lies).includes(visit);
    }

    get canListen() {
      return this.isHere && this.listenedOn !== kingdom.day;
    }

    get isWaiting() {
      return this.canListen && this.prisoners.some((self) => this.waitingFrom(self));
    }

    // The same bookkeeping as for an answer in the hall. "spot" is where the goods fly from.
    answer(self, accepted, spot) {
      const visit = this.waitingFrom(self);
      const request = courtScales.weigh(this.requestOf(visit));
      const differences = kingdom.give(courtScales.scaledFor(request, accepted ? request.change : request.changeIfRefused), spot);
      Object.assign(self, { heardOn: kingdom.day });
      this.listenedOn = kingdom.day;
      kingdom.audience.record(request, kingdom.day, accepted, kingdom.game.decisions);
      court.answered(request, accepted);
      ['night-events', 'sold-things', 'fates'].forEach((name) => kingdom.part(name)?.answered(request, accepted));
      if (visit === WHISPERS) this.answerFriends(accepted);
      else this.settle(self, visit.split('-')[1], accepted);
      this.save();
      return { request, differences };
    }

    settle(self, visit, accepted) {
      const { law, things = {}, name } = CELL_PEOPLE[self.who];
      self.said[visit] = accepted;
      if (accepted && things[visit]) this.traces[self.place] = things[visit];
      const written = law[visit]?.[accepted ? 'yes' : 'no'];
      const { end, news, back, tip, stays, half } = (typeof written === 'function' ? written(self) : written) ?? {};
      if (tip) this.tip = { isTrue: tip === 'true', until: kingdom.day + TIP_LASTS, key: '' };
      if (stays) self.stays = true;
      if (half) self.isHalf = true;
      if (news) this.tell(news, name, self.who);
      if (back) this.coming.push({ visit: `${self.who}-${back[0]}`, day: kingdom.day + back[1] });
      if (end) this.letGo(self, end);
    }

    // ---- who comes and who goes
    lockUp(who) {
      const place = [1, 0, 2].find((number) => !this.prisonerAt(number));
      if (place === undefined) return;
      delete this.traces[place];
      this.prisoners.push({ who, place, since: kingdom.day, heardOn: 0, said: {}, stays: false, isHalf: false });
      if (who === 'percival') this.coming.push({ visit: 'percival-lunch', day: kingdom.day + 3 });
      this.together = 0;
    }

    letGo(self, end) {
      this.prisoners = this.prisoners.filter((other) => other !== self);
      this.ended[self.who] = { day: kingdom.day, end };
      this.coming = this.coming.filter(({ visit }) => visit !== 'percival-lunch' || self.who !== 'percival');
      if (self.who === 'percival') this.coming.push({ visit: 'percival-true', day: kingdom.day + 4 });
      if (this.friends === null) this.together = 0;
      this.tell(end, CELL_PEOPLE[self.who].name, self.who);
    }

    // It stands in the news of a morning, with his face.
    tell(end, name, who, names = {}) {
      const written = CELLS_WORDS.ends[end];
      if (!written) return;
      const [days, change, text] = written;
      const news = Object.entries(names).reduce((line, [key, other]) => line.replace(`{${key}}`, other), text);
      court.later.push({ day: kingdom.day + days, change: readChange(change), news, id: idOf(`${who}-caught`), name, look: CellLooks.lookOf(who, 'cell') });
    }

    // Two bad ones side by side, the left one first, or null.
    get friends() {
      const bad = this.prisoners.filter(({ who }) => CELL_PEOPLE[who].isBad).sort((a, b) => a.place - b.place);
      const at = bad.findIndex((self, i) => bad[i + 1] && placesApart(self, bad[i + 1]) === 1);
      return at < 0 ? null : [bad[at], bad[at + 1]];
    }

    // Side by side they go on. Otherwise one of them moves to the other end, and whoever sat there comes into the middle.
    answerFriends(mayStay) {
      this.hasWhispered = true;
      if (mayStay || !this.friends) return;
      const [left, right] = this.friends;
      const [mover, end] = left.place === 0 ? [right, 2] : [left, 0];
      const other = this.prisonerAt(end);
      if (other) other.place = mover.place;
      mover.place = end;
      this.together = 0;
    }

    // ---- the answers in the hall
    answered(request, accepted) {
      if (request.id === 'special:mender:thief-expert' && !this.met.includes('expert')) this.met.push('expert');
      if (this.tip?.key && this.tip.key === this.keyOf(request)) this.tip = undefined;
      if (!this.isOwn(request)) return;
      const name = String(request.id).slice(idOf('').length);
      const { guest } = this;
      Object.assign(this, { called: '', guest: '' });
      if (name === FULL) {
        if (CELL_PEOPLE[guest]) this.settleFull(guest, accepted);
        return;
      }
      const [who, visit] = name.split('-');
      if (!IN_THE_HALL.includes(visit)) return;
      if (visit === 'caught') this.settleCaught(who, accepted);
      else this.settleBack(who, visit, accepted);
    }

    settleCaught(who, accepted) {
      this.nextOn = kingdom.day + REST[this.brought.length % REST.length];
      if (!this.brought.includes(who)) this.brought.push(who);
      if (accepted) this.lockUp(who);
      else this.ended[who] = { day: kingdom.day, end: 'run' };
    }

    settleFull(who, accepted) {
      if (accepted && this.oldest) this.letGo(this.oldest, 'left');
      this.settleCaught(who, accepted);
    }

    settleBack(who, visit, accepted) {
      this.coming = this.coming.filter((event) => event.visit !== `${who}-${visit}`);
      const self = this.prisonerCalled(who);
      if (visit === 'lunch' && accepted && self) this.letGo(self, 'percival-free');
      if (who === 'amos' && accepted && this.prisoners.length < PLACES) {
        this.lockUp(who);
        this.prisonerCalled(who).stays = true;
      }
    }

    // ---- the mark of a tip. It is on the first one in the hall for whom it is meant, and only the king sees it
    keyOf({ id, name }) {
      return `${id}|${name}`;
    }

    isMarked(request) {
      const { tip } = this;
      if (!tip || !this.isHere) return false;
      if (!tip.key && !this.isOwn(request) && !request.isForced && !request.trial && isLiar(request) === tip.isTrue) tip.key = this.keyOf(request);
      return tip.key === this.keyOf(request);
    }

    // ---- the evening: they eat, they whisper, and nobody stays for ever
    evening(day) {
      if (!this.isHere || this.prisoners.length === 0) return;
      const eaters = this.prisoners.length;
      kingdom.give(court.scaled({ bread: MEAL.bread * eaters }), CellLooks.door);
      kingdom.storybook.news.push(eaters === 1 ? CELLS_WORDS.meal.one : CELLS_WORDS.meal.more);
      const { friends } = this;
      this.together = friends ? this.together + 1 : 0;
      if (!friends) this.hasWhispered = false;
      if (friends && this.together >= WHISPER.out) {
        const [one, other] = friends.map(({ who }) => CELL_PEOPLE[who].name);
        this.tell('together', one, friends[0].who, { one, other });
        friends.forEach((self) => this.letGo(self, 'left'));
      }
      this.prisoners.filter((self) => !self.stays && day - self.since >= (CELL_PEOPLE[self.who].longest ?? LONGEST)).forEach((self) => this.stayedTooLong(self));
      if (this.tip && day >= this.tip.until) this.tip = undefined;
    }

    // Amos does not go. He lives there from now on.
    stayedTooLong(self) {
      if (self.who === 'amos') self.stays = true;
      else this.letGo(self, `${self.who}-long`);
    }

    save() {
      kingdom.places.rooms.harbour?.saveSoon?.();
    }

    moved(difference) {
      const later = (day) => Math.max(0, day + difference);
      ['calledOn', 'nextOn', 'listenedOn'].forEach((key) => { this[key] = later(this[key]); });
      this.prisoners.forEach((self) => Object.assign(self, { since: later(self.since), heardOn: later(self.heardOn) }));
      [...this.coming, ...Object.values(this.ended)].forEach((event) => { event.day = later(event.day); });
      if (this.tip) this.tip.until = later(this.tip.until);
    }

    pack() {
      const { tip, ...saved } = Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
      return { ...saved, ...(tip && { tip }) };
    }

    // Somebody who is not in this file any more is let go quietly.
    unpack(saved) {
      const isKnown = (who) => Object.hasOwn(CELL_PEOPLE, who);
      const isVisit = (visit) => isKnown(visit.split('-')[0]) && courtScales.rows.has(idOf(visit));
      const places = new Set();
      const prisoners = saved.prisoners.filter(({ who, place }) => isKnown(who) && !places.has(place) && places.add(place)).map((self) => ({ ...self, said: { ...self.said } }));
      Object.assign(this, { tip: undefined, ...saved, prisoners, ended: { ...saved.ended }, traces: { ...saved.traces }, brought: saved.brought.filter(isKnown), coming: saved.coming.filter(({ visit }) => isVisit(visit)) });
      if (this.called !== FULL && !isVisit(this.called)) this.called = '';
      if (!isKnown(this.guest)) this.guest = '';
    }
  }

  const isLiar = (request) => Boolean(request.isLie || request.court?.promise);
  const cells = kingdom.add('cells', new Cells());
  // He takes the place of a regular, because the others belong to the long stories, and those cannot wait.
  SPECIALS.cells = { from: FIRST_DAY, every: 1, regularPlace: true, next: (present, day) => cells.next(present, day), requestOf: (name) => cells.requestOf(name) };

  // Jory carries pots in the kitchen, and on a bad evening he is there.
  CELLS_WORDS.helps.forEach(([night, visit, text]) => kingdom.part('night-events').addHelper(night, { yes: true, key: `cells:${visit}`, text }));
}
