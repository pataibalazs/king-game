// What the town calls the king. On every seventh evening it looks at his last answers and gives him a name: the Fox, King Yes-Yes, the King
// with the Locked Chest... On the next days Nib the sign painter comes and asks whether he may hang up a board with it.
//   what a name changes   who comes a little more often (callsOf, mixFor), how some guests begin (greetingOf), something good and something bad in
//                         the week after it, and one visit that only a king with this name gets. With a painted board all of this is stronger
//   how it is lost        only by other answers. When the rule is not true any more people say so, and on the next seventh evening he gets another name
// All words are in court/words/byname.js, all pictures in court/byname-view.js. Its visits have a place of their own in the day, see longJokes in swap.js.
const BYNAME_RULES = {
  every: 7, // evenings
  kept: 30, // so many of the last answers are looked at
  least: 20, // with fewer there is no name yet
  own: 3, // an answer to a visit that belongs to the name counts as much as three others: everybody talks about it
  stays: 1.1, // the old name is clearer than another one that is nearly as true
  visitAfter: 3, // days from the evening to the visit of the week
  tellsAfter: { good: 2, bad: 4 }, // days from Nib to what comes of the name
  hiddenShare: 0.5, // so much of it happens when nobody can read the name
  greets: { usual: 0.6, cold: 0.8 }, // of those who may speak about it, see greetingOf()
};

const byname = (() => {
  // ---- one answer is a word of these letters: "yg" is a yes that cost something
  //   y, n   yes or no                             g   he gave away gold, bread or wood        r   he refused somebody who wanted some of it
  //   l, s   he believed a liar, or saw through him   a   a yes to an animal                    f   a yes to something about food
  //   u, d   people were happier or sadder after it   e   there was less than no gold in the chest
  const GIVEN = ['gold', 'bread', 'wood'];
  const ANIMALS = /\b(cats?|dogs?|goose|geese|hens?|ducks?|cows?|sheep|birds?|owls?|fox|bears?|mouse|mice|frogs?|goats?|horses?|donkeys?|pigs?|bees?|snails?|kittens?|puppy)\b/i;
  const FOOD = /\b(pies?|cakes?|soup|cheese|buns?|sausages?|cook|bake|baker|honey|dinner|supper|eat|hungry|taste|jam|apples?|pudding|biscuits?|dumplings?)\b/i;
  function noteOf(request, accepted, differences) {
    const moved = Object.fromEntries((differences ?? []).map(({ key, difference }) => [key, difference]));
    const isLiar = Boolean(request.isLie || request.court?.promise);
    const words = request.words ?? '';
    const isTrue = {
      y: accepted, n: !accepted,
      g: accepted && GIVEN.some((key) => moved[key] < 0), r: !accepted && !isLiar && courtScales.askedBy(request).some((key) => GIVEN.includes(key)),
      l: accepted && isLiar, s: !accepted && isLiar,
      a: accepted && Boolean(kingdom.audience.guestBook.guests.get(request.id)?.isAnimal || ANIMALS.test(words)), f: accepted && FOOD.test(words),
      u: moved.happiness > 0, d: moved.happiness < 0, e: stockBar.amountOf('gold') < 0,
    };
    return Object.keys(isTrue).filter((letter) => isTrue[letter]).join('');
  }

  // ---- the rules. Each of them says how clear the name is: from 1 on it is true. "count" are how many of the last answers have a letter.
  const share = (part, all) => (all === 0 ? 0 : part / all);
  const only = (isTrue, clear) => (isTrue ? clear : 0);
  const RULES = {
    open: ({ g, n }) => only(n <= 15, g / 11),
    locked: ({ r, y }) => only(y <= 15, r / 13),
    yes: ({ y, all }) => share(y, all) / 0.77,
    fox: ({ l, s }) => only(l <= 1, s / 2.6),
    easy: ({ l, s }) => only(l > s, l / 1.6),
    fair: ({ y, n, u, d, all }) => only(u >= d && Math.min(y, n) >= all / 5, 1 + share(Math.min(y, n), all) / 5), // whenever nothing else is clearer
    hungry: ({ f }) => f / 4.6,
    beasts: ({ a }) => a / 3.6,
    maybe: ({ turns, all }) => share(turns, all) / 0.6,
    beloved: ({ u, d }) => only(d <= 9, u / 19),
    feared: ({ n, d, all }) => only(share(n, all) >= 0.6, d / 15),
    penny: ({ e }) => only(e >= 8, 1 + e / 100), // never much clearer than the others: many kings have debts for a long time
  };

  function countsOf(notes) {
    const letters = [...'ynglsafrude'];
    const count = Object.fromEntries(letters.map((letter) => [letter, notes.filter((note) => note.includes(letter)).length]));
    const turns = notes.filter((note, i) => i > 0 && note[0] !== notes[i - 1][0]).length;
    return { ...count, turns, all: notes.length };
  }

  // The clearest name of these answers, or null when none of them is true.
  function nameFor(notes, now) {
    if (notes.length < BYNAME_RULES.least) return null;
    const count = countsOf(notes);
    const clear = Object.entries(RULES).map(([key, rule]) => ({ key, clear: rule(count) })).filter((one) => one.clear >= 1).map((one) => ({ ...one, clear: one.clear * (one.key === now ? BYNAME_RULES.stays : 1) }));
    return clear.sort((one, other) => other.clear - one.clear)[0]?.key ?? null;
  }

  // ---- who comes more often. calls: 0.7 is a rest that is so much shorter; mix: [the role that gives a place, the one that gets it]
  const PULLS = {
    open: { calls: { crook: 0.8 }, mix: ['trade', 'villager'] },
    locked: { calls: { trader: 0.7, crook: 1.2 }, mix: ['villager', 'trade'] },
    yes: { calls: { crook: 0.8, bet: 0.7 } },
    fox: { calls: { crook: 0.6 } },
    easy: { calls: { crook: 0.7, bet: 0.7 } },
    fair: { calls: { quarrel: 0.6, question: 0.7 } },
    hungry: { calls: { trader: 0.8 }, mix: ['lasting', 'funny'] },
    beasts: { calls: { question: 1.2 }, mix: ['villager', 'funny'] },
    maybe: { calls: { bet: 0.6, crook: 1.4 } },
    beloved: { calls: { crook: 1.2 }, mix: ['funny', 'villager'] },
    feared: { calls: { quarrel: 1.6, question: 1.4, crook: 1.4 } },
    penny: { calls: { crook: 1.5, trader: 1.3 }, mix: ['trade', 'villager'] },
  };

  // ---- the visits of the week, in their order. marks: more letters for the next name, besides those that every answer has
  const VISITS = {
    open: {
      glove: { name: 'Pernel Stitch', voice: 'agatha', tone: 1, buttons: ['Sew it', 'No glove'] },
      field: { name: 'Edric Clay', voice: 'gus', tone: 1, buttons: ['Take it', 'Keep it'], marks: { yes: '', no: 'g' } },
      numbers: { name: 'Avice Rank', voice: 'chatter', buttons: ['Sell them', 'No numbers'] },
    },
    locked: {
      lock: { name: 'Jabez Bolt', voice: 'dwarf', tone: 1, mark: 'gears', buttons: ['Buy it', 'No lock'] },
      coin: { name: 'Merribel', voice: 'child', tone: 2, mark: 'hop', buttons: ['Yes, both', 'Not mine'], marks: { yes: 'gg', no: 'r' } },
      moths: { name: 'Ulric Flutterby', voice: 'owl', tone: 1, buttons: ['Open it', 'Leave it shut'] },
    },
    yes: {
      bet: { name: 'Cuddy Nodder', voice: 'robin', tone: 1, buttons: ['Yes', 'No'], marks: { yes: 'y', no: 'n' } },
      paper: { name: 'Lucas Inkwell', voice: 'quill', tone: -1, buttons: ['Sign it', 'Read it'], marks: { yes: 'l', no: 's' } },
      lesson: { name: 'Goody Nettlefold', voice: 'agatha', tone: -2, buttons: ['Teach me', 'No'] },
    },
    fox: {
      contest: { name: 'Baldric Tallstory', voice: 'sly', tone: -1, mark: 'card', buttons: ['I come', 'I stay here'] },
      pupil: { name: 'Wat', voice: 'child', tone: -1, mark: 'tiptoe', buttons: ['Give it back', 'Keep it'], marks: { yes: 'u', no: 'd' } },
      hens: { name: 'Mother Clutch', voice: 'hen', tone: -1, mark: 'cluck', buttons: ['A fence', 'No fence'] },
    },
    easy: {
      bridge: { name: 'Honest Jack', voice: 'fox', buttons: ['Buy it', 'No bridge'], marks: { yes: 'l', no: 's' } },
      glasses: { name: 'Sabina Clearwater', voice: 'mira', buttons: ['Buy a pair', 'No glasses'] },
      cousin: { name: 'Godwin', voice: 'pig', tone: 1, buttons: ['Come in', 'Who are you?'], marks: { yes: 'l', no: 's' } },
    },
    fair: {
      cake: { name: 'Wynn', voice: 'child', buttons: ['Eat it', 'Cut again'] },
      judge: { name: 'Mayor Evenhand', voice: 'basil', tone: 1, rank: 'court', buttons: ['They may come', 'Not here'] },
      tree: { name: 'Widow Plumley', voice: 'henny', tone: -2, buttons: ['Give it back', 'He keeps it'], marks: { yes: 'u', no: 'd' } },
    },
    hungry: {
      pie: { name: 'Berrit Crust', voice: 'poppy', tone: -1, buttons: ['Walk past', 'Come here'], marks: { yes: 'g', no: 'f' } },
      soup: { name: 'Doctor Pease', voice: 'quill', tone: 1, buttons: ['Only soup', 'No soup'] },
      contest: { name: 'Big Torsten', voice: 'bear', tone: -1, buttons: ['I eat', 'I am full'], marks: { yes: 'f', no: '' }, look: 'dumplings' },
    },
    beasts: {
      donkey: { name: 'Cressida Paddock', voice: 'hazel', tone: 1, buttons: ['Sundays free', 'He works'], marks: { yes: 'a', no: '' } },
      trousers: { name: 'Hartley Heel', voice: 'ben', tone: 1, buttons: ['Pay for them', 'Not my goose'] },
      wolf: { name: 'Ivor Woolgate', voice: 'woody', tone: -1, mark: 'growl', buttons: ['Feed him', 'Not a wolf'], marks: { yes: 'a', no: '' } },
    },
    maybe: {
      tuesday: { name: 'Elspeth Drip', voice: 'marla', tone: 1, buttons: ['Mend it', 'Not yet'] },
      coin: { name: 'Flip Tanner', voice: 'sly', tone: 1, mark: 'card', buttons: ['Buy it', 'I can think'], look: 'toss' },
      flag: { name: 'Wenda Weathercock', voice: 'tilda', tone: 1, buttons: ['Put them up', 'No flags'] },
    },
    beloved: {
      loan: { name: 'Florentine Vale', voice: 'lilac', tone: 1, buttons: ['I wave', 'I stay here'] },
      song: { name: 'Lysander Trill', voice: 'ambrose', tone: 2, mark: 'lute', buttons: ['Sing it', 'Not at night'] },
      grump: { name: 'Griswold Nettle', voice: 'tortoise', tone: -1, buttons: ['Stay so', 'You must'], marks: { yes: 'u', no: 'd' } },
    },
    feared: {
      child: { name: 'Frida Marsh', voice: 'mouse', tone: -1, buttons: ['Smile', 'Kings do not'], marks: { yes: 'uu', no: 'dd' }, look: 'mother', partner: { name: 'Her boy', voice: 'child', tone: 2, look: 'boy' } },
      toll: { name: 'Wilmot the Clerk', voice: 'mouse', rank: 'court', buttons: ['Give it back', 'Keep it'], marks: { yes: 'u', no: 'd' } },
      drum: { name: 'Ruprecht Gaunt', voice: 'raven', tone: -1, buttons: ['Shout', 'Be quiet'], marks: { yes: 'd', no: 'u' } },
    },
    penny: {
      soup: { name: 'Nan Tureen', voice: 'henny', tone: -1, buttons: ['Eat with her', 'I am not hungry'], look: 'tureen' },
      crown: { name: 'Gaspard Pawn', voice: 'peacock', tone: -1, buttons: ['Take the crown', 'It stays here'] },
      school: { name: 'Minnow', voice: 'child', tone: 1, mark: 'hop', buttons: ['Thank you', 'Keep it'] },
    },
  };
  const NIB = { name: 'Nib the Sign Painter', voice: 'robin', tone: -1, mark: 'hammer' };
  const KEYS = Object.keys(BYNAME_WORDS.names);
  const isKey = (key) => Object.hasOwn(BYNAME_WORDS.names, key);
  const isNib = (visit) => /^(nib|next)-/.test(visit);
  const partsOf = (visit) => String(visit).split('-');
  const isVisit = (visit) => {
    const [key, name] = partsOf(visit);
    return isNib(visit) ? isKey(name) : isKey(key) && Object.hasOwn(VISITS[key], name);
  };

  class Byname {
    constructor() {
      this.example = {
        notes: [''], names: [{ key: isKey, day: wholeFrom(1), board: (board) => ['', 'painted', 'hidden'].includes(board) }],
        answers: [{ visit: '', yes: false }], kings: wholeFrom(1), decidedOn: wholeFrom(0), dueOn: wholeFrom(0), called: '', calledOn: wholeFrom(0),
      };
      this.notes = []; // the last answers, see noteOf()
      this.names = []; // all names, the last one at the end. board: '' as long as Nib has not asked
      this.answers = []; // to the visits of the week, each of them comes once
      this.kings = 1; // whose names these are
      this.decidedOn = 0;
      this.dueOn = 0; // Nib or the visit of the week; 0: nobody
      this.called = ''; // the visit that stands in the queue
      this.calledOn = 0;
      this.comesLate = true; // see longJokes: he is only known in the evening, when the first ones of the next day are in the queue already
      this.scene = new BynameView.Scene(this);
    }

    get isHere() {
      return !dailyKingdom && kingdom.isReady;
    }

    // { key, day, board }, or undefined in the first week
    get now() {
      return this.isHere ? this.names.at(-1) : undefined;
    }

    get title() {
      return this.now ? BYNAME_WORDS.names[this.now.key].title : '';
    }

    // The board that hangs in the hall, and what was painted on it before.
    get shown() {
      const painted = this.isHere ? this.names.filter(({ board }) => board === 'painted') : [];
      const isHidden = this.now?.board === 'hidden';
      return painted.length > 0 && !isHidden ? { key: painted.at(-1).key, under: painted.at(-2)?.key ?? '' } : null;
    }

    // Whether the last answers still fit the name.
    get isTrue() {
      return !this.now || RULES[this.now.key](countsOf(this.notes)) >= 1;
    }

    // How strong the name is: 1 with a painted board, less without it, and nothing when it does not fit any more.
    get strength() {
      if (!this.now || !this.isTrue) return 0;
      return this.now.board === 'painted' ? 1 : BYNAME_RULES.hiddenShare;
    }

    // A new king has to earn a name of his own.
    morning() {
      if (court.kings === this.kings) return;
      Object.assign(this, { kings: court.kings, notes: [], names: [], dueOn: 0 });
      if (this.called) this.callOff();
    }

    // ================================================================ the evening
    evening(day) {
      if (!this.isHere) return;
      if (day % BYNAME_RULES.every === 0 && this.decidedOn !== day) this.decide(day);
      if (this.called && this.calledOn === day + 1 && !longJokes.canComeOn(day + 1, this)) this.callOff();
    }

    decide(day) {
      this.decidedOn = day;
      const key = nameFor(this.notes, this.now?.key);
      if (!key) return;
      const isNew = key !== this.now?.key;
      if (isNew) {
        this.names.push({ key, day, board: '' });
        if (this.called) this.callOff();
      } else if (this.now.board) this.expectMarks();
      this.dueOn = day + (isNew ? 1 : BYNAME_RULES.visitAfter);
    }

    // Somebody of the old name, or of a day that belongs to others, goes home.
    callOff() {
      longJokes.callOff(this, (request) => this.isOwn(request));
    }

    // What comes of the name in the next days, told in the morning. A name that he keeps has other things the next time.
    expectMarks() {
      const { key, board } = this.now;
      const { good, bad } = BYNAME_WORDS.names[key];
      const weeks = Math.floor((kingdom.day - this.now.day) / BYNAME_RULES.every);
      const isLoud = board === 'painted';
      Object.entries({ good, bad }).forEach(([side, lines]) => {
        const [change, news] = lines[weeks % lines.length].split(' | ');
        const whole = readChange(change);
        const written = isLoud ? whole : Object.fromEntries(Object.entries(whole).map(([key, amount]) => [key, Math.sign(amount) * Math.ceil(Math.abs(amount) * BYNAME_RULES.hiddenShare)]));
        court.expect({ id: specialId('byname', `nib-${key}`), name: NIB.name, look: BynameView.nibWith(key) }, [{ days: BYNAME_RULES.tellsAfter[side], chance: 100, change: written, news }]);
      });
    }

    // ================================================================ who comes, see longJokes in swap.js
    isOwn({ id }) {
      return String(id).startsWith('special:byname:');
    }

    isCalled(day) {
      const patience = 3; // days that somebody may stand in the queue
      return this.called !== '' && day < this.calledOn + patience;
    }

    mayCome() {
      return this.isHere && this.dueOn > 0 && Boolean(this.nextVisit);
    }

    // Nib with a new name, or the next one of those who belong to it.
    get nextVisit() {
      const { now } = this;
      if (!now) return null;
      if (!now.board) return `${this.names.some(({ board }) => board) ? 'next' : 'nib'}-${now.key}`;
      return Object.keys(VISITS[now.key]).map((name) => `${now.key}-${name}`).find((visit) => !this.answers.some((answer) => answer.visit === visit)) ?? null;
    }

    visitFor(present) {
      const visit = this.nextVisit;
      return visit && !present.includes(this.requestOf(visit).name) ? visit : null;
    }

    requestOf(visit) {
      if (!isVisit(visit)) return null;
      const id = specialId('byname', visit);
      const [key, name] = partsOf(visit);
      if (isNib(visit)) return { id, ...NIB, look: BynameView.nibWith(name), answers: BYNAME_WORDS.nib.buttons };
      const { buttons: [yes, no], marks, look = name, partner, ...person } = VISITS[key][name];
      return { id, ...person, look: BynameView.lookOf(look), answers: { yes, no }, ...(partner && { partner: { ...partner, look: BynameView.lookOf(partner.look) } }) };
    }

    // ================================================================ what the king says
    answered(request, accepted, differences) {
      if (dailyKingdom || request.isForced) return;
      const isOwn = this.isOwn(request);
      const visit = isOwn ? String(request.id).split(':')[2] : '';
      if (isOwn && isNib(visit)) this.hearNib(accepted);
      else if (isOwn && isVisit(visit)) this.hearVisit(visit, accepted, differences, request);
      else this.note(noteOf(request, accepted, differences));
    }

    note(letters, times = 1) {
      this.notes = [...this.notes, ...Array(times).fill(letters)].slice(-BYNAME_RULES.kept);
    }

    hearNib(accepted) {
      this.called = '';
      if (!this.now || this.now.board) return;
      this.now.board = accepted ? 'painted' : 'hidden';
      this.dueOn = Math.max(kingdom.day + 1, this.now.day + BYNAME_RULES.visitAfter);
      this.expectMarks();
      if (accepted) this.scene.hang();
    }

    hearVisit(visit, accepted, differences, request) {
      const [key, name] = partsOf(visit);
      this.called = '';
      this.answers.push({ visit, yes: accepted });
      this.dueOn = 0; // the next one comes in another week
      this.note(noteOf(request, accepted, differences) + (VISITS[key][name].marks?.[accepted ? 'yes' : 'no'] ?? ''), BYNAME_RULES.own);
    }

    // ================================================================ what the name changes in the hall
    // The rest between two visits of one kind, so many times as long as usual. See SpecialGuests.
    restOf(kind) {
      const pull = this.now ? PULLS[this.now.key].calls[kind] ?? 1 : 1;
      return 1 + (pull - 1) * this.strength;
    }

    // On every second day one place of the guest book goes to somebody else, with a painted board. See PatientGuestBook.
    mixFor(mix, day) {
      const [from, to] = (this.now && PULLS[this.now.key].mix) ?? [];
      if (!from || this.strength < 1 || day % 2 === 0 || !(mix[from] > 0)) return mix;
      return { ...mix, [from]: mix[from] - 1, [to]: (mix[to] ?? 0) + 1 };
    }

    // What somebody says before everything else, or null. The same one says the same after a reload.
    greetingOf(request) {
      const { now } = this;
      const guest = kingdom.audience.guestBook.guests.get(request.id);
      const isOne = isVillager(request) || (guest && !guest.isAnimal && !request.look?.animal);
      if (!now || !isOne || kingdom.day <= now.day) return null;
      const { decisions, day } = kingdom.game;
      const { greets } = BYNAME_RULES;
      const { heard, cold } = BYNAME_WORDS.names[now.key];
      const { isTrue } = this;
      if (noiseAt(day, decisions, 31) > (isTrue ? greets.usual : greets.cold)) return null;
      if (!isTrue) return cold[(day + decisions) % cold.length];
      const sort = isVillager(request) ? 'town' : guest.role === 'trade' ? 'trade' : '';
      const own = heard.filter((line) => line.startsWith(`${sort}: `)).map((line) => line.slice(sort.length + 2));
      const usual = heard.filter((line) => !/^(town|trade): /.test(line));
      const lines = sort ? [...own, ...usual] : usual;
      return lines[((day - now.day) * 3 + decisions) % lines.length];
    }

    // ================================================================ in the windows
    // For the chapter of that evening, see openChapter() in reign.js. Null when the town had no name for him yet.
    rowOfDay(day) {
      const at = this.names.findLastIndex((name) => name.day <= day);
      if (at < 0 || !this.isHere) return null;
      const { given, again, changed } = BYNAME_WORDS.nib;
      const { key, day: since } = this.names[at];
      const line = (since < day ? again : at === 0 ? given : changed).replace('{name}', BYNAME_WORDS.names[key].title);
      return BynameView.rowFor(key, line);
    }

    get bookList() {
      return this.isHere && this.names.length > 0 ? BynameView.listOf(this.names, kingdom.day) : null;
    }

    // ================================================================ in the hall
    update(delta) {
      if (this.isHere) this.scene.update(delta);
    }

    drawOnWall(painter) {
      if (this.isHere) this.scene.draw(painter);
    }

    // ================================================================ what is saved
    moved(difference) {
      const later = (day) => (day === 0 ? 0 : Math.max(1, day + difference));
      ['decidedOn', 'dueOn', 'calledOn'].forEach((key) => { this[key] = later(this[key]); });
      this.names.forEach((name) => { name.day = later(name.day); });
    }

    pack() {
      return structuredClone(Object.fromEntries(Object.keys(this.example).map((key) => [key, this[key]])));
    }

    unpack(saved) {
      Object.assign(this, structuredClone(saved), { answers: saved.answers.filter(({ visit }) => isVisit(visit)), called: isVisit(saved.called) ? saved.called : '' });
    }
  }

  const part = kingdom.add('byname', new Byname());
  longJokes.parts.push(part);
  SPECIALS.byname = { from: Infinity, every: 1, next: () => null, requestOf: (visit) => part.requestOf(visit) }; // his place in the day comes from longJokes
  Object.assign(part, { KEYS, RULES, VISITS, countsOf, nameFor });
  return part;
})();
