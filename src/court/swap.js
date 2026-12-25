// "The long swap": some morning from the sixth day on a boy gives the king a button for an old spoon. The button hangs on a hook beside
// the throne, and every day or two somebody comes who wants exactly what hangs there and has something else for it.
//   start, again   the boy with his button
//   OFFERS         everybody who swaps. Each of them comes once, and no thing hangs there twice
//   BIG_ONES       after six swaps or more somebody offers something big for it, and that is the end
//   boy-...        some days after the end the boy comes back and looks at what became of his button
// It also ends when the king says no twice in a row: then he keeps what he has. All words are in court/words/swap.js, all drawings and
// what moves on the hook are in court/swap-looks.js.
//
// The long swap and the statue (court/statue.js) take turns: both of them never come on the same day. Whoever comes because of the king's
// byname (court/byname.js) has a place of his own, so nobody has to wait for him.
const longJokes = {
  parts: [],
  // Whether somebody of one of them may come on this day. Feasts, trials, hard times and days of their own belong to others.
  canComeOn(day, joke) {
    if (dailyKingdom || !kingdom.isReady || kingdom.part('founders')?.isTooEarly('joke', day)) return false;
    const isTaken = court.trial !== '' && court.trialDay === day;
    const isFull = isTaken || isSpecialDay(day) || hardTimes.isOn(day) || Boolean(kingdom.part('seasons')?.isFeastOn(day));
    return !isFull && !this.parts.some((other) => other !== joke && !other.comesLate && !joke.comesLate && other.calledOn === day);
  },

  // One place of such a day is theirs, that of a story or of a guest in turn: both can wait, but whoever comes again must not be
  // forgotten. See planOf() in audience.js.
  // It stays theirs until the day is over, so the day never changes while it goes on.
  placesIn(day, plan) {
    const isComing = (joke) => joke.calledOn === day || this.isDue(joke, day);
    const give = (places, from, to) => places.map((kind, i) => (i === places.lastIndexOf(from) ? to : kind));
    let places = plan;
    if (this.parts.some((joke) => !joke.comesLate && isComing(joke))) places = give(places, day % 2 === 0 && plan.includes('story') ? 'story' : GUEST, 'joke');
    // the first ones of the day are in the queue already, see byname.js
    if (this.parts.some((joke) => joke.comesLate && isComing(joke))) places = give(places, GUEST, 'joke:late');
    return places;
  },

  isDue(joke, day) {
    return !joke.isCalled(day) && day >= joke.dueOn && (joke.mayCome?.(day) ?? true) && this.canComeOn(day, joke);
  },

  // Whoever has waited longer comes first. A request or null, as in specials.js.
  next(present, day, isLate = false) {
    const due = this.parts.filter((joke) => Boolean(joke.comesLate) === isLate && this.isDue(joke, day)).sort((one, other) => one.dueOn - other.dueOn);
    for (const joke of due) {
      const visit = joke.visitFor(present);
      if (!visit) continue;
      Object.assign(joke, { called: visit, calledOn: day });
      return courtScales.weigh(joke.requestOf(visit));
    }
    return null;
  },

  // The day of tomorrow has become another one after somebody was called for it: he stays at home and comes later.
  callOff(joke, isOwn) {
    const { queue } = kingdom.game;
    const requests = queue.visitors.map(({ request }) => request);
    if (!requests.some(isOwn)) return;
    const names = requests.map(({ name }) => name);
    queue.replaceRequests(requests.map((request) => (isOwn(request) ? kingdom.storybook.next(names) : request)));
    Object.assign(joke, { called: '', calledOn: 0 });
  },
};

let SWAP_OFFERS; // for the drawings and the tests: a short name -> { name, wants: [...] or null for everything, gives, voice, ... }
{
  const FIRST = { from: 10, to: 12 }; // the day when the boy comes
  const GAP = { from: 1, to: 2 }; // days between two swaps
  const REST = { boy: 5, end: 2 }; // days until the boy asks again, and until he comes back
  const MOST_ASKED = 3; // so often the boy asks
  const SWAPS = { least: 6, most: 9 }; // after so many the big ones come: some of them, and then all
  const BIG_CHANCE = 0.5;
  const BUTTON_CHANCE = 0.16; // that the old button comes back instead of something big
  const NOES = 2; // in a row
  const PATIENCE = 3; // days that somebody may stand in the queue
  const LONGEST = 10; // visits, for the squares under the name of the story
  const EVENINGS = 4; // every fourth evening the thing on the hook does something
  const ANYTHING = null;

  const offer = (name, wants, gives, voice, more) => ({ name, wants, gives, voice, ...more });
  const OFFERS = {
    tegan: offer('Tegan Darnley', ['button'], 'sock', 'agatha'), fitch: offer('Fitch Hobday', ['button'], 'snowball', 'child'), posy: offer('Posy Tweed', ['button'], 'wig', 'henny'),
    hamish: offer('Hamish Barnacle', ['sock'], 'halfboat', 'captain'), alpin: offer('Alpin Rindley', ['sock'], 'cheese', 'gus'), rhoda: offer('Rhoda Pinnick', ['sock'], 'pickle', 'henny', { tone: -2 }),
    thora: offer('Thora Almsley', ['snowball'], 'hour', 'quill'), sukey: offer('Sukey Marl', ['snowball'], 'key', 'child', { tone: 1 }),
    clovis: offer('Clovis Peck', ['wig'], 'title', 'basil'), merle: offer('Merle Hatherway', ['wig'], 'goose', 'marla'),
    ruan: offer('Ruan Keelby', ['halfboat'], 'backboat', 'robin'), jennet: offer('Jennet Coop', ['halfboat', 'door'], 'egg', 'hen'),
    isidor: offer('Isidor Strumm', ['backboat', 'halfboat'], 'violin', 'ambrose', { mark: 'lute' }), mungo: offer('Mungo Pitt', ['backboat', 'boot'], 'map', 'dwarf'),
    orrin: offer('Orrin Skitter', ['cheese'], 'lantern', 'sly', { mark: 'tiptoe' }), ragna: offer('Mother Ragna', ['cheese'], 'boot', 'giant'),
    verity: offer('Lady Verity Hale', ['pickle'], 'portrait', 'agatha', { rank: 'noble', mark: 'hiccup' }), enoch: offer('Enoch Dillard', ['pickle'], 'cuckoo', 'ambrose'),
    jessamy: offer('Jessamy Poole', ['umbrella'], 'key', 'tilda', { tone: -1 }), lowen: offer('Lowen Damper', ['umbrella'], 'cloud', 'gus', { tone: -1 }),
    blythe: offer('Blythe Chalkley', ['goose'], 'bell', 'mira'), reynaud: offer('Mr. Reynaud', ['goose'], 'egg', 'fox'),
    gethin: offer('Gethin Barley', ['door'], 'horse', 'hugo'), saskia: offer('Saskia Vault', ['door'], 'echo', 'witch'),
    anders: offer('Anders Crag', ['echo'], 'tooth', 'bear'), delia: offer('Delia Trill', ['echo', 'cuckoo'], 'violin', 'lilac'),
    tansy: offer('Tansy Broome', ['violin'], 'hour', 'poppy'), rollin: offer('Rollin Carder', ['violin'], 'title', 'sly', { mark: 'card' }),
    hobart: offer('Sir Hobart Boaste', ['tooth'], 'medal', 'bear', { rank: 'noble' }), rafferty: offer('Rafferty Wing', ['tooth'], 'cloud', 'gus', { tone: -2 }),
    dinah: offer('Dinah Loam', ['cloud'], 'boot', 'hazel'), emeric: offer('Emeric Easel', ['cloud'], 'portrait', 'basil', { tone: 1 }),
    nimble: offer('Mr. Nimble', ['map'], 'violin', 'sly', { mark: 'tiptoe' }), gwenda: offer('Gwenda Corke', ['map'], 'lantern', 'marla'),
    gowan: offer('Gowan Spurr', ['horse'], 'medal', 'robin', { mark: 'gallop' }), kezia: offer('Kezia Turnback', ['horse'], 'pickle', 'poppy', { tone: 2 }),
    ubald: offer('Mayor Ubald Truscott', ['bell'], 'cheese', 'pig', { rank: 'court' }), senna: offer('Senna Brightwater', ['bell'], 'umbrella', 'lilac'),
    zeb: offer('Zeb Hayward', ['title'], 'door', 'dwarf'), cosette: offer('Cosette Pym', ['title'], 'tooth', 'poppy', { rank: 'noble' }),
    lorcan: offer('Lorcan Tardy', ['hour'], 'horse', 'hugo', { tone: 1 }), morag: offer('Morag Tenby', ['hour'], 'sock', 'marla', { tone: -2 }),
    ansel: offer('Ansel Lorne', ['key'], 'door', 'woody'), bodkin: offer('Bodkin Latch', ['key'], 'secret', 'quill', { tone: -1 }),
    hester: offer('Hester Fowler', ['egg'], 'pickle', 'hen', { mark: 'cluck' }), wybert: offer('Wybert Carat', ['egg'], 'map', 'peacock'),
    effie: offer('Effie Nettle', ['portrait'], 'wig', 'henny', { tone: 1 }), draven: offer('Draven Moor', ['portrait'], 'bell', 'raven'),
    nance: offer('Nance Underhay', ['boot'], 'goose', 'mira', { tone: -1 }), cordwin: offer('Cordwin Welt', ['boot'], 'cuckoo', 'woody', { mark: 'hammer' }),
    obadiah: offer('Obadiah Gloam', ['lantern'], 'secret', 'bear', { tone: 1 }), selene: offer('Selene Moonfield', ['lantern'], 'cloud', 'spirit', { mark: 'shimmer' }),
    ignace: offer('Ignace Pendle', ['cuckoo'], 'hour', 'owl', { mark: 'gears' }), dulcie: offer('Dulcie Keyhole', ['secret'], 'door', 'chatter'),
    corwin: offer('Corwin Blush', ['secret'], 'umbrella', 'robin', { tone: -1 }), rurik: offer('Rurik Stonebridge', ['medal'], 'horse', 'bear', { tone: -1 }), piers: offer('Captain Piers Flinch', ['medal'], 'backboat', 'mouse', { rank: 'court' }),
    lavinia: offer('Lavinia Stagg', ANYTHING, 'wig', 'lilac', { mark: 'applause' }), osric: offer('Osric Hoardwell', ANYTHING, 'secret', 'tortoise'), jethro: offer('Jethro Mislay', ANYTHING, 'portrait', 'ben'),
  };
  // Whoever offers something big: what he wants, and how the story ends. Every thing is wanted by one of them, and Tobiah takes everything.
  const BIG_ONES = {
    ship: offer('Captain Isla Tallmast', ['halfboat', 'backboat', 'map', 'bell', 'medal', 'sock'], 'ship', 'captain', { mark: 'shipbell' }),
    island: offer('Ferrant Reef', ['umbrella', 'door', 'title', 'key', 'snowball'], 'island', 'gus', { mark: 'gull' }),
    dragon: offer('Emberly Scale', ['tooth', 'boot', 'horse', 'cheese'], 'dragon', 'mira', { mark: 'growl' }),
    cheese: offer('Master Colby', ['pickle', 'cuckoo', 'goose', 'wig'], 'tower', 'dwarf'),
    house: offer('Mabyn Lodge', ['portrait', 'echo', 'secret', 'button'], 'house', 'henny', { mark: 'hammer' }),
    star: offer('Halley Broomfield', ['cloud', 'lantern', 'hour', 'violin', 'egg'], 'star', 'tilda', { mark: 'shimmer' }),
    scraps: offer('Tobiah Scraps', ANYTHING, 'button', 'ben', { tone: -2 }),
  };
  SWAP_OFFERS = { ...OFFERS, ...BIG_ONES };
  const BOY = { name: 'Wilkie Threadbare', voice: 'child', mark: 'hop' };
  const isBoy = (visit) => ['start', 'again'].includes(visit) || visit.startsWith('boy-');
  const isVisit = (visit) => (isBoy(visit) ? ['start', 'again'].includes(visit) || visit.slice(4) in SWAP_WORDS.ends : Object.hasOwn(SWAP_OFFERS, visit));
  const endOf = (visit) => (visit === 'scraps' ? 'button' : visit);
  const anyBetween = ({ from, to }) => from + Math.floor(Math.random() * (to - from + 1));
  const oneOf = (list) => list[Math.floor(Math.random() * list.length)];
  const nameOf = (thing) => SWAP_THINGS[thing]?.name ?? thing;

  class LongSwap {
    constructor() {
      this.example = {
        thing: '', end: '', isOver: false, dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0), hungOn: wholeFrom(0), answers: [{ visit: '', yes: false, thing: '' }],
      };
      this.thing = ''; // what hangs on the hook
      this.end = ''; // one of SWAP_WORDS.ends
      this.isOver = false; // the boy has come back
      this.dueOn = anyBetween(FIRST);
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0; // the day for which he was called
      this.hungOn = 0; // the day when the thing came
      this.answers = []; // { visit, yes, thing: what hung there before }
      this.scene = new SwapLooks.Scene(this);
    }

    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    get swaps() {
      return this.answers.filter(({ visit, yes }) => yes && !isBoy(visit)).length;
    }

    get noesInRow() {
      const { answers } = this;
      const last = answers.findLastIndex(({ visit, yes }) => yes || isBoy(visit));
      return answers.length - 1 - last;
    }

    // The boy has tied a ribbon round what the king would not swap.
    get isTied() {
      return this.answers.some(({ visit, yes }) => visit === 'boy-kept' && yes);
    }

    hasAsked(name) {
      return this.answers.some(({ visit }) => visit === name);
    }

    isOwn({ id }) {
      return String(id).startsWith('special:swap:');
    }

    // ---- who comes
    // Somebody stands in the queue, or nobody has to come any more.
    isCalled(day) {
      return this.isOver || (this.called !== '' && day < this.calledOn + PATIENCE);
    }

    visitFor(present) {
      if (this.end) return present.includes(BOY.name) ? null : `boy-${this.end}`;
      if (!this.thing) {
        const asked = this.answers.length;
        return asked >= MOST_ASKED || present.includes(BOY.name) ? null : asked === 0 ? 'start' : 'again';
      }
      const isFree = ([visit, { name, wants }]) => !this.hasAsked(visit) && !present.includes(name) && (!wants || wants.includes(this.thing));
      const { swaps } = this;
      const isLate = swaps >= SWAPS.most || (swaps >= SWAPS.least && Math.random() < BIG_CHANCE);
      const usual = isLate ? [] : this.usualFor(isFree);
      if (usual.length > 0) return oneOf(usual);
      const big = Object.entries(BIG_ONES).filter(isFree).map(([visit]) => visit);
      const [last, ...others] = [...big].reverse(); // Tobiah and his button are the last one
      return others.length > 0 && Math.random() > BUTTON_CHANCE ? oneOf(others) : last ?? null;
    }

    // Whoever wants this thing comes before those who take everything.
    usualFor(isFree) {
      const hung = new Set([this.thing, ...this.answers.map(({ thing }) => thing)]);
      const free = Object.entries(OFFERS).filter((entry) => isFree(entry) && !hung.has(entry[1].gives));
      const own = free.filter(([, { wants }]) => wants);
      return (own.length > 0 ? own : free).map(([visit]) => visit);
    }

    // The words come from the rows. Only those who take everything have to say what it is.
    requestOf(visit) {
      if (!isVisit(visit)) return null;
      const id = specialId('swap', visit);
      const look = SwapLooks.lookOf(visit);
      const { buttons, boyButtons } = SWAP_WORDS;
      if (isBoy(visit)) return { id, ...BOY, look, answers: visit.startsWith('boy-') ? boyButtons : buttons };
      const { wants, gives, ...person } = SWAP_OFFERS[visit];
      const old = nameOf(this.answers.find((answer) => answer.visit === visit)?.thing ?? (this.thing || 'button'));
      const said = SWAP_WORDS.asks[visit]?.map((line) => line.replace('{old}', old));
      return { id, ...person, look, answers: buttons, ...(said && { words: said[0], thanks: said[1], sorry: said[2] }) };
    }

    // ---- what the king says
    answered(request, accepted, differences) {
      if (!this.isOwn(request)) {
        this.scene.hear(accepted);
        return;
      }
      const visit = String(request.id).split(':')[2];
      const old = this.thing;
      this.called = '';
      this.answers.push({ visit, yes: accepted, thing: old });
      this.dueOn = kingdom.day + anyBetween(GAP);
      if (visit.startsWith('boy-')) this.close(accepted);
      else if (isBoy(visit)) {
        if (accepted) this.hang('button');
        else this.dueOn = kingdom.day + REST.boy;
      } else if (accepted) {
        this.hang(SWAP_OFFERS[visit].gives);
        if (visit in BIG_ONES) this.finish(endOf(visit));
      } else if (this.noesInRow >= NOES) this.finish(old === 'button' ? 'button' : 'kept');
      this.scene.change(visit, old, this.thing);
      this.tell(request, visit, accepted, old, differences);
    }

    hang(thing) {
      Object.assign(this, { thing, hungOn: kingdom.day });
    }

    finish(end) {
      Object.assign(this, { end, dueOn: kingdom.day + REST.end });
    }

    close(accepted) {
      this.isOver = true;
      if (this.end === 'button' && accepted) this.thing = ''; // his button is on his coat again
      court.tales += 1;
      kingdom.learn(`swap-${this.end}`);
    }

    // On the ribbon like a chapter of the other long stories, see tales.js.
    tell(request, visit, accepted, old, differences) {
      const { told, title, ends } = SWAP_WORDS;
      const { end, isOver } = this;
      const kind = visit.startsWith('boy-') ? 'boy' : isBoy(visit) ? 'start' : !accepted && end ? 'stops' : 'swap';
      const line = kind === 'stops' ? told.stops : told[kind][accepted ? 'yes' : 'no'];
      const all = Object.keys(ends);
      const isNew = isOver && foundEndings.add(`swap:${end}`);
      const ending = isOver ? { name: ends[end], isNew, found: all.filter((other) => foundEndings.names.has(`swap:${other}`)).length, all: all.length } : undefined;
      const { part, rest } = this.taleOf(request);
      const isLost = !this.thing && this.answers.length >= MOST_ASKED;
      kingdom.game.outcome.ribbon.tellTale?.({ title, part, rest: isOver ? 0 : rest, isGoingOn: !isOver && !isLost, isLost, ending }, { text: line.replace('{old}', nameOf(old)).replace('{new}', nameOf(this.thing)), goods: differences ?? [] });
    }

    // Where it stands while somebody asks, see tales.js.
    taleOf({ id }) {
      const visit = String(id).split(':')[2];
      const at = this.answers.findIndex((answer) => answer.visit === visit);
      const part = at < 0 ? this.answers.length + 1 : at + 1;
      return { first: 'swap', title: SWAP_WORDS.title, part, rest: this.end ? 0 : Math.max(1, LONGEST - part) };
    }

    // What the king has answered in it, for the story so far.
    get heard() {
      return this.answers.map(({ visit, yes }) => ({ request: courtScales.weigh(this.requestOf(visit)), answer: yes ? 'yes' : 'no' }));
    }

    // ---- what comes of it that the thing hangs there
    evening(day) {
      if (this.called && this.calledOn === day + 1 && !longJokes.canComeOn(day + 1, this)) longJokes.callOff(this, (request) => this.isOwn(request));
      const [change, text] = SWAP_WORDS.evenings[this.end ? '' : this.thing] ?? [];
      if (!text || !this.isHere || day <= this.hungOn || (day - this.hungOn) % EVENINGS !== 1) return;
      const differences = kingdom.give(court.scaled(readChange(change)), SwapLooks.HOOK);
      kingdom.game.outcome.ribbon.tell({ text, name: asSentence(nameOf(this.thing)), goods: differences });
    }

    // ---- in the hall
    update(delta) {
      if (this.isHere) this.scene.update(delta);
    }

    drawBehindPeople(painter) {
      if (this.isHere) this.scene.draw(painter);
    }

    drawInFront(painter) {
      if (this.isHere) this.scene.drawInFront(painter);
    }

    drawInDark(painter, darkness) {
      if (this.isHere) this.scene.drawInDark(painter, darkness);
    }

    get standing() {
      return this.isHere ? this.scene.standing : [];
    }

    moved(difference) {
      const later = (day) => Math.max(0, day + difference);
      Object.assign(this, { dueOn: later(this.dueOn), calledOn: later(this.calledOn), hungOn: later(this.hungOn) });
    }

    pack() {
      return Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      const isThing = (thing) => Object.hasOwn(SWAP_THINGS, thing);
      const answers = saved.answers.filter(({ visit }) => isVisit(visit));
      Object.assign(this, saved, { answers, thing: isThing(saved.thing) ? saved.thing : '', end: Object.hasOwn(SWAP_WORDS.ends, saved.end) ? saved.end : '', called: isVisit(saved.called) ? saved.called : '' });
    }
  }

  // ---- what stays, and brings something every morning
  const gifts = {
    ship: { about: 'She came from a button. On Sundays she smells of fish and glory.', gift: { gold: 2 }, news: 'Your ship came home early and brought you some gold.' },
    island: { about: 'One palm tree, one beach, and nobody who asks for anything.', gift: { bread: 2 }, news: 'Something good to eat fell from the palm tree on your island.' },
    dragon: { about: 'He is your friend. He brings wood, and most of it is not burning.', gift: { wood: 2 }, news: 'Your dragon brought you some wood. It is still warm.' },
    cheese: { about: 'Nine floors. Somebody lives on the third one. It is a mouse.', gift: { bread: 2 }, news: 'Somebody gave you bread for a slice of the tower of cheese.' },
    house: { about: 'All who ever swapped with you live there. They swap beds every night.', gift: { people: 1 }, news: 'Somebody moved into the swap house. He gave a chair for the room.' },
    star: { about: 'She fell into a bucket. She hums, and the guard hums with her.', gift: { gold: 2 }, news: 'Your star lost a little gold dust in the night. She does that when she is happy.' },
    button: { about: 'The very same button. Nobody else would have kept it.', gift: { gold: 2 }, news: 'Somebody trusts a king who keeps a button. He paid what he owed.' },
    kept: { about: 'Everybody wanted to have it. You wanted to keep it.', gift: { gold: 2 }, news: 'Somebody paid to see the thing that you would not swap.' },
  };
  const swap = kingdom.add('swap', new LongSwap());
  longJokes.parts.push(swap);
  Object.entries(gifts).forEach(([end, gift]) => {
    KEEPSAKE_GIFTS[`swap-${end}`] = { name: SWAP_WORDS.ends[end], ...gift };
    KEEPSAKE_SPOTS[`swap-${end}`] = SwapLooks.HOOK;
    Keepsakes.cards[`swap-${end}`] = () => SwapLooks.cardOf(swap.thing || 'button', end === 'kept');
  });
  const does = (name, more) => ({ name, ...more });
  Object.keys(SWAP_WORDS.ends).forEach((end) => { CHAPTER_HAPPENINGS[specialId('swap', `boy-${end}`)] = { yes: does('rise', { what: 'heart', count: 7 }) }; });
  Object.keys(BIG_ONES).filter((visit) => visit !== 'scraps').forEach((visit) => { CHAPTER_HAPPENINGS[specialId('swap', visit)] = { yes: [does('fall', { what: 'confetti', count: 46 }), does('sparkle', { color: 'gold' })] }; });
  SPECIALS.swap = { from: Infinity, every: 1, next: () => null, requestOf: (visit) => swap.requestOf(visit) }; // his place in the day comes from longJokes
}
