// One idea with its vote button and the answers below it.
const ARROW_ROWS = ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX'];
const SURE_SECONDS = 4; // how long "Sure?" waits for the second click
const DAY_MILLISECONDS = 24 * 60 * 60 * 1000;

function makeArrow() {
  const svgSpace = 'http://www.w3.org/2000/svg';
  const picture = document.createElementNS(svgSpace, 'svg');
  picture.setAttribute('viewBox', '0 0 7 4');
  picture.setAttribute('aria-hidden', 'true');
  ARROW_ROWS.forEach((row, y) => {
    const square = document.createElementNS(svgSpace, 'rect');
    square.setAttribute('x', row.indexOf('X'));
    square.setAttribute('y', y);
    square.setAttribute('width', row.replaceAll('.', '').length);
    square.setAttribute('height', 1);
    picture.append(square);
  });
  return picture;
}

function dayText(date) {
  const today = new Date();
  const yesterday = new Date(today - DAY_MILLISECONDS);
  const day = date.toDateString();
  if (day === today.toDateString()) return 'today';
  if (day === yesterday.toDateString()) return 'yesterday';
  const isThisYear = date.getFullYear() === today.getFullYear();
  const format = isThisYear ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' };
  return date.toLocaleDateString('en-GB', format);
}

function makeTime(writtenAt) {
  const date = new Date(writtenAt);
  const time = makeElement('time', '', dayText(date));
  time.dateTime = writtenAt;
  return time;
}

// Deleting needs two clicks on the same button.
function makeDeleteButton(remove) {
  let isSure = false;
  const button = makeQuietButton('Delete', () => {
    if (isSure) {
      remove();
      return;
    }
    isSure = true;
    button.textContent = 'Sure?';
    setTimeout(() => {
      isSure = false;
      button.textContent = 'Delete';
    }, SURE_SECONDS * 1000);
  });
  return button;
}

// ---- what ideas and answers have in common: words, facts, changing and deleting
class Entry {
  constructor(entry, page, path) {
    this.entry = entry;
    this.page = page;
    this.path = path;
    this.element = makeElement('li');
    this.message = makeElement('p', 'message');
    this.message.setAttribute('role', 'status');
  }

  // Runs something that asks the server; when it fails this entry says why.
  async attempt(act) {
    this.message.textContent = '';
    try {
      await act();
    } catch (error) {
      tellTrouble(this.message, error);
    }
  }

  makeOwnButtons() {
    const { isMine, isHidden } = this.entry;
    const isAdmin = this.page.reader?.isAdmin ?? false;
    const buttons = [];
    this.editButton = makeQuietButton('Edit', () => this.beginEditing());
    if (isMine && !isHidden) buttons.push(this.editButton);
    if (isAdmin) buttons.push(makeQuietButton(isHidden ? 'Show' : 'Hide', () => this.mark({ isHidden: !isHidden })));
    if (isMine || isAdmin) buttons.push(makeDeleteButton(() => this.remove()));
    return buttons;
  }

  makeWordsForm() {
    const { id, words } = this.entry;
    return new WordsForm({
      label: 'Your words', words, buttonText: 'Save', page: this.page, cancel: () => this.endEditing(),
      send: async (values) => {
        const saved = await askServer(this.path, 'PUT', { id, words: values.words });
        Object.assign(this.entry, { words: saved.words, isEdited: true });
        this.endEditing();
      },
    });
  }

  // The keyboard goes on at the button that opened the form.
  endEditing() {
    this.draw();
    this.editButton.focus();
  }

  mark(marks) {
    return this.attempt(async () => {
      await askServer(this.path, 'PATCH', { id: this.entry.id, ...marks });
      Object.assign(this.entry, marks);
      this.draw();
    });
  }

  remove() {
    return this.attempt(async () => {
      await askServer(this.path, 'DELETE', { id: this.entry.id });
      this.element.remove();
      this.removed?.();
    });
  }
}

class AnswerEntry extends Entry {
  constructor(answer, page, removed) {
    super(answer, page, '/api/answers');
    this.removed = removed;
    this.draw();
  }

  draw() {
    const { name, words, writtenAt, isEdited, isHidden } = this.entry;
    const text = makeElement('p', 'words');
    const facts = makeElement('div', 'facts');
    text.append(makeElement('b', '', name), ` ${words}  `, makeTime(writtenAt));
    if (isEdited) text.append(makeElement('span', 'edited', ', edited'));
    facts.append(...this.makeOwnButtons());
    this.element.classList.toggle('is-hidden', isHidden);
    this.element.replaceChildren(text, facts, this.message);
  }

  beginEditing() {
    const form = this.makeWordsForm();
    this.element.replaceChildren(form.element);
    form.field.focus();
  }
}

class IdeaEntry extends Entry {
  constructor(idea, page) {
    super(idea, page, '/api/ideas');
    this.element.className = 'idea';
    this.voteButton = this.makeVoteButton();
    this.body = makeElement('div', 'idea-body');
    this.top = makeElement('div');
    this.answers = makeElement('ol', 'answers');
    this.earlier = makeQuietButton('', () => this.showEarlier());
    this.answerPlace = makeElement('div');
    this.body.append(this.top, this.message, this.earlier, this.answers, this.answerPlace);
    this.element.append(this.voteButton, this.body);
    this.answerCount = idea.answerCount;
    idea.answers.forEach((answer) => this.answers.append(this.makeAnswer(answer)));
    this.draw();
    this.drawEarlier();
  }

  // ---- the idea itself
  draw() {
    const { name, writtenAt, isEdited, isDone, isHidden } = this.entry;
    const facts = makeElement('div', 'facts');
    const author = makeElement('span', '', `${name}, `);
    author.append(makeTime(writtenAt));
    if (isEdited) author.append(', edited');
    facts.append(author);
    this.answerButton = makeQuietButton('Answer', () => this.beginAnswer());
    if (this.page.canWrite && !isHidden) facts.append(this.answerButton);
    if (this.page.reader?.isAdmin) facts.append(makeQuietButton(isDone ? 'Not done' : 'Done', () => this.mark({ isDone: !isDone })));
    facts.append(...this.makeOwnButtons());
    this.element.classList.toggle('is-done', isDone);
    this.element.classList.toggle('is-hidden', isHidden);
    this.top.replaceChildren(this.makeWords(), facts);
    this.drawVotes();
  }

  makeWords() {
    const { words, isDone } = this.entry;
    const text = makeElement('p', 'words');
    if (isDone) text.append(makeElement('b', 'done', 'Done.'), ' ');
    text.append(words);
    return text;
  }

  beginEditing() {
    const form = this.makeWordsForm();
    this.top.replaceChildren(form.element);
    form.field.focus();
  }

  // ---- votes
  makeVoteButton() {
    const button = makeElement('button', 'vote');
    this.voteCount = makeElement('span', 'vote-count');
    button.type = 'button';
    button.disabled = !this.page.canWrite; // nobody can sign in now
    button.append(makeArrow(), this.voteCount);
    button.addEventListener('click', () => this.vote());
    return button;
  }

  drawVotes() {
    const { votes, isVoted } = this.entry;
    const word = votes === 1 ? 'vote' : 'votes';
    this.voteCount.textContent = votes;
    this.voteButton.setAttribute('aria-pressed', isVoted);
    this.voteButton.setAttribute('aria-label', `Vote for this, ${votes} ${word}`);
  }

  vote() {
    return this.attempt(async () => {
      const isVoted = !this.entry.isVoted;
      const { votes } = await askServer('/api/vote', 'PUT', { id: this.entry.id, isVoted });
      Object.assign(this.entry, { votes, isVoted });
      this.drawVotes();
    });
  }

  // ---- answers
  makeAnswer(answer) {
    const entry = new AnswerEntry(answer, this.page, () => {
      this.answerCount -= 1;
    });
    entry.element.dataset.id = answer.id;
    return entry.element;
  }

  drawEarlier() {
    const count = this.answerCount - this.answers.children.length;
    this.earlier.hidden = count <= 0;
    this.earlier.textContent = count === 1 ? '1 earlier answer' : `${count} earlier answers`;
  }

  showEarlier() {
    return this.attempt(async () => {
      const first = this.answers.firstElementChild;
      const before = first ? first.dataset.id : Number.MAX_SAFE_INTEGER; // all that were shown may be deleted
      const { answers } = await askServer(`/api/answers?idea=${this.entry.id}&before=${before}`);
      const elements = answers.map((answer) => this.makeAnswer(answer));
      this.answers.prepend(...elements);
      if (answers.length === 0) this.answerCount = this.answers.children.length;
      this.drawEarlier();
    });
  }

  beginAnswer() {
    if (!this.page.reader) {
      tellTrouble(this.message, new ServerError(401, ''));
      return;
    }
    const close = () => {
      this.answerPlace.replaceChildren();
      this.answerButton.focus();
    };
    const form = new WordsForm({
      label: 'Your answer', buttonText: 'Answer', page: this.page, cancel: close,
      send: async ({ words, name }) => {
        const { answer } = await askServer('/api/answers', 'POST', { idea: this.entry.id, words, name });
        this.page.learnName(answer.name);
        this.answers.append(this.makeAnswer(answer));
        this.answerCount += 1;
        close();
      },
    });
    this.answerPlace.replaceChildren(form.element);
    form.field.focus();
  }
}
