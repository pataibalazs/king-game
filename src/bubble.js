// The speech bubble: name ribbon, words that appear letter by letter, dialogue turns for pairs, two answers.
const LETTERS_PER_SECOND = 42; // without a voice; with one the words take as long as the babble
const SLOWEST_LETTERS = 32;
const FASTEST_LETTERS = 75;
const VOICE_DELAY = 0.2; // seconds after the bubble starts to open
const MARK_SECONDS = 0.45; // a hen, a lute or a bell is heard before the voice
const DIALOGUE_PAUSE = 0.65; // seconds between two quarrellers' turns after the letters finish
const RESIZE = { duration: 240, easing: 'cubic-bezier(.2, .8, .3, 1)' };
const LONGEST_REASON_LINE = 48; // letters; a longer reason takes two lines
const RANK_EMBLEMS = { noble: 'crown', church: 'faith', court: 'note' };

// When a yes brings what it brings, see promiseOf() in quests/effects.js.
function promiseText({ evenings, isUnsure = false }) {
  if (isUnsure) return 'this evening we will know';
  if (evenings === null) return 'every day';
  return evenings === 1 ? 'this evening' : `for ${evenings} days`;
}

class SpeechBubble {
  constructor(root) {
    this.root = root;
    this.name = root.querySelector('.name-text');
    this.emblem = root.querySelector('.emblem');
    this.wordsElement = root.querySelector('.words');
    this.answers = root.querySelector('.answers');
    this.acceptButton = root.querySelector('.accept');
    this.refuseButton = root.querySelector('.refuse');
    this.whyNot = root.querySelector('.why-not');
    this.comesLater = root.querySelector('.comes-later');
    this.announcer = document.getElementById('announcer');
    this.nextHint = document.createElement('span');
    this.nextHint.className = 'dialogue-next';
    this.nextHint.setAttribute('aria-hidden', 'true');
    this.nextHint.hidden = true;
    this.answers.before(this.nextHint);
    this.tale = document.createElement('button'); // a tap tells the story so far, see court/so-far.js
    this.tale.type = 'button';
    this.tale.className = 'bubble-tale';
    this.tale.hidden = true;
    this.wordsElement.before(this.tale);
    this.visitor = null;
    this.activeSpeaker = null;
    this.dialogue = null;
    this.lineIndex = 0;
    this.linePause = 0;
    this.spokenSides = new Set();
    this.letters = []; // one element for each letter
    this.letterCount = 0;
    this.lettersPerSecond = LETTERS_PER_SECOND;
    this.waitLeft = 0; // seconds until somebody starts to talk
    this.whatIsNext = null; // what happens when the wait is over
    this.listenForSkip();
  }

  get isInDialogue() {
    return Boolean(this.visitor && this.dialogue && this.answers.hidden);
  }

  // A tap in the hall comes from hall-input.js, by way of hurry() in game.js.
  listenForSkip() {
    document.addEventListener('keydown', (event) => {
      if (!this.isInDialogue || document.querySelector('dialog[open]')) return;
      if (event.target?.closest?.('button')) return;
      if (![' ', 'Enter', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      this.advanceDialogue();
    });
  }

  ask(visitor) {
    const { request } = visitor;
    const isPair = Boolean(visitor.partner);
    const hasMark = sound.isMarkHeard(request.mark);
    this.visitor = visitor;
    this.activeSpeaker = visitor;
    this.dialogue = request.dialogue?.length ? request.dialogue : talk.turnsOf(request);
    this.lineIndex = 0;
    this.linePause = 0;
    this.spokenSides = new Set();
    this.root.classList.toggle('is-pair', isPair);
    this.root.classList.toggle('is-quarrel', Boolean(request.isQuarrel));
    this.root.classList.remove('is-swap', 'is-from-throne');
    if (isPair) {
      this.root.style.setProperty('--raise', Math.max(0, visitor.footprint().height - UNDER_BUBBLE));
    }
    this.comesLater.hidden = true;
    this.answers.classList.remove('is-given');
    this.answers.querySelector('.accept .face').textContent = request.answers?.yes ?? 'Accept';
    this.answers.querySelector('.refuse .face').textContent = request.answers?.no ?? 'Refuse';
    this.answers.querySelectorAll('.is-chosen').forEach((button) => button.classList.remove('is-chosen'));
    sound.play('panel', { volume: 0.4 });
    if (this.dialogue) {
      this.answers.hidden = true;
      this.nextHint.hidden = false;
      this.startLine(0, VOICE_DELAY, false);
    } else {
      const delay = VOICE_DELAY + (hasMark ? MARK_SECONDS : 0);
      this.name.textContent = request.name;
      this.showRank(request.rank);
      this.root.removeAttribute('data-side');
      this.root.style.removeProperty('--speaker-x');
      this.answers.hidden = false;
      this.nextHint.hidden = true;
      if (hasMark) sound.play(request.mark, { volume: 0.4, delay: 0.1 });
      this.say(request.words, 'ask', delay, request, visitor);
    }
    this.root.classList.add('is-open');
  }

  // Over the words of somebody from a long story stands which one it is, and how far it has got: { title, part, rest }, or null.
  showTale(tale, request) {
    this.tale.hidden = !tale;
    if (tale) writeInto(this.tale, `<span>${tale.title}</span>${chapterSquares(tale)}`);
    kingdom.part('so-far')?.show(tale, request); // the kingdom of the day has no past
  }

  startLine(index, delay = 0.08, animateResize = true) {
    const line = this.dialogue[index];
    const side = line.side === 'right' && this.visitor.partner ? 'right' : 'left';
    const speaker = line.as ?? (side === 'right' ? this.visitor.partner : this.visitor); // "as" is somebody who does not stand in the queue, see life/special-days.js
    const listener = side === 'right' ? this.visitor : this.visitor.partner;
    const info = line.as ?? (side === 'right' ? this.visitor.request.partner : this.visitor.request);
    const isLastLine = index === this.dialogue.length - 1;
    if (this.activeSpeaker) this.activeSpeaker.isTalking = false;
    this.lineIndex = index;
    this.linePause = 0;
    this.activeSpeaker = speaker;
    const playMark = Boolean(info.mark) && !this.spokenSides.has(side);
    this.spokenSides.add(side);
    const totalDelay = delay + (playMark ? MARK_SECONDS : 0);
    const updateBubble = () => {
      this.name.textContent = line.name ?? info.name; // two can stand in one coat, see court/ways.js
      this.showRank(info.rank);
      this.root.dataset.side = side;
      this.root.classList.toggle('is-from-throne', Boolean(line.as));
      this.root.style.setProperty('--speaker-x', String(Math.round(speaker.x)));
      if (index > 0 && listener) this.swapName();
      if (playMark) sound.play(info.mark, { volume: 0.4, delay: Math.min(0.1, delay) });
      this.say(line.words, line.mood || 'ask', totalDelay, info, speaker);
    };
    if (animateResize) this.resized(updateBubble);
    else updateBubble();
    this.directActors(side, speaker, listener, line, isLastLine);
  }

  // Turns the two speakers towards each other or the king, and gives the listener a lively reaction.
  directActors(side, speaker, listener, line, isLastLine) {
    if (!listener) {
      if (line.selfAct) speaker.doEmote(line.selfAct, 0.85);
      return;
    }
    if (line.to === 'king' || isLastLine) {
      speaker.turnTo(true);
      listener.turnTo(side === 'left' || line.listenFace === 'king');
    } else if (side === 'left') {
      speaker.turnTo(false);
      listener.turnTo(true);
    } else {
      speaker.turnTo(true);
      listener.turnTo(false);
    }
    if (line.act) listener.doEmote(line.act, line.actTime ?? 1.15);
    if (line.selfAct) speaker.doEmote(line.selfAct, 0.85);
  }

  swapName() {
    this.root.classList.remove('is-swap');
    // Force a tiny reflow so the name-ribbon pop replays on each speaker change.
    void this.root.offsetWidth;
    this.root.classList.add('is-swap');
  }

  showDialogueAnswers(silent = false) {
    if (!this.answers.hidden) return;
    this.nextHint.hidden = true;
    this.linePause = 0;
    this.visitor.turnTo(true);
    this.visitor.partner?.turnTo(true);
    const reveal = () => { this.answers.hidden = false; };
    if (silent) reveal();
    else this.resized(reveal);
  }

  // Two who quarrel go on by themselves. Whoever is alone waits until the king has read what he said.
  get waitsForKing() {
    return this.isInDialogue && !this.visitor.partner;
  }

  // A tap: first the whole line stands there, then comes the next one, and at last the two answers.
  advanceDialogue() {
    if (!this.isInDialogue) return;
    if (this.waitsForKing && !this.hasSaidAll) {
      this.waitLeft = 0; // also while his sound is still to be heard, so no tap is lost
      this.finishWords();
      return;
    }
    if (this.lineIndex < this.dialogue.length - 1) {
      this.startLine(this.lineIndex + 1, 0.04, true);
      return;
    }
    this.waitLeft = 0;
    this.whatIsNext = null;
    this.letters.forEach((letter) => letter.classList.add('is-said'));
    this.letterCount = this.letters.length;
    if (this.activeSpeaker) this.activeSpeaker.isTalking = false;
    this.showDialogueAnswers();
  }

  // Silently finish any pending dialogue when the king leaves for another place on the map.
  skipDialogueSilently() {
    if (!this.dialogue) return;
    const last = this.dialogue.length - 1;
    if (this.lineIndex !== last) {
      const line = this.dialogue[last];
      const side = line.side === 'right' && this.visitor.partner ? 'right' : 'left';
      const speaker = side === 'right' ? this.visitor.partner : this.visitor;
      const info = side === 'right' ? this.visitor.request.partner : this.visitor.request;
      this.lineIndex = last;
      this.activeSpeaker = speaker;
      this.name.textContent = line.name ?? info.name;
      this.showRank(info.rank);
      this.root.dataset.side = side;
      this.root.style.setProperty('--speaker-x', String(Math.round(speaker.x)));
      this.placeLetters(line.words);
    }
    this.waitLeft = 0;
    this.whatIsNext = null;
    this.letters.forEach((letter) => letter.classList.add('is-said'));
    this.letterCount = this.letters.length;
    this.visitor.isTalking = false;
    if (this.visitor.partner) this.visitor.partner.isTalking = false;
    this.showDialogueAnswers(true);
  }

  // What the king can answer, and one line that says why something is not possible, or ''.
  showChoice({ canAccept, canRefuse, whyNot }) {
    this.acceptButton.setAttribute('aria-disabled', String(!canAccept));
    this.refuseButton.setAttribute('aria-disabled', String(!canRefuse));
    this.whyNot.textContent = whyNot;
    this.whyNot.hidden = whyNot === '';
    this.whyNot.classList.toggle('has-two-lines', whyNot.length > LONGEST_REASON_LINE); // see motion.css
    if (whyNot) this.announcer.textContent += ` ${whyNot}`;
  }

  // Somebody has pressed a button that does nothing now: the reason shakes its head.
  pointAtReason() {
    sound.play('refuse', { volume: 0.2 });
    if (wantsLessMotion.matches) return;
    this.whyNot.animate({ translate: ['0', '-1.5%', '1.5%', '-1%', '0'] }, 300);
  }

  showRank(rank = 'common') {
    const emblemName = RANK_EMBLEMS[rank];
    this.root.dataset.rank = rank;
    this.emblem.innerHTML = emblemName ? pixelSvg(emblemName) : '';
  }

  // The chosen button stays down while the king nods, then come the last words, and a small line when something comes later.
  reply(accepted, delay, promise = null) {
    const { request } = this.visitor;
    this.dialogue = null;
    this.linePause = 0;
    this.nextHint.hidden = true;
    this.visitor.isTalking = false;
    if (this.visitor.partner) this.visitor.partner.isTalking = false;
    this.answers.hidden = false;
    this.answers.classList.add('is-given');
    this.answers.querySelector(accepted ? '.accept' : '.refuse').classList.add('is-chosen');
    this.waitLeft = delay;
    this.whatIsNext = () => this.resized(() => {
      this.answers.hidden = true;
      this.whyNot.hidden = true;
      if (request.isQuarrel && this.visitor.partner) {
        const side = accepted ? 'left' : 'right';
        const winner = accepted ? this.visitor : this.visitor.partner;
        const info = accepted ? request : request.partner;
        this.activeSpeaker = winner;
        this.name.textContent = info.name;
        this.showRank(info.rank);
        this.root.dataset.side = side;
        this.root.style.setProperty('--speaker-x', String(Math.round(winner.x)));
        this.swapName();
        this.say(accepted ? request.thanks : request.sorry, 'happy', 0, info, winner);
      } else {
        if (request.judge) {
          this.name.textContent = request.name;
          this.showRank(request.rank);
          this.root.classList.remove('is-from-throne');
        }
        this.say(accepted ? request.thanks : request.sorry, accepted ? 'happy' : 'sad', 0, request, this.visitor);
      }
      if (promise) this.showPromise(promise);
    });
  }

  // One more thought after the thanks.
  sayMore(words) {
    this.resized(() => {
      this.comesLater.hidden = true;
      this.say(words, 'happy', 0);
    });
  }

  // Which goods, as small pictures, and when. Never how many.
  showPromise(promise) {
    const { keys } = promise;
    const when = document.createElement('span');
    when.textContent = promiseText(promise);
    const icons = keys.map(iconPicture);
    this.comesLater.innerHTML = icons.join('');
    this.comesLater.append(when);
    this.comesLater.hidden = false;
    this.announcer.textContent += ` ${keys.join(', ')} ${when.textContent}.`;
  }

  // Changes what is inside, and lets the bubble grow or shrink softly.
  resized(change) {
    const before = this.root.offsetHeight;
    change();
    const after = this.root.offsetHeight;
    if (wantsLessMotion.matches || before === after) return;
    this.root.animate([{ height: `${before}px` }, { height: `${after}px` }], RESIZE);
  }

  // mood: ask | happy | sad
  say(spoken, mood, delay, info = this.visitor.request, speaker = this.visitor) {
    const words = courtScales.sized(spoken, this.visitor.request); // "five logs" are more in a city
    const { name, voice, tone, volume, haste = 1 } = info;
    const seconds = sound.say(voice, mood, delay, tone, volume);
    const wantedSpeed = seconds ? words.replaceAll(' ', '').length / seconds : LETTERS_PER_SECOND;
    this.lettersPerSecond = clamp(wantedSpeed, SLOWEST_LETTERS, FASTEST_LETTERS) * haste;
    this.letterCount = 0;
    this.placeLetters(words);
    this.announcer.textContent = `${name}: ${words}`;
    this.waitLeft = delay;
    this.whatIsNext = () => { speaker.isTalking = true; };
  }

  // All letters are there from the start but invisible, so the bubble keeps its size while the words appear.
  placeLetters(words) {
    const wordElements = words.split(' ').map((word) => {
      const element = document.createElement('span');
      element.className = 'word';
      element.append(...[...word].map((letter) => {
        const letterElement = document.createElement('span');
        letterElement.className = 'letter';
        letterElement.textContent = letter;
        return letterElement;
      }));
      return element;
    });
    this.letters = wordElements.flatMap((element) => [...element.children]);
    this.wordsElement.replaceChildren(...wordElements.flatMap((element) => [element, ' ']));
  }

  close() {
    this.root.classList.remove('is-open', 'is-pair', 'is-quarrel', 'is-swap');
    this.root.removeAttribute('data-side');
    this.root.style.removeProperty('--speaker-x');
    if (this.visitor) {
      this.visitor.isTalking = false;
      if (this.visitor.partner) this.visitor.partner.isTalking = false;
    }
    this.visitor = null;
    this.activeSpeaker = null;
    this.dialogue = null;
    this.linePause = 0;
    this.nextHint.hidden = true;
    this.whatIsNext = null;
  }

  update(delta) {
    if (!this.visitor) return;
    if (delta >= 10 && this.dialogue) {
      this.skipDialogueSilently();
      return;
    }
    this.waitLeft -= delta;
    if (this.waitLeft > 0) return;
    if (this.whatIsNext) {
      const next = this.whatIsNext;
      this.whatIsNext = null;
      next();
      return;
    }
    if (this.letterCount < this.letters.length) {
      this.showLetters(delta);
      return;
    }
    if (!this.dialogue) return;
    if (this.lineIndex < this.dialogue.length - 1) {
      if (this.waitsForKing) return;
      this.linePause -= delta;
      if (this.linePause <= 0) this.startLine(this.lineIndex + 1, 0.06, true);
    } else if (this.answers.hidden) {
      this.showDialogueAnswers();
    }
  }

  get hasSaidAll() {
    return !this.whatIsNext && this.letterCount >= this.letters.length;
  }

  // The whole question stands there with both buttons, and nothing is left to do but to answer.
  get waitsForAnswer() {
    return Boolean(this.visitor) && this.hasSaidAll && !this.answers.hidden && !this.answers.classList.contains('is-given');
  }

  // Everything that is being said stands there at once. False when there was nothing left to say.
  finishWords() {
    if (!this.visitor || this.whatIsNext && this.waitLeft > VOICE_DELAY || this.letterCount >= this.letters.length) return false;
    this.waitLeft = 0;
    this.whatIsNext = null;
    this.showLetters(Infinity);
    return true;
  }

  showLetters(delta) {
    if (this.letterCount >= this.letters.length) return;
    const before = Math.floor(this.letterCount);
    this.letterCount = Math.min(this.letters.length, this.letterCount + delta * this.lettersPerSecond);
    this.letters.slice(before, Math.floor(this.letterCount)).forEach((letter) => letter.classList.add('is-said'));
    if (this.letterCount === this.letters.length) {
      if (this.activeSpeaker) this.activeSpeaker.isTalking = false;
      if (this.dialogue && this.lineIndex < this.dialogue.length - 1) {
        this.linePause = wantsLessMotion.matches ? 0.35 : DIALOGUE_PAUSE;
      }
    }
  }
}
