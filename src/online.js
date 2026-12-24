// A player with a name and a password can rule on from any device. The scribe keeps a copy of everything that this browser remembers.
// The game itself does not know about it: it goes on saving in the browser, and this file carries the copy to and fro.
{
  const STATE_KEY = 'king-game-online';
  const OURS = 'king-game-'; // everything that the game remembers begins with this
  const STAYS_HERE = [STATE_KEY, SOUND_STORAGE_KEY]; // belongs to the device, not to the kingdom
  const SEND_EVERY = 45; // seconds
  const LOOK_AGAIN = 60; // seconds that somebody was away before another device is thought of
  const PATIENCE = 12000; // milliseconds for one answer

  const TROUBLES = {
    name: () => 'A name has 2 to 20 letters.',
    password: () => 'A password has at least 6 letters.',
    wrong: () => 'That is not the password for this name.',
    crowded: () => 'Too many knocks at the gate. Please come back in an hour.',
    locked: ({ seconds }) => `Too many wrong guesses. The guard lets you try again in ${seconds > 90 ? `${Math.ceil(seconds / 60)} minutes` : `${seconds} seconds`}.`,
    unknown: (_, name) => `The scribe has never heard of ${name}. Are you new here?`,
    far: () => 'The scribe cannot be reached now. Your kingdom is safe in this browser.',
  };
  const WELCOME = 'The scribe keeps your kingdom. Rule on from any device!';
  const NO_LETTERS = 'Remember the password well: nobody can send you a new one.';

  // ---- what this browser remembers
  const memory = () => {
    try {
      const state = JSON.parse(localStorage.getItem(STATE_KEY));
      return isObject(state) ? state : {};
    } catch {
      return {};
    }
  };
  const remember = (change) => localStorage.setItem(STATE_KEY, JSON.stringify({ ...memory(), ...change }));
  const isShared = (key) => key.startsWith(OURS) && !STAYS_HERE.includes(key);
  const belongings = () => Object.fromEntries(Object.keys(localStorage).filter(isShared).sort().map((key) => [key, localStorage.getItem(key)]));
  function kingdomIn(things) {
    try {
      const { day, decisions, stock, stories } = JSON.parse(things[SAVE_KEY]);
      return { day, gold: Math.round(stock.gold), isFresh: day === 1 && decisions === 0, mark: [day, decisions, stories.answers].join('/') };
    } catch {
      return { day: 1, gold: 0, isFresh: true, mark: '' };
    }
  }

  // ---- a month of ruling is 70 000 letters long and much of it repeats itself
  const through = (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream));
  async function pack(text) {
    if (typeof CompressionStream === 'undefined') return 'js:' + text;
    const bytes = new Uint8Array(await through(text, new CompressionStream('gzip')).arrayBuffer());
    let letters = '';
    for (let i = 0; i < bytes.length; i += 8192) letters += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return 'gz:' + btoa(letters);
  }
  async function unpack(packed) {
    const rest = packed.slice(3);
    const text = packed.startsWith('gz:') ? await through(Uint8Array.from(atob(rest), (letter) => letter.charCodeAt(0)), new DecompressionStream('gzip')).text() : rest;
    const things = JSON.parse(text);
    if (!isObject(things) || !Object.values(things).every((value) => typeof value === 'string')) throw new Error('not a kingdom');
    return Object.fromEntries(Object.entries(things).filter(([key]) => isShared(key)));
  }

  async function ask(name, question) {
    const answer = await fetch(`${ONLINE.url}/rest/v1/rpc/${name}`, {
      method: 'POST', headers: { apikey: ONLINE.key, 'Content-Type': 'application/json' }, body: JSON.stringify(question), signal: AbortSignal.timeout(PATIENCE),
    });
    if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
    return answer.status === 204 ? null : answer.json();
  }

  class Scribe {
    constructor() {
      this.sent = null; // the text of the last copy
      this.sentAt = this.lookedAt = performance.now();
      this.isBusy = false;
      this.window = new Ledger(this);
      if (memory().greet) {
        remember({ greet: undefined });
        places.announce(`Welcome back, ${memory().name}!`);
      }
      if (memory().token) this.work(() => this.look());
      else if (!memory().later) this.window.open();
      setInterval(() => {
        if (!document.hidden && performance.now() - this.sentAt > SEND_EVERY * 1000) this.work(() => this.send());
      }, 5000);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.work(() => this.send());
        else if (performance.now() - this.lookedAt > LOOK_AGAIN * 1000) this.work(() => this.look());
      });
    }

    // One thing at a time. Without the scribe the game simply goes on.
    async work(task) {
      if (this.isBusy || !memory().token) return false;
      this.isBusy = true;
      try {
        await task();
        this.isFar = false;
      } catch (error) {
        this.isFar = true;
        console.warn('The scribe cannot be reached.', error);
      }
      this.isBusy = false;
      return !this.isFar;
    }

    hasLeft() {
      remember({ token: undefined, version: undefined, mark: undefined });
      this.window.open('Please tell the scribe your name again.');
    }

    // Brings the copy to the scribe.
    async send() {
      this.sentAt = performance.now();
      if (kingdomSave.isOff) return;
      saveKingdom();
      const things = belongings();
      const text = JSON.stringify(things);
      if (text === this.sent) return;
      const { token, version = 0 } = memory();
      const { day, gold, mark } = kingdomIn(things);
      const answer = await ask('king_store', { token, known: version, new_save: await pack(text), new_day: day, new_gold: gold });
      if (answer.error === 'left') this.hasLeft();
      else if (answer.error === 'newer') await this.look();
      else if (answer.error) throw new Error(answer.error);
      else {
        this.sent = text;
        this.savedAt = Date.now();
        remember({ version: answer.version, mark });
      }
    }

    // Has somebody ruled on from another device since?
    async look() {
      this.lookedAt = performance.now();
      const { token, version = 0, mark } = memory();
      const kept = await ask('king_load', { token, known: version });
      if (kept.error) {
        this.hasLeft();
        return;
      }
      if (kept.version === version && version > 0) return;
      if (kept.version === 0) {
        remember({ version: 0 });
        await this.send();
        return;
      }
      saveKingdom();
      const here = kingdomIn(belongings());
      if (here.isFresh || here.mark === mark || (await this.window.choose(here, kept)) === 'there') await this.take(kept);
      else {
        remember({ version: kept.version });
        this.sent = null;
        await this.send();
      }
    }

    // The kingdom from the scribe moves in. The page begins again with it.
    async take({ save, version }) {
      const things = await unpack(save);
      kingdomSave.isOff = true; // nothing is written over it any more
      Object.keys(localStorage).filter(isShared).forEach((key) => localStorage.removeItem(key));
      Object.entries(things).forEach(([key, value]) => localStorage.setItem(key, value));
      remember({ version, mark: kingdomIn(things).mark, greet: true });
      location.reload();
    }

    async enter(name, pass, isNew) {
      const answer = await ask('king_enter', { player_name: name, pass, is_new: isNew });
      if (answer.error) return answer;
      remember({ token: answer.token, name: answer.name, version: undefined, mark: undefined, later: undefined });
      await this.work(() => this.look());
      return answer;
    }

    // The next player at this device gets a new kingdom. Nothing is forgotten before the scribe has it.
    async leave() {
      if (!(await this.work(() => this.send())) || this.window.isChoosing || !memory().token) return false;
      kingdomSave.isOff = true;
      ask('king_leave', { token: memory().token }).catch(() => {}).finally(() => {
        Object.keys(localStorage).filter(isShared).forEach((key) => localStorage.removeItem(key));
        localStorage.removeItem(STATE_KEY);
        location.reload();
      });
      return true;
    }
  }

  // ---- the window, like the one with the king's promises
  const button = (label, style = 'accept', type = 'button') => {
    const made = document.createElement('button');
    made.type = type;
    made.className = 'answer ' + style;
    made.innerHTML = '<span class="face"></span>';
    made.firstElementChild.textContent = label;
    return made;
  };
  const line = (text, className = '') => Object.assign(document.createElement('p'), { textContent: text, className });

  class Ledger {
    constructor(scribe) {
      this.scribe = scribe;
      this.dialog = document.createElement('dialog');
      this.dialog.id = 'ledger';
      this.dialog.className = 'wardrobe ledger';
      this.dialog.setAttribute('aria-labelledby', 'ledger-title');
      this.dialog.innerHTML = '<header class="wardrobe-top"><h2 id="ledger-title"></h2></header><div class="ledger-page"><span class="ledger-king"></span><div class="ledger-text"></div></div>';
      this.title = this.dialog.querySelector('h2');
      this.text = this.dialog.querySelector('.ledger-text');
      document.querySelector('.stage').append(this.dialog);
      this.dialog.addEventListener('keydown', (event) => event.stopPropagation()); // letters of a name are not answers to a guest
      this.dialog.addEventListener('cancel', (event) => {
        if (this.isChoosing) event.preventDefault();
        else this.later();
      });
      this.door = button('', 'start-over ledger-button');
      this.door.addEventListener('click', () => this.open());
      document.getElementById('start-over').before(this.door);
      this.nameDoor();
    }

    nameDoor() {
      const { token, name } = memory();
      this.door.firstElementChild.textContent = token ? `Ruler: ${name}` : 'Rule on any device';
    }

    show(title, ...parts) {
      this.title.textContent = title;
      this.dialog.querySelector('.ledger-king').innerHTML = pictureOf(drawKingPortrait(places.game.levels.gold));
      this.text.replaceChildren(...parts);
      if (!this.dialog.open) this.dialog.showModal();
    }

    close() {
      this.dialog.close();
      this.nameDoor();
    }

    later() {
      if (!memory().token) remember({ later: true });
      this.close();
    }

    open(words = WELCOME) {
      if (memory().token) this.showPlayer();
      else this.showDoor(words);
    }

    showDoor(words) {
      const form = document.createElement('form');
      form.innerHTML = `<label><span>Name</span><input name="username" autocomplete="username" autocapitalize="words" spellcheck="false" maxlength="20" required></label>
        <label><span>Password</span><input name="password" type="password" autocomplete="current-password" minlength="6" maxlength="72" required></label>`;
      const [nameField, passField] = form.querySelectorAll('input');
      const said = line(words, 'ledger-words');
      said.setAttribute('aria-live', 'polite');
      const enter = button('Rule', 'accept', 'submit');
      const alone = button('Play without a name', 'start-over');
      alone.addEventListener('click', () => this.later());
      const row = document.createElement('div');
      row.className = 'ledger-answers';
      row.append(enter, alone);
      form.append(row);
      let isNew = false;
      const say = (text, asksNew = false) => {
        said.textContent = text;
        isNew = asksNew;
        enter.firstElementChild.textContent = asksNew ? 'Yes, I am new' : 'Rule';
      };
      nameField.addEventListener('input', () => isNew && say(WELCOME));
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (enter.disabled) return;
        enter.disabled = true;
        const name = nameField.value.trim().replace(/\s+/g, ' ');
        try {
          const answer = await this.scribe.enter(name, passField.value, isNew);
          if (!answer.error) {
            if (!this.isChoosing) this.close();
            places.announce(isNew ? `Long live ${answer.name}!` : `Welcome back, ${answer.name}!`);
          } else if (answer.error === 'unknown') say(`${TROUBLES.unknown(answer, name)} ${NO_LETTERS}`, true);
          else say((TROUBLES[answer.error] ?? TROUBLES.far)(answer, name));
        } catch {
          say(TROUBLES.far());
        }
        enter.disabled = false;
      });
      this.show('Who rules here?', said, form);
      nameField.focus();
    }

    showPlayer() {
      const { savedAt, isFar } = this.scribe;
      const minutes = Math.floor((Date.now() - savedAt) / 60000);
      const said = line(isFar ? TROUBLES.far() : savedAt ? `The scribe wrote everything down ${minutes < 1 ? 'a moment' : minutes === 1 ? 'a minute' : `${minutes} minutes`} ago.` : 'The scribe has your kingdom.', 'ledger-words');
      said.setAttribute('aria-live', 'polite');
      const stay = button('Rule on');
      const leave = button('Leave this device', 'start-over');
      stay.addEventListener('click', () => this.close());
      leave.addEventListener('click', async () => {
        leave.disabled = true;
        if (await this.scribe.leave()) return;
        leave.disabled = false;
        if (!this.isChoosing) said.textContent = TROUBLES.far();
      });
      const row = document.createElement('div');
      row.className = 'ledger-answers';
      row.append(stay, leave);
      this.show(memory().name, said, line('Whoever leaves takes the kingdom along. The next player begins with a new one.', 'ledger-note'), row);
    }

    // Two devices, two kingdoms. Only one can stay, so the player decides.
    choose(here, there) {
      this.isChoosing = true;
      return new Promise((decide) => {
        const card = (place, { day, gold }, when, answer) => {
          const made = button('', 'ledger-card');
          made.firstElementChild.replaceChildren(line(place), Object.assign(document.createElement('b'), { textContent: `Day ${day}` }), line(`${shortAmount(gold)} gold`), line(when));
          made.addEventListener('click', () => {
            this.isChoosing = false;
            this.close();
            decide(answer);
          });
          return made;
        };
        const cards = document.createElement('div');
        cards.className = 'ledger-cards';
        const savedAt = new Date(there.saved_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
        cards.append(card('With the scribe', there, savedAt, 'there'), card('On this device', here, 'now', 'here'));
        this.show('Two kingdoms!', line('Which one shall stay? The other one will be gone.', 'ledger-words'), cards);
      });
    }
  }

  if (ONLINE.url && !dailyKingdom && location.protocol.startsWith('http')) new Scribe();
}
