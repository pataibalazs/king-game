// The window with the book of faces: one page for every group, and one for the royal seals.
const SEAL_PAGE = 'seals';
const PAINTING_TIME = 8; // milliseconds in one frame, so opening a page never stops the game

function albumElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function timesText(count) {
  if (count === 1) return 'Came once';
  if (count === 2) return 'Came twice';
  return `Came ${count} times`;
}

class AlbumWindow {
  constructor(dialog, button, book) {
    this.dialog = dialog;
    this.button = button;
    this.album = book;
    this.counter = dialog.querySelector('.album-count');
    this.pageElement = dialog.querySelector('.album-page');
    this.page = 'village';
    this.toPaint = []; // pictures that are still missing on the open page
    this.tabs = this.buildTabs(dialog.querySelector('.album-tabs'));
    const icon = drawIcon('album');
    button.innerHTML = pictureOf(icon);
    button.addEventListener('click', () => this.open());
    dialog.querySelector('#album-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => this.putAway());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
    book.onChange = () => this.showMark();
    this.showMark();
  }

  buildTabs(root) {
    const groupPages = Object.entries(ALBUM_GROUPS).map(([name, { title }]) => ({ name, title }));
    const pages = [...groupPages, { name: SEAL_PAGE, title: 'Royal seals' }];
    return pages.map(({ name, title }) => {
      const button = albumElement('button', 'album-tab');
      const label = albumElement('span', 'album-tab-name', title);
      const count = albumElement('span', 'album-tab-count');
      button.type = 'button';
      button.dataset.page = name;
      button.append(label, count);
      button.addEventListener('click', () => this.turnTo(name));
      root.append(button);
      return { name, button, count };
    });
  }

  showMark() {
    const { hasNews } = this.album;
    const label = hasNews ? 'Book of faces, with somebody new' : 'Book of faces';
    this.button.classList.toggle('has-news', hasNews);
    this.button.setAttribute('aria-label', label);
  }

  open() {
    if (this.dialog.open) return;
    this.showCounts();
    this.showPage();
    this.dialog.showModal();
    this.pageElement.scrollTop = 0;
    const { button } = this.tabs.find(({ name }) => name === this.page);
    button.focus({ focusVisible: false });
    sound.play('panel');
  }

  // Whatever was new has been seen now.
  putAway() {
    this.toPaint = [];
    this.album.markAllSeen();
    sound.play('button');
  }

  turnTo(name) {
    if (name === this.page) return;
    this.page = name;
    this.showCounts();
    this.showPage();
    this.pageElement.scrollTop = 0;
    sound.play('button-in');
  }

  // ---- the numbers at the top and on the bookmarks
  showCounts() {
    const met = this.album.metCount();
    const total = this.album.members.length;
    this.counter.textContent = `${met} of ${total}`;
    this.tabs.forEach(({ name, button, count }) => {
      const { done, all, isNew } = this.countsOf(name);
      const isOpen = name === this.page;
      count.textContent = `${done}/${all}`;
      button.classList.toggle('has-news', isNew);
      if (isOpen) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  countsOf(name) {
    if (name === SEAL_PAGE) {
      const isNew = ROYAL_SEALS.some(({ id }) => this.album.sealOf(id)?.isNew);
      return { done: this.album.sealCount(), all: ROYAL_SEALS.length, isNew };
    }
    const members = this.album.membersOf(name);
    const met = this.album.metOf(members);
    const isNew = met.some(({ id }) => this.album.faceOf(id).isNew);
    return { done: met.length, all: members.length, isNew };
  }

  // ---- the pages
  showPage() {
    const isSealPage = this.page === SEAL_PAGE;
    this.toPaint = [];
    const cards = isSealPage ? ROYAL_SEALS.map((seal) => this.sealCard(seal)) : this.album.membersOf(this.page).map((member) => this.faceCard(member));
    this.pageElement.classList.toggle('is-seals', isSealPage);
    this.pageElement.replaceChildren(...cards);
    this.paintSome();
  }

  faceCard(member) {
    const face = this.album.faceOf(member.id);
    const isMet = face !== null;
    const card = albumElement('li', isMet ? 'face-card' : 'face-card is-unknown');
    const frame = albumElement('div', 'face-picture');
    this.toPaint.push(() => frame.prepend(faceCanvas(member, isMet)));
    card.append(frame);
    if (!isMet) {
      const mark = albumElement('span', 'face-name', '?');
      mark.setAttribute('role', 'img');
      mark.setAttribute('aria-label', 'Somebody you have not met yet');
      card.append(mark);
      return card;
    }
    if (member.rank) card.dataset.rank = member.rank;
    if (face.isNew) card.append(albumElement('span', 'album-new', 'New'));
    card.append(albumElement('h3', 'face-name', member.name), this.faceNotes(face));
    return card;
  }

  faceNotes({ day, yes, no }) {
    const notes = albumElement('div', 'face-notes');
    const firstDay = day > 0 ? `First met on day ${day}` : 'An old friend'; // from a time before the book
    const visits = timesText(yes + no);
    const first = albumElement('span', 'face-day', firstDay);
    const times = albumElement('span', 'face-times', visits);
    const answers = albumElement('span', 'face-answers');
    const accepted = albumElement('b', 'face-yes', `${yes} yes`);
    const refused = albumElement('b', 'face-no', `${no} no`);
    accepted.classList.toggle('is-none', yes === 0);
    refused.classList.toggle('is-none', no === 0);
    answers.append(accepted, refused);
    notes.append(first, times, answers);
    return notes;
  }

  sealCard(seal) {
    const known = this.album.sealOf(seal.id);
    const isEarned = known !== null;
    const card = albumElement('li', isEarned ? 'seal-card' : 'seal-card is-empty');
    const frame = albumElement('div', 'seal-picture');
    this.toPaint.push(() => frame.append(sealCanvas(seal, isEarned)));
    card.append(frame, albumElement('h3', 'seal-title', seal.title));
    if (isEarned) card.append(albumElement('p', 'seal-words', seal.words));
    if (known?.isNew) card.append(albumElement('span', 'album-new', 'New'));
    return card;
  }

  // The first pictures are there at once, the others follow with the next frames, from top to bottom.
  paintSome() {
    const { toPaint } = this;
    const end = performance.now() + PAINTING_TIME;
    while (toPaint.length > 0 && performance.now() < end) {
      const paint = toPaint.shift();
      paint();
    }
    if (toPaint.length === 0) return;
    requestAnimationFrame(() => {
      const isStillOpen = this.toPaint === toPaint;
      if (isStillOpen) this.paintSome();
    });
  }
}
