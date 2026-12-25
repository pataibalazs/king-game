// Everything that is said in "The Club of No and the Society of Yes". Who comes when is in court/clubs.js, how they look is in
// court/clubs-view.js. Rows as in court/weights.js and court/talk.js.
//   {member}  somebody whom this king has really refused, and in the Society somebody who has really got a yes
//   {other}   somebody from the other side
//   {wish}    what {member} had wanted from him
//   {before}  what the king said to this president the last time, see CLUBS_WORDS.before
COURT_TEXTS.push(`
// ================================================================ the Club of No
# special:clubs:nay | both | g-20 m2 | m-1
! May our club have the back room of the inn? You would pay for the fire. | A yes! We did not expect that. We will hang it on the wall. | Refused! Thank you, sire. That is the first line in our club book.
> yes 2 | w-2 | You gave the Club of No a warm room. They burned a lot of wood. Everybody said no to a smaller fire.
> no 2 | g15 | You gave the Club of No no room. They met under the bridge and swept it. The traders paid them, and they paid you.
# special:clubs:nay-alone | both | g-20 m2 | m-1
! May my club have the back room of the inn? You would pay for the fire. | Another yes! Sire, you are ruining my club. | Refused! At last! I must sit down for a moment.
> yes 2 | w-2 | You gave Wendell Nay a warm room for his club. He was alone in it, and he burned a lot of wood.
> no 2 | g15 | You refused Wendell Nay. He was so happy that he paid a round at the inn, and half of it is your tax.
# special:clubs:bell | both | g-10 | m1
! May we hang a small bell in your hall? We would ring it at every no. | Ding. Oh, excuse me. That was for practice. | No bell. Then we will hit a pot at home, sire.
> yes 2 | g20 m-2 | The bell of the Club of No hangs in your hall. A beggar counted the rings, and he went home again.
> no 2 | m2 | You wanted no bell from the Club of No. They hit a pot at every no. The children march behind it.
# special:clubs:badge | trap | g-30 m2 | -
! May we melt some of your silver spoons for better badges? | Silver! Now everybody can see from far away that you refused us! | Then it stays soup. We like the smell by now, sire.
> yes 2 | m-2 | The Club of No wears your silver spoons. At dinner your whole court shared one spoon.
> no 2 | b3 | You kept your silver spoons. The badges of the Club still smell of soup, and the cook of the inn has joined them.
# special:clubs:training | trap | g-20 m-1 | m3
! Shall {member} have your crown? Please say no, sire. It is for our training. | You said yes! Now nobody knows what to do. We have no rule for this! | Not one tear! Did you see that? Not one tear!
> yes 1 | g-20 | You gave your crown to {member}. The baker took it for a cake. You had to buy it back.
> no 1 | g15 | You refused {member} for the training. Nobody cried. The Club of No was so proud that it sent you a present.
# special:clubs:honorary | both | m4 | g5
! Will you join our club, sire? Then we must refuse you one thing every day. | Welcome, sire! And no, you may not have the good chair. | The king refuses us! That is the greatest honour of all!
> yes 1 | b-4 | You joined the Club of No. At breakfast they refused you your bread, and the poor got it. Everybody clapped.
> no 2 | g15 | You did not join the Club of No. They put your no in a frame, and people pay to look at it.
# special:clubs:lessons | tempt | g15 m2 | m-1
! May we teach everybody in town how to ask well? They will ask you much better. | Thank you, sire! The first lesson is called: do not cry at once. | Then they go on as before, sire. With the crying.
> yes 2 | g-40 | You let the Club of No give lessons. Somebody asked your treasurer for gold. He asked so well that he got it.
> no 2 | g10 | You wanted no lessons from the Club of No. The beggars still ask badly. Your treasurer sleeps very well.
# special:clubs:liar | ask | g-5 | -
! May two of our members send him away for you? | He gave us the onion, sire. We will put it in a frame. | Then he comes in. Please hold on to your purse, sire.
> yes 1 | g25 m2 | The Club of No sent the man with the onion away. He had to leave his purse here, and it was full.
> no 1 | g-40 | The man who cried for his goats was in your treasury. He left you an onion.
# special:clubs:book | both | g15 | m1
! May we read it aloud in the market, page after page? | Page one is about me, sire. I will read it twice. | Then it stays in our room. We read it to each other in the evening.
> yes 2 | m-6 | The Club of No read all your noes aloud in the market. It took two days. Nobody waved at you today.
> no 2 | w3 | The book of your noes stays in the back room. The Club built a shelf for it, and you got the wood that was left.

// ================================================================ the Society of Yes
# special:clubs:clara | trap | m4 | m-1
! May we sing under your window every morning at five, to thank you? | Yes? Yes! We have forty verses, and I know them all! | Of course not! You are so right! Then we will thank you quietly!
> yes 2 | g-25 | The Society of Yes sang at five again. You signed a paper with your eyes shut. It was a bill for flutes.
> no 2 | b3 | You wanted no song from the Society of Yes. A wreath hangs on your door now. It is made of bread.
# special:clubs:clara-alone | trap | m4 | m-1
! May I sing under your window every morning at five, to thank you? | Yes? Yes! My first yes from you! I will bring a drum! | Of course not! You are so right! Then I will thank you quietly!
> yes 2 | g-25 | Dame Clara sang at five again. You signed a paper with your eyes shut. It was a bill for a drum.
> no 2 | b3 | You wanted no song from Dame Clara. A wreath hangs on your door now. It is made of bread.
# special:clubs:holiday | both | g-15 m6 | m-2
! We want a holiday for you. Nobody works, and everybody thanks you. May we? | Hurray for our king! I have already told everybody! | How wise! A king who wants no thanks! We must thank you for that!
> yes 1 | b-3 | On your holiday everybody thanked you. Nobody baked. In the evening everybody was hungry, but very thankful.
> no 1 | g15 w2 | You wanted no holiday. So everybody worked. The Society of Yes thanked you for it for two hours.
# special:clubs:cake | ask | b-6 m3 | m-1
! Your cake needs flour from your store. May we have some? | Your ears will be pancakes! You will look so much like yourself! | Then we will paint you on a small biscuit! That is even better!
> yes 2 | g20 m2 | The town ate your portrait. It was a very good cake, and everybody paid for a piece. The nose went first.
> no 2 | g15 | The Society of Yes painted you on a biscuit. A traveller bought it. He thinks that you are a saint.
# special:clubs:morning | trap | m2 | m-1
! Shall I sit here tomorrow morning and say yes for you? | Yes! You see? I can do it already! | No? I would have said yes. But you are right, of course!
> yes 1 | g-50 b-4 m4 | Dame Clara said yes for you for one morning. The queue went round the whole castle. Everybody left with something.
> no 1 | m2 | You did not let Dame Clara say yes for you. She practised at home. Her husband has four dogs now.
# special:clubs:horse | trap | g-40 m1 | -
! The man who sold him to us is waiting outside. Will you pay him for the horse? | He is worth every coin! There is even a crown on his saddle! | No? Then I will tell the man. Oh! He has run away!
> yes 1 | m-2 | You paid for the horse from the Society of Yes. He went straight to his old place in your stable. He was yours.
> no 1 | g25 | You did not pay for the horse. He was your own, and the thief ran away without his bag. There was gold in it.
# special:clubs:lend | trap | g-50 m4 | -
! I say yes to everybody and lend them your gold. Shall I go on like this? | Wonderful! There is a queue already! It begins at the harbour! | No? Then I will ask them to bring it back. They will say yes, I am sure!
> yes 2 | g-20 | Dame Clara still lends your gold to everybody. Today she lent some to a goose. It had looked at her.
> no 2 | g30 | You told Dame Clara to lend no more. She asked for your gold back. It was so friendly that people brought more.
# special:clubs:garden | both | m4 | m-1
! May we pick the flowers in your own garden, too? | They will look so nice on your door! And on your windows! And on you! | Of course! Flowers have roots! You know everything!
> yes 2 | b-5 | The Society of Yes picked your whole garden. The bees moved away, and the kitchen has nothing for the soup.
> no 2 | b4 | You kept your flowers. The Society of Yes hung carrots on your door. Your kitchen was very pleased.
# special:clubs:bridge | ask | w-5 | -
! Now the mason asks for wood to mend it. Shall he have it? | Yes! And the guard is right, too! Everybody is right! | No! How right! Such a strong bridge! I will go and stand on it!
> yes 2 | g30 m1 | You gave wood for the bridge. A heavy trader drove over it and paid. Dame Clara is right again, twice.
> no 2 | w-6 m-3 | The bridge fell down. Dame Clara stood on it and agreed with the guard. She is well, but she is wet.

// ================================================================ both of them
# special:clubs:evening | both | g5 | m2
! There is only one inn, sire. Shall the Club have it on Friday? | Thank you, sire. We will sit there and say no to more beer. | Refused again! Dame Clara, the inn is yours. Please wipe your feet.
> yes 1 | g-10 | The Club of No had the inn on Friday. The Society of Yes sang outside, until a window broke. You paid for it.
> no 1 | b-3 g10 | The Society of Yes had the inn on Friday. They said yes to every dish. The cook had to ask you for bread.
# special:clubs:chess | both | m-1 g5 | m2
! I can win now. But then Dame Clara has to stand. Shall I win? | Then I win. She thanked me for it. I feel terrible. | Then I let her win. Please tell nobody in my club.
> yes 2 | w-3 m2 | Wendell Nay won the last chair. In the night he asked you for wood, and he built a second one. It is for her.
> no 2 | b3 | Dame Clara won the last chair. She was so glad that she baked for everybody. Wendell Nay took two pieces.
# special:clubs:switch | both | m2 | -
! May I leave the Club of No, sire? I want to go over to the Society of Yes. | Yes! Oh, listen to me! I can say it already! | Refused, twice! Nobody else has two. Now I am somebody in the club!
> yes 2 | b3 | {member} went over to the Society of Yes. They were so glad that they baked, and you got a piece.
> no 2 | g15 | You refused {member} twice. The Club of No was so impressed that it paid its rent early.
# special:clubs:bride | both | g-10 m3 | m-3
! May we marry, sire? Everybody would come. | A yes? For me? I must sit down for a moment. | No, then. I know that word. But this time it hurts.
> yes 2 | b-2 m2 | {member} and {other} will marry. The whole town learns to dance now. Your baker does it at work.
> no 2 | g20 | {member} and {other} may not marry. So they opened a small shop together. It is always full.
# special:clubs:wall | both | w-5 | m1
! Shall we build a wall through the inn, between the Club and the Society? | A wall. It says no on both sides. I like it already. | No wall. Then she will go on to like my coat. Every day.
> yes 2 | g10 m-2 | A wall goes through the inn now. It is quiet on both sides. The cook has to walk round the house with every soup.
> no 2 | g15 m1 | There is no wall in the inn. The Club and the Society sit at one long table. People pay to hear them.

// ================================================================ the four ends
# special:clubs:end-perhaps | gift | g20 m4 | g20 w2
! Shall our new flag hang in your hall? | Perhaps that was a good answer. Perhaps it was a very good one! | Perhaps you are right. We will hang a very small one where nobody looks.
> yes 1 | b3 | The Club of Perhaps had its first evening. They ate perhaps too much, and you got all that was left.
> no 1 | b3 | The Club of Perhaps had its first evening. They ate perhaps too much, and you got all that was left.
# special:clubs:end-wedding | gift | b4 m5 | g20 m3
! Will you come and nod to me when I have to say yes? | I said it! It was very small, but everybody heard it! | Then I will shut my eyes and think of your face. That helps, too.
> yes 1 | g20 | You nodded, and {member} said yes to {other}. The whole town cried, and then it paid.
> no 1 | g20 | At the wedding {member} said no first, from habit. Then it was a yes. The guests paid for the second try.
# special:clubs:end-school | gift | g20 m3 | g30
! May we hang your picture over the door of our school? You have taught us most. | You look very strict in it, sire. It is perfect. | One more no from you! We will hang that over the door.
> yes 1 | m2 | The school of the Club of No has opened. Nobody shouts in your queue now. They say please, and then what it is for.
> no 1 | m2 | The school of the Club of No has opened. Nobody shouts in your queue now. They say please, and then what it is for.
# special:clubs:end-nay | both | g10 m3 | g20 m-1
! The Club of No leaves the town tomorrow. Will you wave to us? | Thank you, sire. Please do not call us back. We would have to refuse. | Refused to the very end. Nobody does it like you, sire.
> yes 1 | w3 | The Club of No has left the town. You waved, and nobody waved back, for that is their rule. They left you their table.
> no 1 | w3 | The Club of No has left the town, and nobody waved. They were very proud of that. They left you their table.
# special:clubs:end-clara | both | b4 m3 | g20 m-1
! The Society of Yes leaves the town tomorrow. Will you wave to us? | You will wave! I knew it! We will name a town after your hand! | Of course not! A king has work to do! Goodbye, you wonderful king!
> yes 1 | b3 | The Society of Yes has left the town. They walked backwards to wave longer. They left you their cakes.
> no 1 | b3 | The Society of Yes has left the town, and nobody waved. They think that you cried. They left you their cakes.
`);

TALK_TEXTS.push(`
special:clubs:nay > Good day, sire. I am Wendell Nay. You once refused me, and I am still proud of it. | @ You refused me, too. I wanted {wish}. | We met at the inn, all of us. Now we are the Club of No, and I am the president.
special:clubs:nay-alone > Good day, sire. I am Wendell Nay, the president of the Club of No. | You refuse nobody, so I am the only member. The baker once refused me. That has to do.
special:clubs:bell > {before} | Every member remembers his own no, sire. But it was always so quiet.
special:clubs:badge > {before} | (nod) We all wear a badge now. They are made of old pots, and they smell of soup.
special:clubs:training > {before} | {member} wants to learn how to hear a no without tears. | @ (hop) Sire, may I have your crown?
special:clubs:honorary > {before} | You have refused so many people, sire. But who has ever refused you?
special:clubs:lessons > {before} | Our members know now how one has to ask. One smiles, and one says what it is for.
special:clubs:liar > {before} | A man at your gate cries for his seven sick goats. He has no goats. | We know all kinds of tears, sire. His come from an onion.
special:clubs:book > {before} | We have written down every no that you ever said. It is a rather thick book.

special:clubs:clara > (hop) Yes! Oh, I am too early! I am Dame Clara Verily, and you are wonderful! | @ You said yes to me! I still tell everybody! | (hop) Now we are the Society of Yes! We all got a yes from you!
special:clubs:clara-alone > (hop) Yes! I am Dame Clara Verily, and you are wonderful! | I am the Society of Yes! You say yes to nobody, so I came alone. How right of you!
special:clubs:holiday > {before} | You work too much! Everybody says so! I have asked them to!
special:clubs:cake > {before} | We are making your portrait! It is a cake, as big as a door. Your nose is a melon.
special:clubs:morning > {before} | You have to say yes so often. Your poor mouth must be so tired!
special:clubs:horse > {before} | (hop) We bought you a horse! He is brown with a white foot. He knew the way here.
special:clubs:lend > {before} | Many people wanted gold from you this week. So I lent them some of yours. | You would have said yes! So I saved you the work!
special:clubs:garden > {before} | Every day we hang a new wreath on your door! Now the meadow is empty.
special:clubs:bridge > {before} | Your guard says that the bridge is strong. I said yes! | The mason says that it will fall down. I said yes to him, too!

special:clubs:evening > I am Wendell Nay, sire, from the Club of No. We want the inn on Friday. | @ (hop) What a good idea! The Society of Yes wants it on Friday, too!
special:clubs:chess > It is about the last chair in the inn, sire. The Club and the Society play chess for it. | @ I agree with all his moves! They are so good!
special:clubs:switch > I am {member}. You refused me, so I sit in the Club of No. | It is nice there. But last week I nodded at somebody, and I liked it.
special:clubs:bride > I am {member}, from the Club of No. | @ (hop) And I am {other}, from the Society of Yes! | We are in love. My club says that this is against the rules.
special:clubs:wall > Last night the Club and the Society sang against each other. The inn has no windows left. | @ (nod) It was so loud! And everybody was so right!

special:clubs:end-perhaps > The Club and the Society talked all night, sire. I said no, and she said yes. | @ (hop) And then he said perhaps! What a beautiful word! | Now we are one club, the Club of Perhaps. Our flag has a question mark.
special:clubs:end-wedding > I am {member}, from the Club of No. I marry {other} today. | @ (hop) Yes! Yes! Yes! | But I have said no for so long. At the altar I need the other word.
special:clubs:end-school > {before} | Behind our wall we have a room of our own now, sire. It is a school. | There one learns how to ask, and how to hear a no.
special:clubs:end-nay > It is Wendell Nay, sire. Look out of the window. The Club and the Society march there. | @ (hop) With flags! We said yes to every colour! | The wall did not help. One of us has to go. I voted against it.
special:clubs:end-clara > (hop) It is me, Dame Clara! Look out of the window! We all march there with flags! | @ The wall did not help, sire. One of us has to go. | Somebody said that we should go! It was such a good idea!
`);

const CLUBS_WORDS = {
  title: 'The Club of No and the Society of Yes',
  // the two buttons
  buttons: {
    nay: { yes: 'Have the room', no: 'No room' }, 'nay-alone': { yes: 'Have the room', no: 'No room' },
    bell: { yes: 'Hang it up', no: 'No bell' }, badge: { yes: 'Take them', no: 'Not my spoons' }, training: { yes: 'Take my crown', no: 'No' },
    honorary: { yes: 'I join', no: 'I do not' }, lessons: { yes: 'Teach them', no: 'No lessons' }, liar: { yes: 'Send him away', no: 'Let him in' }, book: { yes: 'Read it', no: 'Keep it shut' },
    clara: { yes: 'Sing', no: 'Let me sleep' }, 'clara-alone': { yes: 'Sing', no: 'Let me sleep' },
    holiday: { yes: 'A holiday', no: 'No holiday' }, cake: { yes: 'Take flour', no: 'No flour' }, morning: { yes: 'Sit here', no: 'I can do it' }, horse: { yes: 'I pay him', no: 'I do not pay' },
    lend: { yes: 'Go on', no: 'Stop it' }, garden: { yes: 'Pick them', no: 'Not mine' }, bridge: { yes: 'Give him wood', no: 'No wood' },
    evening: { yes: 'The Club', no: 'The Society' }, chess: { yes: 'Win', no: 'Let her win' }, switch: { yes: 'You may go', no: 'You stay' }, bride: { yes: 'Marry', no: 'Do not marry' }, wall: { yes: 'Build a wall', no: 'No wall' },
    'end-perhaps': { yes: 'Hang it up', no: 'Not here' }, 'end-wedding': { yes: 'I come', no: 'You can do it' }, 'end-school': { yes: 'Hang it up', no: 'Not my face' },
    'end-nay': { yes: 'I wave', no: 'I do not' }, 'end-clara': { yes: 'I wave', no: 'I do not' },
  },
  // On the ribbon after the answer.
  told: {
    nay: { yes: 'The Club of No has a warm room in the inn.', no: 'The Club of No was founded with a no. They love it.' },
    'nay-alone': { yes: 'The Club of No has one member and one warm room.', no: 'The Club of No has one member. He is very happy.' },
    bell: { yes: 'A small bell hangs in the hall. It rings at every no.', no: 'The Club of No goes home to look for a pot.' },
    badge: { yes: 'The Club of No melts your silver spoons.', no: 'The badges of the Club of No still smell of soup.' },
    training: { yes: '{member} has your crown. The Club of No is shocked.', no: '{member} heard a no and did not cry.' },
    honorary: { yes: 'You are a member of the Club of No.', no: 'You refused the Club of No. They could not be prouder.' },
    lessons: { yes: 'The Club of No teaches the town how to ask.', no: 'The town goes on asking as before.' },
    liar: { yes: 'The Club of No sends the man with the onion away.', no: 'The man with the seven goats comes in.' },
    book: { yes: 'The Club of No reads the book of your noes aloud.', no: 'The book of your noes stays shut.' },
    clara: { yes: 'The Society of Yes will sing at five in the morning.', no: 'The Society of Yes is founded, and it lets you sleep.' },
    'clara-alone': { yes: 'Dame Clara will sing at five in the morning.', no: 'Dame Clara lets you sleep. She agrees with you.' },
    holiday: { yes: 'Tomorrow nobody works. Everybody thanks you.', no: 'There is no holiday. Everybody works tomorrow.' },
    cake: { yes: 'The Society of Yes bakes your portrait.', no: 'The Society of Yes paints you on a biscuit.' },
    morning: { yes: 'Tomorrow Dame Clara says yes for you.', no: 'You say yes and no yourself.' },
    horse: { yes: 'You paid for a horse. He seems to know you.', no: 'The man who sold the horse has run away.' },
    lend: { yes: 'Dame Clara goes on lending your gold.', no: 'Dame Clara asks for your gold back.' },
    garden: { yes: 'The Society of Yes picks your garden.', no: 'Your flowers stay in the garden.' },
    bridge: { yes: 'The mason mends the bridge.', no: 'Nobody mends the bridge.' },
    evening: { yes: 'The Club of No has the inn on Friday.', no: 'The Society of Yes has the inn on Friday.' },
    chess: { yes: 'Wendell Nay wins the last chair.', no: 'Dame Clara wins the last chair.' },
    switch: { yes: '{member} goes over to the Society of Yes.', no: '{member} stays in the Club of No.' },
    bride: { yes: '{member} and {other} may marry.', no: '{member} and {other} may not marry.' },
    wall: { yes: 'A wall goes through the inn, from door to door.', no: 'The Club and the Society stay at one table.' },
    'end-perhaps': { yes: 'The Club of Perhaps hangs its flag in your hall.', no: 'The Club of Perhaps hangs a very small flag.' },
    'end-wedding': { yes: '{member} says yes, and everybody hears it.', no: '{member} says yes. It took two tries.' },
    'end-school': { yes: 'Your face hangs over the door of a school.', no: 'Your last no hangs over the door of a school.' },
    'end-nay': { yes: 'You wave, and the Club of No walks out of the gate.', no: 'The Club of No walks out of the gate, very upright.' },
    'end-clara': { yes: 'You wave, and the Society of Yes waves with both hands.', no: 'The Society of Yes walks out of the gate and sings.' },
  },
  // The first bubble of a president: who it is, and what the king said the last time.
  before: {
    'nay:yes': 'It is Wendell Nay, sire, from the Club of No. You gave us a room. It is warm.',
    'nay:no': 'It is Wendell Nay, sire, from the Club of No. You gave us no room. We tell everybody.',
    'nay-alone:yes': 'It is Wendell Nay, sire, from the Club of No. You gave us a room, and we are more now.',
    'nay-alone:no': 'It is Wendell Nay, sire, from the Club of No. You refused me, and now I have members.',
    'bell:yes': 'It is Wendell Nay, sire, from the Club of No. Our bell rings very well in here.',
    'bell:no': 'It is Wendell Nay, sire, from the Club of No. You wanted no bell. The pot has a hole now.',
    'badge:yes': 'It is Wendell Nay, sire, from the Club of No. We thank you for your spoons.',
    'badge:no': 'It is Wendell Nay, sire, from the Club of No. You kept your spoons. We understand.',
    'training:yes': 'It is Wendell Nay, sire, from the Club of No. We still talk about the crown.',
    'training:no': 'It is Wendell Nay, sire, from the Club of No. Your last no was a great help.',
    'honorary:yes': 'It is Wendell Nay, sire, from the Club of No. Good day, dear member.',
    'honorary:no': 'It is Wendell Nay, sire, from the Club of No. You did not join us. We still clap.',
    'lessons:yes': 'It is Wendell Nay, sire, from the Club of No. Our lessons are very full.',
    'lessons:no': 'It is Wendell Nay, sire, from the Club of No. You wanted no lessons. We teach the cat.',
    'liar:yes': 'It is Wendell Nay, sire, from the Club of No. The man with the onion is gone.',
    'liar:no': 'It is Wendell Nay, sire, from the Club of No. I did tell you about the onion.',
    'book:yes': 'It is Wendell Nay, sire, from the Club of No. Page one was a great success.',
    'book:no': 'It is Wendell Nay, sire, from the Club of No. Our book is still shut, as you wished.',
    'clara:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! Did you like our song at five?',
    'clara:no': 'Yes! It is me, Dame Clara, from the Society of Yes! Did you sleep well without us?',
    'clara-alone:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! Did you like my drum at five?',
    'clara-alone:no': 'Yes! It is me, Dame Clara, from the Society of Yes! Did you sleep well?',
    'holiday:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! What a holiday that was!',
    'holiday:no': 'Yes! It is me, Dame Clara, from the Society of Yes! We still thank you for no holiday!',
    'cake:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! You tasted so good as a cake!',
    'cake:no': 'Yes! It is me, Dame Clara, from the Society of Yes! You look so nice on a biscuit!',
    'morning:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! I loved that morning on your chair!',
    'morning:no': 'Yes! It is me, Dame Clara, from the Society of Yes! You say yes much better than I do!',
    'horse:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! How is your new horse?',
    'horse:no': 'Yes! It is me, Dame Clara, from the Society of Yes! You were so right about the horse!',
    'lend:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! Everybody has your gold now!',
    'lend:no': 'Yes! It is me, Dame Clara, from the Society of Yes! I lend nothing now, as you wished!',
    'garden:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! Your flowers were so pretty!',
    'garden:no': 'Yes! It is me, Dame Clara, from the Society of Yes! We hang carrots on your door now!',
    'bridge:yes': 'Yes! It is me, Dame Clara, from the Society of Yes! The bridge is so strong now!',
    'bridge:no': 'Yes! It is me, Dame Clara, from the Society of Yes! I am nearly dry again!',
  },
  hello: { no: 'It is Wendell Nay, sire, from the Club of No.', yes: 'Yes! It is me, Dame Clara, from the Society of Yes!' },
  // What somebody had wanted from the king, by what it would have cost him.
  wishes: { gold: 'only a little gold', bread: 'only some bread', wood: 'only some wood', people: 'only a few helping hands', other: 'only one small thing' },
  // In the evening, one after the other, as long as both of them are in the town.
  evenings: [
    ['g5', 'The Club of No ate at the inn. They refused the second bowl, and paid at once.'],
    ['m1', 'The Society of Yes hung a wreath on your door. The old one is still under it.'],
    ['m1', 'The Club of No met tonight. All voted against going home.'],
    ['b1', 'The Society of Yes sang for the baker. He gave you a loaf to make it stop.'],
  ],
  // The four ends. "bow" is said when a member of the school gets a yes.
  ends: {
    perhaps: { name: 'The Club of Perhaps', about: 'A flag with a question mark. The Club and the Society sit under it, and perhaps they agree.', news: 'The Club of Perhaps has thought about your wood all night. Perhaps you need more. Here it is.' },
    wedding: { name: 'Two small figures from a cake', about: 'One came from the Club of No, the other from the Society of Yes. They said yes, both of them.', news: 'The two from the Club and the Society baked together. She put raisins in, he took them out.' },
    school: { name: 'A small blackboard', about: 'It comes from the school of the Club of No. "Please" stands on it, and it is spelled right.', news: 'The school of the Club of No paid its rent. They had asked if they might.' },
    march: { name: 'The flag that stayed behind', about: 'The Club and the Society marched past your window. One of them went on, and lost a flag.', news: 'A letter came from the club that has left the town. They miss you, and they sent some gold.' },
  },
  asksWell: 'That was somebody from the school of the Club of No. One thanks well there, too.',
};

NIGHT_TEXTS.push(`
# clubsongs | good | clubs-both
! The Club and the Society sing against each other under your window! One song is yes, the other is no.
/ Clap | Shut the window
= yes 60 | g25 m2 | You clapped for both. That had never happened to them. They passed a hat round, and they gave it to you.
= yes 40 | g-15 m1 | You clapped, and they sang it all again. At three in the morning a window broke. Both sides thanked you.
= no 50 | m1 | You shut the window. The Club of No cheered. The Society said how right you were. Then everybody went home.
= no 50 | b3 m-2 | You shut the window, and they sang louder. In the morning somebody had left bread there, to say sorry.
~ Nobody knows who began. The Club says that it was not the Club. The Society says yes to that.
- yes clubs:clara | You let the Society sing for you on day {d}. Tonight the Club of No wanted to be heard, too.
- yes clubs:clara-alone | You let Dame Clara sing for you on day {d}. Tonight the Club of No wanted to be heard, too.
- yes clubs:evening | You gave the inn to the Club on day {d}. So the Society sings in the street, and the Club sings back.
- no clubs:evening | You gave the inn to the Society on day {d}. So the Club sings in the street, and the Society sings back.
- no clubs:wall | You wanted no wall between them on day {d}. So now they do everything together. Also this.
- no clubs:bell | You wanted no bell on day {d}. So the Club of No brought its pot along.

# clubmoon | good | clubs-both
! Two people sit on the roof of the inn. One is from the Club of No, the other is from the Society of Yes.
. m4 b2 | She asked if the moon was nice. He said no. Then he looked again, and he said perhaps. They left you some cake.
~ Nobody had told them that they may not.
- yes clubs:bride | You said on day {d} that two of them may marry. Now all the others look at each other, too.
- yes clubs:switch | You let somebody change sides on day {d}. Since then the two clubs visit each other at night.
- no clubs:switch | You let nobody change sides on day {d}. So they meet on the roof, where there are no sides.
- no clubs:chess | You wanted Dame Clara to win the last chair on day {d}. There is room for two on a roof.
- yes clubs:wall | You put a wall into the inn on day {d}. A wall ends at the roof.
`);
