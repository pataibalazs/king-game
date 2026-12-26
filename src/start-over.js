// The button that forgets the kingdom, at the foot of the window with the seats. It takes two taps.
const START_OVER = { from: 0.6, to: 5 }; // seconds in which the second tap counts, so a double tap forgets nothing

class StartOver {
  constructor(button, hint, dialog) {
    this.button = button;
    this.hint = hint;
    this.label = button.firstElementChild;
    this.words = this.label.textContent;
    this.timer = null;
    this.askedAt = null;
    button.addEventListener('click', () => this.tap());
    dialog.addEventListener('close', () => this.reset());
  }

  tap() {
    const now = performance.now() / 1000;
    if (this.askedAt === null) this.ask(now);
    else if (now - this.askedAt > START_OVER.from) kingdomSave.startOver();
  }

  ask(now) {
    this.askedAt = now;
    this.button.classList.add('is-sure');
    this.label.textContent = 'Yes, forget everything';
    this.hint.textContent = 'Really? The whole kingdom will be gone. Only your book of faces stays.';
    sound.play('refuse', { volume: 0.2 });
    this.timer = setTimeout(() => this.reset(), START_OVER.to * 1000);
  }

  reset() {
    clearTimeout(this.timer);
    this.askedAt = null;
    this.button.classList.remove('is-sure');
    this.label.textContent = this.words;
    this.hint.textContent = '';
  }
}
