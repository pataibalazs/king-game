// The visits of the guests, second half: what every yes and every no costs. How a row is written stands in ../weights.js
COURT_TEXTS.push(`
# ophelia-wisp#0 | ask | g-20 | p-2
! Please, nobody sneeze! May I stand in your hall until the wind goes home? The market door must stay shut! | | Then I go out again. With both hands on my hair.
> yes 3 | p2 m1 | Ophelia told the wind who was kind to her. It blew some lost travellers to our gate.
# ophelia-wisp#1 | risk | m1 | m-2
! A little girl wants to blow on me and wish for a pig! I can do pigs, but I cannot choose WHICH pig. May she? | Whoosh! ...Oh, my ears are cold. She wished very hard. |
> yes 3 55% | b7 | The girl's wish came true. Her pig digs up mushrooms, and it hardly eats any of them.
> yes 3 45% | b-6 | The girl's wish came true. Her pig has found the bread store and closed the door behind it.
# ophelia-wisp#2 | both | b-5 m2 | b3 m-2
! Somebody sneezed, Your Majesty! Now four hundred of me stand where your beans should grow. May we stay? | |
> yes 4 | b3 | Bees came to Ophelia's four hundred sisters from everywhere. There is honey on every bun.
# vera-simmerdown#0 | trap | b-3 | m-1
! I am a very calm volcano, Your Majesty. I count to ten. May I do it in your cellar, next to the butter? | |
> yes 1 | b-6 m-2 | Vera got to nine. The butter is soup now, and the cheese has left through a new hole.
# vera-simmerdown#1 | ask | w-5 p1 | p-2
! I got to nine! Then a fly came. The hen house has no roof now. May I have wood to repair it, and a fly swatter? | One... two... swat! ...Three. I feel so calm. |
> yes 3 | b5 | The hens love the warm roof that Vera built. They lay their eggs ready boiled.
# vera-simmerdown#2 | tempt | b10 | m1
! I can bake bread in one second! I only think of my aunt. The old baker would have nothing left to do. Shall I? | |
> yes 2 | p-3 m-9 | The old baker has packed his apron and left, with his family. His cat went, too.
# vera-simmerdown#3 | gift | w6 m1 | m-1
! I reached TEN! May I take out my cork, just once? I point it at the empty hill. It makes warm stones for cold beds! | |
# rupert-blendwell#0 | ask | g-20 p1 | p-2
! In May I sat on a picnic cloth, and I still look like one! Will you buy me a red carpet to practise on? | |
> yes 4 | g30 | Rupert the carpet caught a thief by the ankle. The thief says that carpets are not fair.
# rupert-blendwell#1 | trap | b-6 | m-1
! I still look like a picnic, and ants have found me! Shall we feed them your bread, so that they go away? | Here, ants! How fast they eat. Are those... MORE ants? | Then I will lie down flat. Would anybody like an egg?
> yes 2 | b-5 m-1 | The ants told their cousins about Rupert's free bread. The cousins have brought a cart.
# rupert-blendwell#2 | ask | w-4 p3 | p-3
! My mother is here somewhere, but she hides so well! May I turn over every chair in the hall? Some may break. | |
# rupert-blendwell#3 | gift | b6 p1 | p-1
! A family sat down on me with six pies, Your Majesty. They left one for you! May I stay a picnic? | |
# nigel-nextplease#0 | trap | g-30 | m-1
! I am next in line for wings! You only have to pay for this form. And for the stamp. And for the stamp of the stamp. | |
> yes 2 | g-20 m-2 | Nigel's form came back with a bill. The bill has a form, too.
# nigel-nextplease#1 | ask | w-4 p2 | p-2
! They stamped my form, but now it says FINS! May I have a new one? They need half a tree of paper for it. | |
# nigel-nextplease#2 | tempt | g40 | m1
! My wings are here! But I just bought twelve new shoes. Shall I sell you the wings? I only dreamed of them all my life. | Sold! Who needs the sky? ...Not me. No. | You are right. I keep them in the box, and look at them on Sundays.
> yes 3 | m-14 | Nigel stands at the window in his twelve shoes and watches the butterflies. He does not wave.
# nigel-nextplease#3 | both | g40 m-3 | m2 g-20
! Everybody wants wings now! May I open an office here? They pay, and then they wait. And wait. And wait. | |
> yes 3 | m1 | A cow has filled in Nigel's form for wings. She wrote "moo" on every line. It was accepted.
# sylvester-rentfree#0 | tempt | g40 | m1
! Eleven families of birds live in me, and nobody pays rent! Shall I ask for it, and we share? They are poor singers. | They have paid! With their winter nuts. |
> yes 3 | m-12 | Two bird families could not pay the oak. They sing in the next kingdom now, and very well.
# sylvester-rentfree#1 | both | m2 | w4 m-1
! The woodpecker wants a window, right in my nose! May I send him away? He does eat the beetles in your woodpile. | He packs his hammer. My nose says thank you. |
> yes 3 | w-5 | The beetles have opened a restaurant in the woodpile. The woodpecker sends his regards.
# sylvester-rentfree#2 | ask | g-20 m3 | m-2
! My owl comes home when my robin gets up, and nobody in town can sleep! May I buy the owl a pillow to hoot into? | It says hoo in there. Very softly. It sounds like a cake. |
# sylvester-rentfree#3 | ask | b-5 m1 | m-3
! It is autumn, and my roof is falling off! May my birds move in with you? They are clean. But they do eat. | |
> yes 5 | g30 | Sylvester's birds have cleaned the hall. They found a ring in it, and three old sandwiches.
# ursula-halfawake#0 | both | w-6 m2 | w5 m-1
! Grroah? (Somebody chops wood next to her bed. May the forest be quiet until spring?) | |
> no 2 | b-3 | Ursula the bear cannot sleep. She ate the lunch of all the woodcutters, and the baskets.
# ursula-halfawake#1 | gift | b8 | m-1
# ursula-halfawake#2 | both | m3 g-30 | g10 m-2
! Mrrf? (Her doll wants a story. Everybody who hears it falls asleep, the whole market, too. Will you read it?) | |
# ursula-halfawake#3 | risk | m1 | m-2
! GROAH! (It is spring! She wants to dance with everybody. It is midnight, and she is as heavy as a barn. May she?) | (The whole town dances. The plates dance, too.) |
> yes 1 60% | p2 m1 | A family heard the bear dance from far away. They want to live where the nights are like that.
> yes 1 40% | w-8 | Ursula the bear danced a polka on the bridge. We need a bridge.
# peregrine-gulp#0 | ask | w-5 p1 | p-2
! Mrrrk! (He flies guests across the bay in his beak. It is a bit damp. Will you build him a landing place?) | |
> yes 4 | g30 | Peregrine's guests arrive wet to the knees. They all buy dry socks at our market.
# peregrine-gulp#1 | ask | b-5 g20 p1 | p-2
# peregrine-gulp#2 | trap | g20 | m-1
! Mrrrk! (A whole brass band pays to fly, with the big drum! His beak does not close any more. May he try it?) | |
> yes 1 | g-50 m-3 | Peregrine sneezed over the bay. The band swam home, but the trumpets did not.
# peregrine-gulp#3 | tempt | g40 | m-1
! Mrrk. (One guest has put up a shelf in his beak, and pays well to live there. Then there are no seats left. May he?) | |
> yes 3 | m-14 | Nobody can cross the bay now. The man in Peregrine's beak has hung up a sign: PRIVATE.
# olga-headfirst#0 | ask | w-4 m2 | m-2
! Mmmf! (She is very shy, and she hides in holes. May she make one in your wooden floor?) | |
> yes 2 | m1 | The tax man fell into Olga's hole in the floor. They are both very shy down there.
# olga-headfirst#1 | risk | b-3 | m-1
! Mmmf! (There was a gold coin in her sand! Now she wants to dig up the carrot bed to find more. May she?) | (She is in, up to the knees. Carrots fly out.) |
> yes 2 50% | g60 | Olga came up from the carrot bed with a whole pot of gold on her head.
> yes 2 50% | b-4 | Olga dug up every carrot and not one coin. She says she is sorry, but one cannot hear it.
# olga-headfirst#2 | trap | m2 | m1
! Mmmf! (She plays hide and seek with ALL the guards. Nobody stands at the toll gate. May they play until Sunday?) | (She counts. She has only got to six. It is a big number.) | (Then she stops at six. One guard climbs out of the cake.)
> yes 2 | g-50 m-2 | The guards hid so well that the toll gate stood open for days. Even the goats went through.
# olga-headfirst#3 | gift | m3 | m-2
# twinkle-and-sons#0 | ask | b-5 p1 | m-2
! Blink! (They make signs for lost people. This one means FREE SOUP. May they shine at your gate?) | |
> yes 3 | w6 | A man who came for the free soup is a woodcutter. He pays for every plate with a log.
# twinkle-and-sons#1 | ask | b-8 p4 | p-3
# twinkle-and-sons#2 | risk | p2 | p-2
! Blink. (The smallest son is always last. Just once, he would like to lead. He mixes up left and right. May he?) | |
> yes 2 55% | p3 | The smallest firefly took a wrong turn and found a lost family. They live here now.
> yes 2 45% | w-8 | The smallest firefly took a wrong turn. The wood cart followed him into the pond.
# twinkle-and-sons#3 | both | m3 | m1 g-20
! BLINK! (They wrote your name in the sky, with one mistake. The tax letters will copy it! Do you want to keep it?) | | (They buy a new K and try again. Now it says SOUP.)
> yes 3 | g-30 | All the tax letters from King Kign came back. Nobody here knows a man of that name.
# the-plop-family#0 | both | w-5 p3 | b4 p-2
! We fell out of a cloud, and we hate to get wet! May we dry by your big fire? Or must we go and sit on your beans? | | Out again, children. Onto the beans, one after the other!
# the-plop-family#1 | ask | b-5 | m-2
! We want to go home to our cloud. May we all sit down on your hot stove? The dinner will be a bit... thin. | |
> yes 4 | b8 | The Plop family rained on your beans to say thank you. The beans look into the first floor.
# the-plop-family#2 | both | b3 m-3 | m1 b-3
! Our cloud is full! May we rain on your fields? A bit every day, for ever? You can say goodbye to the sun. | | Then we wait. The fields look up at us with dry mouths.
# the-plop-family#3 | both | w6 m-2 | m1 w-4
! Our eldest came home as a snowflake, with SIX corners! May she stay like that? Then nobody here may light a fire. | Nobody breathe on her! And please put on a second coat. |
# yannick-softstep#0 | ask | b-6 m3 | m-3
! Everybody knows my footprints, but nobody knows ME. May I come to a party? I eat as much as a small village. | I will be so careful! I will put on my small feet. |
# yannick-softstep#1 | ask | w-7 p1 | p-3
> yes 5 | p3 | The house that Yannick built is as tall as he is. A new family lives on every floor.
# yannick-softstep#2 | both | m3 b-6 | b2 m-1
! The children walk to school in my footprints! Shall I stamp a whole road of them? It goes through the cabbages. | |
> yes 4 | w3 | The wood carts love Yannick's stamped road. Only the frogs complain about the noise.
# yannick-softstep#3 | gift | w5 p2 | p-2
! A shoemaker asked for my NAME, and not only for my size! He has brought you a cart of wood. May he stay for tea? | |
# zacharias-zapp#0 | risk | p1 | p-1
! Lightning always hits me and never the house! Well, once it did. May I stand next to yours? | |
> yes 3 65% | b6 | Lightning hit Zacharias next to the bread store. All the bread is toast, and it is delicious.
> yes 3 35% | w-9 | Lightning missed Zacharias for once and hit the woodshed. He feels very hurt.
# zacharias-zapp#1 | trap | w3 | m1
! I caught some lightning in this jar! It warms the whole hall. It only shakes a little, and it grows. Shall I hang it up? | | Then I read in bed with it. My wife wears a pot.
? w9 m2 | -
> yes 2 | w-10 m-3 | The lightning in the jar wanted to go home. It went straight up, through three floors.
# zacharias-zapp#2 | both | b6 w-5 m1 | b-4 m1
! No storm for three weeks! Shall we bang pots until one comes? The fields are thirsty, but the roofs are thin. | |
# zacharias-zapp#3 | trap | m1 | m-1
! My hat has melted again! They always do. May I borrow your crown? Only until the next storm. | It fits! Do you hear that rumble, too? |
> yes 2 | g-50 m-1 | Lightning hit Zacharias while he wore the king's crown. It is a very flat crown now.
# violet-freshair#0 | trap | g-30 | m1
! First a peg for your nose. And now: my perfume, only thirty coins! Everybody will follow you. Please keep the peg on. | |
? g-30 m5 | -
> yes 1 | m-4 | The king has put on Violet's perfume. The cows follow him now, and nobody else does.
# violet-freshair#1 | ask | g-20 m3 | m-3
! Nobody ever stays until the end of my sentence! Will you? The people behind me have just left, with all their tax mon... | ...ey. Thank you! That was my first whole one! |
# violet-freshair#2 | tempt | g40 | m-1
! Six thieves ran away when I said hello! May I live at your treasure door? The guards cry a little, but they stay. So far. | |
> yes 2 | p-3 m-9 | The treasure guards have left, with pegs on their noses. They guard roses now, far away.
# violet-freshair#3 | ask | g-30 | p-2
! I made a perfume that smells of NOTHING! It took ten years, and all my money. Will you pay for the first bottles? | |
> yes 4 | g50 | Violet's perfume of nothing is sold out. The fish sellers bought it all, and we all cheered.
# pippin-wingpack#0 | ask | g-20 m3 | m-2
! Chirp! (She flew three thousand miles with two bags. May she nest above your door? Guests will need new hats.) | |
# pippin-wingpack#1 | ask | g-20 m2 | m-1
! Chirp! (Her bags went to the wrong castle. Will you buy her a silk ribbon for her nest?) | |
# pippin-wingpack#2 | both | p2 m-2 | m1 p-1
! Chirp! (Her sister is here, with four trunks and a harp. She plays at four in the morning. May they both stay?) | | Chirp. (They move into the church tower. Now only the priest is awake.)
> yes 4 | b4 | Everybody gets up at four now, because of the harp. The baker has never baked so much.
# bramwell-budwake#0 | risk | m1 | m-1
! The tulips will not get out of bed, Your Majesty! May I ring this big bell? It wakes everything in the garden. | |
> yes 2 60% | b7 | Bramwell's bell woke the cherry tree, too. It thinks that it is June, and it is full.
> yes 2 40% | m-4 | Bramwell's bell woke the wasps, too. They got up on the wrong side of the nest.
# bramwell-budwake#1 | ask | g-20 m2 | b-4 m-1
! One daisy snores so loudly that the worms are leaving the bean field, Your Majesty! May I buy it a pillow? | |
# bramwell-budwake#2 | tempt | g50 | m1
! Every flower in the meadow woke up at once! Shall I pick them ALL and sell them for you? The bees look at me strangely. | It smells like sunshine! The meadow looks a bit bald. | Then they stay. The bees have ordered all of them.
> yes 3 | b-9 m-7 | No flowers, no honey. The bees have sent the king a short and pointed letter.
# mavis-breezeweaver#0 | risk | m1 | m-1
! The wind is wild today! May I tie my biggest kite to your tower? The tower roof is a little loose. | |
> yes 2 60% | g40 | They saw Mavis's kite in three valleys. Everybody came to look, and everybody bought a bun.
> yes 2 40% | w-8 | Mavis's kite has flown away, and the tower roof went with it. The ducks looked up twice.
# mavis-breezeweaver#1 | ask | g-20 | b-4 m-1
! My kite flew off with the baker's only apron! He will not bake without one. May I buy him a new one? | |
> yes 2 | b6 | The baker's new apron is pink. People come for bread, look at him, and come again.
# mavis-breezeweaver#2 | tempt | g50 | m2 g-5
! Ten kites make a rainbow in the sky! May we sell tickets? Whoever cannot pay must look at the ground. | Coins, please! And you there, eyes down! |
> yes 2 | m-14 | The poor children had no ticket for the rainbow. They drew one, and left out the king.
`);

COURT_TEXTS.push(`
# nestor-nestwright#0 | ask | w-4 m1 | m-2
> yes 4 | b6 | The sparrows from Nestor's palace ate every beetle in the cabbages. They ate with napkins.
# nestor-nestwright#1 | trap | w-9 | m1
! The sparrows want a roof garden, a pond and a ballroom! It only takes ALL your planks. People can wait with their roofs? | |
> yes 3 | m-4 | It rains into the houses. From their wet beds the people can hear the sparrows' ball.
# freya-frostjar#0 | ask | g-20 m3 | m-1
# freya-frostjar#1 | both | b7 m-2 | m2 b-2
! The baker wants my last jar of snow for cold pies. The sick children want it for their hot heads. Shall HE have it? | | Then it goes on hot little heads. "Ahh", they say. All of them.
# freya-frostjar#2 | tempt | g40 | m1
! My last snow has melted into a puddle, Your Majesty. May I sell it as magic dew that makes people young? | Bottled and sold! One lady took nine. |
> yes 3 | g-30 m-9 | A lady washed in Freya's magic dew for three days. She still has her old face, and it is angry.
# samson-sunshade#0 | ask | g-20 m2 | m-1
> no 2 | b-4 | The guards at the gate fell asleep in the sun. The cows walked in and chose their rooms.
# samson-sunshade#1 | ask | w-6 p2 | p-1
> yes 3 | g30 | Half the market sits under Samson's umbrella now. People buy more when their noses do not burn.
# samson-sunshade#2 | risk | g20 | m-1
! A gust lifted my giant umbrella over the meadow! May I sell rides? Up is easy. Down is more of a surprise. | Best view in the kingdom! Look, there goes the first one! |
> yes 2 60% | g40 m1 | From Samson's umbrella people saw the sea for the first time. They all paid to see it twice.
> yes 2 40% | g-20 m-3 | Samson's umbrella landed on the washing of the whole town. Nobody has a clean shirt.
# rosalie-berrychin#0 | tempt | b9 | m2
! The summer berries are bursting! Shall I pick ALL of them for your royal tart? The children can have the leaves. | | Then the children and I will share. All our chins are purple.
> yes 2 | m-14 | The children found no berries in the forest. They have put a small, empty bowl at your door.
# rosalie-berrychin#1 | risk | b-3 | m-1
! My pie drew forty wasps and a bear with a spoon! May we share it outside, with everybody? It may end well. | Come on, all of you! Sit down slowly, please. |
> yes 1 60% | b7 m2 | The bear from Rosalie's picnic came back with honey. He also washed his spoon.
> yes 1 40% | m-4 | The wasps have won Rosalie's picnic. The guests are still under the table.
# dorian-cricketbow#0 | both | m3 w-4 | w2 m-1
! Chirp-ziiing! (He plays the fiddle all night long. It is lovely, but who can work after that? May he play here?) | |
# dorian-cricketbow#1 | ask | w-4 | p-1
> yes 3 | g40 | Fifty crickets play under their new roof every night. The hat for the coins had to be a bucket.
# dorian-cricketbow#2 | trap | g10 | m1
! Zing! (The frog choir wants to join his concert. They know one word, and they are very loud. Shall he say yes?) | CROAK-ZING! (Somebody has fainted. He takes it as praise.) |
> yes 2 | g-40 m-4 | The frog choir sang its one word until morning. The guests want their coins back, and cotton.
# joris-leafbrush#0 | both | m3 w-4 | w3 m-2
! I am three oaks behind, and autumn starts today! May I have your red paint? Then the doors of the town will rot a bit. | Bless you! Those oaks will be crimson by supper! |
# joris-leafbrush#1 | ask | b-2 m2 | w-3 m-1
! I painted a squirrel orange by mistake! He throws branches at everybody now. May I give him nuts from your kitchen? | |
# joris-leafbrush#2 | risk | m1 | m-1
! I ran out of gold paint, Your Majesty! Only purple is left, and birds are fussy. Shall the last tree be purple? | |
> yes 3 60% | g40 | People travel for days to see the purple tree of Joris. One of them asked it for a dance.
> yes 3 40% | m-5 | No bird will sit on the purple tree. They all sit on the washing lines, and they are cross.
# hilda-ciderpress#0 | ask | w-5 m3 | b-4
! Too many apples fell on my roof! May I press warm cider for the whole town? The big kettle needs a lot of wood. | | Then they stay up there. They have begun to smell, and to roll.
# hilda-ciderpress#1 | trap | m2 | m-1
! My cider stood in the sun so long that it sings! May I give a whole cask to your guards? They are on duty until six. | They hug a pillar already. How sweet! |
> yes 1 | g-50 m-2 | The guards drank Hilda's cider and hugged a thief. He left with your treasure, and in tears.
# hilda-ciderpress#2 | ask | w-7 b9 m1 | b-3
! One giant apple rolled through the bakery wall! May we bake it right where it sits? It takes a mountain of firewood. | |
# otis-quillbasket#0 | ask | b-3 m1 | m-2
> yes 4 | b6 | Otis the hedgehog has paid for his apples. There is not one slug left in the salad.
# otis-quillbasket#1 | gift | g10 m2 | m-1
! Snff! (He needs dry leaves for his bed. May he rake behind your throne? He gives you all the coins that he finds.) | |
# otis-quillbasket#2 | tempt | g50 | m2
! Snff! (He has speared a purse on his quills. It smells of soap and poor people. He asks if it is yours. Is it?) | Snff? (He shakes it loose. He looks at you for a long time.) | Snff! (He trots off to find the owner, nose up.)
> yes 2 | m-14 | The old washerwoman looks for her purse everywhere. She asked the king to look, too.
# corvus-strawhat#0 | both | m2 b-4 | b3 m-1
! The wheat is in, but the peas are not. Still, may I sit down for the first time in my life? The crows will notice. | |
# corvus-strawhat#1 | tempt | g40 | m1
! A crow lives in my hat, and every morning she brings me new buttons! I do not ask from where. May we sell them? | The shop is open! The crow counts the change. | The crow puts them all back. It takes her a week.
> yes 3 | m-14 | Half the town holds up its trousers by hand. The crow of Corvus has been very busy.
# chilly-puddlefoot#0 | gift | b4 p1 | p-2
! Your hall has a fire, Your Majesty, and my nose is slipping! May I stand in the cellar? I keep the milk cold for you! | |
# chilly-puddlefoot#1 | ask | g-20 p2 | p-2
# chilly-puddlefoot#2 | ask | b-3 | m-1
! A mouse ate half my carrot nose, Your Majesty! May I have the biggest one from the kitchen? It was for your soup. | |
> yes 3 | b8 | With his long new nose Chilly the snowman smelled a lost cheese. It is as big as a wheel.
# signe-woolknot#0 | trap | m1 | m1
! I knitted a scarf thirty feet long! May I tie it around your castle gate, on market day? Very, very tight? | The gate looks so cosy! Does it open? Oh. No. |
> yes 1 | b-9 m-3 | Signe's scarf held the gate shut for days. The bread carts stood outside, and so did the birds.
# signe-woolknot#1 | both | w4 m-1 | m2 w-3
! Six people are stuck in one scarf, Your Majesty! They cannot chop wood like that, but they laugh all day. Do I cut it? | Snip! Six people go to the forest. One of them waves back. | 
# signe-woolknot#2 | ask | g-30 m3 | m-1
> no 3 | w-4 | A guard had such cold ears that he sat down in the fire place. He burned your best bench.
# tobias-iciclebell#0 | risk | m2 | m-1
! Twelve musical icicles hang from your roof! May I play a tune on them? They are only a little bit loose. | |
> yes 1 65% | g30 | People threw coins to Tobias and his icicles. One old man asked the roof for more.
> yes 1 35% | w-8 m-1 | The highest icicle came down through the porch. Tobias says that it was in perfect tune.
# tobias-iciclebell#1 | both | m3 w-5 | w2 m-1
! The sun melted my high note! May I pour water over your roof tonight? By morning it sings. The old beams will groan. | |
# soren-sledrunner#0 | risk | g20 | m-1
! The roads are pure ice! May I take the royal mail down the hill by sled? I have never missed a corner. Not that one. | |
> yes 2 60% | g30 m1 | Soren's sled was so fast that a lady got her answer first and then wrote her letter.
> yes 2 40% | g-50 m-1 | Soren's sled missed the last corner. The fish in the river know all our secrets now.
# soren-sledrunner#1 | ask | g-20 m1 | b-5 m-1
! My sled went into the baker's wall. Again! He dropped all his bread. May I buy a proper brake? | | No problem! The baker's wall stops me very well.
# soren-sledrunner#2 | ask | b-4 g40 | p-1
! Everyone pays for the ride down, but nobody wants to walk up! May I hire two goats? They eat like four. | |
# penelope-halfprice#0 | trap | g-30 | m1
! Half a hat, half a chair, half a boat! All for half the price, and nearly as good! Will you buy everything? | |
? g-30 w8 | -
> yes 2 | m-4 | The king sat down on Penelope's half chair. The other half of the king sat on the floor.
# penelope-halfprice#1 | ask | w-9 | p-1
! I sell half a bridge now! It goes to the middle of the river. You only build the other half, with your wood. Deal? | |
> yes 4 | g30 p3 | Penelope's bridge has two halves now. People come over from the other side, and some stay.
# penelope-halfprice#2 | tempt | g40 | m1
! A poor man sells all my other halves at the next stall! Will you send him away? Then we two share the money. | Good! He looked back only once. Well, twice. | Then we both stay half rich. He did say hello nicely.
> yes 2 | m-12 | The man with the other halves stands in the rain, under half an umbrella. Everybody saw it.
# penelope-halfprice#3 | ask | b-7 p4 | p-3
> yes 5 | g20 | Penelope and her husband have invented the whole chair. People stand in line for it.
# justus-evenpan#0 | ask | g-20 p2 | p-2
! I am the market scale. I weigh pigs all day, and nobody ever weighs me! Will you lift me? The doctor stands ready. | More than a pig? Less? ...And was that crack your back? |
# justus-evenpan#1 | tempt | g40 | m2 g-10
! My left pan does not speak to my right one, so I weigh all wrong. But always for YOU! Shall I stay like this? | Then I lean to your side. Please do not look at my face. | They share a plum and are friends again. I have the stone.
> yes 3 | m-14 | An old woman weighed her eggs at home. Now the market talks about the king and his thumb.
# justus-evenpan#2 | both | b6 m-2 | m2 b-4
! A loaf must weigh a third of a Justus, says the law! But I was ill, and I am so thin now. Do you weigh me today? | Small loaves, then! You are five Justus, by the way. | Then I eat well first. The people will thank my belly.
# justus-evenpan#3 | gift | g20 p1 | p-1
! They made me a scale of my own! May it stand here? Then everybody can see that your tax man weighs fairly. | |
# barry-lightbreeze#0 | risk | m1 | m-1
! Fff! I am the wind at your mill. I want to be stronger! May I practise in here, on all the hats? | Fffff! One is on the roof. My best one so far! |
> yes 2 60% | b8 | Barry the wind has practised. The mill turns so fast that the miller has to hold on to it.
> yes 2 40% | g-40 m-1 | The hats from the king's hall lie in three counties. Every finder wants a coin.
# barry-lightbreeze#1 | both | b-5 m2 | b3 m-1
! I blow all day, and the FLOUR gets the praise! May I have one day off? The mill will stand still, of course. | |
> yes 2 | b4 | After his day off Barry the wind came to work early. He even blew around the corners.
# barry-lightbreeze#2 | ask | g-30 p1 | w-7 p-1
! A big storm has a job for me. I could throw trees! Or I stay small, here with you. But I need wages. Do I stay? | |
> yes 5 | b6 | The big storm came by. Barry, the small wind at the mill, told it to wipe its feet and go.
# ramona-redvelvet#0 | both | g30 p-2 | p1 g-10
! They clap when I open, darling! Shall I play ALL the parts? The actors are expensive, but people do like them. | |
# ramona-redvelvet#1 | ask | g-20 m2 | m-3
! I fell on the man who plays the king. He may still be under me! Shall we stop the play and give the coins back? | |
# ramona-redvelvet#2 | trap | g20 | m-1
! They want a love scene on your balcony, darling. With forty actors and a horse! It creaks a bit. May we? | I shall hang from it and sigh. Somebody is pushing! |
> yes 1 | w-9 m-3 | The love scene ended one floor lower. The horse is fine. The balcony is not.
# ramona-redvelvet#3 | gift | g20 p1 | p-1
! A little bath curtain wants to be like me. She has ducks on her! Shall I teach her, darling? You get the first coins. | |
# dreadmore-of-page-nine#0 | both | p2 g-20 | g10 p-1
! Ha! I fell out of your library. Now my book ends on page eight, and the readers want their money back! Hide me? | |
# dreadmore-of-page-nine#1 | trap | m2 | m1
! Ha! I tied your guard to a chair, and he said thank you. He WANTED to sit! Shall I tie up all the other guards, too? | Ha ha ha! Hem. They ask if they may have cushions. |
> yes 1 | w-10 m-2 | All the guards sat tied to their chairs, so nobody watched the gate. The beavers have it now.
# dreadmore-of-page-nine#2 | gift | m3 | m-1
# dreadmore-of-page-nine#3 | both | g30 p-1 | p2 g-20
! Ha! The lady in my book has tied HERSELF to the rails! Shall I go home to page nine? Your children will miss me. | |
# savonia-slipaway#0 | trap | m1 | m-1
! I am the soap of the bathhouse. Everybody holds me, and then I slip! Will you hug me? Here, at the top of the stairs? | Whoops! ...Your Majesty? Hello? Down there? |
> yes 1 | w-8 m-2 | The king hugged the soap and took all the stairs at once. We need new stairs, and a softer king.
# savonia-slipaway#1 | ask | w-5 m3 | m-1
! When people get clean, I get smaller. It is worth it! May I wash the whole street? We need a lot of hot water. | |
> yes 2 | m1 | Savonia the soap has washed the whole street. Two men found out that they are blond.
# savonia-slipaway#2 | both | m3 g-30 | g20 m-1
! I am nearly gone! Shall I wash one last dirty little boy? Or do I wash the rich guests, who pay for it? | There was a carrot in his left ear! It has leaves! | 
# savonia-slipaway#3 | risk | g10 | m-1
! They pressed my scraps together! We are four soaps now. May we wash the market square? It gets a bit smooth. | |
> yes 1 60% | g20 m2 | The market square shines like a plate. The fish seller combs his hair in it.
> yes 1 40% | b-8 m-1 | The whole market slid down the smooth square and into the river. The fish went home.
`);

COURT_TEXTS.push(`
# winifred-flue#0 | both | w7 m-2 | m1 w-4
! Koff! The doctor says I must stop smoking. I am a CHIMNEY! You would save wood, but everybody would freeze. Shall I? | Koff! One small fire a day. Please keep your hat on. | Koff! Good! Then throw on a really big log.
# winifred-flue#1 | ask | b-5 | p-2
! Koff! I need fresh air by the sea. A chimney by the sea! May the fishing boat take me? Then it cannot fish, of course. | |
> yes 5 | b9 | Winifred the chimney is back from the sea. She has rosy bricks, and a net full of fish in her.
# winifred-flue#2 | ask | b-4 p1 | p-2
! Hush! A stork has moved in on top of me, so I may not smoke. No hot soup until spring! May he stay? | |
> yes 5 | p2 | Winifred's stork has said thank you. He left a small, loud present at two different doors.
# winifred-flue#3 | gift | b7 | m-1
! I am healthy! The doctor heard nothing in me at all, only a small owl. May I smoke again? I could smoke your hams! | |
# big-why#0 | tempt | g40 | m1 g-20
! Why is the sky up there? The teacher did not know. He went home! You could save his wages. Shall he stay there? | Why did you say yes? Nobody? Is nobody here to tell me? | Then he comes back! Why? Because! Ha!
> yes 4 | m-14 | The children have no teacher now. They took their questions to a goat, and it ate them.
# big-why#1 | both | m3 g-30 | g10 m-2
! Why do cows not fall over? Why is soup? May I ask you forty more? The rich merchant behind me does not like to wait. | |
# big-why#2 | trap | g-20 | m-1
! Somebody asked ME something, and I KNEW it! It was Tuesday. I know it all now! May I be the new teacher, for coins? | |
? g-20 m4 | -
> yes 3 | g-30 m-2 | Big Why's class knows only one answer. Now people pay their taxes with the word "Tuesday".
# milford-fiftyfeet#0 | both | p3 g-20 | g20 p-2
! Tap! (Fifty left shoes hang in your museum, and people pay to see them. But they are HIS. May he have them back?) | |
# milford-fiftyfeet#1 | risk | m1 | m-1
! Tap! (He wants to learn dancing. He needs twenty-five guards, and he has a lot of heavy boots. May he ask them?) | |
> yes 2 60% | m3 | The guards have learned to dance. When they change places at the gate, people throw roses.
> yes 2 40% | g-40 m-1 | Milford stepped on nearly every guard. They stand at the gate like storks, on one leg.
# milford-fiftyfeet#2 | ask | g-10 p2 | w-4
! Tap! (One of his laces is open, and he does not know which! If he falls, so does the staircase. Will you all look?) | |
# milford-fiftyfeet#3 | tempt | b9 | m1
! Tap! (He walks through the grain, and out comes flour! May he do it every day? No, he has never washed them.) | |
> yes 2 | m-14 | The new bread tastes of feet. At every table they guess which one it was.
# ferdinand-ting#0 | ask | g-20 p2 | p-2
! I play the triangle. One TING in every song, and yesterday I was early! May I practise? The cook drops a plate each time. | |
# ferdinand-ting#1 | tempt | g50 | m1
! I wrote a piece for the triangle. It takes two hours and has one note. The tickets cost a lot! Shall we sell them? | |
> yes 2 | g-30 m-12 | Everybody was asleep when Ferdinand's one note came. They want to hear it now, or be paid.
# ferdinand-ting#2 | gift | p3 | p-2
# ferdinand-ting#3 | tempt | w8 | m2
! The drummer gives you a cart of wood if he may have me. I would rather stay with you! Must I go with him? | Oh. Then I go, and you will miss one thing. TING. | Then the last note is always for you. TING!
> yes 2 | m-14 | There is a small hole at the end of every song now. It is where Ferdinand's TING used to be.
# herbert-the-weed#0 | both | p2 b-4 | b2 p-1
! You pulled me out nine times, and I came back ten times! May I stay, with a fine long name? The peas must move over. | |
# herbert-the-weed#1 | ask | b-5 | m-1
! People come to look at me. They whisper! May I have the whole bean bed, and charge a coin? | |
> yes 3 | g50 | A lady wept in front of Herbert the weed. She has never seen such honest leaves.
# herbert-the-weed#2 | trap | m1 | m-1
! My nine hundred cousins want long names, too! May they move in next to your carrots? They hardly push at all. | |
> yes 3 | b-10 m-2 | Herbert's cousins have moved in with the carrots. The carrots have moved out.
# herbert-the-weed#3 | both | b-4 p1 | b2 p-1
! I am on the list of plants that need care! ME! There is one can of water left. Is it for me, or for your beans? | |
> yes 4 | b5 | Herbert the weed has a flower! A gardener fainted, stood up, and left all his beans as a gift.
# crispin-nibbleleaf#0 | trap | w-5 | m1
! Munch! (He ate a leaf, a bench and half the gate. He looks at the other half, and at your salad. May he go on?) | |
> yes 1 | b-6 m-2 | Crispin has eaten all the salad in town. Then he ate the word "salad" on the sign.
# crispin-nibbleleaf#1 | ask | w-3 p2 | p-2
! Mmf! (He sits in his little house of silk. It is dark in there! Will you read to him by the fire, until he sleeps?) | |
# crispin-nibbleleaf#2 | ask | w-5 p2 | p-2
! Flap! (He has wings! But he is afraid of heights. The stairs are too narrow for him now. Will you build wider ones?) | |
# crispin-nibbleleaf#3 | gift | m3 g10 | m-2
! Flap! (He jumped off a cabbage and FLEW! Guests will throw coins, for sure. May he show the whole hall?) | |
# noona-shadowhand#0 | ask | w-4 | p-1
! I am your sundial, and at night I am out of work! May a guard walk around me with a big torch, all night long? | |
> yes 3 | b8 | Thanks to Noona's night hours the baker gets up on time. Until now he always guessed.
# noona-shadowhand#1 | both | b5 m-2 | m2 b-5
! A cloud sat on the sun, so it was noon for five hours. The people loved it: five lunches! Shall I have it moved? | At last! Back to work, they say. They do not say it nicely. |
# noona-shadowhand#2 | risk | g-20 | m-1
! A snail runs against the SUN, and it says that it is winning! Shall we put some coins on the snail? | It is off! ...It is off! ...Well, it has turned its head. |
> yes 2 50% | g60 | The sun went to bed first, and the snail won the race. You were the only one who bet on it.
> yes 2 50% | m-2 | The snail stopped to eat a leaf, and the sun won. It does not even know about the race.
# noona-shadowhand#3 | ask | g-30 | m-1
! The town wants to know the time inside, too! Will you buy a big mirror, so that I can work in your hall? | |
> yes 3 | w7 m1 | With Noona in the hall the ministers see how long they talk. Two of them chop wood now.
# gertrude-cluckmoo#0 | risk | m1 | m-1
! Moo-cluck! (She is a hen. Do not look at the horns! May she sit with the hens tonight, on the top perch?) | |
> yes 1 55% | b8 | Gertrude laid a cheese. The other hens have tried it all day, and they are quite red.
> yes 1 45% | w-7 | The top perch broke under Gertrude. Then the next one did, and the next one, and the floor.
# gertrude-cluckmoo#1 | gift | m3 | m-1
# gertrude-cluckmoo#2 | ask | w-6 m2 | b-4 m-1
! Cluck! (She sat down in the hen house. Now it is a carpet, and nobody lays eggs! May she have wood for a new one?) | |
# gertrude-cluckmoo#3 | both | b-3 m2 | b4 m-2
! Moo! (The hens knew it all the time! They love her. But a hen gives no milk. May she stay a hen?) | |
# sir-roderick-underhorse#0 | ask | b-5 p2 | p-3
! He carried me for nine years. Now I carry HIM! May we stay in your stable? He eats for two, and I eat for a horse. | |
# sir-roderick-underhorse#1 | tempt | g50 | m2
! He came first in the big race, by a nose! Shall I sell you his golden cup, cheap? I have not asked him yet. | He looks at me. He looks at the empty shelf. Oh dear. | Good. He drinks from it. After him, I may.
> yes 2 | m-14 | Sir Roderick's horse has turned to the wall. Not even an apple will turn him around.
# sir-roderick-underhorse#2 | ask | w-3 p2 | p-1
! I have a stone in my shoe, and he looked at my foot like a doctor. May he call the smith? He needs wood for the fire. | |
# sir-roderick-underhorse#3 | risk | m2 | m-2
! He wants to walk to town all by himself today! He always turns left, where the bakery is. I am so nervous! May he? | |
> yes 1 65% | g30 | Sir Roderick's horse came home with the milk, a new hat and all the change.
> yes 1 35% | b-8 | Sir Roderick's horse went into the bakery and came out much wider. He paid with a long look.
# tatiana-of-the-eleven-eyes#0 | trap | m1 | m-1
! I am a potato from your cellar, and it is DARK! May I keep this candle? I will stand it in the dry straw. | Oh! There are stairs! And why does it smell of toast? |
> yes 1 | b-10 m-2 | There was a small fire in the cellar. All your potatoes are ready, and nobody is hungry.
# tatiana-of-the-eleven-eyes#1 | ask | g-30 p1 | p-2
> yes 4 | b7 | With her new glasses Tatiana saw where the mice hide the cheese. They call it cheating.
# tatiana-of-the-eleven-eyes#2 | ask | w-5 p1 | p-2
! My seven sisters are still down there, under the cellar floor! Will you break it open and dig until you find them? | |
> yes 2 | b7 | Under the cellar floor they found Tatiana's sisters, and Grandfather's lost barrel of ham.
# tatiana-of-the-eleven-eyes#3 | gift | b6 p1 | p-1
! I have seen what the cook does with a peeler. Eleven times! May we be soup with our coats on? We would LOVE that. | |
# grandma-fossil#0 | ask | w-5 p1 | p-2
! I only closed my eyes for five minutes! Who put a castle on me? May I sit down, dear? Your bench looks so thin. | |
> yes 3 | g30 | Schools come to see Grandma Fossil sit down. The children count her bones, and pay by the rib.
# grandma-fossil#1 | risk | g-20 | m-1
! I remember the good old mud, dear. Something in it was shiny! Or was it slimy? Will you pay some men to dig? | Behind the hill, dear. It was a sea when I was a girl. |
> yes 3 50% | g60 | It was shiny! The men dug gold out of Grandma Fossil's good old mud.
> yes 3 50% | m-2 | It was slimy. The men dug in Grandma Fossil's mud all day, and then they came in to dance.
# grandma-fossil#2 | tempt | g50 | m1
! A dog has buried my left leg! A museum would pay you a lot for it, dear. But I do like to walk. Will you sell it? | Well, dear. I still have a very good right one. | Then he brings it back. He wagged, and I wagged. Clack!
> yes 2 | m-14 | Grandma Fossil hops past the museum every day. She waves at her leg, and people cry.
# grandma-fossil#3 | trap | m1 | m-1
! I am tired again, dear. Only five minutes! The last time it was an age. May I lie down on the road to the mill? | Good night, dear. Mind the ice when it comes. | Then I stay awake, dear. Talk to me. But not about dogs.
> yes 2 | b-10 m-1 | Grandma Fossil sleeps on the road to the mill. The flour cart goes around, by way of the sea.
# upton-down#0 | trap | m1 | m1
! Good morning from below! Why do you all stand on the ceiling? May I turn your hall over, with everything in it? | |
> yes 1 | w-9 m-2 | The hall is upside down. The tables are in pieces, and the king must climb up to his chair.
# upton-down#1 | ask | w-3 p2 | p-2
! My soup falls up into my nose, every single day! Will the cooper make me a pot with a lid on both ends? | |
# upton-down#2 | trap | w-9 | m-1
! I counted your cellar stairs, head down. They ALL go down, and none go up! Shall I build you some that go up? | | Then nobody can leave. More soup for all of us!
? w-9 m3 | -
> yes 2 | m-3 | The cellar has two stairs side by side now. The cook goes up the old one, to prove something.
# upton-down#3 | risk | m1 | m-1
! Do you want to see the world MY way? Stand on your head! All the guests should do it, too. Hold on to your trousers. | |
> yes 1 60% | g50 | The whole court stood on its head. It rained coins out of all the pockets.
> yes 1 40% | m-4 | The king stood on his head before the guests. Now they know that his underpants have ducks.
# moritz-antlerby#0 | both | m3 g-20 | g10 m-1
! I looked through a hole in your trophy wall. Now I AM a trophy! May I wink at guests? Rich aunts will run away. | |
# moritz-antlerby#1 | ask | w-5 p1 | p-2
! My wife came to visit me. She says the frame makes me look thin. Will you have one made for her? She is not thin. | |
> yes 4 | g30 | Moritz and his wife argue on the wall every evening. The guests bring chairs, and pay.
# moritz-antlerby#2 | tempt | g40 | m1
! Everybody hangs their coats on me, and one small uncle! Shall I shake their pockets a bit? For you, I mean? | The left coat was rich. The uncle had only a bun. | You are right. A moose has his honour. So has the uncle.
> yes 1 | m-14 | The guests found their pockets empty. They keep their coats on now, and one hand on the bun.
# moritz-antlerby#3 | gift | w5 m1 | m-1
! Somebody has polished my nose! It shines like a torch! May I be your night light? You will save so much wood. | |
# lottie-underbed#0 | both | p2 g-20 | g10 p-1
! I am a dust bunny, and somebody came with a CLOTH! May I hide in your beard? You may sneeze on a guest or two. | |
# lottie-underbed#1 | trap | m1 | m1
! I spent one night under your bed. Now there are forty of us! Tomorrow, four hundred! May we visit the kitchen? | |
> yes 2 | b-7 m-3 | There is dust in the flour, and flour in the dust. The cook has baked both, to be safe.
# lottie-underbed#2 | ask | g-10 m2 | m-2
! One cup is so dirty that my children cannot slide on it any more! Will you pay the maid to dust a little? | |
# lottie-underbed#3 | both | m3 b-5 | b2 m-2
! The maid and I met. We both screamed! Now we want to have tea on Mondays. Nobody will chase the mice then. All right? | |
# moira-the-moat#0 | ask | b-5 | p-2
! King Duncan moved and forgot me! I am the MOAT! May I lie around your castle? The turnips there will have to swim. | |
> yes 4 | b9 | Moira the moat brought all her fish along. The cook catches supper from the kitchen window.
# moira-the-moat#1 | risk | b-2 | m-1
! My crocodile eats only carrots now, and robbers laugh at him! Shall we teach him to growl at everybody? | |
> yes 2 60% | g50 | Moira's crocodile growled at a robber. The man dropped his bag, and later sent his shoes.
> yes 2 40% | m-4 | Moira's crocodile growls at everybody now. The postman lives in a tree, with all the letters.
# moira-the-moat#2 | both | g40 m-2 | m2 g-20
! King Duncan wrote, and he sent gold! "Come home." But your children have just learned to swim in me. Shall I go? | | Then I stay! I send his gold back, and add a little for the tears.
# old-bedtime#0 | both | w6 m-2 | m1 w-3
! King Hugo is six, and he sent me away. I am BEDTIME! May I stay? At eight all fires go out, and all games end. | |
# old-bedtime#1 | risk | m1 | m-1
! Your guards sleep at eight now. The robbers do, too! All but one, and he yawns already. Shall I go on? | |
> yes 2 60% | b6 m1 | The whole town sleeps so well that the baker bakes in his dreams. The rolls are real.
> yes 2 40% | b-9 | One robber had slept at noon. That night he had your whole kitchen to himself.
# old-bedtime#2 | ask | m-1 | m-2
! Hugo wrote: "I am so tired, and nobody tells me to stop." Shall I go to him? Your own children will stay up and shout. | |
> yes 3 | g40 | King Hugo slept for two days. He has sent you a sledge of gold and a drawing of a bear.
# aurelia-holdfast#0 | both | m2 w-4 | w5 m-2
! I am the last leaf on your old tree! When I fall, they will cut it down for firewood. Will you hold my hand? | | Then I hold my own. That makes a knot. Hurry, please!
# aurelia-holdfast#1 | both | m3 b-5 | b3 m-1
! I JUMPED! I saw four roofs and my whole life! May I have the ladder again? The apple pickers say that it is theirs. | |
# aurelia-holdfast#2 | trap | m1 | m1
! The first frost is here. May I be pressed in your big law book? You only have to tear out one law. Take the long one! | |
> yes 3 | g-50 m-1 | The law about taxes is gone. There is a pretty leaf in its place, and nobody pays a leaf.
# sigrid-sealfast#0 | ask | b-4 | m-1
! Ow-ow! (She heard that every law needs a royal seal. Here she is! She wants to be paid in fish. May she begin?) | |
> yes 3 | g40 | People pay their taxes at once now. The letters have a real seal on them, and it looks at you.
# sigrid-sealfast#1 | both | m2 b-5 | b2 m-1
! Ow! (She has sealed the pantry, the soup and one guard. What is sealed stays shut! He likes it. Shall it stay so?) | |
# sigrid-sealfast#2 | trap | b-2 | m1
! Ow-ow! (She used jam for wax, and all the ants have signed the law, too. It is about who gets the sugar. Does it count?) | |
> yes 2 | b-9 m-1 | By law all the sugar belongs to the ants now. They came with a very small lawyer.
# sigrid-sealfast#3 | tempt | g60 | m1
! Ow! (Her mother was the GREAT seal. What she stamps belongs to the king! May she stamp things all over town?) | |
> yes 2 | p-2 m-14 | Sigrid's mother has stamped a mill, a cow and a small boy. His family wants him back.
`);

COURT_TEXTS.push(`
# lump-number-eleven#0 | gift | w4 p1 | p-2
! I came out of the machine, and nobody clapped. I am only a warm lump! May I sit on your lap? You will save firewood. | |
# lump-number-eleven#1 | risk | w-4 | m-1
! I am the only lump I know! Will you make me a brother with the machine? It eats wood, and it does what it likes. | Rattle, rattle... Something is coming! Is it round? |
> yes 2 60% | w8 m2 | Lump has a brother now, and he is even warmer. The hall needs no fire while they talk.
> yes 2 40% | m-3 | The machine made a brother for Lump. He is cold and wet, and he likes to sit in your bed.
# lump-number-eleven#2 | ask | b-3 p2 | p-2
! A hen sat on me by mistake, and something went peep! It calls me mother, and it eats like a horse. May I keep it? | |
# lump-number-eleven#3 | both | p2 b-3 | b3 p-2
! I am getting cold. A cold lump is a STONE! May I lie by the fire tonight, where the cook puts his bread dough? | |
# lump-number-eleven#4 | risk | m1 | m1
! Ida could put me into the machine again. I might come out as a crown! It will want all your logs. Shall I risk it? | In I go! Please hold my chick. |
> yes 1 40% | g60 | Lump came out of the machine as a lump again. But this time his pockets were full of gold.
> yes 1 60% | w-8 | The machine ate all the logs, and Lump came out as a lump. He is so proud of himself.
# leverett-pull#0 | trap | m1 | m-1
! I am the lever of the machine. It is always pull, pull! Will you PUSH me? There is a sign, "never", but it is small. | |
> yes 1 | w-9 m-2 | The machine ran backwards. It ate a door, a broom and the sign that said "never".
# leverett-pull#1 | both | m3 g-30 | g20 m-2
! I had a day off, and my arm still went down by itself! Will you hold it for a week? The machine will earn nothing. | |
# leverett-pull#2 | risk | m1 | m-2
! The water pump goes up when I go down! Is that love? May she visit me at work? She drips when she is happy. | |
> yes 2 60% | b7 | The lever and the pump are in love. The garden has never had so much water. Look at the peas!
> yes 2 40% | b-6 m-1 | The lever and the pump are in love. The yard is a lake, and the hens have learned to row.
# leverett-pull#3 | tempt | b9 | m-1
! I pulled MYSELF last night, and out came a cow with wheels! So much milk, and no brakes at all. Shall we keep her? | She is quite happy! She is... rather fast. | Then do not look out of the window. She waves.
> yes 2 | w-12 m-7 | The cow with wheels took the hill road. She came through a fence, a barn and another fence.
# winona-leftover#0 | ask | g-20 | m-1
! Ida built the machine, and I was left over. But it WORKS! Shall she take it apart again and look? It costs a day. | She found nine loose ones! And I am STILL left over. |
> no 3 | w-7 | A wheel fell off the machine and rolled through the wood store. It missed only one screw.
# winona-leftover#1 | both | w4 g-20 | g20 w-4
! The bridge and the town clock both miss one screw, and there is only one of me! Do I take the bridge? | I hold it! The clock says half past nonsense. | Then I take the clock. Please cross the bridge one by one.
# winona-leftover#2 | ask | g-20 | m-1
! I met three screws in a drawer who look just like me. They are from your THRONE! Do we pay the smith to look? | |
> no 2 | m-3 | The throne gave way under the king. The guests thought that it was a bow, and bowed back.
# winona-leftover#3 | trap | w-8 | m-1
! Ida built a machine from all that is left over. It eats wood and does NOTHING, but so well! Shall we start it? | |
> yes 3 | w-5 m-1 | Ida's machine does nothing, day and night. Now she builds a second one to help it.
# babette-bang#0 | ask | w-4 m3 | m-1
! I am a bang that has not happened yet, and I am so nervous! May I happen in your hall? Hold on to the windows! | |
# babette-bang#1 | gift | p2 | p-1
# babette-bang#2 | ask | g-20 p1 | p-2
! A drum in town only goes "pff", and everybody laughs at him! Will you buy him a new skin, so that I can move in? | |
> yes 3 | w5 | With Babette in the drum the woodcutters chop in step. The ducks have asked for small axes.
# babette-bang#3 | tempt | g50 | m1
! The drum and I played at the ball, and a duke jumped onto a lamp! People would pay to see it. Shall we do it weekly? | |
> yes 2 | g-30 m-12 | The dukes do not come to the ball any more. One of them has not come down yet.
# timothy-trythis#0 | risk | m1 | m-1
! I am Tester Nine. One to Eight are resting, in bandages! Shall I test the flying boots today? | |
> yes 1 45% | g60 | Timothy flew over the mill in his boots and waved. Three kings want to buy a pair.
> yes 1 55% | w-7 | The flying boots work very well. Timothy came down later, through the roof of the barn.
# timothy-trythis#1 | ask | g-30 | p-3
> yes 4 | p3 | The people who tucked Timothy in had never met a king who pays. One family has moved here.
# timothy-trythis#2 | tempt | b9 | m2
! I tested a sandwich today, and it bit me! The man who makes them gives us a cart of bread if I say nothing. Do I? | I say nothing. Nothing at all. Ow. | I shall shout it from the bridge! With a plaster on.
> yes 2 | m-14 | Half the market was bitten by its lunch. They asked Timothy first, and he looked at his shoes.
# timothy-trythis#3 | trap | g-40 | m1
! Testers One to Eight are back! There is only a SPOON to test. Shall all nine of us do it, for nine full wages? | Nine people have a first look at it. "Hmm", say all nine. |
> yes 2 | g-20 m-1 | The nine testers have written forty pages. It is a spoon. They would like to test it again.
# timothy-trythis#4 | ask | w-4 p4 | p-3
! Ida let me test a sentence: "Will you dance with me?" It works! May we both have Friday off, with a big bonfire? | |
# lady-bisque#0 | both | p2 b-4 | b4 p-2
! I am a soup, yes. But I am not a STARTER! May I sit AT your table, and not on it? Then dinner is only bread. | |
# lady-bisque#1 | both | m1 g-20 | g10 m-2
! Last night a man looked at me, and he had a SPOON! May I have a guard? Then nobody asks for coins at the bridge. | |
> yes 4 | m1 | Lady Bisque's guard says good night to her every evening. He thinks that nobody hears it.
# lady-bisque#2 | tempt | w8 | m1 w-1
! The cook says that cold soup is modern! No more fires in the kitchen! But it is January. Shall the town eat me cold? | |
> yes 2 | m-14 | The whole town ate cold soup in the snow. They threw the spoons, but their hands were too stiff.
# lady-bisque#3 | ask | b-4 m3 | m-3
! A boy stood before me, so hungry and so polite! May he have ONE spoonful of me? He has eight sisters, by the way. | |
> yes 3 | m1 | The boy who ate the soup brought Lady Bisque a flower. It was a leek, and she cried.
# mortimer-standwell#0 | both | m2 g-20 | g10 m-1
! I am a chair, and I have stood all my life! May we chairs all sit down for once? Your paying guests can stand. | |
# mortimer-standwell#1 | gift | g20 m1 | m-1
! I sat down on a stool, and it said "oof!" Do I do that, too? Sit on me! I think there are coins under my cushion. | |
# mortimer-standwell#2 | tempt | g50 | m1
! The baroness sat on me for nine hours and told me where her gold is! She thinks that chairs are deaf. Shall I tell? | In the harp! That is why it sounds so rich. | Then I keep it under my cushion. A chair can be silent.
> yes 2 | g-30 m-14 | The baroness found her harp empty. She stands at every visit now, and says why.
# mortimer-standwell#3 | both | p2 w-3 | w4 p-2
! I want to lie down, too! But a chair that lies down is "broken", and then it is firewood! Will you protect me? | | Then I sleep on my feet. My poor cousin did not. He is warm now.
# prongsley-ninth#0 | risk | b-2 | m-1
! I am the ninth fork from the left, and nobody knows what I am for! Is it peas? Shall all your guests try it tonight? | |
> yes 1 55% | m4 | The guests ate peas with the ninth fork until midnight. By the last pea they were all friends.
> yes 1 45% | b-6 | The peas rolled off the ninth fork, out of the door and into the pond. The ducks say thanks.
# prongsley-ninth#1 | trap | m-1 | m1
! It is not peas. The eighth fork says that I am for SNAILS! There is one at the door, with a mail bag. Shall we? | He has seen me. He is running! ...He is still running. | Good. He has a letter for you, and very kind eyes.
> yes 3 | g-40 m-2 | The snail postman saw the fork and ran away. It took him two days, and he took the post along.
# prongsley-ninth#2 | gift | g10 p2 | p-1
! A lady combed her hair with me last night! It was lovely, and she wants to pay for it. Am I a comb? May I be one? | |
# prongsley-ninth#3 | both | g30 m-1 | m1 g-20
! The orchestra needs somebody who waves. A real one costs a lot, and I am free! I only know the fast song. May I? | |
# dorothea-damask#0 | both | m2 g-20 | g10 m-1
! I am your tablecloth, and every stain is a secret! The brown one was a count. He is here with a gift. Shall I tell? | |
# dorothea-damask#1 | ask | g-20 m2 | m-2
! The red one? A lady cried into her cherry cake, and then she laughed. May I keep that stain? Guests need a new cloth. | |
# dorothea-damask#2 | ask | b-6 m3 | m-2
! Blub! They have washed me, and I have forgotten EVERYTHING! Will you give a big dinner, so that I remember? | A king! And gravy! It all comes back, plate by plate. |
# dorothea-damask#3 | risk | b-2 | m-1
! Nobody dares to eat on me now, I am so clean! Will you pour the big pot of gravy? The duchess can move over a bit. | |
> yes 1 60% | g50 | The gravy on Dorothea looks like a sunset. A painter bought a look at it and went home sad.
> yes 1 40% | g-40 | The gravy ran over Dorothea and into the duchess. She wants a new dress and a longer table.
# bertrand-bitefirst#0 | trap | w-5 | m-1
! I taste everything before you do. I have already tasted your chair and half a ladder. All safe! May I go on? | |
> yes 1 | w-5 m-2 | Bertrand has tasted the stairs. They were quite safe until he did.
# bertrand-bitefirst#1 | ask | b-6 | m-4
# bertrand-bitefirst#2 | ask | w-3 | m-1
! Something had no taste at all today! It was a stone. May I try it once more, in hot water, on a good fire? | |
> yes 2 | b7 | Bertrand's hot stone needed only some salt, a carrot and a ham. The soup feeds the street.
# bertrand-bitefirst#3 | risk | m1 | b-3 m-1
! I have a cold! Everything tastes of soap. The soap, too! Will YOU taste the big dinner for ME today? | |
> yes 1 65% | b7 | The king tasted the dinner and saved it. It only needed a little salt, and no taster.
> yes 1 35% | m-4 | The king tasted the soap. When he gives a speech now, very pretty bubbles come out.
# tilly-lightstep#0 | gift | m3 | m-1
# tilly-lightstep#1 | trap | m1 | m1
! At the ball I lit up right before your feet, and you stepped on a DUKE! He is here again. Shall we do it again? | |
> yes 1 | g-50 m-2 | The king has stepped on the same duke again. The duke has sent a drawing of his foot.
# tilly-lightstep#2 | ask | w-4 | m-2
! By day I am only a grey stone, and people put buckets on me! Will you build a small stage around me instead? | |
> yes 3 | g40 | A mouse danced on Tilly's little stage. The cat paid for a front seat, then a nearer one.
# tilly-lightstep#3 | gift | g10 p2 | p-3
! My sister is afraid of floors. She has hung in the air since Friday! Will you catch her? She would shine for guests. | |
# gudrun-thirdgoose#0 | both | m2 b-4 | b3 m-1
! Honk! (She is always the third goose. May she be SECOND? The second goose lays the eggs, and she would be so cross.) | |
# gudrun-thirdgoose#1 | trap | m1 | m1
! Honk! (She wants to lead the ball, from the very FRONT! She has never seen where they are going. May she?) | HONK! (She leads! Is that the door to the garden?) | Honk. (She leads the two geese behind her. In secret.)
> yes 1 | b-7 m-3 | Gudrun led the ball into the pond. The guests and the supper are in there, too, still in step.
# gudrun-thirdgoose#2 | both | m2 g-20 | g10 m-2
! Honk! (She has forgotten where her feet are! Shall the ball stop until she finds them? The guests have paid.) | |
# gudrun-thirdgoose#3 | gift | b4 m1 | m-1
! Honk! (Third from the back is the nicest place, she sees it now! May she go back? She would lay eggs for joy.) | |
# um-pa-and-pa#0 | ask | w-4 p2 | p-1
! Um! Pa! Pa! We are a waltz, and we only go in circles! Will you hold the door for us? It takes an hour. Brrr! | |
# um-pa-and-pa#1 | tempt | g40 | m1
! Um! Pa! Pa! A march pays you well for one of us. It only needs two feet! Must the last Pa go? He is holding my hand. | Um! Pa! ...! Um! Pa! ...! Do you hear the hole? | Um! Pa! PA! He was so afraid that he trod on himself.
> yes 2 | m-14 | Every waltz in town limps now. Grandparents turn left, wait for the last Pa, and fall over.
# um-pa-and-pa#2 | ask | g-20 p3 | p-2
! Our last Pa has walked with a march, and now he is so STRAIGHT! Will you spin him around? Mind the vases! | |
# um-pa-and-pa#3 | both | m3 g-20 | g10 m-1
! Um! Pa! Pa! You always step on the last Pa, and he LOVES it! Once more, all night? It is the end of your good shoes. | |
# flora-wallside#0 | trap | m2 | m1
! At the ball I always stand by the wall. It is a good wall, we talk! May it come in? It is holding up the bakery. | |
> yes 1 | b-10 m-3 | Flora's wall came to the ball. The bakery looked for it, and then it sat down in the street.
# flora-wallside#1 | risk | m1 | m-1
! The wall has asked me for a dance! It is very wide, and the roof is on its shoulders. Do I say yes? | |
> yes 1 55% | g50 | When Flora danced with the wall, an old purse fell out of it. Even the wall was surprised.
> yes 1 45% | w-9 | Flora's wall turned once too often. The roof is in the garden, and the gardener is on it.
# flora-wallside#2 | ask | w-5 m1 | m-1
! Since our dance the wall leans on me, more every day. Will you give it strong beams? I have to go home sometimes. | Thank you. It still leans over a little, to whisper. | Then I stand here day and night. I hope I do not sneeze.
> no 2 | w-7 | Flora sneezed, and the wall lay down on the woodshed. It looks very comfortable.
# flora-wallside#3 | ask | b-5 p2 | p-2
! A young man stood next to me and said nothing, for four hours! Will you give us cake, so that we can say "mm"? | It is Paul! He said "mm" first. | Then the wall will ask him. It is good at silence.
> yes 5 | p2 | Flora and Paul are engaged. They have told nobody, but the wall could not keep it in.
# shelby-wobble#0 | both | p2 b-4 | b2 p-1
! They carried me in the egg race, and now the room turns! May a hen sit with me? Then she lays no eggs of her own. | |
# shelby-wobble#1 | risk | m1 | m-1
! Next time I carry THEM! I have a very big spoon. May I start with the butcher? He has his sausages with him. | He is on the spoon! He asks if this is a joke. |
> yes 1 55% | g40 | An egg carried a butcher on a spoon! People paid to see it. Then they paid to see it slowly.
> yes 1 45% | b-8 | Shelby dropped the butcher and all his sausages. For the dogs it was the best race ever.
# shelby-wobble#2 | both | p3 g-20 | g20 p-1
! Something in me goes knock, knock! It wants to come OUT! But then there is no egg race, and people have bet. Do I open? | |
# shelby-wobble#3 | ask | b-3 p3 | p-2
! Peep! It was ME in there, all the time! I am much yellower than I thought, and so HUNGRY! May I stay? | |
# freddy-steady#0 | trap | m1 | m1
! Ready! Steady! ...I never dare to say the third word. They all RUN! May I practise it here, in the middle of dinner? | G... g... goat! Gooseberry! G... oh, here it comes! |
> yes 1 | b-9 m-2 | Freddy has said the word, in the middle of dinner. All the guests ran, and the roast ran, too.
# freddy-steady#1 | ask | b-5 p3 | p-3
! Nine men still wait at my line since the race. One has a bird in his hat! May they sit down and eat with you? | |
# freddy-steady#2 | gift | p3 | p-2
# freddy-steady#3 | risk | m2 | m-2
! I have painted the word on my flag, so I do not have to SAY it! May I lift it? I am not sure where they will run. | |
> yes 1 60% | b7 | Freddy's runners ran to the next town and back. They brought buns, and they were still warm.
> yes 1 40% | w-9 | Freddy's runners ran straight through the woodshed. The winner still wears a plank.
# angus-sinkwell#0 | ask | w-3 p2 | p-1
! They take me along on the boat, and then they throw me OUT! May I learn to swim? I need a board. A thick one. | |
# angus-sinkwell#1 | tempt | g50 | m2
! I came last in the moat race, but I saw the bottom! It is full of wishing coins. Shall I bring them all up for you? | So many! This one is still warm from a small hand. | You are right. One had a tooth mark. It was a big wish.
> yes 2 | m-14 | A girl saw that the wishing coins are gone. She asks who takes care of her wish now.
# angus-sinkwell#2 | ask | b-3 m3 | m-2
! A small fish has moved in with me. She holds on to me! But the cook wants her for lunch. Will you give him a ham? | |
# angus-sinkwell#3 | both | b5 w-6 m1 | w5 b-6
! A storm is coming, and I have only two arms! Shall I hold on to the bakery? Then all your wood will fly away. | I have it! And now somebody hold on to ME, please. | Then I hold the wood. Wave to the bakery. It is over the mill.
# old-rustleheap#0 | ask | w-3 m2 | m-3
! Eleven children jumped into me, and TEN came out! May all your woodcutters stop work and look? I think he has a book. | |
# old-rustleheap#1 | trap | g-30 | m-1
! The new leaves all wear RED! A man sells me a red that never comes off. He would not say his name. Will you pay? | |
? g-30 m3 | -
> yes 1 | m-4 | It rained on Old Rustleheap. He is brown again. The street, the cat and the king are red.
# old-rustleheap#2 | tempt | b5 g30 | m2
! People lose so much in me: hats, coins, a whole picnic! They come and ask, and I say nothing. Shall we keep it? | Then it is ours. The cheese says nothing, but it smells. | Good! The flute still works. The cheese also makes a sound.
> yes 3 | m-14 | A man met his own hat on the king's head. He bowed to the hat.
# old-rustleheap#3 | gift | b5 | m-1
! I get lower every day and turn into good black earth. It tickles! May I lie down next to your beans? | |
# old-rustleheap#4 | ask | b-4 | p-2
! Something green has come up in the middle of me, and I did not order it! It wants the sunny bean bed. May it stay? | |
> yes 5 | w9 | The little tree in Old Rustleheap grows like mad. The old trees leaned over and lost branches.
# mitzi-lefthand#0 | ask | w-3 m3 | m-2
! I am the left glove of the snowman. He melted, and I still hold his hand! Will you hold me today? The wood can wait. | |
# mitzi-lefthand#1 | trap | g-40 | m-1
! The other glove always says "I am right!" May we go to court about it? I have six lawyers. They cost only a little. | They have opened their bags. They say it may take a while. |
> yes 3 | g-20 m-1 | The court has spoken: the right glove is right, and Mitzi is left. It took a hundred pages.
# mitzi-lefthand#2 | both | w-5 m2 | w3 m-2
! She has run off to the forest to look for a firm handshake! May your woodcutters stop work and help me find her? | |
> yes 2 | m1 | Mitzi's sister was found in the forest. She was shaking hands with a branch, very politely.
# mitzi-lefthand#3 | risk | m1 | m-2
! It snowed, and he is BACK! But he asked: "Who are you?" If I tell him, he will also remember that he melted. Do I? | |
> yes 2 65% | g30 m1 | The snowman knows Mitzi again! He shakes every hand in town, and guests come for it from far.
> yes 2 35% | m-5 | The snowman remembers the summer now. He cries, and that is not good for a snowman.
# dear-grandma#0 | ask | g-20 p2 | p-2
! I am a letter "To Grandma". There are FOUR HUNDRED of them in town! Will you pay the postman to ask them all? | |
# dear-grandma#1 | tempt | b9 | m1
! I have seen ninety grandmas, and each gave me CAKE for her grandson! I am too heavy now. Shall we eat it all here? | Thank you! ...Was there a name on that small one? | Then I deliver every piece. The small one goes to a boy called Tim.
> yes 2 | m-14 | Ninety grandmas ask if their cake tasted good. The king still has a crumb on his chin.
# dear-grandma#2 | both | m2 g-20 | g10 m-1
! A snail wants to carry me. He is slow and dear, but he knows every door! A fast rider costs less. Shall I take him? | | Then I ride. Whoosh! Was that Grandma? And that? And that?
# dear-grandma#3 | ask | g-20 m1 | m-3
! I have found her! But her glasses are gone, and she cannot read me. Will you buy her new ones? She holds me upside down. | "Dear Grandma, it was me who ate the cake." She wept! |
> yes 3 | b7 | Grandma has read who ate the cake. She baked two new ones, for the thief and for the king.
`);
