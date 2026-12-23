// The night window at the end of a day: what the kingdom has now, and how much it changed since the morning.
class DaySummary {
  constructor(root) {
    this.root = root;
    this.title = root.querySelector('h2');
    this.list = root.querySelector('.summary-list');
    this.announcer = document.getElementById('announcer');
    const sky = nightSkyAddress();
    root.style.backgroundImage = `url(${sky})`;
  }

  // Each result is { key, label, amount, difference }.
  open(day, results) {
    const title = `Day ${day} is over`;
    const items = results.map((result) => this.createItem(result));
    const spokenResults = results.map(({ label, amount }) => `${label}: ${amount}`);
    this.title.textContent = title;
    this.list.replaceChildren(...items);
    this.announcer.textContent = `${title}. ${spokenResults.join(', ')}`;
    this.root.classList.add('is-open');
  }

  createItem({ key, label, amount, difference }) {
    const item = document.createElement('li');
    const name = document.createElement('span');
    const total = document.createElement('b');
    const change = document.createElement('span');
    item.innerHTML = iconPicture(key);
    name.className = 'what';
    name.textContent = label;
    total.textContent = amount;
    change.className = `change ${this.changeKind(difference)}`;
    change.textContent = this.changeText(difference);
    item.append(name, total, change);
    return item;
  }

  changeKind(difference) {
    if (difference > 0) return 'is-more';
    if (difference < 0) return 'is-less';
    return 'is-same';
  }

  changeText(difference) {
    const size = Math.abs(difference);
    if (difference > 0) return `+${size}`;
    if (difference < 0) return `\u2212${size}`;
    return '0';
  }

  close() {
    this.root.classList.remove('is-open');
  }
}
