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
! A thief is on the roofs! He wants your gold.
& The thief is back! This time he has two sacks.
. gold:1 | The thief ran away with your gold. He only left one sock behind.
. gold:0.6 | The thief ran away, but his sack had a hole. The children found some of your gold.
- yes regular:advisor-lamps | yes question:soldiers | yes humphrey-lampwick#0 | no humphrey-lampwick#1 | no crook:lock-man | no villager:Candle Maker | yes old-bedtime#1 | yes olga-headfirst#2
- yes noona-shadowhand#0 | yes agatha-longreed#1 | yes milo-lastflake#2 | yes regular:glove-dog | yes regular:moth-uncle | yes regular:velvet-offer-goose | yes regular:velvet-offer-puppy
- no regular:moth-purse | yes rival:whistle | yes rival:card | yes regular:hollow-night
- yes place:inn-smiths | yes place:inn-portraits | yes place:inn-purse | no place:kitchen-poor | no place:forest-thieves
+ yes mender:thief-string | You paid Lotte Loop for wool on the chimneys. The thief fell over it. He ran away without his sacks. | g60 m4
+ yes place:inn-strong | You let Strong Hector stay in our town. He picked the thief up with one finger. Your gold is back.
+ yes gwen-goosegirl#0 | You let the goose Sir Honk guard your gate. He bit the thief in the trousers. Your gold is back.
+ yes gregory-honk#0 | You let the goose Gregory guard your gate. He bit the thief in the trousers. Your gold is back.
+ yes button#0 | You gave the puppy Button a home on day {d}. He barked, and the thief fell into a hay cart. Your gold is back.
+ yes ignatius-lock#0 | You let the cursed chest guard your gold. It bit the thief in the finger. He ran away without the gold.
+ yes question:wall-music | You gave wood for a high wall on day {d}. The thief could not climb it with his sack. He left it here.
+ no question:soldiers | You kept the soldiers awake on day {d}. They caught the thief. They were tired and very angry.
+ yes regular:bramble-5 | You helped Colonel Bramble to finish his wall. He shouted from it, and the thief dropped your gold.
+ yes humphrey-lampwick#1 | You bought Humphrey a lantern on day {d}. He saw the thief and caught him. He did not hit one wall.
+ yes moira-the-moat#1 | You paid for the crocodile's lessons. The thief fell into the moat, and it growled. Your gold is back.
+ yes violet-freshair#2 | You let Violet live by your treasure room. The thief smelled her perfume and ran. He is still washing.
+ yes regular:moth-purse | You paid Moth to guard your gold. She sat on the roof and shook her head. The thief gave it all back.
+ yes regular:moth-bars | You paid Moth to guard your gold. She sat on the roof and shook her head. The thief gave it all back.
+ yes regular:marrow-bench | You gave Sergeant Marrow a bench by your fire. He stood up and said good evening. The thief ran away.
+ yes regular:marrow-again | You gave Sergeant Marrow a bench by your fire. He stood up and said good evening. The thief ran away.
+ yes regular:grumble-socks | You believed Grumble on day {d}. He sat on the stairs and wanted the thief's socks. The thief ran away.
+ yes regular:nella-oil | You paid for the oil in Nella's lamp. She was awake and saw the thief. He was ashamed and gave it all back.
+ yes child:sword | You gave {child} a wooden sword on day {d}. She stood on the stairs and said: no. The thief was so surprised that he went.
+ yes child:hat | You paid for the hat that Thistle's goose ate. The goose was awake tonight. Your gold is back, with feathers on it.
* g20 m2

# fire | bad
! A roof is burning! The street passes buckets of water.
& Another roof is burning! The street runs for the buckets again.
. w-9 p-2 m-3 | The fire is out, but a house is gone. The cat saved only her cushion.
- no regular:thimblewick-chimney | no doug-deepwell#0 | yes polly-popwell#0 | yes saga-egg-hatch | yes saga-ghost-boo | yes job:hire:apprentice | no everyday16 | yes ruby-plus-four#1
- yes esme-gustaway#0 | yes zacharias-zapp#2 | no regular:glove-roof | yes rival:ermine
- yes place:kitchen-hot | yes place:kitchen-black
+ yes mender:fire-buckets | You gave Barnaby Brim wood for his buckets. One hung at every door. The fire was out before the cat woke up. | m5
+ yes doug-deepwell#0 | You gave Doug wood for a second well on day {d}. It is next door, so the fire was soon out.
+ yes regular:moth-purse | You paid Moth to sit on the roofs at night. She saw the smoke and woke everybody. She did it very softly.
+ yes regular:thimblewick-chimney | You gave Mrs. Thimblewick wood to mend the chimney. So the fire stayed small. She put it out with soup.
+ yes question:runaway | You let the young soldier come home on day {d}. This time he did not run away. He put the fire out alone.
+ yes regular:smoulder-respect | You gave the dragon Smoulder a little wood. He put his big foot on the fire, and it was out.
+ yes moira-the-moat#0 | You let Moira the Moat stay on day {d}. She lay down on the fire. Now the whole street is washed.
+ yes rival:rope | You bought Old Clapper a new rope on day {d}. He rang the bell, and everybody came in time.
+ yes regular:nella-wick | You bought Nella a new string for her lamp. She was awake, saw the fire and woke the whole street.
+ yes regular:grumble-rain | You believed Grumble on day {d}. He came out of the swamp and sat on the fire. He is always wet.
+ yes child:afraid | You told {child} that you are afraid, too. She was afraid, and she still ran for the first bucket. The fire is out.
* w-2 m2

# rats | bad
! Rats are in the pantry! They eat your bread and cheese.
& The rats are back in the pantry! They have brought their cousins.
. bread:1 | The rats ate all that they found. They even licked the shelf clean.
- yes regular:velvet-offer-cat | yes regular:velvet-more-cat | no crook:poison-woman | yes miss-harriet-halt#1 | no everyday21 | no regular:cat-kittens | yes opal-knockwell#3 | yes lottie-underbed#3
- yes pascal-snugg#2 | no marmalade#0 | yes fair-mouse-cat | yes villager:Pie Maker | yes regular:balm-whiskers | yes rival:sheet
- yes place:forest-oak | no place:kitchen-nest
+ yes mender:rats-flute | You paid Pippa Reed for her flute. She played, and the rats followed her out. They gave the bread back. | b6 m4
+ no place:forest-oak | You did not cut the old oak on day {d}. Its owls flew in and chased the rats away.
+ yes place:kitchen-nest | You let the mice stay under the oven. They were angry about the noise and sent the rats away.
+ yes crook:poison-woman | You paid Morgana for her rat poison on day {d}. The rats read the sign and left on their toes.
+ yes everyday21 | You paid Mister Felix's cats in silver. All of them came, and the rats ran away.
+ yes regular:cat-kittens | You let the four kittens stay on day {d}. They are big now, and they chased the rats away.
+ yes marmalade#0 | You let the cat Marmalade live in the kitchen. She chased the rats away. Then she wanted a fish.
+ yes regular:squeak-peace | You helped the mice to make peace with the cat. Squeak waved his small flag, and the rats went home.
+ yes baron-whiskers#1 | You fed the cat Baron Whiskers. He was too fat to run. He sat down in the door, and the rats left.
+ yes regular:grumble-milk | You believed Grumble about the milk. The rats met him in the pantry and ran away. Now he is a little sad.
* b-2 m1

# bridge | bad
! A cart full of cabbages is on the bridge. The bridge is breaking!
& Another cart is on the bridge. The bridge is breaking again!
. w-10 g-30 | The bridge broke. Nobody is hurt, but the cabbages are swimming to the sea.
- yes question:bridge | no winona-leftover#1 | yes lady-bisque#1 | no hulda-underbridge#0 | yes angus-sinkwell#0 | yes crook:bang-man | yes yannick-softstep#2 | yes villager:Potter | no rival:bridge
- no regular:grumble-bridge
- no place:forest-bridge | yes place:forest-river
+ yes mender:bridge-knock | You gave Egon Plumb wood for a strong bridge. It did not break. Every cart pays to cross it. | g30 m3
+ yes place:forest-bridge | You paid for new beams on day {d}. The bridge shook once, but it did not break.
+ yes hulda-underbridge#0 | You gave the troll Hulda wood for her bridge. She held yours up with her hands until the cart was over.
+ yes winona-leftover#1 | You put the last screw into the bridge on day {d}. It held! The screw is very proud.
+ no question:bridge | You took a coin from everybody on the bridge. It paid for strong new beams, and they held.
+ yes rival:bridge | You gave Lucian Vane wood for the bridge on day {d}. It did not break. This time his shoes stayed dry.
+ yes regular:marrow-medal | You bought Sergeant Marrow's medal. He held the bridge up in the dark. This time everybody came home.
+ yes regular:grumble-bridge | You believed Grumble about the bridge. He stood under it and held it up. He says that he only slept there.
+ yes child:builder | You let {child} go to the great workshop. She once wrote to the carpenter about the bridge. He did what she said.
+ no child:builder | You kept {child} here. She heard the bridge, and she put her machine under it. It hums there now.
* w-2 m1

# storm | bad
! A storm is here! The wind is pulling at the roofs.
& The storm is back! It is pulling at the roofs again.
. w-9 m-2 | The wind took a roof and put it on another house. Now that house has two.
- no regular:thimblewick-gutter | no kit-ridgeway#0 | yes gordon-drizzle#0 | yes esme-gustaway#0 | no crook:bad-news | no captain:storm-knee | yes saga-balloon | yes mavis-breezeweaver#0
- yes nestor-nestwright#1 | yes leopold-longstring#0 | no rival:beam
- yes place:forest-mast | yes place:forest-wind
+ yes mender:storm-stones | You paid Thea Tiler for heavy stones on the roofs. The wind could not lift them. It went home. | m5
+ yes kit-ridgeway#0 | You gave Kit wood to mend the roofs. Not one flew away. Only Kit's hat did.
+ yes regular:thimblewick-gutter | You gave Mrs. Thimblewick wood for the gutter on day {d}. It held the roof. Her husband held the gutter.
+ yes captain:storm-knee | You believed Captain Keel's knee on day {d}. Strong ropes held everything. Even the mayor was tied down.
+ yes crook:bad-news | You gave Corva wood for the mill roof on day {d}. The wind looked for the hole all night. Then it left.
+ yes rival:beam | You let Lucian Vane mend your roof on day {d}. The new beam held. Only his hair was a little untidy.
+ yes regular:wenna-roof | You gave Old Wenna wood for her roof. It held, and seven neighbours sat under it. The goose made room.
* w-2 m1

# wolves | bad
! Wolves are at the fence! They want to eat the sheep.
& The wolves are back at the fence! They are hungry again.
. b-8 g-30 m-1 | The wolves took two sheep and one boot. They brought the boot back.
. b-14 m-1 | The wolves ate the food of the sheep. Then they ate your supper, too.
- yes question:wolf | yes crook:wolf-man | yes dudley-drone#1 | yes buttercup#0 | no errand-fence | no villager:Sheep Barber | no mira | yes corvus-strawhat#0 | no regular:grumble-howl
- no place:forest-wolves
+ yes mender:wolves-crumb | You gave Hedda Crook bread for her tiny dog Crumb. He barked like a big one, and the wolves ran away. | m5
+ yes place:forest-wolves | You had the bushes cut on day {d}. The wolves could not hide. Everybody saw them, and they were ashamed.
+ yes big-moppy#0 | You paid for Big Moppy's haircut. Now the dog can see! He saw the wolves and chased them away.
+ yes longfellow#0 | You bought the dog Longfellow a longer basket. He barked at both gates at once. The wolves thought he was two.
+ no question:wolf | You kept the big wolf in prison on day {d}. The others did not know what to do without him. They went home.
+ yes mira | You sent guards into the hills for Mira. They know the wolves now. They shouted their names, and the wolves left.
+ yes villager:Sheep Barber | You paid for little coats for the sheep. The wolves thought they were people. They said good evening and left.
+ yes regular:grumble-howl | You believed Grumble about the howling. Tonight he howled very loudly. The wolves were afraid and ran away.
+ yes child:captain | You let {child} be captain at the border. She walked in front of the wolves until they went the other way.
+ no child:captain | You kept {child} here as captain of the guard. She looked at the wolves for a long time. They went home.
* m3

# boars | bad
! Wild boars are in your field! They are eating the turnips.
& The wild boars are back in your field! Now they want the carrots, too.
. bread:0.8 | The boars ate nearly the whole field. One of them said thank you.
- yes clover-hopwell#0 | no wurzel-strawsleeve#0 | yes corvus-strawhat#0 | yes errand-swings-thanks | yes buttercup#0 | yes count-jasper-beetroot#0 | yes yannick-softstep#2 | no villager:Goatherd
- yes place:forest-acorns
+ yes mender:boars-mustard | You paid Berta Radish for hot mustard on the fence. A boar licked it, and they all ran for water. | b6 m3
+ no place:forest-acorns | You did not cut the oaks on day {d}. Hazel shook the trees, and the boars ran home to eat acorns.
+ yes wurzel-strawsleeve#0 | You bought Wurzel a scarecrow on day {d}. The wind threw it on the boars, and they ran away.
+ yes honest-rusty#1 | You gave the fox Rusty supper for his work. He told the boars that a bear was coming. They ran away.
+ yes spotless-fred#0 | You gave the dog Fred a sausage. He thought that the boars were sausages, too. They ran very fast.
* b-2 m1

# flood | bad
! The river is too high! The water runs into the bakery.
& The river is too high again! The water is back in the bakery.
. b-9 w-5 m-2 | The water is gone now. It took the bread along, and the ducks are very fat.
- no question:dam | no villager:Beaver Keeper | no regular:thimblewick-pipe | yes the-plop-family#2 | no bomli-beardfoot#2 | yes puddles#0 | yes papa-waddle#1 | yes regular:grizel-rain
- no regular:grumble-rain
- yes place:forest-river | no place:forest-beavers
+ yes mender:flood-sacks | You gave Silas Sandbag wood for his shovels. His sacks lay at every door. The water stayed out. | m5
+ yes place:forest-beavers | You shared the trees with the beavers. They built a dam all night, and the water went back.
+ yes question:dam | You built the dam on day {d}. It stopped the water. A beaver looked at it and nodded.
+ yes villager:Beaver Keeper | You gave bread to the Beaver Keeper. His beavers built a dam, and the water stopped. Then they bowed.
+ yes regular:thimblewick-pipe | You paid to mend the water pipe on day {d}. All the water ran away through it. Mr. Thimblewick waved.
+ yes bomli-beardfoot#2 | You gave Bomli wood to close a hole on day {d}. He had some left. So he closed the way of the river, too.
+ yes regular:grumble-geese | You believed Grumble about the blue geese on day {d}. He sat down in the street and stopped the water.
* b-2 m1

# ship | bad | harbour-open
! One of your ships is sailing at the big rock! It is dark, and the captain cannot see it.
& Another ship is sailing at the big rock! This captain cannot see it, either.
. g-60 | The ship hit the rock. Everybody is safe, but the pepper fell into the sea. Now the fish sneeze.
. g-110 m-2 | The ship hit the rock and went down. The sailors are safe. They walked home in wet socks.
- no harbour-light | no captain:small-hole | yes captain:fog | no humphrey-lampwick#2 | no captain:storm-knee | yes captain:biscuits | yes captain:race | yes marigold-brolly#3 | no regular:nella-dark
- no regular:nella-again
- yes place:inn-sailors
+ yes mender:ship-bell | You paid Betsy Buoy for a bell on the rock. The captain heard it and turned. He said thank you to the rock. | g50 m3
+ yes harbour-light | You built the lighthouse on day {d}. The captain saw the rock and sailed around it. He waved to the light.
+ yes captain:whale | You fed the whale on day {d}. She pushed the ship away from the rock. Then she asked for bread.
+ yes captain:small-hole | You gave wood to mend the ship on day {d}. It hit the rock, but it did not break. The rock did.
+ yes regular:wim-captain | You dried Wim Wetfoot's shoes once. Now he is a captain. He pulled the ship away. His shoes are wet again.
+ yes regular:nella-oil | You paid for the oil in Nella's lamp. The captain saw the light and turned. All the sailors waved to her.
+ yes regular:nella-again | You paid for more oil for Nella's lamp. The captain saw the light and turned. All the sailors waved to her.
+ yes regular:nella-others | You paid for Nella's lamp on day {d}. It burns for everybody now. The captain saw it and turned in time.
+ yes child:sailor | You let {child} go to sea. She was on this ship, and she knows the rock. She sends you a kiss and a wet hat.
+ no child:sailor | You kept {child} here. She went out in her little boat and showed the captain the way.
* g20 m2

# hole | bad
! There is a big hole in the street! The mayor's bench is falling in, and he sits on it.
& There is another hole in the street! The mayor has a new bench, and it is falling in.
. g-50 m-1 | They pulled the mayor out with a rope. He is well, but he is very angry.
- yes regular:dagny-dig-2 | yes regular:dagny-dig-3 | yes bomli-beardfoot#0 | yes bomli-beardfoot#1 | yes mister-burrows#0 | yes clover-hopwell#0 | yes builder:cellar | yes place-moles-embassy
- yes doug-deepwell#1 | yes filbert-quicktail#0
- yes place:inn-sailors
+ yes mender:hole-hill | You paid Gustav Fillmore to fill the hole. It is not deep any more. The mayor climbed out alone. | m5
+ yes mister-burrows#2 | You gave the badger wood on day {d}. He put his last boards over the hole. Now children jump on them.
+ yes crook:grugg | You let Grugg live here. Grugg climbed into the hole. Grugg carried the mayor out, with the bench.
+ yes regular:grumble-cake | You believed Grumble about the cake. He lay down in the hole and filled it. The mayor fell on something soft.
+ yes regular:grumble-birthday | You gave Grumble a birthday on day {d}. He lifted the mayor out of the hole. That was his present to you.
* g-10 m2

# pots | bad
! People are under your window! They are angry and hit their pots.
& The angry people are back under your window! Now they have bigger pots.
. m-5 | They hit their pots until four in the morning. Nobody slept, not even the pots.
. g-30 m-3 | The noise was so loud that your curtain fell down. They waved to you and went on.
- yes regular:advisor-doors | yes regular:advisor-bell | no regular:advisor-clerks | no question:bread-thief | no question:donkey | no question:cake | yes captain:biscuits | yes crook:holiday-man
- no villager:Cobbler | yes regular:hollow-word | yes regular:hollow-sunday | yes rival:sheet
- yes place:kitchen-ghost
+ yes mender:pots-listener | You paid for Ida Harken's paper. She sat down and wrote down what they said. Then they went home happy. | m6
+ yes regular:advisor-fiddler | You paid the fiddler on day {d}. He played to the noise of the pots. Then everybody danced and went home.
+ no regular:advisor-cake | You gave the cake to everybody on day {d}. With a full mouth nobody can shout.
+ yes regular:advisor-clerks | You gave your clerks a free day. So they came out and listened to the people. Everybody went home happy.
+ yes regular:hollow-return | You bought the laugh back from Mr. Hollow on day {d}. One man laughed at his pot. Then they all laughed.
* m5

# tired | bad
! Nobody can sleep tonight! There is a light in every window.
& Nobody can sleep again! This time the whole street is cooking soup.
. g-40 b-4 | In the morning everybody was tired. The baker fell asleep in his dough.
- yes ambassador-idris-sandrose#0 | yes edwin-nightlight#3 | yes juno-the-small-moon#3 | yes captain-cockadoodle#1 | yes alfred-dongworth#1 | yes magnus-oompah#0 | yes hopkin-barleybrew#0
- yes regular:grizel-tired | yes knut-rattleby#1 | yes regular:hollow-night | yes regular:marrow-boy | yes regular:balm-moon
- yes place:inn-song | yes place:inn-crown | yes place:kitchen-ghost | no place:forest-witch
+ yes mender:tired-lullaby | You paid Nanny Lull to sing at night. She walked through the streets, and everybody fell asleep. | m5
+ yes ursula-halfawake#2 | You read a story to the bear's doll on day {d}. You read it again tonight, and the whole street slept.
+ yes captain-cockadoodle#0 | You bought ear plugs for everybody on day {d}. They put them in, and it was quiet. Then they slept.
+ yes old-bedtime#0 | You let Old Bedtime stay on day {d}. She looked in at every window. All of them went to bed at once.
+ yes regular:nella-stars | You paid for Nella's long glass. She let everybody count the stars. Soon they were all asleep.
* m3

# mill | bad
! The mill is turning too fast! A sail is flying off.
& The mill is turning too fast again! Another sail is flying off.
. w-7 b-5 | The sail fell into the pond. Now the ducks have a roof, and the mill is broken.
- no tilda | no regular:odo-wheel | yes esme-gustaway#0 | no crook:bad-news | yes mill-flour | yes ingrid-insole#1 | yes finn-highwind#0 | yes question:pay
- yes place:kitchen-mice
+ yes mender:mill-ox | You gave Frieda Cog wood for her ox Herbert. He held the mill with a rope. He did not even wake up. | b6 m3
+ yes tilda | You gave Tilda wood for a new sail on day {d}. She had tied it to a string. She pulled it back like a kite.
+ yes regular:odo-wheel | You gave Odo wood for his big wheel. He knows how to stop a mill. He counted to seven, and it stood still.
+ yes crook:bad-news | You gave Corva wood for the mill roof on day {d}. The sail fell on the strong new roof, and nothing broke.
+ yes child:roof | You gave the mill a new roof on day {d}. Thistle nailed it on herself, with too many nails. It stayed on.
* w-2 b3

# geese | bad
! The geese are in the pantry! They are stealing your bread.
& The geese are in the pantry again! This time they have a bag.
. b-9 | The geese ran away with your bread. The last one shut the door politely.
- yes goldie-the-wish-fish#2 | yes henny-penny#1 | yes job:hire:goose | yes place-mayor-eggs | yes gudrun-thirdgoose#0 | yes gwen-goosegirl#1 | yes letter:hills-l-6 | yes scribe:after:goose-knights | yes child:lessons | no child:hat
- yes regular:grumble-geese
- yes place:inn-circus
+ yes mender:geese-fox | You paid Dorothy Dabb to paint a fox on the door. The geese saw it and walked out backwards. | b5 m3
+ yes gregory-honk#1 | You paid the goose Gregory for his work. He stood in the door and said HONK. They put the bread back.
+ yes honest-rusty#0 | You took the fox Rusty's purse. He sat in the pantry and said good evening. The geese ran away.
+ yes regular:wenna-list | You paid for Old Wenna's goose Agatha on day {d}. She looked at the other geese. They were ashamed and left.
* b-2 m1

# cold | bad
! It is very cold tonight! Even the water in the fountain is ice.
& The cold is back! The guard's moustache is ice.
. wood:1 | Every house burned a lot of your wood. The snowman was the only one who slept well.
- yes winifred-flue#0 | no errand-chimneys | yes the-plop-family#3 | yes fridolin-flurry#1 | yes road-winter-stay | no regular:grizel-trees | yes letter:isle-l-0 | yes chilly-puddlefoot#0
- no regular:marrow-snow
- no place:forest-thieves
+ yes mender:cold-stove | You gave Hilda Ember wood for a big stove. The whole town sat around it. The mayor fell asleep on the cat. | m6
+ yes place:forest-thieves | You gave cold children half of the wood on day {d}. Tonight they brought dry wood to every house.
+ yes lump-number-eleven#0 | You let the warm lump sit on your lap on day {d}. Tonight it went from bed to bed and warmed all the feet.
+ yes regular:smoulder-oven | You let the dragon Smoulder warm the oven. Tonight he warmed the street. Some shoes are a little brown.
+ yes errand-chimneys | You gave the poor people a mountain of wood. They still had some. They let the whole town sit by their fires.
+ yes regular:marrow-snow | You gave the young guards wood for a fire on day {d}. The whole street stood around it and sang.
+ yes regular:wenna-scarf | You paid for the wool of Old Wenna's scarf. It is so long that the whole street wore it together.
+ yes child:doctor | You let {child} go to the doctors' school. She sent a box of warm socks. Nobody has a cold.
+ no child:doctor | You kept {child} here as a doctor. She went from door to door with hot soup. Nobody has a cold.
* w-2 m3

# leaving | bad
! A family is leaving the town! They have a cart, a clock and a grandmother.
& Another family is leaving the town! The first one wrote them a letter.
. p-4 | The family is gone. They cleaned the whole house first, and left the key.
. p-4 m-2 | The family is gone. Only they knew where the big spoon is. Now nobody can find it.
- no villager:Traveller | no ben-the-carpenter#0 | no house-street | no crook:real-nose | yes regular:advisor-doors | no kit-ridgeway#0 | no captain:homesick | no odette-shushby#0
- yes regular:hollow-laugh | yes regular:hollow-green
- no place:inn-packing
+ yes mender:leaving-cake | You gave Wanda Welcome flour for her cake. She gave the family two pieces. Now they want to stay for a third. | p3 m3
+ yes place:inn-packing | You played cards for a family that wanted to leave. They stayed. Tonight they told this family to stay, too.
+ yes ben-the-carpenter#1 | You let Ben build a school. The children saw it and did not want to go. So the whole family stayed.
+ no regular:advisor-statue | You kept the old statue. Their children climbed on it and did not come down. So it got late, and they stayed.
+ yes regular:odo-flour | You took the flour from Odo's mill. Tonight he gave the family some, too. They baked bread and stayed.
+ yes regular:marrow-gate | You let in a family with a cow on day {d}. They told this family how nice it is here. The cow nodded.
* p3 m2

# bell | bad
! The great bell is falling from its tower!
& The great bell is falling from its tower again!
. g-60 m-2 | The bell fell into the square. It sits deep in the ground now. Only the moles can ring it.
- no alfred-dongworth#0 | yes alfred-dongworth#1 | yes question:bell | yes winona-leftover#1 | yes alfred-dongworth#2 | yes regular:advisor-bell | yes babette-bang#3 | yes flora-wallside#1
- no rival:rope | no regular:glove-bell
- yes place:inn-song
+ yes mender:bell-knot | You paid the sailor Nell Halyard for a good knot. It held the bell. Only the pigeons fell off. | m5
+ yes alfred-dongworth#0 | You bought Alfred a new rope on day {d}. It held the bell, just over the mayor's hat.
+ yes sir-osbert-rustwick#2 | You paid Sir Osbert to train the young knights. They caught the bell with their shields. Now they hear nothing.
+ yes rival:rope | You bought Old Clapper a new rope on day {d}. It held the bell. He hung on it, too, and sang.
* g-10 m2
`, `
# bear | good
! A thief is running through the street with a sack! A bear is running after him.
. g80 m2 | The thief dropped the sack and ran away. The bear only wanted to hug him.
~ Nobody knows this bear. He did not say his name.
- yes honeybun#0 | It is the bear Honeybun. You shared your supper with him on day {d}.
- yes honeybun#1 | It is the bear Honeybun. You let him hug you on day {d}. Now he wants to hug everybody.
- yes ursula-halfawake#0 | It is the bear Ursula. You kept the forest quiet for her on day {d}. The thief was too loud.
- yes ursula-halfawake#3 | It is the bear Ursula. You let her dance with everybody on day {d}. She wants to dance with the thief.
- yes errand-bear | It is the bear from the mill. You gave him a mountain of rolls on day {d}. He likes you.
- yes road-winter-bears | It is one of Hazel's bears. You let her wake them up on day {d}. Now he cannot sleep.
- yes rosalie-berrychin#1 | It is the bear with the spoon. You shared the pie with him on day {d}. He likes you.

# caravan | good
! Traders are coming to the gate with their camels! Shall we open the gate for them?
~ The camel found the way to you. It says that it never gets lost.
- yes villager:Candle Maker | You bought candles for the streets on day {d}. The traders saw the light from far away.
- yes place:forest-bridge | You paid for new beams on day {d}. Now the traders dare to cross the bridge.
- no regular:advisor-lamps | You kept the street lamps on day {d}. The traders saw the light from far away.
- yes yep-and-nope#1 | You gave wood for a signpost on day {d}. It says LEFT and RIGHT. The traders went straight on, to you.
- yes twinkle-and-sons#0 | You let the little lights shine at your gate on day {d}. Their sign says FREE SOUP. The traders are hungry.
- yes crook:bang-man | You had the big rock blown up on day {d}. Now the road is free, and the camels can pass.
- yes everyday1 | You gave soup to travellers on day {d}. They told the traders how good it was.
- yes ambassador-idris-sandrose#1 | You sold turnips to a queen on day {d}. She told the traders how good they are.
- yes humphrey-lampwick#1 | You bought Humphrey a lantern on day {d}. He showed the traders the way. He bumped into a camel.
- yes ambassador-idris-sandrose#2 | You took in a horse with a hump on day {d}. It is a camel! These are its cousins.
/ Open the gate | Come tomorrow
= yes 75 | g110 b-4 | The traders ate your bread and sold their things until midnight. They paid you well.
= yes 25 | g70 b-8 m3 | The traders told stories until the morning. The camel laughed at the sad ones.
= no 50 | g50 | The traders slept at the gate and paid for it. One camel snored louder than the guard.
= no 50 | g10 m-1 | The traders went to the next town. One old man left you some coins for the light.

# families | good
! Many people are knocking at the gate! They want to live here.
. p5 m1 | They moved in at once. They brought their beds, a pig and a pot of warm soup.
~ They wanted to go to another king. But he has too many stairs.
- yes lady-lilac#0 | You paid for the flower festival on day {d}. They smelled the flowers from far away.
- yes place:kitchen-poor | You gave bread to hungry people on day {d}. They told everybody how kind you are.
- yes villager:Fiddler | You let the fiddler play for the cows on day {d}. These people have a cow. She wants to dance, too.
- yes question:feast | You paid for a great feast on day {d}. They heard of it, and they hope that there is some left.
- yes regular:advisor-fiddler | You paid for a fiddler on day {d}. They heard the music and followed it.
- yes song-tour | You bought Robin a cart on day {d}. He sang about you in their village. They came all the same.
- yes inn-sign | You bought beds for Maud's inn on day {d}. There is one for each of them tonight.
- yes stranger | You let a quiet stranger sleep in your stable on day {d}. He told them how kind you are.
- yes crook:real-nose | You let Nestor and his family live here on day {d}. These are his cousins. They all have his big nose.
- no regular:advisor-cake | You gave cake to everybody on day {d}. They heard about it. Now they want to live near your kitchen.
- yes regular:marrow-gate | You let in a family with a cow on day {d}. They wrote to all their cousins. Here they are!

# star | good
! A star fell from the sky! It is still warm. Shall we put it into your treasure chest?
~ The other stars moved closer together. You can hardly see the hole.
- yes celeste-farsight#0 | You named a star after your belly on day {d}. This is the one. It was too heavy for the sky.
- yes celeste-farsight#1 | You bought Celeste a telescope on day {d}. The star saw you wave. It wanted to come closer.
- yes square-observatory | You paid Galina to put your star on a map. That was on day {d}. Tonight she found it with her foot.
- yes twinkle-and-sons#0 | You let the little lights shine at your gate on day {d}. This one wants to visit them.
- yes juno-the-small-moon#0 | You gave the small moon wood for a ladder on day {d}. Tonight a star climbed down on it, and fell.
- yes professor-hoot#0 | You bought candles for the owl's night school on day {d}. The pupils saw the star first.
- yes edwin-nightlight#0 | You bought Edwin a candle on day {d}. The star thought that it was her little brother.
/ Into the chest | To the children
= yes 70 | g100 | It shines beautifully. A goldsmith saw it, cried, and paid a lot for it.
= yes 30 | g40 | In the morning it was only a stone. Somebody bought it and put his hat on it.
= no 100 | m7 | The star lights up the school now. The children do their sums at night, and they like it!

# dig | good
! A dog is digging in the castle garden! He has found something.
. g80 | It was a chest full of gold. The lid said: "Do not dig here." Dogs cannot read.
~ Nobody knows whose dog it is. He ran off with the lid.
- yes scruff-mcbark#0 | It is the dog Scruff. You gave him a whole ham on day {d}. This is his thank you.
- yes spotless-fred#0 | It is the dog Spotless Fred. You gave him a sausage on day {d}. He was looking for another one.
- yes spotless-fred#2 | It is the dog Spotless Fred. You let him look for your purse on day {d}. He has not stopped.
- yes button#0 | It is the puppy Button. You gave him a home on day {d}. He wants to give you something, too.
- yes button#1 | It is the puppy Button. You bought him a castle collar on day {d}. He lost it down there.
- yes longfellow#0 | It is the dog Longfellow. You bought him a long basket on day {d}. Only his back half is still in it.
- yes filbert-quicktail#0 | You let a squirrel dig up the garden on day {d}. The dog thinks that it is a game.
- yes knut-rattleby#2 | You swapped a bone for a sausage on day {d}. The dog is looking for the next bone.

# ghost | good
! A spoon is stirring the soup, but nobody holds it! There is a ghost in the kitchen.
. b11 | In the morning there was fresh bread on the table. There was also grey soup. The bread is good.
~ Your grandfather once burnt the soup. Perhaps he is still practising.
- yes saga-ghost-stay | It is your grandfather's ghost. You let him stay on day {d}. Ghosts cannot sleep, so he cooks.
- yes saga-ghost-boo | It is your grandfather's ghost. You let him cook his soup again on day {d}. Now he cannot stop.
- yes saga-ghost-six | You let seven ghosts hold a soup contest on day {d}. One of them wants to win the next one.
- yes gloria-glimmer#0 | It is the ghost Gloria. You let her sleep in your room on day {d}. You snore, so she cooks.
- yes gloria-glimmer#1 | You broke the ghost's mirror with a vase on day {d}. Now he is out, and he wants to help.
- yes ursula-halfawake#1 | It is no ghost. It is the bear Ursula, and she is asleep. You ate her soup on day {d}.
- yes lola-lightfinger#2 | It is no ghost. It is Lola. You let her wash the plates at night on day {d}. Now she cooks, too.
- no crook:fabian-ghost | It is no ghost. It is Fabian in a sheet. You gave him no bread on day {d}. So he baked some.

# mice | good
! A long line of mice is walking through the hall! Each one carries a grain of wheat.
. b10 m1 | The mice gave you all the grain. Then they went home. They took one candle along.
~ It must be a mistake. The mice of the next king look just like yours.
- yes regular:squeak-crumb | You gave the hungry mice a crumb on day {d}. Now they pay you back.
- yes place:kitchen-nest | You let the mice stay under the oven on day {d}. This is their rent.
- yes regular:squeak-hole | You gave the mice wood for a small door on day {d}. Now they use it to bring you presents.
- yes regular:squeak-cheese | You gave the mouse queen your yellow cheese on day {d}. She is well again. This is her thank you.
- yes regular:squeak-candle | You bought the mice a candle on day {d}. Now they can see how much grain they have.
- yes regular:squeak-wool | You bought the mice wool for a bridge on day {d}. It is ready, and this is the first load.
- yes fair-mouse-door | You gave the mice a door with a lamp on day {d}. Now they come to say thank you. They knocked first.
- yes crumb#0 | You made peace between the cats and the mice on day {d}. The cats hold the door open for them.
- yes crumb#1 | You gave the cats and mice a low table on day {d}. Tonight the mice bring the food.

# dance | good
! There is music in the square, and everybody is dancing!
. m6 | They danced until the morning. The judge lost a shoe and danced on without it.
~ One man started to hum. That is how it always begins.
- no question:wall-music | You chose music and not a wall on day {d}. Now there is a fiddle in every street.
- yes place:inn-song | You let the inn sing one more song on day {d}. The guests are still singing it.
- yes regular:advisor-fiddler | You paid for a fiddler on day {d}. Now he has a friend with a drum.
- yes villager:Fiddler | You let the fiddler play for the cows on day {d}. Tonight two cows show everybody the steps.
- yes clara-and-casimir#3 | You let Clara and Casimir's music box stay open on day {d}. Everybody dances to their song.
- yes robin-the-bard#2 | You bought Robin a drum and a goose on day {d}. Tonight his band plays. The goose is the best.
- yes basil-purplefoot#1 | You gave Basil wood for his dancing school on day {d}. Tonight his pupils show what they can do.
- yes cosmo-clatterband#0 | You let Cosmo fall down your stairs on day {d}. Tonight he fell down some more. It sounds lovely.
- yes regular:grizel-love | You paid Grizel to help shy people in love on day {d}. Tonight they all dance together.
- yes regular:hollow-return | You bought the laugh back from Mr. Hollow on day {d}. Now people laugh again, and they dance.

# fish | good
! It is raining fish! The cook runs around with a big tub.
. b13 | The cook filled every bucket. One fish fell into your crown. It is well, too.
~ The clouds came from the sea. They took too much along.
- yes captain:herrings | You let the herrings rest on day {d}. They promised to bring friends. Here they are!
- yes captain:whale | You fed the whale on day {d}. Tonight she sneezed, and all the fish flew to you.
- no question:dam | You built no dam on day {d}. The wild river jumped, and its fish jumped with it.
- yes marnie-the-fishwife#0 | You gave Marnie wood for a pier on day {d}. The wind blew all her fish into the town.
- yes the-plop-family#2 | You let the Plop family rain every day. That was on day {d}. Today they wanted to rain something nicer.
- yes hoppington-green#0 | You bought song books for the frogs on day {d}. They sang for rain. They sang a little too well.
- yes papa-waddle#0 | You paid for a pond for the ducks on day {d}. They asked the clouds for some fish.
- yes regular:nella-home | You welcomed Nella's father on day {d}. He told the fish how kind you are.

# child | good
! A lost girl is walking home through the dark! She has a small light. Everybody has looked for her.
. m6 p1 | The girl is home again. She wanted to see where the street ends. It ends at a cow.
~ The cat showed her the way. The cat thinks that the girl showed it.
- yes villager:Candle Maker | You bought candles for every street on day {d}. She followed them all the way home.
- no regular:advisor-lamps | You kept the street lamps on day {d}. She followed them all the way home.
- yes captain:island-child | You sent candles to a child on an island on day {d}. That child sent one back, and it lit the way.
- yes humphrey-lampwick#1 | You bought Humphrey a lantern on day {d}. He found the girl. She helped him past the wall.
- yes question:bell | You let the bell ring for a lost child on day {d}. It rang again tonight, and she heard it.
- yes edwin-nightlight#0 | You bought Edwin a candle on day {d}. He gave it to the girl. Teddy was very brave.
- yes archibald-firstfoot#0 | You let Archibald put up his flag on day {d}. She saw it from far away and knew the way home.
- yes regular:nella-oil | You paid for the oil in Nella's lamp on day {d}. Nella went out with it and found the girl.

# sorry | good
! A man is climbing in through your window! His sack is full. He wants to give something back.
. g70 m1 | There was a purse in it, and a letter: "I am sorry. I have kept the spoon until Friday."
~ Nobody had missed anything. That made him a little sad.
- yes lola-lightfinger#0 | You let Lola give your gold back on day {d}. She slept well after that. She told all the thieves.
- yes question:bread-thief | You forgave a poor father on day {d}. The other thieves heard of it, and one was ashamed.
- yes crook:peg-leg | You let the old pirate Petronella work for bread on day {d}. This was on her list.
- yes crook:sack-man | You met an honest man with a sack on day {d}. This thief wants to be honest, too.
- yes crook:fabian-himself | It is Fabian. You gave him honest work on day {d}. But he still likes windows better than doors.
- yes lola-lightfinger#3 | You gave Lola work with your keys on day {d}. She told this thief to say sorry.
- yes question:runaway | You let a young soldier come home on day {d}. He had taken a few things, and he was sorry.

# barrel | good
! A barrel has rolled down the hill to your gate! Somebody in it says "hic". Shall we roll it in?
~ The barrel says: NOT GOLD. The letters are very neat.
- yes captain:silk | You bought cheap silk on day {d}. The same people sent the barrel. It has their black flag on it.
- yes captain:humming-crate | You opened a box that hums on day {d}. This barrel hums, too. Perhaps it is a cousin.
- yes crook:warm-coins | You sold the old bell for warm coins on day {d}. There are warm coins in this barrel, too.
- yes hilda-ciderpress#1 | You let Hilda give the guards cider on day {d}. This is one of her barrels. The guards know it well.
- yes villager:Barrel Maker | You gave the Barrel Maker wood on day {d}. This barrel has a window, so it is one of his.
- yes job:story:spy:0 | You gave your spy Sora a ladder on day {d}. She took a robber's purse. This is the rest of his gold.
- yes delphine-splashwell#0 | You let the mermaid Delphine roll around here on day {d}. This is her old barrel.
/ Roll it in | Send it back
= yes 60 | g90 | There was gold in the barrel, and a smuggler. He was very polite. He left without his gold.
= yes 40 | g60 m-2 | There was gold in it. Then three other kings asked for their barrel. You said: "What barrel?"
= no 60 | m4 | It was the wine for a wedding. The happy man got it back and kissed your guard.
= no 40 | g30 m2 | The owner got his barrel back and sent you some gold. Nobody was ever so honest to him.

# trees | good
! Trees are walking around the castle! It is a whole small forest.
. w12 | In the morning there was a pile of wood at your door. The trees had even swept the steps.
~ The forest got lost. It was too shy to ask the way.
- yes regular:grizel-trees | You paid Grizel to call the dead trees on day {d}. These ones walk slowly. They have only now arrived.
- no place:forest-oak | You did not cut the old oak on day {d}. Tonight it came to say thank you. It brought its children.
- yes forest-boots | You paid for young trees on day {d}. They have learned to walk. They want to show you.
- yes azura-of-the-woods#0 | You saved the oldest tree on day {d}. It told all the other trees how kind you are.
- yes azura-of-the-woods#1 | You planted a seed under your window on day {d}. Its family has come to visit it.
- no question:oak | You did not cut the old oak on day {d}. It has brought you its dry branches.
- yes filbert-quicktail#1 | You said yes to the squirrel's forest on day {d}. Here it is. It has come on foot.
- yes sylvester-rentfree#3 | You let Sylvester's birds live with you on day {d}. He is a tree, and this is his thank you.
- yes saga-bean | You bought a magic bean on day {d}. The trees want to see it. They have heard so much about it.

# dough | good
! The baker's dough is as big as a house! It is rolling down the street.
. b13 m2 | They baked the dough in the street. Now everybody has a piece of bread at the door.
~ The baker had put a warm brick under it. And a lot of love.
- yes everyday11 | You let Griselda put magic drops on your bread on day {d}. One drop fell into this dough.
- yes griselda-big | You let Griselda shrink the giant loaf on day {d}. Now it wants to be big again.
- yes poppy-the-baker#0 | You gave Poppy wood for a bakery on day {d}. This is her dough. It wants to see the castle.
- yes bakery-line | You paid two helpers for Poppy on day {d}. Tonight both of them put yeast into the dough.
- yes lump-number-eleven#3 | You let the warm lump lie by the dough on day {d}. The dough liked it, and it grew and grew.
- yes job:hire:cook | You took Nora as your cook on day {d}. She sang to the dough, and it got up to dance.
- yes regular:smoulder-oven | You let the dragon Smoulder warm the oven on day {d}. It was so warm that the dough grew and grew.
- yes regular:grizel-wheat | You paid Grizel to make the wheat grow on day {d}. Now the flour grows, too.
`];
