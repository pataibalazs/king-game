// "What became of them": the last pages of a reign. What is told about each of them, see life/fates.js.
//
// @ who | kind | weight                      kind and weight: how they are chosen, see FATE_RULES in life/fates.js
// name | tone | conditions | stage | what the king did | what became of it
//   tone        happy, dry, or bad: something that he did himself, and that did not end well
//   conditions  all of them must be true. Whoever is told of has asked the king, and the answer that is named was given:
//                 yes ID, no ID    this was the king's last answer to that visit. ID / ID: to one of the two
//                 met ID           he has answered it, one way or the other
//                 never ID         he has not said yes to it
//                 new ID           he was never asked
//                 is STORY WORD    how a story stands, see STORIES in life/fates.js
//   stage       what stands beside them. "leaves": they do not stay. "empty": nobody comes, only the thing is there.
//               "sea": it is at the harbour.
//               "as ID": the face of that visit, otherwise it is the one of the first condition
// The first line that is true and was not told at the end of the last reign is taken, so the most special ones stand first.
// {child} is what the king has called her.
const FATE_TEXTS = `
// ================================================================ long stories
@ child | long | 11
captain | happy | yes child:captain | letter | You let {child} go to the border. | She is captain there. The robbers write to you. They want you to call her home.
guard | happy | no child:captain | spoons | You did not let {child} go to the border. | She is captain of your own guard. She salutes, and then she takes your biscuit.
norman | happy | yes child:doctor, yes child:toad | bed | You let {child} go to the doctors' school. | Her first patient was a toad. He was quite well. He only wanted to see her.
doctor | happy | yes child:doctor | fish | You let {child} go to the doctors' school. | There is a wooden fish in her bag. It is for people who are afraid.
nurse | happy | no child:doctor | bed | You did not let {child} go to the doctors' school. | She sits with the sick here. They get well slowly, because she tells good stories.
builder | happy | yes child:builder | jar | You let {child} go to the great workshop. | She has built a machine that says good night. It has your voice.
cellar | dry | no child:builder | jar | You did not let {child} go to the great workshop. | She builds in your cellar. Last week the cellar went for a walk.
sailor | happy | yes child:sailor | ship | You let {child} go to sea. | Nobody knows where she is. Every spring there comes a box of sand, and a card: still here.
pond | bad | no child:sailor | boat | You did not let {child} go to sea. | She has a very fast boat on a very small pond. She often looks at the river.
letters | bad | yes child:letter | letter | {child} ran away, and you sent Bartle after her. | She did not come back. But every month a letter comes. They are getting longer.
nobody | bad | no child:letter | empty house | {child} ran away, and you sent nobody after her. | There is a light in a small house, far away. Two cups stand on the table.
flour | happy | yes child:work | chair | You took Thistle from the mill into the castle. | She has a chair of her own now. It has flour on it, and nobody may wipe it.
miller | bad | no child:basket, no child:work | mill | You sent Thistle back to the mill. It was the second time. | She bakes the best bread in the land. Some mornings a loaf lies on your step, with no name.
spoons | bad | yes child:liar | spoons | You believed the wrong father, and he left with your spoons. | {child} counts the spoons every night. She says that it helps you sleep.
fish | bad | no child:father | fish | You did not believe Clement. He was {child}'s father. | She has two wooden fish now. One of them always looks out of the window.
sunday | happy | yes child:father | fish | You believed Clement. He was {child}'s father. | On Sundays you all eat fish. She sits in the middle.
throne | happy | yes child:throne, is child open | chair | You let {child} sit on your throne for one guest. | She is still small. The chair is too hard, she says, and the king is not.
sword | happy | yes child:sword, is child open | bed | You gave {child} a wooden sword. | She guards your door every night. At nine she falls asleep. She does it standing up.
boot | dry | no child:toad, is child open | boot | There was no bed for {child}'s toad. | Norman lives in your left boot now. You wear the right one.
toad | happy | yes child:toad, is child open | bed | You let the toad Norman sleep in {child}'s bed. | She sleeps on the floor now. Norman needs the room, she says.
afraid | bad | no child:afraid, is child open | door | You told {child} that you are never afraid. | She sits at your door at night. So you do not have to say it.
lessons | dry | no child:lessons, is child open | books | You did not let {child} stop her lessons. | She can read now. She reads your letters first, and tells you which ones are nice.
umbrella | bad | no child:roof, new child:work | mill | You gave the old mill no wood for its roof. | Thistle holds an umbrella over the flour. She does not ask kings any more.
baby | happy | yes child:basket, met child:name, is child open | basket | You let the girl from the basket stay. | Her name is {child}. The whole castle walks on tiptoe. Only she does not.
stove | happy | no child:basket, is child open | mill | You sent the girl from the basket to the mill. | She is called Thistle now. The miller sings, and the wheel turns in time.

@ queen | long | 10
married | happy | yes queen:thrones | chess | You married Queen Judith. | She wins every game of chess. You have stopped counting. She has not.
chair | happy | no queen:thrones | chess | Queen Judith asked you to marry her, and you said no. | She comes on Sundays, for chess and soup. She brings her own chair.
sundays | happy | yes queen:friends | chess | You play chess with Queen Judith every Sunday, here in your hall. | You will both be old one day. You will still lose, and the soup will still be warm.
bread | happy | no queen:friends | chess | You did not want to play chess here, so you go to Queen Judith. | You lose, and you carry bread home. People think that you have won it.
steps | happy | yes queen:hat | chess | You danced at the wedding of Queen Judith. | You stepped on her foot two times. It is in her list, and she keeps the list.
emil | dry | no queen:hat | hat | You did not dance at Queen Judith's wedding. You held a hat. | You still have it. Some evenings you say good night to it.
wall | bad | yes queen:wall | wall | You built a wall with Queen Judith. | Her goat has found a way around it. You two have not.
half | dry | no queen:wall | goat | Queen Judith built a wall. You did not build your half. | So it is half a wall. Her goat brings you cheese around the end of it.
enemies | dry | yes queen:enemies | letter | You signed a paper. You and Queen Judith are enemies now. | Her angry letters come on Fridays. The last line is always: do you eat enough?
scarf | happy | no queen:enemies | wool | You did not sign that you are Queen Judith's enemy. | She is very cross with you, and she knits. The scarf is blue, and it is your size.
ajar | bad | yes queen:letter / queen:honey, is queen open | letter | You let somebody read you Queen Judith's letter. | She still writes. Now she puts three seals on it, and a hair.
hole | bad | yes queen:harvest, never queen:half, is queen open | wall | You stopped the bridge to Queen Judith in the middle. | Both ends are very pretty. In the middle there is a hole, and people wave.
bridge | happy | no queen:harvest, is queen open | goat | You kept your word, and built the bridge to Queen Judith. | Her goat walks over it every morning. She comes behind him, to say sorry for him.
hail | bad | no queen:hail, is queen open | letter | Hail broke Queen Judith's fields, and you sent no bread. | She never speaks of it. But it stands on one of her lists.
crust | happy | yes queen:hail, is queen open | cake | You sent bread to Queen Judith after the hail. | She cut it for everybody, and took the smallest piece. She has kept the crust.
truth | happy | no queen:song, is queen open | letter | You told Queen Judith that her song was bad. | She thanked you. Nobody had told her the truth since she was nine.
song | dry | yes queen:song, is queen open | letter | You told Queen Judith that her song was good. | She is writing a second one. It is longer.
advice | bad | yes queen:advice, is queen open | pot | You told Queen Judith to send her miller away. | He came to you, with five children. They all know who gave the advice.
board | happy | yes queen:chess, is queen open | chess | You said yes to a game of chess with Queen Judith. | The board stands in your hall. She knows if somebody has dusted it.
goat | dry | yes queen:goat, is queen open | goat | You let Queen Judith pay for your roses. | Her goat thinks that he has bought the garden. He looks at it every day.
cheese | dry | no queen:goat, is queen open | cheese | You took no money from Queen Judith for the roses. | She sent a cheese. She does not sleep well when she owes something.

@ swap | long | 9
captain | happy | yes swap:boy-ship | ship | You changed a button into a ship, and Wilkie is captain on Sundays. | On Mondays he is asleep in school. He still smells of the sea.
shore | bad | no swap:boy-ship | ship | You got a ship for Wilkie's button, and did not let him on it. | He waves from the shore every Sunday. He waves very well.
button | happy | yes swap:boy-island | swap | You let Wilkie give your island a name. It is called Button. | A family lives there now. Their first baby is called Buttonhole.
nameless | dry | no swap:boy-island | swap | You did not let Wilkie give your island a name. | Letters for the island all come to you. You read them. They are quite nice.
dragon | happy | yes swap:boy-dragon | swap | You let Wilkie ride on the dragon. | He fell off once, and the dragon caught him. His mother does not know.
sigh | bad | no swap:boy-dragon | swap | You did not let Wilkie ride on the dragon. | The dragon sits at the gate of the school. He says that he is only passing.
cheese | happy | yes swap:boy-cheese | cheese | You shared a whole tower of cheese, as Wilkie wished. | One floor of it is left. A mouse lives there, and she has let the other room.
alone | bad | no swap:boy-cheese | cheese | You did not share the tower of cheese. | It leans a little now. Wilkie passes it on his way to school, and breathes in.
house | happy | yes swap:boy-house | house | You let Wilkie and his mother live in the house from the swap. | Your old spoon hangs over their stove. There is always soup.
visit | bad | no swap:boy-house | house | You did not let Wilkie live in the house from his button. | He goes there on Sundays, as a guest. He knows where every board came from.
star | happy | yes swap:boy-star | swap | You got a star for a button, and Wilkie made a wish on it. | He has never told anybody what it was. He looks at you, and he smiles.
wish | bad | no swap:boy-star | swap | You did not let Wilkie make a wish on your star. | He wishes on the lamp of the baker now. It works a little.
coat | happy | yes swap:boy-button | swap | You gave Wilkie his button back. | He has grown out of the coat. He has sewn the button on the next one.
hook | dry | no swap:boy-button | swap | You kept Wilkie's button. | He brings his friends to see it. He tells them that you look after it for him.
ribbon | happy | yes swap:boy-kept | swap | You stopped swapping, and Wilkie tied a ribbon round your last thing. | People come from far away. They want to see something that is not for sale.
plain | dry | no swap:boy-kept | swap | You stopped swapping, and you wanted no ribbon round your last thing. | Wilkie has tied it round himself. He says that he is yours, too.

@ statue | long | 8
knee | happy | no statue:gold, no statue:stone, no statue:crumbs | empty crumbs | You had a statue of bread, and you wanted no new arms for it. | The birds and the poor have eaten him. They say that he was a good king.
arms | happy | yes statue:crumbs | statue | You let Magda bake new arms for your statue. | They were gone by Sunday. Now she bakes every Saturday.
loaf | happy | no statue:gold, no statue:stone, met statue:unveil, new statue:crumbs | statue | You had your statue baked, out of bread. | Every night somebody takes a small piece. He gets thinner, and people like him more.
ears | bad | no statue:thieves | statue | You wanted no bell on your golden statue. | Both his ears are gone. He is the only king who hears no complaints.
nightcap | happy | no statue:head, met statue:unveil | statue | You gave your statue a night cap, and no crown. | Children who cannot sleep are brought to him. It works.
flower | happy | no statue:hand, met statue:unveil | statue | You gave your statue a flower, and no sword. | In spring somebody puts a real one into his hand. Nobody has seen who.
robin | happy | yes statue:nest | statue | You let an angry robin live on your statue. | Her children have grown up now. They are also angry, and they all live there.
gold | dry | yes statue:gold, met statue:unveil | statue | You had your statue made of gold. | Magda washes him on Mondays. The thieves come on Tuesdays, and say how nice he looks.
nose | dry | no statue:nose, met statue:unveil | statue | You asked Magda for a smaller nose on your statue. | The rest of the nose is in her workshop. She shows it to friends.
stone | dry | yes statue:stone, met statue:unveil | statue | You had your statue made of stone. | Magda passes him every morning. She greets him first, and then you.
smile | happy | yes statue:smile, new statue:unveil | statue | You wanted a statue that smiles. It is still under its cloth. | Magda looks under the cloth every evening, and smiles back.
monday | dry | no statue:smile, new statue:unveil | statue | You wanted a statue that does not smile. It is still under its cloth. | Magda says good night to him. It always sounds like Monday.
sword | dry | yes statue:hand, new statue:unveil | statue | You wanted a sword in the hand of your statue. | He is not ready yet. He has only the hand, and it already looks for a fight.

@ vane | long | 9
exposed | dry | yes rival:judge-strong | as rival:card chair | You showed all the rulers what Lucian Vane had done. | He has one chair left, in a small kitchen. It is the cleanest chair in the world.
forgiven | happy | no rival:judge-strong / rival:judge-weak | as rival:card chair | You let Lucian Vane go, after all that he did. | He dusts the chairs of the people who wait for you. He tells them that it is worth it.
again | happy | yes rival:king | as rival:card chair | You took your chair back from King Lucian. | He sits by the road and practises the word no. Yesterday he nearly said it.
yes | dry | no rival:king | as rival:card chair | You let King Lucian keep the chair a little longer. | Everybody asks him for something, and he says yes. He has not slept since.
osmund | happy | yes rival:table | as rival:table pot | Old King Osmund gave you his seventh chair, and you took it. | He eats soup with Lucian Vane in the bell tower. They have thirty years to talk about.
kingno | happy | no rival:table | as rival:table chair | You gave the seventh chair back to old King Osmund. | He says no to everybody now, with great joy. People come only to hear it.
letter | happy | yes rival:half, is rival open | as rival:card letter | You sent Lucian Vane a letter that was thirty years late. | He reads it every evening. For once he does not dust.
receipt | bad | yes rival:card, never rival:back-key, is rival open | as rival:card door | You gave Lucian Vane the key to your bread store. | He sends you a receipt for every loaf. He writes very nicely.
paper | bad | yes rival:sheet, never rival:back-sheet, is rival open | as rival:card letter | You signed an empty sheet for Lucian Vane. | He has only used one half of it. He keeps the other half for later.
quince | bad | yes rival:gardener | as rival:tree leaves tree | You let Lucian Vane send Old Quince away. | The apple tree has lost its leaves. Old Quince writes to it, and somebody reads it aloud.
napkin | bad | no rival:birthday, is rival open | as rival:card pot | You gave Lucian Vane no soup on his birthday. | He ate alone, with a clean napkin. He had put out a second plate.
soup | dry | yes rival:birthday, is rival open | as rival:card pot | You gave Lucian Vane a soup on his birthday. | He still wants your chair. But first he always asks if you have eaten.

// ================================================================ villains and rogues
@ glove | villain | 7
barrel | happy | yes regular:glove-barrel | barrel | You let Rosalind Glove out of a barrel. | She is honest from Friday on. On Thursdays she closes her eyes and thinks of windows.
rolled | dry | no regular:glove-barrel | barrel | You had Rosalind Glove rolled away in her barrel. | It rolled as far as the sea. She sells tickets for the ride.
nothing | bad | yes regular:glove-glass, new regular:glove-barrel | chest | You paid Rosalind Glove, so that nothing happens. | Nothing has happened. She calls it her best work.
tea | dry | no regular:glove-glass, new regular:glove-barrel | letter | You did not pay Rosalind Glove. | She still comes in at night. Her last card said: you have no more tea.

@ hollow | villain | 7
hen | happy | yes regular:hollow-own | goose | You let Mr. Hollow sit in your market and listen. | A hen sat down on his hat, and he laughed. He comes back every Saturday, for the hen.
outside | bad | no regular:hollow-own | chair | You did not let Mr. Hollow sit in your market. | He listens at the wall. Somebody has put a chair there for him, and he does not know who.
return | happy | yes regular:hollow-return | jar | You bought back everything that you had sold to Mr. Hollow. | He kept one small laugh, by mistake. He plays it when it rains.
sunday | bad | yes regular:hollow-sunday, never regular:hollow-return | jar | You sold the Sunday to Mr. Hollow. | He has a cellar full of them now. He does not know what to do on them.
laugh | bad | yes regular:hollow-laugh, never regular:hollow-return | jar | You sold the laughter of your market to Mr. Hollow. | It is in a box under his bed. On quiet nights the box giggles.
smell | bad | yes regular:hollow-smell, never regular:hollow-return | jar | You sold the smell of the bakery to Mr. Hollow. | He opens the jar at night and is hungry. That is more than he felt before.
kept | dry | no regular:hollow-laugh | jar | You did not sell the laughter of your market. | Mr. Hollow stood there for an hour. He wrote down where it was loudest.

@ balm | villain | 6
soup | happy | yes regular:balm-cold | pot | You gave Doctor Balm some soup when he was ill. | He says that it is the best medicine in the world. He sells it now, in bottles.
sneeze | dry | no regular:balm-cold | jar | You gave Doctor Balm no soup for his cold. | He drank all his own bottles. They were only water, so he is well again.
heart | happy | yes regular:balm-heart | jar | You bought the golden bottle from Doctor Balm, and it was real. | Nobody was more surprised than he was. He has tried to make a second one ever since.
green | bad | yes regular:balm-moon / regular:balm-shadow | jar | You bought Doctor Balm's green bottle for the whole town. | People have forgiven you. Their faces took a little longer.
knees | dry | yes regular:balm-knees | jar | You bought a bottle for your knees from Doctor Balm. | It was water. He has a house with a pond now. He says that it is all medicine.
refused | dry | no regular:balm-knees | jar | You did not buy Doctor Balm's bottle for your knees. | Your knees are well. He tells everybody that it was his work.

@ jory | villain | 5
actor | happy | yes regular:jory-bow | crown | You paid Poor Lame Jory for an honest play. | He plays kings now. People say that he does you better than you do.
nextTown | bad | no regular:jory-bow | leaves cake | You did not pay Jory the actor. | He plays in the next town now. He gets flowers there, and he only limps in the third act.
free | dry | yes regular:jory-leg | chest | You gave gold to Poor Lame Jory. | He is lame on Mondays and blind on Fridays. Tuesday is his free day.
which | dry | no regular:jory-leg | bench | You gave Poor Lame Jory nothing. | It hurt him so much that he forgot which leg it was.

@ velvet | villain | 7
supper | happy | yes regular:velvet-sit / regular:velvet-sit-2 | cake | You let Baron Velvet sit on your step and eat with you. | He has opened all his glass cases. It is loud in his house now, and he sleeps well.
crowns | bad | no regular:velvet-sit, never regular:velvet-sit-2 | cake | Baron Velvet wanted to eat with you on your step. You said no. | He eats at home, with forty crowns. He cuts his bread in two all the same.
ghost | bad | no regular:velvet-back-ghost | pot | You sold your grandfather's ghost, and did not take him back. | He cooks for the baron. There is always one bowl more on the table, and it is yours.
cat | bad | no regular:velvet-back-cat | kittens | You did not take your cat back from Baron Velvet. | She sits in his window and looks at your castle. She says that it is only the view.
dog | bad | no regular:velvet-back-puppy | dog | You did not take your small dog back from Baron Velvet. | He walked home alone, for three days. He is not cross. That is the worst part.
goose | bad | no regular:velvet-back-goose | goose | You did not take your goose back from Baron Velvet. | He has bitten the whole house by now. The baron keeps a list, and he is proud of it.
refused | happy | no regular:velvet-offer-cat, never regular:velvet-more-cat | kittens | You did not sell your cat to Baron Velvet. | He came to visit her. She turned her back on him for an hour. He was so happy.
bark | happy | no regular:velvet-offer-puppy, never regular:velvet-more-puppy | dog | You did not sell your small dog to Baron Velvet. | The dog knows nothing about it. He brings the baron his ball.

@ compound | villain | 6
paid | happy | yes regular:compound-all | chest | You paid Mr. Compound everything back. | He cried at the door. Now he lends crumbs to the pigeons, and they never come back.
feet | happy | yes regular:compound-slippers | chair | You gave Mr. Compound wood for a footstool. | He puts his feet up every evening. Nobody has ever given him anything else.
seal | bad | yes regular:compound-loan-1, never regular:compound-all, never regular:compound-sale, never regular:magpie-compound | chest | You took gold from Mr. Compound. | On your birthday he sends a card. There is a bill in it, and a kiss.
noon | dry | no regular:compound-loan-1, never regular:compound-loan-2 | bench | You did not take the gold of Mr. Compound. | He comes at noon and looks at your chairs. He can wait, he says.

@ vesper | villain | 7
away | happy | no regular:vesper-mirror | door | You sent Mr. Silk away. | He bows at the door of an inn now. He is so good at it that people pay to go in twice.
mirror | bad | yes regular:vesper-mirror | crown | You let Mr. Silk stay. | He has a golden collar and a small bell. When he rings, you come.
crown | bad | yes regular:vesper-crown, new regular:vesper-mirror | crown | You let Mr. Silk wear your crown on Mondays. | He wears it on Tuesdays, too. He says that you looked tired.
papers | bad | yes regular:vesper-papers | tree | You signed Mr. Silk's papers, and you did not read them. | Your best trees have a new fence. The name on the gate is his, in gold.
queue | bad | yes regular:vesper-queue | fish | You let Mr. Silk choose your guests, and he sent a fishwife away. | She sells in another town now. Their king comes himself, for the herring.
door | happy | no regular:vesper-door | door | You did not give Mr. Silk your door. | You open it yourself. Old women give you a coin for it, and you have kept them all.

@ pinch | villain | 7
cushion | happy | yes regular:pinch-kids | as regular:pinch-kids cushion | You took the cushion that three children made for you. | It was once a hat of Miss Pinch. You sit on it every day.
bread | happy | no regular:pinch-bread | as regular:pinch-coats leaves pot | You gave three children bread, and Miss Pinch no gold. | She went home alone. The children live here now, and they eat first.
gone | happy | no regular:pinch-leave | as regular:pinch-coats leaves pot | You did not pay Miss Pinch, so she went away. | The three children stayed. They draw hats on your walls, and then they cross them out.
house | bad | yes regular:pinch-grand, new regular:pinch-street, never regular:magpie-pinch | house | You paid Miss Pinch for a great house for poor children. | Every hat has its own room there. The children sweep it.
coats | bad | yes regular:pinch-coats | hat | You gave Miss Pinch gold for three warm coats. | There is a bird on her new hat. The children have named it Coat.
stovepipe | happy | no regular:pinch-coats | pot | You gave Miss Pinch no gold for coats. | The children come to your kitchen to get warm. The cook burns more wood, and says nothing.

@ crabbe | villain | 6
chimney | happy | yes regular:crabbe-free | house | You gave Judge Crabbe wood for his crooked chimney. | He loves it. There is a law now: nobody may make it straight.
birds | happy | yes regular:crabbe-repeal | tree | You let Judge Crabbe take all his laws home. | They hang in his garden. Birds sit on them, and none of them has a paper.
sing | bad | yes regular:crabbe-sing, new regular:crabbe-kings, new regular:crabbe-crooked, never regular:crabbe-repeal | letter | You signed a law against singing. | People hum now. Judge Crabbe walks behind them with a very small book.
laugh | bad | yes regular:crabbe-laugh, new regular:crabbe-kings, new regular:crabbe-crooked, never regular:crabbe-repeal | letter | You signed a law against laughing on Sundays. | People keep their jokes until Monday. By then half of them have gone bad.
sunday | happy | no regular:crabbe-laugh | letter | You did not forbid laughing on Sundays. | Judge Crabbe came to listen. He wrote down: loud, but no crime.

@ magpie | villain | 7
stolen | happy | yes regular:magpie-pinch | pot | You sent the Magpie to Miss Pinch, to steal something. | In the morning three children sat on your stairs. They say that they were stolen very well.
window | happy | yes regular:magpie-royal | spoons | You let the Magpie live in your window. | She has brought everything back. Last week she brought things of other kings, too.
crown | happy | yes regular:magpie-crown | crown | You told the Magpie that she may steal your crown. | Then she did not want it. She guards it now, from worse people.
feather | dry | yes regular:magpie-swap | crown | You bought your crown back from the Magpie. | There is a feather in it. You have left it there.
paper | bad | no regular:magpie-crown, never regular:magpie-swap | paperCrown | You told the Magpie that she may not steal your crown. | She sleeps in it. Yours is made of paper, and you stay at home when it rains.
yes | dry | yes regular:magpie-spoons | spoons | You let the Magpie steal your spoons on a Thursday. | She took only the small ones. A king who says yes is no fun, she says.
fork | bad | no regular:magpie-spoons, never regular:magpie-royal, never regular:magpie-swap | spoons | You told the Magpie not to steal your spoons. | She has them all. You eat soup with a fork, and you are getting better at it.

@ moth | villain | 6
candles | happy | yes regular:moth-mill | candles | You paid for candles for four small children at the mill. | Moth leaves a coin there every week. She says that it was the wind.
dark | bad | no regular:moth-mill | empty mill | You gave no candles to four small children at the mill. | Moth sits with them in the dark. She teaches them which stairs make no noise.
uncle | bad | no regular:moth-uncle | chest | You told Moth to catch her own uncle. | She caught him. He is the only one who was proud of her that night.
chimney | happy | yes regular:moth-purse / regular:moth-bars | house | You paid Moth the thief to guard your gold. | She sits on the highest chimney. Other thieves wave to her, and go home.
dandelion | bad | no regular:moth-purse / regular:moth-bars, never regular:moth-purse / regular:moth-bars | jar | You had no work for Moth the thief. | She steals again, but only from you. She says that she knows the way.
bread | happy | yes regular:moth-bread | pot | You let Moth go. She had taken bread for four children. | She brought the basket back, and it was washed. No thief has ever done that.
candlestick | dry | yes regular:moth-caught | candles | You let the thief Moth walk out through the door. | She did not know how. She had never used one.
dungeon | dry | no regular:moth-caught | door | You put Moth into the dungeon for an ugly candlestick. | She had the lock open in a minute. She stayed for the night, because it was warm.

// ================================================================ the ones who are easily hurt
@ wenna | soul | 8
south | bad | no regular:wenna-sale, no regular:wenna-road | empty house | You sent Old Wenna away, with her goose. | Nobody lives in her house now. The light is still on.
stable | happy | yes regular:wenna-road | goose | You let Old Wenna live in your stable. | Her goose Agatha has the best corner. The horse has moved out.
sale | bad | no regular:wenna-sale, new regular:wenna-road | empty house | You did not save Old Wenna's house. | She closed the door softly. She had washed the floor first, for the new people.
spoon | happy | yes regular:wenna-rich | spoons | You gave Old Wenna her old spoon back. | It is worth nothing. She cooks for the whole street with it.
kept | bad | no regular:wenna-rich | spoons | You kept Old Wenna's old spoon. | She asks how it is. She hopes that it gets warm soup.
jewel | happy | yes regular:wenna-sale | house | You saved Old Wenna's house, for an ugly stone. | The stone was a jewel. She still says sorry for it.
number | bad | no regular:wenna-list, new regular:wenna-road | goose | You did not pay for Old Wenna's goose. | Agatha has a number on her now. Old Wenna washes it every evening, and it stays.
roof | happy | yes regular:wenna-roof, new regular:wenna-sale | house | You gave Old Wenna wood for her roof. | When it rains, she sits under it and listens. She calls it the theatre.
friday | happy | yes regular:wenna-friday, new regular:wenna-sale | cake | You paid for Old Wenna's house on a Friday. | She bakes a cake every Friday now. It is worth nothing, she says. It is very good.
floor | bad | no regular:wenna-friday, new regular:wenna-sale | house | You did not pay for Old Wenna's house. | She sold her table to keep it. She says that the floor is a very large table.

@ nella | soul | 8
stars | happy | yes regular:nella-stars | lamp | You paid for a long glass, and Nella looks at the stars. | One of them blinks two times short, and one time long. She blinks back.
home | happy | yes regular:nella-oil / regular:nella-dark, met regular:nella-home | lamp | You paid for the oil in Nella's lamp. | Her father saw it from an island. Two people snore now in the last house by the sea.
map | happy | yes regular:nella-oil / regular:nella-dark, new regular:nella-home | lamp | You paid for the oil in Nella's lamp. | She is still waiting. Her window is on every map of the sea now.
dark | bad | no regular:nella-oil, never regular:nella-dark, new regular:nella-home | empty house | You gave Nella no oil for her lamp. | It is dark by the sea. She knocks on the shutter, two times short, and one time long.
steps | bad | no regular:nella-sit | leaves lamp | You sent Nella home in the dark. | She counts her steps, and she counts them loudly. The street has learned the number.

@ marrow | soul | 8
fire | happy | yes regular:marrow-bench / regular:marrow-again | bench | You gave Sergeant Marrow a bench by your fire. | When the fire goes out, he salutes it. Then he lights it again.
twice | bad | no regular:marrow-again | leaves bench | Sergeant Marrow asked you for a bench two times. | You had none, two times. An old man walked over the bridge, very slowly.
broom | bad | no regular:marrow-bench, new regular:marrow-again | leaves broom | There was no bench for old Sergeant Marrow. | He swept your stable, and left at six. The broom still stands very straight.
medal | happy | yes regular:marrow-medal | bench | You bought Sergeant Marrow's medal, and gave it back to him. | He polishes it for a friend. It was always for a friend.
cart | bad | no regular:marrow-medal | leaves chest | You did not buy the medal of Sergeant Marrow. | A man with a cart wears it. He talks about a bridge that he has never seen.
boot | happy | yes regular:marrow-boot | boot | You paid for one left boot, for a friend of Sergeant Marrow. | The friend sends his thanks. He has a wooden leg, and the sergeant's voice.

@ grumble | soul | 7
birthday | happy | yes regular:grumble-birthday | cake | You gave Grumble a birthday. | He has one every week now. He likes the candles best, and he eats them first.
swamp | bad | no regular:grumble-birthday | candles | Grumble asked for a birthday, and you had none for him. | He lit a candle in the swamp. Three hedgehogs came, and one of them sang.
hat | happy | yes regular:grumble-bridge | hat | You believed that Grumble held up the bridge with his head. | It was true. He got a hat for it, and he wears it in bed.
bridge | bad | no regular:grumble-bridge | wall | Grumble held up the bridge with his head. You did not believe him. | Now it is broken. He carries the people over, and they ask him where the troll is.
milk | bad | no regular:grumble-milk | jar | You did not believe Grumble about the milk. | It was three hedgehogs. He has forgiven them, and he is still waiting for you.
socks | dry | yes regular:grumble-socks | wool | You believed Grumble about the socks. | His fence wears them all. It is the warmest fence in the land.

@ percival | soul | 7
roses | happy | yes regular:percival-own / regular:percival-again | letter | You read Percival the letter that he could not open. | He brings the new post now. He is only one day late, and he whistles.
gone | bad | no regular:percival-again | leaves letter | Percival asked you two times to read him his letter. | He has left the town with it. He asks people on the road if they have a minute.
steps | bad | no regular:percival-own, new regular:percival-again | letter | You did not read Percival his letter. | It smells a little of roses. Every day it smells a little less.
rings | happy | yes regular:percival-proposal | bench | You let Percival deliver a very old proposal. | She said yes. They walk very slowly now, because they are in no hurry any more.
bag | bad | no regular:percival-proposal | letter | You kept a very old proposal back. | She asks Percival every morning if there is a letter. He looks into his bag for a long time.
buns | happy | yes regular:percival-doors | door | You gave Percival a bun for every doorstep. | People open their doors now before he knocks. The dogs do, too.

@ hob | soul | 7
garden | happy | yes regular:hob-garden | block | You made Hob, who had the axe, your gardener. | Flowers grow on the old block. Nobody runs away from him. Only the snails do.
block | bad | no regular:hob-garden | leaves block | You did not want Hob as your gardener. | He carried his block home and put flowers on it. He talks to them about you, and is kind.
supper | happy | yes regular:hob-truth | cake | You paid the coaches for Hob's secret friends. | All the heads that he never cut off came to supper. They were very hungry.
plates | bad | no regular:hob-truth, never regular:hob-thanks | pot | You did not pay the coaches for Hob's secret friends. | He stands at the back door in the evening. He keeps the soup warm.
barber | dry | yes regular:hob-hair | chair | You let Hob be a barber. | He said: next, please. Two people are still running.
swans | happy | yes regular:hob-hedge | tree | You let Hob cut your hedges. | They are swans now. In spring one of them had a nest, with a real egg in it.

@ hush | soul | 7
word | happy | yes regular:hush-word | bowl | You ran out when Brother Hush said his first word. | He says one word every day now. Today he looked at you, and it was: friend.
silent | bad | no regular:hush-word | bowl | Brother Hush said one word, and you did not listen. | He has not said another one. He says it with his eyes now.
stays | happy | yes regular:hush-bowl | bowl | You filled the bowl of Brother Hush, and he stayed. | He says nothing, every evening. People come from far away to talk with him.
bowl | bad | no regular:hush-bowl | leaves bowl | You let Brother Hush go, with an empty bowl. | Now it is very quiet here. It is another kind of quiet.
fish | dry | yes regular:hush-well | fish | You paid to clean the well, because Brother Hush pointed at it. | It was clean. He only wanted to show you his fish. He still tries to tell you.

@ ansgar | soul | 7
lamp | happy | yes regular:ansgar-night | lamp | You paid for a lamp at Ansgar's old landing. | The young man came back, and he had time. They rowed three times over, for nothing.
calls | bad | no regular:ansgar-night | leaves boat | You paid for no lamp at Ansgar's old landing. | One night somebody called from the other side. Ansgar still goes there and answers.
ferry | happy | yes regular:ansgar-home | boat | You gave the river its ferry back. | It takes longer than a bridge. Two people have fallen in love on the way.
beans | bad | no regular:ansgar-home | boat | You built a new bridge, and Ansgar did not get his ferry. | He grows beans on his boat. When people cross the bridge, he wishes them a good trip.
storm | happy | yes regular:ansgar-puddle | boat | You gave bread for a boat trip over a puddle. | The children still talk about the storm. Ansgar lets them. There was a duck in it.
pond | dry | yes regular:ansgar-pond | boat | You let Ansgar row people over your pond. | It is not wide. Some people stay on the boat all day, to have more of it.
grass | dry | no regular:ansgar-pond | boat | You did not let Ansgar row on your pond. | He rows over the grass at night. It is very calm this year, he says.

@ tatters | soul | 7
lambs | happy | yes regular:tatters-last | wool | You bought a sack of wool, and it saved Tatters the scarecrow. | He is so soft now that lambs walk behind him. The crows are a little jealous.
hat | bad | no regular:tatters-last | empty hat | There was no wool for Tatters the scarecrow. | Only his hat lies in the field. A crow sits on it, and lets nobody come near.
wave | happy | yes regular:tatters-tea, new regular:tatters-last | pot | You paid for tea for two scarecrows. | They are not alone now. They wave to each other over the field, every hour.
squeak | bad | no regular:tatters-tea, new regular:tatters-last | lamp | You paid for no tea for Tatters and the tin scarecrow. | She squeaks at night, one field away. He hears it every time, and he cannot walk.
sky | bad | yes regular:tatters-farmer, never regular:tatters-nest, new regular:tatters-last | tree | You let Tatters chase his own crows away. | He did it very well. He has looked at the sky ever since.
rent | happy | yes regular:tatters-barn, new regular:tatters-last | button | You let Tatters and his crow sleep in your barn. | The crow left a button in the hay. He says that it was the rent.
door | bad | no regular:tatters-barn, new regular:tatters-last | leaves tree | You did not let Tatters and his crow sleep in your barn. | They slept standing up, in the wind. One of them always held the other.

@ twins | soul | 7
beds | happy | yes regular:twins-work / regular:twins-hands | bed | You gave Fern and Thorn two beds in your castle. | They only use one of them. The other one is full of spoons.
windows | bad | no regular:twins-work / regular:twins-hands, never regular:twins-work / regular:twins-hands | leaves spoons | You had no beds for the twins Fern and Thorn. | A lady with long gloves had two. Somebody small knows all your windows now.
sorry | happy | yes regular:twins-sorry | chest | You began again with the twins Fern and Thorn. | They brought everything back. Then they brought more, and you had to explain it to them.
shoes | happy | yes regular:twins-shoes | boot | You paid for a second pair of shoes for the twins. | They still hop, on one foot each. Now they do it because they like it.
hop | bad | no regular:twins-shoes | boot | The twins Fern and Thorn had one pair of shoes for two. | They still have. He goes out on Mondays, and she goes out on Tuesdays.
medicine | bad | no regular:twins-rain | leaves bed | Fern was ill, and you did not pay for her medicine. | Thorn carried her to the next town. He does not say please any more.

// ================================================================ people who come again and again
@ wim | regular | 7
log | happy | yes regular:wim-warm, met regular:wim-captain | as regular:wim-captain ship | You gave Wim a log for his wet shoes. | He has a ship now. It is called The Log.
late | happy | no regular:wim-warm, yes regular:wim-closed | as regular:wim-closed ship | You sent Wim away with wet shoes. Later you gave him bread. | He has a ship now. It is called Better Late.
twice | bad | no regular:wim-warm, no regular:wim-closed | as regular:wim-closed leaves ship | You sent Wim away two times. The second time he was a captain. | Another king dried his shoes. That king has fish every day, and a friend.
dry | happy | yes regular:wim-warm | boot | You gave Wim a log for his wet shoes. | They are dry now. He walks around every puddle, and he greets it.
wet | bad | no regular:wim-warm | leaves boot | You sent Wim away with wet shoes. | Two wet footprints are still on your steps. Nobody can wash them off.

@ odo | regular | 7
mill | happy | yes regular:odo-coin-7 | mill | You gave Odo his seventh coin, and he bought the old mill. | One coin hangs over the door. It is not for sale, and it is not for trousers.
second | happy | yes regular:odo-boy | chest | You and Odo gave a small boy a coin. | He did not know what it was for. Today he is back, for the second one.
fishes | bad | no regular:odo-coin-7, never regular:odo-again-man | mill | You gave Odo no coin for the old mill. | He fishes beside it. The wheel has waited for twenty years. It waits a bit more.
plan | happy | yes regular:odo-coin-1 / regular:odo-again-small, new regular:odo-coin-7 | chest | You gave Odo a coin. He did not know what it was for. | He has a plan now. He counts it every night, and it is nearly enough.
cow | dry | no regular:odo-coin-1, never regular:odo-again-small, new regular:odo-coin-7 | goat | You gave Odo no coin. | He goes on asking. He has asked a cow. She said no as well, and he thanked her.

@ smoulder | regular | 6
shirts | happy | yes regular:smoulder-washing | wool | You let the dragon Smoulder dry the washing. | All the shirts are very small now. The mice have never been so well dressed.
candles | happy | yes regular:smoulder-cake | cake | You let the dragon Smoulder light ninety candles on one cake. | Next year there will be ninety-one. He is already practising.
breakfast | dry | yes regular:smoulder-first-open / regular:smoulder-first-half / regular:smoulder-first-high | pot | You gave the dragon Smoulder bread, before he sneezed. | He has told his mother about you. She is bigger, and she would like to meet you.
fence | dry | no regular:smoulder-first-open | wall | You gave the dragon Smoulder no bread, and he sneezed. | Your fence flew away. A farmer behind the hill has two fences now, and asks no questions.

@ bramble | regular | 6
blanket | happy | yes regular:bramble-sleeper | bed | You let Colonel Bramble put a blanket on the dragon. | He only shouts in a whisper now. The dragon has asked for a story, too.
wall | dry | yes regular:bramble-5 | wall | You gave Colonel Bramble wood for the last piece of his wall. | It is ready. He walks along it every evening, and hopes for an enemy.
gap | dry | no regular:bramble-1, new regular:bramble-5, never regular:bramble-again | wall | You gave Colonel Bramble no wood for his wall. | He defends the place where it should be. Nobody has got past him yet.
goats | happy | yes regular:bramble-goats | goat | You let the goats stay on Colonel Bramble's wall. | They still do not salute. One of them is a major now.
soldiers | dry | yes regular:bramble-1, new regular:bramble-5 | wall | You gave Colonel Bramble wood for a wall against the dragon. | It is a short wall. The colonel says that a clever dragon will not look behind it.

@ thimblewick | regular | 6
thumb | happy | yes regular:thimblewick-pipe | pot | You paid for the pipe, and Mr. Thimblewick got his thumb back. | He did not know what to do with his hands. Now he holds his wife's.
lake | bad | no regular:thimblewick-pipe | boat | You did not mend the pipe under Mr. Thimblewick's thumb. | The cellar is a lake now. He swims there on Sundays. It is nothing, really.
free | happy | yes regular:thimblewick-holiday | tree | You gave Mr. Thimblewick a free day, the first in three years. | He lay in the grass. He still tells the wall about it.
gutter | happy | yes regular:thimblewick-gutter | house | You gave Mrs. Thimblewick wood for the gutter. | Nothing drips now. Some nights she misses it, and drips a little herself, with a spoon.
balcony | bad | no regular:thimblewick-gutter | wall | You did not mend the gutter for Mrs. Thimblewick. | It took the balcony with it. It is nothing, she says. There is now more sky.

@ grizel | regular | 6
weddings | happy | yes regular:grizel-love | cake | You paid the witch Grizel to make the shy people talk. | There were three weddings. She cried at all of them, and says that it was the smoke.
secret | bad | no regular:grizel-love | leaves sea boat | You did not let Grizel help the shy people in love. | One of them went to sea with his secret. The other one learns to swim.
cream | happy | yes regular:grizel-cushion | kittens | You paid for a cushion for the cat of Grizel the witch. | The cat makes all the magic. You get cream every day, and you do not ask.
onions | dry | yes regular:grizel-hens | goose | You paid Grizel for golden eggs, and got golden onions. | Your cook cries all day. He is the richest crying man in the land.
carpet | dry | yes regular:grizel-carpet | cushion | You paid Grizel to teach your carpet to fly. | It lives with the neighbours now. It comes home when they beat it.
wheat | dry | no regular:grizel-wheat | tree | You did not let Grizel make your wheat tall. | It stayed short. Now the mice can see over it, and they say that the view is lovely.

@ pennyfold | regular | 5
fog | dry | yes regular:pennyfold-fog | jar | You lent Baron Pennyfold gold to sell old fog. | It is all sold. Now he looks for more, but he can never find it. He says that it is good fog.
apples | dry | yes regular:pennyfold-apples | tree | You gave Baron Pennyfold wood for wooden apples. | They never go bad. One teacher has ninety of them, and a very warm winter.
sheep | happy | yes regular:pennyfold-umbrellas | wool | You paid Baron Pennyfold for umbrellas for sheep. | The sheep are dry. They walk two and two now, like old ladies.
goats | dry | no regular:pennyfold-umbrellas | goat | You lent Baron Pennyfold no gold for umbrellas for sheep. | He sells them to goats now. The goats eat them, and buy new ones.

@ squeak | regular | 6
peace | happy | yes regular:squeak-peace | bench | You gave wood for a table, for the cat and the mice. | They are friends from Monday to Friday. On Saturdays everybody stays at home.
mat | happy | yes regular:squeak-hole | door | You gave the mice a door of their own. | There is a mat in front of it. On it stands: please wipe all four.
museum | happy | yes regular:squeak-crumb | jar | You gave the mice one crumb of bread. | It is in their museum. On Sundays the small ones may smell it.
receipt | dry | no regular:squeak-crumb | cheese | You gave the mice no crumb. | They took three loaves. They left you a receipt, and you need a glass to read it.

@ button | regular | 5
bucket | happy | yes regular:button-princess, met regular:button-bucket | bucket | You let Sir Button ride out to save a princess. | She saved him, from a bucket. They write to each other every week. It is mostly about buckets.
goose | dry | yes regular:button-giant, met regular:button-tells-goose | goose | You let Sir Button ride out to fight a giant. | It had feathers, and it said honk. Two giants have come since then, to say sorry for it.
sausages | happy | no regular:button-giant | pot | You did not let Sir Button ride to the giant. | He guards your sausages. In all this time no giant has taken one.
fork | happy | yes regular:button-fork | spoons | You let Sir Button take his sword out for an adventure. | It is a fork. Do not tell him. It has had a wonderful time.

@ cat | regular | 6
kittens | happy | yes regular:cat-kittens | kittens | You let the four kittens of the grey cat stay. | They live under your chair. You have not moved your feet since.
barn | bad | no regular:cat-kittens | kittens | You sent the four kittens of the grey cat to the barn. | They are big now. They look at you just as their mother does.
door | happy | no regular:cat-letter | letter | The grey cat brought you a letter, and you did not read it. | It found the right door, and there was a wedding. They have a cat now.
heart | bad | yes regular:cat-letter | letter | You read a love letter that was not for you. | Now the whole town knows it by heart. Only the two of them never speak of it.
fish | happy | yes regular:cat-fish | fish | You took a fish from the grey cat. | It thinks that you cannot catch your own. It worries about you.

@ ottoline | regular | 6
tree | happy | yes regular:advisor-clerks | tree | You gave Ottoline's clerks a free day. | One of them saw a tree. He visits it on Sundays, and he has told it his name.
twice | bad | no regular:advisor-clerks | books | You gave Ottoline's clerks no free day. | They have counted everything twice. Then they counted the days.
soon | happy | yes regular:advisor-cushion | cushion | You let Ottoline mend the cushion of the seventh chair. | She has sewn one word on it: soon. Sometimes she looks at it, and then at you.
handles | dry | yes regular:advisor-statue | door | You let Ottoline melt the bronze king. | He is a lot of door handles now. He was always shy, and now he meets everybody.
nine | happy | no regular:advisor-statue | king | You did not let Ottoline melt the bronze king. | Nine children sit on him every day. His nose is very shiny.
fiddler | happy | yes regular:advisor-fiddler | bench | You let Ottoline pay a fiddler for the whole town. | The guard still dances, when he thinks that he is alone. He is never alone.

@ perhaps | regular | 5
supper | happy | yes regular:perhaps-supper | pot | You gave Madame Perhaps some supper. | She threw no coin about it. Some things are sure, she says.
midnight | dry | yes regular:perhaps-midnight | chest | You played with Madame Perhaps at midnight. | The coin remembers you. She does not want to say how.
alone | dry | no regular:perhaps-midnight | chest | You did not play with Madame Perhaps at midnight. | She plays against herself now. She thinks that she cheats.

@ quince | regular | 5
core | happy | yes rival:apples | tree | You ate the seventh apple for Old Quince. | He planted the core. The new tree is as tall as a spoon, and it has its own fence.
doctor | happy | yes rival:window | tree | You paid a doctor for Old Quince. | He dances with the rake now. The rake is a little stiff, he says.

@ linnet | regular | 5
map | happy | yes rival:lantern | lamp | You bought Linnet oil for her lantern. | She is drawing a map of all your secrets. There is a cake on it that you had forgotten.
dark | bad | no rival:lantern | lamp | You gave Linnet no oil for her lantern. | She looks for secrets in the dark now. Most of the time she finds the cat.

// ================================================================ the stool beside the throne
@ cornelia | stool | 6
kiss | happy | yes stool:aunt-unheard | wool | You kissed Aunt Cornelia goodbye. | She told the whole coach about it. The horses know it, too.
scarf | bad | no stool:aunt-unheard | wool | Aunt Cornelia wanted a kiss, and you gave her none. | She has knitted you a scarf all the same. It is a little tight.
scarves | happy | yes stool:aunt-heard | wool | You paid the coach for Aunt Cornelia's scarves. | Every poor child has one. From the tower the town looks like a garden.
straight | happy | yes stool:aunt-ask | chair | You gave Aunt Cornelia the stool beside your throne. | You sit up straight now, also when she is not there.
steps | dry | no stool:aunt-ask | wool | There was no stool for Aunt Cornelia. | She sits on your steps and knits. She can hear everything from there.

@ giggs | stool | 5
duck | happy | yes stool:jester-unheard | goose | Old Giggs was sad, and you told him a joke about a duck. | He has two jokes now. He tells yours first.
alone | bad | no stool:jester-unheard | bench | Old Giggs was sad, and you told him no joke. | He is still funny. He only waits a little longer before he laughs.
joke | happy | yes stool:jester-ask | chair | You gave Old Giggs the stool beside your throne. | He knows one joke. Some people come every day, to be sure.
guards | dry | no stool:jester-ask | bed | There was no stool for Old Giggs. | He tells his joke to the guards at night. They have never slept so well.

@ rumpus | stool | 5
pillow | happy | yes stool:general-unheard | cushion | You fought General Rumpus, with pillows. | He lost, and it was the best day of his life. He wears one feather.
throne | dry | yes stool:general-ask | chair | You let General Rumpus guard your throne. | Nobody has stolen it. He writes that down every evening.
soup | dry | no stool:general-ask | pot | You did not let General Rumpus guard your throne. | He has taken your kitchen, from the left. The cook pays him in soup.

@ mildred | stool | 6
south | happy | yes stool:goose-heard | leaves chair | You let Mildred the goose fly south. | One feather lies on the stool. Nobody may sit there until spring.
sky | bad | no stool:goose-heard | chair | You did not let Mildred the goose fly south. | She looks at the sky all day. Her eggs have got smaller.
stool | dry | yes stool:goose-ask | chair | You gave the stool beside your throne to a goose. | Mildred has never said a wrong word. People ask when she will sit there again.
kitchen | dry | no stool:goose-ask | pot | You gave Mildred the goose no stool. | She sat down in your kitchen. The cook asks her first, and then he asks you.

@ wenzel | stool | 6
sorry | happy | yes stool:ghost-unheard | crown | You said sorry to a dead king. | Old King Wenzel had waited for it since his funeral. He sleeps until noon now.
cupboard | bad | no stool:ghost-unheard | door | You did not say sorry to Old King Wenzel. | He lives in your cupboard. He holds the doors shut when you need a shirt.
stone | happy | yes stool:ghost-heard | stone | You paid for a stone with Old King Wenzel's name. | He reads it every night. He thinks that the W is very well done.
doors | bad | no stool:ghost-heard | door | There was no stone for Old King Wenzel. | He wrote his name on every door. The postman has given up.

@ lorimer | stool | 5
tilly | happy | yes stool:poet-more | cake | You paid for the wedding of Lorimer Sigh and Tilly. | He writes only happy poems now. They are much worse.
chilly | happy | no stool:poet-more | leaves letter | You did not pay for the wedding of Lorimer Sigh and Tilly. | They ran away at night. He had always looked for a rhyme for Tilly. It was chilly.
wood | bad | no stool:poet-unheard | leaves letter | You sent Lorimer Sigh away with a broken heart. | Children sing his poem at your window. It is about you, and it is very good.
walls | dry | yes stool:poet-ask | letter | You gave the poet Lorimer Sigh your stool. | He wrote a poem for every guest. The guards know them all, and they are sorry about it.

@ rupert | stool | 5
goats | happy | yes stool:heir-goats | goat | You gave Rupert Next bread for his goats. | He always wanted to be a king. Now he is one, and nobody there listens to him.
hungry | bad | no stool:heir-goats | goat | You gave Rupert Next no bread for his goats. | He gave them his own supper. That was the first thing that he ever did like a king.
mother | dry | no stool:heir-ask | cake | You did not let Rupert Next sit beside you. | He wrote to his mother about it. She sent you a cake. She knows him.
notes | dry | yes stool:heir-ask | books | You let Rupert Next sit beside you, to learn how to be a king. | He has written down everything. He practises your walk in the evening.

@ mirror | stool | 5
two | happy | yes stool:mirror-more | mirror | You paid for the cart of the Tall Mirror. | It stands face to face with another mirror. They tell each other the same thing all day.
crack | bad | no stool:mirror-more | mirror | You paid for no cart for the Tall Mirror. | It walked, and it has a crack now. It only looks at people from the side.
stool | dry | yes stool:mirror-ask | chair | You gave the Tall Mirror the stool beside your throne. | It saw a king there every day. It still talks about him, and he is very handsome.

// ================================================================ hard times, and the troubles of the night
@ esk | hard | 8
door | happy | yes hard:frost-door | door | You gave Widow Esk wood in the frost, and she got her door back. | She opens it for everybody now. A door likes to be used, she says.
left | bad | no hard:frost-door | empty chair | You gave Widow Esk no wood in the long frost. | She burned her chairs, and then the table, and then the door. Then she left.
chair | happy | yes hard:frost-chairs | chair | You gave Widow Esk wood in the long frost. | She has kept her last chair. It was her husband's, and she tells it about the day.

@ snowqueen | hard | 7
green | happy | yes hard:frost-queen | tree | You let the tired woman with the snow sleep by your fire. | There was a wet place where she sat. Something green grows there now.
walks | bad | no hard:frost-queen | leaves lamp | You did not let the tired woman with the snow sleep here. | She is still walking. When it snows, the guard leaves the gate open.

@ dearth | hard | 5
sledge | bad | yes hard:frost-merchant | chest | You sold your wood to Valerian Dearth in the long frost. | He sold it to your people for twice as much. Your picture is on his sledge.

@ tibb | hard | 6
gregor | happy | yes hard:rats-boy | cheese | You let Tibb keep his rat Gregor. | Gregor has got fat, and he is honest. Tibb is only honest.
friends | bad | no hard:rats-boy | cheese | You sent the rat Gregor away from Tibb. | He comes back at night. Tibb waits at the back door with his own supper.

@ toll | hard | 7
supper | happy | yes hard:comet-last | bell | The comet came, and you let Gaffer Toll ring for supper. | The world did not end. The soup was a little cold.
storm | bad | no hard:comet-last | bell | The comet came, and you had the storm bell rung. | The world did not end. People still sleep with their shoes on.

@ alwin | hard | 5
friday | happy | yes hard:comet-wedding | cake | You gave Daisy and Alwin a party, one day before the world ended. | It did not end. They had no plan for Friday, but they are managing.
wait | happy | no hard:comet-wedding | bench | You told Daisy and Alwin to wait with their wedding. | The comet went away. They are still waiting, and they like it better every day.

@ nele | hard | 5
teeth | happy | yes hard:comet-child | mirror | You told Nele to clean her teeth, comet or no comet. | The comet is gone. The teeth are all still there.

@ wilfred | hard | 7
waves | happy | yes hard:king-false | crown | You let Wilfred stay. He had said that he was the king. | He waves for you when you are tired. His arm is better than yours.
beard | bad | no hard:king-false | leaves broom | There was no place here for Wilfred, the false king. | He sells brushes again. When nobody looks, he bows to himself, to keep it up.

@ dotty | hard | 6
cow | happy | yes hard:king-cow | goat | You paid for Dotty Haybale's cow. A false king had promised it. | She has named the cow Majesty. It comes when you are called.
other | bad | no hard:king-cow | bucket | You did not pay for the cow that a false king had promised. | Dotty Haybale tells everybody that the other one was nicer. She still has the bucket.

@ jost | hard | 6
friend | happy | yes hard:snails-child | snail | You told Jost to say that his snail was only a stone. | He lost a house, and he kept a friend. They paint stones together now.
house | bad | no hard:snails-child | house | You let Jost sell a painted stone for a house. | He lives there alone. The other boy lives across the road, with the stone.

@ slick | hard | 5
emperor | dry | yes hard:snails-last | snail | You bought the Emperor from Nanette Slick, the dearest snail of all. | He has crossed half of your table since then. You are very proud of him.
moon | dry | no hard:snails-last | leaves snail | You did not buy the last snail from Nanette Slick. | She walks behind it now. She had never seen how pretty the road is.

@ benedetta | hard | 7
soup | happy | yes hard:sneeze-nurse | pot | You gave Sister Benedetta bread for the sick. | She knocked at every door. Then she was ill herself, and every door knocked at hers.
empty | bad | no hard:sneeze-nurse | leaves pot | You gave Sister Benedetta no bread for the sick. | She went to every door with hot water and a song. Some doors do not open any more.

@ betsy | mender | 5
rock | happy | yes mender:ship-bell | bell | You paid Betsy Buoy for a bell on the rock in the sea. | Ships hear it, and they turn. The rock says hello to every one of them.
@ philomena | mender | 6
husband | happy | yes mender:ghostship-wife | pot | You gave Philomena Gale wood for a fire at the pier. | Her husband came to supper, a hundred years late. She had kept it warm, and she was cross.
scarf | bad | no mender:ghostship-wife | wool | You gave Philomena Gale no wood for a fire at the pier. | Her husband still looks for the harbour. She leaves the window open, and his soup on the sill.
@ konrad | mender | 6
thief | bad | yes mender:thief-expert | chest | You paid Konrad Quick to talk to the thief. | They still talk a lot. They are the same man.
@ ratliff | mender | 6
rat | bad | yes mender:rats-doctor | cheese | You gave Doctor Ratliff your bread, to hide it from the rats. | He is a rat. He has forty patients under the floor, and they are all very well.
@ otto | mender | 6
bell | bad | yes mender:bell-workshop | bell | You let Otto take the great bell away, to repair it. | It rings in another country now. When the wind is right, it is noon here, too.
@ zita | mender | 5
hole | bad | yes mender:hole-sack | wool | You paid Zita Round to carry a hole away. | She left a cloth on it. The baker has been in it. He says that it is still a hole.
@ tessa | mender | 5
tock | happy | yes mender:thirteen-tock | jar | You paid Tessa Tock to take the thirteenth hour out of the clock. | She keeps it in a jar. When she is late, she opens it.
@ cosima | mender | 5
pot | happy | yes mender:chimneys-soup | pot | You gave Cosima Ladle bread for a soup, for two angry families. | They eat from one pot now. They only fight about the salt.
thrown | bad | no mender:chimneys-soup | pot | You gave Cosima Ladle no bread for a soup, for two angry families. | They still throw things. She stands in the middle with a plate, and catches what she can.
@ pippa | mender | 5
flute | happy | yes mender:rats-flute | cheese | You paid Pippa Reed, and her flute led the rats away. | One of them stayed with her. She plays the drum now, and wears a hat.
@ hedda | mender | 5
crumb | happy | yes mender:wolves-crumb | dog | You gave bread to Crumb, a very small dog who guards your fence. | He met the wolves. He says that they were much smaller than he had thought.

// ================================================================ whoever believed what they say, see court/rumours.js
@ murmur | rumour | 7
woman | happy | yes rumour:murmur-better | basket | You gave Mother Murmur some bread for a kind rumour. | She still tells it. In the last one you gave her a whole bakery. That is nearly all, she says.
ships | bad | yes rumour:murmur-ships | ship | You let Mother Murmur tell a rumour about you on the ships. | Far away people have your picture on the wall. It is a picture of somebody else.
geese | dry | yes rumour:murmur-vane | goose | You paid Mother Murmur for a rumour about Lord Vane. | A goose lives at his gate now. Mother Murmur says that she does not know how.
quiet | happy | yes rumour:murmur-quiet | bench | You paid Mother Murmur to make the town forget. | It forgot so well that they asked her who you are. She told them something nice.
well | dry | no rumour:murmur-ships | bench | You did not let Mother Murmur tell a rumour on the ships. | She tells it to the bucket. The bucket goes down, and the whole well knows it.
@ odilo | rumour | 6
hay | happy | yes rumour:shoe-two | tree | You threw Duke Odilo over the wall. | He comes every year on that day. He brings his own hay.
wall | bad | no rumour:shoe-two | wall | You did not throw Duke Odilo over the wall. | He has built a small wall at home. He jumps from it alone.
@ ulrich | rumour | 6
wedding | happy | yes rumour:planks-two | chair | You gave a feast for a plank, and her father cried. | Old Ulrich comes for supper on Sundays. He brings her fresh leaves.
rosa | bad | no rumour:planks-two | tree | You did not marry the plank of Old Ulrich. | He has put her back into the forest. Every spring he looks if she has grown.
@ mump | rumour | 6
foot | happy | yes rumour:night-one | bed | You let Mump the monster live under your bed. | You both sleep with a candle. When one is afraid, the other one holds his foot.
table | dry | no rumour:night-one | bed | There was no place for Mump under your bed. | He lives with the cook. They have agreed: the bed is for Mump, and the table is for the cook.
@ dorle | rumour | 5
seven | happy | yes rumour:tuesday-two | cake | You gave Tuesday back to little Dorle, with a cake. | She wants to be queen of the week now. She has plans for Monday.
six | bad | no rumour:tuesday-two | leaves cake | You told little Dorle that Tuesday was never gone. | She was seven after all. But nobody had baked a cake.
@ gunda | rumour | 5
visit | happy | yes rumour:feast-two | pot | You went to the village behind the hill, to see that it was still there. | They cook for you every year. They count themselves first.
taxes | bad | no rumour:feast-two | leaves house | You did not go to the village behind the hill. | They still say that they were eaten. No letter from you is ever opened there.
@ casper | rumour | 5
well | happy | yes rumour:moon-one | bucket | You bought a hole from Casper Ditch. | The whole street drinks from it. He sells the water back to you, and calls it a hole with extras.
neighbour | bad | no rumour:moon-one | bucket | You did not buy the hole of Casper Ditch. | Your neighbour has a well now, and a fountain. He sends you a wet card every summer.
// ================================================================ people whom he met on the road
@ elmo | journey | 6
door | happy | no journey:hills-wheel | door | You brought Elmo Latch his door, over all the hills. | He opens it and closes it. He has not been outside since. He is so happy.
toll | dry | yes journey:hills-bridgedoor | door | You put Elmo Latch's door over a hole in a bridge. | He sits on it and takes a toll. You have to knock.
wall | dry | no journey:hills-door | wall | You did not take the door of Elmo Latch on your carriage. | He sold it and built a wall. He is inside, and he waves over the top.
@ harl | journey | 7
wolf | happy | yes journey:hills-shepherd | dog | You got out, and looked for the wolf of Harl the Shepherd. | It is a very small dog. His name is Wolf. He sleeps between the sheep.
calls | bad | no journey:hills-shepherd | lamp | Harl the Shepherd cried wolf, and you drove away. | Wolf is the name of his dog. He still calls him, every evening.
@ bolt | journey | 7
over | happy | yes journey:hills-soldier | house | You told Sergeant Bolt that the war was over. | He has built a house. You need a password to go in. It is: come in.
border | bad | no journey:hills-soldier | bench | You let Sergeant Bolt guard a border that is not there any more. | He does it very well. The ducks do not have the heart to tell him.
@ dot | journey | 6
soup | happy | yes journey:hills-postman | letter | You read Granny Dot a letter from her son. There was no letter. | She sent him some soup, and he came home. She has kept the envelope.
@ olga | journey | 6
marry | happy | yes journey:hills-olga, yes journey:hills-olgaback | cake | You took old Olga Nettle home over the hills, and sent bread for her wedding. | He had waited for her for a very long time. She told him to stand up straight.
seat | bad | no journey:hills-olga | bench | There was no seat in your carriage for old Olga Nettle. | She sat down at the road. She knows a short way, she says. It only goes uphill.
@ abel | journey | 7
bench | happy | yes journey:sea-abelback | sea bench | You paid for a bench by the sea, for old Abel. | It has room for two. He always sits on the left.
stands | bad | no journey:sea-abelback | leaves sea lamp | You paid for no bench by the sea. | Old Abel stands there every evening. He tells the sea what he had for dinner.
shoes | bad | no journey:sea-abel | boot | Old Abel wanted to see the sea, and you did not take him. | He still puts on his good shoes every morning. He can hear it from there.
@ hook | journey | 7
rocks | bad | yes journey:sea-hook | house | You sold the oil for the lighthouse to Silas Hook. | Two boats broke on the rocks. He has built a fine house, and it is all ship.
@ marit | journey | 8
two | happy | yes journey:snow-son, yes journey:snow-maritback | pot | You told old Marit that you were her son. She knew that you were not. | She says that she has two sons now. She sets the table for both.
one | bad | yes journey:snow-son, no journey:snow-maritback | leaves wool | Old Marit asked if she could say that she has two sons. You said no. | She still knits the second scarf. She says that it is for nobody.
late | bad | is journey:snow out, yes journey:snow-son | empty house | You wanted to be a son for old Marit, but you came too late. | The light went out when you reached the door. The soup was still warm.
king | dry | no journey:snow-son, met journey:snow-maritking | pot | You told old Marit that you were only the king. | Now guests come to her every evening. She says that kings are good for business.
window | bad | no journey:snow-invite | empty house | There was a light up in the snow, and you did not go there. | It still burns every winter night. Nobody has told you who is waiting.
@ runa | journey | 6
roof | happy | yes journey:snow-lost | house | You helped little Runa look for her house. You stood on it. | The snow is very deep there. In winter she comes in through the chimney.
asleep | bad | no journey:snow-lost | bed | You did not help little Runa look for her house. | She slept on the roof, and did not know it. She draws a map every autumn now.
@ bear | journey | 6
teacher | happy | yes journey:snow-bear | books | You gave your bread to a bear with glasses. | He is a teacher. It is always very quiet in his class.
mark | dry | no journey:snow-bear | books | You gave no bread to a bear with glasses. | He is a teacher. Your name is in his book, with two red lines under it.
@ osric | journey | 6
field | happy | no journey:neighbour-osricback | hat | You gave King Osric your old hat for nothing. | He has stopped painting hams. He grows cabbages, and he wears the hat for that.
gold | bad | yes journey:neighbour-osricback | hat | You took the last gold of King Osric, for an old hat. | He has painted some new gold. It is a good picture. He looks at it a lot.
@ breath | journey | 5
breathe | happy | yes journey:neighbour-guard | bench | You told a guard of King Osric that he may breathe. | He does it all day now. It is the best order that he ever got, he says.

// ================================================================ who came because of the name that the town gave him
@ jack | byname | 6
bridge | bad | yes byname:easy-bridge | wall | You bought a bridge from Honest Jack. | The miller lets you walk on it on Sundays. Jack has bought a mill.
miller | happy | no byname:easy-bridge | pot | You did not buy a bridge from Honest Jack. | He cooks soup now. He says that it is chicken. People believe him, but nobody asks twice.
@ skirt | byname | 6
smile | happy | yes byname:feared-child | as byname:feared-child door | You smiled at a little boy who was afraid of you. | He is a big man now, and he guards a gate. Small children are allowed to pull his beard.
game | bad | no byname:feared-child | as byname:feared-child door | You did not smile at a little boy who was afraid of you. | He is a father now. When his children do not sleep, he tells them about you.
@ griswold | byname | 6
grump | happy | yes byname:beloved-grump | chair | You let Griswold be the only one who does not love you. | He asks about you every day. He says that he only wants to be sure.
wall | dry | no byname:beloved-grump | wall | You told Griswold that he has to love you. | He has written a whole wall about you. There is not one mistake in it. He took his time.
@ gaspard | byname | 6
crown | bad | yes byname:penny-crown | crown | You gave Gaspard your crown for some gold. | He had one made just like it. On the market nobody knows which of you is the king.

// ================================================================ ordinary guests. {name} is one of them
@ guest | guest | 3
wood-bird | happy | yes wood | house | You gave {name} some wood. | There was a piece left over. It is a bird house now, and somebody has moved in.
wood-stands | happy | yes wood | wall | You gave {name} some wood. | It holds. On windy nights the neighbours come over, to listen how well it holds.
wood-rain | bad | no wood | wall | You gave {name} no wood. | Some things are still broken there. The rain knows all of them by name.
wood-string | dry | no wood | wool | You gave {name} no wood. | It was mended with string. It holds as long as nobody sneezes.
gold-kept | happy | yes gold | chest | You gave {name} some gold. | One coin is still there. It has your face on it, and nobody wanted to spend that one.
gold-story | happy | yes gold | chest | You gave {name} some gold. | It is spent, but the story is not. It is told every winter, and you get taller.
gold-slow | bad | no gold | chest | There was no gold here for {name}. | It took a whole year longer that way. Every day of it was counted.
gold-aunt | dry | no gold | wool | There was no gold here for {name}. | An aunt paid. She mentions it at every meal.
bread-fence | happy | yes bread | cake | You gave {name} bread. | Half of it went over the fence, to somebody who had not asked.
bread-tuesday | happy | yes bread | pot | You gave {name} bread. | It was only bread. It was also the best Tuesday of that year.
bread-soup | bad | no bread | pot | You gave {name} no bread. | There was thin soup that night, and an early bed. The next morning was long.
bread-half | dry | no bread | cake | You gave {name} no bread. | The people next door cut a loaf in two. They all know each other now.
gift-place | happy | yes gift | chest | You took a present from {name}. | The empty place on the shelf is still there. Guests are shown it: here stood the king's.
gift-list | happy | yes gift | chest | You took a present from {name}. | There is a sign over the door now. It says that a king has been pleased here.
gift-window | bad | no gift | chest | You did not take the present of {name}. | It stands in a window now. Nobody has unpacked it.
gift-cousin | dry | no gift | chest | You did not take the present of {name}. | A cousin has it now. He says that it came from a king, and that is nearly true.
lie-inn | bad | yes lie | bench | You believed {name}, and it was not true. | The story is told at the inn. In it you are very kind, and a little slow.
lie-better | dry | no lie | bench | You did not believe {name}, and you were right. | People lie much better now. They practise at home.
often-yes | happy | yes often | bench | {name} came again and again, and you always said yes. | There is a path to your door now. It was not there before.
often-no | bad | no often | bench | {name} came again and again, and you always said no. | There is a path to your door now, and one back. The second one is deeper.

// ================================================================ from the three cells under the stairs (court/cells.js)
@ cell-amos | cell | 4
lives | happy | no cells:amos-home | bed | You let old Amos Tuck stay in his cell. | He has carpets in there now. The guard knocks before he comes in.
back | happy | yes cells:amos-back | bed | You locked up old Amos Tuck again, because he had asked for it. | He is ninety-two now. The guard baked the cake, and nobody has said how it was.
apple | dry | no cells:amos-back, met cells:amos-home | tree | You sent old Amos Tuck home with his apple. | He has planted it. In seventy years there will be a tree, and he wants to see it.
@ cell-dot | cell | 4
baker | happy | yes cells:dot-back | cake | You ate the cake that Dot Crumb had baked. | She has a small shop beside the baker's. The cakes stand in the window, and the window is open.
mother | happy | yes cells:dot-mother | cake | You let Dot Crumb go home to her mother. | Every year there is a birthday. You get the piece with the cherry.
night | bad | yes cells:dot-caught, no cells:dot-lamp | candles | You put out the lamp of little Dot Crumb. | She is big now, and she makes lamps. She has never sold you one.
@ cell-percival | cell | 4
sorry | happy | yes cells:percival-lunch / cells:percival-sorry | hat | You let Sir Percival Stark go. He had done nothing. | He has written a book about it. It has one page, and you are thanked on it.
wrong | bad | yes cells:percival-caught, no cells:percival-lunch | letter | You kept Sir Percival Stark in a cell. The thief was somebody else. | He still bows when he meets you. He bows a little less each year.
@ cell-twins | cell | 3
shop | happy | yes cells:twins-back | chair | You gave Hal and Hugh Penny a second chair. | They sit side by side now. Nobody knows which one is Hal, and they have forgotten it, too.
@ cell-lucian | cell | 3
smile | bad | yes cells:lucian-new / cells:lucian-guard | chest | You trusted Lucian Fairweather. | He has a castle of his own now. All the furniture is yours.
oak | dry | yes cells:lucian-mask | tree | You gave Lucian Fairweather dry straw, on the day when he did not smile. | He sits in a prison far away. Every spring he asks if the oak is well.
@ cell-flynn | cell | 3
brush | happy | yes cells:flynn-back | bucket | You bought Fingers Flynn a brush for chimneys. | All the chimneys in the land are clean. Sometimes a spoon is missing, and he brings it back.
@ cell-bertil | cell | 3
moss | happy | yes cells:bertil-back | pot | You let Bertil Moss grow mushrooms in one of your cells. | Kings from far away eat them now. He hums to each one before it leaves.
@ cell-maud | cell | 3
song | happy | yes cells:maud-song | bell | You let Maud Hopkins sing in her cell. | She sings in the church now. They have taken down the bell, because nobody needs it.

// ================================================================ the Club of No and the Society of Yes (court/clubs.js)
@ club-nay | club | 5
perhaps | happy | met clubs:end-perhaps | hat as clubs:end-school | You let the Club and the Society sit at one table. | Wendell Nay says perhaps now. On Sundays he once said why not, and he had to lie down.
school | happy | met clubs:end-school | bell | You put a wall between the Club and the Society. The Club made a school of its half. | Everybody in this land can say please now. Wendell Nay also teaches how to say no, and nobody cries.
gone | bad | yes clubs:wall, met clubs:end-nay | leaves hat | You put a wall between the Club and the Society. The Club of No left the town. | Wendell Nay asked in nine towns for a room. Eight said no. He sends you a card from each of them.
stays | dry | yes clubs:wall, met clubs:end-clara | chair as clubs:end-nay | You put a wall between the Club and the Society. The Society of Yes left the town. | Wendell Nay keeps an empty chair beside him. He says that it is not for Dame Clara.
wedding | dry | met clubs:end-wedding | cake as clubs:end-school | You let two people marry, one from the Club and one from the Society. | Wendell Nay was at the wedding. He refused the cake three times, and then he ate it.
@ club-clara | club | 5
perhaps | happy | met clubs:end-perhaps | cake as clubs:end-clara | You let the Society and the Club sit at one table. | Dame Clara has learned to say perhaps. She says it to everything.
wedding | happy | met clubs:end-wedding | cake as clubs:end-clara | You let two people marry, one from the Society and one from the Club. | Dame Clara has said yes to all their children's names. There are five children, and thirty names.
gone | bad | yes clubs:wall, met clubs:end-clara | leaves cake | You put a wall between the Society and the Club. The Society of Yes left the town. | Dame Clara agreed with every road sign. Nobody knows where she is now, but she likes it there.
morning | dry | yes clubs:morning | chair | You let Dame Clara sit on your chair and say yes for one morning. | People still ask when she comes back. The treasurer asks it, too, and he shuts the door first.
horse | dry | yes clubs:horse | letter | You paid Dame Clara for a horse that was yours. | She has found you a castle now. It is yours, and it is not expensive.
`;

// Under the last picture, where they all stand together. One line for every ending in life/reign.js.
const FATE_LAST_LINES = {
  good: 'They stayed until it was dark. Nobody had asked them to.',
  chaos: 'Nobody stood in the right place. It was a very good picture of this kingdom.',
  cats: 'The cats let everybody else stand in front. They could see quite well.',
  baker: 'It smelled of fresh bread. So nobody wanted to go home.',
  golden: 'The evening sun was all gold, and it cost nothing.',
  sea: 'Somebody waved from the harbour. He was late, but he was on his way.',
  sleepy: 'You were awake for the whole picture. Everybody noticed it.',
  strict: 'They stood in one straight line. One of them smiled, and you said nothing.',
  unpaid: 'Nobody had brought any money. Everybody had brought a chair.',
  collector: 'There was not much room for them, between all your things.',
};
