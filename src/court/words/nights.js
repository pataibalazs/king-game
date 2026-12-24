// What can happen in the dark, see court/nights.js. The ids of the visitors are those of the rows in the other files here,
// without the "special:" in front.
//
// # id | bad or good | the fact that is needed        (the last one is optional)
// ! what one sees                                     always the first sentence
// & what one sees                                     when a bad one comes back a few days later
// . change | how it ends                              when nobody helps. With several rows chance decides
// + yes ben-the-carpenter#0 | who stops it | change   after this answer somebody can turn it round. Without a change the "*" row counts.
//                                                     {d} is the day of the answer
// * change
//
// A bad one names the answers that lead to it, some days later. Nobody tells the king, for then it is too late:
// - yes ben-the-carpenter#0 | no villager:Traveller
//
// A good one tells whom he has to thank for it:
// - yes ben-the-carpenter#0 | why it happened
// ~ why it happened                                   when nobody has led to it
// and some of them ask him something:
// / yes | no                                          two buttons
// = yes 45 | change | what came of it                 after which button, how likely
//
// changes: as in weights.js, and "gold:1" is the share that a thief takes, "gold:0.3" a part of it, also for bread and wood
const NIGHT_TEXTS = [`
# thief | bad
! A thief walks over the roofs. His sack was empty an hour ago.
& He is back. This time he has brought a second sack.
. gold:1 | He is gone, and so is the sack. One sock hangs on the weathercock.
. gold:0.6 | The sack had a hole, so the children found some of it. They found one sock, too.
- yes regular:advisor-lamps | yes question:soldiers | yes humphrey-lampwick#0 | no humphrey-lampwick#1 | no crook:lock-man | no villager:Candle Maker | yes old-bedtime#1 | yes olga-headfirst#2
- yes noona-shadowhand#0 | yes agatha-longreed#1 | yes milo-lastflake#2 | yes regular:glove-dog | yes regular:moth-uncle | yes regular:velvet-offer-goose | yes regular:velvet-offer-puppy
- no regular:moth-purse | yes rival:whistle | yes rival:card | yes regular:hollow-night
- yes place:inn-smiths | yes place:inn-portraits | yes place:inn-purse | no place:kitchen-poor | no place:forest-thieves
+ yes mender:thief-string | He stepped on a thread. At the other end Lotte Loop got up, in her slippers. He ran, and left both sacks here. | g60 m4
+ yes place:inn-strong | Strong Hector was walking home from the inn. He lifted him off the roof with one finger. The gold is here, and it was the good finger.
+ yes gwen-goosegirl#0 | Sir Honk came, in his uniform for twenty gold. The thief left the sack, and half of his trousers.
+ yes gregory-honk#0 | HONK. The goose from your gate had him by the trousers. The sack stayed here.
+ yes button#0 | The very small dog that you let in on day {d} barked until he fell into a hay cart. The gold is back.
+ yes ignatius-lock#0 | The cursed chest had bitten him before. When he heard it coming, he dropped everything.
+ yes question:wall-music | With the sack he could not get over the wall that you paid for. Without it he could.
+ no question:soldiers | The soldiers stood on the wall, as you wished on day {d}. They were in a very bad mood.
+ yes regular:bramble-5 | Colonel Bramble stood on the last piece of his wall and shouted. The thief dropped all of it.
+ yes humphrey-lampwick#1 | Humphrey came with the lantern from day {d}, and missed every wall. The gold is back.
+ yes moira-the-moat#1 | He jumped into the moat, and there the crocodile growled. You had paid for the lessons.
+ yes violet-freshair#2 | Violet said hello to him at the treasure door. He is still washing. The gold is here.
+ yes regular:moth-purse | Moth was sitting on the chimney already. She only shook her head. The gold is here, and he was ashamed.
+ yes regular:moth-bars | Moth was sitting on the chimney already. She only shook her head. The gold is here, and he was ashamed.
+ yes regular:marrow-bench | Sergeant Marrow got up from his bench by the fire and said good evening. That was enough. The gold is here.
+ yes regular:marrow-again | Sergeant Marrow got up from his bench by the fire and said good evening. That was enough. The gold is here.
+ yes regular:grumble-socks | He lost a sock on the stairs, and Grumble was already waiting for it. You had believed him on day {d}.
+ yes regular:nella-oil | One small lamp was burning at the window, and Nella was awake. She only asked if he was her father. He gave it all back.
* g20 m2

# fire | bad
! A roof is burning! The whole street stands in a row and passes buckets.
& It burns again, two doors further. The street already knows where the buckets are.
. w-9 p-2 m-3 | At midnight it was out. Two people have no bed now.
- no regular:thimblewick-chimney | no doug-deepwell#0 | yes polly-popwell#0 | yes saga-egg-hatch | yes saga-ghost-boo | yes job:hire:apprentice | no everyday16 | yes ruby-plus-four#1
- yes esme-gustaway#0 | yes zacharias-zapp#2 | no regular:glove-roof | yes rival:ermine
- yes place:kitchen-hot | yes place:kitchen-black
+ yes mender:fire-buckets | But at every door hung one of Barnaby's buckets. It was out before the cat had woken up. | m5
+ yes doug-deepwell#0 | But the second well is right next door, since day {d}. Only the curtains are gone.
+ yes regular:moth-purse | But Moth saw the smoke from the highest chimney, before it was smoke. She woke everybody, very softly.
+ yes regular:thimblewick-chimney | But Mrs. Thimblewick had just mended the chimney. The fire found no way up, and gave up.
+ yes question:runaway | The soldier who ran away from the battle ran INTO this house. He put it out alone.
+ yes regular:smoulder-respect | Smoulder put his big foot on it. He says that he knows about fire.
+ yes moira-the-moat#0 | The moat got up, walked over and lay down on it. You had let her stay on day {d}.
+ yes rival:rope | But the bell rang before anybody smelled the smoke. Old Clapper has a new rope since day {d}, and he pulls hard.
+ yes regular:nella-wick | But Nella sat at her lamp and saw it first. She woke the whole street. You had paid for the long wick.
+ yes regular:grumble-rain | But Grumble came out of the swamp and lay down on it. He is always wet. You had believed him on day {d}.
* w-2 m2

# rats | bad
! There is a party in the store tonight, and nobody was invited. The cheese goes first.
& The rats are back in the store. They have told their cousins how good it was.
. bread:1 | In the morning the shelf was empty, and very clean.
- yes regular:velvet-offer-cat | yes regular:velvet-more-cat | no crook:poison-woman | yes miss-harriet-halt#1 | no everyday21 | no regular:cat-kittens | yes opal-knockwell#3 | yes lottie-underbed#3
- yes pascal-snugg#2 | no marmalade#0 | yes fair-mouse-cat | yes villager:Pie Maker | yes regular:balm-whiskers | yes rival:sheet
- yes place:forest-oak | no place:kitchen-nest
+ yes mender:rats-flute | Then somebody played a flute, very softly. They went out behind Pippa Reed, two by two, and put the bread back. | b6 m4
+ no place:forest-oak | Then came the owls from the old oak. You had let it stand on day {d}, and they had not had supper yet.
+ yes place:kitchen-nest | Then the mouse from under the oven came with eleven children. They live here, they said, and they do not like noise.
+ yes crook:poison-woman | Then they read the big letters on the bottle from day {d}, and left on tiptoe.
+ yes everyday21 | Then came Mister Felix and nine cats. You had paid them in silver.
+ yes regular:cat-kittens | Then came four kittens. They have grown since day {d}, and they were not tired.
+ yes marmalade#0 | Then came the cat from your kitchen. She likes fish better, but she is no fool.
+ yes regular:squeak-peace | Then came Squeak with a very small flag. The mice do not eat at a friend's house.
+ yes baron-whiskers#1 | Then the Baron rolled in and sat down in front of the cheese. He had not finished breakfast.
+ yes regular:grumble-milk | Then they met Grumble, who was only looking at the milk. They said sorry and left. He is very hurt.
* b-2 m1

# bridge | bad
! A cart full of cabbages is on the bridge. The bridge has thought about it, and does not want to.
& The next cart is on the bridge. What was left of the bridge has thought about it, too.
. w-10 g-30 | Nobody is hurt. The cabbages have reached the sea.
- yes question:bridge | no winona-leftover#1 | yes lady-bisque#1 | no hulda-underbridge#0 | yes angus-sinkwell#0 | yes crook:bang-man | yes yannick-softstep#2 | yes villager:Potter | no rival:bridge
- no regular:grumble-bridge
- no place:forest-bridge | yes place:forest-river
+ yes mender:bridge-knock | But Egon Plumb had asked the bridge again, with ten logs. It only groaned, and the carts paid for it. | g30 m3
+ yes place:forest-bridge | But under it were the four beams that you had cut on day {d}. It hummed once, and was quiet.
+ yes hulda-underbridge#0 | But Hulda stood under it and held it up until the cart was over. She growled only once.
+ yes winona-leftover#1 | But the last screw held. She has sat there since day {d}, and is very proud.
+ no question:bridge | But a coin from every cart has paid for new beams. It only groaned.
+ yes rival:bridge | But the eight logs from day {d} were under it. Somebody who hates wet shoes had counted them twice.
+ yes regular:marrow-medal | But Sergeant Marrow stood there in the dark and held it. He did not want to lose a bridge again.
+ yes regular:grumble-bridge | But Grumble was under it and held it up. By chance, he says. Every night by chance.
* w-2 m1

# storm | bad
! The wind has picked up a roof, and shows it to the neighbours.
& The wind is back. It had liked one roof especially.
. w-9 m-2 | It put the roof down again, on another house. Now that one has two.
- no regular:thimblewick-gutter | no kit-ridgeway#0 | yes gordon-drizzle#0 | yes esme-gustaway#0 | no crook:bad-news | no captain:storm-knee | yes saga-balloon | yes mavis-breezeweaver#0
- yes nestor-nestwright#1 | yes leopold-longstring#0 | no rival:beam
- yes place:forest-mast | yes place:forest-wind
+ yes mender:storm-stones | But there was a stone on every roof. The wind tried them all, and went home with a bad back. | m5
+ yes kit-ridgeway#0 | But Kit's tiles held, all of them. The wind has a sore finger.
+ yes regular:thimblewick-gutter | But the gutter from day {d} held the roof, and Mr. Thimblewick held the gutter.
+ yes captain:storm-knee | But you had believed a knee on day {d}. Everything was tied down, even the mayor.
+ yes crook:bad-news | But the hole in the roof was closed since day {d}. The wind looked for it all night.
+ yes rival:beam | But the new beam from day {d} did not move, and it held the other eight by the hand.
+ yes regular:wenna-roof | But the wind had begun with the smallest house, and Old Wenna's roof held. After that it lost heart.
* w-2 m1

# wolves | bad
! Four wolves stand at the fence and count sheep. They are not trying to sleep.
& The wolves are back at the fence. They remember the way, and the sheep.
. b-8 g-30 m-1 | In the morning two sheep were missing, and one boot.
. b-14 m-1 | They ate the supper of the sheep, and then yours. Then they told their friends.
- yes question:wolf | yes crook:wolf-man | yes dudley-drone#1 | yes buttercup#0 | no errand-fence | no villager:Sheep Barber | no mira | yes corvus-strawhat#0 | no regular:grumble-howl
- no place:forest-wolves
+ yes mender:wolves-crumb | Crumb told them that he had been here first. He is as big as a loaf. They looked at each other, and believed him. | m5
+ yes place:forest-wolves | But there was no bush left to hide in, since day {d}. They were seen hungry, and that was too much for them.
+ yes big-moppy#0 | Big Moppy went out to them. After his haircut he sees well, and he did not like what he saw.
+ yes longfellow#0 | Longfellow barked at the front gate and at the back gate at the same time. They thought he was two.
+ no question:wolf | Their leader is behind bars since day {d}. Without him they could not agree.
+ yes mira | The guards that you had sent into the hills know them by name. They went home, a little ashamed.
+ yes villager:Sheep Barber | The sheep wore their little coats. The wolves thought they were people, and said good evening.
+ yes regular:grumble-howl | Something large howled in the swamp. The wolves looked at each other and had to go. It was not him, says Grumble.
* m3

# boars | bad
! Something grunts in your field. There are five of them, and they have started with the turnips.
& The boars are back. Last time they had left the carrots.
. bread:0.8 | They left the field dug, and very empty. One of them said thank you.
- yes clover-hopwell#0 | no wurzel-strawsleeve#0 | yes corvus-strawhat#0 | yes errand-swings-thanks | yes buttercup#0 | yes count-jasper-beetroot#0 | yes yannick-softstep#2 | no villager:Goatherd
- yes place:forest-acorns
+ yes mender:boars-mustard | Then the first one licked the fence. One could hear him as far as the hills. They had dug up a few potatoes for you. | b6 m3
+ no place:forest-acorns | Then Hazel shook one of the beeches that you had left them. They heard the nuts fall, and went home to eat.
+ yes wurzel-strawsleeve#0 | Then the scarecrow from day {d} fell on them. It was the wind, but they do not know that.
+ yes honest-rusty#1 | Then a fox said something to them in the dark. You had given him supper, and he keeps his word.
+ yes spotless-fred#0 | Then came Spotless Fred. He smelled five sausages that could walk.
* b-2 m1

# flood | bad
! The river is out for a walk. It has reached the bakery and looks in at the window.
& The river is out again. It knows the way to the bakery now.
. b-9 w-5 m-2 | It went home at dawn. The bread can swim, but nobody wants it.
- no question:dam | no villager:Beaver Keeper | no regular:thimblewick-pipe | yes the-plop-family#2 | no bomli-beardfoot#2 | yes puddles#0 | yes papa-waddle#1 | yes regular:grizel-rain
- no regular:grumble-rain
- yes place:forest-river | no place:forest-beavers
+ yes mender:flood-sacks | But the sacks of old Silas lay asleep in front of every door. The river said sorry, and went around. | m5
+ yes place:forest-beavers | But the beavers had thin trees enough for a second dam. They worked all night, and showed the river the way home.
+ yes question:dam | But the dam from day {d} held most of it. The mill turned so fast that it hummed.
+ yes villager:Beaver Keeper | But the beavers had eaten their apples and were in a good mood. They built a dam against it.
+ yes regular:thimblewick-pipe | But the pipe from day {d} drank it all. Mr. Thimblewick slept, with both thumbs.
+ yes bomli-beardfoot#2 | But Bomli had plugged the hole on day {d}. He plugged the river as well, he had wood left.
+ yes regular:grumble-geese | But Grumble sat down in the lane, and the river had to go around him. Since day {d} he has a friend here.
* b-2 m1

# ship | bad | harbour-open
! One of your ships sits on the rock. The captain says that the rock was not there yesterday.
& The next ship sits on the same rock. The captain had heard of it, he says. Everybody had.
. g-60 | Everybody is safe. The cargo is not. The fish have pepper now, and they sneeze.
. g-110 m-2 | The sea took the ship along. The crew walked home, very slowly, past your window.
- no harbour-light | no captain:small-hole | yes captain:fog | no humphrey-lampwick#2 | no captain:storm-knee | yes captain:biscuits | yes captain:race | yes marigold-brolly#3 | no regular:nella-dark
- no regular:nella-again
- yes place:inn-sailors
+ yes mender:ship-bell | But the rock has a bell now. HERE I AM, it called, all night. The captain said good evening, and turned left. | g50 m3
+ yes harbour-light | The lighthouse from day {d} showed every rock, and every boat came. Not one herring was lost.
+ yes captain:whale | The whale from day {d} gave the ship a push. She has not forgotten the nine loaves.
+ yes captain:small-hole | The ship has new boards since day {d}. The rock has a hole now.
+ yes regular:wim-captain | But Captain Wetfoot was near, and threw a rope. He asked if anybody had wet shoes. Everybody had.
+ yes regular:nella-oil | But there was one small lamp on the shore. Nella lights it every night, and you had paid for the oil.
+ yes regular:nella-again | But there was one small lamp on the shore. Nella lights it every night, and you had paid for the oil.
+ yes regular:nella-others | But the lamp burned for all who are late, since day {d}. One ship is very late, and very well.
* g20 m2

# hole | bad
! The market street has a hole. It is round and deep, and the bench of the mayor is in it.
& The hole in the market street has got a little brother.
. g-50 m-1 | The mayor was on the bench. He is well, and has a lot of questions.
- yes regular:dagny-dig-2 | yes regular:dagny-dig-3 | yes bomli-beardfoot#0 | yes bomli-beardfoot#1 | yes mister-burrows#0 | yes clover-hopwell#0 | yes builder:cellar | yes place-moles-embassy
- yes doug-deepwell#1 | yes filbert-quicktail#0
- yes place:inn-sailors
+ yes mender:hole-hill | But below the street there was a small hill now. It only sank by one hand, and the mayor climbed down by himself. | m5
+ yes mister-burrows#2 | But the badger still had planks from day {d}. It is a bridge now, and children pay to jump on it.
+ yes crook:grugg | But Grugg sat down in it. Grugg fits. Grugg has carried the bench up again.
+ yes regular:grumble-cake | But Grumble lay down in it. He has the right shape. One walks over him, and says thank you.
+ yes regular:grumble-birthday | But Grumble lay down in it. He has had a birthday since day {d}, and he wanted to give something back.
* g-10 m2

# pots | bad
! Half the town stands under your window and beats on pots. They are not a good band.
& They are under your window again. They have practised.
. m-5 | They played until four. There was a second part.
. g-30 m-3 | At two your curtain fell down. They waved, and began again.
- yes regular:advisor-doors | yes regular:advisor-bell | no regular:advisor-clerks | no question:bread-thief | no question:donkey | no question:cake | yes captain:biscuits | yes crook:holiday-man
- no villager:Cobbler | yes regular:hollow-word | yes regular:hollow-sunday | yes rival:sheet
- yes place:kitchen-ghost
+ yes mender:pots-listener | But Ida sat down among them with her paper. After an hour they had said everything, and went home to cook. | m6
+ yes regular:advisor-fiddler | The fiddler from day {d} joined in, and suddenly it was a dance. Nobody knows any more why they came.
+ yes regular:advisor-cake | Somebody said that you had given them the cake on day {d}. They sang one song, a nice one, and went home.
+ yes regular:advisor-clerks | Your clerks came out and wrote everything down. On their free day! That made an impression.
+ yes regular:hollow-return | Then somebody had to laugh at the smallest pot, and then all of them. You had bought the laughter back on day {d}.
* m5

# tired | bad
! It is three in the morning, and every window is bright. Nobody in this town is asleep.
& Three in the morning again, and every window is bright. This time they have made soup.
. g-40 b-4 | In the morning the baker fell into his dough. Half the shops stayed closed.
- yes ambassador-idris-sandrose#0 | yes edwin-nightlight#3 | yes juno-the-small-moon#3 | yes captain-cockadoodle#1 | yes alfred-dongworth#1 | yes magnus-oompah#0 | yes hopkin-barleybrew#0
- yes regular:grizel-tired | yes knut-rattleby#1 | yes regular:hollow-night | yes regular:marrow-boy | yes regular:balm-moon
- yes place:inn-song | yes place:inn-crown | yes place:kitchen-ghost | no place:forest-witch
+ yes mender:tired-lullaby | Then Nanny Lull walked through the lanes and sang the second verse. Nobody has ever heard the third. | m5
+ yes ursula-halfawake#2 | Then the bear doll got her story, and the whole street fell over. You had learned it by heart on day {d}.
+ yes captain-cockadoodle#0 | But you had bought ear plugs for everybody on day {d}. They only wanted to look at the moon together.
+ yes old-bedtime#0 | Then Bedtime went from door to door and looked at them. She did not have to say anything.
+ yes regular:nella-stars | Then Nella came with her long glass and showed them the stars, one after the other. At the ninetieth everybody slept.
* m3

# mill | bad
! The mill turns faster and faster. Now one of its sails is on its own way.
& The mill turns too fast again. Now the second sail wants to see the world.
. w-7 b-5 | It landed in the duck pond. The ducks have a roof now, and the miller has three sails.
- no tilda | no regular:odo-wheel | yes esme-gustaway#0 | no crook:bad-news | yes mill-flour | yes ingrid-insole#1 | yes finn-highwind#0 | yes question:pay
- yes place:kitchen-mice
+ yes mender:mill-ox | But the rope went tight, and at the other end stood a very calm ox. The mill thought about it again. | b6 m3
+ yes tilda | But the sail that you paid for on day {d} came back by itself. Tilda had put a string on it.
+ yes regular:odo-wheel | But Odo has all the teeth in his wheel. He counted to seven, and it stood still.
+ yes crook:bad-news | But the roof had been mended on day {d}, and a man stood on it. He caught the sail, and complained.
* w-2 b3

# geese | bad
! The geese have opened the pantry. They are lined up by size, and they carry sandwiches.
& The geese are in the pantry again. This time they have brought a bag.
. b-9 | They were gone in nine minutes. It was well planned.
- yes goldie-the-wish-fish#2 | yes henny-penny#1 | yes job:hire:goose | yes place-mayor-eggs | yes gudrun-thirdgoose#0 | yes gwen-goosegirl#1 | yes letter:hills-l-6 | yes scribe:after:goose-knights
- yes regular:grumble-geese
- yes place:inn-circus
+ yes mender:geese-fox | But on the door was a painted fox, and he looked at every one of them. They left in a line, backwards. | b5 m3
+ yes gregory-honk#1 | But Gregory gets fifteen gold from you, and stood in the door. HONK, he said. They put it all back.
+ yes honest-rusty#0 | But a fox sat on the last sack. He only said good evening.
+ yes regular:wenna-list | But Agatha stood in the door. She is old, and a goose, and you had bought her free on day {d}. They were ashamed.
* b-2 m1

# cold | bad
! It is so cold tonight that the fountain has stopped in the middle of a splash.
& The cold is back. It had forgotten a few noses.
. wood:1 | Every stove in the town ate all night. The wood pile is a lot shorter.
- yes winifred-flue#0 | no errand-chimneys | yes the-plop-family#3 | yes fridolin-flurry#1 | yes road-winter-stay | no regular:grizel-trees | yes letter:isle-l-0 | yes chilly-puddlefoot#0
- no regular:marrow-snow
- no place:forest-thieves
+ yes mender:cold-stove | But the big stove was burning in the square, and the whole town sat around it. The chairs they took home again. | m6
+ yes place:forest-thieves | But five children went from door to door, with dry twigs and blue fingers. You had given them half on day {d}.
+ yes lump-number-eleven#0 | But the warm lump went from bed to bed all night. You had let it sit on your lap on day {d}.
+ yes regular:smoulder-oven | But Smoulder lay down along the street and breathed out. Some shoes are a bit brown.
+ yes errand-chimneys | But forty chimneys still had wood from you. They invited the others.
+ yes regular:marrow-snow | But the young guards had a fire, since day {d}. They let the whole street stand around it, and sang a sad one.
+ yes regular:wenna-scarf | But Old Wenna's scarf had come out so long that it went around the whole street. You had paid for the wool.
* w-2 m3

# leaving | bad
! A family pulls a cart through the dark, very quietly. On top there is a clock, and a grandmother.
& Another cart squeaks through the dark. The first family had written to them.
. p-4 | In the morning a house was empty. On the table lay the key, and it was polished.
. p-4 m-2 | They were the ones who knew where everything is. Nobody can find the big spoon.
- no villager:Traveller | no ben-the-carpenter#0 | no house-street | no crook:real-nose | yes regular:advisor-doors | no kit-ridgeway#0 | no captain:homesick | no odette-shushby#0
- yes regular:hollow-laugh | yes regular:hollow-green
- no place:inn-packing
+ yes mender:leaving-cake | Then Wanda sat at the gate with a cake, and asked them why. After the second piece they had forgotten it. | p3 m3
+ yes place:inn-packing | But at the gate stood the family that had lost to you at cards, with all its bags unpacked. They told them how it is to stay.
+ yes ben-the-carpenter#1 | Then the children saw the light in Ben's school, and sat down on the road. The cart turned around.
+ yes regular:advisor-statue | Then the smallest one wanted to climb on your statue once more. That took so long that they stayed.
+ yes regular:odo-flour | Then Odo stopped them on the road. He gave each of them one coin, and told them why.
+ yes regular:marrow-gate | Then they met a family with a cow at the gate, who had come in on day {d}. They talked until the morning, and all of them stayed.
* p3 m2

# bell | bad
! The great bell has left its tower. It took the stairs.
& The bell had been carried up again, and here it comes. It knows the stairs now.
. g-60 m-2 | It is in the square now, up to its knees. One can still ring it, if one is a mole.
- no alfred-dongworth#0 | yes alfred-dongworth#1 | yes question:bell | yes winona-leftover#1 | yes alfred-dongworth#2 | yes regular:advisor-bell | yes babette-bang#3 | yes flora-wallside#1
- no rival:rope | no regular:glove-bell
- yes place:inn-song
+ yes mender:bell-knot | But the new knot held. The bell swung out of the window, had a look at the square, and swung back in. | m5
+ yes alfred-dongworth#0 | But it hung on the new rope from day {d}, one hand above the mayor. THAT IS A GOOD ROPE.
+ yes sir-osbert-rustwick#2 | But the young knights stood there with their shields. They think now that this happens every night.
+ yes rival:rope | But it hung on the new rope from day {d}. And at the other end hung Old Clapper, and sang.
* g-10 m2
`, `
# bear | good
! A thief runs through the lane with a sack. Behind him runs a bear.
. g80 m2 | The thief let go of the sack first, and then of his courage. The bear only wanted to give him a hug.
~ Nobody knows the bear. He has not left his name.
- yes honeybun#0 | It is Honeybun. You shared your bread with him on day {d}.
- yes honeybun#1 | It is Honeybun. His hugs last an hour, as you know since day {d}.
- yes ursula-halfawake#0 | You gave her a quiet forest on day {d}. She does not like it when somebody runs.
- yes ursula-halfawake#3 | It is Ursula. You allowed her on day {d} to dance with everybody.
- yes errand-bear | He ate eighty rolls of yours on day {d}. He still smells you on everything.
- yes road-winter-bears | You had the bears woken up on day {d}. They are awake, and a little cross.
- yes rosalie-berrychin#1 | It is the bear with the spoon. There was pie for everybody on day {d}, and he has not forgotten.

# caravan | good
! Lanterns are coming down the hill, one after the other. It is a caravan, and it is late.
~ The camel has read the map. The camel is never lost, it says.
- yes villager:Candle Maker | They saw the candles in your lanes from far away. You had bought them on day {d}.
- yes place:forest-bridge | They had heard that your bridge does not hum any more. You had cut the beams for it on day {d}.
- no regular:advisor-lamps | They saw your street lamps from three hills away. You kept them on day {d}.
- yes yep-and-nope#1 | The signpost from day {d} said LEFT and RIGHT. They took the middle, and here they are.
- yes twinkle-and-sons#0 | The stars at your gate have spelled FREE SOUP since day {d}.
- yes crook:bang-man | The rock is gone since day {d}, and the road is wide. The camel likes a wide road.
- yes everyday1 | They have heard that you feed travellers at the gate. That was day {d}.
- yes ambassador-idris-sandrose#1 | The Queen liked your turnips. She has told everybody, since day {d}.
- yes humphrey-lampwick#1 | Humphrey stood on the hill with his lantern, and waved. He had bumped into the camel.
- yes ambassador-idris-sandrose#2 | The horse with the hump from day {d} had written to his family.
/ Open the gate | Come tomorrow
= yes 75 | g110 b-4 | They ate, they traded until midnight, and they paid for the noise.
= yes 25 | g70 b-8 m3 | They told stories until dawn. The camel laughed in the wrong places.
= no 50 | g50 | They slept outside and paid for the nice view. In the morning they were in a hurry.
= no 50 | g10 m-1 | They went on to the next town. One old man left ten coins, for the light.

# families | good
! Somebody is knocking at the gate. It is not one somebody, it is a whole street.
. p5 m1 | They have brought beds, a pig, and a soup that is still warm.
~ They were on their way to another king. He has a lot of stairs.
- yes lady-lilac#0 | They smelled the flower festival from day {d}. It hung in the valley like soup.
- yes place:kitchen-poor | You had fed nine people at the back door on day {d}. They have told everybody which door it was.
- yes villager:Fiddler | Their cow dances since day {d}. She wanted to meet the fiddler.
- yes question:feast | They have heard of the great feast from day {d}. They hope that it is not over.
- yes regular:advisor-fiddler | They have followed the fiddler from day {d}. A quiet square would not have found them.
- yes song-tour | Robin has sung about you in their village, all the verses. They came all the same.
- yes inn-sign | Maud's inn has a bed for each of them. You had bought the beds on day {d}.
- yes stranger | A quiet stranger has told them about your stable, and about the bowl of soup from day {d}.
- yes crook:real-nose | A man with a real nose has written to all his cousins. All of them have it.
- yes regular:advisor-cake | One can live in a town where the king gives away cake. They heard about day {d}.
- yes regular:marrow-gate | The family with the cow has written to all its cousins since day {d}: Here one gets in.

# star | good
! A star falls out of the sky, and makes a small noise like a teaspoon.
~ The other stars have moved closer together. One hardly sees the hole.
- yes celeste-farsight#0 | It is the one that is named after your belly, since day {d}. It was getting heavy.
- yes celeste-farsight#1 | It had seen you wave, through the telescope from day {d}. It wanted to come closer.
- yes square-observatory | Galina had it on her map, since day {d}. She has found it again, with her foot.
- yes twinkle-and-sons#0 | It is one of the sons of Twinkle. He wanted to see who eats the free soup.
- yes juno-the-small-moon#0 | The moon still has your long ladder, from day {d}. Somebody came down on it.
- yes professor-hoot#0 | The night school saw it first. Lesson four: do not touch it. Lesson five: ouch.
- yes edwin-nightlight#0 | It had taken Edwin's candle from day {d} for its little brother.
/ Into the chest | To the children
= yes 70 | g100 | It is warm, it shines, and a goldsmith cried when he saw it.
= yes 30 | g40 | In the morning it was a stone. A nice stone. Somebody bought it as a hat stand.
= no 100 | m7 | It lies in the school now. All children do their sums at night, and nobody makes them.

# dig | good
! A dog digs in the castle garden. He is very fast, and very happy, and already half gone.
. g80 | It was a chest with a letter: "Do not dig here." The dog cannot read.
~ Nobody knows whose dog it is. He has gone again, with the lid.
- yes scruff-mcbark#0 | It is Scruff. He has eaten a whole ham of yours, on day {d}, and he pays his debts.
- yes spotless-fred#0 | It is Spotless Fred. After the sausage from day {d} he smells everything twice.
- yes spotless-fred#2 | It is Spotless Fred. He was looking for your purse, since day {d}. He has found another one.
- yes button#0 | It is Button, in his first castle garden. The basket from day {d} is too small for him now.
- yes button#1 | It is Button, the official dog. The collar from day {d} can be seen from time to time.
- yes longfellow#0 | It is Longfellow. His front is in the hole, and his back is still in the hall.
- yes filbert-quicktail#0 | He was looking for the acorns, too. There are 299 left since day {d}.
- yes knut-rattleby#2 | He was looking for a new bone. The old one was swapped for a sausage on day {d}.

# ghost | good
! There is light in the kitchen, but no cook. A spoon is stirring all alone.
. b11 | In the morning there was fresh bread on the table, and a grey soup. The bread is good.
~ Your grandfather once burned the soup. Perhaps he is still practising.
- yes saga-ghost-stay | Grandfather Cuthbert was allowed to stay on day {d}. He cannot sleep. He is not supposed to.
- yes saga-ghost-boo | Grandfather Cuthbert was allowed to try again on day {d}. Nothing burned. Nearly nothing.
- yes saga-ghost-six | Seven ghosts had a soup contest on day {d}. They want to see each other every week.
- yes gloria-glimmer#0 | It is Gloria, who sleeps in your room since day {d}. She cooks when she is scared of ghosts.
- yes gloria-glimmer#1 | The ghost from the mirror is out, since the vase flew on day {d}. He wants to be useful.
- yes ursula-halfawake#1 | It is no ghost. It is Ursula, asleep. You liked her soup on day {d}.
- yes lola-lightfinger#2 | Lola found an open window. She washed the plates, and then she could not stop.
- no crook:fabian-ghost | Fabian said that he would walk here every night. He was hungry, and he can bake!

# mice | good
! A very long line of mice walks through the hall. Each of them carries one grain, and looks important.
. b10 m1 | They put down a heap as high as the guard. Then they were gone, and so was one candle.
~ It must be a mistake. The mice of the king next door look exactly the same.
- yes regular:squeak-crumb | You gave their nation a crumb on day {d}, and a mouse can count.
- yes place:kitchen-nest | It is the family from under the oven. You had baked softly for them on day {d}, and this is the rent.
- yes regular:squeak-hole | The door in the east wall is from day {d}. It works in both directions.
- yes regular:squeak-cheese | Their queen is well again. She has eaten the yellow cheese from day {d}, and slept on the rest.
- yes regular:squeak-candle | There is light under your floor since day {d}. They can see now how much they have.
- yes regular:squeak-wool | The bridge over the kitchen holds, with your wool from day {d}. This was the first load.
- yes fair-mouse-door | They have a door with a lamp since day {d}. They ring before they come in.
- yes crumb#0 | There is peace since day {d}. The cats stood on both sides, and looked at the ceiling.
- yes crumb#1 | You had a very low table built on day {d}. The cats have nodded, so it must be all right.

# dance | good
! There is music in the square. Nobody has ordered it, and everybody is there.
. m6 | They danced until the moon went home. The judge has lost a shoe, and wants no other.
~ One man had hummed. That is how it always begins.
- no question:wall-music | You wanted music in every street, and no wall. That was day {d}. One can hear it.
- yes place:inn-song | It is the last song from the inn. You had asked for one more on day {d}, and it has not gone to bed since.
- yes regular:advisor-fiddler | The fiddler from day {d} has found a second fiddler. They do not agree, but it is fast.
- yes villager:Fiddler | The fiddler from day {d} brought two cows. They lead.
- yes clara-and-casimir#3 | The music box is open day and night, since day {d}. They wave from it.
- yes robin-the-bard#2 | Robin has a band since day {d}. The goose is the best of them.
- yes basil-purplefoot#1 | The dancing school from day {d} had its first exam. Everybody has purple feet.
- yes cosmo-clatterband#0 | Cosmo fell down some stairs again. You allowed it on day {d}. It was his best one.
- yes regular:grizel-love | Six people have talked to each other since day {d}. Tonight they dance, and nobody else has any room.
- yes regular:hollow-return | Somebody laughed at the well, and it was catching. You had bought the laughter back on day {d}.

# fish | good
! It rains. Then it rains fish. The cook runs in circles with a tub.
. b13 | Twelve buckets full, and one in the crown. The cook has cried with joy, and a little with fish.
~ The clouds had been over the sea, and had taken too much.
- yes captain:herrings | The herrings had promised to bring friends. You gave them a week of rest on day {d}.
- yes captain:whale | The whale from day {d} has sneezed. She says that it was on purpose.
- no question:dam | The wild river has jumped a little. It is still allowed to, since day {d}.
- yes marnie-the-fishwife#0 | Marnie's pier from day {d} stands exactly where the wind comes in.
- yes the-plop-family#2 | The Plop family wanted to rain something nicer today. You had said yes to every day.
- yes hoppington-green#0 | The choir of the frogs has sung for rain since day {d}. This is the last verse.
- yes papa-waddle#0 | The ducks of the pond from day {d} had told somebody up there what they like.
- yes regular:nella-home | Nella's father had told the fish about you. He can talk again, and he talks a lot.

# child | good
! A small light walks alone through the dark lane. Behind it walks a girl whom everybody has looked for all day.
. m6 p1 | She had only wanted to see where the street ends. It ends at a cow.
~ The cat had shown her the way. The cat says that it was the other way round.
- yes villager:Candle Maker | There is a candle at every corner since day {d}. She has counted them, all the way home.
- no regular:advisor-lamps | You kept the street lamps on day {d}. She followed one after the other.
- yes captain:island-child | She had a lantern from the ship with the candles. The child on the island has sent one back.
- yes humphrey-lampwick#1 | Humphrey found her with his lantern from day {d}. She has found the wall for him.
- yes question:bell | They remember the night when you let the bell ring, on day {d}. This time she rang it herself.
- yes edwin-nightlight#0 | She has Edwin's second candle. You had said on day {d} that one can need two.
- yes archibald-firstfoot#0 | Archibald had discovered her. He wanted to give her a name, but she had one.
- yes regular:nella-oil | She had borrowed Nella's lamp. It burns because of you, since day {d}.

# sorry | good
! A man climbs through your window at night. His sack is full. He puts it down and climbs out again.
. g70 m1 | In it was a purse, a spoon, and a note: "It did not make me happy. The spoon did, a little."
~ Nobody had missed anything. That made him rather sad.
- yes lola-lightfinger#0 | Lola put everything back on day {d}, and slept well. She has told the others.
- yes question:bread-thief | You forgave a father on day {d}. It has got around, in circles where one does not talk.
- yes crook:peg-leg | It was on the list of the old pirate, page two. He works it off since day {d}.
- yes crook:sack-man | An honest man with a purse stood before you on day {d}. It seems to be catching.
- yes crook:fabian-himself | It was Fabian, without a moustache. You gave him honest work on day {d}. He still likes windows.
- yes lola-lightfinger#3 | Lola has a quiet job with many keys since day {d}. He could not find a door that was open.
- yes question:runaway | Somebody has a bed again since day {d}. He had taken a few things along, back then.

# barrel | good
! A barrel rolls down the hill, right to your gate. Something in it goes clink, and something goes hic.
~ On it stands: NOT GOLD. In very careful letters.
- yes captain:silk | It has the same black flag on it as the silk from day {d}. They think that you are a good customer.
- yes captain:humming-crate | It hums. You had opened one that hums on day {d}.
- yes crook:warm-coins | The coins from day {d} were warm. These are warm, too.
- yes hilda-ciderpress#1 | Hilda gave a cask to your guards on day {d}. They have sent the bill to somebody else.
- yes villager:Barrel Maker | It has a window. So it is one of his, from day {d}. Somebody lives in it.
- yes job:story:spy:0 | Your spy still knows the smuggler from the roof. He is waving from the hill, and he is angry.
- yes delphine-splashwell#0 | It is Delphine's old holiday barrel, from day {d}. The new tenants are coins.
/ Roll it in | Send it back
= yes 60 | g90 | Clink was gold. Hic was a smuggler. He was very polite, and left through the bung hole.
= yes 40 | g60 m-2 | By morning three other kings had asked about a barrel. You said that you do not know barrels.
= no 60 | m4 | A merchant came for it, in tears. It was his wedding wine. He has kissed the guard.
= no 40 | g30 m2 | The owner has sent you thirty coins. He writes that nobody has ever sent it back.

# trees | good
! Something walks around the castle, slowly, and creaks. It is a small forest.
. w12 | In the morning it lay in front of the door, sawn and stacked. The forest had cleaned up.
~ It had lost its way. A forest does not like to ask.
- yes regular:grizel-trees | Grizel had said it on day {d}: do not ask how they got here.
- no place:forest-oak | It is the old oak with its children. You had let it stand on day {d}, and now it wanted to see who you are.
- yes forest-boots | You bought a hundred young trees on day {d}. They have learned to walk early.
- yes azura-of-the-woods#0 | The oldest tree may hum on, since day {d}. It has told the others what kind of a king you are.
- yes azura-of-the-woods#1 | The seed under your window is from day {d}. This is its family, on a visit.
- no question:oak | You left the oldest oak standing on day {d}. It has brought its old branches.
- yes filbert-quicktail#1 | Three hundred acorns are a forest now, and they know who has asked for it.
- yes sylvester-rentfree#3 | Sylvester's birds live with you since day {d}. He has paid the rent for them.
- yes saga-bean | It wanted to see the bean from day {d}. They have heard so much about it.

# dough | good
! The dough of the baker has got up too early. It is as big as a house, and out for a walk.
. b13 m2 | They have baked it where it lay down. The street is a roll now, and everybody has the piece at his door.
~ The baker had put a warm brick under it, and love.
- yes everyday11 | One drop of the potion, said Griselda on day {d}. The hiccups go away, she said.
- yes griselda-big | It is the loaf that did not stop growing. You had it made smaller on day {d}. It has remembered.
- yes poppy-the-baker#0 | Poppy has her bakery at the gate since day {d}. The dough wanted to see the castle.
- yes bakery-line | Poppy has two helpers since day {d}. Both of them had put in the yeast.
- yes lump-number-eleven#3 | A warm lump lies next to the dough since day {d}. They get on very well.
- yes job:hire:cook | Your cook sings to the dough since day {d}. It is a march.
- yes regular:smoulder-oven | Smoulder lies next to the oven since day {d}. It has never been so warm there.
- yes regular:grizel-wheat | Grizel had talked to the wheat on day {d}. It has listened.
`];
