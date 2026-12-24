// The plan while somebody works on it: what is saved on the server, what has been changed since, which days are locked,
// and the way back. It knows nothing about the page.
const UNDO_STEPS = 100;
export const MOST_GUESTS = 7; // a day; the game never lets more people in

const sameGuests = (one = [], other = []) => one.length === other.length && one.every((id, i) => id === other[i]);

export class PlanBoard {
  constructor(lockedDates = []) {
    this.saved = {}; // date -> [id, ...]; a day without guests is not in it
    this.days = {}; // the same with all changes
    this.locked = new Set(lockedDates);
    this.past = []; // steps back: { date: the guests before }
  }

  guestsOn(date) {
    return this.days[date] ?? [];
  }

  isEmpty(date) {
    return this.guestsOn(date).length === 0;
  }

  isLocked(date) {
    return this.locked.has(date);
  }

  isChanged(date) {
    return !sameGuests(this.saved[date], this.days[date]);
  }

  get changedDates() {
    const dates = new Set([...Object.keys(this.saved), ...Object.keys(this.days)]);
    return [...dates].filter((date) => this.isChanged(date)).sort();
  }

  get canUndo() {
    return this.past.length > 0;
  }

  // Days that come from the server. What has been changed here stays as it is.
  receive(days) {
    Object.entries(days).forEach(([date, ids]) => {
      const isTouched = this.isChanged(date);
      this.saved = PlanBoard.withDay(this.saved, date, ids);
      if (!isTouched) this.days = PlanBoard.withDay(this.days, date, ids);
    });
  }

  static withDay(days, date, ids) {
    const { [date]: before, ...others } = days;
    return ids.length > 0 ? { ...others, [date]: [...ids] } : others;
  }

  // changes: { date: [id, ...] }. All of them together are one step back.
  change(changes) {
    const dates = Object.keys(changes).filter((date) => !sameGuests(changes[date], this.days[date]));
    if (dates.length === 0) return false;
    const before = dates.map((date) => [date, this.guestsOn(date)]);
    this.past = [...this.past, Object.fromEntries(before)].slice(-UNDO_STEPS);
    dates.forEach((date) => { this.days = PlanBoard.withDay(this.days, date, changes[date]); });
    return true;
  }

  // Returns the dates that are as before again.
  undo() {
    const before = this.past.pop() ?? {};
    Object.entries(before).forEach(([date, ids]) => { this.days = PlanBoard.withDay(this.days, date, ids); });
    return Object.keys(before);
  }

  toggleLock(date) {
    if (this.locked.has(date)) this.locked.delete(date);
    else this.locked.add(date);
  }

  // ---- single guests
  swap(date, index, id) {
    const guests = [...this.guestsOn(date)];
    guests[index] = id;
    return this.change({ [date]: guests });
  }

  add(date, id) {
    return this.change({ [date]: [...this.guestsOn(date), id] });
  }

  remove(date, index) {
    const guests = this.guestsOn(date).filter((_, i) => i !== index);
    return this.change({ [date]: guests });
  }

  move(date, from, to) {
    const guests = [...this.guestsOn(date)];
    if (to < 0 || to >= guests.length) return false;
    const [moved] = guests.splice(from, 1);
    guests.splice(to, 0, moved);
    return this.change({ [date]: guests });
  }

  // ---- saving. "days" is what was sent; somebody may have gone on working in the meantime.
  get toSave() {
    const entries = this.changedDates.map((date) => [date, this.days[date] ?? null]);
    return Object.fromEntries(entries);
  }

  markSaved(days) {
    Object.entries(days).forEach(([date, ids]) => { this.saved = PlanBoard.withDay(this.saved, date, ids ?? []); });
  }
}
