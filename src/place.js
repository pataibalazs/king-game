// What a room outside the throne room needs.
// A place has a page part (root) for its buttons, and draws on the same canvas as the hall, in the same squares.
const PLACE_HEIGHT = VIEW.height + CEILING_HEIGHT;

// Something small with an outline of its own.
function outlinedThing(width, height, draw) {
  const layer = new PixelLayer(width, height);
  layer.outlined(draw);
  return layer;
}

const countOf = (count, thing) => `${count} ${thing}${count === 1 ? '' : 's'}`;

class Place {
  constructor(name, { game, stockBar, goods, painter }) {
    this.name = name;
    this.game = game;
    this.stockBar = stockBar;
    this.goods = goods;
    this.painter = painter;
    this.time = 0;
    this.root = document.createElement('section');
    this.root.className = `place place-${name}`;
    this.root.setAttribute('aria-label', PLACES[name].title);
  }

  enter() {}
  leave() {}
  tap() {}
  press() {}
  point() {}

  add(tag, className, text = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    this.root.append(element);
    return element;
  }

  update(delta) {
    this.time += delta;
  }
}
