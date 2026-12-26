// The field in the speech bubble where the king says how many pieces he wants to buy, with what they cost together.
const USUAL_PIECES = 10; // what stands in the field at first
const COUNTER_KEYS = { enter: true, a: true, d: false }; // the answers while somebody is typing

class PieceCounter {
  // onAnswer(accepted): a key for one of the two answers
  constructor(root, onAnswer) {
    this.root = root;
    this.onAnswer = onAnswer;
    this.field = root.querySelector('input');
    this.cost = root.querySelector('.pieces-cost');
    this.limit = root.querySelector('.pieces-limit');
    this.sells = null;
    this.most = 0;
    this.field.addEventListener('input', () => this.tidy());
    this.field.addEventListener('keydown', (event) => this.pressKey(event));
    root.querySelector('.pieces-less').addEventListener('click', () => this.step(-1));
    root.querySelector('.pieces-more').addEventListener('click', () => this.step(1));
  }

  get isOpen() {
    return this.sells !== null;
  }

  get count() {
    const typed = Number.parseInt(this.field.value, 10);
    return typed >= 1 ? typed : null;
  }

  open(sells, most) {
    Object.assign(this, { sells, most });
    const usual = Math.min(USUAL_PIECES, most);
    this.limit.textContent = `${most} at most`;
    this.root.hidden = false;
    this.write(usual);
  }

  close() {
    this.sells = null;
    this.root.hidden = true;
  }

  takeFocus() {
    this.field.focus({ preventScroll: true });
    this.field.select();
  }

  // Only digits stay, and nobody can ask for more than there is.
  tidy() {
    const digits = this.field.value.replace(/\D/g, '');
    const typed = digits === '' ? '' : Math.min(this.most, Number(digits));
    this.write(typed);
  }

  write(count) {
    const text = String(count);
    if (this.field.value !== text) this.field.value = text;
    const pieces = this.count ?? 0;
    const price = pieces * this.sells.price;
    this.cost.innerHTML = iconPicture('gold');
    this.cost.prepend(`= ${price} `);
  }

  step(difference) {
    const wanted = (this.count ?? 0) + difference;
    const count = clamp(wanted, 1, this.most);
    sound.play('button', { volume: 0.5 });
    this.write(count);
  }

  pressKey(event) {
    const { key, repeat } = event;
    const steps = { ArrowUp: 1, ArrowDown: -1 };
    if (key in steps) {
      event.preventDefault();
      this.step(steps[key]);
      return;
    }
    const accepted = COUNTER_KEYS[key.toLowerCase()];
    const isShortcut = event.ctrlKey || event.altKey || event.metaKey;
    if (accepted === undefined || isShortcut) return;
    event.preventDefault();
    if (!repeat) this.onAnswer(accepted);
  }
}
