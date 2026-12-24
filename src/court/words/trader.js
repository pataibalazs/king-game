// What Tilda Twopenny takes and gives, see court/trader.js. How a row is written stands in court/weights.js. A row holds for all
// the visits of its kind.
{
  const rows = [
    [4, 'bread', 'ask | b20 g-60 m2 | m-1'],
    [3, 'wood', 'ask | w15 g-40 m1 | m-1'],
    [2, 'breadout', 'both | g50 b-15 | -'],
    [2, 'woodout', 'both | g50 w-15 | -'],
    [2, 'loan', 'tempt | g80 | m1', '> yes 4 | g-120 | You borrowed gold from Tilda. At sunrise she took it back, and half as much again. She smiled once.'],
  ];
  const AFTER_NO = {
    'bread-0': `> no 0 | p-1 | She does. Somebody goes after the smell, and he has taken his hat with him.`,
    'bread-1': `> no 0 | w-4 | After the spoon he boils the ladle, the rolling pin and one leg of the table.`,
    'bread-2': `> no 2 | g-16 b1 | You did not buy Tilda's bread. Her cousin sold us a loaf. He had sat on it, so it is very flat.`,
    'bread-3': `> no 0 | b4 | The mice go with her. Behind their hole lies all that they had saved.`,
    'wood-0': `> no 0 | g-14 | It does, for one evening. The next chair comes from the carpenter, with a bill.`,
    'wood-1': `> no 0 | w3 | The court runs to get warm, through the forest and back. Everybody brings a stick.`,
    'wood-2': `> no 0 | w4 | Her grandfather hears it. He throws the top ones off at your door, and goes up.`,
    'breadout-0': `> no 1 | w-3 | You did not sell your bread to Tilda. The top shelf was too full, and it broke. The bread is well.`,
    'breadout-1': `> no 0 | b-4 | The green one has made friends on the shelf. They all have to go to the pigs.`,
    'woodout-0': `> no 3 | g12 | You did not sell your wood to Tilda. Her shipbuilder came himself and paid you for a few logs.`,
    'woodout-1': `> no 0 | w-4 | She slips, and half of the pile goes down the hill with her. The hat is fine.`,
    'loan-0': `> no 0 | g16 | The clerks look for money themselves now. It was in the jar called money.`,
    'loan-1': `> no 3 | g18 | You did not borrow Tilda's gold. An uncle wrote to you! He owed your father some gold, and here it is.`,
  };
  COURT_TEXTS.push(rows.flatMap(([visits, kind, row, later = '']) => Array.from({ length: visits }, (_, i) => `# special:trader:${kind}-${i} | ${row}\n${later}\n${AFTER_NO[`${kind}-${i}`]}`)).join('\n'));
}
TALK_TEXTS.push(`
special:trader:bread-0 > I am Tilda Twopenny. I sell bread and wood. | (nod) Your pantry smells of nothing. So it is empty!
special:trader:bread-1 > (shake) Tilda Twopenny is here with her cart! Do not get up. | You look so hungry, Majesty.
special:trader:bread-2 > (hop) Tilda Twopenny, bread, wood and the truth! | The truth is free: you have no bread left.
special:trader:bread-3 > Pssst, Majesty, it is Tilda Twopenny. I looked into your kitchen. | (nod) All the pots are empty.
special:trader:wood-0 > (shake) Brrr! It is Tilda Twopenny. | It is so cold in here! You have no firewood left.
special:trader:wood-1 > It is Tilda Twopenny again. What a big fireplace, Majesty! | It is so clean. There is no fire in it!
special:trader:wood-2 > (nod) Good morning from Tilda Twopenny! You wear two coats today. | And is that the carpet?
special:trader:breadout-0 > It is Tilda Twopenny, with an empty cart. | You have no gold, but your pantry is full of bread!
special:trader:breadout-1 > (hop) Tilda Twopenny does not sell today! Today I buy. | You need gold, and I need bread.
special:trader:woodout-0 > Oh dear, oh dear. Tilda Twopenny hears that you have no gold. | But your woodshed is full!
special:trader:woodout-1 > (shake) It is Tilda Twopenny. I climbed over your wood to get in! | Now I have a small bird in my shoe.
special:trader:loan-0 > (nod) It is Tilda Twopenny. I say it softly, Majesty. | Your gold is gone. The whole street knows it.
special:trader:loan-1 > It is Tilda Twopenny. You have no gold. I do not like to lend. | (shake) That is not true. I love it.
`);
