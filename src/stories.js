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
  ben: { mark: 'hammer', then: { yes: 'house-street' }, news: { yes: 'Ben laid the first stone of a new home.', no: 'A family waits for a roof. Their umbrella is full.' } },
  henny: {
    mark: 'cluck', then: { yes: 'hen-egg', no: 'hen-gang' }, fact: { yes: 'pip-lives-here' },
    news: { yes: 'Pip the hen moved into the castle.', no: 'Pip the hen ran away. She looked angry.' },
  },
  lilac: { then: { yes: 'festival-guests' }, news: { yes: 'The whole town danced until midnight.', no: 'There was no festival. The shoes are very shiny.' } },
  ambrose: {
    mark: 'bell', then: { no: 'map-sold' }, // a yes goes on in quests/stories.js
    news: { yes: 'Brother Ambrose set out with an old map.', no: 'Brother Ambrose sold a dusty map at the market.' },
  },
  gus: { news: { yes: 'A sack of wheat fills the cellar. The mice clap.', no: 'A sack of wheat went home again. It was heavy.' } },
  poppy: { then: { yes: 'bakery-line' }, news: { yes: 'A bakery opened by the gate. It smells wonderful.', no: 'No bakery by the gate. The gate smells of gate.' } },
  robin: { mark: 'lute', then: { yes: 'song-tour', no: 'song-short' }, news: { yes: 'Robin sang forty-two verses. The guard cried.', no: 'Robin cuts his song. It has only ten endings now.' } },
  woody: { then: { yes: 'forest-boots' }, news: { yes: 'The squirrels packed their bags.', no: 'The squirrels asked for a map of the forest.' } },
};

// "who" is a person above. "then" names the next chapter, "changeIfRefused" moves the stock after a no,
// "mark" is a sound that belongs to the visitor, "isLast" ends the story with a small melody.
const CHAPTERS = {
  // ---- the house that became a street
  'house-street': {
    who: 'ben', mark: 'hammer', words: 'Nine cousins moved in before the paint was dry! May I build them houses of their own?',
    thanks: "Nine it is! I'll need a bigger hammer.", sorry: 'I will tell them to share the bench.',
    change: { wood: -4, people: 9 }, isLast: true, news: { yes: 'Nine cousins moved into a brand new street.', no: 'Nine cousins share one bench. They sleep in turns.' },
  },
  // ---- Pip the hen
  'hen-egg': {
    who: 'basil', mark: 'egg', words: 'That hen pecked my best spoon, then laid a GOLDEN egg! May I build her a warm coop?',
    thanks: 'A coop fit for a queen! And an egg for you.', sorry: 'Then I hope she likes sleeping in the soup pot.', givesItem: true,
    change: { wood: -2, gold: 80 }, then: { yes: 'hen-title', no: 'hen-title' }, news: { yes: 'Pip laid a golden egg in the royal kitchen.', no: 'Pip sleeps in the soup pot. The cook whispers now.' },
  },
  'hen-title': {
    who: 'henny', mark: 'cluck', look: { item: null }, words: 'The whole village talks about Pip! May she have a title? Duchess, perhaps?',
    thanks: 'Duchess Pip! She already walks like one.', sorry: 'She will not take this well, Your Majesty.',
    change: { gold: 40, people: 4, bread: -2 }, isLast: true, news: { yes: 'Pip is a duchess now. Please bow when she passes.', no: 'Pip has no title. She looks at everybody sideways.' },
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
    change: { wood: -4 }, then: { yes: 'map-treasure' }, news: { yes: 'Somebody inside the hill answered the knock.', no: 'A little door in the hill stays shut. Nobody knocks.' },
  },
  'map-treasure': {
    who: 'ambrose', mark: 'chest', look: { item: 'sack' }, words: 'Behind the door lay the savings of a forgotten king! Shall we share them with the village?',
    thanks: 'He would have liked you, I think.', sorry: 'All of it for the crown, then. How... royal.',
    change: { gold: 90, people: 8 }, changeIfRefused: { gold: 150, people: -4 }, isLast: true,
    news: { yes: 'Every family found a gold coin on the doorstep.', no: 'The king kept the treasure. People whisper.' },
  },
  'map-sold': {
    who: 'marla', words: 'I bought a dusty map from a sad monk. For fifty gold it can be yours, my dearest customer!',
    thanks: 'A pleasure! No refunds, not even for dragons.', sorry: 'Then I will sell it to the king next door.',
    change: { gold: -50 }, then: { yes: 'map-door' }, news: { yes: 'The dusty map is back. Brother Ambrose is packing.', no: 'The king next door bought a map. He is lost already.' },
  },
  // ---- the forest
  'forest-boots': {
    who: 'hazel', mark: 'squirrel', words: 'Since Woody was here, squirrels sleep in my boots! May we plant a hundred young trees?',
    thanks: 'A hundred trees! My boots thank you too.', sorry: "I'll go barefoot, then.",
    change: { gold: -30 }, changeIfRefused: { bread: -5 }, then: { yes: 'forest-grown' },
    news: { yes: 'Children planted a hundred young trees.', no: 'Nothing stopped the wind, and it flattened a wheat field.' },
  },
  'forest-grown': {
    who: 'woody', mark: 'squirrel', words: 'Your young forest is already thicker than my beard! Shall I thin it out a little?',
    thanks: 'Gently, I promise! One tree, one apology.', sorry: 'Fair enough. The beard stays too.',
    change: { wood: 24 }, isLast: true, news: { yes: 'The new forest gave its first timber.', no: 'The young forest may grow on. It has squirrels again.' },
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
    change: { gold: 110, people: 7 }, isLast: true, news: { yes: 'Prince Leander signed a treaty in the stable.', no: 'Prince Leander went home. He took the soup recipe.' },
  },
  'stranger-envoy': {
    who: 'quill', mark: 'fanfare', words: 'My prince slept in the rain outside your gate! Fresh bread might improve his mood.',
    thanks: 'He likes it with butter. I shall mention you.', sorry: 'Then you may keep your bread, and pay our bridge toll!',
    change: { bread: -8 }, changeIfRefused: { gold: -50 }, isLast: true,
    news: { yes: 'The prince forgave the king after the third loaf.', no: 'There is a toll on every bridge to the prince.' },
  },
  // ---- something snores in the hills
  mira: {
    who: 'mira', mark: 'sheep', once: true, words: "Something big snores in the hills and my sheep can't sleep! Could your guards have a look?",
    thanks: "Thank you! I'll wait behind a very thick tree.", sorry: 'Then I will count the sheep. Again.',
    change: { gold: -20 }, then: { yes: 'dragon-cold', no: 'dragon-smoke' }, news: { yes: 'Guards tiptoed into the hills.', no: 'The hills snore louder now. The sheep are very tired.' },
  },
  'dragon-cold': {
    who: 'mira', mark: 'sneeze', words: "It's a dragon! A tiny one with a terrible cold. May I bring it some warm bread?",
    thanks: 'It wagged its tail! Three trees fell over.', sorry: 'Poor thing. It sneezes fire, you know.',
    change: { bread: -7 }, then: { yes: 'dragon-gift', no: 'dragon-smoke' }, news: { yes: 'A small dragon ate forty rolls and purred.', no: 'Somebody in the hills sneezes. It smells of toast.' },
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
    change: { gold: 130 }, isLast: true, news: { yes: 'The hills are quiet. Only the sheep snore now.', no: 'The dragon kept its gold and got a hug instead.' },
  },
  // ---- the windmill
  tilda: {
    who: 'tilda', mark: 'mill', words: 'The wind is back, but my mill lost a sail! May I have some wood for a new one?',
    thanks: 'Round and round she goes!', sorry: "Then I'll blow on it myself.",
    change: { wood: -4 }, then: { yes: 'mill-flour' }, news: { yes: 'The windmill turns again.', no: 'The mill stands still. The miller is out of breath.' },
  },
  'mill-flour': {
    who: 'tilda', mark: 'mill', words: 'The mill turns day and night! Would you take the first flour for the castle kitchen?',
    thanks: 'Mind the dust, it gets into everything. Achoo!', sorry: 'Pancakes for the pigeons, then.', givesItem: true,
    change: { bread: 14 }, isLast: true, news: { yes: 'Pancakes for everybody!', no: 'All the pigeons had pancakes today. They cannot fly.' },
  },
  // ---- smaller stories
  'festival-guests': {
    who: 'lilac', words: 'The festival was so lovely that thirty guests forgot to leave. May they stay for good?',
    thanks: 'Wonderful! They dance on Tuesdays.', sorry: 'I shall wave them off with a handkerchief.',
    change: { people: 8, bread: -6 }, isLast: true, news: { yes: 'Thirty festival guests unpacked their bags.', no: 'Thirty guests danced all the way home.' },
  },
  'bakery-line': {
    who: 'poppy', words: 'The line at my bakery reaches the well! May I hire two helpers from your purse?',
    thanks: 'More buns for everybody!', sorry: 'Then I will knead with my feet.',
    change: { gold: -20, bread: 11 }, isLast: true, news: { yes: 'The bakery now opens before sunrise.', no: 'The baker kneads with her feet. The line is shorter.' },
  },
  'song-tour': {
    who: 'robin', mark: 'lute', words: 'Everybody hums your song! May I have gold for a cart and sing it in every village?',
    thanks: 'They will come from everywhere to see you!', sorry: 'I will hum it to the horses, then.',
    change: { gold: -20, people: 1 }, isLast: true, news: { yes: 'Travellers arrived, humming a very long song.', no: 'Four horses know all forty-two verses now.' },
  },
  'song-short': {
    who: 'robin', mark: 'lute', words: "I cut it to eleven verses! They all rhyme with 'crown'. Now may I sing it?",
    thanks: 'Clown, brown, upside down... you will love it!', sorry: 'Oh! A frown! That rhymes, too...',
    change: { gold: -10, people: 1 }, isLast: true, news: { yes: 'Eleven verses, all about a crown.', no: 'Robin sings to a pillar. It is a good listener.' },
  },
};

// Requests without a story, so the queue never runs dry.
const EVERYDAY = [
  { who: 'marla', words: 'Fine timber sells well by the sea. Five logs for sixty shiny coins, my friend?', thanks: 'Sold! You drive a hard bargain.', sorry: 'Your logs, your loss!', change: { wood: -5, gold: 60 } },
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
// The long tales of stories-sagas.js, stories-fair.js and stories-roads.js. Only one of them is told at a time, or nobody can
// follow it. One that sleeps for so many answers makes room for a new one.
const SAGAS = { most: 1, first: 6, gap: 7, sleep: 24 }; // answers

function fullRequest(id, { who, look, ...request }) {
  const person = personNamed(who);
  return { ...person, ...request, id, look: { ...person.look, ...look } };
}

// Decides who comes next, and remembers what the king's answers lead to.
const NOT_A_NAME = new Set(['the', 'and', 'old', 'mrs', 'sir', 'lady', 'lord', 'with', 'from']);

// "Odo the Miller" is named in "Odo the miller brought bread", and also in "The miller brought bread".
function isNamedIn(line, name) {
  const wordsOf = (text) => text.toLowerCase().match(/[a-z']+/g) ?? [];
  const said = new Set(wordsOf(line));
  return wordsOf(name).some((word) => word.length > 2 && !NOT_A_NAME.has(word) && said.has(word));
}

class Storybook {
  constructor(regulars, chapters = new Map(), openers = []) {
    this.regulars = regulars;
    this.chapters = chapters;
    this.people = new Map(regulars.map((request) => [request.id, request])); // also those who never come again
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
    this.tellers = new Map(); // a line of today's news -> the name of the guest it is about
    this.storiesInARow = 0;
    this.answers = 0;
    this.toldAt = new Map(); // chapter -> the number of answers when it was told
    // The girl from the basket is a long story, too, see court/child.js: on her days the others rest, and none begins before her.
    this.isRestDay = () => false;
    this.mayBegin = () => true;
    this.onTale = () => {}; // somebody of a long tale comes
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

  // Whoever brings thanks does not wait, and then a long tale that has begun goes on. Tasks for the king have their own pace,
  // and the other chapters that are due and the new long tales share the rest.
  nextStory(isFree) {
    const isTale = (other) => this.sagaOf.has(other.id);
    const isResting = this.isRestDay();
    const canCome = (other) => isFree(other) && !(isResting && isTale(other));
    const thankful = this.waiting.find((other) => other.thanksFor && canCome(other));
    const isGoingOn = (other) => isTale(other) && canCome(other);
    const chosen = thankful ?? this.waiting.find(isGoingOn) ?? this.nextOffer(isFree) ?? this.waiting.find(canCome) ?? (isResting ? null : this.nextOpener(isFree));
    this.waiting = this.waiting.filter((other) => other !== chosen);
    if (chosen && isTale(chosen)) this.onTale();
    return chosen;
  }

  isThanksDue(present) {
    return this.waiting.some(({ thanksFor, name }) => thanksFor && !present.includes(name));
  }

  nextOpener(isFree) {
    if (this.answers < this.nextSagaAt || this.runningSagas >= SAGAS.most || !this.mayBegin()) return null;
    const isReady = (other) => (!other.needs || this.facts.has(other.needs)) && this.isLongAgo(other);
    const ready = this.openers.filter((other) => isFree(other) && isReady(other));
    const opener = ready.find(({ needs }) => needs) ?? ready[0]; // first the tales of a place that is open now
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
    const isPossible = (request) => isFree(request) && !isWaiting(request);
    const chosen = inTurn.find(isPossible) || inTurn.find(isFree) || inTurn[0];
    // A story that is passed over does not have to wait for a whole round.
    const isStory = (request) => this.chapters.get(request.id) === request && !this.waiting.includes(request);
    const needed = isStory(chosen) ? chosen : this.choose(inTurn, isPossible) ?? chosen;
    if (needed !== chosen) {
      this.regulars = [...inTurn.filter((other) => other !== needed), needed]; // he waits at the end now, and the others keep their turn
      this.nextIndex = 0;
      return needed;
    }
    this.waiting.unshift(...inTurn.slice(0, inTurn.indexOf(chosen)).filter(isStory));
    this.nextIndex = (this.regulars.indexOf(chosen) + 1) % this.regulars.length;
    return chosen;
  }

  // Who of the everyday visitors comes next. Without economy.js it is always the first one who can.
  choose(inTurn, isPossible) {
    return inTurn.find(isPossible);
  }

  // All the jobs have their turn before one of them comes again.
  nextJob(present) {
    const chosen = this.choose(this.jobs, ({ job }) => !present.some((name) => name.endsWith(job)));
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
    if (news[answer]) this.tellAbout(request, hasCourt() ? courtScales.sized(news[answer], request) : news[answer]);
  }

  // In the evening seven guests are gone, so a line says about whom it is, unless the name stands in it already.
  tellAbout({ name }, line) {
    this.news.push(line);
    if (name && !isNamedIn(line, name)) this.tellers.set(line, name);
  }

  // Somebody comes as soon as there is room, or "after" some more answers. He stands before the others who wait: what the king
  // has just heard goes on first, so that a story comes to its end before he has forgotten how it began.
  expect(chapter, after = 0) {
    if (this.isExpected(chapter)) return;
    if (after > 0) this.later.push({ chapter, at: this.answers + after });
    else this.waiting.unshift(chapter);
  }

  // Somebody else has done what this chapter asks for, so nobody has to ask for it any more. What it leads to comes next.
  settle(chapterId) {
    const chapter = this.chapters.get(chapterId);
    const { yes: fact } = chapter.fact;
    if (this.facts.has(fact)) return;
    this.facts.add(fact);
    this.news.push(chapter.news.yes);
    this.forget(chapter);
    this.waiting = this.waiting.filter((other) => other !== chapter);
    this.later = this.later.filter((entry) => entry.chapter !== chapter);
    const next = this.chapters.get(chapter.then?.yes);
    if (next) this.expect(next, next.after);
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
    this.tellers.clear();
    return news;
  }
}

function createStorybook() {
  const known = Object.entries(CHAPTERS).filter(([, { who }]) => personNamed(who)); // the simulators do not load the files with the builders
  const chapters = new Map(known.map(([id, chapter]) => [id, fullRequest(id, chapter)]));
  const everyday = [...EVERYDAY, ...MORE_EVERYDAY].map((request, i) => fullRequest(`everyday${i}`, request));
  // On the first day the king learns to say yes and no. The builders, who open the places, come one after the other from then on.
  const [timber, rolls, logs, families, one, two, three, four, ...others] = everyday;
  const [stranger, harbour, mira, kitchen, forest, tilda, inn] = ['stranger', 'harbour-plans', 'mira', 'kitchen-door', 'forest-path', 'tilda', 'inn-sign'].map((id) => chapters.get(id));
  const openers = [stranger, one, harbour, mira, two, kitchen, forest, three, tilda, inn, four];
  const sagas = SAGA_OPENERS.map((id) => chapters.get(id)).filter(Boolean).sort(() => Math.random() - 0.5); // every kingdom hears them in another order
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
