// Asks the server which guests come on today's date. They are the same for every player, see planNextDay() in
// quests/guest-book.js. The game never depends on it: without an answer every day is planned by chance.
const DAY_PLAN = {
  key: 'king-game-day-plans', // where this browser keeps the answers
  address: '/api/plan',
  patience: 800, // milliseconds; so long the game waits for an answer before the hall opens
  givesUpAfter: 10000, // milliseconds; an answer that comes later than that is not used at all
};
const GUEST_ID = /^[a-z0-9-]{1,60}$/;

// The date where the player is, like "2026-05-01".
function localDate(moment = new Date()) {
  const year = String(moment.getFullYear());
  const month = String(moment.getMonth() + 1).padStart(2, '0');
  const day = String(moment.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function localTomorrow(moment = new Date()) {
  const tomorrow = new Date(moment);
  tomorrow.setDate(moment.getDate() + 1);
  return localDate(tomorrow);
}

// Only a list of names is a plan. null stands for a date without one.
function cleanGuests(guests) {
  if (!Array.isArray(guests)) return null;
  const ids = guests.filter((id) => typeof id === 'string' && GUEST_ID.test(id));
  const differentIds = [...new Set(ids)];
  return differentIds.length > 0 ? differentIds : null;
}

class DayPlan {
  constructor() {
    this.answers = this.readAnswers(); // date -> { guests, askedOn }
    this.openQuestions = new Set(); // dates that the server has not answered yet
  }

  // The ids of the guests on a date, or null when nobody has planned it or the answer is not here yet.
  guestsOn(date) {
    const answer = this.answers.get(date);
    return answer ? answer.guests : null;
  }

  // The answer about a date from today, not one that was kept yesterday.
  isFresh(date) {
    return this.answers.get(date)?.askedOn === localDate();
  }

  // On a slow connection the guests of a date can still be on their way. Without a network nothing is.
  isExpecting(date) {
    const isKnown = this.guestsOn(date) !== null || this.isFresh(date);
    return !isKnown && this.openQuestions.has(date);
  }

  // The hall waits for this before it opens. What was asked yesterday may have changed since, so it is asked again.
  // When the answer takes longer, the first guests wait outside for it, see openDoors() in game.js.
  async open() {
    const today = localDate();
    const tomorrow = localTomorrow();
    const isFresh = this.isFresh(today);
    const answer = this.ask(today);
    this.ask(tomorrow);
    if (isFresh) return;
    const patience = new Promise((resolve) => { setTimeout(resolve, DAY_PLAN.patience); });
    await Promise.race([answer, patience]);
  }

  // Never fails. A late answer is kept too, and the next day that begins can use it.
  async ask(date) {
    if (!DayPlan.hasServer) return;
    const giveUp = new AbortController();
    const timer = setTimeout(() => giveUp.abort(), DAY_PLAN.givesUpAfter);
    this.openQuestions.add(date);
    try {
      const response = await fetch(`${DAY_PLAN.address}?date=${date}`, { signal: giveUp.signal });
      if (!response.ok) return;
      const plan = await response.json();
      const isForThisDate = plan?.date === date;
      if (isForThisDate) this.keep(date, cleanGuests(plan.guests));
    } catch {
      // no network, no server or no plan: chance decides
    } finally {
      clearTimeout(timer);
      this.openQuestions.delete(date);
    }
  }

  keep(date, guests) {
    const today = localDate();
    this.answers.set(date, { guests, askedOn: today });
    const stillUseful = [...this.answers].filter(([answered]) => answered >= today);
    this.answers = new Map(stillUseful);
    const text = JSON.stringify(Object.fromEntries(this.answers));
    try {
      localStorage.setItem(DAY_PLAN.key, text);
    } catch {
      // without storage it is asked again the next time
    }
  }

  readAnswers() {
    try {
      const text = localStorage.getItem(DAY_PLAN.key);
      const saved = Object.entries(JSON.parse(text) ?? {});
      const answers = saved.map(([date, { guests, askedOn }]) => [date, { guests: cleanGuests(guests), askedOn }]);
      return new Map(answers);
    } catch {
      return new Map();
    }
  }

  static get hasServer() {
    return location.protocol.startsWith('http');
  }
}

const dayPlan = new DayPlan();
const dayPlanOpened = dayPlan.open(); // as early as possible, while the rest of the game is still loading
