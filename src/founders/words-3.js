// The second season of the founders, when the place is a village or a town: the potatoes get sick, somebody answers in the box, and
// Ottoline finds her old ticket book. How a row is written stands at the top of founders.js.
foundersSay(`
// ================================================================ black spots: seven people know what helps
# special:founder:spots-1 | both | b-10 | m-4
@ rufus | day 21, rank 1 | Throw them away / Cook them
" THE POTATOES HAVE BLACK SPOTS! | I cut one open! It smelled like a wet dog! And I KNOW how a wet dog smells!
! Do I throw away all the potatoes with a spot? It is a lot! Or do I cook the spots, too? | I DO IT AT NIGHT! SO THAT THEY DO NOT SEE IT! | THEN I CALL IT PEPPER!
> yes 0 | - | Rufus has carried out the black potatoes. He took off his hat.
> no 1 | b-4 | Everybody has eaten the spots. Everybody has seen the ceiling from below.
& spots | spots

# special:founder:spots-doctor | both | b-13 m-1 | m-2
@ doctor | has spots 1, unless spots-over | Burn it / Wait
" Good morning. I have looked at the sick potatoes. They have so many eyes. | But not a single tooth. That makes it difficult.
! The illness sits in the ground. I would burn the whole field. Then it is gone. Do I burn it? | Splendid. Stand behind me, please. Further back. | Then we wait. The potatoes can do that very well.
> yes 0 | - | The field burned all night. It smelled like supper. Everybody cried, and was hungry.
> yes 4 | b11 | The ash was good for the ground. New plants have come up, and none of them has a spot.
> no 2 | b-9 | The black spots have reached the next field. They are faster than we can eat.
& spots-over | -

# special:founder:spots-grizel | tempt | m4 w-3 | m-1
@ grizel | has spots 2, unless spots-over | We dance / Nobody dances
" And now the weather for potatoes! Wet from below, and sad from above! | I have danced for rain before! One can also dance it AWAY!
! Everybody has to be in the field at midnight, in his underwear! Do we dance? Back to you! | At midnight! And bring a drum! | Then I dance alone! In all our underwear!
> yes 1 | b-7 | Everybody danced on the field at midnight. The spots are still there. The potatoes are flat now.
> no 1 | b-6 | Grizel danced alone. The black spots did not mind. They have brought friends.

# special:founder:spots-marla | risk | g-20 | m1
@ marla | has spots 3, unless spots-over
" My dearest customer! Your potatoes are sick! How sad! I have just the thing! | It is a powder from Before! On the box there is a field, and a man who smiles!
! One handful for every plant, and no spot comes back! Do you buy the powder? | You will LOVE it! Do not breathe in! | What a pity! Then I sell it to the Marsh!
> yes 3 60% | b17 | The powder has worked. There are no spots. There are also no snails, no flies, and no smell.
> yes 3 40% | b4 m-2 | The powder was for the laundry. When it rains, the field foams. But the spots are gone.
> no 2 | g-9 | The Marsh has fine potatoes now, thanks to a powder. They sell them to us. Marla brings them.
& spots-over | -

# special:founder:spots-rats | both | m-2 | g-3
@ thimblewick | has spots 4, has rats-here, unless spots-over | The cat goes up / The cat stays
" It is nothing, really, dear. The rats have sent a letter. It is about the black spots. | Their potatoes have none. They sort them, dear. We never did.
! The rats give us good potatoes to plant. But the cat has to leave the cellar. Do we do that? | I tell the cat, dear. I put on gloves first. | I write to them, dear. I say that the cat cannot read.
> yes 3 | b18 | The clean potatoes of the rats grow on our field. The cat sits on the stairs and looks at you.
> no 2 | b-7 | The rats have closed their half of the cellar. Ours has more spots than potatoes.
& spots-over | -

# special:founder:spots-walt | ask | b-6 w-3 | m-3
@ walt | has spots 3, unless spots-over | We all help / No time
" It is me, Walt. I am sorry about the black spots. I know them. | My father had them, too. He said nothing for a year.
! We have to pull out every plant by hand, and begin again. Does everybody help me? | Thank you. It is hard on the back, and good for the rest. | Then I begin alone. I am sorry about the noise.
> yes 4 | b16 m4 | We have pulled out everything and planted it again. It took four days. Now everybody knows everybody.
> no 2 | b-8 | Walt has cleaned his own row, alone. It is the only green one. It is a short row.
& spots-over | -

# special:founder:spots-end | both | b-7 | m-2 b4
@ ottoline | has spots-over 6 | Give them away / Keep them
" I have counted the new potatoes, sir. I have counted them three times. | Then I counted them once more, because it was nice.
! There are too many for the cellar, for the first time. Do we give the rest to the people on the road? | I write "gift" into the book, sir. I had to look up how. | Then we stack them on the stairs, sir. Mind your feet.
> yes 2 | p3 m2 | Some people ate our potatoes on the road. First they asked who we are. Then they asked for a bed.
> no 3 | b-10 | The cellar was too full. The potatoes at the bottom are soup now. It comes out under the door.
`, `
// ================================================================ somebody answers in the box
# special:founder:line-1 | both | w-4 m1 | m-2
@ mo | after radio-4 4 | We wait / Turn it off
" The box has answered! It is a woman! She says the same thing all day! | She says: you are number one in the queue. Please wait.
! We are number ONE! But the box needs a fire to stay warm, day and night. Do we wait? | I sit here! I do not even go to the toilet! | But we were number ONE.
> yes 2 | m3 | The woman in the box has said something new. She said: oh. Hello? Is there really somebody?
> no 1 | w-4 | Mo turned the box on again, under a blanket. It still said: please wait. The blanket is gone.
& line-open | -

# special:founder:line-again | ask | w-4 | m-3
@ mo | no line-1 4
" I have listened to the box in secret. Do not be angry. | We are still number one. I think that nobody else is waiting.
! The woman in the box says please wait, and nobody ever waits for her. May I wait, with a fire? | Thank you. I tell her that you said yes. | Then she is alone, and I know it. That is worse than before.
> yes 1 | m4 | The woman in the box has said something new. She said: oh. Hello? Is there really somebody?
> no 1 | w-5 | Mo has moved to the stable, with the box and a fire. We found the stable in the morning. Most of it.
& line-open | -

# special:founder:line-beryl | ask | b-8 | m-4
@ ines | has line-open 2, unless ines-gone | Go and get her / It is too far
" The woman in the box is called Beryl. She sits in a room with two hundred chairs. | On that Tuesday somebody told her: stay on the line. So she did.
! Beryl is alone there. I know the way, and I know how it is. Do you give me food for the road? | Thank you. I have told her to wait. She laughed. | Then I tell her that we are still here. Every evening.
> yes 5 | p2 m4 | Ines is back, and Beryl is with her. When you ask her something, she says: one moment, please.
> no 3 | w-4 | Ines talks to the woman in the box every evening. It takes long, and it takes a lot of fire.
& beryl | -

# special:founder:line-desk | ask | w-5 | m-2
@ ottoline | has beryl 4 | She gets it / No table
" Beryl wants to work, sir. She can do one thing, and she does it very well. | She tells everybody at the gate which number he has.
! The people like it. They stand straight now. Does she get a table and a bell? | I have a bell, sir. It was for the end of the museum. | I tell her, sir. She will say that she understands my anger.
> yes 3 | g13 m1 | Everybody has a number now, and nobody pushes. One man was number one. He has framed it.
> no 2 | g-7 | Beryl has no table. She told the merchants to wait on the line. They waited in the next town.

`, `
// ================================================================ nine tickets
# special:founder:ticket-1 | both | m-1 | m1
@ ottoline | day 26 | Tear it out / Leave it in
" I have kept something from you, sir. It is my ticket book. | On that Tuesday I sold nine tickets. But we were ten.
! One of us never bought one. I think that you know who it was. Shall I tear out the page? | It is done, sir. I counted the pages. There is one less. | Good, sir. I do not like holes in a book.
> yes 2 | m-2 | Somebody has found a burned page. Only the number nine is left on it. People look at each other now.
> no 2 | g5 | Mo has read the old ticket book. Mo counted to nine, and then to ten. Then Mo looked at you.

# special:founder:ticket-2 | both | m3 | m-2
@ mo | after ticket-1 4 | I brought the potatoes / I have lost it
" There were nine tickets on that Tuesday. I have asked everybody. | They all still have theirs. Rufus has eaten his.
! Where is your ticket? | Then you were the man with the van! At the BACK door! | All right. I help you look. I look for as long as you want.
> yes 1 | g-6 | Now everybody knows that the king drove the potato van. They have painted it on the flag.
> no 2 | w-5 | Mo has looked for your ticket everywhere: behind the stove, under the floor, and in the floor.
& van | -

# special:founder:ticket-walt | gift | g12 | m-1
@ walt | has van 3 | Take it / Keep it, Walt
" It is me, Walt. I know you now. You drove the potatoes for me. You were always late. | On that Tuesday you were on time. I am sorry.
! I never paid you for that day. I have it here, in an envelope. Do you want it? | Please count it. My father always said: count it. | Oh. Then I must think of something else.
> yes 0 | - | You have your wages for that Tuesday. The envelope hangs beside the crown.
> no 1 | b12 m2 | Walt has left a sack at the back door. He rang two times, as you always did.

# special:founder:ticket-rufus | both | m4 b-3 | m-2
@ rufus | has van 6 | I come to your table / I stay in my chair
" WHO STOOD AT THE BACK DOOR ON THAT TUESDAY? I DID! | I SHOUTED AT YOU! You were on time, and I shouted! Because I had practised it!
! I never said that I am sorry! I say it with a potato! Do you eat at OUR table tonight? | SIT ANYWHERE! NOT THERE! THAT IS MO'S! | THEN I CARRY IT UP! IT GETS COLD ON THE STAIRS!
> yes 0 | - | You ate at the long table. Somebody passed you the salt. Nobody stood up.
> no 0 | b-4 | Rufus carried your supper up the stairs. He fell on the last one. He said nothing.
`, `
// ================================================================ that Tuesday comes round again
# special:founder:year-1 | both | b-7 w-3 m2 | m-1
@ ottoline | day 33, rank 1 | We celebrate / We are quiet
" On Tuesday it is a year ago, sir. I looked it up, and then I closed the book. | The people ask what one does on such a day.
! Do we celebrate that we are here? Or are we quiet, for all those who are not? | Then I ask for music, sir. Not too loud. | Then I put away the bell, sir.
> yes 1 | m5 p2 | There was music on that day. In the middle of a song everybody stopped. Then the song went on.
> no 1 | m5 | Nobody spoke for a whole day. In the evening they told each other names, until the fire was out.
& year | year

# special:founder:year-loft | tempt | g-15 m3 | m-1
@ loft | day 31, unless year | Buy them / No hats
" Loft and Sons, sire! What a week! Soon it is a year without the world! | I have candles. I have flags. I have a cake that only looks like one.
! One cannot be sad without a hat, sire, and one cannot dance without one. Do you buy hats for everybody? | They only come in one size. It is a very happy size. | Then I sell them at the gate. I do not mention you. Not by name.
> yes 2 | m-2 | The hats have come. They have a propeller. The people wear them, and they do not look at each other.
> no 2 | g-7 | Mr. Loft has sold hats at the gate. He told everybody that the king pays half.

# special:founder:year-mo | both | m-1 | m2 b-3
@ mo | has year 2 | It was better / It is better now
" Everybody was strange on that day. Holt gave me her whistle. Then she wanted it back. | I was not there when it ended. I only came after it.
! Was it better Before? | Then I go there. I pack my bag. | Really? Even with so many potatoes?
> yes 1 | w-5 | Mo packed a bag and went to Before. Mo came back for supper. The gate stood open all day.
> no 1 | g8 | You said that it is better now. Mo has told it to everybody. Some of them had to sit down.
`, `
// ================================================================ Holt, Bruna, and a barrier
# special:founder:holt-day | ask | g-7 | m-2
@ thimblewick | day 23, rank 1
" It is nothing, really, dear. Captain Holt has sat down. | She sits on the wall, and she talks to a barrier. There is no barrier, dear.
! Captain Holt has had no free day since that Tuesday. Do you give her one, and pay somebody for the gate? | I tell her that it is an order, dear. Otherwise she does not go. | Then I bring her some tea, dear. And one for the barrier.
> yes 1 | m4 | Captain Holt had a free day. She stood at the gate and watched somebody else do it. She made notes.
> no 1 | b-7 | Captain Holt fell asleep on her feet. The gate was open all night. A cow came in, and hams went out.

# special:founder:holt-bruna | ask | g-8 | m1
@ bruna | after holt-day 3
" HA! I have made something for Holt! It goes up! It goes down! | It is a BARRIER! Nobody may tell her that it is from me!
! I put it up at her gate tonight! It still has to be red and white! Do you pay for the paint? | HA! I tell her that it grew there! | Then I find red somewhere! You have a lot of red!
> yes 1 | m4 | There is a barrier at the gate. Holt opened and closed it until midnight. She asks everybody who made it.
> no 1 | g-6 | There is a barrier at the gate. Holt loves it. The red comes from your robe.
& barrier | barrier

# special:founder:holt-knows | ask | g-4 | m-2
@ holt | has barrier 4 | Go, Holt / Stay at the gate
" Somebody has given me a barrier, sire. I have asked everybody. They all looked at Bruna. | Bruna looked at the floor. The floor knew nothing.
! I want to invite her to supper. One does not do that on duty. May I leave the gate for an hour? | One hour, sire. I have drawn a line around it. | Yes, sire. The gate is also nice.
> yes 1 | m6 | Holt and Bruna have had supper. They talked about hinges. They are still talking about them.
> no 1 | b-5 m3 | Holt stayed at the gate. So Bruna carried a table there. They have eaten your supper, too.
`, `
// ================================================================ the museum opens again
# special:founder:museum-1 | ask | w-5 g-4 | m-2
@ ottoline | day 24, rank 1
" There were visitors at the gate, sir. They asked what it costs to get in. | I had not heard that sentence for a year. I had to hold on to the table.
! I could open the museum again, with the things from Before. I need shelves. Shall I? | I still have my little window, sir. I have dusted it every day. | I told them that we are closed, sir. They asked until when.
> yes 3 | g15 | The museum is open. The visitors stand in front of a hair dryer and take off their hats.
> no 2 | b-6 | There is no museum. So the visitors looked at Rufus. He gave them soup until they left.
& museum | -

# special:founder:museum-mo | both | m2 | g3
@ mo | has museum 4 | It knew everything / It was a mirror
" I am the guide in the museum! I know everything! | This is an iron. Before, the clothes were angry, and one had to calm them down.
! The visitors ask about the small black window. What was it for? | It knew everything? Then why did it not say anything? | A mirror! For your face, and always with you! That is sad.
> yes 2 | g-6 | The visitors have asked the black window how one gets rich. It did not answer. They want their money back.
> no 2 | g9 | The visitors look into the black window for a long time. They see themselves, and they pay again.

# special:founder:museum-loft | tempt | g17 m-1 | m1
@ loft | has museum 8 | I stand still / Never
" Soft, sire. No. Loft. I mix them up myself. | What a museum! What shelves! But something is missing in the middle!
! The last king of the old world, stuffed! You only have to stand still, on Sundays. Do you do it? | Do not blink, sire. They pay more when you do not blink. | Then I find another king. It is not a rare thing any more.
> yes 2 | m-3 | You stood in the museum for a whole day. A child said that you do not look real. Its mother said: hush.
> no 2 | g-7 | There is a king in the museum now. It is the cat, with your crown on. It bites, and you pay the plasters.
`, `
// ================================================================ single things, and people who learn something
# special:founder:rufus-letter | both | m-3 g6 | m2
@ rufus | day 20, rank 1 | Go, Rufus / You stay here
" A LETTER! From the queen with the SHIP! She wants a COOK! | They have PANS there! With LIDS!
! I could go! I could also stay! I do not know! DO YOU LET ME GO? | I GO! I DO NOT LOOK BACK! I LOOK BACK NOW! | GOOD! I HAVE ALREADY UNPACKED!
> yes 1 | b8 m4 | Rufus is back already. On the ship they told him not to shout. He has brought the lids.
> no 1 | b-7 | Rufus has stayed. He cooked three suppers in one evening, and he cried into all of them.

# special:founder:grizel-tuesday | risk | b-10 m-2 | m-2
@ grizel | day 28, rank 1 | Into the cellar / We stay up here
" And now a warning! I feel it in both knees! On Tuesday it ENDS AGAIN! | The last time I said sun! I do not make that mistake twice!
! Everybody has to go into the cellar, with food for a week! Do we do it? Back to you! | Bring a pillow! And bring somebody whom you like! | Then I sit down there alone! With everything that I can carry!
> yes 3 | m6 | The world has not ended. We sat in the cellar and sang. Grizel was wrong again, and everybody hugged her.
> no 3 | w-9 | The world has not ended. But a storm has taken the roof of the stable. Grizel says that it was close.

# special:founder:grizel-sorry | ask | m2 | m-3
@ grizel | after grizel-tuesday 6
" I want to say something, and I say it without shouting. | I was wrong on the biggest day of all. Since then I say everything a bit louder.
! May I do the weather again, every evening? Only small weather. I have stopped with the world. | Thank you. Tomorrow: clouds. Just clouds. | Then I only tell it to my hens. They look up, too.
> yes 2 | b9 | Grizel said rain, and it rained. The field is happy. Grizel had to sit down for a moment.
> no 2 | b-8 | Hail has hit the field. Grizel knew it. She told it to her hens, and they sat under a roof.

# special:founder:spoon-child | both | m3 b-3 | m-2
@ rufus | after baby-2 9 | It may help you / It is too small
" THE SMALL ONE CAN WALK! It walked to ME! Past EVERYBODY! | Then it took my ladle! It does not give it back!
! I want to show it how to cook! It is ONE! May it help me in the kitchen? | IT GETS A HAT! A VERY SMALL HAT! | THEN IT WAITS! IT IS NOT GOOD AT WAITING!
> yes 2 | b7 | The small one has thrown an onion into the soup. Nobody had thought of that before.
> no 1 | b-6 | The small one has cooked in the yard. It was mud, with all our onions. Two people have tried it.

# special:founder:hazel-long | both | w-6 | m-2
@ hazel | after bear 12, rank 1 | It stays / It goes
" Hazel. The bear has brought somebody. It is yellow, with spots, and it is very long. | It eats the trees from above. I do not know how I feel about that.
! It is also from the zoo, and it has nobody. Does the long animal stay? | I tell it. I need a ladder for that. | I tell it. It will not hear me. It is far up.
> yes 3 | g14 m2 | People come from far away to see the long animal. It looks into their bedrooms. They wave.
> no 2 | w-9 | The long animal did not hear your no. It was too far down. It has eaten the roof of the stable.

# special:founder:jonas-bench | ask | w-6 | m-3
@ jonas | after jonas-1 9
" Is this the queue? I only ask because it goes around the castle now. | I know something about queues. It is not the waiting that hurts. It is the knees.
! I want to build a very long bench, for everybody who waits. Do you give me the wood? | I sit down last. That is my rule. | Then they stand. One gets used to it. I got used to it.
> yes 2 | m3 g8 | There is a bench for the queue. Number four and number five got to know each other there. They marry soon.
> no 2 | g-7 | The people in the queue sit on the floor. A merchant fell over them, with all his plates. They were your plates.

# special:founder:marla-end | both | b-7 | m-2
@ marla | day 35, rank 1 | Sell our potatoes / I have nothing
" My dearest... no. Today I sell nothing. | I have sold everything from Before. Yesterday I sold the last button.
! I do not know who I am when I have nothing to sell. Do you have something for me? | POTATOES? Give me one minute. I find the words. | No, no. I understand. I just stand here for a bit.
> yes 3 | g22 | Marla sells our potatoes on the road. She calls them: apples of the earth, picked by a king.
> no 2 | g-10 | Marla has sold your front door. She has sold it two times. She is feeling much better.

# special:founder:thimble-key | risk | m-1 | m-1 w-3
@ thimblewick | day 25, rank 1 | Open it / Leave it shut
" This time it is something, dear. | I have a key for a door in the cellar. I have never cleaned behind it.
! They always told me not to open that door. Now nobody is left who could tell me. Shall I open it? | I take the small broom, dear. One should not go in there with a big one. | Then I clean around it, dear. As always. But now I look at it.
> yes 1 60% | g16 b6 | Behind the door there was a bed, a lamp, and food for a year. Somebody was ready. He was not there on that Tuesday.
> yes 1 40% | m-2 g4 | Behind the door there was another broom. It is newer than hers. She has not spoken all day.
> no 2 | w-4 | Nobody opened the door, but everybody has put his ear to it. Now it has fallen in. There was a wall behind it.

# special:founder:kittens | both | w-4 m4 | m-2
@ cat | after cat-3 7 | They all stay / They go
" (Five small cats come in, in a row. The grey cat walks behind them.) | (It looks as if it counts.)
! (It puts the smallest one on your knee. The others look at the curtains. May they all stay?) | (Five small cats lie on your cloak. You cannot stand up any more.) | (The grey cat takes them back, one by one. It looks at you every time.)
> yes 4 | b7 | There is not one mouse left in the castle. There is also not one curtain.
> no 1 | b-7 | The small cats have moved into the pantry. They live between the hams. There are fewer hams now.

# special:founder:sign-2 | ask | w-4 | m-2
@ holt | yes gate-sign 9
" The man with the sign has a new one, sire. It says: THE END WAS NEAR. | He asked if somebody could check how one writes it.
! The man wants to write signs for the whole town. But he only knows sad words. May he? | I tell him, sire. He said: it will not last. He was happy. | I tell him, sire. He knew it. He has a sign for it.
> yes 3 | m3 g6 | There are signs on all the houses now. The well says: DEEP. The inn says: IT WILL PASS. People like it.
> no 2 | m-2 g-3 | The man with the sign has written about you. It is only one word. It is on all the walls.

# special:founder:doctor-book | both | m-1 | m1
@ doctor | day 22, rank 1 | Begin with me / Not with me
" Good morning. I have found a book about the whole body. | I had no idea. There is so much below the teeth.
! I need somebody to practise on. He must be healthy, and he must sit still. May I begin with you? | Splendid. Say aah. No, sorry. That is the other end. | A pity. Then I ask Captain Holt. She never moves.
> yes 1 | m4 | The doctor has listened to the king for an hour. Something knocks in there, he says. He wants to know who it is.
> no 1 | g-7 | The doctor has practised on Captain Holt, without asking. She has arrested him. Then she needed him.

# special:founder:doctor-house | ask | w-7 g-6 | m-2
@ doctor | after doctor-book 8
" Good morning. I can do it now. I have sewn a farmer together. | He can bend his arm in both directions.
! Sick people come to us from all the villages. I need beds for them. Do I get a house? | Splendid. I hang a big tooth over the door. | Then they lie in the corridor. Please step over them. Not on them.
> yes 4 | p5 g5 | The doctor has a house with clean beds. People came to get well. Then they were well, and they stayed.
> no 3 | b-8 | There were no beds for the sick. So they lay down in the kitchen, beside the soup. Then in the soup.
`);
