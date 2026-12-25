// Everything that is said around the stool beside the throne: what the eight ask the king (rows as in court/weights.js and
// court/talk.js), and what they think of the guests while they sit there. Their laws and visits are in court/stool.js.
COURT_TEXTS.push(`
# special:stool:aunt-ask | ask | b-3 | -
! May I sit on the stool beside you for a week? I will tell you what I think. | Good. Sit up straight, dear. Everybody looks at us. | Then I knit outside, on your steps. Loudly.
> yes 2 | w4 m2 | You gave Aunt Cornelia the stool. The neighbours mended her roof and sent you the wood that was left.
> no 1 | b-3 m-2 | You gave Aunt Cornelia no stool. She sat on your steps and ate with all the guards.
# special:stool:aunt-wish | trap | m-1 | -
> yes 1 | g-30 m-3 | You let Aunt Cornelia send a bill for some mud. The guest sent back a bigger bill, for wet shoes.
> no 1 | g15 m2 | You sent no bill for the mud. The guest heard of it and came back with a broom and some gold.
# special:stool:aunt-heard | ask | g-30 | -
! I knitted a scarf for every poor child. Will you pay a coach to bring them round? | The yellow one is for you, dear. Wear it. | Then I walk. With my knees, dear.
> yes 2 | g55 m6 | You paid for the coach with the scarves. Rich people wanted scarves too, and they paid very well.
> no 1 | b-3 m-4 | You paid for no coach. Aunt Cornelia carried the scarves herself. She ate at every door and told them why.
# special:stool:aunt-unheard | ask | b-4 | -
! Will you give me bread for the way, and a kiss for your aunt? | There. Was that so hard? | No kiss. I will write to your mother.
> yes 3 | g45 m3 | You kissed Aunt Cornelia goodbye. She left her purse under the cushion, with a note: for my deaf boy.
> no 1 | p-1 m-4 | You gave Aunt Cornelia no bread and no kiss. Her coachman was so sad that he left the town.
# special:stool:aunt-proud | ask | b-5 | -
! My friends want to live near such a king. May they move in, with their cats? | Good boy. They bring their own chairs. | Then I tell them that you are ill, dear.
> yes 2 | p4 m3 | You let the friends of Aunt Cornelia move in. They knit on every corner, and nobody is cold.
> no 1 | g-20 m-3 | You sent the friends of Aunt Cornelia away. They took your gate bell home, to remember you.
# special:stool:aunt-book | ask | g-30 | -
! The printer waits at the gate. Shall I send him away? He wants gold for his trouble. | As you like, dear. I keep one for myself. | Good. The first page is about your hair.
> yes 1 | g50 m3 | You stopped the book of Aunt Cornelia. The printer made a cook book instead, and you get a part.
> no 1 | g15 m-7 | You did not stop the book about your mistakes. Everybody reads it. Aunt Cornelia gave you a part.

# special:stool:jester-ask | ask | b-2 | -
! The chair cannot sit on the king! Ha! May I sit beside you for a week? | Ha! Now the king sits, and I sit too! | The chair cannot... No. It is not funny today.
> yes 1 | g25 m3 | You gave Old Giggs the stool. People pay to hear if he has a second joke. He has not.
> no 1 | g-15 m-3 | You gave Old Giggs no stool. He told his joke to the guards. They fell asleep, and a purse is gone.
# special:stool:jester-wish | ask | w-4 | -
! I need a small stage. Will you give me the wood for it? | Ha! I must practise. It is a hard joke. | Then I need something else to stand on. Ha.
> yes 2 | g45 m4 | You gave wood for the stage. Old Giggs told his joke, and the stage broke. That was the best part.
> no 1 | w-4 m-1 | You gave no wood for the stage. Old Giggs stood on your fence to tell his joke. You need a new fence.
# special:stool:jester-heard | ask | g-30 | -
! Now I have a second joke! Will you pay for a party, so that all can hear it? | Ha! Do not tell anybody that it is about you. | Then it stays in here. It already tickles.
> yes 1 | g25 m9 | You paid for the party. The second joke was the first one, told backwards. People cried with laughter.
> no 1 | p-1 m-4 | You paid for no party. Old Giggs told his new joke to one man. They laugh in another town now.
# special:stool:jester-unheard | gift | - | -
! But now I am sad. Will you tell me a joke, Majesty? | A duck! Ha! Why did I never think of a duck? | No joke. Then it is really over.
> yes 1 | b6 m4 | You told Old Giggs a joke about a duck. He told it in every inn, and the cooks sent you bread.
> no 1 | g-15 m-4 | You told Old Giggs no joke. He cried into his cap, and the traders in the queue went home.

# special:stool:general-ask | ask | b-4 | -
! May I guard your throne for a week, from that stool? I need a full plate every day. | Attack! I mean, thank you! | Retreat! With my head up!
> yes 2 | g35 m1 | You gave General Rumpus the stool. A thief heard him say good morning and gave everything back.
> no 1 | b-4 m-1 | You sent General Rumpus away. He attacked your kitchen from the left side. The soup has lost.
# special:stool:general-wish | trap | m-1 | -
> yes 1 | p-2 m-5 | You let General Rumpus lock a guest up. It was no spy. The guest liked your gate, but not any more.
> no 1 | g20 m1 | You locked nobody up. The guest only liked your gate, and has paid for new paint.
# special:stool:general-heard | risk | g-30 | -
! I give you a medal, with music and cannons! Do you pay for the cannons? | Cover your ears, soldier! | Then I have to say boom myself. Boom.
> yes 1 60% | g90 m4 | You paid for the cannons. They shot a hole into the old wall. Behind it was a forgotten chest.
> yes 1 40% | w-5 m-2 | You paid for the cannons. They were very loud, and they hit your wood store. You have a medal now.
> no 1 | w-4 m-2 | You paid for no cannons. General Rumpus used your barrels. They make the same noise, but only once.
# special:stool:general-unheard | ask | m-1 | -
! I want to fight you for the stool. With pillows. Do you fight? | On my sign! No. Not yet! Now! | Coward! I mean, good day, Majesty.
> yes 1 | g15 m7 | You fought General Rumpus with pillows. He lost, and he laughed. Children play your battle now.
> no 1 | b-5 m-2 | You did not fight General Rumpus. He took all your pillows with him, and a ham.

# special:stool:goose-ask | ask | b-2 | -
! (Mildred looks at the stool. Then she looks at you. May she sit there for a week?) | Honk! (She turns round on the stool, again and again.) | Hsss. (She does not forget a face.)
> yes 2 | b8 m1 | You gave Mildred the goose the stool. She laid an egg on it. The cook made a very big cake.
> no 1 | b-5 | You gave Mildred the goose no stool. She went to your kitchen instead. The bread is gone.
# special:stool:goose-wish | ask | m-1 | -
! (She pulls at your sleeve and looks at the moat. May she go for a swim?) | Honk, honk! (She walks out like a queen.) | Hsss! (She looks at the rain barrel.)
> yes 1 | b7 m2 | You let Mildred swim in the moat. She came back with a net full of fish. Nobody asks whose net it was.
> no 1 | w-4 m-2 | You did not let Mildred swim. She took a bath in the rain barrel. Now you need a new barrel.
# special:stool:goose-heard | both | m-2 | -
! (You always listened to her. She puts her head on your knee. Do you let her fly?) | Honk! (She bites you softly. That is love.) | (She says nothing. She looks at the window.)
> yes 4 | g60 m5 | You let Mildred fly south. The whole family came past and left feathers. You sold them for pillows.
> no 1 | b6 m-5 | You did not let Mildred fly. She lays eggs in your kitchen now, but she looks at the sky all day.
# special:stool:goose-unheard | ask | b-4 | -
! (You never listened to her. Now she wants bread for the long way. Does she get it?) | Honk. (She takes it, and she does not bite.) | HSSS! (She calls something up to the others.)
> yes 2 | b10 m3 | You gave Mildred bread for the long way. She shared it. The other geese thanked you with eggs.
> no 1 | w-4 m-3 | You gave Mildred no bread. All her friends landed on your roof that night. It is open now.

# special:stool:ghost-ask | risk | m-2 | -
! My old throne is yours now. May I sit beside it for a week, on the stool? | Is it cold? That is only me. | Then I will walk a little. At midnight. In chains.
> yes 2 | g45 | You gave Old King Wenzel the stool. He showed you a loose stone. Behind it was his pocket money.
> no 1 | g-15 m-4 | You gave Old King Wenzel no stool. He walked through the town all night and rang every bell.
# special:stool:ghost-wish | ask | m-2 | -
! Take the new curtains down. Then I tell you what is under the castle. Yes? | Ah, a brown wall! Now go down and count the steps. | Then keep your flowers. And keep your wet feet.
> yes 2 | g60 w-3 | You took the curtains down. Under the castle was a room with old gold. The door had to be broken.
> no 1 | g-15 m-3 | You kept the new curtains. Old King Wenzel cut them at night. He said that it was the wind.
# special:stool:ghost-heard | ask | g-40 | -
! I want a real stone with my name on it. Do you pay for it? | Write it without a mistake, please. With a W. | No stone. Then people must hear me instead.
> yes 3 | g80 m5 | You paid for the stone of Old King Wenzel. People come from far away to see it, and they buy soup.
> no 1 | p-1 m-4 | You paid for no stone. Old King Wenzel wrote his name on all the doors. One family has moved away.
# special:stool:ghost-unheard | gift | - | -
! Now I know how he felt. Will you say sorry to me before I go? | Thank you, my boy. It is warmer now. | Just like me. You will see, one day.
> yes 2 | g35 m3 | You said sorry to Old King Wenzel. He wiped a cold tear away and told you where his spoons are.
> no 1 | w-4 m-4 | You did not say sorry to Old King Wenzel. He sits in your cupboard. The doors do not stay shut.

# special:stool:poet-ask | ask | b-2 | -
! Your stool is free. Oh, give it me! For only a week. May I sit there and speak? | Oh stool, oh stool, so round and cool! | No stool for me. I will cry by the sea.
> yes 2 | g20 m4 | You gave Lorimer Sigh the stool. He wrote a poem for every guest. They hang on all the walls.
> no 1 | g-10 m-3 | You gave Lorimer Sigh no stool. He read sad poems at the gate, and some traders turned round.
# special:stool:poet-wish | both | m-1 | -
> yes 1 | g40 m-5 | You let Lorimer sing all night. The whole street threw shoes at him. You sold the shoes.
> no 1 | b-3 m2 | You did not let Lorimer sing. The street slept well. His heart hurt, so he ate all your cake.
# special:stool:poet-heard | both | b-4 | -
! I love this hall, I love you all. May I stay on the stool for ever? | For ever! I must tell the stool. | Goodbye, goodbye. I will not cry. That was a lie.
> yes 2 | m5 | You let Lorimer stay. He is so happy that even the guards speak in rhymes.
> no 1 | g25 m-4 | You sent Lorimer away. His sad poem is in every shop now, and you get a part of the gold.
# special:stool:poet-unheard | both | b-4 | -
! And still I love this hall. May I stay on the stool for ever? | You do not listen, but you are kind. I will take it. | Then I go, slow as snow.
> yes 2 | g15 m3 | You let Lorimer stay with his broken heart. The queue feels sorry for him and puts gold into his hat.
> no 1 | g-10 m-3 | You sent Lorimer away. He wrote about a king with a heart of wood. Children sing it at your window.
# special:stool:poet-more | ask | g-40 | -
! I love only her now, and nobody else! Will you pay for our wedding? | Tilly! He said yes! What rhymes with cake? | Then we run away. Do not look out tonight.
> yes 2 | g60 p3 m6 | You paid for the wedding of Lorimer and Tilly. Her family came for the cake and stayed here.
> no 1 | p-2 m-4 | You did not pay for the wedding. Lorimer and Tilly ran away at night. The stool is free.

# special:stool:heir-ask | tempt | g30 | -
! May I sit beside you for a week, to learn it? I only take notes, and I pay you. | Thank you. Thank... you. I write that down. | No, without a reason. Good. I write that down.
> yes 2 | b-4 m-4 | You let Rupert Next sit beside you. He gives orders in your kitchen already. The soup tastes of nothing.
> no 1 | b4 m1 | You sent Rupert Next away. He wrote a bad letter about you to his mother. She sent you a cake.
# special:stool:heir-wish | trap | m-1 | -
> yes 1 | g-20 m-6 | You let Rupert Next try your crown on. He waved from the window, and the town waved back.
> no 1 | g15 m2 | You kept your crown on. The guards had made a bet about it, and they gave you a part.
# special:stool:heir-heard | tempt | g40 | -
! I will stay on the stool a little longer, and I pay for it. That is best for you. Yes? | Good boy. I mean, Majesty. | You will be sorry. How do you spell sorry?
> yes 1 | g-50 m-6 | You let Rupert Next stay. The guards ask him now, not you. He has a key to the chest.
> no 1 | g30 m3 | You sent Rupert Next away. The guards carried the stool out, with him on it. People paid to see it.
# special:stool:heir-unheard | trap | b-3 | -
! I have learned nothing yet. May I stay a little longer? | Good. I have a new book, and it is thick. | No again. That is the first thing that I have learned.
> yes 1 | g-25 m-4 | You let Rupert Next stay. He sells his notes about you at the gate now. The page about your feet sells best.
> no 1 | g20 m3 | You sent Rupert Next away. He left his notes behind. On every page stands: he did not believe me!
# special:stool:heir-more | trap | m-4 | -
! Give me your throne for an afternoon. Then I go and never sit here again. Yes? | Oh. It is still warm. | Then I will sit down somewhere else. You will hear of me.
> yes 1 | g-40 m-4 | You gave Rupert Next the throne for an afternoon. He made a law about gifts for Rupert. Then he went.
> no 1 | b-4 m5 | You threw Rupert Next out. He held on to the throne with both hands. In the end he took only your lunch.
# special:stool:heir-king | tempt | g90 p-3 m-2 | -
! I need guards for my island, and I pay you well. Do you sell me yours? | Wonderful. They look so good behind a king. | A king who says no to a king. I write that down.
> yes 2 | g-60 m-5 | You sold your guards to Rupert Next. The first thief came on the same day, and he took his time.
> no 1 | g30 m4 | You did not sell your guards to Rupert Next. They were so proud that they caught a thief with a full bag.
# special:stool:heir-goats | ask | b-4 | -
! I look after goats now. They do not listen either. Will you give me bread for them? | They bow, Majesty. No, they only eat the grass. | I understand. Goats, we go. Goats? Goats!
> yes 2 | b11 m4 | You gave Rupert Next bread for his goats. He sent you a lot of cheese, from the king of the goats.
> no 1 | w-5 m-2 | You gave Rupert Next no bread. The goats were hungry, and your garden fence was made of wood.

# special:stool:mirror-ask | both | g-10 | -
! May I stand on your stool for a week? We would look so good together. | Turn me a little to the left. Yes. We are lovely. | You will miss us.
> yes 2 | g40 m-2 | You gave the Tall Mirror the stool. Rich people pay to look at themselves. The others feel small.
> no 1 | g-15 m-2 | You gave the Tall Mirror no stool. It stood on the road. People combed their hair, and the carts crashed.
# special:stool:mirror-wish | ask | g-20 | -
> yes 2 | g50 m2 | You paid for the silver polish. The mirror shines so much that travellers stop here and spend gold.
> no 1 | b-4 m-3 | You paid for no polish. The mirror showed everybody with a dirty nose. The baker washed all day.
# special:stool:mirror-heard | trap | m-2 | -
! Why should I go? Look at us! May I stay a little longer? | Of course. Now smile. No, the other smile. | Then look at my back. It is only wood.
> yes 1 | g-35 m-3 | You let the mirror stay. You looked into it for so long that somebody emptied your pockets.
> no 1 | g40 m2 | You sent the mirror away. At the gate a duchess fell in love with herself, and she paid for it.
# special:stool:mirror-unheard | both | b-2 | -
! I do not want to go. May I stay a little longer, if I am honest? | Good. Your crown is not straight, and you have spinach there. | Then I go. You will never know what is on your nose.
> yes 2 | g25 m4 | You let the mirror stay. It is honest now. It told a trader that his scales were wrong, and he paid.
> no 1 | w4 m-3 | You sent the mirror away. It left its old box here. It is good wood, but the hall looks empty.
# special:stool:mirror-more | ask | g-20 | -
! We want to stand in the market, face to face, for ever. Will you pay for the cart? | Carefully! We are carrying a hundred kings. | Then I walk. Everybody must look at my feet.
> yes 2 | g50 m3 | You paid for the cart. Between the two mirrors a small market looks endless. Many people come to buy.
> no 1 | g-15 m-3 | You paid for no cart. The mirror walked, and it has a crack now. In it everybody looks angry.
`);

TALK_TEXTS.push(`
special:stool:aunt-ask > (nod) Hello, dear. I am Cornelia, your aunt. | My roof has a hole. The rain falls into my soup.
special:stool:aunt-ask~no > (nod) It is Cornelia, your aunt. You gave me no stool. | Your steps are very hard, dear. I tried all of them.
special:stool:aunt-wish > (nod) It is your aunt Cornelia, from the stool. | I look at the shoes of everybody, dear. Shoes do not lie.
special:stool:aunt-heard > My roof is dry again, dear. Your aunt goes home today. | You listened to me. I am proud of you.
special:stool:aunt-unheard > My roof is dry again, dear. Your aunt goes home today. | (shake) You did not listen to me. I counted.
special:stool:aunt-proud > (nod) It is your aunt Cornelia, dear. I sat beside you. | You listened to me, and I told all my friends.
special:stool:aunt-book > It is your aunt Cornelia, dear. I sat beside you. | (shake) You did not listen. So I wrote a book about your mistakes.
special:stool:jester-ask > (hop) Ha! I am Old Giggs. I was a jester. | I know only one joke. Why does the king sit on the chair?
special:stool:jester-ask~no > (hop) Ha! Old Giggs again. You gave me no stool. | But I still have my joke. Why does the king sit on the chair?
special:stool:jester-wish > (hop) Ha! It is Old Giggs, from the stool. | I want to tell my joke in the market, to everybody.
special:stool:jester-heard > (hop) Ha! It is Old Giggs. My week on the stool is over. | You listened to a fool, Majesty. That was brave.
special:stool:jester-unheard > It is Old Giggs. My week on the stool is over. Ha. | You did not listen to a fool. That was clever.
special:stool:general-ask > (hop) General Rumpus! At your service! | There is no war any more. I have nobody to shout at!
special:stool:general-ask~no > (cross) General Rumpus! You sent me away once! | I have won against your soup. Now I want peace.
special:stool:general-wish > (hop) General Rumpus reports, from the stool! | I see an enemy, Majesty!
special:stool:general-heard > (hop) General Rumpus reports! My week is over! | You followed my orders. You are a good soldier.
special:stool:general-unheard > (cross) General Rumpus reports! My week is over! | You did not follow my orders. Not good, soldier!
special:stool:goose-ask > (hop) Honk. | (It is a goose. She wears a ribbon with a name on it: Mildred.)
special:stool:goose-ask~no > (cross) Hsss. | (It is Mildred the goose again. You gave her no stool. She has crumbs on her beak.)
special:stool:goose-wish > (hop) Honk! | (It is Mildred the goose, from the stool. Her feet are dusty.)
special:stool:goose-heard > (hop) Honk. (It is Mildred the goose. Her week is over.) | (The other geese fly south. They call her.)
special:stool:goose-unheard > (cross) Hsss. (It is Mildred the goose. Her week is over.) | (The other geese fly south. They call her.)
special:stool:ghost-ask > Wooo. I am Old King Wenzel. I was king here, long ago. | Now I am dead. It is boring, and your cellar is wet.
special:stool:ghost-ask~no > Wooo. It is Old King Wenzel. You gave me no stool. | I have walked enough now. My feet hurt, and I have none.
special:stool:ghost-wish > Wooo. It is Old King Wenzel, from the stool. | (shake) Who chose these curtains? In my time they were brown.
special:stool:ghost-heard > Wooo. It is Old King Wenzel. My week is over. | You listened to a dead man. Nobody did that before.
special:stool:ghost-unheard > Wooo. It is Old King Wenzel. My week is over. | You did not listen to me. I had a ghost, too, and I did not listen.
special:stool:poet-ask > (hop) I am Lorimer Sigh. I write poems. | I saw your queue through the window. I love everybody in it!
special:stool:poet-ask~no > I am Lorimer Sigh, the poet. You gave me no stool. | I have cried by the sea. It is full now.
special:stool:poet-wish > (hop) It is Lorimer the poet, from the stool. | I cannot eat. I cannot sleep. I am in love again!
special:stool:poet-heard > (hop) It is Lorimer the poet. My week on the stool is over. | You listened to my heart. Nobody does that.
special:stool:poet-unheard > It is Lorimer the poet. My week on the stool is over. | You did not listen to my heart. It is a little broken.
special:stool:poet-more > (hop) It is Lorimer, from the stool. I wanted to stay for ever. | But then I met Tilly from the bakery. She laughs at my rhymes.
special:stool:heir-ask > (nod) Good day. I am Rupert Next. I want to be a king one day. | Not here, of course. Somewhere. Later.
special:stool:heir-ask~no > (nod) Good day. It is Rupert Next. You gave me no stool. | I have read my notes again. I wrote down your no very nicely.
special:stool:heir-wish > (nod) It is Rupert Next, from the stool beside you. | I have watched how you hold your head.
special:stool:heir-heard > (nod) It is Rupert Next. My week on the stool is over. | But you did what I said. You need me.
special:stool:heir-unheard > It is Rupert Next. My week on the stool is over. | You did not do what I said. That was... not stupid.
special:stool:heir-more > (nod) It is Rupert Next. I still sit beside you. | The stool is too low for me. The throne is not.
special:stool:heir-king > (nod) You know me. I am Rupert Next. I sat beside you. | You did what I said, and people saw it. Now I am a king, too.
special:stool:heir-goats > You know me. I am Rupert Next. I sat beside you. | You did not listen to me. I read my notes again, and you were right.
special:stool:mirror-ask > I am the Tall Mirror. Yes, I have legs. Look at them. | I stood in an empty house. Nobody was beautiful there.
special:stool:mirror-ask~no > I am the Tall Mirror. You gave me no stool. | I forgive you. You have not seen yourself today.
special:stool:mirror-wish > It is your Tall Mirror, from the stool. | (shake) Look at me! No, not there. There!
special:stool:mirror-heard > It is your Tall Mirror. The week on the stool is over. | You listened to us. We have never been so beautiful.
special:stool:mirror-unheard > It is your Tall Mirror. The week on the stool is over. | You did not listen to us. You did not even look.
special:stool:mirror-more > It is your Tall Mirror. I still stand beside you. | I have met another mirror. We see only each other now.
`);

// For each of the eight:
//   buttons   the two answers, for each visit
//   wish      a question about a guest who was here, with the last words after a yes and after a no. "{guest}" is his name
//   yes, no   what he says when he would say yes to a guest, or no. One to five words, and never what will happen
//   known     to people whom everybody knows: [yes, no]
//   evenings  what comes of it that he sits there, one line each evening: [change, line]. A good one and a bad one in turn
const STOOL_WORDS = {
  aunt: {
    buttons: { ask: ['Sit down', 'No, aunt'], wish: ['Send a bill', 'No bill'], heard: ['I pay', 'No coach'], unheard: ['Kiss her', 'No kiss'], proud: ['Let them in', 'No room'], book: ['Stop him', 'Let him print'] },
    wish: { words: '{guest} left mud on your carpet. May I send a bill for the cleaning?', thanks: 'Good. I will write it in red wool.', sorry: 'As you like, dear. I will look at the mud all day.' },
    yes: ['Say yes, dear.', 'Good shoes. Yes.', 'Your mother would say yes.', 'Nice manners. Yes, dear.', 'Yes. And sit up straight.', 'My wool says yes.', 'That sounds honest, dear.', 'Do it, dear. Quickly.'],
    no: ['No, dear.', 'Dirty shoes. No.', 'Your mother would say no.', 'I do not like it.', 'No. And do not scratch.', 'My wool says no.', 'I smell something, dear.', 'Certainly not, dear.'],
    known: {
      'Madame Perhaps': ['Gambling? Well. Yes, dear.', 'Gambling! No, dear!'], 'Baron Pennyfold': ['Nice coat. Yes.', 'Coat good. Man bad.'], 'Brother Hush': ['So quiet. Yes, dear.', 'He mumbles. No.'],
      'The Magpie': ['Let her, dear.', 'Count your spoons! No!'], 'Hob Axley': ['Clean apron. Yes.', 'Not with that axe.'], 'Poppy the Baker': ['Buns, dear! Yes!', 'Too much sugar. No.'],
    },
    evenings: [
      [{ gold: 10 }, 'Aunt Cornelia looked at a thief until he gave the gold back.'], [{ bread: -2 }, 'Aunt Cornelia gave your cake to the children in the queue.'],
      [{ mood: 2 }, 'Everybody was very polite today. Aunt Cornelia was watching.'], [{ mood: -2 }, 'Aunt Cornelia told a lady that her hat is a mistake.'],
    ],
  },
  jester: {
    buttons: { ask: ['Sit down', 'Not here'], wish: ['Build a stage', 'No stage'], heard: ['A party!', 'No party'], unheard: ['Tell a joke', 'No joke'] },
    yes: ['Ha! Yes!', 'I like that head! Yes!', 'Funny on top! Yes!', 'Yes! What a sight!', 'Ha ha! Do it!', 'My bell rings! Yes!', 'Well dressed! Yes!', 'This one is fun!'],
    no: ['Not funny. No.', 'Boo! No!', 'So bare. No.', 'Something is missing. No.', 'Cold ears. No.', 'My bell is quiet. No.', 'No. Nothing on top.', 'Ha. No.'],
    known: {
      Grizel: ['A cat on top! Yes!', 'Where is the cat? No.'], 'Sir Button': ['Tin head! Ha! Yes!', 'No, tin man! Ha!'], 'The Grey Cat': ['Meow! Yes! Ha!', 'Cats never laugh. No.'],
      Tatters: ['Straw head! Yes!', 'No, straw man! Ha!'], 'Robin the Bard': ['Sing, bird! Yes!', 'Not this song again!'], Smoulder: ['Hot stuff! Yes!', 'Too hot! No! Ha!'],
    },
    evenings: [
      [{ mood: 2 }, 'Old Giggs told his joke. One man had never heard it before.'], [{ bread: -2 }, 'Old Giggs juggled with your supper. He has only two hands.'],
      [{ gold: 10 }, 'Somebody paid Old Giggs to stop. He gave the gold to you.'], [{ mood: -2 }, 'Old Giggs told his joke again. The whole queue said it with him.'],
    ],
  },
  general: {
    buttons: { ask: ['Sit down', 'Dismissed'], wish: ['Lock up', 'Let go'], heard: ['Fire!', 'No cannons'], unheard: ['I fight', 'No fight'] },
    wish: { words: '{guest} looked at the gate for too long. That is a spy! May I lock the spy up?', thanks: 'Ha! No spy escapes from Rumpus!', sorry: 'Then I will only stare at the spy.' },
    yes: ['Attack! I mean, yes!', 'Open the gates!', 'Forward!', 'Charge! Say yes!', 'A friend! Yes!', 'Yes! That is an order!', 'Trumpets! Yes!', 'Good soldier! Yes!'],
    no: ['Retreat! No!', 'It is a trap!', 'Shut the gates!', 'An enemy! No!', 'Hold the line! No!', 'No! That is an order!', 'Never give up! No!', 'Bad soldier! No!'],
    known: {
      'Colonel Bramble': ['A real wall! Yes!', 'Bad wall! No!'], 'Sergeant Tib Marrow': ['A soldier! Yes!', 'Back to your bed, Sergeant!'], 'Ambassador Squeak': ['A small army! Yes!', 'Mice! Shut the gates!'],
      'Wim Wetfoot': ['Man the ships! Yes!', 'Leave the ship! No!'], 'Ansgar Overway': ['A warship! Yes!', 'Sink it! No!'], 'Woody the Woodcutter': ['An axe! Good! Yes!', 'He is armed! No!'],
    },
    evenings: [
      [{ gold: 10 }, 'General Rumpus shouted at a shadow. A thief fell out of it.'], [{ bread: -3 }, 'General Rumpus ate like a whole army.'],
      [{ mood: 2 }, 'General Rumpus made the guards march. The children love it.'], [{ wood: -2 }, 'General Rumpus won a battle against a chair.'],
    ],
  },
  goose: {
    buttons: { ask: ['She may', 'No goose'], wish: ['Swim!', 'Stay here'], heard: ['Fly!', 'Stay here'], unheard: ['Give bread', 'No bread'] },
    yes: ['Honk!', 'Honk, honk!', 'Honk honk honk!', 'Honk? Honk!', '(She claps her wings.) Honk!'],
    no: ['Hsss!', 'Hsss. Hsss.', 'HSSS!', '(She bites the air.) Hsss!', 'Hsss! (Her neck grows.)'],
    known: {
      'Henny Penny': ['Honk! (To a friend.)', 'Hsss! (Chicken!)'], 'Farmer Gus': ['Honk! (She knows him.)', 'Hsss! (She knows him.)'],
    },
    evenings: [
      [{ bread: 3 }, 'There is an egg on the stool. Mildred looks very surprised.'], [{ mood: -2 }, 'Mildred bit everybody who was too slow.'],
      [{ gold: 10 }, 'Mildred ran after a man in a mask. He dropped his bag.'], [{ bread: -2 }, 'Mildred has found out how the bread basket opens.'],
    ],
  },
  ghost: {
    buttons: { ask: ['Sit down', 'Not here'], wish: ['Take down', 'They stay'], heard: ['I pay', 'No stone'], unheard: ['I am sorry', 'I am not'] },
    yes: ['Wooo. Yes.', 'Why not? I am dead.', 'In my time: yes.', 'That is not too dear.', 'Yes. I would, too.', 'Let it be so.', 'Yes. Life is short.', 'Wooo. Do it.'],
    no: ['Wooo. No.', 'Keep the chest shut!', 'I never paid either.', 'In my time: no.', 'My poor treasure! No!', 'That made me poor. No.', 'Too dear! Wooo!', 'Over my dead body.'],
    known: {
      'Mr. Hollow': ['He is colder than me. Yes.', 'I know him. No!'], Moth: ['She walks like me. Yes.', 'She took my candles! No!'], 'Dagny Underfoot': ['Dig, girl! Yes!', 'Do not dig me up!'],
      'Percival Late': ['I wrote that letter! Yes!', 'That letter is mine! No!'], Nella: ['Give her light. Yes.', 'I like it dark. No.'], 'Lord Lucian Vane': ['I knew his grandfather. Yes.', 'He wants our chair! No!'],
    },
    evenings: [
      [{ gold: 10 }, 'Old King Wenzel remembered where he had lost his ring.'], [{ wood: -2 }, 'It is cold beside Old King Wenzel. You burned more wood.'],
      [{ mood: 2 }, 'Old King Wenzel told the children how he died. They loved it.'], [{ mood: -2 }, 'Old King Wenzel walked through a lady. She did not like it.'],
    ],
  },
  poet: {
    buttons: { ask: ['Sit down', 'No poems'], wish: ['Sing', 'No singing'], heard: ['For ever', 'Goodbye'], unheard: ['For ever', 'Goodbye'], more: ['I pay', 'No wedding'] },
    wish: { words: '{guest} has stolen my heart. May I sing under that window tonight?', thanks: 'I know only one song. It has many, many parts.', sorry: 'Then I will sing into my pillow.' },
    yes: ['Oh, those eyes! Yes!', 'My heart says yes!', 'I am in love! Yes!', 'What a nose! Yes!', 'Yes! Yes! A poem!', 'Say yes! Say it twice!', 'So beautiful! Yes!', 'Oh! Yes! Oh!'],
    no: ['Sigh. No.', 'Love is dead. No.', 'My heart hurts. No.', 'Everything is grey. No.', 'Why ask? No.', 'No. Like my life.', 'My rose is dead. No.', 'Tears. And no.'],
    known: {
      'Rosalind Glove': ['Such gloves! Yes!', 'Such cold hands. No.'], 'Lady Lilac': ['Lilac! Oh, Lilac! Yes!', 'She never writes back. No.'], 'Old Wenna': ['A young heart! Yes!', 'She laughed at me. No.'],
      'Miss Primrose Pinch': ['What a hat! Yes!', 'Even hats are sad. No.'], Fern: ['Two of them! Yes!', 'Even two are lonely. No.'], 'Ottoline Quill': ['She writes, too! Yes!', 'Her pen is cold. No.'],
    },
    evenings: [
      [{ mood: 2 }, 'Lorimer wrote a poem about the queue. Everybody is in it.'], [{ bread: -2 }, 'Lorimer gave your bread to somebody with nice eyes.'],
      [{ gold: 10 }, 'A shy man bought a love letter. Lorimer shared the gold with you.'], [{ gold: -10 }, 'Lorimer cried on a bill. Now nobody knows who has paid.'],
    ],
  },
  heir: {
    buttons: { ask: ['Sit down', 'Not here'], wish: ['Try it on', 'It is mine'], heard: ['Stay', 'Go now'], unheard: ['Stay', 'Go now'], more: ['One hour', 'Out!'], king: ['Sell them', 'They stay'], goats: ['Give bread', 'No bread'] },
    wish: { words: '{guest} said that I look good beside a throne. May I try your crown on?', thanks: 'It fits. I knew that it would fit.', sorry: 'Of course. It looks heavy. I write that down.' },
    yes: ['Say yes. Trust me.', 'A great king says yes.', 'I would say yes.', 'Yes. I write it down.', 'Oh, please say yes.', 'Yes. What can go wrong?', 'Yes, Majesty. Really. Yes.', 'Just nod. I watch.'],
    no: ['Say no. Trust me.', 'A strong king says no.', 'I would say no.', 'No. I write it down.', 'No. People love a no.', 'Send that away, Majesty.', 'No. You are too good.', 'Oh, I would never.'],
    known: {
      'Vesper Silk': ['A good man. Yes.', 'He stands too near. No.'], 'Silas Compound': ['Rich is rich. Yes.', 'Not him, Majesty. No.'], 'Judge Hardiman Crabbe': ['Laws! I love laws! Yes!', 'Too many laws. No.'],
      'Doctor Prosper Balm': ['You look ill. Yes.', 'You look well. No.'], 'Odo Onecoin': ['He will be nobody. Yes.', 'He will be nobody. No.'], 'Brother Ambrose': ['Good for your soul. Yes.', 'Your soul is fine. No.'],
    },
    evenings: [
      [{ gold: 10 }, 'Rupert Next has counted your candles. You had paid for too many.'], [{ mood: -2 }, 'Rupert Next waved at the people as if he were you.'],
      [{ gold: 10 }, 'Rupert Next found a mistake in a bill. He wrote it down.'], [{ bread: -2 }, 'Rupert Next told the cook that he eats first now.'],
    ],
  },
  mirror: {
    buttons: { ask: ['Stand here', 'No mirror'], wish: ['I pay', 'No polish'], heard: ['Stay', 'Go now'], unheard: ['Stay', 'Go now'], more: ['I pay', 'No cart'] },
    wish: { words: '{guest} left a finger mark on me, in the middle! Will you pay for silver polish?', thanks: 'Softly! In circles. Oh yes.', sorry: 'Then I show what I see. With the spot.' },
    yes: ['That suits us. Yes.', 'Good company! Yes.', 'We shine! Yes!', 'Come closer. Yes.', 'We look rich. Yes.', 'What a fine name! Yes.', 'Yes. Smile, both of you.', 'Lovely. Yes.'],
    no: ['Not beside us. No.', 'That makes us look poor.', 'So plain. No.', 'Dust! No!', 'I see nothing special. No.', 'Not in my glass.', 'No. Think of our face.', 'So ordinary. No.'],
    known: {
      'Baron Velvet': ['Velvet! Yes! Closer!', 'Velvet is old. No.'], 'Mrs. Thimblewick': ['A clean collar. Yes.', 'Such old gloves. No.'], 'Poor Lame Jory': ['He stands well. Yes.', 'He limps badly. No.'],
      Grumble: ['Mud looks good on us. Yes.', 'Mud! On me! No!'], 'Tilda Twopenny': ['She polished me. Yes.', 'She only sells. No.'], 'Ben the Carpenter': ['He makes frames! Yes!', 'Sawdust! On me! No!'],
    },
    evenings: [
      [{ gold: 10 }, 'A duchess paid to look into the mirror. Then she paid again.'], [{ mood: -2 }, 'The mirror told a farmer the truth about his trousers.'],
      [{ mood: 2 }, 'The mirror told all the guards that they are beautiful.'], [{ bread: -2 }, 'You looked into the mirror, and the supper burned.'],
    ],
  },
};
