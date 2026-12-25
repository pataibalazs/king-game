// The five amounts on the left edge. When one changes, a small green or red number appears next to it, and the amount
// itself follows the goods that fly there (see goods.js).
const CHANGE_SHOWN_FOR = 2000; // milliseconds, a bit longer than the CSS animation
const STOCK_ITEMS = [
  { key: 'gold', label: 'Gold', amount: 150 },
  { key: 'bread', label: 'Bread', amount: 40 },
  { key: 'wood', label: 'Wood', amount: 20 },
  { key: 'people', label: 'People', amount: 15 },
  { key: 'happiness', label: 'Happiness', amount: 18 }, // everybody is happy at first, and seven noes on the first day are not an unrest yet
];

const AMOUNT_COLORS = { usual: '#fff6de', belowZero: '#ff8f7a' }; // as in style.css
const AMOUNT_UNITS = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']];

// 9999, then 10.0K, 123K, 2.5M: there is little room for the amounts. Never more than there really is. Debts have a real
// minus sign.
function shortAmount(amount) {
  if (amount < 0) return `\u2212${shortAmount(-amount)}`;
  if (amount < 10000) return String(amount);
  const [size, letter] = AMOUNT_UNITS.find(([unit]) => amount >= unit);
  const isLong = amount >= size * 100;
  return `${isLong ? Math.floor(amount / size) : (Math.floor(amount / (size / 10)) / 10).toFixed(1)}${letter}`;
}

// +5, or a minus that is as wide as the plus.
const signed = (difference) => `${difference > 0 ? '+' : '\u2212'}${shortAmount(Math.abs(difference))}`;

// The words of the court count the mood in points, for example { gold: 8, mood: -3 }. Three points are three of a hundred
// people, and in a small kingdom at least one of them. Here they become happiness, see realm-rules.js.
function withoutPoints({ mood, ...change } = {}, people) {
  if (!mood) return change;
  const size = Math.abs(mood);
  const step = stepFor(people, { share: size / 100, least: Math.ceil(size / 3) });
  return { ...change, happiness: (change.happiness ?? 0) + Math.sign(mood) * step };
}

class StockBar {
  constructor(element) {
    this.entries = new Map();
    STOCK_ITEMS.forEach((item) => {
      const label = document.createElement('span');
      const number = document.createElement('b');
      label.className = 'stock-label';
      label.title = item.label;
      label.innerHTML = iconPicture(item.key);
      label.append(number);
      element.append(label);
      this.entries.set(item.key, { amount: item.amount, shown: item.amount, label, number });
      this.write(item.key);
    });
  }

  // Writes the amount. Five signs are a bit smaller, so they take no more room than four. A price can leave before a gain
  // has landed, but a debt is only shown when there is one.
  write(key) {
    const { amount, shown, number } = this.entries.get(key);
    const leastShown = Math.min(0, amount);
    const written = Math.max(leastShown, shown);
    number.textContent = shortAmount(written);
    number.classList.toggle('is-below', written < 0);
    number.style.fontSize = number.textContent.length > 4 ? '.86em' : '';
  }

  // Sets all amounts without any motion, for a kingdom that was saved.
  set(amounts) {
    this.entries.forEach((entry, key) => {
      if (!(key in amounts)) return;
      entry.amount = amounts[key];
      entry.shown = amounts[key];
      this.write(key);
    });
  }

  amountOf(key) {
    return this.entries.get(key).amount;
  }

  // All amounts at once, for example { gold: 50, bread: 40, wood: 20, people: 10, happiness: 10 }.
  amounts() {
    const amounts = {};
    this.entries.forEach((entry, key) => {
      amounts[key] = entry.amount;
    });
    return amounts;
  }

  // Changes the amounts at once, but not yet what is shown. The limits and the happiness of people who come and go stand in
  // realm-rules.js. Returns what really changed: [{ key, difference }].
  apply(change = {}) {
    const before = this.amounts();
    const after = amountsAfter(before, withoutPoints(change, before.people));
    return this.changeTo(after);
  }

  changeTo(amounts) {
    const differences = [];
    this.entries.forEach((entry, key) => {
      const difference = amounts[key] - entry.amount;
      entry.amount = amounts[key];
      if (difference !== 0) differences.push({ key, difference });
    });
    return differences;
  }

  iconOf(key) {
    return this.entries.get(key).label.querySelector('img');
  }

  // Another name and the picture that belongs to it now, see founders/potatoes.js.
  rename(key, name) {
    const { label } = this.entries.get(key);
    label.title = name;
    this.iconOf(key).outerHTML = iconPicture(key);
  }

  // One coin more or less: the number moves and the icon jumps.
  move(key, difference) {
    const entry = this.entries.get(key);
    const isGain = difference > 0;
    entry.shown += difference;
    this.write(key);
    if (wantsLessMotion.matches) return;
    const size = isGain ? 1.32 : 0.8;
    this.iconOf(key).animate([{ transform: `scale(${size})` }, { transform: 'scale(1)' }], { duration: 260, easing: SPRING });
    const isBelowZero = entry.number.classList.contains('is-below');
    const restColor = isBelowZero ? AMOUNT_COLORS.belowZero : AMOUNT_COLORS.usual;
    entry.number.animate([{ color: isGain ? '#a3f08c' : '#ffa394' }, { color: restColor }], { duration: 420, easing: 'ease-out' });
  }

  showBadge(key, difference) {
    const { label } = this.entries.get(key);
    const isGain = difference > 0;
    const badge = document.createElement('span');
    badge.className = isGain ? 'stock-change is-gain' : 'stock-change is-loss';
    badge.textContent = signed(difference);
    label.querySelector('.stock-change')?.remove();
    label.append(badge);
    setTimeout(() => badge.remove(), CHANGE_SHOWN_FOR);
  }
}
