// Windows that look like the one with the seats: a title, a button that closes it, and room for anything between.
//
// const shed = new KingdomWindow({ id: 'garden', title: 'The garden', close: 'Close', className: 'garden' });
// shed.body and shed.foot are filled by whoever makes it. open() and close() do the sounds, the focus and the tap beside
// the window. onOpen and onClose are called then.
const kingdomWindows = [];

// A window slides while it opens. When it moves under a finger, the press and the release are on two different parts of it,
// and the browser then says that the window itself was clicked. Every window takes that for a tap beside it and closes.
// So such a click counts only when it really was beside the window.
document.addEventListener('click', (event) => {
  if (event.target.tagName !== 'DIALOG') return;
  const { left, top, right, bottom } = event.target.getBoundingClientRect();
  const isInside = event.clientX > left && event.clientX < right && event.clientY > top && event.clientY < bottom;
  if (isInside) event.stopPropagation();
}, { capture: true });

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
    this.dialog.closedBy = this.mustChoose ? 'none' : 'closerequest'; // without it Chrome closes the window at the second Escape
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
//   After a reload there is no morning any more; what still waits for it comes in a calm moment.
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
    const isNow = (entry) => entry.moment === moment || (moment === 'calm' && entry.moment === 'morning');
    if (document.querySelector('dialog[open]')) return this.waiting.some(isNow);
    while (!this.current) {
      const index = this.waiting.findIndex(isNow);
      if (index < 0) return false;
      const [{ show }] = this.waiting.splice(index, 1);
      const shown = show();
      if (shown?.isOpen) this.current = shown;
    }
    return true;
  }
}
const windowQueue = new WindowQueue();
