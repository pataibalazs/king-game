// Small helpers for building the page. Text is always set as text, never as HTML.
export function element(tag, { className = '', text = '', title = '', data = {}, onClick = null, ...attributes } = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  if (title) node.title = title;
  Object.assign(node.dataset, data);
  Object.entries(attributes).forEach(([name, value]) => {
    if (value === false || value === null || value === undefined) return;
    node.setAttribute(name, value === true ? '' : value);
  });
  if (onClick) node.addEventListener('click', onClick);
  node.append(...children.filter(Boolean));
  return node;
}

// Drawn with lines on a grid of 24.
const ICON_LINES = {
  open: 'M7 11V8a5 5 0 0 1 9.6-2M5 11h14v9H5z',
  locked: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5zM12 14.5v2',
  dice: `M4 4h16v16H4z${[8, 12, 16].map((place) => `M${place} ${place}m-.6 0a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0-1.2 0`).join('')}`,
  clear: 'M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7M10.5 11v5M13.5 11v5',
  plus: 'M12 5v14M5 12h14',
  left: 'M14.5 5l-7 7 7 7',
  right: 'M9.5 5l7 7-7 7',
  undo: 'M9 5L4 10l5 5M4 10h10a5.5 5.5 0 0 1 0 11h-3',
};

export function icon(name) {
  const space = 'http://www.w3.org/2000/svg';
  const picture = document.createElementNS(space, 'svg');
  const line = document.createElementNS(space, 'path');
  picture.setAttribute('viewBox', '0 0 24 24');
  picture.setAttribute('class', 'icon');
  picture.setAttribute('aria-hidden', 'true');
  line.setAttribute('d', ICON_LINES[name]);
  picture.append(line);
  return picture;
}

export function iconButton(name, title, onClick, attributes = {}) {
  return element('button', { type: 'button', className: 'icon-button', title, 'aria-label': title, onClick, ...attributes }, [icon(name)]);
}
