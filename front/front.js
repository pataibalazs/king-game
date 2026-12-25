// Every "You say" gets its two answers, and the end of the sentence follows the chosen one.
{
  const ANSWERS = ['yes', 'no'];

  function choose(entry, chosen) {
    ANSWERS.forEach((answer) => {
      const isChosen = answer === chosen;
      const button = entry.querySelector(`[data-answer="${answer}"]`);
      entry.classList.toggle(`has-${answer}`, isChosen);
      button.setAttribute('aria-pressed', String(isChosen));
    });
  }

  function addAnswers(entry) {
    const place = entry.querySelector('.pick');
    ANSWERS.forEach((answer) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.answer = answer;
      button.textContent = answer;
      button.addEventListener('click', () => choose(entry, answer));
      place.append(button);
    });
    choose(entry, place.dataset.start);
  }

  const entries = document.querySelectorAll('#cases li');
  entries.forEach(addAnswers);
}

// Whoever has played in this browser reads on the buttons where the kingdom goes on.
{
  const KINGDOM_KEY = 'king-game-kingdom'; // both the same as in src/save.js
  const KINGDOM_VERSION = 2;

  function savedDay() {
    try {
      const text = localStorage.getItem(KINGDOM_KEY);
      const kingdom = JSON.parse(text);
      const isReadable = kingdom?.version === KINGDOM_VERSION && Number.isInteger(kingdom.day);
      const isPlayed = isReadable && (kingdom.day > 1 || kingdom.decisions > 0); // the window before the game leaves an empty one
      return isPlayed ? kingdom.day : null;
    } catch {
      return null; // no storage, or something in it that nobody can read
    }
  }

  const day = savedDay();
  const hasKingdom = day !== null;
  if (hasKingdom) {
    const buttons = document.querySelectorAll('.sit .face, .last .face');
    buttons.forEach((button) => { button.textContent = `Back to day ${day}`; });
  }
}
