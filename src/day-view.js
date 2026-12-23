// The day's number and a thin bar with one part for every decision of the day; a part fills up when a decision is made.
class DayView {
  constructor(root) {
    this.root = root;
    this.name = document.createElement('span');
    this.bar = document.createElement('span');
    this.parts = [];
    this.bar.className = 'day-bar';
    for (let i = 0; i < DECISIONS_PER_DAY; i += 1) {
      const part = document.createElement('i');
      this.parts.push(part);
      this.bar.append(part);
    }
    root.append(this.name, this.bar);
  }

  show(day, decisions) {
    this.name.textContent = `Day ${day}`;
    this.bar.title = `${decisions} of ${DECISIONS_PER_DAY} decisions made`;
    this.parts.forEach((part, i) => part.classList.toggle('is-done', i < decisions));
  }
}
