// Pixel drawings for the interface: they use the same square size as the room.
// I = outline, F = frame colour, D = dark cloth, E = emblem. The colours come from style.css.
const PIXEL_DRAWINGS = {
  tail: ['IFFFFFI', 'IFFFFI.', 'IFFFI..', 'IFFI...', 'IFI....', 'II.....'],
  ribbonEnd: ['IIIIIII', 'IDDDDDI', '.IDDDDI', '..IDDDI', '.IDDDDI', 'IDDDDDI', 'IIIIIII'],
  crown: ['E..E..E', 'EE.E.EE', 'EEEEEEE', 'EEEEEEE', '.EEEEE.'],
  faith: ['..E..', 'EEEEE', '..E..', '..E..', '..E..'],
  arrowLeft: ['...E', '..EE', '.EEE', '..EE', '...E'],
  arrowRight: ['E...', 'EE..', 'EEE.', 'EE..', 'E...'],
  hourglass: ['EEEEEEE', '.E...E.', '.EE.EE.', '..EEE..', '...E...', '..E.E..', '.E.E.E.', '.EEEEE.', 'EEEEEEE'],
  cross: ['E...E', '.E.E.', '..E..', '.E.E.', 'E...E'],
  note: ['..EEEE', '..E..E', '..E..E', 'EEE.EE', 'EE..EE'],
};

function pixelSvg(name) {
  const rows = PIXEL_DRAWINGS[name];
  const squares = [];
  rows.forEach((row, y) => {
    [...row].forEach((letter, x) => {
      if (letter === '.') return;
      squares.push(`<rect class="pixel-${letter}" x="${x}" y="${y}" width="1.02" height="1.02"/>`);
    });
  });
  const size = `width="${rows[0].length}" height="${rows.length}"`;
  return `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" ${size} aria-hidden="true">${squares.join('')}</svg>`;
}

function fillPixelDrawings(root) {
  root.querySelectorAll('[data-pixels]').forEach((place) => {
    place.innerHTML = pixelSvg(place.dataset.pixels);
  });
}
