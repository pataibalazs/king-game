// Nobody plays without a sign-in and a name for the kingdom. Until the server has said who is there a window lies over the
// game, so nothing in it can be pressed; for whoever may play it stays invisible. This is a rule of the game and no lock:
// everything that counts is checked by the server.
const GATE_TIMES = { quiet: 1200, patience: 10000, shortPatience: 3000 }; // milliseconds
const GOOGLE_PATH = '/api/auth/google';
const GATE_WORDS = {
  waiting: { title: 'One moment', words: 'The guard is looking for your name.' },
  stuck: { title: 'The gate is stuck', words: 'Signing in is not possible right now. Try again in a moment.' },
  newcomer: { title: 'The throne is yours', words: 'Sign in, and it stays yours on every device.' },
  signedOut: { title: 'You were signed out', words: 'Sign in again, and your kingdom goes on from here. Nothing is lost.' },
  naming: { title: 'Name your kingdom', words: 'Everybody can read this name in the ranking, next to your people, your gold and your day.' },
  renaming: { title: 'Another name for your kingdom', words: 'Everybody can read it in the ranking. You can change it once a day.' },
};
const SAFE_HERE = 'Your kingdom is safe in this browser.';
const LOGIN_FAILED = 'That did not work. Please try once more.';
const NAME_RULE = '2 to 24 letters or numbers. Spaces, hyphens and apostrophes are fine too.';
const NAME_TROUBLES = {
  kingdom_name_taken: 'Another kingdom already has this name.',
  kingdom_name_too_soon: 'You changed it less than a day ago. Come back tomorrow.',
  too_many: 'That was enough for today. Come back tomorrow.',
};
const NO_ANSWER = 'This did not get through. Please try again.';

// A game on one's own computer, for example with "python3 -m http.server", has no server that could sign somebody in. It is
// known by its address and never by an answer that did not come. The real game always has a name, never a bare number.
function isGateNeeded({ protocol, hostname }) {
  const isFromServer = protocol.startsWith('http');
  const isBareNumber = /^[\d.]+$/.test(hostname) || hostname.startsWith('[');
  const isOwnComputer = hostname === 'localhost' || isBareNumber;
  return isFromServer && !isOwnComputer;
}

// The day of the kingdom in this browser, or null when nobody has done anything in it yet.
function playedDay() {
  try {
    const text = localStorage.getItem(SAVE_KEY);
    const { version, day, decisions } = JSON.parse(text);
    const isPlayed = day > 1 || decisions > 0;
    return version === SAVE_VERSION && isPlayed ? day : null;
  } catch {
    return null; // no storage, or nothing in it
  }
}

// What the server says: { loginReady, user: null | { name, picture, isAdmin, kingdomName } }. Null when it does not answer.
async function askWhoPlays(patience) {
  const giveUp = new AbortController();
  const timer = setTimeout(() => giveUp.abort(), patience);
  try {
    const { status, body } = await askServer('/api/me', { signal: giveUp.signal });
    return status === 200 ? body : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

class PlayGate {
  constructor(stage) {
    this.isNeeded = isGateNeeded(location);
    this.isShut = false; // the window comes back until somebody may play
    this.title = makeElement('h2', '');
    this.title.id = 'gate-title';
    this.title.tabIndex = -1; // it gets the focus when there is nothing to write, so no button looks as if it was chosen
    this.words = makeElement('p', 'account-words');
    this.content = makeElement('div', 'gate-content');
    this.foot = makeElement('footer', 'account-foot');
    const top = makeElement('header', 'wardrobe-top');
    top.append(this.title);
    this.dialog = makeElement('dialog', 'wardrobe gate-window');
    this.dialog.setAttribute('aria-labelledby', this.title.id);
    this.dialog.append(top, this.words, this.content, this.foot);
    this.dialog.addEventListener('cancel', (event) => { if (this.isShut) event.preventDefault(); });
    this.dialog.addEventListener('close', () => { if (this.isShut) this.dialog.showModal(); }); // browsers let the second Escape through
    stage.append(this.dialog);
  }

  // Ends when somebody may play, with what the server knows about him. Without a sign-in only two others get through: a game
  // on one's own computer, and with "isPlaying" somebody who was signed out in the middle and cannot sign in now.
  async pass({ isPlaying = false } = {}) {
    if (!location.protocol.startsWith('http')) return null;
    if (this.isNeeded) this.shutQuietly();
    const patience = isPlaying ? GATE_TIMES.shortPatience : GATE_TIMES.patience;
    let who = await askWhoPlays(patience);
    while (!this.isWelcome(who)) {
      const canSignIn = who?.loginReady === true;
      const isNameless = Boolean(who?.user);
      if (isNameless) who = await this.askForName(who);
      else if (canSignIn) who = await this.askToSignIn(isPlaying);
      else if (isPlaying) break;
      else who = await this.tellTrouble();
    }
    this.open();
    return who;
  }

  isWelcome(who) {
    if (who?.user) return who.user.kingdomName !== null;
    return !this.isNeeded;
  }

  // ---- the window
  // Nothing can be pressed, but nobody sees why, unless the answer takes long.
  shutQuietly() {
    this.show(GATE_WORDS.waiting, []);
    this.dialog.classList.add('is-quiet');
    clearTimeout(this.quietTimer);
    this.quietTimer = setTimeout(() => this.dialog.classList.remove('is-quiet'), GATE_TIMES.quiet);
  }

  show({ title, words }, content, foot = []) {
    clearTimeout(this.quietTimer);
    this.dialog.classList.remove('is-quiet');
    this.title.textContent = title;
    this.words.textContent = words;
    this.content.replaceChildren(...content);
    this.foot.replaceChildren(...foot);
    this.isShut = true;
    if (!this.dialog.open) this.dialog.showModal();
    const field = this.content.querySelector('input');
    const first = field ?? this.title;
    first.focus();
  }

  open() {
    clearTimeout(this.quietTimer);
    this.isShut = false;
    this.dialog.close();
  }

  // One button, and the promise that it is pressed.
  makeStep(text) {
    const button = makeAnswer(text);
    const row = makeElement('div', 'account-answers');
    row.append(button);
    const pressed = new Promise((resolve) => { button.addEventListener('click', resolve, { once: true }); });
    return { row, pressed };
  }

  // ---- what can be missing; each of them ends with a new answer of the server
  async tellTrouble() {
    const isKingdomHere = playedDay() !== null;
    const { title, words } = GATE_WORDS.stuck;
    const allWords = isKingdomHere ? `${words} ${SAFE_HERE}` : words;
    const { row, pressed } = this.makeStep('Try again');
    this.show({ title, words: allWords }, [row]);
    await pressed;
    this.shutQuietly();
    return askWhoPlays(GATE_TIMES.patience);
  }

  // Google is a page of its own, and the way back leads to a new beginning of this one.
  async askToSignIn(isPlaying) {
    const greeting = this.greetingFor(isPlaying);
    const { row, pressed } = this.makeStep('Sign in with Google');
    this.show(greeting, [row], [makePrivacyLink()]);
    await pressed;
    const who = await askWhoPlays(GATE_TIMES.patience); // the server may be gone by now, or somebody has signed in next door
    const canGo = who?.loginReady === true && !who.user;
    if (canGo) location.assign(GOOGLE_PATH);
    return who;
  }

  greetingFor(isPlaying) {
    if (isPlaying) return GATE_WORDS.signedOut;
    const day = playedDay();
    const known = { title: `Day ${day} is waiting`, words: 'Sign in, and the kingdom in this browser goes on.' };
    const greeting = day === null ? GATE_WORDS.newcomer : known;
    const hasFailed = this.takeFailure();
    return hasFailed ? { ...greeting, words: LOGIN_FAILED } : greeting;
  }

  // The server sends the player back to ?login=failed when it did not work. It is told once.
  takeFailure() {
    const address = new URL(location.href);
    if (address.searchParams.get('login') !== 'failed') return false;
    address.searchParams.delete('login');
    history.replaceState(null, '', address);
    return true;
  }

  async askForName(who) {
    const signOutButton = makeLinkButton('Sign out');
    const left = new Promise((resolve) => { signOutButton.addEventListener('click', () => resolve(null), { once: true }); });
    const { form, named } = this.makeNameForm();
    this.show(GATE_WORDS.naming, [form], [makePrivacyLink(), signOutButton]);
    const name = await Promise.race([named, left]);
    if (name !== null) return { ...who, user: { ...who.user, kingdomName: name } };
    this.shutQuietly();
    await sendToServer('/api/auth/logout', 'POST', {}).catch(() => {});
    return askWhoPlays(GATE_TIMES.patience);
  }

  // From the account window, so this one can be closed. Returns the new name, or null when it stays as it is.
  async rename(name) {
    const { form, named } = this.makeNameForm(name);
    const cancelButton = makeAnswer('Leave it', 'refuse');
    form.querySelector('.account-answers').append(cancelButton);
    this.show(GATE_WORDS.renaming, [form]);
    this.isShut = false;
    cancelButton.addEventListener('click', () => this.dialog.close());
    const closed = new Promise((resolve) => { this.dialog.addEventListener('close', () => resolve(null), { once: true }); });
    const newName = await Promise.race([named, closed]);
    this.dialog.close();
    return newName;
  }

  // "named" ends with the name as the server has written it down.
  makeNameForm(name = '') {
    const form = makeElement('form', 'gate-form');
    const field = makeElement('input', 'name-field');
    Object.assign(field, { name: 'kingdom', value: name, required: true, maxLength: 48, autocomplete: 'off', spellcheck: false, dir: 'auto' });
    field.setAttribute('aria-label', 'Name of your kingdom');
    const message = makeElement('p', 'name-message', NAME_RULE);
    message.setAttribute('role', 'status');
    const button = makeAnswer('Name it');
    button.type = 'submit';
    const row = makeElement('div', 'account-answers');
    row.append(button);
    form.append(field, message, row);
    const named = new Promise((resolve) => {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        button.disabled = true;
        const { kingdomName, trouble } = await this.sendName(field.value);
        button.disabled = false;
        if (kingdomName) resolve(kingdomName);
        else message.textContent = trouble;
      });
    });
    return { form, named };
  }

  async sendName(kingdomName) {
    try {
      const { status, body } = await sendToServer('/api/me', 'PUT', { kingdomName });
      if (status === 200) return body;
      return { trouble: NAME_TROUBLES[body.trouble] ?? body.error ?? NO_ANSWER };
    } catch {
      return { trouble: NO_ANSWER };
    }
  }
}
