// The things of the king's pocket (court/pocket.js): what they are called, and what is said while one of them is used.
//   about     the line that says what it is. No number, and nothing about what an answer brings
//   guest     what a guest says about it: { honest, liar }, in turns. Whoever does not tell the truth is afraid of some things
//   told      what the thing itself shows, for each of its results
//   news      the line on the ribbon, with {name} for the guest
//   back      what the guest says first when he stands before the king again
const POCKET_WORDS = {
  mirror: {
    name: 'The honest mirror', about: 'Hold it up for a guest. This mirror cannot lie.',
    guest: { honest: ['Is that a mirror? Oh! Look at my hair!', 'A mirror! I have something between my teeth.'], liar: ['A mirror? No, thank you! Take it away!', 'Not the mirror! I look so tired today!'] },
    told: {
      lie: 'The nose in the mirror grows and grows. This is not the truth.',
      dark: 'It is an honest face. But the mirror goes dark. A yes will hurt somebody.',
      true: 'The face in the mirror smiles. Every word is true.',
      nobody: 'There is no face in the mirror! This is somebody else.',
      two: 'The mirror shows two small faces. One of them is in the belly.',
    },
  },
  trumpet: {
    name: 'The ear trumpet', about: 'It hears what the queue whispers about a guest.',
    guest: { honest: ['Do you hear me better now? HELLO, KING!', 'What do they say about me? Something nice?'], liar: ['Do not listen to them! They do not know me!', 'What do they say? It was not me!'] },
    whisper: { known: '{name} whispers', unknown: 'A voice at the door' },
    told: {
      nobody: 'I know this face. But I do not know this voice. Strange!',
      two: 'This one has four feet. I have counted them twice.',
      lie: 'Outside I heard another story. Do not believe a word!',
      dark: 'Do not say yes too fast! Somebody will be sorry for it.',
      gift: 'Such a good soul! There is no trick in it.',
      risk: 'With this one it goes well, or it goes wrong. Nobody knows before.',
      paysBack: 'I helped once. Some days later something nice came back.',
      angry: 'My neighbour said no to this one. The next days were not nice.',
      refused: 'You said no the last time. I heard some crying at the gate.',
      again: 'This one was here before and went home happy.',
      both: 'Some people here want a yes. Some people want a no.',
      ask: 'It is all true. The help is really needed.',
    },
  },
  bell: {
    name: 'The kitchen bell', about: 'The guest eats soup first. Then he comes back last, and wants less.',
    news: 'Ding! {name} follows the smell of the soup. The question can wait.',
    back: { asks: 'That was good soup! Now I need only half of what I wanted.', other: 'That was good soup! I had two plates. Now I can talk.', animal: '(Somebody has eaten soup. It smells of carrots.)' },
  },
  frog: {
    name: 'The loud frog', about: 'It jumps on a head and shouts. Rogues run away. Others are hurt.',
    sorry: { honest: 'Ow! A frog! I only had a question!', liar: 'Help! A frog! I say it all! I am gone!', animal: '(It looks up at the frog. The frog looks down. That was too much.)' },
    news: { honest: '{name} is hurt. The whole queue has seen it. The frog is sorry, too.', liar: '{name} ran away from a frog and lost a purse. The frog ran, too.' },
  },
  penny: {
    name: 'The double penny', about: 'What comes of your next answer comes twice. The good and the bad.',
    guest: { honest: ['Is that penny for me? Oh. It only spins.', 'Two pennies? No, one! No, two!'], liar: ['Give me that penny! I mean, how pretty!', 'Is that a real one? I know about pennies.'] },
    told: 'The penny spins in the air. Your answer counts twice now.',
    news: { twice: 'The double penny fell down. Everything came a second time!', nothing: 'The double penny fell down. Twice nothing is nothing.' },
  },
  powder: {
    name: 'The sleeping powder', about: 'The guest sleeps until tomorrow. You need no answer today.',
    news: '{name} sleeps. That is no yes and no no. The question comes back tomorrow.',
    back: { asks: 'I have slept a whole day in your hall! What did I want? Oh yes!', other: 'I have slept a whole day in your hall! What did I want? Oh yes!', animal: '(It yawns. It has slept here since yesterday.)' },
  },
  hat: {
    name: 'The paper hat', about: 'The guard wears it. Then he is king for one guest.',
    guest: { honest: ['Who is that? Is that a king, too?', 'Your guard has a hat of paper. Is that right?'], liar: ['Oh no. Not him. He knows me.', 'A paper king? That is easy!'] },
    guard: { name: 'The guard', first: 'Me? The king? Oh! I stand very straight now.', yes: 'I have thought about it. I say yes!', no: 'I have thought about it. I say no!' },
    news: 'The guard gives you the answer. The paper hat falls apart.',
  },
  thread: {
    name: 'The red thread', about: 'It brings back the last guest whom you sent away.',
    news: 'The red thread runs out of the gate. {name} comes back tomorrow.',
    back: { asks: 'Something red pulled at my foot. You said no to me. I ask you once more.', animal: '(It is back. There is a red thread around one foot.)' },
  },
  potato: {
    name: 'The loud frog', about: 'It jumps on a head. The seller was very sure about it.',
    guest: { honest: ['Is that a potato?', 'Why do you throw a potato at me?'], liar: ['Is that a potato?', 'You bought that? From whom?'] },
    told: 'Plop. The frog does not jump. It is a potato with green paint. Everybody laughs.',
  },
};

// Why a thing cannot be used now.
const POCKET_REFUSALS = {
  nobody: 'Wait until somebody asks you something.',
  road: 'Not on the road. The holes are deep, and it would fall out.',
  ruler: 'Not now. This is too serious for toys.',
  guard: 'There is no guard yet. The hat is too big for the cook.',
  realm: 'Not now. This is about debts and anger, not about toys.',
  wager: 'Barnaby has a pocket of his own. He knows all the tricks.',
  promise: 'This is about a promise. That must be heard today.',
  today: 'This cannot wait. It must be heard now.',
  hers: 'She sits on your throne. The toys wait until she has decided.',
  pair: 'These are two. It works for one guest only.',
  thread: 'There is nobody to bring back yet.',
  spinning: 'The penny spins already.',
};

// Where it comes from: the line in the window over the thing.
const POCKET_GIVERS = {
  story: 'A long story is over. This has stayed here.',
  promise: 'You have kept your word. This is for you.',
  wager: 'Barnaby has lost his bet. This was in his hat, too.',
  task: 'This hung behind the task board.',
  thanks: '{name} says thank you for your help.',
  guest: '{name} leaves this here for you.',
  found: 'Somebody has lost this. Nobody comes back for it.',
  bought: 'You have paid for it. It is yours.',
};
const POCKET_WINDOW = {
  title: 'Something for your pocket', take: 'Into the pocket', full: 'Your pocket is full',
  choose: 'Only three things fit. {who} gets one of them. Which one?', given: '{who} is happy about {thing}.', guard: 'The guard', cook: 'The cook',
};

// The man who sells a frog that is no frog, once in every kingdom.
COURT_TEXTS.push(`
# special:peddler:frog | trap | g-30 | -
! This frog jumps on a head and shouts. It is very quiet now, because it sleeps. Will you buy it? | Be nice to it! And do not cook it! I mean, do not wake it! | No? Then I eat it myself! I mean, I keep it.
> no 0 | b4 | The frog fell and broke in two. It was yellow inside. The cook made soup of it.
`);
TALK_TEXTS.push(`
special:peddler:frog > (hop) I am Silas Sprout. I sell animals! | I grow them in my garden. I mean, I find them there.
`);
