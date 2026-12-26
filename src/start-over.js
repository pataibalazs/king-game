// The button in the settings that starts the whole game again: the kingdom, the trophies, the book of faces and the king's seat
// are gone, here and in the account. Only the name of the kingdom stays. It takes two taps.
const START_OVER = { from: 0.6, to: 6 }; // seconds in which the second tap counts, so a double tap forgets nothing
const START_OVER_WORDS = {
  sure: 'Yes, restart',
  warning: 'Really? Your kingdom, your trophies and your book of faces will be gone for good.',
};

class StartOver {
  constructor(button, hint, wardrobe) {
    this.button = button;
    this.hint = hint;
    this.wardrobe = wardrobe;
    this.label = button.firstElementChild;
    this.words = { label: this.label.textContent, hint: hint.textContent };
    this.timer = null;
    this.askedAt = null;
    button.addEventListener('click', () => this.tap());
    wardrobe.dialog.addEventListener('close', () => this.reset());
  }

  tap() {
    const now = performance.now() / 1000;
    if (this.askedAt === null) this.ask(now);
    else if (now - this.askedAt > START_OVER.from) this.restart();
  }

  ask(now) {
    this.askedAt = now;
    this.button.classList.add('is-sure');
    this.label.textContent = START_OVER_WORDS.sure;
    this.hint.textContent = START_OVER_WORDS.warning;
    sound.play('refuse', { volume: 0.2 });
    this.timer = setTimeout(() => this.reset(), START_OVER.to * 1000);
  }

  restart() {
    clearTimeout(this.timer);
    this.wardrobe.forgetSeat();
    album.forgetEverybody();
    noteRestart();
    forgetPanelCopy();
    kingdomSave.startOver();
  }

  reset() {
    clearTimeout(this.timer);
    this.askedAt = null;
    this.button.classList.remove('is-sure');
    this.label.textContent = this.words.label;
    this.hint.textContent = this.words.hint;
  }
}
