// The stool beside the throne. From the sixth day on somebody asks every week or so whether he may sit there for some days. While he
// sits there he says a few words about most of the guests, and each of the eight has one law:
//   Aunt Cornelia     is right when somebody wants gold, and always wrong about everybody else
//   Old Giggs         likes everybody who has something on his head
//   General Rumpus    is right as long as there is something on his plate. When he is hungry he says the opposite
//   Mildred           a goose. She likes everybody who speaks of bread, and hides her head from a liar
//   Old King Wenzel   the ghost of a king who never paid. He says no to everybody who wants gold, and yes to the others
//   Lorimer Sigh      a poet. After a yes of the king he is in love, after a no his heart is broken
//   Rupert Next       wants to be king himself one day, so what he says is always the worse answer
//   the Tall Mirror   likes people with a fine name on their ribbon, and nobody else
// What he says is an opinion and never tells what will happen. The law can be seen or found out, nobody explains it.
//
// Each stay has three visits: he asks for the stool (ask), he wants something (wish), and his week is over. How that ends depends on
// how often the king did what he had said (heard, unheard). Three of them want to stay, and then there is one visit more (more).
// Two come again as guests, and they remember how it was. All words are in court/words/stool.js, the drawings in court/stool-looks.js.
const STOOL_PEOPLE = {}; // a short name -> { name, says, visits, ... }, see "the eight" below
{
  const FIRST_DAY = 6;
  const REST = { afterNo: 6, afterStay: 3 }; // days until the next one asks
  const STAY = { wish: 3, week: 6 }; // days after he has sat down
  const MOST_ASKED = 2; // whoever has heard no so often does not ask again
  const PATIENCE = 3; // days that he may stand in the queue
  const BACK_AFTER = 9; // days
  const WORTH = { gold: 1, bread: 4, wood: 4, people: 7, mood: 4 }; // in gold, for a hamlet
  const CLEAR = 6; // gold; what is worth less than this is a matter of taste, and nobody is right about it
  const FULL_PLATE = 4; // guests; so long the plate of the general lasts
  const SPEAKS = 0.82; // to so many of the guests about whom he has an opinion
  const LISTENED = 0.5; // the part of his words that the king has followed
  const LONGEST_NAME = 26; // signs, so that the question still fits into the bubble
  const NOBODY = 'The man with the ladder'; // for the question about a guest, when there was none

  // ================================================================ what can be known about a guest
  const worthOf = (change = {}) => Object.entries(WORTH).reduce((sum, [key, price]) => sum + (change[key] ?? 0) * price, 0);

  // What an answer is worth with everything that comes later. Whoever has no mood in his row pleases people because of his role.
  function valueOf(request, accepted) {
    const change = (accepted ? request.change : request.changeIfRefused) ?? {};
    const amounts = kingdom.stockBar.amounts();
    const isMoodKnown = 'mood' in change || 'happiness' in change || amounts.people <= 0;
    const smiles = isMoodKnown ? 0 : happinessOfAnswer(kingdom.audience.roleOf(request.id), accepted, amounts);
    const later = request.court?.later[accepted ? 'yes' : 'no'] ?? [];
    const expected = later.reduce((sum, outcome) => sum + (outcome.chance / 100) * worthOf(outcome.change), 0);
    return worthOf(change) + (smiles * 100 * WORTH.mood) / Math.max(1, amounts.people) + expected;
  }

  // The better answer: true for a yes, false for a no, null when it hardly matters.
  function betterAnswer(request) {
    const difference = valueOf(request, true) - valueOf(request, false);
    return Math.abs(difference) < CLEAR ? null : difference > 0;
  }

  const isLiar = (request) => Boolean(request.isLie || request.court?.promise);
  const wants = (request, good) => courtScales.askedBy(request).includes(good);
  const speaksOfBread = (request) => Boolean(wants(request, 'bread') || request.change?.bread || request.court?.promise?.yes.bread);
  const NOT_ON_A_HEAD = /hair|quiff|nose|collar|bun$|buns$/i; // some looks use the place of the hat for something else
  const hasHat = (look) => Boolean(look?.hat && !NOT_ON_A_HEAD.test(look.hat)) || Boolean(look?.members?.some((member) => hasHat(member.look)));
  const isFine = ({ rank }) => Boolean(rank) && rank !== 'common';
  const opposite = (answer) => (answer === null ? null : !answer);

  // ================================================================ the eight
  // says(request, stool)  true, false, or null when he keeps quiet
  // stays                 how many days he sits there after his week, when the king lets him
  // back                  who he is when he comes again: a visit for a king who listened, and one for a king who did not
  Object.assign(STOOL_PEOPLE, {
    aunt: { name: 'Aunt Cornelia', voice: 'agatha', tone: -1, mark: 'tiptoe', rank: 'noble', back: { heard: 'proud', unheard: 'book' }, says: (request) => (wants(request, 'gold') ? betterAnswer(request) : opposite(betterAnswer(request))) },
    jester: { name: 'Old Giggs', voice: 'dwarf', tone: 2, mark: 'giggle', says: ({ look }) => hasHat(look) },
    general: { name: 'General Rumpus', voice: 'bear', tone: 1, mark: 'drumroll', rank: 'court', says: (request, stool) => (stool.isPlateFull ? betterAnswer(request) : opposite(betterAnswer(request))) },
    goose: { name: 'Mildred', voice: 'goose', mark: 'goose-ask', says: (request) => (isLiar(request) ? null : speaksOfBread(request)) },
    ghost: { name: 'Old King Wenzel', voice: 'spirit', tone: -2, mark: 'spirit-ask', rank: 'noble', says: (request) => !wants(request, 'gold') },
    poet: { name: 'Lorimer Sigh', voice: 'robin', tone: 1, mark: 'lute', stays: 8, says: (request, stool) => stool.lastYes },
    heir: { name: 'Rupert Next', voice: 'sly', tone: 0, mark: 'quill', stays: 4, back: { heard: 'king', unheard: 'goats' }, says: (request) => opposite(betterAnswer(request)) },
    mirror: { name: 'The Tall Mirror', voice: 'shape', tone: 1, mark: 'shimmer', stays: 4, says: (request) => isFine(request) },
  });
  const isAboutHook = ({ id }) => String(id).startsWith('special:swap:'); // his bubble would lie over the thing on the hook, see swap.js
  const isQuietAbout = (request) => request.isForced || request.trial || request.isStep || isOfTheRealm(request) || isAboutHook(request);
  const visitsOf = (who) => Object.keys(STOOL_WORDS[who].buttons);

  class Stool {
    constructor() {
      this.example = {
        sitter: '', since: wholeFrom(0), dueOn: wholeFrom(0), freeFrom: wholeFrom(0), done: [''], spoke: wholeFrom(0), followed: wholeFrom(0), met: wholeFrom(0), eaten: wholeFrom(0), evenings: wholeFrom(0),
        lastYes: false, guest: '', called: '', calledOn: wholeFrom(0), asked: listed(wholeFrom(0)), left: listed({ day: wholeFrom(0), end: '', isBack: false }), thing: '',
      };
      this.sitter = ''; // who sits there
      this.since = 0; // the day when he sat down
      this.dueOn = 0; // the day of his next visit
      this.freeFrom = FIRST_DAY; // from this day on somebody else asks
      this.done = []; // the visits of this stay
      this.lastYes = true; // the last answer of the king to anybody
      this.guest = ''; // the name of somebody who was here, for the question about a guest
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.asked = {}; // who has heard no, and how often
      this.left = {}; // who has sat there: { day, end, isBack }
      this.thing = ''; // whose thing still lies on the stool
      this.scene = new StoolLooks.Scene(this);
      this.advices = new WeakMap(); // request -> what he said about it, so he does not change his mind while he looks
      this.beginCounting();
    }

    beginCounting() {
      Object.assign(this, { spoke: 0, followed: 0, met: 0, eaten: 0, evenings: 0 });
    }

    // ---- what the others may ask
    get isHere() {
      return !dailyKingdom && kingdom.isReady && kingdom.day >= FIRST_DAY;
    }

    // He stands in the queue himself, so the stool is empty for a while. And on a day of its own (life/special-days.js) the stool is
    // put away: the king lies in bed, or somebody else has all the answers.
    get isAway() {
      return isSpecialDay(kingdom.day) || (this.sitter !== '' && this.called.startsWith(`${this.sitter}-`));
    }

    get isPlateFull() {
      return this.eaten < FULL_PLATE;
    }

    get hasListened() {
      return this.spoke > 0 && this.followed / this.spoke >= LISTENED;
    }

    // What he thinks of a guest: { who, answer, words, hides }, or null. "answer" is true for a yes, "hides" is the goose before a liar.
    adviceFor(request) {
      if (!this.advices.has(request)) this.advices.set(request, this.think(request));
      return this.advices.get(request);
    }

    think(request) {
      const { sitter: who } = this;
      if (!who || this.isAway || isQuietAbout(request) || this.isOwn(request)) return null;
      const answer = STOOL_PEOPLE[who].says(request, this);
      if (answer === null) return who === 'goose' ? { who, answer, words: '', hides: true } : null;
      const { known, yes, no } = STOOL_WORDS[who];
      const lines = answer ? yes : no;
      const own = known[request.name]?.[answer ? 0 : 1];
      if (!own && noiseAt(kingdom.day, this.met, 41) > SPEAKS) return null;
      return { who, answer, words: own ?? lines[(this.met + this.since * 3) % lines.length], hides: false };
    }

    isOwn({ id }) {
      return String(id).startsWith('special:stool:');
    }

    // ---- the visits
    next(present, day) {
      if (!this.isHere || ['child', 'queen'].some((story) => kingdom.part(story)?.hasDay(day))) return null; // a day has few such places, and a long story waits for its own
      if (this.called && day < this.calledOn + PATIENCE) return null;
      this.called = '';
      const visit = this.visitOn(day, present);
      if (!visit) return null;
      Object.assign(this, { called: visit, calledOn: day });
      return this.requestOf(visit);
    }

    visitOn(day, present) {
      const isFree = (who) => !present.includes(STOOL_PEOPLE[who].name);
      if (this.sitter) return day >= this.dueOn && isFree(this.sitter) ? `${this.sitter}-${this.nextVisit}` : null;
      const back = Object.keys(this.left).find((who) => STOOL_PEOPLE[who].back && !this.left[who].isBack && day >= this.left[who].day + BACK_AFTER && isFree(who));
      if (back) return `${back}-${STOOL_PEOPLE[back].back[this.left[back].end]}`;
      if (day < this.freeFrom) return null;
      const timesOf = (who) => this.asked[who] ?? 0;
      const coming = Object.keys(STOOL_PEOPLE).filter((who) => !this.left[who] && timesOf(who) < MOST_ASKED && isFree(who));
      const fewest = Math.min(...coming.map(timesOf));
      const first = coming.filter((who) => timesOf(who) === fewest);
      return first.length > 0 ? `${first[Math.floor(Math.random() * first.length)]}-ask` : null;
    }

    get nextVisit() {
      if (this.done.includes('stays')) return 'more';
      if (!this.done.includes('wish')) return 'wish';
      return this.hasListened ? 'heard' : 'unheard';
    }

    // The words come from the row in court/words/stool.js, only the question about a guest is made here.
    requestOf(name) {
      const [who, visit] = name.split('-');
      if (!Object.hasOwn(STOOL_PEOPLE, who) || !visitsOf(who).includes(visit)) return null;
      const { name: person, voice, tone = 0, mark, rank } = STOOL_PEOPLE[who];
      const { buttons, wish } = STOOL_WORDS[who];
      const [yes, no] = buttons[visit];
      const said = visit === 'wish' && wish ? { ...wish, words: wish.words.replace('{guest}', this.guest || NOBODY) } : {};
      return { id: specialId('stool', name), name: person, voice, tone, mark, ...(rank && { rank }), look: StoolLooks.lookOf(who, visit), answers: { yes, no }, ...said };
    }

    answered(request, accepted) {
      if (this.isOwn(request)) {
        const [who, visit] = String(request.id).split(':')[2].split('-');
        this.called = '';
        this.settle(who, visit, accepted);
      } else if (this.isHere) this.hear(request, accepted);
      if (this.isHere || kingdom.day < FIRST_DAY) this.lastYes = accepted;
    }

    // The king has answered a guest, and whoever sits there has seen it.
    hear(request, accepted) {
      const advice = this.adviceFor(request);
      this.scene.react(advice, accepted);
      const wasPossible = !advice?.answer || accepted || courtScales.missingFor(request).length === 0;
      if (advice && advice.answer !== null && wasPossible) {
        this.spoke += 1;
        this.followed += Number(advice.answer === accepted);
      }
      if (!this.sitter) return;
      this.met += 1;
      this.eaten += 1;
      const canBeNamed = !this.called && !isVillager(request) && !request.partner && !isOfTheRealm(request) && request.name.length <= LONGEST_NAME;
      if (canBeNamed) this.guest = request.name;
    }

    settle(who, visit, accepted) {
      const { day } = kingdom;
      if (visit === 'ask') {
        if (accepted) {
          Object.assign(this, { sitter: who, since: day, dueOn: day + STAY.wish, done: [], guest: '', thing: '' });
          this.beginCounting();
        } else Object.assign(this, { asked: { ...this.asked, [who]: (this.asked[who] ?? 0) + 1 }, freeFrom: day + REST.afterNo });
        return;
      }
      if (Object.values(STOOL_PEOPLE[who].back ?? {}).includes(visit)) {
        this.left[who] = { ...this.left[who], isBack: true };
        return;
      }
      if (this.sitter !== who) return;
      this.done.push(visit);
      const { stays } = STOOL_PEOPLE[who];
      if (visit === 'wish') this.dueOn = Math.max(day + 1, this.since + STAY.week);
      else if (stays && accepted && visit !== 'more') {
        this.done.push('stays');
        this.dueOn = day + stays;
      } else this.leave(who, day);
    }

    leave(who, day) {
      const end = this.done.includes('heard') ? 'heard' : 'unheard';
      this.left[who] = { day, end, isBack: false };
      Object.assign(this, { sitter: '', done: [], freeFrom: day + REST.afterStay, thing: who, guest: '' });
    }

    // ---- what comes of it that he sits there: every evening something good or something bad, in turn
    evening(day) {
      if (!this.sitter || this.isAway || !this.isHere || day <= this.since) return;
      const { evenings } = STOOL_WORDS[this.sitter];
      const [change, text] = evenings[this.evenings % evenings.length];
      this.evenings += 1;
      const differences = kingdom.give(court.scaled(change), StoolLooks.place);
      kingdom.game.outcome.ribbon.tell({ text, name: STOOL_PEOPLE[this.sitter].name, goods: differences });
    }

    morning() {
      this.eaten = 0;
    }

    // ---- in the hall
    update(delta) {
      this.scene.update(delta);
    }

    get standing() {
      return this.isHere ? this.scene.standing : [];
    }

    moved(difference) {
      const later = (day) => Math.max(0, day + difference);
      Object.assign(this, { since: later(this.since), dueOn: later(this.dueOn), freeFrom: later(this.freeFrom), calledOn: later(this.calledOn) });
      Object.values(this.left).forEach((stay) => { stay.day = later(stay.day); });
    }

    pack() {
      return Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      const isKnown = (who) => Object.hasOwn(STOOL_PEOPLE, who);
      const known = (list) => Object.fromEntries(Object.entries(list).filter(([who]) => isKnown(who)));
      Object.assign(this, saved, { asked: known(saved.asked), left: known(saved.left), sitter: isKnown(saved.sitter) ? saved.sitter : '', thing: isKnown(saved.thing) ? saved.thing : '' });
      if (!isKnown(this.called.split('-')[0])) this.called = '';
    }
  }

  const stool = kingdom.add('stool', new Stool());
  SPECIALS.stool = { from: FIRST_DAY, every: 1, isUrgent: true, next: (present, day) => stool.next(present, day), requestOf: (name) => stool.requestOf(name) };
}
