// The speech bubble: name ribbon, words that appear letter by letter, two answers.
const LETTERS_PER_SECOND = 42;
const RANK_EMBLEMS = { noble: 'crown', church: 'faith', court: 'note' };

class SpeechBubble {
  constructor(root) {
    this.root = root;
    this.name = root.querySelector('.name-text');
    this.emblem = root.querySelector('.emblem');
    this.said = root.querySelector('.said');
    this.unsaid = root.querySelector('.unsaid');
    this.answers = root.querySelector('.answers');
    this.announcer = document.getElementById('announcer');
    this.visitor = null;
    this.words = '';
    this.letterCount = 0;
  }

  ask(visitor) {
    this.visitor = visitor;
    this.name.textContent = visitor.request.name;
    this.showRank(visitor.request.rank);
    this.answers.hidden = false;
    this.say(visitor.request.words);
    this.root.classList.add('is-open');
  }

  showRank(rank = 'common') {
    const emblemName = RANK_EMBLEMS[rank];
    this.root.dataset.rank = rank;
    this.emblem.innerHTML = emblemName ? pixelSvg(emblemName) : '';
  }

  reply(words) {
    this.answers.hidden = true;
    this.say(words);
  }

  say(words) {
    this.words = words;
    this.letterCount = 0;
    this.visitor.isTalking = true;
    this.announcer.textContent = `${this.visitor.request.name}: ${words}`;
    this.showLetters();
  }

  close() {
    this.root.classList.remove('is-open');
    this.visitor.isTalking = false;
    this.visitor = null;
  }

  // The unsaid part is there but invisible, so the bubble keeps its size while the words appear.
  showLetters() {
    const count = Math.floor(this.letterCount);
    this.said.textContent = this.words.slice(0, count);
    this.unsaid.textContent = this.words.slice(count);
  }

  update(delta) {
    if (!this.visitor) return;
    if (this.letterCount >= this.words.length) return;
    this.letterCount = Math.min(this.words.length, this.letterCount + delta * LETTERS_PER_SECOND);
    this.showLetters();
    if (this.letterCount === this.words.length) this.visitor.isTalking = false;
  }
}
