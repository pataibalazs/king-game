// What the answers cost in the great story of the seventh chair, see court/rival.js. How a row is written stands in court/weights.js.
// Lucian Vane gives much at once, and what he takes comes back later. The people who knew the old king ask for something and
// bring nothing but a piece of the truth. The three visits "blow" have no row, their price is a part of the chest.
COURT_TEXTS.push(`
# special:rival:card | tempt | g60 | m-1
> yes 4 | b-6 m-1 | Somebody has opened the bread store with a small key. Six loaves are gone. There is a receipt.
> no 4 | m2 | The bread store was counted, and nothing is missing. The mice have been asked as well.
# special:rival:tree | ask | w-4 | m-1
> no 2 | b-5 | Old Quince's apple tree is gone. The cook had already rolled out the dough, and now the pie is only a lid.
# special:rival:beam | ask | w-5 | -
> yes 3 | m3 | A storm sat on your roof all night. The new beam did not even cough.
> no 2 | w-9 m-5 | The ninth beam came down at breakfast. Lucian Vane had already sent a broom.
# special:rival:sheet | tempt | b12 | m-1
> yes 5 | g-60 m-1 | A bill has come: polish for one chair, sixty coins. You have signed it, and very neatly.
> no 3 | m2 | The empty sheet hangs in the inn now. Somebody has drawn a duck on it.

# special:rival:whistle | tempt | g80 | m-1
> yes 5 | m-6 | Vane's guards closed the well for a morning, to practise. Everybody had to say please.
> no 3 | g-30 | One robber had stayed behind the mill. He took thirty coins, and a pie from the window.
# special:rival:shirt | ask | g-30 | m-1
> yes 3 | m3 | In the Monday bag lay a flower and a note in an old hand: yes, thank you, yes.
> no 3 | m-3 | Nanny Starch washes in the river now. She has lost two socks and her good mood.
# special:rival:birthday | ask | b-3 | m-1
> yes 3 | m4 | Somebody has polished every spoon in the palace in one night. There was no bill.
> no 4 | m-2 | A list was found at the inn: people who forgot my birthday. You are number thirty-one.
# special:rival:rope | ask | g-40 | m-1
> yes 4 | m3 | Old Clapper has heard who paid for the rope. He rang for you. It was midnight.
> no 2 | m-5 | The rope broke at supper time. Nobody heard the bell, and the town ate at ten, in the dark.
# special:rival:knife | tempt | g60 | m1
> yes 4 | m-6 | The baker's daughter got an answer to her love letter: refused, with regards. From you.
> no 2 | m3 | You read letters until midnight. Eleven people got an answer and showed it to everybody.
# special:rival:lantern | ask | g-20 | m-1
> yes 2 | m3 | The man in the tower says yes to everything, says Linnet. She has his spoon now, and his chair.
> no 2 | m-4 | Linnet sat on the dark stairs all night. Half the town looked for her, in slippers.

# special:rival:apples | gift | b5 m1 | m-1
> yes 6 | m2 | Old Quince has planted the core of the seventh apple. He asked the ground first.
> no 3 | b2 | At the foot of the bell tower lay an apple core, washed, and a bun in a napkin. Nobody had seen anything.
# special:rival:stump | ask | g-30 | m-1
> yes 5 | m3 | The box of apple wood has grown a green leaf. Old Quince says that it is not finished yet.
> no 4 | b-4 | The beans in Old Quince's box sleep too well, and none of them comes up. It is a king's box, he says.
# special:rival:seal | tempt | g150 | m-1
> yes 4 | g-90 m-3 | A new law has your seal: whoever whistles pays. You whistled at breakfast, and it was dear.
> no 3 | g-40 | The old debts have found the way home by themselves. They wanted forty coins and a chair.
# special:rival:wall | ask | w-6 | m-1
> yes 3 | m3 | The kitchen wall has a hole now. The cook hands out soup through it, and there is a queue.
> no 3 | w-3 m-3 | Linnet dug in the wall with a spoon, and the shelf came down. The plates are a puzzle now.
# special:rival:gardener | trap | g80 | m1
> yes 3 | m-9 | The garden is very quiet. The apple tree has dropped all its leaves in one night.
> no 4 | b5 m1 | Beans lay at your door, and a note from Old Quince: for not sending me away.
# special:rival:bridge | ask | w-8 | -
> yes 2 | m4 | The bridge held. Under the old planks they found a child's shoe. It is thirty years old.
> no 1 | p-3 m-8 | The bridge broke with the school on it. Everybody can swim now. Three families moved away.
# special:rival:window | ask | g-70 | m-2
> yes 4 | m4 | Old Quince was seen dancing with a rake. The rake looked happy, too.
> no 4 | m-3 | Old Quince fell asleep between the beans. He was very light when they carried him home.

# special:rival:ermine | tempt | g150 | m1
> yes 4 | g-40 m-6 | The six rulers thank you for your wise words. They describe a man with a pointed beard.
> no 3 | m3 | Queen Sybil writes: come again, dear. The other one talks too smoothly.
# special:rival:monday | ask | g-90 | m-2
> yes 3 | m5 | The bell strikes seven again at six o'clock. A man in a black coat stood still and smiled.
> no 2 | m-9 | The bell has been silent for days. The town comes late to everything, and is sad about it.
# special:rival:throne | both | g-50 m4 | m-3
! Next, please! says Lucian Vane, on my throne, with my crown on his ears. The guards want fifty coins. What do I say? | |
> no 1 | g90 | A part of your gold stood at the door this morning. It had been counted, and dusted.
> yes 2 | m2 | The hall has laughed about it all day: next, please! Even the guard says it, very softly.
# special:rival:half | both | m2 | m-1
> yes 3 | m4 | Nobody has seen Lucian Vane for three days. There was dust on the seventh chair.
> no 3 | m-2 | Lucian Vane asked the postman if there was a letter for him. He asks him every year.

# special:rival:down | ask | g-100 | m-2
> no 3 | g60 m2 | Old Clapper has sent his rent for thirty years. It is mostly candle ends, and sixty coins.
# special:rival:last | tempt | g200 | m2
> yes 1 | g-80 m-6 | King Lucian has a new law: all chairs must shine, also the milking stools. You pay the polish.
> no 0 | g16 | Two men want one chair now. On the doormat lies what he has dropped: your own change.
# special:rival:judge-strong | both | g200 m8 | g100 m12
> yes 3 | m2 | The six rulers have learned a new word from you: proof. Queen Sybil has framed it.
> no 3 | m4 | Whoever waits for the king sits on a clean chair now. Two people forgot what they had wanted.
# special:rival:judge-weak | trap | m-4 | g100 m12
> yes 1 | g-80 m-5 | King Lucian has said yes to a man who sells fog. Eighty coins. The fog has already gone.
> no 3 | m4 | Whoever waits for the king sits on a clean chair now. Two people forgot what they had wanted.
# special:rival:king | both | g150 m6 | g80 m10
> yes 3 | m2 | People come from far away to see the picture of King Lucian. They bring their own laughter.
> no 3 | m2 | King Lucian's curtain still hangs out of the window. Children pay to climb down it.
# special:rival:table | gift | g200 p6 m15 | g150 p4 m18
> yes 4 | m3 | Osmund and Lucian were seen on the tower stairs. They carried a table up. It has seven legs.
> no 4 | m3 | Osmund says no to everybody now. People knock at the tower only to hear it.

# special:rival:late | tempt | g80 | m1
> yes 5 | g-60 m-2 | You have bought a goose, says a paper with your name on it. Sixty coins. Nobody can find the goose.
> no 3 | m2 | Lucian Vane has sent back a key that he had only wanted to try. It shines.
# special:rival:tell | ask | g-60 | m-1
> yes 4 | m3 | Old Quince walks without a stick again. He has given the stick to a tomato.
> no 4 | m-2 | Old Quince tells his story to the beans now. The beans are very tall this year.
# special:rival:back-key | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
# special:rival:back-sheet | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
# special:rival:back-whistle | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
# special:rival:back-knife | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
# special:rival:back-seal | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
# special:rival:back-ermine | ask | g-60 | -
> yes 2 | m3 | Everything that belongs to you is counted every evening now. The guard likes counting.
> no 3 | g-20 m-3 | Lucian Vane has shown your things to his guests at supper. They asked who the king is.
`);
