// Everybody comes to the point: one bubble that shows who somebody is and what has happened, and then the question with the two
// buttons. What stands in several parts below becomes one bubble when it is short enough, see joined(). The lines are in words/talk-*.js:
//
// ben-the-carpenter#0 > (hop) Excuse the sawdust. | I have sneezed since Tuesday.
//     the first visit of Ben. "|" begins the next part, and "(hop)" is what he does while he says it, see TALK_ACTS
// ben-the-carpenter#0~no > (cross) You said no. I went home and built a chair to sit on while I am sad.
//     instead of it, when he asks again for what the king has refused. "ben-the-carpenter~no" is for all his visits
// special:regular:odo-coin^yes > The coin you gave me has a friend now.
//     instead of it, when the king said yes (or ^no) to him the last time, for the people of regulars.js and rival.js
// special:regular:twins-shoes > We are cold. | @ My pocket is empty.
//     "@" is a bubble of the partner, when two of them stand before the king. Both then speak to the king
// town:debts > My neighbour says the crown is in debt.
//     what the everyday villagers talk about, see TOWN_TALK. A name with several rows takes them in turn
//
// The names are those of weights.js, and the question itself stays where it was.
const TALK_TEXTS = []; // the files in court/words/ add theirs
const TALK_ACTS = ['hop', 'nod', 'shake', 'cross', 'glare'];
const TALK_TELLERS = { regular: 'regulars', rival: 'rival', rumour: 'rumours' }; // the parts of the kingdom that remember the last answer
const ONE_BUBBLE = 100; // so many signs are still read at a glance
const REFUSED_KEPT = 80; // so many refused visits are remembered
const TOWN_TALK = { every: 3, hungry: 8, sad: 32, merry: 56, merryFrom: 4 }; // one villager of so many; loaves; happiness; happiness; a day

function readTalk(texts) {
  const rows = new Map();
  texts.flatMap((text) => text.split('\n')).forEach((line) => {
    if (!line.trim() || line.startsWith('//')) return;
    const at = line.indexOf(' > ');
    if (at < 0) throw new Error(`Nothing is said here: "${line}"`);
    const id = line.slice(0, at).trim();
    const pages = line.slice(at + 3).split('|').map((page) => {
      const [, partner, act, words] = /^\s*(@)?\s*(?:\((\w+)\))?\s*(.*?)\s*$/.exec(page);
      if (act && !TALK_ACTS.includes(act)) throw new Error(`Nobody can do this: "${act}" in "${id}"`);
      return { words, ...(partner && { side: 'right' }), ...(act && { selfAct: act }) };
    });
    rows.set(id, [...(rows.get(id) ?? []), pages]);
  });
  return rows;
}

// Two parts of the same speaker become one bubble when they are short. "{told}" is filled in later, so nobody knows how long that is.
const fitsInto = (first, next) => !first.side && !next.side && !`${first.words}${next.words}`.includes('{') && first.words.length + 1 + next.words.length <= ONE_BUBBLE;
function joined(pages) {
  return pages.reduce((bubbles, page) => {
    const last = bubbles.at(-1);
    return last && fitsInto(last, page) ? [...bubbles.slice(0, -1), { ...page, ...last, words: `${last.words} ${page.words}` }] : [...bubbles, page];
  }, []);
}

class Talk {
  constructor() {
    this.example = { refused: [''] };
    this.refused = []; // the names of the visits that the king has refused, the last one at the end
    this.isOff = false; // in tests, where everybody comes to the point
  }

  get rows() {
    this.known ??= readTalk(TALK_TEXTS);
    return this.known;
  }

  // All bubbles of somebody with the question as the last one, or null when he only has the question.
  turnsOf(request) {
    if (this.isOff) return null;
    let pages = joined(this.pagesBefore(request) ?? []);
    const heard = kingdom.part('rumours')?.wordsFor(request); // what the town says about him
    const byname = heard ? null : kingdom.part('byname')?.greetingOf(request); // or what it calls him, when there is room for it
    if (heard) pages = joined([{ words: heard }, ...pages]);
    else if (byname && (!pages.length || fitsInto({ words: byname }, pages[0]))) pages = joined([{ words: byname }, ...pages]);
    if (pages.length === 0) return null;
    return [...pages, { words: request.words, ...(request.judge && { as: request.judge }) }].map((page) => ({ side: 'left', ...(request.partner && { to: 'king' }), ...page }));
  }

  pagesBefore(request) {
    const { id, rowId = id } = request;
    if (this.refused.includes(rowId)) {
      const again = [`${rowId}~no`, `${id}~no`].find((name) => this.rows.has(name));
      if (again) return this.inTurn(again);
    }
    const since = `${rowId}^${this.lastAnswerTo(request)}`;
    if (this.rows.has(since)) return this.inTurn(since);
    const news = isVillager(request) && this.newsOfTown();
    return this.inTurn(news || rowId);
  }

  // 'yes' or 'no', or null for somebody who has never asked before.
  lastAnswerTo(request) {
    const [, kind] = /^special:(regular|rival|rumour):/.exec(request.id) ?? [];
    const said = kind ? kingdom.part(TALK_TELLERS[kind]).lastAnswerTo(request) : null;
    return said === null ? null : said ? 'yes' : 'no';
  }

  // The same words again when the page is loaded again, so chance has no part in it.
  inTurn(name) {
    const choices = this.rows.get(name);
    return choices?.[kingdom.game.day % choices.length] ?? null;
  }

  // What everybody talks about, but not everybody at once.
  newsOfTown() {
    const { day, decisions } = kingdom.game;
    if ((day + decisions) % TOWN_TALK.every !== 0) return null;
    const { gold, bread } = stockBar.amounts();
    const { mood } = court;
    const statue = kingdom.part('statue')?.talkOfTown;
    const [news] = [
      ['debts', gold < 0], ['leaving', court.isPacking], ['hushed', Boolean(kingdom.part('villains')?.isTownHushed)], ['hungry', bread < TOWN_TALK.hungry], ['sad', mood < TOWN_TALK.sad], ['full', court.envy > 0], ['merry', mood >= TOWN_TALK.merry && day >= TOWN_TALK.merryFrom],
      [statue, statue],
    ].find(([, isTrue]) => isTrue) ?? [];
    return news && this.rows.has(`town:${news}`) ? `town:${news}` : null;
  }

  answered({ id, rowId = id }, accepted) {
    const others = this.refused.filter((name) => name !== rowId);
    this.refused = (accepted ? others : [...others, rowId]).slice(-REFUSED_KEPT);
  }

  pack() {
    return { refused: this.refused };
  }

  unpack({ refused }) {
    this.refused = refused;
  }
}

const talk = kingdom.add('talk', new Talk());
