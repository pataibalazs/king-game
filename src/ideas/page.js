// The page itself: the field at the top, the list, and the king who listens.
const KING_SIZE = { width: 20, height: 18 };

function drawKing(place) {
  const colors = kingColors();
  const headRows = KING_ROWS.slice(0, KING_HEAD_ROW_COUNT);
  const bodyRows = KING_ROWS.slice(KING_HEAD_ROW_COUNT);
  const body = new PixelLayer(KING_SIZE.width, KING_SIZE.height);
  const head = new PixelLayer(KING_SIZE.width, KING_SIZE.height);
  body.outlined((layer) => layer.map(bodyRows, colors, 1, 1 + KING_HEAD_ROW_COUNT));
  head.outlined((layer) => layer.map(headRows, colors, 1, 1));
  head.canvas.className = 'head';
  place.append(body.canvas, head.canvas);
}

class IdeasPage {
  constructor() {
    this.reader = null; // { name, isAdmin } when somebody is signed in; the name is null until the first words
    this.canWrite = true; // until the server says something else
    this.order = 'new';
    this.next = null;
    this.shown = new Set(); // votes can move an idea to the next page, but nobody wants to read it twice
    this.king = document.getElementById('king');
    this.list = document.getElementById('ideas');
    this.note = document.getElementById('note');
    this.more = document.getElementById('more');
    this.orderButtons = [...document.querySelectorAll('[data-order]')];
    this.form = this.makeForm();
    this.nickname = new NicknameChange(this, document.getElementById('nickname'));
  }

  makeForm() {
    const form = new WordsForm({
      label: 'What should be better? What is broken?', placeholder: 'What should be better? What is broken?', buttonText: 'Send', keepsDraft: true, page: this,
      send: async (values) => {
        const { idea } = await askServer('/api/ideas', 'POST', values);
        this.learnName(idea.name);
        this.shown.add(idea.id);
        this.list.prepend(this.makeIdea(idea));
        this.note.textContent = '';
        form.empty();
        this.nod();
      },
    });
    document.getElementById('writer').append(form.element);
    return form;
  }

  async begin() {
    drawKing(this.king);
    this.king.addEventListener('animationend', () => this.king.classList.remove('nods'));
    this.more.addEventListener('click', () => this.load());
    this.orderButtons.forEach((button) => button.addEventListener('click', () => this.choose(button.dataset.order)));
    await this.load();
    this.form.takeDraft();
    this.tellFailure();
  }

  nod() {
    this.king.classList.add('nods');
  }

  // The server sends the player back to ?login=failed when it did not work.
  tellFailure() {
    const address = new URL(location.href);
    if (address.searchParams.get('login') !== 'failed') return;
    address.searchParams.delete('login');
    history.replaceState(null, '', address);
    this.form.message.textContent = 'Signing in did not work';
  }

  learnName(name) {
    this.reader.name = name;
    this.form.refresh();
    this.nickname.refresh();
  }

  makeIdea(idea) {
    const entry = new IdeaEntry(idea, this);
    return entry.element;
  }

  async choose(order) {
    if (order === this.order) return;
    this.order = order;
    this.orderButtons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.order === order));
    await this.reload();
  }

  reload() {
    this.next = null;
    return this.load();
  }

  // The first page, or the one after "next".
  async load() {
    const { order, next } = this;
    this.note.textContent = '';
    const after = next ? `&after=${next}` : '';
    let page;
    try {
      page = await askServer(`/api/ideas?order=${order}${after}`);
    } catch {
      if (order !== this.order) return;
      this.tellNotLoaded();
      return;
    }
    if (order !== this.order) return; // the other order was chosen in the meantime
    if (!next) this.startList(page);
    const newIdeas = page.ideas.filter(({ id }) => !this.shown.has(id));
    newIdeas.forEach((idea) => {
      this.shown.add(idea.id);
      this.list.append(this.makeIdea(idea));
    });
    this.next = page.next;
    this.more.hidden = page.next === null;
  }

  // What was read already stays, unless it is the first page that is missing.
  tellNotLoaded() {
    if (!this.next) this.list.replaceChildren();
    this.more.hidden = true;
    this.note.replaceChildren('The ideas did not load. ', makeQuietButton('Try again', () => this.load()));
  }

  startList({ ideas, reader, loginReady }) {
    this.reader = reader;
    this.canWrite = loginReady;
    this.form.refresh();
    this.nickname.refresh();
    this.shown.clear();
    this.list.replaceChildren();
    document.getElementById('order').hidden = ideas.length < 2;
    this.note.textContent = ideas.length === 0 ? 'Nobody has said anything yet' : '';
  }
}

new IdeasPage().begin();
