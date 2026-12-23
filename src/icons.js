// Crisp interface icons on a 48x48 grid: 'fill' is a shape, 'detail' is a thin inner line.
const ICON_INK = '#2b1530';
const ICON_SHAPES = {
  bread: [
    ['fill', 'M5 30C5 18 13 11 24 11s19 7 19 19c0 5-3 8-7 8H12c-4 0-7-3-7-8Z', '#e79a3a'],
    ['detail', 'M15 17l4 9M24 15l4 9M33 17l3 8', '#ffe2a6', 3],
  ],
  wood: [
    ['fill', 'M13 14h24c4 0 7 4 7 10s-3 10-7 10H13Z', '#a85f34'],
    ['detail', 'M26 20h11M29 28h10', '#6d3522', 2.4],
    ['fill', 'M13 14c5 0 9 4 9 10s-4 10-9 10-9-4-9-10 4-10 9-10Z', '#f3cf92'],
    ['detail', 'M13 19c3 0 4.5 2 4.5 5s-1.5 5-4.5 5-4.5-2-4.5-5 1.5-5 4.5-5Z', '#b9783f', 2],
  ],
  gold: [
    ['fill', 'M24 5a19 19 0 1 1 0 38 19 19 0 0 1 0-38Z', '#ffc83a'],
    ['detail', 'M24 10a14 14 0 1 1 0 28 14 14 0 0 1 0-28Z', '#d98a17', 2.2],
    ['fill', 'M16 30l-1-11 5 4 4-7 4 7 5-4-1 11Z', '#e08f1a'],
  ],
  people: [
    ['fill', 'M9 22h30v21H9Z', '#f5e1b9'],
    ['fill', 'M3 24L24 5l21 19-4 4H7Z', '#d44a42'],
    ['fill', 'M20 30h9v13h-9Z', '#935834'],
  ],
};

function strokedPath(path, color, width) {
  return `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function filledPath(path, color, edgeWidth) {
  return `<path d="${path}" fill="${color}" stroke="${ICON_INK}" stroke-width="${edgeWidth}" stroke-linejoin="round"/>`;
}

function iconSvg(name) {
  const shapes = ICON_SHAPES[name];
  const solids = shapes.filter(([kind]) => kind === 'fill');
  const outline = solids.map(([, path]) => filledPath(path, ICON_INK, 5)).join('');
  const front = shapes.map(([kind, path, color, width]) => {
    if (kind === 'fill') return filledPath(path, color, 1.6);
    return strokedPath(path, color, width);
  });
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${outline}${front.join('')}</svg>`;
}

const GEAR_OUTLINE = 'M20.3 9.0L20.7 3.3L27.3 3.3L27.7 9.0L32.0 10.7L36.3 7.0L41.0 11.7L37.3 16.0L39.0 20.3L44.7 20.7L44.7 27.3L39.0 27.7L37.3 32.0L41.0 36.3L36.3 41.0L32.0 37.3L27.7 39.0L27.3 44.7L20.7 44.7L20.3 39.0L16.0 37.3L11.7 41.0L7.0 36.3L10.7 32.0L9.0 27.7L3.3 27.3L3.3 20.7L9.0 20.3L10.7 16.0L7.0 11.7L11.7 7.0L16.0 10.7ZM17.5 24a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0Z';
function gearSvg() {
  const line = strokedPath(GEAR_OUTLINE, 'currentColor', 3.4);
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${line}</svg>`;
}
