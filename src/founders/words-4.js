// The third season of the founders, a year after that Tuesday: an office from Before wants a signature, the well is dry, and some people
// say things that they have never said. How a row is written stands at the top of founders.js.
foundersSay(`
// ================================================================ the end of the world was never official
# special:founder:office-1 | both | g-4 | m1
@ ottoline | day 28, rank 1 | Write back / Do not answer
" A letter has come, sir. It has a stamp on it. I had to sit down. | It is from an office. The office does not know that the world has ended.
! They ask for our opening hours. Do I write back and tell them what has happened? | I begin with: we are sorry to tell you, sir. | Then I put it with the bills, sir. With the old ones.
> yes 3 | b-5 | The letter to the office is gone. The bird who carries it wanted his food before he left.
> no 3 | g-6 | A second letter has come from the office. It costs more, because we did not answer the first one.
& office | office

# special:founder:office-2 | both | b-5 | m-2
@ holt | has office 4 | Let him in / Keep him out
" There is a man at the gate, sire. He wears a tie. He walked for eleven days. | He is from the office. Nobody has told him that it has ended, he says.
! He wants to see the papers for this castle. There are none. Do I let him in? | I let him in, sire. He wiped his feet before I said it. | I keep him out, sire. He has thanked me for the information.
> yes 1 | m-1 | The man with the tie has looked into every room. He has put a small number on everything. You are 114.
> no 1 | g-9 | The man with the tie has put his table in front of the gate. Whoever comes in fills in a form, and pays.

# special:founder:office-loft | risk | g-20 | m-1
@ loft | after office-2 1, unless loft-out | Buy it / I need no paper
" A man with a stamp, sire! I have not slept so well for a year! | I make papers. This one is very old. I made it this morning.
! It says that the castle has always been yours. Do you buy it, before he asks? | Leave it in the sun for an hour, sire. Then it is older. | Brave, sire! I sell it to the man at the gate, then!
> yes 2 60% | g34 | The man with the tie believes the old paper. He has given back all the taxes that you never had to pay.
> yes 2 40% | g-10 m-1 | The man with the tie has licked the old paper. It tastes of tea. He has written a bill for that.
> no 2 | g-9 | Mr. Loft has sold the paper to somebody else. For one day the castle belonged to a man with a goat. He took rent.

# special:founder:office-mo | both | m3 b-3 | m-2
@ mo | after office-2 2 | Write us down / He may leave us out
" The man with the tie asked me when I was born. I said: after. | He has no box for that on his paper.
! On his paper there are no children from after the end. Do you tell him that he has to write us down? | I show him all of us! He can count the teeth! | All right. Then I am not here. Then I do not have to wash.
> yes 1 | p1 m1 | All the children stand on the paper now. The man with the tie wrote them on the edge, by hand.
> no 1 | g-7 | The children have written themselves on everything: his papers, his case and his tie. He sent you the bill.

# special:founder:office-3 | both | g12 m-3 | m3 b-4
@ ottoline | after office-2 5 | I sign it / It has not ended
" He has found the mistake, sir. The world has never ended. Not officially. | Somebody had to sign it, and on that Tuesday they all went home.
! There is a form for the end of the world. He needs one signature. Do you sign it? | In three copies, sir. One for us, one for him, and one for nobody. | He asked what he should call it then. I said: a long weekend.
> yes 2 | m-2 g8 | The end of the world is official now. The office pays something for it. It is not much, but it came with flowers.
> no 2 | b9 | You said that it has not ended. The people went out to look. Then they planted something.

# special:founder:office-4 | ask | p1 b-5 | m-3
@ holt | after office-3 3 | He may stay / He goes home
" The man with the tie has sent his report, sire. Nobody has answered. | He sits at the gate and holds his case. There is a sandwich in it. From that Tuesday.
! He asks if there is something to count here. May he stay with us? | I told him, sire. He has asked for a chair without wheels. | I told him, sire. He has thanked me and looked at the road.
> yes 3 | b13 | The man with the tie has counted the potatoes again. Ottoline had missed a whole corner. They are not speaking.
> no 2 | g-8 | The man with the tie has walked back to his office. He left a bill for the visit. It is correct.
`, `
// ================================================================ the well is dry: five people know where to find water
# special:founder:dry-1 | both | w-4 b-2 | m-4
@ hazel | day 37, rank 1 | We carry it / Half a cup each
" Hazel. The bucket came up with sand in it. | I let it down again. It came up with more sand.
! The well is dry. Do we carry water from the river, or does everybody get half a cup? | I make yokes. You get one, too. | Good. Then nobody washes. That suits me.
> yes 2 | b-4 | We carry water from the river all day. Nobody has time for the field, and the field looks at us.
> no 1 | b-8 | Half a cup is not enough. Rufus has cooked the potatoes in the water from the flowers.
& dry | dry

# special:founder:dry-bruna | ask | w-12 | m-1
@ bruna | has dry 1, unless water | Dig / Do not dig
" HA! I dig! I have tied the rope to a car! The car does not go, but it is heavy! | I have been down there! It is dark! I liked it!
! I dig until I find water! It is deep, and I need a lot of wood! Do I dig? | HA! If you hear water, pull! If you hear me, pull, too! | Then I dig in my free time! Under my bed!
> yes 3 | b13 m2 | Bruna has found water. It is warm, and it bubbles. She thinks that she was a bit too deep.
> no 2 | w-8 | Bruna has dug under her bed. She has found your cellar from below. It needs a new floor now.
& water | -

# special:founder:dry-marla | risk | g-20 | m-1
@ marla | has dry 2, unless water
" My dearest customer! You are thirsty! I can hear it! | I have water from Before! It is in bottles! A mountain is on every one of them!
! People PAID for it, and it came out of the wall! Do you buy all my bottles of water? | One sip, and you stand on the mountain! | Then I drink it in front of everybody! Slowly!
> yes 3 60% | b15 m1 | Marla's bottles were enough for everybody, until the rain came. The people keep the pictures of the mountain.
> yes 3 40% | b7 m-2 | Marla's water had been in the sun for a year. It was green. But then it rained, and nobody had to finish it.
> no 2 | g-10 | Marla has opened a water bar beside the dry well. All your guards drank there, and you paid.
& water | -

# special:founder:dry-smoulder | both | m-1 w-3 | m1 b-3
@ smoulder | has dry 2, unless water, unless smoulder-sent | Mo may fly / Too dangerous
" I know a mountain with snow on it, little king. | I cannot carry snow in my mouth. I have tried. It was soup when I came home.
! Somebody small could ride on me, with a basket for the snow. Mo has asked. May Mo fly? | Thank you. I fly as if I had an egg on my back. | I understand. I would also be afraid of me.
> yes 1 | b14 m4 | It has snowed in the yard, out of a basket. Now we have water. Mo flew, and does not want to walk any more.
> no 2 | b-7 | The dragon flew for snow alone. He was very quick. He brought a mouth full of warm water, and nobody wanted it.
& water | -

# special:founder:dry-walt | ask | g-8 m-1 | m-2
@ walt | has dry 3, unless water | Dig there / Not under my chair
" It is me, Walt. There is water under your castle. My father told me. | I am sorry. I should have said it earlier. I did not want to be in the way.
! It is right under your chair. We have to break the floor of the hall. Do we dig there? | Thank you. Please stand up. I am sorry that I have to say that. | Of course. It is a good chair. I would not get up, either.
> yes 3 | b14 g6 | There is a spring under your chair. It is good water. When you rule, you have wet feet.
> no 2 | b-8 | You did not get up. So the cow drank first, then the children, and then nobody.
& water | -

# special:founder:dry-grizel | tempt | m-2 | b-4
@ grizel | has dry 4, unless water | Say it / Better not
" And now the weather: nothing! Blue! For days! | I said that it stays dry, and I was RIGHT! I do not know what to do! I am never right!
! When I say something, the other thing comes! Shall I say that it never rains again? Back to you! | Good evening! It never rains again! Never! Back to you! | Then it stays blue! I am so sorry! Back to you!
> yes 1 | b15 m3 | Grizel said that it never rains again. It began after one minute. She stood in it and bowed.
> no 2 | b-6 | It is still blue. Grizel sits under her umbrella and looks up. The potatoes look up, too.
& water | -

# special:founder:dry-rain | both | b-3 m3 | m-1 b4
@ mo | has dry 9, unless water | We dance / We hold out the pots
" It is RAINING! I have a pot on my head! It makes a sound! | Nobody did anything! It just came!
! Everybody wants to dance in the rain. But somebody should catch it. Do we dance, or do we hold out the pots? | WE DANCE! Rufus has his ladle up already! | Then I hold out two pots. And I dance with my feet only.
> yes 1 | b-4 m2 | Everybody danced in the rain, and nobody held out a pot. In the morning the well was full anyway.
> no 1 | b7 | We have caught the rain in every pot, in every hat, and in a bathtub. Holt has counted the drops.
& water | water

# special:founder:dry-end | both | b-5 m2 | m-2
@ ottoline | has water 5 | He gets some / Not one drop
" We have water again, sir. I have washed the crown. It has another colour now. | King Duncan's well is dry, too. He asks us for water. Politely. That was hard for him.
! He once sold us cold turnips. Now he is thirsty. Does he get some of our water? | I tell him, sir. I do not mention the turnips. I only draw one. | I write that we feel with him, sir. Dry.
> yes 3 | g17 | King Duncan has paid for the water. He wrote that he would have managed without it. The paper had wet spots.
> no 3 | g-10 | Somebody was at our well at night. They left a hole in the fence, a cup, and a card from King Duncan.
`, `
// ================================================================ a boy with a moustache
# special:founder:son-1 | both | b-3 m1 | m-3
@ holt | day 31, rank 1 | Let him in / Send him on
" There is a boy at the gate, sire. He has a moustache. It is painted. | He is looking for a shop. It is called Loft and Sons.
! Mr. Loft says that he has no sons. The boy says that he is one of them. Do I let him in? | He is in, sire. He asked what the gate would cost. | I sent him on, sire. He said that I had a good view here.
> yes 0 | - | Holt let the boy with the painted moustache in. He has shaken every hand in the yard.
> no 1 | b-6 | The boy with the moustache has slept in the henhouse. He sold the hens a better one. They are gone.
& son | son

# special:founder:son-2 | ask | w-7 b-3 | m-3
@ loft | has son 2 | You get a room / No room
" Sire. I know what you think of me. Today I sell nothing. | On that Tuesday I left him with a neighbour. For one hour. I wanted to show a house.
! I have sold so many houses, and I do not have one. Do the boy and I get a room? | He asked if it has a view. I said: yes. It has a door. | I understand. I tell him that ours is still being built.
> yes 5 | g19 m1 | Mr. Loft has paid his rent, with real gold. He counted it aloud, so that the boy could hear it.
> no 2 | g-8 | Mr. Loft and the boy sleep under his big sign. It is a house without walls, he says. Holt gave them some of your coins.
& son-home | -

# special:founder:son-3 | tempt | g-9 | m1 g-3
@ mo | has son-home 4 | I buy it / I have one
" I have a new friend. He is called Loft and Sons. He is only one of them. | He has taught me how to sell something. Look into my eyes.
! This stone is quiet, it has two sides, and it is near the well! Do you buy it? | He says that I have to run now! | He says that you will be back. They always come back.
> yes 1 | m4 g3 | The children have sold you a stone. With the money they bought it back. They say that this is how it works.
> no 1 | b-5 | The children have sold the stone to Rufus. He paid with your supper. He thinks that it is for soup.
`, `
// ================================================================ Bruna and Holt
# special:founder:ring-1 | both | g-7 m1 | m-1
@ bruna | yes holt-knows 7 | Nobody comes in / The gate stays open
" HA! I have made two rings! Out of one car! | I do not know how one asks! I only know how one hits!
! I want to ask Holt if she marries me! At the gate! Do you keep everybody away for an hour? | HA! I wash my hands! Both of them! | Then I ask her while she checks a cart!
> yes 1 | m2 | The gate was shut for an hour. Bruna asked, and Holt said: one moment, please. Then she looked for the right form.
> no 1 | g-7 m1 | Bruna asked in the middle of the gate. Holt forgot to look at the carts. One of them was yours. It is gone.

# special:founder:ring-2 | ask | b-9 g-5 m3 | m-2
@ holt | after ring-1 3 | You get a feast / Do it quietly
" Somebody has asked me something, sire. I wanted it in writing. | I have checked it three times. There is no mistake in it.
! We want to marry at the gate. Then I do not have to leave it. Do we get a feast there? | Thank you, sire. Everybody needs a ticket. You, too. | Very well, sire. We do it between two carts.
> yes 1 | m6 | Holt and Bruna are married. The barrier went up, and everybody cried. At midnight Holt checked the tickets.
> no 1 | b-6 m2 | Holt and Bruna married at six in the morning, between two carts. Rufus heard of it. He took your breakfast there.
`, `
// ================================================================ the words that go away
# special:founder:words-1 | ask | b-6 | m-3
@ humbert | day 27, unless humbert-gone | Mo helps you / Mo has to work
" Before, we had a thing. You held it over your head, and it was dry under it. | I have lost the word. It was still there yesterday.
! I lose one old word every day. Can Mo sit with me and write them down, before they are gone? | Good. We begin with the... with the... with the easy ones. | Yes, yes. The field. That one I still have.
> yes 3 | m3 | Mo has filled a whole wall with Humbert's words. Under "umbrella" there is a picture of a hat for two.
> no 3 | w-5 m-1 | Humbert has written his words on small boards and hung them on everything. He took the boards from the stable.
& words | -

# special:founder:words-2 | both | m2 g-3 | m-1 g4
@ mo | has words 4 | As he said it / The right way
" Some of Humbert's words are wrong. I know it now. A taxi is not a small king. | He was so happy when he remembered it.
! I write the big book with the words now. Do I write them as he said them, or the right way? | Then a taxi is a small king. I like that, too. | Then I write it very small. He does not see well.
> yes 2 | m4 | Mo has read the book of words to everybody. Somebody knew better and said nothing. Then nobody said anything.
> no 2 | g8 m-2 | The book of words is right now. Merchants pay for a look into it. Humbert has not asked for it again.

# special:founder:words-coat | ask | w-5 | m-3
@ mo | has humbert-gone 9, day 27 | Every evening / Keep the list
" I have found Humbert's coat. There was a list in the pocket. | They are words. He has drawn a line through each one that he had lost.
! I want to read one of his words aloud every evening, by the fire. May I? | The first one is easy. It is: Tuesday. No. I begin with another one. | Then I read them to the coat. It knows them already.
> yes 2 | m5 | Every evening Mo reads one of Humbert's words. Yesterday it was: queue. Everybody laughed, and then they did not.
> no 2 | b-5 | Mo reads the words to an empty coat. Rufus heard it, and he let the supper burn.
`, `
// ================================================================ the dragon, and what is above the clouds
# special:founder:cold-dragon | ask | b-9 | m-1
@ smoulder | day 29, unless smoulder-sent | He gets it all / We need the soup
" I have a cold, little king. Please do not stand in front of me. | I have sneezed at the forest. I am very sorry about the front half.
! I need something hot, with a lot of pepper. May I have everybody's soup? | Thank you. Please go behind the wall now. It is the pepper. | I understand. I try to hold my nose. It is a long nose.
> yes 2 | w10 | The dragon is well again. He has brought us the burned half of the forest. It is good, dry wood.
> no 1 | w-10 | The dragon has sneezed again. The fence is gone. The hens are black now, and very proud.

# special:founder:above | both | m3 b-3 | m-2
@ smoulder | after cold-dragon 5 | Take them up / They stay down
" The children ask why I always walk. | I have not flown for pleasure since that Tuesday. The sky was so empty. I felt silly in it.
! May I take the children up once, above the clouds? I would be very careful. | Thank you. I count them before, and after. | You are right. It is high up. I tell them that my back hurts.
> yes 1 | m4 b5 | The children were above the clouds. Mo says that it is all still there: the sun, the blue, and a lost balloon.
> no 1 | w-7 | The children have climbed on the roof of the stable to be higher up. It is lower down now.
`, `
// ================================================================ things that everybody knows, and nobody says
# special:founder:menu-1 | ask | w-7 | m-2
@ rufus | day 27, rank 1 | Open the kitchen / Only for us
" TWO PEOPLE CAME TO THE GATE! NOT FOR A BED! FOR THE SOUP! | THEY ASKED FOR THE MENU! I HAD TO SIT DOWN!
! I want to cook for strangers! They pay! I only need tables! DO I GET THEM? | THERE IS A MENU! IT SAYS: SOUP! | THEN I SAY THAT WE ARE FULL! WE ARE NOT FULL!
> yes 3 | g15 | Strangers eat in our kitchen and pay for it. They praise the soup. They are a bit deaf when they leave.
> no 2 | b-8 | Rufus gives the strangers their soup through the window. He takes no money. He says that it is a secret.
& menu | -

# special:founder:menu-2 | both | b-8 | m-1
@ rufus | has menu 5 | The good meat / The same as always
" A MAN SITS THERE AND WRITES! HE SMELLS AT THE SPOON! | Before, they gave STARS to a kitchen! Or they took them AWAY!
! I think that he tests us! Does he get the good meat, with a flower on it? | THE FLOWER IS A POTATO! HE WILL NOT SEE IT! | Then he gets soup! LIKE A NORMAL PERSON!
> yes 2 | m2 g5 | The man in the kitchen did not test anything. He is learning to write. He has written: soup.
> no 2 | g13 b-4 | The man has written one word about our kitchen: LOUD. Now people come from far away to hear it.

# special:founder:stairs | ask | g-7 | m-2
@ thimblewick | day 30, rank 1
" It is nothing, really, dear. I sat down today. On the stairs. | I have never done that. One sees the dust from below. There is so much of it.
! I am a bit tired, dear. Would you pay somebody who does the stairs for me? Only the stairs. | You are too good, dear. I show him how. Then I do them again. | Of course not, dear. It was a silly thought. I am up already.
> yes 3 | g14 | The boy who cleans the stairs has found a box under them. Mrs. Thimblewick knew about it. She was waiting for the right day.
> no 2 | g-9 | Mrs. Thimblewick has slept for two days. Nobody found anything: no plate, no key, and no gold.

# special:founder:map-1 | ask | w-4 g-4 | m-3
@ ines | day 32, rank 1, unless ines-gone
" I have walked on all the roads around us. I have drawn them. | There are fewer places than Before. But there are some.
! I want to paint a map on the big wall. People could write on it whom they are looking for. May I? | Thank you. I leave a lot of room. | Then I keep it in my coat. I show it to whoever asks.
> yes 4 | p3 m3 | Two people have found each other on the map of Ines. They had lived three houses apart, all year.
> no 3 | p-1 m-1 | Somebody has left to look for his sister. She came through the gate a day later. She was looking for him.

# special:founder:number-two | ask | b-8 | m-2
@ jonas | has beryl 7 | He may come / It is too far
" Is this the queue? Good. There is something you should know. | Beryl still has her box, and somebody is on the line. He has waited since that Tuesday.
! He is number two, alone in a house, very far away. We could send him food for the road. May he come? | I tell him that it is his turn. He will not believe it. | I tell him: please wait. I know how to say it. That is the bad part.
> yes 5 | p3 g5 | Number two has arrived. He was not alone on the line. He has brought number three, and number four.
> no 3 | w-5 | Beryl plays music for the man on the line, day and night. Now everybody hums it. It needs a lot of fire.
`, `
// ================================================================ small things that get large
# special:founder:squirrel-peace | both | w-7 m2 | m1
@ hazel | day 29, rank 1, after hazel-squirrels 5 | Make peace / Never
" The squirrels have sent somebody. He has a white leaf. He sat down on my axe. | I do not know what one says then. So I said: hello.
! They want one old tree for ever, and then the war is over. Do we make peace with the squirrels? | I tell them. I take the small axe with me. For the trust. | Good. I had already sharpened something.
> yes 4 | b11 | The squirrels have brought nuts, as thanks. They do not know where they hid the rest. Nobody does.
> no 2 | w-10 | The squirrels came at night. They have carried off the wood, stick by stick. It took them two hours.

# special:founder:harvest | both | m2 w-4 | b7 m-1
@ walt | day 34, rank 1 | We all pull / Cut it in the ground
" It is me, Walt. I am sorry. There is a problem in the field. | It is one potato. It is larger than the cow.
! We cannot get it out. Does everybody help and pull, the queue as well? Or do we cut it up in the ground? | Thank you. I pull first. Then somebody has to pull me. | That is easier. I am sorry. I had given it a name.
> yes 1 | b17 m2 | We all pulled at the big potato. It came out when the mouse helped, too. The mouse tells everybody.
> no 3 | g8 | There is a large hole where the big potato was. It has a round roof and it is dry. Somebody pays rent for it.

# special:founder:news-show | both | m-2 g5 | m2 b-3
@ grizel | day 30, rank 1 | All the news / Only good news
" Good evening, and welcome! I have found my old camera! There is a bird's nest in it! | It does not matter! I look into it, and I am at home!
! I want to read the news in the hall, every evening! All the news, or only the good news? | Good evening! We begin with your debts! Back to you! | Then it will be a short evening! Back to you!
> yes 2 | g-8 | Grizel has told everybody where the gold is, and how old the lock is. It was the news. Somebody listened well.
> no 2 | b7 m-1 | Grizel only reads good news. Yesterday it was: we have onions. Then she looked into the camera for an hour.

# special:founder:cat-susan | both | b-3 m1 | m-1
@ cat | day 31, after cat-1 9 | Write back / Say nothing
" (The grey cat has a letter around its neck. It is not from the cat.) | (It is from the king of the Hills. The cat lives with him, too. He calls it Susan.)
! (He asks who feeds Susan when she is away. The cat looks out of the window. Do you write back?) | (You write that it is a grey cat, and yours. The cat reads it over your arm.) | (You put the letter away. The cat closes one eye.)
> yes 3 | g14 | The king of the Hills and you share a cat now. He sends money for the fish. The cat pretends not to know you.
> no 2 | b-7 | The grey cat has moved to the Hills for a week. The mice noticed it on the first day.
`, `
// ================================================================ the children play that Tuesday
# special:founder:play-1 | ask | g-6 w-3 | m-3
@ mo | day 39, rank 1 | You get them / Not that Tuesday
" We do a play! In the hall! It is about how it ended! | None of us was there. So we can do it as we like.
! We need your curtains, and some wood for the van. Do we get them? | You are in it, too! You are the van! | Then we play that nothing happens. That is a very long play.
> yes 2 | m1 | The children practise in the hall. Somebody dies on the stairs every hour, and then has to wash the dishes.
> no 1 | b-6 | The children have played it in the pantry, in the dark. The part with the big bang was your eggs.
& play | -

# special:founder:play-2 | both | m2 | m-2 b2
@ rufus | has play 4 | You play it / Somebody else does
" THEY WANT ME IN THE PLAY! I AM THE BACK DOOR! | I say: YOU ARE LATE! I said it on that Tuesday! I meant it!
! I have to open at the end, and let everybody in! I do not know if I can do it! DO I PLAY IT? | I PRACTISE NOW! STAND THERE! KNOCK! | Good! THEN I COOK! A pot does not look at you!
> yes 1 | m4 g8 | The children have played that Tuesday. In the end the back door opened, and it did not close again. Rufus was very good.
> no 1 | b-5 | Nobody wanted to be the back door. So the play had no end. They are still sitting there, and they are hungry.
`);
