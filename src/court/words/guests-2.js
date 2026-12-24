// The visits of the guests, second half: what every yes and every no costs. How a row is written stands in ../weights.js
COURT_TEXTS.push(`
# ophelia-wisp#0 | ask | g-20 | p-2
! Please, nobody sneeze! May I stand here until the wind goes home? The market stays shut, and you lose twenty coins! | | Then I go out again. With both hands on my hair.
> yes 3 | p2 m1 | Ophelia told the wind who was kind to her. It blew some lost travellers to our gate.
> no 0 | - | The wind takes her at the gate. Some helpful people run after her, and keep running.
# ophelia-wisp#1 | risk | m1 | m-2
! A little girl wants to blow on me and wish for a pig! I can do pigs, but I cannot choose WHICH pig. May she? | Whoosh! ...Oh, my ears are cold. She wished very hard. |
> yes 3 55% | b7 | The girl's wish came true. Her pig digs up mushrooms, and it hardly eats any of them.
> yes 3 45% | b-6 | The girl's wish came true. Her pig has found the bread store and closed the door behind it.
> no 1 | b-4 | The girl who could not blow on Ophelia blew out every candle in the bakery. In the dark the bread burned.
# ophelia-wisp#2 | both | b-5 m2 | b3 m-2
! Somebody sneezed! Now four hundred of me stand in your beans. May we stay? It costs you five loaves. | |
> yes 4 | b3 | Bees came to Ophelia's four hundred sisters from everywhere. There is honey on every bun.
> no 0 | - | The beans have room to grow again. The children had to do the pulling, and they cried.
# vera-simmerdown#0 | trap | b-3 | m-1
! I am a very calm volcano, Your Majesty. I count to ten. May I do it in your cellar, next to the butter? | |
> yes 1 | b-6 m-2 | Vera got to nine. The butter is soup now, and the cheese has left through a new hole.
> no 0 | b5 | She counts in the yard. The baker holds his dough next to her, and how it rises!
# vera-simmerdown#1 | ask | w-5 p1 | p-2
! I got to nine! Then a fly came. The hen house has no roof now. May I have wood to repair it, and a fly swatter? | One... two... swat! ...Three. I feel so calm. |
> yes 3 | b5 | The hens love the warm roof that Vera built. They lay their eggs ready boiled.
> no 0 | - | The hens still have no roof, so they go. The family that loves eggs goes with them.
# vera-simmerdown#2 | tempt | b10 | m1
! I can bake bread in one second! I only think of my aunt. The old baker would have nothing left to do. Shall I? | |
> yes 2 | p-3 m-9 | The old baker has packed his apron and left, with his family. His cat went, too.
> no 0 | b4 | The old baker has listened at the door. He sends up rolls with a small heart on each.
# vera-simmerdown#3 | gift | w6 m1 | m-1
! I reached TEN! May I take out my cork, just once? I point it at the empty hill. It makes warm stones for cold beds! | |
> no 3 | w-4 | Nobody got a warm stone from Vera the volcano. The beds are cold, and the town burns more wood.
# rupert-blendwell#0 | ask | g-20 p1 | p-2
! In May I sat on a picnic cloth, and I still look like one! Will you buy me a red carpet to practise on? Twenty coins! | |
> yes 4 | g30 | Rupert the carpet caught a thief by the ankle. The thief says that carpets are not fair.
> no 0 | - | A young couple is sitting on him. He walks home, and they have not noticed it yet.
# rupert-blendwell#1 | trap | b-6 | m-1
! I still look like a picnic, and ants have found me! Shall we feed them your bread, so that they go away? | Here, ants! How fast they eat. Are those... MORE ants? | Then I will lie down flat. Would anybody like an egg?
> yes 2 | b-5 m-1 | The ants told their cousins about Rupert's free bread. The cousins have brought a cart.
> no 2 | b7 | Rupert's ants got no bread from the king. They moved to the next kingdom and left their winter store behind.
# rupert-blendwell#2 | ask | w-4 p3 | p-3
! My mother is here somewhere, but she hides so well! May I turn over every chair? We will need four planks to mend them. | |
> no 0 | - | Nobody dares to sit. After an hour a tired family leaves for a town with safe chairs.
# rupert-blendwell#3 | gift | b6 p1 | p-1
! A family sat down on me with six pies, Your Majesty. They left one for you! May I stay a picnic? | |
> no 0 | - | Blue, he looks just like a lake. A fisherman packs his rod and follows him.
# nigel-nextplease#0 | trap | g-30 | m-1
! I am next in line for wings! You only have to pay for this form. And for the stamp. And for the stamp of the stamp. | |
> yes 2 | g-20 m-2 | Nigel's form came back with a bill. The bill has a form, too.
> no 0 | g-10 | People see a long line and join it, to be safe. Nobody buys anything today.
# nigel-nextplease#1 | ask | w-4 p2 | p-2
! They stamped my form, but now it says FINS! May I have a new one? They need half a tree of paper for it. | |
> no 0 | - | Everybody behind him in the line gets fins as well. Some have already swum away.
# nigel-nextplease#2 | tempt | g40 | m1
! My wings are here! But I just bought twelve new shoes. Shall I sell you the wings? I only dreamed of them all my life. | Sold! Who needs the sky? ...Not me. No. | You are right. I keep them in the box, and look at them on Sundays.
> yes 3 | m-14 | Nigel stands at the window in his twelve shoes and watches the butterflies. He does not wave.
> no 0 | g12 | He sells the twelve new shoes instead. The market gets a coin for every foot.
# nigel-nextplease#3 | both | g40 m-3 | m2 g-20
! Everybody wants wings now! May I open an office here? They pay, and then they wait. And wait. And wait. | |
> yes 3 | m1 | A cow has filled in Nigel's form for wings. She wrote "moo" on every line. It was accepted.
> no 0 | - | Nobody has to wait, and all are glad. Only the cow had paid, and she wants it back.
# sylvester-rentfree#0 | tempt | g40 | m1
! Eleven families of birds live in me, and nobody pays rent! Shall I ask for it, and we share? They are poor singers. | They have paid! With their winter nuts. |
> yes 3 | m-12 | Two bird families could not pay the oak. They sing in the next kingdom now, and very well.
> no 0 | b4 | They sing it above your cabbages. Then they eat the worm, and all his friends.
# sylvester-rentfree#1 | both | m2 | w4 m-1
! The woodpecker wants a window, right in my nose! May I send him away? He does eat the beetles in your woodpile. | He packs his hammer. My nose says thank you. |
> yes 3 | w-5 | The beetles have opened a restaurant in the woodpile. The woodpecker sends his regards.
> no 0 | - | The woodpecker stays and eats the beetles. Your woodpile has stopped itching.
# sylvester-rentfree#2 | ask | g-20 m3 | m-2
! My owl comes home when my robin gets up, and nobody can sleep! May I buy it a pillow to hoot into, for twenty coins? | It says hoo in there. Very softly. It sounds like a cake. |
> no 0 | b4 | It helps. The owl keeps quiet, and the cook finds nuts for a whole cake.
# sylvester-rentfree#3 | ask | b-5 m1 | m-3
! It is autumn, and my roof is falling off! May my birds move in with you? They are clean. But they do eat. | |
> yes 5 | g30 | Sylvester's birds have cleaned the hall. They found a ring in it, and three old sandwiches.
> no 0 | w5 | For knitting he needs only two. He shakes the rest down into your yard.
# ursula-halfawake#0 | both | w-6 m2 | w5 m-1
! Grroah? (Somebody chops wood next to her bed. May the forest be quiet until spring?) | |
> no 2 | b-3 | Ursula the bear cannot sleep. She ate the lunch of all the woodcutters, and the baskets.
> no 0 | - | The woodcutters go on next to her bed. They try to chop on tiptoe.
# ursula-halfawake#1 | gift | b8 | m-1
> no 0 | b-4 | Then she walks into your pantry, with her eyes shut, and cooks for thirty more.
# ursula-halfawake#2 | both | m3 g-30 | g10 m-2
! Mrrf? (Her doll wants a story. It sends the whole market to sleep, and you lose thirty coins. Will you read it?) | |
> no 0 | - | The market stays awake and sells. But everybody who walks past her yawns.
# ursula-halfawake#3 | risk | m1 | m-2
! GROAH! (It is spring! She wants to dance with everybody. It is midnight, and she is as heavy as a barn. May she?) | (The whole town dances. The plates dance, too.) |
> yes 1 60% | p2 m1 | A family heard the bear dance from far away. They want to live where the nights are like that.
> yes 1 40% | w-8 | Ursula the bear danced a polka on the bridge. We need a bridge.
> no 0 | w5 | She falls into bed. The bump shakes every dry branch out of the forest.
# peregrine-gulp#0 | ask | w-5 p1 | p-2
! Mrrrk! (He flies guests across the bay in his beak. It is a bit damp. Will you build him a landing place? Five planks!) | |
> yes 4 | g30 | Peregrine's guests arrive wet to the knees. They all buy dry socks at our market.
> no 0 | - | He cannot land, so he flies on. Some people from your town are still in his beak.
# peregrine-gulp#1 | ask | b-5 g20 p1 | p-2
> no 0 | - | The hungry guests get off at the next kingdom and stay there. It has a bakery.
# peregrine-gulp#2 | trap | g20 | m-1
! Mrrrk! (A whole brass band pays to fly, with the big drum! His beak does not close any more. May he try it?) | |
> yes 1 | g-50 m-3 | Peregrine sneezed over the bay. The band swam home, but the trumpets did not.
> no 0 | g15 | The band must wait until it is dry. They play at your market, and the stalls sell out.
# peregrine-gulp#3 | tempt | g40 | m-1
! Mrrk. (One guest has put up a shelf in his beak, and pays well to live there. Then there are no seats left. May he?) | |
> yes 3 | m-14 | Nobody can cross the bay now. The man in Peregrine's beak has hung up a sign: PRIVATE.
> no 0 | w3 | The man runs off with a red face. The shelf stays, and it is good oak.
# olga-headfirst#0 | ask | w-4 m2 | m-2
! Mmmf! (She is very shy, and she hides in holes. May she make one in your wooden floor?) | |
> yes 2 | m1 | The tax man fell into Olga's hole in the floor. They are both very shy down there.
> no 0 | b-3 | She feels her way out and finds a hole herself. It is the top of the flour barrel.
# olga-headfirst#1 | risk | b-3 | m-1
! Mmmf! (There was a gold coin in her sand! May she dig up the carrot bed, worth three loaves, to look for more?) | (She is in, up to the knees. Carrots fly out.) |
> yes 2 50% | g60 | Olga came up from the carrot bed with a whole pot of gold on her head.
> yes 2 50% | b-4 | Olga dug up every carrot and not one coin. She says she is sorry, but one cannot hear it.
> no 0 | b4 | The carrots next door like the warmth. They come up early to see who it is.
# olga-headfirst#2 | trap | m2 | m1
! Mmmf! (She plays hide and seek with ALL the guards. Nobody stands at the toll gate. May they play until Sunday?) | (She counts. She has only got to six. It is a big number.) | (Then she stops at six. One guard climbs out of the cake.)
> yes 2 | g-50 m-2 | The guards hid so well that the toll gate stood open for days. Even the goats went through.
> no 0 | g20 | They all go back to the toll gate. A merchant on tiptoe turns red, and pays.
# olga-headfirst#3 | gift | m3 | m-2
> no 0 | b-3 | It was the sand from the icy steps. The man with the eggs finds that out at once.
# twinkle-and-sons#0 | ask | b-5 p1 | m-2
! Blink! (They make signs for lost people. This one means FREE SOUP. May they shine at your gate?) | |
> yes 3 | w6 | A man who came for the free soup is a woodcutter. He pays for every plate with a log.
> no 2 | p-2 | No firefly shines at our gate. Some people took a walk in the dark and came home to the wrong town.
# twinkle-and-sons#1 | ask | b-8 p4 | p-3
> no 0 | - | The wedding dances on to the next town, and some of our people dance along behind it.
# twinkle-and-sons#2 | risk | p2 | p-2
! Blink. (The smallest son is always last. Just once, he would like to lead. He mixes up left and right. May he?) | |
> yes 2 55% | p3 | The smallest firefly took a wrong turn and found a lost family. They live here now.
> yes 2 45% | w-8 | The smallest firefly took a wrong turn. The wood cart followed him into the pond.
> no 0 | - | He is so far behind that the people who follow him have lost sight of the town.
# twinkle-and-sons#3 | both | m3 | m1 g-20
! BLINK! (They wrote your name in the sky, with one mistake. The tax letters will copy it! Do you want to keep it?) | | (They buy a new K and try again. Now it says SOUP.)
> yes 3 | g-30 | All the tax letters from King Kign came back. Nobody here knows a man of that name.
> no 0 | - | The K was on your bill. So were the S, the O, the U and the P. How the town laughs!
# the-plop-family#0 | both | w-5 p3 | b4 p-2
! We fell out of a cloud, and we hate to get wet! May we dry by your fire, for five logs? Or must we sit on your beans? | | Out again, children. Onto the beans, one after the other!
> no 0 | - | The beans drink and grow. The gardener and his boy have had enough wet socks, and go.
# the-plop-family#1 | ask | b-5 | m-2
! We want to go home to our cloud. May we all sit down on your hot stove? The dinner will be a bit... thin. | |
> yes 4 | b8 | The Plop family rained on your beans to say thank you. The beans look into the first floor.
> no 0 | w-4 | They hop up on every single step. The stairs are wet through, and begin to bend.
# the-plop-family#2 | both | b3 m-3 | m1 b-3
! Our cloud is full! May we rain on your fields? A bit every day, for ever? You can say goodbye to the sun. | | Then we wait. The fields look up at us with dry mouths.
> no 0 | - | The people lie in the sun and smile. The cabbages lie in the sun, too, and do not.
# the-plop-family#3 | both | w6 m-2 | m1 w-4
! Our eldest came home as a snowflake, with SIX corners! May she stay like that? Then nobody here may light a fire. | Nobody breathe on her! And please put on a second coat. |
> no 0 | - | All the fires in town may burn again. People pull up their chairs and throw on a log.
# yannick-softstep#0 | ask | b-6 m3 | m-3
! Everybody knows my footprints, but nobody knows ME. May I come to a party? I eat as much as a small village. | I will be so careful! I will put on my small feet. |
> no 0 | b-4 | With every thud the loaves hop on the baker's shelf. At the last one they jump.
# yannick-softstep#1 | ask | w-7 p1 | p-3
> yes 5 | p3 | The house that Yannick built is as tall as he is. A new family lives on every floor.
> no 0 | - | The family rolls up its house, takes it under one arm and moves away.
# yannick-softstep#2 | both | m3 b-6 | b2 m-1
! The children walk to school in my footprints! Shall I stamp a whole road of them? It costs cabbages worth six loaves. | |
> yes 4 | w3 | The wood carts love Yannick's stamped road. Only the frogs complain about the noise.
> no 0 | - | The cabbages stay round. The children walk around them, the long way, with long faces.
# yannick-softstep#3 | gift | w5 p2 | p-2
! A shoemaker asked for my NAME, and not only for my size! He has brought you a cart of wood. May he stay for tea? | |
> no 0 | - | The shoemaker turns his cart round. He and his son will live where one gets tea.
# zacharias-zapp#0 | risk | p1 | p-1
! Lightning always hits me and never the house! Well, once it did. May I stand next to yours? | |
> yes 3 65% | b6 | Lightning hit Zacharias next to the bread store. All the bread is toast, and it is delicious.
> yes 3 35% | w-9 | Lightning missed Zacharias for once and hit the woodshed. He feels very hurt.
> no 0 | - | His neighbour had just come up to say hello. He is moving away, with very curly hair.
# zacharias-zapp#1 | trap | w3 | m1
! I caught some lightning in this jar! It warms the whole hall. It only shakes a little, and it grows. Shall I hang it up? | | Then I read in bed with it. My wife wears a pot.
? w9 m2 | -
> yes 2 | w-10 m-3 | The lightning in the jar wanted to go home. It went straight up, through three floors.
> no 2 | w6 | The lightning in Zacharias's jar went home at night, through his own roof. The planks came down in your yard.
# zacharias-zapp#2 | both | b6 w-5 m1 | b-4 m1
! No storm for weeks! Shall we bang pots until one comes? The fields are thirsty, but your roofs will lose five planks. | |
> no 0 | - | No storm comes. The roofs are very glad about it, and the beans are not.
# zacharias-zapp#3 | trap | m1 | m-1
! My hat has melted again! They always do. May I borrow your crown? Only until the next storm. | It fits! Do you hear that rumble, too? |
> yes 2 | g-50 m-1 | Lightning hit Zacharias while he wore the king's crown. It is a very flat crown now.
> no 0 | b-3 | He puts it on as it is, with the soup in it. That was lunch for the whole guard.
# violet-freshair#0 | trap | g-30 | m1
! First a peg for your nose. And now: my perfume, only thirty coins! Everybody will follow you. Please keep the peg on. | |
? g-30 m5 | -
> yes 1 | m-4 | The king has put on Violet's perfume. The cows follow him now, and nobody else does.
> no 0 | b-4 | She pulls out the cork, to show you. The cook throws away the whole lunch.
# violet-freshair#1 | ask | g-20 m3 | m-3
! Nobody ever stays until the end of my sentence! Will you? The people behind me just left with twenty coins of tax mon... | ...ey. Thank you! That was my first whole one! |
> no 0 | b-4 | "...ves the pantry door open," she wanted to say. The mice know it already.
# violet-freshair#2 | tempt | g40 | m-1
! Six thieves ran away when I said hello! May I live at your treasure door? The guards cry a little, but they stay. So far. | |
> yes 2 | p-3 m-9 | The treasure guards have left, with pegs on their noses. They guard roses now, far away.
> no 0 | g15 | She says it on the stairs. A seventh thief drops his sack and jumps out of the window.
# violet-freshair#3 | ask | g-30 | p-2
! I made a perfume that smells of NOTHING! It took ten years, and all my money. Will you pay for the first bottles? | |
> yes 4 | g50 | Violet's perfume of nothing is sold out. The fish sellers bought it all, and we all cheered.
> no 0 | - | Then she puts on the old one. The street is empty, and some people are still running.
# pippin-wingpack#0 | ask | g-20 m3 | m-2
! Chirp! (She flew three thousand miles. May she nest above your door? Guests will need new hats, for twenty coins.) | |
> no 2 | b-4 | Pippin the swallow has not moved in above your door. The flies have, and they do not miss one meal.
# pippin-wingpack#1 | ask | g-20 m2 | m-1
! Chirp! (Her bags went to the wrong castle. Will you buy her a silk ribbon for her nest? It costs twenty coins.) | |
> no 0 | b4 | The mice see a nest with cat hair in it. They have moved out of the pantry.
# pippin-wingpack#2 | both | p2 m-2 | m1 p-1
! Chirp! (Her sister is here, with four trunks and a harp. She plays at four in the morning. May they both stay?) | | Chirp. (They move into the church tower. Now only the priest is awake.)
> yes 4 | b4 | Everybody gets up at four now, because of the harp. The baker has never baked so much.
> no 0 | - | The town sleeps well again. The bell ringer has moved out, with cotton in his ears.
# bramwell-budwake#0 | risk | m1 | m-1
! The tulips will not get out of bed, Your Majesty! May I ring this big bell? It wakes everything in the garden. | |
> yes 2 60% | b7 | Bramwell's bell woke the cherry tree, too. It thinks that it is June, and it is full.
> yes 2 40% | m-4 | Bramwell's bell woke the wasps, too. They got up on the wrong side of the nest.
> no 3 | b5 | Bramwell did not ring his bell, so the tulips slept on. So did the slugs, and the salad is still whole.
# bramwell-budwake#1 | ask | g-20 m2 | b-4 m-1
! One daisy snores so loudly that the worms are leaving the bean field! May I buy it a pillow for twenty coins? | |
> no 0 | - | They hum, but they hum with packed bags. Without worms the beans stay very small.
# bramwell-budwake#2 | tempt | g50 | m1
! Every flower in the meadow woke up at once! Shall I pick them ALL and sell them for you? The bees look at me strangely. | It smells like sunshine! The meadow looks a bit bald. | Then they stay. The bees have ordered all of them.
> yes 3 | b-9 m-7 | No flowers, no honey. The bees have sent the king a short and pointed letter.
> no 3 | b6 | Bramwell left all the flowers in the meadow. The bees have put a pot of honey at the castle door.
# mavis-breezeweaver#0 | risk | m1 | m-1
! The wind is wild today! May I tie my biggest kite to your tower? The tower roof is a little loose. | |
> yes 2 60% | g40 | They saw Mavis's kite in three valleys. Everybody came to look, and everybody bought a bun.
> yes 2 40% | w-8 | Mavis's kite has flown away, and the tower roof went with it. The ducks looked up twice.
> no 0 | b-3 | The mole was not asked. He is so cross that he moves house, into your carrots.
# mavis-breezeweaver#1 | ask | g-20 | b-4 m-1
! My kite flew off with the baker's only apron! He will not bake without one. May I buy him a new one for twenty coins? | |
> yes 2 | b6 | The baker's new apron is pink. People come for bread, look at him, and come again.
> no 0 | - | He is in the second one now. The oven is cold, and so is breakfast.
# mavis-breezeweaver#2 | tempt | g50 | m2 g-5
! Ten kites make a rainbow in the sky! May we sell tickets? Whoever cannot pay must look at the ground. | Coins, please! And you there, eyes down! |
> yes 2 | m-14 | The poor children had no ticket for the rainbow. They drew one, and left out the king.
> no 0 | - | The whole town looks up and smiles. The king pays for the string.
`);

COURT_TEXTS.push(`
# nestor-nestwright#0 | ask | w-4 m1 | m-2
> yes 4 | b6 | The sparrows from Nestor's palace ate every beetle in the cabbages. They ate with napkins.
> no 0 | b-4 | The sparrows feel insulted. They meet in your cherry tree, and eat while they talk.
# nestor-nestwright#1 | trap | w-9 | m1
! The sparrows want a roof garden, a pond and a ballroom! It only takes ALL your planks. People can wait with their roofs? | |
> yes 3 | m-4 | It rains into the houses. From their wet beds the people can hear the sparrows' ball.
> no 2 | w5 | Nestor's sparrows built a ballroom of twigs on the chimney. It fell in, and now the stoves have dry wood.
# freya-frostjar#0 | ask | g-20 m3 | m-1
! Fresh snow from last January, Your Majesty! Kept in a jar! Want a chilly scoop for twenty coins? | |
> no 0 | b-4 | By noon the butter has run off the plate, too. A little snow would have stopped it.
# freya-frostjar#1 | both | b7 m-2 | m2 b-2
! The baker wants my last jar of snow for cold pies. The sick children want it for their hot heads. Shall HE have it? | | Then it goes on hot little heads. "Ahh", they say. All of them.
> no 0 | - | The baker's pies are hot as well. They have run over the edge of the table.
# freya-frostjar#2 | tempt | g40 | m1
! My last snow has melted into a puddle, Your Majesty. May I sell it as magic dew that makes people young? | Bottled and sold! One lady took nine. |
> yes 3 | g-30 m-9 | A lady washed in Freya's magic dew for three days. She still has her old face, and it is angry.
> no 0 | w-4 | She opens all your windows, for the cold. The stoves have a very busy night.
# samson-sunshade#0 | ask | g-20 m2 | m-1
! Too hot to think, Your Majesty! May I rent shade to your guards under my big umbrella, for twenty coins? | |
> no 2 | b-4 | The guards at the gate fell asleep in the sun. The cows walked in and chose their rooms.
# samson-sunshade#1 | ask | w-6 p2 | p-1
> yes 3 | g30 | Half the market sits under Samson's umbrella now. People buy more when their noses do not burn.
> no 0 | - | One man hops out of the shade, down the street and over the hill. He cannot stop.
# samson-sunshade#2 | risk | g20 | m-1
! A gust lifted my giant umbrella over the meadow! May I sell rides? Up is easy. Down is more of a surprise. | Best view in the kingdom! Look, there goes the first one! |
> yes 2 60% | g40 m1 | From Samson's umbrella people saw the sea for the first time. They all paid to see it twice.
> yes 2 40% | g-20 m-3 | Samson's umbrella landed on the washing of the whole town. Nobody has a clean shirt.
> no 0 | b-3 | The cow was not heavy enough. Today the milk comes from above, if it comes.
# rosalie-berrychin#0 | tempt | b9 | m2
! The summer berries are bursting! Shall I pick ALL of them for your royal tart? The children can have the leaves. | | Then the children and I will share. All our chins are purple.
> yes 2 | m-14 | The children found no berries in the forest. They have put a small, empty bowl at your door.
> no 2 | b5 | Rosalie and the children could not eat all the berries. There is jam at your door, with purple fingerprints.
# rosalie-berrychin#1 | risk | b-3 | m-1
! My pie drew forty wasps and a bear with a spoon! May we share it outside, with everybody? It may end well. | Come on, all of you! Sit down slowly, please. |
> yes 1 60% | b7 m2 | The bear from Rosalie's picnic came back with honey. He also washed his spoon.
> yes 1 40% | m-4 | The wasps have won Rosalie's picnic. The guests are still under the table.
> no 0 | w5 | The bear runs after her, right through the trees. The woodcutters only pick them up.
# dorian-cricketbow#0 | both | m3 w-4 | w2 m-1
! Chirp-ziiing! (He plays all night long. It is lovely, but the day after, nobody chops your four logs. May he play here?) | |
> no 0 | - | The town sleeps at night and chops wood by day. It is very quiet, and a bit dull.
# dorian-cricketbow#1 | ask | w-4 | p-1
> yes 3 | g40 | Fifty crickets play under their new roof every night. The hat for the coins had to be a bucket.
> no 0 | - | The man who turns their pages does not fit under a cabbage. He has gone abroad.
# dorian-cricketbow#2 | trap | g10 | m1
! Zing! (The frog choir wants to join his concert. They know one word, and they are very loud. Shall he say yes?) | CROAK-ZING! (Somebody has fainted. He takes it as praise.) |
> yes 2 | g-40 m-4 | The frog choir sang its one word until morning. The guests want their coins back, and cotton.
> no 2 | g20 | The frogs shout in the moat all night. Everybody goes to Dorian's concert, because there one cannot hear them.
# joris-leafbrush#0 | both | m3 w-4 | w3 m-2
! I am three oaks behind, and autumn starts today! May I have your red paint? Rain will cost your doors four planks. | Bless you! Those oaks will be crimson by supper! |
> no 0 | - | The doors keep their paint, and no board rots. The oak feels silly, and it shows.
# joris-leafbrush#1 | ask | b-2 m2 | w-3 m-1
! I painted a squirrel orange by mistake! Now he throws branches. May he have nuts from your kitchen, for two loaves? | |
> no 0 | - | He has no more branches to throw. Now he takes the planks from your roof.
# joris-leafbrush#2 | risk | m1 | m-1
! I ran out of gold paint, Your Majesty! Only purple is left, and birds are fussy. Shall the last tree be purple? | |
> yes 3 60% | g40 | People travel for days to see the purple tree of Joris. One of them asked it for a dance.
> yes 3 40% | m-5 | No bird will sit on the purple tree. They all sit on the washing lines, and they are cross.
> no 0 | b-3 | It takes all your butter. The tree is not gold, but every dog in town licks it.
# hilda-ciderpress#0 | ask | w-5 m3 | b-4
! Too many apples fell on my roof! May I press warm cider for the whole town? The big kettle needs a lot of wood. | | Then they stay up there. They have begun to smell, and to roll.
> no 0 | - | In the evening they all roll off, into the pond. A winter of apple cake swims away.
# hilda-ciderpress#1 | trap | m2 | m-1
! My cider stood in the sun so long that it sings! May I give a whole cask to your guards? They are on duty until six. | They hug a pillar already. How sweet! |
> yes 1 | g-50 m-2 | The guards drank Hilda's cider and hugged a thief. He left with your treasure, and in tears.
> no 0 | b6 | The dough has had one drop of it. It sings, and it has reached the ceiling.
# hilda-ciderpress#2 | ask | w-7 b9 m1 | b-3
! One giant apple rolled through the bakery wall! May we bake it right where it sits? It takes a mountain of firewood. | |
> no 0 | - | On the way it rolled over the baker's table. The bread is very thin today.
# otis-quillbasket#0 | ask | b-3 m1 | m-2
! Snff! (He rolled through your orchard. Now he has three apples on his back, as good as three loaves. May he keep them?) | |
> yes 4 | b6 | Otis the hedgehog has paid for his apples. There is not one slug left in the salad.
> no 3 | b-5 | Otis the hedgehog stays away from the garden now. The slugs have heard it, and the salad has, too.
# otis-quillbasket#1 | gift | g10 m2 | m-1
! Snff! (He needs dry leaves for his bed. May he rake behind your throne? He gives you all the coins that he finds.) | |
> no 0 | g-8 | The rest of the curtain comes down behind him. The tailor writes a bill.
# otis-quillbasket#2 | tempt | g50 | m2
! Snff! (He has speared a purse on his quills. It smells of soap and poor people. He asks if it is yours. Is it?) | Snff? (He shakes it loose. He looks at you for a long time.) | Snff! (He trots off to find the owner, nose up.)
> yes 2 | m-14 | The old washerwoman looks for her purse everywhere. She asked the king to look, too.
> no 2 | g12 | Otis gave the old washerwoman her purse back. Now she washes the king's shirts and will not take a coin.
# corvus-strawhat#0 | both | m2 b-4 | b3 m-1
! The wheat is in, but the peas are not. Still, may I sit down for the first time in my life? The crows will notice. | |
> no 0 | - | The crows wave back from the other side of the fence. Not one pea is missing.
# corvus-strawhat#1 | tempt | g40 | m1
! A crow lives in my hat, and every morning she brings me new buttons! I do not ask from where. May we sell them? | The shop is open! The crow counts the change. | The crow puts them all back. It takes her a week.
> yes 3 | m-14 | Half the town holds up its trousers by hand. The crow of Corvus has been very busy.
> no 5 | g18 | The crow of Corvus brought back the last button. With both hands free, people carry more to market.
# chilly-puddlefoot#0 | gift | b4 p1 | p-2
! Your hall has a fire, Your Majesty, and my nose is slipping! May I stand in the cellar? I keep the milk cold for you! | |
> no 0 | - | An open window, in this cold! The people in the next room cough, pack and go south.
# chilly-puddlefoot#1 | ask | g-20 p2 | p-2
! The cellar is lovely, Your Majesty, so I built a wife out of frost! May she have a scarf for twenty coins? | |
> no 0 | - | The scarf maker and his sister have seen it. They are packing up all their scarves.
# chilly-puddlefoot#2 | ask | b-3 | m-1
! A mouse ate half my carrot nose, Your Majesty! May I have the biggest one from the kitchen? It was for your soup. | |
> yes 3 | b8 | With his long new nose Chilly the snowman smelled a lost cheese. It is as big as a wheel.
> no 0 | b3 | With every sneeze the cellar gets colder. The milk has never kept for so long.
# signe-woolknot#0 | trap | m1 | m1
! I knitted a scarf thirty feet long! May I tie it around your castle gate, on market day? Very, very tight? | The gate looks so cosy! Does it open? Oh. No. |
> yes 1 | b-9 m-3 | Signe's scarf held the gate shut for days. The bread carts stood outside, and so did the birds.
> no 3 | g20 | In Signe's scarf the fountain did not freeze. The whole valley comes for water, and buys something on the way.
# signe-woolknot#1 | both | w4 m-1 | m2 w-3
! Six people are stuck in one scarf, Your Majesty! They cannot chop wood like that, but they laugh all day. Do I cut it? | Snip! Six people go to the forest. One of them waves back. | 
> no 0 | - | They fall over laughing, all together. Nobody chops, and the woodpile gets low.
# signe-woolknot#2 | ask | g-30 m3 | m-1
! Winter is cold on the ears, Your Majesty! Will you buy woolly hats for the whole guard, for thirty coins? | |
> no 3 | w-4 | A guard had such cold ears that he sat down in the fire place. He burned your best bench.
# tobias-iciclebell#0 | risk | m2 | m-1
! Twelve musical icicles hang from your roof! May I play a tune on them? They are only a little bit loose. | |
> yes 1 65% | g30 | People threw coins to Tobias and his icicles. One old man asked the roof for more.
> yes 1 35% | w-8 m-1 | The highest icicle came down through the porch. Tobias says that it was in perfect tune.
> no 2 60% | w-5 | The icicles that Tobias could not play fell down by themselves. The F-sharp went through the porch.
> no 2 40% | g12 | Tobias's icicles fell in the night, one by one, and it was a tune. People threw coins out of the windows.
# tobias-iciclebell#1 | both | m3 w-5 | w2 m-1
! The sun melted my high note! May I pour water over your roof tonight? By morning it sings. The old beams will groan. | |
> no 0 | - | The old beams stay dry and sigh with relief. That is the lowest note of all.
# soren-sledrunner#0 | risk | g20 | m-1
! The roads are pure ice! May I take the royal mail down the hill by sled? I have never missed a corner. Not that one. | |
> yes 2 60% | g30 m1 | Soren's sled was so fast that a lady got her answer first and then wrote her letter.
> yes 2 40% | g-50 m-1 | Soren's sled missed the last corner. The fish in the river know all our secrets now.
> no 3 | g-12 | Soren came down the hill on his knees, with all the mail. The bill "Pay before Monday" arrived on Thursday.
# soren-sledrunner#1 | ask | g-20 m1 | b-5 m-1
! My sled went into the baker's wall. Again! He dropped all his bread. May I buy a proper brake for twenty coins? | | No problem! The baker's wall stops me very well.
> no 0 | - | It stops him again before supper. This time the rolls leave by the window.
# soren-sledrunner#2 | ask | b-4 g40 | p-1
! Everyone pays for the ride down, but nobody wants to walk up! May I hire two goats? They eat like four. | |
> no 0 | - | One man pushes the sled to the top, looks at it once more and walks on.
# penelope-halfprice#0 | trap | g-30 | m1
! Half a hat, half a chair, half a boat! All for half the price, and nearly as good! Will you buy everything? | |
? g-30 w8 | -
> yes 2 | m-4 | The king sat down on Penelope's half chair. The other half of the king sat on the floor.
> no 0 | g12 | She sets up her stall in the market and pays the fee. Half now, and half after lunch.
# penelope-halfprice#1 | ask | w-9 | p-1
! I sell half a bridge now! It goes to the middle of the river. You only build the other half, with your wood. Deal? | |
> yes 4 | g30 p3 | Penelope's bridge has two halves now. People come over from the other side, and some stay.
> no 0 | - | One man was already waiting in the middle. He swims on, to the other side.
# penelope-halfprice#2 | tempt | g40 | m1
! A poor man sells all my other halves at the next stall! Will you send him away? Then we two share the money. | Good! He looked back only once. Well, twice. | Then we both stay half rich. He did say hello nicely.
> yes 2 | m-12 | The man with the other halves stands in the rain, under half an umbrella. Everybody saw it.
> no 2 | g18 | People buy half a boat from Penelope and the other half at the next stall. Both stalls pay the full fee.
# penelope-halfprice#3 | ask | b-7 p4 | p-3
! I met the man with the other halves. He has half a ring! May we marry in your hall? The guests will eat seven loaves. | |
> yes 5 | g20 | Penelope and her husband have invented the whole chair. People stand in line for it.
> no 0 | - | The priest, the singer and the flower girl go. They want a king who likes weddings.
# justus-evenpan#0 | ask | g-20 p2 | p-2
! I am the market scale. I weigh pigs, but who weighs me? Will you lift me? The doctor stands ready, for twenty coins. | More than a pig? Less? ...And was that crack your back? |
> no 0 | - | Nobody needs the doctor. He and his nurse move to a town with bad backs.
# justus-evenpan#1 | tempt | g40 | m2 g-10
! My left pan does not speak to my right one, so I weigh all wrong. But always for YOU! Shall I stay like this? | Then I lean to your side. Please do not look at my face. | They share a plum and are friends again. I have the stone.
> yes 3 | m-14 | An old woman weighed her eggs at home. Now the market talks about the king and his thumb.
> no 0 | - | Now he weighs fairly. The market smiles, and the king pays the real price for his ham.
# justus-evenpan#2 | both | b6 m-2 | m2 b-4
! A loaf must weigh a third of a Justus, says the law! But I was ill, and I am so thin now. Do you weigh me today? | Small loaves, then! You are five Justus, by the way. | Then I eat well first. The people will thank my belly.
> no 0 | - | He is round again, and so is every loaf in town. The flour sack is not.
# justus-evenpan#3 | gift | g20 p1 | p-1
! They made me a scale of my own! May it stand here? Then everybody can see that your tax man weighs fairly. | |
> no 0 | - | The man he said it to is not a pig farmer. He has left the kingdom.
# barry-lightbreeze#0 | risk | m1 | m-1
! Fff! I am the wind at your mill. I want to be stronger! May I practise in here, on all the hats? | Fffff! One is on the roof. My best one so far! |
> yes 2 60% | b8 | Barry the wind has practised. The mill turns so fast that the miller has to hold on to it.
> yes 2 40% | g-40 m-1 | The hats from the king's hall lie in three counties. Every finder wants a coin.
> no 2 | b-4 | Barry the wind may not practise on hats, so he stays small. The mill turns once before lunch and once after.
# barry-lightbreeze#1 | both | b-5 m2 | b3 m-1
! I blow all day, and the FLOUR gets the praise! May I have one day off? The mill will stand still, of course. | |
> yes 2 | b4 | After his day off Barry the wind came to work early. He even blew around the corners.
> no 0 | - | The mill turns, and there is flour. It comes out with a sigh.
# barry-lightbreeze#2 | ask | g-30 p1 | w-7 p-1
! A big storm has a job for me. I could throw trees! Or I stay small, here with you, for thirty coins. Do I stay? | |
> yes 5 | b6 | The big storm came by. Barry, the small wind at the mill, told it to wipe its feet and go.
> no 0 | - | The crown stays on. The woodshed flies off, and so does the man who held on to it.
# ramona-redvelvet#0 | both | g30 p-2 | p1 g-10
! They clap when I open, darling! Shall I play ALL the parts? The actors are expensive, but people do like them. | |
> no 0 | - | The actors stay, and a new one comes. They all want wages, even the one who is a tree.
# ramona-redvelvet#1 | ask | g-20 m2 | m-3
! I fell on the man who plays the king. He may still be under me! Shall we stop the play and give the coins back? | |
> no 1 | g-15 | They found the stage king under Ramona the curtain, after the play. He wants to be paid for every hour of it.
# ramona-redvelvet#2 | trap | g20 | m-1
! They want a love scene on your balcony, darling. With forty actors and a horse! It creaks a bit. May we? | I shall hang from it and sigh. Somebody is pushing! |
> yes 1 | w-9 m-3 | The love scene ended one floor lower. The horse is fine. The balcony is not.
> no 0 | g20 | A horse on a ladder! Everybody pays to see it, and the clever ones pay twice.
# ramona-redvelvet#3 | gift | g20 p1 | p-1
! A little bath curtain wants to be like me. She has ducks on her! Shall I teach her, darling? You get the first coins. | |
> no 0 | - | The little one packs her ducks and leaves. The man from the bathhouse goes after her.
# dreadmore-of-page-nine#0 | both | p2 g-20 | g10 p-1
! Ha! I fell out of your library. Now my book ends on page eight, and the readers want their money back! Hide me? | |
> no 0 | - | The readers pay to look for him. One of them has looked so long that he is gone, too.
# dreadmore-of-page-nine#1 | trap | m2 | m1
! Ha! I tied your guard to a chair, and he said thank you. He WANTED to sit! Shall I tie up all the other guards, too? | Ha ha ha! Hem. They ask if they may have cushions. |
> yes 1 | w-10 m-2 | All the guards sat tied to their chairs, so nobody watched the gate. The beavers have it now.
> no 0 | w-2 | He takes one proud step, and then he takes the tea table with him.
# dreadmore-of-page-nine#2 | gift | m3 | m-1
> no 2 | b-3 | Dreadmore sews no more, and the buttons are loose again. The baker had to look for his in every loaf.
# dreadmore-of-page-nine#3 | both | g30 p-1 | p2 g-20
! Ha! The lady in my book has tied HERSELF to the rails! Shall I go home to page nine? Your children will miss me. | |
> no 0 | - | People move here to be frowned at. The library must buy a book with a whole page nine.
# savonia-slipaway#0 | trap | m1 | m-1
! I am the soap of the bathhouse. Everybody holds me, and then I slip! Will you hug me? Here, at the top of the stairs? | Whoops! ...Your Majesty? Hello? Down there? |
> yes 1 | w-8 m-2 | The king hugged the soap and took all the stairs at once. We need new stairs, and a softer king.
> no 1 | g15 | The man who slipped on Savonia the soap has stopped at last. It was right in front of the tax office.
# savonia-slipaway#1 | ask | w-5 m3 | m-1
! When people get clean, I get smaller. It is worth it! May I wash the whole street? We need a lot of hot water. | |
> yes 2 | m1 | Savonia the soap has washed the whole street. Two men found out that they are blond.
> no 0 | g10 | It is the miller's knee, and he shows it around. Now they all want one and pay for it.
# savonia-slipaway#2 | both | m3 g-30 | g20 m-1
! I am nearly gone! Shall I wash one last dirty little boy? Or do I wash the rich guests, who pay for it? | There was a carrot in his left ear! It has leaves! | 
> no 0 | - | The rich guests get the soap and pay well. They leave the darkest ring in the tub.
# savonia-slipaway#3 | risk | g10 | m-1
! They pressed my scraps together! We are four soaps now. May we wash the market square? It gets a bit smooth. | |
> yes 1 60% | g20 m2 | The market square shines like a plate. The fish seller combs his hair in it.
> yes 1 40% | b-8 m-1 | The whole market slid down the smooth square and into the river. The fish went home.
> no 0 | g10 | The whole market comes to judge. Everybody sniffs four times and then buys a towel.
`);

COURT_TEXTS.push(`
# winifred-flue#0 | both | w7 m-2 | m1 w-4
! Koff! The doctor says I must stop smoking. I am a CHIMNEY! You would save wood, but everybody would freeze. Shall I? | Koff! One small fire a day. Please keep your hat on. | Koff! Good! Then throw on a really big log.
> no 0 | - | And another one. The house is warm and happy, and nobody can find the bench.
# winifred-flue#1 | ask | b-5 | p-2
! Koff! I need fresh air by the sea. A chimney by the sea! May the boat take me? Then you miss fish worth five loaves. | |
> yes 5 | b9 | Winifred the chimney is back from the sea. She has rosy bricks, and a net full of fish in her.
> no 0 | - | She coughs all night. The people from upstairs have gone to the sea instead of her.
# winifred-flue#2 | ask | b-4 p1 | p-2
! Hush! A stork has moved in on top of me, so I may not smoke. No hot soup until spring! May he stay? | |
> yes 5 | p2 | Winifred's stork has said thank you. He left a small, loud present at two different doors.
> no 0 | - | The stork flies off, very cross. A young couple runs after him with an empty cradle.
# winifred-flue#3 | gift | b7 | m-1
! I am healthy! The doctor heard nothing in me at all, only a small owl. May I smoke again? I could smoke your hams! | |
> no 0 | b-4 | It is nobody's. The hams wait without smoke, and the flies do not wait at all.
# big-why#0 | tempt | g40 | m1 g-20
! Why is the sky up there? The teacher did not know. He went home! You could save his wages. Shall he stay there? | Why did you say yes? Nobody? Is nobody here to tell me? | Then he comes back! Why? Because! Ha!
> yes 4 | m-14 | The children have no teacher now. They took their questions to a goat, and it ate them.
> no 0 | - | The children cheer. The teacher wants his wages, and something extra for every "why".
# big-why#1 | both | m3 g-30 | g10 m-2
! Why is soup? May I ask you forty more? The rich merchant does not like to wait. He will go, with his thirty coins! | |
> no 0 | - | The merchant gets his turn at last. He pays, and he does not ask one single thing.
# big-why#2 | trap | g-20 | m-1
! Somebody asked ME something, and I KNEW it! It was Tuesday. I know it all now! May I be the new teacher, for coins? | |
? g-20 m4 | -
> yes 3 | g-30 m-2 | Big Why's class knows only one answer. Now people pay their taxes with the word "Tuesday".
> no 3 | g18 | The old teacher stays, not Big Why. His class can count now, and found a mistake in the tax book. For you!
# milford-fiftyfeet#0 | both | p3 g-20 | g20 p-2
! Tap! (Fifty left shoes hang in your museum, and people pay to see them. But they are HIS. May he have them back?) | |
> no 0 | - | The tickets sell well. The shoemaker and his boy cannot look at it, and move away.
# milford-fiftyfeet#1 | risk | m1 | m-1
! Tap! (He wants to learn dancing. He needs twenty-five guards, and he has a lot of heavy boots. May he ask them?) | |
> yes 2 60% | m3 | The guards have learned to dance. When they change places at the gate, people throw roses.
> yes 2 40% | g-40 m-1 | Milford stepped on nearly every guard. They stand at the gate like storks, on one leg.
> no 0 | w-4 | The front turns left, and the back turns right. There was a table in the middle.
# milford-fiftyfeet#2 | ask | g-10 p2 | w-4
! Tap! (One lace is open, and he does not know which! If he falls, so do the stairs. Ten coins for the maids to look?) | |
> no 0 | - | The staircase goes with him, in the same small steps.
# milford-fiftyfeet#3 | tempt | b9 | m1
! Tap! (He walks through the grain, and out comes flour! May he do it every day? No, he has never washed them.) | |
> yes 2 | m-14 | The new bread tastes of feet. At every table they guess which one it was.
> no 0 | w-4 | The floor is not so sure. It has a long row of small holes now.
# ferdinand-ting#0 | ask | g-20 p2 | p-2
! I play the triangle. One TING in every song! May I practise? The cook drops a plate each time, for twenty coins in all. | |
> no 0 | - | The band is still waiting for his TING. Some of the players have left to look for one.
# ferdinand-ting#1 | tempt | g50 | m1
! I wrote a piece for the triangle. It takes two hours and has one note. The tickets cost a lot! Shall we sell them? | |
> yes 2 | g-30 m-12 | Everybody was asleep when Ferdinand's one note came. They want to hear it now, or be paid.
> no 2 | g15 | Ferdinand plays his two hours in the square. Nobody can sit still for so long, so they all go shopping.
# ferdinand-ting#2 | gift | p3 | p-2
> no 0 | - | A couple thinks that it was the doorbell. They hurry home to open. Home is far away.
# ferdinand-ting#3 | tempt | w8 | m2
! The drummer gives you a cart of wood if he may have me. I would rather stay with you! Must I go with him? | Oh. Then I go, and you will miss one thing. TING. | Then the last note is always for you. TING!
> yes 2 | m-14 | There is a small hole at the end of every song now. It is where Ferdinand's TING used to be.
> no 2 | g15 | The drummer could not have Ferdinand, so he comes to hear him. He pays for one seat, and one for the drum.
# herbert-the-weed#0 | both | p2 b-4 | b2 p-1
! You pulled me out nine times, and I came back ten times! May I stay, with a long name? It costs peas worth four loaves. | |
> no 0 | - | The peas have room. The gardener thinks about every tomorrow, and gives up his job.
# herbert-the-weed#1 | ask | b-5 | m-1
! People come to look at me. They whisper! May I have the whole bean bed, worth five loaves, and charge a coin? | |
> yes 3 | g50 | A lady wept in front of Herbert the weed. She has never seen such honest leaves.
> no 0 | g12 | Everybody who comes to see him must stop there. While they whisper, they pay the toll.
# herbert-the-weed#2 | trap | m1 | m-1
! My nine hundred cousins want long names, too! May they move in next to your carrots? They hardly push at all. | |
> yes 3 | b-10 m-2 | Herbert's cousins have moved in with the carrots. The carrots have moved out.
> no 0 | b5 | The goat was awake this time. There are no cousins, and there is a lot of milk.
# herbert-the-weed#3 | both | b-4 p1 | b2 p-1
! I am on the list of plants that need care! ME! There is one can of water. For me, or for beans worth four loaves? | |
> yes 4 | b5 | Herbert the weed has a flower! A gardener fainted, stood up, and left all his beans as a gift.
> no 0 | - | The beans get the water. The gardener will not shout at a rare plant, so he leaves.
# crispin-nibbleleaf#0 | trap | w-5 | m1
! Munch! (He ate a leaf, a bench and half the gate. He looks at the other half, and at your salad. May he go on?) | |
> yes 1 | b-6 m-2 | Crispin has eaten all the salad in town. Then he ate the word "salad" on the sign.
> no 0 | w-4 | It was a small "no", and he is still hungry. He eats the desk that you wrote it on.
# crispin-nibbleleaf#1 | ask | w-3 p2 | p-2
! Mmf! (It is dark in his little house of silk! Will you read to him by a fire of three logs, until he sleeps?) | |
> no 0 | - | He counts them aloud, all night. The people next door know the number now, and move.
# crispin-nibbleleaf#2 | ask | w-5 p2 | p-2
! Flap! (He has wings! But he is afraid of heights, and the stairs are narrow. Will you build wide ones from five planks?) | |
> no 0 | - | It was the only way up to the attic. The people there have left through the roof.
# crispin-nibbleleaf#3 | gift | m3 g10 | m-2
! Flap! (He jumped off a cabbage and FLEW! Guests will throw coins, for sure. May he show the whole hall?) | |
> no 0 | b-4 | The guests find it lovely, with a little butter. Now they ask for more of them.
# noona-shadowhand#0 | ask | w-4 | p-1
! I am your sundial, and at night I am out of work! May a guard walk around me with a torch all night? It burns four logs. | |
> yes 3 | b8 | Thanks to Noona's night hours the baker gets up on time. Until now he always guessed.
> no 0 | - | The night watchman does not know when to stop. He has walked on, over the hill.
# noona-shadowhand#1 | both | b5 m-2 | m2 b-5
! A cloud sat on the sun, so it was noon for five hours. The people loved it: five lunches! Shall I have it moved? | At last! Back to work, they say. They do not say it nicely. |
> no 0 | - | The town sits down to its sixth lunch. Only the pantry does not laugh.
# noona-shadowhand#2 | risk | g-20 | m-1
! A snail runs against the SUN, and it says that it is winning! Shall we put some coins on the snail? | It is off! ...It is off! ...Well, it has turned its head. |
> yes 2 50% | g60 | The sun went to bed first, and the snail won the race. You were the only one who bet on it.
> yes 2 50% | m-2 | The snail stopped to eat a leaf, and the sun won. It does not even know about the race.
> no 2 | b-4 | Nobody paid for the race, so Noona's snail did not run. It went into the lettuce instead, and there it won.
# noona-shadowhand#3 | ask | g-30 | m-1
! The town wants to know the time inside, too! Will you buy a mirror for thirty coins, so that I can work in your hall? | |
> yes 3 | w7 m1 | With Noona in the hall the ministers see how long they talk. Two of them chop wood now.
> no 1 | g-15 | There is no mirror for Noona, so the king came late to his own tax day. The people had waved and gone home.
# gertrude-cluckmoo#0 | risk | m1 | m-1
! Moo-cluck! (She is a hen. Do not look at the horns! May she sit with the hens tonight, on the top perch?) | |
> yes 1 55% | b8 | Gertrude laid a cheese. The other hens have tried it all day, and they are quite red.
> yes 1 45% | w-7 | The top perch broke under Gertrude. Then the next one did, and the next one, and the floor.
> no 1 | b5 | Gertrude had to sleep in front of the hen house. The fox came, saw a hen with horns, and went home.
# gertrude-cluckmoo#1 | gift | m3 | m-1
> no 0 | b-3 | She has to love it for two. To be fair, she now sits on all the other turnips as well.
# gertrude-cluckmoo#2 | ask | w-6 m2 | b-4 m-1
! Cluck! (She sat down in the hen house. Now it is a carpet, and nobody lays eggs! May she have wood for a new one?) | |
> no 0 | - | The house breathes in and out all night. Nobody can lay an egg on that.
# gertrude-cluckmoo#3 | both | b-3 m2 | b4 m-2
! Moo! (The hens knew it all the time! But a hen gives no milk, and that costs you three loaves. May she stay a hen?) | |
> no 0 | - | There is milk again, and cheese. The hens look at it and say nothing.
# sir-roderick-underhorse#0 | ask | b-5 p2 | p-3
! He carried me for nine years. Now I carry HIM! May we stay for a while? He eats for two, and I eat for a horse. | |
> no 0 | - | Left is where the gate is. The stable boy and his family follow the horse.
# sir-roderick-underhorse#1 | tempt | g50 | m2
! He came first in the big race, by a nose! Shall I sell you his golden cup, cheap? I have not asked him yet. | He looks at me. He looks at the empty shelf. Oh dear. | Good. He drinks from it. After him, I may.
> yes 2 | m-14 | Sir Roderick's horse has turned to the wall. Not even an apple will turn him around.
> no 3 | g20 | Sir Roderick's horse still has his cup, and now he has won again. You get the coins. He has no pockets.
# sir-roderick-underhorse#2 | ask | w-3 p2 | p-1
! I have a stone in my shoe, and he looked at my foot like a doctor. May he call the smith? He needs wood for the fire. | |
> no 0 | - | The smith's helper had put on his clean apron for it. He takes it to another town.
# sir-roderick-underhorse#3 | risk | m2 | m-2
! He wants to walk to town all by himself today! He always turns left, where the bakery is. I am so nervous! May he? | |
> yes 1 65% | g30 | Sir Roderick's horse came home with the milk, a new hat and all the change.
> yes 1 35% | b-8 | Sir Roderick's horse went into the bakery and came out much wider. He paid with a long look.
> no 1 | b5 | The baker had put a tray out for Sir Roderick's horse. The horse did not come, so he sent it up to you.
# tatiana-of-the-eleven-eyes#0 | trap | m1 | m-1
! I am a potato from your cellar, and it is DARK! May I keep this candle? I will stand it in the dry straw. | Oh! There are stairs! And why does it smell of toast? |
> yes 1 | b-10 m-2 | There was a small fire in the cellar. All your potatoes are ready, and nobody is hungry.
> no 2 | b6 | Tatiana got no candle for the straw. It is dark and quiet down there, and the potatoes have had children.
# tatiana-of-the-eleven-eyes#1 | ask | g-30 p1 | p-2
> yes 4 | b7 | With her new glasses Tatiana saw where the mice hide the cheese. They call it cheating.
> no 0 | - | The man with the glasses cries all the way out of town. His mother holds his hand.
# tatiana-of-the-eleven-eyes#2 | ask | w-5 p1 | p-2
! My seven sisters are still down there, under the cellar floor! Will you break it open? It costs you five planks. | |
> yes 2 | b7 | Under the cellar floor they found Tatiana's sisters, and Grandfather's lost barrel of ham.
> no 0 | - | Now the floor knocks back all night. The maids who sleep in the cellar have moved out.
# tatiana-of-the-eleven-eyes#3 | gift | b6 p1 | p-1
! I have seen what the cook does with a peeler. Eleven times! May we be soup with our coats on? We would LOVE that. | |
> no 0 | - | The kitchen boy cannot work like that. He has left the kingdom, walking backwards.
# grandma-fossil#0 | ask | w-5 p1 | p-2
! I only closed my eyes for five minutes! Who put a castle on me? May I sit down, dear? Your bench has only five planks. | |
> yes 3 | g30 | Schools come to see Grandma Fossil sit down. The children count her bones, and pay by the rib.
> no 0 | - | She stands in the door and talks about it. Some people leave by the window, for good.
# grandma-fossil#1 | risk | g-20 | m-1
! I remember the good old mud, dear. Something in it was shiny! Or was it slimy? Will you pay some men to dig? | Behind the hill, dear. It was a sea when I was a girl. |
> yes 3 50% | g60 | It was shiny! The men dug gold out of Grandma Fossil's good old mud.
> yes 3 50% | m-2 | It was slimy. The men dug in Grandma Fossil's mud all day, and then they came in to dance.
> no 3 | w6 | Nobody paid men to dig in Grandma Fossil's mud. The pigs did it for fun, and pulled out a very old, dry tree.
# grandma-fossil#2 | tempt | g50 | m1
! A dog has buried my left leg! A museum would pay you a lot for it, dear. But I do like to walk. Will you sell it? | Well, dear. I still have a very good right one. | Then he brings it back. He wagged, and I wagged. Clack!
> yes 2 | m-14 | Grandma Fossil hops past the museum every day. She waves at her leg, and people cry.
> no 0 | b-4 | Now the dog has no bone at all. He goes to the kitchen and comes back with the ham.
# grandma-fossil#3 | trap | m1 | m-1
! I am tired again, dear. Only five minutes! The last time it was an age. May I lie down on the road to the mill? | Good night, dear. Mind the ice when it comes. | Then I stay awake, dear. Talk to me. But not about dogs.
> yes 2 | b-10 m-1 | Grandma Fossil sleeps on the road to the mill. The flour cart goes around, by way of the sea.
> no 2 | b6 | Grandma Fossil sits up at the mill and talks about teeth. The miller dares not go home, and grinds all night.
# upton-down#0 | trap | m1 | m1
! Good morning from below! Why do you all stand on the ceiling? May I turn your hall over, with everything in it? | |
> yes 1 | w-9 m-2 | The hall is upside down. The tables are in pieces, and the king must climb up to his chair.
> no 0 | g15 | Everything falls out of his pockets. It has always done that, and he always wondered.
# upton-down#1 | ask | w-3 p2 | p-2
! My soup falls up into my nose, every single day! Will the cooper make a pot with a lid on both ends? Three planks! | |
> no 0 | - | The cooper has already drawn the pot. He and his brother look for a king who wants it.
# upton-down#2 | trap | w-9 | m-1
! I counted your cellar stairs, head down. They ALL go down, and none go up! Shall I build you some that go up? | | Then nobody can leave. More soup for all of us!
? w-9 m3 | -
> yes 2 | m-3 | The cellar has two stairs side by side now. The cook goes up the old one, to prove something.
> no 2 | w6 | Upton counted the cellar stairs again, head down. From there he saw a pile of planks that we had forgotten.
# upton-down#3 | risk | m1 | m-1
! Do you want to see the world MY way? Stand on your head! All the guests should do it, too. Hold on to your trousers. | |
> yes 1 60% | g50 | The whole court stood on its head. It rained coins out of all the pockets.
> yes 1 40% | m-4 | The king stood on his head before the guests. Now they know that his underpants have ducks.
> no 0 | g10 | A count tries it alone, behind the curtain. All his small change is still there.
# moritz-antlerby#0 | both | m3 g-20 | g10 m-1
! I looked through a hole in your wall. Now I AM a trophy! May I wink at guests? Rich aunts will run, with twenty coins. | |
> no 0 | - | The rich aunts stay for cake and leave a tip. They find him very natural.
# moritz-antlerby#1 | ask | w-5 p1 | p-2
! My wife came to visit me. She says the frame makes me look thin. May she have one, from five planks? She is not thin. | |
> yes 4 | g30 | Moritz and his wife argue on the wall every evening. The guests bring chairs, and pay.
> no 0 | - | She tells him everything, through the window. The people in that street have moved.
# moritz-antlerby#2 | tempt | g40 | m1
! Everybody hangs their coats on me, and one small uncle! Shall I shake their pockets a bit? For you, I mean? | The left coat was rich. The uncle had only a bun. | You are right. A moose has his honour. So has the uncle.
> yes 1 | m-14 | The guests found their pockets empty. They keep their coats on now, and one hand on the bun.
> no 2 | g18 | At the castle even the moose keeps his hooves off your coat, people say. The rich guests have come back.
# moritz-antlerby#3 | gift | w5 m1 | m-1
! Somebody has polished my nose! It shines like a torch! May I be your night light? You will save so much wood. | |
> no 0 | w-4 | So the guards light a torch on every step. The woodpile gets smaller, and he reads on.
# lottie-underbed#0 | both | p2 g-20 | g10 p-1
! I am a dust bunny, and somebody came with a CLOTH! May I hide in your beard? A sneeze or two will cost you twenty coins. | |
> no 0 | - | Nobody sneezes on the guests, and they pay. The maid lifts the carpet, and she leaves.
# lottie-underbed#1 | trap | m1 | m1
! I spent one night under your bed. Now there are forty of us! Tomorrow, four hundred! May we visit the kitchen? | |
> yes 2 | b-7 m-3 | There is dust in the flour, and flour in the dust. The cook has baked both, to be safe.
> no 2 | g18 | Lottie's children need room to play under the king's bed. They have pushed out all the coins he ever dropped.
# lottie-underbed#2 | ask | g-10 m2 | m-2
! One cup is so dirty that my children cannot slide on it any more! Will you pay the maid to dust a little? | |
> no 2 | g-12 | Lottie's children slid down the king while a prince was here. The prince sneezed and took his gift home again.
# lottie-underbed#3 | both | m3 b-5 | b2 m-2
! The maid and I met. We both screamed! May we have tea on Mondays? Then nobody chases the mice, and they eat five loaves. | |
> no 0 | - | The maid chases the mice again, and the cheese is safe. She does it without a song.
# moira-the-moat#0 | ask | b-5 | p-2
! King Duncan moved and forgot me! I am the MOAT! May I lie around your castle? Turnips worth five loaves have to swim. | |
> yes 4 | b9 | Moira the moat brought all her fish along. The cook catches supper from the kitchen window.
> no 0 | - | Some people leave for a castle with a real moat. They cannot sleep without frogs.
# moira-the-moat#1 | risk | b-2 | m-1
! My crocodile eats only carrots now, and robbers laugh at him! Shall we teach him to growl at everybody? | |
> yes 2 60% | g50 | Moira's crocodile growled at a robber. The man dropped his bag, and later sent his shoes.
> yes 2 40% | m-4 | Moira's crocodile growls at everybody now. The postman lives in a tree, with all the letters.
> no 0 | g12 | Nobody has ever waved at the enemy before. They come in, buy a hat and go home.
# moira-the-moat#2 | both | g40 m-2 | m2 g-20
! King Duncan wrote, and he sent gold! "Come home." But your children have just learned to swim in me. Shall I go? | | Then I stay! I send his gold back, and add a little for the tears.
> no 0 | - | The little comes out of your purse. The children splash so much that nobody hears it.
# old-bedtime#0 | both | w6 m-2 | m1 w-3
! King Hugo is six, and he sent me away. I am BEDTIME! May I stay? At eight all fires go out, and all games end. | |
> no 0 | - | The town plays until midnight, and the fires burn with it. He looks at them, too.
# old-bedtime#1 | risk | m1 | m-1
! Your guards sleep at eight now. The robbers do, too! All but one, and he yawns already. Shall I go on? | |
> yes 2 60% | b6 m1 | The whole town sleeps so well that the baker bakes in his dreams. The rolls are real.
> yes 2 40% | b-9 | One robber had slept at noon. That night he had your whole kitchen to himself.
> no 1 50% | b-5 | Old Bedtime has stopped, so the robbers are awake again. One found the pantry. The owls held the door for him.
> no 1 50% | g15 | Old Bedtime has stopped, so your guards are awake again. They caught a robber. He was the only one who yawned.
# old-bedtime#2 | ask | m-1 | m-2
! Hugo wrote: "I am so tired, and nobody tells me to stop." Shall I go to him? Your own children will stay up and shout. | |
> yes 3 | g40 | King Hugo slept for two days. He has sent you a sledge of gold and a drawing of a bear.
> no 2 | b-4 | Old Bedtime sent King Hugo a yawn by mail. The postman caught it, then the miller, and then the baker.
# aurelia-holdfast#0 | both | m2 w-4 | w5 m-2
! I am the last leaf on your old tree! When I fall, they will cut it down for firewood. Will you hold my hand? | | Then I hold my own. That makes a knot. Hurry, please!
> no 0 | - | The woodcutters say that they can wait. They begin with the dry branches behind her.
# aurelia-holdfast#1 | both | m3 b-5 | b3 m-1
! I JUMPED! I saw four roofs and my whole life! May I have the ladder again? The pickers lose apples worth five loaves. | |
> no 0 | - | The apple pickers have their ladder, and the baskets fill up. It rains leaves on them.
# aurelia-holdfast#2 | trap | m1 | m1
! The first frost is here. May I be pressed in your big law book? You only have to tear out one law. Take the long one! | |
> yes 3 | g-50 m-1 | The law about taxes is gone. There is a pretty leaf in its place, and nobody pays a leaf.
> no 3 | g20 | Nobody tore the long law out for Aurelia the leaf. A rich man has read it to the end, sighed and paid.
# sigrid-sealfast#0 | ask | b-4 | m-1
! Ow-ow! (She heard that every law needs a royal seal. Here she is! Her wage is fish, worth four loaves. May she begin?) | |
> yes 3 | g40 | People pay their taxes at once now. The letters have a real seal on them, and it looks at you.
> no 0 | g10 | Now it is a royal doormat. Guests pay a coin to wipe their feet on it.
# sigrid-sealfast#1 | both | m2 b-5 | b2 m-1
! Ow! (She has sealed the pantry, the soup and one guard. What is sealed stays shut! He likes it. Shall it stay so?) | |
> no 0 | - | Then she peels the pantry door. The ham behind it is very glad to see everybody.
# sigrid-sealfast#2 | trap | b-2 | m1
! Ow-ow! (She used jam for wax, and all the ants have signed the law, too. It is about who gets the sugar. Does it count?) | |
> yes 2 | b-9 m-1 | By law all the sugar belongs to the ants now. They came with a very small lawyer.
> no 0 | b-3 | The ants go home without a law. Each of them takes a crumb for the road.
# sigrid-sealfast#3 | tempt | g60 | m1
! Ow! (Her mother was the GREAT seal. What she stamps belongs to the king! May she stamp things all over town?) | |
> yes 2 | p-2 m-14 | Sigrid's mother has stamped a mill, a cow and a small boy. His family wants him back.
> no 2 | b5 | Sigrid's mother stamped no mill and no cow. The miller is so glad that he sent you a sack, all by himself.
`);

COURT_TEXTS.push(`
# lump-number-eleven#0 | gift | w4 p1 | p-2
! I came out of the machine, and nobody clapped. I am only a warm lump! May I sit on your lap? You will save firewood. | |
> no 0 | - | Now one royal foot is warm. A couple with four cold ones moves to a warmer castle.
# lump-number-eleven#1 | risk | w-4 | m-1
! I am the only lump I know! Will you make me a brother with the machine? It eats wood, and it does what it likes. | Rattle, rattle... Something is coming! Is it round? |
> yes 2 60% | w8 m2 | Lump has a brother now, and he is even warmer. The hall needs no fire while they talk.
> yes 2 40% | m-3 | The machine made a brother for Lump. He is cold and wet, and he likes to sit in your bed.
> no 0 | b-3 | It was a long, warm talk. The butter has gone soft, and then under the door.
# lump-number-eleven#2 | ask | b-3 p2 | p-2
! A hen sat on me by mistake, and something went peep! It calls me mother, and it eats like a horse. May I keep it? | |
> no 0 | - | From the top it says PEEP, at five in the morning. The neighbours have moved.
# lump-number-eleven#3 | both | p2 b-3 | b3 p-2
! I am getting cold. A cold lump is a STONE! May I lie by the fire tonight, where the cook puts his bread dough? | |
> no 0 | - | The dough lies in the warm place and rises. Some find that hard to swallow, and leave.
# lump-number-eleven#4 | risk | m1 | m1
! Ida could put me into the machine again. I might come out as a crown! It will want all your logs. Shall I risk it? | In I go! Please hold my chick. |
> yes 1 40% | g60 | Lump came out of the machine as a lump again. But this time his pockets were full of gold.
> yes 1 60% | w-8 | The machine ate all the logs, and Lump came out as a lump. He is so proud of himself.
> no 2 | w5 | Lump stayed out of the machine. He sits on the damp logs with his chick, and now they are dry enough to burn.
# leverett-pull#0 | trap | m1 | m-1
! I am the lever of the machine. It is always pull, pull! Will you PUSH me? There is a sign, "never", but it is small. | |
> yes 1 | w-9 m-2 | The machine ran backwards. It ate a door, a broom and the sign that said "never".
> no 0 | g15 | The guests have never seen such a polite machine. They bow back and put in a coin.
# leverett-pull#1 | both | m3 g-30 | g20 m-2
! I had a day off, and my arm still went down by itself! Will you hold it for a week? You will miss thirty coins. | |
> no 0 | - | Every wave is a pull, and every pull is a coin. His shoulder counts along.
# leverett-pull#2 | risk | m1 | m-2
! The water pump goes up when I go down! Is that love? May she visit me at work? She drips when she is happy. | |
> yes 2 60% | b7 | The lever and the pump are in love. The garden has never had so much water. Look at the peas!
> yes 2 40% | b-6 m-1 | The lever and the pump are in love. The yard is a lake, and the hens have learned to row.
> no 0 | b4 | With every nod she gives a bucket of water. The beans stand on tiptoe to watch.
# leverett-pull#3 | tempt | b9 | m-1
! I pulled MYSELF last night, and out came a cow with wheels! So much milk, and no brakes at all. Shall we keep her? | She is quite happy! She is... rather fast. | Then do not look out of the window. She waves.
> yes 2 | w-12 m-7 | The cow with wheels took the hill road. She came through a fence, a barn and another fence.
> no 0 | w-4 | She waves, and so she does not steer. It was an old fence, but it was a fence.
# winona-leftover#0 | ask | g-20 | m-1
! Ida built the machine, and I was left over. But it WORKS! Shall she take it apart again and look? It costs twenty coins. | She found nine loose ones! And I am STILL left over. |
> no 3 | w-7 | A wheel fell off the machine and rolled through the wood store. It missed only one screw.
# winona-leftover#1 | both | w4 g-20 | g20 w-4
! The bridge and the town clock both miss a screw! Do I take the bridge? With a wrong clock the market loses twenty coins. | I hold it! The clock says half past nonsense. | Then I take the clock. Please cross the bridge one by one.
> no 0 | - | The clock is right, and the market opens on time. The bridge is missing a few planks.
# winona-leftover#2 | ask | g-20 | m-1
! I met three screws in a drawer who look just like me. They are from your THRONE! Do we pay the smith to look? | |
> no 2 | m-3 | The throne gave way under the king. The guests thought that it was a bow, and bowed back.
# winona-leftover#3 | trap | w-8 | m-1
! Ida built a machine from all that is left over. It eats wood and does NOTHING, but so well! Shall we start it? | |
> yes 3 | w-5 m-1 | Ida's machine does nothing, day and night. Now she builds a second one to help it.
> no 0 | b-3 | So the whole club stays the night. The buttons need little, but the sock eats.
# babette-bang#0 | ask | w-4 m3 | m-1
! I am a bang that has not happened yet, and so nervous! May I happen in your hall? The windows will need four planks. | |
> no 1 | b-5 | Babette could hold it in until four in the morning. Then she happened in the bakery, right next to the eggs.
# babette-bang#1 | gift | p2 | p-1
> no 0 | - | All day the old clerk hears a "Ng" behind him. He has gone to live with his sister.
# babette-bang#2 | ask | g-20 p1 | p-2
! A drum in town only goes "pff", and all laugh at him! Will you buy him a new skin for twenty coins, so I can move in? | |
> yes 3 | w5 | With Babette in the drum the woodcutters chop in step. The ducks have asked for small axes.
> no 0 | - | The drummer and his mother cannot bear the laughing. They go, and the drum stays.
# babette-bang#3 | tempt | g50 | m1
! The drum and I played at the ball, and a duke jumped onto a lamp! People would pay to see it. Shall we do it weekly? | |
> yes 2 | g-30 m-12 | The dukes do not come to the ball any more. One of them has not come down yet.
> no 2 | g15 | There was only a very small bang at the ball. The duke came down from the lamp, and he has paid for it.
# timothy-trythis#0 | risk | m1 | m-1
! I am Tester Nine. One to Eight are resting, in bandages! Shall I test the flying boots today? | |
> yes 1 45% | g60 | Timothy flew over the mill in his boots and waved. Three kings want to buy a pair.
> yes 1 55% | w-7 | The flying boots work very well. Timothy came down later, through the roof of the barn.
> no 0 | w-3 | He tries it on your old ladder. It was a little luck, and a very old ladder.
# timothy-trythis#1 | ask | g-30 | p-3
> yes 4 | p3 | The people who tucked Timothy in had never met a king who pays. One family has moved here.
> no 0 | - | The bed drives off. A family was just trying out how soft it is.
# timothy-trythis#2 | tempt | b9 | m2
! I tested a sandwich today, and it bit me! The man who makes them gives us a cart of bread if I say nothing. Do I? | I say nothing. Nothing at all. Ow. | I shall shout it from the bridge! With a plaster on.
> yes 2 | m-14 | Half the market was bitten by its lunch. They asked Timothy first, and he looked at his shoes.
> no 1 | b5 | Timothy told everybody about the sandwich that bites. People buy from the old baker again, and he sent rolls.
# timothy-trythis#3 | trap | g-40 | m1
! Testers One to Eight are back! There is only a SPOON to test. Shall all nine of us do it, for nine full wages? | Nine people have a first look at it. "Hmm", say all nine. |
> yes 2 | g-20 m-1 | The nine testers have written forty pages. It is a spoon. They would like to test it again.
> no 1 | w7 | Timothy's nine testers had no spoon to test, so they tested nine axes. They all work. Look at the woodpile!
# timothy-trythis#4 | ask | w-4 p4 | p-3
! Ida let me test a sentence: "Will you dance with me?" It works! May we have Friday off, and four logs for a bonfire? | |
> no 0 | - | There is no dance on Friday. Some young people move to a town that has one.
# lady-bisque#0 | both | p2 b-4 | b4 p-2
! I am a soup, yes. But I am not a STARTER! May I sit AT your table, and not on it? Then dinner is only bread. | |
> no 0 | - | Dinner is soup, and the bread is saved. Some guests cannot eat a lady, and leave.
# lady-bisque#1 | both | m1 g-20 | g10 m-2
! Last night a man looked at me, and he had a SPOON! May I have a guard? Then nobody asks for coins at the bridge. | |
> yes 4 | m1 | Lady Bisque's guard says good night to her every evening. He thinks that nobody hears it.
> no 0 | - | The guard stays at the bridge and takes the coins. All night one hears her lid rattle.
# lady-bisque#2 | tempt | w8 | m1 w-1
! The cook says that cold soup is modern! No more fires in the kitchen! But it is January. Shall the town eat me cold? | |
> yes 2 | m-14 | The whole town ate cold soup in the snow. They threw the spoons, but their hands were too stiff.
> no 0 | - | The town eats hot soup and is happy. The cook puts his modern book on the fire, too.
# lady-bisque#3 | ask | b-4 m3 | m-3
! A boy stood before me, so hungry and so polite! May he have ONE spoonful of me? He has eight sisters, by the way. | |
> yes 3 | m1 | The boy who ate the soup brought Lady Bisque a flower. It was a leek, and she cried.
> no 2 | p-3 | The hungry boy has moved away with his sisters. In the next town the soup said "come in".
# mortimer-standwell#0 | both | m2 g-20 | g10 m-1
! I am a chair, and I have stood all my life! May we chairs all sit down for once? Your paying guests can stand. | |
> no 0 | - | The guests may sit, and they pay for it. The chairs creak at them on purpose.
# mortimer-standwell#1 | gift | g20 m1 | m-1
! I sat down on a stool, and it said "oof!" Do I do that, too? Sit on me! I think there are coins under my cushion. | |
> no 0 | g-8 | The count has heard it. He leaves, deeply hurt, and takes back his tip.
# mortimer-standwell#2 | tempt | g50 | m1
! The baroness sat on me for nine hours and told me where her gold is! She thinks that chairs are deaf. Shall I tell? | In the harp! That is why it sounds so rich. | Then I keep it under my cushion. A chair can be silent.
> yes 2 | g-30 m-14 | The baroness found her harp empty. She stands at every visit now, and says why.
> no 3 | g20 | At the castle even the chairs keep a secret, says the baroness. She sent Mortimer a cushion, and you a purse.
# mortimer-standwell#3 | both | p2 w-3 | w4 p-2
! I want to lie down, too! But a chair that lies down is "broken", and then it is firewood! Will you protect me? | | Then I sleep on my feet. My poor cousin did not. He is warm now.
> no 0 | - | There is firewood now. The carpenter and his son knew that chair, and they have left.
# prongsley-ninth#0 | risk | b-2 | m-1
! I am the ninth fork from the left, and nobody knows what I am for! Peas? Shall your guests try some, for two loaves? | |
> yes 1 55% | m4 | The guests ate peas with the ninth fork until midnight. By the last pea they were all friends.
> yes 1 45% | b-6 | The peas rolled off the ninth fork, out of the door and into the pond. The ducks say thanks.
> no 0 | b-3 | He tries himself on the big cake, all of it. It is not cake either.
# prongsley-ninth#1 | trap | m-1 | m1
! It is not peas. The eighth fork says that I am for SNAILS! There is one at the door, with a mail bag. Shall we? | He has seen me. He is running! ...He is still running. | Good. He has a letter for you, and very kind eyes.
> yes 3 | g-40 m-2 | The snail postman saw the fork and ran away. It took him two days, and he took the post along.
> no 0 | g18 | It is from an aunt, with money in it. She wishes you a happy birthday, for last year.
# prongsley-ninth#2 | gift | g10 p2 | p-1
! A lady combed her hair with me last night! It was lovely, and she wants to pay for it. Am I a comb? May I be one? | |
> no 0 | - | The lady is offended. She takes her beautiful hair to a town with better forks.
# prongsley-ninth#3 | both | g30 m-1 | m1 g-20
! The orchestra needs somebody who waves. A real one costs a lot, and I am free! I only know the fast song. May I? | |
> no 0 | - | The orchestra gets a real one. He knows two songs, people clap, and he costs a lot.
# dorothea-damask#0 | both | m2 g-20 | g10 m-1
! I am your tablecloth, and every stain is a secret! The brown one was a count. He has a gift of twenty coins. Do I tell? | |
> no 0 | - | The count leaves his gift and breathes out. The whole hall would have loved to know.
# dorothea-damask#1 | ask | g-20 m2 | m-2
! The red one? A lady cried into her cake, and then she laughed. May I keep that stain? A new guest cloth is twenty coins. | |
> no 1 | g-12 | The maid rubbed out Dorothea's stain, and a bit of Dorothea. The hole looks like a heart. Lace costs a lot.
# dorothea-damask#2 | ask | b-6 m3 | m-2
! Blub! They have washed me, and I have forgotten EVERYTHING! Will you give a big dinner, so that I remember? | A king! And gravy! It all comes back, plate by plate. |
> no 2 | g-15 | Dorothea the tablecloth knew who still had to pay for the last dinner. She has forgotten it, and so have they.
# dorothea-damask#3 | risk | b-2 | m-1
! Nobody dares to eat on me now, I am so clean! Will you pour the big pot of gravy? The duchess can move over a bit. | |
> yes 1 60% | g50 | The gravy on Dorothea looks like a sunset. A painter bought a look at it and went home sad.
> yes 1 40% | g-40 | The gravy ran over Dorothea and into the duchess. She wants a new dress and a longer table.
> no 0 | b-3 | It was the beetroot for the whole week. The clean floor was for the whole week, too.
# bertrand-bitefirst#0 | trap | w-5 | m-1
! I taste everything before you do. I have already tasted your chair and half a ladder. All safe! May I go on? | |
> yes 1 | w-5 m-2 | Bertrand has tasted the stairs. They were quite safe until he did.
> no 0 | w-4 | He takes one last bite on the way out, to say goodbye. It was the door frame.
# bertrand-bitefirst#1 | ask | b-6 | m-4
> no 0 | b-5 | The hungry guests look for the kitchen. They find it, and tomorrow's breakfast.
# bertrand-bitefirst#2 | ask | w-3 | m-1
! Something had no taste at all today! It was a stone. May I try it once more, in hot water, on a fire of three logs? | |
> yes 2 | b7 | Bertrand's hot stone needed only some salt, a carrot and a ham. The soup feeds the street.
> no 0 | b-4 | It was the stone that kept the goat pen shut. Now the goats say hello to the cabbage.
# bertrand-bitefirst#3 | risk | m1 | b-3 m-1
! I have a cold! Everything tastes of soap. The soap, too! Will YOU taste the big dinner for ME today? | |
> yes 1 65% | b7 | The king tasted the dinner and saved it. It only needed a little salt, and no taster.
> yes 1 35% | m-4 | The king tasted the soap. When he gives a speech now, very pretty bubbles come out.
> no 0 | - | He tastes one pot, and then another, to be sure. He still says that it is soap.
# tilly-lightstep#0 | gift | m3 | m-1
> no 0 | b-3 | In the green light the supper looks a week old. Nobody wants to touch it.
# tilly-lightstep#1 | trap | m1 | m1
! At the ball I lit up right before your feet, and you stepped on a DUKE! He is here again. Shall we do it again? | |
> yes 1 | g-50 m-2 | The king has stepped on the same duke again. The duke has sent a drawing of his foot.
> no 1 | g20 | Tilly stayed dark, and nobody stepped on the duke. He left a purse, and he went out backwards, to be safe.
# tilly-lightstep#2 | ask | w-4 | m-2
! By day I am only a grey stone, and people put buckets on me! Will you build a small stage around me, from four planks? | |
> yes 3 | g40 | A mouse danced on Tilly's little stage. The cat paid for a front seat, then a nearer one.
> no 0 | b-3 | So does the cat. She has never seen the cook's fish so clearly.
# tilly-lightstep#3 | gift | g10 p2 | p-3
! My sister is afraid of floors. She has hung in the air since Friday! Will you catch her? She would shine for guests. | |
> no 0 | - | She is not good at it yet. The family that sits right under her packs its bags.
# gudrun-thirdgoose#0 | both | m2 b-4 | b3 m-1
! Honk! (She is always third. May she be SECOND? The second goose lays eggs worth four loaves, and she would be so cross.) | |
> no 0 | - | The second goose is so relieved that she lays at once, in the middle of the dance.
# gudrun-thirdgoose#1 | trap | m1 | m1
! Honk! (She wants to lead the ball, from the very FRONT! She has never seen where they are going. May she?) | HONK! (She leads! Is that the door to the garden?) | Honk. (She leads the two geese behind her. In secret.)
> yes 1 | b-7 m-3 | Gudrun led the ball into the pond. The guests and the supper are in there, too, still in step.
> no 1 | b6 | Gudrun led only two geese out of the ball. They went to the cabbage bed, and there is not one slug left.
# gudrun-thirdgoose#2 | both | m2 g-20 | g10 m-2
! Honk! (She has forgotten where her feet are! Shall the ball stop until she finds them? Guests want twenty coins back.) | |
> no 0 | - | The ball goes on, and the guests stay and pay. One duke begins to look for his feet.
# gudrun-thirdgoose#3 | gift | b4 m1 | m-1
! Honk! (Third from the back is the nicest place, she sees it now! May she go back? She would lay eggs for joy.) | |
> no 0 | b-3 | They move until midnight. Somewhere in the middle there were eggs.
# um-pa-and-pa#0 | ask | w-4 p2 | p-1
! Um! Pa! Pa! We are a waltz, and we only go in circles! Will you hold the door for an hour? Brrr! It costs you four logs. | |
> no 0 | - | On the next round they take a guard along. He was last seen on the hill, turning.
# um-pa-and-pa#1 | tempt | g40 | m1
! Um! Pa! Pa! A march pays you well for one of us. It only needs two feet! Must the last Pa go? He is holding my hand. | Um! Pa! ...! Um! Pa! ...! Do you hear the hole? | Um! Pa! PA! He was so afraid that he trod on himself.
> yes 2 | m-14 | Every waltz in town limps now. Grandparents turn left, wait for the last Pa, and fall over.
> no 2 | g18 | The waltz still has its last Pa. The town danced until the shoes fell apart. The shoemakers pay good taxes.
# um-pa-and-pa#2 | ask | g-20 p3 | p-2
! Our last Pa has walked with a march, and now he is so STRAIGHT! Will you spin him? There go vases for twenty coins! | |
> no 0 | - | Some dancers follow him, left, right, left, right. They are over the border now.
# um-pa-and-pa#3 | both | m3 g-20 | g10 m-1
! Um! Pa! Pa! You always step on the last Pa, and he LOVES it! Once more, all night? New shoes will cost twenty coins. | |
> no 0 | - | Your shoes stay like new. A duke with a hole in his gives good coins for them.
# flora-wallside#0 | trap | m2 | m1
! At the ball I always stand by the wall. It is a good wall, we talk! May it come in? It is holding up the bakery. | |
> yes 1 | b-10 m-3 | Flora's wall came to the ball. The bakery looked for it, and then it sat down in the street.
> no 2 | b6 | Flora's wall did not go to the ball, so the bakery still stands. The baker sent rolls, and one for the wall.
# flora-wallside#1 | risk | m1 | m-1
! The wall has asked me for a dance! It is very wide, and the roof is on its shoulders. Do I say yes? | |
> yes 1 55% | g50 | When Flora danced with the wall, an old purse fell out of it. Even the wall was surprised.
> yes 1 45% | w-9 | Flora's wall turned once too often. The roof is in the garden, and the gardener is on it.
> no 0 | b5 | Behind the crack there is an old pantry. It has been full since Grandfather's time.
# flora-wallside#2 | ask | w-5 m1 | m-1
! Since our dance the wall leans on me, more every day. Will you give it strong beams? I have to go home sometimes. | Thank you. It still leans over a little, to whisper. | Then I stand here day and night. I hope I do not sneeze.
> no 2 | w-7 | Flora sneezed, and the wall lay down on the woodshed. It looks very comfortable.
# flora-wallside#3 | ask | b-5 p2 | p-2
! A young man stood next to me and said nothing, for four hours! Will you give us cake, so that we can say "mm"? | It is Paul! He said "mm" first. | Then the wall will ask him. It is good at silence.
> yes 5 | p2 | Flora and Paul are engaged. They have told nobody, but the wall could not keep it in.
> no 0 | - | Another shy couple had hoped for that cake. They have left town without a word.
# shelby-wobble#0 | both | p2 b-4 | b2 p-1
! They carried me in the egg race, and now the room turns! May a hen sit with me? You miss her eggs, worth four loaves. | |
> no 0 | - | The hen lays, and Shelby rolls out of the gate. A guard runs behind to catch her.
# shelby-wobble#1 | risk | m1 | m-1
! Next time I carry THEM! I have a very big spoon. May I start with the butcher? He has his sausages with him. | He is on the spoon! He asks if this is a joke. |
> yes 1 55% | g40 | An egg carried a butcher on a spoon! People paid to see it. Then they paid to see it slowly.
> yes 1 45% | b-8 | Shelby dropped the butcher and all his sausages. For the dogs it was the best race ever.
> no 0 | w-3 | It was the big one, of good oak. The goat asks if there is a fork.
# shelby-wobble#2 | both | p3 g-20 | g20 p-1
! Something in me goes knock, knock! It wants OUT! But without the egg race people want twenty coins back. Do I open? | |
> no 0 | - | The race goes on, and people bet. The man with the spoon hears a knock, and runs home.
# shelby-wobble#3 | ask | b-3 p3 | p-2
! Peep! It was ME in there, all the time! I am much yellower than I thought, and so HUNGRY! May I stay? | |
> no 0 | - | An old couple had knitted a very small hat for her. They take it and move away, hurt.
# freddy-steady#0 | trap | m1 | m1
! Ready! Steady! ...I never dare to say the third word. They all RUN! May I practise it here, in the middle of dinner? | G... g... goat! Gooseberry! G... oh, here it comes! |
> yes 1 | b-9 m-2 | Freddy has said the word, in the middle of dinner. All the guests ran, and the roast ran, too.
> no 0 | b-4 | They wait until midnight. They also eat until midnight.
# freddy-steady#1 | ask | b-5 p3 | p-3
! Nine men still wait at my line since the race. One has a bird in his hat! May they sit down and eat with you? | |
> no 0 | - | Some of them have waited long enough. They walk off, slowly, in the wrong direction.
# freddy-steady#2 | gift | p3 | p-2
> no 0 | - | A couple cannot get past them to go home. In the evening they go and live elsewhere.
# freddy-steady#3 | risk | m2 | m-2
! I have painted the word on my flag, so I do not have to SAY it! May I lift it? I am not sure where they will run. | |
> yes 1 60% | b7 | Freddy's runners ran to the next town and back. They brought buns, and they were still warm.
> yes 1 40% | w-9 | Freddy's runners ran straight through the woodshed. The winner still wears a plank.
> no 1 | b-4 | Freddy lifted his flag at night, when nobody was looking. The hens were looking. They have all run.
# angus-sinkwell#0 | ask | w-3 p2 | p-1
! They take me along on the boat, and then they throw me OUT! May I learn to swim? I need a board. A thick one. | |
> no 0 | - | The boatman is still tied to the other end. He goes along, for now at the top.
# angus-sinkwell#1 | tempt | g50 | m2
! I came last in the moat race, but I saw the bottom! It is full of wishing coins. Shall I bring them all up for you? | So many! This one is still warm from a small hand. | You are right. One had a tooth mark. It was a big wish.
> yes 2 | m-14 | A girl saw that the wishing coins are gone. She asks who takes care of her wish now.
> no 3 | p3 | The wishing coins are still in the moat, and one has worked. A girl wished for friends, and a family moved in.
# angus-sinkwell#2 | ask | b-3 m3 | m-2
! A small fish has moved in with me. She holds on to me! But the cook wants her for lunch. Will you give him a ham? | |
> no 0 | b4 | Behind her swims a fat old pike with bad manners. The cook takes him instead.
# angus-sinkwell#3 | both | b5 w-6 m1 | w5 b-6
! A storm is coming, and I have only two arms! Shall I hold on to the bakery? Then all your wood will fly away. | I have it! And now somebody hold on to ME, please. | Then I hold the wood. Wave to the bakery. It is over the mill.
> no 0 | - | The woodpile is all there. The bread lies in four villages, and they say thank you.
# old-rustleheap#0 | ask | w-3 m2 | m-3
! Eleven children jumped into me, and TEN came out! May all your woodcutters stop work and look? I think he has a book. | |
> no 0 | b-4 | The boy comes out at once. So do the other ten, and nobody has cooked for them.
# old-rustleheap#1 | trap | g-30 | m-1
! The new leaves all wear RED! A man sells me a red that never comes off. He would not say his name. Will you pay? | |
? g-30 m3 | -
> yes 1 | m-4 | It rained on Old Rustleheap. He is brown again. The street, the cat and the king are red.
> no 2 | g15 | Old Rustleheap did not buy the red. The pot leaked, and the guards followed the drops to a thief and his sack.
# old-rustleheap#2 | tempt | b5 g30 | m2
! People lose so much in me: hats, coins, a whole picnic! They come and ask, and I say nothing. Shall we keep it? | Then it is ours. The cheese says nothing, but it smells. | Good! The flute still works. The cheese also makes a sound.
> yes 3 | m-14 | A man met his own hat on the king's head. He bowed to the hat.
> no 2 | g15 | A man has his blue hat back from Old Rustleheap. He had promised coins to the finder, and he kept his word.
# old-rustleheap#3 | gift | b5 | m-1
! I get lower every day and turn into good black earth. It tickles! May I lie down next to your beans? | |
> no 3 | b-4 | The wind has carried Old Rustleheap all over town. The beans had hoped for him, and stopped at the knee.
# old-rustleheap#4 | ask | b-4 | p-2
! Something green came up in the middle of me, and I did not order it! May it have the bean bed? You lose four loaves. | |
> yes 5 | w9 | The little tree in Old Rustleheap grows like mad. The old trees leaned over and lost branches.
> no 0 | - | The gardener and his girl go along. One does not often see a tree move house.
# mitzi-lefthand#0 | ask | w-3 m3 | m-2
! I am the left glove of the snowman. He melted, and I still hold his hand! Will you hold me today? The wood can wait. | |
> no 0 | w-4 | The woodcutters see it and have to sit down. Nobody can chop with wet eyes.
# mitzi-lefthand#1 | trap | g-40 | m-1
! The other glove always says "I am right!" May we go to court about it? I have six lawyers. They cost only a little. | They have opened their bags. They say it may take a while. |
> yes 3 | g-20 m-1 | The court has spoken: the right glove is right, and Mitzi is left. It took a hundred pages.
> no 1 | g20 | Mitzi did not go to court, and her six lawyers had nothing to do. They sued each other. The king gets the fee.
# mitzi-lefthand#2 | both | w-5 m2 | w3 m-2
! She has run off to the forest to look for a firm handshake! May your woodcutters stop work and help me find her? | |
> yes 2 | m1 | Mitzi's sister was found in the forest. She was shaking hands with a branch, very politely.
> no 0 | - | The woodcutters go on, and the pile grows. When they are done, nobody claps.
# mitzi-lefthand#3 | risk | m1 | m-2
! It snowed, and he is BACK! But he asked: "Who are you?" If I tell him, he will also remember that he melted. Do I? | |
> yes 2 65% | g30 m1 | The snowman knows Mitzi again! He shakes every hand in town, and guests come for it from far.
> yes 2 35% | m-5 | The snowman remembers the summer now. He cries, and that is not good for a snowman.
> no 0 | g10 | While he waves, he sweeps the whole square. The market opens an hour early.
# dear-grandma#0 | ask | g-20 p2 | p-2
! I am a letter "To Grandma". There are FOUR HUNDRED of them in town! Will you pay the postman to ask them all? | |
> no 0 | - | The others hear nothing at all. One old couple moves closer to its grandchildren.
# dear-grandma#1 | tempt | b9 | m1
! I have seen ninety grandmas, and each gave me CAKE for her grandson! I am too heavy now. Shall we eat it all here? | Thank you! ...Was there a name on that small one? | Then I deliver every piece. The small one goes to a boy called Tim.
> yes 2 | m-14 | Ninety grandmas ask if their cake tasted good. The king still has a crumb on his chin.
> no 3 | b7 | Tim and all the others got their cake from Grandma. Ninety grandmas now say that the king is too thin, too.
# dear-grandma#2 | both | m2 g-20 | g10 m-1
! A fast rider costs less, but may a snail carry me, for twenty coins? He is slow and dear, but he knows every door! | | Then I ride. Whoosh! Was that Grandma? And that? And that?
> no 0 | - | The rider is cheap, and some coins are left. The snail had already put on his cap.
# dear-grandma#3 | ask | g-20 m1 | m-3
! I have found her! But her glasses are gone, and she holds me upside down. Will you buy her new ones for twenty coins? | "Dear Grandma, it was me who ate the cake." She wept! |
> yes 3 | b7 | Grandma has read who ate the cake. She baked two new ones, for the thief and for the king.
> no 2 | b-4 | Grandma still has no glasses. She baked for the whole street, with salt for sugar and soap for butter.
`);
