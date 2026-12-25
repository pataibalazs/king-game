// What is said because of the army and a war: the captain before a battle, those who want to help, the people whom a battle has taken
// something from, the recruits, and what soldiers want in peace. The rows are written as in realm/words.js, with one line more:
//
// & yes | no       what an answer does to the army, see does() in war.js. "-" is nothing, and a comma stands between two of them:
//     call             the people of the town come to the wall for this war
//     help hazel       somebody whom we have treated well stands on the wall, too. Who that can be stands in HELPERS in war.js
//     dig              one row of sharp logs more before the wall
//     fight, alone     the battle, with the king on the wall or without him
//     morale 8         the soldiers are in a better mood
//     recruit spear    a new squad
//
// {Enemy} and {enemy} are "The Hills" and "the Hills", {ruler} is "King Duncan". The names of the rows:
//   war-call, war-call-again, war-help-hazel, war-dig, war-battle, war-battle-again     the days before a battle
//   after-...                                                                           the days after it
//   army-spear, army-spear-more ...                                                     recruits: the first ones, and all others
//   army-...                                                                            what soldiers want in peace
const ARMY_TEXTS = [`
# special:country:war-call | ask | b-4 m-1 | b4 m1
! Your people have forks, brooms and a sign that says STOP. Shall I call them, too? | I write down their names. All of them. | Then we are ten. I have counted twice.
> yes 0 | - | Bakers and farmers stand in a row in the yard. One of them holds up the sign.
> no 0 | - | The people stay at home. They have locked their doors, and they bake.
@ holt | the war | - | -
& call | -
# special:country:war-call-again | ask | b-4 m-2 | b4 m1
! Shall I call your people to the wall again? | I begin a new page. | Good. The old page is long enough.
> yes 0 | - | The people stand in the yard again. There is more room this time.
> no 0 | - | The people stay at home and bake. In some houses nobody has moved the second chair.
@ holt | the war | - | -
& call | -
# special:country:war-dig | ask | w-10 | b-4
! The hole before the wall works better with sharp logs in it. Do you give me the wood? | Do not walk there at night. I did. | Then it stays a hole. A soft one.
> yes 0 | - | Sharp logs stand before the town wall. The sheep are looking for another way.
> no 0 | - | Two of your own bread carts fell into the hole. The enemy has not come yet.
@ wigbert | the hole before the wall | - | -
& dig | -
# special:country:war-help-smoulder | ask | b-10 | b-6
! I could cough at them. But I cannot cough when I am hungry. Do I get supper? | Then your men stand behind me. Not in front. | Then I stay in my cave, and listen.
> yes 0 | - | A dragon sleeps behind the town wall tonight. Nobody else does.
> no 0 | - | The dragon was hungry, so he ate at a farm. He has said sorry to the farmer.
@ regular smoulder | the war | - | -
& help smoulder | -
# special:country:war-help-bramble | ask | b-6 | w-3
! Sire! My horse and I have been ready for forty years! He needs oats! May we ride? | Sire! He is crying! It is the oats! | Sire! Then I salute from the window! Angrily!
> yes 0 | - | Colonel Bramble has polished his horse. It shines.
> no 0 | - | Colonel Bramble saluted from his window all day, until it broke.
@ regular bramble | the war | - | -
& help bramble | -
# special:country:war-help-button | ask | b-4 w-3 | b-5
! I need bread, and a box to stand on. The wall is too high for me. May I fight? | Let them come! One at a time, please! | Then I guard the pantry! Nobody gets past me! Only I!
> yes 0 | - | Sir Button stands on a box behind the wall. You can see his feather.
> no 0 | - | Sir Button guarded the pantry all night. There is less in it now.
@ regular button | the war | - | -
& help button | -
# special:country:war-help-hazel | ask | g-10 | w-6
! I can shoot for you. Somebody has to feed my squirrels while I am here. Do you pay for the nuts? | I stand on the left. Nobody else stands on the left. | Then I shoot at home, out of my window.
> yes 0 | - | Hazel sits on the town wall with her bow. The squirrels are watching.
> no 0 | - | Hazel stayed at home. Somebody from over there has cut down her best trees.
@ hazel | the war | - | -
& help hazel | -
# special:country:war-help-bruna | ask | g-12 | g-6 m-1
! I want to hit them with my hammer, until they buy better shields. You pay for a helmet. May I? | Ha! I use both hands this time! | Then I hit the anvil, and I think of them.
> yes 0 | - | Bruna stands at the town gate with her hammer. The gate looks small now.
> no 0 | - | Bruna was so angry that she hit the anvil all night. You pay for a new anvil.
@ bruna-the-blacksmith | the war | - | -
& help bruna | -
# special:country:war-help-mira | ask | b-6 | b-4
! Shall my sheep stand in front of your wall? They eat a lot when they are nervous. | The first one is Harold. He does not move for anybody. | Then we watch from the hill. They like to watch.
> yes 0 | - | A flock of sheep stands at the town wall. Harold looks at the road.
> no 0 | - | The sheep watched the road from the hill. They ate your barley while they waited.
@ mira | the war | - | -
& help mira | -
# special:country:war-battle | ask | - | m-3
! I have put everybody somewhere. You may move them, if you know better. Do you come up on the wall? | Keep your head down. It is the one with the crown. | Then I do it alone. Keep the door shut.
@ holt | the battle | - | - | I come / Do it alone
& fight | alone
# special:country:war-battle-again | ask | - | m-3
! We have as many arrows as we could find in the grass. Do you come up on the wall again? | The step on the left is still loose. | Then I do it alone again.
@ holt | the battle | - | - | I come / Do it alone
& fight | alone
`, `
# special:country:after-widow | ask | g-15 | p-2 m-3
! My husband did not finish the day. They say that I do not get his last pay. Do I get it? | He would buy a hat. I buy shoes for the boy. | Then I go home and tell the boy.
> yes 0 | - | Elin got the pay. She left one coin on the wall, third from the left.
> no 0 | - | Elin and the boy have left the town. Their lamp was the last one in the street.
@ elin | the battle | - | -
& - | morale -4
# special:country:after-boy | both | b-2 | p-1 m1
! I ran away, and everybody else stayed. The captain says that you decide. May I come back? | I will stand next to somebody big. | I know the way out, at least.
> yes 0 | - | Tim is back on the wall. Nobody talks to him. One of them gave him half a sandwich.
> no 0 | - | Tim walked out through the gate. He did not run this time.
@ tim | the battle | - | -
& morale -4 | morale 4
# special:country:after-prisoner | both | b-2 | b8 m-2
! Our prisoner is a baker. He looked at our bread, and he cried. Shall I send him home? | He gets a loaf for the road. Not one of ours. | Then he bakes. He has asked for butter already.
> yes 0 | - | The prisoner went home. His mother has written to you. It is a long letter.
> no 0 | - | The prisoner bakes for us now. The bread is much better. He still cries.
@ holt | the prisoner | enemy 9 | enemy -7 | Send him home / He stays
& - | -
# special:country:after-stone | ask | g-20 | p-1 m-4
! Do you pay for a stone with all the names on it? I can write small. | I begin with the baker. He was always the first. | Then I write them on the wall, with chalk.
> yes 0 | m2 | A stone stands at the gate now. People stop there. Then they walk on.
> no 0 | - | It rained on Tuesday. The names on the wall are gone. So is one of the mothers.
@ ulrika | the stone with the names | - | -
& morale 6 | morale -6
# special:country:after-boots | both | m-4 | b-3
! The boots are too big, so I put socks in them. Can I be a soldier now? | I am taller than you think! It is the socks! | Then I wait. I have more socks.
> yes 0 | - | The smallest soldier stands at the gate, in two big boots. Nobody laughs.
> no 0 | - | The captain gave the child supper and a wooden sword. The boots stand by the door.
@ boots | the battle | - | -
& morale 5 | -
# special:country:after-roof | ask | g-20 w-6 | p-4
! We have four walls and a lot of sky. Will you pay for a roof? | Then I can hang up the lamp again. | Then we look at the stars. The baby likes them.
> yes 0 | m2 | Janna's house has a roof again. She has put a mat before the door, for next time.
> no 0 | - | Janna's family has packed. It was one bag, and the door.
@ janna | the battle | - | -
& - | -
# special:country:after-vaunt | both | g-20 | b-3 m1
! I want a medal, and a little gold to go with it. Do I get it? | On the left side, please. The right side is full. | Then the people shall hear how you treat a hero!
> yes 0 | - | Sir Lorenz wears his medal. The soldiers look at it, and then they look at you.
> no 0 | - | Sir Lorenz told the tavern how he won. Then the soldiers put him in the horse trough.
@ vaunt | the battle | - | -
& morale -8 | morale 6
# special:country:after-fields | ask | w-8 | b-5
! I want to plough the new fields before the crows come. Do you give me wood for a plough? | I plough around the helmet. It belongs to somebody. | Then the crows get them. They were there first.
> yes 4 | b12 | Walt has planted potatoes on the new fields. In the middle there is a helmet, and poppies.
> no 0 | - | The crows live on the new fields now. They have eaten the seed, too.
@ walt | the new fields | - | -
& - | -
`, `
# special:country:army-spear | ask | g-15 w-5 | w-3
! The young men hold the spear by the wrong end. I can turn it around. Do you pay for spears and soup? | Left. Right. Turn the spear. Left. | Then they go home, and the spears go with them.
> yes 0 | - | Young men with spears march through the town. All the points are at the top now.
> no 0 | - | The young men went home. The beans grow up their spears.
@ holt | the recruits | - | -
& recruit spear | -
# special:country:army-spear-more | ask | g-15 w-5 | b-3
! Shall I take more young men? You pay for the spears and the soup. | Then I tell them the truth on Friday. | Good. Their mothers are behind them. They smile now.
> yes 0 | - | There is one more row of spears in the yard. The soup is thinner.
> no 0 | - | The mothers took their sons home, and bread for the way.
@ holt | the recruits | - | -
& recruit spear | -
# special:country:army-archer | ask | g-15 w-7 | g-8
! I can teach the boys, before they hit somebody. You pay for real bows. Yes? | First lesson: the sharp end goes away from you. | Then keep them away from my trees.
> yes 0 | - | There are archers in the yard. The straw man has moved to the other side of it.
> no 0 | - | The boys shot at the clock on the tower. It is ten past four now, all day.
@ hazel | the recruits | - | -
& recruit archer | -
# special:country:army-archer-more | ask | g-15 w-7 | b-4
! The archers hit the target now. And the barn. More of them want to come. Do you buy more bows? | I tell the barn. | Then they throw stones. They hit with those, too.
> yes 0 | - | More archers stand in the yard. The birds take the long way round.
> no 0 | - | The boys threw stones at the crows. They hit the milk.
@ hazel | the recruits | - | -
& recruit archer | -
# special:country:army-sword | ask | g-35 | b-4
! There are strong men in the tavern. They are bored, too. You pay for the swords. Shall I bring them together? | Ha! I have told the swords already! | Then I make spoons out of them. Big ones.
> yes 0 | - | There are men with swords in the yard. The straw man has lost for the first time.
> no 0 | - | Bruna made spoons out of the swords. People eat twice as much soup now.
@ bruna-the-blacksmith | the recruits | - | -
& recruit sword | -
# special:country:army-sword-more | ask | g-35 | w-5
! I could not sleep, so I made more swords. Do you buy them, and look for the men? | They are sharp. I tested them on my table. I need a table. | Then I hang them over my bed again.
> yes 0 | - | Bruna gave a sword to everybody who could lift one.
> no 0 | - | One of the swords over Bruna's bed fell down at night. She needs a new bed.
@ bruna-the-blacksmith | the recruits | - | -
& recruit sword | -
# special:country:army-rider | ask | g-25 b-8 | w-5
! Some farm boys can ride. They fall off, but they get on again. You pay for the saddles. May they ride for you? | I tell them to hold on. That is the first lesson. | Then I ride them all myself, one after the other.
> yes 0 | - | Riders gallop around the town. The hens have moved indoors.
> no 0 | - | The horses were so bored that they ate the fence of the stable.
@ calla | the recruits | - | -
& recruit rider | -
# special:country:army-rider-more | ask | g-25 b-8 | b-4
! Your riders want to bring their friends. You pay for the saddles. Is there room for them? | He nodded. The horse, I mean. | I tell them. I do it from far away.
> yes 0 | - | There are more riders now. They race to the well and back. The ducks have moved.
> no 0 | - | The friends rode home, straight through your barley.
@ calla | the recruits | - | -
& recruit rider | -
`, `
# special:country:army-soup | ask | g-6 b-6 | b-5
! The soldiers want more than one potato. Do I get some meat for the soup? | They will cry. They cry now, too, but this is better. | Then I tell them that it is tea.
> yes 0 | - | There was meat in the soup. One soldier wrote home about it.
> no 0 | - | The soldiers looked for meat in the soup. Then they looked in the henhouse.
@ holt | the soup | - | -
& morale 10 | morale -6
# special:country:army-shoes | ask | g-18 | g-8
! My shoes have so many holes that I feel the road. Do we get new ones? | I will miss the road a little. | It was mostly stones today, sire.
> yes 0 | - | The soldiers have new shoes. They walk through every puddle, to try them.
> no 0 | - | Half of the army is in bed with a cold. The doctor has sent you the bill.
@ tomas | the shoes | - | -
& morale 10 | morale -6
# special:country:army-dayoff | both | g-10 m1 | b-5 m-1
! There is a dance in my village, and a girl, and a cake. May we all go home for one day? | I bring you a piece! Of the cake! | Then somebody else dances with her. He is called Rudi.
> yes 0 | - | The soldiers danced all night. Nobody stood at the gate, and a silver plate is gone.
> no 0 | - | The soldiers stood on the wall and were sad. They ate all the cheese. Rudi danced.
@ tomas | the day off | - | - | One day / You stay
& morale 12 | morale -6
# special:country:army-drum | both | m-4 | g-6 m2
! The men march better with the drum. The town sleeps worse. May Tomas keep it? | I tell him. He will not hear it. | I take the sticks. He still has two spoons.
> yes 0 | - | The drum woke the whole town at five. The army marched past, all with the same foot.
> no 0 | - | The town slept until seven. The drummer plays on your pots now. Three have a hole.
@ holt | the drum | - | - | He keeps it / Take it away
& morale 8 | morale -4
# special:country:army-strawman | ask | g-6 | g-6
! The recruits want the straw man as their officer. He only needs a hat. May he have one? | Attention! ...He does it better than all of you! | Then he stays a soldier. He takes it like a man.
> yes 0 | - | The straw man has a hat now. Everybody salutes him. He never salutes back.
> no 0 | - | The recruits gave a party for the straw man, to cheer him up. You paid for the beer.
@ sir-cedric-clatterby | the straw man | - | -
& morale 8 | morale -2
# special:country:army-young | both | b2 m1 | b-4 m-3
! My boy is eleven. I know it, because I was there. Do you send him home? | He will be angry with me. He can be angry at the table. | Then cut his bread for him. He cannot do it.
> yes 0 | - | Mette's boy is at home. He guards the hens now, with a stick. None is missing.
> no 0 | - | The smallest soldier cut his own bread. It took all morning, and five loaves.
@ mette | her boy | - | - | Send him home / He stays
& morale -2 | morale 2
# special:country:army-letters | ask | g-12 | p-1 m-1
! The soldiers cannot pay for the post. My bag is full of their letters. You pay. Shall I carry them? | Most of them say: I am fine, send socks. | Then I put them under the gate. Somebody may find them.
> yes 0 | - | Calla has carried all the letters. Three days later a cart of socks came.
> no 0 | - | Somebody read the letters out in the tavern. One soldier has gone home to marry.
@ calla | the letters | - | -
& morale 10 | morale -6
# special:country:army-song | both | m1 | b5 m-3
! The new song has a verse about your nose, and one about your bed. Shall I forbid it? | Then they will hum it. I cannot forbid humming. | Good. The one about the bed is the best.
> yes 0 | - | The soldiers only hum now. Everybody knows the words, so it is worse.
> no 0 | - | The song has reached the market. The bakers wrote a verse, too, and sent you buns.
@ holt | the song | - | - | Forbid it / Let them sing
& morale -8 | morale 8
`];
COURT_TEXTS.push(...ARMY_TEXTS);

TALK_TEXTS.push(`
special:country:war-call > I am Captain Holt, sire. I have ten men, and one of them has a cough. | {Enemy} will be here in two days. They are more than ten.
special:country:war-call-again > They are coming back, sire. | I still have the list from the last time. Some of the names have a line through them.
special:country:war-dig > I dug a hole before the wall, sire. I fell in at once. | So it works.
special:country:war-help-smoulder > Little king, I smell a war. | I have thought about it all day. You are the only king I know.
special:country:war-help-bramble > (hop) Sire! War! At last! | I mean: how awful!
special:country:war-help-button > (hop) I hear that there are giants in their army! | I have fought giants! Some of them were geese!
special:country:war-help-hazel > I hit an apple from a hundred steps. | The man who held it was very calm. Before.
special:country:war-help-bruna > (cross) I looked at their shields through the fence. One was the door of a car. | Bad work.
special:country:war-help-mira > My sheep do not fight, sire. They stand. | Nobody gets past them. The post has tried it for years.
special:country:war-battle > They are here, sire. You can hear them from your bed.
special:country:war-battle-again > {Enemy} did not go home, sire. They only had supper.
special:country:after-widow > I am Elin. My husband stood on your wall, third from the left. | (shake) He did not come home.
special:country:after-boy > I am Tim. When it got loud, I ran. | I ran so far that I had to ask for the way back.
special:country:after-prisoner > We have caught one of them, sire. | He had his hands up before it began.
special:country:after-stone > I have a good stone, sire. And I have a list of names.
special:country:after-boots > These are the boots of my dad. | He does not need them now.
special:country:after-roof > They came through our kitchen, sire. | They did not even wipe their feet.
special:country:after-vaunt > (nod) You may thank me. I won your battle. | I was in the cellar, but I was very brave down there.
special:country:after-fields > We have new fields, sire. Last week they were theirs. | There is still a helmet in the middle.
special:country:army-spear > I am Captain Holt. I keep your gate, with ten men. | Some young men want to help. They have brought spears.
special:country:army-spear-more > There are more young men at the gate, sire. | They have seen the uniforms. They have not seen the soup.
special:country:army-archer > Some boys shoot at my squirrels, sire. They never hit one. | The squirrels bring the arrows back.
special:country:army-archer-more > Your archers are getting better, sire.
special:country:army-sword > I made swords all winter. They hang on my wall, and they are bored.
special:country:army-sword-more > (shake) I had a bad night, sire.
special:country:army-rider > The big horses in the stable have nothing to do, sire. | They have begun to bite.
special:country:army-rider-more > Your riders are happy, sire. They only fall off on Mondays.
special:country:army-soup > There is one potato in the soup, sire. | Everybody may look at it.
special:country:army-shoes > I am Tomas, sire. Second row, third from the right.
special:country:army-dayoff > It is Tomas again, sire. From the second row. | I have to ask you something, and I am red already.
special:country:army-drum > Somebody gave a drum to Tomas, sire. | He plays it at five in the morning. He plays it badly.
special:country:army-strawman > (shake) The straw man has won again, sire.
special:country:army-young > My boy hides in your barracks, sire. He told them that he is eighteen.
special:country:army-letters > Your soldiers write home, sire. All of them, every day. | My horse leans to one side now.
special:country:army-song > The soldiers have a new song, sire. It is about you.
`);
