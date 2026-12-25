// What the windows about the account, the gate and the ranking have in common: asking the server, and their small parts.
async function askServer(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', ...options });
  const body = await response.json();
  return { status: response.status, body };
}

const KEEPALIVE_LIMIT = 60 * 1024; // bytes; browsers refuse to send more while a page is closing
function sendToServer(path, method, values, keepalive = false) {
  const body = JSON.stringify(values);
  const headers = { 'Content-Type': 'application/json' };
  const isSmall = body.length < KEEPALIVE_LIMIT;
  return askServer(path, { method, headers, body, keepalive: keepalive && isSmall });
}

function makeElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function makeAnswer(text, kind = 'accept') {
  const button = makeElement('button', `answer ${kind}`);
  const face = makeElement('span', 'face', text);
  button.type = 'button';
  button.append(face);
  return button;
}

function makePrivacyLink() {
  const link = makeElement('a', 'account-link', 'What is stored about you');
  link.href = '/privacy';
  return link;
}

function makeLinkButton(text) {
  const button = makeElement('button', 'account-link', text);
  button.type = 'button';
  return button;
}
