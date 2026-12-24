// Who comes back and with what. The first visit is the character's own request from the cast files or requests.js.
// Head line: "# id | quest type, see quest-types.js | days until the next visit | plain or odd | chance | gift | lasting effect"
// Every other line is one later visit: "words | thanks | sorry | change | gift | lasting effect"
// "change" is what a yes moves: g gold, b bread, w wood, p people, "-" nothing. "w-6 / b-4": a yes costs 6 wood, a no 4 bread.
// "keepsake" is the effect of a later visit that leaves something to be seen, so the guest comes until it is there.
// A gamble has two later visits: the first is the good ending, the second the bad one.
const STORY_TEXT = `
# paloma-daub | collector | 7 | odd | rarely | portrait
Bigger, and even more useless! Two hundred gold. Or one hundred and a hug. No? Two hundred. | A true friend of art! Mind the wet paint. | Then I shall hang it in my own kitchen. | g-200
# hopkin-barleybrew | same | 6 | plain | often | mug | inn
The mugs are clean again, Your Majesty! Another Great Foam Feast, for only twenty gold this time? | Tune the tuba! We begin at sunset. | Then the pretzels will go stale. All four hundred. | g-20 p5
# greta-goldenrind | same | 5 | plain | sometimes | cheese
This one is three months old, Your Majesty, and it can nearly walk. Will you buy it? | If it knocks at night, do not answer. | Come along, cheese. We are going home. | g-7 b5
# doug-deepwell | changer | 4 | plain | sometimes
The well is so good that people are moving in, Your Majesty! May I dig one more? | Down I go again! Wave when you look in. | Then I shall have a rest. At the bottom. | p4 |  | people
The fellow at the bottom sent you this, Your Majesty. Will you have it? | He says it fits only one lock. He forgot which. | Then I will lower it back down. | p1 | key
# kit-ridgeway | series | 4 | plain | sometimes
The roofs hold, Your Majesty! Now the school drips on the slow readers. May I go on? | Dry books at last! The children are furious. | Then they will learn to swim and read at once. | w-3 p3
One roof is left: yours, Your Majesty. Did you know a pigeon lives in your crown box? | Done by Friday! The pigeon may stay, yes? | Then keep a bucket near the bed. | w-3 p1 | nest
# linus-hum | changer | 5 | plain | sometimes | beehive | bread
The bees were busy, Your Majesty! They made too much again. Will you take a few jars? | Sticky fingers are a royal right! | Then I will eat it myself. With a big spoon. | b4
# bruna-the-blacksmith | series | 4 | plain | sometimes
The new anvil sings, Your Majesty! May I make nails for the whole village? | You will hear me by breakfast. Sorry in advance! | Then they must go on using glue. | g60
I made you a helmet and tested it with my hammer. Thirty gold, hammer not included. Deal? | It has one small dent. That was me. | Then my goat shall wear it. | g-30 | helmet
# big-otto-the-butcher | varied | 6 | plain | sometimes
A new sausage, Your Majesty! It has a secret in it. Will you try a slice? | It was apple! Nobody ever guesses apple. | More for me, then. That was the plan. | b3
My fire is hot and my sausages are lonely, Your Majesty. May I invite the whole street? | Bring bread! Bring everybody! Bring a bucket! | Then I will grill quietly. And cry. | b-6 p3
# marnie-the-fishwife | changer | 5 | plain | often |  | pier
This is Gerald the Second, straight from your pier! Fifteen gold. He knows what he is worth. | He likes to lie on ice and be admired. | Back to the lake, Gerald. He never liked you. | g-15 b2 | fish
# hattie-brimble | series | 5 | odd | sometimes
I made a hat for your crown, Your Majesty, so it stays warm. May I put it on? | Marvellous! Now you are a whole head taller. | Then I will wear it. There is always room on top. | -
One day when everybody swaps hats, Your Majesty! May we hold it on Sunday? | Hurrah! Dibs on your crown. | Then we shall all go home with our own heads. | -
# odo-bigpumpkin | series | 6 | odd | sometimes | pumpkin
I only watered it twice, Your Majesty, and now it has a door. Will you take this one too? | Mind the step! Somebody already lives in it. | Then I will move in. My wife has packed. | p1
# nell-turnipseed | series | 5 | plain | sometimes
There is still half a turnip left, Your Majesty. May I cook soup for everybody? | Bring a bowl! Better still, bring a bath. | Then the mouse gets it. The mouse did help. | w-2 p3
# corin-woolley | same | 6 | plain | sometimes
The lamb still will not walk, Your Majesty, but she grows good wool. Would you like to buy some? | Warm feet, warm heart! Your slippers will be white. | Then she keeps her coat on. | g-2
# dilly-creamer | same | 4 | plain | often
I tripped, Your Majesty, and the milk turned into whipped cream! Do you want it? | Eat it fast! I am still wobbling. | Then the cats are having a party. | b2
# gwen-goosegirl | series | 5 | odd | sometimes
Sir Honk caught a thief, Your Majesty! It was the postman. Shall we give Honk a medal? | He salutes! Oh no. He bites the medal. | He will not forget this. He forgets nothing. | g-1 | bell
# abena-appleby | same | 6 | plain | sometimes
I baked your own apples into a pie, Your Majesty. Would you like them back? | The biggest slice is yours. By law, I hope! | Then I must eat it before it gets cold. | b3
# basil-purplefoot | series | 5 | odd | sometimes
Everybody has purple feet now, Your Majesty! May I open a dancing school? | One, two, squash! One, two, squash! | Then I will dance alone, in my tub. | w-1 g10
# morwen-mossycap | same | 6 | odd | often | stump | forest
These sing when it rains, Your Majesty. They are quite good in butter. Want some? | If you begin to hum, drink some water. | Good. They did not want to go, either. | b3
# wurzel-strawsleeve | once | 5 | odd | sometimes
The crows and I are friends now, Your Majesty. May they build nests on your roof? | They will bring you shiny things. Do not ask from where. | Then I must break it to them gently. | g25 b-3 | nest
# granny-purl | series | 6 | odd | sometimes
The scarf is finished, dear! It goes around the castle twice. Shall we wrap it up? | There! Now it cannot catch a cold. | Never mind. I will turn it into one sock. | -
I still have wool, dear. Would your people like socks? One size: very big. | Two people can share one. It is friendlier! | Then I shall knit the cat a tent. | -
# grandpa-whiskerby | collector | 5 | odd | rarely
Still no comb, Your Majesty. But they found this map in my beard. Will you have it? | It shows the way to my left ear. | Back in it goes, then. | - | map
# old-eustace | series | 4 | odd | sometimes
WHAT BELL? I HEAR NO BELL! Could it be a BIT louder still, Your Majesty? | A BIT OF CHOWDER? YES, PLEASE! | NO NEED TO WHISPER, YOUR MAJESTY! | - | bell
# mother-taleweaver | varied | 7 | odd | rarely
Last time the dragon had just sneezed. Shall I tell the rest tonight, by your fire? | Then somebody knocked... but that is for next time! | Then nobody will ever know who sneezed back. | w-1
This tale has a king in it, dear. He looks like you, but thinner. May I tell it in town? | In the end, they all had soup. As one should. | Then he shall stay a frog. | p1
# finn-highwind | once | 4 | plain | sometimes
My kite flew off with my brother's trousers! May I climb your tower to get them? | He can stop hiding in the barrel now! | Then he has to wear a skirt to school. | -
# zuri-hoopla | once | 5 | plain | sometimes
# tib-and-tab | varied | 5 | odd | often
We swapped hats and now we cannot remember! Your Majesty, which of us had lunch? | Then I was Tab all along! Or was that you? | Then we will both have lunch again. | -
We were born on the same day, Your Majesty. That is unfair! May we have two birthdays? | I want the first! No, I want the first! | Then we will share the cake. Badly. | -
# sir-pip-of-the-pot | varied | 5 | odd | sometimes
I beat a dragon, Your Majesty! It was very small and said "meow". May I have a medal? | I will wear it on the pot! | Then I will find a bigger dragon. After my nap. | g-1
A knight needs a castle, Your Majesty. Mine is a table with a blanket. May I have planks? | You may visit. The password is "soup". | Then the dragon will simply walk in! | w-1
# toby-tadpole | series | 5 | odd | sometimes
Morton has forty children now, Your Majesty. Forty! May we make the pond bigger? | He will name them all after you. All forty. | Then they must live in Mum's bath. | g-2
# lina-gallop | series | 5 | plain | sometimes
Thunder wants to race, Your Majesty! All the other horses are brooms. May we? | On your marks! He already won in his head. | Then we will race in the attic. | -
# rowan-nesthead | series | 4 | odd | sometimes
They hatched, Your Majesty! They think I am their mum. May we stay a bit longer? | They want worms. So do... no, I want pie. | Then I will teach them to fly on the way home. | - | nest
# queen-mimi-the-small | varied | 6 | odd | sometimes
My garden and your kingdom should be friends. I bring one biscuit. Do we agree? | Good. You may keep half of the biscuit. | Then it is war! After supper, though. | -
My teddy is now my ambassador. He would like a chair at your table. A high one. | He says thank you. He is shy. | He heard that, you know. | -
# sefa-lullaby | series | 6 | plain | sometimes
He sleeps all night in his cradle! Now all the other mums want one, Your Majesty. | You are kind! I would clap, but, shhh. | Then they may take turns with ours. | w-2
# bram-and-little-bee | series | 5 | plain | sometimes
She came down for the swing, Your Majesty! Now she wants a slide. A very long one? | Hold on tight, Bee! No, not to my hair. | Then she is going back up. I feel it. | w-2
# norbert-nodd | series | 3 | odd | sometimes
The rooster is quiet now. But the owls! They ask "who" all night. Could you... zzz... | Zzz. Oh! Thank you. What did I ask for? | Then I shall answer them. It is... zzz. | -
# bertha-sudds | same | 5 | plain | often
I can smell that robe from the yard, Your Majesty. Will you let me wash it? | It will be back by noon. Do not go outside! | Then I will just stand over there. Further away. | g-1
# prudence-tattle | varied | 4 | plain | often
Psst! You did not hear it from me, but your tax man buried something. Want to know where? | Under the third cabbage! I said nothing. | Then I must tell everybody else instead. | g15
Psst! I know so much that I must write it down. May I hang the news on the gate? | Page one: the king said yes! | Page one: the king has something to hide! | -
# rosalind-merryweather | series | 7 | plain | rarely | flower
We are married now, Your Majesty, and his mother snores. May we build our own house? | You shall have the first pie from our oven! | Then we will sleep in the mill. It snores too. | w-4 b3 | house
# gilbert-spoonwell | varied | 4 | odd | often
I was just passing, Your Majesty. For the third time. Is that pie I smell? | I will only have one slice. Per hand. | Then I will just stand here and sniff. | b-2
You need somebody to taste your food, Your Majesty. All of it. May I be that hero? | Safe! Safe! Also safe. Is there more? | Then do not blame me when the pudding attacks. | b-3
# jingle-the-jester | varied | 4 | odd | often
Knock knock, Your Majesty! It took me three weeks to write. Shall I go on? | Nobody! That is why it is a sad joke. | Then you will never know who was there. | -
May everybody walk backwards for one day, Your Majesty? I will go first. Ouch. | Everybody turn around! Mind the stairs! | Then I shall walk backwards out of here. | -
# gaston-bigladle | varied | 5 | plain | often |  | kitchen
A cake as tall as the door, Your Majesty! I may need a ladder. Shall I bake it? | Whisks out! Somebody hold the ladder! | Then I will make a very sad biscuit. | b-5
I have the biggest pot in the land, Your Majesty! May I cook one soup for everybody? | Somebody fetch my boat! I must stir it. | Then I will sleep in the pot. | b-8 p2
# chancellor-quillby | changer | 5 | plain | sometimes
A new law, Your Majesty: puddles must keep to the left. Will you sign it? | I shall read it aloud to the puddles. | Then they will go on lying anywhere. | -
# dame-tally-coffers | changer | 5 | plain | sometimes
I found the coin, Your Majesty! It was in my shoe. May I now look in all other shoes? | Shoes off, everybody! One at a time. | Then I will keep limping, just in case. | g40 |  | gold
# celeste-farsight | changer | 5 | odd | sometimes
Your star waved at me, Your Majesty! A telescope to wave back costs forty gold. May I? | I shall send it your regards. | Then it will think we are rude. | g-40
One last thing: a barrel, fireworks, and me inside. To your star for one hundred and twenty gold? | I will bring you a piece! Close the window. | You are right. I have not packed a lunch. | g-120 w-2 | lantern
# orlando-archwright | changer | 5 | odd | rarely |  | tower
The tower leans more than planned, Your Majesty. A second one could hold it up. One hundred gold? | Two leaning towers! They look like friends. | Then nobody sneeze near it, please. | g-100 w-5 |  | keepsake
# florian-holdstill | series | 4 | odd | sometimes
They want a statue of me, so I can go home. The stone costs one hundred gold. My nose says please. | At last! I may sit down. How does one sit? | Then I will be the statue. As always. | g-100
# duchess-wilhelmina-of-highcone | series | 5 | odd | sometimes
The door is perfect, Your Majesty. So I bought a taller hat. Shall we do it again? | You understand fashion! Mind the chandelier. | Then I will come in through the roof. | w-3
# dowager-augusta-billows | once | 5 | odd | rarely
My hair won second place, Your Majesty! May we hold a real race on your pond? | Hoist my curls! Full speed ahead! | Then I shall drop my anchor right here. | -
# count-valentin-plumeworth | varied | 6 | odd | sometimes
The new mirror is lovely, but it cannot show my back. Twenty gold for one more. May I? | From every side! Oh, how will I ever leave? | Then you must describe my back to me. | g-20
I propose a day when everybody may look at me, Your Majesty. Free of charge! May I? | You are welcome, all of you! | Then they must imagine me. Poor things. | -
# baron-bristlewick | once | 5 | odd | sometimes
A walrus won the contest, Your Majesty. I demand a rematch! May we? | This time I shall use butter! | Then I bow to the walrus. Bitterly. | -
# prince-tibbles-the-small | varied | 4 | odd | sometimes
The pony is boring! Now I want a dragon! A small one! That does homework! Please? | Hooray! It can do my spelling first! | I will hold my breath! ... Is this long enough? | g-14
Bedtime is silly! I am nearly six! May I stay up all night, with a hundred candles? Please? | Hooray! I will never... never... zzz. | This is the worst kingdom ever! Good night! | g-8
# princess-rosabel | series | 5 | odd | sometimes
I kissed the frog, Your Majesty. Now there are two frogs. May the other one stay as well? | They are so happy! They hold hands, sort of. | Then we will all live in the fountain. | -
# ambassador-idris-sandrose | varied | 7 | odd | sometimes | pot
My queen loves your turnips, Your Majesty! She offers gold for ten carts. Do we trade? | Splendid! Nobody has ever cried over turnips so. | Then I must bring her a drawing of one. | g80 b-9
My queen sends you a horse with a hump, Your Majesty. It is not broken. Will you take it? | It spits only at people it likes! | Then I must walk home with it. | b-4
# sir-cedric-clatterby | collector | 4 | odd | sometimes | helmet
I am free, Your Majesty! But I am so cold now. A softer armour is twenty-five gold. May I? | Wool! It is like being hugged by a sheep. | Then help me back into the old one, please. | g-25
# sir-osbert-rustwick | varied | 6 | odd | sometimes
Did I ever tell you of the Battle of the Soup, Your Majesty? It takes all evening. | It began with a spoon... get comfortable. | Then I will tell the stairs. They squeak back. | -
I still know all the moves, Your Majesty. Slowly. May I train the young knights? | Lesson one: how to sit down safely. | Then I will train the cushions. | -
# wendel-manyshields | once | 4 | plain | sometimes
They came back, Your Majesty, and gave me their spears too. May I build a rack? | My arms! I had forgotten about my arms! | Then please scratch my nose. | w-2
Now the sailors say "just hold this". It was a ship! A harbour crane is one hundred gold. Please? | Hooray! Now the crane can just hold this. | Then tell them that I am a very small crane. | g-100 w-3 |  | crane
# tamsin-loudwell | changer | 5 | odd | sometimes |  | guest
TA-DAAA! Some people still slept through that, Your Majesty. A bigger horn is twenty gold. May I? | TA-DAAAAAAA! Oh, that was the window. | Ta-da. (Very quietly.) | g-20
# isolde-kestrel | series | 5 | odd | sometimes
My falcon found the other socks, Your Majesty. 212 pairs. May everybody have one? | Warm feet for all! He is so proud. | Then he will put them back. One by one. | - | boot
# fergus-hedgeley | changer | 5 | odd | rarely
The lion looks like a potato, Your Majesty. A maze would hide it. Fifty gold, and nobody finds it. | Lovely! If I am not back by Monday, shout. | Then we shall call it The Royal Potato. | g-50 |  | garden
# alfred-dongworth | varied | 6 | odd | sometimes | bell
DID YOU SAY YES LAST TIME? I DID NOT HEAR! MAY I RING IT AT NIGHT AS WELL? | FIGHT? NO, NO, I SAID NIGHT! | A KITE? THAT IS KIND, BUT NO. | -
MY PUPILS SAY THAT I SHOUT! WHAT IS SHOUT? MAY I TEACH THEM TO RING? | DING! NOW THEY SAY "WHAT" AS WELL! | GOOD! WE START ON MONDAY! | -
# bishop-barnabas | series | 6 | plain | sometimes
The roof is dry, Your Majesty! An organ so loud that it lifts again is thirty gold. May we? | Wonderful! You may hum, if you do not know it. | Then we shall sing with our mouths closed. | g-30 p2
# sister-philippa | same | 4 | plain | sometimes
They all came back, Your Majesty, and they brought friends. May I cook once more? | Bless you! Grab a ladle, sire. | Then I will cut the potatoes smaller. | b-6 p3
# little-lucian-lark | once | 4 | odd | sometimes
Laaaa... This is still the same one, Your Majesty. May I stop now? | Ah! ... What a quiet world it is. | Laaaaaaa... | -
# hollis-of-the-hollow-oak | series | 6 | odd | sometimes
The bird knows forty words now, Your Majesty, and all are rude. May it live with you? | It said thank you! In its own way. | It said something. I will not repeat it. | - | nest
# humphrey-lampwick | changer | 5 | odd | sometimes
I bumped into the same wall all night, Your Majesty. May I have a lantern? | Oh! So THAT is what the castle looks like. | Then I will hold my hands out in front. | g-2 | lantern | night
Ships steer by my lantern now... yaaawn. A big light on the rock? One hundred and eighty gold... zzz. | Now the whole sea can watch me sleep. | Then they must steer by my snoring... zzz... | g-180 w-3 |  | lighthouse
# doctor-mendlesham | series | 6 | odd | sometimes
A fresh idea, Your Majesty: soup, but on the outside! May I try it on my patients? | They will smell so healthy! | Then we go back to Lionel. He is thrilled. | b-4 p2
Everybody is well, but green, Your Majesty. May I buy a lot of soap? | By Tuesday they will be nearly pink! | Then we say that it is the fashion. | g-10
# maestro-pompadello | varied | 6 | odd | sometimes
Straight beards are over, Your Majesty! May I curl yours? And everyone else's? | Bellissimo! You look like a happy cloud. | Then I will curl the carpet. | g-2
Bald is brave, Your Majesty, but wigs are warm! May I open a wig shop by the gate? | The goats will have to help. They do not know yet. | Then hats! No? Then nothing! | w-1 g10
# henrietta-fluff | same | 5 | odd | rarely
Cluck. (She puts an egg in front of you. It is still warm. She waits for applause.) | Cluck! (She bows.) | (She takes the egg back. Somehow.) | b1
# dotty-brownfeather | once | 5 | odd | rarely
# captain-cockadoodle | once | 5 | odd | rarely
Cock-a-doodle! (He found three more roosters. They would like to sing together.) | DOO! (In four voices. None of them match.) | ...doo. | -
# papa-waddle | once | 6 | odd | rarely
Quack! (The little ones are big now. The pond is not.) | Quack, quack, quack! (They all jump at once.) | Quack. (They will take turns.) | g-2
# gregory-honk | series | 5 | odd | rarely
HONK. (He guarded the gate for five days. He puts out one foot for his pay.) | HONK! (He bites the coin. It is real.) | HONK. (He now guards the gate against you.) | -
# marmalade | series | 5 | odd | rarely | cat
Meow. (She brought a friend. The friend brought a friend. They all like fish.) | Purrrr. (The whole floor shakes.) | (Three tails leave, very slowly.) | b-3
# midnight-mittens | once | 5 | odd | rarely
# baron-whiskers | varied | 4 | odd | rarely
Mrrrow. (It is now four minutes after breakfast. He is fading away.) | (He eats. He does not look up.) | (He falls over, slowly, so everybody can see.) | b-2
Mrrow. (He has tried your throne while you slept. He would like one of his own.) | (He sleeps next to it, on the floor.) | (He looks at you. He looks at your throne.) | w-1
# duchess-snowpuff | once | 6 | odd | sometimes
Miaow. (The cushion is acceptable. Now it needs a bed. And the bed, a room.) | (She allows you to touch one ear.) | (She sits down on your papers.) | w-3
# scruff-mcbark | series | 4 | odd | often
Woof! (He dug a hole in your garden. There was a chest in it. Do you want it?) | Woof! (He would rather have the stick.) | (He buries it again. Somewhere else.) | g60 | chest
# longfellow | once | 5 | odd | rarely
# big-moppy | once | 5 | odd | rarely
# spotless-fred | varied | 6 | odd | rarely
Sniff, sniff... AROOO! (He is sure that somebody hid a cake behind the throne.) | (There was a cake. There is not one now.) | (He sits down and stares at the throne.) | -
Sniff! (He can find anything that is lost. Has the king lost anything lately?) | AROOO! (He found your other sock. In himself.) | (He finds you a stick anyway.) | -
# button | once | 7 | odd | sometimes
Yap! (He is a bit bigger now. He would like to be the castle's official dog.) | Yap! (He wags so hard that he falls over.) | (He tilts his head. The other way, too.) | b-2
# petunia-trotter | once | 5 | odd | rarely
# puddles | same | 6 | odd | rarely
Squee! (The new puddle is ready. He saved you the deepest spot.) | SPLASH! (Your robe is brown now.) | (He shakes himself dry. Right here.) | -
# buttercup | same | 5 | odd | rarely
Moo. (She walked in, turned around twice and left a full bucket. She would like a bell for it.) | Moo. (It means: you are welcome.) | (She drinks it herself. It looks strange.) | g-1 b4
# little-moo | once | 5 | odd | rarely
# woolly-winnie | once | 5 | odd | rarely
Baa! (She slept! She dreamt of a blanket made of herself. Would you like it?) | (It is very soft. It smells of sheep.) | Baa. (She puts it back on.) | -
# old-curlyhorn | once | 5 | odd | rarely
# nibbles | varied | 5 | odd | rarely
Meh. (He ate a law. Nobody knows which one. May he finish the book?) | (He burps. It sounds quite official.) | (He looks at your robe instead.) | -
Meh! (He offers to cut your whole lawn. He has brought his own teeth.) | (The lawn is short. So are the roses.) | (He starts with the carpet.) | -
# patient-percy | series | 6 | odd | often
Hee-haw! (He sat for six days. He feels wonderful. Is there anything to carry?) | (He brings you a whole woodpile. Then he carries you.) | (He sits down again, relieved.) | w9
# chestnut | same | 6 | odd | rarely
Neigh! (That was a fine apple. For two more, she will pull a cart to the market.) | (She takes the long way, past the orchard.) | (She looks at the empty bowl. Then at you.) | b-2 g8
# thimble | once | 5 | odd | rarely
# clover-hopwell | series | 5 | odd | rarely
(Sniff, sniff.) (She brought her family to see the field. All nine of them.) | (Nine noses wiggle at once.) | (It takes them an hour to leave.) | b-3
# prickle | once | 6 | odd | rarely
Snuffle! (Somebody hugged him! She wore thick gloves. Now he would like a hug every day.) | (He blushes under his spikes.) | (He rolls into a ball. A small, round sigh.) | -
# honest-rusty | gamble | 5 | odd | rarely
Yip. (No hens are missing. Well, one, but she moved. May he guard them at night?) | (He winks. He should not have winked.) | (He leaves. There is a feather on his nose.) | -
Yip... (The hens are safe. He ate his supper, his lunch and his basket. Will you forgive him?) | (He burps. He is truly sorry.) | (He leaves. He has to roll a bit.) | -
# filbert-quicktail | changer | 5 | odd | often
Chk! (He found the acorns! They are all trees now. Do you want a forest?) | (He forgets where he planted it.) | (He starts hiding them all over again.) | w12 |  | wood
# professor-hoot | changer | 5 | odd | sometimes | hourglass | odd
Hoo! (All his pupils passed. Two of them were awake. May he teach the grown-ups?) | Hoo-hoo! (Your lesson begins at one.) | (He turns his head away. All the way.) | g-6
# glint | collector | 5 | odd | rarely
Kraa! (Three buttons, a key and a gold tooth. He would like a biscuit for them.) | (He takes the biscuit and your ring.) | (He flies off. The candlestick is gone.) | - | key
# hoppington-green | once | 5 | odd | rarely
# slow-solomon | collector | 7 | odd | rarely
...Hello again. (He forgot his hat last time. He has no hat. May he rest here?) | ...Thank... (He will finish on Thursday.) | ...Oh. (He turns around. It takes all day.) | - | hourglass
# crumb | series | 5 | odd | rarely
Squeak! (The cats said yes. Now they all want a table. A very low one.) | (Everybody sits down. Nobody eats anybody.) | (Squeak. They will eat on the floor.) | w-1
# fern-lightfoot | once | 5 | odd | rarely
# mister-burrows | gamble | 5 | odd | sometimes
Grumph. (He turned left and found an old room full of gold. It is in his way.) | Grumph! (He pushes it out. Good riddance.) | (He digs around it, muttering.) | g80 | chest
Grumph. (He turned left. That was the bakery. May he have some planks for the floor?) | (He mends it. He keeps one bun.) | (He puts a rug over the hole.) | w-3
# honeybun | same | 6 | odd | rarely
Grrumble! (He gives the best hugs in the forest. They last an hour. Do you want one?) | (Your feet are off the floor.) | (He hugs a pillar instead. It cracks.) | - / w-2
# magnifico | once | 5 | odd | rarely
# bumbles | series | 5 | odd | rarely
Bzzz?! (Somebody told him that he cannot fly. He is worried. Will you say it is fine?) | BZZZ! (He flies into the wall, happily.) | (He walks home. It takes a while.) | -
# goldie-the-wish-fish | gamble | 7 | odd | rarely
Blub! Second wish! Last time somebody asked for a longer nose. Will you be wiser? | Granted! It comes by post. | Blub. That was the wisest answer of all. | g25
Blub! I misheard. You did not wish for forty geese, did you? May they stay? | They already like you. Run. | Blub. Then I shall post them back. | b-7
# azura-of-the-woods | changer | 6 | odd | sometimes |  | animals
The tree gave you a seed, small king. It must sleep under your window. May I plant it? | In a hundred years, look out. | Then the wind shall choose a place. | - | flower | keepsake
# bomli-beardfoot | gamble | 5 | odd | rarely
I dug left and hit something! It clinks. May I pull it up through your floor? | Lift your feet! HEAVE! Oh. There goes the carpet. | Then I will bury it better this time. | g70 w-3 | chest
I dug left. Left was the lake, Your Majesty. May I have some wood to plug the hole? | Hold your breath for one more minute! | Then you now have a pool in the cellar! | w-4 / b-4
# professor-inky | varied | 6 | odd | rarely
I can write eight letters at once, Your Majesty! May I be your secretary? | Lovely! I even bring my own ink. | Then I shall wave goodbye. It takes a while. | -
Most of your people swim like stones, Your Majesty. May I teach them in the moat? | Eight arms, so eight pupils at once! | Then do buy them all a bucket. | -
# black-shape | varied | 7 | odd | veryRarely
豆豆豆!雨傘山、猫猫門? 七七七…餅! | 魚! | 月… 月… 豆腐。 | -
茶…茶…雨魚! 龍豆山門? | 餅門! 餅門! | 雲。 | -
# ben-the-carpenter | varied | 5 | plain | sometimes | house
The family loves the house, Your Majesty! May I build a school next door? | I will make the desks extra wobbly. For fun! | Then they will learn to count on sheep. | w-4 p3
People cross the brook on a cow, Your Majesty, and she is tired. May I build a bridge? | The cow says thank you! | Then we need a second cow. | w-3 p2
# henny-penny | series | 5 | odd | sometimes | nest
Pip had chicks, Your Majesty! They peck as well. May they join her? | A whole pecking army! You will be so safe. | Then I need thicker socks. | b3
# lady-lilac | series | 6 | plain | sometimes | flower
The flowers want to stay, Your Majesty! A rose garden by the wall is forty gold. The thorns are free. | I will name the prickliest one after you! | Then I shall plant them in my hat. | g-40
# brother-ambrose | gamble | 7 | plain | rarely | map
The map led me in a circle, Your Majesty, but I found this on the way. Do you want it? | I also found my other sandal! | Then I will carry it round once more. | g60 | chest
The map was a soup recipe, Your Majesty. We got lost and hungry. May we eat with you? | Bless you! It was a good recipe, at least. | Then we will boil the map. | b-5
# farmer-gus | same | 5 | plain | often | wheat
Two sacks this year, as I promised! One of them is mostly mice. Will you buy them? | The mice are free of charge! | Then I will teach the mice to carry. | g-6 b5
# poppy-the-baker | series | 5 | plain | often | loaf
I bake buns with your face, Your Majesty! The iron for the nose alone is twenty gold. May I? | Everybody wants to eat your nose first. | Then I must bake the mayor. He is less tasty. | g-20 b5
# robin-the-bard | varied | 5 | odd | sometimes | lute
I wrote a song about you, Your Majesty! It has nineteen verses. Shall I sing it? | Verse one! "There was a king, and what a king..." | Then I will hum it. Behind the door. | g-2 p1
One lute is lonely, Your Majesty. May I start a band? We have a drum and a goose. | And one, and two, and HONK! | The goose will be very hurt. | g-3 p1
# woody-the-woodcutter | same | 2 | plain | often | stump
The stumps are growing back, Your Majesty! May I cut more trees, for another big lunch? | I say sorry to each one first. | Then I shall go and hug them instead. | b-3 w12
`;

const parseChange = (text) => {
  const names = { g: 'gold', b: 'bread', w: 'wood', p: 'people' };
  const words = text.split(' ');
  const parts = words.filter((word) => word && word !== '-');
  const pairs = parts.map((part) => [names[part[0]], Number(part.slice(1))]);
  return Object.fromEntries(pairs);
};

const STORIES = {};
let currentStory = null;
STORY_TEXT.trim().split('\n').forEach((line) => {
  const isHead = line.startsWith('# ');
  const cells = line.replace(/^# /, '').split('|').map((cell) => cell.trim());
  if (isHead) {
    const [id, kind, days, type, chance, gift, effect] = cells;
    currentStory = { kind, days: Number(days), type, chance, gift: gift || '', effect: effect || '', later: [] };
    STORIES[id] = currentStory;
    return;
  }
  const [words, thanks, sorry, changes, gift, effect] = cells;
  const [yesText, noText = ''] = changes.split('/');
  const change = parseChange(yesText);
  const changeIfRefused = parseChange(noText);
  currentStory.later.push({ words, thanks, sorry, change, changeIfRefused, gift: gift || '', effect: effect || '' });
});
