// Everything that is said about the king's byname, see court/byname.js.
//
// BYNAME_WORDS.names: a short name -> {
//   title     what the town calls him, so that "They call you ..." and "King" fit together
//   because   why, on the evening when the name is given. It has to be true whenever the rule in court/byname.js is true
//   good, bad what comes of it in the next week, one of each: "b4 | line". The two sides are worth the same
//   heard     what a guest says before he comes to the point. "town:" only a villager, "trade:" only somebody who has something to sell
//   cold      what they say when the king has not been like that for some days
// }
const BYNAME_WORDS = {
  names: {
    open: {
      title: 'the King with the Open Hand', because: 'You give something to nearly everybody who asks.',
      good: ['b4 | Somebody whom you once helped put a basket before your door. He did not say his name.', 'b3 m1 | The baker heard that you give to everybody. So he gave you something, too.'],
      bad: ['w-4 | Somebody took your garden chair. He said that the King with the Open Hand would not mind.', 'g-20 | Some guests took your spoons home. They thought that they were presents.'],
      heard: [
        'So you are the King with the Open Hand. May I see it?', 'They call you the King with the Open Hand. I came as fast as I could.', 'My aunt says that your hand is always open. She sends me.', 'The King with the Open Hand! My whole street wants to come.',
        'town: We all talk about your open hand. Some of us count the fingers.', 'town: You gave my neighbour something. Now he is nice to me, too.', 'trade: The King with the Open Hand. My wife said: be fair to him.', 'trade: An open hand is good for trade, they say.',
      ],
      cold: ['They call you the King with the Open Hand. But you have closed it this week.', 'My neighbour got nothing here. The board with the open hand is getting cold.'],
    },
    locked: {
      title: 'the King with the Locked Chest', because: 'Most people who ask you for something go home without it.',
      good: ['w3 | A thief heard about your locked chest and gave up. He sold his ladder to your guard.', 'g12 | A merchant trusts a king who keeps his gold. He paid you early.'],
      bad: ['m-2 | The children play King with the Locked Chest. Nobody wants to be the king.', 'b-3 | The baker gave you old bread. The new bread is locked away, he said.'],
      heard: [
        'So you are the King with the Locked Chest. I ask all the same.', 'They call you the King with the Locked Chest. Is the key lost?', 'My brother made a bet that you say no. He is waiting outside.', 'The King with the Locked Chest! I have brought my own chair and time.',
        'town: They say that even the mice bring their own bread to you.', 'town: My neighbour says that your chest has rust on it.', 'trade: A king who keeps his gold still has some. I like that.', 'trade: The King with the Locked Chest. You know what things are worth.',
      ],
      cold: ['They call you the King with the Locked Chest. But I heard it open this week.', 'You gave something away! The board with the lock is getting cold.'],
    },
    yes: {
      title: 'King Yes-Yes', because: 'You say yes, and then you say yes again.',
      good: ['m2 | A farmer named a road after you. One can walk on it in one direction only: yes.', 'w3 | Everybody likes to talk to King Yes-Yes. Somebody brought flowers, and somebody brought firewood.'],
      bad: ['g-12 | Somebody sent you a bill. You had only nodded to him in the street.', 'b-3 | A man moved his pigs into your yard. He says that you said yes.'],
      heard: [
        'So you are King Yes-Yes. My cousin was right, you nod already.', 'They call you King Yes-Yes. Then this will be quick.', 'King Yes-Yes! I have practised my thank you.', 'My brother says that you cannot say no. Is that true?',
        'town: My children want you as a father. They heard about your yes.', 'town: They say that you say yes in your sleep, too.', 'trade: King Yes-Yes! I have waited all my life for you.', 'trade: They told me to ask you twice. The second yes is free.',
      ],
      cold: ['King Yes-Yes said no? Today? The town is sitting down.', 'More than one no this week! The board on your wall is getting cold.'],
    },
    fox: {
      title: 'the Fox', because: 'Liars came to you, and you saw through them.',
      good: ['g12 | A crook saw your window and turned round. He lost his purse on the way.', 'm2 | Mothers tell their children to be as clever as the Fox. Some of them try it.'],
      bad: ['g-12 | Crooks from far away want to beat the Fox. One of them did it, at your back door.', 'm-2 | An honest man did not come to you. He was afraid that the Fox would not believe him.'],
      heard: [
        'So you are the Fox. I will only tell you the truth. Mostly.', 'They call you the Fox. Please do not look at me like that.', 'My uncle wanted to trick you. He has gone home again.', 'The Fox! I have written down what is true, so that I do not forget it.',
        'town: They call you the Fox. My hens are a little worried.', 'town: The liars at the inn are very quiet since they know you.', 'trade: The Fox himself! Then I had better clean my scales.', 'trade: They say that you can smell a bad coin.',
      ],
      cold: ['They call you the Fox. But I heard that somebody has tricked you.', 'The liars laugh again at the inn. The board with the fox is getting cold.'],
    },
    easy: {
      title: 'the Easy King', because: 'More than one liar has come to you, and you believed them.',
      good: ['b3 | Honest people like the Easy King, because he believes them. One of them brought you eggs and bread.', 'm2 | Nobody is afraid to tell you something. The whole town sleeps better.'],
      bad: ['g-10 | Somebody sold your own ladder to your guard.', 'b-3 | A man said that he was your uncle, and ate with the cook. He was nobody\'s uncle.'],
      heard: [
        'So you are the Easy King. My cousin was right.', 'They call you the Easy King. I tell the truth, but nobody believes me that.', 'The Easy King! Somebody at the gate sells tickets to you.', 'My brother says that you believe everything. He is a duke, by the way.',
        'town: They call you the Easy King. Please lock your door at night.', 'town: At the inn they tell what they have told you. They laugh a lot.', 'trade: The Easy King! They all want to stand before me in the queue.', 'trade: I am an honest man. The one behind me says so, too.',
      ],
      cold: ['They call you the Easy King. But the last liar went home with nothing!', 'You saw through somebody! The Easy King is not so easy any more.'],
    },
    fair: {
      title: 'the Fair', because: 'You listen first. Then it is sometimes a yes, and sometimes a no.',
      good: ['w3 | Two farmers had a quarrel about wood. They asked what the Fair would say, and shared it with you.', 'g12 | People from the next town came to look at a fair king. They bought something, too.'],
      bad: ['g-12 | A rich man moved his shop away. He had hoped for a king who is less fair.', 'm-2 | Both sides of a quarrel are angry with you. That is how one knows that you were fair.'],
      heard: [
        'So you are the Fair. Then I will wait for my turn.', 'They call you the Fair. I have brought both sides of my story.', 'My sister says that you listen. That is new for me.', 'The Fair! Then I must be fair, too. What a pity.',
        'town: They call you the Fair. My neighbour and I quarrel much less now.', 'town: My boy cuts his cake very exactly since he knows about you.', 'trade: The Fair! Then I take my thumb off the scales.', 'trade: They say that one gets a fair price here.',
      ],
      cold: ['They call you the Fair. But this week you had only one answer for all.', 'People say that they know your answer before they ask. The board is getting cold.'],
    },
    hungry: {
      title: 'the Hungry', because: 'When somebody talks about food, you say yes.',
      good: ['b4 | Every cook in the town wants to hear what the Hungry says. You got a pie to try.', 'g12 | The baker put your face on his buns. He sells a lot of them, and you get a part.'],
      bad: ['b-4 | Your cook made dinner, and then a second dinner. The store felt it.', 'm-2 | Poor children asked if the Hungry had left anything for them.'],
      heard: [
        'So you are the Hungry. I have hidden my lunch.', 'They call you the Hungry. I waited until you had eaten.', 'My mother says that I must not smell of cake here. Do I?', 'The Hungry! Is it true that you know every baker by name?',
        'town: They call you the Hungry. The hens walk faster past your gate.', 'town: We can hear your stomach down at the well.', 'trade: The Hungry! I should have come with cheese.', 'trade: They say that you like to try things first. And second.',
      ],
      cold: ['They call you the Hungry. But they say that you left something on your plate.', 'The baker says that you walked past his window. He is worried.'],
    },
    beasts: {
      title: 'the King of Beasts', because: 'Animals come to you, and you say yes to them.',
      good: ['b3 | A cow walked into your yard and gave milk. The cook made cheese buns of it.', 'm2 | The birds sing at your window first. The whole street gets up happy.'],
      bad: ['w-3 | Beavers heard about the King of Beasts. They took your firewood as a present.', 'g-10 | A goose slept in your coat. The coat needed a tailor.'],
      heard: [
        'So you are the King of Beasts. My dog sends his love.', 'They call you the King of Beasts. Is this chair free, or is it for a goat?', 'My cat told me where to find you. Well, she looked in this direction.', 'The King of Beasts! I have wiped my feet. All of them.',
        'town: The cows look at the castle in the evening. They call you their king.', 'town: My donkey bows when he hears your name.', 'trade: The King of Beasts! Do you have a cousin with a fur coat?', 'trade: I asked my horse. He says that I can trust you.',
      ],
      cold: ['They call you the King of Beasts. But the ducks say that you were rude.', 'My dog does not bark your name any more. The board is getting cold.'],
    },
    maybe: {
      title: 'King Maybe', because: 'After a yes comes a no, and after a no comes a yes.',
      good: ['g12 | The inn takes bets on the next answer of King Maybe. It sent you a part of the money.', 'w2 m1 | The crooks stay away. Nobody can make a plan with King Maybe.'],
      bad: ['b-3 | The miller waited for your yes, and then for your no. The flour got wet.', 'm-2 | A man asked his girl to marry him. She said maybe, like the king.'],
      heard: [
        'So you are King Maybe. Did the last one get a yes or a no?', 'They call you King Maybe. I have two faces ready, a glad one and a sad one.', 'I counted the people before me. It should be my turn for a yes.', 'King Maybe! My cousin says that one must come on an even day.',
        'town: We make bets on you at the inn. Please do not look at me.', 'town: My wife asks what the king will say. I say: maybe.', 'trade: King Maybe! I have packed for both answers.', 'trade: They told me to ask, and then to shut my eyes.',
      ],
      cold: ['They call you King Maybe. But you gave the same answer again and again!', 'The inn takes no more bets. Everybody knows what you say now.'],
    },
    beloved: {
      title: 'the Beloved', because: 'People go home from you happier than they came.',
      good: ['m2 | Somebody swept your steps in the night. It was half the town.', 'b3 | Somebody left a cake for you. There was a heart on it.'],
      bad: ['w-3 | People waited under your window until midnight. They burned your firewood.', 'g-10 | The school was empty, because everybody wanted to see you. The teacher sent you a bill.'],
      heard: [
        'So you are the Beloved. My sister wants a hair from your beard.', 'They call you the Beloved. I am a little nervous.', 'My grandmother has a picture of you. It looks like a potato, but she loves it.', 'The Beloved! They told me to say hello from everybody.',
        'town: They call you the Beloved. My boy has your name now. So has my goat.', 'town: When you laugh, they can hear it at the well. Then they laugh, too.', 'trade: The Beloved! Everything with your face on it sells.', 'trade: I would give you a good price, but my heart is beating so.',
      ],
      cold: ['They call you the Beloved. But some people went home with long faces.', 'Nobody has swept your steps this week. The board is getting cold.'],
    },
    feared: {
      title: 'the Feared', because: 'You often say no, and people go home sad.',
      good: ['g12 | Everybody paid the toll today. Also the man who has no cart.', 'w3 | Nobody stole anything from the Feared this week. The guard had time to chop wood.'],
      bad: ['p-1 | Somebody moved away in the night. He left very quietly, because of you.', 'm-2 | The children stopped singing when your window opened.'],
      heard: [
        'So you are the Feared. I have told my family goodbye.', 'They call you the Feared. I only want to ask, and then I run.', 'My knees said no, but my wife said go.', 'The Feared! You are smaller than I thought. Oh. I said that aloud.',
        'town: They call you the Feared. The dogs do not bark in your street.', 'town: We all think that you are very nice. Is that right?', 'trade: The Feared! My price is good. Is it good? I can change it.', 'trade: They told me not to look at your eyes. They are brown.',
      ],
      cold: ['They call you the Feared. But somebody saw you smile this week.', 'The children sing in your street again. The board is getting cold.'],
    },
    penny: {
      title: 'King No-Penny', because: 'There was no gold in your chest, and even less than that.',
      good: ['b3 | Somebody put bread on your step. On the paper stood: we all know how it is.', 'm2 | The inn drank to King No-Penny. They laughed, but it was a kind laugh.'],
      bad: ['g-10 | A merchant sent you the old bill again. He does not trust King No-Penny.', 'w-2 | Somebody took a leg of your table for a debt. The table leans now.'],
      heard: [
        'So you are King No-Penny. I know how that is.', 'They call you King No-Penny. I did not bring a bag for the gold.', 'My mother says that I must not ask you for much.', 'King No-Penny! You have no holes in your shoes. That surprises me.',
        'town: They call you King No-Penny. We like you all the same.', 'town: I put a button into the box for you. It was a good button.', 'trade: King No-Penny! May I see the gold first?', 'trade: They told me to count my fingers after we shake hands.',
      ],
      cold: ['They call you King No-Penny. But I hear something in your chest again!', 'They say that you have paid. The board on your wall is getting cold.'],
    },
  },
  nib: {
    buttons: { yes: 'Paint it', no: 'No board' },
    given: 'In the town they have a name for you now: {name}.',
    again: 'In the town they still call you {name}.',
    changed: 'The old name does not fit any more. In the town they call you {name} now.',
    book: 'What the town has called you',
  },
};

// ---- Nib the sign painter comes with every new name: "nib" for the first one, "next" for all others.
const NIBS_COMING = `
> yes 0 | - | Now everybody can read it on your wall: {name}.
> yes 3 | g20 | You let Nib hang up his board. People pay him to look at it, and he gives you your part.
> no 0 | - | Nib hides the board under his coat. Now everybody asks him what is on it.
> no 2 | b-2 | You did not want the board of Nib. He told your cook all about it, and that took three dinners.`;
COURT_TEXTS.push(Object.entries(BYNAME_WORDS.names).map(([key, { title }]) => `
# special:byname:nib-${key} | ask | w-2 m2 | m-1
! They call you ${title}. May I paint it on a board and hang it on your wall? | Then I paint it now. Please do not lean on it today. | Then I put the board under my coat. It is a big coat.
${NIBS_COMING.replace('{name}', title)}
# special:byname:next-${key} | ask | w-2 m2 | m-1
! They call you ${title} now. May I hang up the new name? | Then I paint it over the old one. One can still see that a little. | Then I put the board under my coat. It is a big coat.
${NIBS_COMING.replace('{name}', title)}
`).join(''));
TALK_TEXTS.push(Object.keys(BYNAME_WORDS.names).map((key) => `
special:byname:nib-${key} > (nod) I am Nib, and I paint signs. | They have a name for you in the town. It was not my idea.
special:byname:next-${key} > (nod) It is Nib again, the sign painter. | The old name does not fit you any more. They have a new one.
`).join(''));

// ---- one visit of the week belongs to the name
COURT_TEXTS.push(`
// ---- the King with the Open Hand
# special:byname:open-glove | ask | g-15 | m-1
! I want to sew one very big glove for you. Will you pay for the leather? | Then I measure your hand. Please stop giving for a moment. | Then keep it in your pocket. But then they cannot find it.
> yes 2 | g25 m3 | You paid Pernel for a glove. It has a hole in the palm, for giving. Now everybody wants one.
> no 2 | m-2 | You did not want the glove of Pernel. Now people bring you hot stones for your open hand.
# special:byname:open-field | gift | b5 | m-1
! This is the first bread from my own field. It is for you. Will you take it? | It is a bit flat. My field is young. | Then I give it to somebody else. You have shown me how that goes.
> yes 2 | g20 m1 | You took the first bread of Edric. Now others bring back what you gave them. It is gold, and some socks.
> no 1 | b2 | You did not take the bread of Edric. He gave it to your guard, and the guard shared it with you.
# special:byname:open-numbers | tempt | g30 | m1
! I could sell them numbers for the queue, and you get a part. May I? | Number one is already sold. To me. | Then they go on pushing. The strong ones are always first.
> yes 2 | m-7 | You let Avice sell numbers. Now the poor stand at the end, and the rich come twice.
> no 2 | b8 | You did not let Avice sell numbers. The people in the queue shared their lunch, and you got some.

// ---- the King with the Locked Chest
# special:byname:locked-lock | trap | g-20 | m1
! With my lock your chest is safe from everybody. Will you buy it? | Here are nine keys. One of them fits. I have forgotten which. | Then I sell it to a thief. He wants to be safe from thieves.
> yes 2 | g-10 w-3 | You bought the lock of Jabez. No key fitted. The guard opened your chest with an axe.
> no 2 | g25 | You did not buy the lock of Jabez. A thief bought it. He could not open his own chest, but your guard could.
# special:byname:locked-coin | ask | g-10 | m-1
! This coin is for somebody who needs it. Will you add one of yours, and give both away? | You did it! I will tell mother. She must sit down first. | Then I do it alone. I am small, but it is not far.
> yes 2 | m4 | You and Merribel gave some gold away. Her mother told the whole street. Nobody believed her at first.
> no 2 | m-3 | You did not help Merribel with her coin. She gave it away alone, and the whole street watched her.
# special:byname:locked-moths | risk | - | -
! Moths only live where nothing ever moves. May I open your chest and let the air in? | Oh! They are fat. They must have been there for years. | Then they stay. They have a very quiet home.
> yes 1 70% | g40 | Ulric let air into your chest. Under the moths lay gold that you had forgotten.
> yes 1 30% | g-20 | Ulric let air into your chest. A moth flew away with a paper. It was money that somebody owed you.
> no 2 | g-10 | You did not want air in your chest. The moths have eaten your best purse, and the gold fell out.

// ---- King Yes-Yes
# special:byname:yes-bet | trap | m-3 | g20
! When you say yes now, I win my bet. May I put this turnip on your head? | Yes! I win! Do not move, they all want to see it. | No? He said no! I have never lost so gladly.
> yes 1 | g-10 | You let Cuddy put a turnip on your head. The hat maker sent you a bill. He says that nobody buys hats now.
> no 1 | m2 | You did not let Cuddy put a turnip on your head. Now people say that King Yes-Yes can do more than nod.
# special:byname:yes-paper | trap | - | -
! My paper is long, and you have so much to do. Will you sign it without reading? | Wonderful. Just here. And here. And on my sleeve. | You want to READ it? Nobody has ever wanted that.
> yes 2 | g-40 | You signed the paper of Lucas Inkwell. It said that you pay for his new roof.
> no 2 | g25 | You did not sign the paper of Lucas Inkwell. Your clerk read it, and Lucas had to pay for the ink.
# special:byname:yes-lesson | ask | g-10 | m1
! I can teach you a small no. It does not hurt. Will you pay for one lesson? | Good. Say after me: no. Louder. Now without crying. | That was a no! My dear, you can do it already!
> yes 2 | g45 | Goody Nettlefold taught you a small no. You used it on a man who sold wet matches. That saved your gold.
> no 2 | m2 | You said no to Goody Nettlefold, all alone. She told everybody, and she was very proud.

// ---- the Fox
# special:byname:fox-contest | risk | g-10 | -
! Who tells the best lie? All the liars want to meet the Fox. Will you come and tell one? | It is on Friday. Or is it? You see, it has begun. | Then we say that you came. Nobody will notice, it is our work.
> yes 2 60% | g50 m2 | You went to the contest of the liars. You said that a king is never tired. You won the first prize.
> yes 2 40% | m3 | You went to the contest of the liars. An old lady won. She said that she did not know the rules.
> no 2 | g-15 | You did not go to the contest of the liars. So they came to you, and practised on your guard.
# special:byname:fox-pupil | both | m3 | m-3
! I tricked my teacher, and now I have his hat. Must I give it back? | Oh. All right. Is that how a Fox does it? | Hooray! I will be just like you!
> yes 2 | m2 | You told Wat to give the hat back. His teacher laughed, and now they play chess.
> no 2 | g-15 | You let Wat keep the hat. He has learned a lot from you. Today he has your purse.
# special:byname:fox-hens | ask | w-3 | -
! My hens heard that a fox is king, and now they do not sleep. Will you give me wood for a fence? | Thank you. Please do not smile at them when you walk past. | Then I tell them stories. They only like the ones without you.
> yes 2 | b12 | You gave Mother Clutch wood for a fence. Her hens sleep well, and she brought you a mountain of eggs.
> no 2 | b-3 | You gave Mother Clutch no fence. Her hens moved into your bread store. There is no fox, they think.

// ---- the Easy King
# special:byname:easy-bridge | trap | g-30 | -
! The miller thinks that the bridge is his. You and I know better. Will you buy it from me? | Here is the bridge. You must pick it up yourself. | You are not as easy as they say. I must talk to my cousin.
> yes 2 | m-3 | You bought a bridge from Honest Jack. It belongs to the miller. He waves when he takes your toll.
> no 2 | b10 | You did not buy the bridge from Honest Jack. It belongs to the miller. He sent you a sack of flour.
# special:byname:easy-glasses | ask | g-15 | -
! You may bring them back on Friday when you do not like them. Will you buy a pair? | Now look at me. You see? I am not lying. | Then look twice at everybody. That costs nothing.
> yes 2 | g50 | You bought glasses from Sabina. With them you saw that a gold ring was only paint. That saved you a lot.
> no 2 | g-15 | You did not buy glasses from Sabina. Yesterday somebody sold you a gold ring. The gold comes off.
# special:byname:easy-cousin | trap | b-3 | m1
! We have never met, so you cannot know my face. May I live with you, cousin? | Cousin! I take the room with the big bed. | Then I go to my other cousin. He is a bishop. I think.
> yes 2 | g-20 | You took Godwin in as a cousin. He was not your cousin. He is gone, and so are the candlesticks.
> no 2 | m2 | You did not take Godwin in as a cousin. The bishop did. Now the bishop looks for his candlesticks.

// ---- the Fair
# special:byname:fair-cake | trap | b2 m-2 | m2
! My brother cut our cake, and I may choose. But one half is bigger. Will you eat the big half for us? | Oh. Now we both have less. Is that fair? | Then we cut it again. We cut until it is right.
> yes 1 | m-2 | You ate the cake of Wynn and his brother, so that it was fair. They want a new judge.
> no 1 | m2 | You did not eat the cake of Wynn. He and his brother cut it so often that the whole street got a piece.
# special:byname:fair-judge | ask | b-4 | m-1
! We have no judge at home. We throw a shoe. May my people come to you with their quarrels? | Thank you. I will tell them to put their shoes on again. | Then we go on with the shoe. It is a hard one.
> yes 3 | g40 m1 | You let the people of Mayor Evenhand come to you. They quarrel less now, and they paid for the judge.
> no 3 | m-2 | You did not want the quarrels of Mayor Evenhand. His people threw the shoe again. It flew as far as your gate.
# special:byname:fair-tree | both | g-15 m4 | g10 m-4
! My plum tree stands on my side of the fence. My neighbour pays you more tax. Must he give it back? | You are the Fair. I was not sure until now. | I see. A fair is also a place where one buys things.
> yes 2 | b10 | You gave the plum tree back to the widow Plumley. She baked for a whole day, and you got the best cake.
> no 2 | m-2 | You let the rich man keep the plum tree of the widow Plumley. The plums were sour. People say: good.

// ---- the Hungry
# special:byname:hungry-pie | both | m4 | b4 m-4
! This pie is for the poor house. It smells good, I know. May I carry it past you? | Thank you. Please shut your eyes. And your nose. | Oh. Then you eat it. I will say that it fell down.
> yes 2 | b8 | You let the pie of Berrit go to the poor house. They sent you the empty dish. Berrit filled it for you.
> no 2 | m-3 | You ate the pie of Berrit. In the poor house they had soup. They know who had the pie.
# special:byname:hungry-soup | ask | m-1 | -
! Your trousers told me everything. Will you eat only soup until I come back? | Good. The soup is thin. So will you be. | Then tell your tailor that I tried.
> yes 3 | b14 m1 | You ate only soup, as Doctor Pease wanted. Your store is full, and you can see your shoes again.
> no 3 | b-5 g-10 | You did not want the soup of Doctor Pease. Then you ate a second dinner, and your chair broke.
# special:byname:hungry-contest | risk | b-3 | m-1
! I once ate more than a bear. The bear was ill. Will you eat dumplings against me? | Then I stop eating now. I start again in an hour. | Then I eat against the bear again. He wants it, too.
> yes 2 55% | g50 | You ate dumplings against Big Torsten, and you won. People paid to see it. You could not get up until Sunday.
> yes 2 45% | m3 | You ate dumplings against Big Torsten, and he won. He carried you home. The whole town walked beside you.
> no 2 | m-1 | You did not eat against Big Torsten. The bear won this time. People had hoped for you.

// ---- the King of Beasts
# special:byname:beasts-donkey | ask | w-2 | -
! My donkey wants one day in the week without work. He told me with his ears. Do you give it to him? | Look at his ears! That means thank you. | Then you must tell him. I do not dare.
> yes 2 | w8 m3 | You gave the donkey of Cressida his Sundays free. Now he works so well that the horses are angry.
> no 2 | w-5 | You gave the donkey of Cressida no Sundays. He sat down on the bridge, and your wood could not pass.
# special:byname:beasts-trousers | ask | g-15 m2 | m-3
! Your dog bit me, then your cat, and then your goose. Will you pay for new trousers? | Thank you. I take thick ones. The goose is still outside. | Then I go home backwards. It looks better from the front.
> yes 2 | b8 | You paid for the trousers of Hartley Heel. He brings bread to your goose now, and she lets him pass.
> no 2 | g-10 | You did not pay for the trousers of Hartley Heel. No other messenger will come to you now. Not for this price.
# special:byname:beasts-wolf | ask | b-4 | -
! The wolf heard that the King of Beasts lives here. He is thin, and he waits politely. Do we feed him? | He says thank you. I think. He has so many teeth. | Then I tell him no. From inside, through the window.
> yes 3 | b10 m2 | You fed the wolf at the gate of Ivor Woolgate. Now he guards the sheep. They call him Uncle.
> no 2 | b-6 | You did not feed the wolf at the gate of Ivor Woolgate. So he helped himself, and he took a sheep.

// ---- King Maybe
# special:byname:maybe-tuesday | ask | w-3 m2 | m-3
! We live under one roof, and it has a hole. We have waited since Tuesday. May we mend it? | A yes! Quick, before he says something else! | A no. Good. Then we come back when it is a yes again.
> yes 2 | m2 | You let Elspeth and her brother mend their roof. They hammered all night, before you could change your mind.
> no 2 | w-3 | You did not let Elspeth and her brother mend their roof. It fell down. Now it needs much more wood.
# special:byname:maybe-coin | trap | g-10 | m1
! One side says yes, and the other side says no. Then you never have to think. Will you buy my coin? | Throw it whenever somebody asks. It is never tired. | You have thought about that by yourself! It was hard, I could see it.
> yes 2 | g-20 | You bought the coin of Flip Tanner. It fell into the well. The clerk said yes to everybody that day.
> no 2 | m2 | You did not buy the coin of Flip Tanner. He throws it himself now. It told him to go home.
# special:byname:maybe-flag | both | w-2 | m-1
! A green flag for a yes day, a red one for a no day. May I put them on your roof? | Then everybody can see it from home. Is it green today? | Then they go on asking the cat. She sits in your window.
> yes 2 | b-4 m4 | You let Wenda put flags on your roof. On the green day everybody came. On the red day it was very quiet.
> no 2 | g25 | You did not want the flags of Wenda. The inn still takes bets on you, and it sent you a part.

// ---- the Beloved
# special:byname:beloved-loan | both | g25 m-4 | m3
! Our own king is so dull. We want to borrow you for a day. Will you come and wave? | We bring you back in the evening. Probably. | I understand. I would not lend you, either.
> yes 2 | g25 | You waved for a day in the valley of Florentine. They sent you their own king as a present. You sent him back.
> no 2 | b3 | You did not go to the valley of Florentine. Your people heard it, and they cooked for you.
# special:byname:beloved-song | tempt | m4 | m-1
! I want to sing about you, every night, under your window. May I? | It has forty verses. The first ten are about your beard. | Then I sing it at home. My wife will be so pleased.
> yes 2 | m-7 | You let Lysander sing under your window every night. Nobody in the street has slept since then.
> no 2 | m2 g25 | You did not let Lysander sing under your window. He sings at the inn now, and people pay to hear it.
# special:byname:beloved-grump | both | m2 | m-2
! I am the only one who does not love you. It is a bit lonely. May I stay like that? | Good. Then I go now, and I do not wave. | You cannot order that! Now I like you even less.
> yes 2 | g35 | You let Griswold not love you. He sits at the inn, and people pay to look at him. You get a part.
> no 2 | m-1 | You did not let Griswold be as he is. He wrote it on a wall. It was a long wall.

// ---- the Feared
# special:byname:feared-child | ask | m4 | m-4
! My boy wants to ask you something. Please do not be angry. Can you smile, sir? | He can! Mother, he can! He has all his teeth! | I told you, my boy. We go now. Slowly. Do not run.
> yes 2 | m2 | You smiled at the little boy of Frida. Now all children come to your window, to see it for themselves.
> no 2 | m-2 | You did not smile at the little boy of Frida. The children play a new game. Whoever laughs must be the king.
# special:byname:feared-toll | both | g-15 m5 | g10 m-4
! A whole street has paid, but nobody had asked them. You had only looked out of the window. Do I give it back? | Then I go from door to door. They will not open at first. | Then I count it. It is all in very small coins.
> yes 2 | m2 | You gave the gold back to the whole street. Now somebody says good morning to you. Very quietly.
> no 2 | p-2 | You kept the gold that nobody had to pay. In the night some people packed, and they did not say goodbye.
# special:byname:feared-drum | trap | g-10 m-3 | m2
! I would walk before you and shout that all must hide. Will you pay me for that? | HIDE, ALL OF YOU! Was that loud enough? | Not even a little shouting? You are not what I had hoped for.
> yes 2 | m-4 | You pay Ruprecht Gaunt to shout before you. The streets are empty now. Only the ducks do not know it.
> no 2 | m2 | You did not want the shouting of Ruprecht Gaunt. He sells fish now. One can hear him very well.

// ---- King No-Penny
# special:byname:penny-soup | gift | b3 | m-2
! I have cooked too much again. It is only soup. Will you eat it with me? | Slowly, my dear. It is hot. And there is more. | I know. It is not easy to take something. The pot stays warm.
> yes 2 | b8 m2 | You ate soup with Nan Tureen. Now others knock, too. They all have cooked too much, they say.
> no 2 | b-2 | You did not eat the soup of Nan Tureen. Your cook had hoped for it. There was not much else.
# special:byname:penny-crown | tempt | g50 | -
! You get gold today, and I keep your crown until you pay me back. Do we do it? | It is a little big for me. I will grow into it. | Then you sit there with a crown and no money. It looks very fine.
> yes 3 | g-70 m-2 | You gave Gaspard your crown for gold. To get it back you had to pay much more. He had worn it to the market.
> no 3 | g25 | You did not give Gaspard your crown. He told that to a merchant, and the merchant trusts you again.
# special:byname:penny-school | gift | g10 m1 | m-1
! We collected this for you at school. There is also a biscuit. Will you take it? | You must share the biscuit. Our teacher says so. | But it is for you. I will tell them that you had a cold.
> yes 2 | m3 | You took what the school had collected. The children are very proud. They ask if you have eaten.
> no 2 | g30 | You did not take the gold of the school. The mayor of the next town heard of it, and he paid an old debt.
`);

TALK_TEXTS.push(`
special:byname:open-glove > They call you the King with the Open Hand. | But an open hand gets cold in the wind. I am Pernel, and I sew gloves.
special:byname:open-field > (nod) Your kitchen gave me bread when I had none. I am Edric. | Now I have a field.
special:byname:open-numbers > (hop) There is a queue at your back door. They all want something. | I am Avice. I like it when people stand in a line.
special:byname:locked-lock > I am Jabez. I make locks. | They call you the King with the Locked Chest. But it is only a small lock!
special:byname:locked-coin > My mother says that you never open your chest. | (hop) So I have brought you a coin. I am Merribel, and I saved it.
special:byname:locked-moths > I am Ulric, and I catch moths. | I followed three of them. They came out of your chest.
special:byname:yes-bet > (hop) I am Cuddy. I have made a bet about you. | I say that you say yes to everything. My friend says no.
special:byname:yes-paper > I am Lucas Inkwell. I write papers for people. | You are the king who always says yes. So I have written one for you.
special:byname:yes-lesson > You have nodded all week, my dear. I am Goody Nettlefold. | Come, let me see your neck. Oh dear. Oh dear.
special:byname:fox-contest > I am Baldric Tallstory, and that is my real name. Nearly. | Every year we liars have a contest. Last year a fish won it.
special:byname:fox-pupil > (hop) I am Wat. I want to be as clever as you. | I have begun already!
special:byname:fox-hens > I am Mother Clutch, and I have hens. | (shake) Who told them your name? It was not me.
special:byname:easy-bridge > They call me Honest Jack. I say it myself. | I sell a bridge. It is the one beside the mill.
special:byname:easy-glasses > I am Sabina, and I make glasses. My own mother wears them. | You see badly who is lying to you. That can be helped.
special:byname:easy-cousin > (hop) Cousin! It is me, Godwin! | I heard that you believe people. That runs in our family.
special:byname:fair-cake > I am Wynn. My brother is outside. He holds the cake. | (cross) We want to do it like you, but it does not work.
special:byname:fair-judge > I am Mayor Evenhand, from behind the hills. | People there talk about a king who listens.
special:byname:fair-tree > My name is Plumley, and I am a widow. | My rich neighbour has taken my plum tree.
special:byname:hungry-pie > I am Berrit. I baked for two days. | They told me not to walk past the Hungry. But there is no other way.
special:byname:hungry-soup > I am Doctor Pease. Nobody has called me. | (shake) They call you the Hungry. So I came at once.
special:byname:hungry-contest > (nod) Torsten. They call me Big Torsten. | They call you the Hungry. I want to see that.
special:byname:beasts-donkey > I am Cressida, and this is about my donkey. | He heard that you are the King of Beasts. Since then he does not listen to me.
special:byname:beasts-trousers > (cross) I am Hartley Heel. I bring messages. | I bring none today. I only want to show you my trousers.
special:byname:beasts-wolf > I am Ivor Woolgate, and I have sheep. | (shake) There is a wolf before my gate. He sits there like a guest.
special:byname:maybe-tuesday > I am Elspeth. You said yes to me, and no to my brother. | Then you said no to me, and yes to him.
special:byname:maybe-coin > I am Flip Tanner. I have something for a king who says maybe. | (hop) Look, it is a coin!
special:byname:maybe-flag > I am Wenda, and I make weathercocks. | Every morning people look at your window. They want to know what you will say today.
special:byname:beloved-loan > (nod) I am Florentine. I come from the next valley. | We have heard how much they love you here.
special:byname:beloved-song > I am Lysander. I have written a song. | (hop) It is about you. All of it.
special:byname:beloved-grump > (cross) I am Griswold. They all call you the Beloved. | I have thought about it for a long time. I do not.
special:byname:feared-child > There is no child behind me, sir. That is only my skirt. | @ (hop) Mother, is that the Feared?
special:byname:feared-toll > (shake) I am Wilmot, your clerk. Something has happened. | A whole street came with gold this morning.
special:byname:feared-drum > (nod) I am Ruprecht Gaunt. I like a king whom people fear. | Look at this drum. And I can shout.
special:byname:penny-soup > (nod) I am Nan Tureen. You had a hard time, my dear. | I know how that is. One gets thin, and then one gets proud.
special:byname:penny-crown > I am Gaspard. I lend gold to people who have none. | They call you King No-Penny. But you have a very good crown.
special:byname:penny-school > (hop) I am Minnow. I come from the whole school. | Our teacher says that the king must not be hungry.
`);
