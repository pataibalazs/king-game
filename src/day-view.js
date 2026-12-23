// The day's number and a row with one dot for every decision of the day; a dot fills up when a decision is made.
class DayView {
  constructor(root) {
    this.root = root;
    this.name = document.createElement('span');
    this.dotRow = document.createElement('span');
    this.dots = [];
    this.dotRow.className = 'day-dots';
    root.append(this.name, this.dotRow);
  }

  // Some decisions bring more guests a day, so the number of dots can change.
  setDotCount(count) {
    if (this.dots.length === count) return;
    this.dots = Array.from({ length: count }, () => document.createElement('i'));
    this.dotRow.replaceChildren(...this.dots);
  }

  show(day, decisions, wanted) {
    this.setDotCount(wanted);
    this.name.textContent = `Day ${day}`;
    this.dotRow.title = `${decisions} of ${wanted} decisions made`;
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('is-done', i < decisions);
      dot.classList.toggle('is-new', i === decisions - 1);
    });
  }
}
