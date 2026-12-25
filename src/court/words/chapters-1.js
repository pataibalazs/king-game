// What the chapters of the stories cost, first half. How a row is written stands at the top of weights.js.
// The first news and the next chapter are older than these rows, so the new words only add what is at stake.
COURT_TEXTS.push(`
# house-street | ask | w-13 p5 m1 | m-2
! The cousins sleep on top of each other. May I build houses for them? I need a lot of wood. |  |
> no 3 | w-4 | You gave the nine cousins no houses. They sawed the king's bench into nine chairs.
# hen-egg | ask | w-11 g40 m1 | b-3 m-1
! The hen Pip has laid a GOLDEN egg! May I build her a warm coop? I need wood for it. |  |
# hen-title | both | m3 b-6 | b3 m-2
! The whole village loves her! May Pip be a duchess? A duchess eats only the best bread, of course. |  |
# hen-gang | ask | b-10 m1 | b-6 m-2
! Pip and her gang ate the whole market! May I lure them home with your bread? |  |
# map-door | ask | w-10 m3 | m-2
! My old map leads to a little door in a hill! A stream is in the way. May I have wood for a bridge? |  |
> no 4 | g15 | Brother Ambrose got no bridge to the little door. So he painted it. Everybody wants to buy the picture.
# map-treasure | both | w-6 m6 p1 | g70 m-2
! The gold in the hill belonged to a forgotten king. Shall we give it to the village? I need wood for the carts. |  | All of it for the crown, then. How... royal.
# map-sold | ask | g-50 m2 | m-1
! Now this dusty map can be yours, my dearest customer! Will you buy it? It costs a good bit of gold. |  | Then I will sell it to the king next door.
> no 3 | g-30 | You did not buy the dusty map. The king next door did, and got lost. Your guards had to look for him.
# forest-boots | ask | g-50 m2 | b-5 m-1
! The squirrels sleep in my boots! Will you pay for young trees? They also stop the wind. |  |
> no 0 | - | No trees were planted. Nothing stopped the wind, and it flattened a wheat field.
# forest-grown | tempt | w14 | m1
! The forest is thicker than my beard! Shall I cut some wood for you? Only the big trees that stop the wind. |  |
> yes 3 | m-14 b-5 | You let Woody cut the big trees. The wind came through and took forty shirts and a cake.
> no 0 | b5 | The young forest may grow on. It said thank you with a lot of mushrooms.
# stranger | ask | b-4 m1 | m-2
! May I sleep in your stable and have some bread and soup? I am afraid I cannot pay. |  |
> no 2 | g-18 | You sent the wet stranger away. He told every traveller about it, and they all drove past.
# stranger-prince | gift | g50 m3 p2 | m-3
! I am Prince Leander! Seven castles sent me away, but you did not. Shall we be friends? |  |
> no 3 | g-15 | You did not want Prince Leander as a friend. Now he sells your soup at the border. Even your guards buy it.
# stranger-envoy | ask | b-11 m1 | g-60
! My prince is very cross with you. Will you send him fresh bread to say sorry? If not, he may ask for tolls. |  |
# mira | ask | g-30 m1 | m-2
! Something big snores in the hills! Will you pay your guards to go and look? |  |
> no 0 | b-4 | The hills snore louder now. Tired sheep give no milk, so there is no cheese.
# dragon-cold | ask | b-10 m3 | m-2
! It is a dragon! A tiny one, with a terrible cold. May I bring it some warm bread? |  |
> no 0 | b-5 | Somebody in the hills sneezed. A whole field of wheat is toast now, without butter.
# dragon-smoke | ask | b-9 w-2 m1 | w-10
! The dragon has a cold. It burned down the wood store! May I cook it a big soup, with bread and firewood? |  |
> no 0 | - | The dragon got no soup. It sneezed again, and more of the wood burned.
# dragon-gift | both | g70 | m4
! The dragon wants to thank you with its bed of gold! Then it must sleep on cold stone. Will you take the gold? |  |
> yes 3 | w-8 m-1 | You took the dragon's gold bed. Now it has a cold again. It sneezed, and we have one barn less.
> no 2 | g-20 | You let the dragon keep its gold, so Mira hugged it. She needs a new coat and new eyebrows.
# tilda | ask | w-9 m2 | b-5 m-1
! Then the wind came and broke a sail of my mill! May I have wood for a new one? |  |
# mill-flour | both | b11 | m2
! My mill turns day and night, and nobody can sleep. Shall it go on? Then you get all the flour for bread. |  | Then I stop it at night. The pigeons get the last flour.
> yes 3 | m-4 | You let the mill turn all night. Nobody can sleep, so the whole lane eats pancakes at three.
> no 2 | w-4 | The pigeons ate Tilda's flour and got fat. They sat on the market roof, and it fell down.
`);

COURT_TEXTS.push(`
# festival-guests | both | p4 b-8 | b3 m-1
! My guests have eaten all the cake, and now they want bread. May they stay for good? |  |
# bakery-line | ask | g-50 b5 m1 | m-2
! The people wait in a line down to the well. Will you pay two helpers for me? |  |
> no 3 | b5 | You paid no helpers for Poppy. The people in her long line got bored. They baked the bread themselves.
# song-tour | risk | = m1 | m-1
! Everybody hums it now. Will you buy me a cart? Then I sing it in every village. It never leaves your head! |  |
> yes 3 60% | g50 p1 | You bought Robin a cart for his song. Three villages paid him to sing. A fourth paid him to stop!
> yes 3 40% | m-5 | You bought Robin a cart for his song. Now nobody can forget it. The town hums it even at night.
> no 2 60% | g15 | You did not buy Robin a cart. He taught four coach horses to hum. People pay more to ride with them!
> no 2 40% | b-4 | You did not buy Robin a cart. He sang to four horses, and they cried. They needed a lot of carrots.
# song-short | trap | = m1 | m-1
! My song has only eleven verses now, all about the crown! Will you pay me to sing it? It is hard to forget. |  |
> yes 2 | m-5 | You let Robin sing his song about the crown. Now nobody can stop rhyming. The whole town talks like that.
> no 0 | w-3 | Robin sang to a wooden pillar. It was a good listener. It has a crack now.
# harbour-plans | ask | w-13 p1 m3 | m-2 b-3
! The ships do not know where to go. May I build a harbour? I need a hill of wood. |  |
~ You gave me no harbour, and now a ship stands in your roses! May I have the hill of wood now?
# harbour-crane | ask | w-7 g-30 m3 | b-4 m-1
! May I build a crane to lift the sacks? I need wood, and gold for the iron. |  |
~ You gave me no crane, and my sailors walk like crabs! May I have wood and gold for it now?
# harbour-light | ask | w-6 g-40 m4 | m-1
! I hit it twice in the dark! May we build a lighthouse on it? We need wood and gold. |  |
~ You gave me no lighthouse, and I hit the rock again! May we have wood and gold for it now?
> no 4 | b-7 | You gave Captain Jonas no lighthouse. He hit the rock again, and all his bread got wet.
# kitchen-door | ask | g-60 b3 m2 | m-2
! That was sixty years ago. May I open it again? You must pay for a new stove. |  |
~ You bought me no stove, so I cook over a candle! Will you pay for it now, and open the old kitchen?
> no 0 | b-5 | The cook still cooks over a candle. The bread was black, and the dog got it.
# forest-path | ask | g-60 w4 m2 | m-2
! On Monday I got lost and came out in another country. Will you pay men to clear the path? |  |
~ You did not clear the forest path. I was lost for two days! Will you pay the men now?
> no 0 | w-5 | Nobody cleared the forest path. A cart full of firewood went in and has not come out.
# inn-sign | ask | g-70 p3 m1 | p-1 m-1
! A house by the gate is empty. Will you buy beds, so I can open an inn? Some guests may stay for good! |  |
~ You bought no beds. Now mice dance in the empty house! Will you pay for the beds now, for my inn?
# scarlet-holes | ask | g-40 m3 | m-1
! But now your garden has forty-one holes. Will you buy tulips for them? Good tulips cost a lot of gold. |  |
> no 2 | g-20 | You left the pirate's holes in your garden. The tax man fell into one. He came out, but his bag did not.
# griselda-big | both | b-5 m3 | b12 w-4 m-2
! A loaf grows and grows. It ate the cellar door! May I shrink it? Your other bread gets smaller, too. |  |
# pippa-fly | risk | g20 | m-1
! May I sell rides on it? You get the money. It lands on its feet. Most days. |  |
> yes 2 60% | g40 m1 | You let Ada sell rides on the toast machine. A duke flew nine times and paid well!
> yes 2 40% | w-8 m-2 | You let Ada sell rides on the toast machine. It fell through the roof of the school.
> no 2 60% | b5 | You did not let Ada sell rides. The toast machine sits in a tree and throws toast. We all have lunch there!
> no 2 40% | w-4 | You did not let Ada sell rides. She tied the toast machine to a tree. It flew away with the tree.
# olaf-knit | gift | g40 m1 | m-2
! Now my warriors knit! We have eighty scarves. May we sell them at your market? You get the money. | Thank you! And keep your neck warm. | Eighty scarves, and we have three necks. Hm.
> no 1 | w-3 | Olaf could not sell his scarves, so his men wear them all. One got stuck in the gate. We had to saw it open.
# luna-star | both | g30 m1 | g60 m-3
! First came teapots, then a heap of gold! It was my trick. May I keep a half of it? |  |
> yes 3 | g-20 | You shared the gold from your crown with Luna. Some of yours was chocolate. The treasurer sat on it.
# dugg-tunnel | ask | w-10 g50 m1 | b-4 m-1
! The stork sits on a heap of old gold. May I build her a better nest? With good wood she will move over. |  |
# petunia-ball | risk | b-6 m2 | m-2
! May we hold a new ball here, with hopping? My royal guests eat a lot of bread. Their shoes are heavy. |  |
> yes 2 60% | g30 p2 | You let Cordelia hold her hopping ball. A prince fell in love there. He bought a house in our town!
> yes 2 40% | w-9 m-1 | You let Cordelia hold her hopping ball. The guests were heavy. The floor fell into the cellar.
> no 3 60% | g18 | You did not hold Cordelia's hopping ball. King Duncan did. Now he buys bread for his guests from us!
> no 3 40% | w-4 | You did not hold Cordelia's hopping ball. She hopped in secret on your best table. It broke.
# calla-answer | both | w-7 b-5 p7 | p3 m-2
! The families are all at the gate, and each brought a cousin! Shall they build here? They need wood and bread. |  |
`);

COURT_TEXTS.push(`
# saga-egg | both | b4 m-2 | m1 b-3
! My sheep hisses at everybody, and she gives no milk. Will you take the warm rock away? She loves it so. |  |
# saga-egg-onion | trap | b-5 m-2 | m1
! It is not a rock. It is an onion, I am quite sure! Shall I peel it into your lunch? |  |
> no 0 | b4 | The Professor watches a rock and waits for leaves. He forgot his lunch. It was good.
# saga-egg-pan | trap | g-50 m-1 | m1
! I hit it, and my hammer broke. Shall I try it on the smith's best anvil? If that breaks, you pay for it. |  |
> no 0 | w4 | The kitchen has a door stop that is warm day and night. The cook puts on less wood.
# saga-egg-cushion | ask | w-9 m3 | m-2
! It is an egg, and somebody in it burped! May it lie by your throne? The fire needs wood all night. | Shhh! From now on we all whisper. You too! | Then it gets my bed, and I sleep in the bath.
> no 0 | w-5 | An egg has Little Xandi's bed. Her whole street brings wood to keep him warm.
# saga-egg-guards | both | g20 m-2 | g-20 m2
! All the guards sleep around the egg, and nobody watches the gold! May I bang a pot to wake them? |  |
# saga-egg-aunt | risk | w-3 m2 | m-2
! The aunt of the egg has a cold, and she sneezes fire. May she sit on it here? She may burn some of your wood. |  |
> yes 3 60% | g50 | You let the dragon aunt sit on the egg here. She burnt the curtains, but she paid with a gold tooth!
> yes 3 40% | w-9 m-1 | You let the dragon aunt sit on the egg here. She sneezed fire. A wall of the hall is gone.
> no 2 55% | g15 | You did not let the dragon aunt in. The small dragon waves at your window. People pay to see her!
> no 2 45% | w-4 | You did not let the dragon aunt in. The small dragon came to your window and sneezed. A fence burnt.
# saga-egg-hatch | ask | b-11 m4 | m-3
! The baby dragon hiccups fire, and he is SO hungry. May he live in your hall and eat your bread? |  |
~ You sent the baby dragon home with me. He burned my bed and our door! May he live with you and eat here now?
> yes 4 | g60 | The baby dragon lit nine hundred candles at the market with one hiccup. All of them were sold.
> no 3 | w-6 | Little Xandi took her dragon to school. You did not want him in the hall. The school has no roof now.
# saga-ghost | trap | b-8 m-1 | m1
! Nobody holds it! May I hide and catch him? I need a net, and a lot of pies for the night. | If I catch somebody, I will let him go again. | Then let him cook. I hope he washes up, too.
> no 0 | b4 | The ghost cooks at night now. In the morning the soup is ready, and it costs nothing.
> yes 0 | - | The cook lay in wait all night. He caught nobody, but the soup was stirred.
# saga-ghost-boo | ask | b-6 w-3 m3 | m-2
! Sixty years ago I burned my soup. May I try it once more? I need bread for it, and wood for the fire. |  |
> no 0 | b-4 | A ghost sulks in the pantry. He sighs on the bread, and it goes as hard as stone.
# saga-ghost-witch | trap | g-40 m-2 | m1
! My spell sends one ghost away. Or does it bring more? I forget. Will you pay me to say it? |  |
> no 0 | b5 | The kitchen ghost wears a little bell now. Ding. The mice stay out of the pantry.
> yes 0 | - | The witch said her spell backwards. Now there are more ghosts in the kitchen!
# saga-ghost-taste | both | m3 b-6 | b3 m-2
! My brother made his grey soup again, and I should try it. Must I? If I do, he uses up more of your bread. | Mmm. Smoke, socks and rain. As bad as ever! I told him it is good. |
# saga-ghost-six | tempt | b9 | m-1
! The ghosts all cook! May they hold a soup contest? The people can eat it. But it is very odd soup. |  | Then they will all stir one pot. In seven directions.
> yes 2 | m-16 | You let the ghosts cook for the town. All who ate the soup walk in their sleep now. Some through walls.
> no 0 | b5 | Six ghosts went home. Their pot still spins, so the cook puts his dough in it.
# saga-ghost-stay | gift | g50 m4 | m-4
! My soup is good at last, and I am free to go! But I like it here. May I stay with you? |  |
~ You sent me away. But every other castle has a ghost already! May I stay with you now?
> no 2 | b-4 | You sent your grandfather's ghost away. Nobody stirs the soup at night now, and it burned.
# saga-crown | trap | b-7 m-1 | m1
! May I question everybody in the castle? It takes all day, and I need a lot of food. |  |
> no 0 | b-3 | The sandwich said nothing. So the Inspector went to question its friends.
# saga-crown-polisher | both | b7 m-2 | m1 b-3
! It was here until the Inspector came, and so was our lunch. May I look into his bag for both? |  |
# saga-crown-pirate | trap | p-2 m-2 | m1
! It was Scarlet the Pirate! Her parrot winked at me. That is all I know. May I lock her up? |  |
> no 2 | g18 | You did not lock up Scarlet. Her parrot winks at everybody in the market, and they buy more.
# saga-crown-three | tempt | g70 | g30 m1
! Your Sunday crown was in a hat, with two other crowns. Do you want all three? They are worth a lot of gold. |  | Fine! One for you and two for me. That is fair.
> yes 3 | b-12 m-14 | You kept the crowns of two other kings. They came to fetch them. They stayed nine days and ate all the cake.
# saga-crown-hat | both | g20 m-1 | m2 g-20
! The Inspector's hat goes clink when he nods! May I ask him to bow, very deep? It will be bad for him. |  |
# saga-crown-bow | both | g30 b-6 m1 | g30 b5 m-3
! I put it there to keep it safe, and I forgot. May I still be your Inspector? I need my sandwiches, too. |  |
> yes 4 | m2 | The Inspector found his glasses in his own pocket. He has arrested the pocket.
# saga-crown-nine | trap | g-60 w3 | m2 w2
! This is the real one! I have nine of them. Will you buy your crown back from me? |  |
? g-50 m5 | -
> yes 2 | m-5 | You bought a crown from Marla. In the rain the gold paint came off. It is wood, and a beaver likes it.
> no 0 | - | A goat wears one of Marla's wooden crowns. People bow, to be safe.
`);

COURT_TEXTS.push(`
# saga-loud | ask | w-6 m3 | g-20 m-1
! SORRY! I ONLY SAID HELLO! Shall we see who can shout louder? You will need wood for new windows! |  |
# saga-loud-bench | risk | w-5 m1 | m-1
! Shall I build a bench on the border, for both of you? It needs strong wood. He is not light. |  |
> yes 3 60% | g50 | You let Ben build a bench for you and the loud king. You played cards on it. He lost his gold, LOUDLY.
> yes 3 40% | w-5 m-2 | You let Ben build a bench for you and the loud king. He laughed so hard that it broke in two.
> no 0 | b5 | The loud king sat on a pointy stone. His OUCH shook the apples off all our trees.
# saga-loud-cow | trap | b-8 m-1 | b4
! My cow eats the grass of the loud king, and we get her milk. That is good, I think. Shall I turn her around? |  |
# saga-loud-whisper | both | p3 m-2 | m1 w-4
! My father shouts good night over the hill, and nobody answers. Will you shout back? It will wake every baby. |  |
# saga-loud-pillows | ask | b-10 m4 | g-20 m-1
! I WANT A WAR! WITH PILLOWS! And after it cake for all, from YOU! Do you dare? |  |
> no 0 | - | The loud king writes angry letters now. You pay for the post.
# saga-loud-flags | ask | w-11 m5 | m-3
! I BROUGHT A MILE OF LITTLE FLAGS, YOURS AND MINE! May I hang them in your hall? It needs a lot of WOOD! |  |
~ YOU DID NOT WANT MY FLAGS! NOW A BIRD LIVES IN THEM! May I hang them up now? It still needs WOOD!
> yes 3 | g40 | The loud king came to look at his flags. He left a bag of gold and two broken cups.
> no 0 | w-5 | A king in a mile of flags rolled home. He took our garden fence along.
# saga-loud-letters | both | g-30 m5 | m-1
! Nine letters, and they all say BOO. Shall I write BOO back? He likes gold ink, and it is not cheap. |  |
> no 4 | g50 | You did not answer the loud king, so he drew you. The nose is big. A rich man bought it.
# saga-cat | ask | b-8 m2 | b-4 m-1
! The cat with the blue eyes is no simple cat. May I bring her to live with you? She eats only the best food. |  |
# saga-cat-balcony | both | m3 b-5 | b3 m-2
! The cat waved from your balcony. The bakers looked up, and their bread burned! May she wave every day? |  |
# saga-cat-market | tempt | g50 | m1
! People ask her for advice, and she always says no. May I sell tickets? You get the gold. If she says yes. |  |
> yes 3 | g-60 m-7 | You let Marla sell tickets for the cat. The cat told the people to ask for their money back. They did.
> no 0 | g-14 | A cat gives advice for free. "Shall I buy this?" No. The shops are very cross.
# saga-cat-wool | ask | g-30 m3 | m-1
! A real queen never plays with wool. I want to test her. Will you buy a ball of the best wool? |  |
> no 2 | g14 | You bought no wool for Mister Felix. He bought his own, and now he knits. We sell the socks.
> no 0 | - | Mister Felix did not test the cat. Now he is not sure any more.
# saga-cat-castle | ask | b-11 m4 | m-1 w-3
! The cat has a castle, but she lives there all alone. Shall we ask her to live here? She eats like a queen. |  |
> yes 4 | g50 | The cat queen paid her rent. The gold was under the ninth cushion, and so was the mouse.
# saga-cat-treaty | both | b-9 m4 | m-2
! The cat queen offers you peace, and one mouse. She wants cream and good bread for it. Will you sign? |  |
> yes 3 | g50 | The cat queen sent a chest of gold to thank you for the cream. She sat in it all the way.
> no 3 | g60 | You did not sign, so the cat queen stares at your gate. Three thieves saw her and left their gold.
# saga-balloon | ask | w-7 m2 | m-2
! My balloon wants to fly away. May I tie it to your roof? It pulls hard. You may lose some wood. |  |
> no 0 | g14 | The balloon has no home. Ninety beds need new sheets. The man who sells them is happy.
# saga-balloon-strong | risk | b-6 | m-2
! I am Hector, the strongest man here, but I am too light. May I have ten pies to get heavier? |  |
> yes 2 60% | g40 m1 | You gave Hector ten pies. He is so heavy now that ships use him as an anchor. They pay well!
> yes 2 40% | w-7 m-2 | You gave Hector ten pies. He is very heavy now. He walked over the bridge, and it broke.
> no 1 60% | g14 | You gave Hector no pies. He floated over the town with people on his legs. They paid for the ride!
> no 1 40% | w-4 | You gave Hector no pies. He was so light that he floated away. He hit the church roof and broke it.
# saga-balloon-face | gift | m3 | m-1
! The balloon has no face! That is not polite. May I paint one on it? I have my own paint. |  |
> no 2 | g-8 | Your great-aunt may not paint the balloon, so she painted a guard. He smiles now. It does not come off.
# saga-balloon-wheels | risk | w-4 | m-1
! I did the sums, and it can only roll. I am quite sure! May I put wheels on it? I need some wood. |  |
> yes 3 55% | b9 | You let the Professor put wheels on the balloon. The wind turns them, and they grind our corn!
> yes 3 45% | w-3 m-3 | You let the Professor put wheels on the balloon. One fell off and rolled through the market.
> no 2 55% | w4 | You did not put wheels on the balloon. The Professor put them on his desk. Now it brings us wood!
> no 2 45% | g-12 | You did not put wheels on the balloon. The Professor put them on a bench. It rolled off with the mayor.
# saga-balloon-rope | ask | w-6 m3 | m-2
! The balloon wants to go to the clouds, to its cousins! May we let it go? It will take some of the roof wood. |  |
> no 0 | b-4 | The balloon is very quiet. The clouds are its cousins, and they rain on our bread.
# saga-balloon-pilot | both | b-9 m4 | m-1
! I am afraid of heights! Shall Auntie Plum fly it for me? She will take a lot of cake along. |  |
> yes 4 | g50 | Auntie Plum sold cake to a flock of rich geese. She does not say how they paid.
> no 4 | g50 | The balloon came home alone. It wore a stork, a kite and somebody's money box.
# saga-balloon-sheets | tempt | g70 | m3
! The bedsheets look normal, but they still float a little. May I sell them to the town? You get the gold. |  |
> yes 3 | m-16 g-30 | You let the Captain sell the flying bedsheets. The mayor flew off on his. He is in the next town now.
> no 0 | g16 | A captain sleeps right under the ceiling. People pay to look up, very quietly.
`);

COURT_TEXTS.push(`
# saga-giant | tempt | w10 m-6 | m-1
! Then the hill scratched itself! Shall I go on and cut more wood for you there? The hill does not like it. |  |
> no 3 | w5 | The round hill scratched itself in its sleep. A row of dry trees fell down. Woody said sorry, to be safe.
# saga-giant-drill | trap | g-30 m-2 | m1
! The round hill snores. That is only the wind, I am sure! Will you pay for a drill? A small hole will prove it. |  |
> no 0 | b5 | The Professor measured the wind. It has a green beard, with an old cheese in it.
# saga-giant-mill | both | b6 m-2 | m2 b-4
! Now the mill stands in the sea. Shall it stay there? You get flour for bread, but it is salty. |  |
# saga-giant-ear | trap | w-5 m-3 | m1
! The hill has an ear! I said hello, and it said: five more minutes. May I wake it? I need a wooden drum. |  |
> no 3 | b5 | You let the round hill sleep. It lies very still now. The cows on it give more milk.
# saga-giant-feet | ask | g-60 m4 | w-3 m-1
! The feet of the giant are cold, and that will wake him up. Will you buy wool? Then we knit him socks. |  |
> yes 4 | b12 | You bought wool for the giant's socks. He turned over happily. Under him were nine lost sheep and a field.
# saga-giant-breakfast | ask | b-12 m4 | w-9 m-1
! The giant is very hungry, but he said please. May he have a bathtub of porridge, and a lot of bread? |  |
# saga-giant-sweep | risk | g40 | w-4 m1
! The giant from the round hill can lift the castle up. Shall he? He puts it down nearly straight. |  |
> yes 3 65% | g50 m2 | You let the giant lift the castle. Ashby swept under it. He found a gold bath, with an old king in it!
> yes 3 35% | w-10 m-4 | You let the giant lift the castle. He did not put it down straight. All the soup runs to the left.
# saga-light | ask | g-40 m3 | m-2
! This is the darkest week of the year. Last night I kissed a cow! Will you pay for lanterns in the streets? |  |
> no 1 | b-4 | It was so dark last night that Poppy the Baker put her hat in the oven. She wore the dough all morning.
# saga-light-doors | both | m3 b-6 | p1 m-2
! Some families went into the wrong house. They like it, and eat the other's bread. May they stay there? |  | Everybody out! And please count your children.
# saga-light-sun | trap | m-4 | m1
! The lanterns use up all the light, and the sun gets none. I am quite sure! Shall I put them all out? |  |
> no 2 | g18 | The lanterns stayed on, so the market was open until midnight. A man bought a cow. It was a bush.
# saga-light-dance | risk | b-5 m1 | m1
! Let us hold a ball in the dark! Nobody will see bad dancing. May we? We need bread for the supper. |  |
> yes 3 60% | p3 m1 | You let Lady Lilac hold a ball in the dark. Four pairs fell in love! They want to live here.
> yes 3 40% | g-40 m-1 | You let Lady Lilac hold a ball in the dark. A thief danced there, too. He took the silver spoons.
> no 1 50% | w3 | You did not hold the ball in the dark. The town sat close together and sang. Nobody needed a fire!
> no 1 50% | b-4 | You did not hold the ball in the dark. People sang in the dark, and somebody ate all the cakes.
# saga-light-moths | ask | g-30 m2 | g-30 m-1
! My moths sit on your lanterns and eat coats. Will you buy one lantern for my garden? Then they come home. |  |
# saga-light-small | gift | g30 m4 p1 | m-3
! May my small lantern hang by your throne? Then the people with big lanterns will come, too. |  |
~ You did not want my small lantern. Now the longest night is here! May it hang in your hall?
> no 0 | b-3 | The mice had a feast of lights. There was cheese. It was the king's cheese.
# saga-bean | ask | b-4 m1 | m-1
! I have a magic bean! Perhaps. It moves when nobody looks. Will you give me some bread for it? |  |
> no 0 | b-4 | The cook bought the bean with the king's bread. It was a good deal. Perhaps.
# saga-bean-soup | trap | b-7 m-1 | m1
! I cut one leaf off, and two new ones came. The soup eats all our bread! Shall I cut off all the leaves? | Snip! Oh. Now there are twice as many. | Good. We will call it salad. Catch it, somebody!
> no 0 | g18 | The soup climbed out of the window. The market sells it as salad.
# saga-bean-pot | ask | w-7 m2 | g-20
! The bean walks about because it has no home. May I build it a big wooden pot, here in the hall? |  |
~ You gave the magic bean no pot. Now it lives in your left boot! May I build the pot now, from good wood?
# saga-bean-song | both | w7 m-2 | m2 w-3
! Shall I sing it my saddest song? Then it grows more wood for you. But we will all cry. |  |
# saga-bean-roof | ask | w-10 m4 | w-6 m-2
! The bean lifted my bed up to the roof, and I love it. May it stay? You need wood to mend the hole. |  |
# saga-bean-cloud | ask | b-8 m1 | m-3
! I am Madam Nimbus. I was baking, and I need flour. May I borrow a cup from you? My cups are big. |  |
> yes 3 | b14 | You lent Madam Nimbus flour. The cup came back full of warm rain. The wheat grew fast.
> no 0 | b-5 | It thundered all night. Somebody jumps upstairs, and downstairs every cake falls in.
# saga-bean-cut | both | b14 | b6 w5 m-1
! The bean holds up the roof! I must not cut it. Shall I pick its beans? You will eat bean soup for days. |  |
> yes 4 | m-3 | Bean soup for the fifth day. The guards went on their knees and asked for one turnip.
`);

COURT_TEXTS.push(`
# fair-circus | ask | g-30 m2 | m-1
! Nine hundred shows, and nobody ever clapped! Will you buy the best seat? You get a pie for each hand. |  |
> no 1 | g-12 | You did not go to the circus. The ringmaster kept your seat and your two pies. Then he sent the bill.
> yes 0 | - | The king saw the circus. He did not clap. He had a pie in each hand.
> no 0 | - | The circus played again. Nobody clapped. They all had a pie in each hand.
# fair-circus-hands | trap | g-40 m-1 | m1
! All their hands are broken, I am quite sure! Will you buy bandages for all the guests? |  |
> no 0 | g18 | The Professor looked at every hand in town. One of them was in your purse!
# fair-circus-cow | both | m2 b-4 | b3 m-1
! May my cow go to the circus every night? She is so happy. But then she is tired, and we get less milk and food. |  |
# fair-circus-elephant | risk | w-2 m1 | b-5
! Now I cannot find him. May I look for him in your hall? He is big. Some wood may break. |  |
> yes 3 60% | g40 | You let Madame Ombretta look for her invisible elephant. She found him! Children pay to ride on him.
> yes 3 40% | b-7 m-2 | You let Madame Ombretta look for her invisible elephant. He was in the bakery and ate the buns.
# fair-circus-pies | tempt | g40 b-6 m-2 | b3
! May I sell them a third one? You get the gold, but I need your flour and bread. They will be very full. |  |
# fair-circus-feet | both | g30 w-3 m-1 | m2 g-20
! The guests stamp so hard that my mugs fall down. May I nail the mugs to strong wood? It looks silly. | There! Nobody can drop them now. Or drink from them. |
# fair-circus-cold | ask | w-12 p2 m3 | g-20 m-1
! I think that they are cold! May our tent stay here for good? We need wood for the stoves. |  |
~ You gave us no stoves, so we gave them socks. They still stamp! May we stay now, with wood for the stoves?
> yes 4 | g50 | The circus lion guards the market at night now. The thieves gave everything back, with a bow.
# fair-circus-clap | gift | g50 m4 | m-4
! We did not know that noise. We thought it was a storm and ran into the forest! May we come back? |  |
~ You did not let us come back. Now we play for the squirrels. May the circus come back to town?
> no 0 | w-4 | A whole circus sits in our trees. Nobody wants to chop wood under a lion.
# fair-clock | both | g30 m-2 | m1 g-10
! My clock never knows the time, and it shouts LIAR at every lie. At mine, too! Do you want it? It is free. |  |
# fair-clock-sock | both | m2 g-20 | g20 m-2
! Shall I buy a thick sock to keep the clock quiet? But it also finds people who cheat with their tax money. |  |
# fair-clock-guards | both | m3 g-30 | g10 m-1
! I love the guard on the left side! May I stand there with her? Then you must buy a lock for the right side. |  |
# fair-clock-doctor | trap | g-50 | m1
! I looked at it, and I see no reason. But nobody knows clocks like me! Will you buy nine new wheels for it? |  |
> no 0 | g18 | The clock took off its red sock and shouted LIAR at a man with two purses.
# fair-clock-friday | both | m2 b-5 | b3 m-1
! Shall we all wear pots on our heads? Then nobody can cook. We will only eat cold bread. |  |
> yes 0 | - | Something big fell on Friday at four. The king fell asleep.
# fair-clock-ill | ask | b-6 m2 | m-2
! The clock said FOUR today, and it WAS four! It must be very ill. May I put it to bed, with soup and bread? |  |
> no 0 | g14 | The royal clock is right all day long. For the first time nobody is late for work.
# fair-clock-late | both | m5 b-6 | b12 m-2
! Everybody wants bread at seven! May half of the town sleep late? They will be happy, but I will bake less. |  |
# fair-clock-stay | ask | w-10 m4 | m-3
! I also know that you will say yes now. May I hang in your hall? The wall needs new wood. |  |
~ You said no to me, and I was WRONG! I have not slept since. May I hang in your hall now? The wall needs wood.
> yes 3 | g50 | The clock in the hall shouted LIAR at three salesmen before lunch. They ran without their bags.
> no 2 | b-5 | You did not want the rude clock. Now it does not dare to say the time. Lunch was late, and it was black.
# fair-statue | ask | g-40 m3 | m-1
! The town wants a statue of you. Will you pay for the stone? I begin with the nose. May I measure it? |  |
> no 0 | w-5 | The statue has the nose of Ulrika's uncle. Two bread carts drove into it.
# fair-statue-library | tempt | g30 | m-1
! Your stone nose stands right in front of our door. May people go in through it and pay you? It is narrow. |  |
> yes 3 | m-12 | You let people walk through the stone nose. One reader is stuck in it. The town pushes, and he reads on.
> no 0 | w-4 | It rained books in the square. The heavy ones went straight through a market stall.
# fair-statue-uncle | trap | g-40 m-1 | m1
! Now the whole town bows to me. May I stop work and wave all day? You must still pay me. |  |
> no 0 | g16 | The town clerk only nods. So he has both hands free for the tax letters.
# fair-statue-rest | both | g-40 m4 | m-1
! The statue is only a nose. Shall I make the rest of you, too? You must buy more stone for that. |  |
> no 3 | g40 | Children pay a coin to slide down the royal nose. The bishop paid for ten rides.
# fair-statue-vote | trap | g-30 m-1 | m1
! 99 said too big, 99 said too small, and one said DUCK. Shall we pay for one more vote? |  |
> no 2 | g16 | The duck decided about the stone nose, and now he is famous. People pay for his advice. It is always quack.
# fair-statue-pigeon | both | w-5 m2 | m1 b-4
! Nobody asked us! May we sit on its crown? We want a small wooden wall up there. If not, we eat at the market. |  |
> no 0 | - | Forty pigeons sit under the stone nose. It has a moustache now! They eat our bread.
# fair-statue-sneeze | ask | g-50 m4 | m-3
! I know why. It wants to sneeze! Will you buy pepper for the people, so they see it? Then the statue can stay. |  |
~ You bought no pepper, and the statue is under a sheet. Will you buy it now, so that the statue can stay?
> yes 4 | g60 | Strangers say "bless you" to the statue and throw a coin. For good health, they think.
> no 2 | b-5 | You did not buy Zahir's pepper. His bag had a hole. The whole market sneezed into the cakes.
`);

COURT_TEXTS.push(`
# fair-mouse | ask | g-40 m3 | b-3 m-1
! We want your ships and your crown! We want a lot of gold, and every Thursday! We always ask for a lot. Yes? |  |
# fair-mouse-thursday | both | g30 m-2 | m1 g-20
! Even my ice cream! May we have two Wednesdays and no Thursday? But then we must work two long days. | Happy Wednesday! And tomorrow: happy Wednesday! |
# fair-mouse-navy | both | b5 m-2 | m1 b-2
! The mouse shouts at me all day. Must I salute him? The people will laugh at us. But he pays me in cheese. |  |
# fair-mouse-strike | gift | b2 m1 | m-2
! The crumbs are up to my knees now! They only want one biscuit. May I give it to them? |  |
> no 0 | b-4 | The cook lost both shoes in the crumbs. The ants found them, and then the pantry.
# fair-mouse-cat | risk | m1 | m-1
! My cat is the Minister of Cheese now. May he stay with the mice? He looks after the cheese. He loves cheese. |  |
> yes 3 55% | b9 | You let Boris the cat stay with the mice as Minister of Cheese. He found nine lost cheeses!
> yes 3 45% | b-8 m-1 | You let Boris the cat stay with the mice as Minister of Cheese. He ate all the cheese.
> no 2 55% | b5 | You did not let Boris the cat stay with the mice. He came home and showed us where their cheese is!
> no 2 45% | b-4 | You did not let Boris the cat stay with the mice. He came home hungry and ate our whole pantry.
# fair-mouse-visit | risk | m1 | m1
! My spell makes you small for one hour. Or was it one year? Shall I say it? |  |
> yes 2 60% | g50 | You let the witch make you small. Under the big cupboard you found a hundred years of lost coins!
> yes 2 40% | g-30 m-2 | You let the witch make you small. One foot is still tiny! You must pay for special shoes.
> no 2 55% | g18 | You did not let the witch make you small. You listened at the mouse hole and heard coins. We found them!
> no 2 45% | b-4 | You did not let the witch make you small. You listened at the mouse hole. The mice asked for cheese.
# fair-mouse-door | ask | w-10 m4 | m-4
! Nobody hears a small wish. We only want a small door with a lamp. May we have wood for it? |  |
~ You gave us no door. So now we want the sun and the sea! Or a small door with a lamp, made of wood. Yes?
> yes 4 | g50 | The mice paid for their door: nine buttons, a ring and a bag of gold. It was their sofa.
> no 0 | w-5 | The mice voted all night, for the sun. The voting papers were made of table leg.
# road-train | ask | w-11 m3 | m-2
! My kettle races through the town. May I lay rails for her? Then she stays on them. I need long wood. |  |
> no 0 | w-4 | A kettle races through the town on wheels. Not every door was open in time.
# road-train-bed | both | m2 b-4 | m1 w-3
! The kettle is so quick that I cannot say thank you. May she stop here for milk and some bread? |  |
> no 0 | - | The kettle did not stop. She slid down the wooden stairs. She wants rails!
# road-train-coffee | tempt | g40 | m1
! May I drink coffee? Then I go faster, and you earn more gold! But I will shake a bit. A bit more than a bit! |  |
> yes 2 | m-12 b-4 | You gave the train coffee. It was so fast that all the eggs on it broke. So did the post.
> no 3 | b5 | The train on camomile tea is very slow. The milk that it carries arrives as cheese. It is good cheese.
# road-train-station | trap | w-10 m-1 | m1
! I am Gideon, the station master. May I put wooden wheels on the station? Then it can run after her. |  |
> no 2 | g15 | The train never stops at Gideon's station, but everybody comes to watch the jumps. He sells the seats.
# road-train-table | ask | w-6 m1 | w-9
! I am a carpenter, so I make good tables. This one has four legs! Shall I use your oak wood for it? |  | Too small? Then I make a longer one, with more oak.
> no 0 | - | The carpenter makes a longer time table now. It takes more oak.
# road-train-yesterday | both | p8 b-9 | g20 m-1
! My nine guests met themselves! Now each of them is here twice. May they all stay? They all want supper. |  |
> no 3 | g50 | You sent the nine double guests home. Now they have paid their bill. They paid it twice.
> no 0 | - | Nine guests had to go home. They left last week. You paid for their tickets.
# road-train-nap | both | p5 m-2 | m5 b-6
! The guests of the train are happy. But they only nap and eat our bread. Shall I wake the train? |  |
# road-train-abroad | ask | g-50 m4 | m-3
! The far land has a king who looks just like you! May I go again? Will you pay for my ticket? |  |
> yes 4 | b12 | The librarian brought nine cakes from a land far away. Our baker says they look like hers.
> no 3 | g-16 | The librarian writes letters to the other king, who looks like you. They all come here, without a stamp.
> no 0 | - | The train goes in a circle. The librarian misses a far land, and he is in it.
`);

COURT_TEXTS.push(`
# road-winter | gift | m2 | m-1
! I am Little Winter. It is not my turn yet, but I want to snow! May I? Only on your left shoe? |  |
> no 1 | w-4 | You did not let the small cold boy snow. He had to breathe out, and the gate froze. We needed a big fire.
# road-winter-bears | trap | b-9 m-1 | w2
! The bears are in MY bed! May I wake them up? They will be very hungry and eat your bread. |  |
# road-winter-cream | tempt | g50 | b-2
! Pea ice cream with ham! May he work for me? We will earn a lot. But he sneezes on it a bit. |  |
> yes 2 | m-12 b-5 | You let the small cold boy make ice cream. Now the whole town has a cold. It sneezes green.
# road-winter-uncle | ask | g-30 m2 | g-20 m-2
! You were nice to him, so you are his uncle now. Uncles buy mittens. Will you pay for them? |  |
# road-winter-hide | both | g30 m-1 | m1 w-5
! My little boy ran away. He makes ice cream from soup. Is he here? I pay in silver. If not, I wait. |  |
# road-winter-wait | ask | b-2 w-7 m3 | m-2
! Shall I make her tea and cake? Then she may be less sad. It takes some bread and a lot of firewood. |  |
> no 0 | b4 | Little Winter went home. The kitchen floor is ice, and the cook is twice as quick.
# road-winter-stay | ask | w-13 m5 | m-4
! May I do it here? I snow softly, but it will be cold. You must burn a lot of wood. |  |
~ The king next door shouts at my snow! May I stay here? You must burn a lot of wood.
> yes 4 | g60 | Children from nine towns came to play in the soft snow. The snowman sold them hot milk.
> no 0 | g-16 | It snows next door. All our children are there, with sledges and pocket money.
# road-winter-letter | gift | m4 | m1 g-5
! Little Winter wrote in snow, and his letter melts in my hand! Shall I read it to you, quickly? |  |
> yes 4 | w9 | A present from Little Winter: nine frozen trees. The bow around them is an icicle.
# road-map | trap | g-40 m-1 | m1
! Who took our last biscuit? It was ME! It is very old. Will you eat it, quick? And pay your dentist? |  |
> no 0 | g15 | An old biscuit went back into a sock. The king keeps his teeth, and the doctor's fee.
> yes 0 | - | The king ate a very old biscuit. He paid the dentist, too.
# road-map-knee | gift | m2 | m-1
! Now I do not talk to my friend Nemo. But his knee is bad. Will you ask him how it is? |  |
> no 0 | w-3 | A captain worries about a knee. He walks up and down, and the pier is worn out.
# road-map-x | trap | b-9 | m1
! My bit shows only water. May I draw a cross on it, and sail there? I need a lot of your bread for the trip. |  |
> no 2 | b5 | You did not let Old Nemo sail to his cross. He went fishing there. The sea was full of fish.
# road-map-crumb | both | b6 m-2 | m1 b-3
! Is that OUR crumb in your beard? If it was you, we four talk again. But we will shout at you! Was it you? | Our biscuit! It was YOU! Come, all of you! We are angry! |
# road-map-sock | gift | m3 | m-2
! We four sailors do not talk because of it. I took it! May I tell the others, and cry? |  |
> no 1 | g-12 | You did not let Eudora tell the others. Her sock went crunch all night, and nobody could sleep.
# road-map-holes | tempt | g30 | m1
! The sailors all buy from me, my friend! Shall I sell them glue for the map? You get gold. It never comes off. | Glued! Now all four hold the map, and nobody can let go. |
> yes 1 | m-12 | Four sailors glued to one map wanted to go home. They live in four different streets.
> no 2 | w-5 | You let the four sailors dig on. Their hole reached the pier, and the pier fell in.
# road-map-bottle | ask | w-10 m3 | m-2
! Small people live in it, and they wave at us! May we bring it to you? We need wood for the cart. |  |
~ You left the ship in its bottle on the beach. The crew is bored! May we bring it now? We need wood for a cart.
> no 2 | g15 | Everybody walks to the beach to wave at a ship in a bottle. The man with the hot chestnuts is very happy.
# road-map-cork | risk | g20 m1 | m2 g-10
! We have been in here for a hundred years. Will you pull out the cork? We are VERY hungry. |  | Good! I only asked to be polite. It is dry in here.
> yes 3 60% | g60 | You let the tiny ship out of its bottle. It paid for a hundred years in our harbour, all at once!
> yes 3 40% | b-12 m-2 | You let the tiny ship out of its bottle. The sailors had not eaten for a hundred years. They ate a lot!
`);

COURT_TEXTS.push(`
# road-rainbow | trap | w-8 m-1 | m1
! I pulled, and it went BOING. A piece of wood fell off the roof. Shall I pull harder? |  |
> no 0 | g18 | A rainbow in socks sits on the castle. People come from far away, and buy socks.
# road-rainbow-slide | both | m3 g-30 | g10 m-1
! The bishop did it, too! Will you slide with me? You will need gold for a new robe. Take the green side! |  |
# road-rainbow-thief | both | b3 m-2 | m1 g-20
! Everybody thinks that I stole the green for my paint. May the guards look into my beard? My lunch is in there. |  |
> no 0 | - | Nobody knows who has the green of the rainbow. The painter took some yellow.
# road-rainbow-cow | tempt | g40 | b2
! I painted a meadow with it, and a cow ate it! May I take the blue, too? We both get rich. Who needs blue? |  |
> yes 3 | b-9 m-9 | You let the painter take the blue. Now the fishermen mix up sea and sky. One boat is on a hill.
# road-rainbow-seat | both | m3 g-30 | g20 m-2
! The green of my rainbow is gone, and you slid down it, sire. Will you turn around? You may have to pay for a robe. |  |
# road-rainbow-back | ask | w-8 m2 | b-5 m-1
! A cow ate its green, so she is part of it. May we pull both up? Some wood of your roof may come along. |  |
# road-rainbow-clouds | risk | m1 | b-2 m-1
! The clouds rain on my pillow, but very politely. May they have a turn on the rainbow? They are big and wet. |  |
> yes 3 60% | b13 | You let the clouds slide down the rainbow. They watered every field. The turnips are huge!
> yes 3 40% | w-8 m-3 | You let the clouds slide down the rainbow. A fat one fell into the wood store. The wood is all wet.
# road-rainbow-pot | both | g70 b-2 | m-1
! There is a pot of gold, and my duck sits on it! May I ask her to get up? She wants a bun and a bath. |  |
> no 5 | g70 | You let the duck sit on the pot of gold. Now thirteen little coins walk behind her to the pond.
# place-moles | ask | g-40 m2 | w-3 m-2
! Your floor is our sky, and you all STAMP on it! Will you buy soft slippers for your people? |  |
> no 0 | - | The moles are angry. They knock on the floor of the hall from below!
# place-moles-broom | ask | b-8 m3 | m-2
! We have nine more brooms. Shall we make peace at the edge of your rug? You bring the cake. |  |
> no 0 | g15 | Ten brooms knock from below all night. Old coins jump out of the cracks in the floor.
# place-moles-rug | both | m3 g-30 | g20 m-2
! I wrote a treaty. All on the rug is yours. All under it is ours, lost gold, too. Will you sign? |  |
# place-moles-dance | both | g30 m-1 | m3 g-30
! The moles sound like music! My men dance all night and earn no gold by day. Shall I tell the moles to stop? | Knock knock! They ask who is there. I said: you. |
# place-moles-queen | risk | g-20 m1 | m-1
! I have never seen the sun. Will you buy me a hat, and show it to me? They say that it is very bright. |  |
> yes 3 60% | g60 | You showed the mole queen the sun. She loved it! She bought four hundred sun hats at our market.
> yes 3 40% | b-7 m-2 | You showed the mole queen the sun. It burnt her nose. Her cross moles took our carrots.
> no 2 55% | g16 | You did not show the mole queen the sun. She saw a lamp and thought it was the sun. She bought nine!
> no 2 45% | b-4 | You did not buy the mole queen a hat. She made one from a cabbage. Now every mole takes our cabbages.
# place-moles-embassy | ask | w-12 p2 m3 | m-4
! May I live in your floor and speak for the moles? I need a small door, and wood for new boards. |  |
~ You did not let me live in your floor. I still have my suitcase! May I move in now? It needs new wood.
> yes 4 | g50 | The mole ambassador tidied up under the hall. He found every coin that you ever dropped.
> no 0 | g-16 | His queen is cross. What falls through our floor stays down there now. Mostly coins.
# place-moles-sunday | both | b13 m-2 | m-1
! I want to be free on Sundays. Will you rule the moles for me then? We pay in food. But your free day is gone. |  |
> no 4 | b13 | The turnip king of the moles made his first law: a gift for the neighbours. A big one.
`);
