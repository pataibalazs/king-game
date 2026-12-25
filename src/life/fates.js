// "What became of them": when a book of the reign is full, some of the people whom the king has answered are seen once more,
// one after the other, and it is told what became of them because of him. Everything that is said there is true: a line is only
// taken when the answers that it speaks of were really given. The lines and what their columns mean stand in words/fates.js,
// how it looks is in fates-stage.js.
const FATE_RULES = {
  least: 3, // with fewer people there is no button at all, as in a kingdom that has just begun
  fewest: 6, // below that there may also be more of one tone
  most: 8,
  tones: { happy: 5, dry: 8, bad: 4 }, // so many of each at most, as long as there are others
  happyInRow: 3,
  kinds: { long: 3, villain: 2, soul: 2, regular: 2, hard: 1, mender: 1, stool: 1, journey: 1, cell: 2, club: 2, byname: 1, rumour: 2, guest: 2 }, // so many of each at most
  isNew: 3, // more weight for whom the king has seen in this book
  chance: 2.5, // and up to so much by chance, or the same ones would come at the end of every reign
  often: 3, // visits of one guest that always ended in the same way
};

{
  const SPECIAL = 'special:';
  const CONDITION = /^(yes|no|met|never|new|is) (.+)$/;
  const ANSWER = /^(\d+)([yn])$/; // "12y": a yes on the twelfth day
  const GOODS = { wood: /\b(wood|logs?|planks?|boards?)\b/i, gold: /\b(gold|coins?|pay)\b/i, bread: /\b(bread|loaf|loaves)\b/i }; // he has to have said it himself
  const GIFT = /\b(will you take|do you (want|take)|for you)\b/i;
  const MANY = /^(a|an|the|two|three|some|you) | and |,/i; // no name that can stand in the middle of a sentence

  // ---- the lines of words/fates.js
  function readFates(text) {
    const people = [];
    text.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).forEach((line) => {
      const cells = line.replace(/^@/, '').split('|').map((cell) => cell.trim());
      if (line.startsWith('@')) {
        people.push({ who: cells[0], kind: cells[1], weight: Number(cells[2]), fates: [] });
        return;
      }
      const person = people.at(-1);
      const [name, tone, conditions, stage, did, became] = cells;
      person.fates.push({ key: `${person.who}.${name}`, tone, conditions: conditions.split(', ').map(readCondition), stage: readStage(stage), did, became });
    });
    return people;
  }

  function readCondition(text) {
    const [, word, rest] = CONDITION.exec(text);
    return { word, ids: rest.split(' / ') };
  }

  function readStage(text) {
    const [, as] = /as (\S+)/.exec(text) ?? [];
    const words = text.replace(/as \S+/, '').trim().split(/\s+/);
    return { as, isLeaving: words.includes('leaves'), isEmpty: words.includes('empty'), place: words.includes('sea') ? 'sea' : undefined, thing: words.at(-1) };
  }

  const PEOPLE = readFates(FATE_TEXTS);
  const FATES = new Map(PEOPLE.flatMap((person) => person.fates.map((fate) => [fate.key, { ...fate, person }])));
  const GUESTS = PEOPLE.find(({ kind }) => kind === 'guest');
  const ASKED = new Set(PEOPLE.filter((person) => person !== GUESTS).flatMap(({ fates }) => fates.flatMap(({ conditions }) => conditions.filter(({ word }) => word !== 'is').flatMap(({ ids }) => ids))));
  const faceIdOf = ({ stage, conditions }) => stage.as ?? conditions.find(({ word }) => ['yes', 'no', 'met'].includes(word)).ids[0];

  // ---- how a long story stands: is STORY WORD
  const STORIES = {
    child: () => (kingdom.part('child')?.end ? 'over' : 'open'),
    queen: () => (kingdom.part('queen')?.end ? 'over' : 'open'),
    rival: () => (kingdom.part('rival')?.end ? 'over' : 'open'),
  };

  class Fates {
    constructor() {
      this.example = { answers: listed(''), ends: listed(''), books: [{ book: wholeFrom(1), day: wholeFrom(0), told: [{ key: '', name: '', face: '' }] }] };
      this.answers = {}; // "regular:wim-warm" -> "12y", the last answer to every visit that a line speaks of
      this.ends = {}; // "journey:sea" -> "abel"
      this.books = []; // what was told at the end of every book: the key of the line, a name, and whose face it was
    }

    // A kingdom that is older than this notebook: what the others still know. On which day it was is not known everywhere.
    start() {
      const { child, queen, rival } = { child: kingdom.part('child')?.said, queen: kingdom.part('queen')?.said, rival: kingdom.part('rival')?.said };
      Object.entries({ child, queen, rival }).forEach(([story, said]) => Object.entries(said ?? {}).forEach(([visit, yes]) => this.fillIn(`${story}:${visit}`, yes, 0)));
      ['swap', 'statue', 'clubs'].forEach((story) => (kingdom.part(story)?.answers ?? []).forEach(({ visit, yes }) => this.fillIn(`${story}:${visit}`, yes, 0)));
      this.visits().filter(({ rowId }) => rowId.startsWith(SPECIAL)).reverse().forEach(({ rowId, yes, day }) => this.fillIn(rowId.slice(SPECIAL.length), yes, day));
    }

    fillIn(id, yes, day) {
      if (ASKED.has(id)) this.answers[id] ??= `${day}${yes ? 'y' : 'n'}`;
    }

    answered({ id }, accepted) {
      const visit = String(id).replace(SPECIAL, '');
      if (ASKED.has(visit)) this.answers[visit] = `${kingdom.day}${accepted ? 'y' : 'n'}`;
    }

    // A journey is over in the evening, and on the next morning it is forgotten.
    evening() {
      const { kind, end } = kingdom.part('journey')?.now ?? {};
      if (kind && end) this.ends[`journey:${kind}`] = end;
    }

    moved(difference) {
      Object.entries(this.answers).forEach(([id, answer]) => {
        const [, day, sign] = ANSWER.exec(answer) ?? [];
        if (sign) this.answers[id] = `${Math.max(0, Number(day) + difference)}${sign}`;
      });
      this.books.forEach((book) => { book.day = Math.max(0, book.day + difference); });
    }

    pack() {
      return { answers: this.answers, ends: this.ends, books: this.books };
    }

    unpack({ answers, ends, books }) {
      Object.assign(this, { answers: { ...answers }, ends: { ...ends }, books: structuredClone(books) });
    }

    // ---- what is true
    answerTo(id) {
      const [, day, sign] = ANSWER.exec(this.answers[id] ?? '') ?? [];
      return sign ? { yes: sign === 'y', day: Number(day) } : null;
    }

    isTrue({ word, ids }) {
      if (word === 'is') {
        const [story, state] = ids[0].split(' ');
        return (STORIES[story]?.() ?? this.ends[story]) === state;
      }
      const answers = ids.map((id) => this.answerTo(id));
      if (word === 'never') return answers.every((answer) => !answer?.yes);
      if (word === 'new') return answers.every((answer) => !answer);
      return answers.some((answer) => answer && (word === 'met' || answer.yes === (word === 'yes')));
    }

    dayOf({ conditions }) {
      const days = conditions.filter(({ word }) => ['yes', 'no'].includes(word)).flatMap(({ ids }) => ids.map((id) => this.answerTo(id)?.day ?? 0));
      return Math.max(0, ...days);
    }

    // ---- the guests of the town, see so-far.js. The same guest comes several times, and his last visit counts
    visits() {
      const { visits = [] } = kingdom.part('so-far') ?? {};
      return visits.map((visit) => /^(\d+)([yn]) (.+)$/.exec(visit)).filter(Boolean).map(([, day, sign, rowId]) => ({ day: Number(day), yes: sign === 'y', rowId }));
    }

    guests() {
      const byGuest = new Map();
      this.visits().filter(({ rowId }) => !rowId.startsWith(SPECIAL)).forEach((visit) => {
        const id = visit.rowId.split('#')[0];
        byGuest.set(id, [...(byGuest.get(id) ?? []), visit]);
      });
      const judged = kingdom.part('child')?.judged?.name; // the girl on the throne has answered that one, and not the king
      return [...byGuest].map(([id, visits]) => ({ id, visits, request: kingdom.part('so-far').requestOf(visits.at(-1).rowId) }))
        .filter(({ request }) => request?.words && request.look && request.name !== judged && !request.look.animal && !request.look.members && !request.isAnimal && !MANY.test(request.name));
    }

    // What can be said about a guest in general: { wood: true } is a yes to somebody who wanted wood.
    factsOf({ visits, request }) {
      const { yes } = visits.at(-1);
      const { words, court: row, change = {} } = request;
      const facts = {};
      if (visits.length >= FATE_RULES.often && visits.every((visit) => visit.yes === yes)) facts.often = yes;
      if (row?.sort === 'trap' && row.promise) facts.lie = yes;
      else if (row?.sort === 'gift' && GIFT.test(words)) facts.gift = yes;
      else if (row?.sort === 'ask' && !row.promise) {
        const [good, ...others] = courtScales.askedBy(request);
        if (good && others.length === 0 && change[good] < 0 && GOODS[good].test(words)) facts[good] = yes;
      }
      return facts;
    }

    // ---- who is told of
    // Nobody hears the same line at the end of two books, one after the other, also when a new king has begun.
    toldBefore(book) {
      const last = this.books.filter((one) => one.book < book).at(-1);
      return new Set(last ? last.told.map((one) => this.textOf(one)) : kingdom.part('reign')?.lastFates ?? []);
    }

    // Everybody of whom something true can be told, each of them once: { key, name, face, tone, kind, weight }
    candidates(book) {
      const before = this.toldBefore(book);
      const since = this.books.filter((one) => one.book < book).at(-1)?.day ?? 0;
      const weigh = (person, tone, day, seed) => person.weight + (day > since ? FATE_RULES.isNew : 0) + noiseAt(kingdom.day, seed) * FATE_RULES.chance;
      const isNews = (one) => !before.has(this.textOf(one));
      const known = PEOPLE.filter((person) => person !== GUESTS).map((person, i) => {
        const told = person.fates.filter(({ conditions }) => conditions.every((one) => this.isTrue(one)))
          .map((fate) => ({ key: fate.key, name: '', face: faceIdOf(fate), tone: fate.tone, day: this.dayOf(fate) })).find(isNews);
        return told && { ...told, kind: person.kind, weight: weigh(person, told.tone, told.day, i) };
      });
      const guests = this.guests().map((guest, i) => {
        const facts = this.factsOf(guest);
        const lines = GUESTS.fates.filter(({ conditions: [{ word, ids: [fact] }] }) => facts[fact] === (word === 'yes'));
        const first = Math.floor(noiseAt(kingdom.day, i, 7) * lines.length);
        const told = [...lines.slice(first), ...lines.slice(0, first)].map(({ key, tone }) => ({ key, name: guest.request.name, face: guest.visits.at(-1).rowId, tone })).find(isNews);
        return told && { ...told, kind: 'guest', weight: weigh(GUESTS, told.tone, guest.visits.at(-1).day, 100 + i) };
      });
      return [...known, ...guests].filter(Boolean).sort((one, other) => other.weight - one.weight);
    }

    // The heaviest first, and not too many of one kind. Somebody of the town is always there, and so is what the king did badly.
    choose(book) {
      const { fewest, most, tones, kinds, happyInRow } = FATE_RULES;
      const all = this.candidates(book);
      const chosen = [];
      const hasRoom = (one) => !chosen.includes(one) && chosen.filter(({ kind }) => kind === one.kind).length < kinds[one.kind]
        && !(one.kind === 'guest' && chosen.some(({ key }) => key === one.key));
      const take = (one) => { if (one && chosen.length < most && hasRoom(one)) chosen.push(one); };
      const fits = ({ tone }) => chosen.filter((one) => one.tone === tone).length < tones[tone];
      take(all.find(({ tone }) => tone === 'bad'));
      take(all.find(({ kind }) => kind === 'guest'));
      all.forEach((one) => { if (fits(one)) take(one); });
      all.forEach((one) => { if (chosen.length < fewest) take(one); });
      // Between so many happy ones there has to be something else.
      const others = chosen.filter(({ tone }) => tone !== 'happy');
      const happy = chosen.filter(({ tone }) => tone === 'happy').sort((one, other) => other.weight - one.weight).slice(0, happyInRow * (others.length + 1));
      return this.inOrder(happy, others);
    }

    // The happy ones stand in the gaps between the others, and the heaviest of them is the last one of all.
    inOrder(happy, others) {
      const waiting = [...happy].reverse();
      const between = [...others].sort((one, other) => one.weight - other.weight);
      return [...between, null].flatMap((other, i) => {
        const room = Math.floor((happy.length + i) / (others.length + 1));
        return [...waiting.splice(0, room), ...(other ? [other] : [])];
      });
    }

    // ---- what is shown and read
    // The page was perhaps closed in between, so what was chosen for a book stays.
    forBook(book) {
      const known = this.books.find((one) => one.book === book);
      if (known) return this.readable(known);
      const told = this.choose(book).map(({ key, name, face }) => ({ key, name, face }));
      if (told.length < FATE_RULES.least) return [];
      const next = { book, day: kingdom.day, told };
      this.books = [...this.books, next];
      return this.readable(next);
    }

    // Whoever is not in the game any more is left out.
    readable({ told }) {
      return told.filter(({ key }) => FATES.has(key)).map((one) => {
        const { stage, did, became, tone } = FATES.get(one.key);
        const request = this.requestOf(one.face);
        return { ...one, tone, stage, person: request?.look ? { id: `fate-${one.face}`, look: request.look } : null, did: this.named(did, one.name), became: this.named(became, one.name) };
      });
    }

    requestOf(face) {
      return face.includes('#') ? kingdom.part('so-far').requestOf(face) : specials.requestOf({ id: SPECIAL + face });
    }

    named(text, name) {
      return text.replaceAll('{name}', name).replaceAll('{child}', kingdom.part('child')?.childName ?? '');
    }

    textOf({ key, name }) {
      const { did, became } = FATES.get(key) ?? { did: '', became: '' };
      return this.named(`${did} ${became}`, name);
    }

    get lastTexts() {
      return (this.books.at(-1)?.told ?? []).map((one) => this.textOf(one));
    }

    // On the page of the reign in the king's book, the newest first.
    writeOn(page) {
      this.books.toReversed().forEach(({ book, told }) => {
        const list = document.createElement('section');
        list.className = 'fates-read';
        const title = document.createElement('h4');
        title.textContent = `What became of them, book ${book}`;
        list.append(title, ...told.map((one) => {
          const line = document.createElement('p');
          line.textContent = this.textOf(one);
          return line;
        }));
        page.append(list);
      });
    }

    // For the tests: all people and their lines.
    get people() {
      return PEOPLE;
    }
  }

  if (!dailyKingdom) kingdom.add('fates', new Fates());
}
