// The story so far: whoever has forgotten who the visitor is taps the name of the story over his words, and reads what has
// happened, one line for every answer. In the king's book the same list unrolls under a story.
{
  const make = (tag, style, text = '') => {
    const element = document.createElement(tag);
    element.className = style;
    element.textContent = text;
    return element;
  };

  // What the king has heard of a long story, the oldest first: { request, answer }.
  function heardOf(first) {
    if (['rival', 'child'].includes(first)) return kingdom.part(first).heard;
    const { storybook } = kingdom;
    const { firstOf } = kingdom.game.outcome.tales;
    return [...storybook.toldAt].filter(([{ id }]) => firstOf.get(id) === first).sort(([, one], [, other]) => one - other)
      .map(([request]) => ({ request, answer: chronicle.chapters[request.id] === 'no' ? 'no' : 'yes' }));
  }

  function rowOf({ request, answer }) {
    const row = make('li', `so-far-row is-${answer}`);
    const picture = make('div', 'album-mini');
    const image = make('img', '');
    image.alt = '';
    const face = faceCanvas({ id: `so-far-${request.id}`, look: request.look }, true);
    image.src = face.toDataURL();
    image.style.setProperty('--wide', face.width);
    picture.append(image);
    const news = request.news?.[answer];
    const said = answer === 'yes' ? request.thanks : request.sorry;
    const text = make('div', '');
    text.append(make('b', '', request.name), make('span', 'so-far-answer', request.answers?.[answer] ?? (answer === 'yes' ? 'Yes' : 'No')), make('p', '', courtScales.sized(news ?? `"${said}"`, request)));
    row.append(picture, text);
    return row;
  }

  class StorySoFar {
    start() {
      this.window = new KingdomWindow({ id: 'so-far', title: '', close: 'Go on', className: 'so-far' });
      this.window.onOpen = () => this.window.body.replaceChildren(this.listOf(this.first));
      kingdom.game.bubble.tale.addEventListener('click', () => this.open());
    }

    // tale: what stands over the words, see tales.js, or null
    show(tale) {
      this.first = tale?.first;
      this.title = tale?.title;
      kingdom.game.bubble.tale.disabled = !tale || heardOf(tale.first).length === 0;
    }

    open() {
      this.window.title.textContent = this.title;
      this.window.open();
      this.window.body.scrollTop = this.window.body.scrollHeight; // the last thing that happened
    }

    listOf(first) {
      const list = make('ol', 'so-far-list');
      list.append(...heardOf(first).map(rowOf));
      return list;
    }
  }

  kingdom.add('so-far', new StorySoFar());
}
