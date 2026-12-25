// The visits of the guests, second half: what every yes and every no costs. How a row is written stands in ../weights.js
COURT_TEXTS.push(`
# ophelia-wisp#0 | ask | g-20 | p-2
! The market must stay shut and you'll lose money. May I hide here till the wind stops? |  | Then I go out again. With both hands on my hair.
> yes 3 | p2 m1 | Ophelia told the wind who was kind to her. It blew some lost travellers to our gate.
> no 0 | - | The wind takes her at the gate. Some helpful people run after her, and keep running.
# ophelia-wisp#1 | risk | m1 | m-2
! I can give her a pig, but I can't choose which. May she blow? | Whoosh! My ears are cold. She wished very hard. |
> yes 3 55% | b7 | You let the girl wish for a pig. The pig is here! It finds mushrooms in the forest for us.
> yes 3 45% | b-6 | You let the girl wish for a pig. The pig is here! It got into the pantry and ate our bread.
> no 1 | b-4 | The girl who could not blow on Ophelia blew out every candle in the bakery. In the dark the bread burned.
# ophelia-wisp#2 | both | b-5 m2 | b3 m-2
! We'll take up space where you grow food. May we stay? |  |
> yes 4 | b3 | Bees came to Ophelia's four hundred sisters from everywhere. There is honey on every bun.
> no 0 | - | The beans have room to grow again. The children had to do the pulling, and they cried.
# vera-simmerdown#0 | trap | b-3 | m-1
! Your food might get hot. May I count in your cellar beside the butter? | One, two. WHO'S HUMMING? One, two. | That's fine. That's FINE! One, two, three.
> yes 1 | b-6 m-2 | Vera the volcano counted to nine in your cellar. Then she got angry. The butter is soup now.
> no 0 | b5 | She counts in the yard. The baker holds his dough next to her, and how it rises!
# vera-simmerdown#1 | ask | w-5 p1 | p-2
! May I have wood to fix the roof and a fly swatter? | One, two, swat! Three. I feel so calm. |
> yes 3 | b5 | The hens love the warm roof that Vera built. They lay their eggs ready boiled.
> no 0 | - | The hens still have no roof, so they go. The family that loves eggs goes with them.
# vera-simmerdown#2 | tempt | b10 | m1
! I can bake bread in a second! Shall I take over the old baker's job? | She NEVER says thank you! Ding! Bread's ready. |
> yes 2 | p-3 m-9 | The old baker has packed his apron and left, with his family. His cat went, too.
> no 0 | b4 | The old baker has listened at the door. He sends up rolls with a small heart on each.
# vera-simmerdown#3 | gift | w6 m1 | m-1
! I'll aim at the empty hill and make warm stones for beds. May I pop my cork? |  |
> no 3 | w-4 | Nobody got a warm stone from Vera the volcano. The beds are cold, and the town burns more wood.
# rupert-blendwell#0 | ask | g-20 p1 | p-2
! Will you buy me a red carpet to practise changing colour? |  |
> yes 4 | g30 | Rupert the carpet caught a thief by the ankle. The thief says that carpets are not fair.
> no 0 | - | A young couple is sitting on him. He walks home, and they have not noticed it yet.
# rupert-blendwell#1 | trap | b-6 | m-1
! Shall we give them your bread to lead them away? | Here, ants! How fast they eat. Are those... MORE ants? | Then I will lie down flat. Would anybody like an egg?
> yes 2 | b-5 m-1 | The ants told their cousins about Rupert's free bread. The cousins have brought a cart.
> no 2 | b7 | Rupert's ants got no bread from the king. They moved to the next kingdom and left their winter store behind.
# rupert-blendwell#2 | ask | w-4 p3 | p-3
! I'll need planks for repairs. May I turn over every chair to find Mum? | Mother? No, that's a chair. Wait! It IS Mother! |
> no 0 | - | Nobody dares to sit. After an hour a tired family leaves for a town with safe chairs.
# rupert-blendwell#3 | gift | b6 p1 | p-1
! They left a pie for you. May I stay a picnic cloth? |  |
> no 0 | - | Blue, he looks just like a lake. A fisherman packs his rod and follows him.
# nigel-nextplease#0 | trap | g-30 | m-1
! Will you pay for my form and all the stamps it needs? |  |
> yes 2 | g-20 m-2 | Nigel's form came back with a bill. The bill has a form, too.
> no 0 | g-10 | People see a long line and join it, to be safe. Nobody buys anything today.
# nigel-nextplease#1 | ask | w-4 p2 | p-2
! They need a tree for the paper. May I have a new form? |  |
> no 0 | - | Everybody behind him in the line gets fins as well. Some have already swum away.
# nigel-nextplease#2 | tempt | g40 | m1
! Shall I sell you my wings and keep walking? | Sold! Who needs the sky? I don't. Really. | You are right. I keep them in the box, and look at them on Sundays.
> yes 3 | m-14 | Nigel stands at the window in his twelve shoes and watches the butterflies. He does not wave.
> no 0 | g12 | He sells the twelve new shoes instead. The market gets a coin for every foot.
# nigel-nextplease#3 | both | g40 m-3 | m2 g-20
! They'll pay you and wait for ages. May I open a wing office here? |  |
> yes 3 | m1 | A cow has filled in Nigel's form for wings. She wrote "moo" on every line. It was accepted.
> no 0 | - | Nobody has to wait, and all are glad. Only the cow had paid, and she wants it back.
# sylvester-rentfree#0 | tempt | g40 | m1
! Shall I charge the birds rent and share it with you? | They have paid! With their winter nuts. |
> yes 3 | m-12 | Two bird families could not pay the oak. They sing in the next kingdom now, and very well.
> no 0 | b4 | The birds sing above your cabbages. Then they eat the worm, and all his friends.
# sylvester-rentfree#1 | both | m2 | w4 m-1
! He eats beetles in your woodpile. May I send him away? | He packs his hammer. My nose says thank you. |
> yes 3 | w-5 | The beetles have opened a restaurant in the woodpile. The woodpecker sends his regards.
> no 0 | - | The woodpecker stays and eats the beetles. Your woodpile has stopped itching.
# sylvester-rentfree#2 | ask | g-20 m3 | m-2
! Will you buy the owl a pillow to hoot into? | It says hoo in there. Very softly. It sounds like a cake. |
> no 0 | b4 | It helps. The owl keeps quiet, and the cook finds nuts for a whole cake.
# sylvester-rentfree#3 | ask | b-5 m1 | m-3
! They'll need food. May they live with you this autumn? |  |
> yes 5 | g30 | Sylvester's birds have cleaned the hall. They found a ring in it, and three old sandwiches.
> no 0 | w5 | For knitting he needs only two. He shakes the rest down into your yard.
# ursula-halfawake#0 | both | w-6 m2 | w5 m-1
! Grroah! (You'll miss the firewood. May the forest stay quiet until spring?) |  |
> no 2 | b-3 | Ursula the bear cannot sleep. She ate the lunch of all the woodcutters, and the baskets.
> no 0 | - | The woodcutters go on next to her bed. They try to chop on tiptoe.
# ursula-halfawake#1 | gift | b8 | m-1
! Grroah! (There's enough soup for a crowd. Would you like some?) |  |
> no 0 | b-4 | Ursula walks into your pantry with her eyes shut, and cooks for thirty more.
# ursula-halfawake#2 | both | m3 g-30 | g10 m-2
! Mrrf! (The whole market will sleep and you'll lose money. Will you read her doll a story?) |  |
> no 0 | - | The market stays awake and sells. But everybody who walks past her yawns.
# ursula-halfawake#3 | risk | m1 | m-2
! GROAH! (It's midnight and she's as heavy as a barn. May she dance with everyone?) | (The whole town dances. The plates dance, too.) |
> yes 1 60% | p2 m1 | You let Ursula the bear dance at midnight. A family heard it and loved it. They live here now!
> yes 1 40% | w-8 | You let Ursula the bear dance at midnight. She danced on the bridge, and it broke.
> no 0 | w5 | She falls into bed. The bump shakes every dry branch out of the forest.
# peregrine-gulp#0 | ask | w-5 p1 | p-2
! Mrrrk! (Will you use your planks to build him a landing place?) |  |
> yes 4 | g30 | Peregrine's guests arrive wet to the knees. They all buy dry socks at our market.
> no 0 | - | He cannot land, so he flies on. Some people from your town are still in his beak.
# peregrine-gulp#1 | ask | b-5 g20 p1 | p-2
! Mrrk! (The passengers pay for their trip. May they have some bread?) |  |
> no 0 | - | The hungry guests get off at the next kingdom and stay there. It has a bakery.
# peregrine-gulp#2 | trap | g20 | m-1
! Mrrrk! (They'll pay, but his beak won't shut. May he try flying them across?) |  |
> yes 1 | g-50 m-3 | Peregrine sneezed over the bay. The band swam home, but the trumpets did not.
> no 0 | g15 | The band must wait until it is dry. They play at your market, and the stalls sell out.
# peregrine-gulp#3 | tempt | g40 | m-1
! Mrrk! (He'll pay good rent but take up every seat. May he live in the beak?) |  |
> yes 3 | m-14 | Nobody can cross the bay now. The man in Peregrine's beak has hung up a sign: PRIVATE.
> no 0 | w3 | The man runs off with a red face. The shelf stays, and it is good oak.
# olga-headfirst#0 | ask | w-4 m2 | m-2
! Mmmf! (She likes to hide her head. May she dig a hole in your wooden floor?) |  |
> yes 2 | m1 | The tax man fell into Olga's hole in the floor. They are both very shy down there.
> no 0 | b-3 | She feels her way out and finds a hole herself. It is the top of the flour barrel.
# olga-headfirst#1 | risk | b-3 | m-1
! Mmmf! (You'll lose carrots for dinner. May she dig in the carrot bed for more gold?) | (She is in, up to the knees. Carrots fly out.) |
> yes 2 50% | g60 | You let Olga dig up the carrot bed. She came up with a pot of gold on her head!
> yes 2 50% | b-4 | You let Olga dig up the carrot bed. She found no gold. Now all our carrots are gone.
> no 0 | b4 | The carrots next door like the warmth. They come up early to see who it is.
# olga-headfirst#2 | trap | m2 | m1
! Mmmf! (Nobody is watching the toll gate. May they play until Sunday?) | (She counts. She has only got to six. It is a big number.) | (Then she stops at six. One guard climbs out of the cake.)
> yes 2 | g-50 m-2 | The guards hid so well that the toll gate stood open for days. Even the goats went through.
> no 0 | g20 | They all go back to the toll gate. A merchant on tiptoe turns red, and pays.
# olga-headfirst#3 | gift | m3 | m-2
! Mmmf! (Will you smile when she looks up?) |  |
> no 0 | b-3 | It was the sand from the icy steps. The man with the eggs finds that out at once.
# twinkle-and-sons#0 | ask | b-5 p1 | m-2
! Blink! (Their sign offers hungry travellers free soup. May they shine at your gate?) |  |
> yes 3 | w6 | A man who came for the free soup is a woodcutter. He pays for every plate with a log.
> no 2 | p-2 | No firefly shines at our gate. Some people took a walk in the dark and came home to the wrong town.
# twinkle-and-sons#1 | ask | b-8 p4 | p-3
! Blink! (May the wedding guests stay and eat?) |  |
> no 0 | - | The wedding dances on to the next town, and some of our people dance along behind it.
# twinkle-and-sons#2 | risk | p2 | p-2
! Blink! (He mixes up left and right. May he lead the lights just once?) |  |
> yes 2 55% | p3 | You let the smallest firefly lead. He went the wrong way and found a lost family. They live here now!
> yes 2 45% | w-8 | You let the smallest firefly lead. He went the wrong way. Our wood cart followed him into the pond.
> no 0 | - | He is so far behind that the people who follow him have lost sight of the town.
# twinkle-and-sons#3 | both | m3 | m1 g-20
! BLINK! (Your tax letters will use that spelling. Do you want to keep it?) |  | (They buy a new K and try again. Now it says SOUP.)
> yes 3 | g-30 | All the tax letters from King Kign came back. Nobody here knows a man of that name.
> no 0 | - | The K was on your bill. So were the S, the O, the U and the P. How the town laughs!
# the-plop-family#0 | both | w-5 p3 | b4 p-2
! We hate getting wet! May we burn your logs to dry by the fire? |  | Out again, children. Onto the beans, one after the other!
> no 0 | - | The beans drink and grow. The gardener and his boy have had enough wet socks, and go.
# the-plop-family#1 | ask | b-5 | m-2
! Steam will carry us home but spoil your dinner. May we sit on your hot stove? |  |
> yes 4 | b8 | The Plop family rained on your beans to say thank you. The beans look into the first floor.
> no 0 | w-4 | The Plops hop up every single step. The stairs are wet through, and begin to bend.
# the-plop-family#2 | both | b3 m-3 | m1 b-3
! You'd never see the sun again. May we rain on your fields every day? |  | Then we wait. The fields look up at us with dry mouths.
> no 0 | - | The people lie in the sun and smile. The cabbages lie in the sun, too, and do not.
# the-plop-family#3 | both | w6 m-2 | m1 w-4
! Nobody could light a fire here. May she stay a snowflake? | Nobody breathe on her! And please put on a second coat. |
> no 0 | - | All the fires in town may burn again. People pull up their chairs and throw on a log.
# yannick-softstep#0 | ask | b-6 m3 | m-3
! Will you give a party, and let me come? I eat as much as a village. | I will be so careful! I will put on my small feet. |
> no 0 | b-4 | With every thud the loaves hop on the baker's shelf. At the last one they jump.
# yannick-softstep#1 | ask | w-7 p1 | p-3
! May I have wood to mend the house I stepped on? |  |
> yes 5 | p3 | The house that Yannick built is as tall as he is. A new family lives on every floor.
> no 0 | - | The family rolls up its house, takes it under one arm and moves away.
# yannick-softstep#2 | both | m3 b-6 | b2 m-1
! I'd squash some cabbages meant for dinner. Shall I stamp a road to school? |  |
> yes 4 | w3 | The wood carts love Yannick's stamped road. Only the frogs complain about the noise.
> no 0 | - | The cabbages stay round. The children walk around them, the long way, with long faces.
# yannick-softstep#3 | gift | w5 p2 | p-2
! He's brought you a cart of wood. May he stay for tea? |  |
> no 0 | - | The shoemaker turns his cart round. He and his son will live where one gets tea.
# zacharias-zapp#0 | risk | p1 | p-1
! May I stand beside your house to catch the lightning? |  |
> yes 3 65% | b6 | You let Zacharias stand next to your house. Lightning hit him and made toast of our bread. It is very good!
> yes 3 35% | w-9 | You let Zacharias stand next to your house. Lightning missed him and hit the woodshed. He is hurt.
> no 0 | - | His neighbour had just come up to say hello. He is moving away, with very curly hair.
# zacharias-zapp#1 | trap | w3 | m1
! It'll warm the hall and save lots of wood. Shall I hang it up? |  | Then I read in bed with it. My wife wears a pot.
? w9 m2 | -
> yes 2 | w-10 m-3 | The lightning in the jar wanted to go home. It went straight up, through three floors.
> no 2 | w6 | The lightning in Zacharias's jar went home at night, through his own roof. The planks came down in your yard.
# zacharias-zapp#2 | both | b6 w-5 m1 | b-4 m1
! The storm will tear planks off your roofs. Shall we bang pots to call it? |  |
> no 0 | - | No storm comes. The roofs are very glad about it, and the beans are not.
# zacharias-zapp#3 | trap | m1 | m-1
! May I borrow your crown until the next storm? | It fits! Do you hear that rumble, too? |
> yes 2 | g-50 m-1 | Lightning hit Zacharias while he wore the king's crown. It is a very flat crown now.
> no 0 | b-3 | He puts it on as it is, with the soup in it. That was lunch for the whole guard.
# violet-freshair#0 | trap | g-30 | m1
! Everyone will follow you! Keep the peg on. Will you buy my perfume? |  |
? g-30 m5 | -
> yes 1 | m-4 | The king has put on Violet's perfume. The cows follow him now, and nobody else does.
> no 0 | b-4 | Violet pulls the cork out of her bottle. The cook throws away the whole lunch.
# violet-freshair#1 | ask | g-20 m3 | m-3
! It is a long story, and the people with the taxes will not wait. Will you stay until I finish? | ...ey. Thank you! That was my first whole one! |
> no 0 | b-4 | "...ves the pantry door open," she wanted to say. The mice know it already.
# violet-freshair#2 | tempt | g40 | m-1
! Your guards cry a little, but I'll save you gold. May I live by your treasure room? |  |
> yes 2 | p-3 m-9 | The treasure guards have left, with pegs on their noses. They guard roses now, far away.
> no 0 | g15 | She says it on the stairs. A seventh thief drops his sack and jumps out of the window.
# violet-freshair#3 | ask | g-30 | p-2
! It took ten years and all my money. Will you pay for the first bottles? |  |
> yes 4 | g50 | Violet's perfume of nothing is sold out. The fish sellers bought it all, and we all cheered.
> no 0 | - | Then she puts on the old one. The street is empty, and some people are still running.
# pippin-wingpack#0 | ask | g-20 m3 | m-2
! Chirp! (You'll need to buy guests new hats. May she nest above your door?) |  |
> no 2 | b-4 | Pippin the swallow has not moved in above your door. The flies have, and they do not miss one meal.
# pippin-wingpack#1 | ask | g-20 m2 | m-1
! Chirp! (Will you buy her a silk ribbon for her nest?) |  |
> no 0 | b4 | The mice see a nest with cat hair in it. They have moved out of the pantry.
# pippin-wingpack#2 | both | p2 m-2 | m1 p-1
! Chirp! (Her sister plays at four every morning. May both birds stay?) |  | Chirp. (They move into the church tower. Now only the priest is awake.)
> yes 4 | b4 | Everybody gets up at four now, because of the harp. The baker has never baked so much.
> no 0 | - | The town sleeps well again. The bell ringer has moved out, with cotton in his ears.
# bramwell-budwake#0 | risk | m1 | m-1
! This bell wakes everything in the garden. May I ring it? |  |
> yes 2 60% | b7 | You let Bramwell ring his bell in the garden. The cherry tree woke up, too. It is full of cherries!
> yes 2 40% | m-4 | You let Bramwell ring his bell in the garden. The wasps woke up, too. They are very cross.
> no 3 | b5 | Bramwell did not ring his bell, so the tulips slept on. So did the slugs, and the salad is still whole.
# bramwell-budwake#1 | ask | g-20 m2 | b-4 m-1
! Will you buy the daisy a pillow so the worms can sleep? |  |
> no 0 | - | The worms hum, but they have packed their bags. Without worms the beans stay small.
# bramwell-budwake#2 | tempt | g50 | m1
! The bees look worried. Shall I pick every flower and sell them for you? | It smells like sunshine! The meadow looks a bit bald. | Then they stay. The bees have ordered all of them.
> yes 3 | b-9 m-7 | No flowers, no honey. The bees have sent the king a short and pointed letter.
> no 3 | b6 | Bramwell left all the flowers in the meadow. The bees have put a pot of honey at the castle door.
# mavis-breezeweaver#0 | risk | m1 | m-1
! Your tower roof is a little loose. May I tie my biggest kite to it? |  |
> yes 2 60% | g40 | You let Mavis tie her big kite to your tower. People came from far away to see it, and paid well!
> yes 2 40% | w-8 | You let Mavis tie her big kite to your tower. The kite flew away with the tower roof!
> no 0 | b-3 | Mavis flies her kite low over your garden now. It has pulled out a row of carrots.
# mavis-breezeweaver#1 | ask | g-20 | b-4 m-1
! He won't bake without an apron. Will you buy him another? |  |
> yes 2 | b6 | The baker's new apron is pink. People come for bread, look at him, and come again.
> no 0 | - | The baker still runs after his apron. The oven is cold, and so is breakfast.
# mavis-breezeweaver#2 | tempt | g50 | m2 g-5
! Anyone who can't pay must look down. May we sell tickets to see my kites? | Coins, please! And you there, eyes down! |
> yes 2 | m-14 | The poor children had no ticket for the rainbow. They drew one, and left out the king.
> no 0 | - | The whole town looks up and smiles. The king pays for the string.
`);

COURT_TEXTS.push(`
# nestor-nestwright#0 | ask | w-4 m1 | m-2
! May I have logs to build a palace for the sparrows? |  |
> yes 4 | b6 | The sparrows from Nestor's palace ate every beetle in the cabbages. They ate with napkins.
> no 0 | b-4 | The sparrows feel insulted. They meet in your cherry tree, and eat while they talk.
# nestor-nestwright#1 | trap | w-9 | m1
! People will have to wait for roofs. May I use your planks for the sparrows? |  |
> yes 3 | m-4 | It rains into the houses. From their wet beds the people can hear the sparrows' ball.
> no 2 | w5 | Nestor's sparrows built a ballroom of twigs on the chimney. It fell in, and now the stoves have dry wood.
# freya-frostjar#0 | ask | g-20 m3 | m-1
! Will you buy a chilly scoop of January snow? |  |
> no 0 | b-4 | By noon the butter has run off the plate, too. A little snow would have stopped it.
# freya-frostjar#1 | both | b7 m-2 | m2 b-2
! Shall I give the baker my last jar of snow instead? |  | Then it goes on hot little heads. "Ahh", they say. All of them.
> no 0 | - | The baker's pies are hot as well. They have run over the edge of the table.
# freya-frostjar#2 | tempt | g40 | m1
! May I sell this water as magic dew that makes you young? | Bottled and sold! One lady took nine. |
> yes 3 | g-30 m-9 | A lady washed in Freya's magic dew for three days. She still has her old face, and it is angry.
> no 0 | w-4 | She opens all your windows, for the cold. The stoves have a very busy night.
# samson-sunshade#0 | ask | g-20 m2 | m-1
! Will you pay me to shade your guards with my umbrella? |  |
> no 2 | b-4 | The guards at the gate fell asleep in the sun. The cows walked in and chose their rooms.
# samson-sunshade#1 | ask | w-6 p2 | p-1
! May I have wood to build a bigger umbrella? |  |
> yes 3 | g30 | Half the market sits under Samson's umbrella now. People buy more when their noses do not burn.
> no 0 | - | One man hops out of the shade, down the street and over the hill. He cannot stop.
# samson-sunshade#2 | risk | g20 | m-1
! Going up is easy. Coming down is a surprise. May I sell rides? | Best view in the kingdom! Look, there goes the first one! |
> yes 2 60% | g40 m1 | You let Samson sell rides on his umbrella. People saw the sea from up there. They all paid twice!
> yes 2 40% | g-20 m-3 | You let Samson sell rides on his umbrella. It landed on all the clean washing. You had to pay for it.
> no 0 | b-3 | The cow was not heavy enough. Today the milk comes from above, if it comes.
# rosalie-berrychin#0 | tempt | b9 | m2
! The children can have the leaves. Shall I pick every berry for your tart? |  | Then the children and I will share. All our chins are purple.
> yes 2 | m-14 | The children found no berries in the forest. They have put a small, empty bowl at your door.
> no 2 | b5 | Rosalie and the children could not eat all the berries. There is jam at your door, with purple fingerprints.
# rosalie-berrychin#1 | risk | b-3 | m-1
! The bear has nice manners for his size. May we share the pie outside with everyone? | Come on, all of you! Sit down slowly, please. |
> yes 1 60% | b7 m2 | You let Rosalie share her pie outside. The bear came back with honey for all. He washed his spoon!
> yes 1 40% | m-4 | You let Rosalie share her pie outside. The wasps came, too. The guests still hide under the table.
> no 0 | w5 | The bear runs after her, right through the trees. The woodcutters only pick them up.
# dorian-cricketbow#0 | both | m3 w-4 | w2 m-1
! Zing! (Nobody will chop wood tomorrow. May he play here all night?) |  |
> no 0 | - | The town sleeps at night and chops wood by day. It is very quiet, and a bit dull.
# dorian-cricketbow#1 | ask | w-4 | p-1
! Zing! (May they have wood for a roof over their bush?) |  |
> yes 3 | g40 | Fifty crickets play under their new roof every night. The hat for the coins had to be a bucket.
> no 0 | - | The man who turns their pages does not fit under a cabbage. He has gone abroad.
# dorian-cricketbow#2 | trap | g10 | m1
! Zing! (They're loud and know one word. Shall he let them join the concert?) | CROAK-ZING! (Somebody has fainted. He takes it as praise.) |
> yes 2 | g-40 m-4 | The frog choir sang its one word until morning. The guests want their coins back, and cotton.
> no 2 | g20 | The frogs shout in the moat all night. Everybody goes to Dorian's concert, because there one cannot hear them.
# joris-leafbrush#0 | both | m3 w-4 | w3 m-2
! Without paint your wooden doors will rot in the rain. May I use your red paint? | Bless you! Those oaks will be crimson by supper! |
> no 0 | - | The doors keep their paint, and no board rots. The oak feels silly, and it shows.
# joris-leafbrush#1 | ask | b-2 m2 | w-3 m-1
! May he have nuts from your pantry to calm him down? |  |
> no 0 | - | The orange squirrel has no more branches to throw. Now he throws your roof planks.
# joris-leafbrush#2 | risk | m1 | m-1
! Birds are fussy about colours. Shall I paint the last tree purple? |  |
> yes 3 60% | g40 | You let Joris paint the last tree purple. People come from far away to see it, and they pay!
> yes 3 40% | m-5 | You let Joris paint the last tree purple. The birds do not like it. They sit on our clean washing.
> no 0 | b-3 | It takes all your butter. The tree is not gold, but every dog in town licks it.
# hilda-ciderpress#0 | ask | w-5 m3 | b-4
! My kettle needs plenty of wood. May I make warm cider for the town? |  | Then they stay up there. They have begun to smell, and to roll.
> no 0 | - | In the evening they all roll off, into the pond. A winter of apple cake swims away.
# hilda-ciderpress#1 | trap | m2 | m-1
! They're on duty until six. May I give your guards a cask of cider? | They hug a pillar already. How sweet! |
> yes 1 | g-50 m-2 | The guards drank Hilda's cider and hugged a thief. He left with your treasure, and in tears.
> no 0 | b6 | The dough has had one drop of it. It sings, and it has reached the ceiling.
# hilda-ciderpress#2 | ask | w-7 b9 m1 | b-3
! It'll take lots of firewood. May we bake the apple right there? |  |
> no 0 | - | On the way it rolled over the baker's table. The bread is very thin today.
# otis-quillbasket#0 | ask | b-3 m1 | m-2
! Snff! (The apples were meant for your lunch. May he keep them?) |  |
> yes 4 | b6 | Otis the hedgehog has paid for his apples. There is not one slug left in the salad.
> no 3 | b-5 | Otis the hedgehog stays away from the garden now. The slugs have heard it, and the salad has, too.
# otis-quillbasket#1 | gift | g10 m2 | m-1
! Snff! (You get any coins he finds. May he rake leaves behind your throne for bedding?) |  |
> no 0 | g-8 | The rest of the curtain comes down behind him. The tailor writes a bill.
# otis-quillbasket#2 | tempt | g50 | m2
! Snff! (It looks like a poor worker's purse. Is it yours?) | Snff? (He shakes it loose. He looks at you for a long time.) | Snff! (He trots off to find the owner, nose up.)
> yes 2 | m-14 | The old washerwoman looks for her purse everywhere. She asked the king to look, too.
> no 2 | g12 | Otis gave the old washerwoman her purse back. Now she washes the king's shirts and will not take a coin.
# corvus-strawhat#0 | both | m2 b-4 | b3 m-1
! The crows might eat your peas. May I sit down for the first time? |  |
> no 0 | - | The crows wave back from the other side of the fence. Not one pea is missing.
# corvus-strawhat#1 | tempt | g40 | m1
! I never ask where she gets them. May we sell the buttons? | The shop is open! The crow counts the change. | The crow puts them all back. It takes her a week.
> yes 3 | m-14 | Half the town holds up its trousers by hand. The crow of Corvus has been very busy.
> no 5 | g18 | The crow of Corvus brought back the last button. With both hands free, people carry more to market.
# chilly-puddlefoot#0 | gift | b4 p1 | p-2
! I'll keep your milk cold. May I stand in your cellar away from the fire? |  |
> no 0 | - | An open window, in this cold! The people in the next room cough, pack and go south.
# chilly-puddlefoot#1 | ask | g-20 p2 | p-2
! Will you buy my wife a scarf? |  |
> no 0 | - | The scarf maker and his sister have seen it. They are packing up all their scarves.
# chilly-puddlefoot#2 | ask | b-3 | m-1
! May I have the biggest carrot from your soup for a nose? |  |
> yes 3 | b8 | With his long new nose Chilly the snowman smelled a lost cheese. It is as big as a wheel.
> no 0 | b3 | With every sneeze the cellar gets colder. The milk has never kept for so long.
# signe-woolknot#0 | trap | m1 | m1
! May I tie it tightly round your gate on market day? | The gate looks so cosy! Does it open? Oh. No. |
> yes 1 | b-9 m-3 | Signe's scarf held the gate shut for days. The bread carts stood outside, and so did the birds.
> no 3 | g20 | In Signe's scarf the fountain did not freeze. The whole valley comes for water, and buys something on the way.
# signe-woolknot#1 | both | w4 m-1 | m2 w-3
! They can't chop wood like that. Shall I cut the scarf? | Snip! Six people go to the forest. One of them waves back. |
> no 0 | - | The woodcutters are still in one scarf, and they laugh. The woodpile gets low.
# signe-woolknot#2 | ask | g-30 m3 | m-1
! Will you buy woolly hats for all your guards? |  |
> no 3 | w-4 | A guard had such cold ears that he sat down in the fire place. He burned your best bench.
# tobias-iciclebell#0 | risk | m2 | m-1
! The icicles on your roof are a little loose. May I play a tune on them? |  |
> yes 1 65% | g30 | You let Tobias play music on your icicles. It was beautiful! People threw coins.
> yes 1 35% | w-8 m-1 | You let Tobias play music on your icicles. The biggest one fell down and broke the wooden porch.
> no 2 60% | w-5 | You did not let Tobias play on your icicles. They fell down alone, and one broke the wooden porch.
> no 2 40% | g12 | You did not let Tobias play on your icicles. They fell at night, and it was music! People threw coins.
# tobias-iciclebell#1 | both | m3 w-5 | w2 m-1
! The ice will strain your wooden beams. May I pour water over your roof tonight? |  |
> no 0 | - | The old beams stay dry and sigh with relief. That is the lowest note of all.
# soren-sledrunner#0 | risk | g20 | m-1
! I'll earn you money on the trip. May I take your letters downhill by sled? |  |
> yes 2 60% | g30 m1 | You let Soren take the mail down the hill by sled. He was so fast! People paid extra for it.
> yes 2 40% | g-50 m-1 | You let Soren take the mail down the hill by sled. He missed a corner. All the letters are in the river.
> no 3 | g-12 | Soren came down the hill on his knees, with all the mail. The bill "Pay before Monday" arrived on Thursday.
# soren-sledrunner#1 | ask | g-20 m1 | b-5 m-1
! Will you buy a proper brake for my sled? |  | No problem! The baker's wall stops me very well.
> no 0 | - | The baker's wall stops Soren again. This time the rolls leave by the window.
# soren-sledrunner#2 | ask | b-4 g40 | p-1
! They'll eat lots of food. May I hire goats to pull us uphill? |  |
> no 0 | - | One man pushes the sled to the top, looks at it once more and walks on.
# penelope-halfprice#0 | trap | g-30 | m1
! There's fine wood in that boat! Will you buy the lot at half price? |  |
? g-30 w8 | -
> yes 2 | m-4 | The king sat down on Penelope's half chair. The other half of the king sat on the floor.
> no 0 | g12 | She sets up her stall in the market and pays the fee. Half now, and half after lunch.
# penelope-halfprice#1 | ask | w-9 | p-1
! You build the other half with your wood. Shall we make a deal? |  |
> yes 4 | g30 p3 | Penelope's bridge has two halves now. People come over from the other side, and some stay.
> no 0 | - | One man was already waiting in the middle. He swims on, to the other side.
# penelope-halfprice#2 | tempt | g40 | m1
! I'll share the money with you. Will you send him away? | Good! He looked back only once. Well, twice. | Then we both stay half rich. He did say hello nicely.
> yes 2 | m-12 | The man with the other halves stands in the rain, under half an umbrella. Everybody saw it.
> no 2 | g18 | People buy half a boat from Penelope and the other half at the next stall. Both stalls pay the full fee.
# penelope-halfprice#3 | ask | b-7 p4 | p-3
! Our guests will need bread. May we marry in your hall? |  |
> yes 5 | g20 | Penelope and her husband have invented the whole chair. People stand in line for it.
> no 0 | - | The priest, the singer and the flower girl go. They want a king who likes weddings.
# justus-evenpan#0 | ask | g-20 p2 | p-2
! I weigh pigs, but nobody weighs me! Will you lift me and pay the doctor? | More than a pig? Less? ...And was that crack your back? |
> no 0 | - | Nobody needs the doctor. He and his nurse move to a town with bad backs.
# justus-evenpan#1 | tempt | g40 | m2 g-10
! Every mistake earns YOU money. Shall I leave my scales like this? | Then I lean to your side. Please do not look at my face. | They share a plum and are friends again. I have the stone.
> yes 3 | m-14 | An old woman weighed her eggs at home. Now the market talks about the king and his thumb.
> no 0 | - | Now he weighs fairly. The market smiles, and the king pays the real price for his ham.
# justus-evenpan#2 | both | b6 m-2 | m2 b-4
! My weight sets the size of every loaf. They'll be tiny. Will you weigh me today? | Small loaves, then! You are five Justus, by the way. | Then I eat well first. The people will thank my belly.
> no 0 | - | He is round again, and so is every loaf in town. The flour sack is not.
# justus-evenpan#3 | gift | g20 p1 | p-1
! Everyone could see your tax man weighs fairly. May the new scale stand here? |  |
> no 0 | - | The man he said it to is not a pig farmer. He has left the kingdom.
# barry-lightbreeze#0 | risk | m1 | m-1
! I want to blow harder. May I practise on all the hats in here? | Fffff! One is on the roof. My best one so far! |
> yes 2 60% | b8 | You let Barry the wind practise on your hats. He is strong now! The mill turns fast and makes more bread.
> yes 2 40% | g-40 m-1 | You let Barry the wind practise on your hats. They all flew away. You must pay to get them back.
> no 2 | b-4 | Barry the wind may not practise on hats, so he stays small. The mill turns once before lunch and once after.
# barry-lightbreeze#1 | both | b-5 m2 | b3 m-1
! The mill will stop making flour. May I have a day off? |  |
> yes 2 | b4 | After his day off Barry the wind came to work early. He even blew around the corners.
> no 0 | - | The mill turns, and there is flour. It comes out with a sigh.
# barry-lightbreeze#2 | ask | g-30 p1 | w-7 p-1
! Will you pay me to stay here as your little wind? |  |
> yes 5 | b6 | The big storm came by. Barry, the small wind at the mill, told it to wipe its feet and go.
> no 0 | - | The crown stays on. The woodshed flies off, and so does the man who held on to it.
# ramona-redvelvet#0 | both | g30 p-2 | p1 g-10
! People love the actors, but we'd save money. Shall I play every part? |  |
> no 0 | - | The actors stay, and a new one comes. They all want wages, even the one who is a tree.
# ramona-redvelvet#1 | ask | g-20 m2 | m-3
! Darling, shall we stop the play and give everyone their money back? |  |
> no 1 | g-15 | They found the stage king under Ramona the curtain, after the play. He wants to be paid for every hour of it.
# ramona-redvelvet#2 | trap | g20 | m-1
! Your balcony creaks a bit. May we perform the scene there? | I shall hang from it and sigh. Somebody is pushing! |
> yes 1 | w-9 m-3 | The love scene ended one floor lower. The horse is fine. The balcony is not.
> no 0 | g20 | A horse on a ladder! Everybody pays to see it, and the clever ones pay twice.
# ramona-redvelvet#3 | gift | g20 p1 | p-1
! You'll get her first earnings. Shall I teach her to be a stage curtain? |  |
> no 0 | - | The little one packs her ducks and leaves. The man from the bathhouse goes after her.
# dreadmore-of-page-nine#0 | both | p2 g-20 | g10 p-1
! My book ends too soon. You'll have to pay readers back. Will you hide me? |  |
> no 0 | - | The readers pay to look for him. One of them has looked so long that he is gone, too.
# dreadmore-of-page-nine#1 | trap | m2 | m1
! Shall I tie the other guards to chairs too? | Ha ha ha! Hem. They ask if they may have cushions. |
> yes 1 | w-10 m-2 | All the guards sat tied to their chairs, so nobody watched the gate. The beavers have it now.
> no 0 | w-2 | He takes one proud step, and then he takes the tea table with him.
# dreadmore-of-page-nine#2 | gift | m3 | m-1
! May I keep stealing buttons and sewing them back on? |  |
> no 2 | b-3 | Dreadmore sews no more, and the buttons are loose again. The baker had to look for his in every loaf.
# dreadmore-of-page-nine#3 | both | g30 p-1 | p2 g-20
! Your children will miss me. Shall I go back into my book? |  |
> no 0 | - | People move here to be frowned at. The library must buy a book with a whole page nine.
# savonia-slipaway#0 | trap | m1 | m-1
! Will you hug me here at the top of the stairs? | Whoops! ...Your Majesty? Hello? Down there? |
> yes 1 | w-8 m-2 | The king hugged the soap and took all the stairs at once. We need new stairs, and a softer king.
> no 1 | g15 | The man who slipped on Savonia the soap has stopped at last. It was right in front of the tax office.
# savonia-slipaway#1 | ask | w-5 m3 | m-1
! We'll need wood to heat lots of water. May I wash the whole street? |  |
> yes 2 | m1 | Savonia the soap has washed the whole street. Two men found out that they are blond.
> no 0 | g10 | The miller shows everybody his one clean knee. Now they all want one, and pay for it.
# savonia-slipaway#2 | both | m3 g-30 | g20 m-1
! We'd lose the money rich guests would pay. Shall I wash one last dirty boy? | There was a carrot in his left ear! It has leaves! |
> no 0 | - | The rich guests get the soap and pay well. They leave the darkest ring in the tub.
# savonia-slipaway#3 | risk | g10 | m-1
! The ground will get slippery. May we wash the market square? |  |
> yes 1 60% | g20 m2 | You let the four soaps wash the market square. It is so clean! People come to look, and they buy more.
> yes 1 40% | b-8 m-1 | You let the four soaps wash the market square. It got too smooth. The food slid into the river.
> no 0 | g10 | The whole market comes to judge. Everybody sniffs four times and then buys a towel.
`);

COURT_TEXTS.push(`
# winifred-flue#0 | both | w7 m-2 | m1 w-4
! You'd save wood but everyone would freeze. Shall I stop smoking? | Koff! One small fire a day. Please keep your hat on. | Koff! Good! Then throw on a really big log.
> no 0 | - | And another one. The house is warm and happy, and nobody can find the bench.
# winifred-flue#1 | ask | b-5 | p-2
! The boat won't bring fish for dinner. May it take me to the sea? |  |
> yes 5 | b9 | Winifred the chimney is back from the sea. She has rosy bricks, and a net full of fish in her.
> no 0 | - | She coughs all night. The people from upstairs have gone to the sea instead of her.
# winifred-flue#2 | ask | b-4 p1 | p-2
! I can't smoke with him there. No hot soup for dinner! May he stay? |  |
> yes 5 | p2 | Winifred's stork has said thank you. He left a small, loud present at two different doors.
> no 0 | - | The stork flies off, very cross. A young couple runs after him with an empty cradle.
# winifred-flue#3 | gift | b7 | m-1
! May I start smoking again to smoke your hams? |  |
> no 0 | b-4 | It is nobody's. The hams wait without smoke, and the flies do not wait at all.
# big-why#0 | tempt | g40 | m1 g-20
! You could save his wages. Shall my teacher stay home? | Why did you say yes? Nobody? Is nobody here to tell me? | Then he comes back! Why? Because! Ha!
> yes 4 | m-14 | The children have no teacher now. They took their questions to a goat, and it ate them.
> no 0 | - | The children cheer. The teacher wants his wages, and something extra for every "why".
# big-why#1 | both | m3 g-30 | g10 m-2
! The rich merchant will leave with his gold. May I ask you forty more questions? |  |
> no 0 | - | The merchant gets his turn at last. He pays, and he does not ask one single thing.
# big-why#2 | trap | g-20 | m-1
! I know everything now! Will you pay me to be the new teacher? |  |
? g-20 m4 | -
> yes 3 | g-30 m-2 | Big Why's class knows only one answer. Now people pay their taxes with the word "Tuesday".
> no 3 | g18 | The old teacher stays, not Big Why. His class can count now, and found a mistake in the tax book. For you!
# milford-fiftyfeet#0 | both | p3 g-20 | g20 p-2
! Tap! (You'll lose the money visitors pay to see them. May he have his shoes back?) |  |
> no 0 | - | The tickets sell well. The shoemaker and his boy cannot look at it, and move away.
# milford-fiftyfeet#1 | risk | m1 | m-1
! Tap! (His boots are heavy. May he ask your guards to teach him to dance?) |  |
> yes 2 60% | m3 | You let Milford dance with your guards. They all learned it! People throw roses at them.
> yes 2 40% | g-40 m-1 | You let Milford dance with your guards. He stepped on their feet. You had to pay the doctor.
> no 0 | w-4 | The front turns left, and the back turns right. There was a table in the middle.
# milford-fiftyfeet#2 | ask | g-10 p2 | w-4
! Tap! (If he falls, the stairs go too. Will you pay the maids to find that lace?) |  |
> no 0 | - | The staircase goes with him, in the same small steps.
# milford-fiftyfeet#3 | tempt | b9 | m1
! Tap! (He's never washed his feet. May he make flour every day?) |  |
> yes 2 | m-14 | The new bread tastes of feet. At every table they guess which one it was.
> no 0 | w-4 | The floor is not so sure. It has a long row of small holes now.
# ferdinand-ting#0 | ask | g-20 p2 | p-2
! The cook drops plates every time. You'll pay for them. May I practise? |  |
> no 0 | - | The band is still waiting for his TING. Some of the players have left to look for one.
# ferdinand-ting#1 | tempt | g50 | m1
! The tickets cost a fortune. Shall we sell them? |  |
> yes 2 | g-30 m-12 | Everybody was asleep when Ferdinand's one note came. They want to hear it now, or be paid.
> no 2 | g15 | Ferdinand plays his two hours in the square. Nobody can sit still for so long, so they all go shopping.
# ferdinand-ting#2 | gift | p3 | p-2
! Will you hold my hand between the two notes? |  |
> no 0 | - | A couple thinks that it was the doorbell. They hurry home to open. Home is far away.
# ferdinand-ting#3 | tempt | w8 | m2
! He offers you a cart of wood. I'd like to stay. Must I go with him? | Oh. Then I go, and you will miss one thing. TING. | Then the last note is always for you. TING!
> yes 2 | m-14 | There is a small hole at the end of every song now. It is where Ferdinand's TING used to be.
> no 2 | g15 | The drummer could not have Ferdinand, so he comes to hear him. He pays for one seat, and one for the drum.
# herbert-the-weed#0 | both | p2 b-4 | b2 p-1
! I'll crowd out some peas meant for supper. May I stay and have a long name? |  |
> no 0 | - | The peas have room. The gardener thinks about every tomorrow, and gives up his job.
# herbert-the-weed#1 | ask | b-5 | m-1
! You'd lose your beans for dinner. May I take the bed and charge visitors to see me? |  |
> yes 3 | g50 | A lady wept in front of Herbert the weed. She has never seen such honest leaves.
> no 0 | g12 | Everybody who comes to see him must stop there. While they whisper, they pay the toll.
# herbert-the-weed#2 | trap | m1 | m-1
! They hardly push at all. May my cousins grow beside your carrots? |  |
> yes 3 | b-10 m-2 | Herbert's cousins have moved in with the carrots. The carrots have moved out.
> no 0 | b5 | The goat was awake this time. There are no cousins, and there is a lot of milk.
# herbert-the-weed#3 | both | b-4 p1 | b2 p-1
! There's water for me or the beans for your dinner. Will you water me? |  |
> yes 4 | b5 | Herbert the weed has a flower! A gardener fainted, stood up, and left all his beans as a gift.
> no 0 | - | The beans get the water. The gardener will not shout at a rare plant, so he leaves.
# crispin-nibbleleaf#0 | trap | w-5 | m1
! Munch! (He's looking at the wooden gate and your salad. May he keep eating?) |  |
> yes 1 | b-6 m-2 | Crispin has eaten all the salad in town. Then he ate the word "salad" on the sign.
> no 0 | w-4 | Crispin ate your "no", and he is still hungry. He eats the desk that you wrote it on.
# crispin-nibbleleaf#1 | ask | w-3 p2 | p-2
! Mmf! (Will you burn some logs and read to him until he sleeps?) |  |
> no 0 | - | He counts them aloud, all night. The people next door know the number now, and move.
# crispin-nibbleleaf#2 | ask | w-5 p2 | p-2
! Flap! (He fears heights. Will you build wider stairs with your planks?) |  |
> no 0 | - | It was the only way up to the attic. The people there have left through the roof.
# crispin-nibbleleaf#3 | gift | m3 g10 | m-2
! Flap! (Visitors will throw coins. May he show everyone in your hall how he flies?) |  |
> no 0 | b-4 | The guests find it lovely, with a little butter. Now they ask for more of them.
# noona-shadowhand#0 | ask | w-4 | p-1
! It'll burn your wood. May a guard walk round me all night with a torch? |  |
> yes 3 | b8 | Thanks to Noona's night hours the baker gets up on time. Until now he always guessed.
> no 0 | - | The night watchman does not know when to stop. He has walked on, over the hill.
# noona-shadowhand#1 | both | b5 m-2 | m2 b-5
! People love the extra lunches. Shall I have the cloud moved? | At last! Back to work, they say. They do not say it nicely. |
> no 0 | - | The town sits down to its sixth lunch. Only the pantry does not laugh.
# noona-shadowhand#2 | risk | g-20 | m-1
! Shall we bet some gold on the snail? | It's off! Well, it's turned its head. |
> yes 2 50% | g60 | You put gold on the snail in its race against the sun. The sun went to bed first. You won!
> yes 2 50% | m-2 | You put gold on the snail in its race against the sun. The snail stopped to eat a leaf. You lost.
> no 2 | b-4 | Nobody paid for the race, so Noona's snail did not run. It went into the lettuce instead, and there it won.
# noona-shadowhand#3 | ask | g-30 | m-1
! Will you buy a mirror so people can read me indoors? |  |
> yes 3 | w7 m1 | With Noona in the hall the ministers see how long they talk. Two of them chop wood now.
> no 1 | g-15 | There is no mirror for Noona, so the king came late to his own tax day. The people had waved and gone home.
# gertrude-cluckmoo#0 | risk | m1 | m-1
! Moo! (Please ignore the horns. May she sleep beside the hens on the top perch?) |  |
> yes 1 55% | b8 | You let Gertrude the cow sleep with the hens. In the morning she had laid a cheese!
> yes 1 45% | w-7 | You let Gertrude the cow sleep with the hens. She was too heavy. The hen house is broken.
> no 1 | b5 | Gertrude had to sleep in front of the hen house. The fox came, saw a hen with horns, and went home.
# gertrude-cluckmoo#1 | gift | m3 | m-1
! Cluck! (She's sure it has your nose. Will you be the turnip's uncle?) |  |
> no 0 | b-3 | Gertrude loves her turnip for two. To be fair, she sits on all the other ones as well.
# gertrude-cluckmoo#2 | ask | w-6 m2 | b-4 m-1
! Moo! (Nobody lays eggs on a flat roof. May she have wood to rebuild the hen house?) |  |
> no 0 | - | The house breathes in and out all night. Nobody can lay an egg on that.
# gertrude-cluckmoo#3 | both | b-3 m2 | b4 m-2
! Cluck! (Hens give no milk for breakfast. May she stay a hen?) |  |
> no 0 | - | There is milk again, and cheese. The hens look at it and say nothing.
# sir-roderick-underhorse#0 | ask | b-5 p2 | p-3
! We both eat like horses. May we stay here a while? |  |
> no 0 | - | Left is where the gate is. The stable boy and his family follow the horse.
# sir-roderick-underhorse#1 | tempt | g50 | m2
! I haven't asked him yet. Shall I sell you his golden cup cheaply? | He looks at me. He looks at the empty shelf. Oh dear. | Good. He drinks from it. After him, I may.
> yes 2 | m-14 | Sir Roderick's horse has turned to the wall. Not even an apple will turn him around.
> no 3 | g20 | Sir Roderick's horse still has his cup, and now he has won again. You get the coins. He has no pockets.
# sir-roderick-underhorse#2 | ask | w-3 p2 | p-1
! The smith needs wood for his fire. May my horse call him to fix my shoe? |  |
> no 0 | - | The smith's helper had put on his clean apron for it. He takes it to another town.
# sir-roderick-underhorse#3 | risk | m2 | m-2
! He always turns left towards the bakery. May he walk to town alone? |  |
> yes 1 65% | g30 | You let Sir Roderick's horse go to town alone. He came home with milk, a new hat and a lot of gold!
> yes 1 35% | b-8 | You let Sir Roderick's horse go to town alone. He went into the bakery and ate everything.
> no 1 | b5 | The baker had put a tray out for Sir Roderick's horse. The horse did not come, so he sent it up to you.
# tatiana-of-the-eleven-eyes#0 | trap | m1 | m-1
! I'll stand it in the dry straw. May I keep this candle? | Oh! There are stairs! And why does it smell of toast? |
> yes 1 | b-10 m-2 | There was a small fire in the cellar. All your potatoes are ready, and nobody is hungry.
> no 2 | b6 | Tatiana got no candle for the straw. It is dark and quiet down there, and the potatoes have had children.
# tatiana-of-the-eleven-eyes#1 | ask | g-30 p1 | p-2
! I need five pairs of glasses and a half. Will you pay for them? |  |
> yes 4 | b7 | With her new glasses Tatiana saw where the mice hide the cheese. They call it cheating.
> no 0 | - | The man with the glasses cries all the way out of town. His mother holds his hand.
# tatiana-of-the-eleven-eyes#2 | ask | w-5 p1 | p-2
! It'll cost you planks. Will you break open the floor to let them out? |  |
> yes 2 | b7 | Under the cellar floor they found Tatiana's sisters, and Grandfather's lost barrel of ham.
> no 0 | - | Now the floor knocks back all night. The maids who sleep in the cellar have moved out.
# tatiana-of-the-eleven-eyes#3 | gift | b6 p1 | p-1
! We'd love to keep our coats. May we go into the soup with our skins on? |  |
> no 0 | - | The kitchen boy cannot work like that. He has left the kingdom, walking backwards.
# grandma-fossil#0 | ask | w-5 p1 | p-2
! Your wooden bench looks rather weak. May I sit down, dear? |  |
> yes 3 | g30 | Schools come to see Grandma Fossil sit down. The children count her bones, and pay by the rib.
> no 0 | - | She stands in the door and talks about it. Some people leave by the window, for good.
# grandma-fossil#1 | risk | g-20 | m-1
! Will you pay someone to dig in that old mud? | Behind the hill, dear. It was a sea when I was a girl. |
> yes 3 50% | g60 | You paid men to dig in Grandma Fossil's mud. The shiny thing was gold!
> yes 3 50% | m-2 | You paid men to dig in Grandma Fossil's mud. There was only slime. Now your floor is dirty, too.
> no 3 | w6 | Nobody paid men to dig in Grandma Fossil's mud. The pigs did it for fun, and pulled out a very old, dry tree.
# grandma-fossil#2 | tempt | g50 | m1
! The museum will pay well, but I like walking. Will you sell my leg? | Well, dear. I still have a very good right one. | Then he brings it back. He wagged, and I wagged. Clack!
> yes 2 | m-14 | Grandma Fossil hops past the museum every day. She waves at her leg, and people cry.
> no 0 | b-4 | Now the dog has no bone at all. He goes to the kitchen and comes back with the ham.
# grandma-fossil#3 | trap | m1 | m-1
! May I lie down on the road to the mill? | Good night, dear. Mind the ice when it comes. | Then I stay awake, dear. Talk to me. But not about dogs.
> yes 2 | b-10 m-1 | Grandma Fossil sleeps on the road to the mill. The flour cart goes around, by way of the sea.
> no 2 | b6 | Grandma Fossil sits up at the mill and talks about teeth. The miller dares not go home, and grinds all night.
# upton-down#0 | trap | m1 | m1
! May I turn your hall upside down with everything in it? |  |
> yes 1 | w-9 m-2 | The hall is upside down. The tables are in pieces, and the king must climb up to his chair.
> no 0 | g15 | Everything falls out of his pockets. It has always done that, and he always wondered.
# upton-down#1 | ask | w-3 p2 | p-2
! I need a pot with lids at both ends. Will you give the barrel maker planks? |  |
> no 0 | - | The cooper has already drawn the pot. He and his brother look for a king who wants it.
# upton-down#2 | trap | w-9 | m-1
! All your stairs go down! Everyone will love this. May I use your wood to build stairs going up? |  | Then nobody can leave. More soup for all of us!
? w-9 m3 | -
> yes 2 | m-3 | The cellar has two stairs side by side now. The cook goes up the old one, to prove something.
> no 2 | w6 | Upton counted the cellar stairs again, head down. From there he saw a pile of planks that we had forgotten.
# upton-down#3 | risk | m1 | m-1
! Hold on to your trousers. Will you and your guests stand on your heads? |  |
> yes 1 60% | g50 | You stood on your head with all your guests. A lot of gold fell out of their pockets!
> yes 1 40% | m-4 | You stood on your head before all your guests. They saw your underpants. There are ducks on them.
> no 0 | g10 | A count tries it alone, behind the curtain. All his small change is still there.
# moritz-antlerby#0 | both | m3 g-20 | g10 m-1
! Rich aunts will run away with their money. May I wink at your guests? |  |
> no 0 | - | The rich aunts stay for cake and leave a tip. They find him very natural.
# moritz-antlerby#1 | ask | w-5 p1 | p-2
! May I have planks to frame her head beside mine? |  |
> yes 4 | g30 | Moritz and his wife argue on the wall every evening. The guests bring chairs, and pay.
> no 0 | - | Mrs Antlerby talks to him through the window, loudly. The people in that street moved.
# moritz-antlerby#2 | tempt | g40 | m1
! Shall I shake the money out of their pockets for you? | The left coat was rich. The uncle had only a bun. | You are right. A moose has his honour. So has the uncle.
> yes 1 | m-14 | The guests found their pockets empty. They keep their coats on now, and one hand on the bun.
> no 2 | g18 | At the castle even the moose keeps his hooves off your coat, people say. The rich guests have come back.
# moritz-antlerby#3 | gift | w5 m1 | m-1
! You'll save wood on torches. May my nose light your hall at night? |  |
> no 0 | w-4 | So the guards light a torch on every step. The woodpile gets smaller, and he reads on.
# lottie-underbed#0 | both | p2 g-20 | g10 p-1
! A sneeze could cost you gold. May I hide in your beard? |  |
> no 0 | - | Nobody sneezes on the guests, and they pay. The maid lifts the carpet, and she leaves.
# lottie-underbed#1 | trap | m1 | m1
! Tomorrow there could be hundreds of us! May we visit the kitchen? |  |
> yes 2 | b-7 m-3 | There is dust in the flour, and flour in the dust. The cook has baked both, to be safe.
> no 2 | g18 | Lottie's children need room to play under the king's bed. They have pushed out all the coins he ever dropped.
# lottie-underbed#2 | ask | g-10 m2 | m-2
! One cup is too dirty to slide on. Will you pay the maid to dust it? |  |
> no 2 | g-12 | Lottie's children slid down the king while a prince was here. The prince sneezed and took his gift home again.
# lottie-underbed#3 | both | m3 b-5 | b2 m-2
! The mice will eat bread while she's busy. May we have tea on Mondays? |  |
> no 0 | - | The maid chases the mice again, and the cheese is safe. She does it without a song.
# moira-the-moat#0 | ask | b-5 | p-2
! Your turnips for supper will float away. May I lie round your castle? |  |
> yes 4 | b9 | Moira the moat brought all her fish along. The cook catches supper from the kitchen window.
> no 0 | - | Some people leave for a castle with a real moat. They cannot sleep without frogs.
# moira-the-moat#1 | risk | b-2 | m-1
! He'll need food while he learns. Shall we teach him to growl at everyone? |  |
> yes 2 60% | g50 | You let Moira teach her crocodile to growl. A robber was so afraid that he dropped his bag of gold!
> yes 2 40% | m-4 | You let Moira teach her crocodile to growl. The postman is so afraid that he lives in a tree now.
> no 0 | g12 | Nobody has ever waved at the enemy before. They come in, buy a hat and go home.
# moira-the-moat#2 | both | g40 m-2 | m2 g-20
! Your children have just learnt to swim in me. Shall I go home to King Duncan? |  | Then I stay! I send his gold back, and add a little for the tears.
> no 0 | - | The little comes out of your purse. The children splash so much that nobody hears it.
# old-bedtime#0 | both | w6 m-2 | m1 w-3
! At eight all fires go out and games stop. May I stay? | Good. Brush your teeth first. Then a lovely long yawn. |
> no 0 | - | The town plays until midnight, and the fires burn with it. He looks at them, too.
# old-bedtime#1 | risk | m1 | m-1
! Shall I keep sending everyone to bed at eight? |  |
> yes 2 60% | b6 m1 | You let Old Bedtime send the town to sleep. The baker even bakes in his sleep. The rolls are good!
> yes 2 40% | b-9 | You let Old Bedtime send the town to sleep. One robber stayed awake. He emptied your kitchen.
> no 1 50% | b-5 | You did not let Old Bedtime go on. The robbers are awake again. One of them found your pantry.
> no 1 50% | g15 | You did not let Old Bedtime go on. Your guards are awake again. They caught a robber with gold!
# old-bedtime#2 | ask | m-1 | m-2
! Your children will stay up and shout. Shall I go back to Hugo? |  |
> yes 3 | g40 | King Hugo slept for two days. He has sent you a sledge of gold and a drawing of a bear.
> no 2 | b-4 | Old Bedtime sent King Hugo a yawn by mail. The postman caught it, then the miller, and then the baker.
# aurelia-holdfast#0 | both | m2 w-4 | w5 m-2
! When I fall they'll cut my tree down for firewood. Will you hold my hand? |  | Then I hold my own. That makes a knot. Hurry, please!
> no 0 | - | The woodcutters say that they can wait. They begin with the dry branches behind her.
# aurelia-holdfast#1 | both | m3 b-5 | b3 m-1
! The pickers will miss some apples for lunch. May I borrow their ladder to jump again? |  |
> no 0 | - | The apple pickers have their ladder, and the baskets fill up. It rains leaves on them.
# aurelia-holdfast#2 | trap | m1 | m1
! You'll have to tear out a law. May I spend winter pressed in your law book? |  |
> yes 3 | g-50 m-1 | The law about taxes is gone. There is a pretty leaf in its place, and nobody pays a leaf.
> no 3 | g20 | Nobody tore the long law out for Aurelia the leaf. A rich man has read it to the end, sighed and paid.
# sigrid-sealfast#0 | ask | b-4 | m-1
! Ow! (She wants fish for every meal. May she start stamping laws?) |  |
> yes 3 | g40 | People pay their taxes at once now. The letters have a real seal on them, and it looks at you.
> no 0 | g10 | Now it is a royal doormat. Guests pay a coin to wipe their feet on it.
# sigrid-sealfast#1 | both | m2 b-5 | b2 m-1
! Ow! (The guard likes it, but you can't reach your food. Shall it stay shut?) |  |
> no 0 | - | Sigrid peels the pantry door, too. The ham behind it is very glad to see everybody.
# sigrid-sealfast#2 | trap | b-2 | m1
! Ow! (The law gives the ants sugar meant for baking. Does their law count?) |  |
> yes 2 | b-9 m-1 | By law all the sugar belongs to the ants now. They came with a very small lawyer.
> no 0 | b-3 | The ants go home without a law. Each of them takes a crumb for the road.
# sigrid-sealfast#3 | tempt | g60 | m1
! Ow! (Whatever her mother stamps becomes yours. May she stamp things all over town?) |  |
> yes 2 | p-2 m-14 | Sigrid's mother has stamped a mill, a cow and a small boy. His family wants him back.
> no 2 | b5 | Sigrid's mother stamped no mill and no cow. The miller is so glad that he sent you a sack, all by himself.
`);

COURT_TEXTS.push(`
# lump-number-eleven#0 | gift | w4 p1 | p-2
! You'll save firewood. May I sit on your lap to keep you warm? |  |
> no 0 | - | Now one royal foot is warm. A couple with four cold ones moves to a warmer castle.
# lump-number-eleven#1 | risk | w-4 | m-1
! The machine eats wood and does what it likes. Will you use it to make me a brother? | Rattle, rattle... Something is coming! Is it round? |
> yes 2 60% | w8 m2 | You let the machine make a brother for Lump. He is nice and warm! The hall needs no fire now.
> yes 2 40% | m-3 | You let the machine make a brother for Lump. He is cold and wet, and he sits in your bed.
> no 0 | b-3 | Lump had a long, warm talk with the butter. It went soft, and then under the door.
# lump-number-eleven#2 | ask | b-3 p2 | p-2
! It eats like a horse. May I keep the chick? |  |
> no 0 | - | From the top it says PEEP, at five in the morning. The neighbours have moved.
# lump-number-eleven#3 | both | p2 b-3 | b3 p-2
! May I take the bread dough's spot by the fire tonight? |  |
> no 0 | - | The dough lies in the warm place and rises. Some find that hard to swallow, and leave.
# lump-number-eleven#4 | risk | m1 | m1
! Ida, the maker, needs all your logs. I might become a crown! Shall I try the machine again? | In I go! Please hold my chick. |
> yes 1 40% | g60 | You put Lump into the machine again. He is still a lump. But his pockets are full of gold!
> yes 1 60% | w-8 | You put Lump into the machine again. It ate all the logs. He is still a lump, and very proud.
> no 2 | w5 | Lump stayed out of the machine. He sits on the damp logs with his chick, and now they are dry enough to burn.
# leverett-pull#0 | trap | m1 | m-1
! A tiny sign says "Never push". Will you push me just once? |  |
> yes 1 | w-9 m-2 | The machine ran backwards. It ate a door, a broom and the sign that said "never".
> no 0 | g15 | The guests have never seen such a polite machine. They bow back and put in a coin.
# leverett-pull#1 | both | m3 g-30 | g20 m-2
! You'll miss a week's earnings in gold. Will you hold my arm still for a week? |  |
> no 0 | - | Every wave is a pull, and every pull is a coin. His shoulder counts along.
# leverett-pull#2 | risk | m1 | m-2
! She drips when she's happy. May she visit me at work? |  |
> yes 2 60% | b7 | You let the water pump visit Leverett. They are in love! The garden gets more water, and the peas are huge.
> yes 2 40% | b-6 m-1 | You let the water pump visit Leverett. She cried for joy. The yard is a lake, and food got wet.
> no 0 | b4 | With every nod she gives a bucket of water. The beans stand on tiptoe to watch.
# leverett-pull#3 | tempt | b9 | m-1
! She gives lots of milk but has no brakes. Shall we keep her? | She is quite happy! She is... rather fast. | Then do not look out of the window. She waves.
> yes 2 | w-12 m-7 | The cow with wheels took the hill road. She came through a fence, a barn and another fence.
> no 0 | w-4 | She waves, and so she does not steer. It was an old fence, but it was a fence.
# winona-leftover#0 | ask | g-20 | m-1
! Will you pay Ida to open the machine and fit me? | She found nine loose ones! And I am STILL left over. |
> no 3 | w-7 | A wheel fell off the machine and rolled through the wood store. It missed only one screw.
# winona-leftover#1 | both | w4 g-20 | g20 w-4
! A slow clock costs you market money. Shall I fix the bridge instead? | I hold it! The clock says half past nonsense. | Then I take the clock. Please cross the bridge one by one.
> no 0 | - | The clock is right, and the market opens on time. The bridge is missing a few planks.
# winona-leftover#2 | ask | g-20 | m-1
! Shall we pay the smith to check your throne? |  |
> no 2 | m-3 | The throne gave way under the king. The guests thought that it was a bow, and bowed back.
# winona-leftover#3 | trap | w-8 | m-1
! It eats wood and does NOTHING beautifully. Shall we start it? |  |
> yes 3 | w-5 m-1 | Ida's machine does nothing, day and night. Now she builds a second one to help it.
> no 0 | b-3 | So the whole club stays the night. The buttons need little, but the sock eats.
# babette-bang#0 | ask | w-4 m3 | m-1
! Your windows will need new planks. May I go bang in your hall? |  |
> no 1 | b-5 | Babette could hold it in until four in the morning. Then she happened in the bakery, right next to the eggs.
# babette-bang#1 | gift | p2 | p-1
! May I fly to the hills and go bang again? |  |
> no 0 | - | All day the old clerk hears a "Ng" behind him. He has gone to live with his sister.
# babette-bang#2 | ask | g-20 p1 | p-2
! Will you buy him a new skin so I can move in? |  |
> yes 3 | w5 | With Babette in the drum the woodcutters chop in step. The ducks have asked for small axes.
> no 0 | - | The drummer and his mother cannot bear the laughing. They go, and the drum stays.
# babette-bang#3 | tempt | g50 | m1
! People would pay to see him jump. Shall we do it every week? |  |
> yes 2 | g-30 m-12 | The dukes do not come to the ball any more. One of them has not come down yet.
> no 2 | g15 | There was only a very small bang at the ball. The duke came down from the lamp, and he has paid for it.
# timothy-trythis#0 | risk | m1 | m-1
! Shall I test the flying boots today? |  |
> yes 1 45% | g60 | You let Timothy test the flying boots. He flew over the mill! Three kings want to buy a pair.
> yes 1 55% | w-7 | You let Timothy test the flying boots. He flew very well. Then he fell through the barn roof.
> no 0 | w-3 | He tries it on your old ladder. It was a little luck, and a very old ladder.
# timothy-trythis#1 | ask | g-30 | p-3
! They sent a bill for my night there. Shall we pay it? |  |
> yes 4 | p3 | The people who tucked Timothy in had never met a king who pays. One family has moved here.
> no 0 | - | The bed drives off. A family was just trying out how soft it is.
# timothy-trythis#2 | tempt | b9 | m2
! He offers a cart of bread for my silence. Shall I keep quiet? | I say nothing. Nothing at all. Ow. | I shall shout it from the bridge! With a plaster on.
> yes 2 | m-14 | Half the market was bitten by its lunch. They asked Timothy first, and he looked at his shoes.
> no 1 | b5 | Timothy told everybody about the sandwich that bites. People buy from the old baker again, and he sent rolls.
# timothy-trythis#3 | trap | g-40 | m1
! There's just a spoon to test. Shall we all test it for full pay? | Nine people have a first look at it. "Hmm", say all nine. |
> yes 2 | g-20 m-1 | The nine testers have written forty pages. It is a spoon. They would like to test it again.
> no 1 | w7 | Timothy's nine testers had no spoon to test, so they tested nine axes. They all work. Look at the woodpile!
# timothy-trythis#4 | ask | w-4 p4 | p-3
! May we take Friday off and have logs for a bonfire? |  |
> no 0 | - | There is no dance on Friday. Some young people move to a town that has one.
# lady-bisque#0 | both | p2 b-4 | b4 p-2
! There'll only be bread for dinner. May I sit at your table as a guest? |  |
> no 0 | - | Dinner is soup, and the bread is saved. Some guests cannot eat a lady, and leave.
# lady-bisque#1 | both | m1 g-20 | g10 m-2
! Nobody would collect money at the bridge. May I borrow your bridge guard? |  |
> yes 4 | m1 | Lady Bisque's guard says good night to her every evening. He thinks that nobody hears it.
> no 0 | - | The guard stays at the bridge and takes the coins. All night one hears her lid rattle.
# lady-bisque#2 | tempt | w8 | m1 w-1
! We'd save firewood, but it's January. Shall the town eat me cold? |  |
> yes 2 | m-14 | The whole town ate cold soup in the snow. They threw the spoons, but their hands were too stiff.
> no 0 | - | The town eats hot soup and is happy. The cook puts his modern book on the fire, too.
# lady-bisque#3 | ask | b-4 m3 | m-3
! He has eight sisters too. May I give him a taste of my soup? |  |
> yes 3 | m1 | The boy who ate the soup brought Lady Bisque a flower. It was a leek, and she cried.
> no 2 | p-3 | The hungry boy has moved away with his sisters. In the next town the soup said "come in".
# mortimer-standwell#0 | both | m2 g-20 | g10 m-1
! Paying guests would have to stand. May all the chairs sit down for once? |  |
> no 0 | - | The guests may sit, and they pay for it. The chairs creak at them on purpose.
# mortimer-standwell#1 | gift | g20 m1 | m-1
! There might be money under my cushion. Will you sit on me to check? |  |
> no 0 | g-8 | The count has heard it. He leaves, deeply hurt, and takes back his tip.
# mortimer-standwell#2 | tempt | g50 | m1
! She said where she hides her gold. Shall I tell you? | In the harp! That is why it sounds so rich. | Then I keep it under my cushion. A chair can be silent.
> yes 2 | g-30 m-14 | The baroness found her harp empty. She stands at every visit now, and says why.
> no 3 | g20 | At the castle even the chairs keep a secret, says the baroness. She sent Mortimer a cushion, and you a purse.
# mortimer-standwell#3 | both | p2 w-3 | w4 p-2
! They use broken chairs for firewood. Will you spare me and fix my wooden leg? |  | Then I sleep on my feet. My poor cousin did not. He is warm now.
> no 0 | - | There is firewood now. The carpenter and his son knew that chair, and they have left.
# prongsley-ninth#0 | risk | b-2 | m-1
! May your guests try eating peas with me at dinner? |  |
> yes 1 55% | m4 | You let your guests eat peas with Prongsley the fork. They laughed all night. Now they are friends!
> yes 1 45% | b-6 | You let your guests eat peas with Prongsley the fork. The peas rolled into the pond. The ducks ate them.
> no 0 | b-3 | He tries himself on the big cake, all of it. It is not cake either.
# prongsley-ninth#1 | trap | m-1 | m1
! A snail has brought the post. Shall we try eating it with me? | He has seen me. He is running! ...He is still running. | Good. He has a letter for you, and very kind eyes.
> yes 3 | g-40 m-2 | The snail postman saw the fork and ran away. It took him two days, and he took the post along.
> no 0 | g18 | The letter is from an aunt, with money in it. She says happy birthday, for last year.
# prongsley-ninth#2 | gift | g10 p2 | p-1
! She wants to pay for it. May I become a comb? |  |
> no 0 | - | The lady is offended. She takes her beautiful hair to a town with better forks.
# prongsley-ninth#3 | both | g30 m-1 | m1 g-20
! I'll work for free. I only know the fast song. May I lead the orchestra? |  |
> no 0 | - | The orchestra gets a real one. He knows two songs, people clap, and he costs a lot.
# dorothea-damask#0 | both | m2 g-20 | g10 m-1
! The count will take his gold gift away. Shall I tell you how he made this stain? |  |
> no 0 | - | The count leaves his gift and breathes out. The whole hall would have loved to know.
# dorothea-damask#1 | ask | g-20 m2 | m-2
! You'll need to buy another cloth for guests. May I keep the stain? |  |
> no 1 | g-12 | The maid rubbed out Dorothea's stain, and a bit of Dorothea. The hole looks like a heart. Lace costs a lot.
# dorothea-damask#2 | ask | b-6 m3 | m-2
! Will you hold a big dinner to help your tablecloth remember? | A king! And gravy! It all comes back, plate by plate. |
> no 2 | g-15 | Dorothea the tablecloth knew who still had to pay for the last dinner. She has forgotten it, and so have they.
# dorothea-damask#3 | risk | b-2 | m-1
! The duchess can move over. Will you pour the dinner gravy all over me? |  |
> yes 1 60% | g50 | You poured gravy on Dorothea the tablecloth. It looks like a sunset! A painter paid to see it.
> yes 1 40% | g-40 | You poured gravy on Dorothea the tablecloth. It ran onto the duchess. You must buy her a new dress.
> no 0 | b-3 | It was the beetroot for the whole week. The clean floor was for the whole week, too.
# bertrand-bitefirst#0 | trap | w-5 | m-1
! May I keep tasting your wooden furniture to check it's safe? |  |
> yes 1 | w-5 m-2 | Bertrand has tasted the stairs. They were quite safe until he did.
> no 0 | w-4 | He takes one last bite on the way out, to say goodbye. It was the door frame.
# bertrand-bitefirst#1 | ask | b-6 | m-4
! Will you have the cook bake another supper? |  |
> no 0 | b-5 | The hungry guests look for the kitchen. They find it, and tomorrow's breakfast.
# bertrand-bitefirst#2 | ask | w-3 | m-1
! May I use your logs to boil it for another taste? |  |
> yes 2 | b7 | Bertrand's hot stone needed only some salt, a carrot and a ham. The soup feeds the street.
> no 0 | b-4 | It was the stone that kept the goat pen shut. Now the goats say hello to the cabbage.
# bertrand-bitefirst#3 | risk | m1 | b-3 m-1
! Will you taste the big dinner for me today? |  |
> yes 1 65% | b7 | You tasted the big dinner for Bertrand. It needed salt, and you saved it! Nothing went to the pigs.
> yes 1 35% | m-4 | You tasted the big dinner for Bertrand. You ate the soap! Now bubbles come out when you speak.
> no 0 | - | He tastes one pot, and then another, to be sure. He still says that it is soap.
# tilly-lightstep#0 | gift | m3 | m-1
! Will you step on me and watch me shine? |  |
> no 0 | b-3 | In the green light the supper looks a week old. Nobody wants to touch it.
# tilly-lightstep#1 | trap | m1 | m1
! The duke is back on the dance floor. Shall we do it again? |  |
> yes 1 | g-50 m-2 | The king has stepped on the same duke again. The duke has sent a drawing of his foot.
> no 1 | g20 | Tilly stayed dark, and nobody stepped on the duke. He left a purse, and he went out backwards, to be safe.
# tilly-lightstep#2 | ask | w-4 | m-2
! Will you build a little stage round me with your planks? |  |
> yes 3 | g40 | A mouse danced on Tilly's little stage. The cat paid for a front seat, then a nearer one.
> no 0 | b-3 | So does the cat. She has never seen the cook's fish so clearly.
# tilly-lightstep#3 | gift | g10 p2 | p-3
! She'd shine for paying guests. Will you catch her when she comes down? |  |
> no 0 | - | She is not good at it yet. The family that sits right under her packs its bags.
# gudrun-thirdgoose#0 | both | m2 b-4 | b3 m-1
! Honk! (The next goose might stop laying breakfast eggs in anger. May they swap places?) |  |
> no 0 | - | The second goose is so relieved that she lays at once, in the middle of the dance.
# gudrun-thirdgoose#1 | trap | m1 | m1
! Honk! (She's never seen where the line goes. May she lead the dance?) | HONK! (She leads! Is that the door to the garden?) | Honk. (She leads the two geese behind her. In secret.)
> yes 1 | b-7 m-3 | Gudrun led the ball into the pond. The guests and the supper are in there, too, still in step.
> no 1 | b6 | Gudrun led only two geese out of the ball. They went to the cabbage bed, and there is not one slug left.
# gudrun-thirdgoose#2 | both | m2 g-20 | g10 m-2
! Honk! (Guests will want their money back. Shall we stop the ball until she finds them?) |  |
> no 0 | - | The ball goes on, and the guests stay and pay. One duke begins to look for his feet.
# gudrun-thirdgoose#3 | gift | b4 m1 | m-1
! Honk! (She'd lay eggs for joy. May she go back to third from the end?) |  |
> no 0 | b-3 | They move until midnight. Somewhere in the middle there were eggs.
# um-pa-and-pa#0 | ask | w-4 p2 | p-1
! You'll need extra logs to stay warm. Will you hold the door open for an hour? |  |
> no 0 | - | On the next round they take a guard along. He was last seen on the hill, turning.
# um-pa-and-pa#1 | tempt | g40 | m1
! The march will pay you well. Must our last Pa go with it? | Um! Pa! ...! Um! Pa! ...! Do you hear the hole? | Um! Pa! PA! He was so afraid that he trod on himself.
> yes 2 | m-14 | Every waltz in town limps now. Grandparents turn left, wait for the last Pa, and fall over.
> no 2 | g18 | The waltz still has its last Pa. The town danced until the shoes fell apart. The shoemakers pay good taxes.
# um-pa-and-pa#2 | ask | g-20 p3 | p-2
! You'll have to pay for broken vases. Will you spin him back into our waltz? |  |
> no 0 | - | Some dancers follow him, left, right, left, right. They are over the border now.
# um-pa-and-pa#3 | both | m3 g-20 | g10 m-1
! You'll need to buy new shoes. Will you dance with us all night? |  |
> no 0 | - | Your shoes stay like new. A duke with a hole in his gives good coins for them.
# flora-wallside#0 | trap | m2 | m1
! My wall holds up the bakery. May it come to the ball with me? |  |
> yes 1 | b-10 m-3 | You let Flora bring her wall to the ball. The bakery fell into the street.
> no 2 | b6 | Flora's wall did not go to the ball, so the bakery still stands. The baker sent rolls, and one for the wall.
# flora-wallside#1 | risk | m1 | m-1
! It's very wide and holds up the roof. Shall I say yes to the dance? |  |
> yes 1 55% | g50 | You told Flora to dance with the wall. An old purse full of gold fell out of it!
> yes 1 45% | w-9 | You told Flora to dance with the wall. The wall turned, and the roof fell into the garden.
> no 0 | b5 | Behind the crack there is an old pantry. It has been full since Grandfather's time.
# flora-wallside#2 | ask | w-5 m1 | m-1
! I must go home sometimes. Will you give the wall strong beams to lean on? | Thank you. It still leans over a little, to whisper. | Then I stand here day and night. I hope I do not sneeze.
> no 2 | w-7 | Flora sneezed, and the wall lay down on the woodshed. It looks very comfortable.
# flora-wallside#3 | ask | b-5 p2 | p-2
! Will you give us cake so we can both say "mm"? | It is Paul! He said "mm" first. | Then the wall will ask him. It is good at silence.
> yes 5 | p2 | Flora and Paul are engaged. They have told nobody, but the wall could not keep it in.
> no 0 | - | Another shy couple had hoped for that cake. They have left town without a word.
# shelby-wobble#0 | both | p2 b-4 | b2 p-1
! You'll miss her eggs for breakfast. May a hen sit with me? |  |
> no 0 | - | The hen lays, and Shelby rolls out of the gate. A guard runs behind to catch her.
# shelby-wobble#1 | risk | m1 | m-1
! Now I'll carry THEM! The butcher has his sausages with him. May I start with him? | He is on the spoon! He asks if this is a joke. |
> yes 1 55% | g40 | You let Shelby the egg carry the butcher on a spoon. It worked! People paid to see it.
> yes 1 45% | b-8 | You let Shelby the egg carry the butcher on a spoon. The sausages fell, and the dogs ate them.
> no 0 | w-3 | The goat ate the big wooden spoon. She asks if there is a fork.
# shelby-wobble#2 | both | p3 g-20 | g20 p-1
! Opening my shell ends the race. You'd pay everyone back. Shall I let it out? | Crack! Oh! It has a beak! |
> no 0 | - | The race goes on, and people bet. The man with the spoon hears a knock, and runs home.
# shelby-wobble#3 | ask | b-3 p3 | p-2
! I'm hungry after all that knocking! May I stay here and eat? |  |
> no 0 | - | An old couple had knitted a very small hat for her. They take it and move away, hurt.
# freddy-steady#0 | trap | m1 | m1
! It starts with G. May I practise saying it during dinner? | G... goat! Gooseberry! Here it comes! |
> yes 1 | b-9 m-2 | You let Freddy practise at dinner. He shouted "Go!" Everyone ran, even the roast.
> no 0 | b-4 | Freddy says no "Go", so the guests wait until midnight. They also eat until midnight.
# freddy-steady#1 | ask | b-5 p3 | p-3
! May the runners sit down and eat with you? |  |
> no 0 | - | Some of them have waited long enough. They walk off, slowly, in the wrong direction.
# freddy-steady#2 | gift | p3 | p-2
! We understand each other so well! Shall I marry her? |  |
> no 0 | - | A couple cannot get past them to go home. In the evening they go and live elsewhere.
# freddy-steady#3 | risk | m2 | m-2
! I'm not sure which way they'll run. May I raise the flag? |  |
> yes 1 60% | b7 | You let Freddy start the race with his flag. They ran to the next town and brought back warm buns!
> yes 1 40% | w-9 | You let Freddy start the race with his flag. They ran the wrong way, right through the woodshed.
> no 1 | b-4 | Freddy lifted his flag at night, when nobody was looking. The hens were looking. They have all run.
# angus-sinkwell#0 | ask | w-3 p2 | p-1
! May I have a thick wooden board to learn to swim? |  |
> no 0 | - | The boatman is still tied to the other end. He goes along, for now at the top.
# angus-sinkwell#1 | tempt | g50 | m2
! The bottom is covered in wishing coins. Shall I bring them all up for you? | So many! This one is still warm from a small hand. | You are right. One had a tooth mark. It was a big wish.
> yes 2 | m-14 | A girl saw that the wishing coins are gone. She asks who takes care of her wish now.
> no 3 | p3 | You left the wishing coins in the moat. A girl wished for friends. New neighbours arrived!
# angus-sinkwell#2 | ask | b-3 m3 | m-2
! The cook wants her for lunch. Will you give him ham instead? |  | Then I'll let her go. Oh! She's come back!
> no 0 | b4 | Behind her swims a fat old pike with bad manners. The cook takes him instead.
# angus-sinkwell#3 | both | b5 w-6 m1 | w5 b-6
! I can save the woodpile or the bakery. Shall I hold the bakery down? | I have it! And now somebody hold on to ME, please. | Then I hold the wood. Wave to the bakery. It is over the mill.
> no 0 | - | The woodpile is all there. The bread lies in four villages, and they say thank you.
# old-rustleheap#0 | ask | w-3 m2 | m-3
! You'll lose firewood today. May your woodcutters stop work and search for him? |  |
> no 0 | b-4 | The boy comes out at once. So do the other ten, and nobody has cooked for them.
# old-rustleheap#1 | trap | g-30 | m-1
! He promises the colour lasts forever. Everyone will love it! Will you pay for the paint? |  |
? g-30 m3 | -
> yes 1 | m-4 | It rained on Old Rustleheap. He is brown again. The street, the cat and the king are red.
> no 2 | g15 | You refused the red paint. The guards followed the drips and caught a thief.
# old-rustleheap#2 | tempt | b5 g30 | m2
! When the owners ask, I keep quiet. Shall we keep everything they lost? | Then it is ours. The cheese says nothing, but it smells. | Good! The flute still works. The cheese also makes a sound.
> yes 3 | m-14 | A man met his own hat on the king's head. He bowed to the hat.
> no 2 | g15 | A man has his blue hat back from Old Rustleheap. He had promised coins to the finder, and he kept his word.
# old-rustleheap#3 | gift | b5 | m-1
! May I lie beside your beans to help them grow? |  |
> no 3 | b-4 | The wind has carried Old Rustleheap all over town. The beans had hoped for him, and stopped at the knee.
# old-rustleheap#4 | ask | b-4 | p-2
! You'd lose your beans for supper. May my shoot have the bean bed? |  |
> yes 5 | w9 | The little tree in Old Rustleheap grows like mad. The old trees leaned over and lost branches.
> no 0 | - | The gardener and his girl go along. One does not often see a tree move house.
# mitzi-lefthand#0 | ask | w-3 m3 | m-2
! The wood cutting can wait. Will you hold me today? |  |
> no 0 | w-4 | The woodcutters see it and have to sit down. Nobody can chop with wet eyes.
# mitzi-lefthand#1 | trap | g-40 | m-1
! You'll have to pay my six lawyers. May I take her to court? | They have opened their bags. They say it may take a while. |
> yes 3 | g-20 m-1 | You paid for Mitzi's trial. The judge said the right glove was right. It took a hundred pages.
> no 1 | g20 | You refused Mitzi a trial. Her lawyers took each other to court. You got the fees.
# mitzi-lefthand#2 | both | w-5 m2 | w3 m-2
! May your woodcutters stop chopping wood to help me find her? |  | Then I'll clap alone. Listen. See?
> yes 2 | m1 | Mitzi's sister was found in the forest. She was shaking hands with a branch, very politely.
> no 0 | - | The woodcutters go on, and the pile grows. When they are done, nobody claps.
# mitzi-lefthand#3 | risk | m1 | m-2
! He'll remember melting too. Shall I tell him I'm his left glove? |  |
> yes 2 65% | g30 m1 | You told Mitzi to tell the snowman who she is. He knows her again! Guests come from far to meet him.
> yes 2 35% | m-5 | You told Mitzi to tell the snowman who she is. Now he knows that he melted. He cries all day.
> no 0 | g10 | While he waves, he sweeps the whole square. The market opens an hour early.
# dear-grandma#0 | ask | g-20 p2 | p-2
! Will you pay the postman to ask every grandma in town? |  |
> no 0 | - | The others hear nothing at all. One old couple moves closer to its grandchildren.
# dear-grandma#1 | tempt | b9 | m1
! Shall we eat all their cake here? | Thank you! Was there a name on that small one? | Then I deliver every piece. The small one goes to a boy called Tim.
> yes 2 | m-14 | Ninety grandmas ask if their cake tasted good. The king still has a crumb on his chin.
> no 3 | b7 | Tim and all the others got their cake from Grandma. Ninety grandmas now say that the king is too thin, too.
# dear-grandma#2 | both | m2 g-20 | g10 m-1
! A rider costs less, but the snail knows every door. Will you pay the snail to carry me? | Hold on tight! Oh. We're still in the hall. | Then I ride. Whoosh! Was that Grandma? And that? And that?
> no 0 | - | The rider is cheap, and some coins are left. The snail had already put on his cap.
# dear-grandma#3 | ask | g-20 m1 | m-3
! Will you buy Grandma glasses to read her grandson's letter? | "Dear Grandma, it was me who ate the cake." She wept! |
> yes 3 | b7 | Grandma has read who ate the cake. She baked two new ones, for the thief and for the king.
> no 2 | b-4 | Grandma still has no glasses. She baked for the whole street, with salt for sugar and soap for butter.
`);
