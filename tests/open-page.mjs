// Opens the game without drawing it, and plays like game.js and visitors.js. For the tests.
import assert from 'node:assert/strict';
import { loadGame } from './load-game.mjs';

const QUEUE_LENGTH = 6;
export const { STORY_PLACES, USUAL_DAY } = loadGame({ without: ['src/day-plan.js'] })(`{
  const { villager, funny, trade, lasting } = DAY_MIX;
  ({ STORY_PLACES: STORY_SLOTS.length, USUAL_DAY: villager + funny + trade + lasting + STORY_SLOTS.length });
}`);
export const MONDAY = '2026-05-04';
export const TUESDAY = '2026-05-05';
export const PLANS = {
  [MONDAY]: ['chestnut', 'chancellor-quillby', 'sir-cedric-clatterby', 'paloma-daub', 'midnight-mittens', 'granny-purl', 'odo-bigpumpkin'],
  [TUESDAY]: ['a-quiet-stranger', 'scarlet-the-pirate', 'florian-holdstill', 'bumbles', 'fungilina', 'count-valentin-plumeworth', 'goldie-the-wish-fish'],
};
// Every "new Date()" of the game shows the date of the test.
const CLOCK = `{
  const RealDate = Date;
  Date = class extends RealDate {
    constructor(...parts) {
      super(...(parts.length > 0 ? parts : [clock.date + 'T12:00:00']));
    }
  };
}`;
export const pause = (milliseconds) => new Promise((resolve) => { setTimeout(resolve, milliseconds); });

export function memoryStorage(entries = {}) {
  const stored = new Map(Object.entries(entries));
  return {
    getItem: (key) => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, String(value)),
    removeItem: (key) => stored.delete(key),
  };
}

// One opened page: the scripts up to save.js, a clock, and a server that answers with "answer(date)".
export async function openPage({ date = MONDAY, storage = memoryStorage(), answer = (asked) => PLANS[asked] ?? null, delay = 0, protocol = 'https:', saved = null, after = {} } = {}) {
  const asked = [];
  const clock = { date };
  const fetch = async (address) => {
    const wanted = new URL(address, 'https://game.test').searchParams.get('date');
    asked.push(wanted);
    if (delay > 0) await pause(delay); // without a delay no timer, or it runs a race with the patience of the game
    const guests = answer(wanted);
    return { ok: true, json: async () => ({ date: wanted, guests }) };
  };
  const world = { fetch, localStorage: storage, location: { protocol }, clock };
  const run = loadGame({ last: 'src/save.js', without: ['src/sound.js', 'src/economy.js'], more: ['src/ships.js'], world, before: CLOCK, after });
  const loaded = performance.now();
  await run('dayPlanOpened');
  const waited = performance.now() - loaded;
  const page = new Page(run, saved);
  return Object.assign(page, { asked, waited, storage, clock });
}

// Plays like game.js and visitors.js, only without drawing.
export class Page {
  constructor(run, saved = null) {
    this.audience = run('new Audience()');
    this.run = run;
    this.day = saved?.day ?? 1;
    this.decisions = saved?.decisions ?? 0;
    if (saved) {
      assert.ok(run('isKingdom')(saved), 'the save is accepted');
      run('unpackAudience')(this.audience, saved);
    }
    this.queue = [];
    while (this.queue.length < QUEUE_LENGTH) this.callNext();
    this.wanted = this.audience.countOf(this.day);
  }

  callNext() {
    const present = this.queue.map(({ name }) => name);
    const request = this.audience.next(present);
    assert.ok(request.words, 'everybody has something to say');
    assert.ok(!present.includes(request.name), `${request.name} stands in the hall twice`);
    this.queue.push(request);
  }

  answer(accepted = true) {
    const [request] = this.queue;
    this.decisions += 1;
    const amounts = { gold: 100, bread: 40, wood: 20, people: 10, happiness: 50 };
    const ready = this.run('readyRequest')(request, this.day, amounts);
    if (accepted) this.audience.begin(ready, this.day);
    this.audience.countMagic(request, accepted);
    this.audience.record(request, this.day, accepted, this.decisions);
    this.queue.shift();
    this.callNext();
    return request;
  }

  sleep() {
    assert.equal(this.decisions, this.wanted);
    this.day += 1;
    this.decisions = 0;
    this.audience.openPlacesOf(this.day);
    this.wanted = this.audience.countOf(this.day);
  }

  // Returns the requests of the rest of this day. A yes can bring one more guest a day, a no never does.
  playDay(accepted = true) {
    const requests = [];
    while (this.decisions < this.wanted) requests.push(this.answer(accepted));
    this.sleep();
    return requests;
  }

  save() {
    const { audience, day, decisions } = this;
    const stock = { gold: 1, bread: 1, wood: 1, people: 1 };
    const levels = { sails: 0, hold: 0, chest: 0 };
    const kingdom = {
      version: this.run('SAVE_VERSION'), savedAt: 1, day, decisions, stock, morning: stock, known: [], shown: [],
      ...this.run('packAudience')(audience, this.queue),
      fleet: { ships: [], levels, hasMaster: false, gold: 0, worms: 0, wormDay: 0 }, paid: { kitchen: 0, forest: 0, inn: 0 },
    };
    return JSON.parse(JSON.stringify(kingdom));
  }

  guestsOf(requests) {
    const { guests } = this.audience.guestBook;
    return requests.map(({ id }) => id).filter((id) => guests.has(id));
  }
}
