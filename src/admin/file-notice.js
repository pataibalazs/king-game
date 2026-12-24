// Opened as a file, a page may not load modules, so this one is a plain script that says what is wrong.
if (location.protocol === 'file:') {
  const gate = document.getElementById('gate');
  gate.textContent = 'Ez az oldal csak webcímről működik, fájlként megnyitva nem.';
}
