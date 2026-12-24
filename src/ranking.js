// The two rankings: who has most people, and who has most gold. Everybody can look; a kingdom is shown only when its player
// has joined. The server takes the numbers from the save it has, see lib/ranking.mjs.
const RANKINGS = [
  { key: 'people', label: 'People' },
  { key: 'gold', label: 'Gold' },
];
const PLACES_AT_FIRST = 10; // after them there is only the player's own place
const PODIUM_ROWS = [
  '.....oo.....', '....ollo....', '...olllmo...', '....olmo....', '...oooooo...', '...ollmmo...',
  'oooolmmmo...', 'ollolmmmoooo', 'olmolmmmolmo', 'olmolmmmolmo', 'olmolmmmolmo', 'oooooooooooo',
];
const RANKING_WORDS = {
  loading: 'Counting...',
  failed: 'The ranking cannot be read right now. Try again later.',
  empty: 'Nobody is in the ranking yet.',
  invitation: 'Everybody will see your nickname, your people, your gold and your day.',
  unsaved: 'Your kingdom will be here as soon as it is saved in your account.',
  marked: 'This kingdom was changed with the admin panel, so it is not ranked. A new kingdom will be.',
  impossible: 'The numbers of this kingdom do not add up, so it is not ranked.',
  hidden: 'An admin has taken your kingdom out of the ranking.',
};
const RANKING_TROUBLES = {
  name_taken: 'Somebody already has this nickname.',
  name_needed: 'Choose a nickname first.',
  too_many: 'That was enough for today. Come back tomorrow.',
};

function podiumPicture() {
  const { gold } = PALETTE;
  const colors = { l: gold[4], m: gold[3], o: OUTLINE };
  const box = new PixelLayer(16, 16);
  box.map(PODIUM_ROWS, colors, 2, 2);
  return pictureOf(box);
}

// 1,234 or -200, with a real minus sign
function wholeAmount(amount) {
  const digits = Math.abs(amount).toLocaleString('en-US');
  return amount < 0 ? `\u2212${digits}` : digits;
}

class RankingWindow {
  // "account" knows who plays and how to sign in, see account.js.
  constructor(button, account) {
    this.button = button;
    this.account = account;
    this.chosen = RANKINGS[0].key;
    this.rankings = null;
    this.isBusy = false;
    this.build();
    button.innerHTML = podiumPicture();
    button.addEventListener('click', () => this.open());
  }

  build() {
    this.dialog = makeElement('dialog', 'wardrobe ranking-window');
    this.dialog.setAttribute('aria-labelledby', 'ranking-title');
    const top = makeElement('header', 'wardrobe-top');
    const heading = makeElement('h2', '', 'Ranking');
    heading.id = 'ranking-title';
    const closeButton = makeAnswer('Close');
    closeButton.addEventListener('click', () => this.dialog.close());
    top.append(heading, closeButton);
    this.tabs = RANKINGS.map((ranking) => this.makeTab(ranking));
    const tabRow = makeElement('nav', 'ranking-tabs');
    tabRow.setAttribute('aria-label', 'What is compared');
    tabRow.append(...this.tabs);
    this.list = makeElement('ol', 'ranking-list');
    this.words = makeElement('p', 'ranking-words');
    this.words.setAttribute('role', 'status');
    this.foot = makeElement('footer', 'ranking-foot');
    this.dialog.append(top, tabRow, this.list, this.words, this.foot);
    this.dialog.addEventListener('click', (event) => {
      if (event.target === this.dialog) this.dialog.close(); // a tap on the dark area around the window
    });
    document.querySelector('.stage').append(this.dialog);
  }

  makeTab({ key, label }) {
    const tab = makeElement('button', 'ranking-tab');
    const name = makeElement('span', '', label);
    tab.type = 'button';
    tab.dataset.ranking = key;
    tab.innerHTML = iconPicture(key);
    tab.append(name);
    tab.addEventListener('click', () => {
      this.chosen = key;
      this.show();
      sound.play('button');
    });
    return tab;
  }

  async open() {
    this.rankings = null;
    this.show(RANKING_WORDS.loading);
    this.dialog.showModal();
    sound.play('panel');
    await this.account.sendKingdom(); // so the player's own numbers are those of now
    await this.load();
  }

  // Whoever is signed in gets an answer of their own, everybody else the one that is the same for all.
  async load(note = '') {
    const address = this.account.user ? '/api/ranking?me' : '/api/ranking';
    try {
      const { status, body } = await askServer(address);
      if (status !== 200) throw new Error('refused');
      this.rankings = body;
      this.show(note);
    } catch {
      this.rankings = null;
      this.show(RANKING_WORDS.failed);
    }
  }

  // ---- the list
  show(note = '') {
    this.tabs.forEach((tab) => {
      const isChosen = tab.dataset.ranking === this.chosen;
      tab.setAttribute('aria-pressed', String(isChosen));
    });
    const entries = this.rankings ? this.rankings[this.chosen] : [];
    const rows = entries.map((entry, i) => this.makeRow(entry, i));
    this.list.replaceChildren(...rows);
    this.list.hidden = rows.length === 0;
    const isEmpty = this.rankings !== null && rows.length === 0;
    this.showFoot();
    this.say(note || (isEmpty ? RANKING_WORDS.empty : ''));
  }

  say(words) {
    this.words.textContent = words;
    this.words.hidden = words === '';
  }

  makeRow({ place, name, amount, day, isMine }, index) {
    const row = makeElement('li', 'ranking-row');
    const placeText = makeElement('b', 'ranking-place', String(place));
    const nameText = makeElement('span', 'ranking-name', name);
    const dayText = makeElement('span', 'ranking-day', `Day ${day}`);
    const amountText = makeElement('b', 'ranking-amount', wholeAmount(amount));
    amountText.classList.toggle('is-below', amount < 0); // debts
    if (place <= 3) row.dataset.place = place;
    row.classList.toggle('is-mine', isMine);
    row.classList.toggle('is-further-down', index === PLACES_AT_FIRST);
    row.append(placeText, nameText, dayText, amountText);
    if (this.isAdmin) row.append(this.makeHideButton(name, true));
    return row;
  }

  // ---- joining and leaving
  get isAdmin() {
    return Boolean(this.rankings?.hidden);
  }

  showFoot() {
    const parts = this.rankings ? this.makeFoot() : [];
    this.foot.replaceChildren(...parts);
    this.foot.hidden = parts.length === 0;
  }

  makeFoot() {
    const { mine } = this.rankings;
    const hiddenOnes = this.isAdmin ? this.makeHiddenOnes() : [];
    if (!mine) return this.account.canSignIn ? [this.makeSignIn()] : [];
    const own = mine.isJoined ? this.makeMember(mine) : this.makeInvitation(mine);
    return [...own, ...hiddenOnes];
  }

  makeSignIn() {
    const link = makeLinkButton('Sign in to join');
    link.addEventListener('click', () => {
      this.dialog.close();
      this.account.open();
    });
    return link;
  }

  makeInvitation({ name }) {
    const words = makeElement('p', 'ranking-hint', RANKING_WORDS.invitation);
    const form = makeElement('form', 'ranking-form');
    const field = makeElement('input', 'ranking-field');
    Object.assign(field, { name: 'nickname', placeholder: 'Your nickname', maxLength: 20, required: true, autocomplete: 'off' });
    field.setAttribute('aria-label', 'Your nickname');
    const button = makeAnswer('Join the ranking');
    button.type = 'submit';
    if (!name) form.append(field);
    form.append(button);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = name ? {} : { name: field.value };
      this.change('POST', values);
    });
    return [words, form];
  }

  makeMember({ isHidden, isSaved, trouble }) {
    const reason = isHidden ? 'hidden' : trouble;
    const isWaiting = !reason && !isSaved;
    const text = isWaiting ? RANKING_WORDS.unsaved : RANKING_WORDS[reason];
    const words = text ? [makeElement('p', 'ranking-hint', text)] : [];
    const link = makeLinkButton('Leave the ranking');
    link.addEventListener('click', () => this.change('DELETE', {}));
    return [...words, link];
  }

  // ---- for admins
  makeHideButton(name, isHidden) {
    const button = makeLinkButton(isHidden ? 'Hide' : 'Show again');
    const what = isHidden ? 'Hide' : 'Show';
    button.setAttribute('aria-label', `${what} ${name}`);
    button.addEventListener('click', () => this.change('PATCH', { name, isHidden }));
    return button;
  }

  makeHiddenOnes() {
    return this.rankings.hidden.map((name) => {
      const line = makeElement('p', 'ranking-hint ranking-hidden', `Hidden: ${name} `);
      const button = this.makeHideButton(name, false);
      line.append(button);
      return line;
    });
  }

  // One change at a time, and then everything is read again.
  async change(method, values) {
    if (this.isBusy) return;
    this.isBusy = true;
    try {
      const { status, body } = await sendToServer('/api/ranking', method, values);
      const isDone = status === 200;
      if (isDone) await this.load();
      else this.say(RANKING_TROUBLES[body.trouble] ?? body.error);
    } catch {
      this.say(RANKING_WORDS.failed);
    } finally {
      this.isBusy = false;
    }
  }
}
