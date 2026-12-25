// The first days: ten people, one king, and a cellar full of potatoes. Everything that the founders say and what comes of it stands
// here, one visit after the other. How a row is written stands at the top of founders.js.
foundersSay(`
// ================================================================ the first day
# special:founder:hello | gift | m2 | m1 g3
@ ottoline | first
" I am Ottoline. I sold the tickets for this castle. Then it all ended, on a Tuesday. | We were ten. Nine of us were hungry. And you had potatoes, sir.
! So now you are the king. Nobody voted. People ask, and you say yes or no. Can you do that? | Good. The crown is from the gift shop. Please leave the price on. | It is too late for that, sir. You are sitting in the chair.
> yes 0 | - | You are the king. The crown is a little too big, and it was half price.
> no 0 | - | You said no, and nobody listened. Somebody put a few coins on your chair, for luck.

# special:founder:soup-1 | both | b-5 m3 | m-2
@ rufus | day 1
" I am Rufus! I cook! | Yesterday we had potatoes! Today we have potatoes!
! They all want a second plate! It is your cellar! Do they get one? | EAT! SLOWLY! | NO SECOND PLATE! PUT THE SPOON DOWN!
> yes 0 | - | Everybody had a second plate. It was very quiet. Then somebody laughed.
> no 1 | b-6 | You gave nobody a second plate. At night somebody took one. It was everybody.

# special:founder:gate-1 | both | p2 b-4 | m-2
@ holt | day 1 | Let them in / Send them away
" Captain Holt, sire. Before, I looked after the car park. | Nobody ever stole the car park.
! A man and a woman stand at our gate. They have a saucepan, and they are hungry. Do I let them in? | In they come. I told them to wipe their feet. | I sent them away. They said thank you. That was the bad part.
> yes 0 | - | Two people came in and sat down at once. They have not let go of the saucepan.
> no 0 | - | The two with the saucepan sit outside the gate now. They look at our chimney.
& - | saucepan-out

# special:founder:light-1 | ask | w-4 | m-3
@ ines | day 1
" My name is Ines. My brother went to get petrol. | That was eight months ago.
! He does not know where we live now. Do you give me wood for a fire on the tower? | Thank you. He is good with lights. He will see it. | Then I stand up there without a fire. He knows my coat.
> yes 0 | - | A fire burns on the tower. Ines stood beside it all night. Nobody came.
> no 1 | w-3 | You gave Ines no wood for her fire. So she burned her chair on the tower, and then yours.
& lit | -

# special:founder:mo-1 | both | w-4 m2 | m-2
@ mo | day 1 | It is true / It is not true
" I am Mo. I am nine. I was born after it. | Old Humbert says that people could fly. In rows! And somebody gave them nuts!
! Is that true? | I KNEW it! I need two doors and a roof! | I knew it. The nuts were too much.
> yes 1 | - | You told Mo that people could fly. Mo jumped off the stable with two doors. The doors are broken.
> no 0 | b-3 | Humbert heard it. He has eaten his soup alone, and yours, too.
& mo-flew | mo-doubts

# special:founder:noise-1 | ask | w-4 | m-1
@ thimblewick | day 1
" Mrs. Thimblewick, dear. I cleaned here Before. I clean here now. | It is nothing, really.
! There is a small noise in the potato cellar. It has teeth. May I have wood for the door? | Thank you, dear. A small board. And nails. And a chair against it. | Of course, dear. Then I hum, so that I do not hear it.
> yes 0 | - | There is a board on the cellar door. Something on the other side is measuring it.
> no 1 | b-7 | Mrs. Thimblewick said that it was nothing. It ate potatoes all night.
& noise | noise

# special:founder:tree-1 | both | w12 m-3 | m1
@ hazel | day 1 | Cut it / Leave it
" Hazel. I cut trees. | There is one left by the gate. It is old and it is dry.
! It gives a lot of wood. But Mo's swing hangs on it. Do I cut it? | It falls to the left. Stand on the right. | Then it stays. The squirrels had already packed.
> yes 0 | - | The old tree is firewood now. Mo sat on the swing until the end, and also after it.
> no 1 | w-5 | You left the old tree, and there was no wood. We burned two stools and a door. The swing is full every day.
& tree-cut | tree-left

// ================================================================ the cellar: seeds, teeth, and a man who comes home
# special:founder:count-1 | both | b-9 | b2 m2
@ ottoline | day 2 | Plant them / Eat them
" I have counted the potatoes, sir. Then I have counted the mouths. | I did not like the second number.
! We can plant some of them now. Then the soup is thin for a week. Do we plant? | I give Holt the shovel. She looks strong from behind. | Then we eat well, sir. I count again soon. It will go faster.
> yes 5 | b26 m2 | You planted potatoes, and waited. Every one of them has become nine. Ottoline smiled. It was short.
> no 0 | - | We ate well. The sacks make a new noise now. It is the floor.
& planted | eaten

# special:founder:count-2 | ask | b-3 | b-5 m-2
@ ottoline | no count-1 3 | Plant the peels / That is silly
" I counted again, sir. It went faster this time. | There is one more way, and it does not look good.
! We plant the peels. Most of them will laugh at us. Shall we try? | I tell nobody, sir. We dig at night. | Then we hope, sir. I have written it down as food.
> yes 6 | b13 | You planted the peels. Nine of ten did nothing. The tenth thinks that it is a forest.
> no 0 | - | The soup is mostly hot today. Rufus calls it clear soup.
& planted | -

# special:founder:rats-cat | ask | b-3 | w-3
@ cat | after noise-1 2, unless rats-done | Give it your supper / Keep it
" (A grey cat sits down before you. It puts a fat mouse on your shoe.) | (It looks at the cellar door. Then it looks at your supper.)
! (It waits. It has done this before. Does it get your supper?) | (It eats slowly, and it looks at you the whole time.) | (It takes the mouse back.)
> yes 1 | b6 | The cat had your supper, and then it had the cellar. It is quiet down there now. The cat is round.
> no 0 | - | The cat has scratched your chair, from the top to the bottom. It took its time.
& rats-done | -

# special:founder:rats-marla | risk | g-20 | b-6
@ marla | after noise-1 3, unless rats-done
" My dearest customer! Marla. I sell things from Before! | I hear that you have teeth in the cellar.
! This is called a printer. It eats paper, and it screams. No rat will stay! Do you buy it? | A wonderful choice! It also blinks! Do not ask it why! | Then I give the rats a good price for it. Business is business!
> yes 1 | b5 | The printer screamed in the cellar all night. The rats have moved out. So has Holt.
> no 1 | - | You did not buy the printer. The rats have it now. They use it as a house.
& rats-done | -

# special:founder:rats-holt | trap | b-4 | m-1
@ holt | after noise-1 1, unless rats-done | Go down / Stay up here
" There are rats in the cellar, sire. I count their eyes and divide by two. | They keep blinking.
! I can sit down there all night. I only need my supper with me. Shall I? | Nobody gets past me, sire. I sit on the sack. | Then I stay up here, sire, and listen to them.
> yes 1 | b-6 | Holt sat with the potatoes all night. In the morning there were fewer of them, and Holt was round.
> no 1 | b-5 | Nobody sat in the cellar. The rats had guests.

# special:founder:rats-king | both | b-8 m-1 | b-4 m1
@ thimblewick | after noise-1 5, unless rats-done | They get half / They get nothing
" It is nothing, really, dear. | The rats have a king now. He has the most potatoes. That is how it works.
! He sends you a letter. He wants the left side of the cellar. Does he get it? | He has signed it, dear. It is a very clean foot. | I tell him, dear. I say it through the door.
> yes 3 | b9 | The king of the rats keeps his side very tidy. His people guard yours, too. Nothing is missing.
> no 2 | b-8 | You said no to the king of the rats. They ate the letter first. Then they ate the sack.
& rats-done | -

# special:founder:walt-1 | both | m-3 | m-2
@ walt | day 6 | I tell them / I do not
" I am Walt. I am sorry to disturb you. | I was away for a week, and the world ended. It was a long walk home.
! That is my cellar. Those were my potatoes. I do not want the crown. Do you tell the people? | Thank you. You do not have to say it loudly. | Oh. Then I must have the wrong castle. I am sorry.
> yes 0 | - | You told them whose potatoes they were. Nobody spoke. Then Rufus gave Walt a plate.
> yes 3 | b18 m4 | Walt has shown us how to plant potatoes. We had put them in upside down.
> no 0 | b-1 | Walt has gone. He took one potato with him. He asked first.
& walt-in | walt-out

# special:founder:walt-2 | ask | g-18 | m-3
@ walt | no walt-1 4
" It is me, Walt. I am sorry. I planted my one potato on the hill. | I have a lot of them now. It went rather well.
! I can sell you some. I am sorry about the price. Do you buy? | Thank you. I carry them down. They know the way. | I understand. I put a few at the gate. People forget to eat.
> yes 0 | b20 | You have bought potatoes from Walt. They still have your cellar's dust on them.
> no 1 | p-2 | You bought nothing from Walt. Two of ours have moved to his hill. He was sorry about it.

// ================================================================ the gate
# special:founder:gate-back | both | p2 w5 b-3 | p-1 m-2
@ holt | no gate-1 3 | Let them in / Never
" The two with the saucepan are still there, sire. | They have built a house. It is all road signs. It says: no parking.
! They ask again. They would bring the house with them. Do I let them in? | I open the gate, sire. Both halves. | Then I tell them. I have learned to say it from far away.
> yes 0 | - | The two with the saucepan live here now. Their house is the first one that says STOP.
> no 0 | - | One of our guards has moved into the house of road signs. He says that the soup is better.

# special:founder:gate-2 | both | p4 b-8 | m-4
@ holt | day 3 | Let them in / Send them away
" A whole family at the gate, sire. They have a grandmother in a wheelbarrow. | She says that she is driving.
! They eat a lot, but the grandmother can mend shoes. Do I let them in? | They are in, sire. She has parked in my spot. | I closed the gate, sire. She has honked at me.
> yes 4 | g14 | The grandmother mends shoes at the gate. People come from the other side of the hill for it.
> no 0 | b-3 | The family went on. Rufus ran after them with a pot. He came back without it.

# special:founder:gate-sign | both | p1 m-2 | b-3 m1
@ holt | day 4 | Let him in / Send him away
" There is a man with a sign at the gate, sire. It says: THE END IS NEAR. | I told him that he is late.
! He wants to live here, and he keeps the sign. Do I let him in? | He holds it over the soup now, sire. | He said that he knew it.
> yes 3 | m4 | The man with the sign has turned it round. Now it says: SOUP AT SIX. Everybody likes him.
> no 2 | p-1 | The man stands on the road with his sign. People read it, and then they turn round.

# special:founder:gate-watches | tempt | p1 | g8
@ holt | day 5 | Let him in / Send him away
" A very friendly man, sire. He has nine watches on one arm. | They all tell another time.
! He wants a bed for one night, and he asked where we keep our gold. Do I let him in? | He has shaken my hand, sire. Now I have no ring. | He ran, sire. He has lost something on the way.
> yes 1 | g-30 p-1 | The friendly man has left before breakfast. So has your gold. He left you a watch.
> no 0 | - | The friendly man ran down the hill. Coins fell out of him all the way.
`, `
// ================================================================ the light on the tower
# special:founder:light-2 | ask | w-5 | m-3
@ ines | yes light-1 2
" It is Ines. I know that you need the wood. | He used to say: leave a light on, I am only gone for a minute.
! May I light the fire again? | I have a new coat. I hope that he still knows me. | I understand. I go up anyway. It is only cold in the feet.
> yes 1 | p3 | You let Ines light her fire again. Three strangers saw it from the hills. None of them was her brother.
> no 1 | m-1 p-1 | There was no fire. In the morning somebody found tracks at the gate. They went on.
& lit-twice | -

# special:founder:light-again | ask | w-5 | m-4
@ ines | no light-1 4
" It is Ines. I have stood up there without a light. | Last night somebody shouted, far away. I shouted back. Then it was quiet.
! May I have wood for one real fire? | Then I shout and shine. | You are the king. You know what we need.
> yes 1 | p3 | You gave Ines her fire. Three people had been lost in the hills for a week. They had been shouting.
> no 0 | w-4 | Ines has taken the steps of the tower for her fire. Now nobody can go up. She is still there.
& lit-twice | -

# special:founder:light-loft | tempt | g25 | m1
@ loft | has lit-twice, unless loft-out | Sell the light / It is not for sale
" Loft and Sons. The sons have left. | I saw your fire from the road, sire. What a view! What an offer!
! I buy the fire. Then it says LOFT in big burning letters. Do you sell it? | You will not regret it. People never do, on the first day. | What a pity. I had the letters ready.
> yes 2 | p-2 m-3 | The fire on the tower says LOFT now. Two families saw it, and walked the other way.
> no 0 | w-3 | Mr. Loft has lit his letters on our gate. The gate is a little shorter now.

# special:founder:light-3 | ask | w-6 | m-4
@ ines | has lit-twice, after light-2 3
" It is the last time that I ask. | Holt says that eight months is a long time for petrol. She said it very nicely.
! One more night with a fire. Then I stop. May I? | One more night. I bring him a blanket. | Then it is over. Thank you for the wood that I had.
> yes 1 | p1 m8 g10 | Ines lit her last fire. At four in the morning a man came with a full can. He said: there was a queue.
> no 2 | p-1 | Ines has gone down the road, to look for him. She left the blanket. It is folded.
& brother-home | ines-gone

# special:founder:light-late | ask | w-6 | m-4
@ ines | has lit-twice, after light-again 3
" It is the last time that I ask. | The three from the hills say that they saw a man. He carried a can, and he sang.
! One more night with a fire. Then I stop. May I? | He only knows one song. I will hear it. | Then it is over. Thank you for the wood that I had.
> yes 1 | p1 m8 g10 | Ines lit her last fire. At four in the morning a man came with a full can. He said: there was a queue.
> no 2 | p-1 | Ines has gone down the road, to look for him. She left the blanket. It is folded.
& brother-home | ines-gone

# special:founder:brother | both | g25 m-2 | w8
@ ines | has brother-home, after light-3 2 | Sell it / Burn it
" This is him. He is thinner. He asks where everybody has parked. | I have not told him everything yet.
! We have the petrol. Nobody has a car that works. Do we sell it to the Hills? | He carries it over. I told him to come straight back. | Good. Then it is warm for once. He says that it smells like holidays.
> yes 0 | - | The petrol went to the Hills. King Duncan has poured it into a vase. He likes the colour.
> no 0 | - | One can of petrol burned in the stove. The whole castle sat around it and told lies.

// ================================================================ the cold
# special:founder:stove | ask | w-6 | w-4 m-1
@ bruna | day 2
" HA! I am Bruna! I hit metal! | There are nine cars in the car park! Nobody comes back for them!
! I make a stove out of one! It has warm seats already! Do you give me wood for my fire? | HA! I begin with the red one! It is the fastest! | Then I hit it for fun!
> yes 0 | - | There is a stove in the hall. It has a number plate. When it is hot, it honks.
> yes 4 | w6 | The stove of Bruna eats less wood than the old fire. It eats it faster, too. It has five gears.
> no 0 | - | It was a cold night, and we burned a bench. Bruna hit the car all the same. It still has an alarm.
& stove | -

# special:founder:books | both | w9 m-3 | w-4 m2
@ hazel | day 3 | Burn them / Keep them
" There is a room upstairs. It is full of books. | Paper is wood. It has only given up.
! The nights are cold. Do I put the books into the fire? | They burn well. Some of them slowly. The long ones. | Then somebody has to read them. Otherwise it is a waste of trees.
> yes 0 | - | It was warm tonight. Ottoline sat in the next room. She did not come to the fire.
> no 0 | - | It was cold, so Mo read to us from a book. It was called Your New Dishwasher. We all cried at the end.
& books-gone | books-kept

# special:founder:books-mo | both | w-3 m2 | m-2
@ mo | yes books 1 | You may keep it / Into the fire
" I took one out of the fire. My sleeve is a bit black. | It is about somebody who goes away and comes back. I do not know who. The end is burned.
! Hazel says that wood is wood. May I keep it? | I write a new end! There are more dragons in it! | All right. I know it already. Most of it.
> yes 1 | m2 | Mo has written the end of the burned book. Everybody comes back in it. Even the ones who cannot.
> no 0 | w1 | The last book burned for eleven minutes. Mo counted them.

# special:founder:school | ask | b-3 w-3 | m-3 g-6
@ mo | no books 3
" We read a book every night now. Humbert does the voices. | But he cannot see the small letters, so he makes them up.
! Ottoline says that she can teach us the real ones. We need a table and a snack. May we? | I am going to read ALL the signs! | Then I ask Humbert. He says that this one is a B. Or a house.
> yes 3 | m3 g8 | The children can read. They have read all the old signs in the castle. One of them said: CASH DESK.
> no 0 | - | Mo has read a sign alone. It said: DO NOT PRESS. You paid for the glass.

# special:founder:smoulder-1 | ask | b-7 | w-5
@ smoulder | day 2 | Give him some / Keep them
" Please do not run. I am Smoulder, the dragon. This is only my head. | I was always here, little king. Nobody looked up. They all looked into their hands.
! It has become so quiet. I am hungry, and a little lonely. May I have some potatoes? | I bake them myself. Stand back, please. | Oh. Then I only smell them. That is free, I think.
> yes 1 | w5 | You gave the dragon potatoes. He slept against the wall, and the hall was warm. We needed no wood.
> no 1 | - | You gave the dragon nothing. He sighed. It was not a big sigh. The fence is gone.
& smoulder-fed | -

# special:founder:smoulder-2 | both | w8 m-2 | w-4
@ smoulder | yes smoulder-1 3 | Sleep here / Not here
" You gave me potatoes, little king. I ate them with the skin. | I have not had a neighbour since the noise stopped.
! May I sleep at your castle every night? I am warm. I also talk in my sleep. | I lie down very slowly. Please count your sheep before. | Then I lie on the car park. I like the white lines.
> yes 0 | - | A dragon sleeps around the castle. It is warm, and nobody has slept. He told us about his mother.
> no 0 | - | The dragon slept on the car park. In the morning there was no car park.
& smoulder-home | -

# special:founder:smoulder-hungry | ask | b-8 | b-9 m-2
@ smoulder | no smoulder-1 4 | Give him some / No
" It is Smoulder, little king. You gave me nothing. I have thought about it. | I ate a tent. There was nobody in it. I asked first.
! I would like to ask you once more. May I have some potatoes? | You are kind. It only took you two times. | Two times no. I think I know this from my family.
> yes 1 | w6 | You gave the dragon potatoes after all. He has dried all our wet wood with one breath.
> no 1 | - | The dragon found the field with the potatoes. They were still in the ground. Now they are done.
& smoulder-fed | -

# special:founder:smoulder-ticket | both | b4 m-3 | b-6 w6
@ holt | has smoulder-home, after smoulder-2 2 | He goes / He stays
" There is a dragon on my car park, sire. | I gave him a parking ticket. He ate it. He said that it needed salt.
! He is warm, but he eats like thirty of us. Do I tell him to go? | I tell him from behind the door, sire. | Then I need a bigger ticket.
> yes 3 | w-6 | The dragon has gone to the cold hill. At night we see one small light up there.
> no 0 | - | The dragon stays. The children slide down his neck. He pretends that he does not notice.
& smoulder-sent | smoulder-stays
`, `
// ================================================================ a cough
# special:founder:cough-1 | ask | g-12 | m-3
@ doctor | day 3
" Good morning. I am Doctor Pull. Before, I was a dentist. | Now I am everything. Say aah, please.
! Old Humbert coughs. It is in his chest, but I begin with his teeth. Do you pay for my pliers? | Splendid. Hold his feet, somebody. | Then I only look at him. It is free, and it helps nobody.
> yes 0 | - | Doctor Pull has pulled a tooth. Humbert still coughs, but now he whistles, too.
> no 0 | w-3 | Humbert coughed all night. We kept the fire on for him, and took your chair for it.
& cough | cough

# special:founder:cough-grizel | ask | w-5 | b-4
@ grizel | has cough 1, unless humbert-well
" And now the weather. I did it on television! Then there was no television. The weather went on! | There is a deep low, over an old man on the second floor.
! It wants out! I need a hot room, with a lot of steam. Do you give me the wood? Back to you! | We expect fog in the bathroom! Back to you! | Then it stays where it is. Back to you!
> yes 1 | m4 | Grizel made fog for Humbert all night. In the morning he sang. It was awful, and we all came to listen.
> no 0 | - | Grizel cooked onions for Humbert instead. All of them. We can smell it on Tuesday.
& humbert-well | -

# special:founder:cough-marla | risk | g-22 | m-1 g-5
@ marla | has cough 2, unless humbert-well
" My dearest customer! I hear that somebody coughs! How sad! How lucky! | I have one little box of medicine left, from Before!
! It says: best before a Tuesday. But who counts the Tuesdays? Do you buy it? | He takes one when it is light, and one when it is dark! | Then the box stays with me. I cough sometimes, too.
> yes 1 | m4 | Humbert has taken the medicine of Marla. He is well. He is also awake, since Wednesday.
> no 0 | - | You bought no medicine. Holt collected coins for Humbert, and stood before you for a long time.
& humbert-well | -

# special:founder:cough-end | both | b-6 w-4 | m-5
@ doctor | has cough 6, unless humbert-well | We carry him down / Let him sleep
" It is Humbert. I have looked at everything now. The teeth are fine. | He asks for a window, and for the people.
! We can carry his bed down into the hall, to the fire. He wants soup, too. Shall we? | Then I hold his hand. I am a dentist. It is what I am best at. | Then I sit with him. He is telling me about a train.
> yes 2 | p-1 m3 | Humbert talked all night by the fire. In the morning he stopped. Ottoline has crossed out one name, very slowly.
> no 1 | p-1 m-3 | Humbert did not wake up. The last thing that he told was about a train. It was on time.
& humbert-gone | humbert-gone

# special:founder:mo-humbert | both | m2 b-2 | m-3
@ mo | has humbert-gone 2 | Yes / I do not know
" Humbert's chair is empty. Nobody sits on it, but everybody walks around it. | He said that trains came back. Every day, on the same road.
! Is he on one? | Then he has a seat at the window. He always wanted that. | You could have said yes. But I like it that you did not.
> yes 0 | - | Mo put a plate at the window for Humbert. The grey cat has eaten it. Nobody said anything.
> no 0 | b-2 | Mo sits on Humbert's chair now, and tells the small ones about the nuts.

// ================================================================ what was true
# special:founder:mo-2 | both | w-3 m2 | b-3 m-3
@ mo | after mo-1 2, unless humbert-gone | It is true / It is not true
" Humbert says that there were doors that opened when you came. | You did not touch them. They saw you, and they were happy.
! Is that true? | I go and be nice to the castle door! | He will be sad. I tell him slowly.
> yes 0 | - | Mo has walked into the castle door eleven times. It opened at last. Holt was behind it.
> no 0 | - | Humbert sat before the castle door all day, and waited for it. Rufus brought him two suppers.

# special:founder:mo-3 | both | m-2 g-6 | w4
@ mo | after mo-2 2 | It was good / It was not
" I found a small black window in the car park. It fits into a hand. | Humbert says that everybody was in it. All the people. All day.
! Was that good? | Then I look into it until they come back. | That is what he said, too. He put it down very carefully.
> yes 2 | m-1 b-3 | Mo looks into the small black window every evening. The other children have made some out of wood, and look, too.
> no 0 | - | Mo and Bruna have made something out of the black window. It is a very small table.

# special:founder:mo-4 | both | m3 b-2 | m2 g-4
@ mo | after mo-3 3 | I know it / Nobody knows it
" How did it end? I have asked everybody. | Ottoline says: on a Tuesday. Rufus says: LOUDLY. Holt says that she was parking somebody.
! Do you know it? | Then tell me when I am ten. I want to have something to look forward to. | Good. Then nobody has lied to me.
> yes 0 | - | Mo has told everybody that the king knows it. Now they all look at you a little longer.
> no 0 | - | Mo has written on the wall: NOBODY KNOWS IT. Under it somebody wrote: BUT THERE IS SOUP.

# special:founder:humbert-1 | ask | b-3 | m-3
@ humbert | after mo-1 1, unless humbert-gone
" Humbert, if you remember. I remember everything. | Before, we had a white box in the kitchen. It was cold inside. We kept the cold in it.
! I want to build one, against the smell of the fish. I need something to put in it. May I? | It hummed, too. I will do that myself. | Then the fish stays as it is. It is not a good fish.
> yes 2 | b7 | Humbert has put a box into the cold stream. He sits beside it and hums. The food in it keeps for a week.
> no 1 | b-4 | There was no cold box. The fish has gone bad. It went into the soup, and then it came out again.
& cold-box | -

# special:founder:humbert-2 | both | m3 b-4 | w-2 m-1
@ humbert | after humbert-1 3, unless humbert-gone
" Humbert. It is the day when we gave each other things in paper. | I have counted. It is that day, or it is Thursday.
! We could each give something away, and eat a lot. Then we argue. That is how it was. Shall we? | I put on the red hat. Somebody always had to. | Then it is Thursday. I have always liked Thursday.
> yes 0 | - | Everybody gave something away. Holt got a spoon, and it was her own. We argued until midnight. It was beautiful.
> no 0 | - | Humbert put a small tree into his room, all the same. He took the shelf for it.

// ================================================================ Mr. Loft, who buys things
# special:founder:loft-1 | tempt | g40 | g-5 m1
@ loft | day 3 | Sell it / It stays mine
" Loft. Loft and Sons. The sons have left. | What a castle! So open! One can see the sky from every room!
! The north tower is a dream. It moves a little. I buy it, for real gold. Do you sell? | You have done well, sire. I say that to everybody. | A pity! It would have looked lovely with a door that locks.
> yes 0 | - | The north tower belongs to Mr. Loft now. He has put a rope across the stairs.
> no 0 | - | Mr. Loft has sold the tower all the same, to a man from the Marsh. You paid the man back.
& loft-tower | -

# special:founder:loft-2 | tempt | g50 m-1 | w-4
@ loft | yes loft-1 3, unless loft-out | Sell it / No
" The tower pays well, sire. They go up for nothing. They pay to come down. | I am looking for something deeper now.
! Your well! So cool! So quiet! It has water in it! I buy it. Do you sell? | I put a small gate on it. For safety. | Then I must dig one beside it. Do not mind the noise.
> yes 2 | m-5 b-5 | Water costs a coin now. People drink soup instead. Rufus has noticed it.
> no 1 | - | Mr. Loft dug a hole beside your well. He found our drain. We needed wood to close it.
& loft-well | -

# special:founder:loft-paper | both | g-8 m4 | g14 m-5
@ ottoline | yes loft-2 3, unless loft-out | Out with him / It is a deal
" I have read the paper of Mr. Loft, sir. It is written on a menu. | You have sold him the well, and also the soup of the day.
! It is worth nothing. But he will shout. Shall Holt put him outside the gate? | She has her good gloves on already, sir. | Then we pay for water, sir. He sends us a share. It has his face on it.
> yes 0 | - | Holt carried Mr. Loft out. He called it a change of scene. The well and the tower are ours again.
> no 3 | p-2 | Two families have left, because the water costs a coin. They found a river. It is free.
& loft-out | -

# special:founder:loft-hero | trap | g-15 m1 | m-2 g4
@ loft | no loft-1 4, unless loft-out | Buy it / No, thank you
" Loft and Sons! One of the sons has written to me. He wants money. | I sell you something for a change, sire. It is a bridge.
! It is old, it is stone, and people love it. It stands a bit further down. Do you buy it? | It is all yours! Except for the river! | You drive a hard bargain, sire. By saying no all the time.
> yes 1 | m-2 | You have bought a bridge from Mr. Loft. It is the one that you have already.
> no 0 | - | Mr. Loft sold the bridge to King Duncan. King Duncan has come to look at it. He stayed for lunch.
`, `
// ================================================================ supper, weather, and other small things. Some of them come again
# special:founder:soup-2 | both | b-2 m2 | b1 m-2
@ rufus | after soup-1 3
" TODAY WE HAVE POTATOES! I have looked for other words. | Yesterday I called it stew. They KNEW.
! There is a tin with no label! I heard it Before! It could be peaches! Do I open it? | EVERYBODY SITS DOWN! NOBODY BREATHES! | Good! Then we still have something to live for!
> yes 0 | - | Rufus opened the tin. It was dog food. Nobody said so. Everybody had a second spoon.
> no 0 | - | The tin stands on a shelf, with a candle. People bring it flowers.

# special:founder:soup-3 | ask | g-14 | b-5
@ rufus | after soup-2 3
" THE POT HAS A HOLE! For two days I have cooked for one more than we are! | IT WAS THE FLOOR!
! Bruna can make a new one, out of a car! It costs something! Do you pay? | A POT WITH A HANDBRAKE! AT LAST! | THEN I HOLD MY FINGER ON THE HOLE!
> yes 3 | b6 | Rufus has a new pot. It holds twice as much. It also has a horn, and that means supper.
> no 0 | - | The floor had soup again. The rats have written a thank-you letter.

# special:founder:storm | ask | w-5 | b-6 w-3
@ grizel | day 4
" Good evening, and welcome to the weather! I am Grizel! | There is wind on the way! From the left, from the right, and also from below!
! Nail down the henhouse! I need boards for it, today! Do I get them? Back to you! | The hens thank you! They are sitting on the forecast! Back to you! | Then we expect hens, in the whole area! Back to you!
> yes 1 | b5 | The storm came, and the henhouse stood. It is the only thing that did. The hens have laid eggs, out of fear.
> no 1 | - | The storm took the henhouse. Two hens came down again. They do not talk about it.

# special:founder:sun | trap | b-6 w-2 | m-1 b2
@ grizel | after storm 4
" And now to the good news! Sun! All week! I feel it in my hat! | I have been wrong about the sun before. Every time!
! We could take the roof off the kitchen, and plant beans on the stove. Shall we? Back to you! | Bring a hat! Back to you! | Then it rains, and you were right! How boring! Back to you!
> yes 1 | b-3 | Grizel had promised sun. It snowed into the kitchen. The beans have written a complaint.
> no 0 | - | It snowed. Grizel looked at the roof of the kitchen for a long time. Then she ate a bean.

# special:founder:dust | ask | w-3 | g-8
@ thimblewick | after noise-1 3
" It is nothing, really, dear. | I was dusting the ceiling, and now I can dust the sky.
! There is a small hole in the roof, over the gold. May I have wood for it? | You are too good, dear. It is hardly bigger than a cow. | Of course, dear. I put a bucket under it. It is a small bucket.
> yes 0 | - | The hole in the roof is closed. Mrs. Thimblewick found a cow in the attic. She says that it is nothing.
> no 1 | - | It rained into the gold. Somebody had to dry it, coin by coin. A few of them have not come back.

# special:founder:cat-1 | ask | b-2 | m-2 b-1
@ cat | day 2 | Stroke it / Leave it alone
" (There is a grey cat on your chair. It was there before you.)
! (It has turned on its back. It wants something. Do you stroke it?) | (It bites you, but softly. That is a yes.) | (It looks at you. It has written that down.)
> yes 0 | m2 | The cat slept on your knees through the whole evening. Everybody spoke quietly. It has eaten your bread.
> no 0 | - | The cat slept in the soup pot. It is fine. The soup is not.

# special:founder:cat-2 | both | b4 m-2 | m2 w-2
@ cat | after cat-1 4, unless rats-done | Take it / Leave it there
" (The cat comes in backwards. It is pulling something.) | (It is a potato. It is bigger than the cat.)
! (It lets go of it, and looks proud. It is one of yours. Do you take it?) | (The cat looks at its empty mouth.) | (The cat pulls it out again. This takes an hour.)
> yes 0 | - | You took the potato away from the cat. Tonight it sang under your window, with friends.
> no 0 | - | The cat has a potato now. It sleeps on it. It is the richest cat in the country.

# special:founder:money | gift | g20 m-1 | m2
@ ottoline | day 3 | Open it / Leave it closed
" We pay with the coins from the glass case, sir. Nobody knows why that works. It works. | The chocolate ones from the gift shop were the first to go.
! There is one more glass case. The sign says: DO NOT TOUCH. I wrote it. Shall I open it? | I have waited thirty years to break that glass, sir. | Then it stays closed, sir. I sleep better when a rule is left.
> yes 0 | - | Ottoline broke the glass with her shoe. She did it twice. The second time was not necessary.
> no 0 | b1 | The glass case stays closed. People come to look at it. One of them has paid for a ticket, with a carrot.

# special:founder:chairs | gift | m1 g-4 | m-1 g6
@ ottoline | day 4 | I want it / I have a chair
" I have written to the others, sir. There are six of them. They had blankets, or horses, or a ship. We had potatoes. | They meet at a round table. It is from a garden centre.
! There are seven chairs, and one is empty. They only give it to a real capital. Do you want it? | Then we begin, sir. We have a gate, a pot, and a cow. | I write down: he wants it, but his feet are up.
> yes 0 | - | Ottoline has sent the letter. She paid the postman with real gold, so that they believe it.
> no 0 | - | Ottoline has sent the letter all the same. She has signed it with your name. It looks better than yours.
& chair | chair

# special:founder:hazel-squirrels | ask | g-9 | b-4
@ hazel | after tree-1 3
" Hazel. The squirrels are back. They have seen the empty houses in the town. | They have taken the good ones.
! I can move them out, one by one. They want nuts for it. Do you pay for the nuts? | They want it in writing. | Then you have new neighbours. They are up early.
> yes 3 | p2 | The squirrels have moved out. Two of ours have moved in. They found nuts behind every wall.
> no 0 | - | The squirrels have found the potatoes. They hid them. They do not know where.

# special:founder:bruna-alarm | both | m-3 g12 | m1 w-3
@ bruna | after stove 3 | Do it / Please do not
" HA! I found out how the cars scream! You pull ONE wire! | The one from the Hills has cried! And he is as big as a door!
! I put one on every corner of the wall! No thief comes near us! Shall I? | HA! You will hear it when it works! | Then I keep one for my birthday!
> yes 2 | m-2 | Four cars screamed all night. It was the cat. A man from the Hills paid us to stop it.
> no 0 | - | Bruna pulled the wire all the same, just once. The bench by the stove fell over, and broke.

# special:founder:holt-lines | ask | w-4 | m-1 b-3
@ holt | after gate-2 3
" A question of order, sire. The people stand anywhere. They sit anywhere. | On my car park everybody had a number.
! I want to paint white lines through the town. Then everybody knows where he belongs. May I? | I begin with you, sire. You are number four. | Then it goes on like this, sire. Like in a wood.
> yes 2 | g9 | There are white lines everywhere. People stay between them, and nobody knows why. Holt gives tickets.
> no 0 | - | Two carts met at the gate, and both were right. We ate what fell down.
`, `
// ================================================================ things from Before, a bear, a flag, and who guards the gate
# special:founder:marla-1 | risk | b-8 | b-4
@ marla | day 2 | I take the box / Keep it
" My dearest customer! I am Marla! I sell things from Before! | This is a box! It was closed when I found it, and it is still closed!
! You give me a sack of potatoes, and I give you the box. I do not know what is in it! Do we swap? | Do not shake it! Or shake it! I do not know! | You will think of this box at night! Everybody does!
> yes 1 50% | g35 | The box was full of spoons. Everybody has two now. King Duncan has bought the rest.
> yes 1 50% | m-2 | In the box there was a smaller box. In that one there was a note. It says: thank you.
> no 1 | - | Rufus took the box instead. It was full of small paper umbrellas. Now every potato has one.

# special:founder:marla-2 | tempt | g-15 m2 | g-6
@ marla | after marla-1 4 | I buy it / No
" Look at this wonder! It is a telephone! It has a wire! | At the end of the wire there was always somebody!
! You hold it to your ear, and you say hello! Do you buy it? | Say hello from me! | Then I let the people say hello to it! For a coin!
> yes 2 | m2 | Humbert talks to the telephone every evening. He says that everybody is well.
> no 0 | - | Marla has put the telephone at the gate. Our people stand in a line to say hello.

# special:founder:spoon | both | m-3 | m-1
@ holt | day 3 | Search them / Let it be
" Somebody has stolen a spoon, sire. | We have nine spoons, so I noticed it at once.
! Everybody was at the table. I want to look into all their pockets. May I? | Arms up, everybody. You too, sire. | Then I eat with a fork, sire. I look at everybody while I do it.
> yes 1 | b3 | Holt has looked into every pocket. She found old bread, two secrets, and no spoon. The cat sleeps on it.
> no 2 | b-3 | A second spoon is gone, and a third one. The cat has a very fine bed now.

# special:founder:birthday | ask | b-6 m4 | m-3
@ rufus | day 4
" PSST! Ottoline has a BIRTHDAY! She has told nobody! It is in her book! | Behind the number of potatoes!
! I can make a cake! Out of potatoes! It takes all the sugar that we have! May I? | IT HAS A CANDLE! IT IS A CARROT! | Then I shake her hand! I do it like by accident!
> yes 0 | - | Ottoline said that the cake was a waste. She has kept the carrot.
> no 0 | g-5 | Ottoline has written into her book: nobody noticed. Then she looked for a coin that was not missing.

# special:founder:gate-doors | ask | g-14 w-3 | b-5
@ bruna | after stove 2
" HA! I have seen your gate! It is a curtain! With FLOWERS on it! | I blew, and I was inside!
! I make you a real one, out of car doors! Do you pay for the bolts? | HA! It has windows! You can wind them down! | Then I sew a second flower on it!
> yes 2 | g9 | Our gate has four windows now. Holt winds one down, takes a coin, and winds it up again.
> no 1 | - | A fox came through the curtain, and took the supper. He closed the curtain behind him.

# special:founder:bear | ask | b-5 | m-1
@ hazel | day 4 | Give him a fish / Chase him away
" Hazel. A bear walks around our wall. | He is from the zoo. He sits down at four, because at four somebody brought him a fish. Before.
! It is almost four. Do I take our fish out to him? | I put it down and walk backwards. He nods. | I shout at him. He will not know what he did.
> yes 3 | g14 | The bear gets his fish at four. From five on he guards our road. Two thieves gave us their sack, and ran.
> no 1 | b-9 | The bear found the kitchen on his own. He sat down before it and waited. It was four.

# special:founder:frogs | trap | w-4 m-1 | m1
@ grizel | day 3 | Tell everybody / Tell nobody
" This is the weather, with me, Grizel! Tonight there is a small chance of FROGS! | It is the wind! It takes them from the pond!
! Everybody should sleep under a table! We must build more tables! Do you tell them? Back to you! | Tables up! Heads down! Back to you! | A brave decision! And a wet one! Back to you!
> yes 1 | - | Everybody slept under a table. In the night one frog fell from the sky. Grizel says that it counts.
> no 1 | b2 | In the night one frog fell from the sky. It fell into the soup. Rufus says that it was always in there.

# special:founder:teeth | trap | m-2 | m1
@ doctor | after cough-1 3 | Me first / Another time
" I have looked into every mouth here. We have two hundred and fourteen teeth. | It was one more this morning.
! From now on everybody brushes them. I have one brush, from Before. Do you want to go first? | Splendid. Pass it on when you are done. | As you wish. The brush will wait. It has nobody else.
> yes 1 | g-10 | Everybody has used the one brush. Now everybody has the one cold. Doctor Pull has bought us onions.
> no 2 | g-7 | You have a toothache. Doctor Pull was very happy to see you. He asks for a coin a tooth.

# special:founder:wax | both | w9 m-1 | m-1
@ thimblewick | day 4 | Melt them / Leave them
" It is nothing, really, dear. Behind the red door in the cellar there are people. | They are very quiet, and they are all kings.
! They are made of wax, from the museum. They look at me while I sweep. Shall I melt them into candles? | We begin with the one who points, dear. | Of course, dear. I turn them to the wall. They turn back.
> yes 0 | - | We have candles, and we save a lot of wood. One of the candles still has a moustache.
> no 2 | b8 | Mrs. Thimblewick aired the wax kings on the wall. Some thieves saw twelve kings, and dropped their sack.

# special:founder:flag | gift | m3 w-2 | m-2
@ mo | day 4 | Up with it / Take it down
" Every country has a flag! Ours had none, so I made one. | It is a potato. It is also your bed sheet.
! Holt says that I must ask before I put it on the tower. May I? | It will be HUGE! | Then it goes back on your bed. There is paint on it, but you do not see it at night.
> yes 3 | p2 | Two people came because of the flag. They thought that it was a very large egg, and they were hungry.
> no 0 | w-1 | Mo has hung the flag on a pole beside your window. It is the first thing that you see now.

# special:founder:entry | tempt | g24 m-4 | m2
@ ottoline | people 20 | Ask them for it / They come for free
" I cannot remember all the names any more, sir. I have begun to use numbers. | You are number one.
! Whoever moves in could put something into the chest. A coin, or a ring. Shall I ask for it? | I say it like I did at the ticket desk, sir. Next, please. | As you like, sir. It was a nice desk, though.
> yes 2 | p-2 | Two people stood at the gate, and had nothing for the chest. They have gone to King Duncan.
> no 1 | g9 | People have put things into the chest on their own. It was coins, mostly, and eleven buttons.

# special:founder:night-guard | ask | g-14 | w-5
@ holt | people 18 | Pay for one / You can do it
" I am at the gate day and night, sire. I have not slept since Thursday. | I have just said good evening to the wheelbarrow.
! I need somebody for the nights. Do you pay for a second guard? | I show him where to stand, sire. Then I fall over. | Then I hold my eyes open, sire. With my hands.
> yes 2 | g12 | The new guard has caught a thief in his first night. The thief had fallen asleep, too.
> no 0 | - | Holt fell asleep at the gate, standing up. In the morning she was still there. The gate was not.

# special:founder:well | ask | w-5 | m-2 b-3
@ hazel | day 5
" Hazel. The rope of the well is green, and it has started to grow. | I pulled the bucket up. There was a face in it. It was mine. I looked tired.
! The well needs a new roof and a new rope. Do you give me the wood? | Good. Then nobody falls in any more. That was Humbert. | Then drink slowly. And chew.
> yes 3 | p2 | The water is so clear now that two people came for it. They wanted to see the bottom.
> no 1 | - | Everybody drank from the well, and nobody was well. Rufus says that it was not the soup.

# special:founder:humbert-3 | gift | m3 | m-2
@ humbert | after humbert-1 2, unless humbert-gone | Sing it / Not now
" Humbert, if you remember. We had a song. Everybody stood up for it, and nobody knew the second part. | They moved their mouths.
! We have a king now, so we need one, too. I know the first part. May I sing it to everybody? | You stand up now. No, all of you. | Then I sing it to the cold box. It hums the second part.
> yes 1 | p1 | We have a song now. It stops in the middle, and then everybody hums and looks at the floor.
> no 0 | - | Humbert sang it anyway, at three in the morning. The people stood up, and then they threw things.
`, `
// ================================================================ when something runs out. Each of these has a price of its own, too
# special:founder:low-wood | both | w16 m-4 | w-1 m1
@ hazel | low wood 5, day 3, again 12 | Take it down / Leave it
" Hazel. The wood is gone. I have looked behind the stove. | There is still the wooden horse in the yard. Eleven children sit on it.
! It is good, dry wood. Do I take it down? | I do it while they sleep. | Good. Then we wear all our coats at once.
> yes 0 | - | The wooden horse is in the stove. The children stand in the yard, and hold each other's coats.
> no 0 | m1 | It was cold in the hall. All eleven children slept on the horse. It was the warmest place that we had.

# special:founder:low-wood-2 | ask | w14 b-7 | w-1 m-1
@ smoulder | low wood 0, after smoulder-1 2, again 12
" I smell no smoke, little king. That makes me sad. It is my favourite smell. | On my hill there are trees. They fell over when I was a child.
! I could carry some of them down. It makes me hungry. Do you cook for me? | I fly low. Tell the hens. | Then I look at them for you. They are still lying there.
> yes 0 | - | Smoulder brought us trees all day. He put them down very softly, on the hen house.
> no 0 | - | It was so cold that Holt has painted a fire on the wall. Everybody sat in front of it.

# special:founder:low-gold | tempt | g38 m-4 | m1
@ ottoline | low gold 12, day 3, again 12 | Take them out / Leave them in
" The chest is empty, sir. I turned it over, and a moth fell out. I have written the moth down. | There is still the fountain. Visitors threw coins into it. For luck.
! Every coin down there is somebody's wish. Do I take them out? | I say sorry to each one, sir. Quietly. | Then we are poor, sir, and we have a very lucky fountain.
> yes 2 | m-1 | The fountain is empty. Somebody has thrown in a button. We all know what he wished for.
> no 1 | g12 | You left the wishes in the fountain. Today somebody threw in a ring, for a wish that came true.

# special:founder:low-gold-2 | tempt | g45 | m1 g3
@ marla | low gold 0, day 5, again 12 | I sell it / I need it
" My dearest customer! I hear that your chest is empty! It has a beautiful echo! | I can help! I always help! It is my worst habit!
! I pay you for your bed. The king of the Hills wants one that a king has slept in! Do you sell it? | He will dream of you! | Then sleep well! At least one of us does!
> yes 1 | m-1 | You sleep on two chairs now. In the night they move apart, and then you are awake.
> no 1 | - | Marla has sold King Duncan another bed. She told him that it was yours. He says that he slept like you.

# special:founder:low-bread | ask | b18 m-3 | m-2 b2
@ rufus | low bread 9, day 3, again 12 | Eat it / Not that
" THE CELLAR IS EMPTY! I shouted into it, and it SHOUTED BACK! | I have one more idea! It is GREEN! It grows on the wall!
! I cook the plants from the wall! There are a lot of them! Do we eat that? | DO NOT ASK WHAT IT IS! NOBODY ASKS! | Then we have hot water! With a leaf! For the eyes!
> yes 0 | - | The people ate the green soup. Now they are all full, and a little green.
> no 0 | - | There was hot water for supper. Rufus called it clear soup, and cried into it. That helped.

# special:founder:low-bread-2 | both | b24 g-10 | m-3 b4
@ holt | low bread 0, day 5, again 12 | Buy them / We manage
" We have nothing left to eat, sire. I weighed myself. I am one wheelbarrow. | King Duncan has sheep, and he has milk. He also has turnips.
! He sells us the turnips, and he wants to be thanked for it. Loudly. Do we buy? | I thank him, sire. I know how to shout. | Then we tighten our belts, sire. Mine is a rope already.
> yes 0 | - | We have turnips. Holt thanked King Duncan from the wall for an hour. He asked for a bit more.
> no 0 | - | Everybody went to bed at five, so that supper was not missing. Somebody found four potatoes in a boot.
`, `
// ================================================================ the first bread, and the end of the beginning
# special:founder:bread-1 | ask | g-15 w-6 | b-3 m-1
@ rufus | people 24, after soup-2 2
" COME AND LOOK! Behind the wall! It is YELLOW! It is NOT a potato! | I pulled one out. I asked Humbert's book. IT IS WHEAT!
! We need two big stones and a fire! And then nobody talks to me for a day! Do you pay for it? | NOBODY! TALKS! TO ME! | THEN I LOOK AT IT! ONCE A DAY!
> yes 1 | b9 m6 | The first bread. It was flat, and black at one end. Everybody got a piece. Ottoline cried on hers, and ate it.
> no 0 | - | The birds have eaten the wheat. Rufus stood beside it, with a spoon.
& first-bread | -

# special:founder:bread-2 | ask | g-15 w-6 | m-3
@ rufus | no bread-1 3, unless first-bread
" IT GREW AGAIN! The birds had left some! I have sat on it for THREE DAYS! | I have been rained on! FOR A PLANT!
! We need two stones and a fire! I say it more quietly now! Do you pay for it? | Thank you. I MEAN: THANK YOU! | Then I go back and sit on it.
> yes 1 | b9 m6 | The first bread. It was flat, and black at one end. Everybody got a piece. Ottoline cried on hers, and ate it.
> no 1 | b-3 | Rufus has made the bread alone, on a hot car. He has eaten it alone, too. We could smell it.
& first-bread | first-bread
`);
