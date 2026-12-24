// A text field with a button: for a new idea, for an answer and for changing one's own words.
const DRAFT_KEY = 'king-game-idea'; // an idea that waits while its author signs in

class WordsForm {
  // send(values) does the work; what it throws is shown below the field.
  constructor({ label, placeholder = '', words = '', buttonText, withKinds = false, page, send, cancel = null }) {
    this.page = page;
    this.send = send;
    this.buttonText = buttonText;
    this.placeholder = placeholder;
    this.element = makeElement('form', 'writer');
    this.field = this.makeField(label, words);
    this.kinds = withKinds ? this.makeKinds() : [];
    this.nickname = this.makeNickname();
    this.button = this.makeButton();
    this.message = makeElement('p', 'message');
    this.message.setAttribute('role', 'status');
    const paper = makeElement('div', 'paper');
    const foot = makeElement('div', 'writer-foot');
    paper.append(this.field);
    this.foot = foot;
    foot.append(...this.kinds, this.nickname, this.button);
    if (cancel) foot.append(makeQuietButton('Cancel', cancel));
    this.element.append(paper, foot, this.message);
    this.element.addEventListener('submit', (event) => this.submit(event));
    this.refresh();
  }

  makeField(label, words) {
    const field = makeElement('textarea');
    field.name = 'words';
    field.setAttribute('aria-label', label);
    field.value = words;
    return field;
  }

  makeKinds() {
    return ['Better', 'Broken'].map((name, index) => {
      const label = makeElement('label', 'kind');
      const input = makeElement('input');
      input.type = 'radio';
      input.name = 'kind';
      input.value = name.toLowerCase();
      input.checked = index === 0;
      label.append(input, name);
      return label;
    });
  }

  makeNickname() {
    const label = makeElement('label', 'nickname', 'Nickname');
    const input = makeElement('input');
    input.name = 'name';
    input.autocomplete = 'off';
    input.maxLength = 20;
    label.append(input);
    return label;
  }

  makeButton() {
    const button = makeElement('button', 'send');
    this.face = makeElement('span');
    button.type = 'submit';
    button.append(this.face);
    return button;
  }

  // Only somebody who has none yet is asked for a nickname.
  refresh() {
    const { reader, canWrite } = this.page;
    this.nickname.hidden = !reader || reader.name !== null;
    this.face.textContent = reader ? this.buttonText : 'Sign in';
    this.foot.hidden = !canWrite;
    this.field.disabled = !canWrite;
    this.field.placeholder = canWrite ? this.placeholder : 'Signing in does not work yet, so nobody can write';
  }

  get values() {
    const data = new FormData(this.element);
    const name = this.nickname.hidden ? undefined : data.get('name');
    return { words: this.field.value, kind: data.get('kind') ?? undefined, name };
  }

  async submit(event) {
    event.preventDefault();
    this.message.textContent = '';
    if (!this.page.reader) {
      this.keepDraft();
      location.assign(SIGN_IN_PATH);
      return;
    }
    this.button.disabled = true;
    try {
      await this.send(this.values);
    } catch (error) {
      if (error.status === 401) this.keepDraft();
      tellTrouble(this.message, error);
    } finally {
      this.button.disabled = false;
    }
  }

  empty() {
    this.field.value = '';
  }

  // ---- the idea is still there after signing in
  keepDraft() {
    if (this.kinds.length === 0) return;
    try {
      const draft = JSON.stringify(this.values);
      sessionStorage.setItem(DRAFT_KEY, draft);
    } catch {
      // without storage the words have to be written again
    }
  }

  takeDraft() {
    let draft;
    try {
      const text = sessionStorage.getItem(DRAFT_KEY);
      sessionStorage.removeItem(DRAFT_KEY);
      draft = JSON.parse(text);
    } catch {
      return;
    }
    if (!draft) return;
    this.field.value = draft.words;
    const kind = this.element.querySelector(`input[value='${draft.kind === 'broken' ? 'broken' : 'better'}']`);
    kind.checked = true;
  }
}
