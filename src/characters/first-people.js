// Shows the first people of the kingdom like page.js shows the guests: a picture of each, everything that they say, and what a yes
// and a no change, at once and some days later. All of it is read from the texts of the game. Nothing can be changed here.
{
  const NEWEST_STORIES = [ // the names of their visits begin like this, see founders/words-5.js
    { title: 'The merry-go-round', begins: 'round-' }, { title: 'The salt cart', begins: 'cart-' }, { title: 'The smile and the maybe', begins: 'seller-' },
    { title: 'Who has the most potatoes', begins: ['seed-', 'crown-'] }, { title: 'Two letters', begins: 'letters-' },
  ];
  const FIRST_PEOPLE_TITLE = 'All their words';
  const PICTURES = { mood: 'happiness' }; // all others are called like their picture

  function element(kind, className, ...parts) {
    const made = document.createElement(kind);
    if (className) made.className = className;
    made.append(...parts);
    return made;
  }

  function changeChips(change = {}) {
    return Object.entries(change).filter(([, amount]) => amount).map(([key, amount]) => {
      const chip = element('span', 'chip');
      const name = PICTURES[key] ?? key;
      chip.innerHTML = iconPicture(name);
      chip.append(`${amount > 0 ? '+' : '−'}${Math.abs(amount)}`, element('span', 'only-for-readers', ` ${name}`));
      return chip;
    });
  }

  const effectOf = (...parts) => element('p', 'effect', ...(parts.length > 0 ? parts : ['nothing changes']));
  const saying = (label, text) => element('p', '', element('b', '', label), ` ${text}`);

  function afterDays({ days, chance }) {
    const when = days === 0 ? 'The same day' : days === 1 ? 'The next day' : `After ${days} days`;
    return chance === 100 ? `${when}:` : `${when} (${chance}%):`;
  }

  // What he says to the answer, what it moves, and what the evening news tell of it later.
  function answerLines(row, answer, label) {
    const atOnce = row.atOnce[answer];
    const later = [...(atOnce ? [{ ...atOnce, days: 0, chance: 100 }] : []), ...row.later[answer]];
    return [
      saying(`${label}:`, answer === 'yes' ? row.thanks : row.sorry), effectOf(...changeChips(row[answer])),
      ...later.flatMap((outcome) => [saying(afterDays(outcome), outcome.news), effectOf(...changeChips(outcome.change))]),
    ];
  }

  const visitsOfFirstPeople = () => {
    const weights = readWeights(COURT_TEXTS);
    return [...founders.rows.values()].map((visit) => {
      const id = specialId('founder', visit.name);
      const [bubbles = []] = talk.rows.get(id) ?? [];
      return { ...visit, ...weights.get(id), before: bubbles.map(({ words }) => words) };
    });
  };

  function visitItem(visit, isWithName) {
    const { who, answers, before, words } = visit;
    const asked = element('p', 'asked', [...before, words].join(' '));
    const name = isWithName ? [element('p', '', `${founders.personOf(who).name}:`)] : [];
    return element('li', '', ...name, asked, ...answerLines(visit, 'yes', answers?.yes ?? 'Yes'), ...answerLines(visit, 'no', answers?.no ?? 'No'));
  }

  // "card" is only a name: every card needs a canvas of its own, also when two of them show the same one.
  function portraitOf(who, card) {
    const canvas = faceCanvas({ id: `first-${card}`, look: founders.personOf(who).look }, true);
    canvas.setAttribute('aria-hidden', 'true');
    return element('div', 'picture', canvas);
  }

  function foldedAway(title, visits, isWithName) {
    return element('details', '', element('summary', '', title), element('ol', '', ...visits.map((visit) => visitItem(visit, isWithName))));
  }

  function storyCard({ title, begins }, visits) {
    const mine = visits.filter(({ name }) => [begins].flat().some((start) => name.startsWith(start)));
    const [first] = mine;
    return element('li', 'character', portraitOf(first.who, title), element('h3', '', title), element('p', '', [...first.before, first.words].join(' ')), foldedAway('The whole story', mine, true));
  }

  function personCard(who, visits) {
    const mine = visits.filter((visit) => visit.who === who);
    const [first] = mine;
    return element('li', 'character', portraitOf(who, who), element('h3', '', founders.personOf(who).name), element('p', '', [...first.before, first.words].join(' ')), foldedAway(`${FIRST_PEOPLE_TITLE} (${mine.length})`, mine, false));
  }

  const sectionOf = (title, cards) => element('section', '', element('h2', '', title), element('ul', '', ...cards));

  function showFirstPeople() {
    const visits = visitsOfFirstPeople();
    const people = [...new Set(visits.map(({ who }) => who))];
    document.getElementById('characters').append(
      sectionOf('The newest stories', NEWEST_STORIES.map((story) => storyCard(story, visits))),
      sectionOf('The first people', people.map((who) => personCard(who, visits))),
    );
  }

  showFirstPeople();
}
