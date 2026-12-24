// A text field with a button: for a new idea, for an answer and for changing one's own words.
const DRAFT_KEY = 'king-game-idea'; // an idea that waits while its author signs in

class WordsForm {
  // send(values) does the work; what it throws is shown below the field. Only a form with cancel() can be closed.
  constructor({ label, placeholder = '', words = '', buttonText, keepsDraft = false, page, send, cancel = null }) {
    this.page = page;
    this.send = send;
    this.buttonText = buttonText;
    this.placeholder = placeholder;
    this.keepsDraft = keepsDraft;
    this.element = makeElement('form', 'writer');
    this.field = this.makeField(label, words);
    this.nickname = this.makeNickname();
    this.button = this.makeButton();
    this.nicknameHint = makeElement('p', 'hint', 'Others see only this name. You can change it once a week.');
    this.signInHint = makeElement('p', 'hint', 'You sign in with Google. Your words stay here.');
    this.message = makeElement('p', 'message');
    this.message.setAttribute('role', 'status');
    const paper = makeElement('div', 'paper');
    const foot = makeElement('div', 'writer-foot');
    paper.append(this.field);
    this.foot = foot;
    foot.append(this.nickname, this.nicknameHint, this.button);
    if (cancel) foot.append(makeQuietButton('Cancel', cancel));
    this.element.append(paper, foot, this.signInHint, this.message);
    this.element.addEventListener('submit', (event) => this.submit(event));
    this.field.addEventListener('input', () => this.refreshSignInHint());
    if (cancel) closeWithEscape(this.element, cancel);
    this.refresh();
  }

  makeField(label, words) {
    const field = makeElement('textarea');
    field.name = 'words';
    field.setAttribute('aria-label', label);
    field.value = words;
    return field;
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
    this.nicknameHint.hidden = this.nickname.hidden;
    this.face.textContent = reader ? this.buttonText : 'Sign in';
    this.foot.hidden = !canWrite;
    this.field.disabled = !canWrite;
    this.field.placeholder = canWrite ? this.placeholder : 'Signing in does not work yet, so nobody can write';
    this.refreshSignInHint();
  }

  // Somebody who has written something wants to know what happens to it.
  refreshSignInHint() {
    const { reader, canWrite } = this.page;
    const hasWords = this.field.value.trim() !== '';
    this.signInHint.hidden = reader !== null || !canWrite || !hasWords;
  }

  get values() {
    const data = new FormData(this.element);
    const name = this.nickname.hidden ? undefined : data.get('name');
    return { words: this.field.value, name };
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
    if (!this.keepsDraft) return;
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
    this.refreshSignInHint();
  }
}
