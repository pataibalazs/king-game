// The way to another nickname: one button at the top, which also says who is writing, and a small form that opens below it.
class NicknameChange {
  constructor(page, place) {
    this.page = page;
    this.place = place;
    this.button = makeQuietButton('', () => this.open());
    this.place.before(this.button);
    this.refresh();
  }

  // Only for somebody who has a nickname already.
  refresh() {
    const { reader, canWrite } = this.page;
    const hasName = reader !== null && reader.name !== null;
    this.button.hidden = !hasName || !canWrite;
    if (this.button.hidden) this.close();
    else this.button.textContent = `Nickname: ${reader.name}`;
  }

  open() {
    const form = makeElement('form', 'writer-foot');
    const label = makeElement('label', 'nickname', 'Nickname');
    const send = makeElement('button', 'send');
    this.input = makeElement('input');
    this.message = makeElement('p', 'message', 'You can change it once a week');
    this.input.name = 'name';
    this.input.autocomplete = 'off';
    this.input.maxLength = 20;
    this.input.value = this.page.reader.name;
    this.message.setAttribute('role', 'status');
    label.append(this.input);
    send.append(makeElement('span', '', 'Save'));
    form.append(label, send, makeQuietButton('Cancel', () => this.cancel()));
    closeWithEscape(form, () => this.cancel());
    form.addEventListener('submit', (event) => this.submit(event));
    this.place.replaceChildren(form, this.message);
    this.input.focus();
  }

  close() {
    this.place.replaceChildren();
  }

  // The keyboard goes on where it was before.
  cancel() {
    this.close();
    this.button.focus();
  }

  async submit(event) {
    event.preventDefault();
    try {
      await askServer('/api/nickname', 'PUT', { name: this.input.value });
      this.cancel();
      await this.page.reload(); // the new name stands below the earlier words too
    } catch (error) {
      tellTrouble(this.message, error);
    }
  }
}
