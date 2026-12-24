// The price of the chapters, second half: the long stories of the places and the feasts, the promises with their thanks,
// and the visitors of the town square. How a row is written stands at the top of court/weights.js.
// The first visits of the promises keep their old words, because errands.js has other ones for the second time.

// ---- the endless carrot, Crooked Lane, the goose for mayor, the small day
COURT_TEXTS.push(`
# place-carrot | both | w-5 m3 | b4 g-10
! I pulled at a carrot all day long, and it has no END! Shall I dig after it? I need planks. Or I pull on, bite by bite. | |
# place-carrot-cellar | risk | w-2 | g-10
! A carrot came through my ceiling and out through my floor! May I dig after it? I need two planks. It is gold, or air. | |
> yes 3 60% | g50 | Digby dug around the carrot and hit gold. The carrot wants half of it.
> yes 3 40% | w-7 | Digby dug too far. The mine has a window now, and a mole looks in.
# place-carrot-pull | ask | b-6 p4 | p-1
! I pulled the carrot up two steps. Then it pulled ME down three! May forty men help me? They want lunch first. | |
# place-carrot-letter | both | b-5 p2 | b5 m-2
! Somebody has cut words into the carrot! "This is OURS. Who is pulling?" Do we write back and share, with five loaves? | |
# place-carrot-girl | ask | b-4 p2 | p-2
> yes 2 | g30 | The girl from the other side of the world paid for her lunch. Her coins fall upwards.
# place-carrot-tube | ask | w-9 p3 m4 | m-4
! We made a hole through the whole carrot! Now we can talk. May this end stay in your hall? The stand takes nine planks. | |
~ My granny says hello into it all night, and nobody answers! May it stay in your hall, on a stand of nine planks?
> yes 3 | g40 | The other side of the world ordered forty hats by carrot. The money smells of soup.
> no 0 | b-5 | Then she turned round. The other end of the carrot swept the market clean of buns.
# place-carrot-snap | tempt | b14 | w-7 p5
! SNAP! They have one half, and we have nine carts full! Shall I cook it? Or we put planks on it and have a bridge. | |
> yes 4 | m-14 | On the other side they have only the green end of the carrot. They sing sad songs about us.
# place-street | ask | g-30 m3 | p-2
! I am Crooked Lane. I have lain here for ninety years! May I go to the sea for one week? You lose thirty gold of rent. | |
# place-street-turn | trap | p-4 g-10 | w-2
! Crooked Lane lies on its other side, all doors to the wall! Shall I tickle it back? People are inside, and it can run. | |
# place-street-beach | both | g40 b-4 | b5 p-2
! A whole street lies on my beach! It pays me well, but no fish means four more loaves. May it stay until Sunday? | |
# place-street-castle | both | g-30 m3 | g40 m-2
! Help! King Duncan has parked his castle on me! He pays rent, but all my rooms are dark. Do we blow him off? | |
# place-street-love | ask | w-9 p4 | p-2
! I met a street by the sea. She is so STRAIGHT! May she come home and be my corner? She needs a few new planks. | |
> yes 4 | g40 | There is a shop on the new corner. It sells maps to people who got lost at the corner.
# place-street-alley | ask | w-8 p3 m5 | m-4
! We have a small alley now! It is afraid of the dark. May it sleep in your hall, by a fire that eats eight logs a night? | |
~ The little alley fell asleep around your guard. May it stay in your hall after all, by a fire of eight logs?
> no 0 | w-5 | It is dark in a drawer. The whole street keeps a fire, so that the little one can see.
# place-street-tour | tempt | g70 p-6 | p3 m-1
! I like it out there! May I see the world? You get my rent for ten years today. My people come with me, of course. | |
# place-mayor | ask | b-6 p3 | m-2
! The town needs a mayor! I promise free cake, two summers and no Mondays. May people vote? The cake is from you. | |
> no 0 | w-5 | Baldwin talks to the town wall. It leans away from him, and now it needs beams.
# place-mayor-goose | both | g-30 m4 | g20 m-2
! A guest of my hotel wants to be mayor, too! She is a goose, and mayors do not pay for their rooms. May she? | |
# place-mayor-march | ask | b-5 p3 | p-3
! HONK! (Eighty hungry geese with signs, and half the town behind them. The signs say HONK. May she stand now?) | |
# place-mayor-vote | trap | g-40 m-1 | m2
! I got one vote, Your Majesty. MINE! The goose got all the others. Shall we count again? The counters want gold. | |
> no 2 | g16 | The goose has been mayor for two days and has not spent one coin. No mayor has ever done that.
# place-mayor-desk | trap | b-7 m1 | m-1
! Honk! (Her first law: free bread for everybody who has a beak. Even if it is a paper one. Will you sign it?) | |
> yes 2 | b-7 | Even the tax man wears a paper beak now. He came for free bread four times.
> no 0 | b5 | The mayor sits on her first law. No free bread yet, and no paper beaks.
# place-mayor-chain | ask | w-10 p4 m3 | m-3
! Honk! (A good job, but from the chair she cannot see the pond. May she have a balcony? A wide one, of good wood?) | |
~ Honk! (She governs from a barrel now. It rolls. May she please have a proper balcony, of good wood?)
> yes 3 | g30 | People pay to stand under the balcony of the mayor. The first row gets an umbrella.
> no 0 | b-5 | The barrel rolled off, with the mayor on top. It went through the bakery. Honk.
# place-mayor-eggs | both | b-9 p3 m4 | g50 m-1
! Honk! (The law has hatched! Five hungry goslings. Shall they be the council? They could also go and catch thieves.) | |
# place-mayor-south | both | b-9 p4 m1 | g50 p-5
! My geese left for the south on FOOT, and half the town walks with them! All bills are paid. Do I call them back for supper? | |
> no 5 | g30 m1 | A card with coins in it came from the south. It says "Honk", and "Thank you".
# place-day | ask | b-4 p2 | p-1
! I made the new calendar, and one small, hungry day is left over! No week wants it. May it sit here? | |
# place-day-door | ask | w-4 m2 | m-2
! Excuse me. I am a day that nobody has used yet. It rains on me out there. May I sit by your fire, for just four logs? | |
> no 1 | b-5 | A small day walked past the bakery in the rain. All the fresh bread is from yesterday now.
# place-day-lost | both | g30 m-2 | g-30 m3
! A small day ran through the town! It was Sunday for ten minutes, and nobody worked! Do we catch it? | |
# place-day-name | both | b-5 g-20 m4 | b3 m-1
! I have no name. People only call me "not today". May I be your birthday? With cake, and presents for twenty gold? | |
# place-day-week | both | b5 m-2 | b-5 m1
! The small day got into every week! Eight days to eat, and no weekend! May I cut it out again? | |
> no 4 | g30 | Everybody went to work on the eighth day, by mistake. The shops are full of coins.
# place-day-feast | ask | b-9 p3 m5 | m-3
! I practised! I can do morning, noon and a very long supper for all. May I come every year? | |
> no 0 | b-5 | It is noon again. And again. Nobody can say no to a third lunch.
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
! Clonk! (Supper for two! He ate the plates, and she burned the soup. Bliss! May he go again? New plates are forty gold.) | |
> no 0 | b-4 | The machine keeps her burnt soup. The oven sighs, and all the rolls come out flat.
# feast-oven-cold | ask | w-4 b7 | b-7
! I have gone out, my king. No fire, no bread, and a spider in my door! May I see him again? And four logs, please! | |
# feast-oven-pipe | ask | g-50 p3 m4 | m-4
! He is too big for the kitchen, and she hates stairs. But a PIPE could cross your hall! Copper is fifty gold. May I? | |
~ He blows kisses out of the window, and they hit people! May I please build the pipe now, for fifty gold?
> yes 4 | w8 | The kisses in the pipe heat the whole hall. Nobody needs firewood there any more.
> no 0 | w4 | The first kiss missed the kitchen. It lit all the stoves in the lane instead.
# feast-oven-friends | both | b-6 m5 | w9 m-2
! Clonk. (She likes him, as a friend. She burns six loaves for him. Is that good, too? Or he chops wood, alone.) | |
# feast-opera | tempt | g60 m-2 | m1
! I saw your goose dance! I pay well, and I take her to my opera, far from her pond and her friends. May I have her? | |
> yes 2 | m-7 | The pond is so quiet without its goose that the frogs tell each other sad jokes.
> no 0 | g18 | A man cries at the pond and throws in coins. The frogs do not want them. We do.
# feast-opera-pond | gift | g20 | m-1
! Honk! (A man throws roses and coins into her pond and weeps so well! May she sing for him, just once?) | |
> no 2 | g12 | The goose ate so many roses that her whole pond smells wonderful. A perfume maker buys the water.
# feast-opera-first | ask | w-9 p1 | p-1
! She sang HONK for two hours, and nobody left! But she wants a pond on the stage, with a wooden edge. All right? | |
> yes 3 | g40 | People pay double for the first row at the opera. They bring fishing rods.
# feast-opera-diva | both | g40 m-2 | g-20 p2
! For thirty years I sang here, and now they clap for a BIRD! Must I share my stage? Two stars do sell more tickets. | |
# feast-opera-strike | ask | b-5 m2 | w-4
! Honk! (She will not sing tonight! The great lady calls her "supper". Shall the two make up over a big cake?) | |
# feast-opera-voice | gift | g30 | m-2
! My voice has flown away, over the pond, and now SHE sings with it! And we are sold out! Will you ask for it back? | |
> no 0 | w-4 | The great lady danced. The orchestra looked away, and then the stage gave up.
# feast-opera-duet | ask | b-10 p2 m6 | m-3
! Tonight they sing together! A love song about BREAD! May they try it out here? Everybody will want a slice. | |
~ They practise in my kitchen, and I have no cups left! May they sing in your hall, with a slice of bread for everybody?
> no 0 | b-5 | It is a love song about bread. After verse two all the listeners ran to the pantry.
# feast-opera-home | both | g-30 p5 | g60 p-3
! Honk. (Nine hundred people pay to hear her, and not one of them has a crust for her. May she come home?) | |
# feast-chairs | both | g20 m-2 | g-30 p3
! Two of your chairs must never stand side by side! Soon there are THREE, and chairs need polish! Do I part them? | |
# feast-chairs-door | risk | m1 | m-1
! I stand by the door, she stands by the stove. I see only ONE of her legs! May I move a bit? Nobody will trip. I hope. | |
> yes 2 60% | b6 | A chair that walks at night met the mice in the pantry. The mice have moved out.
> yes 2 40% | g-40 | The guard fell over a chair that was not there yesterday. He was carrying the good plates.
> no 1 55% | g15 | Two chairs creaked at each other all night. A thief thought it was the guard, and ran without his bag.
> no 1 45% | w-3 | One chair by the door and one by the stove creak at each other. One creaked so hard that a leg came off.
# feast-chairs-night | trap | g-5 m-3 | m2
! Creak, creak! I have caught two chairs! They stood in the moonlight and held arms. Do I arrest them? | |
> no 0 | g-14 | The guard looked at the wall for an hour. Behind him somebody borrowed the silver.
# feast-chairs-first | ask | b-4 p2 | b-3
! Good morning! This is our little one. Three legs, no manners, and always hungry! May he come to supper? | |
# feast-chairs-many | ask | w-9 | b-5
! There are FORTY now! They ran over my foot, and next they run through the soup! Shall I build a fence? Nine planks! | |
> yes 3 | g40 | Stool number six fell over the fence. Everybody had bet on him, and the king got the coins.
# feast-chairs-school | both | g-30 m3 | w5 m-2
! Our little ones must learn to stand still. May I open a school, with a bell, for thirty gold? Or they go and carry wood. | |
# feast-chairs-party | both | b-6 p3 | b3 p-1
! Forty stools came to my party, dear! They dance so well, and they eat ALL the cake! May I keep them a while? | |
# feast-chairs-last | ask | w-8 p2 m5 | m-4
! They have all gone to good houses. Only he is left! May he live with you? He grows: that is eight planks for new legs. | |
~ He stands at your door and practises "please sit down". May he live with you after all? His legs are eight planks.
> no 0 | w-5 | The little one held on to the door with all three legs. The door went home, too.
# feast-chairs-wild | both | b-7 p5 | w12 m-3
! The stools ran off into the forest! They eat moss and leave dry wood at our door. Do I call them back, with cake? | |
`);

// ---- the promises of the kitchen, the forest and the inn
COURT_TEXTS.push(`
# errand-rolls | ask | b-3 m1 | b-2
! My mother is ninety, dear, and wants ten warm rolls. Will you catch them yourself? The dough is three loaves. | |
~ My mother is ninety-one now, dear, and still waits for ten warm rolls. Will you catch them? The dough is three loaves.
> no 0 | - | For wet bread one needs bread. Auntie Plum took some of ours along.
# errand-rolls-thanks | tempt | g40 m-3 | m1
! Mother ate all ten rolls and danced, dear! She sends you her egg money. It is all she has. Will you take it? | |
> no 0 | g14 | A lady of ninety danced home in red shoes. Now the whole town wants a pair.
# errand-golden | ask | b-4 p2 | p-1
! My magic lamp went out! Only a golden roll is as bright. Will you catch me one? It hides in four loaves of dough. | |
~ I pulled a lamp out of my sleeve, but it was a pear. Will you catch me a golden roll, from four loaves of dough?
> no 0 | - | In the dark she made a man vanish. Now she cannot find the place again.
# errand-golden-thanks | trap | g-50 | -
! The golden roll lights my whole tent! I can see my magic hat again. Put your gold in, and more comes out! All right? | |
? g50 m1 | m1
> yes 1 | m-2 | A bag of royal gold went into a magic hat. A pigeon came out. It looked very well fed.
> no 0 | g15 | Luna made a purse of gold vanish. It came out again, from the king's left sleeve.
# errand-clean | ask | b-4 w-2 p3 | p-3
! The whole village coughs from burnt rolls! Will you fill a basket without one? It takes four loaves and two logs. | |
~ They cough in three voices now, like a choir! Will you fill a basket with no burnt rolls, from four loaves and two logs?
> no 0 | - | Some people smelled the bathtub and moved to the next village.
# errand-clean-thanks | gift | g20 b3 | m1
> no 0 | w-3 | The whole village cheered. Nobody coughed, but the town gate fell out of its frame.
# errand-round | ask | b-5 p2 | w-4
~ We ate the table, and now we miss it. Will you catch twenty rolls in one round? You bring the dough, we the hunger.
> no 0 | - | They meant the king's table. It was good oak, they say, and only a bit dry.
# errand-round-thanks | tempt | g60 | m2
! Twenty rolls, and not one crumb left! Will you take our gold? It is from a bakery. The baker was asleep. | Put it away quickly! It still smells of buns. |
> yes 3 | g-60 m-7 | A baker came to fetch his gold. He had a rolling pin and a very good memory.
> no 0 | w4 | The warriors bought a new table. We got the old one back, with only small bites.
# errand-row | both | b-4 m2 | b2 m-1
! My best is nine rolls in a row, and then the cat came. Four loaves of dough! Can you catch ten, Your Majesty? | |
~ I caught nine again. The cat came again. Can you catch ten rolls in a row, from four loaves of dough?
> no 0 | - | His nine rolls stood there, and nobody looked. Now they are supper.
# errand-row-thanks | gift | g30 b3 | m1
> no 0 | b-3 | A cat won a prize for good hands. He tried them out on the cheese at once.
# errand-bear | ask | b-8 m3 | m-1
~ The bear woke up and licked the mill! Will you catch him eighty rolls? The dough alone is eight loaves.
> no 2 | b-8 m-1 | The bear in the mill had flour for breakfast, sack after sack. He is a white bear now.
# errand-bear-thanks | both | g60 m-3 | b-3 m3
! The bear ate, bowed and turned my mill for a week! Shall we share his wages? He looks at the coins and thinks of honey. | |
# errand-fence | ask | w-5 p2 | b-4
> no 0 | - | They did not stay. They are in the king's wheat, and not one of them looks guilty.
# errand-fence-thanks | gift | g20 | -
> no 0 | g-8 | The sheep got something to chew on. It was the tax man's new hat.
# errand-swings | trap | w-2 m1 | -
> yes 2 | w-9 | Sir Edgar practises big swings at home. He has no doors left, and half a table.
> no 0 | w-4 | On the way out he won again. It was the pantry door, and it was a good one.
# errand-swings-thanks | tempt | g40 | g-5 m2
! I swung like you and beat a scarecrow! It had coins in its straw. Nobody guards the field now. Do we share the coins? | |
> yes 3 | b-14 | The field has no scarecrow any more. Four hundred crows had lunch there and said thank you.
# errand-masts | ask | w-8 p3 | g-30
> no 0 | - | Nobody had a hand free for the cargo of silk. The fish wear it now.
# errand-masts-thanks | both | g40 m-2 | g-20 m2
! Five trees, five masts, and nothing leans! The captain paid me well. Do you want half? Or I buy a lot of paint. | |
> no 4 | g20 | The ship with the smiling king on its sail was first in every harbour. It sent home a purse.
# errand-marks | risk | b-3 | w-2
! The squirrels give marks for chopping! Can you hit the green eight times in a row? The jury wants three loaves first. | |
~ The squirrels judged my dancing. I came last! Can you hit the green eight times in a row, for a jury with three loaves?
> yes 2 60% | w7 m1 | The squirrels are in a good mood. They showed Hazel a pile of logs that a storm forgot.
> yes 2 40% | m-3 | The squirrels are practising their marks. The royal trousers got a one.
> no 0 | - | Hazel danced on top of the wood pile. Half of it rolled into the brook.
# errand-marks-thanks | tempt | b10 | m1
! Ten points from every squirrel! The prize is a sack with all their nuts for the winter. Will you take it? | |
> yes 4 | b-8 m-7 | The squirrels have no nuts left. They stand at every door, with very small bowls.
> no 3 | b5 | The squirrels cannot agree about the prize, so they throw nuts at each other. We pick up what misses.
# errand-chimneys | ask | w-10 p3 m2 | p-3
> no 0 | - | One family packed its cold noses and went to look for a warmer town.
# errand-chimneys-thanks | tempt | g70 m-4 | p2 m2
! Forty chimneys smoke! Forty poor families put their last coins into a hat for you. Will you take them? | |
> yes 3 | p-3 | Two families left the warm street. They had wood for the stove, but no money for the pot.
# errand-plank | ask | w-4 p1 | p-2
> no 0 | - | Beginners often swim to the wrong ship. Some of them liked it there.
# errand-plank-thanks | risk | g30 | m-1
! The new plank is so nice that my crew have lunch on it! Shall I share our treasure? It is honest! Mostly. | Half for you! If a count asks, you found it. |
> yes 3 50% | g30 m1 | The chest of the pirates has a second bottom. There was more gold in it, and a parrot.
> yes 3 50% | g-70 m-2 | A count saw his own coins in the royal chest. He knew each one by its first name.
> no 3 50% | g18 | The pirates rowed a chest back to its island. It came home with the tide. It likes it here.
> no 3 50% | g-12 | A count found his chest on the pirates' island. He is glad. We must pay for his boat and his wet boots.
# errand-cards | ask | g-30 m2 | m-1
! My guests want to see a king play cards! Will you find all six pairs at my inn? The best table is thirty gold. | |
~ They watched the soup for three days. It won! Will you find six pairs at my inn? The best table is still thirty gold.
> no 0 | g14 | They watched the soup until midnight and got very hungry. The inn sold everything.
# errand-cards-thanks | both | g40 m-2 | b-6 p3
! What a game! They all paid their bills. All of them! Would you like the money? Or free soup for everybody? | |
# errand-faces | both | g-20 p2 | g10 m-1
! I know every book, but I forget every face. Can you find all pairs in 13 turns? The cards are twenty gold. | |
~ I called the bishop Margaret. He was not pleased! Can you find all pairs in 13 turns? The cards are twenty gold.
> no 0 | - | A real Margaret was so pleased that she paid all her late fees.
# errand-faces-thanks | gift | g30 | m1
> no 0 | g-8 | The librarian thanked a coat stand, shook its hand and took the king's coat home.
# errand-camel | risk | g-20 | m-1
! In my city a camel found all pairs in ten turns! Can you do that too, Your Majesty? A game costs twenty gold. | |
~ The camel can do it with closed eyes now! Can you find all pairs in ten turns? A game still costs twenty gold.
> yes 2 60% | g40 | The whole inn bets on the king against a camel. The inn pays the king for the full house.
> yes 2 40% | g-30 m-1 | The camel heard about the king and practises at night. All our bets are on the wrong one.
> no 2 50% | g15 | A king did not dare to play cards against her, so the camel is famous now. She sells tickets at our inn.
> no 2 50% | b-4 | The camel won against the king without a game. She wanted a feast for it, and she knows the bakery.
# errand-camel-thanks | both | g70 m-4 | b-3 m3
! Ten turns! The camel bows, and that takes her an hour. Will you take her prize money? She wanted a scarf and a big lunch. | |
# errand-ball | ask | g-30 m3 | m-2
! At the next ball, everybody needs a partner! Will you practise and find twenty pairs? The music is thirty gold. | |
~ The umbrella stepped on my foot. Twice! Will you find twenty pairs for the next ball? The music is thirty gold.
> no 0 | g14 | The umbrella leads so well that an old count wants to pay for lessons.
# errand-ball-thanks | tempt | g50 | m2
! Twenty pairs, and even Duke Mumble smiled! May I thank you with my pocket money? Father counts it on Fridays. | Put it away quickly! Today is Thursday. |
> yes 1 | g-80 m-6 | It is Friday. A royal father counted the pocket money of his daughter, and then he counted ours.
> no 2 | b5 | Princess Cordelia's father counted her pocket money. It was all there. He was so surprised that he sent cake.
`);

// ---- the promises of the harbour, the hall and the castle
COURT_TEXTS.push(`
# errand-cats | ask | b-4 m2 | b-4
! My cats had a meeting. They want four fish, from the king himself! Will you go fishing? The bait is four loaves. | |
~ The cats wrote a letter, with very sharp pens. Will you catch their four fish now? The bait is still four loaves.
> no 0 | - | It was the pantry door, and the cats were behind it already.
# errand-cats-thanks | gift | g30 | m1
> no 2 | g-8 | Four cats sleep on the king's letters, out of love. One letter was a bill. It is late now, and it has grown.
# errand-boot | risk | b-2 | m-1
! My left boot fell into the sea! Only slow hands can catch it. Will you fish for it? It bites on two loaves. | |
~ I have hopped to the castle and back. Twice! Will you fish for my left boot, slowly, with two loaves on the hook?
> yes 2 60% | b7 | Old Nemo looked for his boot and found a net full of herrings. They were not looking for him.
> yes 2 40% | w-6 | Old Nemo hopped along the pier on one boot. The pier has more holes than boards now.
> no 2 50% | g12 | Old Nemo hops along the harbour on one boot. The children hop after him, and their parents buy fish.
> no 2 50% | b-3 | Old Nemo hopped home on one boot, with a full basket. At every hop a fish fell out. The gulls hopped, too.
# errand-boot-thanks | both | g30 m-2 | w-4 m2
! My boot is back, and a crab lives in it! He pays rent. Shall we share it? Or I build him a chimney. | |
# errand-cod | trap | b-4 | -
> yes 2 | m-4 | Marcel gave everybody a free spoon of cod ice cream. The whole square brushed its teeth.
> no 0 | g15 | Vanilla was sold out by noon. The seals bought most of it, with sad faces.
# errand-cod-thanks | both | g50 p-3 | g-20 p2
! Cod ice cream is sold out! The seals came back four times, and they are poor now. Will you take your share? | |
# errand-fleet | ask | w-9 m4 | g-30
! Three captains, and not enough boats! We sail in turns. Will you give us a fleet of three? It begins with nine planks. | |
~ We argued in the bathtub, and it sank! Will you give us a fleet of three ships now, and nine planks to begin with?
> no 0 | - | A rich merchant came to the harbour with his purse. The captains were in the bath.
# errand-fleet-thanks | gift | b6 g10 | m1
> no 0 | w-3 | A big wave has the name of the king. It is proud, and it took a bit of the pier.
# errand-counting | risk | g-10 | g-5
> yes 2 60% | g50 m1 | The counting machine found a purse under the king. He had been sitting on it.
> yes 2 40% | g-40 | The counting machine was hungry and ate some gold. It counted the coins on the way down.
> no 0 | - | A doctor came and counted ten. He wants to be paid for all eleven.
# errand-counting-thanks | tempt | g50 | m2
! Sixty! It counted them all night, and then it purred. It wants to buy oil. Will you take its first wages? | |
> yes 3 | g-50 m-7 | The counting machine has no money for oil. It got stuck at "one", and all the bills are wrong.
> no 3 | g16 | Ada's machine bought good oil with its wages. It counted your gold again and found some in the corners.
# errand-honest | risk | p1 | p-1
> yes 3 60% | g40 | A pirate watched the harbour all day. A thief saw her there and gave everything back.
> yes 3 40% | g-50 m-1 | A pirate kept her hands in her pockets. The pockets were full of royal spoons.
> no 0 | - | A young man heard that and liked it. He carries her shovel now.
# errand-honest-thanks | gift | g50 | m2
> no 0 | b-3 | A pirate sells lemonade at the gate. She pressed all our lemon cakes for it.
# errand-lanterns | risk | w-4 | g-10
! I bought 900 paper lanterns by mistake, my friend! Will you hold a sea festival with them? The rafts take four planks. | |
~ Nobody wants a hat made of paper. It rained! Will you hold a sea festival, dear customer? The rafts take four planks.
> yes 2 60% | g50 | Marla sells places for the lantern feast already. The best ones are in a tree.
> yes 2 40% | w-7 m-1 | Marla tried one of 900 lanterns in her shed. It was a very bright shed, for a short time.
> no 0 | - | The king got the first hat. It weighs nothing, and neither does his purse.
# errand-lanterns-thanks | tempt | g70 | m1
> yes 3 | g-80 m-9 | Two men have bought the same empty sky. Both want their money back, and one wants the moon.
> no 3 | g16 | The man who bought Marla's empty sky is happy with it. He rents out the clouds, and pays tax for them.
# errand-letters | ask | w-4 p2 | p-1
! I have twenty letters for people who do not live here yet! Will you find them for me? Their doors take four planks. | |
~ The twenty letters are sad in my bag. One has cried! Will you find twenty new people, and four planks for their doors?
> no 0 | - | A man at the well heard one. It was from his aunt, and now he lives with her.
# errand-letters-thanks | tempt | g50 p-4 | p3
! All twenty letters found a door! The new people have only a table and a few coins. May they thank you with the coins? | |
# errand-heavy | both | b-5 m2 | b2 m-1
! I lifted your whole wood store before breakfast. Too light! Can it get 50 logs heavier? I eat five loaves and wait. | |
~ I lifted the wood store with my left ear now! Will you make it fifty logs heavier? I eat five loaves and wait.
> no 0 | - | It was so much work that he forgot his second breakfast. We did not.
# errand-heavy-thanks | both | g60 m-4 | b-4 p2
! Hup! I lifted all of it, and the whole square clapped! Will you take half of the coins? Or I eat eggs for nine. | |
# errand-echo | ask | b-5 m2 | b-3
> no 0 | - | The cook threw a bun at the echo. It said "bun?", so he threw another one.
# errand-echo-thanks | risk | b5 | -
! The pantry is so full that the echo has moved out! May I give you the bag that it left behind? Something moves in it. | |
> yes 2 50% | b5 m1 | In the bag of the echo there was a whole cheese. The cheese says nothing, luckily.
> yes 2 50% | b-5 m-4 | The bag of the echo was open. Now the hall says everything twice... twice...
> no 2 50% | g12 | The echo came back for its bag and wanted to pay the cook for his trouble. It paid twice... twice...
> no 2 50% | b-4 | Something in the echo's bag was hungry. The cook had put it next to the cheese. What cheese... what cheese...
# errand-noes | both | g-20 m2 | g20 m-1
! My cats say no all day, and everybody loves them! Can you say no three times in a row? A lesson is twenty gold. | |
~ The cats studied your face. It looks like a yes. Can you say no three times in a row? The lesson is still twenty gold.
> no 0 | - | A salesman in the queue heard that no. He put his bill back into his pocket.
# errand-noes-thanks | trap | g20 m-4 | m3
! Three times no! My cats stood up for you! And now the last test: will you take this very nice gift? | |
? g20 m2 | m-2
> no 2 | b5 | The cats count the king as one of them now. They caught all the pantry mice and left him the best one.
# errand-patience | both | g-20 m2 | g20 m-2
! I am writing a book about patience. Will you listen to ten visitors while I take notes? The paper is twenty gold. | |
~ My book about patience has one page, and I lost it! Will you listen to ten visitors? New paper is twenty gold.
> no 0 | - | Very short books sell well. The whole town bought it, to read in the queue.
# errand-patience-thanks | tempt | g30 m-3 | m2
! My book is sold out! Both copies! I bought them with my last money. Will you take your part of it? | |
> no 3 | g15 | The librarian printed more of his book about patience. People stand in a queue for it, and love every minute.
# errand-sleep | both | g-30 m3 | g20 m-2
! Your eyes have little sacks under them, Your Majesty! Will you sleep for three nights? Good pillows are thirty gold. | |
~ The sacks under your eyes are packed for a journey! Will you sleep for three nights, on pillows for thirty gold?
> no 0 | - | After one cup nobody could sleep. The whole court worked until midnight.
# errand-sleep-thanks | gift | b5 | -
! You look as fresh as a peach! A peach with a beard. I baked you a sleeping cake. Will you take it? | |
> no 0 | b-3 | The king took a nap. The court walked on tiptoe, straight to his supper.
# errand-seat | ask | w-6 m3 | m-1
! Your throne talked to me, Your Majesty. Its back hurts! Will you sit on something else? A stool takes six planks. | |
~ The throne speaks only in creaks now. It is cross! Will you sit on something else? A stool still takes six planks.
> no 0 | w-4 | Then the throne sat down before the king did. It needed a new leg.
# errand-seat-thanks | gift | g30 b1 | m1
> no 2 | g-8 | The throne kept what fell into its cracks, and now it likes that. The king's ring went in this morning.
# errand-four | both | b-5 m2 | b2 m-1
! I can be in four places at the same time! Can you visit four of yours, one each evening? Take five loaves for the way. | |
~ One of me got lost at the harbour. Will you go out to four places, one each evening, with five loaves in your bag?
> no 0 | - | They were too sad to eat. All their suppers went back to the kitchen.
# errand-four-thanks | both | g40 m-2 | w-4 m2
! You did it with FEET! Will you have our prize? If not, all four of me fight over it, and the chairs will fly. | |
# errand-onions | ask | w-3 m1 | b-4
! My best three onions rolled into the cellar and dug themselves in! Will you dig them out? The hole needs three planks. | |
~ The onions are still down there, and they multiply! Will you dig those three out? The hole needs three planks.
> no 0 | - | Nobody cried, and nobody wanted a second plate. The happy soup went to the pigs.
# errand-onions-thanks | both | b8 m-2 | g20 m-1
! Three onions brought four more! Everybody cries. Will you take a pot home? Or I send my soup to the soup fair. | |
# errand-deeper | risk | w-3 | m-1
! My lamp fell down the shaft and still shines, very small! Will you go down four floors? The ladder is three planks. | |
~ The lamp down there blinks at me every evening! Will you go down four floors and get it? The ladder is three planks.
> yes 3 60% | g50 | The light of the lost lamp fell on gold in the wall. A mole says that it is not his.
> yes 3 40% | w-7 | The long ladder in the mine broke. The echo said "ouch" before anybody fell.
> no 3 55% | g15 | The lamp at the bottom of the shaft shines on something yellow. The miners let down a very long spoon.
> no 3 45% | w-4 | Digby leaned over the shaft to say good night to his lamp. He is fine. The ladder is not.
# errand-deeper-thanks | tempt | g60 | m1
! My lamp! It has seen things. It brought gold that somebody down there was still counting. Will you take it? | |
> yes 3 | w-12 m-6 | Somebody knocked from below and wanted his gold back. He knocked until the floor fell in.
> no 0 | g18 | A lamp with good oil shines round corners. There was gold round one of them.
# errand-thirsty | gift | b4 | b-2
> no 0 | - | The rain did not come. The salad went to look for it.
# errand-thirsty-thanks | gift | b5 | m1
> no 0 | w-3 | A pumpkin rolled home with its present. The garden gate was shut.
# errand-tea | ask | b-4 p2 | p-1
! A dragon has a cold and needs tea from fresh plants! Will you harvest two things for me? He takes four loaves with it. | |
~ The dragon with the cold is my neighbour now! Will you harvest two things for his tea? He takes four loaves with it.
> no 2 | w-6 m-1 | The dragon with the cold sneezed again. The curtains, a fence and one eyebrow are gone.
> no 0 | - | He sneezed. A man without eyebrows has moved to a cooler town.
# errand-tea-thanks | trap | b3 | m-1
! He drank a bathtub of tea and baked you a loaf! It fell on my table, and I have no table now. Take a big bite? | |
? b6 m1 | m-1
> yes 2 | g-40 m-1 | The king bit into the bread of a dragon. The bread won, and the tooth doctor sent a bill.
> no 2 | w5 | Woody hit the bread that the dragon baked, and the bread won. Now he splits all our wood on it.
# errand-house | ask | w-10 p4 | p-1
! I have a lovely plan, and only the ground is missing! Will you open a new building for me? It begins with ten planks. | |
~ I folded my plan into a boat, and it sank! Will you open one new building on the square? It begins with ten planks.
> no 0 | - | A man wanted to move in, but he could not fold himself so small. He walked on.
# errand-house-thanks | risk | w7 | w-2 m1
! It stands! It even stands the right way up! But a pile of big planks is left over. Do you want them? Is that normal? | |
> yes 2 60% | g30 m1 | The new house hums in the wind, because some planks are missing. People pay to listen.
> yes 2 40% | w-13 m-2 | The new house sat down in the night. It had needed those planks after all.
# errand-shiny | both | g-20 p2 | g20 m-2
# errand-shiny-thanks | both | g30 m-1 | w-2 m2
# errand-drysandwich | ask | w-5 m2 | b-4
! Every time I have a picnic, it rains on my bread! Will you invent something against that? You may use five planks. | |
~ My sandwich swam away on Sunday, Your Majesty! Will you invent bread that stays dry? You may use five planks.
> no 0 | - | It rained on everything else, too. The ducks got a whole basket of wet bread.
# errand-drysandwich-thanks | risk | b4 | b-2 m1
! It rained, and I ate a DRY sandwich! Will you take some bread, too? You must hold it up, and it is rather windy. | |
> yes 1 60% | m3 | The king walked through the rain under a slice of bread. The ducks clapped.
> yes 1 40% | g-40 b-4 | The wind took the king's bread and his second-best crown. The ducks have both now.
# errand-newideas | risk | w-5 | p-2
! Ida says her machine has better ideas than I have! Will you make three new things? Five planks are enough for a start. | |
~ I asked my hammer for ideas, and it only said "bang"! Will you make three new things for me, from five planks?
> yes 3 60% | g50 m2 | Ada fell over an idea and sold it. It is a spoon with a lid, and everybody has one now.
> yes 3 40% | w-3 m-2 | The machine of Ida heard that somebody has new ideas. It had nine at once, and eight went bang.
> no 0 | - | It began to hum. The neighbours know that hum, and they have packed.
# errand-newideas-thanks | both | g50 p-2 | g-10 m2
! Three new things! I sold my notes, and now I can have loud ideas again, all night long! May I share the money? | |
# errand-warmlumps | ask | w-4 b-2 m3 | b-3
! My sheep have cold feet, and I hear that you make warm lumps! Will you make two, from two loaves and four logs? | |
~ I knitted the socks, and the sheep ate them! Will you make two warm lumps for their beds, from two loaves and four logs?
> no 0 | - | Who knits has no hand free for milking. There is no cheese this week.
# errand-warmlumps-thanks | gift | b5 | m1
> no 0 | b-3 | The sheep ate their own cheese. They liked it, and ours was on the next shelf.
`);

// ---- the town square, what the king has found in the cellar, the guests who lodge elsewhere, and thanks for smaller things
COURT_TEXTS.push(`
# square-school | ask | g-20 p2 | p-1
> yes 4 | g30 | The children counted the royal gold again. A few coins had been behind the chest all the time.
> no 0 | - | One father heard about that lesson and packed. Taxes make him nervous.
# square-fountain | tempt | g60 m-1 | m2
> yes 3 | m-9 | Nineteen wishes will not come true. One was about a pony, and the pony is cross, too.
> no 3 | g16 | One of the nineteen wishes in the fountain came true. Now everybody stands there and throws in coins.
# square-bathhouse | ask | w-7 p3 | p-1
> no 0 | - | One of them has found a hotter bath, three towns away.
# square-theatre | ask | w-8 | p-1
> yes 3 | g60 | People come twice to cry at the third tree from the left. The theatre sent a full hat.
# square-windmill | ask | g-30 b9 | b-4
! The new windmill is so quick that the flour flies away! May I catch it in your best curtains? New ones are thirty gold. | |
# square-library | tempt | g50 m-5 | m2
! A book came back after eighty years! The reader is ninety, with a thin purse. May I ask for the late fee? | He counts slowly. He says it was a slow book, too. |
> no 3 | g14 | The library forgives everybody, so all the lost books came home. One had gold between its pages.
# square-observatory | ask | g-40 p3 | p-1
! I found a new star, and it blinks when I say your name! May I put it on the big map? The ink is made of gold. | |
> no 0 | - | The star went to blink over the next town. One stargazer went after it.
# square-clinic | trap | g-30 m1 | m1
! Everybody is healthy now, and my nurses are bored! May they bandage the town wall? It takes every bandage we have. | |
> yes 3 | m-3 | A boy fell off the town wall and hurt his knee. All the bandages were on the wall.
> no 2 | g15 | A merchant fell off the town wall, right in front of the bored nurses. He paid well for every bandage in town.
# square-bandstand | risk | g-30 | m-1
! The band knows only one song, but it knows it very loudly! May I buy them a second one? It costs thirty gold. | |
> yes 2 60% | g30 m3 | People dance backwards to the backwards song. They bump into the hat of the band and pay.
> yes 2 40% | m-4 | The band played its song backwards at night. It woke nine babies, and they cry forwards.
> no 1 50% | b4 | The band played its only song even louder last night. All the crows have left the wheat field.
> no 1 50% | w-3 | The band has only one song, and last night it was louder than ever. At the last note the bandstand sat down.
# square-shoes | ask | w-7 p1 | p-1
! You have all the left shoes, Your Majesty. I have the right ones! May they finally meet? A dance floor is seven planks. | |
> yes 4 | g40 | People pay to see four hundred pairs of shoes dance. The socks have to wait outside.
> no 0 | - | His helper left in two right shoes. He may come back one day, in a circle.
# square-clouds | both | w8 p-2 | g-20 p2
! A small cloud follows me home! May I leave it over your forest? The trees will grow, and all picnics will be wet. | |
> no 0 | - | The king paid for the bed. People move here to see a cloud under a blanket.
# square-geese | ask | g-40 m1 | g-20
! A goose says her pillow is full of feathers, and asks whose! May I buy pillows of wool? That is forty gold. | |
> yes 4 | g40 | The goose with the wool pillow slept for four days. She paid for eight.
> no 0 | - | A goose knows her aunt when she lies on her. She left, and she did not pay.
# cellar-beet | ask | w-6 m2 | m-1
> yes 3 | g30 | People paid to lick the pot of the first beet. Their tongues are still red.
> no 0 | b5 | The second beet filled the whole street. The first one is only famous.
# cellar-jam | risk | m1 | -
> yes 2 60% | b12 m2 | The old jam tastes of a summer that nobody remembers. The whole mill street has sticky fingers.
> yes 2 40% | w-7 m-2 | The old jam went bang. The mill needs a new door, and the cat is pink.
> no 3 50% | g12 | The old jam ticks so well on its shelf that the watchmaker sets his clocks by it. He pays for that.
> no 3 50% | b-4 | The old jam ticked on its shelf all night. It made the young jam nervous, and a whole row went off.
# cellar-tooth | ask | g-20 | m-3
> yes 3 | w14 | The very big baby had no change for your coin. He left a tree at the gate, with the roots on it.
> no 0 | b-5 | Somebody very big is crying. The wheat field is a small salt sea now.
# cellar-boot | both | b9 m-2 | m2
> no 0 | b4 | The blind fish are safe. Old Nemo went and caught some that could see him.
# cellar-fork | ask | g-20 | b-2
! Your fork hums when a potato is near! May I walk it over my field? Its singing teacher wants twenty gold. | |
> yes 3 | b15 | The singing fork found four hundred potatoes. In the evening it was hoarse.
# cellar-nightcap | ask | g-30 m2 | w-7 m-2
! The sleeper down there has cold ears without his cap. He turns over, and houses shake! May I buy wool for thirty gold? | |
> yes 4 | w12 | The sleeper smiles in his new cap, and his breath is warm. Nobody needed firewood this week.
# lodger-barry-storm | both | b7 w-4 | g40 p-2
! I was a storm for one day. I broke a fence, four planks, and said sorry for nine hours! May I come home? Or push ships? | |
# lodger-moira-stays | both | g-20 m3 | g40 m-3
! King Duncan sings to my water every day, badly, and throws coins in! Shall I forgive him? Then the coins stop. | |
# errand-weed-thanks | trap | b3 | b-2 m1
! Somebody watered me ON PURPOSE! I cried, and that watered me again! May I give you a seed for your best field? | |
? b3 m1 | b-2 m1
> yes 3 | b-12 m-1 | One small weed seed ate the lettuce, the peas and the hat of the gardener. It is still smiling.
# errand-sisters-thanks | ask | b-4 m3 | m-1
! You found my sisters! Seventy-seven eyes, and all cry! May they thank you at supper? Potatoes are off the menu, then. | |
> no 0 | g14 | Seventy-seven eyes winked at the king. A thief behind the curtain gave up.
# errand-slide-thanks | tempt | g30 m-2 | m1
! Wheee! They slide on the cups all day! The smallest one found this coin and sleeps on it. Is it yours? | |
# errand-brothers-thanks | ask | b-5 p3 | p-1
! Number Twelve and Number Thirteen! They look like me, only hungrier! May they say hello to five loaves at your table? | |
# errand-secondsupper-thanks | trap | b4 | b-2
! Twelve rolls! I bit into each one, just once. They are all safe! Shall we give the rest to your noble guests? | |
> yes 1 | m-5 | A duke found a tooth in his roll at the royal table. He still has all of his own.
# errand-rightglove-thanks | gift | w4 | m1
> no 2 | b-3 | The bear that shook hands with a glove came to the market. He shook hands with every honey cake.
`);
