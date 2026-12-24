// Before a hamlet becomes a village, a village a town and so on, one of the six rulers comes with a hard question. There is no
// right answer: each of them becomes a law that stays for good. One ruler likes it, and another one does not.
//
// effect: taxes, people, supper: a part more or less (0.2 is a fifth more), see night() in rank.js and serve() in economy.js
//         bread, wood: for every size of the kingdom, each morning; mood: a quarter of it is added to the mood each morning
const COURT_LAWS = {
  'open-gate': { title: 'The Open Gate', about: 'More people move in, and some of them eat a lot.', effect: { people: 0.3, supper: 0.1 } },
  'shut-gate': { title: 'The Shut Gate', about: 'People sleep well, but fewer of them move in.', effect: { mood: 6, people: -0.2 } },
  'free-well': { title: 'The Free Well', about: 'Everybody drinks for nothing, and everybody smiles.', effect: { mood: 6, taxes: -0.1 } },
  'coin-well': { title: 'A Coin a Bucket', about: 'The chest is fuller, the smiles are smaller.', effect: { taxes: 0.2, mood: -4 } },
  'big-fire': { title: 'One Big Fire', about: 'The town sings around it. It eats a log every night.', effect: { mood: 8, wood: -1 } },
  'small-fires': { title: 'Many Small Fires', about: 'Everybody saves wood, and nobody knows the neighbours.', effect: { wood: 1, mood: -3 } },
  'late-music': { title: 'Music until Midnight', about: 'More people want to live here. They are late for work.', effect: { people: 0.25, taxes: -0.1 } },
  'early-bed': { title: 'Quiet after Supper', about: 'The bakers are up early, and there is more bread.', effect: { bread: 1, people: -0.1 } },
  school: { title: 'A School', about: 'Children learn, and learned people pay more taxes.', effect: { taxes: 0.15, wood: -0.5 } },
  prison: { title: 'A Prison', about: 'The streets are safe. Nobody laughs near that wall.', effect: { people: 0.2, mood: -4 } },
  'loud-letters': { title: 'Letters Read Aloud', about: 'The town knows everything, and it loves it.', effect: { mood: 7, taxes: -0.05 } },
  'sealed-letters': { title: 'Sealed Letters', about: 'Traders like a town that can keep a secret.', effect: { taxes: 0.15, mood: -2 } },
  'old-oaks': { title: 'The Old Oaks', about: 'They stay. People picnic below them, and bread tastes better there.', effect: { mood: 8, supper: 0.05 } },
  'great-hall': { title: 'The Great Hall', about: 'It is made of a hundred oaks. Everybody wants to see it.', effect: { people: 0.25, mood: -3 } },
  'town-council': { title: 'A Council of the People', about: 'They talk a lot, and then they do it themselves.', effect: { mood: 8, taxes: -0.1 } },
  'kings-word': { title: "The King's Word", about: 'Everything goes faster. Some people sigh faster, too.', effect: { taxes: 0.2, mood: -4 } },
};

// rank: from which one it leads to the next. likes: who raises a hand sooner after a yes and after a no.
const COURT_TRIALS = {
  gate: {
    rank: 0, ruler: 'hills', laws: { yes: 'open-gate', no: 'shut-gate' }, answers: { yes: 'Open', no: 'Shut' }, likes: { yes: 'dunes', no: 'woods' },
    words: 'A village needs a gate, my friend. Shall it stand open at night, or shall it be shut?',
    thanks: 'Open! Then I can come for breakfast. And for the breakfast before that.', sorry: 'Shut! Very wise. I shall practise climbing.',
    news: { yes: 'The gate stands open. Seven people and a cow walked in to look.', no: 'The gate is shut at night. The first good sleep since the geese came.' },
  },
  well: {
    rank: 0, ruler: 'isle', laws: { yes: 'free-well', no: 'coin-well' }, answers: { yes: 'For free', no: 'A coin' }, likes: { yes: 'snow', no: 'isle' },
    words: 'A village has one well, dear neighbour. May everybody drink for free, or does a bucket cost a coin?',
    thanks: 'For free! How warm of you. The bucket will need a new rope every week.', sorry: 'A coin a bucket! Now you sound like a harbour. I like harbours.',
    news: { yes: 'The well is free. A boy drank eleven cups to be sure.', no: 'A bucket costs a coin now. The frog in the well pays nothing.' },
  },
  fire: {
    rank: 1, ruler: 'snow', laws: { yes: 'big-fire', no: 'small-fires' }, answers: { yes: 'One big', no: 'Many small' }, likes: { yes: 'snow', no: 'hills' },
    words: 'Winter comes to every town. Do you light one big fire for all, or does each house have its own small one?',
    thanks: 'One big one! In my land people get married at such fires.', sorry: 'Small ones! Clever and warm. And a bit quiet, no?',
    news: { yes: 'The big fire burns in the square. Two songs were invented already.', no: 'Each house has its own fire. The chimneys wave at each other.' },
  },
  music: {
    rank: 1, ruler: 'dunes', laws: { yes: 'late-music', no: 'early-bed' }, answers: { yes: 'Midnight', no: 'Quiet' }, likes: { yes: 'dunes', no: 'marsh' },
    words: 'I slept at your inn, and I heard a drum. May a town play until midnight, or shall it be quiet after supper?',
    thanks: 'Midnight! I shall send you a drum. A larger one.', sorry: 'Quiet. Then your bakers will hum in the morning. That is music, too.',
    news: { yes: 'Music until midnight! The rooster has asked for a later job.', no: 'Quiet after supper. You can hear the bread rise.' },
  },
  school: {
    rank: 2, ruler: 'marsh', laws: { yes: 'school', no: 'prison' }, answers: { yes: 'A school', no: 'A prison' }, likes: { yes: 'woods', no: 'marsh' },
    words: 'A city has thieves, dear. There is stone for one house only. Will it be a school or a prison?',
    thanks: 'A school. So the thieves will be small, and good at numbers.', sorry: 'A prison. My frogs know a good song about walls.',
    news: { yes: 'The school is open. The first lesson was about a goose.', no: 'The prison is ready. A cheese thief has asked for a room with a view.' },
  },
  letters: {
    rank: 2, ruler: 'woods', laws: { yes: 'loud-letters', no: 'sealed-letters' }, answers: { yes: 'Read aloud', no: 'Sealed' }, likes: { yes: 'dunes', no: 'isle' },
    words: 'I walked here for nine days... to ask this. Shall the letters to a king be read aloud, or stay sealed?',
    thanks: 'Aloud... The trees do it like that. Nobody trusts a silent tree.', sorry: 'Sealed... A nut keeps its secret, too. Until spring.',
    news: { yes: 'Your letters are read in the square. Everybody knows about the socks now.', no: 'The letters stay sealed. The whole town guesses, and guesses wrong.' },
  },
  oaks: {
    rank: 3, ruler: 'woods', laws: { yes: 'old-oaks', no: 'great-hall' }, answers: { yes: 'Leave them', no: 'Cut them' }, likes: { yes: 'woods', no: 'hills' },
    words: 'A capital wants a great hall... and there stand a hundred old oaks. Do you leave them, or cut them?',
    thanks: 'You leave them... One of them is my aunt. In a way.', sorry: 'You cut them... Then sit in that hall, and think of birds.',
    news: { yes: 'The oaks may stay. An owl has thanked you, very slowly.', no: 'The great hall stands. It still smells of a hundred summers.' },
  },
  council: {
    rank: 3, ruler: 'isle', laws: { yes: 'town-council', no: 'kings-word' }, answers: { yes: 'With them', no: 'Alone' }, likes: { yes: 'snow', no: 'marsh' },
    words: 'So many people now, dear neighbour! Do you rule a capital together with them, or alone?',
    thanks: 'With them! Bring a cushion. Such meetings are long.', sorry: 'Alone! It is lonely up there. But the view is good.',
    news: { yes: 'The council of the people has met. They agreed on the biscuits.', no: 'The king alone decides. He asked his cat, but she said nothing.' },
  },
};
const RULER_VOICES = {
  hills: { voice: 'duncan', tone: 0, mark: 'trial' }, isle: { voice: 'soraya', tone: 0, mark: 'trial' }, snow: { voice: 'hugo', tone: 0, mark: 'trial' }, marsh: { voice: 'sybil', tone: 0, mark: 'trial' },
  woods: { voice: 'alder', tone: 0, mark: 'trial' }, dunes: { voice: 'amara', tone: 0, mark: 'trial' },
};

const trials = {
  has: (id) => Object.hasOwn(COURT_TRIALS, id),
  rulerOf: (id) => TABLE_RULERS.find((ruler) => ruler.id === COURT_TRIALS[id].ruler),

  // The second king of a kingdom gets the other question.
  choose(rank) {
    const ids = Object.keys(COURT_TRIALS).filter((id) => COURT_TRIALS[id].rank === rank);
    return court.kings > 1 ? ids[court.kings % ids.length] : oneOf(ids);
  },

  requestOf(id) {
    if (!this.has(id)) return null;
    const { ruler, words, thanks, sorry, answers, news } = COURT_TRIALS[id];
    return {
      id: specialId('trial', id), trial: id, name: this.rulerOf(id).name, rank: 'noble', ...RULER_VOICES[ruler], look: { id: `ruler-${ruler}`, animal: (layer, pose) => roundTable.drawFigure(ruler, layer, pose) }, words, thanks, sorry, answers, news, change: { mood: 3 }, changeIfRefused: { mood: 3 },
    };
  },

  answered({ trial }, accepted) {
    const { laws, likes, rank } = COURT_TRIALS[trial];
    const answer = accepted ? 'yes' : 'no';
    if (rank !== court.rank) return; // it was asked already, in a window that has been closed since
    court.laws.push(laws[answer]);
    this.please(likes[answer], FRIENDLIER);
    this.please(likes[accepted ? 'no' : 'yes'], STRICTER);
    court.rise(laws[answer]);
  },

  please(id, share) {
    court.favour[id] = Math.round((court.favour[id] ?? 1) * share * 100) / 100;
  },
};
SPECIALS.trial = { from: Infinity, every: 1, next: () => null, requestOf: (id) => trials.requestOf(id) }; // they never come between the others, see callerAt() in rank.js
