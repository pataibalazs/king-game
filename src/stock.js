// The four amounts on the left edge. When one changes, a small green or red number appears next to it.
const CHANGE_SHOWN_FOR = 2000; // milliseconds, a bit longer than the CSS animation
const CHANGE_GAP = 350; // milliseconds between two changes
const STOCK_ITEMS = [
  { key: 'gold', label: 'Gold', amount: 50 },
  { key: 'bread', label: 'Bread', amount: 40 },
  { key: 'wood', label: 'Wood', amount: 20 },
  { key: 'people', label: 'People', amount: 10 },
];

class StockBar {
  constructor(element) {
    this.entries = new Map();
    STOCK_ITEMS.forEach((item) => {
      const label = document.createElement('span');
      const number = document.createElement('b');
      label.className = 'stock-label';
      label.title = item.label;
      label.innerHTML = iconPicture(item.key);
      number.textContent = item.amount;
      label.append(number);
      element.append(label);
      this.entries.set(item.key, { amount: item.amount, label, number });
    });
  }

  amountOf(key) {
    return this.entries.get(key).amount;
  }

  // All amounts at once, for example { gold: 50, bread: 40, wood: 20, people: 10 }.
  amounts() {
    const amounts = {};
    this.entries.forEach((entry, key) => {
      amounts[key] = entry.amount;
    });
    return amounts;
  }

  apply(change) {
    const changes = Object.entries(change);
    changes.forEach(([key, wanted], i) => {
      const entry = this.entries.get(key);
      const newAmount = Math.max(0, entry.amount + wanted);
      const difference = newAmount - entry.amount;
      entry.amount = newAmount;
      if (difference === 0) return;
      setTimeout(() => this.showChange(entry, difference), i * CHANGE_GAP);
    });
  }

  showChange(entry, difference) {
    const isGain = difference > 0;
    const sign = isGain ? '+' : '\u2212';
    const badge = document.createElement('span');
    badge.className = isGain ? 'stock-change is-gain' : 'stock-change is-loss';
    badge.textContent = `${sign}${Math.abs(difference)}`;
    entry.number.textContent = entry.amount;
    entry.label.append(badge);
    setTimeout(() => badge.remove(), CHANGE_SHOWN_FOR);
  }
}
