// The king's album. The chronicle keeps the dates and the answers. Here we keep the last line and the page corners.
{
  const GROUPS = {
    today: 'Old friends', crafts: 'Crafts', village: 'Village', court: 'Court', animals: 'Animals',
    special: 'Odd folk', travellers: 'Travellers', tales: 'Tales', townsfolk: 'Town', creatures: 'Creatures',
    stories: 'Stories', seasons: 'Seasons', secret: 'Secrets', builders: 'Builders', visitors: 'Visitors', wonders: 'Wonders',
  };
  const HONOURS = [
    [25, 'A golden edge for the book'], [50, 'Friend of the Village'], [100, 'Keeper of a Hundred Names'],
    [150, 'King of the Open Door'], [200, 'Friend of the Whole Kingdom'],
  ];
  const ON_PAGE = 12;
  const make = (tag, style, text = '') => {
    const element = document.createElement(tag);
    element.className = style;
    element.textContent = text;
    return element;
  };
  const button = (label, action) => {
    const part = make('button', 'answer');
    part.type = 'button';
    part.append(make('span', 'face', label));
    part.addEventListener('click', () => {
      sound.play('scroll', { volume: 0.3 });
      action();
    });
    return part;
  };
  const sign = (rows, ramp) => {
    const layer = new PixelLayer(11, 11);
    layer.outlined((part) => part.map(rows, { x: ramp[2], X: ramp[3], o: '#fff3cf' }, 1, 1));
    return pictureOf(layer);
  };
  const heart = sign(['.XX...XX.', 'XoXX.XXXX', 'XoXXXXXXx', 'XXXXXXXxx', '.XXXXXxx.', '..XXXxx..', '...Xxx...', '....x....'], PALETTE.red);
  const bolt = sign(['...XXXXX.', '..XXXXx..', '..XXXx...', '.XXXXXXX.', '.xxxXXx..', '...XXx...', '...Xx....', '..Xx.....', '..x......'], PALETTE.gold);
  const crown = sign(['....X....', 'X...o...X', 'XX.XXX.XX', 'XoXXXXXoX', 'XXXXxXXXX', '.xxxxxxx.', '.XXXXXXX.'], PALETTE.gold);
  const answerLine = ({ yes, no }) => {
    const times = (n) => n === 1 ? 'once' : n + ' times';
    return 'You said yes ' + times(yes) + ' and no ' + times(no) + '.';
  };

  // Each photograph has a painted backdrop, a little shadow and four folded corners.
  class Photograph {
    constructor(person, known) {
      this.person = person;
      this.known = known;
      const { name, look } = person;
      const { front, back, height } = figureOf(look);
      const size = Math.max(34, height + 6, front + back + 6);
      this.layer = new PixelLayer(size, size);
      this.middle = Math.round((size + back - front) / 2);
      this.floor = size - 4;
      this.paper = new PixelLayer(size, size);
      const { plaster, warm, gold } = PALETTE;
      const paint = known ? [plaster, PALETTE.teal, PALETTE.rose, PALETTE.blue][name.length % 4] : warm;
      this.paper.rect(0, 0, size, size, paint[known ? 4 : 3]);
      this.paper.rect(0, size - 7, size, 7, paint[known ? 3 : 2]);
      this.paper.rect(0, size - 2, size, 2, paint[known ? 2 : 1]);
      for (let i = 0; i < 12; i += 1) {
        const x = Math.floor(noiseAt(i, name.length) * size);
        const y = Math.floor(noiseAt(i, size) * (size - 7));
        this.paper.rect(x, y, i % 3 ? 1 : 2, 1, paint[known ? 3 : 2]);
      }
      drawShadow(this.paper, size / 2, this.floor, Math.max(7, (front + back) / 3));
      this.corners = new PixelLayer(size, size);
      const paper = known ? gold : plaster;
      for (let y = 0; y < 5; y += 1) {
        const length = 5 - y;
        for (const top of [y, size - y - 1]) {
          this.corners.rect(0, top, length, 1, paper[4]);
          this.corners.rect(size - length, top, length, 1, paper[3]);
          this.corners.dot(length - 1, top, paper[1]);
          this.corners.dot(size - length, top, paper[1]);
        }
      }
      this.draw();
    }

    draw(pose = STANDING, sink = 0) {
      const { look } = this.person;
      const { layer, paper, corners, middle, floor } = this;
      layer.clear();
      stampPerson(layer, personSprite(look, pose, false, 1), middle, floor, { sink });
      if (!this.known) {
        layer.context.globalCompositeOperation = 'source-in';
        layer.rect(0, 0, layer.width, layer.height, PALETTE.warm[0]);
      }
      layer.context.globalCompositeOperation = 'destination-over';
      layer.stamp(paper);
      layer.context.globalCompositeOperation = 'source-over';
      layer.stamp(corners);
    }
  }

  function clue(person) {
    if (person.riddle) return person.riddle;
    const need = GUEST_NEEDS[person.id] ?? person.needs;
    if (need?.startsWith('season-')) return 'Look for me in ' + need.slice(7) + '.';
    const place = Object.values(PLACES).find(({ fact }) => fact && fact === need);
    if (place) return 'I come when the ' + place.title.toLowerCase() + ' is open.';
    if (person.group === 'stories') return 'Turn a page in a story and you may find me.';
    if (person.group === 'builders') return 'I have plans for a new place on your map.';
    if (person.look.animal) return 'I left my shoes at home. All of them.';
    if (person.kind === 'gamble') return 'Even I do not know how my visit will end.';
    if (person.kind === 'collector') return 'Keep a little space on your shelf for me.';
    if (person.rank === 'noble') return 'My name takes up half the invitation.';
    const change = person.quest?.change ?? {};
    if (change.wood < 0) return 'Have you got a few logs to spare?';
    if (change.bread < 0) return 'I can smell your bread from the gate.';
    if (change.gold < 0) return 'I hope your purse is feeling heavy.';
    if (change.people > 0) return 'You may need a few more chairs after my visit.';
    return 'Listen for footsteps from the ' + (person.group === 'court' ? 'palace.' : 'village.');
  }

  // Yes and no are different in shape as well as colour. Each square belongs to one chapter.
  function squares(answers, left) {
    const row = make('span', 'album-squares');
    row.setAttribute('role', 'img');
    row.setAttribute('aria-label', [...answers, left ? left + ' to come' : ''].filter(Boolean).join(', '));
    answers.forEach((answer) => row.append(make('i', answer)));
    for (let i = 0; i < left; i += 1) row.append(make('i', ''));
    return row;
  }

  class Album {
    constructor() {
      this.people = new Map();
      this.prints = new Map();
      this.lines = {};
      this.seen = new Set();
      this.visitors = []; // requests of those who are in no list, like an envoy; their faces are made from them again
      this.example = { seen: [''], lines: listed({ words: '', news: '' }), visitors: maybe(['']) };
      kingsBook.addPage({ id: 'guests', title: 'Guests', order: 1, hasNews: () => this.hasNews, show: (page, foot) => this.open(page, foot) });
      kingsBook.addPage({ id: 'stories', title: 'Stories', order: 2, show: (page) => this.stories(page) });
    }

    add(person, group) {
      if (!person?.name || !person.look) return;
      const key = idOf(person.name);
      if (!this.people.has(key)) this.people.set(key, { ...person, key, group });
    }

    start() {
      kingdom.audience.guestBook.guests.forEach((person, id) => {
        const group = GUEST_NEEDS[id]?.startsWith('season-') ? 'seasons' : person.group;
        this.add({ ...person, ...CAST_VOICES[id] }, group);
      });
      if (typeof SECRET_GUESTS !== 'undefined') Object.values(SECRET_GUESTS).forEach((guest) => this.add(guest, 'secret'));
      ROOM_BUILDERS.forEach(({ person }) => this.add(person, 'builders'));
      kingdom.storybook.chapters.forEach((chapter) => this.add(chapter, 'stories'));
      kingdom.storybook.regulars.forEach((request) => this.add(request, 'stories'));
      Object.values(NEW_PEOPLE).forEach((person) => this.add(person, 'stories'));
      this.visitors.forEach((id) => this.add(specials.requestOf({ id }), 'visitors'));
      this.met = [...this.people.values()].filter((person) => this.past(person)).length;
      this.hasNews = [...this.people.values()].some((person) => this.past(person) && !this.seen.has(person.key));
    }

    past({ key, id }) {
      return chronicle.people[key] ?? chronicle.people[id];
    }

    answered(request, accepted) {
      if (isVillager(request)) return;
      const key = idOf(request.name);
      if (!this.people.has(key) && isSpecial(request)) this.visitors.push(request.id);
      this.add(request, 'visitors');
      const person = this.people.get(key);
      if (!person) return;
      const past = this.past(person);
      if (past && past.yes + past.no === 1) {
        this.hasNews = true;
        this.met += 1;
        const honour = HONOURS.find(([at]) => at === this.met);
        if (honour) kingdom.places.announce(this.met + ' guests! ' + honour[1], { isKept: true });
      }
      const news = request.news?.[accepted ? 'yes' : 'no'] ?? (accepted ? request.thanks : request.sorry);
      this.lines[key] = { words: request.words, news };
    }

    pack() {
      return { seen: [...this.seen], lines: this.lines, visitors: this.visitors };
    }

    unpack({ seen, lines, visitors = [] }) {
      this.seen = new Set(seen);
      this.lines = lines;
      this.visitors = visitors;
    }

    open(page, foot) {
      this.page = page;
      this.foot = foot;
      this.fresh = new Set();
      for (const person of this.people.values()) {
        if (!this.past(person) || this.seen.has(person.key)) continue;
        this.fresh.add(person.key);
        this.seen.add(person.key);
      }
      this.hasNews = false;
      this.group = '';
      this.number = 0;
      this.page.classList.toggle('is-gold', this.met >= 25);
      kingsBook.leavePage = () => { this.portrait = null; };
      this.spread();
    }

    spread() {
      this.portrait = null;
      const count = this.met + ' of ' + this.people.size + ' met';
      kingsBook.note.textContent = count;
      const title = HONOURS.filter(([at]) => this.met >= at).at(-1)?.[1];
      if (title) {
        const award = make('small', 'album-title', title);
        award.insertAdjacentHTML('afterbegin', crown);
        kingsBook.note.append(award);
      }
      const all = [...this.people.values()];
      const order = (person) => this.fresh.has(person.key) ? 2 : this.past(person) ? 1 : 0;
      const list = all.filter(({ group }) => !this.group || group === this.group);
      list.sort((a, b) => order(b) - order(a) || (this.past(b)?.last ?? 0) - (this.past(a)?.last ?? 0));
      const start = this.number * ON_PAGE;
      const leaves = make('div', 'album-leaves');
      list.slice(start, start + ON_PAGE).forEach((person) => leaves.append(this.card(person)));
      this.page.replaceChildren(leaves);
      this.page.scrollTop = 0;
      const groups = make('select', 'album-group');
      groups.setAttribute('aria-label', 'Group of guests');
      groups.add(new Option('All guests', ''));
      for (const group of new Set(all.map((person) => person.group))) groups.add(new Option(GROUPS[group] ?? group, group));
      groups.value = this.group;
      groups.addEventListener('change', () => {
        this.group = groups.value;
        this.turn(0, '.album-group');
      });
      const back = button('Previous', () => this.turn(this.number - 1, 'button:first-child'));
      const next = button('Next', () => this.turn(this.number + 1, 'button:last-child'));
      back.disabled = this.number === 0;
      next.disabled = start + ON_PAGE >= list.length;
      const number = make('b', '', (this.number + 1) + ' / ' + Math.ceil(list.length / ON_PAGE));
      number.setAttribute('aria-live', 'polite');
      this.foot.replaceChildren(back, groups, number, next);
    }

    turn(number, focus) {
      this.number = number;
      this.spread();
      const target = this.foot.querySelector(focus);
      (target.disabled ? this.foot.querySelector('button:enabled') : target)?.focus();
    }

    print(person, known) {
      const key = person.key + '/' + known;
      if (!this.prints.has(key)) {
        const photo = new Photograph(person, known);
        this.prints.set(key, photo.layer.canvas);
        forgetDrawings(person.look);
      }
      return this.prints.get(key);
    }

    card(person) {
      const past = this.past(person);
      const card = make('button', 'album-card');
      card.type = 'button';
      card.dataset.guest = person.key;
      const name = make('span', 'album-name', past ? person.name : '?');
      if (!past) card.setAttribute('aria-label', 'Unknown guest. ' + clue(person));
      else {
        const badge = make('span', 'album-badge');
        badge.innerHTML = past.yes >= past.no ? heart : bolt;
        card.append(badge);
        if (this.fresh.has(person.key)) card.append(make('span', 'album-new', 'New'));
        card.setAttribute('aria-label', person.name + '. ' + answerLine(past));
      }
      card.append(this.print(person, Boolean(past)), name);
      card.addEventListener('click', () => this.show(person));
      return card;
    }

    // Before the chronicle kept lines, only the pages that were turned are known.
    oldLine(person) {
      const chapters = [...kingdom.storybook.toldAt].filter(([chapter]) => chapter.name === person.name);
      const chapter = chapters.sort((a, b) => b[1] - a[1])[0]?.[0];
      const past = kingdom.audience.guestBook.planner.history.get(person.id);
      const visit = chapter ?? person.visits?.[Math.max(0, (past?.visitsDone ?? 1) - 1)] ?? person;
      return { words: visit.words, news: past?.visitsDone === 0 ? visit.sorry : visit.thanks };
    }

    leftFor(person) {
      const past = kingdom.audience.guestBook.planner.history.get(person.id);
      if (past && !past.isFinished && past.lastPlanned !== NEVER) {
        const total = person.kind === 'gamble' ? 2 : person.visits.length;
        if (total > past.visitsDone) return total - past.visitsDone;
      }
      const book = kingdom.storybook;
      const count = (chapter, visited) => {
        if (!chapter || visited.has(chapter)) return 0;
        const next = Object.values(chapter.then ?? {}).map((id) => count(book.chapters.get(id), new Set([...visited, chapter])));
        return Number(person.name === chapter.name) + Math.max(0, ...next);
      };
      return [...book.chapters.values()].filter((chapter) => book.isExpected(chapter)).reduce((sum, chapter) => sum + count(chapter, new Set()), 0);
    }

    show(person) {
      sound.play('scroll', { volume: 0.3 });
      const past = this.past(person);
      const spread = make('div', 'album-detail');
      const frame = make(past ? 'button' : 'div', 'album-frame');
      const notes = make('div', 'album-notes');
      notes.append(make('h3', '', past ? person.name : '?'));
      if (past) {
        const { words, news } = this.lines[person.key] ?? this.oldLine(person);
        const line = make('p', 'album-line', news);
        line.setAttribute('aria-live', 'polite');
        notes.append(make('p', '', 'First visit on day ' + past.first + '. Last on day ' + past.last + '.'), make('p', '', answerLine(past)), line);
        const left = this.leftFor(person);
        if (left) notes.append(squares([], left), make('p', '', 'Something is still to come.'));
        this.portrait = new Photograph(person, true);
        this.time = 0;
        this.talkUntil = 0;
        this.pose = '';
        if (!sound.isMuted) sound.prepareVoice(person);
        frame.type = 'button';
        frame.setAttribute('aria-label', 'Hear ' + person.name);
        frame.append(this.portrait.layer.canvas, make('span', '', 'Hear me'));
        frame.addEventListener('click', () => {
          if (this.time < this.talkUntil) return;
          const seconds = sound.say(person.voice, 'ask', SOUND_AHEAD, person.tone, person.volume);
          this.talkFrom = this.time + SOUND_AHEAD;
          this.talkUntil = this.talkFrom + (seconds || 1.6);
          line.textContent = words;
        });
      } else {
        notes.append(make('p', 'album-line', clue(person)));
        frame.append(this.print(person, false));
      }
      spread.append(frame, notes);
      this.page.replaceChildren(spread);
      this.page.scrollTop = 0;
      const back = button('Back to guests', () => {
        this.spread();
        this.page.querySelector('[data-guest="' + person.key + '"]')?.focus();
      });
      this.foot.replaceChildren(back);
      (past ? frame : back).focus();
    }

    update(delta) {
      if (!this.portrait || wantsLessMotion.matches) return;
      this.time += delta;
      const talking = this.time >= this.talkFrom && this.time < this.talkUntil;
      const mouthOpen = talking && Math.floor((this.time - this.talkFrom) / 0.13) % 2 === 0;
      const eyesClosed = this.time % 4.7 > 4.55;
      const sink = Math.sin(this.time * 2.6) < -0.5 ? 1 : 0;
      const pose = Number(mouthOpen) + 2 * Number(eyesClosed) + 4 * sink;
      if (pose === this.pose) return;
      this.pose = pose;
      this.portrait.draw({ ...STANDING, eyesClosed, mouthOpen }, sink);
    }

    stories(page) {
      const book = kingdom.storybook;
      const titles = typeof TALE_NAMES === 'undefined' ? {} : TALE_NAMES;
      const endings = typeof ENDINGS === 'undefined' ? {} : ENDINGS;
      const found = typeof foundEndings === 'undefined' ? null : foundEndings;
      found?.learn();
      const paths = SAGA_OPENERS.map((first) => {
        const heard = [...book.toldAt].filter(([chapter]) => book.sagaOf.get(chapter.id) === first);
        heard.sort((a, b) => a[1] - b[1]);
        return { first, heard };
      });
      const begun = paths.filter(({ heard }) => heard.length);
      kingsBook.note.textContent = begun.length + ' of ' + paths.length + ' begun';
      paths.sort((a, b) => Number(Boolean(b.heard.length)) - Number(Boolean(a.heard.length)));
      for (const { first, heard } of paths) {
        const started = Boolean(heard.length);
        const opener = book.chapters.get(first);
        const tale = make('article', 'album-story' + (started ? '' : ' is-dark'));
        const title = titles[first] ?? opener.name;
        const answers = heard.map(([{ id }]) => chronicle.chapters[id] === 'no' ? 'no' : 'yes');
        const last = heard.at(-1)?.[0];
        const answer = answers.at(-1);
        const ending = endings[last?.id]?.[answer];
        const left = !last || book.openers.includes(last) || book.isExpected(last) || last.then?.[answer];
        const names = Object.entries(endings).filter(([id]) => book.sagaOf.get(id) === first)
          .flatMap(([id, choices]) => Object.entries(choices).filter(([choice]) => found?.names.has(id + ':' + choice)).map(([, name]) => name));
        const text = make('div', '');
        text.append(make('h3', '', started ? title : '?'), squares(answers, left ? 1 : 0));
        if (started) text.append(make('p', '', ending ?? (left ? 'To be continued' : last.news?.[answer] ?? 'The end')));
        if (names.some((name) => name !== ending)) text.append(make('small', '', 'Also found: ' + names.filter((name) => name !== ending).join(', ')));
        const lead = this.people.get(idOf(opener.name));
        const picture = make('div', 'album-mini');
        if (lead) {
          const image = make('img', '');
          image.alt = '';
          image.src = this.print(lead, started).toDataURL();
          picture.append(image);
        }
        tale.append(picture, text);
        page.append(tale);
      }
    }
  }
  kingdom.add('album', new Album());
}
