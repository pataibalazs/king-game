// The day's number and a row with one dot for every decision of the day; a dot fills up when a decision is made.
class DayView {
  constructor(root) {
    this.root = root;
    this.name = document.createElement('span');
    this.dotRow = document.createElement('span');
    this.dots = [];
    this.dotRow.className = 'day-dots';
    for (let i = 0; i < DECISIONS_PER_DAY; i += 1) {
      const dot = document.createElement('i');
      this.dots.push(dot);
      this.dotRow.append(dot);
    }
    root.append(this.name, this.dotRow);
  }

  show(day, decisions) {
    this.name.textContent = `Day ${day}`;
    this.dotRow.title = `${decisions} of ${DECISIONS_PER_DAY} decisions made`;
    this.dots.forEach((dot, i) => dot.classList.toggle('is-done', i < decisions));
  }
}
