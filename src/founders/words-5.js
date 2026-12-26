// The fourth season of the founders: somebody has more potatoes than the king, a cart with salt does not come back, the mill is a
// merry-go-round, a letter goes to the wrong queen, and a merchant is not sure. How a row is written stands at the top of founders.js.
foundersSay(`
// ================================================================ the mill is a merry-go-round. Whoever waits with a repair pays more for the next one
# special:founder:round-1 | ask | w-9 | m-2
@ bruna | has first-bread 5 | Build it / Do not build it
! HA! A merry-go-round can grind our flour, because the children never want to get off! Do I get wood to build it? | HA! So many horses, and not one of them eats! | HA! Then Rufus goes on turning! He has one very strong arm now!
> yes 3 | b13 m2 | The children ride on the merry-go-round, and flour comes out at the bottom. Nobody has to call them to work.
> no 2 | b-6 | Rufus grinds the flour by hand. There are small stones in the bread. Doctor Pull has never been so happy.
& round | -

# special:founder:round-mo | ask | w-7 | m-3
@ mo | no round-1 4 | You get it / No
! Bruna's wooden horse does not turn, because she got no wood. I sat on it all day. Does she get some now? | I know already which horse is mine! | Then we push. My horse is called Stay.
> yes 3 | b13 m2 | The merry-go-round turns, and flour comes out at the bottom. The queue of the children is longer than yours.
> no 2 | w-6 | The children race with the wooden horses, down the stairs. The horses are fine. The stairs are not.
& round | -

# special:founder:round-2 | ask | b-4 | m-1
@ mo | has round 5 | It gets some / Let it sing
! The merry-go-round is dry, so it screams IIIK all day. Fat from the kitchen makes it quiet. Does it get some? | I rub it in! I only lick my fingers at the end! | All right. IIIK is my best word.
> yes 4 | b9 | The merry-go-round is quiet, and the flour is fine. Now Mo says IIIK, so that nobody forgets it.
> no 1 | m-2 | The merry-go-round says IIIK all day long. The hens have learned it. They say it at night.
& round-well | round-ill

# special:founder:round-3 | ask | w-7 | m-1 b-3
@ rufus | has round-ill 4 | Repair it / It still turns
! THE WHITE HORSE FELL INTO THE FLOUR! THE OTHERS ARE LOOSE, TOO! DO I GET WOOD, BEFORE WE BAKE ONE? | I HOLD THE HORSES! BRUNA HITS THE REST! | THEN I BAKE AROUND THE HORSES!
> yes 3 | b10 m1 | The merry-go-round is whole again. The white horse looks the other way now. It has seen enough.
> no 2 | b-8 | Three horses lie beside the merry-go-round. It turns a bit to the left now, and so does the bread.
& round-well | round-bad

# special:founder:round-4 | ask | w-11 g-7 | m-2
@ bruna | has round-bad 4 | Build it new / One more round
! HA! The merry-go-round runs backwards now! The flour comes out as wheat! Do you pay, so that I build it new? | HA! Everybody off! The horses, too! | HA! Then hold on to your hat!
> yes 4 | b14 m2 | Bruna has built the merry-go-round again. Some screws were left over. She has put them into your hand, and closed it.
> no 2 | b-9 m-2 | The merry-go-round has come loose. It rolled out of the gate, down the road, and into the Hills. It played music.
& round-well | round-away

# special:founder:round-5 | both | g-16 | m-3 w5
@ ottoline | has round-away 4 | Buy it back / He can keep it
! Our merry-go-round rolled away, sir, into King Duncan's golf club. Now he wants gold for it. Do we buy it back? | He asks if he may ride it once more before, sir. Alone. | I write that he should hold on tight, sir.
> yes 3 | b12 m3 | The merry-go-round is home again. King Duncan has brought it himself. He sat on the white horse, all the way.
> no 3 | b-8 | Rufus grinds by hand again. On Sundays the children walk to the Hills to ride. They pay with our bread.
& round-well | -

# special:founder:round-end | both | b8 m-1 | m1
@ mo | has round-well 9 | They may ride / It is ours
! Children from the Marsh want to ride, but they have no gold. So they brought wheat, and a frog. May they? | They get the white horse. Now it is the brown horse. | I tell them. I do not tell the frog.
> yes 3 | p2 | Two families from the Marsh have stayed here. Their children did not want to get off the horses.
> no 2 | b-6 m-2 | The children from the Marsh sat on the wall and watched. Then ours got off, and sat down beside them.
`, `
// ================================================================ the salt cart. What has happened to it is true from the first day on, and the horse shows it
# special:founder:cart-1 | both | b-9 | m-2
@ ottoline | day 36, rank 1 | Send the cart / We need no salt
! We have no salt left, sir, but they have some in the Snow. May Tobit take a cart of potatoes and swap them? | He knows the way, sir. The horse knows it better. | Then Rufus cries into the pot, sir. That helps a little.
> yes 0 | - | Tobit has left with the cart, to get salt. He waved until the hill. The horse did not.
> no 1 | g-9 | The soup was so bad that the people have sent Tobit for salt. They gave him your cart, and your gold.
& cart-gone | cart-gone

# special:founder:cart-mud | both | b-5 w-2 | m-1
@ holt | has cart-gone 4, truth cart 1/2 | Send help / Arrest him
! Only Tobit's horse came back, sire, and it is muddy to the belly. Do I send him help, or do I arrest him? | Hazel brings him soup, sire. The horse goes first. | I go myself, sire. I have cleaned my whistle for it.
> yes 2 | b13 m3 | Tobit sat in a ditch for days. He sat on the salt, to keep it dry. Hazel pulled him out. He asked if he was late.
> no 3 | b9 m-3 | Tobit sat in a ditch for days, and he had kept the salt dry. Holt has arrested him. Nobody talked at supper.
& tobit-saved | tobit-cold

# special:founder:cart-ball | both | b-5 w-2 | m-1
@ holt | has cart-gone 4, truth cart 2/2 | Send help / Arrest him
! Only Tobit's horse came back, sire, with a golf ball in its ear. Do I send him help, or do I arrest him? | Hazel brings him soup, sire. The horse is tired from dancing. | I go myself, sire. I have cleaned my whistle for it.
> yes 2 | g-9 m-1 | Hazel found Tobit at King Duncan's golf club, in new shoes. He thanked us for the soup. He has sold the pot.
> no 3 | b9 g8 | Holt found Tobit at King Duncan's golf club, in new shoes. She whistled once. We have the salt, and the shoes.
& tobit-rich | tobit-caught

# special:founder:cart-wages | ask | g-10 | m-3
@ ottoline | has tobit-saved 4 | Pay him / No
! Tobit fell into a ditch and sat there for days, sir. He calls that work. Do we pay him for it? | He says that it was a good ditch, sir. | I tell him that only the king gets gold for sitting, sir.
> yes 4 | b12 m1 | Tobit drives again, and he brings us salt every week. When he passes the ditch, he takes off his hat.
> no 3 | b-8 | Tobit drives for King Hugo of the Snow now. He waves when he goes past with the salt. He does not stop.

# special:founder:cart-sorry | both | m2 g-4 | m-3
@ holt | has tobit-cold 3 | I say it / You say it
! I arrested Tobit, sire, but he was only stuck in a ditch. So somebody must say sorry. Do you do it, or do I? | Short and loud, sire. Like a whistle. | I have never done that, sire. Does one salute?
> yes 2 | b11 | You said sorry to Tobit. He did not know where to look. Now he brings us his salt before all the others.
> no 2 | b5 m2 | Holt said sorry to Tobit. It took her all morning. He gave her a small bag of salt, and she saluted it.

# special:founder:cart-sacks | tempt | g-13 b10 | b-4 m1
@ marla | has tobit-rich 4 | Buy the salt / Never
! My dearest customer! I found fine salt! Your name is on the sacks, so you must like it! Do you buy it? | You get the sacks for nothing! They are yours! | Then the soup stays sad! Business is business!
> yes 2 | m-2 | Everybody has seen your name on the sacks of Marla. They have salt in the soup now, and they look at you while they eat.
> no 2 | g12 | Tobit has come back, without his shoes. He has lost at golf. He gave you what was left, and it was in his hat.

# special:founder:cart-cell | risk | g-8 | b-3 m1
@ ottoline | has tobit-caught 4 | Let him sell / He stays in
! Tobit sold me a blanket from his cell, sir, and it was ours. He is good at this. Shall he sell our potatoes? | I give him a tie, sir. Holt gives him a long look. | Then he stays in there, sir. He has rented out his window.
> yes 4 60% | g27 | Tobit has sold our potatoes to King Duncan, as golf balls. He brought back all the gold. He was surprised himself.
> yes 4 40% | g-9 b-5 | Tobit has sold the potatoes, the cart, and the horse. The horse came back alone. It had been combed.
> no 3 | g8 | Tobit is out. He has sold his cell to a man who likes it quiet. Ottoline got a share, and wrote it down twice.
`, `
// ================================================================ two merchants: one smiles, and one is not sure
# special:founder:seller-1 | both | g-9 | g-9
@ holt | day 38, rank 1 | The smile / The maybe
! Two merchants sell seeds, sire. One smiles and promises everything. One only says: maybe. From whom do we buy? | He shook my hand for a long time, sire. I have counted my fingers. | He asked if I am sure, sire. I said: maybe.
> yes 4 | b-9 m-1 | The seeds of the smiling merchant have not come up. They are small stones. He had painted them, very nicely.
> no 5 | b14 g4 | Half of the seeds have come up, as he had said. So Mr. Maybe has come back, and gave us half of the gold.
& smile-seeds | maybe-seeds

# special:founder:seller-field | ask | b-5 | m-1
@ holt | has smile-seeds 6 | He may try / Send him on
! Mr. Maybe saw our field of stones, sire. He thinks that something could grow there. Maybe. Do we let him try? | He said that he tries, sire. I have never heard that from a merchant. | He nodded, sire. He had thought so.
> yes 4 | b15 | Mr. Maybe sat in our field for days, and talked to the ground. It is green now. He says that it was the rain.
> no 3 | b-6 | Our field is still full of painted stones. In the Woods everything is green. Mr. Maybe is there. He does not know why.
& maybe-here | -

# special:founder:seller-loan | ask | g-15 | m-1
@ ottoline | has maybe-seeds 6 | Lend it to him / No
! Mr. Maybe wants to borrow gold for a donkey, sir. I asked if he pays it back. He said: maybe. Do we lend it? | He looked very worried, sir. The others never do. | He would not lend it to himself, either, sir. He told me.
> yes 6 | g25 m1 | Mr. Maybe has paid everything back, and some more. He was not sure about the sum, he said. He had not slept.
> no 3 | b-7 | King Duncan has lent Mr. Maybe the gold. Now the best seeds grow in the Hills. Maybe all of them.
& maybe-here | maybe-here

# special:founder:seller-copy | trap | g-14 | m1
@ holt | has maybe-here 5 | Buy it / Send him away
! Another Mr. Maybe is here, sire, but this one smiles. He sells a stick that finds gold. Maybe. Do we buy it? | He thanked me with both hands, sire. I miss a button. | I looked at him until he stopped smiling, sire. It took a while.
> yes 2 | g-9 | The stick has found gold. It was the gold in your chest. Now the stick is gone, and the gold went with it.
> no 2 | g11 | The false Mr. Maybe ran down the hill, and lost his bag. There were painted stones in it, and other people's gold.
`, `
// ================================================================ who has the most potatoes is the king
# special:founder:seed-1 | both | b-9 m2 | b3 m-3
@ ottoline | day 40, rank 1 | They get them / They stay here
! The people gave us their potatoes, sir. Now they want them back, for their own gardens. Do they get them? | Everybody says that his was the big one, sir. | I tell them, sir. Through the door.
> yes 3 | b6 m1 | There is a small garden behind every house now. In the evening people stand in them, and say nothing.
> no 2 | b-8 | People have taken their potatoes back at night. Everybody took only his own. The names were on them.
& seeds-out | seeds-out

# special:founder:seed-2 | tempt | g26 | b-3 m1
@ marla | has seeds-out 3 | You may / Not at my gate
! My dearest customer! Everybody has potatoes, but nobody has gold! I buy, and we share! May I do it at your gate? | I weigh them with love! And with my thumb! | Then I go from door to door! I have such good shoes!
> yes 2 | b-6 m-1 | Marla has bought every potato in the town. People have coins in their pockets now, and nothing in the pot.
> no 3 | b-5 | Marla went from door to door, and she cried a little at each one. Everybody has sold her his potatoes.
& marla-many | marla-many

# special:founder:crown-1 | both | m2 | m-2
@ ottoline | has marla-many 3 | Tell them / Say nothing
! An old rule, sir: who has the most potatoes is the king. I counted twice. It is Marla. Do I tell the people? | I sit down before I say it, sir. | Then I close the book, sir. It has never been so heavy.
> yes 1 | m-1 | Ottoline has read the old rule aloud. Everybody looked at Marla. Marla looked at your crown.
> no 1 | g-7 | You said nothing. Then Marla found the old rule. She sells copies of it. You have bought one, too.
& rule | rule

# special:founder:crown-holt | both | b-3 m2 | m-1
@ holt | has rule 1, unless crown-safe | Weigh them / Do not weigh
! Marla has more potatoes, sire, but ours are bigger. May I weigh them all, in front of everybody? | I need a very long plank, sire. And nobody may breathe. | Then she is ahead, sire. By a bucket.
> yes 1 | m1 | We have weighed all the potatoes. You were ahead. Then the cat got down from our side.
> no 2 | g-6 | Marla has weighed the potatoes herself, with her thumb. She is ahead by a cow now. Whoever watched had to pay.

# special:founder:crown-marla | ask | g-24 | m-3
@ marla | has rule 2, unless crown-safe | I buy it / Then you rule
! My dearest SUBJECT! I have the most potatoes, so I have your crown! But I also have a price! Do you buy it back? | A bargain! It had only one owner! And me! | Then I rule! I begin after lunch!
> yes 1 | m3 | You have bought your own crown. It came in a bag, with a ribbon. Marla says that you can bring it back within a week.
> no 3 | g-9 m-1 | Queen Marla rules. Whoever comes in pays, whoever goes out pays, and whoever stays pays, too. You have stayed.
& crown-safe | -

# special:founder:crown-rufus | both | g-6 m-1 | b-3
@ rufus | has rule 4, unless crown-safe | Tell her that / Say nothing
! MARLA HAS ALL THE POTATOES! BUT A NEW QUEEN MUST GIVE SUPPER TO EVERYBODY! I MADE THAT UP! DO WE TELL HER? | I BOW WHEN I SAY IT! I HAVE PRACTISED! | THEN SHE SITS ON HER POTATOES! LIKE A HEN!
> yes 2 | b14 m3 | Queen Marla gave supper to the whole town. Now you have the most potatoes again. She counted until noon.
> no 2 | b-7 | Marla sits on her potatoes and sells them one by one. Nobody can pay for a whole soup any more.
& crown-safe | -

# special:founder:crown-rats | ask | b-7 | m-1
@ thimblewick | has rule 3, has rats-here, unless crown-safe | We borrow them / We do not
! If the rats lend us their potatoes, dear, you have more than Marla. They only want cheese for it. Shall we? | I carry them over, dear. To be honest, they walk by themselves. | I tell their king, dear. He only wanted to help.
> yes 1 | m4 | For one night you had the most potatoes. Then a long row of rats came, and each of them took one home.
> no 2 | b-7 | The king of the rats is hurt. He has divided the cellar again. Our half is a third now.
& crown-safe | -

# special:founder:crown-last | both | m1 g-5 | m-1
@ marla | has rule 9, unless crown-safe | I take it back / You keep it
! Being the queen is terrible! Everybody wants something, and nobody BUYS! Do you take your crown back? | I give it to you for nothing! I have never said that before! | Then the scarecrow gets it! He is very good at standing!
> yes 1 | b13 m2 | Marla has carried all her potatoes into your cellar. She did it at night, so that nobody sees how nice she is.
> no 2 | b-6 m1 | The scarecrow was the king for a day. He said nothing, and people liked that. Then a bird brought you the crown.
& crown-safe | crown-safe

# special:founder:crown-mo | ask | b-14 m4 | m-3
@ mo | has crown-safe 3 | Change the word / Leave the rule
! Marla was queen, because she HAD the most. I think the king is who GIVES the most. May I write that down? | In ink! Now we have to do it, too! | Then it stays a sad rule. It can only count.
> yes 1 | b6 m2 | You have given everybody a potato. Marla gave one, too. She held it for a long time before.
> no 2 | m-1 | The old rule stays. Somebody has written under it: and what if he eats them all alone?

# special:founder:crown-hungry | both | m3 | m-4
@ holt | has crown-safe 3, low bread 14 | Open the cellar / Keep it shut
! The people have empty plates, sire, so they think that you hide potatoes. Do I let them look into the cellar? | One after the other, sire. And mind the step. | Then I stand in front of it, sire. I try to look full.
> yes 1 | b12 | Everybody has seen your empty cellar. In the morning a carrot lay in it. Then an egg. Then a ham.
> no 2 | w-7 p-1 | Somebody broke the cellar door at night, and looked in for a long time. One of us has left without a word.
`, `
// ================================================================ two letters, and only one of them is for us
# special:founder:letters-1 | both | g-3 m1 | b-3 m1
@ holt | day 42, rank 1 | The thick one / The thin one
! Two letters came, sire, but the rain ate the names. One is ours. Do we keep the thick one, or the thin one? | We keep the thick one, sire. The Marsh gets the thin one. | We keep the thin one, sire. The Marsh gets the thick one.
> yes 0 | - | The thick letter is not for you. It begins with the words: my wild swan!
> no 0 | - | The thin letter is a bill. King Duncan wants gold, because of a ball.
& love-letter | ball-bill

# special:founder:letters-swan | both | b-5 m1 | m-2
@ ottoline | has love-letter 1 | Take it to her / Keep it
! This love letter is not for you, sir. It is for Queen Sybil. I read it twice, to be sure. Does she get it? | I have dried it, sir. I held it very near to the fire. | I put it with the bills, sir. It does not feel at home there.
> yes 3 | g14 | Queen Sybil has read her letter in the bath, and went under for a moment. She has sent us a gold spoon.
> no 3 | g-8 | King Duncan stands on his hill and waves at the Marsh, day and night. Our merchants wave back, and drive into the river.
& duncan-loves | duncan-loves

# special:founder:letters-ball | both | g-8 | m1
@ ottoline | has ball-bill 1 | Pay for it / Not one coin
! King Duncan hit a golf ball through our window, sir. He sends a bill, for the ball. Do we pay it? | I put the broken glass into the envelope, sir. By accident. | I write that the window sends him its best wishes, sir.
> yes 4 | g15 | King Duncan is ashamed, and he has paid for the window. He is in love, he writes, and then he cannot aim.
> no 3 | w-7 | King Duncan has hit two more of our windows. His messenger says that he is in love, and then he cannot aim.
& duncan-loves | duncan-loves

# special:founder:letters-words | both | g5 m-1 | b-3 m2
@ holt | has duncan-loves 5 | Ottoline / Rufus
! King Duncan writes a love letter, sire, but he is stuck after: Dear. Who helps him, Ottoline or Rufus? | She has sharpened three pencils, sire. | He is shouting it already, sire. One can hear it in the Marsh.
> yes 3 | g12 | Queen Sybil has got the letter. It says: I have counted you. You are one. She had to sit down.
> no 3 | b11 | Queen Sybil has got the letter. It says: YOU ARE LIKE SOUP! HOT! AND I WANT MORE! She has hung it over her bath.
& duncan-writes | duncan-writes

# special:founder:letters-end | ask | b-10 w-4 | m-3
@ holt | has duncan-writes 5 | On the car park / Not here
! King Duncan and Queen Sybil want to marry halfway, sire. That is our car park, with our chairs. May they? | They have to stand between the lines, sire. Both of them. | Then they marry on the road, sire. Without lines.
> yes 2 | g26 m2 | The wedding was on the car park. Queen Sybil has left mud on everybody. Holt gave them a ticket, as a present.
> no 3 | g-10 | The wedding was on the road, and it took two days. All our carts stood behind it. The fish did not enjoy that.
`);
