// The small stage on the last pages of a reign: one after the other walks in beside something of his own, and it is told what
// became of him. In the last picture all of them stand in front of the castle, with the king. Who comes, and what is said,
// is decided in fates.js; the things and places are drawn in fates-things.js.
const FATE_TIMES = {
  walksIn: 1.1, // seconds
  did: 0.25, // when the first sentence comes, and the second one
  became: 1.5,
  leaves: 2.7, // whoever does not stay goes on then
  stays: { least: 5, most: 6, perSign: 0.045 }, // how long one of them is seen: longer words need more time
  curtain: 0.28, // the picture comes out of the dark
  tapAgain: 0.25, // a second tap that comes sooner than this belongs to the first one
  gathers: 1.6, // in the last picture everybody comes in so many seconds
  thumb: 2.1,
};

{
  const { width, height, floor } = FateThings.size;
  const SHARP = 3; // every pixel of the picture is so many on the page
  const PERSON_AT = 76;
  const THING_AT = 122;
  const STEP = 0.13; // seconds for half a step
  const LEGS = ['stride', 'stand', 'pass', 'stand'];
  const KING_AT = { x: 96, y: 92 };

  const make = (tag, className, text = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  };
  const button = (text, style, onTap) => {
    const element = make('button', `answer ${style}`);
    element.type = 'button';
    element.append(make('span', 'face', text));
    element.addEventListener('click', onTap);
    return element;
  };

  class FateStage {
    // told: see readable() in fates.js. line: under the last picture. stage, win: the picture and the window of the ending
    constructor({ told, line, season, stage, win, onEnd }) {
      Object.assign(this, { told, line, season, stage, win, onEnd, at: -1, time: 0 });
      this.layer = new PixelLayer(width, height);
      this.build();
      this.next();
    }

    build() {
      this.canvas = make('canvas', 'fates-picture');
      Object.assign(this.canvas, { width: width * SHARP, height: height * SHARP });
      this.canvas.setAttribute('aria-hidden', 'true');
      this.did = make('p', 'fates-did');
      this.became = make('p', 'fates-became');
      const words = make('div', 'fates-words');
      words.setAttribute('aria-live', 'polite');
      words.append(this.did, this.became);
      this.dots = make('div', 'fates-dots');
      this.dots.setAttribute('aria-hidden', 'true');
      this.dots.append(...[...this.told, null].map(() => make('i', '')));
      this.element = make('section', 'fates');
      this.element.append(this.canvas, words, this.dots);
      this.element.addEventListener('click', () => this.tap());
      this.goOn = button('Go on', 'accept', () => this.tap());
      this.skip = button('Skip all', '', () => this.end());
      this.hidden = [...this.stage.children].filter((child) => !child.hidden);
      this.hidden.forEach((child) => { child.hidden = true; });
      this.stage.append(this.element);
      this.stage.classList.add('has-fates');
      this.win.foot.append(this.skip, this.goOn);
      this.onKey = (event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        this.end();
      };
      this.win.dialog.addEventListener('keydown', this.onKey);
      this.goOn.focus({ focusVisible: false });
    }

    get isLast() {
      return this.at === this.told.length;
    }

    get fate() {
      return this.told[this.at];
    }

    tap() {
      if (this.time < FATE_TIMES.tapAgain) return;
      sound.play('button', { volume: 0.2 });
      this.next();
    }

    next() {
      this.at += 1;
      this.time = 0;
      this.heard = new Set();
      if (this.at > this.told.length) {
        this.end();
        return;
      }
      [...this.dots.children].forEach((dot, i) => dot.classList.toggle('is-on', i <= this.at));
      this.element.classList.toggle('is-last', this.isLast);
      this.goOn.firstElementChild.textContent = this.isLast ? 'Close the page' : 'Go on';
      this.skip.hidden = this.isLast;
      const { did, became } = this.isLast ? { did: '', became: this.line } : this.fate;
      this.did.textContent = did;
      this.became.textContent = became;
      this.stays = Math.min(FATE_TIMES.stays.most, Math.max(FATE_TIMES.stays.least, (did.length + became.length) * FATE_TIMES.stays.perSign));
      this.show();
    }

    end() {
      this.win.dialog.removeEventListener('keydown', this.onKey);
      [this.element, this.skip, this.goOn].forEach((element) => element.remove());
      this.stage.classList.remove('has-fates');
      this.hidden.forEach((child) => { child.hidden = false; });
      this.onEnd();
    }

    update(delta) {
      this.time += delta;
      if (!this.isLast && this.time >= this.stays) {
        this.next();
        return;
      }
      this.show();
    }

    // Once in every picture, when its moment has come.
    hear(moment, name, volume) {
      if (this.time < moment || this.heard.has(moment)) return;
      this.heard.add(moment);
      sound.play(name, { volume });
    }

    show() {
      const { did, became, curtain } = FATE_TIMES;
      const isStill = wantsLessMotion.matches;
      this.did.classList.toggle('is-shown', isStill || this.time >= did);
      this.became.classList.toggle('is-shown', isStill || this.time >= (this.isLast ? did : became));
      if (this.isLast) this.drawAll();
      else this.drawOne();
      const dark = isStill ? 0 : 1 - shareOf(this.time, 0, curtain);
      if (dark > 0) this.layer.rect(0, 0, width, height, `rgba(29, 18, 48, ${dark})`);
      const { context } = this.canvas.getContext ? { context: this.canvas.getContext('2d') } : {};
      context.imageSmoothingEnabled = false;
      context.drawImage(this.layer.canvas, 0, 0, this.canvas.width, this.canvas.height);
    }

    // ---- one of them
    drawOne() {
      const { person, stage, tone } = this.fate;
      const { layer, time } = this;
      layer.stamp(FateThings.place(FateThings.placeOf(stage), this.season));
      const isAlone = stage.isEmpty || !person;
      FateThings.draw(layer, stage.thing, isAlone ? width / 2 : THING_AT, floor - 3, time);
      if (!isAlone) this.drawPerson(person.look, this.walkOf(stage), { tone });
      this.hear(FATE_TIMES.became, 'quill', 0.2);
    }

    // Where somebody is, and if he walks.
    walkOf({ isLeaving }) {
      const { walksIn, leaves } = FATE_TIMES;
      if (wantsLessMotion.matches) return { x: PERSON_AT, isWalking: false };
      const speed = (PERSON_AT + 24) / walksIn;
      if (this.time < walksIn) {
        this.hear(0.1, 'step1', 0.2);
        this.hear(0.6, 'step1', 0.16);
        return { x: -24 + speed * this.time, isWalking: true };
      }
      if (isLeaving && this.time > leaves) {
        this.hear(leaves, 'step1', 0.14);
        return { x: PERSON_AT + speed * 0.62 * (this.time - leaves), isWalking: true };
      }
      return { x: PERSON_AT, isWalking: false };
    }

    drawPerson(look, { x, isWalking, y = floor, isFlipped = false }, { tone = 'happy', seed = 0 } = {}) {
      const time = wantsLessMotion.matches ? 1 : this.time + seed * 1.3;
      const legs = isWalking ? LEGS[Math.floor(time / STEP) % LEGS.length] : 'stand';
      const eyesClosed = time % 3.7 > 3.57;
      const sprite = personSprite(look, { ...STANDING, legs, eyesClosed, smiling: tone === 'happy' && !isWalking }, isFlipped, 1);
      const breath = isWalking || wantsLessMotion.matches ? 0 : 0.5 - 0.5 * Math.cos(time * 1.7);
      drawShadow(this.layer, x, y, 8, 0.28);
      stampPerson(this.layer, sprite, x, y, { sink: breath * 0.6, headDrop: breath * 0.5, lift: isWalking && legs === 'pass' ? 1 : 0 });
    }

    // ---- all of them, in the evening light
    drawAll() {
      const { layer, time } = this;
      const { gathers, thumb } = FATE_TIMES;
      layer.stamp(FateThings.place('castle'));
      const people = this.told.filter(({ person }) => person);
      const places = this.placesFor(people.length);
      const come = wantsLessMotion.matches ? 1 : smooth(shareOf(time, 0, gathers));
      places.map((place, i) => ({ ...place, i })).sort((one, other) => one.y - other.y).forEach(({ x, y, i }) => {
        const from = x < KING_AT.x ? x - 70 : x + 70;
        this.drawPerson(people[i].person.look, { x: from + (x - from) * come, y, isWalking: come < 0.98, isFlipped: x > KING_AT.x }, { seed: i });
      });
      this.drawKing(wantsLessMotion.matches ? 1 : shareOf(time, thumb, thumb + 0.2));
      layer.rect(0, 0, width, height, 'rgba(255, 140, 60, .1)');
      this.hear(0.2, 'lute', 0.25);
      this.hear(thumb, 'heart', 0.25);
    }

    // Two rows, and the king has the middle of the first one.
    placesFor(count) {
      const inFront = Math.floor(count / 2);
      return Array.from({ length: count }, (_, i) => {
        const isInFront = i < inFront;
        const row = isInFront ? i : i - inFront;
        const side = row % 2 ? 1 : -1;
        const step = Math.floor(row / 2);
        return isInFront ? { x: KING_AT.x + side * (34 + step * 30), y: 92 } : { x: KING_AT.x + side * (19 + step * 31), y: 81 };
      });
    }

    drawKing(share) {
      const { x, y } = KING_AT;
      const { body, head } = kingSprite(!wantsLessMotion.matches && this.time % 4.1 > 3.97, 3);
      drawShadow(this.layer, x, y, 10, 0.3);
      [body, head].forEach((part) => this.layer.stamp(part, x - 12, y - 34));
      if (share <= 0) return;
      this.thumb ??= drawThumb(true);
      const { context } = this.layer;
      const size = Math.round(this.thumb.width * Math.min(1, share));
      context.imageSmoothingEnabled = false;
      context.drawImage(this.thumb.canvas, x + 9, y - 31 - size, size, size);
    }
  }

  // The button between "Rule on" and "The next king". A kingdom that is too young for it has none.
  if (kingdom.part('fates')) {
    Object.assign(kingdom.part('fates'), {
      buttonFor({ book, endingId, stage, win }) {
        const told = this.forBook(book);
        if (told.length === 0) return null;
        return button('What became of them', '', () => {
          sound.play('scroll', { volume: 0.35 });
          this.stage = new FateStage({ told, line: FATE_LAST_LINES[endingId], season: kingdom.part('seasons')?.season, stage, win, onEnd: () => { this.stage = null; } });
        });
      },
      update(delta) {
        this.stage?.update(delta);
      },
    });
  }
}
