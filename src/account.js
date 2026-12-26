// The account of whoever plays, and the same kingdom on every device. gate.js has let the player in before. Whatever goes
// wrong with the network here, the game goes on with the save of this browser; so does a game on one's own computer.
const ACCOUNT_KEY = 'king-game-account'; // what this browser and the account last had in common
const SYNC_EVERY = 60; // seconds
const LOOK_AGAIN_AFTER = 15; // seconds; coming back to the page sooner asks nothing
const START_CHECK_EVERY = 100; // milliseconds
const RECENT = 10 * 1000; // milliseconds; so soon nothing is sent again for the ranking
const RANKING_PATIENCE = 3000; // milliseconds
const READING_TIME = 1000; // milliseconds; the second half of a double click must not delete an account

const PANEL_COPY = 'king-game-before-panel'; // see src/panel/kingdom.js

// ---- comparing two kingdoms; without the page, so it can be tested alone (tests/server/kingdom-sync.test.mjs)
// What the player has done. Gold, ships and the work of their crews are not in it, because they go on by themselves.
// What the admin panel has changed counts as well, whatever it was.
function workOf({ day, decisions, stock, fleet, paid, panelChanges }) {
  const { bread, wood, people } = stock;
  const { ships, gold, worked, workedAway, ...harbour } = fleet;
  const panelWork = panelChanges ? [panelChanges] : []; // nothing for everybody else, so the links of older pages still fit
  const parts = [day, decisions, bread, wood, people, ships.length, harbour, paid, ...panelWork];
  return JSON.stringify(parts);
}

function isUntouched({ day, decisions }) {
  return day === 1 && decisions === 0;
}

function isAtLeastAsFar(one, other) {
  if (one.day !== other.day) return one.day > other.day;
  return one.decisions >= other.decisions;
}

// local and remote: { kingdom, savedAt } or null. link: { base, work, isSameOwner } or null; base is the savedAt of the
// save that both had last, work is what was done until then.
// Returns 'nothing', 'upload' (this browser's wins), 'adopt' (the account's wins) or 'ask'.
function chooseKingdom({ local, remote, link }) {
  if (!local) return remote ? 'adopt' : 'nothing';
  const isOwn = !link || link.isSameOwner;
  const isFresh = isUntouched(local.kingdom);
  if (!remote) return isOwn || isFresh ? 'upload' : 'ask';
  const hasNewWork = !link || workOf(local.kingdom) !== link.work;
  const isAccountUnchanged = link !== null && link.base === remote.savedAt;
  if (isAccountUnchanged) return hasNewWork || !isOwn ? 'upload' : 'nothing'; // also after "Start a new kingdom"
  if (link && !isOwn) return hasNewWork && !isFresh ? 'ask' : 'adopt'; // somebody else played here, and that kingdom is safe
  if (isFresh) return 'adopt';
  const isRemoteAsFar = isAtLeastAsFar(remote.kingdom, local.kingdom);
  if (!hasNewWork) return isRemoteAsFar ? 'adopt' : 'ask';
  if (link) return 'ask'; // both devices have played on
  const isLocalAsFar = isAtLeastAsFar(local.kingdom, remote.kingdom);
  const isLocalNewer = local.savedAt >= remote.savedAt;
  if (isLocalNewer) return isLocalAsFar ? 'upload' : 'ask';
  return isRemoteAsFar ? 'adopt' : 'ask';
}

// ---- the kingdom of the account and the one of this browser
class KingdomSync {
  constructor(user, askPlayer, onSignedOut = () => {}) {
    this.owner = `${user.name} ${user.picture}`; // stays in this browser, only to notice another player
    this.askPlayer = askPlayer;
    this.onSignedOut = onSignedOut; // the session has ended, by itself or in another window
    this.isBusy = false;
    this.isOver = false; // signed out, or the player decides later
    this.isDeleted = false; // the account is gone, and nothing about it is remembered any more
    this.lookedAt = 0;
  }

  // The game writes its save itself, see kingdomSave. Null when it must not be touched, or when there is no storage.
  get local() {
    if (kingdomSave.isOff || kingdomSave.isOutdated || !kingdomSave.text) return null;
    const kingdom = JSON.parse(kingdomSave.text);
    return { kingdom, savedAt: kingdom.savedAt };
  }

  readLink() {
    try {
      const text = localStorage.getItem(ACCOUNT_KEY);
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  writeLink({ kingdom, savedAt }, sentAt = null) {
    if (this.isDeleted) return; // the answer to an upload can come late
    const link = { owner: this.owner, base: savedAt, work: workOf(kingdom), sentAt };
    const text = JSON.stringify(link);
    localStorage.setItem(ACCOUNT_KEY, text);
  }

  // Whether the player has started the game again here since the last upload. Then the account begins again as well, also when
  // another device has played on in the meantime.
  get isRestarted() {
    const link = this.readLink();
    return link !== null && link.owner === this.owner && link.isRestarted === true;
  }

  // The link as chooseKingdom() wants it. When the answer to the last upload was lost, its time says that it arrived.
  linkFor(remote) {
    const link = this.readLink();
    if (!link) return null;
    const hasArrived = remote && link.sentAt === remote.savedAt;
    const base = hasArrived ? link.sentAt : link.base;
    const work = hasArrived ? workOf(remote.kingdom) : link.work;
    return { base, work, isSameOwner: link.owner === this.owner };
  }

  // One conversation with the server at a time. Whatever goes wrong, the game goes on and the next turn tries again.
  async run(task) {
    if (this.isBusy || this.isOver) return;
    this.isBusy = true;
    try {
      await task();
    } catch {
      // no network, or the server is resting
    } finally {
      this.isBusy = false;
    }
  }

  endSession() {
    this.isOver = true;
    this.onSignedOut();
  }

  look() {
    this.lookedAt = Date.now();
    return this.run(async () => {
      const { status, body } = await askServer('/api/save');
      if (status === 401) this.endSession();
      if (status === 200) await this.settle(body);
    });
  }

  lookAgain() {
    const secondsAgo = (Date.now() - this.lookedAt) / 1000;
    if (secondsAgo > LOOK_AGAIN_AFTER) this.look();
  }

  async settle(answer) {
    const remote = answer.kingdom ? answer : null;
    if (remote && remote.kingdom.version > SAVE_VERSION) {
      this.isOver = true; // a newer game has saved it; this page is an old one
      return;
    }
    const usableRemote = remote && isKingdom(remote.kingdom) ? remote : null;
    const base = remote ? remote.savedAt : null;
    const { local } = this;
    if (!local) return; // never write over a kingdom that cannot be seen
    if (this.isRestarted) {
      await this.upload(base, { isChosen: true });
      return;
    }
    const link = this.linkFor(remote);
    const choice = chooseKingdom({ local, remote: usableRemote, link });
    const remoteAlbum = remote?.kingdom.album;
    const isOwnAlbum = !link || link.isSameOwner || (remote !== null && link.base === base);
    if (choice === 'ask') {
      await this.ask(usableRemote, base, { remoteAlbum, isOwnAlbum });
      return;
    }
    const isAccountKnown = remote !== null && link !== null && link.base === base; // then its book is in this one already, unless the admin panel took something out
    if (!isAccountKnown) this.settleAlbum(remoteAlbum, isOwnAlbum);
    const isAlbumAhead = choice === 'nothing' && remote !== null && album.hasMoreThan(remoteAlbum);
    if (choice === 'upload' || isAlbumAhead) await this.upload(base);
    if (choice === 'adopt') this.adopt(usableRemote);
  }

  // Whichever kingdom is kept, a player's own books of faces become one. The book of somebody else is not mixed in.
  settleAlbum(remoteAlbum, isOwnAlbum) {
    if (isOwnAlbum) album.unite(remoteAlbum);
    else album.replace(remoteAlbum);
    saveKingdom();
  }

  async ask(remote, base, { remoteAlbum, isOwnAlbum }) {
    const answer = await this.askPlayer({ local: this.local, remote });
    const isAnswered = answer === 'local' || answer === 'remote';
    if (isAnswered) this.settleAlbum(remoteAlbum, isOwnAlbum || answer === 'local');
    if (answer === 'local') await this.upload(base, { isChosen: true });
    if (answer === 'remote' && remote) this.adopt(remote);
    if (answer === 'remote' && !remote) this.beginNew();
    if (answer === 'later') this.isOver = true; // asked again with the next visit
  }

  // "isChosen": the player had two kingdoms and kept this one, so it did not grow out of the account's last save.
  async upload(base, { isLeaving = false, isChosen = false } = {}) {
    const { local } = this;
    if (!local) return;
    const link = this.readLink();
    if (link?.owner === this.owner) this.noteSending(link, local.savedAt);
    const values = { ...local, baseSavedAt: base, isChosen };
    const { status, body } = await sendToServer('/api/save', 'PUT', values, isLeaving);
    if (status === 200) this.writeLink(local);
    if (status === 401) this.endSession();
    if (status === 409) this.lookedAt = 0;
    if (status === 409 && !isLeaving) await this.settle(body);
  }

  noteSending(link, sentAt) {
    const text = JSON.stringify({ ...link, sentAt });
    localStorage.setItem(ACCOUNT_KEY, text);
  }

  // The page begins again with the account's kingdom, as it does when another window has played on.
  adopt(remote) {
    const text = JSON.stringify({ ...remote.kingdom, album: album.pack() });
    kingdomSave.isOff = true;
    try {
      localStorage.setItem(SAVE_KEY, text);
      this.writeLink(remote);
    } catch {
      kingdomSave.isOff = false;
      return;
    }
    forgetPanelCopy();
    location.reload();
  }

  forgetLink() {
    try {
      localStorage.removeItem(ACCOUNT_KEY);
    } catch {
      // without storage nothing was remembered
    }
  }

  // The kingdom here belongs to somebody else and this account has none yet.
  beginNew() {
    this.forgetLink();
    kingdomSave.startOver();
  }

  // Sends what the player has done since the last time.
  sendNews(isLeaving = false) {
    return this.run(async () => {
      const link = this.readLink();
      const { local } = this;
      const isLinked = link !== null && link.owner === this.owner;
      if (!local || !isLinked || workOf(local.kingdom) === link.work) return;
      await this.upload(link.base, { isLeaving });
    });
  }

  // Sends the kingdom also when only the ships have brought something. For the ranking.
  sendNow() {
    return this.run(async () => {
      const link = this.readLink();
      const isLinked = link !== null && link.owner === this.owner;
      if (!isLinked) return;
      saveKingdom();
      const { local } = this;
      const isRecent = local !== null && local.savedAt - link.base < RECENT;
      if (local && !isRecent) await this.upload(link.base);
    });
  }
}

// The next upload begins the account's kingdom again, too. Nothing to do for somebody who has never had an account here.
function noteRestart() {
  try {
    const text = localStorage.getItem(ACCOUNT_KEY);
    const link = JSON.parse(text);
    if (link) localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ ...link, isRestarted: true }));
  } catch {
    // nothing is remembered in this browser
  }
}

// ---- the button and its windows
const PLAYER_ROWS = [
  '....oooo....', '...ollllo...', '..ollllmmo..', '..olllmmmo..', '..ollmmmmo..', '...ommmmo...', '....oooo....',
  '..oolllloo..', '.ollllllmmo.', 'ollllllmmmmo', 'olllllmmmmmo', 'oooooooooooo',
];

function playerPicture(isSignedIn) {
  const { gold, stone } = PALETTE;
  const tones = isSignedIn ? gold : stone;
  const colors = { l: tones[4], m: tones[3], o: OUTLINE };
  const box = new PixelLayer(16, 16);
  box.map(PLAYER_ROWS, colors, 2, 2);
  return pictureOf(box);
}

// Only admins load it, see src/panel. It changes nothing but the kingdom of this browser.
const PANEL_SCRIPTS = ['src/panel/things.js', 'src/panel/kingdom.js', 'src/panel/parts.js', 'src/panel/guests.js', 'src/panel/window.js'];
async function openAdminPanel() {
  try {
    if (typeof AdminPanel === 'undefined') {
      for (const path of PANEL_SCRIPTS) await loadScript(path);
    }
    await AdminPanel.open();
  } catch {
    places.announce('The admin panel did not load');
  }
}

// It belongs to the kingdom that is left.
function forgetPanelCopy() {
  try {
    sessionStorage.removeItem(PANEL_COPY);
  } catch {
    // nothing can be kept in this browser, so there is no copy
  }
}

class AccountWindow {
  constructor(stage) {
    this.dialog = makeElement('dialog', 'wardrobe account-window');
    this.dialog.setAttribute('aria-labelledby', 'account-title');
    this.dialog.addEventListener('click', (event) => {
      if (event.target === this.dialog) this.dialog.close(); // a tap on the dark area around the window
    });
    stage.append(this.dialog);
  }

  // Every button closes the window, also the small ones at the bottom. Returns the value of the chosen one, or null when it was only closed.
  open({ title, words, cards = [], buttons, smallButtons = [], withPrivacy = false }) {
    const top = makeElement('header', 'wardrobe-top');
    const heading = makeElement('h2', '', title);
    const text = makeElement('p', 'account-words', words);
    const list = makeElement('div', 'account-answers');
    heading.id = 'account-title';
    top.append(heading);
    const cardRow = makeElement('div', 'account-cards');
    cardRow.append(...cards);
    const foot = makeElement('footer', 'account-foot');
    if (withPrivacy) foot.append(makePrivacyLink());
    this.dialog.replaceChildren(top, text, cardRow, list, foot);
    return new Promise((resolve) => {
      let chosen = null;
      buttons.forEach(({ button }) => list.append(button));
      smallButtons.forEach(({ button }) => foot.append(button));
      [...buttons, ...smallButtons].forEach(({ value, button }) => {
        button.addEventListener('click', () => {
          chosen = value;
          this.dialog.close();
        });
      });
      this.dialog.addEventListener('close', () => resolve(chosen), { once: true });
      this.dialog.showModal();
      sound.play('panel');
    });
  }
}

function kingdomCard(title, { kingdom, savedAt }) {
  const card = makeElement('section', 'account-card');
  const { day, stock } = kingdom;
  const gold = shortAmount(Math.floor(stock.gold));
  const time = new Date(savedAt).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const lines = [`Day ${day}`, `${gold} gold, ${stock.people} people`, time];
  const heading = makeElement('h3', '', title);
  const rows = lines.map((line) => makeElement('p', '', line));
  card.append(heading, ...rows);
  return card;
}

// main.js can start later than this script, because it waits for the guests of the day. Its first frame saves the game.
async function waitForGame() {
  while (typeof saveKingdom !== 'function') {
    await new Promise((resolve) => setTimeout(resolve, START_CHECK_EVERY));
  }
  await new Promise((resolve) => requestAnimationFrame(resolve));
}

class Account {
  constructor(button) {
    this.button = button;
    this.window = new AccountWindow(document.querySelector('.stage'));
    this.user = null;
    this.sync = null;
    this.isSignedOut = false; // without wanting it, while the game was going on
    this.rankingButton = document.getElementById('ranking-button');
    this.ranking = new RankingWindow(this.rankingButton, this);
    button.addEventListener('click', () => this.open());
  }

  async begin() {
    const who = await whoPlays;
    if (!who) return; // no server: the game stays as it is
    const { loginReady, user } = who;
    const hasAccounts = loginReady || user !== null;
    document.getElementById('ideas-link').hidden = false;
    if (hasAccounts) await waitForGame();
    this.user = user;
    this.rankingButton.hidden = false;
    if (!hasAccounts) return;
    this.showButton();
    this.tellFailure();
    if (user) this.beginSync();
  }

  showButton() {
    const label = this.user ? `Signed in as ${this.user.name}` : 'Sign in';
    this.button.innerHTML = playerPicture(this.user !== null);
    this.button.setAttribute('aria-label', label);
    this.button.hidden = false;
  }

  tellFailure() {
    const hasFailed = playGate.takeFailure();
    if (hasFailed) places.announce('Signing in did not work');
  }

  beginSync() {
    const askPlayer = (kingdoms) => this.askPlayer(kingdoms);
    const onSignedOut = () => { this.isSignedOut = true; };
    this.sync = new KingdomSync(this.user, askPlayer, onSignedOut);
    hallInput.askFirst = () => this.askToSignInAgain();
    this.sync.look();
    setInterval(() => this.sendWhileSeen(), SYNC_EVERY * 1000);
    window.addEventListener('focus', () => this.sync.lookAgain());
    document.addEventListener('visibilitychange', () => (document.hidden ? this.sync.sendNews(true) : this.sync.lookAgain()));
  }

  // Nobody is disturbed while the people are asking. When the king wants to go to sleep there is time for it. Returns false
  // when there is nothing to ask, and then the night comes at once.
  askToSignInAgain() {
    const isAsking = this.isSignedOut && playGate.isNeeded;
    if (isAsking) this.signInAgain();
    return isAsking;
  }

  // Everything is in this browser and is sent after the sign-in. When that is not possible now, the next evening asks again.
  async signInAgain() {
    saveKingdom();
    const who = await playGate.pass({ isPlaying: true });
    if (who?.user) {
      location.reload();
      return;
    }
    places.announce('Signing in is not possible now. Your kingdom is safe here.');
    game.goToSleep();
  }

  // Never fails, and does not take long: the ranking can be looked at without it.
  async sendKingdom() {
    if (!this.user) return;
    const patience = new Promise((resolve) => { setTimeout(resolve, RANKING_PATIENCE); });
    await Promise.race([this.sync.sendNow(), patience]);
  }

  sendWhileSeen() {
    if (!document.hidden) this.sync.sendNews();
  }

  async askPlayer({ local, remote }) {
    const here = kingdomCard('On this device', local);
    const there = remote ? [kingdomCard('In your account', remote)] : [];
    const words = remote
      ? 'You have two kingdoms. Which one do you want to keep? The other one will be gone.'
      : 'Somebody else has played on this device. Do you want to take this kingdom with you?';
    const keepHere = makeAnswer(remote ? 'Keep this device\'s' : 'Take it with me');
    const keepThere = makeAnswer(remote ? 'Keep my account\'s' : 'Start a new one');
    const buttons = [{ value: 'local', button: keepHere }, { value: 'remote', button: keepThere }];
    const title = remote ? 'Two kingdoms' : 'Whose kingdom is this?';
    const answer = await this.window.open({ title, words, cards: [here, ...there], buttons });
    return answer ?? 'later';
  }

  async open() {
    if (this.user) {
      await this.openSignedIn();
      return;
    }
    if (this.askToSignInAgain()) return;
    const title = 'Take your kingdom with you';
    const words = 'Sign in, and your kingdom goes on where you left it, on every device.';
    const buttons = [{ value: 'login', button: makeAnswer('Sign in with Google') }, { value: null, button: makeAnswer('Not now', 'refuse') }];
    const answer = await this.window.open({ title, words, buttons, withPrivacy: true });
    if (answer === 'login') location.assign('/api/auth/google');
  }

  async openSignedIn() {
    const { name, isAdmin, kingdomName } = this.user;
    const words = `You are signed in as ${name}. Your kingdom is saved in your account.`;
    const cards = kingdomName ? [this.makeNameCard(kingdomName)] : [];
    const buttons = [{ value: null, button: makeAnswer('Back to the game') }, { value: 'logout', button: makeAnswer('Sign out', 'refuse') }];
    const panelButton = { value: 'panel', button: makeLinkButton('Admin panel') };
    const deleteButton = { value: 'delete', button: makeLinkButton('Delete my account') };
    const smallButtons = isAdmin ? [panelButton, deleteButton] : [deleteButton];
    const answer = await this.window.open({ title: 'Your account', words, cards, buttons, smallButtons, withPrivacy: true });
    if (answer === 'logout') await this.signOut();
    if (answer === 'panel') await openAdminPanel();
    if (answer === 'delete') await this.askAboutDeleting();
  }

  makeNameCard(kingdomName) {
    const card = makeElement('section', 'account-card account-name');
    const heading = makeElement('h3', '', kingdomName);
    const link = makeLinkButton('Change the name');
    heading.dir = 'auto';
    link.addEventListener('click', () => this.rename());
    card.append(heading, link);
    return card;
  }

  async rename() {
    this.window.dialog.close();
    const newName = await playGate.rename(this.user.kingdomName);
    if (newName) this.user.kingdomName = newName;
    this.open();
  }

  async askAboutDeleting() {
    const words = 'The name of your kingdom, its place in the ranking, your nickname, your votes and everything you wrote to the king will be gone, with all answers to it. So will the kingdom in your account. The one in this browser stays. Nobody can bring the account back.';
    const deleteButton = makeAnswer('Delete it', 'refuse');
    deleteButton.disabled = true;
    setTimeout(() => { deleteButton.disabled = false; }, READING_TIME);
    const buttons = [{ value: null, button: makeAnswer('Keep it') }, { value: 'delete', button: deleteButton }];
    const answer = await this.window.open({ title: 'Delete your account?', words, buttons });
    if (answer === 'delete') await this.deleteAccount();
  }

  async deleteAccount() {
    const wasOver = this.sync.isOver;
    this.sync.isOver = true; // nothing more is sent, also from now on
    let isSignedOut = false; // in another window, or the session has ended: then nothing was deleted now
    try {
      const { status } = await sendToServer('/api/me', 'DELETE', {});
      isSignedOut = status === 401;
      if (status !== 200 && !isSignedOut) throw new Error('refused');
    } catch {
      this.sync.isOver = wasOver;
      places.announce('Deleting did not work');
      return;
    }
    this.user = null;
    this.showButton();
    if (isSignedOut) {
      this.isSignedOut = true;
      places.announce('You were signed out. Sign in again to delete.');
      return;
    }
    this.sync.isDeleted = true;
    this.sync.forgetLink();
    const buttons = [{ value: null, button: makeAnswer('Close') }];
    await this.window.open({ title: 'Your account is deleted', words: 'Your kingdom is still here, in this browser.', buttons });
    this.leave();
  }

  // From here on nobody plays, except on one's own computer. The page begins again with the question who is there.
  leave() {
    if (playGate.isNeeded) location.reload();
  }

  // The kingdom stays in this browser as well.
  async signOut() {
    saveKingdom();
    await this.sync.sendNews();
    try {
      const { status } = await sendToServer('/api/auth/logout', 'POST', {});
      if (status !== 200) throw new Error('refused');
    } catch {
      places.announce('Signing out did not work');
      return;
    }
    this.sync.isOver = true;
    this.user = null;
    this.showButton();
    this.leave();
  }
}

if (typeof location === 'object' && location.protocol.startsWith('http')) {
  const account = new Account(document.getElementById('account'));
  account.begin();
}
