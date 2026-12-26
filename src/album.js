// The book of faces: whom the king has met, how often, and what he said. The save keeps it, see save.js, and it outlives
// the kingdom: only when the player starts the whole game again it is empty.
class Album {
  constructor(members = albumMembers()) {
    this.members = members;
    this.ids = new Set(members.map(({ id }) => id));
    this.records = emptyRecords();
    this.onChange = () => {}; // for the mark on the button
  }

  // ---- reading and saving
  // saved: the whole save of a kingdom, also one that is damaged or older than the book.
  open(saved) {
    const hasBook = saved?.album !== undefined;
    this.records = hasBook ? readRecords(saved.album) : recordsFromHistory(saved?.guests?.history);
    this.sealQuietly();
  }

  pack() {
    return packRecords(this.records);
  }

  // The book of the same player from another device.
  unite(packed) {
    const others = readRecords(packed);
    this.records = uniteRecords(this.records, others);
    this.sealQuietly();
    this.onChange();
  }

  // The book of another player, or an empty one.
  replace(packed) {
    this.records = readRecords(packed);
    this.sealQuietly();
    this.onChange();
  }

  // Only the moment stays, so that no other device brings the old faces back.
  forgetEverybody() {
    this.records = { ...emptyRecords(), since: Date.now() };
    this.onChange();
  }

  hasMoreThan(packed) {
    const others = readRecords(packed);
    return hasMoreRecords(this.records, others);
  }

  // ---- meeting somebody. Returns the seals that were earned with it.
  // visit: { id, day, accepted, isStoryOver }
  meet(visit) {
    const { id, accepted } = visit;
    this.records.refusedInRow = accepted ? 0 : this.records.refusedInRow + 1;
    if (this.ids.has(id)) this.noteAnswer(visit);
    const earned = this.sealWhatIsEarned(visit);
    this.onChange();
    return earned;
  }

  noteAnswer({ id, day, accepted }) {
    const { faces } = this.records;
    const face = faces.get(id) ?? { day, yes: 0, no: 0, isNew: true };
    const answer = accepted ? 'yes' : 'no';
    face[answer] += 1;
    faces.set(id, face);
  }

  sealWhatIsEarned(visit = null) {
    const { seals } = this.records;
    const missing = ROYAL_SEALS.filter(({ id }) => !seals.has(id));
    const earned = missing.filter(({ isEarned }) => isEarned(this, visit));
    earned.forEach(({ id }) => seals.set(id, { isNew: true }));
    return earned;
  }

  // An older kingdom or another device can bring seals too. They are only marked in the book.
  sealQuietly() {
    this.sealWhatIsEarned();
  }

  // ---- marks for what is new since the last look
  get hasNews() {
    const { faces, seals } = this.records;
    const isNewFace = this.members.some(({ id }) => faces.get(id)?.isNew);
    const isNewSeal = ROYAL_SEALS.some(({ id }) => seals.get(id)?.isNew);
    return isNewFace || isNewSeal;
  }

  markAllSeen() {
    const { faces, seals } = this.records;
    [...faces.values(), ...seals.values()].forEach((record) => { record.isNew = false; });
    this.onChange();
  }

  // ---- counting. Only the people of this game count, whatever else stands in the save.
  faceOf(id) {
    return this.records.faces.get(id) ?? null;
  }

  sealOf(id) {
    return this.records.seals.get(id) ?? null;
  }

  membersOf(group) {
    return this.members.filter((member) => member.group === group);
  }

  metOf(members) {
    return members.filter(({ id }) => this.records.faces.has(id));
  }

  metCount() {
    return this.metOf(this.members).length;
  }

  isComplete() {
    return this.metCount() === this.members.length;
  }

  isGroupComplete(group) {
    const members = this.membersOf(group);
    const met = this.metOf(members);
    return members.length > 0 && met.length === members.length;
  }

  sealCount() {
    return ROYAL_SEALS.filter(({ id }) => this.records.seals.has(id)).length;
  }

  animalsWithYes() {
    const animals = this.metOf(this.membersOf('animals'));
    return animals.filter(({ id }) => this.faceOf(id).yes > 0).length;
  }

  mostVisits() {
    const visits = this.metOf(this.members).map(({ id }) => {
      const { yes, no } = this.faceOf(id);
      return yes + no;
    });
    return Math.max(0, ...visits);
  }

  hasMetOneOf(ids) {
    return ids.some((id) => this.ids.has(id) && this.records.faces.has(id));
  }

  get refusedInRow() {
    return this.records.refusedInRow;
  }
}

// A story is over when the last visit of somebody who came more than once was accepted.
function isStoryOver(request, accepted, guestBook) {
  if (!accepted) return false;
  if (request.isLast) return true;
  const guest = guestBook.guests.get(request.id);
  const past = guestBook.planner.history.get(request.id);
  const hasMoreVisits = guest?.visits?.length > 1;
  return Boolean(hasMoreVisits && past?.isFinished);
}

const album = new Album();
