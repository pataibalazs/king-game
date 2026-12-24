// What Tilda Twopenny takes and gives, see court/trader.js. How a row is written stands in court/weights.js. A row holds for all
// the visits of its kind.
{
  const rows = [
    [4, 'bread', 'ask | b20 g-60 m2 | m-1'],
    [3, 'wood', 'ask | w15 g-40 m1 | m-1'],
    [2, 'breadout', 'both | g50 b-15 | -'],
    [2, 'woodout', 'both | g50 w-15 | -'],
    [2, 'loan', 'tempt | g80 | m1', '> yes 4 | g-120 | Tilda came at sunrise for her gold, and half as much again. She counted it twice, and smiled once.'],
  ];
  const AFTER_NO = {
    'bread-0': `> no 0 | p-1 | She does. Somebody goes after the smell, and he has taken his hat with him.`,
    'bread-1': `> no 0 | w-4 | After the spoon he boils the ladle, the rolling pin and one leg of the table.`,
    'bread-2': `> no 2 | g-16 b1 | Tilda's cousin came with his bread, and sat on it. The guard paid his price, and got a very flat loaf.`,
    'bread-3': `> no 0 | b4 | The mice go with her. Behind their hole lies all that they had saved.`,
    'wood-0': `> no 0 | g-14 | It does, for one evening. The next chair comes from the carpenter, with a bill.`,
    'wood-1': `> no 0 | w3 | The court runs to get warm, through the forest and back. Everybody brings a stick.`,
    'wood-2': `> no 0 | w4 | Her grandfather hears it. He throws the top ones off at your door, and goes up.`,
    'breadout-0': `> no 1 | w-3 | The top shelf in the pantry came down, as Tilda had said. The bread is well. The shelf was not so lucky.`,
    'breadout-1': `> no 0 | b-4 | The green one has made friends on the shelf. They all have to go to the pigs.`,
    'woodout-0': `> no 3 | g12 | Tilda's shipbuilder could not sleep. He came to your woodshed, paid at the door, and stroked the logs.`,
    'woodout-1': `> no 0 | w-4 | She slips, and half of the pile goes down the hill with her. The hat is fine.`,
    'loan-0': `> no 0 | g16 | The clerks look for money themselves now. It was in the jar called money.`,
    'loan-1': `> no 3 | g18 | An uncle has written to you, and he is not rich. But he owed your father something, and here it is.`,
  };
  COURT_TEXTS.push(rows.flatMap(([visits, kind, row, later = '']) => Array.from({ length: visits }, (_, i) => `# special:trader:${kind}-${i} | ${row}\n${later}\n${AFTER_NO[`${kind}-${i}`]}`)).join('\n'));
}
TALK_TEXTS.push(`
special:trader:bread-0 > I was just passing, Majesty. I am always just passing. | (nod) And I smelled something. Nothing, to be exact. That is what an empty pantry smells of.
special:trader:bread-1 > (shake) Good morning! No, do not get up. You look so light, a wind could take you.
special:trader:bread-2 > (hop) Tilda Twopenny, bread, wood and the truth! | The truth is free today, because you will not like it. You are out of bread.
special:trader:bread-3 > Pssst, Majesty. I went through the kitchen. I hope you do not mind. | (nod) Nobody stopped me. They were all looking into the same pot.
special:trader:wood-0 > (shake) Brrr! I have been in warmer wells.
special:trader:wood-1 > What a fine big fireplace, Majesty! | And so clean. One could keep apples in it.
special:trader:wood-2 > (nod) I see that you wear two coats today. And is that the carpet?
special:trader:breadout-0 > I was just passing with an empty cart, Majesty. | It is a strange feeling. I sang the whole way, to fill it.
special:trader:breadout-1 > (hop) Today I am not selling! Today I buy. Hold on to your crown.
special:trader:woodout-0 > Oh dear, oh dear. No gold, I hear. | But I have two eyes, and I came past your woodshed.
special:trader:woodout-1 > (shake) Give me a moment. I have moss in my shoe. And a small bird.
special:trader:loan-0 > (nod) I say it softly, Majesty. The whole street knows it, but I say it softly.
special:trader:loan-1 > I do not like to lend, Majesty. | (shake) No, that is not true. I love it.
`);
