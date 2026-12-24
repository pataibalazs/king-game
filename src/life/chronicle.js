// Counts what has happened in this kingdom, for everybody who wants to know: the king's book, the secret guests, the
// chapters of the reign. It only listens.
//
//   people     idOf(name) -> { first, last, yes, no }   the days of the first and last visit, and how often he heard what
//   chapters   id of a chapter -> 'yes' | 'no'           the last answer
//   yes, no    all answers.   row: { answer, length }    the same answer so many times in a row.   bestRow: { yes, no }
//   gained, spent   { gold, bread, wood, people }        by the answers in the hall
//   deeds      deed -> how often (or how much), see errands.js      visits   place -> how often the king was there
//   specials   kind -> { yes, no }                       the special visitors
class Chronicle {
  constructor() {
    const amounts = { gold: 0, bread: 0, wood: 0, people: 0 };
    this.example = { people: listed({ first: 0, last: 0, yes: 0, no: 0 }), chapters: listed(''), yes: 0, no: 0, row: { answer: '', length: 0 }, bestRow: { yes: 0, no: 0 }, gained: amounts, spent: amounts, deeds: listed(0), visits: listed(0), specials: listed({ yes: 0, no: 0 }) };
    Object.assign(this, this.empty());
  }

  empty() {
    const amounts = () => ({ gold: 0, bread: 0, wood: 0, people: 0 });
    return { people: {}, chapters: {}, yes: 0, no: 0, row: { answer: '', length: 0 }, bestRow: { yes: 0, no: 0 }, gained: amounts(), spent: amounts(), deeds: {}, visits: {}, specials: {} };
  }

  // A kingdom that is older than the chronicle: what the guest book and the stories still know.
  start() {
    if (this.yes + this.no > 0) return;
    const { guestBook, storybook } = kingdom.audience;
    guestBook.planner.history.forEach(({ visitsDone, nextDay }, id) => {
      const wasRefused = visitsDone === 0 && nextDay > 1;
      if (visitsDone === 0 && !wasRefused) return;
      this.people[id] = { first: 1, last: Math.max(1, Math.min(kingdom.day, nextDay)), yes: visitsDone, no: Number(wasRefused) };
    });
    storybook.toldAt.forEach((at, { id, name }) => {
      if (!storybook.chapters.has(id)) return;
      this.chapters[id] = 'yes';
      this.people[idOf(name)] ??= { first: 1, last: kingdom.day, yes: 0, no: 0 };
      this.people[idOf(name)].yes += 1;
    });
    this.yes = storybook.answers;
  }

  answered(request, accepted, differences) {
    const answer = accepted ? 'yes' : 'no';
    this[answer] += 1;
    this.row = { answer, length: this.row.answer === answer ? this.row.length + 1 : 1 };
    this.bestRow[answer] = Math.max(this.bestRow[answer], this.row.length);
    differences.forEach(({ key, difference }) => {
      if (difference > 0) this.gained[key] += difference;
      else this.spent[key] -= difference;
    });
    if (kingdom.storybook.chapters.has(request.id)) this.chapters[request.id] = answer;
    if (isSpecial(request)) (this.specials[specialKind(request)] ??= { yes: 0, no: 0 })[answer] += 1;
    if (isVillager(request)) return;
    const person = (this.people[idOf(request.name)] ??= { first: kingdom.day, last: kingdom.day, yes: 0, no: 0 });
    person.last = kingdom.day;
    person[answer] += 1;
  }

  did(deed, amount) {
    this.deeds[deed] = (this.deeds[deed] ?? 0) + amount;
  }

  visited(place) {
    this.visits[place] = (this.visits[place] ?? 0) + 1;
  }

  pack() {
    return Object.fromEntries(Object.keys(this.empty()).map((key) => [key, this[key]]));
  }

  unpack(saved) {
    Object.assign(this, structuredClone(saved));
  }
}
const chronicle = kingdom.add('chronicle', new Chronicle());
