// The story so far: whoever has forgotten who the visitor is taps the name of the story over his words, and reads what has
// happened, one line for every answer. In the king's book the same list unrolls under a story.
// Somebody without a long story, who has been here before, has "You have met before" there. It opens the same list of his visits.
{
  const KEPT = 160; // visits. Older ones are forgotten
  const make = (tag, style, text = '') => {
    const element = document.createElement(tag);
    element.className = style;
    element.textContent = text;
    return element;
  };

  // What the king has heard of a long story, the oldest first: { request, answer }.
  function heardOf(first) {
    if (['rival', 'child', 'queen', 'swap', 'statue', 'clubs'].includes(first)) return kingdom.part(first).heard;
    const { storybook } = kingdom;
    const { firstOf } = kingdom.game.outcome.tales;
    return [...storybook.toldAt].filter(([{ id }]) => firstOf.get(id) === first).sort(([, one], [, other]) => one - other)
      .map(([request]) => ({ request, answer: chronicle.chapters[request.id] === 'no' ? 'no' : 'yes' }));
  }

  function rowOf({ request, answer, title = request.name, lines }) {
    const row = make('li', `so-far-row is-${answer}`);
    const picture = make('div', 'album-mini');
    const image = make('img', '');
    image.alt = '';
    const face = faceCanvas({ id: `so-far-${request.id}`, look: request.look }, true);
    image.src = face.toDataURL();
    image.style.setProperty('--wide', face.width);
    picture.append(image);
    const text = make('div', '');
    const told = lines ?? [courtScales.sized(resultOf(request, answer), request)];
    text.append(make('b', '', title), make('span', 'so-far-answer', request.answers?.[answer] ?? (answer === 'yes' ? 'Yes' : 'No')), ...told.map((line, i) => make('p', lines && i === 0 ? 'so-far-asked' : '', line)));
    row.append(picture, text);
    return row;
  }
  const resultOf = ({ news, thanks, sorry }, answer) => news?.[answer] ?? `"${answer === 'yes' ? thanks : sorry}"`;

  // ---- visits of people who come again. "7y ben-the-carpenter#0" is a yes on the seventh day
  const VISIT = /^(\d+)([yn]) (.+)$/;
  const whoOf = (rowId = '') => /^special:regular:[a-z]+(?=-)|^[^:#]+(?=#\d+$)/.exec(rowId)?.[0] ?? null; // null: he does not come again, or he has a story

  const NO_ROW = { yes: { isOnTop: true }, no: { isOnTop: true }, atOnce: {} }; // for a guest whom nobody has weighed: he stays as he is

  function requestOfVisit(rowId) {
    if (rowId.startsWith('special:')) return specials.requestOf({ id: rowId });
    const [id, visit] = rowId.split('#');
    const guest = kingdom.audience.guestBook.guests.get(id);
    return guest ? { ...guest, ...guest.visits[visit], ...courtScales.layerOf(courtScales.rows.get(rowId) ?? NO_ROW, guest.visits[visit] ?? {}), id } : null;
  }

  // What he asked, what came of it at once, and what came of it later when that was certain.
  function rowOfVisit([, day, sign, rowId]) {
    const request = requestOfVisit(rowId);
    if (!request?.words) return null;
    const answer = sign === 'y' ? 'yes' : 'no';
    const later = (request.court?.later?.[answer] ?? []).filter(({ days, chance, news }) => news && chance === 100 && kingdom.part('so-far').hasCome(Number(day), days));
    const lines = [request.words, courtScales.sized(resultOf(request, answer), request), ...later.map(({ news }) => courtScales.sized(news, request))];
    return rowOf({ request, answer, title: `Day ${day}`, lines });
  }

  class StorySoFar {
    constructor() {
      this.example = { visits: [''], heir: maybe({ kings: wholeFrom(1), day: wholeFrom(1) }) };
      this.visits = [];
      this.heir = undefined; // the last king who came after another one, and on which day. Nothing that was still to come reached him.
    }

    answered({ rowId }, accepted) {
      if (whoOf(rowId)) this.visits = [...this.visits, `${kingdom.day}${accepted ? 'y' : 'n'} ${rowId}`].slice(-KEPT);
    }

    // What somebody of the guest book has asked on one of his visits: "ben-the-carpenter#0".
    requestOf(rowId) {
      return requestOfVisit(rowId);
    }

    // Who that was: "ben-the-carpenter", or null for somebody who does not come again.
    whoOf(rowId) {
      return whoOf(rowId);
    }

    visitsOf(rowId) {
      const who = whoOf(rowId);
      return who ? this.visits.map((visit) => VISIT.exec(visit)).filter((visit) => visit && whoOf(visit[3]) === who) : [];
    }

    pack() {
      return { visits: this.visits, ...(this.heir && { heir: this.heir }) };
    }

    unpack({ visits, heir }) {
      Object.assign(this, { visits, heir });
    }

    morning(day) {
      if (court.kings > (this.heir?.kings ?? 1)) this.heir = { kings: court.kings, day };
    }

    // Whether something that was to come so many days after a visit has really come.
    hasCome(day, days) {
      const { heir } = this;
      return day + days <= kingdom.day && !(heir && day < heir.day && day + days >= heir.day);
    }

    start() {
      this.window = new KingdomWindow({ id: 'so-far', title: '', close: 'Go on', className: 'so-far' });
      this.window.onOpen = () => this.window.body.replaceChildren(this.first ? this.listOf(this.first) : this.listOfVisits());
      kingdom.game.bubble.tale.addEventListener('click', () => this.open());
    }

    // tale: what stands over the words, see tales.js, or null. request: of the one who stands before the king
    show(tale, request) {
      const { tale: label } = kingdom.game.bubble;
      this.met = tale ? [] : this.visitsOf(request?.rowId);
      this.first = tale?.first;
      this.title = tale?.title ?? request?.name;
      label.classList.toggle('is-met', this.met.length > 0);
      label.disabled = tale ? heardOf(tale.first).length === 0 : false;
      if (tale || this.met.length === 0) return;
      label.hidden = false;
      label.replaceChildren(make('span', '', 'You have met before'));
    }

    open() {
      this.window.title.textContent = this.title;
      this.window.open();
      this.window.body.scrollTop = this.window.body.scrollHeight; // the last thing that happened
    }

    listOfVisits() {
      const list = make('ol', 'so-far-list');
      list.append(...this.met.map(rowOfVisit).filter(Boolean));
      return list;
    }

    listOf(first) {
      const list = make('ol', 'so-far-list');
      list.append(...heardOf(first).map(rowOf));
      return list;
    }
  }

  kingdom.add('so-far', new StorySoFar());
}
