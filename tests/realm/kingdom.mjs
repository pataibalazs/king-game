// A kingdom without its pictures: the guests, the amounts and the nights as in game.js and visitors.js. For the tests.
import { createRequire } from 'node:module';
import { loadGame } from '../load-game.mjs';

const require = createRequire(import.meta.url);
const { withUsefulPieces } = require('../../tools/balance/realm.js');

const QUEUE_LENGTH = 6;
const NO_SOUND = ['src/sound.js'];

// Chance that can be repeated.
export function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export function loadRules(seed = 1) {
  const run = loadGame({ last: 'src/save.js', without: ['src/day-plan.js', ...NO_SOUND], world: { chance: seededRandom(seed) }, before: 'Math.random = chance;' });
  return run;
}

export class TestKingdom {
  constructor({ seed = 1, amounts, day = 1, run = loadRules(seed) }) {
    this.run = run;
    this.rules = run(`({
      partsOfAnswer, amountsAfter, amountsOfMorning, changeOfAnswer, missingGoodFor, moodOf, realmVisitorsAfter, readyRequest, countOfLeaving, isOfTheRealm, withPieces, mostPiecesOf,
    })`);
    this.random = seededRandom(seed + 77);
    this.audience = run('new Audience()');
    this.amounts = { gold: 50, bread: 40, wood: 20, people: 10, happiness: 50, ...amounts };
    this.day = day;
    this.queue = [];
    while (this.queue.length < QUEUE_LENGTH) this.callNext();
  }

  callNext() {
    const present = this.queue.map(({ name }) => name);
    const request = this.audience.next(present);
    this.queue.push(request);
  }

  // decide(request, { amounts, canAccept, canRefuse }) returns true for a yes. Returns everybody who was there.
  playDay(decide) {
    const { audience, rules } = this;
    const count = audience.countOf(this.day);
    const seen = [];
    for (let decisions = 1; decisions <= count; decisions += 1) {
      const { amounts } = this;
      const asked = audience.readyRequest(this.queue[0], this.day, amounts);
      const request = withUsefulPieces(rules, asked, amounts);
      const canAccept = !rules.missingGoodFor(request.change, amounts);
      const canRefuse = !request.isForced;
      const wanted = decide(request, { amounts, canAccept, canRefuse });
      const accepted = canRefuse ? wanted && canAccept : true;
      const role = audience.roleOf(request.id);
      const change = rules.changeOfAnswer(request, accepted, role, amounts);
      const { now, later } = rules.partsOfAnswer(request, accepted, change);
      this.amounts = rules.amountsAfter(amounts, now);
      audience.effects.begin(request.id, later);
      if (accepted) audience.begin(request, this.day);
      audience.countMagic(request, accepted);
      audience.record(request, this.day, accepted, decisions);
      seen.push({ request, accepted, canAccept, canRefuse, role, before: amounts, after: this.amounts, later });
      this.queue.shift();
      this.callNext();
    }
    this.amounts = audience.endDay(this.day, this.amounts);
    return seen;
  }

  // Everything is written down and read again, as after closing the page.
  reopen() {
    const { run, day, amounts } = this;
    const fleet = { ships: [], levels: { sails: 0, hold: 0, chest: 0 }, hasMaster: false, gold: 0, worms: 0, wormDay: 0 };
    const people = run('packAudience')(this.audience, this.queue);
    const kingdom = { version: run('SAVE_VERSION'), happinessScale: 100, savedAt: 1, day, decisions: 0, stock: amounts, morning: amounts, known: [], shown: [], ...people, fleet, paid: { kitchen: 0, forest: 0, inn: 0 } };
    const text = JSON.stringify(kingdom);
    const saved = JSON.parse(text);
    if (!run('isKingdom')(saved)) throw new Error('the save is not accepted');
    this.audience = run('new Audience()');
    run('unpackAudience')(this.audience, saved);
    this.amounts = run('withHappiness')(saved).stock;
    this.queue = [];
    while (this.queue.length < QUEUE_LENGTH) this.callNext();
  }

  sleep() {
    const { audience, rules } = this;
    const evening = this.amounts;
    const visitors = [...rules.realmVisitorsAfter(evening, this.random()), ...audience.visitorsAboutMissions()];
    this.queue = audience.makeRoomFor(visitors, this.queue, this.day + 1);
    this.amounts = rules.amountsOfMorning(evening);
    audience.storybook.takeNews();
    this.day += 1;
    audience.openPlacesOf(this.day);
  }
}

const SMALL_DEBT = 40; // gold
const DEEP_DEBT = -100;

// Borrows only small sums, never bread or wood, gives the angry villagers what they want, and lets taxes be collected
// only when his debt is deep.
export function sensibleKing(request, { amounts, canAccept }) {
  if (request.isIll || request.mission?.isOpen) return false; // a fifth of the people would die, or all of them would be unhappy for ever
  if (request.id === 'angry-villagers') return true;
  if (request.id === 'tax-collector') return amounts.gold <= DEEP_DEBT;
  const { gold = 0, bread = 0, wood = 0, happiness = 0 } = request.change ?? {};
  if (happiness < 0 && amounts.happiness < 50) return false; // not while the people are unhappy anyway
  const isGoldFine = gold >= 0 || amounts.gold + gold >= 0 || -gold <= SMALL_DEBT;
  const isBreadFine = bread >= 0 || amounts.bread + bread >= 0;
  const isWoodFine = wood >= 0 || amounts.wood + wood >= 0;
  return canAccept && isGoldFine && isBreadFine && isWoodFine;
}
export const alwaysYes = () => true;
export const alwaysNo = () => false;
