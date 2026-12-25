// People who ask in a way of their own. The two buttons stay, but the game around them is another one each time, and everybody has one
// law that the king finds out after two or three visits:
//   Bartolo Thrice   a no makes him cheaper, but one no too many and he goes. His three hats sink, and his foot taps
//   Count Presto     a fuse burns along the bubble, and silence is a yes
//   Etta Andalso     has one more wish after every yes. At four fingers she is content, after that she is greedy
//   Pim              whoever waits before he answers hears what it is really about
//   Ambassador Bob   when his hat sits on his foot, yes is no and no is yes
//   Nobody           looks like a guest whom the king has helped, but one thing is wrong with him
//   Yorick Yawn      falls asleep before he has said it. He gets what he dreams of at the moment of the yes
//   Madame Gavel     yes is a higher bid. When she sells for the king, no is waiting. Who has had enough looks at the door
//   Little Rufus     does what the king did with his last three guests
//   Barney Elbow     pushes himself in front of somebody. After a no he stands there again as the last one of the day
//   Long Ambassador  two children in one coat. The belly does not lie
//   Double Dora      double or nothing, as long as the box shines
// What they say and what it moves stands in court/words/ways.js, how they look in ways-looks.js, and what burns, dreams and waits is
// in ways-scene.js.
//
// A request may have these fields, and none of them is only for the people here:
//   follow(accepted)   the next request of the same visitor, or null when he goes. Only his first one counts as a guest of the day
//   isStep             it is such a later one
//   haste              so many times faster his words appear
//   moods              { yes, no }: how he takes the answer, when it is not happy and sad
//   lookAfter          { yes, no }: how he looks after the answer
//   fuse               { seconds, isYes, words }: when it has burnt down he answers for the king, and says these words
//   patience           { seconds, next() }: when the king has not answered for so long he goes on with another request
//   dreams             [{ thing, seconds }] in turns, and dreamOf(thing) puts it into the request
//   nerves             from 0 to 1: how much his foot taps
//   bidder             'hopes' or 'leaves': what the next one in the queue does
//   rattles            a box with something in it
//   runs               he is gone faster than anybody else
{
  const FIRST_DAY = 4;
  const RETURN_AFTER = 11; // days until the same one may come again
  const REMEMBERED = { guests: 24, days: 9, answers: 3 };
  const LONGEST_NAME = 20; // letters; a longer one does not fit into the news
  const REAL_ONES = 1 / 3; // so often it is no changeling
  const FLAWS = ['tail', 'letter', 'shadow'];
  const NOBODYS_THINGS = ['gold', 'bread', 'wood'];
  const FUSE = { usual: 18, short: 12 }; // seconds
  const PATIENCE = 5; // seconds
  const SHAKES = [0, 1, 1, 2, 2, 3, 3]; // how often the box of Dora may be shaken before it is empty
  const PAGE_SIGNS = { '+': { side: 'right' }, '&': { name: 'His Belly' } };

  // ---- the texts: name of a visit -> { row, pages, buttons, endings, silence }
  function readPage(text) {
    const [, sign, act, words] = /^([+&])?\s*(?:\((\w+)\))?\s*(.*)$/.exec(text);
    return { side: 'left', ...PAGE_SIGNS[sign], words, ...(act && { selfAct: act }) };
  }

  function readWays(texts) {
    const rows = readWeights(texts);
    const visits = new Map([...rows].map(([id, row]) => [id, { row, pages: [], buttons: null, endings: null, silence: '' }]));
    let visit = null;
    texts.flatMap((text) => text.split('\n')).forEach((line) => {
      const cells = line.slice(1).split('|').map((cell) => cell.trim());
      if (line[0] === '#') visit = visits.get(cells[0]);
      else if (line[0] === '<') visit.pages = cells.map(readPage);
      else if (line[0] === '*') visit.buttons = { yes: cells[0], no: cells[1] };
      else if (line[0] === '@') visit.endings = { yes: cells[0], no: cells[1] };
      else if (line[0] === '%') [visit.silence] = cells;
    });
    return visits;
  }
  const VISITS = readWays(WAY_TEXTS);
  const stepsOf = (visit) => { let count = 1; while (VISITS.has(`${visit}+${count + 1}`)) count += 1; return count; };

  // What comes of an answer that ends a visit stands under its first question, unless a later one has a row of its own.
  function rowOf(visit, name, isGoingOn) {
    const { [name]: own, [visit]: first } = { [visit]: VISITS.get(visit).row, [name]: VISITS.get(name).row };
    const row = { ...own, later: { yes: [], no: [] }, atOnce: {} };
    ['yes', 'no'].filter((answer) => !isGoingOn(answer)).forEach((answer) => {
      const source = own.later[answer].length > 0 || own.atOnce[answer] ? own : first;
      row.later[answer] = source.later[answer];
      if (source.atOnce[answer]) row.atOnce[answer] = source.atOnce[answer];
    });
    return row;
  }

  // Everybody is his row laid over his person.
  const laid = (row, request) => Object.assign(request, courtScales.layerOf(row, request));

  // ================================================================ who they are
  // story: his visits in this order, ever: what he asks afterwards, in turns. hello: how he begins from his second visit on, before he says what
  // happened the last time. opens: his own first bubble is dropped for it. extra(): what the name of a saved visit has to keep.
  // add(request, { visit, step, steps, extra }) puts on what is his own.
  const goodGuess = () => SHAKES[Math.floor(Math.random() * SHAKES.length)];
  const BOB_TURNED = ['gold', 'bridge', 'army', 'apples'];
  const GAVEL_BUYS_FOR_KING = ['goat', 'boat', 'hat']; // there she sells what is his
  const FINGERS_SO_FAR = { garden: [0, 1, 2, 3, 4], school: [0, 1, 3, 4], party: [0, 1, 2, 4], shop: [0, 2, 4] };
  const DREAMS = {
    gate: [['coin', 5], ['loaf', 6]], stairs: [['log', 5], ['coin', 5], ['bed', 5]], story: [['loaf', 4], ['coin', 4], ['goose', 4]], wife: [['goose', 4], ['log', 4], ['coin', 4], ['bed', 4]],
  };
  const PUSHED = {
    baker: { name: 'Wanda the Baker', voice: 'henny', tone: -1, look: WAY_LOOKS.baker() },
    doctor: { name: 'Nurse Olive', voice: 'marla', tone: 1, look: WAY_LOOKS.nurse() },
    twin: { name: 'Bonny Elbow', voice: 'henny', tone: 2, look: WAY_LOOKS.bonny() },
  };
  const WAY_PEOPLE = {
    bartolo: {
      name: 'Bartolo Thrice', voice: 'gus', tone: 1.4, mark: 'pouch', hello: 'I am Bartolo, the trader.', story: ['kettle', 'carpet', 'dog', 'bell', 'donkey'], ever: ['boots', 'lamp'], goesOn: () => 'no',
      add(request, { visit, step, steps }) {
        const nerves = (step - 1) / (steps - 1);
        Object.assign(request, { nerves, look: WAY_LOOKS.bartolo(`${visit}-${Math.round(nerves * 3)}`), ...(nerves === 1 && { moods: { no: 'furious' } }) });
      },
    },
    presto: {
      name: 'Count Presto', voice: 'quill', tone: 3, rank: 'noble', mark: 'whoosh', haste: 1.6, hello: 'Count Presto again! Quick!', story: ['builders', 'guards', 'ship', 'wedding', 'meadow'], ever: ['gate', 'horse'],
      add(request, { visit, text }) {
        const isGift = visit === 'ship';
        Object.assign(request, { look: WAY_LOOKS.presto(), fuse: { seconds: isGift ? FUSE.short : FUSE.usual, isYes: !isGift, words: text.silence } });
      },
    },
    etta: {
      name: 'Etta Andalso', voice: 'agatha', tone: 2, hello: 'It is me, Etta.', story: ['garden', 'school', 'party'], ever: ['shop'], goesOn: () => 'yes', isFirstAnswerKept: true,
      add(request, { visit, step }) { request.look = WAY_LOOKS.etta(FINGERS_SO_FAR[visit][step - 1]); },
    },
    pim: {
      name: 'Pim', voice: 'child', tone: 2, hello: 'Hello. It is Pim.', story: ['button', 'chair', 'song', 'dog'], ever: ['apple', 'shoe'],
      add(request, { visit, name }) {
        request.look = WAY_LOOKS.pim();
        request.patience = { seconds: PATIENCE, next: () => ways.lateRequest(request, `${name}-${visit}+late`) };
      },
    },
    bob: {
      name: 'Ambassador Bob', voice: 'basil', tone: 3, rank: 'court', hello: 'Bob from Backwards.', story: ['gold', 'bridge', 'bread', 'army', 'crown'], ever: ['apples', 'horse'],
      add(request, { visit }) {
        const isTurned = BOB_TURNED.includes(visit);
        Object.assign(request, { look: WAY_LOOKS.bob(isTurned ? 'foot' : 'head'), ...(isTurned && { moods: { yes: 'sad', no: 'happy' } }) });
      },
    },
    nobody: {
      name: 'Nobody', voice: 'stranger', story: ['more', 'lost'], ever: ['more', 'lost'], isSecret: true,
      extra: (present, day, seen) => ways.chooseFace(present, day, seen), add: (request, details) => ways.wearFace(request, details),
    },
    yorick: {
      name: 'Old Yorick Yawn', voice: 'ambrose', tone: -2, haste: 0.8, hello: 'I am Yorick, the old guard.', story: ['gate', 'stairs', 'story', 'wife'], ever: ['stairs', 'story', 'wife'],
      add(request, { visit, row }) {
        const base = { ...request };
        request.look = WAY_LOOKS.yorick();
        request.dreams = DREAMS[visit].map(([thing, seconds]) => ({ thing, seconds }));
        request.dreamOf = (thing) => {
          const { row: dream } = VISITS.get(`yorick-any+${thing}`);
          const both = { ...row, yes: dream.yes, thanks: dream.thanks, later: { yes: dream.later.yes, no: row.later.no }, atOnce: { ...row.atOnce, yes: dream.atOnce.yes } };
          if (!dream.atOnce.yes) delete both.atOnce.yes;
          Object.assign(request, { news: undefined }, courtScales.layerOf(both, base));
        };
        request.dreamOf(request.dreams[0].thing);
      },
    },
    gavel: {
      name: 'Madame Gavel', voice: 'lilac', tone: -2, rank: 'court', mark: 'gavel', hello: 'Madame Gavel is here.', story: ['picture', 'goat', 'chest', 'boat'], ever: ['clock', 'hat'], goesOn: (visit) => (GAVEL_BUYS_FOR_KING.includes(visit) ? 'no' : 'yes'),
      add(request, { step, steps }) { Object.assign(request, { look: WAY_LOOKS.gavel(), ...(step > 1 && { bidder: step === steps ? 'leaves' : 'hopes' }) }); },
    },
    rufus: {
      name: 'Little King Rufus', voice: 'child', tone: 4, rank: 'noble', hello: 'It is me, King Rufus!', story: ['nursery', 'market'], ever: ['market'], add: (request, details) => ways.copyKing(request, details),
    },
    barney: {
      name: 'Barney Elbow', voice: 'bear', tone: 2, hello: 'Barney again!', story: ['baker', 'doctor', 'twin'], ever: ['baker', 'doctor', 'twin'], opens: true,
      add(request, { visit }) {
        request.look = WAY_LOOKS.barney();
        if (visit === 'late') return;
        Object.assign(request, { partner: PUSHED[visit], isQuarrel: true, loserMood: 'furious' });
      },
    },
    long: {
      name: 'Long Ambassador', voice: 'child', tone: -3, rank: 'court', hello: 'The Long Ambassador again.', story: ['treaty', 'war', 'home', 'tax'], ever: ['tax', 'war'], opens: true,
      add(request, { visit }) { Object.assign(request, { look: WAY_LOOKS.long(), ...(visit === 'treaty' && { lookAfter: { no: WAY_LOOKS.children() } }) }); },
    },
    dora: {
      name: 'Double Dora', voice: 'hazel', tone: 3, mark: 'pouch', hello: 'Double Dora again!', story: ['box'], ever: ['again'], extra: goodGuess, goesOn: () => 'yes',
      add(request, { visit, step, extra }) { ways.fillBox(request, { visit, step, shakes: Number(extra) }); },
    },
  };
  const LATE = 'barney-late';

  class Ways {
    constructor() {
      this.example = {
        people: listed({ last: wholeFrom(0), seen: wholeFrom(0), said: '', end: '' }), count: wholeFrom(0), wasReturn: false, heardOut: maybe(''),
        guests: [{ id: '', name: '', day: wholeFrom(0), thing: '', amount: wholeFrom(1) }], answers: [false], lateDay: wholeFrom(0),
      };
      this.people = {}; // name -> { last: the day, seen: how many visits, said: the last of them, end: the answer to it }
      this.count = 0; // of all visits
      this.wasReturn = false; // the last one had been here before
      this.guests = []; // whom the king has helped: Nobody can play them
      this.answers = []; // the last three
      this.lateDay = 0; // on this day somebody who was sent to the end of the queue has one more place
      this.heardOut = ''; // the visit of a shy one who has said everything by now, and still waits for his answer
    }

    // ---- who comes
    next(present, day) {
      const names = Object.keys(WAY_PEOPLE).filter((name) => !present.includes(WAY_PEOPLE[name].name));
      const waited = (name) => day - (this.people[name]?.last ?? 0);
      const fresh = names.filter((name) => !this.people[name]).slice(0, 2); // the first ones in their order, but not in every kingdom the same
      const again = names.filter((name) => this.people[name] && waited(name) >= RETURN_AFTER).sort((one, other) => waited(other) - waited(one));
      if (Math.random() < 0.4) fresh.reverse();
      const choices = this.wasReturn ? [...fresh, ...again] : [...again, ...fresh];
      for (const name of choices) {
        const visit = this.nextVisitOf(name);
        const extra = WAY_PEOPLE[name].extra?.(present, day, this.people[name]?.seen ?? 0);
        if (extra !== null) return this.requestOf(`${name}-${visit}${extra === undefined ? '' : `~${extra}`}`);
      }
      return null;
    }

    nextVisitOf(name) {
      const { story, ever } = WAY_PEOPLE[name];
      const seen = this.people[name]?.seen ?? 0;
      return seen < story.length ? story[seen] : ever[(seen - story.length) % ever.length];
    }

    // "bartolo-kettle", or "dora-box~2" with what else has to be known of this visit.
    requestOf(id) {
      const [start, ...rest] = id.split('~');
      const [name, visit] = start.split('-');
      if (!Object.hasOwn(WAY_PEOPLE, name) || !VISITS.has(start)) return null;
      const request = this.stepOf({ id, name, visit, step: 1, extra: rest.join('~') });
      return id === this.heardOut && request.patience ? request.patience.next() : request; // after a reload he does not begin again
    }

    // Every question of a visit is a request of its own. After the last one follow() says null.
    stepOf({ id, name, visit, step, extra }) {
      const { hello, story, ever, goesOn, extra: chooseExtra, add, opens, isSecret, isFirstAnswerKept, ...person } = WAY_PEOPLE[name];
      const first = `${name}-${visit}`;
      const steps = stepsOf(first);
      const own = step === 1 ? first : `${first}+${step}`;
      const isGoingOn = (answer) => step < steps && goesOn?.(visit) === answer;
      const row = rowOf(first, own, isGoingOn);
      const text = VISITS.get(own);
      const request = { ...person, id: specialId('way', id), look: {}, answers: VISITS.get(first).buttons ?? undefined, ...(step > 1 && { isStep: true }) };
      laid(row, request);
      if (steps > 1) request.follow = (accepted) => (isGoingOn(accepted ? 'yes' : 'no') ? this.stepOf({ id, name, visit, step: step + 1, extra }) : null);
      add(request, { name, visit, step, steps, extra, row, text });
      const pages = request.pages ?? text.pages;
      request.dialogue = [...(step === 1 && id !== LATE ? this.opening(name, pages) : pages), { side: 'left', words: request.words }];
      return request;
    }

    // Whoever comes again says first who he is, and how it ended the last time.
    opening(name, pages) {
      const { hello, opens, isSecret } = WAY_PEOPLE[name];
      const { said, end } = this.people[name] ?? {};
      const ending = said && VISITS.get(said)?.endings?.[end];
      if (!ending || isSecret) return pages;
      return [{ side: 'left', words: `${hello} ${ending}` }, ...(opens ? pages.slice(1) : pages)];
    }

    // ---- Pim: the king has waited, so he hears more. It is still the same question of the day.
    lateRequest(early, name) {
      const { row, pages } = VISITS.get(name);
      const { patience, ...request } = early;
      this.heardOut = request.id.slice(specialId('way', '').length);
      laid(row, Object.assign(request, { news: undefined }));
      request.dialogue = [...pages, { side: 'left', words: row.words }];
      return request;
    }

    // ---- Dora: "shakes" times there is still something in the box.
    fillBox(request, { visit, step, shakes }) {
      const isFull = step <= shakes;
      const nameOf = (number) => (number === 1 ? `dora-${visit}` : `dora-any+${number}`);
      const { row: own } = VISITS.get(nameOf(step));
      const { row: lost } = VISITS.get('dora-any+lost');
      const both = { ...own, later: { yes: [], no: [] }, atOnce: { no: VISITS.get(`dora-${visit}`).row.atOnce.no } };
      if (!isFull) Object.assign(both, { yes: lost.yes, thanks: lost.thanks, atOnce: { ...both.atOnce, yes: lost.atOnce.yes } });
      laid(both, Object.assign(request, { news: undefined, look: WAY_LOOKS.dora(isFull ? 'shines' : 'dull'), rattles: isFull }));
      request.moods = { no: 'happy', ...(!isFull && { yes: 'sad' }) };
      request.follow = (accepted) => {
        if (!accepted || !isFull) return null;
        const next = { ...request, isStep: true, words: undefined, thanks: undefined, sorry: undefined };
        this.fillBox(next, { visit, step: step + 1, shakes });
        next.dialogue = [{ side: 'left', words: next.words }];
        return next;
      };
    }

    // ---- Rufus: what the king did with the last three. It is only known when nobody stands before him any more, see answered().
    copyKing(request, { visit }) {
      const { pages, row } = VISITS.get(`rufus-${visit}`);
      const { row: deed } = VISITS.get(`rufus-any+${this.answers.filter(Boolean).length}`);
      const said = asSentence(`${this.answers.map((accepted) => (accepted ? 'yes' : 'no')).join(', ')}!`);
      laid({ ...deed, id: row.id, words: deed.words.replace('{said}', said) }, Object.assign(request, { news: undefined, look: WAY_LOOKS.rufus() }));
      request.pages = pages.map((page) => ({ ...page, words: page.words.replace('{said}', said) }));
      request.copyAgain = () => {
        this.copyKing(request, { visit });
        request.dialogue = [...this.opening('rufus', request.pages), { side: 'left', words: request.words }];
      };
    }

    // ---- Nobody: "tail~ben-the-carpenter" is his flaw, and the guest whom he plays. "real" is that guest himself.
    chooseFace(present, day, seen) {
      const canBePlayed = ({ id, name, day: helpedOn }) => {
        const look = kingdom.audience.personOf(id)?.look;
        return look && !look.animal && !look.members && !present.includes(name) && day - helpedOn <= REMEMBERED.days && day > helpedOn;
      };
      const faces = this.guests.filter(canBePlayed);
      if (faces.length === 0) return null;
      const face = faces[Math.floor(Math.random() * faces.length)];
      const isReal = seen > 0 && Math.random() < REAL_ONES; // the first one is always a false one
      return `${isReal ? 'real' : FLAWS[seen === 0 ? 0 : Math.floor(Math.random() * FLAWS.length)]}~${face.id}`;
    }

    wearFace(request, { visit, extra }) {
      const [flaw, ...rest] = extra.split('~');
      const id = rest.join('~');
      const guest = this.guests.find((other) => other.id === id) ?? { id, name: request.name, thing: 'bread', amount: 5 };
      const person = kingdom.audience.personOf(id);
      const isReal = flaw === 'real';
      const { row, pages } = VISITS.get(`nobody-${visit}${isReal ? '+real' : ''}`);
      const filled = (words) => words.replaceAll('{real}', guest.name).replaceAll('{thing}', guest.thing);
      const told = (outcome) => ({ ...outcome, news: filled(outcome.news) });
      const played = {
        ...row, isExact: true, yes: { [guest.thing]: -guest.amount }, words: filled(row.words), thanks: filled(row.thanks),
        later: { yes: row.later.yes.map(told), no: row.later.no.map(told) },
      };
      const { voice, tone, rank } = person ?? {};
      const name = flaw === 'letter' ? misspelt(guest.name) : guest.name;
      laid(played, Object.assign(request, { news: undefined, name, voice, tone, rank, look: person?.look ?? WAY_LOOKS.nobody() }));
      request.pages = pages.map((page) => ({ ...page, words: filled(page.words) }));
      if (isReal) return;
      Object.assign(request, { look: person ? WAY_LOOKS.playedBy(person.look, flaw) : WAY_LOOKS.nobody(), lookAfter: { no: WAY_LOOKS.nobody() }, moods: { no: 'furious' }, runs: true });
    }

    // ---- what happens in the hall
    answered(request, accepted, differences) {
      if (isSpecial(request) && specialKind(request) === 'way') this.noteVisit(request, accepted);
      else this.noteAnswer(request, accepted, differences);
      kingdom.game.queue.visitors.forEach(({ request: other }) => other.copyAgain?.());
    }

    noteVisit(request, accepted) {
      const id = request.id.slice(specialId('way', '').length);
      const [said] = id.split('~');
      const [name] = said.split('-');
      if (id === LATE) return;
      if (id === this.heardOut) this.heardOut = '';
      const { last, seen } = this.people[name] ?? { last: 0, seen: 0 };
      this.wasReturn = last > 0;
      this.count += 1;
      this.people[name] = { last: kingdom.day, seen: seen + 1, said, end: accepted ? 'yes' : 'no' };
      if (name === 'barney' && !accepted && !said.endsWith('twin')) this.sendToTheEnd();
    }

    noteAnswer(request, accepted, differences) {
      this.answers = [...this.answers, accepted].slice(-REMEMBERED.answers);
      const { id, name } = request;
      const isKnown = !isSpecial(request) && !isVillager(request) && !isOfTheRealm(request) && !request.partner && !String(id).startsWith('place:');
      const given = differences.filter(({ key, difference }) => NOBODYS_THINGS.includes(key) && difference < 0);
      if (!accepted || !isKnown || given.length === 0 || name.length > LONGEST_NAME) return;
      const [{ key: thing, difference }] = given;
      this.guests = [...this.guests.filter((guest) => guest.id !== id), { id, name, day: kingdom.day, thing, amount: -difference }].slice(-REMEMBERED.guests);
    }

    // The rest of what an answer does, see answered() in rank.js. The evening shows the last answer and everything that was moved.
    wentOn(request, accepted, differences) {
      const outcomes = request.court?.later[accepted ? 'yes' : 'no'] ?? [];
      const known = isSpecial(request) ? this.people[request.id.split(':')[2].split('-')[0]] : null;
      const ofToday = answersOfDay.list.at(-1);
      if (known && !WAY_PEOPLE[known.said.split('-')[0]].isFirstAnswerKept) known.end = accepted ? 'yes' : 'no';
      kingdom.game.today.at(-1).accepted = accepted;
      if (ofToday) {
        differences.forEach(({ key, difference }) => { ofToday.moved[key] = (ofToday.moved[key] ?? 0) + difference; });
        ofToday.isOpen = ofToday.isOpen || outcomes.length > 0;
      }
      if (outcomes.length > 0) court.expect(request, outcomes);
      court.watchMood();
      courtPlate.show();
    }

    // ---- Barney at the end of the queue. The day gets one more place for him.
    sendToTheEnd() {
      const { game, audience, day } = kingdom;
      const isChosen = audience.day > day; // people of tomorrow stand behind the last one of today already
      if (isChosen && !(game.queue instanceof Queue)) return; // a kingdom without a picture
      this.lateDay = day;
      if (!(game.queue instanceof Queue)) return;
      if (isChosen) this.standBehindTheLast(game.queue, game.decisionsWanted - game.decisions);
      game.queue.guestsLeft += 1;
      game.decisionsWanted = audience.countOf(day);
      game.showDay();
    }

    // The last one of tomorrow goes out again for a moment, so that the queue stays as long as it was.
    standBehindTheLast(queue, stillToCome) {
      const tomorrow = queue.visitors.pop();
      kingdom.audience.returning.unshift(tomorrow.request);
      queue.visitors.splice(1 + stillToCome, 0, new Visitor(this.requestOf(LATE), QUEUE_ENTRANCE.x, QUEUE_ENTRANCE.y));
    }

    extraPlaces(day) {
      return this.lateDay === day ? 1 : 0;
    }

    callerAt(day, place, count) {
      return this.extraPlaces(day) > 0 && place === count - 1 ? this.requestOf(LATE) : null;
    }

    // ---- what is saved
    moved(difference) {
      const shifted = (day) => Math.max(0, day + difference);
      Object.values(this.people).forEach((person) => { person.last = shifted(person.last); });
      this.guests.forEach((guest) => { guest.day = shifted(guest.day); });
      this.lateDay = 0;
    }

    pack() {
      const { people, count, wasReturn, heardOut, guests, answers, lateDay } = this;
      return { people, count, wasReturn, heardOut, guests, answers, lateDay };
    }

    unpack({ people, count, wasReturn, heardOut = '', guests, answers, lateDay }) {
      const known = Object.fromEntries(Object.entries(people).filter(([name]) => Object.hasOwn(WAY_PEOPLE, name)));
      Object.assign(this, { people: known, count, wasReturn, heardOut, guests: guests.filter(({ thing }) => NOBODYS_THINGS.includes(thing)), answers: answers.slice(-REMEMBERED.answers), lateDay });
    }
  }

  // One letter of the name is another one: Ben, Bin.
  function misspelt(name) {
    const other = { a: 'o', e: 'i', i: 'e', o: 'a', u: 'o' };
    const at = [...name].findIndex((letter, i) => i > 0 && other[letter]);
    return at < 0 ? `${name}h` : `${name.slice(0, at)}${other[name[at]]}${name.slice(at + 1)}`;
  }

  const ways = kingdom.add('ways', new Ways());
  Object.assign(ways, { texts: VISITS, all: WAY_PEOPLE }); // for the tests
  SPECIALS.way = {
    from: FIRST_DAY, regularPlace: true,
    get every() { return ways.count % 3 === 2 ? 3 : 2; },
    next: (present, day) => (ways.answers.length < REMEMBERED.answers ? null : ways.next(present, day)),
    requestOf: (name) => ways.requestOf(name),
  };
}
