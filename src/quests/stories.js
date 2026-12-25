// Who comes back and with what. The first visit is the character's own request from the cast files or requests.js.
// Head line: "# id | quest type, see quest-types.js | days until the next visit | plain or odd | chance | gift | lasting effect"
// Every other line is one later visit: "words | thanks | sorry | change | gift | lasting effect"
// "change" is what a yes moves: g gold, b bread, w wood, p people, "-" nothing. "w-6 / b-4": a yes costs 6 wood, a no 4 bread.
// "keepsake" is the effect of a later visit that leaves something to be seen, so the guest comes until it is there.
// A gamble has two later visits: the first is the good ending, the second the bad one.
const STORY_TEXT = `
# paloma-daub | collector | 7 | odd | rarely | portrait
Bigger, and even more useless! Two hundred and fifty gold. Or two hundred and a hug. No hug? Pity. | A true friend of art! Mind the wet paint. | Then I shall hang it in my own kitchen. | g-250
# hopkin-barleybrew | same | 6 | plain | often | mug | inn
The mugs are clean again, Your Majesty! Another Great Foam Feast is two hundred gold. Shall we? | Tune the tuba! We begin at sunset. | Then the pretzels will go stale. All four hundred. | g-200 p8
# greta-goldenrind | same | 5 | plain | sometimes | cheese
This one is three months old, Your Majesty, and it can nearly walk. Will you buy it for sixty gold? | If it knocks at night, do not answer. | Come along, cheese. We are going home. | g-60 b30
# doug-deepwell | changer | 4 | plain | sometimes
The well is so good that people are moving in, Your Majesty! May I dig one more? | Down I go again! Wave when you look in. | Then I shall have a rest. At the bottom. | p5 |  | people
The fellow at the bottom sent you this, Your Majesty. Will you have it? | He says it fits only one lock. He forgot which. | Then I will lower it back down. | p1 | key
# kit-ridgeway | series | 4 | plain | sometimes
The roofs hold, Your Majesty! Now the school drips on the slow readers. May I have twelve logs more? | Dry books at last! The children are furious. | Then they will learn to swim and read at once. | w-12 p4
One roof is left: yours, Your Majesty. A pigeon lives in your crown box! May I have eight logs? | Done by Friday! The pigeon may stay, yes? | Then keep a bucket near the bed. | w-8 p2 | nest
# linus-hum | changer | 5 | plain | sometimes | beehive | bread
The bees were busy, Your Majesty! They made too much again. Will you take a few jars? | Sticky fingers are a royal right! | Then I will eat it myself. With a big spoon. | b12
# bruna-the-blacksmith | series | 4 | plain | sometimes
The new anvil sings, Your Majesty! May I make nails for the whole village? | You will hear me by breakfast. Sorry in advance! | Then they must go on using glue. | g150
I made you a helmet and tested it with my hammer. Fifty gold, hammer not included. Deal? | It has one small dent. That was me. | Then my goat shall wear it. | g-50 | helmet
# big-otto-the-butcher | varied | 6 | plain | sometimes
A new sausage, Your Majesty! It has a secret in it, and it is very long. Forty gold. Deal? | It was apple! Nobody ever guesses apple. | More for me, then. That was the plan. | g-40 b20
My fire is hot, my sausages are lonely. May I invite the street? They pay, you bring fifteen loaves. | Bring bread! Bring everybody! Bring a bucket! | Then I will grill quietly. And cry. | g60 b-15 p3
# marnie-the-fishwife | changer | 5 | plain | often |  | pier
This is Gerald the Second, straight from your pier! Forty gold. He knows what he is worth. | He likes to lie on ice and be admired. | Back to the lake, Gerald. He never liked you. | g-40 b5 | fish
# hattie-brimble | series | 5 | odd | sometimes
I made a hat for your crown, Your Majesty, so it stays warm. May I put it on? It is forty gold. | Marvellous! Now you are a whole head taller. | Then I will wear it. There is always room on top. | g-40
One day when everybody swaps hats! Seventy-five gold for the brass band. May we hold it on Sunday? | Hurrah! Dibs on your crown. | Then we shall all go home with our own heads. | g-75
# odo-bigpumpkin | series | 6 | odd | sometimes | pumpkin
I only watered it twice, Your Majesty, and now it has a door. Sixty gold. Will you take this one too? | Mind the step! Somebody already lives in it. | Then I will move in. My wife has packed. | g-60 p2
# nell-turnipseed | series | 5 | plain | sometimes
There is still half a turnip left, Your Majesty. May I have six logs, and cook soup for everybody? | Bring a bowl! Better still, bring a bath. | Then the mouse gets it. The mouse did help. | w-6 p4
# corin-woolley | same | 6 | plain | sometimes
The lamb still will not walk, but she grows good wool. Would you buy slippers for twenty gold? | Warm feet, warm heart! Your slippers will be white. | Then she keeps her coat on. | g-20
# dilly-creamer | same | 4 | plain | often
I tripped, Your Majesty, and the milk turned into whipped cream! Do you want it? | Eat it fast! I am still wobbling. | Then the cats are having a party. | b6
# gwen-goosegirl | series | 5 | odd | sometimes
Sir Honk caught a thief, Your Majesty! It was the postman. A medal is forty gold. Shall we? | He salutes! Oh no. He bites the medal. | He will not forget this. He forgets nothing. | g-40 | bell
# abena-appleby | same | 6 | plain | sometimes
I baked your own apples into a pie, Your Majesty. Would you like them back? | The biggest slice is yours. By law, I hope! | Then I must eat it before it gets cold. | b8
# basil-purplefoot | series | 5 | odd | sometimes
Everybody has purple feet now, Your Majesty! May I open a dancing school? I need a small wooden floor. | One, two, squash! One, two, squash! | Then I will dance alone, in my tub. | w-5 g25
# morwen-mossycap | same | 6 | odd | often | stump | forest
These sing when it rains, Your Majesty. They are quite good in butter. Want some? | If you begin to hum, drink some water. | Good. They did not want to go, either. | b8
# wurzel-strawsleeve | once | 5 | odd | sometimes
The crows and I are friends now. May they build nests on your roof? They only eat a basket of bread. | They will bring you shiny things. Do not ask from where. | Then I must break it to them gently. | g150 b-10 | nest
# granny-purl | series | 6 | odd | sometimes
The scarf is finished, dear! It goes around the castle twice. Wrapping it costs a jar of coins. Yes? | There! Now it cannot catch a cold. | Never mind. I will turn it into one sock. | g-40
I still have wool, dear. Would your people like socks? One size: very big. It takes a whole purse. | Two people can share one. It is friendlier! | Then I shall knit the cat a tent. | g-60
# grandpa-whiskerby | collector | 5 | odd | rarely
Still no comb, Your Majesty. But they found a map in my beard, and a purse. Will you have them? | It shows the way to my left ear. | Back in they go, then. | g25 | map
# old-eustace | series | 4 | odd | sometimes
WHAT BELL? I HEAR NO BELL! A BIGGER ONE COSTS MORE, BUT NOT MUCH MORE! COULD WE, YOUR MAJESTY? | A BIT OF CHOWDER? YES, PLEASE! | NO NEED TO WHISPER, YOUR MAJESTY! | g-40 | bell
MY WIFE SAYS THAT I NEVER LISTEN! I THINK SO, AT LEAST! AN EAR TRUMPET IS NOT EXPENSIVE! COULD WE? | A CRUMPET? YES, WITH BUTTER, PLEASE! | GO? BUT I ONLY JUST CAME! | g-30
I AM A JUDGE NOW! BOTH SIDES SHOUT, I HEAR NOTHING, AND BOTH OF THEM PAY! WOULD YOU LIKE HALF? | A CALF? NO, NO! MONEY, YOUR MAJESTY! | CASE CLOSED! WHAT WAS THE CASE? | g40
I ASKED FOR A COAT AND THEY SOLD ME A GOAT! SHE IS WARM, TOO! HER HAY IS ONLY PENNIES! COULD WE? | A BOAT? NO, SHE IS QUITE ENOUGH! | A NOTE? I SHALL PIN IT ON HER! | g-15
# mother-taleweaver | varied | 7 | odd | rarely
Last time the dragon had just sneezed. Shall I tell the rest tonight? My fire needs a few sticks. | Then somebody knocked... but that is for next time! | Then nobody will ever know who sneezed back. | w-4
This tale has a king in it, dear. He looks like you, but thinner. May I tell it in town? | In the end, they all had soup. As one should. | Then he shall stay a frog. | p3
# finn-highwind | series | 4 | plain | sometimes
My kite took my brother's trousers up your tower! You may keep what is in the pockets. May I climb it? | He can stop hiding in the barrel now! | Then he has to wear a skirt to school. | g20
My kite went all the way to the next kingdom! Their king sent it back with a purse on it. Want it? | Tomorrow I let go again. By accident. | Then the kite keeps it. It flies much lower now. | g30
My kite is so strong now that it lifted the cat! He wants a helmet. It is ten gold. May he have one? | He is up! He looks very angry and very tall. | Then he only flies when there is no wind. | g-10
My new kite is Grandma's bed sheet, and she wants it back! Another one is fifteen gold. May I have it? | Up it goes! The wind can have the pillow, too. | Then I fly Grandma as well. She holds on tight. | g-15
# zuri-hoopla | once | 5 | plain | sometimes
# tib-and-tab | varied | 5 | odd | often
We swapped hats and forgot which of us had lunch! May we both eat again? That is four loaves. | Then I was Tab all along! Or was that you? | Then we will swap back and ask again. | b-4
We were born on the same day. Unfair! Two birthdays are one hundred gold and five loaves. May we? | I want the first! No, I want the first! | Then we will share the cake. Badly. | g-100 b-5
We played hide and seek, and we both hid. That was on Tuesday! Somebody to seek us is ten gold. Please? | Found! Wait. Which of us is still hiding? | Then you cannot see us now. Goodbye! | g-10
People pay to guess which of us is Tib. Nobody has ever won! You may keep the coins. May we go on? | Wrong again! It was Tab. We think. | Then we will tell them. When we know it. | g25
If one of us stands on the other, we are one tall lady! A very long coat is twenty gold. May we? | Good day. I am one lady. My tummy says hello. | Then we stay two short ones. | g-20
# sir-pip-of-the-pot | varied | 5 | odd | sometimes
I beat a dragon, Your Majesty! It was very small and said "meow". May I have a medal, for ten gold? | I will wear it on the pot! | Then I will find a bigger dragon. After my nap. | g-10
A knight needs a castle, Your Majesty. Mine is a table with a blanket. May I have five logs? | You may visit. The password is "soup". | Then the dragon will simply walk in! | w-5
# toby-tadpole | series | 5 | odd | sometimes
Morton has forty children now, Your Majesty. Forty! A bigger pond is thirty gold. May we? | He will name them all after you. All forty. | Then they must live in Mum's bath. | g-30
# lina-gallop | series | 5 | plain | sometimes
Thunder wants to race, Your Majesty! The others are brooms. You may keep the ticket money. May we? | On your marks! He already won in his head. | Then we will race in the attic. | g30
Thunder wants horseshoes, Your Majesty! He has no feet, but all the others have some. Ten gold? | He wears them round his neck. So smart! | He says that he is fast without. He is being brave. | g-10
I teach grown-ups to ride now, and Thunder never gets tired! They pay, and you may keep it. May I? | Heels down! No, not his. He has none. | Then they go on falling off the real ones. | g30
Thunder has a foal, Your Majesty! It is a wooden spoon. A very small saddle is fifteen gold. Please? | It can already stir! He is so proud. | Then he carries it himself. He is a good father. | g-15
# rowan-nesthead | series | 4 | odd | sometimes
They hatched! They think I am their mum, and they want a little bread. May we stay a bit longer? | They want worms. So do... no, I want pie. | Then I will teach them to fly on the way home. | b-5 | nest
# queen-mimi-the-small | varied | 6 | odd | sometimes
My garden and your kingdom should be friends. I bring one biscuit and my piggy bank. Do we agree? | Good. You may keep half of the biscuit. | Then it is war! After supper, though. | g15
My teddy is now my ambassador. He needs a chair at your table. A high one, for twenty-five gold. | He says thank you. He is shy. | He heard that, you know. | g-25
# sefa-lullaby | series | 6 | plain | sometimes
He sleeps all night in his cradle! Now all the other mums want one, Your Majesty. That is ten logs. | You are kind! I would clap, but, shhh. | Then they may take turns with ours. | w-10
# bram-and-little-bee | series | 5 | plain | sometimes
She came down for the swing! Now she wants a very long slide: five logs and twenty-five gold. May we? | Hold on tight, Bee! No, not to my hair. | Then she is going back up. I feel it. | g-25 w-5
# norbert-nodd | series | 3 | odd | sometimes
The rooster is quiet. But the owls ask "who" all night! Nightcaps cost a handful... zzz... of coins. | Zzz. Oh! Thank you. What did I ask for? | Then I shall answer them. It is... zzz. | g-30
Somebody snores in my room! It is me. A second bed, further away, costs... zzz... not much. Please? | Good night. And good night over there... zzz... | Then I sleep out here. You will hear me. | g-20
I sold fish in my sleep last night, Your Majesty! I have no fish. Will you take the money... zzz... Oh! | Good. Now I only need some... zzz... fish. | Then I must buy it all back tonight... zzz... | g30
The moon is too bright, Your Majesty. A curtain for it is not dear. My ladder is nearly... zzz... | Lovely and dark. Who said that? | Then I shut one eye. And then the... zzz... | g-15
# bertha-sudds | same | 5 | plain | often
I can smell that robe from the yard, Your Majesty. May I wash it? That much soap is fifteen gold. | It will be back by noon. Do not go outside! | Then I will just stand over there. Further away. | g-15
# prudence-tattle | varied | 4 | plain | often
Psst! You did not hear it from me, but your tax man buried something. Want to know where? | Under the third cabbage! I said nothing. | Then I must tell everybody else instead. | g30
Psst! May I hang the news on your gate? I never talk about prices, but paper is very cheap. | Page one: the king said yes! | Page one: the king has something to hide! | g-15
# rosalind-merryweather | series | 7 | plain | rarely | flower
We are married now, and his mother snores. May we buy some land, and have ten logs for a house? | You shall have the first pie from our oven! | Then we will sleep in the mill. It snores too. | g75 w-10 b5 | house
# gilbert-spoonwell | varied | 4 | odd | often
I was just passing, Your Majesty. For the third time. Is that pie I smell? One slice would do. | I will only have one slice. Per hand. | Then I will just stand here and sniff. | b-5
You need somebody to taste your food, Your Majesty. A plate of everything. May I be that hero? | Safe! Safe! Also safe. Is there more? | Then do not blame me when the pudding attacks. | b-8
# jingle-the-jester | varied | 4 | odd | often
Knock knock, Your Majesty! It took me three weeks to write. The end costs a handful of coins. Go on? | Nobody! That is why it is a sad joke. | Then you will never know who was there. | g-30
May everybody walk backwards for one day? They will drop coins, and you may keep them. Ouch. | Everybody turn around! Mind the stairs! | Then I shall walk backwards out of here. | g40
I juggle five eggs, Your Majesty! I have practised with four. May I have a cheap rug for the floor? | One, two, three, four... Who wants an omelette? | Then I must eat all five. That is also a trick. | g-10
I told a joke in the next village, and they paid me to leave. Half of it is yours. May I go again? | I know forty more! We shall be rich. | Then I tell it here. You had a choice. | g30
Nobody laughs here, Your Majesty. May I tickle the guards? A very long feather costs very little. | The big one giggles! He begged me not to tell. | Then I tickle myself. It never works. | g-15
# gaston-bigladle | varied | 5 | plain | often |  | kitchen
A cake as tall as the door! It eats ten loaves, and the ladder alone is fifty gold. Shall I bake it? | Whisks out! Somebody hold the ladder! | Then I will make a very sad biscuit. | g-50 b-10
I have the biggest pot in the land! May I cook one soup for everybody, with twenty-five loaves? | Somebody fetch my boat! I must stir it. | Then I will sleep in the pot. | b-25 p4
# chancellor-quillby | changer | 5 | plain | sometimes
A new law, Your Majesty: puddles must keep to the left. The signs are forty gold. Will you sign it? | I shall read it aloud to the puddles. | Then they will go on lying anywhere. | g-40
# dame-tally-coffers | changer | 5 | plain | sometimes
I found the coin, Your Majesty! It was in my shoe. May I now look in all other shoes? | Shoes off, everybody! One at a time. | Then I will keep limping, just in case. | g80 |  | gold
# celeste-farsight | changer | 5 | odd | sometimes
Your star waved at me, Your Majesty! A telescope to wave back costs a good bag of gold. May I? | I shall send it your regards. | Then it will think we are rude. | g-50
To your star, in a barrel! A few planks, and fireworks for a whole chest of gold. May I, Your Majesty? | I will bring you a piece! Close the window. | You are right. I have not packed a lunch. | g-100 w-5 | lantern
# orlando-archwright | changer | 5 | odd | rarely |  | tower
The tower leans a lot! A second one could hold it up. Two hundred and fifty gold, and fifteen logs? | Two leaning towers! They look like friends. | Then nobody sneeze near it, please. | g-250 w-15 |  | keepsake
# florian-holdstill | series | 4 | odd | sometimes
They want a statue of me, so I can go home. The stone costs one hundred gold. My nose says please. | At last! I may sit down. How does one sit? | Then I will be the statue. As always. | g-100
# duchess-wilhelmina-of-highcone | series | 5 | odd | sometimes
The door is perfect. So I bought a taller hat. Some boards and a good purse, and we do it again? | You understand fashion! Mind the chandelier. | Then I will come in through the roof. | g-60 w-8
# dowager-augusta-billows | once | 5 | odd | rarely
My hair won second place! A real race, with cannons, costs chests and chests of gold. May we? | Hoist my curls! Full speed ahead! | Then I shall drop my anchor right here. | g-300
# count-valentin-plumeworth | varied | 6 | odd | sometimes
The new mirror is lovely, but it cannot show my back. One more costs a purse as full as my hair. May I? | From every side! Oh, how will I ever leave? | Then you must describe my back to me. | g-60
I propose a day when everybody may look at me, Your Majesty. They pay, and you may keep it. May I? | You are welcome, all of you! | Then they must imagine me. Poor things. | g50
# baron-bristlewick | once | 5 | odd | sometimes
A walrus won the contest, Your Majesty. I demand a rematch! Judges cost a wagon full of gold. May we? | This time I shall use butter! | Then I bow to the walrus. Bitterly. | g-300
# prince-tibbles-the-small | varied | 4 | odd | sometimes
The pony is boring! Now I want a dragon! One hundred gold! And it must do my homework! Please? | Hooray! It can do my spelling first! | I will hold my breath! ... Is this long enough? | g-100
Bedtime is silly! I am nearly six! I want to stay up all night! The candles are fifty gold! Please? | Hooray! I will never... never... zzz. | This is the worst kingdom ever! Good night! | g-50
# princess-rosabel | series | 5 | odd | sometimes
I kissed the frog, Your Majesty. Now there are two. May the other one stay? Its bed is twenty gold. | They are so happy! They hold hands, sort of. | Then we will all live in the fountain. | g-20
# ambassador-idris-sandrose | varied | 7 | odd | sometimes | pot
My queen loves your turnip bread, Your Majesty! She offers gold for twenty-five loaves. Do we trade? | Splendid! Nobody has ever cried over turnips so. | Then I must bring her a drawing of one. | g200 b-25
My queen sends you a horse with a hump and two heavy bags. It eats fifteen loaves. Will you take it? | It spits only at people it likes! | Then I must walk home with it. | g100 b-15
# sir-cedric-clatterby | collector | 4 | odd | sometimes | helmet
I am free, Your Majesty! But I am so cold now. A softer armour is fifty gold. May I? | Wool! It is like being hugged by a sheep. | Then help me back into the old one, please. | g-50
# sir-osbert-rustwick | varied | 6 | odd | sometimes
Did I ever tell you of the Battle of the Soup, Your Majesty? It takes all evening, and a pot of soup. | It began with a spoon... get comfortable. | Then I will tell the stairs. They squeak back. | b-5
I still know all the moves, Your Majesty. Slowly. May I train the young knights, for a modest wage? | Lesson one: how to sit down safely. | Then I will train the cushions. | g-30
# wendel-manyshields | once | 4 | plain | sometimes
They came back, Your Majesty, and gave me their spears too. May I have a little wood for a rack? | My arms! I had forgotten about my arms! | Then please scratch my nose. | w-8
The sailors say "just hold this". It was a ship! A crane costs a chest of gold and a cart of wood. Yes? | Hooray! Now the crane can just hold this. | Then tell them that I am a very small crane. | g-100 w-10 |  | crane
# tamsin-loudwell | changer | 5 | odd | sometimes |  | guest
TA-DAAA! Some people still slept through that, Your Majesty. A bigger horn is fifty gold. May I? | TA-DAAAAAAA! Oh, that was the window. | Ta-da. (Very quietly.) | g-50
# isolde-kestrel | series | 5 | odd | sometimes
My falcon found the other socks, Your Majesty. 212 pairs. May we sell them, for you? | Warm feet for everybody! He is so proud. | Then he will put them back. One by one. | g40 | boot
# fergus-hedgeley | changer | 5 | odd | rarely
The lion looks like a potato, Your Majesty. A maze would hide it, for one hundred and fifty gold. | Lovely! If I am not back by Monday, shout. | Then we shall call it The Royal Potato. | g-150 |  | garden
# alfred-dongworth | varied | 6 | odd | sometimes | bell
DID YOU SAY YES LAST TIME? I DID NOT HEAR! MAY I RING AT NIGHT AS WELL? IT IS THIRTY GOLD! | FIGHT? NO, NO, I SAID NIGHT! | A KITE? THAT IS KIND, BUT NO. | g-30
MY PUPILS SAY THAT I SHOUT! WHAT IS SHOUT? MAY I TEACH THEM TO RING? THEY WILL PAY YOU! | DING! NOW THEY SAY "WHAT" AS WELL! | GOOD! WE START ON MONDAY! | g25
# bishop-barnabas | series | 6 | plain | sometimes
The roof is dry, Your Majesty! An organ to lift it again costs more gold than I can carry. May we? | Wonderful! You may hum, if you do not know it. | Then we shall sing with our mouths closed. | g-150 p5
# sister-philippa | same | 4 | plain | sometimes
They all came back, and they brought friends. The rich ones pay for two. May I have fifteen loaves? | Bless you! Grab a ladle, sire. | Then I will cut the potatoes smaller. | g60 b-15 p3
# little-lucian-lark | series | 4 | odd | sometimes
Laaaa... Still the same one, Your Majesty! People threw coins so I would stop. May I stop now? | Ah! ... What a quiet world it is. | Laaaaaaa... | g25
(He whispers.) I lost my voice, Your Majesty. May I buy a spoon of honey? The neighbours see no hurry. | Laaa... LAAAA! (Far away, somebody shuts a window.) | (He bows without a sound. The whole street claps.) | g-10
I sang to the cows, and they gave all their milk at once! They wanted to go home. May I sell it? | Laaaa! (All the cows hurry.) | Then I sing to the turnips. They cannot run. | g30
I know a second note now, Your Majesty! It lives next to the first. May I buy a thin book for both? | Laaaa. Looo. (He bows. That was the concert.) | Then I must keep them both in my head. It hums. | g-15
# hollis-of-the-hollow-oak | series | 6 | odd | sometimes
The bird knows forty words now, all rude. May it live with you? Its perch costs a bowl of coins. | It said thank you! In its own way. | It said something. I will not repeat it. | g-40 | nest
# humphrey-lampwick | changer | 5 | odd | sometimes
I bumped into the same wall all night, Your Majesty. May I buy a simple lantern? Or a softer wall? | Oh! So THAT is what the castle looks like. | Then I will hold my hands out in front. | g-30 | lantern | night
Ships steer by my lantern... yaaawn. A big light costs a full chest of gold and a pile of wood... zzz. | Now the whole sea can watch me sleep. | Then they must steer by my snoring... zzz... | g-200 w-10 |  | lighthouse
# doctor-mendlesham | series | 6 | odd | sometimes
A fresh idea: soup, but on the outside! Ten loaves make it thick, and my patients pay. May I try it? | They will smell so healthy! | Then we go back to Lionel. He is thrilled. | g60 b-10
Everybody is well, but green, Your Majesty. A lot of soap is sixty gold. May I buy it? | By Tuesday they will be nearly pink! | Then we say that it is the fashion. | g-60
# maestro-pompadello | varied | 6 | odd | sometimes
Straight beards are over, Your Majesty! Curls for you, and for everyone else, are twenty gold. May I? | Bellissimo! You look like a happy cloud. | Then I will curl the carpet. | g-20
Bald is brave, Your Majesty, but wigs are warm! May I build a wig shop by the gate, with five logs? | The goats will have to help. They do not know yet. | Then hats! No? Then nothing! | w-5 g30
# henrietta-fluff | same | 5 | odd | rarely
Cluck. (She puts a warm egg in front of you. Four more are under your throne. She waits for applause.) | Cluck! (She bows.) | (She takes the egg back. Somehow.) | b5
# dotty-brownfeather | once | 5 | odd | rarely
# captain-cockadoodle | once | 5 | odd | rarely
Cock-a-doodle! (Now they are four. People pay to make them stop, and you may keep it. May they sing?) | DOO! (In four voices. None of them match.) | ...doo. | g40
# papa-waddle | once | 6 | odd | rarely
Quack! (The little ones are big now. The pond is not. A bigger one costs a few beakfuls of coins.) | Quack, quack, quack! (They all jump at once.) | Quack. (They will take turns.) | g-30
# gregory-honk | series | 5 | odd | rarely
HONK. (He guarded the gate for five days. He puts out one foot for his pay. It is a small foot.) | HONK! (He bites every coin. They are real.) | HONK. (He now guards the gate against you.) | g-15
# marmalade | series | 5 | odd | rarely | cat
Meow. (She brought a friend. The friend brought a friend. They all like fish. A few bowls will do.) | Purrrr. (The whole floor shakes.) | (Three tails leave, very slowly.) | b-9
# midnight-mittens | once | 5 | odd | rarely
# baron-whiskers | varied | 4 | odd | rarely
Mrrrow. (It is now four minutes after breakfast. He is fading away. A snack could save him.) | (He eats. He does not look up.) | (He falls over, slowly, so everybody can see.) | b-5
Mrrow. (He has tried your throne while you slept. He would like one of his own, in cat size.) | (He sleeps next to it, on the floor.) | (He looks at you. He looks at your throne.) | w-6
# duchess-snowpuff | once | 6 | odd | sometimes
Miaow. (The cushion will do. Now it needs a small bed, and a room at a price that makes kings cry.) | (She allows you to touch one ear.) | (She sits down on your papers.) | g-100 w-5
# scruff-mcbark | series | 4 | odd | often
Woof! (He dug a hole in your garden. There was a chest in it. Do you want it?) | Woof! (He would rather have the stick.) | (He buries it again. Somewhere else.) | g150 | chest
# longfellow | once | 5 | odd | rarely
# big-moppy | once | 5 | odd | rarely
# spotless-fred | varied | 6 | odd | rarely
Sniff, sniff... AROOO! (He is sure that somebody hid half a cake behind the throne. May he look?) | (There was a cake. There is not one now.) | (He sits down and stares at the throne.) | b-6
Sniff! (He can find anything that is lost. Has the king lost a purse lately?) | AROOO! (There it is. He also found your other sock. In himself.) | (He finds you a stick anyway.) | g30
# button | once | 7 | odd | sometimes
Yap! (He is bigger now, and a bit hungrier. The castle's official dog needs a collar, for a fat purse.) | Yap! (He wags so hard that he falls over.) | (He tilts his head. The other way, too.) | g-50 b-3
# petunia-trotter | once | 5 | odd | rarely
# puddles | same | 6 | odd | rarely
Squee! (The new puddle is ready. Something shiny lies in the deepest spot. Will you jump in?) | SPLASH! (Your robe is brown now.) | (He shakes himself dry. Right here.) | g20
# buttercup | same | 5 | odd | rarely
Moo. (She came in, turned around and left ten full buckets. A bell for her costs a small bag of coins.) | Moo. (It means: you are welcome.) | (She drinks them herself. It looks strange.) | g-40 b25
# little-moo | once | 5 | odd | rarely
# woolly-winnie | once | 5 | odd | rarely
Baa! (She slept! She made you a blanket of herself, and brought spare wool to sell. Would you like it?) | (It is very soft. It smells of sheep.) | Baa. (She puts it back on.) | g30
# old-curlyhorn | once | 5 | odd | rarely
# nibbles | varied | 5 | odd | rarely
Meh. (He ate a law. Nobody knows which. A new book costs a mouthful of coins. May he finish this one?) | (He burps. It sounds quite official.) | (He looks at your robe instead.) | g-30
Meh! (He offers to cut your whole lawn, with his own teeth. You may sell the hay.) | (The lawn is short. So are the roses.) | (He starts with the carpet.) | g20
# patient-percy | series | 6 | odd | often
Hee-haw! (He sat for six days. He feels wonderful. Is there anything to carry?) | (He brings you a whole woodpile. Then he carries you.) | (He sits down again, relieved.) | w30
# chestnut | same | 6 | odd | rarely
Neigh! (Those were fine apples. For a few more, she will pull a cart to the market.) | (She takes the long way, past the orchard.) | (She looks at the empty bowl. Then at you.) | b-4 g25
# thimble | once | 5 | odd | rarely
# clover-hopwell | series | 5 | odd | rarely
(Sniff, sniff.) (She brought her family to see the field. All nine of them. They take small bites.) | (Nine noses wiggle at once.) | (It takes them an hour to leave.) | b-9
# prickle | once | 6 | odd | rarely
Snuffle! (Somebody hugged him! Now he would like a hug every day. Plasters cost only a little.) | (He blushes under his spikes.) | (He rolls into a ball. A small, round sigh.) | g-20
# honest-rusty | gamble | 5 | odd | rarely
Yip. (No hens are missing. Well, one, but she moved. May he guard them at night, for a light supper?) | (He winks. He should not have winked.) | (He leaves. There is a feather on his nose.) | b-4
Yip... (The hens are safe. He ate his basket, but it was a cheap one. May he have another?) | (He burps. He is truly sorry.) | (He leaves. He has to roll a bit.) | g-15
# filbert-quicktail | changer | 5 | odd | often
Chk! (He found the acorns! They are all trees now. Do you want a forest?) | (He forgets where he planted it.) | (He starts hiding them all over again.) | w30 |  | wood
# professor-hoot | changer | 5 | odd | sometimes | hourglass | odd
Hoo! (All his pupils passed. Two of them were awake. Grown-ups need a proper purse of gold. May he?) | Hoo-hoo! (Your lesson begins at one.) | (He turns his head away. All the way.) | g-60
# glint | collector | 5 | odd | rarely
Kraa! (Three buttons, a key and a gold tooth. He would like a biscuit for them.) | (He takes the biscuit and your ring.) | (He flies off. The candlestick is gone.) | g25 | key
# hoppington-green | once | 5 | odd | rarely
# slow-solomon | collector | 7 | odd | rarely
...Hello again. (He is looking for his hat. He never had a hat. A new one costs... very... little.) | ...Thank... (He will finish on Thursday.) | ...Oh. (He turns around. It takes all day.) | g-10 | hourglass
# crumb | series | 5 | odd | rarely
Squeak! (The cats said yes. Now they all want a table. A very low one.) | (Everybody sits down. Nobody eats anybody.) | (Squeak. They will eat on the floor.) | w-5
# fern-lightfoot | once | 5 | odd | rarely
# mister-burrows | gamble | 5 | odd | sometimes
Grumph. (He turned left and found an old room full of gold. It is in his way.) | Grumph! (He pushes it out. Good riddance.) | (He digs around it, muttering.) | g180 | chest
Grumph. (He turned left. That was the bakery. May he have a good load of wood for the floor?) | (He mends it. He keeps one bun.) | (He puts a rug over the hole.) | w-12
# honeybun | same | 6 | odd | rarely
Grrumble! (He gives the best hugs in the forest. They last an hour, with honey. Do you want one?) | (Your feet are off the floor.) | (He hugs a pillar instead. It cracks.) | b4 / w-5
# magnifico | once | 5 | odd | rarely
# bumbles | series | 5 | odd | rarely
Bzzz?! (Somebody told him that he cannot fly. He brought honey. Will you say that it is fine?) | BZZZ! (He flies into the wall, happily.) | (He walks home. It takes a while.) | b5
# goldie-the-wish-fish | gamble | 7 | odd | rarely
Blub! Second wish! Last time somebody asked for a longer nose. Will you be wiser? | Granted! It comes by post. | Blub. That was the wisest answer of all. | g200
Blub! I misheard. You did not wish for forty geese? They eat a cartload of bread. May they stay? | They already like you. Run. | Blub. Then I shall post them back. | b-20
# azura-of-the-woods | changer | 6 | odd | sometimes |  | animals
The tree gave you a seed, small king. May I plant it under your window? The gardener asks for little. | In a hundred years, look out. | Then the wind shall choose a place. | g-20 | flower | keepsake
# bomli-beardfoot | gamble | 5 | odd | rarely
I dug left and hit something! It clinks. May I pull it up through your floor? The winch is ten logs. | Lift your feet! HEAVE! Oh. There goes the carpet. | Then I will bury it better this time. | g200 w-10 | chest
I dug left. Left was the lake, Your Majesty. May I have twelve logs to plug the hole? | Hold your breath for one more minute! | Then you now have a pool in the cellar! | w-12 / b-10
# professor-inky | varied | 6 | odd | rarely
I can write eight letters at once! May I be your secretary, Your Majesty? Eight pens are twenty gold. | Lovely! I even bring my own ink. | Then I shall wave goodbye. It takes a while. | g-20
Most of your people swim like stones, Your Majesty. May I teach them in the moat? They will pay you. | Eight arms, so eight pupils at once! | Then do buy them all a bucket. | g40
# black-shape | varied | 7 | odd | veryRarely
豆豆豆!雨傘山、猫猫門? 七七七…餅! | 魚! | 月… 月… 豆腐。 | b-5
茶…茶…雨魚! 龍豆山門? | 餅門! 餅門! | 雲。 | g40
# ben-the-carpenter | varied | 5 | plain | sometimes | house
The family loves the house, Your Majesty! May I build a school? Ten logs, and sixty gold for the desks. | I will make the desks extra wobbly. For fun! | Then they will learn to count on sheep. | g-60 w-10 p5
People cross the brook on a cow, and she is tired. May I build a bridge of twenty logs? They will pay. | The cow says thank you! | Then we need a second cow. | g100 w-20
# henny-penny | series | 5 | odd | sometimes | nest
Pip had chicks, Your Majesty! They peck as well. May they join her? A bigger henhouse is forty gold. | A whole pecking army! You will be so safe. | Then I need thicker socks. | g-40 b10
# lady-lilac | series | 6 | plain | sometimes | flower
The flowers want to stay! A rose garden by the wall costs a small chest of gold. The thorns are free. | I will name the prickliest one after you! | Then I shall plant them in my hat. | g-100
# brother-ambrose | gamble | 7 | plain | rarely | map
The map led me in a circle, Your Majesty, but I found this on the way. Do you want it? | I also found my other sandal! | Then I will carry it round once more. | g200 | chest
The map was a soup recipe, Your Majesty. We got lost. May we have a big basket of bread with it? | Bless you! It was a good recipe, at least. | Then we will boil the map. | b-12
# farmer-gus | same | 5 | plain | often | wheat
Two carts this year, as I promised! One of them is mostly mice. May I sell that one to the cats? | Cats pay well this year! | Then I will teach the mice to carry. | g50 b20
# poppy-the-baker | series | 5 | plain | often | loaf
I bake buns with your face on them! May I sell them at the market? The dough alone is ten loaves. | Everybody wants to eat your nose first. | Then I must bake the mayor. He is less tasty. | g100 b-10
# robin-the-bard | varied | 5 | odd | sometimes | lute
My song has only nineteen verses now! A few coins more, because short ones are harder. Shall I sing it? | Verse one! "There was a king, and what a king..." | Then I will hum it. Behind the door. | g-15 p1
One lute is lonely, Your Majesty. May I start a band? A drum and a goose cost a hat full of coins. | And one, and two, and HONK! | The goose will be very hurt. | g-30 p1
# woody-the-woodcutter | same | 4 | plain | often | stump
The stumps are growing back! May I cut more trees, and sell the best ones? My lunch is twelve loaves. | I say sorry to each one first. | Then I shall go and hug them instead. | b-12 w25 g50
I gave all the trees a name, and now I cannot cut one! My cousin could. He eats ten loaves. May he? | Goodbye, Albert. Goodbye, Big Albert. | Good! It is Albert's birthday tomorrow. | b-10 w30
The squirrels carry twigs for me now, and people pay to watch! Lunch for all is twelve loaves. May we? | Left, right, left! That one is upside down. | Then they go on strike. Look at the tiny signs. | b-12 w20 g75
I can chop with my left hand, too, so I am twice as fast! And twice as hungry. Fourteen loaves, please? | Both hands say thank you. The left one waves. | Then they take turns. One chops, one holds my hat. | b-14 w30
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
