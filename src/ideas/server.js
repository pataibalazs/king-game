// Asking our server, and what the page says when something did not work.
const SIGN_IN_PATH = '/api/auth/google?from=ideas';
const NO_ANSWER = 'This did not get through. Please try again.';

class ServerError extends Error {
  constructor(status, message, trouble = null) {
    super(message);
    this.status = status;
    this.trouble = trouble;
  }
}

async function askServer(path, method = 'GET', values = null) {
  const options = { method, credentials: 'same-origin' };
  if (values) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(values);
  }
  let response;
  let body;
  try {
    response = await fetch(path, options);
    body = await response.json();
  } catch {
    throw new ServerError(0, NO_ANSWER);
  }
  if (!response.ok) throw new ServerError(response.status, body.error ?? NO_ANSWER, body.trouble);
  return body;
}

// ---- small helpers for the page. Texts of players only ever become text nodes.
function makeElement(tag, className = '', text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeQuietButton(text, act) {
  const button = makeElement('button', 'quiet', text);
  button.type = 'button';
  button.addEventListener('click', act);
  return button;
}

// Escape does the same as the Cancel button. While letters are being put together it belongs to the keyboard.
function closeWithEscape(form, cancel) {
  form.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !event.isComposing) cancel();
  });
}

// Shows what went wrong, with the way to sign in when that is what is missing.
function tellTrouble(place, error) {
  place.textContent = '';
  if (!(error instanceof ServerError)) {
    console.error(error);
    place.textContent = NO_ANSWER;
    return;
  }
  if (error.status !== 401) {
    place.textContent = error.message;
    return;
  }
  const link = makeElement('a', '', 'Sign in with Google');
  link.href = SIGN_IN_PATH;
  place.append(link, ' first');
}
