// What the five of court/villains.js cost and what comes of them. How the rows are written: see court/weights.js.
// What they take from the hall, and what they are allowed to do after a yes, stands in court/villains.js.
COURT_TEXTS.push(`
# special:regular:compound-loan-1 | tempt | g150 | -
> yes 1 | m1 | In the night somebody has stuck a small red seal on something in your hall. It looks rather pretty.
> no 0 | b2 | He leaves his sandwiches here. A poor king should at least eat, he says.
# special:regular:compound-loan-2 | tempt | g200 | -
> yes 1 | m1 | There is a small red seal in your hall again. The cook tried to scratch it off. It scratched back.
> no 0 | w2 | He taps your chest for goodbye. A board falls off, and it is good wood.
# special:regular:compound-interest-1 | both | g-30 | -
> no 0 | g-10 | He carries it out past everybody. The porter is paid out of your chest.
# special:regular:compound-interest-2 | both | g-40 | -
> no 0 | g-10 | Something goes down the stairs, bump, bump. It has a small red seal on it.
# special:regular:compound-interest-3 | both | g-50 | -
> no 0 | g-10 | He takes it under his arm. He is much stronger than his feet.
# special:regular:compound-interest-4 | both | g-50 | -
> no 0 | g-10 | He blows the dust off it for you. Then it is gone.
# special:regular:compound-robbed | both | g-80 | -
> no 0 | g-10 | He puts a chain on it before he takes it along. He looks at the window twice.
# special:regular:compound-all | ask | g-220 m4 | g-50
> yes 0 | - | The small red seals come off. What was gone stands in its place again.
> no 0 | - | The small sum goes with him. The large sum stays. It has done that every time so far.
# special:regular:compound-slippers | both | w-3 m1 | -
> yes 3 | g20 | Mr. Compound has forgotten his purse on the footstool. He did not count that.
> no 0 | g-10 | He falls over, very slowly, onto your lamp. For the fall he asks nothing.
# special:regular:compound-beans | ask | g-20 m2 | -
> no 2 | b-3 | The bean of Mr. Compound was in your pantry. It has asked the other beans for interest.
# special:regular:compound-sale | both | g-300 m6 | -
> yes 0 | - | Four men carry everything back. The king gets up from his barrel, and pats it once.
> no 0 | g-10 | Looking at it costs a small fee. You have looked twice.

# special:regular:vesper-door | tempt | m3 | -
> yes 2 | m-5 | The baker came to say good morning. Somebody at the door told him that it was not. The dog growled.
> no 0 | g10 | You hold the door for an old woman. She thinks you are the porter, and tips you.
# special:regular:vesper-letters | tempt | m3 | -
> yes 3 | g-50 | A neighbour writes: as you wish, then we are no longer friends. He wants his fifty coins back.
> no 1 | g30 | You wrote the letter yourself, with two blots. The neighbour has sent you money for a new pen.
# special:regular:vesper-queue | tempt | m3 | -
> yes 1 | p-2 m-4 | A fishwife was sent home at your gate, after a walk of three days. She took her brother along.
> no 0 | b4 | Whoever smells of fish has brought fish. It is still warm.
# special:regular:vesper-count | tempt | g20 | -
> yes 2 | g-80 | The chest has been counted. Everything is there, Mr. Silk says, except for what is not. The dog growled.
> no 1 | g20 | You counted until midnight. Behind the chest lay a small heap that somebody had already put aside.
# special:regular:vesper-papers | tempt | m3 | -
> yes 2 | w-8 m-3 | One of the small papers was the wood behind the mill. It belongs to a Mr. Silk now.
> no 0 | w5 | You read them. One is about your own firewood. It stays yours.
# special:regular:vesper-crown | trap | m2 | -
> yes 1 | g-40 m-6 | On Monday the people bowed to Mr. Silk. He forgot to say that he was not the king.
> no 0 | g15 | You scratch the mark. A small stone falls out of the crown. The jeweller pays for it.
# special:regular:vesper-sit | trap | m-8 | -
> yes 0 | g-20 | He sits down on your step. It fits him. The next guest bows, but not to you.
> no 0 | g10 | He bows so low that his collar creaks. A coin falls out of it. It has your face on it.
# special:regular:vesper-mirror | both | m1 | g90 m5
> yes 2 | g-50 | Somebody has bought a new collar. The bill was among your small papers.
> no 0 | - | In his collar they find a good deal of gold, two letters, and the key of your pantry.
# special:regular:vesper-steps | both | g-30 m-2 | g70 m8
> yes 0 | - | You go back to the end of the queue. It is quite nice there. People talk.
> no 0 | - | The dog gets up first. Then the guard. Then Mr. Silk, and quite quickly.
# special:regular:vesper-pillow | tempt | m3 | -
> yes 1 | g-20 | There was a purse under your pillow. Now there is only the warm place.
> no 0 | b-2 | He is so hurt that he eats your breakfast for you.
# special:regular:vesper-soup | tempt | b3 m2 | -
> yes 2 | b-7 | Mr. Silk has decided that you were not hungry on Monday, either.
> no 0 | b2 | He gives back the bowl. There was a second one behind his back.

# special:regular:pinch-coats | trap | g-50 | -
? g-50 m5 | -
> yes 2 | m-2 | Miss Pinch was seen in the town with a new hat. There is a bird on it. The children carried the box.
> no 0 | b-3 | The smallest one looks at your bread. The cook cannot bear it. She fills three pockets.
# special:regular:pinch-shoes | trap | g-60 | -
? g-60 m5 | -
> yes 2 | m-2 | The hat of Miss Pinch has an upper floor now. A child walks behind it and holds it.
> no 1 | w-2 | Three pairs of wet feet stood at your stove tonight. Somebody had put on two more logs for them.
# special:regular:pinch-bread | both | g-60 | b-6 m6
? g-60 m5 | -
> yes 2 | m-2 | Miss Pinch had to go in sideways at the hat shop. She came out with a larger one.
> no 0 | - | Three children eat, and nobody rings a bell. When she goes they do not look up.
# special:regular:pinch-roof | trap | g-70 | -
? g-70 m5 | -
> yes 2 | m-3 | It still rains on three small beds. It does not rain on Miss Pinch. Nothing gets past that hat.
> no 0 | w-3 | On the stairs a child asks for three boards. The guard has some that nobody needs.
# special:regular:pinch-choir | trap | g-80 | -
? g-80 m5 | -
> yes 2 | m-3 | A pigeon lives on the hat of Miss Pinch now. It has a better coat than the children.
> no 0 | b-3 | They stop at once. Then one of them sings for the cook, and gets something for it.
# special:regular:pinch-leave | both | g-50 | b-4 m7
? g-50 m5 | -
> yes 2 | m-2 | Miss Pinch counted to three on the market again. Two people paid. The hat grew.
> no 0 | - | She goes. Three children stand where they stood. The cook is cutting bread already.
# special:regular:pinch-grand | trap | g-120 m-5 | -
? g-120 m8 | -
> yes 0 | - | By the evening her picture hangs in your hall. There was only room for the hat.
> no 0 | g20 | Her box falls down and breaks. The children pick up every coin, and bring them to you.
# special:regular:pinch-street | trap | g-50 m-2 | b-4 m7
? g-50 m3 | -
> yes 0 | - | The sign is up. It is larger than the street.
> no 0 | - | The wind takes the hat. She runs after it. Three children stay, and ask about soup.
# special:regular:pinch-song | trap | g-20 | -
? g-20 m2 | -
> yes 0 | - | They stop after the second verse, and bow. They have practised the bow most of all.
> no 0 | b-2 | All nine verses. In the eighth your cook begins to cry, and cuts a loaf.
# special:regular:pinch-cake | trap | g-30 | -
? g-30 m3 | -
> yes 1 | m-2 | Miss Pinch has told the children about the cake. It took her two pieces.
> no 0 | b-2 | Three children tell the cook what cake is, as far as they know. She shows them.
# special:regular:pinch-kids | gift | m4 | m-1
> no 0 | b-1 | Then the cushion goes to the dog. He eats it. He had known the hat.
# special:regular:pinch-kids-2 | ask | b-4 m4 | -
> yes 1 | g30 | They have found the guard. He was asleep in the oven house, on thirty coins that nobody had missed.
> no 1 | b-4 | They looked for him all the same. He was found in the pantry, by all three, for a whole night.

# special:regular:crabbe-laugh | tempt | g10 | -
> no 0 | b3 | Somebody in the queue laughs out loud. It is the baker, and he hands round his basket.
# special:regular:crabbe-chimney | tempt | g10 | -
> no 2 | w4 | The people with the crooked chimneys have sent you wood. It is crooked, too.
# special:regular:crabbe-sing | tempt | g10 | -
> no 1 | g20 | Somebody sang under your window for no reason at all. A coach stopped and threw coins.
# special:regular:crabbe-lamps | tempt | g10 | -
> no 1 | p2 | Two people came through the dark last night. They had seen the lights in the windows.
# special:regular:crabbe-late | tempt | g10 | -
> no 1 | b3 | The milkman came too late, and the baker too early. They met at your door, and had breakfast.
# special:regular:crabbe-whistle | tempt | g10 | -
> no 0 | w2 | A carpenter whistles on the stairs, mends the railing, and leaves two boards.
# special:regular:crabbe-stairs | tempt | g10 | -
> no 0 | g10 | A boy slides down your railing, and loses three coins and no time at all.
# special:regular:crabbe-kings | trap | g-60 m-6 | m12
> yes 0 | - | He hangs it above the others. Then he looks at your chair, and writes down a number.
> no 0 | p2 | He looks for a law against a no. There is none. He takes down his papers, one by one.
# special:regular:crabbe-repeal | both | m9 | g20 m-3
> yes 0 | - | He takes down every paper, and folds it. Outside somebody tries a small laugh.
> no 0 | - | The papers stay. He is so glad that he fines the queue for standing.
# special:regular:crabbe-crooked | both | g-40 m-2 | m12
> yes 0 | - | You sit straight now. It is very uncomfortable, and it is correct.
> no 0 | p2 | He turns every page. What does a no cost? He goes home to look, and stays there.
# special:regular:crabbe-free | ask | w-3 m4 | -
> yes 2 | g20 | Judge Crabbe sits on his roof and looks at his crooked smoke. He has paid himself a fine, and sent it to you.
> no 0 | b-2 | He sits on the stairs, out of order for a while. The cook brings him something.

# special:regular:magpie-spoons | both | m2 | -
> yes 2 | g-20 | On Thursday at nine the small spoons were gone. A card hangs on the hook: with compliments.
> no 2 | g-70 | All the spoons are gone, also the one out of your soup. The soup was still moving.
# special:regular:magpie-buttons | both | m2 | -
> yes 1 | g-10 m4 | The guard salutes with one hand now, and holds his trousers with the other. The whole town came to look.
> no 1 | g-70 | The buttons of the guard are gone, and his helmet, and his sword. He says that he was not asleep.
# special:regular:magpie-cloth | both | m1 | -
> yes 3 | g40 m2 | The cloth hangs behind you again. It is washed and ironed, and there were forty coins in the fold.
> no 1 | g-50 m-3 | Where the large cloth was hangs a feather. It is a very good feather.
# special:regular:magpie-lock | ask | g-40 | -
> yes 3 | g80 | Somebody worked on your new lock for a whole hour. Then he went home, and forgot his purse.
> no 2 | g-60 | Your lock said good evening to somebody. There is no card this time. So it was not her.
# special:regular:magpie-shoe | gift | m2 | -
> yes 2 | m4 b2 | Your left shoe is back. It is polished, and there is a small cake in it.
> no 2 | g-30 | Both shoes are gone, and the stockings, and the stool that you were looking for them with.
# special:regular:magpie-compound | both | m2 | -
> yes 1 | g30 m3 | Everything with a red seal stands in its place again. A card hangs on it: with compliments.
> no 1 | g-30 | Mr. Compound has sent a bill. It is for dusting what he took from you.
# special:regular:magpie-glove | both | m2 | -
> yes 1 | g130 | A tin stands on your table. On it is written: for nothing. It is full, and Miss Glove sleeps badly.
> no 1 | g-30 | Miss Glove was so happy this week that nothing happened to your best window. It cost thirty coins.
# special:regular:magpie-pinch | both | m2 | -
> yes 1 | b-3 m6 | In the morning three children sat on the carpet. A card hung round the smallest neck: with compliments.
> no 1 | g-30 | Miss Pinch has a hat with a feather now. Your lamp is gone. Somebody is a little cross with you.
# special:regular:magpie-royal | gift | m4 | -
> yes 1 | g60 | Somebody sits in your window. All that she ever took lies on the sill, polished, and counted twice.
> no 1 | g-30 | The best window has been cleaned from the outside, and it is empty. The handle is gone.
# special:regular:magpie-crown | both | - | -
> yes 1 | g90 m5 | The crown is still there. Beside it lies all that she ever took from you, polished.
> no 1 | g-60 m-4 | You wake up with a crown of folded paper. Inside it says: with compliments. It fits.
# special:regular:magpie-swap | both | g-200 m5 | -
> yes 0 | - | She puts it on your head herself. It is warm. She has slept in it.
> no 0 | w-2 | It rains in. They dry your crown over the fire. One corner of it stays brown.
# special:regular:magpie-beam | both | m1 | -
> yes 1 | g60 | Somebody without manners came over the roofs last night. He left without his sack.
> no 1 | g-60 | Somebody without manners was here last night. From above somebody watched, and sighed.
# special:regular:magpie-dust | ask | b-2 m3 | -
> no 0 | g-10 | She whistles to the pigeons. They discuss it over your chair.

# special:regular:nella-fined | ask | g-20 m4 | -
> yes 2 | m2 | The lamp by the sea burns on, with a paper on it. Judge Crabbe has stamped it: a question, but paid.
> no 1 | w-2 m-4 | Nella has paid with her chair. Now she stands at the window, and somebody has brought her two logs.
# special:regular:hollow-pity | tempt | g40 m-3 | -
> no 1 | p2 | Late at night one man laughed behind a closed shutter. Two people moved in next door, to hear it again.
# special:regular:jory-sorted | both | g-30 m1 | -
? g-30 m3 | -
> yes 1 | m2 | It was true, for once. Mr. Silk has a small table at your gate, and a plate on it.
> no 0 | g10 | He shows you the plate. You empty it. It is the first honest thing Jory ever did.
# special:regular:glove-robbed | trap | g-90 | -
? g-90 m3 | -
> yes 2 | m-2 | Miss Glove has a new tin. It has a lock, and your name on it.
> no 1 | g-20 | Something has happened to a window at last. It was a small one. She was not at her best.
`);

// Three mornings of every law of Judge Crabbe: name -> [days after the yes, the change, what is told].
const CRABBE_MORNINGS = {
  laugh: [[1, 'g30', 'Nineteen people laughed on Sunday, and paid. Three of them laughed at the bill, and paid again.'], [2, 'g30 m-4', 'The puppet player plays the sad pieces now. They cost nothing.'], [3, 'g20 m-3', 'People laugh at home now, into a pillow. The pillows have not been fined yet.']],
  chimney: [[1, 'g40', 'Eleven crooked chimneys have paid. The twelfth one was a tree.'], [2, 'g30 w-3', 'The people pull their chimneys straight with ropes. Some houses came along.'], [3, 'g20 m-5', 'All chimneys stand straight. The storks have flown round once, and flown on.']],
  sing: [[1, 'g40', 'A choir has paid by the head. The basses paid double, because they are longer.'], [2, 'g30 m-4', 'The cobbler was caught humming. He said that it was his shoe.'], [3, 'g20 p-2', 'The two lute players have left. They took the tune along.']],
  lamps: [[1, 'g40', 'Forty lamps have been fined. The moon got a written warning.'], [2, 'g30 m-4', 'It is dark by six. Two neighbours shook hands, and it was the same neighbour.'], [3, 'g20 p-2', 'A family has moved to a town where one can see the stairs.']],
  late: [[1, 'g40', 'The whole market was late, because everybody stood in the queue for being early.'], [2, 'g30 m-4', 'The people walk in circles before every door until it strikes.'], [3, 'g20 m-3', 'The clock was slow. It has paid.']],
  whistle: [[1, 'g40', 'Six men have paid for whistling. The kettle says that it did not know.'], [2, 'g30 m-4', 'The shepherd waves at his dog now. The dog waves back. The sheep are gone.'], [3, 'g20 m-3', 'The wind whistles round the tower. Judge Crabbe stands below it, with a bill.']],
  stairs: [[1, 'g40', 'Whoever took two steps at once has paid for both.'], [2, 'g30 m-4', 'An old man lives on the third stair now. He is not sure if he may go on.'], [3, 'g20 p-1', 'A child was measured for jumping. The family has jumped to the next town.']],
};
