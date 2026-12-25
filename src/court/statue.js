// "The statue under the cloth": after the first week something stands under a cloth at the wall of the hall. Every two or three days
// Magda Chisel asks the king one thing about it, and now and then somebody else has a wish. After the last question the cloth falls,
// and there he stands, just as the king has wanted him. Two answers to eleven questions make more than a thousand statues.
//   ORDER    who comes, one after the other. What he is made of decides which of two questions comes
//   AFTER    the birds eat the one of bread, thieves take pieces of the golden one, and a robin moves in on the one of stone
// All words are in court/words/statue.js, all drawings are in court/statue-looks.js. See court/swap.js for the days on which it rests.
{
  const FIRST = { from: 7, to: 10, latest: 24 }; // the day of the first question: it waits until the long swap is over, but not for ever
  const GAP = { from: 2, to: 3 }; // days between two questions of Magda
  const WISH = 1; // day until somebody else comes in between
  const PATIENCE = 3; // days that somebody may stand in the queue
  const ORDER = ['hand', 'head', 'pigeons', 'side', 'nose', 'pedestal', 'ground', 'smile', 'belly', 'gold', 'second', 'unveil'];
  const WISHES = ['pigeons', 'pedestal', 'belly'];
  const AFTER = { stone: { visit: 'nest', days: 12 }, bread: { visit: 'crumbs', days: 14 }, gold: { visit: 'thieves', days: 12 } };
  const SMALLER = { bread: 2, gold: 6 }; // after so many days a piece is missing
  const EVENINGS = 4; // every fourth evening something happens around it
  const TALKS = 24; // days that the town speaks of it
  const PEOPLE = {
    magda: { name: 'Magda Chisel', voice: 'hazel', mark: 'hammer' },
    pigeons: { name: 'Sefton Coote', voice: 'gus', tone: 1, mark: 'giggle' },
    pedestal: { name: 'Tilman Pennyworth', voice: 'quill', tone: 1, rank: 'court', mark: 'scales' },
    belly: { name: 'Dorit Brisket', voice: 'hen', tone: -1, mark: 'plates' },
  };
  const VISITS = Object.keys(STATUE_WORDS.buttons);
  const PARTS = ORDER.filter((visit) => visit !== 'second' && visit !== 'unveil').concat('stone', 'solid'); // what can be seen of an answer
  const anyBetween = ({ from, to }) => from + Math.floor(Math.random() * (to - from + 1));

  class Statue {
    constructor() {
      this.example = { answers: [{ visit: '', yes: false }], dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), openOn: wholeFrom(0), bakedOn: wholeFrom(0) };
      this.answers = []; // { visit, yes }
      this.dueOn = anyBetween(FIRST);
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.openOn = 0; // the day when the cloth fell
      this.bakedOn = 0; // the day since when pieces of it go
      this.scene = new StatueLooks.Scene(this);
    }

    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    // Something stands there from the morning on when Magda comes for the first time.
    get isThere() {
      return this.isHere && (this.answers.length > 0 || (this.called !== '' && this.calledOn <= kingdom.day));
    }

    get isOpen() {
      return this.openOn > 0;
    }

    // { hand: true, head: false, ... }: only what he has already answered.
    get build() {
      return Object.fromEntries(this.answers.filter(({ visit }) => PARTS.includes(visit)).map(({ visit, yes }) => [visit, yes]));
    }

    get material() {
      return StatueLooks.materialOf(this.build);
    }

    answerTo(visit) {
      return this.answers.find((answer) => answer.visit === visit)?.yes;
    }

    // So many pieces are missing.
    get bites() {
      const days = SMALLER[this.material];
      if (!this.isOpen || !days) return 0;
      const isSafe = this.answerTo('thieves') === true; // he has a bell round his neck
      return isSafe ? 1 : Math.min(StatueLooks.BITES[this.material].length, Math.floor((kingdom.day - this.bakedOn) / days));
    }

    get hasNest() {
      return this.isOpen && this.material === 'stone' && kingdom.day >= this.openOn + AFTER.stone.days && this.answerTo('nest') !== false;
    }

    isOwn({ id }) {
      return String(id).startsWith('special:statue:');
    }

    // ---- who comes
    get nextVisit() {
      if (this.isOpen) {
        const { visit } = AFTER[this.material];
        return this.answerTo(visit) === undefined ? visit : null;
      }
      const second = this.answerTo('gold') ? 'solid' : 'stone';
      return ORDER.map((visit) => (visit === 'second' ? second : visit)).find((visit) => this.answerTo(visit) === undefined);
    }

    // Somebody stands in the queue, or nobody has to come any more.
    isCalled(day) {
      return !this.nextVisit || (this.called !== '' && day < this.calledOn + PATIENCE);
    }

    // Two jokes that go on for weeks at the same time would be one too many.
    mayCome(day) {
      return this.answers.length > 0 || day >= FIRST.latest || Boolean(kingdom.part('swap')?.isOver);
    }

    visitFor(present) {
      const visit = this.nextVisit;
      return present.includes((PEOPLE[visit] ?? PEOPLE.magda).name) ? null : visit;
    }

    requestOf(visit) {
      if (!VISITS.includes(visit)) return null;
      return { id: specialId('statue', visit), ...(PEOPLE[visit] ?? PEOPLE.magda), look: StatueLooks.lookOf(visit), answers: STATUE_WORDS.buttons[visit] };
    }

    // ---- what the king says
    answered(request, accepted, differences) {
      if (!this.isOwn(request)) return;
      const visit = String(request.id).split(':')[2];
      const before = this.build;
      this.called = '';
      this.answers.push({ visit, yes: accepted });
      if (visit === 'unveil') this.unveil();
      else if (visit === 'crumbs' && accepted) this.bakedOn = kingdom.day;
      else if (!this.isOpen) {
        this.dueOn = kingdom.day + (WISHES.includes(this.nextVisit) ? WISH : anyBetween(GAP));
        this.scene.change(before);
      }
      const { first } = kingdom.game.queue ?? {};
      if (PARTS.includes(visit) && !WISHES.includes(visit)) first?.react?.('happy'); // for Magda both answers are good ones
      this.tell(request, visit, accepted, differences);
    }

    unveil() {
      const { day } = kingdom;
      Object.assign(this, { openOn: day, bakedOn: day, dueOn: day + AFTER[this.material].days });
      court.tales += 1;
      kingdom.learn(`statue-${this.material}`);
      this.scene.fall(this.plate);
    }

    // The sentence on the plate: about one of his answers, and about what the statue is made of.
    get plate() {
      const { plate } = STATUE_WORDS;
      const { build, material } = this;
      const parts = ['smile', 'nose', 'head', 'hand', 'side', 'ground'];
      const turn = Object.values(build).reduce((sum, yes, i) => sum + (yes ? i + 1 : 0), 0);
      const part = parts[turn % parts.length];
      return `${plate[part][build[part] ? 'yes' : 'no']} ${plate[material]}`;
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell(request, visit, accepted, differences) {
      const isEnd = visit === 'unveil';
      const isAfter = this.isOpen && !isEnd;
      const { part, rest } = this.taleOf(request);
      const line = STATUE_WORDS.told[visit][accepted ? 'yes' : 'no'];
      if (isAfter) kingdom.game.outcome.ribbon.tell({ text: line, name: STATUE_WORDS.title, goods: differences ?? [] });
      else kingdom.game.outcome.ribbon.tellTale?.({ title: STATUE_WORDS.title, part, rest: isEnd ? 0 : rest, isGoingOn: !isEnd, isLost: false }, { text: line, goods: differences ?? [] });
    }

    // Where it stands while somebody asks, see tales.js. What comes after the end belongs to no story.
    taleOf({ id }) {
      const visit = String(id).split(':')[2];
      const at = this.answers.findIndex((answer) => answer.visit === visit);
      const part = Math.min(ORDER.length, at < 0 ? this.answers.length + 1 : at + 1);
      return { first: 'statue', title: STATUE_WORDS.title, part, rest: ORDER.length - part };
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return this.answers.map(({ visit, yes }) => ({ request: courtScales.weigh(this.requestOf(visit)), answer: yes ? 'yes' : 'no' }));
    }

    // What the town says about it in the weeks after: the name of a row in court/words/statue.js, or null.
    get talkOfTown() {
      const { day } = kingdom;
      if (!this.isOpen || day === this.openOn || day > this.openOn + TALKS) return null;
      const { build, material } = this;
      const names = [
        build.nose ? 'nose' : 'small', build.hand ? 'sword' : 'flower', build.head ? null : 'cap', build.smile ? 'smile' : 'monday', build.side ? (material === 'stone' ? 'dog' : null) : 'advisor',
        build.ground ? 'books' : 'dragon', build.pigeons ? 'hat' : null, build.belly ? 'belly' : null, material === 'bread' ? 'bread' : null, material === 'gold' ? (build.solid ? 'gold' : 'bong') : null,
      ].filter(Boolean);
      return `statue-${names[day % names.length]}`;
    }

    // ---- what it brings
    evening(day) {
      if (this.called && this.calledOn === day + 1 && !longJokes.canComeOn(day + 1, this)) longJokes.callOff(this, (request) => this.isOwn(request));
      if (!this.isHere || !this.isOpen || day <= this.openOn || (day - this.openOn) % EVENINGS !== 1) return;
      const lines = STATUE_WORDS.evenings[this.material];
      const [change, text] = lines[Math.floor((day - this.openOn) / EVENINGS) % lines.length];
      const { x, y } = StatueLooks.PLACE;
      const differences = kingdom.give(court.scaled(readChange(change)), { x, y: y - 14 });
      kingdom.game.outcome.ribbon.tell({ text, name: STATUE_WORDS.keepsakes[this.material].name, goods: differences });
    }

    // ---- in the hall
    update(delta) {
      if (this.isHere) this.scene.update(delta);
    }

    // The cloth is on its way: no window opens now, see outcome.js.
    get isFalling() {
      return this.isHere && this.scene.isFalling;
    }

    get standing() {
      return this.scene.standing;
    }

    drawInFront(painter) {
      this.scene.drawInFront(painter);
    }

    drawInDark(painter, darkness) {
      this.scene.drawInDark(painter, darkness);
    }

    moved(difference) {
      const later = (day) => (day === 0 ? 0 : Math.max(1, day + difference)); // 0 says that it has not happened yet
      ['dueOn', 'calledOn', 'openOn', 'bakedOn'].forEach((key) => { this[key] = later(this[key]); });
    }

    pack() {
      return Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      const isVisit = ({ visit }) => VISITS.includes(visit);
      Object.assign(this, saved, { answers: saved.answers.filter(isVisit), called: VISITS.includes(saved.called) ? saved.called : '' });
    }
  }

  const statue = kingdom.add('statue', new Statue());
  longJokes.parts.push(statue);
  Object.entries(STATUE_WORDS.keepsakes).forEach(([material, { name, about, news }]) => {
    const fact = `statue-${material}`;
    KEEPSAKE_GIFTS[fact] = { name, about, news, gift: material === 'bread' ? { bread: 2 } : { gold: 2 } };
    KEEPSAKE_SPOTS[fact] = { x: StatueLooks.PLACE.x, y: StatueLooks.PLACE.y - 14 };
    Keepsakes.cards[fact] = () => StatueLooks.cardOf(statue.build);
  });
  const calm = { name: 'rise', what: 'heart', count: 3 }; // the great moment comes when the cloth is down
  CHAPTER_HAPPENINGS[specialId('statue', 'unveil')] = { yes: calm, no: calm };
  SPECIALS.statue = { from: Infinity, every: 1, next: () => null, requestOf: (visit) => statue.requestOf(visit) }; // see longJokes in court/swap.js
}
