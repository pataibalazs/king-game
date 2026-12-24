// What can happen in the dark, see court/nights.js. The ids of the visitors are those of the rows in the other files here,
// without the "special:" in front.
//
// # id | bad or good | the fact that is needed        (the last one is optional)
// ! what one sees                                     always the first sentence
// . change | how it ends                              when the king has nothing to decide
// ~ why it happened                                   when nobody has led to it
// - yes ben-the-carpenter#0 | why it happened         after this answer it is likely some days later. {d} is the day of the answer
// + yes ben-the-carpenter#0 | who stops it            after this answer it can end well, and then the next row is the change
// * change
// / yes | no                                          two buttons
// = yes 45 | change | what came of it                 after which button, how likely
// = with yes                                          this button is the one where the people of the + rows can help
//
// changes: as in weights.js, and "gold:1" is the share that a thief takes, "gold:0.3" a part of it, also for bread and wood
const NIGHT_TEXTS = [`
# thief | bad
! A thief walks over the roofs. His sack was empty an hour ago.
~ He wears socks. Nobody ever hears the ones in socks.
~ The guard saw him, and waved. The thief waved back.
- yes regular:advisor-lamps | You had the street lamps put out on day {d}. He finds his way very well.
- yes question:soldiers | You let the soldiers sleep on day {d}. They are good at it.
- yes humphrey-lampwick#0 | Humphrey watches the night with his eyes closed. You allowed it on day {d}.
- no humphrey-lampwick#1 | Humphrey got no lantern on day {d}. He ran after the thief, into the same wall as always.
- no crook:lock-man | You did not want a new lock on day {d}. The old one still opens with a spoon.
- no villager:Candle Maker | No candles for the lanes, you said on day {d}. The thief likes it dark.
- yes old-bedtime#1 | Since day {d} your guards go to bed at eight. One robber was not tired.
- yes olga-headfirst#2 | Your guards have been playing hide and seek since day {d}. The thief is winning.
- yes noona-shadowhand#0 | The guard was walking around a sundial with his torch. You allowed it on day {d}.
- yes agatha-longreed#1 | The guards on stilts saw him at once. Turning around takes them an hour.
- yes milo-lastflake#2 | Ten guards are up on a mountain with a snowman. That was day {d}.
- yes regular:glove-dog | You paid for a dog called Nothing on day {d}. And Nothing barked.
- yes regular:moth-uncle | Somebody on the roof looked away, for the first time. It was her uncle. You allowed it on day {d}.
- yes regular:velvet-offer-goose | There was no honk. You sold the goose on day {d}, and he has bitten nobody here since.
- yes regular:velvet-offer-puppy | Nobody barked. The very small dog lies in a glass case since day {d}.
- no regular:moth-purse | You sent Moth away on day {d}. She had offered to sit up there.
- yes rival:whistle | The new guards from day {d} heard a whistle, and looked the other way. It was a short whistle.
- yes rival:card | No lock is broken. Somebody has had a small key since day {d}.
- yes regular:hollow-night | You sold the last hour of the night on day {d}. He has used the one before it.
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
/ Chase him | Let him run
= with yes
= yes 45 | gold:0.2 | He threw the sack at the guard and ran. Nearly everything is still in it.
= yes 55 | gold:1 m-1 | The guard jumped after him. He is still on the roof and asks for a ladder.
= no 65 | gold:1 | He is gone, and so is the sack. One sock hangs on the weathercock.
= no 35 | gold:0.6 | He was in no hurry, and the sack had a hole. The children picked up the rest.

# fire | bad
! A roof is burning! The whole street stands in a row and passes buckets.
. w-9 p-2 m-3 | At midnight it was out. Two people have no bed now.
~ It was a candle, a curtain, and a man who wanted to read one more page.
~ Somebody had put his socks on the stove, to have it nice in the morning.
- no regular:thimblewick-chimney | The chimney said hm on day {d}, and you let it wait. Tonight it said more.
- no doug-deepwell#0 | You wanted no second well on day {d}. The row of buckets was very long.
- yes polly-popwell#0 | It began in your kitchen, with corn that jumps. You allowed a full sack of it on day {d}.
- yes saga-egg-hatch | The little dragon has the hiccups. You took him in on day {d}.
- yes saga-ghost-boo | Your grandfather has cooked again. You allowed it on day {d}.
- yes job:hire:apprentice | Your apprentice wanted to light one candle. He is very sorry, and has no eyebrows.
- no everyday16 | Something was stuck in the chimney on day {d}. Nobody was allowed to look.
- yes ruby-plus-four#1 | Five very small houses with five very small chimneys. You allowed them on day {d}.
- yes esme-gustaway#0 | It was only a small fire. Then came the wind that you bought on day {d}.
- yes zacharias-zapp#2 | You had pots banged for a storm on day {d}. It came late, with lightning.
- no regular:glove-roof | Roofs are so nervous, Rosalind Glove told you on day {d}. You had not paid her.
- yes rival:ermine | Lucian Vane carried a candle through the town in your fur collar, day {d}. He wanted to be seen.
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
. bread:1 | In the morning the shelf was empty, and very clean.
~ They came by ship, with luggage.
~ One rat found the door. She has a big family, and a loud voice.
- yes regular:velvet-offer-cat | They had heard that the cat is gone. You sold her on day {d}. They have told everybody.
- yes regular:velvet-more-cat | They had heard that the cat is gone. You sold her on day {d}. They have told everybody.
- no crook:poison-woman | She was an honest woman, and you sent her away on day {d}. The rats heard about it.
- yes miss-harriet-halt#1 | The cat got the red card, and you sent her out on day {d}. Somebody clapped.
- no everyday21 | You did not pay the cats on day {d}. Tonight they sat on the wall and watched.
- no regular:cat-kittens | Four kittens asked for a place on day {d}. They would be big now.
- yes opal-knockwell#3 | You had a door sawn on day {d}, for one mouse. She told everybody.
- yes lottie-underbed#3 | Nobody chases mice on Mondays any more. You signed it on day {d}.
- yes pascal-snugg#2 | The guards of the pantry are testing beds. Bed four is the best, they say.
- no marmalade#0 | A cat wanted to live in your kitchen on day {d}. You said no to her, and yes to this.
- yes fair-mouse-cat | The best cat of the town is Minister of Cheese now. He held the door open.
- yes villager:Pie Maker | They followed the ants, and the ants followed the pies. You let them all in on day {d}.
- yes regular:balm-whiskers | The cats have had Doctor Balm's medicine since day {d}. They sleep, and smile.
- yes rival:sheet | There is a new law with your name under it: The store stays open at night. You signed the empty sheet on day {d}.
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
. w-10 g-30 | Nobody is hurt. The cabbages have reached the sea.
~ It was built by the cousin of somebody. It is always the cousin.
~ The bridge was older than everybody who used it.
- yes question:bridge | It is free since day {d}, so everybody came. Even those who had nothing to do there.
- no winona-leftover#1 | One screw was missing. She stood in front of you on day {d}.
- yes lady-bisque#1 | Its guard looks after a bowl of soup now. Nobody counted the carts.
- no hulda-underbridge#0 | Hulda asked for wood on day {d}. She built the end of it with hope.
- yes angus-sinkwell#0 | One thick board was missing. Somebody learns to swim on it.
- yes crook:bang-man | Since the bang on day {d} everything here has been a little loose.
- yes yannick-softstep#2 | The road of footprints goes over it. Whose feet they were, one can see now.
- yes villager:Potter | Four hundred round pots came down the hill, and did not stop. You allowed them on day {d}.
- no rival:bridge | Lucian Vane had told you on day {d}, and asked for eight logs. For once he is sorry to be right.
- no regular:grumble-bridge | You did not believe Grumble on day {d}, so he moved away from under it. It misses him.
+ yes hulda-underbridge#0 | But Hulda stood under it and held it up until the cart was over. She growled only once.
+ yes winona-leftover#1 | But the last screw held. She has sat there since day {d}, and is very proud.
+ no question:bridge | But a coin from every cart has paid for new beams. It only groaned.
+ yes rival:bridge | But the eight logs from day {d} were under it. Somebody who hates wet shoes had counted them twice.
+ yes regular:marrow-medal | But Sergeant Marrow stood there in the dark and held it. He did not want to lose a bridge again.
+ yes regular:grumble-bridge | But Grumble was under it and held it up. By chance, he says. Every night by chance.
* w-2 m1

# storm | bad
! The wind has picked up a roof, and shows it to the neighbours.
. w-9 m-2 | It put the roof down again, on another house. Now that one has two.
~ The weather man had promised a nice evening. He has moved.
~ The hens had been lying flat on the ground since noon. Nobody asked them why.
- no regular:thimblewick-gutter | It was nothing, really, said Mrs. Thimblewick on day {d}. Four logs would have been enough.
- no kit-ridgeway#0 | Kit wanted to tile these roofs on day {d}. You had other plans.
- yes gordon-drizzle#0 | The gargoyle has held this roof for 400 years. You gave him a week off on day {d}.
- yes esme-gustaway#0 | You bought this wind yourself, on day {d}. It was in a bag.
- no crook:bad-news | A man told you about a hole in a roof on day {d}. You do not like bad news.
- no captain:storm-knee | The captain's knee knew it on day {d}. It has never been wrong.
- yes saga-balloon | It was tied to ninety bedsheets, and they wanted to fly. You allowed it on day {d}.
- yes mavis-breezeweaver#0 | It was tied to a kite. The biggest kite, you said yes to it on day {d}.
- yes nestor-nestwright#1 | On this roof there was a garden, a pond and a ballroom for sparrows. No nails, though.
- yes leopold-longstring#0 | His child flies very well since day {d}. She likes to take things along.
- no rival:beam | It began at the ninth beam. Somebody had counted them for you on day {d}.
+ yes kit-ridgeway#0 | But Kit's tiles held, all of them. The wind has a sore finger.
+ yes regular:thimblewick-gutter | But the gutter from day {d} held the roof, and Mr. Thimblewick held the gutter.
+ yes captain:storm-knee | But you had believed a knee on day {d}. Everything was tied down, even the mayor.
+ yes crook:bad-news | But the hole in the roof was closed since day {d}. The wind looked for it all night.
+ yes rival:beam | But the new beam from day {d} did not move, and it held the other eight by the hand.
+ yes regular:wenna-roof | But the wind had begun with the smallest house, and Old Wenna's roof held. After that it lost heart.
* w-2 m1

# wolves | bad
! Four wolves stand at the fence and count sheep. They are not trying to sleep.
~ It has been a long winter. They have already eaten the scarecrow's hat.
~ One of them can read. The sign says SHEEP.
- yes question:wolf | One of them is the father of five. You let him go on day {d}. He knows the way.
- yes crook:wolf-man | You paid the man who feeds them on day {d}. Now they come to thank you, hungry.
- yes dudley-drone#1 | He called the sheep very loudly on day {d}. The sheep did not come. These did.
- yes buttercup#0 | The cow has a little gate since day {d}. It opens for everybody.
- no errand-fence | You had no time for the fence on day {d}. There is no fence.
- no villager:Sheep Barber | The sheep got no coats on day {d}. One can see everything that is on them.
- no mira | Mira told you on day {d} that something big snores in the hills. It has woken up.
- yes corvus-strawhat#0 | The scarecrow is sitting down, since day {d}. He watched with interest.
- no regular:grumble-howl | You did not believe Grumble on day {d}, and he does not howl any more. The wolves have noticed it.
+ yes big-moppy#0 | Big Moppy went out to them. After his haircut he sees well, and he did not like what he saw.
+ yes longfellow#0 | Longfellow barked at the front gate and at the back gate at the same time. They thought he was two.
+ no question:wolf | Their leader is behind bars since day {d}. Without him they could not agree.
+ yes mira | The guards that you had sent into the hills know them by name. They went home, a little ashamed.
+ yes villager:Sheep Barber | The sheep wore their little coats. The wolves thought they were people, and said good evening.
+ yes regular:grumble-howl | Something large howled in the swamp. The wolves looked at each other and had to go. It was not him, says Grumble.
* m3
/ Send the guards | Throw them bread
= with yes
= yes 55 | m2 | The guards shouted, the wolves left, and the sheep went on chewing.
= yes 45 | b-8 g-30 m-1 | The wolves went left, the guards went right. In the morning two sheep were missing, and one boot.
= no 60 | b-7 m1 | They ate it all and bowed. A wolf with a full belly is only a dog with bad manners.
= no 40 | b-14 | They ate it all. Then they told their friends.

# boars | bad
! Something grunts in your field. There are five of them, and they have started with the turnips.
. bread:0.8 | They left the field dug, and very empty. One of them said thank you.
~ They had heard that you are generous.
~ The fence stood there. They went around it. It is not a long fence.
- yes clover-hopwell#0 | The rabbits had dug holes under the fence, since day {d}. Holes grow.
- no wurzel-strawsleeve#0 | You wanted no scarecrow for forty gold on day {d}. A scareboar would be dearer.
- yes corvus-strawhat#0 | You let the scarecrow sit down on day {d}. He lay down later.
- yes errand-swings-thanks | You shared the coins of the scarecrow on day {d}. He does not work for nothing.
- yes buttercup#0 | They came through the little gate for the cow. You wanted it on day {d}.
- yes count-jasper-beetroot#0 | The Count works there at night since day {d}. He is afraid of pigs.
- yes yannick-softstep#2 | A road leads through the cabbages now, in very large steps. They only followed it.
- no villager:Goatherd | Nobody came with a carrot on day {d}, so the goats came down alone. They left all the gates open.
+ yes wurzel-strawsleeve#0 | Then the scarecrow from day {d} fell on them. It was the wind, but they do not know that.
+ yes honest-rusty#1 | Then a fox said something to them in the dark. You had given him supper, and he keeps his word.
+ yes spotless-fred#0 | Then came Spotless Fred. He smelled five sausages that could walk.
* b-2 m1

# flood | bad
! The river is out for a walk. It has reached the bakery and looks in at the window.
. b-9 w-5 m-2 | It went home at dawn. The bread can swim, but nobody wants it.
~ It rained in the hills, and the hills never tell us anything.
~ The ducks had known it for days. They had put up a sign, but in Duck.
- no question:dam | You wanted the river to stay wild on day {d}. It is wild.
- no villager:Beaver Keeper | The beavers got no apples on day {d}. They have built the dam, as he said.
- no regular:thimblewick-pipe | Mr. Thimblewick took his thumb out of the pipe. You had let it wait on day {d}.
- yes the-plop-family#2 | You let their cloud rain a bit every day, for ever. This was the bit for today.
- no bomli-beardfoot#2 | Bomli's hole leads to the lake. He asked you for a plug on day {d}.
- yes puddles#0 | The village has a bigger puddle since day {d}. Tonight it met the river.
- yes papa-waddle#1 | The bigger pond from day {d} was full of ducks. Then it was full of river.
- yes regular:grizel-rain | The rain knew exactly where to fall, since day {d}. But nobody had told it when to stop.
- no regular:grumble-rain | There is no plug, Grumble told you on day {d}. You did not believe him, so he has looked for it. There is one.
+ yes question:dam | But the dam from day {d} held most of it. The mill turned so fast that it hummed.
+ yes villager:Beaver Keeper | But the beavers had eaten their apples and were in a good mood. They built a dam against it.
+ yes regular:thimblewick-pipe | But the pipe from day {d} drank it all. Mr. Thimblewick slept, with both thumbs.
+ yes bomli-beardfoot#2 | But Bomli had plugged the hole on day {d}. He plugged the river as well, he had wood left.
+ yes regular:grumble-geese | But Grumble sat down in the lane, and the river had to go around him. Since day {d} he has a friend here.
* b-2 m1

# ship | bad | harbour-open
! One of your ships sits on the rock. The captain says that the rock was not there yesterday.
~ It was there. It has been there for nine thousand years.
~ The helmsman had met a mermaid. She was a coat on a hook.
- no harbour-light | Captain Jonas asked you for a lighthouse on day {d}. He sends his regards.
- no captain:small-hole | The captain drew you a picture of the hole on day {d}. It is a big hole now.
- yes captain:fog | You allowed the shortcut through the fog on day {d}. It was the short way to the rock.
- no humphrey-lampwick#2 | Humphrey wanted a big light on exactly this rock. That was day {d}.
- no captain:storm-knee | His knee had told you on day {d}. Eight logs, he said.
- yes captain:biscuits | The sailors were short of biscuits since day {d}. They were asleep, dreaming of biscuits.
- yes captain:race | The race from day {d} is over. The other ship has won.
- yes marigold-brolly#3 | Everybody on board was counting old umbrellas.
- no regular:nella-dark | There has always been one small light on that shore. Since day {d} it is dark.
- no regular:nella-again | There has always been one small light on that shore. Since day {d} it is dark.
+ yes harbour-light | The lighthouse from day {d} showed every rock, and every boat came. Not one herring was lost.
+ yes captain:whale | The whale from day {d} gave the ship a push. She has not forgotten the nine loaves.
+ yes captain:small-hole | The ship has new boards since day {d}. The rock has a hole now.
+ yes regular:wim-captain | But Captain Wetfoot was near, and threw a rope. He asked if anybody had wet shoes. Everybody had.
+ yes regular:nella-oil | But there was one small lamp on the shore. Nella lights it every night, and you had paid for the oil.
+ yes regular:nella-again | But there was one small lamp on the shore. Nella lights it every night, and you had paid for the oil.
+ yes regular:nella-others | But the lamp burned for all who are late, since day {d}. One ship is very late, and very well.
* g20 m2
/ Send all boats | Wait for the tide
= with yes
= yes 60 | g-30 m2 | They got everybody home, and most of the cargo. The captain kissed the baker by mistake.
= yes 40 | g-60 | Everybody is safe. The cargo is not. The fish have pepper now, and they sneeze.
= no 50 | g-20 | At four the tide came and lifted her off. She pretends that nothing has happened.
= no 50 | g-110 m-2 | The tide came, and it took the ship along. The crew walked home, very slowly, past your window.

# hole | bad
! The market street has a hole. It is round and deep, and the bench of the mayor is in it.
. g-50 m-1 | The mayor was on the bench. He is well, and has a lot of questions.
~ Nobody dug it. It has always been there, only with a street on top.
~ Somebody looked down and said hello. Somebody said hello back.
- yes regular:dagny-dig-2 | Dagny has dug on, a little too far to the left. You paid for the pump on day {d}.
- yes regular:dagny-dig-3 | Dagny has dug on, a little too far to the left. You gave her the last coins on day {d}.
- yes bomli-beardfoot#0 | Bomli has been digging to the left since day {d}. This is left.
- yes bomli-beardfoot#1 | Bomli pulled something up through your floor on day {d}. Below, there is room now.
- yes mister-burrows#0 | The badger got his props on day {d} and turned left. The market is on the left.
- yes clover-hopwell#0 | Her cousins like to dig. She did say so, on day {d}.
- yes builder:cellar | You had the old cellar opened on day {d}. It is larger than anybody had thought.
- yes place-moles-embassy | The moles have an embassy here since day {d}. Tonight they had a ball.
- yes doug-deepwell#1 | Doug is digging one more well. He begins where he likes, since day {d}.
- yes filbert-quicktail#0 | Three hundred acorns were looked for here, since day {d}. He found one.
+ yes mister-burrows#2 | But the badger still had planks from day {d}. It is a bridge now, and children pay to jump on it.
+ yes crook:grugg | But Grugg sat down in it. Grugg fits. Grugg has carried the bench up again.
+ yes regular:grumble-cake | But Grumble lay down in it. He has the right shape. One walks over him, and says thank you.
+ yes regular:grumble-birthday | But Grumble lay down in it. He has had a birthday since day {d}, and he wanted to give something back.
* g-10 m2

# pots | bad
! Half the town stands under your window and beats on pots. They are not a good band.
~ It is nothing special. It has been building up.
~ Somebody had said that you sleep on nine pillows. It is seven.
- yes regular:advisor-doors | One coin more from every door, you said on day {d}. They have brought the doors.
- yes regular:advisor-bell | You let the bell ring at five on day {d}. They thought that you like noise.
- no regular:advisor-clerks | Your clerks got no free day on day {d}. They keep the beat.
- no question:bread-thief | A father is in prison for one loaf, since day {d}. His children stand in front.
- no question:donkey | They sing about the old donkey. You sent him away on day {d}. The donkey sings, too.
- no question:cake | The oldest one is there, with her stick. She has not forgotten the cake from day {d}.
- yes captain:biscuits | The sailors have found out about the biscuits. That was day {d}.
- yes crook:holiday-man | Those who came back from the holiday on day {d} have brought their shovels.
- no villager:Cobbler | The guards are down there, too. In holes, with some boots around them.
- yes regular:hollow-word | You sold the words thank you on day {d}. This is what they say now.
- yes regular:hollow-sunday | You sold their Sunday on day {d}. They have been awake since Monday, and it shows.
- yes rival:sheet | There is a new law with your name under it: Singing costs a coin. You signed the empty sheet on day {d}.
+ yes regular:advisor-fiddler | The fiddler from day {d} joined in, and suddenly it was a dance. Nobody knows any more why they came.
+ yes regular:advisor-cake | Somebody said that you had given them the cake on day {d}. They sang one song, a nice one, and went home.
+ yes regular:advisor-clerks | Your clerks came out and wrote everything down. On their free day! That made an impression.
+ yes regular:hollow-return | Then somebody had to laugh at the smallest pot, and then all of them. You had bought the laughter back on day {d}.
* m5
/ Go out to them | Close the curtain
= with yes
= yes 65 | b-6 m4 | You had bread brought and listened for an hour. It was mostly about chimneys.
= yes 35 | g-40 m1 | You went out in your nightshirt. They laughed so much that they forgot the rest. You paid for the pots.
= no 45 | m-5 | They played until four. There was a second part.
= no 55 | m-3 | It began to rain. They went home, wet, and they remember everything.

# tired | bad
! It is three in the morning, and every window is bright. Nobody in this town is asleep.
. g-40 b-4 | In the morning the baker fell into his dough. Half the shops stayed closed.
~ A baby began it. Then a dog had an opinion.
~ Somebody had asked whether the door was locked. Then everybody got up to look.
- yes ambassador-idris-sandrose#0 | It is the black drink that you bought on day {d}. They can hear their own hair grow.
- yes edwin-nightlight#3 | You allowed him to wake everybody up for the stars. There are a lot of stars.
- yes juno-the-small-moon#3 | All of them were allowed to stay up for the moon. She talks a lot.
- yes captain-cockadoodle#1 | You let four roosters sing on day {d}. They practise.
- yes alfred-dongworth#1 | You allowed him to ring at night on day {d}. HE DID NOT HEAR ANYBODY COMPLAIN.
- yes magnus-oompah#0 | There is still a tuba in the air, from day {d}. It looks for a way out.
- yes hopkin-barleybrew#0 | The last guests of the Foam Feast are looking for their shoes. They sing while they look.
- yes regular:grizel-tired | Grizel's magic from day {d} works. Nobody is tired. Nobody can stop.
- yes knut-rattleby#1 | He carries your wood at night, since day {d}. He rattles at every step.
- yes regular:hollow-night | You sold the last hour of the night on day {d}. Now nobody knows when it is over.
- yes regular:marrow-boy | A boy of eleven has had a drum since day {d}. He practises. He is not good yet.
- yes regular:balm-moon | They all have moon skin, says Doctor Balm since day {d}. So they sit at the window and look at their hands.
+ yes ursula-halfawake#2 | Then the bear doll got her story, and the whole street fell over. You had learned it by heart on day {d}.
+ yes captain-cockadoodle#0 | But you had bought ear plugs for everybody on day {d}. They only wanted to look at the moon together.
+ yes old-bedtime#0 | Then Bedtime went from door to door and looked at them. She did not have to say anything.
+ yes regular:nella-stars | Then Nella came with her long glass and showed them the stars, one after the other. At the ninetieth everybody slept.
* m3

# mill | bad
! The mill turns faster and faster. Now one of its sails is on its own way.
. w-7 b-5 | It landed in the duck pond. The ducks have a roof now, and the miller has three sails.
~ The miller says that four sails were always one too many.
~ A gust came from the left. Mills look to the right.
- no tilda | Tilda asked you for a new sail on day {d}. She had to use a tablecloth.
- no regular:odo-wheel | Two teeth were missing from the big wheel. Odo had counted them for you on day {d}.
- yes esme-gustaway#0 | She did say that this wind pushes mills. That was day {d}.
- no crook:bad-news | Go and look at your mill, said the man on day {d}. You did not look.
- yes mill-flour | You let it turn day and night, since day {d}. It has not slept, either.
- yes ingrid-insole#1 | The giant wanted to read the very big sign from day {d}. He held on to the mill.
- yes finn-highwind#0 | There is a kite in it. The string leads to your tower, since day {d}.
- yes question:pay | Everybody earns the same since day {d}, so nobody wanted to go up there and stop it.
+ yes tilda | But the sail that you paid for on day {d} came back by itself. Tilda had put a string on it.
+ yes regular:odo-wheel | But Odo has all the teeth in his wheel. He counted to seven, and it stood still.
+ yes crook:bad-news | But the roof had been mended on day {d}, and a man stood on it. He caught the sail, and complained.
* w-2 b3

# geese | bad
! The geese have opened the pantry. They are lined up by size, and they carry sandwiches.
. b-9 | They were gone in nine minutes. It was well planned.
~ A goose never forgets a bakery.
~ The one with the hat gave the orders. Nobody knows where she got the hat.
- yes goldie-the-wish-fish#2 | Forty geese hardly eat anything, said the fish on day {d}. The fish has never had geese.
- yes henny-penny#1 | Pip has a big family since day {d}. She has shown them how to open doors.
- yes job:hire:goose | Your goose trainer had taught them to fetch. That was day {d}. They fetched.
- yes place-mayor-eggs | The council of geese has met. They all voted for sandwiches.
- yes gudrun-thirdgoose#0 | She is the second goose since day {d}. Tonight she wanted to be the first.
- yes gwen-goosegirl#1 | Since the medal from day {d} Sir Honk thinks that he may.
- yes letter:hills-l-6 | The hungry goose from the hills has followed the biscuits. You had read the letter on day {d}.
- yes scribe:after:goose-knights | They wore helmets. You had a perch built for the first one on day {d}.
- yes regular:grumble-geese | You believed Grumble on day {d}. The blue goose is their leader now.
+ yes gregory-honk#1 | But Gregory gets fifteen gold from you, and stood in the door. HONK, he said. They put it all back.
+ yes honest-rusty#0 | But a fox sat on the last sack. He only said good evening.
+ yes regular:wenna-list | But Agatha stood in the door. She is old, and a goose, and you had bought her free on day {d}. They were ashamed.
* b-2 m1

# cold | bad
! It is so cold tonight that the fountain has stopped in the middle of a splash.
. wood:1 | Every stove in the town ate all night. The wood pile is a lot shorter.
~ The winter had left its hat here, and came back for it.
~ The guard's moustache froze. He could only say yes.
- yes winifred-flue#0 | The biggest chimney has stopped smoking. You found that healthy, on day {d}.
- no errand-chimneys | Forty chimneys asked you for wood on day {d}. Their teeth are still chattering.
- yes the-plop-family#3 | Nobody may light a fire in the hall, because of one snowflake. So they all lit two at home.
- yes fridolin-flurry#1 | The snowman stays for the summer, since day {d}. He has brought his own weather.
- yes road-winter-stay | Little Winter does it all alone this year. You allowed it on day {d}. He is very thorough.
- no regular:grizel-trees | The trees wanted to walk into your wood pile on day {d}. They are outside, and cold.
- yes letter:isle-l-0 | The Queen of the Isle has your warm morning breeze in a bottle, since day {d}.
- yes chilly-puddlefoot#0 | There is a snowman in the cellar. The milk is cold now. So is everything above it.
- no regular:marrow-snow | The young guards got no fire on day {d}. So they sat down at everybody else's.
+ yes lump-number-eleven#0 | But the warm lump went from bed to bed all night. You had let it sit on your lap on day {d}.
+ yes regular:smoulder-oven | But Smoulder lay down along the street and breathed out. Some shoes are a bit brown.
+ yes errand-chimneys | But forty chimneys still had wood from you. They invited the others.
+ yes regular:marrow-snow | But the young guards had a fire, since day {d}. They let the whole street stand around it, and sang a sad one.
+ yes regular:wenna-scarf | But Old Wenna's scarf had come out so long that it went around the whole street. You had paid for the wool.
* w-2 m3

# leaving | bad
! A family pulls a cart through the dark, very quietly. On top there is a clock, and a grandmother.
~ Somewhere else, they have heard, one house has two windows.
~ They did not want to wake anybody. The cart squeaks like an opera.
- no villager:Traveller | They had walked nine days to you, and you had no place for them on day {d}. Now they walk on.
- no ben-the-carpenter#0 | Ben wanted to build them a house on day {d}. They have waited under a table.
- no house-street | Nine cousins in one room, since day {d}. The clock was the last thing that fitted in.
- no crook:real-nose | It is the man with the real nose, and his nine. You did not believe him on day {d}.
- yes regular:advisor-doors | One coin more for every door, since day {d}. They have taken the door along.
- no kit-ridgeway#0 | It rains into their beds since day {d}. They hope that the rain stays here.
- no captain:homesick | It is the family of the sailor who cried. They want to fetch him themselves.
- no odette-shushby#0 | There were five babies, and you had no time on day {d}. They are the ones that one hears.
- yes regular:hollow-laugh | You sold the laughter of the market on day {d}. The children asked where one can still hear it.
- yes regular:hollow-green | The meadows have been grey since day {d}. The cow wanted to go first.
+ yes ben-the-carpenter#1 | Then the children saw the light in Ben's school, and sat down on the road. The cart turned around.
+ yes regular:advisor-statue | Then the smallest one wanted to climb on your statue once more. That took so long that they stayed.
+ yes regular:odo-flour | Then Odo stopped them on the road. He gave each of them one coin, and told them why.
+ yes regular:marrow-gate | Then they met a family with a cow at the gate, who had come in on day {d}. They talked until the morning, and all of them stayed.
* p3 m2
/ Run after them | Let them go
= with yes
= yes 60 | g-40 p2 | You carried the clock back yourself. They stay, and cousins are coming.
= yes 40 | p-2 m2 | They cried, you cried, the grandmother slept. They went all the same, but they write.
= no 70 | p-4 | In the morning a house was empty. On the table lay the key, and it was polished.
= no 30 | p-4 m-2 | They were the ones who knew where everything is. Nobody can find the big spoon.

# bell | bad
! The great bell has left its tower. It took the stairs.
. g-60 m-2 | It is in the square now, up to its knees. One can still ring it, if one is a mole.
~ A pigeon had sat down on it. It was the last straw, and a rather fat pigeon.
~ The rope was from the time of your grandfather. So was the knot.
- no alfred-dongworth#0 | Alfred wanted a new rope for twenty gold. HE HAD SAID IT CLEARLY, on day {d}.
- yes alfred-dongworth#1 | You allowed him to ring at night, too, on day {d}. The beam wanted its sleep.
- yes question:bell | You had it rung a whole night for a child, on day {d}. It was right. It was also heavy.
- yes winona-leftover#1 | The last screw went into the bridge on day {d}. The tower had asked for it as well.
- yes alfred-dongworth#2 | Eleven pupils on one rope. You allowed the lessons on day {d}.
- yes regular:advisor-bell | It has rung at five every morning since day {d}. Now it has overslept.
- yes babette-bang#3 | The ball with the drum is weekly now. The tower dances along.
- yes flora-wallside#1 | The tower has heard that a wall is allowed to dance. That was day {d}.
- no rival:rope | The rope was thinner than Old Clapper. He told you on day {d}, very loudly.
- no regular:glove-bell | Bells fall so suddenly, Rosalind Glove said on day {d}. You had not paid her.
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
