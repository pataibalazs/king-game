// What the tax collector, the angry villagers of cast/realm.js and the man who wants all the gold ask at this court: simply, and
// without an amount, for nobody here says how much before the king has answered. The rows stand in the order of their visits there.
// What they say afterwards stays.
{
  const ASKED = {
    'tax-collector': {
      visits: [
        'I am Mortimer Grabb, your tax collector. Your chest is empty. Shall I collect taxes? Nobody will thank you.',
        'It is Mortimer, sir. Your chest is empty again. Shall I collect taxes? They hide, but I hear them breathe.',
        'It is Mortimer, your tax collector. Your chest is empty. Shall I collect a tax on every warm chimney?',
        'It is Mortimer. Your chest is empty, but the town is full of beards. Shall I collect a tax on beards?',
        'It is Mortimer. Your chest is empty. Shall I collect a tax on sneezing? I bring the pepper myself.',
        'It is Mortimer. Your chest is empty, so I wrote a friendly tax letter to everybody. May I send it?',
        'It is Mortimer. Your chest is empty, and people sit in your shade for free. Shall I collect a tax on shade?',
        'It is Mortimer. Your chest is empty. Everybody has a window! Shall I collect a tax on windows?',
      ],
      forcedVisits: [
        'Nobody lends you money any more. So I collect taxes today. I only ask to be polite.',
        'Your debts have debts, Your Majesty. I must collect taxes. Say yes. There is nothing else to say.',
        'I drew two boxes for your answer: yes, and yes. The village must pay your debts. Take your time.',
        'You owe money to everybody, even to the geese. I collect taxes today, before the geese do.',
        'Your debts are too big. I collect taxes today. You may nod, or you may nod slowly.',
        'The no is broken today, Your Majesty. Your debts are too big. I collect taxes now, please.',
      ],
    },
    'angry-villagers': {
      visits: [
        'WE WANT MONEY! We had more reasons, but the drum was too loud! Will you pay us?',
        'WE ARE BACK! Being angry every day is work, and work must be paid! Will you pay us?',
        'OUR PITCHFORKS ARE SHARP! Pay us, or we point them at things! Expensive things! Will you?',
        'WE HAD A MEETING! Everybody shouted! Pay us, and we have the next one far away! Will you?',
        'WE WANTED MONEY! But you are poorer than we are! Will you at least look sorry?',
      ],
    },
  };
  // The evening lines say what they are about, so that nobody has to have seen the lines of another evening.
  Object.assign(REALM_WORDS, {
    grumbling: [
      'The people are grumbling a little.',
      'Somebody wrote "Hmpf" on the castle wall. The people are a little cross with you.',
      'At the well they complain about the king. In a low voice.',
      'The baker made a bun with your face. It looks cross, and so do the people.',
      'The people still wave at the castle, but much slower than before.',
      'Three people sighed when they heard your name. The others only looked at their shoes.',
    ],
    calm: [
      'The people have stopped grumbling. They even waved at your window.',
      'The people are happy again. The goat, too.',
      'The people are in a good mood again. The song about you has a new ending. It is nice.',
      'The people are happy again. Somebody drew a heart on the castle wall.',
    ],
  });
  REALM_VISITORS.forEach((visitor) => Object.entries(ASKED[visitor.id] ?? {}).forEach(([kind, lines]) => lines.forEach((words, i) => { visitor[kind][i].words = words; })));
}
{
  // The man who wants everything asks with these words, see requestForAll().
  const [first, again, paper] = TODAYS_CAST.get(TAKES_ALL.guest).visits;
  first.words = 'Give me ALL your gold, bro, and I make it ten times more. By tonight! You in?';
  again.words = 'Give me ALL your gold one more time, bro. This is still so early. You in?';
  paper.words = 'My paper says YES, bro. Give me ALL your gold, and we are both kings. Deal?';
  TAKES_ALL.tooRich.words = 'Bro. That is a LOT of gold. I take what I can carry and make it ten times more. You in?';
  TAKES_ALL.poor.words = 'Bro. You have no gold? Respect. That is very early. Do you want some of mine, for the look?';
}
