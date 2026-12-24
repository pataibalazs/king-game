// The five amounts on the left edge. When one changes, a small green or red number appears next to it, and the amount
// itself follows the goods that fly there (see goods.js).
const CHANGE_SHOWN_FOR = 2000; // milliseconds, a bit longer than the CSS animation
const STOCK_ITEMS = [
  { key: 'gold', label: 'Gold', amount: 50 },
  { key: 'bread', label: 'Bread', amount: 40 },
  { key: 'wood', label: 'Wood', amount: 20 },
  { key: 'people', label: 'People', amount: 10 },
  { key: 'mood', label: 'Mood', amount: 60, most: 100 }, // of the whole town, see court/rank.js
];

// The face of the town, from this mood on.
const MOOD_FACES = [{ from: 45, icon: 'mood' }, { from: 20, icon: 'moodFair' }, { from: 0, icon: 'moodBad' }];

const AMOUNT_UNITS = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']];

// 9999, then 10.0K, 123K, 2.5M: there is little room for the amounts. Never more than there really is.
function shortAmount(amount) {
  if (amount < 10000) return String(amount);
  const [size, letter] = AMOUNT_UNITS.find(([unit]) => amount >= unit);
  const isLong = amount >= size * 100;
  return `${isLong ? Math.floor(amount / size) : (Math.floor(amount / (size / 10)) / 10).toFixed(1)}${letter}`;
}

// +5, or a minus that is as wide as the plus.
const signed = (difference) => `${difference > 0 ? '+' : '\u2212'}${shortAmount(Math.abs(difference))}`;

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
      this.entries.set(item.key, { amount: item.amount, shown: item.amount, most: item.most ?? Infinity, label, number });
      this.write(item.key);
    });
  }

  // Writes the amount. Five signs are a bit smaller, so they take no more room than four. A price can leave before a gain
  // has landed, but nobody has less than nothing.
  write(key) {
    const { shown, number } = this.entries.get(key);
    number.textContent = shortAmount(Math.max(0, shown));
    number.style.fontSize = number.textContent.length > 4 ? '.86em' : '';
    if (key === 'mood') this.showFace(shown);
  }

  showFace(mood) {
    const { icon } = MOOD_FACES.find(({ from }) => mood >= from) ?? MOOD_FACES.at(-1);
    if (icon === this.face) return;
    this.face = icon;
    const picture = document.createElement('span');
    picture.innerHTML = iconPicture(icon);
    this.iconOf('mood').replaceWith(picture.firstElementChild);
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

  // All amounts at once, for example { gold: 50, bread: 40, wood: 20, people: 10 }.
  amounts() {
    const amounts = {};
    this.entries.forEach((entry, key) => {
      amounts[key] = entry.amount;
    });
    return amounts;
  }

  // Changes the amounts at once, but not yet what is shown. Returns what really changed: [{ key, difference }].
  apply(change = {}) {
    const differences = Object.entries(change).map(([key, wanted]) => {
      const entry = this.entries.get(key);
      const newAmount = clamp(entry.amount + wanted, 0, entry.most);
      const difference = newAmount - entry.amount;
      entry.amount = newAmount;
      return { key, difference };
    });
    return differences.filter(({ difference }) => difference !== 0);
  }

  iconOf(key) {
    return this.entries.get(key).label.querySelector('img');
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
    entry.number.animate([{ color: isGain ? '#a3f08c' : '#ffa394' }, { color: '#fff6de' }], { duration: 420, easing: 'ease-out' });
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
