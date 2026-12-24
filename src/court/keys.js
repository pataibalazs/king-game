// The fast way to rule: Y and N answer, and Space, Enter or a tap into the hall goes on. It finishes the words of a visitor,
// and after the answer it sends him away as soon as he has said thank you.
const HURRY = { reading: 0.35, summary: 0.9 }; // seconds: how long the last words, and the results of a day, stay at least

const courtKeys = {
  summaryTime: 0,

  // The others are at work: a window is open, the king is away, or somebody writes a name.
  get isBusy() {
    return !kingdom.isReady || kingdom.places.isAway || Boolean(document.querySelector('dialog[open]'));
  },

  answer(accepted) {
    const button = document.getElementById(accepted ? 'accept' : 'refuse');
    if (button.disabled || kingdom.game.state !== 'asking' || kingdom.game.bubble.isInDialogue) return false;
    button.click();
    return true;
  },

  goOn() {
    const { game } = kingdom;
    if (game.state === 'summary') {
      if (this.summaryTime > HURRY.summary && !dailyKingdom) game.goToSleep(); // the daily kingdom has only one day
      return;
    }
    if (game.bubble.isInDialogue) return; // it goes on by itself, see bubble.js
    if (!game.bubble.finishWords()) game.hurry(HURRY.reading);
  },

  pressed(event) {
    const { key, target } = event;
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || this.isBusy || target.closest?.('input, textarea, select, button, a')) return;
    const letter = key.toLowerCase();
    if (letter === 'y' || letter === 'n') {
      if (this.answer(letter === 'y')) event.preventDefault();
    } else if (key === ' ' || key === 'Enter') {
      event.preventDefault();
      this.goOn();
    }
  },
};

kingdom.add('keys', {
  start() {
    document.addEventListener('keydown', (event) => courtKeys.pressed(event));
    document.getElementById('room').addEventListener('click', () => {
      if (!courtKeys.isBusy && kingdom.game.state !== 'summary') courtKeys.goOn();
    });
    // After a click a button would keep the focus, and the next Space would answer somebody else.
    ['accept', 'refuse'].forEach((id) => {
      const button = document.getElementById(id);
      button.dataset.key = id === 'accept' ? 'Y' : 'N';
      button.addEventListener('click', ({ detail }) => { if (detail > 0) button.blur(); });
    });
  },
  update(delta) {
    courtKeys.summaryTime = kingdom.game.state === 'summary' ? courtKeys.summaryTime + delta : 0;
  },
});
