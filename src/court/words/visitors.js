// What the visitors of court/visitors.js cost and what comes of them: the liars and the honest ones who look like liars,
// the captains, and the great questions. A liar has a row with "?": that is what the buttons show. How a row is written
// stands in court/weights.js.
COURT_TEXTS.push(`
# special:crook:fabian-doctor | trap | g-40 | m1
? g-40 m5 | -
> yes 2 | m-3 | The town drank cold pea soup for two days. Nobody was ill before. Now they are.
> no 1 | b5 | The doctor left his medicine behind. The cook warmed it up, and it is a very good pea soup.
# special:crook:fabian-duchess | trap | g-40 | m1
? g60 | -
> yes 3 | m-2 | A letter from the duchess: she pays back double. Double of nothing, says the treasurer.
> no 1 | g-8 | The duchess had to walk home, so she took boots along. They were standing outside the king's bedroom.
# special:crook:fabian-inspector | trap | g-50 | g20
? g-50 m3 | m-3
> yes 2 | m-2 | The town has heard of the king tax. Everybody laughs, and the geese do too.
# special:crook:fabian-monk | trap | b-10 | b3
? b-10 m6 | m-2
> yes 3 | m-2 | The silent monk sang at the inn all night. He knows every song that has a chorus.
# special:crook:fabian-fortune | trap | w-6 | m1
? w-6 m4 | -
> yes 2 | m-3 | The town chased three men without a moustache. One of them was the baker.
> no 0 | g12 | In her turban the guard found the teapot of the castle, and some coins to go with it.
# special:crook:fabian-children | trap | b-10 | m2
? b-10 m8 | m-6
> yes 2 | m-2 | Two real children asked for soup. The pot was empty, for a turnip had been there first.
> no 2 | g25 | The key from the little cap fits a room at the inn. There were your candlesticks, and a turnip in bed.
# special:crook:fabian-ghost | trap | b-12 | m2
? b-12 m4 | m-5
> yes 2 | m-3 | Nobody dares to hang up the washing now. A hungry ghost took all the sheets.
> no 1 | b5 | Nine families have their washing back. They left pies at your gate, and a peg for the nose of the ghost.
# special:crook:fabian-twin | trap | g-50 | m1
? g-50 m6 | m-2
> yes 3 | m-2 | A letter came: I have caught myself and let me go again. Thank you for the gold!
> no 1 | g-10 | The honest twin waved to his mirror when he left. It was your mirror, and it has left, too.
# special:crook:fabian-moon | trap | g-70 | b3
? g-70 m3 | m-8
> yes 2 | m-3 | Every child asks why the king pays for the moon. Nobody at court has an answer.
# special:crook:fabian-king | trap | g-60 m-2 | m3
? m8 | m-3
> yes 2 | m-4 | The wrong king made one law in his hour. Now the whole town must grow a moustache.
> no 2 | g15 | King Fabulon ruled at the inn for one evening. He made a beer tax, and it was sent to the real king.
# special:crook:fabian-himself | risk | g-30 p1 | m-2
! It is only me, Your Majesty. Fabian. My lip hurts, and I am tired of glue. Have you honest work, for thirty coins? | |
> yes 4 65% | g60 m5 | Fabian stands at the gate and knows every trick. He caught four liars in one day!
> yes 4 35% | g-50 m-2 | Fabian worked hard for three days. On the fourth the clock and the spoons were gone.
> no 5 | m-1 | Fabian sells hats by the road. He tells only the truth now, and nobody believes him.

# special:crook:cellar-man | trap | g-50 | m1
? g-50 m4 | -
> yes 2 | b-5 | The cellar is dry now, and very tidy. That is because the hams are gone.
> no 1 | b6 | The cook looked under the loose third step in the cellar. All the hams that ran away in spring are there.
# special:crook:spoon-lady | trap | g-30 | g30
? g-30 m4 | -
> yes 2 | g-20 m-1 | Eleven silver spoons are for sale in the next town. Your crown is on every one.
# special:crook:horse-dealer | trap | g-40 | m1
? g-40 w8 | -
> yes 2 | b-4 | The two real horses have eaten the hay, a straw roof and the hat of the mayor.
> no 1 | g-15 | The horse dealer came with three horses and left with four. Only the fourth had all its legs: yours.
# special:crook:bridge-seller | trap | g-50 | m1
? g-50 m5 | -
> yes 3 | m-3 | The other four owners of your bridge want a coin from you. You want one from them.
> no 2 | g25 | The next king did buy your bridge from Sylvia. He came to look at it, and paid the toll both ways.
# special:crook:gold-maker | trap | w-12 g-5 | w4
? w-12 g70 | -
> yes 3 | m-2 | One of your golden logs came back. It had rained, and now it is a log with yellow feet.
# special:crook:dragon-hero | trap | g-40 | m1
? g-40 m5 | -
> yes 3 | m-2 | A real dragon sneezed behind the hill. Your hero is still under the table of the inn.
> no 2 | b4 | Sir Hartmut forgot his helmet in the hall. A hen lays her eggs in it, and she fears no dragon.
# special:crook:silent-husband | trap | b-10 | m1
? b-10 m5 | m-3
> yes 2 | m-2 | Your ten loaves cost two coins each at the market. The man who cannot speak shouts it.
> no 1 | b5 | On Tuesday the man without a voice had no legs. A dog came, and he ran so fast that he lost his bread.
# special:crook:holiday-man | tempt | g60 | m1
? g60 m3 | -
> yes 2 | p-6 m-9 | The holiday was a coal mine. Four people stayed away, and the others told everybody.
> no 3 | g15 | Kasimir dug his holiday alone and took a wrong turn. He came up in your kitchen, and paid for the floor.
# special:crook:warm-coins | tempt | g70 m-1 | m1
? g70 | -
> yes 2 | g-110 m-6 | The warm coins were painted biscuits. A mouse has eaten a part of your treasure.
> no 1 | b4 | Melchior lost some of his warm coins in the yard. The mouse says that they are ginger, and very fresh.
# special:crook:young-water | trap | g-40 | m1
? g-40 p4 | -
> yes 2 | m-2 | The oldest man in town drank six bottles. He is still old, and now he croaks.
> no 2 | b5 | The frog from Nerissa's hat has his pond back. To say thank you, he ate every slug in your garden.
# special:crook:wolf-man | trap | b-6 g-20 | m1
? b-6 g-20 | m-5
> yes 3 | b-3 m-1 | The wolves are back. One wears a ribbon, and one gives you his paw. They want bread.
> no 2 | b5 | Rosie the bad wolf went to the hen house and gave every hen her paw. The fox was so shocked that he left.
# special:crook:fine-tailor | trap | g-50 | m1
? g-50 m6 | -
> yes 1 | m-4 | The town talks about the king's new coat. Mostly it talks about his knees.
> no 1 | g-12 | The tailor went home in a very fine coat. It was the king's, and this time everybody could see it.
# special:crook:safe-keeper | trap | g-60 | g20
? m5 | -
> yes 4 | m-1 | Your chest was found at last, under a cow in another kingdom. It was empty.
# special:crook:rain-maker | trap | b-7 | m1
? b-7 m4 | m-3
> yes 1 | m-2 | It rained on the washing, on the hay, and on the woman who makes the weather.
> no 2 | b5 | The rain maker had said that it would rain one day, and it did. The cabbages are very proud of her.

# special:crook:masked-cheese | ask | w-4 | m-2
! Do not mind the mask and the axe. The cheese smells! Try a piece first. May I build a stall from four planks? | |
> yes 3 | g50 | The man in the black mask has sold nine cheeses. Children come to watch his axe.
> no 3 | g-20 | Black Bartel sells his cheese in the next town now. Your people walk there, and shut their eyes to pay.
# special:crook:sack-man | gift | g50 m1 | m-2
> no 1 | g-15 | The purse at the gate is gone. Everybody watched the man with the sack, so nobody saw the other man.
# special:crook:peg-leg | risk | b-3 p1 | m-2
! I was a pirate, Your Majesty. Here is a list of what I took, with your spoon. May I work it off, for three loaves? | |
> yes 4 70% | g60 m1 | Petronella has crossed out the last line on her list. It was a spoon, and it was yours.
> yes 4 30% | b-8 | Petronella's old crew came for supper: eleven men, one parrot, and then no bread.
> no 0 | g8 |
# special:crook:poison-woman | ask | g-30 | -
> yes 2 | b13 | The rats have moved out of the grain. They left a note: the soup was terrible.
> no 3 | b-6 | The rats had a party in your grain. The cat was one of the guests.
# special:crook:lock-man | ask | g-30 | -
> yes 3 | g50 m1 | Somebody tried the new lock last night. He gave up and left his spoon, and his purse.
> no 2 | g-40 | The old lock was opened with a spoon last night. Forty coins went for a walk.
# special:crook:grugg | ask | b-5 p1 | m-2
> yes 3 | w13 | Grugg pulled out six dead trees with his hands. He said sorry to every one of them.
> no 0 | w-5 | Grugg closed the gate behind him, very gently. The bench is better than the gate now.
# special:crook:bad-news | ask | w-6 | -
> yes 3 | b12 m1 | The mill has a dry roof, and the miller sings again. The bread is twice as good.
> no 2 | b-7 | It rained into the mill. Seven sacks of flour are now one very big dumpling.
# special:crook:real-nose | ask | b-7 p4 | m-3
> yes 4 | m2 | The nine people with no home have built one. A big red nose looks out of the window.
> no 2 | p-3 | Some neighbours ran after the big red nose in the rain, with blankets and soup. They have not come back.
# special:crook:treasure-map | risk | b-6 | m-1
> yes 5 60% | g70 m1 | Walburga found the treasure and cut it in two halves. You got the bigger one.
> yes 5 40% | m-1 | The treasure was a chest of left boots. Walburga is very happy, and you less so.
> no 3 | g-12 | Walburga dug where her map said X. It was the crossroads, and every cart has been down there to look.
# special:crook:bang-man | ask | g-20 m-1 | m-1
> yes 2 | g70 | The rock on the road is gone, and the carts roll in. A goose is still a little deaf.
> no 0 | g-15 | The rock still lies on the road. One cart tried to climb it, and is still up there.

# special:captain:storm-knee | ask | w-8 | -
> yes 3 | g60 m1 | The storm came on Tuesday, as the knee had said. All the ships are whole and full.
> no 3 | w-9 | The storm broke two masts. Captain Keel says nothing. She only looks at her knee.
# special:captain:homesick | both | m3 g-30 | g30 m-3
! My best sailor cries into the soup. He misses his goat. Shall he go home, which costs thirty coins, or sail and earn? | |
> yes 4 | g30 | The homesick sailor came back, and he brought his goat. She can already tie three knots.
> no 3 | m1 | The sailor has painted a goat on the wall of his cabin. He says good night to it.
# special:captain:rocks | both | p4 g-70 | g50 m-5
! Four people sit on the rocks. We have room for them, or for cloth worth seventy coins. Another ship may come. Or not. | |
> yes 4 | w5 | The people from the rocks are ship builders! They have made you a mast to say thank you.
> no 4 | g30 m-1 | The dry cloth sold well. A strange ship took the people home, and told the whole coast.
# special:captain:small-hole | ask | w-4 | m-1
> yes 3 | g40 | The ship with the four new boards came home dry. Even the biscuits were dry.
> no 4 | w-10 | The small hole is a big hole now. Captain Keel counted ninety fish in her cabin.
# special:captain:fog | risk | g-20 | m-1
! I know a shortcut through the fog! Completely safe! I lost only one ship there. Or three! Twenty coins for lamps? | |
> yes 3 40% | g70 m2 | Captain Thunderbeard came through the fog in one day. He had his eyes closed.
> yes 3 60% | w-9 m-1 | In the fog Captain Thunderbeard found a rock. He found it with the front of the ship.
> no 3 | g20 | The long way was so boring that Captain Thunderbeard stopped at every market. He has sold all but his hat.
# special:captain:whale | both | b-9 m2 | g30 m-1
> yes 3 | g40 | The whale has eaten well. Now she pushes slow ships into the harbour with her nose.
> no 2 | w-5 g20 | The whale turned over in her sleep. One ship is flat, and the others were very quick.
# special:captain:race | risk | g-20 | m-1
> yes 2 55% | g40 m4 | The ship race ended with both noses in one line. The whole town won its bets!
> yes 2 45% | w-9 m1 | Both ships wanted to be first at the pier. The pier was the last one to know.
> no 2 | b-4 | Both captains still stand on the pier and argue about who won. The fish has waited since Monday.
# special:captain:cheese-cannon | tempt | g60 b-4 | m1
> yes 3 | g-50 m-9 | A flying cheese went through the window of another king. He sent it back, with a bill.
> no 0 | b5 | At your kitchen door his arms gave up. It was the biggest cheese, and it stays here.
# special:captain:humming-crate | risk | b-3 | m-1
> yes 2 60% | g50 m4 | In the crate was a music box as big as a cow. The harbour dances at noon.
> yes 2 40% | b-6 m-1 | In the crate were nine hundred bees. They sang because they were hungry.
> no 3 | b6 | The humming crate swam past the harbour in the evening. All the fish came along to listen, into our nets.
# special:captain:herrings | both | b-7 m1 | b8 m-1
! The herrings say that our nets hurt. If we rest and live on seven loaves, they bring friends. Do we trust fish? | |
> yes 5 | b8 | The herrings kept their word. They came back, and each of them brought a friend.
> no 4 | b-6 | The herrings have told the whole sea about our nets. There is fish everywhere, but not here.
# special:captain:island-child | ask | g-30 | m-3
> yes 4 | m4 | The bottle came back with a drawing in it. It is you, with a candle and very big ears.
> no 3 | g-20 | A merchant ship sailed past the small dark island, and then into it. Nobody had seen a light there.
# special:captain:turtle | risk | w-5 | m-1
! I found an island that breathes. It is a turtle. Three families want to build on it, with five planks. It sleeps. Now. | |
> yes 4 50% | g60 m2 | The turtle island swims from town to town with a market on its back. Business is good!
> yes 4 50% | p-3 m-1 | The turtle woke up and went to see her mother. Three families went with her.
> no 3 50% | b5 | The turtle island turned over in its sleep. The wave came up the harbour steps, and it was full of fish.
> no 3 50% | w-5 | The turtle island had a dream and waved one foot. The wave took a part of your pier along.
# special:captain:island-sale | both | g-60 p2 | m1
> yes 5 | g60 m-2 | The island sends coconuts and coins. And a long letter from the man who was not asked.
> no 4 | g-20 | Somebody else has bought the small island. Every stop there costs our ships a coin now.
# special:captain:silk | tempt | g70 | m1
> yes 3 | g-60 m-12 | The owners of the cheap silk stood at the gate. They knew every ribbon by its name.
> no 2 | g25 | The real owners of the silk have come to trade here. They had heard about the captain with the empty hands.
# special:captain:pepper | risk | g-50 | m-1
> yes 5 65% | g70 b5 | The pepper ship is home! The cook has cried for joy, or because of the pepper.
> yes 5 35% | m-1 | The whole crew sneezed at once. The pepper is in the sea, and now the fish sneeze.
> no 3 | g15 | Captain Goldlace had no pepper to fetch, so she took turnips. Nobody sneezed, and she sold them all.
# special:captain:biscuits | tempt | g50 | m1
> yes 3 | m-9 p-2 | The sailors have counted their biscuits. Now they row in circles, and they sing about you.
> no 2 | g25 | The sailors found out who had saved their sixth biscuit. They rowed home a day early, with a full ship.

# special:question:bridge | both | m6 w-12 | g70 m-6
> yes 5 | p5 w-9 | Five people moved in over the free bridge. So many carts came too that it has a hole.
> no 4 | w10 p-3 | The coins from the bridge paid for new boards. Three poor people left, the long way round.
# special:question:soldiers | both | m8 | m-6
> yes 3 | g-70 m-2 | Robbers came at two in the morning. They even pulled up the blankets of the soldiers.
> no 3 | g70 m1 | The tired soldiers caught two rich robbers. Then they fell asleep on top of them.
# special:question:cake | both | m6 b-10 | p4 b-10
> yes 3 | g50 m-2 | The oldest woman ate the cake and remembered where her gold is. The hungry ones only watched.
> no 4 | w12 m-3 | The hungry boy chopped wood for four days, full of cake. The old ones do not greet him.
# special:question:bell | both | m7 b-12 | b10 m-7
> yes 2 | p4 b-4 | The lost child followed the bell home, with four others. The tired baker burnt the rolls.
> no 2 | b13 | The child was asleep in a hay cart all night. The baker is well, and bakes for two.
# special:question:oak | both | w14 m-7 | m7 g-50
> yes 5 | p6 m-1 | The new hospital has made six people well. In every bed there is a board of the old oak.
> no 5 | p3 w-9 | The hospital stands in the wet meadow now. It is small, and it needs a lot of firewood.
# special:question:share-bread | both | b-14 m4 | b10 m-7
> yes 5 | g70 | The next town can eat again. It sent seventy coins, and a cow with a ribbon.
> no 5 | g60 | The next town buys our bread now, at our price. Nobody there waves any more.
# special:question:brave-son | both | m-7 | m7 g-50
> yes 4 | w13 m3 | The son from the barrel makes barrels now, very good ones. His mother has the first.
> no 4 | g-40 | The brave son has a statue now. He would like a second one, with a horse.
# special:question:wolf | both | m7 | g50 m-6
> yes 4 | b-13 m2 | The wolf took two more sheep. Then his five children were seen, and everybody said oh.
> no 4 | b10 | No sheep was lost this week. Five small wolves sit outside the prison and wait.
# special:question:school | both | b-14 m3 | b14 m-5
> yes 5 | g70 m2 | A girl from the summer school read a contract aloud. It saved the town seventy coins.
> no 5 | w10 m-2 | The children brought in the harvest and built a barn. On the door they wrote: BARM.
# special:question:bread-thief | both | m4 b-12 | g50 m-7
> yes 3 | w10 | Every evening a father chops wood for the town. Nobody asks him, and everybody knows why.
> no 3 | b10 | Nobody steals bread any more. Four children live with their aunt, and count the days.
# special:question:poet-goats | both | m6 b-9 | b12 m-5
> yes 4 | m3 w-9 | The poet burnt nine logs and wrote one line. It is a very good line.
> no 4 | b8 w-7 | The goats gave milk all winter. They have also eaten the door.
# special:question:clock | both | g50 m-6 | m6 g-50
> yes 3 | b13 m-1 | The bread is ready on time, like everything else. Nobody has ten minutes for a talk now.
> no 3 | p3 g-50 | Three guests missed the coach because of the slow clock, and stayed. The coachman sent a bill.
# special:question:feast | both | g-70 m9 | g50 m-6
> yes 4 | p6 b-12 | Six people came for the great feast and never went home. They are still eating.
> no 4 | g70 | The winter money has grown a little. Nobody can say what happened this year.
# special:question:old-promise | both | w-14 m4 | w12 m-5
> yes 5 | g70 | The monks found a purse of your grandfather, and sent it back. A promise is a promise.
> no 5 | g50 p-2 | The monks sell honey now to buy their wood, and pay taxes. Two of them have left.
# special:question:dam | both | b14 m-6 | m6 b-10
> yes 5 | g50 p-3 | The mill turns day and night and pays well. Three fishers have packed their nets.
> no 5 | b10 w-9 | The wild river brought a lot of salmon. It also took the old pier with it.
# special:question:runaway | both | p5 m-6 | g60 m-5
> yes 4 | m7 g-50 | The soldier who ran away has put out a fire, alone. He says that he was very afraid.
> no 4 | g50 m-4 | The bed of the runaway is rented to a merchant. His old friends eat in silence.
# special:question:wall-music | both | w-14 m-2 | g-70 m8
> yes 5 | g70 p4 | Behind the new wall four merchants feel safe and pay taxes. It is very quiet there.
> no 5 | p5 g-60 | Five singers moved in because of the music. Robbers came as well, and hummed along.
# special:question:donkey | both | m6 b-12 | b11 m-7
> yes 4 | m5 b-8 | The old donkey carries children now, very slowly. And he eats like four.
> no 4 | b8 g20 | A young cow has the place of the donkey. Every evening she looks for somebody at the door.
# special:question:pay | both | m7 g-50 | w13 m-6
> yes 4 | m3 w-9 | Everybody earns the same. The fastest woodcutter has learned to whistle and to sit.
> no 4 | g60 p-2 | The strong ones work until midnight and pay more taxes. Two slow ones have left the town.
# special:question:proud-gift | both | g70 m-4 | m5 g-40
> yes 4 | b10 m-4 | There is bread for the poor every day. First they must sing for the merchant, twice.
> no 4 | m3 b-9 | The poor are proud of you, and hungry. You sent them nine loaves without a song.
`);
