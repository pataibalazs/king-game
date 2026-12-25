// What is at stake when the guests of the castle come, on their first and their later visits. See weights.js for how a row is read.
// What an answer does to the happiness follows from the role of the guest, see realm-rules.js, so no row of theirs says it.
EXACT_TEXTS.push(`
# ben-the-carpenter#0 | ask | = | p-1
! A family needs a home. May I have wood to build them a house? |  |
> yes 3 | g30 | Ben's new house pays its first rent. A few coins and a pie, but the pie is gone.
> no 0 | - | The uncle did not want to wait. He lives in a barrel by the sea now.
# ben-the-carpenter#1 | both | = | -
! I'll need wood and gold for desks. May I build a school next door? |  |
> yes 4 | g50 m1 | The first class can count. They found fifty coins that the tax man had missed.
> no 3 | b-4 | Ben's children learn to count on sheep. All of them fell asleep, and the sheep had the king's garden.
# ben-the-carpenter#2 | risk | = | -
! People will pay you to cross the brook. May I have wood to build a bridge? |  |
> yes 3 65% | p3 m1 | You gave Ben wood for a bridge. It is strong! A cow walked over it first. New people came, too.
> yes 3 35% | w-5 m-1 | You gave Ben wood for a bridge. The water took it away. Ben still sits on it, near the mill.
> no 2 | g15 | There is a second cow at Ben's brook now. People pay a little more for her, because she has a cushion.
# henny-penny#0 | risk | = | p-1
! You can keep her eggs. Will you pay for a henhouse in your garden for Pip? |  |
> yes 2 60% | b6 m2 | You paid for a henhouse for Pip the hen. She chased a fox away! She lays eggs for you, too.
> yes 2 40% | m-4 g-20 | You paid for a henhouse for Pip the hen. She bit the tax man. He left, and took his bag of gold along.
> no 0 | - | On the way out Pip pecked every knee in the queue. One man is still running.
# henny-penny#1 | trap | = | -
! We'll bring you eggs. Will you pay for a bigger henhouse so they can join Pip? |  |
> yes 3 | b-5 m-5 | Eleven chicks guard the pantry now. The cook needs a shield to fetch the butter.
> no 2 | b6 | Pip and her chicks stayed at home with Henny. They have pecked every snail in the street, and one uncle.
# lady-lilac#0 | ask | = | -
! I'll bring the bees. Will you pay for a flower festival with music and dancing? |  |
> no 0 | p-2 | Lady Lilac took her festival over the hills. Some of our people danced after her.
# lady-lilac#1 | both | = | -
! The thorns are free. Will you pay for a rose garden by the wall? |  |
> no 0 | b-3 | All our bees have followed the hat out of the gate.
# brother-ambrose#0 | risk | = | -
! I'll need bread and gold for boots and a donkey. May I follow the map? |  |
> yes 4 60% | g50 m1 | You paid for Brother Ambrose's trip with the map. He found old coins and sent them home to you!
> yes 4 40% | b-3 m-1 | You paid for Brother Ambrose's trip with the map. He is lost. He asks for more bread.
> no 0 | w-3 | The shelf had held for forty years. It could not hold one map more.
# brother-ambrose#1 | gift | = | g-10
! Would you like the gold I found on my trip? |  |
> no 0 | - | The way round goes past an inn. He has sent the bill to the castle.
# brother-ambrose#2 | ask | = | p-1
! My fellow monks and I got lost and missed supper. May we eat with you? |  |
> yes 2 | m2 | The hungry monks wash the dishes and sing. Our pots have never been so holy.
> no 0 | - | The youngest monk does not eat maps. He has gone to look for a cook.
# farmer-gus#0 | gift | = | b-4
! What a harvest! Will you buy a cart of wheat for your cellar? |  |
> no 0 | - | He needed a good lunch first. It was a heavy lunch, too.
# farmer-gus#1 | trap | = | b-2
! You get the wheat and the money. May I sell the cart full of mice to the cats? |  |
> yes 3 | b-10 m-3 | The mice from Gus's sack like the cellar. They have written to their cousins.
> no 0 | - | The mice learn fast how to carry. They have already carried off our cheese.
# poppy-the-baker#0 | ask | = | -
! I'll pay you good rent. May I have wood to build a bakery by the gate? |  |
> yes 4 | g30 | Poppy's bakery has paid its first tax. Half of it was coins, the rest was crumbs.
> no 0 | g-18 | She took the smell to the next town. Our people followed it, with their purses.
# poppy-the-baker#1 | both | = | g-10
! You'll get the money from sales. May I use your flour to keep making these buns? |  |
> no 0 | - | Nobody buys the mayor. Even his wife has asked for a plain one.
# robin-the-bard#0 | trap | = | -
! I've written a song about you. All forty two verses! Will you pay me to sing it tonight? |  |
> yes 1 | m-5 | At verse thirty of Robin's song the guards played statues. One is still doing it.
> no 1 | g18 | The guests heard that Robin would not sing. They stayed until midnight, and paid for a second supper.
# robin-the-bard#1 | ask | = | -
! Short songs cost more, you know. Will you pay me to sing it? |  |
> no 0 | b-2 m-2 | Nineteen verses are very long when they all go 'mmm'.
# robin-the-bard#2 | both | = | -
! My lute sounds lonely. Will you buy me a drum and a goose for a band? |  |
> no 0 | b-2 | She took it badly. She also took the salad.
# woody-the-woodcutter#0 | tempt | = | -
! You can keep the wood. May I cut down trees in your forest for a big lunch? |  |
> yes 3 | m-5 p-1 | The squirrels have no trees, so they moved into the town hall. They vote on everything.
> no 0 | b6 | Woody drew the squirrels a map. They found last year's nuts, and brought us the rest.
# woody-the-woodcutter#1 | both | = | -
! I'll sell the best wood and give you the money. May I cut more trees in return for lunch? |  |
> no 0 | w6 | Woody hugs trees now. He is a very strong man. Two of them fell over.
# bruna-the-blacksmith#0 | ask | = | w-4
! I'll try to hit it gently. Will you buy me a stronger anvil? |  |
> yes 3 | w6 | Bruna's new anvil made a very sharp axe. Two trees fell over from fear.
> no 0 | - | The rock was quiet. The shed beside it was not, when it fell down.
# bruna-the-blacksmith#1 | both | = | w-3
! You'll get the money. I start at four every morning. May I make nails for the whole village? |  |
> no 0 | - | The glue let go at noon. A gate, a cart and the mayor's bench are in pieces.
# bruna-the-blacksmith#2 | ask | = | -
! I'm keeping the hammer. Will you buy the helmet? |  |
> yes 4 | m4 | A roof tile fell on the king's new helmet. The tile is broken. Bruna is very proud.
> no 3 | w5 | Bruna's goat wears the helmet now, and is afraid of nothing. It has knocked down two dead trees.
# big-otto-the-butcher#0 | ask | = | -
! You bring bread and the guests pay you. May I hold a sausage contest? |  |
> no 0 | b-5 | Every dog in town followed him out, straight through our kitchen.
# big-otto-the-butcher#1 | risk | = | -
! It's long enough to feed the whole street! Will you buy my new sausage? |  |
> no 1 | g-12 | Otto ate the long secret sausage all alone. He does not fit through his door, so the shop is shut.
# big-otto-the-butcher#2 | ask | = | -
! You bring bread and they pay you. May I invite the whole street to supper? |  |
> no 0 | b5 | The smell could not keep quiet. The street came, and brought its own bread.
# marnie-the-fishwife#0 | ask | = | -
! I'll bring you fresh fish. May I have wood and gold for a pier on the lake? |  |
> yes 3 | b5 | Marnie caught a pike from the pier. The pike says that she cheated.
> no 2 | g15 | Marnie fished in the big puddle all day. She caught the mayor's boot, and he paid to get it back.
# marnie-the-fishwife#1 | gift | = | b-3
! He knows what he's worth. Will you buy Gerald the Second for supper? |  |
> no 0 | - | Gerald left with a pie in his mouth. He is still growing.
# linus-hum#0 | both | = | -
! The farmer is selling the meadow by the moat. Will you buy it for my bees? |  |
> no 0 | g-12 | The bees took your no personally. The doctor has sent us the bill for the ointment.
# linus-hum#1 | tempt | = | b-2
! The bears haven't found the honey yet. Will you take all the jars? |  |
> yes 3 | b-5 m-5 | Three bears came for the honey. They were polite, but they did not use the door.
> no 0 | - | Linus ate all his honey with a big spoon. He needed our bread with it.
# kit-ridgeway#0 | ask | = | p-1
! Half the village sleeps under umbrellas. May I have wood to mend their roofs? |  |
> yes 4 | m2 | It rained all night on Kit's new roofs. People stayed awake just to hear it.
> no 0 | - | The first buyer opened his in the wind. He waved as he flew over the hill.
# kit-ridgeway#1 | both | = | p-1
! May I have wood to mend the school roof? |  |
> no 0 | - | The teacher can only do one of them. She has left for a dry school.
# kit-ridgeway#2 | ask | = | -
! A pigeon lives in your crown box. May I have wood to mend your roof? |  |
> yes 2 | m3 | The pigeon sits on the king's crown at breakfast. Visitors bow twice as deep.
> no 2 | g-18 | It rained through the king's roof. The bucket was full at two, and the king's best boots at three.
# doug-deepwell#0 | ask | w-5 p3 | -
! May I have wood to build a second well? |  |
> no 0 | b4 | The fellow was so touched that he sent up a pot of soup.
# doug-deepwell#1 | ask | = | -
! May I dig another well for the new neighbours? |  |
> no 2 | g15 | Doug snores at the bottom of the well. Visitors think it is a dragon, and pay to look down.
# doug-deepwell#2 | risk | = | g-10
! The fellow down there sent you this key. Will you take it? |  |
> yes 3 50% | g40 | You took the key from Doug's well. It opened a box under the bridge. There were coins in it!
> yes 3 50% | b-5 m-1 | You took the key from Doug's well. It opened the goat shed. The goats came out and ate our food.
> no 0 | - | The fellow below was hurt. He has kept the bucket and the silver chain.
# greta-goldenrind#0 | ask | = | b-3
! This is my best cheese. It's only a little bit alive. Will you buy it? |  |
> no 0 | - | Greta's husband ran away from the cheese. He came to us for supper, and for breakfast.
# greta-goldenrind#1 | trap | = | -
! It's three months old and can nearly walk. Will you buy it? |  |
> yes 2 | b-5 m-3 | Greta's cheese walked out of the cellar at night. It took the ham along.
> no 0 | b6 | The cheese walked home by itself. All the mice from our cellar went with it.
# hopkin-barleybrew#0 | ask | = | p-1
! We'll have songs, pretzels and giant mugs of beer! Will you pay for the Great Foam Feast? |  |
> no 0 | - | The man with the tuba has packed. He wants to live where there is foam.
# hopkin-barleybrew#1 | both | = | -
! I've got the pretzels ready. Will you pay for another Great Foam Feast? |  |
> no 2 | b7 | Hopkin's stale pretzels are at the castle now. The cook says that with enough soup they are nearly food.
# hattie-brimble#0 | ask | = | -
! I'll pay you rent. May I have wood to build a hat shop? |  |
> yes 3 | g30 | Hattie sold a hat with a small door in it. The buyer's mouse is delighted.
> no 1 | g-15 | Hattie sold the hats off her own head at the next king's market. He got the tax, and one with a feather.
# hattie-brimble#1 | gift | = | -
! I've made a hat to keep your crown warm. Will you buy it and let me put it on? |  |
> no 0 | g-10 | The chandelier did not think so.
# hattie-brimble#2 | risk | = | -
! I'll need gold for a brass band. May everyone swap hats on Sunday? |  |
> yes 2 60% | m5 | You let everybody swap hats on Sunday. The baker wore your crown. His first law was cake for all!
> yes 2 40% | g-20 m-2 | You let everybody swap hats on Sunday. Nobody got the right hat back. You had to pay for new ones.
> no 3 | g15 | Nobody swapped hats on Sunday. So the tax man knew everybody, and it was too late to hide.
# paloma-daub#0 | ask | = | -
! Here's my finest painting. It does nothing at all. Will you buy it? |  |
> yes 4 | g40 m3 | People pay a coin to see Paloma's painting. They leave happy and a little confused.
> no 2 | g-18 | Paloma's painting hangs in the next king's castle. Our people pay over there to see it do nothing.
# paloma-daub#1 | trap | = | p-1
! My new picture could cover a whole window! Will you pay a high price for it? |  |
> yes 2 | m-3 | Paloma's new picture is so big that it hangs over the window. It is dark at lunch.
> no 0 | - | Now there is no room for her lodger. He has taken his chair and left.
# odo-bigpumpkin#0 | gift | = | b-3
! Quick! Will you buy this pumpkin and take it off my hands? |  |
> no 0 | - | The pumpkin went out through the kitchen. The supper was in its way.
# odo-bigpumpkin#1 | both | = | -
! There's room to live inside this pumpkin. Will you buy it? |  |
> no 2 | b6 | Odo and his wife moved into the pumpkin. They have eaten the kitchen, and sent us the bedroom.
# nell-turnipseed#0 | ask | = | -
! We'll sell slices and give you the money. May we have wood for tables at a turnip feast? |  |
> no 0 | b-4 | Nell's cat was very upset. She comforted herself with the king's supper.
# nell-turnipseed#1 | both | = | -
! I could make turnip soup for everyone. May I have wood for the fire? |  |
> no 0 | b4 | The mouse ate the giant turnip. It is so full that it will not need our pantry now.
# corin-woolley#0 | ask | = | -
! I'll bring you milk. May my sheep graze closer to home on the castle hill? |  |
> no 0 | b-4 | Corin carried Feather home and had no hand for the milk. The cook must use water.
# corin-woolley#1 | ask | = | p-1
! Feather grows lovely wool. Will you buy slippers made from it? |  |
> no 0 | - | The slipper maker had already brought his needle. He has walked on, in his socks.
# dilly-creamer#0 | tempt | = | -
! My neighbour's cow is very kind. May I bring you her milk every morning? |  |
> yes 3 | b-5 m-4 | A man followed a line of spilt milk to the castle. It was his cow, and his bucket.
> no 2 | b5 | Dilly's neighbour asks who has been milking his cow. He knows it was not the king, and sent him a cheese.
# dilly-creamer#1 | gift | = | b-3
! I'm still wobbling. Would you like the cream before I drop it? |  |
> no 0 | - | The cats wanted something to go with the cream. They found the ham.
# gwen-goosegirl#0 | risk | = | -
! May Sir Honk guard your gate if you buy his uniform? |  |
> yes 2 60% | g30 m1 | You let Gwen's goose Sir Honk guard your gate. He caught a thief, with a bag of gold!
> yes 2 40% | m-3 | You let Gwen's goose Sir Honk guard your gate. He bit the mayor's trousers and will not let go.
> no 0 | b-4 | The goose left with a corner of the tablecloth. The lunch had to follow.
# gwen-goosegirl#1 | trap | = | -
! Will you buy Sir Honk a medal for catching the postman? |  |
> yes 2 | p-1 m-5 | The postman has resigned. The goose brings the letters now. Nobody dares to take one.
> no 2 | b5 | The goose still remembers that he got no medal. He sat in front of the pantry all day, and nobody ate.
# abena-appleby#0 | both | b-3 | b4
! May everyone on our street pick those apples and eat them? |  |
> no 0 | - | The wind came from the other side. All the apples fell into our garden.
# abena-appleby#1 | gift | = | b-3
! Would you like your apples back as a hot pie? |  |
> no 0 | - | Abena ate the pie alone. They were our apples, but at least we got the smell.
# basil-purplefoot#0 | trap | = | -
! I'll need gold for soap to wash my feet. May I dance on a real floor? |  |
> yes 1 | m-5 w-2 | There are purple feet on every carpet, and two on the ceiling. Nobody can explain those two.
> no 0 | g18 | Basil was so cross that he stamped twice as hard. The juice sells very well.
# basil-purplefoot#1 | ask | = | -
! The pupils will pay you. May I have wood for a floor at my dancing school? |  |
> yes 4 | g20 | Basil's pupils danced at a wedding. The bride paid them to stop at midnight.
> no 2 | b-4 | Basil danced alone in his tub, until the tub began to roll. It only stopped in the bakery.
# morwen-mossycap#0 | risk | = | -
! I'll bring you the best mushrooms. Will you pay for a path through the woods? |  |
> yes 2 65% | b6 | You paid for Morwen's path through the woods. She brought mushrooms. Her big pie is very good!
> yes 2 35% | m-3 b-3 | You paid for Morwen's path through the woods. One mushroom was bad. The judge talked to a chair all night.
> no 0 | b-4 | The snails have come to ask the king why. They are asking his lettuce first.
# morwen-mossycap#1 | trap | = | -
! They're lovely in butter. Would you like some singing mushrooms? |  |
> yes 2 | m-6 | It rained, and the mushrooms sang inside all who had eaten them. In church, too.
> no 2 | g22 | It rained, and Morwen's mushrooms sang in their basket. People paid to listen, and nobody had to chew.
# wurzel-strawsleeve#0 | ask | = | b-3
! I'll share the harvest with you. Will you buy a real scarecrow to save my crops? |  |
> yes 3 | b6 | The new scarecrow is very strict. The crows now wipe their feet and ask first.
> no 0 | - | Today's lunch came from the king's own table. The crows know what is good.
# wurzel-strawsleeve#1 | tempt | = | g-10
! They pay in shiny things. Don't ask whose. Will you feed the crows and let them nest on your roof? | Caw! That means thank you. It also means spoon. |
> yes 3 | g-30 m-4 | The crows gave the king nine rings. Nine ladies at the gate would like them back.
> no 0 | - | The crows took the no well. They also took the king's gold buttons.
# granny-purl#0 | ask | = | -
! My little scarf has grown a bit. Will you buy me more wool to finish it? |  |
> no 3 | g-12 | There were no socks from Granny Purl for the king's birthday. He has bought some, and they scratch.
# granny-purl#1 | both | = | -
! We can't let the castle catch cold! Will you pay to wrap it in my scarf? |  |
> no 3 | p1 | Granny Purl made one sock out of her endless scarf. A traveller has moved into the toe.
# granny-purl#2 | ask | = | -
! I only know one size. Very big. Will you pay me to knit socks for everyone? |  |
> yes 3 | m1 | Two neighbours share one of Granny Purl's socks. They had not spoken since Easter.
> no 2 | g20 | Granny Purl knitted the cat a tent. A small circus has rented it, and the cat sells the tickets.
# grandpa-whiskerby#0 | ask | = | -
! Will you pay someone to search my beard for the comb? |  |
> yes 4 | p1 g30 | The man is back from Grandpa's beard. He found a spoon, a clock and somebody's purse.
> no 0 | b-3 | A small hand came out of Grandpa's beard and took the sugar bowl.
# grandpa-whiskerby#1 | risk | = | -
! The map has a big red cross on it. Would you like the map and the purse? |  |
> yes 4 55% | g50 | You took Grandpa Whiskerby's map. Under the red cross lay gold and a very old sandwich!
> yes 4 45% | m-2 b-1 | You took Grandpa Whiskerby's map. The red cross was only jam. There was no treasure.
> no 2 | g15 | The lad in Grandpa Whiskerby's beard has found the purse again. He now pays the king rent for his room.
# old-eustace#0 | ask | = | p-1
! No, I'm not shouting. WILL YOU BUY US A LOUDER CHURCH BELL? |  |
> yes 3 | b6 | Even the farthest field can hear the church bell now. Nobody was late for the harvest.
> no 0 | - | Somebody in the queue heard 'snow', and has left for the south.
# old-eustace#1 | trap | = | -
! THE WHOLE TOWER MIGHT SHAKE THIS TIME! WILL YOU BUY AN EVEN BIGGER BELL? |  |
> yes 2 | m-5 w-3 | The louder bell rang once. The bell tower is fine, but it now has four doors.
> no 0 | b5 | The hens were listening at the window. They have all laid a thank-you.
# mother-taleweaver#0 | ask | = | p-1
! I'm that old woman, dear. Will you give me a room and firewood for telling tales? |  |
> no 0 | - | A boy who only likes happy endings has gone to live with his aunt.
# mother-taleweaver#1 | both | = | -
! I'll tell the rest tonight by your fire. Will you spare more wood? |  |
> no 1 | b-4 | The whole town lay awake and wondered who had sneezed back at the dragon. The bakers have overslept.
# mother-taleweaver#2 | risk | = | -
! In this tale the king turns into a frog. May I tell it in town? |  |
> yes 2 60% | m4 | You let Mother Taleweaver tell her tale of the frog king. The whole town loved it!
> yes 2 40% | m-3 | You let Mother Taleweaver tell her tale of the frog king. Now children say "ribbit" when they see you.
> no 3 | b4 | In Mother Taleweaver's tale the king is still a frog. Children put flies on the castle steps, and some buns.
`);
COURT_TEXTS.push(`
# finn-highwind#0 | gift | = | -
! Your tower gets the best wind! May I fly my kite there if you pay for string? |  |
> no 0 | b-3 | He made so much wind on the stairs that the buns flew into the moat.
# finn-highwind#1 | both | = | -
! You can keep the money in the pockets. May I climb your tower and fetch the trousers? |  |
> no 3 | g20 | You left the trousers on the tower. Visitors pay to salute them.
# zuri-hoopla#0 | ask | = | -
! My hoop rolls fine everywhere else. Will you pay to make our street flat? |  |
> yes 3 | g20 | Carts can use Zuri's flat street now. Her hoop is still faster than all of them.
> no 0 | b-4 | The last bump was the egg basket by the door.
# tib-and-tab#0 | risk | = | -
! We'll need name badges. Will you pay for them and decide which twin is Tib? |  |
> yes 1 50% | b6 | You picked the right Tib! The twins' mum was so happy that she sent you a pie.
> yes 1 50% | m-3 b-2 | You picked the wrong Tib. The twins threw pies at each other, and nobody could eat them.
> no 1 | b4 | You let both twins be Tab. Nobody ate Tib's pie, so you got it.
# tib-and-tab#1 | trap | = | -
! We can't remember which twin ate. May we both have lunch here to be sure? |  |
> no 0 | b4 | When they swapped back, two whole lunches fell out of the hats.
# tib-and-tab#2 | ask | = | -
! We'll need gold and bread for guests. May we each have a birthday party? |  |
> no 0 | b-5 | They shared it on the spot. The wall got the biggest half.
# sir-pip-of-the-pot#0 | ask | = | -
! May I guard you till noon in return for some bread? |  |
> yes 1 | g20 | You put Sir Pip on guard. He caught a man who owed you tax. The man paid.
> no 1 | g-20 | You sent Sir Pip home. A man slipped out without paying his tax.
# sir-pip-of-the-pot#1 | trap | = | -
! I beat the dragon all by myself! Will you buy me a medal? |  |
> yes 2 | m-4 g-20 | Sir Pip's small dragon is called Muffin. Her owner wants the medal, and an apology.
> no 3 | g20 | Sir Pip did find a bigger dragon. It was a lost cow, and her farmer paid a reward for her.
# sir-pip-of-the-pot#2 | ask | = | -
! A dragon could walk right in! May I have wood to build a proper castle? |  |
> no 0 | b-4 | It did. It has four paws, and it went straight for the ham.
# toby-tadpole#0 | ask | = | -
! Morton says "ribbit". That means he wants a pond. Will you pay to have one dug? |  |
> no 0 | b-4 | Morton the frog took his moment in the soup. Now nobody wants the soup.
# toby-tadpole#1 | both | = | -
! Forty little frogs need room to swim. Will you pay for a bigger pond? |  |
> no 2 | g12 | Forty little frogs live in the bath of Toby's mum. People pay to look, and the king gets a share.
# lina-gallop#0 | gift | = | -
! I'll need gold to buy real hay. May Thunder sleep in your stable? |  |
> no 0 | w-2 | Thunder did not like the stairs. He took some of the railing with him.
# lina-gallop#1 | risk | = | -
! The other horses are brooms. May we hold a race and give you the ticket money? |  |
> yes 1 60% | m2 g20 | You let Lina hold her horse race. A broom won! Many people bought tickets.
> yes 1 40% | b-7 m-1 | You let Lina hold her horse race. Her wooden horse could not stop. It broke all the eggs at the market.
> no 1 | g18 | Lina's brooms raced in the attic. They swept up Granny's lost ring, and she sent the king a reward.
# rowan-nesthead#0 | ask | = | -
! I'll need gold for bird seed. May I sit in your garden till the eggs hatch? |  | Then I'll walk home very, very slowly.
> no 2 | b-5 | Rowan needed two days to walk home with the nest on his head. The bakery cart was stuck behind him.
# rowan-nesthead#1 | both | = | -
! May we stay a little longer and have some bread? |  |
> no 0 | b-3 | Lesson one was over the pie table. They learned to land first.
# queen-mimi-the-small#0 | gift | = | -
! May I try your throne and eat a pancake on it? |  |
> yes 1 | b3 | Queen Mimi ruled for ten minutes. Two bakers brought her pancakes. She left some.
> no 1 | b-2 | Both hens of Queen Mimi have heard about the king. They lay no eggs for the castle this week.
# queen-mimi-the-small#1 | ask | = | -
! I'll give you my biscuit and the money in my piggy bank. Shall our kingdoms be friends? |  |
> no 2 | b-3 | Queen Mimi's army has marched in. Both hens went straight for the breakfast.
# queen-mimi-the-small#2 | both | = | -
! Will you buy Teddy a high chair at your table? |  |
> no 0 | b-2 | The bear said nothing. But there was jam on his paw, and less jam in the pot.
# sefa-lullaby#0 | ask | = | -
! May I have some wood to make him a cradle? |  |
> no 1 | b-2 m-1 | Sefa's baby did not sleep. Neither did the street, nor the street behind it.
# sefa-lullaby#1 | ask | = | p-1
! The other mums want cradles too. May they have wood to make their own? |  |
> no 0 | - | One mother counted the queue for the cradle, and moved to her sister's.
# bram-and-little-bee#0 | ask | = | -
! Bee might come down for a swing. May I have wood to make one for the village? |  |
> no 0 | b-4 | From up there she can reach the king's apples. She has noticed.
# bram-and-little-bee#1 | risk | = | -
! Now Bee wants a long slide. Will you give me wood and gold to build it? |  |
> yes 2 60% | m4 g20 | You built a long slide for Little Bee. The mayor loves it! He pays to go down again and again.
> yes 2 40% | b-5 m-1 | You built a long slide for Little Bee. It ends in the egg stall. Many eggs are broken.
> no 2 | g15 | You refused Bee a slide. Back on Bram's shoulders, she spotted gold on the church roof.
# norbert-nodd#0 | both | = | -
! Perhaps he'll sleep late in a nightcap. Will you buy him one? |  |
> no 0 | g12 | He slept by the door, with his hat beside him. People took it for the tax box.
# norbert-nodd#1 | trap | = | -
! Will you buy the owls nightcaps so we can all sleep? |  |
> yes 3 | b-10 m-2 | You put the owls to bed. The mice are having a party in the flour.
> no 2 | b6 | Norbert answers the owls all night now. They feel at home, and there is not one mouse left in the flour.
# bertha-sudds#0 | tempt | = | -
! I'll pay you by the sock. May I hang them on your walls to dry? |  |
> yes 2 | g-30 m-3 | You let Bertha hang washing on the walls. A thief slipped in behind the long pants.
> no 2 | g18 | You kept the socks off your walls. A thief found no place to hide. He ran, and lost his purse.
# bertha-sudds#1 | ask | = | -
! Will you pay for the soap so I can wash your robe? |  |
> no 2 | p-1 | The smell of the king's robe has reached the inn. One guest left through the window.
# prudence-tattle#0 | trap | = | -
! We could sit and talk for hours. May I have wood for a bench by the well? |  |
> yes 3 | m-5 | On Prudence's bench everybody hears what everybody said. Three friends now eat alone.
> no 2 | b5 | Without a bench nobody stays to hear Prudence at the well. All the baking was done by ten o'clock.
# prudence-tattle#1 | both | = | g-20
! The tax man will run away if you dig it up. Shall I tell you where it is? |  |
> yes 1 | p-1 m-1 | The tax man has left the kingdom. He took the third cabbage, to remember it by.
> no 0 | - | Prudence told everybody. When the king came with a spade, there was only a hole.
# prudence-tattle#2 | trap | = | -
! I could write down all the village secrets. Will you buy paper so I can put them on the gate? |  |
> yes 2 | m-5 | The news says that the mayor wears a wig. He came to complain, and held it with both hands.
> no 2 | b6 | Prudence says that the king hides something. The town dug up his garden at night. The potatoes are in.
# rosalind-merryweather#0 | ask | = | -
! Will you bring the wedding cake and dance with Grandma? |  |
> yes 2 | g20 | Rosalind's grandma danced until dawn. She sends back the king's shoe, with a coin in it.
> no 1 | b-6 | At Rosalind's wedding the goat danced with Grandma. Then it danced along the table, and ate its way home.
# rosalind-merryweather#1 | ask | = | p-2
! We'd like a home of our own. Will you sell us land and wood for a house? |  |
> yes 5 | b4 | The first pie from Rosalind's own oven is here. It is black, but it is round.
> no 0 | - | The mill and the mother snore together now. The couple next door has moved away.
# gilbert-spoonwell#0 | trap | = | b-2
! (His spoon is as big as a shovel.) I only want a sniff. May I come closer to the soup? |  |
? = | -
> yes 1 | b-8 m-1 | Gilbert has finished the soup, the second soup and the soup for tomorrow.
> no 0 | - | He smelled it so deeply that there was less soup afterwards.
# gilbert-spoonwell#1 | ask | = | w-3
! I've got strong arms. May I have some pie in return for chopping wood? |  |
> yes 3 | w9 | Gilbert chopped wood for his slice of pie. He held the axe in one hand and the pie in the other.
> no 0 | - | He leaned on the door to sniff better. It is in small pieces now.
# gilbert-spoonwell#2 | risk | = | b-2
! May I taste all your food to make sure it's safe? |  |
> yes 2 50% | m4 | You let Gilbert taste your food. He found a bad fish and saved you! Now he wants pudding.
> yes 2 50% | b-6 | You let Gilbert taste your food. It was all safe. He knows it, because he ate everything.
> no 0 | - | On the way out he tested one more pudding, for our safety. It was harmless.
# jingle-the-jester#0 | risk | = | p-1
! My new joke needs a goose, a ladder and your crown. Will you pay for the show? |  |
> yes 1 55% | m5 | You paid for Jingle's show. A goose came down the ladder with your crown on. Everybody laughed!
> yes 1 45% | g-30 m-1 | You paid for Jingle's show. The goose fell into the moat with your crown. Only the goose came up.
> no 0 | - | The goose laughed until dawn. The man who lives next to her has moved out.
# jingle-the-jester#1 | trap | = | -
! Knock knock! Will you pay to hear who's there? | Nobody! That's why it's a sad joke. |
> yes 1 | m-5 | Jingle told his sad joke at the market. The fishmonger is still wiping his eyes.
> no 1 | g-10 | At two in the morning the king sent a guard to ask Jingle who was there. The guard wants night pay.
# jingle-the-jester#2 | both | = | -
! You can keep any coins people drop. May everyone walk backwards for a day? |  |
> no 0 | b-3 | At the door he met the baker, and then he sat down in the buns.
# gaston-bigladle#0 | ask | = | -
! I'll need bread and a lot of gold. May I cook you a feast tonight? |  |
> no 0 | b-5 | Gaston's ladle wept into the porridge. Even the pig has sent it back.
# gaston-bigladle#1 | risk | = | -
! I'll need flour for the cake and gold for a ladder. Shall I bake it? |  |
> yes 2 60% | m6 | You let Gaston bake his tall cake. The children ate a tunnel through it. They were very happy!
> yes 2 40% | m-1 w-4 | You let Gaston bake his tall cake. It fell on the firewood. The goats ate the cake and some wood.
> no 0 | b4 | Gaston's sad biscuit is so hard that it keeps the pantry shut. The mice are furious.
# gaston-bigladle#2 | ask | = | p-1
! I'll need plenty of food to fill that pot. May I make soup for everyone? |  |
> no 0 | - | One man had already come with his spoon. He has walked on, still hungry.
# chancellor-quillby#0 | ask | = | -
! The long laws need a shelf of their own. May I have wood and gold to build it? |  |
> no 0 | g-18 | The wind took one page on the stairs. It was the page about taxes.
# chancellor-quillby#1 | trap | = | -
! Puddles must stay on the left of the road. Will you sign the law and pay for signs? |  |
> yes 3 | m-6 | Half the street got a fine for wet shoes. The puddles say that they are innocent.
> no 2 | g25 | The puddles still lie where they like. The shoemaker has sold so many boots that he paid all his debts.
# dame-tally-coffers#0 | ask | = | -
! It's too dark to see the coins. Will you buy candles so I can count again? |  |
> yes 2 | g40 | One coin is still missing, says Dame Tally. But she found a full bag behind the clock.
> no 1 | g-20 | You refused Tally candles. She hid some gold in her sleep. She can't remember where.
# dame-tally-coffers#1 | tempt | = | -
! Other shoes may hold gold too. May I search everyone's shoes for you? |  |
> yes 2 | m-5 | Dame Tally looks into all shoes at dawn. The town has started to sleep in its boots.
> no 0 | g18 | The visitors felt sorry for her foot and gave her coins. She counted them in.
# celeste-farsight#0 | gift | = | -
! Will you pay me to name the new star after your belly? |  |
> no 0 | b-3 | A man called Kevin heard it at the door. He has invited himself to dinner.
# celeste-farsight#1 | ask | = | -
! I must see when it waves so I can wave back. Will you buy me a telescope? |  |
> no 1 | g-15 | Nobody waved back at Celeste's star. It hid behind a cloud, and the night market had to close.
# celeste-farsight#2 | trap | = | -
! I'll sit in a barrel on top of fireworks. May I have wood for the barrel and gold for fireworks? |  |
> yes 2 | m-3 b-3 | Celeste flew as far as the duck pond. She writes that the moon is wet and full of ducks.
> no 0 | b-4 | She packed one in our kitchen. It is a long way to a star.
# orlando-archwright#0 | ask | = | -
! My tower will only lean a little. May I have wood and plenty of gold to build it? |  | Then I'll build a tiny one for the pigeons.
> no 3 | b5 | The pigeons love Orlando's small tower. It leans so much that the eggs roll straight into our kitchen.
# orlando-archwright#1 | trap | = | -
! Another tower could hold it up. Will you spare the wood and gold to build one? |  |
> yes 3 | b-4 m-3 | Now both of Orlando's towers lean on the bakery. He would like to build a third one.
> no 2 | b-4 | Somebody sneezed near Orlando's tower. It was the baker, and the tower now leans on his shop.
# florian-holdstill#0 | gift | = | -
! The painter charges extra if I move. Will you pay so I can scratch my nose? |  |
> no 0 | g-10 | Florian sneezed at last. The painter needs a new hat, and we need a new vase.
# florian-holdstill#1 | ask | = | -
! A statue could stand here in my place. Will you buy the stone so I can go home? |  |
> yes 4 | m1 | The statue of Florian looks more awake than Florian. His wife has kissed it twice.
> no 0 | g12 | Visitors throw coins at his feet for luck. He cannot bend down, so we did.
# duchess-wilhelmina-of-highcone#0 | trap | = | -
! Taller doors might let in a little wind. Will you spare wood and gold to raise them? |  |
> yes 3 | w-9 m-3 | The Duchess's tall door lets the winter in. We burn a tree a day, and the soup has ice.
> no 0 | g-12 | The duchess slid all the way home on a carpet. It was our carpet.
# duchess-wilhelmina-of-highcone#1 | both | = | g-10
! May I have wood and gold to make the door taller again? |  |
> no 0 | - | The duchess came in through the roof. The man who mends the tiles has sent his bill.
# dowager-augusta-billows#0 | risk | = | -
! I'll need gold for a crew and a band. May I sail my hair across your pond? |  |
> yes 1 60% | g30 m1 | You let the Dowager sail her big hair across your pond. It worked! People paid to watch.
> yes 1 40% | m-3 w-2 | You let the Dowager sail her big hair across your pond. It sank. We broke two rafts to save her.
> no 3 | b5 | It rained at last, and the Dowager sailed down the high street. She came back with fish in her hair.
# dowager-augusta-billows#1 | both | = | -
! This time I want a proper boat race with cannons. Will you pay for it? |  |
> no 0 | w-4 | Augusta dropped her anchor. It was a real one, and it went through two floors.
# count-valentin-plumeworth#0 | trap | = | -
! I could look at myself all day. Will you buy me a bigger mirror? |  |
> yes 2 | m-3 g-10 | You bought the Count a mirror. Now he wants dinner for the man in the glass too.
> no 0 | g15 | The right half was very friendly, and left a tip.
# count-valentin-plumeworth#1 | risk | = | -
! With a mirror behind me I could see both sides. Will you buy me another? |  |
> yes 3 55% | w9 | You bought the Count a second mirror. The two mirrors catch the sun and warm the hall. We save wood!
> yes 3 45% | b-6 m-1 | You bought the Count a second mirror. The sun hit both, and it got very hot. Our cheese is soup now.
> no 0 | g15 | The cook tried. The Count wept with joy, and paid for every word.
# count-valentin-plumeworth#2 | both | = | -
! You can keep the ticket money. May I spend a day letting people admire me? |  |
> no 0 | g-10 | The guard at the door tried it, with his eyes closed. We need a new lamp.
# baron-bristlewick#0 | ask | = | -
! We'll need a hall, judges and lots of wax. Will you pay for a grand moustache contest? |  |
> no 0 | b-4 | The left end hangs in the gravy. The right end has knocked over the milk.
# baron-bristlewick#1 | trap | = | -
! I demand new judges! Will you pay for another moustache contest? |  |
> yes 1 | m-4 | The Baron slid off the stage on his buttered moustache. The walrus has won again.
> no 2 | b6 | Nobody had ever bowed to the walrus before. He was so moved that he sent a barrel of fish.
# prince-tibbles-the-small#0 | ask | = | -
! I want a pony that knows my name! Will you buy me a blue one? |  |
> yes 2 | m1 | It rained on the Prince's blue pony. We now have a brown pony and a happy blue puddle.
> no 1 | g-20 | Prince Tibbles held his breath for nine seconds. Then he broke everything on the right side of the hall.
# prince-tibbles-the-small#1 | trap | = | -
! I want a dragon to do my homework! It can burn the hard bits! Will you buy me one? |  |
> yes 2 | w-5 m-3 | You bought the prince a dragon. It burnt his homework, his desk and the school fence.
> no 0 | g18 | The prince held his breath. It was so quiet that the whole queue paid its taxes.
# prince-tibbles-the-small#2 | both | = | -
! I'm nearly six! Will you buy me candles and let me stay up all night? |  |
> yes 1 | m-1 | The children stayed up until nine. It is their parents who are asleep in the porridge.
> no 0 | w-3 | He slammed the door. He was asleep before it fell off.
# princess-rosabel#0 | risk | = | -
! He says he can pay. May he rent the guest room? |  |
> yes 3 50% | g50 | You let the frog rent your guest room. He paid with a gold ring from the bottom of the well!
> yes 3 50% | b-3 m-1 | You let the frog rent your guest room. He ate our food and the soap. He did not pay.
> no 0 | g-12 | The frog went home by way of the wishing well. His cheeks were full of coins.
# princess-rosabel#1 | ask | = | p-1
! I'll need gold for another bed. May the second frog stay too? |  |
> no 0 | - | The man who always washed his feet there has moved away.
# ambassador-idris-sandrose#0 | tempt | = | -
! This black drink keeps you awake all night! The pot comes too. Will you buy it? |  |
> yes 3 | m-6 | Nobody has slept since the black drink came. Every fence has been painted, twice.
> no 2 | b6 | The ambassador drank it all and counted our sheep for two nights. There are more than we thought.
# ambassador-idris-sandrose#1 | both | = | b3
! My queen offers good gold for nearly all your turnips. Will you sell her that much food? |  |
> no 0 | - | The ambassador needed a good turnip to draw. He paid for it with a honey cake.
# ambassador-idris-sandrose#2 | ask | = | -
! It carries bags of gold but eats a lot of food. Will you take it and feed it? |  |
> yes 3 | w9 | The horse with the hump pulled home a mountain of wood. It spat only once, at the mayor.
> no 0 | b-5 | It did not want to go yet. It has eaten the hedge, the hay and a guard's lunch.
# sir-cedric-clatterby#0 | ask | = | -
! Will you pay the smith to get me out? |  |
> no 0 | b-3 | Sir Cedric's soup went down the wrong way. His left boot is full of it now.
# sir-cedric-clatterby#1 | trap | = | -
! I'm freezing! Will you buy me soft armour made of wool? |  |
> yes 3 | m-4 | Moths attacked Sir Cedric at noon. He fought bravely, in less and less armour.
> no 0 | g20 | The guards shook it out first. His tax from Easter was still in the left leg.
# sir-osbert-rustwick#0 | ask | = | -
! Will you give me gold to buy oil for my knees? |  |
> no 0 | b-5 | The mice came out to say hello to Sir Osbert. All of them stayed for supper.
# sir-osbert-rustwick#1 | both | = | -
! The tale takes all evening. Will you serve soup for supper while I tell it? |  |
> no 0 | w-3 | The third step broke down at the sad part.
# sir-osbert-rustwick#2 | ask | = | -
! Will you pay me to train your young knights? |  |
> yes 4 | m2 | Sir Osbert's young knights can sit down safely. Two of them can even get up again.
> no 2 | g20 | Sir Osbert trained the cushions. A thief sat down on one and could not get up. He has paid his fine.
# wendel-manyshields#0 | gift | = | w-3
! May I put these wooden shields down and leave them with you? |  |
> no 0 | - | Wendel's arms gave up. The wooden shields are mostly splinters.
# wendel-manyshields#1 | ask | = | -
! May I have wood for a rack for these shields and spears? |  |
> no 2 | g-20 | Wendel has fallen over under all the shields. It took a smith to find him.
# tamsin-loudwell#0 | both | = | -
! Breakfast is at five every morning. Will you pay me to blow my horn then? |  |
> no 1 | b4 | Tamsin did not blow her horn at five. The town slept through its first breakfast, and kept it for later.
# tamsin-loudwell#1 | trap | = | -
! Will you buy me a bigger horn to wake everyone up? |  |
> yes 2 | w-3 m-4 | Tamsin's new horn blew the washing into the next kingdom. They sent back the socks.
> no 0 | g20 | The neighbours were listening. They have passed a hat round for the king.
# isolde-kestrel#0 | risk | = | -
! My falcon only catches socks. May we practise hunting in your garden? |  |
> yes 2 60% | b8 m1 | You let Isolde's falcon hunt in your garden. He caught a huge fish! Then he put a sock on it.
> yes 2 40% | g-30 m-1 | You let Isolde's falcon hunt in your garden. He took the judge's wig. You had to pay the judge.
> no 2 | g-12 | Isolde's falcon went hunting on washing day. The king has bought new socks, and a lid for the basket.
# isolde-kestrel#1 | tempt | = | -
! May we sell the socks and give you the money? |  |
> no 2 | g22 | Isolde's falcon brings back all the socks, pair by pair. People have put a thank-you in the left ones.
# fergus-hedgeley#0 | tempt | = | -
! I'll give you the wood I cut off. Will you pay me to turn the big hedge into a lion? |  |
> yes 2 | m-5 g-20 | The street can see into the king's bath now. They wave. He has bought a longer towel.
> no 0 | b5 | All the rabbits think so, too. They sit and admire him, and forget our cabbages.
# fergus-hedgeley#1 | ask | = | -
! A maze would hide my poor lion. Will you pay me to grow one? |  |
> yes 4 | m1 | The postman is lost in the new maze. We can hear him read the letters aloud. Lovely voice!
> no 3 | b5 | Every farmer says that his potato looks more like the hedge. They left them all here, as proof.
# alfred-dongworth#0 | ask | = | -
! THE OLD ROPE IS ABOUT TO BREAK! WILL YOU BUY A NEW ROPE FOR THE BELL? |  |
> no 2 | b-6 | Alfred's old rope broke, so the bell was silent at noon. Every lunch in town burned at the same time.
# alfred-dongworth#1 | trap | = | -
! WILL YOU PAY ME TO RING THE BIG BELL ALL NIGHT TOO? |  |
> yes 1 | p-1 m-5 | The big bell rang all night. People ran out in nightcaps to ask who had won the war.
> no 1 | g25 | The big bell was silent all night, and the inn was full. Alfred says that the king offered him a kite.
# alfred-dongworth#2 | both | = | -
! MY PUPILS WILL PAY YOU! MAY I TEACH THEM TO RING THE BELL? |  |
> yes 2 | m-1 | Alfred's nine pupils ring the bell for lunch. It has been lunch since breakfast.
> no 4 | b-4 | Alfred waited for his pupils on Monday. Nobody came, so he rang for all of them. The baker dropped his tray.
# bishop-barnabas#0 | ask | = | p-1
! We'll give you the money we collected on Sunday. May we have wood to mend the church roof? |  |
> no 0 | - | There is only room for one under it. A wet man now goes to church over the hill.
# bishop-barnabas#1 | risk | = | -
! Music might wake them up. Will you buy an organ for the church? |  |
> yes 3 60% | p2 m1 | You bought the Bishop an organ. People from far away love the music. Two of them live here now!
> yes 3 40% | w-7 m-1 | You bought the Bishop an organ. It was too loud! The church roof flew off and hit the hen house.
> no 3 | b5 | The Bishop's choir hums with closed mouths. A swarm of bees thought it was family, and brought honey.
# sister-philippa#0 | ask | = | p-1
! The rich pay for seconds. May I use your bowls and bread to feed everyone here? |  |
> no 0 | - | There were more guests than steps. One has gone to look for longer stairs.
# sister-philippa#1 | both | = | b3 p-1
! The rich will pay for others too. May I have bread to serve with the soup again? |  |
> no 0 | - | One guest could not find his potato, and went. So there was some soup for us, too.
# little-lucian-lark#0 | trap | = | -
! Laaaa! Will you pay me to hold that note until supper? |  |
> yes 1 | b-7 m-3 | You paid Lucian to sing till supper. The milk went sour. So did the cook.
> no 0 | b5 | The milk stayed fresh, and the cook has made a thank-you cake.
# little-lucian-lark#1 | gift | = | -
! You can keep the coins. May I stop singing now? |  |
> no 0 | g-12 | The note found the king's best glasses, one after the other.
# hollis-of-the-hollow-oak#0 | ask | = | p-1
! May my talking bird have some seeds and bread? |  |
> yes 3 | w6 | Hollis's bird told the woodcutters where the storm had been. The trees lie there, ready.
> no 0 | - | Hollis's bird told a secret about the man with the big ears. He has left town.
# hollis-of-the-hollow-oak#1 | trap | = | -
! Will you buy her a perch and let her live here? |  |
> yes 3 | g-40 m-3 | The rude bird has met the queen of the next land. We have sent flowers. And more flowers.
> no 0 | g-10 | The guard heard it, too. He asks for extra pay to get over it.
# humphrey-lampwick#0 | trap | = | p-1
! Yaaawn. Will you pay me to keep watch with my eyes shut? |  |
> yes 2 | g-50 b-2 m-1 | The watchman saw nothing all night. For example, he did not see the silver leave.
> no 0 | - | A man walked out of the gate with his bed on his back. Nobody saw it.
# humphrey-lampwick#1 | ask | = | -
! I keep bumping into the same wall in the dark. Will you buy me a lantern? |  |
> no 0 | b-4 | First he found the wall, then the cook, and then the cake.
# doctor-mendlesham#0 | risk | = | p-1
! Lionel tests your health with a little bite. Will you pay to let him try? |  |
> yes 2 60% | p1 m3 | You let the Doctor use Lionel, his leech. Lionel healed the mayor's knee, too! Everybody is glad.
> yes 2 40% | m-3 | You let the Doctor use Lionel, his leech. Lionel loves your nose. He will not let go!
> no 0 | - | Lionel showed it to the queue instead. One man is still running.
# doctor-mendlesham#1 | trap | = | -
! My patients pay by the bowl. May I use your food to make soup for their skin? |  |
> yes 1 | m-4 | The Doctor has covered the village in soup. Every dog in the land has come to help.
> no 1 | g18 | The Doctor's soup stayed in the bowls, where it belongs. His patients were so glad that they paid double.
# doctor-mendlesham#2 | ask | = | -
! Will you pay for enough soap to wash them all? |  |
> no 3 | p-1 | A gardener took his green neighbour for a hedge. She has moved away, with very short hair.
# maestro-pompadello#0 | risk | = | p-1
! A little snip here, a big one there! Will you pay me to trim your beard? |  |
> yes 1 50% | m5 | You let the Maestro cut your beard. You look so young! A guard sent you home to your mother.
> yes 1 50% | m-3 | You let the Maestro cut your beard. He sneezed, and half of it is gone. People stare at you.
> no 0 | - | The maestro trimmed the carpets. One was a guest with a beard. He went home, cold.
`);
COURT_TEXTS.push(`
# maestro-pompadello#1 | trap | = | -
! Will you pay me to curl every beard in town, including yours? |  |
> yes 2 | m-5 | The guards have curls now and will not wear a helmet. The blacksmith cries at every mirror.
> no 0 | b-3 | The maestro curled the carpet. The cook came in with supper and met the first curl.
# maestro-pompadello#2 | both | = | -
! Wigs are warmer than hats! I'll pay rent. May I have wood for a wig shop by the gate? |  |
> no 0 | b5 | The goats heard it through the window. They gave extra milk from joy.
# henrietta-fluff#0 | ask | = | b-2 p-1
! Cluck! (She offers you eggs. Will you give her wood for a warmer henhouse?) |  |
> yes 3 | b7 | The hens are so warm in their new house that two of the eggs came out boiled.
> no 0 | - | She took her eggs along. The egg man went with her, out of habit.
# henrietta-fluff#1 | gift | = | b-3
! Cluck! (There are more eggs under your throne. Will you take them and clap for her?) |  |
> no 0 | - | Henrietta took the four eggs from under the throne as well. Nobody saw how.
# dotty-brownfeather#0 | ask | = | p-1
! Bk bk bk! (She offers to pay you rent. Will you give her wood for a market stall?) |  |
> yes 3 | g30 | Dotty sells eggs at the market. If you pay too little, she sits on your hand.
> no 0 | - | A man had come a long way for breakfast. He followed the egg out of town.
# captain-cockadoodle#0 | both | = | -
! DOOO! (He wants to wake the town at dawn. Will you buy everyone ear plugs and let him try?) |  |
> no 1 | b4 | The rooster practised under the king's window at four. The king got up, and so did the whole bakery.
# captain-cockadoodle#1 | trap | = | -
! DOOO! (People will pay you to stop the noise. May all four roosters sing at dawn?) |  |
> yes 2 | p-2 m-5 | Four roosters sang four songs at four o'clock. The family next door has left on tiptoe.
> no 2 | p2 | A tired family has moved here. They heard that this king once said no to a rooster.
# papa-waddle#0 | ask | = | p-1
! Quack! Peep peep! (Will you pay for a pond where all the ducklings can swim?) |  |
> no 0 | - | A man on his way to market joined the line. He is over the hill by now.
# papa-waddle#1 | both | = | -
! Quack! (Will you pay to make their pond bigger?) |  |
> no 0 | b-3 | The ones who must wait do it in our kitchen, next to the bread.
# gregory-honk#0 | both | = | -
! HONK! (Visitors drop their purses and run. May he keep guarding your gate?) |  |
> no 0 | g-12 | Now the people dare to come back for their purses.
# gregory-honk#1 | ask | = | g-20
! HONK! (Will you pay him in gold for his work at the gate?) |  |
> yes 3 | g50 | A thief looked at Gregory Honk. Gregory looked at the thief. The thief left his bag.
> no 0 | - | The tax cart waited outside for hours. Now it has turned round.
# marmalade#0 | ask | = | b-4
! Meow! (Will you let her live in the kitchen and feed her fish?) |  |
> yes 3 | b9 | The kitchen has no mice any more. Marmalade denies everything, with her mouth full.
> no 0 | - | The cup was only there to make everybody look. The fish left with her.
# marmalade#1 | trap | = | b-1
! Purr. (She promises her friends won't touch the fish. May they come into the kitchen?) |  |
? = | -
> yes 3 | b-8 m-1 | Forty-one cats live in the kitchen now. The cook has to ask before he takes the butter.
> no 0 | - | There were four cats. The fourth tail is still in the butter.
# midnight-mittens#0 | gift | = | p-1
! Mrow! (He brings you a lucky purse. Will you make a law saying black cats bring good luck?) |  |
> yes 2 | g30 | On Tuesday a black cat crossed the road. Behind him lay a purse. The new law works!
> no 0 | - | He crossed the road in front of a cart. The driver went back where he came from.
# baron-whiskers#0 | trap | = | -
! Mrrrow! (He swears he hasn't eaten today. There's butter on his nose. Will you give him breakfast?) |  |
? = | -
> yes 1 | b-6 m-1 | Baron Whiskers had breakfast in nine houses today. In each one he has another name.
> no 0 | g18 | The cat lay in the doorway, and nobody got out. The tax man had time for everybody.
# baron-whiskers#1 | both | = | b2
! Mew. (The children can't bear to watch. Will you give him bread to keep him going?) |  |
> no 0 | - | The children brought him their cake. He was too full to finish it.
# baron-whiskers#2 | trap | = | -
! Mrow! (He has laws ready. Will you give him wood for a throne higher than yours?) |  |
> yes 3 | m-4 | People bring their questions to the cat's throne now. He says no to all of them.
> no 0 | g20 | Then he lay down on the money chest. Nobody dares to take anything out.
# duchess-snowpuff#0 | both | = | -
! Miaow. (She's already placed the order. Will you pay for her silk cushion?) |  |
> no 1 | g-10 | The white cat slept on the king's throne. A man with a brush needed all day to find the red again.
# duchess-snowpuff#1 | trap | = | -
! Miaow. (The bed needs a room too. Will you give her gold and wood for both?) |  |
> yes 3 | g-40 m-2 | The cat's room needed curtains, and the curtains needed a view. She has heard of the sea.
> no 0 | g18 | The cat sleeps on your bills. Nobody can pay them until she wakes up.
# scruff-mcbark#0 | gift | = | g-10
! Woof! (He can fetch your right slipper. Will you give him a whole ham for supper in return?) |  |
> yes 1 | g30 | Scruff has dug up the king's right slipper. A lost purse was asleep in it.
> no 0 | - | The king had to buy a new pair. The left slipper would have been lonely.
# scruff-mcbark#1 | tempt | = | -
! Woof! (The old gardener's name is on this chest of gold. Will you keep it?) |  |
> yes 2 | m-5 g-20 | The old gardener cannot find his savings. He waters the roses with his tears.
> no 2 | g22 | The old gardener found his savings under a rose. He gave the king something for leaving them alone.
# longfellow#0 | ask | = | p-1
! Wuff! (His back half sleeps on the floor. Will you buy him a longer basket?) |  |
> no 0 | - | A guest was standing inside the curve. He was pushed gently over the border.
# big-moppy#0 | both | = | -
! Boof! (He bows to the curtain. Will you pay to have his hair cut?) |  |
> yes 2 | m-1 | You paid for Big Moppy's haircut. Under the hair he was a very small dog. The children miss the big one.
> no 0 | b-4 | The wrong door was the pantry. Moppy shook hands with a ham, and they left together.
# spotless-fred#0 | gift | = | -
! AROOO! (The smell leads to your throne. May he have the sausage for lunch?) |  |
> no 0 | b-2 | The cook has a soft heart, and now a shorter row of sausages.
# spotless-fred#1 | risk | = | -
! AROOO! (He smells cake behind your throne. May he look for it and eat it?) |  |
> yes 1 60% | g40 m1 | You let Fred the dog look for cake. Under it he found the old king's gold ring!
> yes 1 40% | w-7 | You let Fred the dog look for cake. He wanted a second one and dug up the whole wooden floor.
> no 0 | b5 | He stared until the king looked for himself. There was a cake.
# spotless-fred#2 | tempt | = | -
! AROOO! (He might find some sausages too. May he hunt for your lost purse?) |  |
> yes 2 | b-2 m-5 | Spotless Fred has found all the sausages in town. The town had plans for them.
> no 0 | w5 | It is a very big stick. There is still a nest in it.
# button#0 | ask | = | -
! Yip! (He needs a home. Will you take him in and buy a bowl and basket?) |  |
> no 0 | b-4 | The cook said no as well. Then he dropped a whole pie, quite by accident.
# button#1 | both | = | -
! Yap! (He's grown hungry on guard. Will you feed him and buy him a castle dog collar?) |  |
> no 2 | g-15 | Button got no collar, so he took a day off. The beetle came back, and it had brought a thief.
# petunia-trotter#0 | trap | = | -
! Oink! (She's already picked the winner. Will you pay for a stage for her beauty contest?) |  |
> yes 2 | m-5 | Thirty ladies paid for the beauty contest. The pig thanked them all in her long speech.
> no 2 | g20 | Petunia held her beauty contest in the pigsty. People paid to look over the fence. She came second.
# puddles#0 | both | = | -
! Squee! (Will you pay someone to dig a bigger puddle in the village?) |  |
> no 0 | b-3 | The little brown footprints also lead through the kitchen, and once around the butter.
# puddles#1 | gift | = | -
! Squee! (Will you jump into the puddle and fetch the shiny thing?) |  |
> no 0 | g-10 | He splashed the painting of your uncle. Cleaning it costs extra.
# buttercup#0 | both | = | -
! Moo. (She offers you milk. Will you spare wood for a gate to the greener grass?) |  |
> no 0 | w-4 | The cow walked through the fence. She thinks it is a very good gate.
# buttercup#1 | gift | = | b-3
! Moo. (She brings buckets of milk. Will you buy her a bell so people hear her coming?) |  | Moo. (She drinks the milk herself. It looks strange.)
> no 0 | - | The cook had a big pudding waiting for that milk. Now it is a small, dry one.
# little-moo#0 | gift | = | -
! Mmmoo! (She picked you a daisy but ate it on the way. Would you like her milk instead?) |  |
> no 0 | b-3 | Little Moo found another daisy. It was on the king's birthday cake.
# woolly-winnie#0 | ask | = | -
! Baa. (Will you buy her a big pillow to help her sleep?) |  |
> no 0 | g-18 | The guards counted along and fell asleep at one. The tax box is gone.
# woolly-winnie#1 | tempt | = | -
! Baa! (She offers you the blanket and all her wool to sell. Will you take it all?) |  |
> yes 2 | m-6 | The sheep Winnie has no wool now. She stands under the king's window, in a curtain.
> no 3 | b5 | It froze last night. Winnie the sheep still had her wool, and all the hens slept in it. They laid extra.
# old-curlyhorn#0 | risk | = | -
! BAA! (Your old cellar door is stuck. May he knock it open with his horns?) |  |
> yes 1 55% | g50 | You let Old Curlyhorn open the cellar door. Behind it was a secret room with a chest of gold!
> yes 1 45% | w-7 m-1 | You let Old Curlyhorn open the cellar door. He could not stop. He broke the wall and a shed, too.
> no 0 | w-4 | The wall was not in practice.
# nibbles#0 | trap | = | -
! Meh! (Your letter was delicious. Will you pay to have it written again?) |  |
> yes 2 | g-30 m-1 | The eaten letter was from a rich uncle. It said: 'Hide the cakes, and send no goats.'
> no 2 | g18 | The letter that the goat ate was a bill. The man who wrote it says that he will not write it twice.
# nibbles#1 | trap | = | -
! Meh! (May he eat the old law book if you buy another?) |  |
> yes 3 | g-50 m-4 | The goat also ate the law about taxes. Nobody has paid since, and nobody can prove it.
> no 0 | g-12 | Your robe had a fur collar this morning. Nibbles has eaten it.
# nibbles#2 | both | = | -
! Meh! (You'll get money for the hay. May he cut your grass with his teeth?) |  |
> no 0 | g-10 | He stopped at the lion. He did not dare to eat the lion.
# patient-percy#0 | both | = | -
! Hee haw. (May he sit down and eat the food in a sack?) |  |
> no 0 | b5 | He left the sacks here. He thinks that they know the way.
# patient-percy#1 | tempt | = | -
! Hee haw! (He's ready to work again. May he carry your whole woodpile home?) |  |
> yes 2 | w-3 m-5 | Percy carried the whole woodpile, and then he lay down. In the gate. Nobody can get out.
> no 0 | w-3 | Percy sat down on the long bench. It was a good bench.
# chestnut#0 | ask | = | -
! Neigh! (Will you reward her with some apples for supper?) |  |
> no 0 | g-15 | One of your papers flew out of the window. It said who owes us money.
# chestnut#1 | risk | = | -
! Neigh! (She'll pull your cart to market. Will you feed her apples in return?) |  |
> yes 2 65% | g50 | You let Chestnut pull your cart to market. She nodded at the first price. It was a very good one!
> yes 2 35% | b-7 | You let Chestnut pull your cart to market. She stopped and ate all the food on it.
> no 1 | g-15 | Chestnut stayed at home, so the mayor pulled the cart to market. He nodded at every price, even the low ones.
# thimble#0 | trap | = | -
! Nicker! (He expects horse meals too. Will you pay for a royal seal declaring him a horse?) |  |
> yes 3 | b-10 m-1 | By law Thimble the pony is a horse now. He eats like two, and has told his eleven brothers.
> no 0 | g18 | The little girl at the door paid for a ride. Real horses are too high, she says.
# clover-hopwell#0 | both | = | b2
! Sniff! (Her cousins love digging. May they dig in your field and eat some carrots?) |  |
> yes 4 | b9 | Clover's cousins have dug up the whole field. The farmer sowed it, and thanked them.
> no 0 | - | A carrot fell out from behind the other one. She was too shy to pick it up.
# clover-hopwell#1 | both | = | b3 p-1
! Sniff. (May they stay and have some carrots to eat?) |  |
> no 0 | - | The rabbits dug while they waited. The carrots are in, and the gardener has moved out.
# prickle#0 | gift | = | -
! Snuffle. (Will you buy thick gloves so you can give him a hug?) |  |
> no 0 | b-3 | He rolled past the lunch table. Something stuck to every spike.
# prickle#1 | ask | = | -
! Snuffle! (Will you hug him every day and pay for the plasters?) |  |
> no 2 | b4 | Prickle rolled home through the orchard. Now he has an apple on every spike, and people do come closer.
# honest-rusty#0 | trap | = | -
! Yip! (He promises to leave the hens alone. Will you accept his purse full of gold and feathers?) |  |
> yes 2 | b-8 m-1 | Rusty the fox kept his word and touched no hen. He has moved into the egg room.
> no 1 | b5 | Rusty the fox stood at a locked henhouse at dinner time. The hens laughed so much that they laid extra.
# honest-rusty#1 | trap | = | -
! Yip! (May he guard the hens at night in return for supper?) |  |
> yes 3 | b-10 m-2 | Rusty counted the hens every night, as he promised. Every night he was finished sooner.
> no 0 | b-3 | The hen who moved had a sister. She has moved now, too.
# honest-rusty#2 | both | = | b-2
! Yip. (Will you forgive him and buy him a new basket?) |  |
> yes 5 | b8 | Rusty has brought the three lost hens back. They had been on holiday in his den.
> no 0 | - | He rolled through the pantry. It was the shortest way down.
# filbert-quicktail#0 | both | = | -
! Chk! (Will you pay to dig up the whole garden for his acorns?) |  |
> no 0 | b5 | The acorn is in the castle clock. It is always five to twelve, so nobody gets lunch.
# filbert-quicktail#1 | both | = | -
! Chk! (Would you like the whole forest for wood?) |  |
> no 0 | w5 | There are already three small trees under the king's bed.
# professor-hoot#0 | ask | = | p-1
! Hoo! (Lessons start at midnight. Will you buy candles so he can open a night school?) |  |
> no 0 | - | The cleverest boy in town read it. He goes to school in the next kingdom now.
# professor-hoot#1 | both | = | -
! Hoo! (Will you pay him to teach the grown ups at night too?) |  |
> yes 5 | g50 | The miller has passed night school. He can count now, and has paid what he owed.
> no 3 | g-15 | The miller never went to night school. He can only count to nine, so he stopped there with his tax.
# glint#0 | trap | = | -
! Kraa! (Will you buy his shiny spoon and let him inspect your crown?) |  |
> yes 1 | m-4 | People bow to a magpie in a tree. He has the crown. The king has a very nice spoon.
> no 0 | g15 | The cook knew that spoon. It is back in the drawer, and so are its friends.
# glint#1 | tempt | = | -
! Kraa! (He offers buttons, a key and somebody's gold tooth. Will you trade a biscuit for them?) |  |
> yes 2 | g-20 m-4 | The gold tooth belongs to the miller's wife. She came to the castle and smiled at us.
> no 0 | g-12 | Glint took the candlestick. He left us the three buttons, to be fair.
# hoppington-green#0 | both | = | -
! Ribbit! (They sing under your window every night. Will you buy them tiny song books?) |  |
> no 2 | b4 | Hoppington the frog sang alone all night. The slugs could not bear it, and have left the king's lettuce.
# slow-solomon#0 | gift | = | p-1
! Hello... (He set out in spring. Will you accept his New Year's gift of gold?) |  |
> yes 5 | g30 | Slow Solomon's present for the king has arrived. He had sent it ahead, last year.
> no 0 | - | A guard must hold the door for him until he is through. That will be in autumn.
# slow-solomon#1 | both | = | -
! Hmm. (It turns out he never had a hat. Will you buy him one?) |  |
> no 0 | w-3 | His shell took the table along. Everybody saw it coming.
# crumb#0 | risk | = | b-4
! Squeak! (She offers you nearly all her cheese. Will you make peace between the cats and mice?) |  |
> yes 3 60% | m4 | You made peace between the cats and the mice. They ate supper at one table. Nobody ate a friend!
> yes 3 40% | b-8 | You made peace between the cats and the mice. Now no cat stops the mice. They took our food!
> no 0 | - | The war of cats and mice goes on. The mice hold the pantry, up to the third shelf.
# crumb#1 | ask | = | p-1
! Squeak! (They want to eat together. May the cats and mice have wood for a low table?) |  |
> no 0 | - | The maid stepped into the supper. Both sides complained, and she has gone home.
# fern-lightfoot#0 | both | = | -
! (He bows his antlers. Will you pay the hunters to blow their horns after breakfast?) |  |
> no 1 | b-4 | The horns blew so early that the hunters fell asleep in the grass. The deer have eaten their bread.
# mister-burrows#0 | trap | = | -
! Grumph. (Your cellar blocks his way. May he turn left and use wood to hold the tunnel up?) |  |
> yes 2 | b-9 m-3 | The cellar has a new hole in the floor. The potatoes have already left through it.
> no 0 | b-5 | He says sorry to every ham he meets.
# mister-burrows#1 | tempt | = | -
! Grumph. (That gold holds up your tower. May he push it out for you?) |  |
> yes 2 | w-11 m-4 | The gold is out, and the tower is one floor shorter. The king's bed is in the pantry.
> no 0 | g25 | Mister Burrows bumped the tower twice. A few coins rolled out, and it still stands.
# mister-burrows#2 | ask | = | -
! Grumph. (Will you give him wood to mend the bakery floor?) |  |
> no 2 | b-5 | The baker stepped on the rug with a tray of buns. We can hear him, far below, eating.
# honeybun#0 | tempt | = | b-3
! Grrrumble! (That's his empty tummy. Will you share your supper in return for his honey?) |  |
> yes 1 | b-9 m-2 | The bear brought one pot of honey, and ate the supper of forty guests. He waved goodbye.
> no 0 | - | The bear's tummy spoke again. The cook ran away and left the supper behind.
# honeybun#1 | risk | = | w-4
! Grrrumble! (His hugs last an hour and come with honey. Would you like one?) |  |
> yes 1 60% | m3 | You let the bear hug you for an hour. Your back does not hurt any more! The honey was good, too.
> yes 1 40% | w-5 m-2 | You let the bear hug you. He hugged the guard and the door, too. The door broke.
> no 0 | - | The bear hugged a wooden pillar. Nobody had ever hugged it before.
# magnifico#0 | both | = | -
! Meee AWW! (Even the lake can't show his whole tail. Will you buy him a bigger mirror?) |  |
> no 0 | g12 | One peacock feather got stuck in the door. A lady has bought it for her hat.
# bumbles#0 | ask | = | b-3
! Bzzz! (Will you buy more flowers for him to visit?) |  |
> yes 3 | b6 | Bumbles sat down in every pear flower. Now the pear trees are as round as he is.
> no 0 | - | A guard tried to help, with a tray of buns. The nose is fine. The buns are not.
# bumbles#1 | gift | = | -
! Bzzz! (Will you take his honey and tell him he can fly?) |  |
> no 0 | b-4 | The cherry flowers are too high for somebody on foot.
# goldie-the-wish-fish#0 | risk | = | g-10
! I need fresh water to grant your wish. May I have a wooden bucket? |  |
> yes 2 60% | g50 | You gave Goldie the fish a bucket. She gave you a wish. You found a purse of gold in your shoe!
> yes 2 40% | m-3 b-2 | You gave Goldie the fish a bucket. You wished for quiet. Now nobody can hear the dinner bell.
> no 0 | - | Your wish was already in your pocket. Now the pocket has a hole.
# goldie-the-wish-fish#1 | tempt | = | -
! The gold must come from somebody, you know. Would you like to wish for it? |  |
> yes 2 | g-30 m-5 | The king's wish came by post: a sack of gold, and behind it the people who had lost it.
> no 1 | g20 | A sack of gold flew over the castle at night. Some other king had said yes to the fish. A little fell out.
# goldie-the-wish-fish#2 | trap | = | -
! They hardly eat a thing. Mind your fingers. May the geese stay here? |  |
? = | -
> yes 2 | b-6 m-3 | Forty geese hold the market square. You may cross it if you give them your lunch.
> no 0 | b5 | Geese are heavy post. They had to pay for their stamps in eggs.
# azura-of-the-woods#0 | both | = | -
! The oldest tree is humming again. Will you pay the woodcutters to leave it alone? |  |
> no 2 | w6 m-2 | The axes took a big branch of the oldest tree. It still hums, on our woodpile. Nobody wants to light it.
# azura-of-the-woods#1 | ask | = | -
! I'll plant it under your window. Will you pay the gardener to help me? |  |
> yes 5 | m4 | A small green leaf looks in at the king's window. When he snores, it hums along.
> no 3 | g-18 | The wind has chosen the king's chimney for Azura's seed. The gardener asks more for chimneys.
# bomli-beardfoot#0 | tempt | = | -
! I see gold under your floor. May I have wood to hold it up while I dig? |  |
> yes 2 | w-7 m-3 | The throne now stands one floor lower. Bomli says that it was always too high.
> no 0 | g20 | Nobody does. The visitors take it for a wishing well, and throw coins in.
# bomli-beardfoot#1 | risk | = | g-20
! May I have wood to pull the chest up through your floor? |  |
> yes 1 65% | g60 | You gave Bomli wood to pull up the chest. It was full of old gold! The king on the coins has a big nose.
> yes 1 35% | w-3 m-2 | You gave Bomli wood to pull up the chest. It had only spoons in it. Now your floor has a big hole.
> no 0 | - | Bomli buried the wrong chest in the dark. That one was ours.
# bomli-beardfoot#2 | ask | = | b-5
! Water is pouring into your cellar! May I have wood to plug the hole? |  |
> yes 3 | b6 | Bomli has plugged the hole to the lake. Three large fish were too slow to leave the cellar.
> no 0 | - | The flour is at the bottom of it. The potatoes can swim.
# professor-inky#0 | ask | = | -
! All eight of my hands get cold at night. Will you buy me mittens? |  |
> yes 3 | m1 | Professor Inky shook eight hands at once. The mayor thinks he has made eight friends.
> no 0 | b4 | A hen asked if there was room for her eggs, too. There was.
# professor-inky#1 | trap | = | -
! Sometimes the letters get mixed up. Will you buy me pens and make me your secretary? |  |
> yes 3 | g-30 m-4 | Professor Inky mixed up two letters. The king is now engaged to a duchess, and to her aunt.
> no 0 | g15 | Everybody waved back. That is how we saw who had the silver spoons.
# professor-inky#2 | both | = | -
! Your people sink like stones. They'll pay you for lessons. May I teach them in the moat? |  |
> yes 4 | p1 | A man came for one swimming lesson and has moved into the moat. He says it is quiet.
> no 2 | b-4 | The baker fell into the moat, and he does swim like a stone. We saved him, but not the buns.
# black-shape#0 | risk | = | b-2
! Mochi! (It offers you coins. Will you let it in for cake?) | Mochi! (It hops inside, scattering coins.) | Mon. (It slips back towards the window.)
> yes 2 50% | g50 | You gave the black shape some cake. It left its umbrella here, and the umbrella was full of gold!
> yes 2 50% | m-3 | You gave the black shape some cake. Then it took the good smell of the bakery away. People miss it.
> no 0 | - | The black shape took the cake from the window. Perhaps that was the question.
# black-shape#1 | both | = | g10
! Mame! Mochi! (It pats its belly. Will you give it some cake to eat?) | Sakana! (It gulps down the cake.) | Tsuki. (It looks for coins under its umbrella.)
> yes 2 | m1 | After the black shape's visit it rained soft white cubes. The cats asked for more.
> no 0 | - | The black shape paid for something on the way out. Nobody knows for what.
# black-shape#2 | tempt | = | g-10
! Ryu! (It offers gold to leave a strange door in the square. Will you let it?) | Mon! Mon! (It gives you the gold and points to the square.) | Kumo. (It heads for the wall by your silver lamp.)
> yes 3 | m-5 b-2 | The black shape has left a door standing in the square. Nobody dares to knock first.
> no 0 | - | It left through the wall. The wall is fine, but the silver lamp went along.
`);
