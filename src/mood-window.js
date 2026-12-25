// The small window behind the happiness counter: how content the people are, and how many new ones that brings.
// "to" is the greatest happiness that still has the word.
const MOOD_WORDS = [
  { to: HAPPINESS_RULES.unrestAt, word: 'Angry', about: 'They stand outside with signs and shout.' },
  { to: HAPPINESS_RULES.calmFrom - 1, word: 'Grumpy', about: 'They sigh when somebody mentions the king.' },
  { to: 59, word: 'Content', about: 'Nobody cheers, and nobody shouts.' },
  { to: 79, word: 'Happy', about: 'They hum when they walk past the castle.' },
  { to: HAPPINESS_RULES.most, word: 'Delighted', about: 'They wave at the castle, even when nobody looks out.' },
];

const moodWordFor = (happiness) => MOOD_WORDS.find(({ to }) => happiness <= to);
const countedPeople = (count, kind = '') => (count === 1 ? `1 ${kind}person` : `${shortAmount(count)} ${kind}people`);

// What the night brings when nothing changes any more today.
function moodNewsFor(amounts) {
  const arriving = arrivalsFor(amounts);
  const leaving = countOfLeaving(amounts);
  if (leaving > 0) return `If it stays like this, ${countedPeople(leaving)} will leave tonight, and nobody new will come.`;
  if (arriving === 0) return 'If it stays like this, nobody new will come tomorrow.';
  return `If it stays like this, ${countedPeople(arriving, 'new ')} will come tomorrow.`;
}

class MoodWindow {
  constructor(dialog, stockBar) {
    this.dialog = dialog;
    this.stockBar = stockBar;
    this.button = stockBar.labelOf('happiness');
    this.button.setAttribute('aria-haspopup', 'dialog');
    this.button.addEventListener('click', () => this.open());
    const closeButton = dialog.querySelector('#mood-close');
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => sound.play('button'));
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close(); // a tap on the dark area around the window
    });
  }

  open() {
    this.write();
    this.dialog.showModal();
    sound.play('panel');
  }

  write() {
    const { dialog } = this;
    const amounts = this.stockBar.amounts();
    const { happiness } = amounts;
    const { word, about } = moodWordFor(happiness);
    const icon = heartFor(happiness);
    const share = (happiness / HAPPINESS_RULES.most) * 100;
    dialog.querySelector('.mood-heart').innerHTML = iconPicture(icon);
    dialog.querySelector('.mood-word').textContent = word;
    dialog.querySelector('.mood-amount').textContent = `${happiness} of ${HAPPINESS_RULES.most}`;
    dialog.querySelector('.mood-about').textContent = about;
    dialog.querySelector('.mood-mark').style.left = `${share}%`;
    dialog.querySelector('.mood-news').textContent = moodNewsFor(amounts);
  }
}
