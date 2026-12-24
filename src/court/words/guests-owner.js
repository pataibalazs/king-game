// What is at stake when the guests of the castle come, on their first and their later visits. See weights.js for how a row is read.
COURT_TEXTS.push(`
# ben-the-carpenter#0 | ask | w-8 p4 | p-1 m-2
> yes 3 | g5 | Ben's new house pays its first rent. A few coins and a pie, but the pie is gone.
# ben-the-carpenter#1 | both | w-9 m-2 | m2 p-1
! May I build a school next door? It must stand where the children play now. | I will make the desks extra wobbly. For fun! | Then they will learn to count on sheep.
> yes 4 | g9 m1 | The first class can count. They found nine coins that the tax man had missed.
# ben-the-carpenter#2 | risk | w-4 | b-2
! The cow that carries us over the brook is tired. May I build a bridge? I have old planks and much hope.
> yes 3 65% | p3 m1 | Ben's bridge holds! The cow walked over it first, very slowly, like a queen.
> yes 3 35% | w-5 m-1 | Ben's bridge is now a boat. It was last seen near the mill, with Ben on it.
# henny-penny#0 | risk | b3 | p-1
> yes 2 60% | b6 m2 | Pip the hen chased a fox out of the garden. She wants a medal, or a worm.
> yes 2 40% | m-4 g-3 | Pip the hen pecked the tax man. He resigned, and took his bag along.
# henny-penny#1 | trap | b3 | m2
! Pip had chicks, Your Majesty! Eleven! They all peck as well, only faster. May they join her?
> yes 3 | b-5 m-5 | Eleven chicks guard the pantry now. The cook needs a shield to fetch the butter.
# lady-lilac#0 | ask | g-8 m4 p1 | m-3
# lady-lilac#1 | both | b-6 m4 | b3 m-2
! May I plant a rose garden by the wall? The poor grow onions there now, but roses smell so much better!
# brother-ambrose#0 | risk | b-5 | p-1
! I found an old map, Your Majesty. May I pack some bread and see where it leads? I may hold it upside down.
> yes 4 60% | g9 m1 | Brother Ambrose sent home a purse of old coins. A badger had been sitting on it.
> yes 4 40% | b-3 m-1 | Brother Ambrose is lost. He asks for more bread, and for somebody to explain 'left'.
# brother-ambrose#1 | gift | g7 | g-2
# brother-ambrose#2 | ask | b-7 p2 | p-1 m-1
> yes 2 | m2 | The hungry monks wash the dishes and sing. Our pots have never been so holy.
# farmer-gus#0 | gift | b7 m1 | b-4
# farmer-gus#1 | trap | b4 | b-2
> yes 3 | b-10 m-3 | The mice from Gus's sack like the cellar. They have written to their cousins.
# poppy-the-baker#0 | ask | w-7 b4 | p-1 m-1
! Fresh bread, straight from the oven! May I have planks for a bakery by the gate?
> yes 4 | g6 | Poppy's bakery has paid its first tax. Half of it was coins, the rest was crumbs.
# poppy-the-baker#1 | both | g8 m-2 | m1 g-2
! I bake buns with your face, Your Majesty! They sell well, but small children cry when I bite your nose. May I go on?
# robin-the-bard#0 | trap | g-3 | m2
! I wrote a song about you! Forty-two verses, and they are all the same one. Everybody will love it! May I?
? g-3 m5 | -
> yes 1 | m-5 | At verse thirty of Robin's song the guards played statues. One is still doing it.
# robin-the-bard#1 | ask | g-3 m2 p1 | m-2
! I wrote a shorter song about you, Your Majesty! It has only nineteen verses. Would you pay me to sing it?
# robin-the-bard#2 | both | p3 m-2 | m2 p-1
! One lute is lonely! May I start a band? We have a drum and a goose. The drum sleeps at night. The goose does not.
# woody-the-woodcutter#0 | tempt | w12 | m2
! The royal forest is so thick that even the squirrels get lost! May I cut it, right down to the last nut?
> yes 3 | m-5 p-1 | The squirrels have no trees, so they moved into the town hall. They vote on everything.
# woody-the-woodcutter#1 | both | w8 m-2 | m1 w-3
! The stumps are growing back! May I cut the trees by the brook? The fishermen will miss their shade.
# bruna-the-blacksmith#0 | ask | g-6 m1 | w-4
> yes 3 | w6 | Bruna's new anvil made a very sharp axe. Two trees fell over from fear.
# bruna-the-blacksmith#1 | both | g7 m-2 | m1 w-3
! The new anvil sings, Your Majesty! May I make nails for the whole village? I start at four in the morning.
# bruna-the-blacksmith#2 | ask | g-5 | m-2
! I made you a helmet, Your Majesty. I tested it with the hammer. It costs a little. Will you take it?
> yes 4 | m4 | A roof tile fell on the king's new helmet. The tile is broken. Bruna is very proud.
# big-otto-the-butcher#0 | ask | b-7 m4 p1 | m-2
! A sausage contest, Your Majesty! The longest one goes twice around the well. May I use your meat?
# big-otto-the-butcher#1 | risk | g-3 | b-3
! A new sausage, Your Majesty! It has a secret in it. Will you buy it for the whole street? | I will tell you the secret afterwards!
> yes 1 60% | b7 m1 | The secret in Otto's sausage was apple. The whole street queues for more, and asks about pears.
> yes 1 40% | m-3 | The secret in Otto's sausage was soap. The street has burped bubbles since noon.
# big-otto-the-butcher#2 | ask | b-7 p2 m2 | m-2
# marnie-the-fishwife#0 | ask | w-9 b3 | b-5
! The lake is full of fish, but your pier is full of holes. May I mend it with your wood, and sit there?
> yes 3 | b5 | Marnie caught a pike from the pier. The pike says that she cheated.
# marnie-the-fishwife#1 | gift | b6 | b-3
# linus-hum#0 | both | b3 m-3 | m1 b-2
! My bees made you honey! May they have the meadow by the moat? The children fly their kites there now.
# linus-hum#1 | tempt | b10 | b-2
! The bees made too much again! Take all the jars, Your Majesty. The bears have not noticed yet.
> yes 3 | b-5 m-5 | Three bears came for the honey. They were polite, but they did not use the door.
# kit-ridgeway#0 | ask | w-8 p3 | p-1 m-1
> yes 4 | m2 | It rained all night on Kit's new roofs. People stayed awake just to hear it.
# kit-ridgeway#1 | both | w-6 p3 | m1 p-1
! Now the school drips, Your Majesty. The children love it: no lessons in the rain! May I mend that roof, too?
# kit-ridgeway#2 | ask | w-5 | m-2
> yes 2 | m3 | The pigeon sits on the king's crown at breakfast. Visitors bow twice as deep.
# doug-deepwell#0 | ask | w-5 p3 m1 | m-2
! I dug so deep that somebody down there said hello. May I have wood for a second well?
# doug-deepwell#1 | ask | w-9 p2 | p-1 m-2
! The well is so good that people are moving in, Your Majesty! May I dig one more? It eats a lot of wood.
# doug-deepwell#2 | risk | g2 | g-2
> yes 3 50% | g8 | The key from the well fits a box under the bridge. The box was full of coins.
> yes 3 50% | b-5 m-1 | The key from the well fits the goat shed. The goats have had a very good lunch.
# greta-goldenrind#0 | ask | g-5 b8 | b-3
# greta-goldenrind#1 | trap | g-5 b2 | m2
? g-5 b9 | -
> yes 2 | b-5 m-3 | Greta's cheese walked out of the cellar at night. It took the ham along.
# hopkin-barleybrew#0 | ask | g-9 m5 p1 | p-1 m-2
# hopkin-barleybrew#1 | both | m3 p1 b-5 w-4 | g4 m-2
! Shall we hold another Great Foam Feast, Your Majesty? After the last one nobody worked for three days!
# hattie-brimble#0 | ask | w-6 m1 p1 | p-1 m-1
! I only have five hats on, Your Majesty. I feel so bare! May I have some wood for a hat shop?
> yes 3 | g6 | Hattie sold a hat with a small door in it. The buyer's mouse is delighted.
# hattie-brimble#1 | gift | m3 | m-1
# hattie-brimble#2 | risk | g-2 | g-2
! One day when everybody swaps hats, Your Majesty! What could go wrong? Do not think about the helmets.
> yes 2 60% | m5 | On hat day the baker wore the crown. His first law was cake.
> yes 2 40% | g-4 m-2 | After hat day nobody got the right hat back. The bishop now wears a pink bonnet.
# paloma-daub#0 | ask | g-10 | p-1
! My finest painting! It does nothing and it costs a lot, but people will come from far away to ask why. Yes?
> yes 4 | g7 m3 | People pay a coin to see Paloma's painting. They leave happy and a little confused.
# paloma-daub#1 | trap | g-11 m1 | p-1
> yes 2 | m-3 | Paloma's new picture is so big that it hangs over the window. It is dark at lunch.
# odo-bigpumpkin#0 | gift | b7 | b-3
# odo-bigpumpkin#1 | both | b10 p-2 | p2 b-3
! I watered it twice, and now it has a door, and a family lives in it! Shall we cook this pumpkin? | I will knock first. They must take their coats. | Good. They have just hung up the curtains.
# nell-turnipseed#0 | ask | w-5 b3 m1 p1 | m-2
! Me, my husband, the dog and the cat pulled this out! May we have wood for a big fire and a turnip feast?
# nell-turnipseed#1 | both | b8 m-2 | m2 b-4
! There is still half a turnip left, Your Majesty. May I cook soup for everybody? It is only the third week.
# corin-woolley#0 | ask | m-2 b7 | b-3
! This lamb refuses to walk, Your Majesty. May we graze closer, on the castle hill? Your roses will be shorter.
# corin-woolley#1 | ask | g-3 m3 | p-1
# dilly-creamer#0 | tempt | b9 | m2
! I spill only one of two buckets, Your Majesty! May I bring you milk every day? The neighbour's cow is so kind.
> yes 3 | b-5 m-4 | A man followed a line of spilt milk to the castle. It was his cow, and his bucket.
# dilly-creamer#1 | gift | b4 m1 | b-3
# gwen-goosegirl#0 | risk | b-2 | g-3
! Sir Honk thinks he is a guard. Could he watch your gate? He never sleeps, and he likes nobody.
> yes 2 60% | g6 m1 | Sir Honk chased a thief up a tree. The thief asks if he may please go to prison.
> yes 2 40% | m-3 | Sir Honk has the mayor by the trousers. We are waiting for the goose to get tired.
# gwen-goosegirl#1 | trap | g-2 m1 | m2
! Sir Honk caught a thief, Your Majesty! It was the postman, and he is still crying. Shall we give Honk a medal?
> yes 2 | p-1 m-5 | The postman has resigned. The goose brings the letters now. Nobody dares to take one.
# abena-appleby#0 | both | b-3 m3 | b4 m-2
! Your best apples hang over the wall, Your Majesty. May the whole street eat them, basket by basket?
# abena-appleby#1 | gift | b5 | b-3
# basil-purplefoot#0 | tempt | g8 | g-2
! I dance on grapes all day, Your Majesty. I will pay well for one dance on your nice white carpet!
> yes 1 | m-5 w-2 | There are purple feet on every carpet, and two on the ceiling. Nobody can explain those two.
# basil-purplefoot#1 | ask | w-6 m2 p1 | p-1
! Everybody has purple feet now, Your Majesty! May I have planks for a dancing school?
> yes 4 | g4 | Basil's pupils danced at a wedding. The bride paid them to stop at midnight.
# morwen-mossycap#0 | risk | b3 | b-3
! I sit so still that snails climb on me. May I pick mushrooms in the royal woods? I know nearly all of them!
> yes 2 65% | b6 | Morwen's mushroom pie is so good that the cook has kissed the pot. The snails got a slice, too.
> yes 2 35% | m-3 b-3 | Morwen did not know one of the mushrooms. The judge spoke with a chair all evening.
# morwen-mossycap#1 | trap | b5 | m-1
> yes 2 | m-6 | It rained, and the mushrooms sang inside all who had eaten them. In church, too.
# wurzel-strawsleeve#0 | ask | g-5 b2 | b-3
> yes 3 | b6 | The new scarecrow is very strict. The crows now wipe their feet and ask first.
# wurzel-strawsleeve#1 | tempt | g9 | g-2
! The crows are my friends now. May they nest on your roof? They pay in shiny things. Do not ask from where. | Caw! That means thank you. It also means spoon.
> yes 3 | g-5 m-4 | The crows gave the king nine rings. Nine ladies at the gate would like them back.
# granny-purl#0 | ask | g-4 m3 | m-1
! I only wanted to knit a small scarf, dear. Would you buy me some more wool to finish it?
# granny-purl#1 | both | w6 m-2 | m1 w-4
! The scarf is finished, dear! It goes around the castle twice, and over the windows. So warm! Shall we wrap it?
# granny-purl#2 | ask | g-5 m3 | m-2
! I need more wool, dear. Would you pay for socks for your people? One size: very big.
> yes 3 | m1 | Two neighbours share one of Granny Purl's socks. They had not spoken since Easter.
# grandpa-whiskerby#0 | ask | p-1 b-1 | m-1
> yes 4 | p1 g5 | The man is back from Grandpa's beard. He found a spoon, a clock and somebody's purse.
# grandpa-whiskerby#1 | risk | b-3 | p-1
! Still no comb, but they found this map in my beard. Shall we send a man with a lunch to the big red X? | Turn left at the old crumbs, lad. | Back in it goes, then.
> yes 4 55% | g9 | Under the red X on the beard map lay a pot of coins, and one very old sandwich.
> yes 4 45% | m-2 b-1 | The red X on the beard map was jam. Grandpa Whiskerby remembers the toast.
# old-eustace#0 | ask | g-5 m1 | p-1
> yes 3 | b6 | Even the farthest field can hear the church bell now. Nobody was late for the harvest.
# old-eustace#1 | trap | g-4 | m2
! WHAT BELL? I HEAR NO BELL! Could it be a BIT louder still, Your Majesty? The cracks in the wall are OLD!
> yes 2 | m-5 w-3 | The louder bell rang once. The bell tower is fine, but it now has four doors.
# mother-taleweaver#0 | ask | w-4 m2 p1 | p-1 m-1
# mother-taleweaver#1 | both | m4 b-6 | b3 m-2
! Last time the dragon had just sneezed. Shall I tell the rest tonight? It is long, and the bakers will oversleep.
# mother-taleweaver#2 | risk | b-2 | p-1
! This tale has a king in it, dear. He looks like you, but he is a bit of a frog. May I tell it in town?
> yes 2 60% | m4 | They all cried at the end of the frog king's tale. Somebody left the king a fly pie.
> yes 2 40% | m-3 | Children say 'ribbit' when the king walks by. Mother Taleweaver says it is respect.
`);
COURT_TEXTS.push(`
# finn-highwind#0 | gift | m2 p1 | m-1
# finn-highwind#1 | both | p2 m-1 | m1 p-1
! My kite left my brother's trousers on your flagpole! Everybody salutes them. May I climb up and get them?
> no 3 | g4 | Visitors pay to salute the trousers on the king's flagpole. One of them cried.
# zuri-hoopla#0 | ask | w-7 m1 p1 | m-2
> yes 3 | g4 | Carts can use Zuri's flat street now. Her hoop is still faster than all of them.
# tib-and-tab#0 | risk | m1 | b-3
! I am Tib. No, I am Tib! Please decide, Your Majesty! Mother's pie is for Tib. The dishes are for Tab.
> yes 1 50% | b6 | Tib is Tib, says the mother of the twins. She sent the clever king the other pie.
> yes 1 50% | m-3 b-2 | The king chose the wrong Tib. The real one has thrown the pie at the real Tab.
# tib-and-tab#1 | trap | b-3 | m2
! We swapped hats and now we cannot remember which of us had lunch! May we both eat, until it comes back to us? | Yum! I mean: oh dear, I still cannot remember. | Then one of us is hungry. Or both. Or nobody.
? b-3 m2 | -
> yes 1 | b-8 m-1 | Tib and Tab had lunch nine times. They now remember it very well, and so does the cook.
# tib-and-tab#2 | ask | b-6 m4 | p-2
! We were born on the same day. That is unfair! May we have two birthdays, with two cakes for the whole street?
# sir-pip-of-the-pot#0 | ask | b-3 m1 p1 | m-2
! I am a very brave knight! Mother needs the pot back at noon. May I guard you for a pancake? Or four?
> yes 1 | g3 | Sir Pip stopped a man at the gate who had not paid his tax. He asked him 'why' forty times.
# sir-pip-of-the-pot#1 | trap | g-2 | m2
> yes 2 | m-4 g-4 | Sir Pip's small dragon is called Muffin. Her owner wants the medal, and an apology.
# sir-pip-of-the-pot#2 | ask | w-5 m3 | m-1
# toby-tadpole#0 | ask | w-4 m2 p1 | p-1
! This is Morton. He says "ribbit", which means that he would like some wood for a little pond, please. | Ribbit! (Morton is very moved.) | Ribbit. (Morton needs a moment alone.)
# toby-tadpole#1 | both | b7 m-2 | m1 b-3
! Morton has forty children! They eat the flies off your bread, but they sing all night. May they have a pond, too?
# lina-gallop#0 | gift | m3 | m-1
# lina-gallop#1 | risk | m1 | p-1
! Thunder wants to race, Your Majesty! All the other horses are brooms. May we ride right through the market?
> yes 1 60% | m2 g4 | A broom won Lina's race by a hair. The market has never been so clean.
> yes 1 40% | b-7 m-1 | Thunder the wooden horse could not stop. He is parked in the eggs.
# rowan-nesthead#0 | ask | b-3 m2 | m-1
# rowan-nesthead#1 | both | b-4 m3 | b3 m-2
! They hatched, and they think I am their mum! May we stay? They love you. They also love all your cherries.
# queen-mimi-the-small#0 | gift | m3 | m-1
> yes 1 | b3 | Queen Mimi ruled for ten minutes. Two bakers brought her pancakes. She left some.
# queen-mimi-the-small#1 | ask | b-3 m2 | m-1
! My garden and your kingdom should be friends. I bring one biscuit, you bring the cake. Do we agree?
> no 2 | b-3 | Queen Mimi's army has marched in. Both hens went straight for the breakfast.
# queen-mimi-the-small#2 | both | m3 g-4 | g3 m-1
! My teddy is my ambassador. He wants a chair at your table. The rich duke can sit on the floor, yes?
# sefa-lullaby#0 | ask | w-5 p2 | m-1
> no 1 | m-1 | Sefa's baby did not sleep. Neither did the street, nor the street behind it.
# sefa-lullaby#1 | ask | w-8 p3 | p-1 m-1
# bram-and-little-bee#0 | ask | w-5 m2 p1 | m-1
# bram-and-little-bee#1 | risk | w-5 | p-1
! She came down for the swing! Now she wants a slide, from your tower down to the market. A very fast one!
> yes 2 60% | m4 g4 | The mayor went down Little Bee's slide by mistake. He has paid to do it again.
> yes 2 40% | b-5 m-1 | Little Bee's slide ends in the egg stall. She has shouted 'again!' six times.
# norbert-nodd#0 | both | m2 b-5 | b4 m-2
! The rooster crows at four. Four! The bakers need him, but could he please... be told... zzz... Oh!
# norbert-nodd#1 | trap | m1 | m-1
! The rooster is quiet now. But the owls ask "who" all night! Who needs owls? Could you send them... zzz...
> yes 3 | b-10 m-2 | The owls are gone. The mice heard it first, and they are having a party in the flour.
# bertha-sudds#0 | tempt | g7 | g-2
! May I hang the wash on your battlements? I pay well for that wind! Your guards will see nothing but socks.
> yes 2 | g-6 m-3 | Nobody saw the thief come. He walked in behind the long underwear, whistling.
# bertha-sudds#1 | ask | g-3 m3 | m-1
> no 2 | p-1 | The smell of the king's robe has reached the inn. One guest left through the window.
# prudence-tattle#0 | tempt | g7 | g-2
! Psst! I never gossip, but I know who ate the mayor's pie. I would pay well for a bench by the well!
> yes 3 | m-5 | On Prudence's bench everybody hears what everybody said. Three friends now eat alone.
# prudence-tattle#1 | both | g8 | m2 g-3
! Psst! Your tax man buried something. He will run away if you dig it up. Want to know where?
> yes 1 | p-1 m-1 | The tax man has left the kingdom. He took the third cabbage, to remember it by.
# prudence-tattle#2 | tempt | g7 | g-2
! Psst! I know so much! May I sell the news at your gate? You get half. Some of it is even true.
> yes 2 | m-5 | The news says that the mayor wears a wig. He came to complain, and held it with both hands.
# rosalind-merryweather#0 | ask | b-6 m3 | m-2
! I marry the miller's son today! Would you bring a cake, Your Majesty, and dance with my grandma?
> yes 2 | g3 | Rosalind's grandma danced until dawn. She sends back the king's shoe, with a coin in it.
# rosalind-merryweather#1 | ask | w-9 p3 | p-2
> yes 5 | b4 | The first pie from Rosalind's own oven is here. It is black, but it is round.
# gilbert-spoonwell#0 | trap | b-3 | b-2
! I followed a smell, Your Majesty. Is it soup? I brought my own spoon. (It is as big as a shovel.)
? b-3 m2 | -
> yes 1 | b-8 m-1 | Gilbert has finished the soup, the second soup and the soup for tomorrow.
# gilbert-spoonwell#1 | ask | b-5 | w-3
! I was just passing, for the third time. Is that pie? I have nothing to give but two strong arms.
> yes 3 | w9 | Gilbert chopped wood for his slice of pie. He held the axe in one hand and the pie in the other.
# gilbert-spoonwell#2 | risk | b-3 | b-2
> yes 2 50% | m4 | Gilbert saved the king from a bad fish. He is green, and asks for the pudding.
> yes 2 50% | b-6 | Gilbert says that the royal dinner was safe. He is sure, because he tasted all of it.
# jingle-the-jester#0 | risk | g-2 | p-1
> yes 1 55% | m5 | In Jingle's joke the goose came down the ladder with the crown on. All bowed to her.
> yes 1 45% | g-5 m-1 | Jingle's goose, the ladder and the crown fell into the moat. Only the goose came up.
# jingle-the-jester#1 | trap | g-3 | m2
! Knock knock, Your Majesty! It is a very sad joke. I will tell it to everybody, and they will laugh! Shall I?
? g-3 m4 | -
> yes 1 | m-5 | Jingle told his sad joke at the market. The fishmonger is still wiping his eyes.
# jingle-the-jester#2 | both | m4 b-5 w-3 | b2 m-1
! May everybody walk backwards for one day? The bread cart and the wood cart, too! I will go first. Ouch.
# gaston-bigladle#0 | ask | b-9 m4 p1 | m-2
# gaston-bigladle#1 | risk | b-6 | b-4
! A cake as tall as the door, Your Majesty! I need a ladder, and nobody may breathe. Shall I bake it?
> yes 2 60% | m6 | The children ate a tunnel through Gaston's tall cake. They met in the middle.
> yes 2 40% | m-1 w-4 | Gaston's tall cake fell on the woodpile. The goats have cleaned up half of both.
# gaston-bigladle#2 | ask | b-10 m3 p2 | p-1 m-1
# chancellor-quillby#0 | ask | w-8 m1 | m-3
# chancellor-quillby#1 | tempt | g9 | m2
! A new law, Your Majesty: puddles must keep to the left. Who steps into a wrong one, pays. Will you sign it?
> yes 3 | m-6 | Half the street got a fine for wet shoes. The puddles say that they are innocent.
# dame-tally-coffers#0 | ask | b-4 | g-1 m-1
! I counted all night, and one coin is missing! May I count again? I will need cake. It is a lot of numbers.
> yes 2 | g8 | One coin is still missing, says Dame Tally. But she found a full bag behind the clock.
# dame-tally-coffers#1 | tempt | g5 p-1 | m1 g-1
! The coin was in my shoe, Your Majesty! May I now look into all shoes, every day, before people wake up?
> yes 2 | m-5 | Dame Tally looks into all shoes at dawn. The town has started to sleep in its boots.
# celeste-farsight#0 | gift | m3 | m-1
# celeste-farsight#1 | ask | g-9 m1 p1 | m-2
# celeste-farsight#2 | trap | w-7 | m2
! One last thing: I need wood for a barrel, some fireworks, and me inside it. I will bring you a piece of the moon!
? w-7 g9 | -
> yes 2 | m-3 b-3 | Celeste flew as far as the duck pond. She writes that the moon is wet and full of ducks.
# orlando-archwright#0 | ask | w-9 m1 p1 | m-2
# orlando-archwright#1 | trap | w-8 | m-1
! My tower leans a bit more than planned, Your Majesty. May I build a second one, just like it, to hold it up?
? w-8 m3 | -
> yes 3 | b-4 m-3 | Now both of Orlando's towers lean on the bakery. He would like to build a third one.
# florian-holdstill#0 | gift | m2 | m-1
# florian-holdstill#1 | ask | g-6 m2 p1 | m-1
> yes 4 | m1 | The statue of Florian looks more awake than Florian. His wife has kissed it twice.
# duchess-wilhelmina-of-highcone#0 | tempt | g10 | g-3
! My hat is stuck in your doorway again. I pay you to make the door much taller. It may get a little cold in here.
> yes 3 | w-9 m-3 | The Duchess's tall door lets the winter in. We burn a tree a day, and the soup has ice.
# duchess-wilhelmina-of-highcone#1 | both | g8 w-7 | m1 g-2
# dowager-augusta-billows#0 | risk | g2 | g-2
! My hair is ready to set sail! I pay a little to borrow the castle pond. Do you have somebody who can swim?
> yes 1 60% | g5 m1 | The Dowager's hair sailed across the pond. People paid to stand and wave.
> yes 1 40% | m-3 w-2 | The Dowager's hair sank at noon. We broke two rafts to get her out from under it.
# dowager-augusta-billows#1 | both | g6 m-2 | m1 g-2
! My hair won second place! May we hold a rich race on your pond? The ducks and the children must stay out.
# count-valentin-plumeworth#0 | trap | g-6 | m2
! This mirror shows only half of me. Buy me a big one, and everybody else will be happier too! Somehow.
? g-6 m3 | -
> yes 2 | m-3 g-2 | The Count has not left his big mirror for two days. He asks for a second dinner, for him.
# count-valentin-plumeworth#1 | risk | g-4 | w-3
! My new mirror is lovely, and so bright in the sun that the cat smokes! May I have one more, for my back?
> yes 3 55% | w9 | The Count's two mirrors light and warm the whole hall. We have not needed a fire since.
> yes 3 45% | b-6 m-1 | The sun hit both of the Count's mirrors. The cheese in the kitchen is now a soup.
# count-valentin-plumeworth#2 | both | m2 b-5 | b3 m-1
! I propose a day without work, Your Majesty! They need only look at me, from morning to night. Free of charge!
# baron-bristlewick#0 | ask | g-5 m2 p1 | m-1
# baron-bristlewick#1 | trap | b-6 | m2
! A walrus won the contest! I demand a rematch! I will need all your butter, and a very slippery stage.
> yes 1 | m-4 | The Baron slid off the stage on his buttered moustache. The walrus has won again.
# prince-tibbles-the-small#0 | ask | g-6 m2 | m-2
> yes 2 | m1 | It rained on the Prince's blue pony. We now have a brown pony and a happy blue puddle.
# prince-tibbles-the-small#1 | trap | g-6 | m-1
! The pony is boring! Now I want a dragon! A small one! It will do my homework and never burn it! Please?
? g-6 m3 | -
> yes 2 | w-5 m-3 | The Prince's small dragon has done his homework. And the desk. And the school fence.
# prince-tibbles-the-small#2 | both | m3 b-5 | b3 m-2
! Bedtime is silly! May all children stay up until it is morning? Our parents can work tired! Please?
> yes 1 | m-1 | The children stayed up until nine. It is their parents who are asleep in the porridge.
# princess-rosabel#0 | risk | b-3 | p-1
! This frog says he is a rich prince, Your Majesty. He looks like a frog. May he have the guest room?
> yes 3 50% | g9 | The frog paid for his room with a gold ring. He had found it at the bottom of the well.
> yes 3 50% | b-3 m-1 | The frog in the guest room ate the flies, the flowers and the soap. He is just a frog.
# princess-rosabel#1 | ask | b-4 m2 p1 | p-1
# ambassador-idris-sandrose#0 | tempt | w8 | w-2
! From my land: a drink so black that nobody sleeps! Your woodcutters will work all night. May I pour?
> yes 3 | m-6 | Nobody has slept since the black drink came. Every fence has been painted, twice.
# ambassador-idris-sandrose#1 | both | g12 b-10 | b3 m-1
# ambassador-idris-sandrose#2 | ask | b-5 | w-3
! My queen sends you a horse with a hump, Your Majesty. It is not broken, only hungry. Will you take it?
> yes 3 | w9 | The horse with the hump pulled home a mountain of wood. It spat only once, at the mayor.
# sir-cedric-clatterby#0 | ask | g-4 m3 | m-1
! I have been stuck in this armour since Easter. Would you pay the smith to open it, Your Majesty?
# sir-cedric-clatterby#1 | trap | g-5 | p-1
! I am free, but so cold! May I have a new armour, knitted out of wool? I hear there are only a few moths.
> yes 3 | m-4 | Moths attacked Sir Cedric at noon. He fought bravely, in less and less armour.
# sir-osbert-rustwick#0 | ask | g-3 m2 | m-1
# sir-osbert-rustwick#1 | both | m3 w-5 | w2 m-1
! Did I ever tell you of the Battle of the Soup? It takes all evening, and a lot of firewood. But what a tale!
# sir-osbert-rustwick#2 | ask | g-4 p2 | p-1
! I still know all the moves, Your Majesty. Slowly. Would you pay me to train the young knights?
> yes 4 | m2 | Sir Osbert's young knights can sit down safely. Two of them can even get up again.
# wendel-manyshields#0 | gift | w4 m1 | w-3
# wendel-manyshields#1 | ask | w-5 m2 | m-1
> no 2 | g-3 | Wendel has fallen over under all the shields. It took a smith to find him.
# tamsin-loudwell#0 | both | b3 m-3 | m1 b-2
! TA-DAAA! May I announce your breakfast every morning at five? More guests will come, and nobody will sleep!
# tamsin-loudwell#1 | trap | g-4 | m2
> yes 2 | w-3 m-4 | Tamsin's new horn blew the washing into the next kingdom. They sent back the socks.
# isolde-kestrel#0 | risk | b-2 | b-3
! My falcon brings back only socks, Your Majesty. May we practise in your garden, with some of your ham?
> yes 2 60% | b8 m1 | Isolde's falcon caught a fish as long as a bench. He put a sock on it.
> yes 2 40% | g-5 m-1 | Isolde's falcon brought home a wig today. The judge was still holding on to it.
# isolde-kestrel#1 | tempt | g10 | m2
! My falcon took 212 pairs of socks, Your Majesty. Half the town has cold feet now. May we sell them?
> yes 2 | g-3 m-5 | People had to buy back their own socks from the king. They have noticed.
# fergus-hedgeley#0 | tempt | w10 | m2
! This was meant to be a lion. May I try again on the big hedge? You get the wood. The street gets a view of your bath.
> yes 2 | m-5 g-3 | The street can see into the king's bath now. They wave. He has bought a longer towel.
# fergus-hedgeley#1 | ask | w-7 m2 | m-2
> yes 4 | m1 | The postman is lost in the new maze. We can hear him read the letters aloud. Lovely voice!
# alfred-dongworth#0 | ask | g-4 m2 | m-1
# alfred-dongworth#1 | trap | g2 | m2
> yes 1 | p-1 m-5 | The big bell rang all night. People ran out in nightcaps to ask who had won the war.
# alfred-dongworth#2 | both | m3 g-4 | g2 m-1
! MY PUPILS SAY THAT I SHOUT! WHAT IS SHOUT? MAY I TEACH THEM ALL TO RING? ROPES ARE NOT CHEAP!
> yes 2 | m-1 | Alfred's nine pupils ring the bell for lunch. It has been lunch since breakfast.
# bishop-barnabas#0 | ask | w-7 m3 p1 | p-1 m-1
# bishop-barnabas#1 | risk | m1 | m-2
> yes 3 60% | p2 m1 | People came over the hill to hear the Bishop's choir. Some of them brought a bed.
> yes 3 40% | w-7 m-1 | The Bishop's last high note lifted the church roof. It came down on the hen house.
# sister-philippa#0 | ask | b-7 p2 m2 | p-1 m-2
# sister-philippa#1 | both | b-10 p4 m1 | b3 p-1 m-1
# little-lucian-lark#0 | trap | m1 | p-1
! Laaaa! I can hold this note until supper, Your Majesty! The milk does not like it. Shall I show you?
> yes 1 | b-7 m-3 | Little Lucian sang one note until supper. The milk has turned, and so has the cook.
# little-lucian-lark#1 | gift | m3 | m-2
# hollis-of-the-hollow-oak#0 | ask | b-5 m1 | p-1
> yes 3 | w6 | Hollis's bird told the woodcutters where the storm had been. The trees lie there, ready.
# hollis-of-the-hollow-oak#1 | tempt | g8 | g-2
! The bird knows forty words, and all are rude. People pay to hear them! May it live here, near your guests?
> yes 3 | g-7 m-3 | The rude bird has met the queen of the next land. We have sent flowers. And more flowers.
# humphrey-lampwick#0 | trap | m1 | p-1
> yes 2 | g-10 b-2 m-1 | The watchman saw nothing all night. For example, he did not see the silver leave.
# humphrey-lampwick#1 | ask | g-7 m1 p1 | m-2
# doctor-mendlesham#0 | risk | g-2 | p-1
> yes 2 60% | p1 m3 | Lionel the leech has cured the mayor's bad knee. The mayor calls him 'Doctor' now.
> yes 2 40% | m-3 | Lionel the leech has fallen in love with the king's nose. He will not let go.
# doctor-mendlesham#1 | trap | b-6 | m2
! A fresh idea, Your Majesty: soup, but on the outside! Pea soup is best. May I pour it over the village?
? b-6 p2 | -
> yes 1 | m-4 | The Doctor has covered the village in soup. Every dog in the land has come to help.
# doctor-mendlesham#2 | ask | g-7 m4 | m-1
> no 3 | p-1 | A gardener took his green neighbour for a hedge. She has moved away, with very short hair.
# maestro-pompadello#0 | risk | g-2 | p-1
> yes 1 50% | m5 | With his new beard the king looks so young that a guard sent him home to his mother.
> yes 1 50% | m-3 | The Maestro sneezed. Half of the king's beard is gone, and the other half is worried.
`);
COURT_TEXTS.push(`
# maestro-pompadello#1 | tempt | g8 | m2
! Straight beards are over! May I curl yours? And everyone else's? They all pay, if they like it or not!
> yes 2 | m-5 | The guards have curls now and will not wear a helmet. The blacksmith cries at every mirror.
# maestro-pompadello#2 | both | g8 b-5 | b3 m-1
! Bald is brave, but wigs are warm! May I open a wig shop? A goat without hair gives no milk, but who counts?
# henrietta-fluff#0 | ask | w-6 b2 | b-2 p-1
> yes 3 | b7 | The hens are so warm in their new house that two of the eggs came out boiled.
# henrietta-fluff#1 | gift | b5 | b-3
# dotty-brownfeather#0 | ask | w-4 b4 | p-1
> yes 3 | g5 | Dotty sells eggs at the market. If you pay too little, she sits on your hand.
# captain-cockadoodle#0 | both | b6 m-3 | m1 b-2
! Cock-a-doodle-DOO! (He wants to wake the whole town at four. The bread will be early. So will the anger.)
# captain-cockadoodle#1 | trap | m1 | m2
> yes 2 | p-2 m-5 | Four roosters sang four songs at four o'clock. The family next door has left on tiptoe.
# papa-waddle#0 | ask | w-5 m2 p1 | p-1
# papa-waddle#1 | both | b8 m-2 | m1 b-2
! Quack! (The little ones are big now. They would like the washing pond as well. They pay in eggs.)
# gregory-honk#0 | both | g6 p-1 | m1 g-3
! HONK. (He wishes to guard the castle gate. No thief will get past him. No aunt will, either.)
# gregory-honk#1 | ask | g-5 | g-4
> yes 3 | g10 | A thief looked at Gregory Honk. Gregory looked at the thief. The thief left his bag.
# marmalade#0 | ask | b-5 p1 | b-4
> yes 3 | b9 | The kitchen has no mice any more. Marmalade denies everything, with her mouth full.
# marmalade#1 | trap | b-4 | b-1
? b-4 m2 | -
> yes 3 | b-8 m-1 | Forty-one cats live in the kitchen now. The cook has to ask before he takes the butter.
# midnight-mittens#0 | gift | m1 p1 | p-1
> yes 2 | g5 | On Tuesday a black cat crossed the road. Behind him lay a purse. The new law works!
# baron-whiskers#0 | trap | b-4 | m2
! Mrrrow. (He has had no breakfast today. None! There is butter on his nose. And egg. And some ham.)
? b-4 m2 | -
> yes 1 | b-6 m-1 | Baron Whiskers had breakfast in nine houses today. In each one he has another name.
# baron-whiskers#1 | both | b-5 m2 | b2 m-1
! Mrrrow. (It is now four minutes after breakfast. He is fading away. The children cannot watch this.)
# baron-whiskers#2 | trap | w-6 | m2
! Mrrow. (He wants a throne of his own. One step higher than yours. He already has some laws in mind.)
> yes 3 | m-4 | People bring their questions to the cat's throne now. He says no to all of them.
# duchess-snowpuff#0 | both | m2 g-5 | g2 m-1
! Miaow. (She needs one silk cushion. And the judge, to carry it. The people would love to see that.)
# duchess-snowpuff#1 | trap | w-6 | m-1
! Miaow. (The cushion is fine. Now it needs a bed. And the bed, a room. And the room... we will see.)
> yes 3 | g-7 m-2 | The cat's room needed curtains, and the curtains needed a view. She has heard of the sea.
# scruff-mcbark#0 | gift | m2 | g-2
> yes 1 | g5 | Scruff has dug up the king's right slipper. A lost purse was asleep in it.
# scruff-mcbark#1 | tempt | g10 | m2
! Woof! (He dug a chest out of your garden. It has the old gardener's name on it. Do you want it?)
> yes 2 | m-5 g-3 | The old gardener cannot find his savings. He waters the roses with his tears.
# longfellow#0 | ask | w-4 m2 p1 | p-1
# big-moppy#0 | both | g-3 m3 | g2 m-1
! Boof? (He bows politely to the curtain. He needs a haircut. But three children live very happily in there.)
> yes 2 | m-1 | Under all that hair, Big Moppy was a small dog. The children are looking for a new tent.
# spotless-fred#0 | gift | m2 b2 | b-3
! Sniff... AROOO! (He has followed a lost sausage all the way to your throne. He would like to share it.)
# spotless-fred#1 | risk | b-2 | p-1
! Sniff, sniff... AROOO! (He is sure that something good is hidden under the throne. May he dig?)
> yes 1 60% | g8 m1 | Under the cake behind the throne lay the old king's lost ring. It still smells of cream.
> yes 1 40% | w-7 | Spotless Fred is sure that there is a second cake. There is no floor behind the throne.
# spotless-fred#2 | tempt | b10 | m2
! Sniff! (He can find every sausage in every house. Shall he collect them all for the castle?) | AROOO! (He is back before you can blink. He is very round.)
> yes 2 | b-2 m-5 | Spotless Fred has found all the sausages in town. The town had plans for them.
# button#0 | ask | b-3 m2 p1 | m-2
# button#1 | both | m2 p-1 | p1 m-2
! Yap! (He would like to be the castle's official dog. The children cheer. The cat people pack their bags.)
# petunia-trotter#0 | tempt | g8 | m2
! Oink! (She will sell places in a beauty contest, half for you. She has also picked the winner. It is her.)
> yes 2 | m-5 | Thirty ladies paid for the beauty contest. The pig thanked them all in her long speech.
# puddles#0 | both | m2 g-4 | g2 m-1
! Squee! (Sorry about the carpet. Could the village have a bigger puddle? Children: yes! Whoever washes: no!)
# puddles#1 | gift | m4 | m-1
# buttercup#0 | both | b8 m-2 | m1 b-3
! Moo. (The grass on the other side of the wall is greener. It is also the bishop's garden. She has checked.)
# buttercup#1 | gift | b7 | b-3
# little-moo#0 | gift | m3 | m-1
# woolly-winnie#0 | ask | g-5 p2 | m-1
! Baa. (She cannot sleep. When she counts sheep, she gets to one. Would you buy her some friends?)
> yes 4 | b5 | Winnie's new friends count each other every night. Nobody has ever got to four.
# woolly-winnie#1 | tempt | w8 | m2
! Baa! (She slept! Would you like all her wool as a blanket? You would save much firewood. She would be cold.)
> yes 2 | m-6 | The sheep Winnie has no wool now. She stands under the king's window, in a curtain.
# old-curlyhorn#0 | risk | g2 | g-2
! BAA. (He has heard of an old gate that will not open. He would like to try. He does not know how to stop.)
> yes 1 55% | g9 | Old Curlyhorn opened the old gate. There was a room behind it, and a chest behind that.
> yes 1 45% | w-7 m-1 | Old Curlyhorn opened the old gate, the wall, the shed and the wall behind the shed.
# nibbles#0 | trap | b-4 | m2
! Meh-eh-eh. (He ate a letter for you on the way. He remembers what was in it: "Give the goat a big cake.")
? b-4 g6 | -
> yes 2 | g-5 m-1 | The eaten letter was from a rich uncle. It said: 'Hide the cakes, and send no goats.'
# nibbles#1 | tempt | m4 | m-1
! Meh. (He ate a law. Nobody knows which one, and everybody is glad. May he finish the book?)
> yes 3 | g-10 m-4 | The goat also ate the law about taxes. Nobody has paid since, and nobody can prove it.
# nibbles#2 | both | g5 m-2 | m1 g-2
! Meh! (He will cut your whole lawn with his own teeth, for nothing. He cannot tell grass from roses.)
# patient-percy#0 | both | m2 w-4 | w4 m-2
! Hee-haw. (He has carried wood since Monday. He would like to sit down. There is still a lot of wood.)
# patient-percy#1 | tempt | w11 | m2
! Hee-haw! (He sat for six days. He feels wonderful! You may load everything on him. Really everything.)
> yes 2 | w-3 m-5 | Percy carried the whole woodpile, and then he lay down. In the gate. Nobody can get out.
# chestnut#0 | ask | b-3 m3 | m-2
! Neigh! (She has been a good horse for nine years. She would like one basket of apples.)
# chestnut#1 | risk | b-2 | g-3
! Neigh! (For two more apples she will pull your cart to the market. She knows a way. It is lined with orchards.)
> yes 2 65% | g9 | Chestnut pulled the cart to the market. She nodded at the first price, luckily a good one.
> yes 2 35% | b-7 | Chestnut took the way past the orchards. The cart came home empty, and the horse full.
# thimble#0 | trap | m1 | p-1
! Nicker! (He would like to be called a horse. In writing. He has heard how many oats a horse gets.)
> yes 3 | b-10 m-1 | By law Thimble the pony is a horse now. He eats like two, and has told his eleven brothers.
# clover-hopwell#0 | both | b-6 | b2 m-1
! (Sniff, sniff.) (She dreams of carrots, and points at your very big field. Her cousins like to dig.)
> yes 4 | b9 | Clover's cousins have dug up the whole field. The farmer sowed it, and thanked them.
# clover-hopwell#1 | both | b-9 p3 m1 | b3 p-1 m-1
# prickle#0 | gift | m3 | m-2
# prickle#1 | ask | g-5 m4 | m-1
# honest-rusty#0 | trap | m1 | m2
! Yip. (He raises a paw. He will not touch one hen, never ever! The hens ask what he thinks about eggs.)
? m3 | -
> yes 2 | b-8 m-1 | Rusty the fox kept his word and touched no hen. He has moved into the egg room.
# honest-rusty#1 | tempt | g8 | m2
! Yip. (He pays to guard the hens at night. None are missing! Well, one, but she moved. She left no address.)
> yes 3 | b-10 m-2 | Rusty counted the hens every night, as he promised. Every night he was finished sooner.
# honest-rusty#2 | both | m-2 | m1 b-2
> yes 5 | b8 | Rusty has brought the three lost hens back. They had been on holiday in his den.
# filbert-quicktail#0 | both | w7 m-2 | m1 w-2
! Chk-chk! (She buried 300 acorns and found one. May she dig up the whole garden? You can have the roots.)
# filbert-quicktail#1 | both | b-8 w3 | b3 m-1
! Chk! (He found the acorns! They are all trees now, in the middle of your wheat. Do you want a forest?)
# professor-hoot#0 | ask | g-8 m1 p1 | p-1 m-1
# professor-hoot#1 | both | b-6 | b2 m-1
! Hoo! (All his pupils passed. Two were awake. May he teach the grown-ups, too? They will yawn at work.)
> yes 5 | g9 | The miller has passed night school. He can count now, and has paid what he owed.
# glint#0 | trap | g-9 | m2
! Kraa! (One shiny spoon, almost new. It will make you look much richer! He would swap it for your crown.)
? g6 | -
> yes 1 | m-4 | People bow to a magpie in a tree. He has the crown. The king has a very nice spoon.
# glint#1 | tempt | g8 b-2 | m2
! Kraa! (Three buttons, a key and a gold tooth. It is still warm. He would like a biscuit for them.)
> yes 2 | g-3 m-4 | The gold tooth belongs to the miller's wife. She came to the castle and smiled at us.
# hoppington-green#0 | both | p2 m-2 | m1 p-1
! Ribbit. (He starts a choir. People in love will come from far away. It meets every night, under every window.)
# slow-solomon#0 | gift | m1 p1 | p-1
> yes 5 | g5 | Slow Solomon's present for the king has arrived. He had sent it ahead, last year.
# slow-solomon#1 | both | b-5 m2 p1 | b2 p-1 m-1
! ...Hello again. (He forgot his hat. He has no hat. May he rest and eat here? Only a moment. Until summer.)
# crumb#0 | risk | b3 | b-4
> yes 3 60% | m4 | Cats and mice had supper at one table. Nobody was the supper. Everybody checked twice.
> yes 3 40% | b-8 | The cats kept the peace. The mice kept the cheese, the ham and the key to the larder.
# crumb#1 | ask | w-5 m2 p1 | p-1
# fern-lightfoot#0 | both | m2 p1 b-5 | b5 m-2
! (He bows his antlers.) (Could the hunters sleep until noon? So could he. There would be less meat, yes.)
# mister-burrows#0 | tempt | g9 | b-3
! Grumph. (He is digging a tunnel, and your cellar is in the way. He pays if he may go through the middle.)
> yes 2 | b-9 m-3 | The cellar has a new hole in the floor. The potatoes have already left through it.
# mister-burrows#1 | tempt | g13 | m2
! Grumph. (He found an old room full of gold. It is in his way. It also holds up your tower. Shall he push?)
> yes 2 | w-11 m-4 | The gold is out, and the tower is one floor shorter. The king's bed is in the pantry.
# mister-burrows#2 | ask | w-6 m1 | m-1
> no 2 | b-5 | The baker stepped on the rug with a tray of buns. We can hear him, far below, eating.
# honeybun#0 | tempt | b8 | b-3
! Grrumble? (That was his tummy, not a growl. He has brought honey to share. He asks what you will share.)
> yes 1 | b-9 m-2 | The bear brought one pot of honey, and ate the supper of forty guests. He waved goodbye.
# honeybun#1 | risk | m1 | w-4
> yes 1 60% | m3 | The king was hugged by a bear for one hour. His back has not hurt since.
> yes 1 40% | w-5 m-2 | The bear hugged the king, the guard and the door. We need a new door.
# magnifico#0 | both | g3 p2 m-2 | m1 g-2
! Meee-AWW! (He needs a mirror. The big school window would do. People would pay to see him twice.)
# bumbles#0 | ask | g-4 m1 | b-3
> yes 3 | b6 | Bumbles sat down in every pear flower. Now the pear trees are as round as he is.
# bumbles#1 | gift | m3 | m-2
# goldie-the-wish-fish#0 | risk | w-2 | g-2
> yes 2 60% | g9 | The king wished for something small. In his left shoe lay a very small, very full purse.
> yes 2 40% | m-3 b-2 | The king wished for a little peace. Now nobody can hear the bell for dinner.
# goldie-the-wish-fish#1 | tempt | g12 | m2
! Blub! Second wish! Last time somebody asked for a longer nose. Gold? It must come FROM somewhere, you know.
> yes 2 | g-6 m-5 | The king's wish came by post: a sack of gold, and behind it the people who had lost it.
# goldie-the-wish-fish#2 | trap | b-4 | m2
! Blub! I misheard. You did not wish for forty geese, did you? May they stay? They hardly eat. Or bite. Much.
? b-4 m2 | -
> yes 2 | b-6 m-3 | Forty geese hold the market square. You may cross it if you give them your lunch.
# azura-of-the-woods#0 | both | w-6 m2 | w7 m-4
! Small king, the oldest tree is humming again. You need winter wood, I know. Will you leave it standing?
# azura-of-the-woods#1 | ask | w-4 | m-2
! The tree gave you a seed, small king. It needs a little fence under your window. May I plant it?
> yes 5 | m4 | A small green leaf looks in at the king's window. When he snores, it hums along.
# bomli-beardfoot#0 | tempt | g9 | m2
! I dug a tunnel and came out under your throne! There is gold down there. May I dig away what holds you up?
> yes 2 | w-7 m-3 | The throne now stands one floor lower. Bomli says that it was always too high.
# bomli-beardfoot#1 | risk | w-4 | g-3
> yes 1 65% | g11 | Bomli's chest was full of old coins. The king on them looks just like a potato.
> yes 1 35% | w-3 m-2 | Bomli's chest clinks because it is full of spoons. The new hole is bigger than the chest.
# bomli-beardfoot#2 | ask | w-8 | b-5 m-1
> yes 3 | b6 | Bomli has plugged the hole to the lake. Three large fish were too slow to leave the cellar.
# professor-inky#0 | ask | g-4 m2 | m-1
> yes 3 | m1 | Professor Inky shook eight hands at once. The mayor thinks he has made eight friends.
# professor-inky#1 | tempt | g8 | g-2
! I can write eight letters at once, for the pay of one clerk! I mix them up only sometimes. May I start?
> yes 3 | g-6 m-4 | Professor Inky mixed up two letters. The king is now engaged to a duchess, and to her aunt.
# professor-inky#2 | both | m2 g-4 | g2 m-1
! Most of your people swim like stones. May I teach them in the moat? You would need to buy forty towels.
> yes 4 | p1 | A man came for one swimming lesson and has moved into the moat. He says it is quiet.
# black-shape#0 | risk | b-3 | b-2
> yes 2 50% | g9 | The black shape left its umbrella at the gate. It was closed, and full of old coins.
> yes 2 50% | m-3 | The black shape liked our cake. It took the smell of the bakery along, for later.
# black-shape#1 | both | g-4 m2 | g2 m-1
> yes 2 | m1 | After the black shape's visit it rained soft white cubes. The cats asked for more.
# black-shape#2 | tempt | g9 | g-2
> yes 3 | m-5 b-2 | The black shape has left a door standing in the square. Nobody dares to knock first.
`);
