// "The Club of No and the Society of Yes": those whom the king has refused find each other at the inn, and so do those who got a yes.
// Every person in it is somebody whom this king has really answered, with the same face and the same name.
//   people    everybody who comes again, and what the king said to them the last time: that is the side on which they are
//   first     after nine noes or nine yeses, from the sixth day on, the side with more of them is founded. The other one follows a week later
//   ORDER     what comes, one after the other. For "own" one of its own visits is chosen by chance, so every kingdom hears others
//   the end   follows from two answers: may two of them marry, and does a wall go through the inn
//                         marry      do not marry
//             a wall      school     march: the side that the king has treated worse leaves the town
//             no wall     wedding    perhaps
// Every two or three days one guest gives his place to it, so no other long story has to wait, see placesIn(). All words are in court/words/clubs.js, all that is seen in court/clubs-view.js.
{
  const FIRST_DAY = 6;
  const ANSWERS = 9; // of one kind, until somebody founds something
  const WEEK = 7; // days between the first club and the second one
  const GAP = { from: 2, to: 3 }; // days between two visits
  const PATIENCE = 3; // days that somebody may stand in the queue
  const KEPT = 80; // people. The oldest ones are forgotten
  const RECENT = 9; // whoever speaks is one of the last so many of a side
  const EVENINGS = 5; // every fifth evening one hears of them
  const THANKS = { gold: 3 }; // more from somebody who has been to the school
  const BOTH_FACT = 'clubs-both';
  const OTHER_SIDE = { no: 'yes', yes: 'no' };
  const FOUNDERS = { no: 'nay', yes: 'clara' };
  const OWN = {
    no: ['bell', 'badge', 'training', 'honorary', 'lessons', 'liar', 'book'],
    yes: ['holiday', 'cake', 'morning', 'horse', 'lend', 'garden', 'bridge'],
  };
  const ORDER = ['found first', 'own first', 'own first', 'found second', 'own second', 'own second', ['evening', 'chess'], 'switch', 'bride', 'wall', 'end'];
  const anyOf = (list) => list[Math.floor(Math.random() * list.length)];

  // who: a president, or a member with the answers behind it. likes: how it pleases [the Club, the Society], after a yes and after a no
  const PEOPLE = {
    nay: { name: 'Wendell Nay', voice: 'quill', tone: -1, look: ClubLooks.nay },
    clara: { name: 'Dame Clara Verily', voice: 'henny', tone: 2, rank: 'noble', look: ClubLooks.clara },
  };
  const club = (yes, no, more) => ({ who: 'nay', likes: { yes: [yes, 0], no: [no, 0] }, ...more });
  const society = (yes, no, more) => ({ who: 'clara', likes: { yes: [0, yes], no: [0, no] }, ...more });
  const both = (who, partner, yes = [0, 0], no = [0, 0]) => ({ who, partner, likes: { yes, no } });
  const VISITS = {
    nay: club(1, 1, { partner: 'member', mark: 'paper' }), 'nay-alone': club(1, 1, { mark: 'paper' }), bell: club(1, 0, { mark: 'bell' }), badge: club(1, 0), training: club(-1, 1, { partner: 'member' }),
    honorary: club(1, 1), lessons: club(1, -1), liar: club(1, -1), book: club(1, 0, { mark: 'paper' }),
    clara: society(1, 0, { partner: 'member', mark: 'giggle' }), 'clara-alone': society(1, 0, { mark: 'giggle' }), holiday: society(1, 0, { mark: 'giggle' }), cake: society(1, 0, { mark: 'plates' }),
    morning: society(1, -1), horse: society(1, 0), lend: society(1, -1), garden: society(1, -1), bridge: society(1, -1),
    evening: both('nay', 'clara', [1, -1], [-1, 1]), chess: both('nay', 'clara', [1, -1], [-1, 1]), switch: both('member', undefined, [-1, 1], [1, -1]), bride: both('member', 'other'), wall: both('nay', 'clara'),
    'end-perhaps': both('nay', 'clara'), 'end-wedding': both('member', 'other'), 'end-school': both('nay'), 'end-nay': both('nay', 'clara'), 'end-clara': both('clara', 'nay'),
  };
  const isVisit = (visit) => Object.hasOwn(VISITS, visit);
  const isEnd = (visit) => visit.startsWith('end-');
  const sideOfVisit = (visit) => (VISITS[visit].who === 'clara' ? 'yes' : 'no');
  const answerOf = (yes) => (yes ? 'yes' : 'no');

  class Clubs {
    constructor() {
      this.example = {
        counts: { yes: wholeFrom(0), no: wholeFrom(0) }, people: listed({ side: '', rowId: '' }), first: '', firstOn: wholeFrom(0),
        answers: [{ visit: '', yes: false, member: '', other: '' }], next: '', dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), member: '', other: '', end: '', loser: '',
      };
      this.counts = { yes: 0, no: 0 };
      this.people = {}; // who -> { side, rowId: the visit that he remembers }, the last one at the end
      this.first = ''; // the side that was founded first
      this.firstOn = 0; // on which day
      this.answers = []; // { visit, yes, member, other }: with the visits of the two whom it was about
      this.next = '';
      this.dueOn = 0; // 0: nothing is founded yet
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.member = ''; // the two for the visit that is called: "ben-the-carpenter#0", or empty for one of the spare people
      this.other = '';
      this.end = '';
      this.loser = ''; // the side that has left the town
      this.scene = new ClubLooks.Scene(this);
    }

    // An old kingdom remembers its visits already.
    start() {
      if (Object.keys(this.people).length > 0) return;
      const { visits = [] } = kingdom.part('so-far') ?? {};
      visits.forEach((visit) => {
        const [, sign, rowId] = /^\d+([yn]) (.+)$/.exec(visit) ?? [];
        if (sign) this.remember(rowId, sign === 'y');
      });
    }

    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    answerTo(visit) {
      return this.answers.find((answer) => answer.visit === visit)?.yes;
    }

    isOwn({ id }) {
      return String(id).startsWith('special:clubs:');
    }

    // ---- who belongs to them
    remember(rowId, yes) {
      const who = kingdom.part('so-far').whoOf(rowId);
      if (!who) return;
      delete this.people[who];
      this.people[who] = { side: answerOf(yes), rowId };
      Object.keys(this.people).slice(0, -KEPT).forEach((oldest) => { delete this.people[oldest]; });
    }

    isFounded(side) {
      return this.answerTo(FOUNDERS[side]) !== undefined || this.answerTo(`${FOUNDERS[side]}-alone`) !== undefined;
    }

    // 'no', 'yes', 'perhaps' when they are one club, or null: whoever has never been here has none.
    badgeOf({ rowId }) {
      if (!this.isHere || this.answers.length === 0) return null;
      const { side } = this.people[kingdom.part('so-far').whoOf(rowId)] ?? {};
      if (!side || !this.isFounded(side) || this.loser === side) return null;
      return this.end === 'perhaps' ? 'perhaps' : side;
    }

    get hasBell() {
      return this.isHere && this.answerTo('bell') === true;
    }

    // Name, voice and look of somebody who was here, or the spare one of this side.
    personOf(rowId, side) {
      const request = rowId ? kingdom.part('so-far').requestOf(rowId) : null;
      if (!request?.look) return ClubLooks.SPARES[side];
      const { name, voice, tone, rank, look } = request;
      return { name, voice, ...(tone !== undefined && { tone }), ...(rank && { rank }), look };
    }

    // Only somebody who can say a sentence at the altar: no animals, no children and nobody who comes as a group.
    choose(side, present) {
      const isGrown = ({ name, look }) => look && typeof look !== 'function' && !look.animal && !look.members && look.build !== 'child' && !present.includes(name);
      const recent = Object.values(this.people).filter((person) => person.side === side).slice(-RECENT * 2);
      const fitting = recent.filter(({ rowId }) => {
        const request = kingdom.part('so-far').requestOf(rowId);
        return Boolean(request?.words) && !request.partner && isGrown(request);
      });
      return anyOf(fitting.slice(-RECENT))?.rowId ?? '';
    }

    // ---- who comes
    get second() {
      return OTHER_SIDE[this.first];
    }

    // Two answers decide it, and nobody says so.
    get lastVisit() {
      const [mayMarry, hasWall] = [this.answerTo('bride'), this.answerTo('wall')];
      if (!hasWall) return mayMarry ? 'end-wedding' : 'end-perhaps';
      if (mayMarry) return 'end-school';
      const [no, yes] = this.likes;
      return no < yes ? 'end-nay' : 'end-clara';
    }

    // How the king has treated them: [the Club, the Society].
    get likes() {
      return this.answers.reduce((sum, { visit, yes }) => sum.map((points, i) => points + VISITS[visit].likes[answerOf(yes)][i]), [0, 0]);
    }

    planNext() {
      const step = ORDER[this.answers.length];
      if (!step || this.end) return '';
      if (Array.isArray(step)) return anyOf(step);
      if (step === 'end') return this.lastVisit;
      const [kind, which] = step.split(' ');
      if (!which) return step;
      const side = this[which];
      if (kind === 'own') return anyOf(OWN[side].filter((visit) => this.answerTo(visit) === undefined));
      const hasMembers = Object.values(this.people).filter((person) => person.side === side).length > 1;
      return hasMembers ? FOUNDERS[side] : `${FOUNDERS[side]}-alone`;
    }

    // In the evening, so that the plan of a day never changes while it goes on. Those of tomorrow stand in the queue already.
    found(day) {
      if (this.dueOn > 0 || Math.max(this.counts.yes, this.counts.no) < ANSWERS || day + 2 < FIRST_DAY) return;
      this.first = this.counts.no >= this.counts.yes ? 'no' : 'yes';
      this.dueOn = day + 2;
      this.next = this.planNext();
    }

    // Feasts, trials and days of their own belong to others.
    canComeOn(day) {
      const isTrial = court.trial !== '' && court.trialDay === day;
      const isFeast = Boolean(kingdom.part('seasons')?.isFeastOn(day)) || (kingdom.part('feast-days')?.placeOn(day) ?? -1) >= 0;
      return this.isHere && !isTrial && !isFeast && !isSpecialDay(day) && !kingdom.part('founders')?.isTooEarly('club', day);
    }

    isDue(day) {
      const isCalled = this.called !== '' && day < this.calledOn + PATIENCE;
      return this.next !== '' && this.dueOn > 0 && day >= this.dueOn && !isCalled && this.canComeOn(day);
    }

    // The last guest of such a day gives his place away. It stays theirs until the day is over, so the day never changes while it goes on.
    placesIn(day, plan) {
      if (this.calledOn !== day && !this.isDue(day)) return plan;
      const at = plan.lastIndexOf(GUEST);
      return plan.map((kind, i) => (i === at ? 'club' : kind));
    }

    // A request or null, as in specials.js.
    visitorFor(present, day) {
      if (!this.isDue(day)) return null;
      this.cast(this.next, present);
      const request = this.requestOf(this.next);
      if ([request.name, request.partner?.name].some((name) => present.includes(name))) return null;
      Object.assign(this, { called: this.next, calledOn: day });
      return courtScales.weigh(request);
    }

    // Whom it is about. The two who want to marry are the same ones on the day of the wedding.
    cast(visit, present) {
      const couple = visit === 'end-wedding' && this.answers.find((answer) => answer.visit === 'bride');
      if (couple) {
        Object.assign(this, { member: couple.member, other: couple.other });
        return;
      }
      const { who, partner } = VISITS[visit];
      const needs = [who, partner];
      this.member = needs.includes('member') ? this.choose(sideOfVisit(visit), present) : '';
      this.other = needs.includes('other') ? this.choose('yes', present) : '';
    }

    requestOf(visit, { member, other } = this, said = this.answers) {
      if (!isVisit(visit)) return null;
      const { who, partner, mark } = VISITS[visit];
      const find = (role) => PEOPLE[role] ?? this.personOf(role === 'member' ? member : other, role === 'member' ? sideOfVisit(visit) : 'yes');
      const clubNames = this.namesFor(visit, member, other, said);
      return { id: specialId('clubs', visit), ...find(who), ...(mark && { mark }), ...(partner && { partner: { ...find(partner) } }), answers: CLUBS_WORDS.buttons[visit], clubNames };
    }

    // ---- the names in braces, wherever somebody says them, see courtScales.sized()
    namesFor(visit, member, other, said) {
      const side = sideOfVisit(visit);
      const own = said.filter((answer) => sideOfVisit(answer.visit) === side).map((answer) => CLUBS_WORDS.before[`${answer.visit}:${answerOf(answer.yes)}`]);
      const before = own.filter(Boolean).at(-1) ?? CLUBS_WORDS.hello[side];
      return { member: this.personOf(member, side).name, other: this.personOf(other, 'yes').name, wish: this.wishOf(member), before };
    }

    wishOf(rowId) {
      const request = rowId ? kingdom.part('so-far').requestOf(rowId) : null;
      const [good] = request ? courtScales.askedBy(request) : ['gold'];
      return CLUBS_WORDS.wishes[good] ?? CLUBS_WORDS.wishes.other;
    }

    // In the news of a morning nobody stands there, so it is about the last answer.
    named(text, request) {
      if (!text?.includes('{')) return text;
      const last = this.answers.at(-1);
      const names = request?.clubNames ?? (last && this.namesFor(last.visit, last.member, last.other, this.answers));
      return names ? text.replace(/\{(member|other|wish|before)\}/g, (all, name) => names[name]) : text;
    }

    // ---- what the king says
    answered(request, accepted, differences = []) {
      if (dailyKingdom) return;
      if (this.isOwn(request)) {
        this.settle(request, accepted, differences);
        return;
      }
      const badge = this.badgeOf(request);
      this.counts[answerOf(accepted)] += 1;
      if (request.rowId) this.remember(request.rowId, accepted);
      if (accepted) {
        if (badge === 'no' && this.end === 'school') this.thank();
        return;
      }
      if (this.hasBell) this.scene.ring();
      if (badge === 'no') this.scene.nod();
    }

    // Whoever has learned how to ask knows how to thank, too.
    thank() {
      const differences = kingdom.give(court.scaled(THANKS), { x: ClubLooks.PLACE.x, y: ClubLooks.PLACE.y });
      kingdom.game.outcome.ribbon.tell({ text: CLUBS_WORDS.asksWell, name: CLUBS_WORDS.title, goods: differences });
    }

    settle(request, accepted, differences) {
      const visit = String(request.id).split(':')[2];
      this.called = '';
      if (!isVisit(visit) || this.end || this.answerTo(visit) !== undefined) return; // he stood in the queue twice
      this.answers.push({ visit, yes: accepted, member: this.member, other: this.other });
      if (this.answers.length === 1) Object.assign(this, { first: sideOfVisit(visit), firstOn: kingdom.day });
      if (['switch', 'training'].includes(visit) && accepted) this.goOver(this.member); // a yes is a yes, also in a training
      if (this.isFounded('no') && this.isFounded('yes')) kingdom.learn(BOTH_FACT);
      if (isEnd(visit)) this.finish(visit);
      this.next = this.planNext();
      this.dueOn = kingdom.day + GAP.from + Math.floor(Math.random() * (GAP.to - GAP.from + 1));
      if (ORDER[this.answers.length] === 'found second') this.dueOn = Math.max(this.dueOn, this.firstOn + WEEK);
      this.tell(request, visit, accepted, differences);
    }

    goOver(rowId) {
      const person = this.people[kingdom.part('so-far').whoOf(rowId)];
      if (person) person.side = 'yes';
    }

    finish(visit) {
      const name = visit.slice('end-'.length);
      this.loser = { nay: 'no', clara: 'yes' }[name] ?? '';
      this.end = this.loser ? 'march' : name;
      court.tales += 1;
      kingdom.learn(`clubs-${this.end}`);
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell(request, visit, accepted, differences) {
      const { title, told, ends } = CLUBS_WORDS;
      const { part, rest } = this.taleOf(request);
      const all = Object.keys(ends);
      const isNew = Boolean(this.end) && foundEndings.add(`clubs:${this.end}`);
      const ending = this.end ? { name: ends[this.end].name, isNew, found: all.filter((end) => foundEndings.names.has(`clubs:${end}`)).length, all: all.length } : undefined;
      kingdom.game.outcome.ribbon.tellTale?.({ title, part, rest, isGoingOn: !this.end, isLost: false, ending }, { text: this.named(told[visit][answerOf(accepted)], request), goods: differences });
    }

    // Where it stands while somebody asks, see tales.js.
    taleOf({ id }) {
      const visit = String(id).split(':')[2];
      const at = this.answers.findIndex((answer) => answer.visit === visit);
      const part = Math.min(ORDER.length, at < 0 ? this.answers.length + 1 : at + 1);
      return { first: 'clubs', title: CLUBS_WORDS.title, part, rest: ORDER.length - part };
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return this.answers.map(({ visit, yes, ...guests }, i) => {
        const request = courtScales.weigh(this.requestOf(visit, guests, this.answers.slice(0, i)));
        return { request, answer: answerOf(yes) };
      });
    }

    // ---- the evening
    evening(day) {
      if (!this.isHere) return;
      if (this.called && this.calledOn === day + 1 && !this.canComeOn(day + 1)) longJokes.callOff(this, (request) => this.isOwn(request));
      this.found(day);
      if (this.end || !this.isFounded('no') || !this.isFounded('yes') || (day - this.firstOn) % EVENINGS !== 0) return;
      const { evenings, title } = CLUBS_WORDS;
      const [change, text] = evenings[Math.floor((day - this.firstOn) / EVENINGS) % evenings.length];
      const differences = kingdom.give(court.scaled(readChange(change)), { x: ClubLooks.PLACE.x, y: ClubLooks.PLACE.y });
      kingdom.game.outcome.ribbon.tell({ text, name: title, goods: differences });
    }

    // ---- in the hall
    update(delta) {
      if (this.isHere) this.scene.update(delta);
    }

    drawOnWall(painter) {
      if (this.isHere) this.scene.drawOnWall(painter);
    }

    drawInFront(painter) {
      if (this.isHere && this.answers.length > 0) this.scene.drawInFront(painter);
    }

    // ---- the save
    moved(difference) {
      const later = (day) => (day === 0 ? 0 : Math.max(1, day + difference)); // 0 says that it has not happened yet
      ['firstOn', 'dueOn', 'calledOn'].forEach((key) => { this[key] = later(this[key]); });
    }

    pack() {
      return Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      const known = (visit) => (isVisit(visit) ? visit : '');
      const people = Object.fromEntries(Object.entries(saved.people).filter(([, { side }]) => side in FOUNDERS));
      Object.assign(this, saved, {
        people, answers: saved.answers.filter(({ visit }) => isVisit(visit)), next: known(saved.next), called: known(saved.called),
        first: saved.first in FOUNDERS ? saved.first : '', end: Object.hasOwn(CLUBS_WORDS.ends, saved.end) ? saved.end : '', loser: saved.loser in FOUNDERS ? saved.loser : '',
      });
      if (this.dueOn > 0 && !this.first) Object.assign(this, { dueOn: 0, next: '' });
      else if (this.dueOn > 0 && !this.next) this.next = this.planNext(); // a visit that is gone from the game
    }
  }

  // ---- what stays, and brings something every morning
  const clubs = kingdom.add('clubs', new Clubs());
  const gifts = { perhaps: { wood: 2 }, wedding: { bread: 2 }, school: { gold: 2 }, march: { gold: 2 } };
  Object.entries(CLUBS_WORDS.ends).forEach(([end, { name, about, news }]) => {
    KEEPSAKE_GIFTS[`clubs-${end}`] = { name, about, news, gift: gifts[end] };
    KEEPSAKE_SPOTS[`clubs-${end}`] = ClubLooks.PLACE;
    Keepsakes.cards[`clubs-${end}`] = () => ClubLooks.thingOf(end, clubs.loser);
  });

  // What happens in the hall, see happenings-plan.js.
  const does = (name, more) => ({ name, ...more });
  const scenes = {
    clara: { yes: does('rise', { what: 'note', count: 9 }) }, holiday: { yes: does('fall', { what: 'confetti', count: 40 }) }, book: { yes: does('toss', { what: 'page', count: 5 }) },
    bride: { yes: does('rise', { what: 'heart', count: 5 }) }, 'end-perhaps': { yes: does('fall', { what: 'confetti', count: 40 }) },
    'end-wedding': { yes: [does('fall', { what: 'confetti', count: 60 }), does('rise', { what: 'heart', count: 7 })], no: does('rise', { what: 'heart', count: 3 }) },
    'end-school': { yes: does('toss', { what: 'page', count: 5 }) }, 'end-clara': { yes: does('fall', { what: 'confetti', count: 40 }) },
  };
  Object.entries(scenes).forEach(([visit, scene]) => { CHAPTER_HAPPENINGS[specialId('clubs', visit)] = scene; });
  SPECIALS.clubs = { from: Infinity, every: 1, next: () => null, requestOf: (visit) => clubs.requestOf(visit) }; // its place in the day comes from placesIn()
}
