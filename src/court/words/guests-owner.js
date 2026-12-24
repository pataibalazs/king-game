// What is at stake when the guests of the castle come, on their first and their later visits. See weights.js for how a row is read.
// What an answer does to the happiness follows from the role of the guest, see realm-rules.js, so no row of theirs says it.
EXACT_TEXTS.push(`
# ben-the-carpenter#0 | ask | = | p-1
> yes 3 | g30 | Ben's new house pays its first rent. A few coins and a pie, but the pie is gone.
> no 0 | - | The uncle did not want to wait. He lives in a barrel by the sea now.
# ben-the-carpenter#1 | both | = | -
! The family loves the house! May I build a school next door? Ten planks, and sixty gold for the desks, Your Majesty. | |
> yes 4 | g50 m1 | The first class can count. They found fifty coins that the tax man had missed.
> no 3 | b-4 | Ben's children learn to count on sheep. All of them fell asleep, and the sheep had the king's garden.
# ben-the-carpenter#2 | risk | = | -
! People cross the brook on a cow, and she is tired. May I build a bridge from twenty planks? They will pay to cross. | |
> yes 3 65% | p3 m1 | Ben's bridge holds! The cow walked over it first, very slowly, like a queen.
> yes 3 35% | w-5 m-1 | Ben's bridge is now a boat. It was last seen near the mill, with Ben on it.
> no 2 | g15 | There is a second cow at Ben's brook now. People pay a little more for her, because she has a cushion.
# henny-penny#0 | risk | = | p-1
> yes 2 60% | b6 m2 | Pip the hen chased a fox out of the garden. She wants a medal, or a worm.
> yes 2 40% | m-4 g-20 | Pip the hen pecked the tax man. He resigned, and took his bag along.
> no 0 | - | Pip said goodbye to every knee in the queue. One pair has left the country.
# henny-penny#1 | trap | = | -
> yes 3 | b-5 m-5 | Eleven chicks guard the pantry now. The cook needs a shield to fetch the butter.
> no 2 | b6 | Pip and her chicks stayed at home with Henny. They have pecked every snail in the street, and one uncle.
# lady-lilac#0 | ask | = | -
> no 0 | p-2 | She took them to a dance over the hills. Some of our people followed the shoes.
# lady-lilac#1 | both | = | -
> no 0 | b-3 | All our bees have followed the hat out of the gate.
# brother-ambrose#0 | risk | = | -
> yes 4 60% | g50 m1 | Brother Ambrose sent home a purse of old coins. A badger had been sitting on it.
> yes 4 40% | b-3 m-1 | Brother Ambrose is lost. He asks for more bread, and for somebody to explain 'left'.
> no 0 | w-3 | The shelf had held for forty years. It could not hold one map more.
# brother-ambrose#1 | gift | = | g-10
> no 0 | - | The way round goes past an inn. He has sent the bill to the castle.
# brother-ambrose#2 | ask | = | p-1
> yes 2 | m2 | The hungry monks wash the dishes and sing. Our pots have never been so holy.
> no 0 | - | The youngest monk does not eat maps. He has gone to look for a cook.
# farmer-gus#0 | gift | = | b-4
> no 0 | - | He needed a good lunch first. It was a heavy lunch, too.
# farmer-gus#1 | trap | = | b-2
> yes 3 | b-10 m-3 | The mice from Gus's sack like the cellar. They have written to their cousins.
> no 0 | - | They learn fast. They have already carried off our cheese.
# poppy-the-baker#0 | ask | = | -
! Fresh bread, straight from the oven! May I open a bakery by the gate? I need eight planks, and I pay well. | |
> yes 4 | g30 | Poppy's bakery has paid its first tax. Half of it was coins, the rest was crumbs.
> no 0 | g-18 | She took the smell to the next town. Our people followed it, with their purses.
# poppy-the-baker#1 | both | = | g-10
! I bake buns with your face, Your Majesty! They sell well, but small children cry when I bite your nose. May I go on?
> no 0 | - | Nobody buys the mayor. Even his wife has asked for a plain one.
# robin-the-bard#0 | trap | = | -
> yes 1 | m-5 | At verse thirty of Robin's song the guards played statues. One is still doing it.
> no 1 | g18 | The guests heard that Robin would not sing. They stayed until midnight, and paid for a second supper.
# robin-the-bard#1 | ask | = | -
> no 0 | b-2 m-2 | Nineteen verses are very long when they all go 'mmm'.
# robin-the-bard#2 | both | = | -
> no 0 | b-2 | She took it badly. She also took the salad.
# woody-the-woodcutter#0 | tempt | = | -
> yes 3 | m-5 p-1 | The squirrels have no trees, so they moved into the town hall. They vote on everything.
> no 0 | b6 | He drew them one. They found last year's nuts, and brought us the rest.
# woody-the-woodcutter#1 | both | = | -
> no 0 | w6 | He is a very strong man. Two of them fell over.
# bruna-the-blacksmith#0 | ask | = | w-4
> yes 3 | w6 | Bruna's new anvil made a very sharp axe. Two trees fell over from fear.
> no 0 | - | The rock was quiet. The shed beside it was not, when it fell down.
# bruna-the-blacksmith#1 | both | = | w-3
! The new anvil sings, Your Majesty! May I make nails for the whole village? I start at four in the morning.
> no 0 | - | The glue let go at noon. A gate, a cart and the mayor's bench are in pieces.
# bruna-the-blacksmith#2 | ask | = | -
> yes 4 | m4 | A roof tile fell on the king's new helmet. The tile is broken. Bruna is very proud.
> no 3 | w5 | Bruna's goat wears the helmet now, and is afraid of nothing. It has knocked down two dead trees.
# big-otto-the-butcher#0 | ask | = | -
> no 0 | b-5 | Every dog in town followed him out, straight through our kitchen.
# big-otto-the-butcher#1 | risk | = | -
> no 1 | g-12 | Otto ate the long secret sausage all alone. He does not fit through his door, so the shop is shut.
# big-otto-the-butcher#2 | ask | = | -
> no 0 | b5 | The smell could not keep quiet. The street came, and brought its own bread.
# marnie-the-fishwife#0 | ask | = | -
! The lake is full of fish, but there is no pier. May we build one, for eight planks and one hundred and fifty gold? | |
> yes 3 | b5 | Marnie caught a pike from the pier. The pike says that she cheated.
> no 2 | g15 | Marnie fished in the big puddle all day. She caught the mayor's boot, and he paid to get it back.
# marnie-the-fishwife#1 | gift | = | b-3
> no 0 | - | Gerald left with a pie in his mouth. He is still growing.
# linus-hum#0 | both | = | -
> no 0 | g-12 | They did. The doctor has sent us the bill for the ointment.
# linus-hum#1 | tempt | = | b-2
! The bees made too much again! Take all the jars, Your Majesty. The bears have not noticed yet.
> yes 3 | b-5 m-5 | Three bears came for the honey. They were polite, but they did not use the door.
> no 0 | - | He needed some bread with it. He had not brought any.
# kit-ridgeway#0 | ask | = | p-1
! Half the village sleeps under umbrellas, Your Majesty. May I have ten planks for their roofs? | |
> yes 4 | m2 | It rained all night on Kit's new roofs. People stayed awake just to hear it.
> no 0 | - | The first buyer opened his in the wind. He waved as he flew over the hill.
# kit-ridgeway#1 | both | = | p-1
! Now the school drips. The children love it: no lessons in the rain! May I mend that roof too, with twelve planks?
> no 0 | - | The teacher can only do one of them. She has left for a dry school.
# kit-ridgeway#2 | ask | = | -
! One roof is left: yours. May I have eight planks, Your Majesty? Did you know a pigeon lives in your crown box? | |
> yes 2 | m3 | The pigeon sits on the king's crown at breakfast. Visitors bow twice as deep.
> no 2 | g-18 | It rained through the king's roof. The bucket was full at two, and the king's best boots at three.
# doug-deepwell#0 | ask | w-5 p3 | -
! I dug so deep that somebody down there said hello. May I have wood for a second well?
> no 0 | b4 | The fellow was so touched that he sent up a pot of soup.
# doug-deepwell#1 | ask | = | -
> no 2 | g15 | Doug snores at the bottom of the well. Visitors think it is a dragon, and pay to look down.
# doug-deepwell#2 | risk | = | g-10
> yes 3 50% | g40 | The key from the well fits a box under the bridge. The box was full of coins.
> yes 3 50% | b-5 m-1 | The key from the well fits the goat shed. The goats have had a very good lunch.
> no 0 | - | The fellow below was hurt. He has kept the bucket and the silver chain.
# greta-goldenrind#0 | ask | = | b-3
> no 0 | - | He came to us for supper. Then he asked if he might stay for breakfast.
# greta-goldenrind#1 | trap | = | -
> yes 2 | b-5 m-3 | Greta's cheese walked out of the cellar at night. It took the ham along.
> no 0 | b6 | It walked by itself. All the mice from our cellar went with it.
# hopkin-barleybrew#0 | ask | = | p-1
> no 0 | - | The man with the tuba has packed. He wants to live where there is foam.
# hopkin-barleybrew#1 | both | = | -
> no 2 | b7 | Hopkin's stale pretzels are at the castle now. The cook says that with enough soup they are nearly food.
# hattie-brimble#0 | ask | = | -
! I only have five hats on, Your Majesty. I feel so bare! May I have five planks for a hat shop? | |
> yes 3 | g30 | Hattie sold a hat with a small door in it. The buyer's mouse is delighted.
> no 1 | g-15 | Hattie sold the hats off her own head at the next king's market. He got the tax, and one with a feather.
# hattie-brimble#1 | gift | = | -
> no 0 | g-10 | The chandelier did not think so.
# hattie-brimble#2 | risk | = | -
> yes 2 60% | m5 | On hat day the baker wore the crown. His first law was cake.
> yes 2 40% | g-20 m-2 | After hat day nobody got the right hat back. The bishop now wears a pink bonnet.
> no 3 | g15 | Nobody swapped hats on Sunday. So the tax man knew everybody, and it was too late to hide.
# paloma-daub#0 | ask | = | -
> yes 4 | g40 m3 | People pay a coin to see Paloma's painting. They leave happy and a little confused.
> no 2 | g-18 | Paloma's painting hangs in the next king's castle. Our people pay over there to see it do nothing.
# paloma-daub#1 | trap | = | p-1
> yes 2 | m-3 | Paloma's new picture is so big that it hangs over the window. It is dark at lunch.
> no 0 | - | Now there is no room for her lodger. He has taken his chair and left.
# odo-bigpumpkin#0 | gift | = | b-3
> no 0 | - | The pumpkin went out through the kitchen. The supper was in its way.
# odo-bigpumpkin#1 | both | = | -
> no 2 | b6 | Odo and his wife moved into the pumpkin. They have eaten the kitchen, and sent us the bedroom.
# nell-turnipseed#0 | ask | = | -
! It took me, my husband, the dog and the cat to pull this out. May we have eight planks for a feast, and sell slices? | |
> no 0 | b-4 | She was. Then she comforted herself with the king's supper.
# nell-turnipseed#1 | both | = | -
! There is still half a turnip left, Your Majesty. May I have six logs, and cook soup for everybody? | |
> no 0 | b4 | It is so full now that it will not need our pantry this week.
# corin-woolley#0 | ask | = | -
> no 0 | b-4 | So he had no hand free for the milk. The cook must use water.
# corin-woolley#1 | ask | = | p-1
> no 0 | - | The slipper maker had already brought his needle. He has walked on, in his socks.
# dilly-creamer#0 | tempt | = | -
! I spill only one of two buckets, Your Majesty! May I bring you milk every day? The neighbour's cow is so kind.
> yes 3 | b-5 m-4 | A man followed a line of spilt milk to the castle. It was his cow, and his bucket.
> no 2 | b5 | Dilly's neighbour asks who has been milking his cow. He knows it was not the king, and sent him a cheese.
# dilly-creamer#1 | gift | = | b-3
> no 0 | - | They wanted something to go with the cream. They found the ham.
# gwen-goosegirl#0 | risk | = | -
> yes 2 60% | g30 m1 | Sir Honk chased a thief up a tree. The thief asks if he may please go to prison.
> yes 2 40% | m-3 | Sir Honk has the mayor by the trousers. We are waiting for the goose to get tired.
> no 0 | b-4 | He has left, with one corner of the tablecloth. The lunch had to follow.
# gwen-goosegirl#1 | trap | = | -
> yes 2 | p-1 m-5 | The postman has resigned. The goose brings the letters now. Nobody dares to take one.
> no 2 | b5 | The goose still remembers that he got no medal. He sat in front of the pantry all day, and nobody ate.
# abena-appleby#0 | both | b-3 | b4
! Your best apples hang over the wall, Your Majesty. May the whole street eat them, basket by basket?
> no 0 | - | The wind came from the other side. All the apples fell into our garden.
# abena-appleby#1 | gift | = | b-3
> no 0 | - | They were our apples. At least we got the smell.
# basil-purplefoot#0 | trap | = | -
> yes 1 | m-5 w-2 | There are purple feet on every carpet, and two on the ceiling. Nobody can explain those two.
> no 0 | g18 | He was so cross that he stamped twice as hard. The juice sells very well.
# basil-purplefoot#1 | ask | = | -
! Everybody has purple feet now, Your Majesty! May I have five planks for the floor of a dancing school? | |
> yes 4 | g20 | Basil's pupils danced at a wedding. The bride paid them to stop at midnight.
> no 2 | b-4 | Basil danced alone in his tub, until the tub began to roll. It only stopped in the bakery.
# morwen-mossycap#0 | risk | = | -
> yes 2 65% | b6 | Morwen's mushroom pie is so good that the cook has kissed the pot. The snails got a slice, too.
> yes 2 35% | m-3 b-3 | Morwen did not know one of the mushrooms. The judge spoke with a chair all evening.
> no 0 | b-4 | They have come to ask the king why. They are asking his lettuce first.
# morwen-mossycap#1 | trap | = | -
> yes 2 | m-6 | It rained, and the mushrooms sang inside all who had eaten them. In church, too.
> no 2 | g22 | It rained, and Morwen's mushrooms sang in their basket. People paid to listen, and nobody had to chew.
# wurzel-strawsleeve#0 | ask | = | b-3
> yes 3 | b6 | The new scarecrow is very strict. The crows now wipe their feet and ask first.
> no 0 | - | Today's lunch came from the king's own table. The crows know what is good.
# wurzel-strawsleeve#1 | tempt | = | g-10
! The crows are my friends now. May they nest on your roof? They pay in shiny things. Do not ask from where. | Caw! That means thank you. It also means spoon.
> yes 3 | g-30 m-4 | The crows gave the king nine rings. Nine ladies at the gate would like them back.
> no 0 | - | They took it well. They also took the king's gold buttons.
# granny-purl#0 | ask | = | -
> no 3 | g-12 | There were no socks from Granny Purl for the king's birthday. He has bought some, and they scratch.
# granny-purl#1 | both | = | -
> no 3 | p1 | Granny Purl made one sock out of her endless scarf. A traveller has moved into the toe.
# granny-purl#2 | ask | = | -
> yes 3 | m1 | Two neighbours share one of Granny Purl's socks. They had not spoken since Easter.
> no 2 | g20 | Granny Purl knitted the cat a tent. A small circus has rented it, and the cat sells the tickets.
# grandpa-whiskerby#0 | ask | = | -
> yes 4 | p1 g30 | The man is back from Grandpa's beard. He found a spoon, a clock and somebody's purse.
> no 0 | b-3 | Then a small hand came out of the beard and took the sugar bowl.
# grandpa-whiskerby#1 | risk | = | -
> yes 4 55% | g50 | Under the red X on the beard map lay a pot of coins, and one very old sandwich.
> yes 4 45% | m-2 b-1 | The red X on the beard map was jam. Grandpa Whiskerby remembers the toast.
> no 2 | g15 | The lad in Grandpa Whiskerby's beard has found the purse again. He now pays the king rent for his room.
# old-eustace#0 | ask | = | p-1
> yes 3 | b6 | Even the farthest field can hear the church bell now. Nobody was late for the harvest.
> no 0 | - | Somebody in the queue heard 'snow', and has left for the south.
# old-eustace#1 | trap | = | -
> yes 2 | m-5 w-3 | The louder bell rang once. The bell tower is fine, but it now has four doors.
> no 0 | b5 | The hens were listening at the window. They have all laid a thank-you.
# mother-taleweaver#0 | ask | = | p-1
! Once upon a time there was a king who gave an old lady five logs and a warm room for telling tales... | |
> no 0 | - | A boy who only likes happy endings has gone to live with his aunt.
# mother-taleweaver#1 | both | = | -
! Last time the dragon had just sneezed. Shall I tell the rest tonight, by your fire? It will take four logs. | |
> no 1 | b-4 | The whole town lay awake and wondered who had sneezed back at the dragon. The bakers have overslept.
# mother-taleweaver#2 | risk | = | -
> yes 2 60% | m4 | They all cried at the end of the frog king's tale. Somebody left the king a fly pie.
> yes 2 40% | m-3 | Children say 'ribbit' when the king walks by. Mother Taleweaver says it is respect.
> no 3 | b4 | In Mother Taleweaver's tale the king is still a frog. Children put flies on the castle steps, and some buns.
`);
COURT_TEXTS.push(`
# finn-highwind#0 | gift | = | -
> no 0 | b-3 | He made so much wind on the stairs that the buns flew into the moat.
# finn-highwind#1 | both | = | -
> no 3 | g20 | Visitors pay to salute the trousers on the king's flagpole. One of them cried.
# zuri-hoopla#0 | ask | = | -
> yes 3 | g20 | Carts can use Zuri's flat street now. Her hoop is still faster than all of them.
> no 0 | b-4 | The last bump was the egg basket by the door.
# tib-and-tab#0 | risk | = | -
> yes 1 50% | b6 | Tib is Tib, says the mother of the twins. She sent the clever king the other pie.
> yes 1 50% | m-3 b-2 | The king chose the wrong Tib. The real one has thrown the pie at the real Tab.
> no 1 | b4 | Both twins were Tab yesterday. Nobody was Tib, so Tib's pie was left over. It came to the king.
# tib-and-tab#1 | trap | = | -
> no 0 | b4 | When they swapped back, two whole lunches fell out of the hats.
# tib-and-tab#2 | ask | = | -
! We were born on the same day. That is unfair! May we have two birthdays? One hundred gold, and five loaves for guests. | |
> no 0 | b-5 | They shared it on the spot. The wall got the biggest half.
# sir-pip-of-the-pot#0 | ask | = | -
! I am a very brave knight! Mother needs the pot back at noon. May I guard you until then, for three loaves? | |
> yes 1 | g20 | Sir Pip stopped a man at the gate who had not paid his tax. He asked him 'why' forty times.
> no 1 | g-20 | A man left by the gate and had not paid his tax. Sir Pip would have asked him why, but he was at home.
# sir-pip-of-the-pot#1 | trap | = | -
> yes 2 | m-4 g-20 | Sir Pip's small dragon is called Muffin. Her owner wants the medal, and an apology.
> no 3 | g20 | Sir Pip did find a bigger dragon. It was a lost cow, and her farmer paid a reward for her.
# sir-pip-of-the-pot#2 | ask | = | -
> no 0 | b-4 | It did. It has four paws, and it went straight for the ham.
# toby-tadpole#0 | ask | = | -
> no 0 | b-4 | He took his moment in the soup. Now nobody wants the soup.
# toby-tadpole#1 | both | = | -
> no 2 | g12 | Forty little frogs live in the bath of Toby's mum. People pay to look, and the king gets a share.
# lina-gallop#0 | gift | = | -
> no 0 | w-2 | Thunder did not like the stairs. He took some of the railing with him.
# lina-gallop#1 | risk | = | -
> yes 1 60% | m2 g20 | A broom won Lina's race by a hair. The market has never been so clean.
> yes 1 40% | b-7 m-1 | Thunder the wooden horse could not stop. He is parked in the eggs.
> no 1 | g18 | Lina's brooms raced in the attic. They swept up Granny's lost ring, and she sent the king a reward.
# rowan-nesthead#0 | ask | = | -
> no 2 | b-5 | Rowan needed two days to walk home with the nest on his head. The bakery cart was stuck behind him.
# rowan-nesthead#1 | both | = | -
> no 0 | b-3 | Lesson one was over the pie table. They learned to land first.
# queen-mimi-the-small#0 | gift | = | -
> yes 1 | b3 | Queen Mimi ruled for ten minutes. Two bakers brought her pancakes. She left some.
> no 1 | b-2 | Both hens of Queen Mimi have heard about the king. They lay no eggs for the castle this week.
# queen-mimi-the-small#1 | ask | = | -
> no 2 | b-3 | Queen Mimi's army has marched in. Both hens went straight for the breakfast.
# queen-mimi-the-small#2 | both | = | -
> no 0 | b-2 | The bear said nothing. But there was jam on his paw, and less jam in the pot.
# sefa-lullaby#0 | ask | = | -
> no 1 | b-2 m-1 | Sefa's baby did not sleep. Neither did the street, nor the street behind it.
# sefa-lullaby#1 | ask | = | p-1
! He sleeps all night in his cradle! Now all the other mums want one. May they have ten planks, Your Majesty? | |
> no 0 | - | One mother counted the queue for the cradle, and moved to her sister's.
# bram-and-little-bee#0 | ask | = | -
! She will not come down, Your Majesty. It is day three. Could the village have a swing? Five planks would do. | |
> no 0 | b-4 | From up there she can reach the king's apples. She has noticed.
# bram-and-little-bee#1 | risk | = | -
! She came down for the swing, Your Majesty! Now she wants a slide. A long one is five planks and twenty-five gold. | |
> yes 2 60% | m4 g20 | The mayor went down Little Bee's slide by mistake. He has paid to do it again.
> yes 2 40% | b-5 m-1 | Little Bee's slide ends in the egg stall. She has shouted 'again!' six times.
> no 2 | g15 | Little Bee is back on Bram's shoulders. From there she saw what the magpie keeps on the church roof.
# norbert-nodd#0 | both | = | -
> no 0 | g12 | He slept by the door, with his hat beside him. People took it for the tax box.
# norbert-nodd#1 | trap | = | -
> yes 3 | b-10 m-2 | The owls are gone. The mice heard it first, and they are having a party in the flour.
> no 2 | b6 | Norbert answers the owls all night now. They feel at home, and there is not one mouse left in the flour.
# bertha-sudds#0 | tempt | = | -
> yes 2 | g-30 m-3 | Nobody saw the thief come. He walked in behind the long underwear, whistling.
> no 2 | g18 | Bertha's socks do not hang on our walls, so a thief had nothing to hide behind. He bought a ticket.
# bertha-sudds#1 | ask | = | -
> no 2 | p-1 | The smell of the king's robe has reached the inn. One guest left through the window.
# prudence-tattle#0 | trap | = | -
> yes 3 | m-5 | On Prudence's bench everybody hears what everybody said. Three friends now eat alone.
> no 2 | b5 | Without a bench nobody stays to hear Prudence at the well. All the baking was done by ten o'clock.
# prudence-tattle#1 | both | = | g-20
! Psst! Your tax man buried something. He will run away if you dig it up. Want to know where?
> yes 1 | p-1 m-1 | The tax man has left the kingdom. He took the third cabbage, to remember it by.
> no 0 | - | She did. When the king came with a spade, there was only a hole.
# prudence-tattle#2 | trap | = | -
> yes 2 | m-5 | The news says that the mayor wears a wig. He came to complain, and held it with both hands.
> no 2 | b6 | Prudence says that the king hides something. The town dug up his garden at night. The potatoes are in.
# rosalind-merryweather#0 | ask | = | -
> yes 2 | g20 | Rosalind's grandma danced until dawn. She sends back the king's shoe, with a coin in it.
> no 1 | b-6 | At Rosalind's wedding the goat danced with Grandma. Then it danced along the table, and ate its way home.
# rosalind-merryweather#1 | ask | = | p-2
! We are married now, Your Majesty, and his mother snores. May we buy some land, and ten planks for a house? | |
> yes 5 | b4 | The first pie from Rosalind's own oven is here. It is black, but it is round.
> no 0 | - | The mill and the mother snore together now. The couple next door has moved away.
# gilbert-spoonwell#0 | trap | = | b-2
! I followed a smell, Your Majesty. Is it soup? I brought my own spoon. (It is as big as a shovel.)
? = | -
> yes 1 | b-8 m-1 | Gilbert has finished the soup, the second soup and the soup for tomorrow.
> no 0 | - | He smelled it so deeply that there was less soup afterwards.
# gilbert-spoonwell#1 | ask | = | w-3
! I was just passing, for the third time. Is that pie? I have nothing to give but two strong arms.
> yes 3 | w9 | Gilbert chopped wood for his slice of pie. He held the axe in one hand and the pie in the other.
> no 0 | - | He leaned on the door to sniff better. It is in small pieces now.
# gilbert-spoonwell#2 | risk | = | b-2
> yes 2 50% | m4 | Gilbert saved the king from a bad fish. He is green, and asks for the pudding.
> yes 2 50% | b-6 | Gilbert says that the royal dinner was safe. He is sure, because he tasted all of it.
> no 0 | - | On the way out he tested one more pudding, for our safety. It was harmless.
# jingle-the-jester#0 | risk | = | p-1
> yes 1 55% | m5 | In Jingle's joke the goose came down the ladder with the crown on. All bowed to her.
> yes 1 45% | g-30 m-1 | Jingle's goose, the ladder and the crown fell into the moat. Only the goose came up.
> no 0 | - | She laughed until dawn. The man who lives next to her has moved out.
# jingle-the-jester#1 | trap | = | -
> yes 1 | m-5 | Jingle told his sad joke at the market. The fishmonger is still wiping his eyes.
> no 1 | g-10 | At two in the morning the king sent a guard to ask Jingle who was there. The guard wants night pay.
# jingle-the-jester#2 | both | = | -
> no 0 | b-3 | At the door he met the baker, and then he sat down in the buns.
# gaston-bigladle#0 | ask | = | -
! Forty eggs, nine pies, one brave taster! A feast tonight is eight loaves and one hundred and fifty gold. May I? | |
> no 0 | b-5 | It wept into the porridge. Even the pig has sent it back.
# gaston-bigladle#1 | risk | = | -
> yes 2 60% | m6 | The children ate a tunnel through Gaston's tall cake. They met in the middle.
> yes 2 40% | m-1 w-4 | Gaston's tall cake fell on the woodpile. The goats have cleaned up half of both.
> no 0 | b4 | It is so hard that it keeps the pantry door shut. The mice are furious.
# gaston-bigladle#2 | ask | = | p-1
> no 0 | - | One man had already come with his spoon. He has walked on, still hungry.
# chancellor-quillby#0 | ask | = | -
! These are only the short laws, Your Majesty. A shelf for the long ones is four planks and twenty gold. May we? | |
> no 0 | g-18 | The wind took one page on the stairs. It was the page about taxes.
# chancellor-quillby#1 | trap | = | -
> yes 3 | m-6 | Half the street got a fine for wet shoes. The puddles say that they are innocent.
> no 2 | g25 | The puddles still lie where they like. The shoemaker has sold so many boots that he paid all his debts.
# dame-tally-coffers#0 | ask | = | -
> yes 2 | g40 | One coin is still missing, says Dame Tally. But she found a full bag behind the clock.
> no 1 | g-20 | Dame Tally counted in her sleep, and walked in it, too. She has put a bag of gold somewhere very safe.
# dame-tally-coffers#1 | tempt | = | -
> yes 2 | m-5 | Dame Tally looks into all shoes at dawn. The town has started to sleep in its boots.
> no 0 | g18 | The visitors felt sorry for her foot and gave her coins. She counted them in.
# celeste-farsight#0 | gift | = | -
> no 0 | b-3 | A man called Kevin heard it at the door. He has invited himself to dinner.
# celeste-farsight#1 | ask | = | -
> no 1 | g-15 | Nobody waved back at Celeste's star. It hid behind a cloud, and the night market had to close.
# celeste-farsight#2 | trap | = | -
> yes 2 | m-3 b-3 | Celeste flew as far as the duck pond. She writes that the moon is wet and full of ducks.
> no 0 | b-4 | She packed one in our kitchen. It is a long way to a star.
# orlando-archwright#0 | ask | = | -
! A new tower, Your Majesty! Ten planks and two hundred gold, and it will lean only a little. May I begin? | |
> no 3 | b5 | The pigeons love Orlando's small tower. It leans so much that the eggs roll straight into our kitchen.
# orlando-archwright#1 | trap | = | -
> yes 3 | b-4 m-3 | Now both of Orlando's towers lean on the bakery. He would like to build a third one.
> no 2 | b-4 | Somebody sneezed near Orlando's tower. It was the baker, and the tower now leans on his shop.
# florian-holdstill#0 | gift | = | -
> no 0 | g-10 | Then he sneezed. The painter needs a new hat, and we need a new vase.
# florian-holdstill#1 | ask | = | -
> yes 4 | m1 | The statue of Florian looks more awake than Florian. His wife has kissed it twice.
> no 0 | g12 | Visitors throw coins at his feet for luck. He cannot bend down, so we did.
# duchess-wilhelmina-of-highcone#0 | trap | = | -
> yes 3 | w-9 m-3 | The Duchess's tall door lets the winter in. We burn a tree a day, and the soup has ice.
> no 0 | g-12 | She slid all the way home on the carpet. It was our carpet.
# duchess-wilhelmina-of-highcone#1 | both | = | g-10
! The door is perfect, Your Majesty. So I bought a taller hat. Shall we do it again, for eight planks and sixty gold? | |
> no 0 | - | She did. The man who mends the tiles has already sent his bill.
# dowager-augusta-billows#0 | risk | = | -
> yes 1 60% | g30 m1 | The Dowager's hair sailed across the pond. People paid to stand and wave.
> yes 1 40% | m-3 w-2 | The Dowager's hair sank at noon. We broke two rafts to get her out from under it.
> no 3 | b5 | It rained at last, and the Dowager sailed down the high street. She came back with fish in her hair.
# dowager-augusta-billows#1 | both | = | -
> no 0 | w-4 | It was a real anchor. It went through two floors.
# count-valentin-plumeworth#0 | trap | = | -
> yes 2 | m-3 g-10 | The Count has not left his big mirror for two days. He asks for a second dinner, for him.
> no 0 | g15 | The right half was very friendly, and left a tip.
# count-valentin-plumeworth#1 | risk | = | -
> yes 3 55% | w9 | The Count's two mirrors light and warm the whole hall. We have not needed a fire since.
> yes 3 45% | b-6 m-1 | The sun hit both of the Count's mirrors. The cheese in the kitchen is now a soup.
> no 0 | g15 | The cook tried. The Count wept with joy, and paid for every word.
# count-valentin-plumeworth#2 | both | = | -
> no 0 | g-10 | The guard at the door tried it, with his eyes closed. We need a new lamp.
# baron-bristlewick#0 | ask | = | -
> no 0 | b-4 | The left end hangs in the gravy. The right end has knocked over the milk.
# baron-bristlewick#1 | trap | = | -
> yes 1 | m-4 | The Baron slid off the stage on his buttered moustache. The walrus has won again.
> no 2 | b6 | Nobody had ever bowed to the walrus before. He was so moved that he sent a barrel of fish.
# prince-tibbles-the-small#0 | ask | = | -
> yes 2 | m1 | It rained on the Prince's blue pony. We now have a brown pony and a happy blue puddle.
> no 1 | g-20 | Prince Tibbles held his breath for nine seconds. Then he broke everything on the right side of the hall.
# prince-tibbles-the-small#1 | trap | = | -
> yes 2 | w-5 m-3 | The Prince's small dragon has done his homework. And the desk. And the school fence.
> no 0 | g18 | It was just long enough for the whole queue to pay its taxes in peace.
# prince-tibbles-the-small#2 | both | = | -
> yes 1 | m-1 | The children stayed up until nine. It is their parents who are asleep in the porridge.
> no 0 | w-3 | He slammed the door. He was asleep before it fell off.
# princess-rosabel#0 | risk | = | -
> yes 3 50% | g50 | The frog paid for his room with a gold ring. He had found it at the bottom of the well.
> yes 3 50% | b-3 m-1 | The frog in the guest room ate the flies, the flowers and the soap. He is just a frog.
> no 0 | g-12 | The frog went home by way of the wishing well. His cheeks were full of coins.
# princess-rosabel#1 | ask | = | p-1
> no 0 | - | The man who always washed his feet there has moved away.
# ambassador-idris-sandrose#0 | tempt | = | -
> yes 3 | m-6 | Nobody has slept since the black drink came. Every fence has been painted, twice.
> no 2 | b6 | The ambassador drank it all and counted our sheep for two nights. There are more than we thought.
# ambassador-idris-sandrose#1 | both | = | b3
! My queen loves your turnips! She offers gold for ten carts. It would leave a big hole in your pantry. Do we trade? | |
> no 0 | - | He needed a good turnip to draw, and he paid for it with a honey cake.
# ambassador-idris-sandrose#2 | ask | = | -
> yes 3 | w9 | The horse with the hump pulled home a mountain of wood. It spat only once, at the mayor.
> no 0 | b-5 | It did not want to go yet. It has eaten the hedge, the hay and a guard's lunch.
# sir-cedric-clatterby#0 | ask | = | -
> no 0 | b-3 | It went down the wrong way. His left boot is full of soup now.
# sir-cedric-clatterby#1 | trap | = | -
> yes 3 | m-4 | Moths attacked Sir Cedric at noon. He fought bravely, in less and less armour.
> no 0 | g20 | The guards shook it out first. His tax from Easter was still in the left leg.
# sir-osbert-rustwick#0 | ask | = | -
> no 0 | b-5 | They came out to say hello to him, all of them, and stayed for supper.
# sir-osbert-rustwick#1 | both | = | -
> no 0 | w-3 | The third step broke down at the sad part.
# sir-osbert-rustwick#2 | ask | = | -
> yes 4 | m2 | Sir Osbert's young knights can sit down safely. Two of them can even get up again.
> no 2 | g20 | Sir Osbert trained the cushions. A thief sat down on one and could not get up. He has paid his fine.
# wendel-manyshields#0 | gift | = | w-3
> no 0 | - | Then his arms gave up. The wooden shields are mostly splinters.
# wendel-manyshields#1 | ask | = | -
! They came back, Your Majesty, and gave me their spears too. May I have eight planks for a rack? | |
> no 2 | g-20 | Wendel has fallen over under all the shields. It took a smith to find him.
# tamsin-loudwell#0 | both | = | -
> no 1 | b4 | Tamsin did not blow her horn at five. The town slept through its first breakfast, and kept it for later.
# tamsin-loudwell#1 | trap | = | -
> yes 2 | w-3 m-4 | Tamsin's new horn blew the washing into the next kingdom. They sent back the socks.
> no 0 | g20 | The neighbours were listening. They have passed a hat round for the king.
# isolde-kestrel#0 | risk | = | -
> yes 2 60% | b8 m1 | Isolde's falcon caught a fish as long as a bench. He put a sock on it.
> yes 2 40% | g-30 m-1 | Isolde's falcon brought home a wig today. The judge was still holding on to it.
> no 2 | g-12 | Isolde's falcon went hunting on washing day. The king has bought new socks, and a lid for the basket.
# isolde-kestrel#1 | tempt | = | -
> no 2 | g22 | Isolde's falcon brings back all the socks, pair by pair. People have put a thank-you in the left ones.
# fergus-hedgeley#0 | tempt | = | -
> yes 2 | m-5 g-20 | The street can see into the king's bath now. They wave. He has bought a longer towel.
> no 0 | b5 | All the rabbits think so, too. They sit and admire him, and forget our cabbages.
# fergus-hedgeley#1 | ask | = | -
> yes 4 | m1 | The postman is lost in the new maze. We can hear him read the letters aloud. Lovely voice!
> no 3 | b5 | Every farmer says that his potato looks more like the hedge. They left them all here, as proof.
# alfred-dongworth#0 | ask | = | -
> no 2 | b-6 | Alfred's old rope broke, so the bell was silent at noon. Every lunch in town burned at the same time.
# alfred-dongworth#1 | trap | = | -
> yes 1 | p-1 m-5 | The big bell rang all night. People ran out in nightcaps to ask who had won the war.
> no 1 | g25 | The big bell was silent all night, and the inn was full. Alfred says that the king offered him a kite.
# alfred-dongworth#2 | both | = | -
> yes 2 | m-1 | Alfred's nine pupils ring the bell for lunch. It has been lunch since breakfast.
> no 4 | b-4 | Alfred waited for his pupils on Monday. Nobody came, so he rang for all of them. The baker dropped his tray.
# bishop-barnabas#0 | ask | = | p-1
! The church roof leaks right onto my hat, Your Majesty. May we have twelve planks for it? You get the collection plate. | |
> no 0 | - | There is only room for one under it. A wet man now goes to church over the hill.
# bishop-barnabas#1 | risk | = | -
> yes 3 60% | p2 m1 | People came over the hill to hear the Bishop's choir. Some of them brought a bed.
> yes 3 40% | w-7 m-1 | The Bishop's last high note lifted the church roof. It came down on the hen house.
> no 3 | b5 | The Bishop's choir hums with closed mouths. A swarm of bees thought it was family, and brought honey.
# sister-philippa#0 | ask | = | p-1
> no 0 | - | There were more guests than steps. One has gone to look for longer stairs.
# sister-philippa#1 | both | = | b3 p-1
! They all came back, and they brought friends. The rich ones pay for two. May I cook once more, with fifteen loaves? | |
> no 0 | - | One guest could not find his potato, and went. So there was some soup for us, too.
# little-lucian-lark#0 | trap | = | -
> yes 1 | b-7 m-3 | Little Lucian sang one note until supper. The milk has turned, and so has the cook.
> no 0 | b5 | The milk stayed fresh, and the cook has made a thank-you cake.
# little-lucian-lark#1 | gift | = | -
> no 0 | g-12 | The note found the king's best glasses, one after the other.
# hollis-of-the-hollow-oak#0 | ask | = | p-1
! I said nothing for ten years. Now the bird talks! May she have some seeds and four loaves, Your Majesty? | |
> yes 3 | w6 | Hollis's bird told the woodcutters where the storm had been. The trees lie there, ready.
> no 0 | - | She had already said it. The man with the big ears has left town.
# hollis-of-the-hollow-oak#1 | trap | = | -
> yes 3 | g-40 m-3 | The rude bird has met the queen of the next land. We have sent flowers. And more flowers.
> no 0 | g-10 | The guard heard it, too. He asks for extra pay to get over it.
# humphrey-lampwick#0 | trap | = | p-1
> yes 2 | g-50 b-2 m-1 | The watchman saw nothing all night. For example, he did not see the silver leave.
> no 0 | - | A man walked out of the gate with his bed on his back. Nobody saw it.
# humphrey-lampwick#1 | ask | = | -
> no 0 | b-4 | First he found the wall, then the cook, and then the cake.
# doctor-mendlesham#0 | risk | = | p-1
> yes 2 60% | p1 m3 | Lionel the leech has cured the mayor's bad knee. The mayor calls him 'Doctor' now.
> yes 2 40% | m-3 | Lionel the leech has fallen in love with the king's nose. He will not let go.
> no 0 | - | Lionel showed it to the queue instead. One man is still running.
# doctor-mendlesham#1 | trap | = | -
> yes 1 | m-4 | The Doctor has covered the village in soup. Every dog in the land has come to help.
> no 1 | g18 | The Doctor's soup stayed in the bowls, where it belongs. His patients were so glad that they paid double.
# doctor-mendlesham#2 | ask | = | -
> no 3 | p-1 | A gardener took his green neighbour for a hedge. She has moved away, with very short hair.
# maestro-pompadello#0 | risk | = | p-1
> yes 1 50% | m5 | With his new beard the king looks so young that a guard sent him home to his mother.
> yes 1 50% | m-3 | The Maestro sneezed. Half of the king's beard is gone, and the other half is worried.
> no 0 | - | One of the carpets was a guest with a long beard. He has gone home, rather cold.
`);
COURT_TEXTS.push(`
# maestro-pompadello#1 | trap | = | -
> yes 2 | m-5 | The guards have curls now and will not wear a helmet. The blacksmith cries at every mirror.
> no 0 | b-3 | He did it at once. The cook came in with supper and met the first curl.
# maestro-pompadello#2 | both | = | -
! Bald is brave, Your Majesty, but wigs are warm! May I open a wig shop by the gate? It takes five planks. | |
> no 0 | b5 | The goats heard it through the window. They gave extra milk from joy.
# henrietta-fluff#0 | ask | = | b-2 p-1
! Cluck! (She fluffs up all her feathers. She would like a warmer henhouse. Four planks would do.) | |
> yes 3 | b7 | The hens are so warm in their new house that two of the eggs came out boiled.
> no 0 | - | She took her eggs along. The egg man went with her, out of habit.
# henrietta-fluff#1 | gift | = | b-3
> no 0 | - | She took the four from under the throne as well. Nobody saw how.
# dotty-brownfeather#0 | ask | = | p-1
! Bk-bk-bk! (She lays an egg on the carpet and asks for a stall at the market. It takes four planks.) | |
> yes 3 | g30 | Dotty sells eggs at the market. If you pay too little, she sits on your hand.
> no 0 | - | A man had come a long way for breakfast. He followed the egg out of town.
# captain-cockadoodle#0 | both | = | -
> no 1 | b4 | The rooster practised under the king's window at four. The king got up, and so did the whole bakery.
# captain-cockadoodle#1 | trap | = | -
> yes 2 | p-2 m-5 | Four roosters sang four songs at four o'clock. The family next door has left on tiptoe.
> no 2 | p2 | A tired family has moved here. They heard that this king once said no to a rooster.
# papa-waddle#0 | ask | = | p-1
> no 0 | - | A man on his way to market joined the line. He is over the hill by now.
# papa-waddle#1 | both | = | -
> no 0 | b-3 | The ones who must wait do it in our kitchen, next to the bread.
# gregory-honk#0 | both | = | -
> no 0 | g-12 | Now the people dare to come back for their purses.
# gregory-honk#1 | ask | = | g-20
> yes 3 | g50 | A thief looked at Gregory Honk. Gregory looked at the thief. The thief left his bag.
> no 0 | - | The tax cart waited outside for hours. Now it has turned round.
# marmalade#0 | ask | = | b-4
! Meow? (She would like to live in the royal kitchen, near the fish. She will only eat three loaves' worth of it.) | |
> yes 3 | b9 | The kitchen has no mice any more. Marmalade denies everything, with her mouth full.
> no 0 | - | The cup was only there to make everybody look. The fish left with her.
# marmalade#1 | trap | = | b-1
? = | -
> yes 3 | b-8 m-1 | Forty-one cats live in the kitchen now. The cook has to ask before he takes the butter.
> no 0 | - | There were four cats. The fourth tail is still in the butter.
# midnight-mittens#0 | gift | = | p-1
> yes 2 | g30 | On Tuesday a black cat crossed the road. Behind him lay a purse. The new law works!
> no 0 | - | He crossed the road in front of a cart. The driver went back where he came from.
# baron-whiskers#0 | trap | = | -
! Mrrrow. (He has had no breakfast today. None! There is butter on his nose. And egg. And some ham.)
? = | -
> yes 1 | b-6 m-1 | Baron Whiskers had breakfast in nine houses today. In each one he has another name.
> no 0 | g18 | So the tax man had time for a nice long talk with everybody.
# baron-whiskers#1 | both | = | b2
! Mrrrow. (It is four minutes after breakfast. He is fading away. Only five loaves can help. The children cannot watch.)
> no 0 | - | The children brought him their cake. He was too full to finish it.
# baron-whiskers#2 | trap | = | -
! Mrrow. (He wants a throne of his own. One step higher than yours. He already has some laws in mind.)
> yes 3 | m-4 | People bring their questions to the cat's throne now. He says no to all of them.
> no 0 | g20 | Then he lay down on the money chest. Nobody dares to take anything out.
# duchess-snowpuff#0 | both | = | -
> no 1 | g-10 | The white cat slept on the king's throne. A man with a brush needed all day to find the red again.
# duchess-snowpuff#1 | trap | = | -
> yes 3 | g-40 m-2 | The cat's room needed curtains, and the curtains needed a view. She has heard of the sea.
> no 0 | g18 | They were all bills. Nobody can pay them until she wakes up.
# scruff-mcbark#0 | gift | = | g-10
! Woof! (He has brought back your left slipper. For the right one he wants a whole ham. It is worth eight loaves.) | |
> yes 1 | g30 | Scruff has dug up the king's right slipper. A lost purse was asleep in it.
> no 0 | - | The king had to buy a new pair. The left slipper would have been lonely.
# scruff-mcbark#1 | tempt | = | -
! Woof! (He dug a chest out of your garden. It has the old gardener's name on it. Do you want it?)
> yes 2 | m-5 g-20 | The old gardener cannot find his savings. He waters the roses with his tears.
> no 2 | g22 | The old gardener found his savings under a rose. He gave the king something for leaving them alone.
# longfellow#0 | ask | = | p-1
> no 0 | - | A guest was standing inside the curve. He was pushed gently over the border.
# big-moppy#0 | both | = | -
> yes 2 | m-1 | Under all that hair, Big Moppy was a small dog. The children are looking for a new tent.
> no 0 | b-4 | It was the pantry. He shook hands with a ham, and they left together.
# spotless-fred#0 | gift | = | -
! Sniff... AROOO! (He has followed a sausage all the way to your throne. He wants it now. It is worth three loaves.) | |
> no 0 | b-2 | The cook has a soft heart, and now a shorter row of sausages.
# spotless-fred#1 | risk | = | -
> yes 1 60% | g40 m1 | Under the cake behind the throne lay the old king's lost ring. It still smells of cream.
> yes 1 40% | w-7 | Spotless Fred is sure that there is a second cake. There is no floor behind the throne.
> no 0 | b5 | He stared until the king looked for himself. There was a cake.
# spotless-fred#2 | tempt | = | -
> yes 2 | b-2 m-5 | Spotless Fred has found all the sausages in town. The town had plans for them.
> no 0 | w5 | It is a very big stick. There is still a nest in it.
# button#0 | ask | = | -
> no 0 | b-4 | The cook said no as well. Then he dropped a whole pie, quite by accident.
# button#1 | both | = | -
! Yap! (He is bigger now, and hungrier. The castle's official dog needs three loaves, and a collar for fifty gold.) | |
> no 2 | g-15 | Button got no collar, so he took a day off. The beetle came back, and it had brought a thief.
# petunia-trotter#0 | trap | = | -
> yes 2 | m-5 | Thirty ladies paid for the beauty contest. The pig thanked them all in her long speech.
> no 2 | g20 | Petunia held her beauty contest in the pigsty. People paid to look over the fence. She came second.
# puddles#0 | both | = | -
> no 0 | b-3 | They also lead through the kitchen, and once around the butter.
# puddles#1 | gift | = | -
> no 0 | g-10 | The king's uncle on the wall has spots now. Cleaning him costs extra.
# buttercup#0 | both | = | -
! Moo. (The grass behind the wall is greener. She has checked. She would like a little gate, from five planks.) | |
> no 0 | w-4 | Then she walked through the fence. She thinks it is a very good gate.
# buttercup#1 | gift | = | b-3
> no 0 | - | The cook had a big pudding waiting for that milk. Now it is a small, dry one.
# little-moo#0 | gift | = | -
> no 0 | b-3 | She found one. It was on the king's birthday cake.
# woolly-winnie#0 | ask | = | -
> no 0 | g-18 | The guards counted along and fell asleep at one. The tax box is gone.
# woolly-winnie#1 | tempt | = | -
> yes 2 | m-6 | The sheep Winnie has no wool now. She stands under the king's window, in a curtain.
> no 3 | b5 | It froze last night. Winnie the sheep still had her wool, and all the hens slept in it. They laid extra.
# old-curlyhorn#0 | risk | = | -
> yes 1 55% | g50 | Old Curlyhorn opened the old gate. There was a room behind it, and a chest behind that.
> yes 1 45% | w-7 m-1 | Old Curlyhorn opened the old gate, the wall, the shed and the wall behind the shed.
> no 0 | w-4 | The wall was not in practice.
# nibbles#0 | trap | = | -
> yes 2 | g-30 m-1 | The eaten letter was from a rich uncle. It said: 'Hide the cakes, and send no goats.'
> no 2 | g18 | The letter that the goat ate was a bill. The man who wrote it says that he will not write it twice.
# nibbles#1 | trap | = | -
> yes 3 | g-50 m-4 | The goat also ate the law about taxes. Nobody has paid since, and nobody can prove it.
> no 0 | g-12 | It had a fur collar this morning.
# nibbles#2 | both | = | -
> no 0 | g-10 | He stopped at the lion. He did not dare to eat the lion.
# patient-percy#0 | both | = | -
> no 0 | b5 | He left the sacks here. He thinks that they know the way.
# patient-percy#1 | tempt | = | -
> yes 2 | w-3 m-5 | Percy carried the whole woodpile, and then he lay down. In the gate. Nobody can get out.
> no 0 | w-3 | This time he chose the long bench. It was a good bench.
# chestnut#0 | ask | = | -
! Neigh! (She has been a good horse for nine years. She would like a basket of apples. It is worth three loaves.) | |
> no 0 | g-15 | One of them flew out of the window. It said who owes us money.
# chestnut#1 | risk | = | -
! Neigh! (Those were fine apples. For some more, worth four loaves, she will pull a cart to the market.) | |
> yes 2 65% | g50 | Chestnut pulled the cart to the market. She nodded at the first price, luckily a good one.
> yes 2 35% | b-7 | Chestnut took the way past the orchards. The cart came home empty, and the horse full.
> no 1 | g-15 | Chestnut stayed at home, so the mayor pulled the cart to market. He nodded at every price, even the low ones.
# thimble#0 | trap | = | -
> yes 3 | b-10 m-1 | By law Thimble the pony is a horse now. He eats like two, and has told his eleven brothers.
> no 0 | g18 | The little girl at the door paid for a ride. Real horses are too high, she says.
# clover-hopwell#0 | both | = | b2
! (Sniff, sniff.) (She dreams of carrots, three loaves' worth, and points at your big field. Her cousins like to dig.)
> yes 4 | b9 | Clover's cousins have dug up the whole field. The farmer sowed it, and thanked them.
> no 0 | - | A carrot fell out from behind the other one. She was too shy to pick it up.
# clover-hopwell#1 | both | = | b3 p-1
! (Sniff, sniff.) (She brought her family to see the field. All nine of them. They would eat nine loaves' worth.) | |
> no 0 | - | They dug while they waited. The carrots are in, and the gardener has moved out.
# prickle#0 | gift | = | -
> no 0 | b-3 | He rolled past the lunch table. Something stuck to every spike.
# prickle#1 | ask | = | -
> no 2 | b4 | Prickle rolled home through the orchard. Now he has an apple on every spike, and people do come closer.
# honest-rusty#0 | trap | = | -
> yes 2 | b-8 m-1 | Rusty the fox kept his word and touched no hen. He has moved into the egg room.
> no 1 | b5 | Rusty the fox stood at a locked henhouse at dinner time. The hens laughed so much that they laid extra.
# honest-rusty#1 | trap | = | -
> yes 3 | b-10 m-2 | Rusty counted the hens every night, as he promised. Every night he was finished sooner.
> no 0 | b-3 | The hen who moved had a sister. She has moved now, too.
# honest-rusty#2 | both | = | b-2
> yes 5 | b8 | Rusty has brought the three lost hens back. They had been on holiday in his den.
> no 0 | - | He rolled through the pantry. It was the shortest way down.
# filbert-quicktail#0 | both | = | -
> no 0 | b5 | It is in the castle clock. Now it is always five to twelve, so nobody gets lunch.
# filbert-quicktail#1 | both | = | -
> no 0 | w5 | There are already three small trees under the king's bed.
# professor-hoot#0 | ask | = | p-1
> no 0 | - | The cleverest boy in town read it. He goes to school in the next kingdom now.
# professor-hoot#1 | both | = | -
> yes 5 | g50 | The miller has passed night school. He can count now, and has paid what he owed.
> no 3 | g-15 | The miller never went to night school. He can only count to nine, so he stopped there with his tax.
# glint#0 | trap | = | -
> yes 1 | m-4 | People bow to a magpie in a tree. He has the crown. The king has a very nice spoon.
> no 0 | g15 | The cook knew that spoon. It is back in the drawer, and so are its friends.
# glint#1 | tempt | = | -
> yes 2 | g-20 m-4 | The gold tooth belongs to the miller's wife. She came to the castle and smiled at us.
> no 0 | g-12 | He left us the three buttons, to be fair.
# hoppington-green#0 | both | = | -
> no 2 | b4 | Hoppington the frog sang alone all night. The slugs could not bear it, and have left the king's lettuce.
# slow-solomon#0 | gift | = | p-1
> yes 5 | g30 | Slow Solomon's present for the king has arrived. He had sent it ahead, last year.
> no 0 | - | A guard must hold the door for him until he is through. That will be in autumn.
# slow-solomon#1 | both | = | -
> no 0 | w-3 | His shell took the table along. Everybody saw it coming.
# crumb#0 | risk | = | b-4
> yes 3 60% | m4 | Cats and mice had supper at one table. Nobody was the supper. Everybody checked twice.
> yes 3 40% | b-8 | The cats kept the peace. The mice kept the cheese, the ham and the key to the larder.
> no 0 | - | So the war goes on. The mice now hold the pantry, up to the third shelf.
# crumb#1 | ask | = | p-1
! Squeak! (The cats said yes. Now they all want a table. A very low one, from five planks.) | |
> no 0 | - | The maid stepped into the supper. Both sides complained, and she has gone home.
# fern-lightfoot#0 | both | = | -
> no 1 | b-4 | The horns blew so early that the hunters fell asleep in the grass. The deer have eaten their bread.
# mister-burrows#0 | trap | = | -
> yes 2 | b-9 m-3 | The cellar has a new hole in the floor. The potatoes have already left through it.
> no 0 | b-5 | He says sorry to every ham he meets.
# mister-burrows#1 | tempt | = | -
! Grumph. (He found an old room full of gold. It is in his way. It also holds up your tower. Shall he push?)
> yes 2 | w-11 m-4 | The gold is out, and the tower is one floor shorter. The king's bed is in the pantry.
> no 0 | g25 | He bumped it twice. A few coins rolled out, and the tower still stands.
# mister-burrows#2 | ask | = | -
> no 2 | b-5 | The baker stepped on the rug with a tray of buns. We can hear him, far below, eating.
# honeybun#0 | tempt | = | b-3
! Grrumble? (That was his tummy, not a growl. He has brought honey to share. He asks what you will share.)
> yes 1 | b-9 m-2 | The bear brought one pot of honey, and ate the supper of forty guests. He waved goodbye.
> no 0 | - | Then his tummy spoke again. The cook ran away and left the supper behind.
# honeybun#1 | risk | = | w-4
> yes 1 60% | m3 | The king was hugged by a bear for one hour. His back has not hurt since.
> yes 1 40% | w-5 m-2 | The bear hugged the king, the guard and the door. We need a new door.
> no 0 | - | It was a wooden one. Nobody had ever hugged it before.
# magnifico#0 | both | = | -
> no 0 | g12 | One feather got stuck in the door. A lady has bought it for her hat.
# bumbles#0 | ask | = | b-3
> yes 3 | b6 | Bumbles sat down in every pear flower. Now the pear trees are as round as he is.
> no 0 | - | A guard tried to help, with a tray of buns. The nose is fine. The buns are not.
# bumbles#1 | gift | = | -
> no 0 | b-4 | The cherry flowers are too high for somebody on foot.
# goldie-the-wish-fish#0 | risk | = | g-10
> yes 2 60% | g50 | The king wished for something small. In his left shoe lay a very small, very full purse.
> yes 2 40% | m-3 b-2 | The king wished for a little peace. Now nobody can hear the bell for dinner.
> no 0 | - | It was already in the king's pocket. Now the pocket has a hole.
# goldie-the-wish-fish#1 | tempt | = | -
! Blub! Second wish! Last time somebody asked for a longer nose. Gold? It must come FROM somewhere, you know.
> yes 2 | g-30 m-5 | The king's wish came by post: a sack of gold, and behind it the people who had lost it.
> no 1 | g20 | A sack of gold flew over the castle at night. Some other king had said yes to the fish. A little fell out.
# goldie-the-wish-fish#2 | trap | = | -
! Blub! I misheard. You did not wish for forty geese, did you? May they stay? They hardly eat. Or bite. Much.
? = | -
> yes 2 | b-6 m-3 | Forty geese hold the market square. You may cross it if you give them your lunch.
> no 0 | b5 | Geese are heavy post. They had to pay for their stamps in eggs.
# azura-of-the-woods#0 | both | = | -
> no 2 | w6 m-2 | The axes took a big branch of the oldest tree. It still hums, on our woodpile. Nobody wants to light it.
# azura-of-the-woods#1 | ask | = | -
> yes 5 | m4 | A small green leaf looks in at the king's window. When he snores, it hums along.
> no 3 | g-18 | The wind has chosen the king's chimney for Azura's seed. The gardener asks more for chimneys.
# bomli-beardfoot#0 | tempt | = | -
> yes 2 | w-7 m-3 | The throne now stands one floor lower. Bomli says that it was always too high.
> no 0 | g20 | Nobody does. The visitors take it for a wishing well, and throw coins in.
# bomli-beardfoot#1 | risk | = | g-20
! I dug left and hit something! It clinks. May I have ten planks, to pull it up through your floor? | |
> yes 1 65% | g60 | Bomli's chest was full of old coins. The king on them looks just like a potato.
> yes 1 35% | w-3 m-2 | Bomli's chest clinks because it is full of spoons. The new hole is bigger than the chest.
> no 0 | - | It was dark, and he buried the wrong chest. That one was ours.
# bomli-beardfoot#2 | ask | = | b-5
> yes 3 | b6 | Bomli has plugged the hole to the lake. Three large fish were too slow to leave the cellar.
> no 0 | - | The flour is at the bottom of it. The potatoes can swim.
# professor-inky#0 | ask | = | -
> yes 3 | m1 | Professor Inky shook eight hands at once. The mayor thinks he has made eight friends.
> no 0 | b4 | A hen asked if there was room for her eggs, too. There was.
# professor-inky#1 | trap | = | -
> yes 3 | g-30 m-4 | Professor Inky mixed up two letters. The king is now engaged to a duchess, and to her aunt.
> no 0 | g15 | Everybody waved back. That is how we saw who had the silver spoons.
# professor-inky#2 | both | = | -
> yes 4 | p1 | A man came for one swimming lesson and has moved into the moat. He says it is quiet.
> no 2 | b-4 | The baker fell into the moat, and he does swim like a stone. We saved him, but not the buns.
# black-shape#0 | risk | = | b-2
> yes 2 50% | g50 | The black shape left its umbrella at the gate. It was closed, and full of old coins.
> yes 2 50% | m-3 | The black shape liked our cake. It took the smell of the bakery along, for later.
> no 0 | - | It took the cake from the window along. Perhaps that was the question.
# black-shape#1 | both | = | g10
> yes 2 | m1 | After the black shape's visit it rained soft white cubes. The cats asked for more.
> no 0 | - | It paid for something on the way out. Nobody knows for what.
# black-shape#2 | tempt | = | g-10
> yes 3 | m-5 b-2 | The black shape has left a door standing in the square. Nobody dares to knock first.
> no 0 | - | It left through the wall. The wall is fine, but the silver lamp went along.
`);
