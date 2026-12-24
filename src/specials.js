// Special visitors: two people who quarrel, a messenger of another king, somebody who wants to build a market... They have
// places of their own in the day, between the guests of the guest book and the people of the stories, and take turns.
//
// SPECIALS.quarrel = {
//   from, every      the first day, and how many days lie between two of a kind
//   isUrgent         comes before the others as soon as it has somebody (optional)
//   next(present, day)   a request or null. "present" are the names in the hall. Give it an id with specialId(kind, name)
//   requestOf(name)  the same request again, for a saved queue
// }
// A request may have all that a chapter of stories.js has: words, thanks, sorry, change, changeIfRefused, news, fact, mark.
// And also answers: { yes: 'The baker', no: 'The goose' }, other words on the two buttons.
const SPECIALS = {};
const SPECIAL_DAYS = [2, 4, 9]; // from these days on there is one more special visitor a day
const SPECIAL_PLACES = [3, 6, 8]; // in a day

const specialId = (kind, name) => `special:${kind}:${name}`;
const isSpecial = ({ id }) => String(id).startsWith('special:');
const specialKind = ({ id }) => String(id).split(':')[1];

class SpecialGuests {
  constructor() {
    this.example = { last: listed(wholeFrom(0)) };
    this.last = {}; // kind -> the day when it came last
  }

  countOf(day) {
    return SPECIAL_DAYS.filter((first) => day >= first).length;
  }

  // Is this place of the day for a special visitor?
  isPlace(day, place) {
    return SPECIAL_PLACES.slice(0, this.countOf(day)).includes(place);
  }

  // How many of them stand before a place.
  before(day, place) {
    return SPECIAL_PLACES.slice(0, this.countOf(day)).filter((special) => special < place).length;
  }

  next(present, day) {
    if (!kingdom.isReady) return null;
    const waited = ([kind, { from, every }]) => (day - (this.last[kind] ?? from - every)) / every;
    const isDue = (entry) => day >= entry[1].from && waited(entry) >= 1 && court.rank >= (VISITORS_FROM_RANK[entry[0]] ?? 0);
    const order = Object.entries(SPECIALS).filter(isDue).map((entry) => ({ entry, turn: waited(entry) + Math.random() * 0.4 + (entry[1].isUrgent ? 100 : 0) }));
    order.sort((a, b) => b.turn - a.turn);
    for (const { entry: [kind, special] } of order) {
      const request = special.next(present, day);
      if (!request) continue;
      this.last[kind] = day;
      return courtScales.weigh(request);
    }
    return null;
  }

  requestOf({ id }) {
    const [, kind, ...name] = id.split(':');
    return Object.hasOwn(SPECIALS, kind) ? courtScales.weigh(SPECIALS[kind].requestOf(name.join(':'))) : null;
  }

  pack() {
    return { last: this.last };
  }

  unpack({ last }) {
    this.last = { ...last };
  }
}
const specials = kingdom.add('specials', new SpecialGuests());

// ---- builders: each of them opens a new place on the map. After a no the same one asks again some days later.
//   addBuilder({ place, day, fact, person: { name, voice, tone, look }, words, thanks, sorry, wordsAgain, change, news })
const ROOM_BUILDERS = [];
const BUILDER_RESTS = 4; // days after a no
const addBuilder = (builder) => ROOM_BUILDERS.push(builder);

class Builders {
  constructor() {
    this.example = { refusedOn: listed(wholeFrom(0)) };
    this.refusedOn = {}; // place -> day
  }

  next(present, day) {
    const isFree = ({ place, day: first, fact, person }) => (
      day >= first && court.rank >= (PLACES_FROM_RANK[place] ?? 0) && !kingdom.has(fact) && !present.includes(person.name) && day >= (this.refusedOn[place] ?? -BUILDER_RESTS) + BUILDER_RESTS);
    const builder = [...ROOM_BUILDERS].sort((a, b) => a.day - b.day).find(isFree);
    return builder ? this.requestOf(builder.place) : null;
  }

  // How many have something to build and could come today.
  waitingOn(day) {
    return ROOM_BUILDERS.filter(({ place, day: first, fact }) => day >= first && court.rank >= (PLACES_FROM_RANK[place] ?? 0) && !kingdom.has(fact) && day >= (this.refusedOn[place] ?? -BUILDER_RESTS) + BUILDER_RESTS).length;
  }

  requestOf(place) {
    const found = ROOM_BUILDERS.find((other) => other.place === place);
    if (!found) return null;
    const { person, fact, news, words, wordsAgain, ...builder } = found;
    return { ...person, ...builder, id: specialId('builder', place), words: place in this.refusedOn ? wordsAgain : words, fact: { yes: fact }, news: { yes: news } };
  }

  answered(request, accepted) {
    if (!isSpecial(request) || specialKind(request) !== 'builder' || accepted) return;
    this.refusedOn[request.place] = kingdom.day;
  }

  pack() {
    return { refusedOn: this.refusedOn };
  }

  unpack({ refusedOn }) {
    this.refusedOn = { ...refusedOn };
  }
}
const builders = kingdom.add('builders', new Builders());
SPECIALS.builder = { from: 4, get every() { return builders.waitingOn(kingdom.day) > 2 ? 1 : 2; }, next: (present, day) => builders.next(present, day), requestOf: (place) => builders.requestOf(place) };
