// Windows that look like the one with the seats: a title, a button that closes it, and room for anything between.
//
// const stall = new KingdomWindow({ id: 'market', title: 'The market', close: 'Close', className: 'market' });
// stall.body and stall.foot are filled by whoever makes it. open() and close() do the sounds, the focus and the tap beside
// the window. onOpen and onClose are called then.
const kingdomWindows = [];

class KingdomWindow {
  constructor({ id, title, close = 'Close', className = '' }) {
    this.dialog = document.createElement('dialog');
    this.dialog.id = id;
    this.dialog.className = `wardrobe window ${className}`;
    this.dialog.setAttribute('aria-labelledby', `${id}-title`);
    this.dialog.innerHTML = `<header class="wardrobe-top"><h2 id="${id}-title"></h2><button class="answer accept window-close" type="button"><span class="face"></span></button></header><div class="window-body"></div><footer class="window-foot"></footer>`;
    this.title = this.dialog.querySelector('h2');
    this.closeButton = this.dialog.querySelector('.window-close');
    this.body = this.dialog.querySelector('.window-body');
    this.foot = this.dialog.querySelector('.window-foot');
    this.title.textContent = title;
    this.closeButton.firstElementChild.textContent = close;
    this.onOpen = null;
    this.onClose = null;
    this.mustChoose = false; // then a tap beside it and the escape key do not close it
    this.closeButton.addEventListener('click', () => this.close());
    this.dialog.addEventListener('click', (event) => {
      if (event.target === this.dialog && !this.mustChoose) this.close();
    });
    this.dialog.addEventListener('cancel', (event) => {
      if (this.mustChoose) event.preventDefault();
    });
    this.dialog.addEventListener('close', () => {
      if (!this.dialog.classList.contains('is-leaving')) sound.play('button');
      this.onClose?.();
    });
    document.querySelector('.stage').append(this.dialog);
    kingdomWindows.push(this);
  }

  get isOpen() {
    return this.dialog.open;
  }

  open() {
    if (this.isOpen || document.querySelector('dialog[open]')) return;
    this.dialog.classList.remove('is-leaving');
    this.closeButton.hidden = this.mustChoose;
    this.onOpen?.();
    this.dialog.showModal();
    this.dialog.querySelector('[autofocus], .window-body button:not([disabled]), .window-close:not([hidden])')?.focus({ focusVisible: false });
    sound.play('mapopen', { volume: 0.5 });
  }

  close() {
    this.dialog.close();
  }
}

// ---- windows that open by themselves, one after the other: a decree in the morning, a letter, the end of a chapter.
//   moment: 'morning' before the first visitor speaks, 'evening' after the summary, 'calm' as soon as nothing else happens
//   show() opens the window and returns it, or returns null when it is not wanted any more
class WindowQueue {
  constructor() {
    this.waiting = [];
    this.current = null;
  }

  add(moment, show) {
    this.waiting.push({ moment, show });
  }

  // Is something open, or is there something to open now? Then the game waits.
  holds(moment) {
    if (this.current?.isOpen) return true;
    this.current = null;
    if (document.querySelector('dialog[open]')) return this.waiting.some((entry) => entry.moment === moment);
    while (!this.current) {
      const index = this.waiting.findIndex((entry) => entry.moment === moment);
      if (index < 0) return false;
      const [{ show }] = this.waiting.splice(index, 1);
      const shown = show();
      if (shown?.isOpen) this.current = shown;
    }
    return true;
  }
}
const windowQueue = new WindowQueue();
