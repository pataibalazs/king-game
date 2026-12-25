// What a yes and a no really cost. Every request of the game has a row in one of the texts in court/words/, and here the
// rows are read and laid over the requests. Nobody comes only to give something: a yes has its price, and somebody feels a no.
//
// # id | sort | yes | no             ids: "ben-the-carpenter#0" is his first visit, "saga-cat" a chapter, "villager:Sheep Barber"
//                                    an everyday villager, "special:quarrel:cheese" a special visitor
// ! words | thanks | sorry           other words, where the old ones do not say what is at stake (optional, empty = as before)
// ~ words                            what he asks when he comes back after a no (optional, only for whoever does)
// ? yes | no                         what the visitor promises, when that is not the truth (optional)
// > yes 3 60% | g8 m2 | news         what comes of it: after which answer, how many days later, how likely, the change and the line
//                                    that tells it. Rows after the same answer share the hundred percent, only one of them happens
//
// = id                               goes on with a row that stands somewhere before, for words that are written apart from it
//
// "> no 0 | b3 | line" is what happens at once, while he is still in the hall. The change comes on top of the one in the first row, and
// the line stands on the ribbon. An empty line leaves the one that the request has already,
// and a "=" instead of the change leaves the change.
//
// sorts: ask    costs something now and is worth it       both   each answer helps somebody and hurts somebody else
//        risk   can go well or badly                      tempt  brings a lot at once, and harm later
//        trap   a bad idea, the words tell it             gift   only good, but a no hurts the giver a little
// changes: g8 = 8 gold, b bread, w wood, p people, m mood, and "=" is what stands in the request itself, so "= m2" only adds a
// good mood to it. They are written for a hamlet and grow with the kingdom, see COURT_RANKS in rank.js. The guests of EXACT_TEXTS name
// their prices, so theirs stay as they are. The mood does not grow either:
// m3 are three steps on the scale of the happiness, see withoutPoints() in stock.js. A row without a mood leaves it to the role of the guest, see
// realm-rules.js.
const COURT_TEXTS = []; // the files in court/words/ add theirs
const EXACT_TEXTS = [];
const COURT_SORTS = ['ask', 'both', 'risk', 'tempt', 'trap', 'gift'];
const COURT_GOODS = { g: 'gold', b: 'bread', w: 'wood', p: 'people', m: 'mood' };

function readChange(text) {
  const parts = text.trim() === '-' ? [] : text.trim().split(/\s+/).filter(Boolean);
  return Object.fromEntries(parts.map((part) => {
    if (part === '=') return ['isOnTop', true];
    const [, letter, amount] = /^([gbwpm])(-?\d+)$/.exec(part) ?? [];
    if (!letter) throw new Error(`No change: "${part}"`);
    return [COURT_GOODS[letter], Number(amount)];
  }));
}

// Returns a map: id -> { id, sort, yes, no, words, thanks, sorry, comesBack, promise: { yes, no }, later: { yes: [], no: [] }, atOnce: { yes, no } }
function readWeights(texts, isExact = false) {
  const rows = new Map();
  let row = null;
  texts.flatMap((text) => text.split('\n')).forEach((line) => {
    const sign = line.trim()[0];
    if (!sign || !'#!~?>='.includes(sign)) return;
    const cells = line.trim().slice(1).split('|').map((cell) => cell.trim());
    if (sign === '#') {
      const [id, sort, yes, no] = cells;
      row = { id, sort, yes: readChange(yes), no: readChange(no), promise: null, later: { yes: [], no: [] }, atOnce: {}, ...(isExact && { isExact }) };
      rows.set(id, row);
    } else if (sign === '=') {
      row = rows.get(cells[0]);
      if (!row) throw new Error(`No row to go on with: "${cells[0]}"`);
    } else if (sign === '!') {
      const [words, thanks, sorry] = cells;
      Object.assign(row, words && { words }, thanks && { thanks }, sorry && { sorry });
    } else if (sign === '~') row.comesBack = cells.join('|');
    else if (sign === '?') row.promise = { yes: readChange(cells[0]), no: readChange(cells[1]) };
    else {
      const [, answer, days, chance] = /^(yes|no)\s+(\d+)(?:\s+(\d+)%)?$/.exec(cells[0]) ?? [];
      if (!answer) throw new Error(`Not a row of what comes later: "${line}"`);
      const outcome = { change: readChange(cells[1]), news: cells[2] };
      if (Number(days) === 0) row.atOnce[answer] = cells[1] === '=' ? { ...outcome, change: row.atOnce[answer]?.change ?? {} } : outcome;
      else row.later[answer].push({ days: Number(days), chance: Number(chance ?? 100), ...outcome });
    }
  });
  return rows;
}
