// Everybody whom the parts of the kingdom may speak of: the guest book, the people of the stories, the builders and the special
// visitors. The faces themselves are in the book of faces, see album.js. Here is only the page with the stories.
{
  const make = (tag, style, text = '') => {
    const element = document.createElement(tag);
    element.className = style;
    element.textContent = text;
    return element;
  };

  // Yes and no are different in shape as well as colour. Each square belongs to one chapter.
  function squares(answers, left) {
    const row = make('span', 'album-squares');
    row.setAttribute('role', 'img');
    row.setAttribute('aria-label', [...answers, left ? left + ' to come' : ''].filter(Boolean).join(', '));
    answers.forEach((answer) => row.append(make('i', answer)));
    for (let i = 0; i < left; i += 1) row.append(make('i', ''));
    return row;
  }

  class KnownPeople {
    constructor() {
      this.people = new Map();
      this.visitors = []; // requests of those who are in no list, like an envoy; they are made from them again
      this.example = { visitors: maybe(['']) };
      kingsBook.addPage({ id: 'stories', title: 'Stories', order: 2, show: (page) => this.stories(page) });
    }

    add(person, group) {
      if (!person?.name || !person.look) return;
      const key = idOf(person.name);
      if (!this.people.has(key)) this.people.set(key, { ...person, id: person.id ?? key, key, group });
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
    }

    answered(request) {
      if (isVillager(request)) return;
      if (!this.people.has(idOf(request.name)) && isSpecial(request)) this.visitors.push(request.id);
      this.add(request, 'visitors');
    }

    pack() {
      return { visitors: this.visitors };
    }

    unpack({ visitors = [] }) {
      this.visitors = visitors;
    }

    // A tap on a story tells what has happened in it, see court/so-far.js.
    unroll(tale, first) {
      tale.tabIndex = 0;
      tale.setAttribute('role', 'button');
      tale.setAttribute('aria-expanded', 'false');
      const turn = () => {
        const isOpen = tale.getAttribute('aria-expanded') === 'true';
        tale.setAttribute('aria-expanded', String(!isOpen));
        sound.play('scroll', { volume: 0.3 });
        if (isOpen) tale.nextElementSibling.remove();
        else tale.after(kingdom.part('so-far').listOf(first));
      };
      tale.addEventListener('click', turn);
      tale.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        turn();
      });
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
          const face = faceCanvas(lead, started);
          image.src = face.toDataURL();
          image.style.setProperty('--wide', face.width);
          picture.append(image);
        }
        tale.append(picture, text);
        page.append(tale);
        if (started) this.unroll(tale, first);
      }
    }
  }
  kingdom.add('album', new KnownPeople());
}
