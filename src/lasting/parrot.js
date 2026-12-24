// The bird of Hollis sits on a pole near the throne. Now and then it says one word about a wish. It is never helpful.
const PARROT_ROWS = [
  '..bbb.....',
  '.bcbbb....',
  '.bb4Xoo...',
  '.bbb4oo...',
  '.BBbnn....',
  '.BBbnnn...',
  '.BBBbnn...',
  '..BBbb....',
  'mllllllllm',
  '.BB..m....',
  '.B...m....',
];
const PARROT_PLACE = { x: 98, y: 51 };
const PARROT_WORDS = ['Boring!', 'Louder!', 'Nonsense!', 'Blah blah!', 'Next!', 'Biscuit!', 'Silly hat!', 'Who? Me?'];
const PARROT_TALK = { chance: 0.2, wait: 1.2, length: 1.9 }; // seconds after the words of the guest
const PARROT_LABEL = { bottom: 37, height: 6, padding: 1.6, font: "700 46px 'Baloo 2', 'Trebuchet MS', sans-serif", ink: '#2b1225' };

// The word stands in a small white box above the bird. It is painted, so it goes away with the hall.
function drawParrotWord(painter, word) {
  const { bottom, height, padding, font, ink } = PARROT_LABEL;
  const { context } = painter;
  context.font = font;
  const wordWidth = context.measureText(word).width / ROOM_SCALE;
  const width = Math.ceil(wordWidth + padding * 2);
  const left = PARROT_PLACE.x - Math.round(width / 2);
  const top = bottom - height;
  painter.rect(left - 1, top - 1, width + 2, height + 2, OUTLINE);
  painter.rect(left, top, width, height, '#ffffff');
  const wordX = (left + width / 2) * ROOM_SCALE;
  const wordY = (top + height / 2 + 0.3 + CEILING_HEIGHT) * ROOM_SCALE;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = ink;
  context.fillText(word, wordX, wordY);
}

class Parrot extends Resident {
  constructor(game) {
    const { x, y } = PARROT_PLACE;
    const guestId = KEEPSAKE_GIVERS.parrot;
    super({ rows: PARROT_ROWS, lid: RESIDENT_COLORS.B, guestId, x, y, hasShadow: false, start: 11 });
    this.game = game;
    this.guest = null; // the one it has already listened to
    this.wantsToTalk = false;
    this.talkTime = 0;
    this.word = '';
  }

  update(delta) {
    super.update(delta);
    const { state, queue } = this.game;
    const isAsking = state === 'asking';
    if (isAsking && this.guest !== queue.first) this.listenTo(queue.first);
    if (!isAsking) this.wantsToTalk = false;
    const isSilence = isAsking && !queue.first.isTalking;
    if (this.wantsToTalk && isSilence) this.talkTime += delta;
  }

  get isTalking() {
    const { wait, length } = PARROT_TALK;
    return this.wantsToTalk && this.talkTime > wait && this.talkTime < wait + length;
  }

  listenTo(guest) {
    const wordIndex = Math.floor(Math.random() * PARROT_WORDS.length);
    this.guest = guest;
    this.talkTime = 0;
    this.wantsToTalk = Math.random() < PARROT_TALK.chance;
    this.word = PARROT_WORDS[wordIndex];
  }

  draw(painter, levels, light) {
    super.draw(painter, levels, light);
    if (this.isTalking && !this.isAway) drawParrotWord(painter, this.word);
  }
}
