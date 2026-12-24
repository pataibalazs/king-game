// The king's book: one window with a page for everything that is worth remembering. The parts of the kingdom add their pages.
//
// kingsBook.addPage({ id, title, order, isShown(), hasNews(), show(page) })
//   show() fills the page, an empty element, every time when it is opened. isShown and hasNews are optional.
class KingsBook {
  constructor() {
    this.pages = [];
    this.now = null; // the id of the open page
  }

  addPage(page) {
    this.pages.push(page);
    this.pages.sort((a, b) => a.order - b.order);
  }

  start() {
    this.button = document.getElementById('book-button');
    this.button.innerHTML = pictureOf(drawIcon('book'));
    this.button.addEventListener('click', () => this.open());
    this.window = new KingdomWindow({ id: 'kings-book', title: "The king's book", className: 'kings-book' });
    this.window.title.insertAdjacentHTML('afterbegin', pictureOf(drawIcon('book')));
    this.note = document.createElement('span');
    this.note.className = 'book-note';
    this.window.title.after(this.note);
    this.tabs = document.createElement('nav');
    this.tabs.setAttribute('aria-label', 'Pages');
    this.tabs.className = 'book-tabs';
    this.window.body.before(this.tabs);
    this.window.onOpen = () => this.turnTo(this.now);
    this.window.onClose = () => this.leavePage?.();
  }

  get shownPages() {
    return this.pages.filter(({ isShown }) => !isShown || isShown());
  }

  open(id = this.now) {
    this.now = id;
    this.window.open();
  }

  turnTo(id) {
    this.leavePage?.();
    this.leavePage = null;
    this.note.replaceChildren();
    const pages = this.shownPages;
    const page = pages.find((other) => other.id === id) ?? pages[0];
    this.now = page.id;
    this.window.body.replaceChildren();
    this.window.foot.replaceChildren();
    this.window.body.className = `window-body page-${page.id}`;
    this.window.body.scrollTop = 0;
    page.show(this.window.body, this.window.foot);
    this.tabs.replaceChildren(...pages.map((other) => this.buildTab(other)));
  }

  buildTab({ id, title, hasNews }) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'book-tab';
    tab.textContent = title;
    tab.setAttribute('aria-pressed', String(id === this.now));
    tab.classList.toggle('has-news', Boolean(hasNews?.()));
    tab.addEventListener('click', () => {
      sound.play('scroll', { volume: 0.3 });
      this.turnTo(id);
      this.tabs.querySelector('[aria-pressed="true"]').focus();
    });
    return tab;
  }

  update() {
    if (kingdom.day < 2) return;
    const pages = this.shownPages;
    const disabled = kingdom.places.mapButton.disabled;
    if (this.button.hidden && disabled) return;
    if (this.button.hidden && pages.length) {
      this.button.hidden = false;
      if (kingdom.day === 2 && !kingdom.game.decisions) {
        kingdom.places.announce('The scribes have begun a book about you!');
        if (!wantsLessMotion.matches) this.button.style.animation = 'call .9s 2 var(--soft)';
      }
    }
    if (this.button.disabled !== disabled) this.button.disabled = disabled;
    this.button.classList.toggle('is-full', pages.some(({ hasNews }) => hasNews?.()));
  }
}
const kingsBook = kingdom.add('book', new KingsBook());

const KINGS_BOOK_ICON = ['rrrrrrrrrrrr', 'rRRRRRRRRRRr', 'rRRRgggRRRRr', 'rRRgRgRgRRRr', 'rRRgggggRRRr', 'rRRRRRRRRRRr', 'rRRRRRRRRRRr', 'rrrrrrrrrrrr', 'wwwwwwwwwwwr', 'wsssssssssWr', 'wwwwwwwwwwwr', 'rrrrrrrrrrrr'];
ICONS.book = {
  size: [16, 16],
  draw: (layer) => layer.outlined((part) => part.map(KINGS_BOOK_ICON, { r: PALETTE.red[1], R: PALETTE.red[2], g: PALETTE.gold[3], w: PALETTE.plaster[4], s: PALETTE.plaster[2], W: PALETTE.plaster[3] }, 2, 2)),
};
