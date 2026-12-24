// The parts that the pages of the admin panel are made of. Every control has a key, so it keeps the focus when its page
// is written again.
function panelElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function panelButton(key, text, onClick, className = 'panel-button') {
  const button = panelElement('button', className, text);
  button.type = 'button';
  button.dataset.key = key;
  button.addEventListener('click', onClick);
  return button;
}

// The drawings belong to the book and to the trophy room, so the panel shows a copy.
function panelPicture(source) {
  const frame = panelElement('span', 'panel-picture');
  const copy = document.createElement('canvas');
  copy.width = source.width;
  copy.height = source.height;
  copy.getContext('2d').drawImage(source, 0, 0);
  copy.style.setProperty('--wide', source.width); // in squares, see panel.css
  frame.append(copy);
  return frame;
}

// isResting: it cannot be changed now, and a note says why
// source: a canvas, or nothing
function panelSwitch({ key, title, note = '', source = null, isOn, isResting = false, onChange }) {
  const button = panelButton(key, '', () => onChange(!isOn), 'panel-switch');
  const words = panelElement('span', 'panel-words');
  const name = panelElement('b', 'panel-name', title);
  const smallWords = panelElement('span', 'panel-note', note);
  button.setAttribute('role', 'switch');
  button.setAttribute('aria-checked', String(isOn));
  button.disabled = isResting;
  words.append(name, smallWords);
  if (source) button.append(panelPicture(source));
  button.append(words, panelElement('i', 'panel-knob'));
  return button;
}

// One of several numbers, for example the level of the sails.
function panelChoice({ key, title, note = '', numbers, chosen, isResting = false, onChoose }) {
  const row = panelElement('div', 'panel-row');
  const words = panelElement('span', 'panel-words');
  const name = panelElement('b', 'panel-name', title);
  const smallWords = panelElement('span', 'panel-note', note);
  const list = panelElement('span', 'panel-numbers');
  const buttons = numbers.map((number) => {
    const button = panelButton(`${key}-${number}`, String(number), () => onChoose(number));
    button.setAttribute('aria-label', `${title}: ${number}`);
    button.setAttribute('aria-pressed', String(number === chosen));
    button.disabled = isResting;
    return button;
  });
  words.append(name, smallWords);
  list.append(...buttons);
  row.append(words, list);
  return row;
}

// Reads a whole number between two limits, or returns null.
function readPanelNumber(text, { least, most }) {
  const digits = text.replaceAll(/[\s,]/g, '').replace('\u2212', '-');
  const isWhole = /^-?\d{1,12}$/.test(digits);
  if (!isWhole) return null;
  const number = Number(digits) + 0; // never -0
  return number >= least && number <= most ? number : null;
}

// Quick steps and a field for the exact number.
function panelAmount({ key, title, note = '', icon = null, amount, steps, limits, onSet }) {
  const form = panelElement('form', 'panel-row');
  const words = panelElement('label', 'panel-words');
  const name = panelElement('b', 'panel-name', title);
  const smallWords = panelElement('span', 'panel-note', note);
  const problem = panelElement('span', 'panel-note is-problem');
  const list = panelElement('span', 'panel-numbers');
  const field = panelElement('input', 'panel-field');
  const setButton = panelElement('button', 'panel-button', 'Set');
  const stepButtons = steps.map((step) => {
    const more = Math.max(amount, Math.min(limits.most, amount + step)); // play may have gone over the limit
    const button = panelButton(`${key}+${step}`, `+${step}`, () => onSet(more));
    button.setAttribute('aria-label', `${title}: ${step} more`);
    return button;
  });
  field.id = `panel-${key}`;
  field.dataset.key = key;
  field.value = String(amount);
  field.inputMode = limits.least < 0 ? 'text' : 'numeric'; // the keys for numbers have no minus on some phones
  field.autocomplete = 'off';
  field.addEventListener('focus', () => field.select());
  words.htmlFor = field.id;
  setButton.type = 'submit';
  setButton.dataset.key = `${key}-set`;
  setButton.setAttribute('aria-label', `Set ${title}`);
  problem.setAttribute('role', 'alert');
  form.noValidate = true;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const wanted = readPanelNumber(field.value, limits);
    if (wanted !== null) {
      onSet(wanted);
      return;
    }
    const most = limits.most.toLocaleString('en-GB').replaceAll(',', ' ');
    problem.textContent = `Only whole numbers from ${limits.least} to ${most}.`;
    field.setAttribute('aria-invalid', 'true');
  });
  if (icon) {
    const picture = panelElement('span', 'panel-icon');
    picture.innerHTML = iconPicture(icon);
    form.append(picture);
  }
  words.append(name, smallWords, problem);
  list.append(...stepButtons, field, setButton);
  form.append(words, list);
  return form;
}

// Some controls with a title. onAll(isOn) belongs to "Everything" and "Nothing".
function panelSection({ key, title, note = '', onAll = null, reason = '' }, controls) {
  const section = panelElement('section', 'panel-section');
  const head = panelElement('header', 'panel-head');
  const body = panelElement('div', 'panel-controls');
  head.append(panelElement('h3', 'panel-title', title));
  if (onAll) {
    const everything = panelButton(`${key}-all`, 'Everything', () => onAll(true));
    const nothing = panelButton(`${key}-none`, 'Nothing', () => onAll(false));
    [everything, nothing].forEach((button) => {
      button.disabled = reason !== '';
      button.setAttribute('aria-label', `${title}: ${button.textContent}`);
    });
    head.append(everything, nothing);
  }
  const hint = reason || note;
  if (hint) head.append(panelElement('p', 'panel-hint', hint));
  body.append(...controls);
  section.append(head, body);
  return section;
}
