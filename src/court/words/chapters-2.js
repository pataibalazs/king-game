// The price of the chapters, second half: the long stories of the places and the feasts, the promises with their thanks,
// and the visitors of the town square. How a row is written stands at the top of court/weights.js.
// The first visits of the promises keep their old words, because errands.js has other ones for the second time.

// ---- the endless carrot, Crooked Lane, the goose for mayor, the small day
COURT_TEXTS.push(`
# place-carrot | both | w-5 m3 | b4 g-10
! I pulled at a carrot all day long, and it has no END! Shall I dig after it? I need planks. Or I pull on, bite by bite. | |
# place-carrot-cellar | risk | w-2 | g-10
! A carrot came through my ceiling and went out through my floor! May I dig around it? It is gold down there, or air. | |
> yes 3 60% | g50 | Digby dug around the carrot and hit gold. The carrot wants half of it.
> yes 3 40% | w-7 | Digby dug too far. The mine has a window now, and a mole looks in.
# place-carrot-pull | ask | b-6 p4 | p-1
! I pulled the carrot up two steps. Then it pulled ME down three! May forty men help me? They want lunch first. | |
# place-carrot-letter | both | b-5 p2 | b5 m-2
! Somebody has cut words into the carrot! "This is OURS. Who is pulling?" Do we write back and share it? | |
# place-carrot-girl | ask | b-4 p2 | p-2
> yes 2 | g30 | The girl from the other side of the world paid for her lunch. Her coins fall upwards.
# place-carrot-tube | ask | w-9 p3 m4 | m-4
! We made a hole through the whole carrot! Now we can talk. May this end stay in your hall? It needs a strong stand. | |
> yes 3 | g40 | The other side of the world ordered forty hats by carrot. The money smells of soup.
# place-carrot-snap | tempt | b14 | w-7 p5
! SNAP! They have one half, and we have nine carts full! Shall I cook it? Or we put planks on it and have a bridge. | |
> yes 4 | m-14 | On the other side they have only the green end of the carrot. They sing sad songs about us.
# place-street | ask | g-30 m3 | p-2
! I am Crooked Lane. I have lain here for ninety years! May I go to the sea for one week? You get no rent from there. | |
# place-street-turn | trap | p-4 g-10 | w-2
! Crooked Lane lies on its other side, all doors to the wall! Shall I tickle it back? People are inside, and it can run. | |
# place-street-beach | both | g40 b-4 | b5 p-2
! A whole street lies on my beach! It pays me well, but my nets have no room now. May it stay until Sunday? | |
# place-street-castle | both | g-30 m3 | g40 m-2
! Help! King Duncan has parked his castle on me! He pays rent, but all my rooms are dark. Do we blow him off? | |
# place-street-love | ask | w-9 p4 | p-2
! I met a street by the sea. She is so STRAIGHT! May she come home and be my corner? She needs a few new planks. | |
> yes 4 | g40 | There is a shop on the new corner. It sells maps to people who got lost at the corner.
# place-street-alley | ask | w-8 p3 m5 | m-4
! We have a small alley now! It is afraid of the dark. May it sleep in your hall, by a fire that burns all night? | |
# place-street-tour | tempt | g70 p-6 | p3 m-1
! I like it out there! May I see the world? You get my rent for ten years today. My people come with me, of course. | |
# place-mayor | ask | b-6 p3 | m-2
! The town needs a mayor! I promise free cake, two summers and no Mondays. May people vote? The cake is from you. | |
# place-mayor-goose | both | g-30 m4 | g20 m-2
! A guest of my hotel wants to be mayor, too! She is a goose, and mayors do not pay for their rooms. May she? | |
# place-mayor-march | ask | b-5 p3 | p-3
! HONK! (Eighty hungry geese with signs, and half the town behind them. The signs say HONK. May she stand now?) | |
# place-mayor-vote | trap | g-40 m-1 | m2
! I got one vote, Your Majesty. MINE! The goose got all the others. Shall we count again? The counters want gold. | |
# place-mayor-desk | trap | b-7 m1 | m-1
! Honk! (Her first law: free bread for everybody who has a beak. Even if it is a paper one. Will you sign it?) | |
> yes 2 | b-7 | Even the tax man wears a paper beak now. He came for free bread four times.
# place-mayor-chain | ask | w-10 p4 m3 | m-3
! Honk! (A good job, but from the chair she cannot see the pond. May she have a balcony? A wide one, of good wood?) | |
> yes 3 | g30 | People pay to stand under the balcony of the mayor. The first row gets an umbrella.
# place-mayor-eggs | both | b-9 p3 m4 | g50 m-1
! Honk! (The law has hatched! Five hungry goslings. Shall they be the council? They could also go and catch thieves.) | |
# place-mayor-south | both | b-9 p4 m1 | g50 p-5
! My geese left for the south on FOOT, and half the town walks with them! All bills are paid. Do I call them back for supper? | |
> no 5 | g30 m1 | A card with coins in it came from the south. It says "Honk", and "Thank you".
# place-day | ask | b-4 p2 | p-1
! I made the new calendar, and one small, hungry day is left over! No week wants it. May it sit here? | |
# place-day-door | ask | w-4 m2 | m-2
! Excuse me. I am a day that nobody has used yet. It rains on me out there. May I come in and sit by your fire? | |
# place-day-lost | both | g30 m-2 | g-30 m3
! A small day ran through the town! It was Sunday for ten minutes, and nobody worked! Do we catch it? | |
# place-day-name | both | b-5 g-20 m4 | b3 m-1
! I have no name. People only call me "not today". May I be your birthday? With cake and presents for everybody? | |
# place-day-week | both | b5 m-2 | b-5 m1
! The small day got into every week! Eight days to eat, and no weekend! May I cut it out again? | |
> no 4 | g30 | Everybody went to work on the eighth day, by mistake. The shops are full of coins.
# place-day-feast | ask | b-9 p3 m5 | m-3
! I practised! I can do morning, noon and a very long supper for all. May I come every year? | |
# place-day-gift | both | g70 m-3 | g-30 m5
! King Hugo is six and pays a lot for more Saturdays. Shall I go to him? Or do I stay, and nobody here works? | |
`);

// ---- the machine and the oven, the goose at the opera, the two chairs
COURT_TEXTS.push(`
# feast-oven | ask | b-5 m2 | w-4
! Gulp eats only BREAD now, and he sighs at it! He is in love with your oven. Do I tell her? She burns when she blushes. | |
# feast-oven-walk | trap | w-8 | g-5 m1
! Clonk! (He walked through the garden to look at her. He is as heavy as a house. May he knock? The door looks afraid.) | |
# feast-oven-answer | both | b-5 m3 | b4 m-1
! That big thing sends me ROSES! Tin ones! May he visit me? I cannot bake while I blush, so there is less bread. | |
# feast-oven-letters | trap | g-5 m-3 | g30
! There is a letter in every roll! "My dear Clonk..." The guests chew, cry and buy three more! Do I stop it? | |
# feast-oven-date | ask | g-40 m3 | m-2
! Clonk! (Supper for two! He ate the plates, and she burned the soup. Bliss! May he go again? With new plates?) | |
# feast-oven-cold | ask | w-4 b7 | b-7
# feast-oven-pipe | ask | g-50 p3 m4 | m-4
! He is too big for the kitchen, and she hates stairs. But a PIPE could cross your hall! Copper is not cheap. May I? | |
> yes 4 | w8 | The kisses in the pipe heat the whole hall. Nobody needs firewood there any more.
# feast-oven-friends | both | b-6 m5 | w9 m-2
! Clonk. (She likes him, as a friend. She burns him rolls every day. Is that good, too? Or he chops wood, alone.) | |
# feast-opera | tempt | g60 m-2 | m1
! I saw your goose dance! I pay well, and I take her to my opera, far from her pond and her friends. May I have her? | |
> yes 2 | m-7 | The pond is so quiet without its goose that the frogs tell each other sad jokes.
# feast-opera-pond | gift | g20 | m-1
! Honk! (A man throws roses and coins into her pond and weeps so well! May she sing for him, just once?) | |
# feast-opera-first | ask | w-9 p1 | p-1
! She sang HONK for two hours, and nobody left! But she wants a pond on the stage, with a wooden edge. All right? | |
> yes 3 | g40 | People pay double for the first row at the opera. They bring fishing rods.
# feast-opera-diva | both | g40 m-2 | g-20 p2
! For thirty years I sang here, and now they clap for a BIRD! Must I share my stage? Two stars do sell more tickets. | |
# feast-opera-strike | ask | b-5 m2 | w-4
! Honk! (She will not sing tonight! The great lady calls her "supper". Shall the two make up over a big cake?) | |
# feast-opera-voice | gift | g30 | m-2
! My voice has flown away, over the pond, and now SHE sings with it! And we are sold out! Will you ask for it back? | |
# feast-opera-duet | ask | b-10 p2 m6 | m-3
! Tonight they sing together! A love song about BREAD! May they try it out here? Everybody will want a slice. | |
# feast-opera-home | both | g-30 p5 | g60 p-3
! Honk. (Nine hundred people pay to hear her, and not one of them has a crust for her. May she come home?) | |
# feast-chairs | both | g20 m-2 | g-30 p3
! Two of your chairs must never stand side by side! Soon there are THREE, and chairs need polish! Do I part them? | |
# feast-chairs-door | risk | m1 | m-1
! I stand by the door, she stands by the stove. I see only ONE of her legs! May I move a bit? Nobody will trip. I hope. | |
> yes 2 60% | b6 | A chair that walks at night met the mice in the pantry. The mice have moved out.
> yes 2 40% | g-40 | The guard fell over a chair that was not there yesterday. He was carrying the good plates.
# feast-chairs-night | trap | g-5 m-3 | m2
! Creak, creak! I have caught two chairs! They stood in the moonlight and held arms. Do I arrest them? | |
# feast-chairs-first | ask | b-4 p2 | b-3
! Good morning! This is our little one. Three legs, no manners, and always hungry! May he come to supper? | |
# feast-chairs-many | ask | w-9 | b-5
! There are FORTY of them now! They ran over my foot, and next they run through the soup! Shall I build a fence? | |
> yes 3 | g40 | Stool number six fell over the fence. Everybody had bet on him, and the king got the coins.
# feast-chairs-school | both | g-30 m3 | w5 m-2
! Our little ones must learn to stand still. May I open a school, with a bell? Or they go and carry wood. | |
# feast-chairs-party | both | b-6 p3 | b3 p-1
! Forty stools came to my party, dear! They dance so well, and they eat ALL the cake! May I keep them a while? | |
# feast-chairs-last | ask | w-8 p2 m5 | m-4
! They have all gone to good houses. Only he is left! May he live with you? He grows, and always needs new legs. | |
# feast-chairs-wild | both | b-7 p5 | w12 m-3
! The stools ran off into the forest! They eat moss and leave dry wood at our door. Do I call them back, with cake? | |
`);

// ---- the promises of the kitchen, the forest and the inn
COURT_TEXTS.push(`
# errand-rolls | ask | b-3 m1 | b-2
# errand-rolls-thanks | tempt | g40 m-3 | m1
! Mother ate all ten rolls and danced, dear! She sends you her egg money. It is all she has. Will you take it? | |
# errand-golden | ask | b-4 p2 | p-1
# errand-golden-thanks | trap | g-50 | -
! The golden roll lights my whole tent! I can see my magic hat again. Put your gold in, and more comes out! All right? | |
? g50 m1 | m1
> yes 1 | m-2 | A bag of royal gold went into a magic hat. A pigeon came out. It looked very well fed.
# errand-clean | ask | b-4 w-2 p3 | p-3
# errand-clean-thanks | gift | g20 b3 | m1
# errand-round | ask | b-5 p2 | w-4
# errand-round-thanks | tempt | g60 | m2
! Twenty rolls, and not one crumb left! Will you take our gold? It is from a bakery. The baker was asleep. | Put it away quickly! It still smells of buns. |
> yes 3 | g-60 m-7 | A baker came to fetch his gold. He had a rolling pin and a very good memory.
# errand-row | both | b-4 m2 | b2 m-1
# errand-row-thanks | gift | g30 b3 | m1
# errand-bear | ask | b-8 m3 | m-1
> no 2 | b-8 m-1 | The bear in the mill had flour for breakfast, sack after sack. He is a white bear now.
# errand-bear-thanks | both | g60 m-3 | b-3 m3
! The bear ate, bowed and turned my mill for a week! Shall we share his wages? He looks at the coins and thinks of honey. | |
# errand-fence | ask | w-5 p2 | b-4
# errand-fence-thanks | gift | g20 | -
# errand-swings | trap | w-2 m1 | -
> yes 2 | w-9 | Sir Edgar practises big swings at home. He has no doors left, and half a table.
# errand-swings-thanks | tempt | g40 | g-5 m2
! I swung like you and beat a scarecrow! It had coins in its straw. Nobody guards the field now. Do we share the coins? | |
> yes 3 | b-14 | The field has no scarecrow any more. Four hundred crows had lunch there and said thank you.
# errand-masts | ask | w-8 p3 | g-30
# errand-masts-thanks | both | g40 m-2 | g-20 m2
! Five trees, five masts, and nothing leans! The captain paid me well. Do you want half? Or I buy a lot of paint. | |
> no 4 | g20 | The ship with the smiling king on its sail was first in every harbour. It sent home a purse.
# errand-marks | risk | b-3 | w-2
> yes 2 60% | w7 m1 | The squirrels are in a good mood. They showed Hazel a pile of logs that a storm forgot.
> yes 2 40% | m-3 | The squirrels are practising their marks. The royal trousers got a one.
# errand-marks-thanks | tempt | b10 | m1
! Ten points from every squirrel! The prize is a sack with all their nuts for the winter. Will you take it? | |
> yes 4 | b-8 m-7 | The squirrels have no nuts left. They stand at every door, with very small bowls.
# errand-chimneys | ask | w-10 p3 m2 | p-3
# errand-chimneys-thanks | tempt | g70 m-4 | p2 m2
! Forty chimneys smoke! Forty poor families put their last coins into a hat for you. Will you take them? | |
> yes 3 | p-3 | Two families left the warm street. They had wood for the stove, but no money for the pot.
# errand-plank | ask | w-4 p1 | p-2
# errand-plank-thanks | risk | g30 | m-1
! The new plank is so nice that my crew have lunch on it! Shall I share our treasure? It is honest! Mostly. | Half for you! If a count asks, you found it. |
> yes 3 50% | g30 m1 | The chest of the pirates has a second bottom. There was more gold in it, and a parrot.
> yes 3 50% | g-70 m-2 | A count saw his own coins in the royal chest. He knew each one by its first name.
# errand-cards | ask | g-30 m2 | m-1
# errand-cards-thanks | both | g40 m-2 | b-6 p3
! What a game! They all paid their bills. All of them! Would you like the money? Or free soup for everybody? | |
# errand-faces | both | g-20 p2 | g10 m-1
# errand-faces-thanks | gift | g30 | m1
# errand-camel | risk | g-20 | m-1
> yes 2 60% | g40 | The whole inn bets on the king against a camel. The inn pays the king for the full house.
> yes 2 40% | g-30 m-1 | The camel heard about the king and practises at night. All our bets are on the wrong one.
# errand-camel-thanks | both | g70 m-4 | b-3 m3
! Ten turns! The camel bows, and that takes her an hour. Will you take her prize money? She wanted a scarf and a big lunch. | |
# errand-ball | ask | g-30 m3 | m-2
# errand-ball-thanks | tempt | g50 | m2
! Twenty pairs, and even Duke Mumble smiled! May I thank you with my pocket money? Father counts it on Fridays. | Put it away quickly! Today is Thursday. |
> yes 1 | g-80 m-6 | It is Friday. A royal father counted the pocket money of his daughter, and then he counted ours.
`);

// ---- the promises of the harbour, the hall and the castle
COURT_TEXTS.push(`
# errand-cats | ask | b-4 m2 | b-4
# errand-cats-thanks | gift | g30 | m1
# errand-boot | risk | b-2 | m-1
> yes 2 60% | b7 | Old Nemo looked for his boot and found a net full of herrings. They were not looking for him.
> yes 2 40% | w-6 | Old Nemo hopped along the pier on one boot. The pier has more holes than boards now.
# errand-boot-thanks | both | g30 m-2 | w-4 m2
! My boot is back, and a crab lives in it! He pays rent. Shall we share it? Or I build him a chimney. | |
# errand-cod | trap | b-4 | -
> yes 2 | m-4 | Marcel gave everybody a free spoon of cod ice cream. The whole square brushed its teeth.
# errand-cod-thanks | both | g50 p-3 | g-20 p2
! Cod ice cream is sold out! The seals came back four times, and they are poor now. Will you take your share? | |
# errand-fleet | ask | w-9 m4 | g-30
# errand-fleet-thanks | gift | b6 g10 | m1
# errand-counting | risk | g-10 | g-5
> yes 2 60% | g50 m1 | The counting machine found a purse under the king. He had been sitting on it.
> yes 2 40% | g-40 | The counting machine was hungry and ate some gold. It counted the coins on the way down.
# errand-counting-thanks | tempt | g50 | m2
! Sixty! It counted them all night, and then it purred. It wants to buy oil. Will you take its first wages? | |
> yes 3 | g-50 m-7 | The counting machine has no money for oil. It got stuck at "one", and all the bills are wrong.
# errand-honest | risk | p1 | p-1
> yes 3 60% | g40 | A pirate watched the harbour all day. A thief saw her there and gave everything back.
> yes 3 40% | g-50 m-1 | A pirate kept her hands in her pockets. The pockets were full of royal spoons.
# errand-honest-thanks | gift | g50 | m2
# errand-lanterns | risk | w-4 | g-10
> yes 2 60% | g50 | Marla sells places for the lantern feast already. The best ones are in a tree.
> yes 2 40% | w-7 m-1 | Marla tried one of 900 lanterns in her shed. It was a very bright shed, for a short time.
# errand-lanterns-thanks | tempt | g70 | m1
> yes 3 | g-80 m-9 | Two men have bought the same empty sky. Both want their money back, and one wants the moon.
# errand-letters | ask | w-4 p2 | p-1
# errand-letters-thanks | tempt | g50 p-4 | p3
! All twenty letters found a door! The new people have only a table and a few coins. May they thank you with the coins? | |
# errand-heavy | both | b-5 m2 | b2 m-1
# errand-heavy-thanks | both | g60 m-4 | b-4 p2
! Hup! I lifted all of it, and the whole square clapped! Will you take half of the coins? Or I eat eggs for nine. | |
# errand-echo | ask | b-5 m2 | b-3
# errand-echo-thanks | risk | b5 | -
! The pantry is so full that the echo has moved out! May I give you the bag that it left behind? Something moves in it. | |
> yes 2 50% | b5 m1 | In the bag of the echo there was a whole cheese. The cheese says nothing, luckily.
> yes 2 50% | b-5 m-4 | The bag of the echo was open. Now the hall says everything twice... twice...
# errand-noes | both | g-20 m2 | g20 m-1
# errand-noes-thanks | trap | g20 m-4 | m3
! Three times no! My cats stood up for you! And now the last test: will you take this very nice gift? | |
? g20 m2 | m-2
# errand-patience | both | g-20 m2 | g20 m-2
# errand-patience-thanks | tempt | g30 m-3 | m2
! My book is sold out! Both copies! I bought them with my last money. Will you take your part of it? | |
# errand-sleep | both | g-30 m3 | g20 m-2
# errand-sleep-thanks | gift | b5 | -
! You look as fresh as a peach! A peach with a beard. I baked you a sleeping cake. Will you take it? | |
# errand-seat | ask | w-6 m3 | m-1
# errand-seat-thanks | gift | g30 b1 | m1
# errand-four | both | b-5 m2 | b2 m-1
# errand-four-thanks | both | g40 m-2 | w-4 m2
! You did it with FEET! Will you have our prize? If not, all four of me fight over it, and the chairs will fly. | |
# errand-onions | ask | w-3 m1 | b-4
# errand-onions-thanks | both | b8 m-2 | g20 m-1
! Three onions brought four more! Everybody cries. Will you take a pot home? Or I send my soup to the soup fair. | |
# errand-deeper | risk | w-3 | m-1
> yes 3 60% | g50 | The light of the lost lamp fell on gold in the wall. A mole says that it is not his.
> yes 3 40% | w-7 | The long ladder in the mine broke. The echo said "ouch" before anybody fell.
# errand-deeper-thanks | tempt | g60 | m1
! My lamp! It has seen things. It brought gold that somebody down there was still counting. Will you take it? | |
> yes 3 | w-12 m-6 | Somebody knocked from below and wanted his gold back. He knocked until the floor fell in.
# errand-thirsty | gift | b4 | b-2
# errand-thirsty-thanks | gift | b5 | m1
# errand-tea | ask | b-4 p2 | p-1
> no 2 | w-6 m-1 | The dragon with the cold sneezed again. The curtains, a fence and one eyebrow are gone.
# errand-tea-thanks | trap | b3 | m-1
! He drank a bathtub of tea and baked you a loaf! It fell on my table, and I have no table now. Take a big bite? | |
? b6 m1 | m-1
> yes 2 | g-40 m-1 | The king bit into the bread of a dragon. The bread won, and the tooth doctor sent a bill.
# errand-trader | risk | g-20 | g-10
> yes 2 60% | g50 m1 | The market sold a hen to a man who had come to sell a hen. The king got a coin from both.
> yes 2 40% | g-30 | Marla sold the king his own second-best hat. He says that it was a very good price.
# errand-trader-thanks | tempt | g50 m-1 | m1
! The whole market talks about you! I sell the talk, too. Even the one about your nightcap. Will you take your share? | |
> yes 3 | m-9 | For ten coins, Marla tells what the king wears in bed. The whole hall is giggling.
# errand-house | ask | w-10 p4 | p-1
# errand-house-thanks | risk | w7 | w-2 m1
! It stands! It even stands the right way up! But a pile of big planks is left over. Do you want them? Is that normal? | |
> yes 2 60% | g30 m1 | The new house hums in the wind, because some planks are missing. People pay to listen.
> yes 2 40% | w-13 m-2 | The new house sat down in the night. It had needed those planks after all.
# errand-hungry | ask | b-6 m3 | b-4
# errand-hungry-thanks | both | g30 m-2 | b-2 m1
! They are full, and they said so all at once! A purse was in the straw, and the goat looks worried. Does it belong to you? | |
> no 4 | g20 | The small bank of the goat had a good week. She sent the king his share, with some hay.
# errand-cuddle | gift | m2 | m-1
# errand-cuddle-thanks | ask | b-8 p1 | p-1
! He tore up all the poems and ate them! His twelve friends came to see it, and they are hungry. Can they stay a bit? | |
> yes 4 | w8 | The twelve friends of the donkey pulled a cart of logs home for the king. They sang, sadly.
# errand-shiny | both | g-20 p2 | g20 m-2
# errand-shiny-thanks | both | g30 m-1 | w-2 m2
# errand-drysandwich | ask | w-5 m2 | b-4
# errand-drysandwich-thanks | risk | b4 | b-2 m1
! It rained, and I ate a DRY sandwich! Will you take some bread, too? You must hold it up, and it is rather windy. | |
> yes 1 60% | m3 | The king walked through the rain under a slice of bread. The ducks clapped.
> yes 1 40% | g-40 b-4 | The wind took the king's bread and his second-best crown. The ducks have both now.
# errand-newideas | risk | w-5 | p-2
> yes 3 60% | g50 m2 | Ada fell over an idea and sold it. It is a spoon with a lid, and everybody has one now.
> yes 3 40% | w-3 m-2 | The machine of Ida heard that somebody has new ideas. It had nine at once, and eight went bang.
# errand-newideas-thanks | both | g50 p-2 | g-10 m2
! Three new things! I sold my notes, and now I can have loud ideas again, all night long! May I share the money? | |
# errand-warmlumps | ask | w-4 b-2 m3 | b-3
# errand-warmlumps-thanks | gift | b5 | m1
`);

// ---- the town square, what the king has found in the cellar, the guests who lodge elsewhere, and thanks for smaller things
COURT_TEXTS.push(`
# square-school | ask | g-20 p2 | p-1
> yes 4 | g30 | The children counted the royal gold again. A few coins had been behind the chest all the time.
# square-fountain | tempt | g60 m-1 | m2
> yes 3 | m-9 | Nineteen wishes will not come true. One was about a pony, and the pony is cross, too.
# square-bathhouse | ask | w-7 p3 | p-1
# square-theatre | ask | w-8 | p-1
> yes 3 | g60 | People come twice to cry at the third tree from the left. The theatre sent a full hat.
# square-windmill | ask | g-30 b9 | b-4
! The new windmill is so quick that the flour flies away! May I catch it with your best curtains? You will need new ones. | |
# square-library | tempt | g50 m-5 | m2
! A book came back after eighty years! The reader is ninety, with a thin purse. May I ask for the late fee? | He counts slowly. He says it was a slow book, too. |
# square-observatory | ask | g-40 p3 | p-1
! I found a new star, and it blinks when I say your name! May I put it on the big map? The ink is made of gold. | |
# square-clinic | trap | g-30 m1 | m1
! Everybody is healthy now, and my nurses are bored! May they bandage the town wall? It takes every bandage we have. | |
> yes 3 | m-3 | A boy fell off the town wall and hurt his knee. All the bandages were on the wall.
# square-bandstand | risk | g-30 | m-1
> yes 2 60% | g30 m3 | People dance backwards to the backwards song. They bump into the hat of the band and pay.
> yes 2 40% | m-4 | The band played its song backwards at night. It woke nine babies, and they cry forwards.
# square-shoes | ask | w-7 p1 | p-1
! You have all the left shoes, Your Majesty. I have the right ones! May they finally meet? They need a dance floor. | |
> yes 4 | g40 | People pay to see four hundred pairs of shoes dance. The socks have to wait outside.
# square-clouds | both | w8 p-2 | g-20 p2
! A small cloud follows me home! May I leave it over your forest? The trees will grow, and all picnics will be wet. | |
# square-geese | ask | g-40 m1 | g-20
> yes 4 | g40 | The goose with the wool pillow slept for four days. She paid for eight.
# cellar-beet | ask | w-6 m2 | m-1
> yes 3 | g30 | People paid to lick the pot of the first beet. Their tongues are still red.
# cellar-jam | risk | m1 | -
> yes 2 60% | b12 m2 | The old jam tastes of a summer that nobody remembers. The whole mill street has sticky fingers.
> yes 2 40% | w-7 m-2 | The old jam went bang. The mill needs a new door, and the cat is pink.
# cellar-tooth | ask | g-20 | m-3
> yes 3 | w14 | The very big baby had no change for your coin. He left a tree at the gate, with the roots on it.
# cellar-boot | both | b9 m-2 | m2
# cellar-fork | ask | g-20 | b-2
> yes 3 | b15 | The singing fork found four hundred potatoes. In the evening it was hoarse.
# cellar-nightcap | ask | g-30 m2 | w-7 m-2
> yes 4 | w12 | The sleeper smiles in his new cap, and his breath is warm. Nobody needed firewood this week.
# lodger-barry-storm | both | b7 w-4 | g40 p-2
! I was a storm for one day. I broke a fence and said sorry for nine hours! May I come home? Or do I push ships? | |
# lodger-moira-stays | both | g-20 m3 | g40 m-3
! King Duncan sings to my water every day, badly, and throws coins in! Shall I forgive him? Then the coins stop. | |
# errand-halves-thanks | gift | g30 | -
# errand-weed-thanks | trap | b3 | b-2 m1
! Somebody watered me ON PURPOSE! I cried, and that watered me again! May I give you a seed for your best field? | |
? b3 m1 | b-2 m1
> yes 3 | b-12 m-1 | One small weed seed ate the lettuce, the peas and the hat of the gardener. It is still smiling.
# errand-sisters-thanks | ask | b-4 m3 | m-1
! You found my sisters! Seventy-seven eyes, and all cry! May they thank you at supper? Potatoes are off the menu, then. | |
# errand-slide-thanks | tempt | g30 m-2 | m1
! Wheee! They slide on the cups all day! The smallest one found this coin and sleeps on it. Is it yours? | |
# errand-brothers-thanks | ask | b-5 p3 | p-1
! Number Twelve and Number Thirteen! They look like me, only hungrier! May they say hello at your table? | |
# errand-secondsupper-thanks | trap | b4 | b-2
! Twelve rolls! I bit into each one, just once. They are all safe! Shall we give the rest to your noble guests? | |
> yes 1 | m-5 | A duke found a tooth in his roll at the royal table. He still has all of his own.
# errand-rightglove-thanks | gift | w4 | m1
`);
