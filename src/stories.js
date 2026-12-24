// Visitors who come back. An answer can start a story: the next chapter waits at the end of the queue, so it is heard
// about a day later. Everybody here is put together from the hats, hair, clothes and things in people.js and items.js.
// Without this file the game still works with the eight requests of requests.js, see createStorybook().
const NEW_PEOPLE = {
  marla: {
    name: 'Marla the Merchant', voice: 'marla', look: { hair: 'black', top: 'gold', skirt: true, hat: 'cap', capColor: 'purple', item: 'sack' },
  },
  basil: {
    name: 'Rufus the Cook', voice: 'basil', look: { hair: 'orange', top: 'white', legs: 'blue', apron: true, hat: 'baker', beard: 'orange', item: 'egg' },
  },
  hazel: {
    name: 'Hazel the Forester', voice: 'hazel', look: { hair: 'orange', top: 'green', legs: 'brown', hat: 'hood', item: 'sapling' },
  },
  stranger: {
    name: 'A Quiet Stranger', voice: 'stranger', look: { hair: 'gold', top: 'black', skirt: true, hat: 'hood', item: 'stick' },
  },
  florian: {
    name: 'Prince Leander', voice: 'stranger', rank: 'noble', look: { hair: 'gold', top: 'red', legs: 'white', hat: 'crownlet', item: 'flower' }, // the stranger's voice is a hint
  },
  quill: {
    name: 'Sir Lambert the Envoy', voice: 'quill', rank: 'noble', look: { hair: 'white', top: 'purple', legs: 'black', hat: 'cap', capColor: 'green', beard: 'white', item: 'scroll' },
  },
  mira: {
    name: 'Mira the Shepherd', voice: 'mira', look: { hair: 'brown', top: 'blue', skirt: true, hat: 'scarf', scarf: 'white', item: 'stick' },
  },
  tilda: {
    name: 'Tilda the Miller', voice: 'tilda', look: { hair: 'white', top: 'white', skirt: true, apron: true, hat: 'scarf', scarf: 'blue', item: 'sack' },
  },
};

// The people of requests.js by the first part of their sound names.
const KNOWN_PEOPLE = Object.fromEntries(REQUESTS.map(({ name, voice, rank, look }) => [voice, { name, voice, rank, look }]));
const personNamed = (who) => NEW_PEOPLE[who] || KNOWN_PEOPLE[who];

// What the first answer to one of the first eight leads to. Their other visits are in quests/stories.js.
const STORY_STARTS = {
  ben: { mark: 'hammer', then: { yes: 'house-street' }, news: { yes: 'Ben laid the first stone of a new home.' } },
  henny: {
    mark: 'cluck', then: { yes: 'hen-egg', no: 'hen-gang' }, fact: { yes: 'pip-lives-here' },
    news: { yes: 'Pip the hen moved into the castle.', no: 'Pip the hen ran away. She looked angry.' },
  },
  lilac: { then: { yes: 'festival-guests' }, news: { yes: 'The whole town danced until midnight.' } },
  ambrose: {
    mark: 'bell', then: { no: 'map-sold' }, // a yes goes on in quests/stories.js
    news: { yes: 'Brother Ambrose set out with an old map.', no: 'Brother Ambrose sold a dusty map at the market.' },
  },
  gus: {},
  poppy: { then: { yes: 'bakery-line' }, news: { yes: 'A bakery opened by the gate. It smells wonderful.' } },
  robin: { mark: 'lute', then: { yes: 'song-tour', no: 'song-short' }, news: { yes: 'Robin sang forty-two verses. The guard cried.' } },
  woody: { then: { yes: 'forest-boots' }, news: { yes: 'The squirrels packed their bags.' } },
};

// "who" is a person above. "then" names the next chapter, "changeIfRefused" moves the stock after a no,
// "mark" is a sound that belongs to the visitor, "isLast" ends the story with a small melody.
const CHAPTERS = {
  // ---- the house that became a street
  'house-street': {
    who: 'ben', mark: 'hammer', words: 'Nine cousins moved in before the paint was dry! May I build them houses of their own?',
    thanks: "Nine it is! I'll need a bigger hammer.", sorry: 'I will tell them to share the bench.',
    change: { wood: -4, people: 9 }, isLast: true, news: { yes: 'Nine cousins moved into a brand new street.' },
  },
  // ---- Pip the hen
  'hen-egg': {
    who: 'basil', mark: 'egg', words: 'That hen pecked my best spoon, then laid a GOLDEN egg! May I build her a warm coop?',
    thanks: 'A coop fit for a queen! And an egg for you.', sorry: 'Then I hope she likes sleeping in the soup pot.', givesItem: true,
    change: { wood: -2, gold: 16 }, then: { yes: 'hen-title', no: 'hen-title' }, news: { yes: 'Pip laid a golden egg in the royal kitchen.' },
  },
  'hen-title': {
    who: 'henny', mark: 'cluck', look: { item: null }, words: 'The whole village talks about Pip! May she have a title? Duchess, perhaps?',
    thanks: 'Duchess Pip! She already walks like one.', sorry: 'She will not take this well, Your Majesty.',
    change: { people: 6, bread: -3 }, isLast: true, news: { yes: 'Pip is a duchess now. Please bow when she passes.' },
  },
  'hen-gang': {
    who: 'henny', mark: 'cluck', look: { item: null }, words: 'Pip leads forty wild hens now, and they ate the market! May I lure them home with bread?',
    thanks: "Here, chick chick! She's bringing the whole gang!", sorry: 'Then lock the pantry, Your Majesty.',
    change: { bread: -6 }, changeIfRefused: { bread: -10 }, fact: { yes: 'pip-lives-here' }, then: { yes: 'hen-egg' },
    news: { yes: 'Forty hens marched home behind Pip.', no: 'Wild hens raided the castle pantry.' },
  },
  // ---- the old map
  'map-door': {
    who: 'ambrose', mark: 'hush', words: 'The map led to a little door in the hill! I need planks for a bridge to reach it. May I?',
    thanks: "I'll knock politely. Twice.", sorry: 'Then the door keeps its secret.',
    change: { wood: -4 }, then: { yes: 'map-treasure' }, news: { yes: 'Somebody inside the hill answered the knock.' },
  },
  'map-treasure': {
    who: 'ambrose', mark: 'chest', look: { item: 'sack' }, words: 'Behind the door lay the savings of a forgotten king! Shall we share them with the village?',
    thanks: 'He would have liked you, I think.', sorry: 'All of it for the crown, then. How... royal.',
    change: { gold: 18, people: 8 }, changeIfRefused: { gold: 30, people: -4 }, isLast: true,
    news: { yes: 'Every family found a gold coin on the doorstep.', no: 'The king kept the treasure. People whisper.' },
  },
  'map-sold': {
    who: 'marla', words: 'I bought a dusty map from a sad monk. For ten gold it can be yours, my dearest customer!',
    thanks: 'A pleasure! No refunds, not even for dragons.', sorry: 'Then I will sell it to the king next door.',
    change: { gold: -10 }, then: { yes: 'map-door' }, news: { yes: 'The dusty map is back. Brother Ambrose is packing.' },
  },
  // ---- the forest
  'forest-boots': {
    who: 'hazel', mark: 'squirrel', words: 'Since Woody was here, squirrels sleep in my boots! May we plant a hundred young trees?',
    thanks: 'A hundred trees! My boots thank you too.', sorry: "I'll go barefoot, then.",
    change: { gold: -5 }, changeIfRefused: { bread: -5 }, then: { yes: 'forest-grown' },
    news: { yes: 'Children planted a hundred young trees.', no: 'Nothing stopped the wind, and it flattened a wheat field.' },
  },
  'forest-grown': {
    who: 'woody', mark: 'squirrel', words: 'Your young forest is already thicker than my beard! Shall I thin it out a little?',
    thanks: 'Gently, I promise! One tree, one apology.', sorry: 'Fair enough. The beard stays too.',
    change: { wood: 24 }, isLast: true, news: { yes: 'The new forest gave its first timber.' },
  },
  // ---- the quiet stranger
  stranger: {
    who: 'stranger', mark: 'hush', once: true, words: "I ask for a dry corner in your stable and a bowl of soup. I'm afraid I can't pay.",
    thanks: 'Kindness. How rare. I will remember it.', sorry: 'I see. Then I have learned what I came to learn.',
    change: { bread: -2 }, then: { yes: 'stranger-prince', no: 'stranger-envoy' },
    news: { yes: 'A stranger slept in the stable and left before dawn.', no: 'A stranger walked away in the rain.' },
  },
  'stranger-prince': {
    who: 'florian', mark: 'fanfare', words: 'That stranger was me! Seven castles sent me away, only yours did not. Shall we be friends?',
    thanks: 'To friendship! And to that excellent soup.', sorry: "You're a puzzle, my friend.", givesItem: true,
    change: { gold: 22, people: 7 }, isLast: true, news: { yes: 'Prince Leander signed a treaty in the stable.' },
  },
  'stranger-envoy': {
    who: 'quill', mark: 'fanfare', words: 'My prince slept in the rain outside your gate! Fresh bread might improve his mood.',
    thanks: 'He likes it with butter. I shall mention you.', sorry: 'Then you may keep your bread, and pay our bridge toll!',
    change: { bread: -8 }, changeIfRefused: { gold: -10 }, isLast: true,
    news: { yes: 'The prince forgave the king after the third loaf.', no: 'There is a toll on every bridge to the prince.' },
  },
  // ---- something snores in the hills
  mira: {
    who: 'mira', mark: 'sheep', once: true, words: "Something big snores in the hills and my sheep can't sleep! Could your guards have a look?",
    thanks: "Thank you! I'll wait behind a very thick tree.", sorry: 'Then I will count the sheep. Again.',
    change: { gold: -4 }, then: { yes: 'dragon-cold', no: 'dragon-smoke' }, news: { yes: 'Guards tiptoed into the hills.' },
  },
  'dragon-cold': {
    who: 'mira', mark: 'sneeze', words: "It's a dragon! A tiny one with a terrible cold. May I bring it some warm bread?",
    thanks: 'It wagged its tail! Three trees fell over.', sorry: 'Poor thing. It sneezes fire, you know.',
    change: { bread: -7 }, then: { yes: 'dragon-gift', no: 'dragon-smoke' }, news: { yes: 'A small dragon ate forty rolls and purred.' },
  },
  'dragon-smoke': {
    who: 'mira', mark: 'sneeze', words: 'The dragon sneezed and burned down the wood store! Shall we make peace with a big soup?',
    thanks: "I'll stir it with an oar!", sorry: 'Then please, nobody bring pepper.',
    change: { bread: -5, wood: -2 }, changeIfRefused: { wood: -7 }, then: { yes: 'dragon-gift' },
    news: { yes: 'The dragon asked for a second bowl.', no: 'Another sneeze lit up the night.' },
  },
  'dragon-gift': {
    who: 'mira', mark: 'chest', look: { item: 'sack' }, words: 'The dragon is well again! It left you a heap of gold and a sorry note. Will you take it?',
    thanks: 'The note says "ACHOO". I think it means love.', sorry: "I'll tell it that hugs are enough.", givesItem: true,
    change: { gold: 26 }, isLast: true, news: { yes: 'The hills are quiet. Only the sheep snore now.' },
  },
  // ---- the windmill
  tilda: {
    who: 'tilda', mark: 'mill', words: 'The wind is back, but my mill lost a sail! May I have some wood for a new one?',
    thanks: 'Round and round she goes!', sorry: "Then I'll blow on it myself.",
    change: { wood: -4 }, then: { yes: 'mill-flour' }, news: { yes: 'The windmill turns again.' },
  },
  'mill-flour': {
    who: 'tilda', mark: 'mill', words: 'The mill turns day and night! Would you take the first flour for the castle kitchen?',
    thanks: 'Mind the dust, it gets into everything. Achoo!', sorry: 'Pancakes for the pigeons, then.', givesItem: true,
    change: { bread: 14 }, isLast: true, news: { yes: 'Pancakes for everybody!' },
  },
  // ---- smaller stories
  'festival-guests': {
    who: 'lilac', words: 'The festival was so lovely that thirty guests forgot to leave. May they stay for good?',
    thanks: 'Wonderful! They dance on Tuesdays.', sorry: 'I shall wave them off with a handkerchief.',
    change: { people: 8, bread: -6 }, isLast: true, news: { yes: 'Thirty festival guests unpacked their bags.' },
  },
  'bakery-line': {
    who: 'poppy', words: 'The line at my bakery reaches the well! May I hire two helpers from your purse?',
    thanks: 'More buns for everybody!', sorry: 'Then I will knead with my feet.',
    change: { gold: -4, bread: 11 }, isLast: true, news: { yes: 'The bakery now opens before sunrise.' },
  },
  'song-tour': {
    who: 'robin', mark: 'lute', words: 'Everybody hums your song! May I have wood for a cart and sing it in every village?',
    thanks: 'They will come from everywhere to see you!', sorry: 'I will hum it to the horses, then.',
    change: { wood: -2, people: 7 }, isLast: true, news: { yes: 'Travellers arrived, humming a very long song.' },
  },
  'song-short': {
    who: 'robin', mark: 'lute', words: "I cut it to eleven verses! They all rhyme with 'crown'. Now may I sing it?",
    thanks: 'Clown, brown, upside down... you will love it!', sorry: 'Even the frown rhymes...',
    change: { gold: -2, people: 3 }, isLast: true, news: { yes: 'Eleven verses, all about a crown.' },
  },
};

// Requests without a story, so the queue never runs dry.
const EVERYDAY = [
  { who: 'marla', words: 'Fine timber sells well by the sea. Five logs for twelve shiny coins, my friend?', thanks: 'Sold! You drive a hard bargain.', sorry: 'Your logs, your loss!', change: { wood: -5, gold: 12 } },
  { who: 'basil', look: { item: 'bread' }, words: 'The cellar is so full that the bread rolls escape! May I feed the travellers at the gate?', thanks: "Soup's on! Bring your own spoon.", sorry: 'Then I will chase the rolls again.', change: { bread: -7, people: 5 } },
  { who: 'hazel', look: { item: 'axe' }, words: 'A storm knocked over some old trees. Shall I bring the logs to the castle?', thanks: 'A dozen good logs, and one surprised owl.', sorry: 'The beetles will be delighted.', change: { wood: 15 } },
  { who: 'tilda', words: 'Three families would settle by my mill if they had some bread for the road. May they?', thanks: 'They are already waving!', sorry: 'I will wave back sadly.', change: { bread: -5, people: 6 } },
];
const TOLD_AGAIN_AFTER = 50; // answers; until then a chapter is not repeated
const ASKS_AGAIN_AFTER = 8; // answers, for those who come back after a no; with every no they wait longer
const LONGEST_WAIT = 4; // times as long
const VILLAGER_EVERY = 3; // every third of the other visitors is somebody new
const STORIES_IN_A_ROW = 4; // then it is somebody else's turn, so nobody waits for ever
const BUILDERS_COME = 16; // answers; until then it is their turn after every story, because they open the places
const CROWD = 5; // when so many chapters are due, they do not wait for the others any more
// The long tales of stories-sagas.js. One that sleeps for so many answers makes room for a new one.
const SAGAS = { most: 3, first: 6, gap: 10, sleep: 24 }; // answers

function fullRequest(id, { who, look, ...request }) {
  const person = personNamed(who);
  return { ...person, ...request, id, look: { ...person.look, ...look } };
}

// Decides who comes next, and remembers what the king's answers lead to.
class Storybook {
  constructor(regulars, chapters = new Map(), openers = []) {
    this.regulars = regulars;
    this.chapters = chapters;
    this.openers = openers; // the first chapters of long tales that nobody has heard yet
    this.sagaOf = this.followSagas();
    this.nextSagaAt = SAGAS.first; // number of answers
    this.nextOffer = () => null; // somebody with a task for the king, see errands.js
    this.nextIndex = 0;
    this.waiting = []; // chapters that are due
    this.later = []; // chapters that come back: { chapter, at } with the number of answers
    this.called = new Set(); // chapters that stand in the hall
    this.sinceVillager = 0;
    this.jobs = [...VILLAGER_REQUESTS].sort(() => Math.random() - 0.5); // villagers in the order of their turn
    this.facts = new Set();
    this.news = [];
    this.storiesInARow = 0;
    this.answers = 0;
    this.toldAt = new Map(); // chapter -> the number of answers when it was told
  }

  // Which long tale a chapter belongs to: its id -> the id of the first chapter.
  followSagas() {
    const found = new Map();
    const follow = (id, saga) => {
      if (found.has(id) || !this.chapters.has(id)) return;
      found.set(id, saga);
      Object.values(this.chapters.get(id).then ?? {}).forEach((next) => follow(next, saga));
    };
    this.openers.forEach(({ id }) => follow(id, id));
    return found;
  }

  // "present" are the names in the hall, so nobody stands there twice.
  next(present) {
    const isFree = ({ name }) => !present.includes(name);
    this.wakeThoseWhoAskAgain();
    const most = this.answers < BUILDERS_COME ? 1 : STORIES_IN_A_ROW;
    const isTurn = this.storiesInARow < most || this.waiting.length >= CROWD || this.isThanksDue(present);
    const story = isTurn ? this.nextStory(isFree) : null;
    this.storiesInARow = story ? this.storiesInARow + 1 : 0;
    const chosen = story ?? this.nextOther(present, isFree);
    if (this.chapters.get(chosen.id) === chosen) this.called.add(chosen);
    return chosen;
  }

  // Whoever brings thanks does not wait. Tasks for the king have their own pace, and the chapters that are due and the
  // new long tales share the rest.
  nextStory(isFree) {
    const thankful = this.waiting.find((other) => other.thanksFor && isFree(other));
    const chosen = thankful ?? this.nextOffer(isFree) ?? this.waiting.find(isFree) ?? this.nextOpener(isFree);
    this.waiting = this.waiting.filter((other) => other !== chosen);
    return chosen;
  }

  isThanksDue(present) {
    return this.waiting.some(({ thanksFor, name }) => thanksFor && !present.includes(name));
  }

  nextOpener(isFree) {
    if (this.answers < this.nextSagaAt || this.runningSagas >= SAGAS.most) return null;
    const isReady = (other) => (!other.needs || this.facts.has(other.needs)) && this.isLongAgo(other);
    const opener = this.openers.find((other) => isFree(other) && isReady(other));
    if (!opener) return null;
    this.openers = this.openers.filter((other) => other !== opener);
    this.nextSagaAt = this.answers + SAGAS.gap;
    return opener;
  }

  // How many long tales go on at the moment.
  get runningSagas() {
    const awake = this.later.filter(({ at }) => at - this.answers < SAGAS.sleep).map(({ chapter }) => chapter);
    const sagas = [...this.waiting, ...this.called, ...awake].map(({ id }) => this.sagaOf.get(id));
    return new Set(sagas.filter(Boolean)).size;
  }

  isExpected(chapter) {
    return this.waiting.includes(chapter) || this.called.has(chapter) || this.later.some((entry) => entry.chapter === chapter);
  }

  nextOther(present, isFree) {
    this.sinceVillager += 1;
    if (this.sinceVillager < VILLAGER_EVERY) return this.nextRegular(isFree);
    this.sinceVillager = 0;
    return newVillager(this.nextJob(present), present);
  }

  nextRegular(isFree) {
    const isWaiting = ({ name }) => this.waiting.some((other) => other.name === name);
    const inTurn = this.regulars.map((_, i) => this.regulars[(this.nextIndex + i) % this.regulars.length]);
    const chosen = inTurn.find((request) => isFree(request) && !isWaiting(request)) || inTurn.find(isFree) || inTurn[0];
    // A story that is passed over does not have to wait for a whole round.
    const isStory = (request) => this.chapters.get(request.id) === request && !this.waiting.includes(request);
    this.waiting.unshift(...inTurn.slice(0, inTurn.indexOf(chosen)).filter(isStory));
    this.nextIndex = (this.regulars.indexOf(chosen) + 1) % this.regulars.length;
    return chosen;
  }

  // All the jobs have their turn before one of them comes again.
  nextJob(present) {
    const chosen = this.jobs.find(({ job }) => !present.some((name) => name.endsWith(job)));
    this.jobs = [...this.jobs.filter((other) => other !== chosen), chosen];
    return chosen;
  }

  record(request, accepted) {
    const answer = accepted ? 'yes' : 'no';
    const { then = {}, news = {}, fact = {}, once, comesBack } = request;
    if (once) this.forget(request);
    this.called.delete(request);
    this.answers += 1;
    this.toldAt.set(request, this.answers);
    const chapter = this.chapters.get(then[answer]);
    if (chapter && this.isFresh(chapter)) this.expect(chapter, chapter.after);
    if (comesBack && !accepted) {
      request.words = comesBack;
      request.refusals = Math.min(LONGEST_WAIT, (request.refusals || 0) + 1);
      if (!request.errand) this.expect(request, ASKS_AGAIN_AFTER * request.refusals);
    }
    const isLost = !accepted && !comesBack && !chapter && this.sagaOf.get(request.id) === request.id;
    if (isLost) this.openers.push(request); // a long tale that nobody wanted to hear is offered again
    if (fact[answer]) this.facts.add(fact[answer]);
    if (news[answer]) this.news.push(news[answer]);
  }

  // Somebody comes as soon as there is room, or "after" some more answers.
  expect(chapter, after = 0) {
    if (this.isExpected(chapter)) return;
    if (after > 0) this.later.push({ chapter, at: this.answers + after });
    else this.waiting.push(chapter);
  }

  // Somebody else has built the pier, so the shipwright does not have to ask for it any more.
  openHarbour() {
    if (this.facts.has('harbour-open')) return;
    const plans = this.chapters.get('harbour-plans');
    this.facts.add('harbour-open');
    this.news.push(plans.news.yes);
    this.forget(plans);
    this.waiting = this.waiting.filter((other) => other !== plans);
    this.later = this.later.filter(({ chapter }) => chapter !== plans);
    const crane = this.chapters.get(plans.then.yes);
    this.expect(crane, crane.after);
  }

  // Takes a regular out of the round, and the others keep their turn.
  forget(request) {
    const index = this.regulars.indexOf(request);
    if (index < 0) return;
    this.regulars = this.regulars.filter((other) => other !== request);
    if (index < this.nextIndex) this.nextIndex -= 1;
  }

  // They stand before the others who wait, because they have waited already.
  wakeThoseWhoAskAgain() {
    const isDue = ({ at }) => this.answers >= at;
    this.waiting.unshift(...this.later.filter(isDue).map(({ chapter }) => chapter));
    this.later = this.later.filter((entry) => !isDue(entry));
  }

  // The chapters of a long tale belong together, so none of them is left out.
  isFresh(chapter) {
    return this.sagaOf.has(chapter.id) || this.isLongAgo(chapter);
  }

  isLongAgo(chapter) {
    return !this.toldAt.has(chapter) || this.answers - this.toldAt.get(chapter) > TOLD_AGAIN_AFTER;
  }

  takeNews() {
    const { news } = this;
    this.news = [];
    return news;
  }
}

function createStorybook() {
  const chapters = new Map(Object.entries(CHAPTERS).map(([id, chapter]) => [id, fullRequest(id, chapter)]));
  const everyday = [...EVERYDAY, ...MORE_EVERYDAY].map((request, i) => fullRequest(`everyday${i}`, request));
  // The builders come early, about one a day. Stories and everyday requests take turns with them.
  const openers = ['harbour-plans', 'stranger', 'kitchen-door', 'forest-path', 'inn-sign', 'mira', 'tilda'].map((id) => chapters.get(id));
  const [timber, rolls, logs, families, ...others] = everyday;
  const sagas = SAGA_OPENERS.map((id) => chapters.get(id)).filter(Boolean);
  return new Storybook([...openers, ...others, timber, rolls, logs, families], chapters, sagas);
}

// ---- things that the stories need, drawn like the others in items.js
Object.assign(ITEMS, {
  egg(layer, x, y, side) {
    const left = side > 0 ? x - 1 : x - 7;
    layer.rect(left, y - 1, 9, 3, PALETTE.red[2]);
    layer.rect(left, y - 1, 9, 1, PALETTE.red[3]);
    layer.blob(left + 4.5, y - 4, 3, 3.8, PALETTE.gold, 0.12);
  },
  sapling(layer, x, y, side) {
    const stem = x + side;
    layer.rect(stem - 2, y, 5, 4, PALETTE.wood[2]);
    layer.rect(stem - 2, y, 5, 1, PALETTE.wood[3]);
    layer.line(stem, y - 1, stem, y - 5, PALETTE.wood[1]);
    layer.blob(stem, y - 8, 3.5, 4, PALETTE.leaf, 0.12);
  },
});
