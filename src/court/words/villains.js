// What the five of court/villains.js cost and what comes of them. How the rows are written: see court/weights.js.
// What they take from the hall, and what they are allowed to do after a yes, stands in court/villains.js.
COURT_TEXTS.push(`
# special:regular:compound-loan-1 | tempt | g150 | -
> yes 1 | m1 | You took gold from Mr. Compound. In the night somebody put a red seal on one of your things.
> no 0 | b2 | He leaves his sandwiches here. A poor king should eat, he says.
# special:regular:compound-loan-2 | tempt | g200 | -
> yes 1 | m1 | You took gold from Mr. Compound. There is a red seal in your hall again, and it does not come off.
> no 0 | w2 | He knocks on your empty chest to say goodbye. A board falls off, and it is good wood.
# special:regular:compound-interest-1 | both | g-30 | -
> no 0 | g-10 | He carries it out past everybody, and you pay the porter.
# special:regular:compound-interest-2 | both | g-40 | -
> no 0 | g-10 | He carries it down the stairs, bump, bump. You pay for the broken step.
# special:regular:compound-interest-3 | both | g-50 | -
> no 0 | g-10 | He takes it under his arm, and you pay for the blanket.
# special:regular:compound-interest-4 | both | g-50 | -
> no 0 | g-10 | He blows off the dust, and takes it away. You pay the porter.
# special:regular:compound-robbed | both | g-80 | -
> no 0 | g-10 | He puts a chain on it, and takes it away. You pay for the chain.
# special:regular:compound-all | ask | g-220 m4 | g-50
> yes 0 | - | The red seal comes off. Everything that he took stands in its place again.
> no 0 | - | He takes the interest, and goes. You still owe him everything.
# special:regular:compound-slippers | both | w-3 m1 | -
> yes 3 | g20 | You gave Mr. Compound wood for a footstool. He was so happy that he sent you some gold.
> no 0 | g-10 | He falls over, very slowly, onto your best lamp.
# special:regular:compound-beans | ask | g-20 m2 | -
> no 2 | b-3 | You did not want Mr. Compound's riddle. His bean lay in your pantry, and three loaves are gone.
# special:regular:compound-sale | both | g-300 m6 | -
> yes 0 | - | Four men carry everything back. The king gets up from his barrel.
> no 0 | g-10 | You looked at your throne for a long time. That costs a little, too.

# special:regular:vesper-door | tempt | m3 | -
> yes 2 | m-5 | You gave Mr. Silk your door. He sent the baker away, and people are angry. Every dog growls at him.
> no 0 | g10 | You open the door for an old woman. She thinks that you are the porter, and pays you.
# special:regular:vesper-letters | tempt | m3 | -
> yes 3 | g-50 | You let Mr. Silk answer your letter. He was rude to your neighbour, who wants his gold back now.
> no 1 | g30 | You wrote to your neighbour yourself. He liked your letter, and sent you some gold.
# special:regular:vesper-queue | tempt | m3 | -
> yes 1 | p-2 m-4 | You let Mr. Silk choose your guests. He sent a fishwife home. She and her brother left the town.
> no 0 | b4 | You let them all in. The woman who smells of fish has brought you some.
# special:regular:vesper-count | tempt | g20 | -
> yes 2 | g-80 | You gave Mr. Silk the key of your chest. He counted your gold, and now a lot of it is gone.
> no 1 | g20 | You counted your gold yourself. Behind the chest you found coins that somebody had hidden.
# special:regular:vesper-papers | tempt | m3 | -
> yes 2 | w-8 m-3 | You signed Mr. Silk's papers and did not read them. Your best trees belong to him now.
> no 0 | w5 | You read them. One of them gives him your firewood. You keep it.
# special:regular:vesper-crown | trap | m2 | -
> yes 1 | g-40 m-6 | You let Mr. Silk wear your crown. The people bowed to him, and he said that he was the king.
> no 0 | g15 | You keep it on. A small loose stone falls out, and the jeweller buys it.
# special:regular:vesper-sit | trap | m-8 | -
> yes 0 | g-20 | He sits down on your step. The next guest bows, but not to you.
> no 0 | g10 | He bows so low that some coins fall out of his collar. They were yours.
# special:regular:vesper-mirror | both | m1 | g90 m5
> yes 2 | g-50 | You let Mr. Silk stay. He bought a new golden collar, and you paid for it.
> no 0 | - | The guard looks into his collar, and finds your gold and the key of your pantry.
# special:regular:vesper-steps | both | g-30 m-2 | g70 m8
> yes 0 | - | You pay, and stand in your own queue. It is quite nice there. People talk.
> no 0 | - | The guard gets up first, and then the whole queue. Mr. Silk runs.
# special:regular:vesper-pillow | tempt | m3 | -
> yes 1 | g-20 | You let Mr. Silk warm your bed. Your purse was under the pillow, and now it is lighter.
> no 0 | b-2 | He is hurt, and eats your breakfast for you.
# special:regular:vesper-soup | tempt | b3 m2 | -
> yes 2 | b-7 | You let Mr. Silk decide what you eat. He decided that you were not hungry, and ate it himself.
> no 0 | b2 | He gives back the bowl. He had bread for himself behind his back.

# special:regular:pinch-coats | trap | g-50 | -
? g-50 m5 | -
> yes 2 | m-2 | You gave Miss Pinch gold for three coats. The children have no coats, but she has a new hat.
> no 0 | b-3 | The cook cannot look at it any more. She gives your bread to the children.
# special:regular:pinch-shoes | trap | g-60 | -
? g-60 m5 | -
> yes 2 | m-2 | You gave Miss Pinch gold for shoes. The children still have holes in theirs. Her hat is higher now.
> no 1 | w-2 | You gave Miss Pinch no gold for shoes. The children dried their wet feet at your stove.
# special:regular:pinch-bread | both | g-60 | b-6 m6
? g-60 m5 | -
> yes 2 | m-2 | You gave Miss Pinch gold and no bread. She went to the hat shop, and the children had to wait outside.
> no 0 | - | Three children eat. When Miss Pinch goes, they do not look up. They stay here.
# special:regular:pinch-roof | trap | g-70 | -
? g-70 m5 | -
> yes 2 | m-3 | You gave Miss Pinch gold for a roof. It still rains on the children. It never rains on her new hat.
> no 0 | w-3 | One child asks the guard for some boards, and mends the roof himself.
# special:regular:pinch-choir | trap | g-80 | -
? g-80 m5 | -
> yes 2 | m-3 | You gave Miss Pinch gold for the song. A pigeon lives on her hat now, and the children freeze.
> no 0 | b-3 | They stop. Then one of them sings for the cook, and she gives them all bread.
# special:regular:pinch-leave | both | g-50 | b-4 m7
? g-50 m5 | -
> yes 2 | m-2 | You paid Miss Pinch, so she did not go. She bought a bigger hat.
> no 0 | - | She goes. The three children stay here. The cook is already cutting bread.
# special:regular:pinch-grand | trap | g-120 m-5 | -
? g-120 m8 | -
> yes 0 | - | Her picture hangs in your hall now. The children must sweep the new house.
> no 0 | g20 | Her box falls down and breaks. The children pick up the coins, and give them to you.
# special:regular:pinch-street | trap | g-50 m-2 | b-4 m7
? g-50 m3 | -
> yes 0 | - | The sign is up. It is bigger than the street, and the children must hold it.
> no 0 | - | The wind takes her hat, and she runs after it. The three children stay here, and eat.
# special:regular:pinch-song | trap | g-20 | -
? g-20 m2 | -
> yes 0 | - | They stop after the second verse. Miss Pinch counts the gold, and thinks of hats.
> no 0 | b-2 | They sing all nine verses. Your cook cries, and cuts some bread for them.
# special:regular:pinch-cake | trap | g-30 | -
? g-30 m3 | -
> yes 1 | m-2 | You gave Miss Pinch gold for a cake. She ate it alone, and the children watched.
> no 0 | b-2 | The cook shows the children what a cake is. They eat all of it.
# special:regular:pinch-kids | gift | m4 | m-1
> no 0 | b-1 | The dog gets the cushion, and eats it. After that he still wants his supper.
# special:regular:pinch-kids-2 | ask | b-4 m4 | -
> yes 1 | g30 | You gave the children bread, and they found the guard. He slept on a bag of lost gold.
> no 1 | b-4 | You gave the children no bread. They found the guard in your pantry, and stayed there with him.

# special:regular:crabbe-laugh | tempt | g10 | -
> no 0 | b3 | Somebody in the queue laughs. It is the baker, and he gives you some bread.
# special:regular:crabbe-chimney | tempt | g10 | -
> no 2 | w4 | You did not sign the law about chimneys. The people sent you some wood. It is crooked.
# special:regular:crabbe-sing | tempt | g10 | -
> no 1 | g20 | You did not forbid singing. A coach stopped to listen, and the guests threw coins to you.
# special:regular:crabbe-lamps | tempt | g10 | -
> no 1 | p2 | You did not forbid lamps. Two people saw the light in the night, and came to live here.
# special:regular:crabbe-late | tempt | g10 | -
> no 1 | b3 | You did not sign the law about being late. The milkman was late again, and brought you bread.
# special:regular:crabbe-whistle | tempt | g10 | -
> no 0 | w2 | A carpenter whistles on your stairs. He mends them, and leaves some boards.
# special:regular:crabbe-stairs | tempt | g10 | -
> no 0 | g10 | A rich man slides down your railing. He loses some coins, and does not mind.
# special:regular:crabbe-kings | trap | g-60 m-6 | m12
> yes 0 | - | He hangs it above all the others. You are the first who has to pay.
> no 0 | p2 | He finds no law against a no. So he takes down his papers, one by one.
# special:regular:crabbe-repeal | both | m9 | g20 m-3
> yes 0 | - | He takes down his papers. Outside somebody tries a small laugh.
> no 0 | - | He is so happy that he makes your whole queue pay, for standing.
# special:regular:crabbe-crooked | both | g-40 m-2 | m12
> yes 0 | - | You sit straight now. It hurts, but it is the law.
> no 0 | p2 | He turns every page, and finds nothing. He goes home, and takes his papers along.
# special:regular:crabbe-free | ask | w-3 m4 | -
> yes 2 | g20 | You gave Judge Crabbe wood for his crooked chimney. He made himself pay for it, and sent you gold.
> no 0 | b-2 | He sits on your stairs, and is sad. The cook brings him some bread.

# special:regular:magpie-spoons | both | m2 | -
> yes 2 | g-20 | You let the Magpie steal your spoons. She only took the small ones, as she had said.
> no 2 | g-70 | You told the Magpie no. She took all your spoons, even the one in your soup.
# special:regular:magpie-buttons | both | m2 | -
> yes 1 | g-10 m4 | You let the Magpie steal your guard's buttons. He holds his trousers now, and the town laughs.
> no 1 | g-70 | You told the Magpie no. She took the buttons of your guard, his helmet and his sword.
# special:regular:magpie-cloth | both | m1 | -
> yes 3 | g40 m2 | You let the Magpie steal the cloth behind your throne. It is back, it is clean, and gold fell out of it.
> no 1 | g-50 m-3 | You told the Magpie no. The cloth behind your throne is gone. Only a feather hangs there.
# special:regular:magpie-lock | ask | g-40 | -
> yes 3 | g80 | You bought a lock from the Magpie. A thief tried to open it all night. He forgot his purse here.
> no 2 | g-60 | You did not buy the Magpie's lock. Another thief came last night. He did not ask first.
# special:regular:magpie-shoe | gift | m2 | -
> yes 2 | m4 b2 | You let the Magpie steal your left shoe. She brought it back, with some cake in it.
> no 2 | g-30 | You told the Magpie no. She took both your shoes, and the chair that you sat on.
# special:regular:magpie-compound | both | m2 | -
> yes 1 | g30 m3 | You sent the Magpie to Mr. Compound. All your things stand in their place again.
> no 1 | g-30 | You did not send the Magpie to Mr. Compound. He keeps your things, and you must pay for the dusting.
# special:regular:magpie-glove | both | m2 | -
> yes 1 | g130 | You sent the Magpie to Rosalind Glove. The tin with your gold stands on your table now.
> no 1 | g-30 | You did not send the Magpie to Rosalind Glove. One of your windows broke, and it was not cheap.
# special:regular:magpie-pinch | both | m2 | -
> yes 1 | b-3 m6 | You sent the Magpie to Miss Pinch. In the morning three children sat on your stairs. They stay here now.
> no 1 | g-30 | You did not send the Magpie to Miss Pinch. She was cross with you, and took your lamp.
# special:regular:magpie-royal | gift | m4 | -
> yes 1 | g60 | You let the Magpie live in your window. She brought back all that she ever took from you.
> no 1 | g-30 | You did not want the Magpie in your window. She took the handle of the window along.
# special:regular:magpie-crown | both | - | -
> yes 1 | g90 m5 | You told the Magpie that she may have your crown. Now she does not want it, and lives in your window.
> no 1 | g-60 m-4 | You told the Magpie no. Your crown is gone. She left you one of paper, and it fits.
# special:regular:magpie-swap | both | g-200 m5 | -
> yes 0 | - | She puts the crown on your head. It is warm. She slept in it.
> no 0 | w-2 | It rains through the roof. You must dry your paper crown over the fire.
# special:regular:magpie-beam | both | m1 | -
> yes 1 | g60 | You let the Magpie send a thief away. He ran so fast that he lost his sack.
> no 1 | g-60 | You told the Magpie to leave the other thief alone. He robbed you, and she watched.
# special:regular:magpie-dust | ask | b-2 m3 | -
> no 0 | g-10 | The pigeons hear it. They sit down over your chair.

# special:regular:nella-fined | ask | g-20 m4 | -
> yes 2 | m2 | You paid for Nella's lamp, and it still burns by the sea. Many people walk there to see it.
> no 1 | w-2 m-4 | You did not pay for Nella's lamp. She sold her chair for it, and you sent her some wood.
# special:regular:hollow-pity | tempt | g40 m-3 | -
> no 1 | p2 | You did not sell Hollow the last laughter. Two people heard it at night, and came to live here.
# special:regular:jory-sorted | both | g-30 m1 | -
? g-30 m3 | -
> yes 1 | m2 | You gave Jory some gold, and for once he told the truth. Mr. Silk may not take coins at your gate now.
> no 0 | g10 | Jory shows you the plate of Mr. Silk at your gate. You take the coins.
# special:regular:glove-robbed | trap | g-90 | -
? g-90 m3 | -
> yes 2 | m-2 | You paid Rosalind Glove for a new tin. It has a good lock, and your name is on it.
> no 1 | g-20 | You did not pay Rosalind Glove. A small window broke. She was not at her best.
`);

// Three mornings of every law of Judge Crabbe: name -> [days after the yes, the change, what is told].
const CRABBE_MORNINGS = {
  laugh: [[1, 'g30', "You signed Judge Crabbe's law about laughing. Many people laughed on Sunday, and had to pay you."], [2, 'g30 m-4', 'Nobody may laugh on Sundays now. The puppet player only plays sad pieces.'], [3, 'g20 m-3', 'Because of your law people laugh at home, into a pillow.']],
  chimney: [[1, 'g40', "You signed Judge Crabbe's law about chimneys. Everybody with a crooked one had to pay you."], [2, 'g30 w-3', 'Because of your law people pull at their chimneys. Some broke, and you sent wood for them.'], [3, 'g20 m-5', 'All chimneys stand straight now. The storks do not like them, and flew away.']],
  sing: [[1, 'g40', "You signed Judge Crabbe's law about singing. A whole choir had to pay you."], [2, 'g30 m-4', 'The cobbler hummed at work, and had to pay. He said that it was his shoe.'], [3, 'g20 p-2', 'Nobody may sing here any more. So two musicians left the town.']],
  lamps: [[1, 'g40', "You signed Judge Crabbe's law about lamps. Every house with a light had to pay you."], [2, 'g30 m-4', 'It is dark in the streets because of your law. Two neighbours fell over the same dog.'], [3, 'g20 p-2', 'Nobody may have a lamp in the window at night. So two people moved away.']],
  late: [[1, 'g40', "You signed Judge Crabbe's law about being late. The whole market had to pay you."], [2, 'g30 m-4', 'Nobody dares to be early or late. People walk round their own houses, and wait.'], [3, 'g20 m-3', 'The town clock was slow. Judge Crabbe made it pay, too.']],
  whistle: [[1, 'g40', "You signed Judge Crabbe's law about whistling. Six men and a kettle had to pay you."], [2, 'g30 m-4', 'The shepherd may not whistle for his dog now. He waves, and the sheep are gone.'], [3, 'g20 m-3', 'The wind still whistles round the tower. Judge Crabbe stands below, and shouts at it.']],
  stairs: [[1, 'g40', "You signed Judge Crabbe's law about stairs. Everybody who jumped had to pay you."], [2, 'g30 m-4', 'An old man stands on the third step. He does not know if he may go on.'], [3, 'g20 p-1', 'A boy jumped down the stairs, and had to pay. He lives with his aunt in the next town now.']],
};
