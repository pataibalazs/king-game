// What the answers cost in the great story of the seventh chair, see court/rival.js. How a row is written stands in court/weights.js.
// Lucian Vane gives much at once, and what he takes comes back later. The people who knew the old king ask for something and
// bring nothing but a piece of the truth. The three visits "blow" have no row, their price is a part of the chest.
COURT_TEXTS.push(`
# special:rival:card | tempt | g60 | m-1
! Welcome! I give you a purse of gold. I only take the small key to your bread store. Will you take my gold? |  |
> yes 4 | b-6 m-1 | You gave Lucian Vane the key to the bread store. Six loaves are gone. He left a receipt.
> no 4 | m2 | You kept the key to the bread store. The bread was counted, and nothing is missing.
> yes 0 | - | Lucian Vane left a purse of gold. Now he has the key to your bread store.
# special:rival:tree | ask | w-4 | m-1
! Tonight it will lie down. May I have wood to hold it up? |  |
> no 2 | b-5 | You did not help the old apple tree. It fell, and now the cook has no apples for the pie.
# special:rival:beam | ask | w-5 | -
! The ninth one will break this week. Shall I mend it? I need your wood, but I want nothing for me. |  |
> yes 3 | m3 | You let Lucian Vane mend the roof. A storm came in the night, and the new beam held.
> no 2 | w-9 m-5 | You did not mend the ninth beam. It came down at breakfast. Lucian Vane had already sent a broom.
# special:rival:sheet | tempt | b12 | m-1
! I bring you bread. You only sign this empty sheet of paper. I will fill it in later. Will you sign? | What a fine name! I will tell you later what it is for. | Then the bread goes home again. What a pity.
> yes 5 | g-60 m-1 | You signed an empty sheet for Lucian Vane. He wrote a bill on it. You must pay for his polish.
> no 3 | m2 | You did not sign the empty sheet. It hangs in the inn now. Somebody has drawn a duck on it.

# special:rival:whistle | tempt | g80 | m-1
! My guards caught robbers there. You get their gold! May my guards stay here? They only listen to my whistle. |  |
> yes 5 | m-6 | You let Vane's guards stay. They closed the well for a morning. Everybody had to say please.
> no 3 | g-30 | You sent Vane's guards home. One robber was still at the mill. He took gold, and a pie.
# special:rival:shirt | ask | g-30 | m-1
! Nobody knows who sends it. And in one shirt is a crown! But my kettle leaks. Will you buy me a new one? | I wash it like an egg. He eats alone, dear. The stains tell me. |
> yes 3 | m3 | You bought Nanny Starch a kettle. In the Monday bag was a flower and a note: yes, thank you, yes.
> no 3 | m-3 | You bought Nanny Starch no kettle. She washes in the river now, and she has lost two socks.
> no 0 | - | The shirt with the crown is still grey. Nanny Starch hung it up like that.
# special:rival:birthday | ask | b-3 | m-1
! For thirty years nobody has noticed it. May I sit down here and eat a soup with bread? |  |
> yes 3 | m4 | You gave Lucian Vane a birthday soup. Now all your spoons shine. There was no bill.
> no 4 | m-2 | You did not let Lucian Vane eat here on his birthday. He has a list of such people. You are on it.
> yes 0 | - | The bell rang seven times at six o'clock. Lucian Vane put down his spoon and counted.
> no 0 | - | Lucian Vane ate on the steps outside. At six the bell rang seven times. He counted.
# special:rival:rope | ask | g-40 | m-1
! WHAT? YES! THE ROPE! It is old, and the bell will fall down! Will you pay for a new rope? |  |
> yes 4 | m3 | You bought Old Clapper a new rope. He rang the bell to thank you. It was midnight.
> no 2 | m-5 | You bought no rope for the bell. It broke, and the town had supper at ten, in the dark.
> yes 0 | - | The bell rings seven times at six o'clock. One is for a boy who is late.
> no 0 | - | The bell hangs on its old, thin rope. Today it rang very softly.
# special:rival:knife | tempt | g60 | m1
! Some have gold in them. You get that. Shall I open them all, and only show you the nice ones? |  |
> yes 4 | m-6 | You let Lucian Vane open your letters. He answered one love letter with no. He signed it with your name.
> no 2 | m3 | You read your letters until midnight. Many people got an answer, and they showed it to everybody.
# special:rival:lantern | ask | g-20 | m-1
! Why does nobody know? I want to go up the tower and ask! Will you buy me oil for my lantern? |  |
> yes 2 | m3 | You bought Linnet oil. She went up the bell tower. The man there says yes to everything, she says.
> no 2 | m-4 | You gave Linnet no oil. She sat on the dark tower stairs all night. Half the town looked for her.

# special:rival:apples | gift | b5 m1 | m-1
! The king who planted it had seven apples a year. He gave them all away. Will you eat the seventh for him? | He always gave his away. And then he was hungry. | Then I put it on the wall by the tower. Somebody will like it.
> yes 6 | m2 | You ate the seventh apple. Old Quince has planted its core. A new tree will grow.
> no 3 | b2 | You did not eat the seventh apple. It was gone from the wall. Somebody left a bun to say thank you.
# special:rival:stump | ask | g-30 | m-1
! The king who planted it cut his name into the bark. I kept that piece. Will you buy the box? |  | Then I keep my seeds in it. They cannot read.
> yes 5 | m3 | You bought the box of apple wood. It has grown a green leaf. Old Quince says that it is not finished yet.
> no 4 | b-4 | You did not buy the box. Old Quince keeps his beans in it. They sleep too well, and none comes up.
# special:rival:seal | tempt | g150 | m-1
! I can sell them, and you get gold. I only need your seal. It makes laws, too. Will you lend it to me? | How heavy! It suits me. I mean, it suits my pocket. | Then you must do it slowly, as everybody does.
> yes 4 | g-90 m-3 | You lent Lucian Vane your seal. He made a new law: whoever whistles pays. You whistled at breakfast.
> no 3 | g-40 | You did not lend your seal to Lucian Vane. The old debts came back, and you had to pay.
# special:rival:wall | ask | w-6 | m-1
! Do walls eat letters? Will you break the wall a bit, so I can get it? Then you need wood to hold it up. | It is torn! Why is it torn? Where is the other half? | Then I ask the wall again tomorrow.
> yes 3 | m3 | You let Linnet break the kitchen wall. It has a hole now. The cook sells soup through it.
> no 3 | w-3 m-3 | You did not break the kitchen wall. Linnet dug in it with a spoon, and a shelf came down.
> yes 0 | - | Half a letter says: I did not go far. Keep my chair clean. It is cold up here.
# special:rival:gardener | trap | g80 | m1
! Old Quince tells people about the king who is gone. I do not like that. May I send him far away? I pay you. |  |
> yes 3 | m-9 | You let Lucian Vane send Old Quince away. In one night the apple tree lost all its leaves.
> no 4 | b5 m1 | You did not send Old Quince away. He put beans at your door, and a note: thank you.
# special:rival:bridge | ask | w-8 | -
! Children run across it. I want nothing for me this time. Will you give wood to mend it? |  |
> yes 2 | m4 | You mended the bridge. Under the old wood they found a child's shoe. It is thirty years old.
> no 1 | p-3 m-8 | You did not mend the bridge. It broke with the school on it. All are well, but some families moved away.
# special:rival:window | ask | g-70 | m-2
! Will you pay for a doctor? Then I tell you a secret. It is about the old king, and how he left his castle. | I held the curtain for him. He cried, and then he laughed. | Then I keep it. Old knees, old stories.
> yes 4 | m4 | You paid a doctor for Old Quince. He was seen dancing with a rake.
> no 4 | m-3 | You paid no doctor for Old Quince. He fell asleep between the beans, and they carried him home.
> yes 0 | - | King Osmund could never say no. He gave everything away. Then he left by the window.

# special:rival:ermine | tempt | g150 | m1
! The rulers meet at the Round Table tonight. Shall I go for you? I pay you well. I need your fur collar. |  |
> yes 4 | g-40 m-6 | You let Lucian Vane go to the Round Table. The rulers thank you. They think that he is the king.
> no 3 | m3 | You went to the Round Table yourself. Queen Sybil writes: come again, dear. I do not trust the other one.
> yes 0 | - | Lucian Vane sat at the Round Table in your fur collar. You were asleep.
> no 0 | - | You went to the Round Table and sat on a kitchen chair. The seventh chair was empty.
# special:rival:monday | ask | g-90 | m-2
! It is from Old Clapper, up in the bell tower. I think he is ill. Will you pay for a doctor? |  | Then I go up myself. Two hundred steps, with my old legs!
> yes 3 | m5 | You sent a doctor to Old Clapper. The bell rings seven times at six again. Lucian Vane heard it and smiled.
> no 2 | m-9 | You sent no doctor to Old Clapper. The bell is silent. The town is late for everything, and sad.
# special:rival:throne | both | g-50 m4 | m-3
! He calls: next, please! The guards help me if I pay their wages. Shall I pay them and shout: get up? | That is MY chair! ...My voice broke a little, but it was loud. | Please, may I sit down? ...Nobody ever asked him so nicely.
> no 1 | g90 | You asked Lucian Vane nicely for your throne. Today he sent back a part of your gold. He had dusted it.
> yes 2 | m2 | You sent Lucian Vane off your throne. The whole hall still laughs: next, please!
> yes 0 | - | The guards got their wages and came to your side. Then Lucian Vane had to get up.
# special:rival:half | both | m2 | m-1
! It begins: Dear Lucian. That is Lucian Vane! Shall I bring it to him? Or do you keep it, to show it to others? |  |
> yes 3 | m4 | You sent Lucian Vane his old letter. Nobody has seen him for three days. There is dust on his chair.
> no 3 | m-2 | You kept the letter to Lucian Vane. He asked the postman if there is one for him. He asks every year.
> yes 0 | - | It says: Dear Lucian, come up when it rings seven. It is thirty years old.

# special:rival:down | ask | g-100 | m-2
! I am King Osmund, and Lucian waits for me. Will you pay to mend the tower stairs? Then I come down. | Good. Two hundred steps! I have counted them often. | No? What a beautiful word. I practise it up there.
> no 3 | g60 m2 | You did not mend the tower stairs. Old Clapper stays up there. He sent you his rent for thirty years.
> no 0 | - | King Osmund stays in the tower. At six he rings seven times, for Lucian.
# special:rival:last | tempt | g200 | m2
! Tomorrow the other rulers choose who gets it. Will you stay in bed? I pay you a lot, and I will be king. | Sleep well. I tell them that you have a cold. | Then we both go. I walk faster, but do try.
> yes 1 | g-80 m-6 | You stayed in bed, and now Lucian is king. His first law: all chairs must shine. You pay for the polish.
> no 0 | g16 | You both want the seventh chair now. Lucian Vane ran and dropped some gold.
> yes 0 | - | Lucian Vane said that you have a cold. King Lucian sits in the seventh chair now.
# special:rival:judge-strong | both | g200 m8 | g100 m12
!  | Then read it, dear. Slowly. I have brought biscuits. | You let him go! That is kind, dear. Kind is rare.
> yes 3 | m2 | You proved it all at the Round Table. The rulers learned a new word from you: proof.
> no 3 | m4 | You let Lucian Vane go. Now he cleans the chairs for all who wait for the king.
> yes 0 | - | You read out what he did. Lucian Vane put your things on the table, one by one.
> no 0 | - | You let Lucian Vane go. Now he keeps chairs free for people who are late.
# special:rival:judge-weak | trap | m-4 | g100 m12
!  | Speak, dear. ...Is that all? Oh dear. Then he may sit down. | Good, dear. That was kind, and wise.
> yes 1 | g-80 m-5 | You could not prove it, so Lucian is king. He bought fog with your gold. It has already gone.
> no 3 | m4 | You let Lucian Vane go. Now he cleans the chairs for all who wait for the king.
> yes 0 | - | You could not prove it. King Lucian sits in the seventh chair now.
> no 0 | - | You let Lucian Vane go. Now he keeps chairs free for people who are late.
# special:rival:king | both | g150 m6 | g80 m10
! They all ask me for things, and I can only say yes! How do you do it? Please, will you take the chair back? | It is still warm. I have cleaned it, of course. | Yes. Of course. Yes. ...I can only say yes up there! Help!
> yes 3 | m2 | You took your chair back from Lucian. People come from far away to laugh at his picture.
> no 3 | m2 | You let King Lucian stay a bit. His curtain still hangs out of the window. Children climb down it.
> yes 0 | - | You are king again. Lucian gave away eleven bridges that he did not have.
> no 0 | - | King Lucian stayed for one more night. Then he climbed out of the window.
# special:rival:table | gift | g200 p6 m15 | g150 p4 m18
!  | Good. And you, Lucian, come to supper. There are noodles. | NO! ...Did you hear that, Lucian? I said it! It works!
> yes 4 | m3 | You took Osmund's chair. He and Lucian carried a table up the tower. Now they eat there together.
> no 4 | m3 | You gave the chair back to Osmund. He says no to everybody now. People come only to hear it.
> yes 0 | - | You sit in the seventh chair now. Osmund took Lucian to supper, thirty years late.
> no 0 | - | Osmund took his chair again. He said no four times! Then he took Lucian to supper.

# special:rival:late | tempt | g80 | m1
! I found your key, and a paper with your name. May I keep both? I pay you in gold. I will be careful. For me. | They are already in my pocket. They like it there. | Of course. I only wanted to see if you notice.
> yes 5 | g-60 m-2 | You let Lucian Vane keep the paper with your name. He bought a goose with it, and you must pay.
> no 3 | m2 | You did not let Lucian Vane keep your key. He sent it back, and it shines.
> yes 0 | - | Lucian Vane has your key now, and a paper with your name. You have his gold.
> no 0 | - | Lucian Vane gave your key back. He had polished it.
# special:rival:tell | ask | g-60 | m-1
! He sat in the seventh chair, and then he was gone. Will you pay a doctor for my knees? Then I tell you why. | I was his servant. He could not say no to me, either. | Then I tell the beans. They listen well.
> yes 4 | m3 | You paid a doctor for Old Quince. He walks without a stick now. He gave the stick to a tomato.
> no 4 | m-2 | You paid no doctor for Old Quince. He tells his story to the beans. They are very tall this year.
> yes 0 | - | He was King Osmund. He could never say no, so one night he left by the window.
> no 0 | - | Old Quince told his beans who sat in the seventh chair. They will not tell you.
# special:rival:back-key | ask | g-60 | -
! An honest man gives things back. But the polish was dear. Will you buy your key back? |  |
> yes 2 | m3 | You bought your key back. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy your key back. Lucian Vane showed it to his guests. They asked who the king is.
> yes 0 | - | The key to the bread store is yours again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home. He still has the key to your bread store.
# special:rival:back-sheet | ask | g-60 | -
! An honest man gives things back. But it is worth a lot. Will you pay me for your paper? |  |
> yes 2 | m3 | You bought your paper back. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy your paper back. Lucian Vane showed it to his guests. They asked who the king is.
> yes 0 | - | The paper with your name is yours again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home. He still has the paper with your name.
# special:rival:back-whistle | ask | g-60 | -
! An honest man gives things back. But I like to whistle. Will you buy the whistle, so they listen to you? |  |
> yes 2 | m3 | You bought the whistle. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy the whistle. Lucian Vane whistled for his guests. They asked who the king is.
> yes 0 | - | The whistle is yours, and the guards listen to you again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home and whistled. Your guards still listen to him.
# special:rival:back-knife | ask | g-60 | -
! An honest man gives things back. But I love your letters. Will you buy the knife, and read them yourself? |  |
> yes 2 | m3 | You bought the letter knife. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy the letter knife. Lucian Vane read your letters to his guests. They asked who the king is.
> yes 0 | - | You open your letters yourself again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home. He still opens all your letters.
# special:rival:back-seal | ask | g-60 | -
! An honest man gives things back. But it suits me so well. Will you buy your seal back? |  |
> yes 2 | m3 | You bought your seal back. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy your seal back. Lucian Vane showed it to his guests. They asked who the king is.
> yes 0 | - | The royal seal is yours again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home. He still has your royal seal.
# special:rival:back-ermine | ask | g-60 | -
! An honest man gives things back. But it fits me so well. Will you buy your fur collar back? |  |
> yes 2 | m3 | You bought your fur collar back. Now the guard counts all your things every evening. He likes it.
> no 3 | g-20 m-3 | You did not buy your fur collar back. Lucian Vane wore it for his guests. They thought he was the king.
> yes 0 | - | The fur collar is yours again. Lucian Vane looks a bit sad.
> no 0 | - | Lucian Vane went home. He still wears your fur collar.
`);
