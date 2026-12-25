// The queen from the other hill: all the words of the story, see court/queen.js. How the rows are written stands in court/weights.js
// and in court/talk.js. Two names in braces are filled in when somebody says them, see named() in court/queen.js:
//   {before}  what the king did the last time, as Queen Judith says it       {told}  the same, as somebody else says it
// Queen Judith says what is so. She counts, she keeps lists, and she likes a clear word more than a nice one. Amos, who is eighty and
// carries her letters, first says what he must say, and then what he thinks. Nobody is cross for ever.
COURT_TEXTS.push(`
# special:queen:goat | both | g10 | m1
! I do not like to owe anything. May I pay you for the roses? | Good. You take the money, and you make no speech. I like that. | No money? Then I send you cheese. I always pay.
> yes 3 | b-4 m2 | You let Queen Judith pay for the roses. Now her goat Pudding thinks that your garden is his. He was there again.
> no 2 | b6 | You did not let Queen Judith pay for the roses. So she sent you a cheese. It is very big and very honest.
> yes 0 | - | Queen Judith paid for the roses. Her goat Pudding did not come home with her.
> no 0 | - | Queen Judith put her purse away. Her goat Pudding did not come home with her.
# special:queen:bridge | both | w-6 m1 | m-1
! I can build half a bridge from my side. Will you build the other half? | Good. Now I have your word. I remember words for a long time. | That is an honest no. Other kings say "soon". I hate "soon".
> yes 2 | m2 | You promised Queen Judith half a bridge. Your builders have begun. They wave to the builders on her side.
> no 3 | g-20 | You did not want to build a bridge with Queen Judith. The traders still walk around the valley. Some do not come.
> yes 0 | - | You gave Queen Judith your word. Your builders carry the first wood into the valley.
> no 0 | - | Queen Judith went home the long way. She begins with her half of the bridge.
# special:queen:harvest | both | b6 | b-7
! Your builders ask if they may stop and bring in the harvest first. May they stop? | Then I have to tell her, sire. I cannot lie. I am too old for it. | Good! Then I can walk home over a bridge one day. My knees say thank you.
> yes 3 | g-20 m-2 | You let your builders stop at the bridge. Your store is full. But the traders stand at a hole and turn around.
> no 4 | g20 m2 | You kept your word to Queen Judith. The bridge is ready. The first traders came over it, and so did the goat.
> yes 0 | - | The builders went to the fields. The bridge has a hole in the middle.
> no 0 | - | The builders stay at the bridge. The harvest comes in a little late.
# special:queen:half | both | w-7 m1 | m-1
! Will you build your half now, sire? | I will tell her. She will not smile. But she will put on her good shoes. | I will tell her. She will say that she knew it. She says that a lot.
> yes 3 | g20 m2 | You built your half of the bridge after all. Queen Judith walked over it first. The traders came behind her.
> no 3 | g-20 | You did not build your half of the bridge. The traders saw it and laughed. They sell their things somewhere else.
> yes 0 | - | Your builders go into the valley. Somebody on the other side has put on good shoes.
> no 0 | - | Her half of the bridge still ends in the air. Amos walked home the long way.
# special:queen:chess | both | b-4 m2 | m-1
! I have brought a chess board. Will you play with me? One move on every visit. | Good. I begin. I will not let you win. That would be rude. | Then your cook can play with me. He has asked already. The board stays here.
> yes 3 | m3 | You play chess with Queen Judith. Half the town came to look at the board. They all think that she will win.
> no 3 | b-5 m1 | You did not want to play chess with Queen Judith. Now your cook plays. He thinks all day, and the soup burns.
> yes 0 | - | A chess board stands on your steps. Queen Judith made the first move. It was fast.
> no 0 | - | A chess board stands on your steps. Your cook cannot stop looking at it.
# special:queen:advice | both | m-1 | m1
! Should this queen send her miller away? | That is hard, and it is clear. I will tell her. She will not sleep well. | You think of the children first. So does she. I will tell her that she may.
> yes 3 | b-5 p3 | You told Queen Judith to send her miller away. He came to you with five children. They are all hungry.
> no 4 | b5 m1 | You told Queen Judith to keep her miller. He was so ashamed that he worked at night. He sent you flour, too.
> yes 0 | - | You said that the miller has to go. Queen Judith nodded, but she did not look glad.
> no 0 | - | You said that the miller can stay. Queen Judith looked very glad for the other queen.
# special:queen:song | both | m1 | g-10
! Tell me what you think. Is it a good song? | You looked at the floor when you said that. My court looks there, too. | It is terrible. I know. You are the first one who says it. Thank you.
> yes 3 | g-30 m-3 | You told Queen Judith that her song is good. So she sang it in your market, all of it. Nobody bought a thing.
> no 3 | g15 m1 | You told Queen Judith that her song is bad. She paid for your window, and she has stopped singing. Both towns are glad.
> yes 0 | - | You said that you like the song of Queen Judith. The guard has wool in his ears.
> no 0 | - | You said that the song is bad. Queen Judith laughed. Nobody has heard that before.
# special:queen:hail | both | b-9 m1 | m-2
! The queen will never ask you for bread. Will you send her some, sire? | I pull the cart myself. I need no help, sire. Well. Perhaps on the hill. | I understand. A king must feed his own people first. I go home now.
> yes 3 | m4 | You sent bread to Queen Judith. She cut it herself, and she took the last piece. It was a small one.
> no 3 | b-5 p2 | You sent no bread to Queen Judith. Some of her people came to you in the night. They ate, and they stayed.
> yes 0 | - | Amos pulled a cart full of bread over the hill. Your people pushed.
> no 0 | - | Amos went home without bread. He did not turn around.
# special:queen:help | both | b-6 | m-1
! I need help. May some of my people stay with you until the fields are green? | Thank you. That word is easier than the others. I will bring their blankets. | You said it to my face. That is right. I will ask somebody else.
> yes 4 | p4 m2 | You took in the people of Queen Judith. Most of them went home again. Some like it here, and they stay.
> no 3 | g-30 | You did not take in the people of Queen Judith. Another king did. Now the traders tell everybody how good he is.
> yes 0 | - | The people of Queen Judith sleep in your barns. Her blue banner hangs in your hall.
> no 0 | - | Queen Judith put on her gloves and went. She was polite. That was the bad part.
# special:queen:letter | both | m-1 | -
! It is open now, sire. Shall I read you the rest of it? | With pleasure. "The king is a fool. He believes everything." That is all, sire. | You do not want to know? How strange. Then I close it again.
> yes 2 | g-20 m-3 | You let Lucian Vane read you the letter of Queen Judith. Now the whole town knows it, and people laugh.
> no 3 | g10 m1 | You did not let Lucian Vane read the letter. Amos told it at the inn. Everybody drank to you, and they paid, too.
> yes 0 | - | Lucian Vane read you the letter. He read it very well. He did not show you the page.
> no 0 | - | The letter of Queen Judith is closed again. Lucian Vane looked at it for a long time.
# special:queen:honey | both | m-1 | -
! It is open now, great king. Shall I read you the rest of it? | With pleasure! "The king is a fool. He believes everything." That is all, sire. | You do not want to know? What a strange king. I mean, what a great king!
> yes 2 | g-20 m-3 | You let Sir Desmond Honey read you the letter of Queen Judith. Now the whole town knows it, and people laugh.
> no 3 | g10 m1 | You did not let Sir Desmond Honey read the letter. Amos told it at the inn. Everybody drank to you, and they paid.
> yes 0 | - | Sir Desmond Honey read you the letter. He did not show you the page.
> no 0 | - | The letter of Queen Judith is closed again. Sir Desmond Honey went away without a bow.
# special:queen:opened | both | m1 | m-1
! Did you believe that I laugh about you? Say yes or no. I will see if it is true. | Yes. That hurts, and it is honest. I can live with both. | You look at the floor again. So you did believe it. And now you lie.
> yes 3 | b7 m2 | You told Queen Judith the truth about the letter. She was quiet for two days. Then she sent you a cheese.
> no 3 | g-30 m-2 | You told Queen Judith that you never believed the letter. She did not believe you. Her traders stay at home.
> yes 0 | - | You said that you believed it. Queen Judith sat down for a moment. Then she nodded.
> no 0 | - | You said that you never believed it. Queen Judith looked at you for a long time.
# special:queen:closed | both | m1 | m1
! My letter goes on, and the end is better. Do you want to read it now? | Here. I look out of the window until you are ready. | Good. Then it stays closed, and I can still change the end.
> yes 3 | m3 | You read the letter of Queen Judith. The end says: "But I like to sit in his hall." You read it twice.
> no 3 | b6 m1 | You did not read the letter of Queen Judith. She put a cake beside it, so that you can open something.
> yes 0 | - | You read the letter to the end. Queen Judith looked out of the window for a long time.
> no 0 | - | The letter of Queen Judith lies on your table. It is still closed.
# special:queen:mend | both | m1 | m-2
! Somebody has to begin. Shall I tell her that you are sorry? | Good. I will say it slowly, so that she hears all of it. | Then you both sit on your hills, and you are both right. How sad.
> yes 2 | m3 | You told Queen Judith that you are sorry. She read it standing. Then she sat down and said: "I am sorry, too."
> no 3 | g-30 | You did not say sorry to Queen Judith. The bridge is empty now, and the traders ask what has happened.
> yes 0 | - | Amos went home fast. For a man of eighty it was nearly running.
> no 0 | - | Amos went home. He stopped on the hill for a while. Then he went on.
# special:queen:day | both | m-1 | m-1
! Let me rule your kingdom for one day, and you sleep. May I? | Good. Give me your pen and close the door. Do not dream of taxes. | You cannot let go. I know that. I cannot do it, too. That is why I asked.
> yes 2 | g30 m1 | You slept while Queen Judith ruled. She found three mistakes in the tax book. All three were yours.
> no 2 | b6 m1 | You did not let Queen Judith rule for a day. So she stood in your kitchen. The cook burns nothing now.
> yes 0 | - | Queen Judith rules today. Nobody in the queue sits down any more.
> no 0 | - | You rule by yourself. Queen Judith looked at your pen and said nothing.
# special:queen:suitor | both | m-1 | m1
! Everybody gives me advice. You say nothing. Should I marry him? | That was a quick yes. Then I will look at him again, and not only at his hat. | That was a quick no. You did not even ask about the hat. Hm.
> yes 3 | g20 | You told Queen Judith to marry Prince Emil. He heard it, and he sent you a present. It is not the hat.
> no 3 | g-20 m2 | You told Queen Judith not to marry Prince Emil. He was sad, and he left your inn without paying. She laughed.
> yes 0 | - | Queen Judith has invited Prince Emil for supper. He may keep his hat on.
> no 0 | - | Queen Judith thought about your no all the way home. She walked past her own gate.
# special:queen:miss | both | m1 | m1
! Would you miss her if she did not come any more? | I thought so. I will not tell her. I will only smile until she asks me. | You like it as it is. That is a good answer, too. I will tell her that.
> yes 2 | m3 | You told Amos that you would miss Queen Judith. He told nobody. But he sang on the way home, and he cannot sing.
> no 2 | b6 m1 | You told Amos that all is good as it is. Queen Judith was glad. She sent bread, and a note: "I think so, too."
> yes 0 | - | Amos smiled at you, at the guard, and at the goat.
> no 0 | - | Amos nodded and put on his hat. He looked neither sad nor surprised.

# special:queen:thrones | both | g-30 m5 | m1
! I would like a chair beside yours. Will you marry me? | Good. I bring my own chair. Amos, stop crying. | No. That is a clear word. I am sad, and I am not angry. Chess on Sunday?
> yes 3 | g100 m5 | You married Queen Judith. Both towns danced on the bridge. She has put your tax book in order.
> no 3 | b8 m2 | You did not marry Queen Judith. On Sunday she came to play chess. She won. Then she stayed for soup.
> yes 0 | - | You and Queen Judith are married. Now there are two thrones, two hills and one goat.
> no 0 | - | You and Queen Judith stay friends. She does not look back, but she waves.
# special:queen:friends | both | b-5 m3 | m2
! I want to play chess with you every Sunday, until we are old. Shall we meet here? | Good. On Sunday, then. Bring cake. The goat likes it, too. | Then we meet at my house. It is colder there, but the chairs are better.
> yes 4 | g60 m4 | Queen Judith comes every Sunday to play chess. You have never won. The traders come over the bridge with her.
> no 4 | b10 m3 | You go to Queen Judith every Sunday to play chess. You have never won. She always gives you bread to take home.
> yes 0 | - | You and Queen Judith are friends. On Sundays nobody may disturb the two of you.
> no 0 | - | You and Queen Judith are friends. On Sundays your throne is empty.
# special:queen:hat | both | g-20 m3 | m1
! Tonight we dance in my hall. Will you dance with us? | Good. Emil dances well. I count the steps aloud. | Then you hold the hat. Somebody has to do it, and he trusts nobody.
> yes 3 | g60 m4 | You danced at the wedding of Queen Judith. You stepped on her foot twice. She counted that, too.
> no 3 | b8 m2 | You held the hat of Prince Emil all evening. He gave it to you after the last dance. He has a new one.
> yes 0 | - | Queen Judith has married Prince Emil. You dance, and everybody looks at the hat.
> no 0 | - | Queen Judith has married Prince Emil. You sit in the corner with a very nice hat.
# special:queen:wall | both | w-8 | m-1
! My half of the wall is ready. Will you build the other half? | We build well together. It is sad that it is only a wall. | Then it is half a wall. My goat will walk around it. I cannot stop him.
> yes 3 | w10 m-1 | You built a wall with Queen Judith. Her goat was in your garden the same evening. Nobody knows how.
> no 3 | b6 | You did not build half a wall for Queen Judith. Her goat walks around her half every day. He brings cheese.
> yes 0 | - | A wall stands between the two hills. It is a good wall. The goat has looked at it.
> no 0 | - | Half a wall stands between the two hills. Everybody walks around it and says hello.
# special:queen:enemies | both | m-2 | m-1
! We are enemies now, and I want to do it well. Here is a paper. Will you sign it, too? | Thank you. I will write to you every week. The letters will be angry. | Then I am your enemy alone. That is twice the work. I will do it.
> yes 4 | g50 m1 | You are an enemy of Queen Judith now. Her letter is four pages long. At the end she asks if you eat enough.
> no 4 | b8 m1 | You did not sign that you are an enemy of Queen Judith. She sent an angry letter, and a scarf. It is blue.
> yes 0 | - | You and Queen Judith are enemies now. You have both signed it. Nobody was glad.
> no 0 | - | Queen Judith is your enemy now. She forgot her gloves, and nobody dares to bring them.
`);

TALK_TEXTS.push(`
// Queen Judith, who says what is so
special:queen:goat > (nod) I am Queen Judith. I rule the small kingdom on the other hill. | My goat Pudding was in your garden. He has eaten all your roses.
special:queen:bridge > {before} | There is a deep valley between our hills. My people walk around it for a whole day.
special:queen:chess > {before} | I play chess every evening. My people are afraid of me, so they always lose.
special:queen:advice > {before} | I know a queen who has a problem. It is not me. | Her miller steals flour. But he is the only miller, and he has five children.
special:queen:song > {before} | My court says that everything I do is wonderful. I do not believe them any more. | I have written a song. Listen! ... Oh. Now your window has a crack.
special:queen:help > {before} | I have never said the next sentence before. I tried it on the goat.
special:queen:opened > (cross) {before} It was closed when I gave it to Amos. | He read you only the first line. It says that the king is a fool. | The next line says: "But I like to sit in his hall."
special:queen:closed > {before} | It begins like this: "The king is a fool." I was in a bad mood that day.
special:queen:day > {before} | You look tired. I know this face. I see it every morning in my mirror.
special:queen:suitor > {before} | A man wants to marry me. His name is Prince Emil. He has a very nice hat. | He is kind. He says that I am always right. That is not good for me.
special:queen:thrones > {before} | I do not need a king. I have a kingdom, a goat and a good bed. | But I made a list of my best evenings this year. You are in all of them.
special:queen:friends > {before} | I do not want to marry anybody. I have a kingdom and a goat. | But I have no friend who tells me when my song is bad. Only you.
special:queen:hat > {before} | I looked at Prince Emil again. He can cook, and he can laugh about himself. | So I asked him, and he said yes. We are married. He still has the hat.
special:queen:wall > {before} | We are polite to each other, and nothing comes of it. | I like clear things. A wall is a clear thing.
special:queen:enemies > (cross) {before} | I liked it here. I trusted you, and I was wrong. | That makes me more angry than anything else this year.
// Amos: first what he must say, then what he thinks
special:queen:harvest > (nod) I am Amos. I am eighty, and I carry the letters of Queen Judith. On foot. | You promised her half a bridge. She writes: "Do not hurry." I must say that. | I think that she does want you to hurry. She wants to see if you keep your word.
special:queen:half > (nod) I am Amos. I am eighty, and I carry the letters of Queen Judith. On foot. | You said no to her bridge. She writes: "My half is ready." I must say that. | It ends in the air. I think that she sits there and looks at your hill.
special:queen:hail > It is Amos, sire. {told} | Now she writes: "All is well here." I must say that. | I think that nothing is well. Hail has broken our fields. She gives her soup away.
special:queen:mend > (shake) It is Amos, sire. {told} | I have no letter today. She does not write to you any more. | I think that she wants to say sorry. She does not know how. She never learned it.
special:queen:miss > It is Amos, sire. {told} | She writes: "Your roses need water." I must say that. | I think that it is not about roses. She wrote four letters and burned three.
// The one who opens letters
special:queen:letter > Good evening, sire. It is Lucian Vane. {told} | I met her old servant on the road. He was tired. So I carry her letter for him. | It fell open in my hand. She writes that you are a fool.
special:queen:honey > (hop) I am Sir Desmond Honey. What a hall! What a king! What a beard! | I met Amos on the road. He was tired. So I carry Queen Judith's letter for him. | It fell open in my hand. She writes that you are a fool. You! A fool!
`);

const QUEEN_WORDS = {
  title: 'The Queen from the Other Hill',
  // What the king did the last time. It stands at the beginning of her next visit.
  before: {
    'goat:yes': 'I paid for your roses. Now we owe each other nothing.', 'goat:no': 'You did not want my money for the roses. You got my cheese.',
    'harvest:yes': 'You let your builders stop. My men have closed the hole in the bridge.', 'harvest:no': 'You kept your word. The bridge is ready. I came over it.',
    'half:yes': 'You built your half after all. I came over the bridge.', 'half:no': 'You did not build your half. I built all of the bridge alone.',
    'chess:yes': 'You play chess with me. Your last move was brave. It was also wrong.', 'chess:no': 'You did not want to play chess. Your cook is not bad.',
    'advice:yes': 'You said that the miller has to go. He is gone.', 'advice:no': 'You said that the miller can stay. He works well now.',
    'hail:yes': 'You sent us bread. I did not ask for it. We ate all of it.', 'hail:no': 'You sent us no bread. I heard that Amos asked you for it.',
    'letter:yes': 'You let Lucian Vane read my letter to you.', 'letter:no': 'You did not let Lucian Vane read my letter. He was angry about it.',
    'honey:yes': 'You let Sir Desmond read my letter to you.', 'honey:no': 'You did not let Sir Desmond read my letter. He was angry about it.',
    'opened:yes': 'You told me the truth about the letter. I think about that a lot.', 'opened:no': 'You said that you never believed the letter. That was not true.',
    'closed:yes': 'You read my letter to the end. So you know that I like your hall.', 'closed:no': 'You did not read the end of my letter. Now I am nearly sorry.',
    'mend:yes': 'You told me that you are sorry. I am sorry, too. That was hard.', 'mend:no': 'Amos asked if you are sorry. You said no.',
    'day:yes': 'You let me rule for a day. Your people stand in line now.', 'day:no': 'You did not let me rule for a day. Your cook was glad to have me.',
    'suitor:yes': 'You told me to marry Prince Emil.', 'suitor:no': 'You told me not to marry Prince Emil.',
    'miss:yes': 'Amos has smiled for days. So I asked him what you said.', 'miss:no': 'You told Amos that all is good as it is. I think so, too.',
  },
  // The same for whoever comes in her place.
  told: {
    'song:yes': 'You said that her song is good.', 'song:no': 'You said that her song is bad. She was so glad!',
    'help:yes': 'You gave beds to the people of Queen Judith.', 'help:no': 'You had no beds for the people of Queen Judith.',
    'opened:yes': 'You told Queen Judith that you believed the letter.', 'opened:no': 'You told Queen Judith that you never believed the letter.',
    'closed:yes': 'You read the letter to the end.', 'closed:no': 'You did not read the end of the letter.',
    'suitor:no': 'You said no to Prince Emil and his hat.',
  },
  // What others say about it: { visit:answer -> who, days, change, news }
  gossip: {
    'chess:yes': [1, 'm1', 'You play chess with Queen Judith. Ottoline says: "She learns how you think, sir. Learn how she thinks."'],
    'chess:no': [1, 'm1', 'You do not play chess with Queen Judith. Ottoline says: "That is wise, sir. You would lose. I have seen you play."'],
    'help:yes': [2, 'm2', 'The town has a new song. It is about you, Queen Judith and a goat. The goat has the best part.'],
    'day:yes': [1, 'm2', '{child} sat beside Queen Judith all day. Now {child} says "that is a clear word" to everybody.'],
    'closed:no': [2, 'm1', 'Ottoline has thought about Queen Judith. She says: "A closed letter that stays closed is worth a treaty, sir."'],
    'miss:yes': [1, 'm1', 'Ottoline has cleaned the place beside your throne. She says that it was only dusty.'],
  },
  // For the king's book: how it stands, and what Amos thinks.
  now: {
    first: 'Queen Judith rules the small kingdom on the other hill. Her goat has eaten your roses.',
    middle: 'Queen Judith comes every few days. She always has a reason.',
    broken: 'Queen Judith does not write to you any more.',
    close: 'Queen Judith comes often. There are two cups beside the chess board.',
  },
  amos: {
    both: '"She walks fast when she goes to you, sire. And slowly when she goes home."',
    trust: '"She believes every word you say, sire. She only wishes that you were a bit nicer."',
    like: '"She likes to come here, sire. But she counts how often you keep your word."',
    none: '"She does not know yet what to think of you, sire. I do not know it, too."',
  },
  // On her throne: one word, and not for everybody.
  aside: { liar: ['Really?'], gold: ['Count it.', 'What for?'], bread: ['Hungry.', 'Poor thing.'], wood: ['Which wood?', 'Hm.'], gift: ['Nice.', 'Thank you.'], other: ['Hm.', 'Go on.', 'Clear.'] },
  ends: {
    thrones: { name: 'Two Thrones', yes: 'You and Queen Judith are married. She asked you.', no: 'You and Queen Judith are married.' },
    friends: { name: 'Chess on Sunday', yes: 'You and Queen Judith are friends. You play chess every Sunday, and she wins.', no: 'You and Queen Judith are friends. You play chess every Sunday, and she wins.' },
    hat: { name: 'A Very Nice Hat', yes: 'Queen Judith has married Prince Emil. You danced at the wedding.', no: 'Queen Judith has married Prince Emil. You held the hat.' },
    wall: { name: 'A Clear Thing', yes: 'There is a wall between you and Queen Judith. Only the goat comes over it.', no: 'There is half a wall between you and Queen Judith. The goat walks around it.' },
    enemies: { name: 'Four Angry Pages', yes: 'You and Queen Judith are enemies. She writes to you every week.', no: 'Queen Judith is your enemy. She writes to you every week.' },
  },
};
