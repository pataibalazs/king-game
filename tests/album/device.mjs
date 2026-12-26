// One opened page of the game without its pictures: the book of faces, the save and the account, over a storage that
// stays when the page is opened again.
import { loadGame } from '../load-game.mjs';

const SCRIPTS = ['src/album/members.js', 'src/album/records.js', 'src/album/seals.js', 'src/album.js', 'src/save.js', 'src/window-parts.js', 'src/account.js'];
export const SAVE_KEY = 'king-game-kingdom';
const STOCK = '{ gold: 50, bread: 40, wood: 20, people: 10 }';

export function memoryStorage(entries = {}) {
  const stored = new Map(Object.entries(entries));
  return {
    getItem: (key) => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, String(value)),
    removeItem: (key) => stored.delete(key),
  };
}

// The part of main.js that saves, and a king who answers whoever the test sends to him.
const MAIN = `
  const audience = new Audience();
  const opened = kingdomSave.read();
  const kingdom = { day: opened?.day ?? 1, decisions: opened?.decisions ?? 0 };
  if (opened) unpackAudience(audience, opened);
  function saveKingdom() {
    const fleet = { ships: [], levels: { sails: 0, hold: 0, chest: 0 }, hasMaster: false, gold: 0, worms: 0, wormDay: 0 };
    kingdomSave.write({
      savedAt: clock.now, ...kingdom, stock: ${STOCK}, morning: ${STOCK}, ...packAudience(audience, []),
      fleet, paid: { kitchen: 0, forest: 0, inn: 0 }, known: [], shown: [],
    });
  }
  function meet(id, accepted = true, isStoryOver = false) {
    kingdom.decisions += 1;
    const seals = album.meet({ id, day: kingdom.day, accepted, isStoryOver });
    return JSON.stringify(seals.map((seal) => seal.id));
  }`;

export class Device {
  constructor({ storage = memoryStorage(), server = null } = {}) {
    this.storage = storage;
    this.server = server;
    this.clock = { now: 1000 };
    this.question = null; // what the player answers when both kingdoms have gone on
    this.open();
    this.save();
  }

  // Opens the page, or opens it again.
  open() {
    this.isReloading = false;
    const location = { protocol: 'file:', reload: () => { this.isReloading = true; } };
    const fetch = (path, options) => this.server.answer(path, options);
    const world = { localStorage: this.storage, location, fetch, clock: this.clock };
    this.run = loadGame({ more: SCRIPTS, world });
    this.run(MAIN);
  }

  save() {
    this.clock.now += 1000;
    this.run('saveKingdom()');
  }

  meet(id, accepted = true, isStoryOver = false) {
    const earned = this.run(`meet(${JSON.stringify(id)}, ${accepted}, ${isStoryOver})`);
    return JSON.parse(earned);
  }

  get album() {
    return JSON.parse(this.run('JSON.stringify(album.pack())'));
  }

  get names() {
    return Object.keys(this.album.faces).sort();
  }

  get saved() {
    return JSON.parse(this.storage.getItem(SAVE_KEY));
  }

  // The button in the settings, see start-over.js.
  restart() {
    this.run('album.forgetEverybody(); noteRestart()');
    this.startOver();
  }

  startOver() {
    this.run('kingdomSave.startOver()');
    this.open();
    this.save();
  }

  // Signs in, or comes back to the page while signed in. The page begins again when it has taken the other kingdom.
  async sync(player, answer = 'later') {
    this.save();
    this.asked = 0;
    const askPlayer = async () => {
      this.asked += 1;
      return answer;
    };
    for (let turn = 0; turn < 3; turn += 1) {
      const KingdomSync = this.run('KingdomSync'); // of the page that is open now
      const sync = new KingdomSync({ name: player, picture: '' }, askPlayer);
      this.server.player = player;
      await sync.look();
      if (!this.isReloading) return;
      this.open();
      this.save();
    }
    throw new Error('the page did not come to rest');
  }
}

// Keeps one save for every player, with the same rules as api/save.mjs.
export class SaveServer {
  constructor() {
    this.saves = new Map();
    this.player = null;
    this.uploads = 0;
  }

  async answer(path, { method = 'GET', body } = {}) {
    const known = this.saves.get(this.player) ?? { kingdom: null, savedAt: null };
    const reply = (status, content) => ({ status, json: async () => structuredClone(content) });
    if (method === 'GET') return reply(200, known);
    const { kingdom, savedAt, baseSavedAt } = JSON.parse(body);
    if (baseSavedAt !== known.savedAt) return reply(409, known);
    this.uploads += 1;
    this.saves.set(this.player, { kingdom, savedAt });
    return reply(200, { savedAt });
  }

  facesOf(player) {
    const { faces } = this.saves.get(player).kingdom.album;
    return Object.keys(faces).sort();
  }
}
