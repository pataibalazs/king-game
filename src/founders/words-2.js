// After the first week: the others come to the hall now, and the founders go on with what they have begun. Each story has a few visits,
// and most of them end in one of two ways. How a row is written stands at the top of founders.js.
foundersSay(`
// ================================================================ the box that talks
# special:founder:radio-1 | ask | g-12 | m-2
@ mo | day 9
" I found a box in a car. It has a knob and a long ear. | Humbert says that people talked in it. All day. You could not say anything back.
! The box needs the heart of a car to wake up. Bruna wants gold for one. Do you pay? | I sit beside it until somebody says hello! | Then I put my ear on it. It says: nothing.
> yes 0 | - | The box is awake. It makes a noise like rain. Mo says that the rain is talking.
> no 1 | g-9 | Mo took the heart out of the best car at night. Bruna wants the gold for it all the same.
& radio | radio

# special:founder:radio-2 | both | m3 w-3 | m-2
@ bruna | has radio 2 | Tell her / Hide the box
" HA! The box talks! One woman, again and again! She says: sun, all day, and a lovely Tuesday! | It is Grizel! It is the last day!
! Grizel does not know that she is in the box! Do I take it to her? | HA! I carry it over! It is heavy, and so is the news! | HA! Then I put it under a blanket! It goes on talking, but softly!
> yes 0 | - | Grizel listened to herself until the end. Then she asked for a fire, and a chair.
> no 1 | m-1 | Grizel heard her own voice under a blanket. She sat down beside it. Nobody dared to come in.

# special:founder:radio-3 | both | m-2 b3 | m-2 p1
@ grizel | after radio-2 2 | Turn it off / Let it talk
" That is me, in the box. I said sun. I said it with a smile. | It was the last thing that anybody heard from me. And it was wrong.
! Nobody dares to turn the box off. It is the only voice that we have. Do you do it for me? Back to you. | Thank you. And now, for the first time: nothing. | Then I go on every hour. I am very sure of myself in there.
> yes 1 | m4 | It was quiet. In the morning Grizel stood on the wall and did the weather. She said: I do not know.
> no 2 | b-5 | People come from far away to hear about the sun. They bring their hats, and they stay for supper.

# special:founder:radio-4 | both | p3 b-6 | m1 w-4
@ mo | after radio-3 4 | We have soup / We have a dragon
" Bruna has turned a wire around. Now the box has a mouth, too! | If we say something, somebody hears it. Maybe everybody!
! What do we say first? That we have soup, or that we have a dragon? | WE HAVE SOUP! COME HERE! BRING A SPOON! | WE HAVE A DRAGON! HE IS READING THIS OVER MY SHOULDER!
> yes 2 | g9 | A whole choir heard about the soup. They ate, they sang, and they left something in the hat.
> no 2 | g16 | Some robbers heard about the dragon. They put their sacks down at our gate, and went away on their toes.

// ================================================================ the man in the wardrobe
# special:founder:wardrobe-1 | both | m2 b-3 | w-3 m-1
@ thimblewick | day 9 | Tell him / Let him stand there
" It is nothing, really, dear. There is a man in the big wardrobe. | He guards the museum. Nobody has told him that it is over.
! The man has stood there since that Tuesday. He may go home when somebody tells him. Do you tell him? | He asks who turns off the lights now, dear. | Of course, dear. Then I dust around him. He says: please do not touch.
> yes 1 | p1 | Mr. Bolt came out of the wardrobe and went home. Then he came back. He asked if the wardrobe was still free.
> no 2 | g11 | A thief hid in the wardrobe with our spoons. Somebody behind him said: the museum is closed.
& bolt-free | -

# special:founder:wardrobe-2 | ask | g-14 | m-2
@ ottoline | has bolt-free 4 | Pay him / No
" It is about Mr. Bolt, sir. He wants his wages, for all the months in the wardrobe. | He wrote down his hours. He took one break.
! Mr. Bolt wants a lot. But he guards our chest now, for nothing. Do we pay him? | He counts it standing up, sir. He counts everything standing up. | I told him that the museum has no money, sir. He saluted.
> yes 2 | g9 | Mr. Bolt sleeps in front of the chest. A thief fell over him last night, and lost his purse.
> no 1 | g-10 | Mr. Bolt guards the wardrobe again. Nobody guards the chest. One can see it when one looks inside.

// ================================================================ the egg of the dragon
# special:founder:egg-1 | ask | w-5 | m-3
@ smoulder | day 9, unless smoulder-sent | It may stay / Not in here
" I have found an egg, little king. It is green, with stripes. It has no mother. | It is early to say it, but I think that it has my eyes.
! The egg needs to lie in a warm place. May it lie beside your stove? | Thank you. Please speak softly near it. It can hear us already. | Then I hold it under my wing. It is windy up there.
> yes 0 | - | There is an egg beside the stove. Rufus says that it is a melon. He whispered it.
> no 1 | b-5 | Smoulder sat on his egg in the rain all night. Everybody has brought him something to eat.
& egg | egg

# special:founder:egg-2 | both | m-3 b8 | m2 w-3
@ holt | has egg 3 | Tell him / Say nothing
" It is about the egg of the dragon, sire. I have knocked on it. | It is a melon. Everybody knows it. One of us does not.
! The dragon has knitted a cap for his melon. Somebody should tell him. Do you tell him? | I stand behind you, sire. Quite far behind. | Then I say nothing, sire. I told him that it looks strong.
> yes 0 | - | Smoulder was quiet for a long time. Then he cut the melon, and gave everybody a slice.
> no 2 | m4 | The egg has opened. There were a hundred small black eggs in it. Smoulder has never been so happy.
& egg-eaten | egg-many

# special:founder:egg-3 | ask | b-5 | m-3 w-2
@ smoulder | has egg-many 5 | We help / Do it alone
" There were so many eggs in my egg, little king. All of them are small and black. | I have put them into the ground. They like it dark.
! My eggs need water every day, and I have only one mouth. Do some people help me? | Thank you. I tell you all their names. It takes until noon. | Then I carry the water in my mouth. It arrives hot.
> yes 5 | b22 m2 | We have a whole field of melons. Smoulder knows each one by name. Nobody may eat Gertrude.
> no 4 | b7 | The field of the dragon has brought us some melons. They were boiled already.

# special:founder:egg-cap | ask | m3 b-3 | m-3
@ smoulder | has egg-eaten 4 | You may / Better not
" I have thought about the melon, little king. It was a good egg. | I still have the cap. I would like to look after somebody who is really there.
! May I look after the small children in the mornings? | Thank you. I sit very still. They may pull at everything. | I understand. Then I look at them from the hill.
> yes 2 | w8 | Smoulder looks after the children. Their parents had a free morning, and went to the forest for wood.
> no 1 | b-6 | The children went up to the dragon on their own. We looked for them all day. Supper has burned.

// ================================================================ the last light bulb
# special:founder:bulb-1 | ask | g-15 | m-2
@ bruna | day 10
" HA! I have found the last light bulb in the world! It was in a fridge! | It was always on when you looked!
! I can make the bulb shine! It needs a bicycle, and somebody who pedals! Do you pay for the chain? | HA! It turns! It shines! My leg! | HA! Then I pedal without a chain! It is fast, and it does nothing!
> yes 1 | m4 | For one evening we had a light. Nobody said a word. Then the man on the bicycle needed a break.
> no 1 | b-6 | Bruna took the chain of the well for her bicycle. Now we have light, and nothing to drink.
& bulb | bulb

# special:founder:bulb-2 | both | m2 g-4 | m-2 w3
@ doctor | has bulb 2 | You get it / Somebody else does
" Good morning. It is about the light bulb. I work beside a candle. | Last week I pulled a tooth that was fine. It was my own.
! I would like to have the bulb over my chair. The others want it, too. Do I get it? | Splendid. Now I see what I am doing. Oh dear. | As you wish. Say aah, please. Where are you?
> yes 2 | g13 | People come from the Hills to sit under the light of Doctor Pull. They bring good money, and bad teeth.
> no 1 | g-7 | Doctor Pull pulled three teeth in the dark. One of them belonged to a comb. The comb was expensive.
& - | bulb-free

# special:founder:bulb-3 | both | g3 m-2 | m3 w-3
@ holt | has bulb-free 1 | The gate / The children
" The doctor does not get the bulb, sire. So it is still free. | My car park had a light like that. It went on when nobody was there.
! I want the bulb for the gate. Mo wants it for the children, so that they can read at night. Who gets it? | At last, sire. I can see my feet. | They read about a mouse, sire. I stand outside, with a stick.
> yes 2 | g10 | A thief walked into the light at our gate. He put his hands up. Nobody had asked him to.
> no 2 | b-5 | The children read until midnight. In the morning they were asleep, and so were the people who feed the hens.

// ================================================================ who is the king
# special:founder:vote-1 | both | m2 b-3 | b8 m-4
@ holt | has walt-in 5, day 9 | Let them vote / No vote
" There are people before the castle with signs, sire. They say: WALT FOR KING. | Walt is there, too. His sign says: SORRY.
! The people want to vote for a king, with potatoes. Do you let them do it? | One potato is one vote, sire. I guard the pot. | I tell them that they have a king, sire. I say it from a window.
> yes 0 | - | Everybody has put a potato into one of two pots. Rufus was not allowed near them.
> no 0 | - | They threw their votes at the castle. Rufus collected them all. It was a good soup.

# special:founder:vote-2 | both | m4 | m1 b-3
@ ottoline | yes vote-1 1 | I go on / He has won
" I have counted, sir. Walt has won, by one potato. | It has a bite in it. I counted it all the same. I am honest.
! Now Walt sits under the table and says that you should go on. Do you go on as king? | He says thank you, sir. And sorry. | I put the crown on him, sir. He asked me to hold his hand.
> yes 0 | - | You are the king again. Walt gave you his pot, too, so that it is right.
> no 1 | g-18 m1 | Walt was the king for one day, and said yes to everybody. In the evening he brought the crown back. He had cleaned it.

# special:founder:walt-3 | gift | m2 b-2 | m-2
@ walt | after walt-2 5, unless walt-in | I show you / Find it out yourself
" It is me, Walt. I am sorry. The people on my hill call me their king. | I told them not to. They said: as you command.
! I do not know how to be a king. Could you show me? Only the sitting and the nodding. | I write it down. Nod. Wait. Nod again. | Of course. I am sorry. I practise in front of the hens.
> yes 3 | b12 | King Walt has sent us a cart with potatoes. The letter says: sorry that it is only one.
> no 2 | g-8 | King Walt says yes to everybody. Now everybody buys on his hill, and nobody buys here.

// ================================================================ money
# special:founder:money-1 | tempt | g24 | m-1 w2
@ ottoline | day 10 | Begin / Not with my face
" The coins from the glass case are almost gone, sir. | People pay with buttons now. One has paid with a tooth. I gave him change.
! We could make our own money. It is a slice of potato, with your face on it. Shall I begin? | Please look to the left, sir. No, the other left. | Then we stay with buttons, sir. My coat has never been so rich.
> yes 4 | m-2 | Our money has begun to grow. It has small green leaves. Whoever put his coins into the ground is rich now.
> no 2 | g10 | Somebody paid with a button that has an anchor on it. Queen Soraya of the Isle has bought it, for real gold.
& potato-money | -

# special:founder:money-2 | ask | g-16 b5 | m-3
@ marla | has potato-money 7 | Take it back / It is yours
" My dearest customer! I have a whole cellar full of your money! It is wonderful! | It also smells! And it looks at me!
! I want real coins for your potato money! Do you take it back? | A pleasure! I keep one! For my old days! | Then I pay my people with it! Today! They have noses!
> yes 1 | b8 | The old money went into the soup. It tasted a little like you.
> no 1 | g-9 | Nobody takes our potato money any more. Ottoline has to pay twice for everything, sir, and she says so.

# special:founder:marla-boots | tempt | m5 | g-6
@ marla | day 11 | It is a deal / No deal
" My dearest customer! Your people have holes in their boots! I have boots! | And I do not even want money for them! Today!
! You take the boots now, and you pay when you are rich! Do we have a deal? | Sign here! And here! And there, where it is so small! | Then they walk in my socks! For a coin! For each foot!
> yes 5 | g-34 | Marla came about the boots. The price has grown. She calls it interest, because it is so interesting.
> no 0 | - | Marla has sold everybody a pair of socks. Most of them are left ones.

# special:founder:marla-luck | tempt | g18 | g-5 m1
@ marla | day 13, after marla-1 6 | You may / No
" Everybody loves to win! So I make a game! Everybody buys a number! | One number wins! The others win the feeling!
! I need a prize that everybody wants! May I use your best chair? And you get half of the money! | A king with a heart! And with a stool! | Then the prize is a surprise! I surprise myself!
> yes 2 | m-4 | Marla has drawn the number that wins. It was her own. She was very surprised. She sat down at once.
> no 1 | - | Marla sold numbers all the same. The prize was a carrot. It was Rufus who won it, and he cried.

// ================================================================ Mr. Loft and the end of the world
# special:founder:loft-end | trap | g-20 | m1 g-3
@ loft | day 11, unless loft-out | Buy it / I take the risk
" Loft and Sons, sire. One of the sons has come back, and left again. | The world has ended once. Who says that it does not do it twice?
! I sell you a paper against the end of the world. If it ends again, I pay! Do you buy it? | You will sleep better. So will I, somewhere else. | As you like. Then I sell it to your guards.
> yes 3 | m-2 | You have read the small letters of Mr. Loft. He pays one day after the end, between two and four.
> no 0 | - | Mr. Loft sold his paper to Holt. She has asked him to wait here until the world ends.

# special:founder:loft-soft | trap | g-20 | m1
@ loft | has loft-out 5 | Buy it / Pull the beard
" Soft, sire. Soft and Sons. We have never met. | This is my own beard. It has come loose a little, because of the wind.
! I sell you a paper against the end of the world. If it ends again, I pay! Do you buy it? | What a wise king! I say that to every king that I meet for the first time! | Not the beard, sire! It is the only one that I have!
> yes 2 | m-2 | You have read the small letters of Mr. Soft. He pays one day after the end, between two and four.
> no 1 | g8 | You have the beard of Mr. Soft. There were coins in it. Holt wears it when it is cold.

// ================================================================ somebody new
# special:founder:baby-1 | ask | w-6 b-2 | m-3
@ doctor | day 10
" Good morning. A young woman has come to me. She will have a child, and soon. | I have looked. It does not have a single tooth. I am quite lost.
! The baby needs a warm room, hot water, and somebody who knows more. Do I get all that? | Splendid. I hold the lamp, and I look at the wall. | Then we do it on my chair. It goes up and down.
> yes 2 | p1 m5 | At five in the morning somebody new shouted in the castle. Doctor Pull fainted. Rufus made soup for everybody.
> no 2 | p1 g-9 | A child was born on the chair of a dentist. The chair went up and down. The mother has sent you a bill.
& baby | baby

# special:founder:baby-2 | both | m2 g-5 | m3 b-3
@ rufus | has baby 4 | My name / The spoon
" THE SMALL ONE HAS NO NAME! I say SMALL ONE! It does not listen! | The first thing that it ever held was a SPOON!
! The parents ask you! Does the baby get your name, or do they call it SPOON? | LITTLE MAJESTY! He has spat already! LIKE YOU! | SPOON! SPOON! COME TO THE TABLE!
> yes 0 | - | There is a second king now. He shouts at everybody, and he gets everything.
> no 0 | - | The first child after the end is called Spoon. Holt has put it on her list of spoons.

// ================================================================ a day for nothing
# special:founder:sunday | ask | b-5 m3 | m-3
@ humbert | day 9, after humbert-1 4, unless humbert-gone
" Humbert, if you remember. We had a day when nobody did anything. We called it Sunday. | We lay on long chairs and were bored. It was wonderful.
! I want to bring Sunday back. One day in the week, nobody works. May we? | I begin now. Wake me on Monday. | Then I do nothing on my own. Somebody has to keep it alive.
> yes 1 | m2 | It was Sunday. Everybody lay in the grass. In the evening they were all afraid of Monday. Humbert says that is right.
> no 2 | w-5 | Nobody said a word about Sunday. But everybody was very slow, and the wood is still in the forest.

# special:founder:sunday-mo | ask | b-5 m3 | m-4
@ mo | has humbert-gone 5
" Humbert told me about a day when nobody did anything. It was called Sunday. | He said that it was boring. He looked very happy when he said it.
! Humbert wants to have Sunday back. Can we do one, for him? One day without work? | I lie down now. I do it like he did, with the mouth open. | Then I do it alone. On his chair.
> yes 1 | m2 | It was Sunday. Everybody lay in the grass and was bored. Mo cried a little, and said that it was wonderful.
> no 1 | w-5 | Mo did nothing all day, on the chair of Humbert. Then the others sat down beside Mo, one after the other.

// ================================================================ a tree, a bear, and a wedding
# special:founder:hazel-plant | ask | b-6 | m-2
@ hazel | day 9, after tree-1 5
" Hazel. I cut trees. Last night I counted all of them, and then I did not sleep. | I want to put one back.
! A new tree needs a corner of the potato field. It takes longer than I do. May I plant it? | It is this big. Do not laugh at it. | Then it stays in the pot, in my room. It looks at the window.
> yes 5 | m4 | The tree has four leaves. Hazel sits beside it with her axe, so that nobody comes near.
> no 3 | w-6 | The tree of Hazel is too big for its pot now. She built a box for it, out of your door.

# special:founder:bear-2 | both | m-2 w-2 | m-1 b-5
@ hazel | yes bear 6 | He may have it / He may not
" Hazel. The bear is tired. He wants to sleep until spring. He is looking for a cave. | He has looked into your bedroom twice.
! The bear guarded us well. Does he get your bedroom for the winter? | He snores. You will hear it, wherever you sleep. | I tell him. I hold the door from the other side.
> yes 3 | g17 | A robber climbed into your bedroom at night. He met the bear. He left without his shoes, and without his sack.
> no 1 | - | The bear has lain down in the pantry. He had a good look around first. It is empty now, and he is not.

# special:founder:rats-wedding | both | b-5 m-1 | m-1 b2
@ thimblewick | yes rats-king 5, day 9 | They get the hall / They do not
" It is nothing, really, dear. The king of the rats is getting married. | She is from the Marsh. They say that she is very clever, and very wet.
! The king of the rats wants your great hall for one night. Does he get it? | I put out the small plates, dear. | I tell him that I am cleaning it, dear. Then I have to clean it.
> yes 1 | g17 | The rats danced until the morning. They swept the hall, and left a heap of coins. They had been under things for years.
> no 1 | b-7 | The rats had their wedding in the cellar. There was a lot to eat. All of it was ours.

// ================================================================ the box that went pling
# special:founder:pling | both | m3 b-4 | m-3 g5
@ holt | day 11 | Let them have it / Take it away
" Some people are kneeling on the car park, sire. In front of a white box with a window. | They say that it went PLING.
! The people want the white box in the hall, and they give it potatoes. Do I let them? | They have asked it for rain, sire. It has a button for fish. | I take the box away, sire. They look at me as if I were the end.
> yes 3 | m2 b-2 | The box went PLING again. Everybody cried. It was Bruna, with a spoon. She has told only you.
> no 2 | w-4 | They have a new box to kneel before. This one also has a window, and it turns. They built a roof over it.
`, `
// ================================================================ the six others
# special:founder:others-1 | ask | b-7 | m-1 g-3
@ ottoline | after chairs 4, day 9 | Send potatoes / Send nothing
" I know now who the others are, sir. The Hills were a golf club. The Snow was a ski hotel. | The Isle is a ship. It has missed the harbour.
! We could send potatoes to each of the others, to say hello. Do we do that? | I write a card, sir. With best wishes from the cellar. | Then they hear about us from Marla, sir. She charges for it.
> yes 3 | g18 | The six others have thanked us. King Duncan sent some small white eggs. He is still waiting for them to hatch.
> no 2 | b-7 | Marla has told the others about our dragon. They all came to look at him, and they all stayed for lunch.
& others | others

# special:founder:others-2 | both | m1 b-3 | m-1 w4
@ ottoline | after others-1 4 | Tell him / Let him sit
" I know the other three as well, sir. The Marsh was a bath, with warm mud. | In the Dunes they were making a film. Nobody has said CUT.
! In the Woods a man sits on a tree, against a new road. Nobody builds it now. Shall we tell him? | I write it in large letters, sir. He is high up. | Then he has something to do, sir. Not everybody has that.
> yes 2 | g9 | King Alder came down, and he looked around for an hour. Then he went up again. He has sent us honey.
> no 2 | w5 | King Alder has hung a new sign on his tree: NO ROAD. Somebody has sent us the old one, as firewood.

# special:founder:others-golf | tempt | g26 | m1
@ marla | has others 5 | He may / Not in my field
" My dearest customer! King Duncan has a stick and a small white ball! He hits it! | Then he looks for it! All day! He calls that a holiday!
! King Duncan wants to play on your potato field! He pays for every hole! May he? | He brings eighteen friends! They all have a stick! | What a pity! Then he does it from the hill! He does not aim well!
> yes 2 | b-9 | King Duncan has dug eighteen holes into the potato field. He put a small flag into each of them.
> no 1 | w-4 | King Duncan hits his ball from his own hill now. It has found three of our windows. He waves every time.

# special:founder:others-ship | ask | b-6 | m-1 b-2
@ ottoline | has others 9 | Send them / We stay here
" A letter from Queen Soraya of the Isle, sir. Her ship has stood on the sand for a year. | The buffet is still open. They wear the good clothes every night.
! The queen invites some of us to dinner. We should bring something hot. Do we send some people? | I tell them to use the small fork first, sir. | I write that we have a cold, sir. She will send us the menu.
> yes 3 | g14 m3 | Our people came back from the ship. They danced, they were sick, and Rufus has won something called bingo.
> no 2 | g-5 | Queen Soraya has sent us the bill for the dinner. She says that the table was reserved.

// ================================================================ Mo is ten
# special:founder:mo-ten | both | m-1 b-2 | m-3
@ mo | yes mo-4 7 | I tell you / I do not know it
" I am ten now. There was a cake. It was a potato with a hat. | You know how it ended. You said that you tell me when I am ten.
! So how did the world end? | Oh. That is a very small reason for such a big thing. | You said that you knew it. All right. Then we are two.
> yes 1 | m5 | Mo has told nobody. But today two men were shouting in the yard. Mo went and stood between them.
> no 1 | m1 | Mo wrote on the wall: THE KING DOES NOT KNOW IT. Under it somebody wrote: GOOD THAT HE SAYS SO.

# special:founder:mo-book | ask | g-8 | m-2
@ mo | after mo-4 10
" Ottoline writes down the numbers. Nobody writes down the rest. | What will the next ones do? They were not there!
! I want to write a book about us. I need paper, and Marla has some. Do you pay for it? | I begin with you! Were you always this big? | Then I write it on the wall. You are beside the stairs.
> yes 4 | m4 | The book of Mo has two pages. On the first one stands: it ended. On the second one: then there was soup.
> no 3 | b5 | People stand at the stairs and read the wall of Mo. They bring something to eat. It is a long wall.

// ================================================================ the brother
# special:founder:jonas-1 | ask | b-3 | m-2
@ jonas | has brother-home 5
" Is this the queue? I am Jonas. Ines is my sister. I went to get petrol. | There was a queue. I was the next one for eight months.
! I can stand, and I can wait. I would like to do that for you, in this hall. Do I get the work? | Good. I begin at the back. | I understand. Then I wait outside. I can do that, too.
> yes 2 | g12 | Jonas has made a queue before your chair, with a rope. People love it. Some have paid to be in front.
> no 2 | w-3 | Jonas waits before your door. There are nine people behind him now. They have lit a fire. Nobody knows what it is for.

# special:founder:jonas-2 | risk | b-7 | m-2
@ jonas | after jonas-1 4 | Go / Stay with us
" Is this the queue? Good. It is only a small thing. | I passed a shop on my way home. It was full, and nobody stood before it. That is not normal.
! The shop is two days from here. I need food, and the wheelbarrow. Do I go? | I come straight back. I know that I said that once. | Then I stay. She will be happy. She will not say it.
> yes 5 60% | b26 | Jonas is back. The wheelbarrow is full of tins. He was the only one there, and he waited all the same.
> yes 5 40% | p2 m2 | Jonas is back. The shop was empty. But two people were inside, and nobody had told them that they may come out.
> no 3 | b-4 | Somebody from the Hills has found the shop. They eat peaches over there. The wind comes from the Hills today.

# special:founder:ines-again | ask | w-5 | m-4
@ ines | yes jonas-2 1
" It is Ines. He has gone again. Only for a few days, he said. | I have heard that before.
! I want to light the fire on the tower until my brother is back. May I have the wood? | Thank you. This time I count the days. | Then I go up without it. I still know how that works.
> yes 1 | m2 | There is a fire on the tower again. This time she is not alone up there. Holt has brought her own chair.
> no 1 | w-5 | Ines has no wood for the fire. So all the others have brought her some. It was yours.

# special:founder:tower | ask | w-6 | m-4
@ holt | has ines-gone 3
" There is nobody on the tower any more, sire. It is dark up there. | I told her that eight months is a long time. I should not have said it.
! I want to light the fire, so that Ines finds the way back. May I? | I go up, sire. I take her blanket with me. | Then I stand up there without one, sire. She knows my yellow vest.
> yes 3 | p2 m7 | Holt kept the fire for three nights. Then two people came up the road, with one can. Ines said: only for a minute.
> no 5 | p1 m2 | Ines has come back alone. She has not found him. She asked who had stood on the tower. She had seen a yellow spot.
& brother-home | ines-home

# special:founder:ines-chair | ask | w-6 | m-3
@ ines | has ines-home 5
" It is Ines. I have found the petrol station. He was not there. | There is a chair before it. Somebody has scratched his name into it.
! I want to put a lamp and a fire beside my brother's chair. Do I get the wood? | Thank you. It is two days there. I know the way now. | Then I leave my coat on it. It is a good coat.
> yes 4 | p1 m8 | A man sat on the chair, beside the lamp. He had only gone to get water. He asked: is this the queue?
> no 4 | p1 m4 | A man came up the road in the coat of Ines. It was too small for him. He asked: is this the queue?
& brother-home | brother-home
`, `
// ================================================================ things that happen in a castle
# special:founder:potato-day | ask | b-6 | m-2 b-2
@ rufus | has first-bread 5 | We do that / Eat what you like
" BREAD! ALL THAT THEY WANT IS BREAD! | The potatoes lie in the cellar and LOOK AT ME! WITH ALL THEIR EYES!
! One day in the year we eat only potatoes! So that nobody forgets it! Do we do that? | POTATO DAY! I know thirty ways! ALL OF THEM ARE SOUP! | Then I eat one! ALONE! STANDING!
> yes 1 | m5 | It was potato day. Everybody ate, and nobody said a word. Then somebody asked for a second plate.
> no 2 | b8 m-1 | Nobody has looked after the potatoes. They have grown through the cellar door. One of them had almost reached the gate.

# special:founder:red-bottle | both | m4 b-1 | b2 m-4
@ rufus | day 9 | Everybody / I do
" I FOUND A BOTTLE! It is RED! It is from BEFORE! | You put it on potatoes! And then it was NOT POTATOES ANY MORE!
! There is one drop for each of us! Or you get it all, because you are the king! WHO GETS IT? | ONE DROP! LICK SLOWLY! | Then eat! We ALL! WATCH!
> yes 0 | - | Everybody had one red drop. Holt has kept hers. She looks at it on Sundays.
> no 1 | g-6 | You had the whole red bottle. Nobody said a word. Somebody has written the price on your chair.

# special:founder:rufus-voice | ask | g-13 | b-4
@ rufus | day 12 | Buy it / I cook today
" (Rufus opens his mouth. Nothing comes out.) | (He holds up a sign. It says: NO VOICE. NO SUPPER.)
! (He writes: MARLA HAS HONEY. IT HELPS. IT IS NOT CHEAP. Do you buy it for him?) | (He writes: THANK YOU. Then he makes the letters thicker.) | (He gives you his spoon. He sits down to watch.)
> yes 1 | m4 | SUPPER! They heard it as far as the Hills. We have never liked a word so much.
> no 1 | b-4 m-2 | You have cooked for everybody. People were very polite about it. The cat was not.

# special:founder:glasses | ask | g-14 | m-2
@ doctor | after teeth 4
" Good morning. I hold up a hand. How many fingers do you see? | You are the ninth today who says: it is a cow.
! Marla has a whole box of glasses, from Before. Everybody could see again. Do you pay for it? | Splendid. Nobody looks into a mirror today, please. | As you wish. The door is on the left. No. That is Holt.
> yes 1 | m3 b4 | Everybody can see again. Rufus has seen his kitchen for the first time. He has been cleaning since then.
> no 2 | b-6 | Rufus has put the soap into the soup. It was next to the cheese, and it looked friendly.

# special:founder:clock | both | w-4 m2 | m-3 b4
@ thimblewick | after dust 3 | Dig it out / We get up
" It is nothing, really, dear. Something rings under the floor, every morning at six. | I always say: good morning.
! It is an alarm clock from Before. Do we dig it out, or do we get up at six? | I need a saw, dear. And a pillow, for the clock. | Then good night, dear. It is almost six.
> yes 1 | b-4 | The clock is out. Nobody has woken up today. The hens have come to look for us.
> no 2 | g9 | Everybody gets up at six now. At nine all the work is done. Then we stand around and look at each other.

# special:founder:mirror | both | m-1 g4 | m-2
@ thimblewick | day 11 | Cover it / Leave it
" It is nothing, really, dear. I have washed the big mirror on the stairs. | Now they all stand before it. They have not seen themselves since that Tuesday.
! Some of them cry before the mirror. Shall I hang a sheet over it? | I take your sheet, dear. The other one is a flag. | Then I put a chair and a comb beside it, dear.
> yes 1 | b-4 | At night they lift the sheet, one after the other. In the morning everybody is tired and wants a second breakfast.
> no 2 | m5 | People comb their hair again. Holt found a leaf in hers. She thinks that it was there since that Tuesday.

# special:founder:winter | ask | m-1 g-9 | m-1 w-2
@ grizel | day 12
" And now the winter! It comes on foot, from the Snow! I give it four days! | I am wrong about the sun! I am NEVER wrong about the cold!
! Everybody needs a thick coat! I can make them out of all your curtains! May I? Back to you! | You will look like a theatre! Back to you! | Then we need a lot of wood! And a lot of luck! Back to you!
> yes 4 | m4 | The cold has come. We all look like a theatre, and nobody is cold. Holt is the red curtain.
> no 4 | w-9 | The cold has come. We have burned the beds, and then we did not know where to sleep.

# special:founder:flood | risk | w-9 | m-1 b2
@ grizel | after winter 6 | Build it / We stay dry
" And now the water! It comes from above! It comes for days! | My left knee says it! And my right knee says: listen to her!
! We should build a ship, in the yard, before it begins! Do I get the wood? Back to you! | The hens go first! In a queue! Back to you! | Then learn to swim! It is like walking, only wet! Back to you!
> yes 3 60% | b14 | The rain came for days. The potatoes sat in the ship and stayed dry. We sat on the roof.
> yes 3 40% | m3 | It rained for ten minutes. There is a ship in our yard. The children are looking for land.
> no 3 60% | b-9 | The rain came for days. The cellar is a lake now. The potatoes swim, and they do it badly.
> no 3 40% | m2 | It rained for ten minutes. Grizel stood in it and nodded.

# special:founder:holt-ticket | both | g-7 m3 | m-3
@ holt | after holt-lines 4
" You stand on my line, sire. It is the second time. | The first time I looked away. I did not sleep well after that.
! Everybody pays when he stands on a line. Do you pay the ticket, too? | Thank you, sire. Here is a paper. Do not do it again. | Then it is only paint, sire. I take off my hat.
> yes 1 | g11 | Everybody has heard that the king paid his ticket. Now they all pay theirs. Holt needs a second pocket.
> no 1 | g-6 | Nobody pays a ticket any more. Somebody has parked a cart in the hall. It stands across four lines.

# special:founder:statue-pipes | trap | w-3 m-1 | m1
@ bruna | after gate-doors 5 | Put it up / Please do not
" HA! Look at this! It is you! I made you out of pipes, from nine cars! | It has your nose! It also smokes!
! I want to put the statue up under your window! And it whistles in the wind! May I? | HA! Tonight there is wind! | HA! Then I sell you! Somebody always needs a king!
> yes 1 | m-3 | The king out of pipes whistles all night. It is always the same tone. Every dog in the country has answered.
> no 2 | g12 | Bruna has sold the king out of pipes to King Alder. He thinks that it is an oven. He is very happy with it.

# special:founder:car | both | b13 m-2 | m6 w-3
@ bruna | after stove 6, day 10 | Plough the field / One round each
" HA! One car still goes! I have found the last petrol! It lasts for eleven minutes! | And then never again!
! We can plough a field with the car! Or everybody gets one round through the yard! What do we do? | HA! I steer! You walk behind and look serious! | HA! Everybody gets in! The hens, too!
> yes 0 | - | The car ploughed the whole field. Then it stopped. Rufus closed its eyes.
> no 0 | - | Everybody had one round. Holt cried, and then she gave the car a parking ticket.

# special:founder:cat-3 | ask | m-1 g-3 | b-4 m-1
@ cat | after cat-1 7 | Leave it there / Take it back
" (Your crown is not on your head. It is under the table, and the cat lies in it.) | (Something in the crown makes very small noises.)
! (The cat needs your crown for some time. Do you leave it there?) | (It closes both eyes. You have been thanked.) | (You get the crown back. It is warm, and a bit wet.)
> yes 2 | b8 | Four kittens have climbed out of your crown. They went straight to the cellar. The mice have written their last letters.
> no 0 | - | The kittens sleep in the bread basket now. Nobody has the heart to take the bread out.

# special:founder:smoulder-mother | gift | m3 b-7 | m-3
@ smoulder | after smoulder-2 7, unless smoulder-sent | You may say it / I am busy
" My mother has written, little king. The letter has burned, but I know what is in it. | She asks if I have found any friends.
! My mother comes to visit me. May I tell her that you are my friend? | Thank you. She looks strict. She only eats sheep. | I understand. Then I tell her that you are very busy.
> yes 3 | g22 | The mother of Smoulder was here. She pinched your cheek. She left you a gold cup. It has melted a little.
> no 3 | w-7 | The mother of Smoulder came all the same. She sat down on the stable to wait for your friendship.
`);
