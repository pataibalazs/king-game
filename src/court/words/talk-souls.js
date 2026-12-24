// What the six of court/souls.js say before their question. How a row is written stands in court/talk.js: "^yes" and "^no"
// tell what the king has said to them in the last part of their story. The small visits between do not count, see "lessons".
TALK_TEXTS.push(`
// ---- Percival Late: what smells good is still good. What smells of cold smoke should stay in the bag
special:regular:percival-invite > (nod) I am Percival Late, the postman. I am thirty years late. | This letter asks people to a dance. It smells of roses.
special:regular:percival-order^yes > (hop) The old people danced! One of them lost his stick, and did not notice. | Now I have a letter from the last king. It smells of cold smoke.
special:regular:percival-order^no > The invitation is still in my bag. Nobody danced. | Now I have a letter from the last king. It smells of cold smoke.
special:regular:percival-warning^yes > (shake) My letter sent the cats away. I am very sorry. | Now I have a letter from an old carpenter. It smells of fresh bread.
special:regular:percival-warning^no > (nod) You kept the old order back. A cat sat on my foot and thanked me. | Now I have a letter from an old carpenter. It smells of fresh bread.
special:regular:percival-bill^yes > (nod) You gave wood for the new beam. It holds! | Today I have an old bill. It is for wine, and it smells of cold smoke.
special:regular:percival-bill^no > The old beam fell down. The warning was in my bag. | Today I have an old bill. It is for wine, and it smells of cold smoke.
special:regular:percival-hood > It is Percival, the late postman. | This letter is for Hob Axley. It smells of fresh bread.
special:regular:percival-proposal^yes > You paid the old wine bill. The wine seller has bought a very big hat. | Now I have a love letter. It smells of roses.
special:regular:percival-proposal^no > You did not pay for the old wine. Nobody was angry with me. | Now I have a love letter. It smells of roses.
special:regular:percival-doors > (shake) It is Percival. Two of my letters smelled of smoke, and both were bad. | Now people shut their doors when they see me.
special:regular:percival-island^yes > (hop) You let me deliver the love letter. They are married, and they dance! | One letter is for the small island in the river. It smells of fresh bread.
special:regular:percival-island^no > The love letter is still in my bag. The bench by the well is empty now. | One letter is for the small island in the river. It smells of fresh bread.
special:regular:percival-row^yes > (hop) You let me deliver the love letter. They are married, and they dance! | One letter is for the small island in the river. It smells of fresh bread.
special:regular:percival-row^no > The love letter is still in my bag. The bench by the well is empty now. | One letter is for the small island in the river. It smells of fresh bread.
special:regular:percival-own > It is Percival. My bag is empty now. Only one letter is left. | It is for me. I know the writing. That is why I always walked so slowly.
special:regular:percival-again > It is Percival. You did not want to read my letter to me. | I have carried it to every door in the town. It is still for me.
special:regular:percival-soles > It is Percival, the late postman. I have no letter today. | My shoes have walked for thirty years. I can feel every stone.
special:regular:percival-parcel > It is Percival. Today I have a parcel. Nobody lives there any more. | It smells of cold smoke, and it goes tick, tick, tick.

// ---- Hob Axley: his flowers know what is good for him
special:regular:hob-hedge > I am Hob Axley. I worked for the last king. I had the axe. | Please do not run away. There is no such work now, and I am glad.
special:regular:hob-hair^yes > (nod) You let me cut the hedges. They are swans, and they look happy. | People say: now cut our hair. My flowers hang down when I hear that.
special:regular:hob-hair^no > You did not let me cut the hedges. I only waved at them. | People say: then cut hair. My flowers hang down when I hear that.
special:regular:hob-bread^yes > (shake) You paid for my barber shop. Everybody ran away. I have closed it. | But bread does not run away. My flowers like bread.
special:regular:hob-bread^no > (nod) You did not send me to cut hair. I slept so well! | And bread does not run away. My flowers like bread.
special:regular:hob-doctor^yes > (nod) You let me cut the bread. The bakers sing when I come. | Now the doctor wants me too. I must tell you: I faint when I see blood.
special:regular:hob-doctor^no > You did not let me cut the bread. I hear that the table is broken. | Now the doctor wants me. I must tell you: I faint when I see blood.
special:regular:hob-truth^yes > I went to the doctor for you. I only remember the floor. | I never hurt anybody. I let them all out by the back door.
special:regular:hob-truth^no > (nod) You did not send me to the doctor. Thank you. | I never hurt anybody. I let them all out by the back door.
special:regular:hob-thanks > (hop) Percival brought me a letter! It says: my head is fine, thank you. | I never hurt anybody. I let them all out by the back door.
special:regular:hob-south^yes > (nod) You paid for the coaches. They came home, and they are all so old now! | But a king in the south writes to me. He wants me for the old work.
special:regular:hob-south^no > You did not pay for the coaches. My back door is still open. | Now a king in the south writes to me. He wants me for the old work.
special:regular:hob-garden > (nod) You did not send me away to the south. All my flowers stand up. | So I washed the old block. I put earth in it, and then more flowers.
special:regular:hob-cake > It is Hob, with the flowers. They stand up very well today. | A child has a birthday. I may cut the cake, if I am careful.
special:regular:hob-hen > It is Hob. My flowers hang down today. | The cook wants chicken soup. She says that I am the right man for it.

// ---- Brother Hush: what he shows twice in the same way is serious
special:regular:hush-roof > (This is Brother Hush, a monk. He has sworn never to speak.) | (He points at the roof. He makes himself very small.)
special:regular:hush-well^yes > (nod) (Brother Hush is back. He looks at your new roof and nods.) | (He points at the well. He holds his nose.)
special:regular:hush-well^no > (shake) (Brother Hush is back. He gives you a piece of your old roof.) | (He points at the well. He holds his nose.)
special:regular:hush-bell^yes > (Brother Hush is back. He gives you a fish from the clean well.) | (He points at the bell tower. He puts both hands on his ears.)
special:regular:hush-bell^no > (nod) (Brother Hush is back. You left the well alone. He still smells of fish.) | (He points at the bell tower. He puts both hands on his ears.)
special:regular:hush-gate^yes > (nod) (Brother Hush is back. You paid for the bell. He smiles when it rings.) | (He points at the gate. He makes big teeth with his fingers.)
special:regular:hush-gate^no > (shake) (Brother Hush is back. The bell fell down. He has a bump on his head.) | (He points at the gate. He makes big teeth with his fingers.)
special:regular:hush-store^yes > (Brother Hush is back. You shut the gate, and he shows you a sad rabbit.) | (He points at the bread store. He holds his belly and lies down.)
special:regular:hush-store^no > (nod) (Brother Hush is back. You left the gate open. A rabbit follows him.) | (He points at the bread store. He holds his belly and lies down.)
special:regular:hush-picture > (Brother Hush is back. He brings two bowls of soup and an old picture.) | (It shows two boys on the ice. One sees a crack. He says nothing.)
special:regular:hush-bowl > (Brother Hush is back. You have often not understood him.) | (He puts his empty bowl before you. He points at the road.)
special:regular:hush-word > (hop) (Brother Hush runs in. He does not point at anything.) | (He opens his mouth. Nothing comes. He tries again.)
special:regular:hush-pot > (It is Brother Hush. He has a big pot with him.) | (He turns it upside down. Nothing falls out.)
special:regular:hush-shoes > (It is Brother Hush. He looks very pleased.) | (He shows you his left shoe. He shakes his head.)

// ---- Ansgar Overway: on the water he is a master. On land he is not
special:regular:ansgar-pond > (nod) I am Ansgar Overway, the ferryman. Then they built the bridge. | Nobody needs me now. So I put my boat on wheels and looked for water.
special:regular:ansgar-street^yes > (hop) You gave me wood for oars. The pond is full of happy people! | Now I want more. My boat has wheels, so it can go through the streets.
special:regular:ansgar-street^no > (cross) You did not let me row on the pond. The ducks have it now. | But my boat has wheels, so it can go through the streets.
special:regular:ansgar-cellar^yes > (shake) You paid for my sail. I still find cheese from the market in my boat. | But it has rained, and the cellars by the river are full of water!
special:regular:ansgar-cellar^no > You did not pay for my sail. The market is still standing. | But it has rained, and the cellars by the river are full of water!
special:regular:ansgar-hill^yes > (nod) You paid for lamps and ropes. We saved all the barrels! | Now I have a new idea. My boat is faster than a horse, when it goes downhill.
special:regular:ansgar-hill^no > You did not pay for lamps and ropes. The barrels swam away. | Now I have a new idea. My boat is faster than a horse, when it goes downhill.
special:regular:ansgar-wreck > (shake) First I broke three shops, and then a cow shed. | My boat has a hole now. This never happens to me on the water.
special:regular:ansgar-bridge^yes > (nod) You let me try the hill. My boat can go again, but it does not like hills. | So the bridge must help me. It is long. Nobody needs such a long bridge.
special:regular:ansgar-bridge^no > You did not let me try the hill. My boat is still in one piece. | But the bridge is in my way. Nobody needs such a long bridge.
special:regular:ansgar-night^yes > (shake) You let me make the bridge smaller. Now there is a hole in it. | On its first day my own son walked over it. It was quicker, he said.
special:regular:ansgar-night^no > You kept the bridge whole. So I put my saw away. | On its first day my own son walked over it. It was quicker, he said.
special:regular:ansgar-flood^yes > (nod) You paid for a lamp at the landing. My son holds the rope now! | But the river is wild today. It has taken the bridge!
special:regular:ansgar-flood^no > There is no lamp at the landing. I still wait there in the dark. | But the river is wild today. It has taken the bridge!
special:regular:ansgar-home^yes > (nod) You paid me, and I brought them all over the river. | The bridge is gone. Your builders have a plan for a new one.
special:regular:ansgar-home^no > You did not pay me, and I came too late for some people. | The bridge is gone. Your builders have a plan for a new one.
special:regular:ansgar-puddle > (nod) It is Ansgar, the ferryman. It has rained all night! | There is a great puddle before the school. It is very good water.
special:regular:ansgar-stairs > It is Ansgar, the ferryman. I counted your stairs. | There are so many of them, and they are quite dry.

// ---- Tatters: whoever is good to his crows is good to him, and one can count them
special:regular:tatters-barn > (nod) I am Tatters, a scarecrow. In winter there is nobody to scare. | This crow is my only friend. Please do not tell the farmer.
special:regular:tatters-nest^yes > (nod) You let us into the barn. It is warm there, and the mice are polite. | Now my crow wants a nest in my hat. She pulls out my straw for it.
special:regular:tatters-nest^no > You did not let us into the barn. My hat was full of snow. | Now my crow wants a nest in it. She pulls out my straw for it.
special:regular:tatters-farmer^yes > (hop) You gave wood for the nest. It has two rooms! | Now the farmer wants me back. But first I must chase my crows away.
special:regular:tatters-farmer^no > You gave no wood for the nest. My left arm is quite empty now. | Now the farmer wants me back. But first I must chase my crows away.
special:regular:tatters-straw^yes > I chased the crows away for the farmer. It is so quiet now. | And look at me. I lose straw at every step.
special:regular:tatters-straw^no > (nod) You let me keep my crows. They sing at night. It is terrible. | But look at me. I lose straw at every step.
special:regular:tatters-grass > It is Tatters. I have lost nearly all my straw. | But your Hob cut the long grass for me. It is dry now, and it smells good.
special:regular:tatters-snow^yes > (hop) I am round again, and it was you who helped. | But the snow is deep now. The crows cannot find any food.
special:regular:tatters-snow^no > You did not help me with my straw. When I turn to the side, I am gone. | And the snow is deep now. The crows cannot find any food.
special:regular:tatters-tea^yes > (nod) You fed the crows. They are so fat that my arms hurt. | I never scared anybody. I waved because I was alone, and they all flew away.
special:regular:tatters-tea^no > You did not feed the crows. Now they bring me crumbs from the bakery. | I never scared anybody. I waved because I was alone, and they all flew away.
special:regular:tatters-spring > (hop) It is Tatters. Spring is here! Look how many friends I have! | The farmer saw my crows. He said: all right, then all of you.
special:regular:tatters-last > It is Tatters. There is not much left of me. My coat is nearly empty. | Look how few crows I have. They cannot hold me up.
special:regular:tatters-coin > It is Tatters. My crows found a shiny coin. | It has your face on it. They think that you look like a bird.
special:regular:tatters-spoon > It is Tatters. A crow took a silver spoon out of a boy's pocket. | The boy is called Thorn, and your crown is on the spoon.
special:regular:tatters-cat > It is Tatters. The farmer sends me his cat. | She wants to sit on my head. My crows do not like that at all.

// ---- Fern and Thorn: one asks, and the other one has a pocket
special:regular:twins-bread > I am Fern, and this is my brother Thorn. We have no parents. | @ (cross) There is nothing in my pocket! Do not look at it!
special:regular:twins-shoes^yes > (nod) You gave us bread. Thorn ate his half very fast. | @ My pocket is empty today. There is only a hole in it.
special:regular:twins-shoes^no > You looked into the pocket, and Thorn gave the spoon back. | @ My pocket is empty today. There is only a hole in it.
special:regular:twins-barn^yes > (hop) You paid for our shoes. We even sleep in them! | @ (shake) That was not me. My pocket always says peep.
special:regular:twins-barn^no > You did not pay for shoes. I have our left one on today. | @ (shake) That was not me. My pocket always says peep.
special:regular:twins-rain^yes > You let us sleep in the barn. The hen is angry with us. | @ Fern is ill! She did not sleep at all. My pocket is empty, I looked.
special:regular:twins-rain^no > You looked into the pocket. The chick is with the hen again. | @ Fern is ill! She did not sleep at all. My pocket is empty, I looked.
special:regular:twins-comb^yes > (hop) You paid for my medicine. I am well, and I am so tall now! | @ My pocket is empty. But please do not look at Fern today.
special:regular:twins-comb^no > You did not pay for medicine. The doctor in the next town helped me. | @ My pocket is empty. But please do not look at Fern today.
special:regular:twins-lady^yes > You did not look at me, and I took your gold comb. I am sorry. | @ A lady with long gloves gave me a coin. It is in my pocket.
special:regular:twins-lady^no > (nod) I gave your gold comb back. Now I comb the horses. | @ A lady with long gloves gave me a coin. It is in my pocket.
special:regular:twins-gloves > We went with Rosalind Glove. We have beds now, and we have gloves. | @ She says: pay, and nothing breaks. My pocket is full already.
special:regular:twins-sorry > It is Fern, with Thorn. The lady has not got us. | @ We took a lot from you, and you did not always see it. Here it is.
special:regular:twins-work > (nod) You did not give us to the lady. Now we want to stay with you. | @ My pocket is sewn shut. I can find everything, even when it is lost.
special:regular:twins-hands > (nod) You did not give us to the lady. Now we want to stay with you. | @ Hob says that he needs four small hands. He gave me his second hat.
special:regular:twins-apples > It is Fern, with Thorn. We only wanted to say good morning. | @ (cross) These are not your apples! They only look like it!
special:regular:twins-song > It is Fern, with Thorn. We have made a song about you. | @ My pocket is empty. I need both hands for clapping.

// ---- those who know one of the six
special:regular:nella-ferry > A man with a boat sits under my window now. He is called Ansgar. | He waits for late people too. He says that my lamp is a good lamp.
special:regular:wenna-dance > The late postman was at my house, my boy. I am asked to a dance! | Agatha wants to come too. She has been washing her feet since Monday.
`);
