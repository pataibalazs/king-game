// The snail post, in a burrow under the stable. Letters come for the king from people, from things in his hall and from
// under his bed. He answers with strips of paper: three gaps, and one strip for each. Then he presses his ring into the hot
// wax, and a snail starts. A day or two later it is back with a postcard that talks about exactly what he has written.
//   1. the letters   2. she comes and asks for the burrow   3. the part that remembers everything   4. drawings
//   5. snails and postcards   6. sounds   7. the place itself   8. the strips   9. the wall of postcards
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2], a: P.orange[4], Q: P.orange[1],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], p: P.pink[3], P: P.pink[2], i: P.pink[4], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], D: P.plaster[1],
    u: P.purple[3], U: P.purple[2], h: P.purple[4], H: P.purple[1], t: P.teal[3], T: P.teal[2], 1: P.skin[3], 2: P.skin[2], 3: P.skin[4], 4: P.brown[4], d: P.brown[3], e: P.brown[2], E: P.brown[1],
  };

  // ---- 1. the letters. The answer is put together: what they say to the greeting, what comes of the order, and a P.S. about
  // how he has signed. So every strip can be found in it, and all of them fit together.
  //   dear, sign   [the strip, what they say to it]        order   [the strip, the ending]
  //   ends         ending -> [title of the postcard, words, change in a hamlet, picture: behind and prop, more: { news, wears, only }]
  //   who          a guest, who only writes when the king has met him.   rare: comes seldom
  //   twist        [dear, order, sign, ending]: these three together have an ending of their own
  const LETTERS = {
    throne: {
      from: 'The Throne', words: 'You sit on me all day, and you never ask how I am. My back hurts. It is also your back.',
      dear: [['old friend', 'Friend! I have told all the other chairs.'], ['chair', 'Chair? I have been a THRONE for two hundred years.'], ['lady with the golden feet', 'You noticed my feet! Now I am warm in the front.']],
      order: [['Please take Sunday off. I will sit on a bucket.', 'rest'], ['I send you a cushion that smells of soap.', 'cushion'], ['Stand up straight, like the other chairs.', 'straight']],
      sign: [['Your King, who is standing up now', 'Do not stand too long. I get cold.'], ['The person on top', 'I know. I can count your pancakes.'], ['With a pat on your arm', 'Which arm? I hope it was the left one.']],
      ends: {
        rest: ['A Sunday off', 'I spent Sunday at the lake. A duck sat on me. It was lighter than you.', { people: 1 }, 'lake', 'duck'],
        cushion: ['The clean cushion', 'The cushion is lovely. The guard has asked if he may sit on it, only once.', { gold: 6 }, 'hall', 'cushion'],
        straight: ['Very straight', 'I stood so straight that a coin fell out of me. It was from your father.', { gold: 8 }, 'hall', 'coin'],
      },
    },
    sock: {
      from: 'Your left sock', words: 'I left on Tuesday. The right sock knows why. Do not look for me. I am behind the big basket.',
      dear: [['Lefty', 'Nobody has called me Lefty since the wash.'], ['runaway', 'I did not run. I have no leg.'], ['warm little thing', 'I am not crying. I am still damp.']],
      order: [['Come home. The shoe is asking for you.', 'home'], ['Stay there, and send me a postcard.', 'free'], ['Your brother says that he is sorry.', 'sorry']],
      sign: [['Your cold left foot', 'I miss you too, foot. Not all the toes.'], ['The King of both socks', 'One and a half. I have a hole now.'], ['With ten small kisses, one for each toe', 'I counted. The small one got two.']],
      ends: {
        home: ['Back in the drawer', 'I am home. I brought a button. We are getting married on Friday.', { gold: 2, people: 1 }, 'room', 'button'],
        free: ['A sock at the sea', 'I am a sail now, on a very small boat. The captain is a beetle.', { bread: 2 }, 'sea', 'boat'],
        sorry: ['Two again', 'We talked all night. He did not know that I am the left one, either.', { people: 1 }, 'room', 'heart'],
      },
    },
    crown: {
      from: 'The Crown', words: 'I have been on top of things for years. May I have one day off? Your ears could use the rest, too.',
      dear: [['shiny one', 'Shiny? It is the polish. But thank you.'], ['hat', 'HAT? I have written this down. In gold.'], ['weight on my mind', 'It is not me. It is all that thinking.']],
      order: [['Take the day off. I will wear the soup pot.', 'pot'], ['You may lie in the sun on the window sill.', 'sun'], ['No. If you go, my hair will be seen.', 'stay']],
      sign: [['Your head', 'You have a good shape, head. Like a pumpkin.'], ['The King, at least until noon', 'After noon you are a man with a cold head.'], ['Yours, up to the ears', 'Yes, that is where I stop.']],
      ends: {
        pot: ['The soup pot', 'Three people bowed to the pot. One of them asked it for soup, and got some.', { bread: 3 }, 'kitchen', 'pot'],
        sun: ['Warm gold', 'A magpie tried to carry me home. She has left this as a deposit.', { gold: 8 }, 'sill', 'sun'],
        stay: ['No day off', 'I understand. I have seen your hair. I will tell nobody but the mirror.', { gold: 4 }, 'hall', 'comb'],
      },
    },
    carpet: {
      from: 'The Red Carpet', words: 'Four hundred feet walked over me today. Two of them were hooves. May I say something?',
      dear: [['long red friend', 'Long, yes. I have not seen my other end for years.'], ['floor', 'I am ON the floor. That is not the same.'], ['brave rug', 'Rug! I will let that lie. I let everything lie.']],
      order: [['From now on everybody has to wipe their feet.', 'wipe'], ['Speak up, and I will listen lying down.', 'listen'], ['Roll up and have a good sleep.', 'roll']],
      sign: [['Yours, step by step', 'Please walk on the edge. I am ticklish in the middle.'], ['The King with the clean shoes', 'I have seen them from below. Hm.'], ['Two of the four hundred feet', 'So YOU are the one who drags the left one!']],
      ends: {
        wipe: ['The clean day', 'They all wiped their feet. On me. But they meant well.', { people: 1 }, 'hall', 'boot'],
        listen: ['What a carpet says', 'What I wanted to say is this: there is a coin under me. It itches.', { gold: 8 }, 'hall', 'coin'],
        roll: ['Rolled up', 'I slept in a roll. In the morning a baker tried to slice me.', { bread: 3 }, 'night', 'bread'],
      },
    },
    armour: {
      from: 'The empty armour', words: 'There is nobody in me. But people say good morning to me every day. What do I say?',
      dear: [['nobody', 'Nobody says hello, and he was very glad.'], ['Sir Tin', 'I am a sir! I fell over, but in a noble way.'], ['quiet gentleman', 'Quiet? You should hear me on the stairs.']],
      order: [['Say good morning back, but only in a whisper.', 'whisper'], ['I will ask a mouse to live in you.', 'mouse'], ['Lift your helmet, like a gentleman.', 'lift']],
      sign: [['The King, who has somebody in him', 'It must be so tight in there.'], ['Your neighbour in the hall', 'Then the spoon behind the curtain is yours?'], ['A friend with a small oil can', 'My left knee is waiting. It does not say so.']],
      ends: {
        whisper: ['A whisper', 'I whispered it. The guard has asked for a holiday, and a new pair of trousers.', { gold: -2, people: 2 }, 'hall', 'trousers'],
        mouse: ['Somebody is in', 'He has the left foot, and I have the rest. On Sundays he says good morning.', { people: 1, bread: -1 }, 'hall', 'mouse'],
        lift: ['A real gentleman', 'I lifted my helmet. There was a bird on eggs in it. We have both said sorry.', { bread: 3 }, 'hall', 'egg'],
      },
    },
    spoon: {
      from: 'Your soup spoon', words: 'I see you upside down three times a day. Are you all right up there?',
      dear: [['small mirror', 'Mirror! And I thought I was only for soup.'], ['Sir Slurp', 'It is YOU who makes that noise.'], ['deep thinker', 'I am deep, but only for one mouthful.']],
      order: [['I am fine. You must turn around.', 'turn'], ['I will eat my soup on my head from now on.', 'head'], ['Tomorrow we will have cake, and you may rest.', 'cake']],
      sign: [['The big nose', 'I thought that was the moon.'], ['Your open mouth', 'I know it from inside. The third tooth sends regards.'], ['With warm soup greetings', 'It was a bit salty. I say this as a friend.']],
      ends: {
        turn: ['The other side', 'I turned around. Now you are upright, but very fat. I think I will turn back.', { gold: 6 }, 'kitchen', 'soup'],
        head: ['Soup on your head', 'The cook wept. Then he called it a new dish and took money for it.', { gold: 6, bread: -1 }, 'kitchen', 'pot'],
        cake: ['Fork day', 'I rested. The fork did the cake. It has stabbed it, the poor thing!', { bread: 3 }, 'kitchen', 'cake'],
      },
    },
    clock: {
      from: 'The tower clock', words: 'I am five minutes late, every day. I did not want to tell you. By now it is a whole Wednesday.',
      dear: [['tick', 'Tock. Sorry, that was stronger than me.'], ['old slowcoach', 'Slow, but I have never missed a lunch.'], ['round face', 'You are one, too. I see it from up here.']],
      order: [['Keep the Wednesday. I did not need it.', 'keep'], ['Give the Wednesday back, please.', 'back'], ['From now on you may strike whenever you like.', 'free']],
      sign: [['The King, who is late as well', 'Then we are both on time. Together.'], ['Yours for ever, or until five', 'It is six already. I am so sorry.'], ['In a hur', 'You did not finish that. Was it my fault?']],
      ends: {
        keep: ['A spare Wednesday', 'I have put it under the bell. If you ever oversleep, just ask.', { gold: 2, bread: 1 }, 'tower', 'bell'],
        back: ['Wednesday, used', 'Here it is. There was still some market in it, and a bit of rain.', { gold: 4, wood: 1 }, 'tower', 'umbrella'],
        free: ['Thirteen', 'I struck thirteen. It felt WONDERFUL. The whole town had two lunches.', { bread: -1, people: 2 }, 'tower', 'star', { news: 'The tower clock struck thirteen, and everybody ate twice.' }],
      },
    },
    moat: {
      from: 'Something in the moat', words: 'Every day somebody throws bread to the ducks. I am larger than the ducks. I only mention it.',
      dear: [['ducks', 'We are not ducks. We are one. But go on.'], ['Your Wetness', 'At last somebody uses my title.'], ['large shadow', 'It is not a shadow. It is my good side.']],
      order: [['Here is a whole loaf. Please do not wave back.', 'loaf'], ['You may eat the boat of the tax man.', 'boat'], ['Come up and say who you are.', 'who']],
      sign: [['Quack', 'You are a duck?! That explains the walk.'], ['The dry King', 'We can change that. Any day.'], ['Somebody on the bridge, running', 'I felt it. You run like a cow.']],
      twist: [0, 0, 0, 'duck'],
      ends: {
        loaf: ['A whole loaf', 'It was a good loaf. I have pushed something up for you, from the old days.', { bread: -1, gold: 8 }, 'lake', 'coin'],
        boat: ['No more boat', 'It was dry, with a taste of numbers. The tax man swims very well.', { wood: 3 }, 'lake', 'boat', { news: 'The tax man came to work wet, and without his boat.' }],
        who: ['A name at last', 'I came up. Everybody screamed. A small girl said "Hello, Kevin." So now I am Kevin.', { people: 2 }, 'lake', 'eyes'],
        duck: ['The King of the ducks', 'So the King is a DUCK. I will never frighten you again. Here, have some of my bread.', { bread: 5 }, 'lake', 'duck'],
      },
    },
    pigeon: {
      from: 'Walter, pigeon', words: 'We carried your post for two hundred years. Now you use SNAILS. We are not angry. We are above you.',
      dear: [['Walter', 'You still know my name. My chest got quite big.'], ['colleague with wings', 'Colleague! I have read this out on every roof.'], ['bird', 'Just "bird". Very well. Do look up today.']],
      order: [['Come back. You may carry the heavy news.', 'heavy'], ['You have earned a statue. You may sit on it.', 'statue'], ['The snails never sat on my crown.', 'crown']],
      sign: [['Yours, with a wide hat', 'The hat was wise. We had a plan.'], ['The King below you', 'We know. We have very good eyes. And aim.'], ['With one old crumb', 'It was from March. It was perfect.']],
      ends: {
        heavy: ['Heavy news', 'I have carried a brick to the next village. It said "Hello". They are building with it.', { wood: 3 }, 'sky', 'brick'],
        statue: ['Walter in stone', 'It looks like me, only quieter. My wife wants to move in with it.', { gold: -2, people: 2 }, 'sky', 'feather'],
        crown: ['It was once', 'That was in the rain! And it was the best nest I ever had. I enclose the rent.', { gold: 8 }, 'sky', 'nest'],
      },
    },
    cow: {
      from: 'The cow upstairs', look: 'buttercup', words: 'We live over the post office. The snails are too loud. They go shhhh all night. Moo.',
      dear: [['madam', 'Madam! The pig has to call me that now.'], ['neighbour', 'Yes, we are above you. We mean it nicely.'], ['cow', 'Correct. You are a good judge of animals.']],
      order: [['The snails will wear slippers. One each.', 'slippers'], ['Please moo louder, then you will not hear them.', 'moo'], ['Come down and tell them yourself.', 'down']],
      sign: [['The King, who hears nothing', 'Then who has been singing in the bath?'], ['Mooo', 'That is a rude word in our language.'], ['With a bunch of the best grass', 'The bunch is gone. So is the envelope.']],
      ends: {
        slippers: ['Quiet feet', 'It is quiet now. Too quiet. I lie awake and wait for the shhhh.', { gold: -2, bread: 4 }, 'stable', 'slipper'],
        moo: ['The big moo', 'I mooed. The hens laid all at once, and one egg flew. Please find this in the basket.', { bread: 4 }, 'stable', 'egg'],
        down: ['A cow on the stairs', 'Cows go down stairs very well. Up is another thing. I work at the post now.', { people: 1, gold: 2 }, 'stable', 'letter', { news: 'A cow has a job at the post office. She stamps with one foot.' }],
      },
    },
    bed: {
      from: 'Under your bed', words: 'I have lived under your bed for years. You snore. I am the one who should be scary here!',
      dear: [['thing', 'It is Sir Thing. But we live together, so it is all right.'], ['guest', 'A guest! I have dusted, for the first time.'], ['imaginary friend', 'I pinched myself. I am quite real, thank you.']],
      order: [['Growl louder, and I will snore more softly.', 'growl'], ['We will change places on Friday.', 'swap'], ['Here is some wool for your ears.', 'wool']],
      sign: [['Yours, with cold feet', 'I know. I have warmed them. You never woke up.'], ['The snoring King', 'It is better than your singing.'], ['Boo', 'I dropped my tea! That was very good.']],
      ends: {
        growl: ['A song for two', 'I growl, you snore. The guard outside is dancing to it. He pays, too.', { gold: 8 }, 'night', 'music'],
        swap: ['On top of the bed', 'So this is a blanket! I saw your slippers from above. They look so small from there.', { people: 1 }, 'night', 'slipper'],
        wool: ['Wool in the ears', 'I sleep like a stone now. I found all your lost things and put them in a box.', { gold: 4, wood: 1 }, 'night', 'box'],
      },
    },
    future: {
      from: 'You, in forty years', words: 'Dear me! It is me, much later. All is well, but do NOT sell the blue teapot. How are my knees?',
      dear: [['old me', 'Old? I still climb the stairs. I only rest between them.'], ['handsome stranger', 'You see? I told the mirror the same thing.'], ['liar', 'I would say that, too. I did say it, in fact.']],
      order: [['My knees are fine. Which blue teapot?', 'which'], ['Tell me who wins the next egg race.', 'race'], ['I have sold the teapot this morning.', 'sold']],
      sign: [['Your younger, better half', 'We still cannot do sums.'], ['See you later', 'Yes. Very slowly, and then all at once.'], ['The King, still with all teeth', 'Enjoy the nuts. Enjoy them NOW.']],
      ends: {
        which: ['The blue teapot', 'You will know it. It sings. Look behind the flour, there is something in it.', { gold: 9 }, 'later', 'teapot'],
        race: ['The winner', 'It was the egg. Not one of the runners, just the egg. I still talk about it.', { bread: 3 }, 'later', 'egg'],
        sold: ['Tea from a boot', 'So THAT is why we drink from a boot. One gets used to it. The money is still here.', { gold: 8 }, 'later', 'boot'],
      },
    },
    seven: {
      from: 'You, seven years old', words: 'I am seven. When I am king there will be pudding every day. Is there? Please say yes!',
      dear: [['small me', 'I am not small. I am on a chair right now.'], ['Your Future Majesty', 'I showed this to Mother. She said "Hm".'], ['muddy knees', 'How do you KNOW? Can you see me?']],
      order: [['Yes, there is, every single day.', 'yes'], ['No, but there is a cat, and a map with secrets.', 'cat'], ['I had forgotten. Tomorrow there will be pudding.', 'pudding']],
      sign: [['You, but with a beard', 'A BEARD! Does it keep the soup?'], ['The King, on two cushions', 'I also sit on two! We are the same!'], ['With a frog in the envelope', 'He is called Prince now. He sleeps in my shoe.']],
      ends: {
        yes: ['Every day!', 'I KNEW IT! I have told my bear. He wants to be king as well. I send you my best stone.', { gold: 6 }, 'early', 'pudding'],
        cat: ['Better than pudding', 'A map with SECRETS? I am digging already. I found this. You can have half.', { gold: 8 }, 'early', 'map'],
        pudding: ['Do not forget it', 'You must not forget it again! I have put a string around our finger.', { bread: 3, people: 1 }, 'early', 'pudding', { news: 'There was pudding for everybody. The King had a string on his finger.' }],
      },
    },
    plumeworth: {
      who: 'count-valentin-plumeworth', words: 'A hen in the village wears the same hat as I do! And it looks BETTER on her. I cannot go out.',
      dear: [['Count', 'You see, I am still a Count. The hen is not.'], ['Valentin, my poor peacock', 'Peacock! At last somebody has eyes.'], ['second best hat', 'I had to lie down. On the good sofa.']],
      order: [['Wear flowers. No hen has thought of that.', 'flowers'], ['Invite the hen, and drink tea together.', 'tea'], ['I will forbid hats for all hens.', 'law']],
      sign: [['The King, who has only one hat', 'I know. We all know. We never say it.'], ['With a bow, a deep one', 'How deep? Send me a drawing.'], ['Cluck', 'This is not funny. My wife laughed for an hour.']],
      ends: {
        flowers: ['Flowers on his head', 'I wear flowers now. The bees follow me everywhere. I have never been so popular!', { gold: 6 }, 'garden', 'flower', { wears: { hat: 'wreath' }, news: 'Count Valentin wears flowers on his head. The bees agree.' }],
        tea: ['Tea with a hen', 'She has a wonderful sense of colour. She left an egg on the chair, as one does.', { bread: 3 }, 'garden', 'egg'],
        law: ['The hat law', 'The hens have put on bonnets, all of them. It is the new fashion. I am ruined.', { gold: 6, people: -1 }, 'garden', 'bonnet'],
      },
    },
    purl: {
      who: 'granny-purl', words: 'I have knitted a jumper for your tower, dear. It has sleeves. Is anybody else cold up there?',
      dear: [['Granny', 'You write so nicely. Eat something.'], ['lady of the needles', 'Which ones? I am sitting on two of them.'], ['fastest hands in the land', 'I made this answer while you were reading.']],
      order: [['The moon looks cold to me.', 'moon'], ['The guards need warm noses.', 'noses'], ['Please stop. The gate cannot open any more.', 'stop']],
      sign: [['Your warm King', 'Have you got a vest on? I can hear that you have not.'], ['With itchy greetings', 'It only itches for the first ten years.'], ['The sleeve on the left tower', 'Dear, that is a leg.']],
      ends: {
        moon: ['A hat for the moon', 'It is ready, dear. I need a ladder, or a very good throw. Have some buns while we wait.', { bread: 3 }, 'night', 'moon'],
        noses: ['Warm noses', 'Twelve small socks, one for each nose. The guards smell only wool now. Enemies too.', { people: 2, gold: -2 }, 'snow', 'sock'],
        stop: ['The last stitch', 'I have stopped. I have taken the tower off again, too. You get the wool back in logs.', { wood: 3 }, 'snow', 'wool'],
      },
    },
    jingle: {
      who: 'jingle-the-jester', words: 'I have lost my best joke, Your Majesty. It is about so long, and it ends with a fish. Have you seen it?',
      dear: [['funny man', 'I am off duty. But thank you.'], ['bells', 'One bell answered at once. It is the clever one.'], ['Jingle, you fool', 'That is my title! It stands on my door.']],
      order: [['It is under the throne. It is still laughing.', 'under'], ['Take one of mine: a king walks into a door.', 'door'], ['Be serious for a week. Then it will come back.', 'serious']],
      sign: [['Ha ha, the King', 'Two ha. That is one more than last year.'], ['With a banana for later', 'I have found it. With my foot.'], ['Knock knock', 'Who is there? Hello? The snail has left already!']],
      twist: [0, 1, 2, 'knock'],
      ends: {
        under: ['Found it', 'It was there! It has had small ones. Please take two of them, they eat only bread.', { people: 2, bread: -1 }, 'hall', 'fish'],
        door: ['The door joke', 'I told it. Nobody laughed. Then the door did. It creaks so well! We are a pair now.', { gold: 8 }, 'hall', 'door'],
        serious: ['Seven serious days', 'I sit in an office and wear a tall hat. The people cry with laughter. I do not know why.', { gold: 8 }, 'hall', 'hat', { wears: { hat: 'tall' }, news: 'The jester was serious all day. Two people had to sit down.' }],
        knock: ['Who is there?', 'Who is there? A king. A king who? A KING WHO WALKS INTO A DOOR! We did it, together!', { people: 2, gold: 2 }, 'hall', 'star', { ps: 'I have told it eleven times now. The door wants more money.' }],
      },
    },
    bertha: {
      who: 'bertha-sudds', words: 'I have washed your red robe with the white things. It is still red. But so are the guards.',
      dear: [['Bertha', 'I know that voice, even on paper. You are not angry!'], ['queen of soap', 'Queen! I have put it on the basket.'], ['pink cloud', 'It is steam. But I like it.']],
      order: [['Pink guards! Leave them like this.', 'pink'], ['Wash them again, with something blue.', 'blue'], ['Hang the guards out until they are dry.', 'dry']],
      sign: [['Your clean King', 'I have seen your collar. We will not discuss it.'], ['With soap in one eye', 'Blink, dear. Blink a lot.'], ['The man in the towel', 'Then it was YOU on the stairs!']],
      ends: {
        pink: ['The pink guard', 'Nobody dares to laugh at them. They look like angry cakes. People come from far away!', { people: 2, gold: 2 }, 'wash', 'cake'],
        blue: ['Purple, then', 'Red and blue make purple, I see. They call themselves the Royal Plums now.', { gold: 4, bread: 1 }, 'wash', 'plum'],
        dry: ['On the line', 'They hung there from noon to five. They say they have never slept so well.', { people: 1 }, 'wash', 'trousers'],
      },
    },
    inky: {
      who: 'professor-inky', words: 'I can write eight letters at the same time. This one is by the worst arm. Which arm do you like?',
      dear: [['Professor', 'Seven arms are clapping. One is still writing.'], ['wet genius', 'Genius! The ink ran, from joy.'], ['number six', 'It was indeed number six! How did you know?']],
      order: [['Send me the best arm, for a handshake.', 'shake'], ['Write a book with all eight at once.', 'book'], ['Give the worst arm a holiday.', 'holiday']],
      sign: [['The King with only two', 'How do you eat, read and wave? You poor man.'], ['Yours, and please do not hug me', 'Too late. The hug is on its way.'], ['With a drop of my own ink', 'That is gravy. But a good one.']],
      ends: {
        shake: ['A long handshake', 'It shook hands with you, your guard and the soup. It says that the soup was the warmest.', { people: 1, bread: 1 }, 'sea', 'hand'],
        book: ['Eight chapters', 'The book was finished in an hour. Every chapter disagrees with the others. It sells well!', { gold: 9 }, 'sea', 'book'],
        holiday: ['Arm on holiday', 'It lies in the sun and waves at ships. Three have come in, just to be polite.', { wood: 2, people: 1 }, 'sea', 'sun'],
      },
    },
    waddle: {
      who: 'papa-waddle', words: 'Quack. (His children follow everybody who wears boots. Today they have gone with the tax man.)',
      dear: [['proud father', 'Quack! (He stands very straight. He falls into the pond.)'], ['Papa', 'Peep! (Eleven small ones have answered at once.)'], ['Mister Quack', 'Quack? (That is his brother. They do not talk.)']],
      order: [['The tax man must take off his boots.', 'boots'], ['Let them learn how to count money.', 'count'], ['I am putting on my best boots right now.', 'king']],
      sign: [['The King, who also waddles', 'Quack. (He has seen it. He gives you nine of ten.)'], ['Peep peep', 'Peep! (The smallest one wants to know if you are her aunt.)'], ['With a dry towel', 'Quack? (He asks what "dry" means.)']],
      ends: {
        boots: ['Bare feet', 'Quack! (All of them are home. The tax man has eleven new friends, and cold toes.)', { people: 1 }, 'lake', 'boot'],
        count: ['Eleven tax ducks', 'Quack. (They count very fast. They have found some coins that nobody had missed.)', { gold: 9 }, 'lake', 'coin'],
        king: ['After the King', 'Quack. (Do not turn around now. Just walk slowly. They think that you are wonderful.)', { people: 2 }, 'lake', 'duck'],
      },
    },
    whiskers: {
      who: 'baron-whiskers', words: 'Mrow. (He has pushed your vase off the table. It was looking at him. He does not say sorry.)',
      dear: [['Baron', 'Prrr. (That was correct. Go on.)'], ['round bandit', 'Mrow. (He is not round. He is full.)'], ['kitty', 'HISSS. (He has bitten the envelope. Then he slept on it.)']],
      order: [['I never liked that vase. Thank you.', 'thanks'], ['There is another vase. Do not touch it.', 'more'], ['You will pay for it in mice.', 'mice']],
      sign: [['Your servant', 'Prrr. (It is good that you know it.)'], ['The one who opens the tins', 'MROW! (He is on his way. He is running. A little.)'], ['With a saucer of cream', 'Slurp. (There was no more to say.)']],
      ends: {
        thanks: ['No more vase', 'Prrr. (He has pushed down two cups and a lamp as well. He likes to help.)', { gold: 6 }, 'room', 'vase'],
        more: ['The other vase', 'Crash. (You knew it, and he knew it. But there was a coin inside!)', { gold: 8 }, 'room', 'vase'],
        mice: ['Paid in mice', 'Mrow. (One mouse, alive. He has met her, and now they share the breakfast.)', { bread: 2, people: 1 }, 'room', 'mouse'],
      },
    },
    solomon: {
      who: 'slow-solomon', words: '...Hello. (He has something urgent to say. He began to write it in spring. It is still "Hello".)',
      dear: [['fast friend', '...Oh. (He has turned red. It will take until June.)'], ['Solomon', '...Yes. (That is him. He has checked it twice.)'], ['green stone', '...No. (But he has sat next to one for a year. A good year.)']],
      order: [['Take all the time that you need.', 'time'], ['Say only the last word.', 'last'], ['I send you a snail. Ride home on it.', 'ride']],
      sign: [['The King, in no hurry', '...Good. (He has lain down again.)'], ['Quickly, the King', '...What... was... that? (It went by too fast.)'], ['With a leaf for the road', '...Mmm. (It is a very long road now. He eats first.)']],
      ends: {
        time: ['No hurry', '...Thank... you. (Now he can also tell you about winter. Please bring a chair.)', { people: 1 }, 'garden', 'leaf'],
        last: ['The last word', '...Fire. (It was a small one, in the hay, last May. The rain has put it out. He saved some logs.)', { wood: 4 }, 'garden', 'log'],
        ride: ['Too fast', '...Wheeee! (He had to hold on. He has never seen so many trees in one day. There were two.)', { wood: 2, people: 1 }, 'garden', 'snail'],
      },
    },
    osbert: {
      who: 'sir-osbert-rustwick', words: 'I am stuck in my armour since Sunday. The soup comes in through a funnel. Any ideas, my King?',
      dear: [['brave Sir Osbert', 'Brave! I have saluted. Now the arm is stuck as well.'], ['old can', 'Ha! You sound like my wife.'], ['Sir Funnel', 'It is the family name now. My son is pleased.']],
      order: [['Roll down the hill. Something will open.', 'roll'], ['Butter helps. A lot of butter.', 'butter'], ['Stay in. You look better this way.', 'stay']],
      sign: [['The King with the can opener', 'Bring it. Bring two!'], ['Clank, clank', 'Clank! You speak it without an accent.'], ['With warm soup, from above', 'It was tomato. My knees are still warm.']],
      ends: {
        roll: ['Down the hill', 'I rolled through a fence, a wood and a wedding. I am free! I bring what was left of the fence.', { wood: 4 }, 'garden', 'log'],
        butter: ['Butter', 'I shot out like a wet fish. The armour is still standing there. It looks surprised.', { bread: -1, people: 2 }, 'room', 'fish'],
        stay: ['Better this way', 'My wife agrees with you. She has put flowers on my shoulders, and a horn on each side.', { gold: 6 }, 'room', 'flower', { wears: { hat: 'horned' } }],
      },
    },
    nodd: {
      who: 'norbert-nodd', words: 'Good evening, Your Majesty. I am writing because I cannot sl. Zzz. The sheep are all count. Zzz.',
      dear: [['Norbert', 'Hm? Yes! I am awake. I was only looking inside.'], ['sleepyhead', 'It is a big head. It needs a lot.'], ['pillow with feet', 'My feet are asleep already. Shhh.']],
      order: [['I make you King of the Night.', 'night'], ['Count the snails. They do not jump.', 'snails'], ['WAKE UP!', 'wake']],
      sign: [['Good night, the King', 'Good ni'], ['Yawning, the King', 'Do not start! Now my candle is yawning, too.'], ['Cock-a-doodle-doo', 'Already? But I have only just lain down!']],
      ends: {
        night: ['King of the Night', 'I wear a small crown and rule from ten to six. Nobody disagrees with me. They all sleep.', { people: 1, gold: 2 }, 'night', 'crown', { wears: { hat: 'crownlet' }, news: 'The kingdom has a second king now. He rules from ten to six.' }],
        snails: ['One snail', 'I have counted one. It is still going by. This is the best sleep of my life.', { gold: 6 }, 'night', 'snail'],
        wake: ['Wide awake', 'I read it, and stood on the roof! I have baked, dug and painted. Now it is only noon. Help.', { bread: 4 }, 'night', 'bread'],
      },
    },
    goldie: {
      who: 'goldie-the-wish-fish', words: 'Blub! There is one wish left over from last year. It must go before Friday, or it smells.',
      dear: [['Goldie', 'Blub! You spelled it with only one L. Perfect.'], ['golden lady', 'Blub! I swam three rounds, very slowly, so that all could see.'], ['lunch', 'Blub?! I will forget that. I forget everything after a minute.']],
      order: [['I wish that it rains soup.', 'soup'], ['I wish for one more wish.', 'more'], ['I wish that you have a nice day.', 'you']],
      sign: [['Your King, with a dry nose', 'I have wished it wet. For the balance.'], ['A man with three wishes in his heart', 'I counted four. One is about cheese.'], ['Blub', 'Blub! That was almost a poem.']],
      ends: {
        soup: ['Soup from the sky', 'It rained soup from two to three. It was leek. Everybody was out with a spoon.', { bread: 4 }, 'sky', 'soup', { news: 'It rained soup from two to three. People went out with spoons.' }],
        more: ['One more', 'That is allowed, but it is a bit rude. It came out as a pile of planks. Everybody else gets frogs.', { wood: 4 }, 'sea', 'log'],
        you: ['A nice day', 'Nobody has ever wished me anything! I turned round in my bowl, and it was a new place. Blub.', { gold: 4, people: 1 }, 'sea', 'heart'],
      },
    },
    mimi: {
      who: 'queen-mimi-the-small', words: 'I am a queen as well. I am six now. Shall we have a war or a tea party? Tick one. Tea has buns.',
      dear: [['Your Smallness', 'I am not small. My chair is far away from me.'], ['fellow queen', 'You are a KING, silly. But you may be a queen on Sundays.'], ['enemy', 'Ooh! I have told both hens. They are putting on their boots.']],
      order: [['Tea, please. I will bring the buns.', 'tea'], ['War! With pillows, at noon.', 'war'], ['Let us share: you rule the mornings.', 'share']],
      sign: [['The King, on his knees, to be the same size', 'Now I can see your bald spot. It is nice.'], ['With a flag from a tea towel', 'The hens have eaten your flag. So you lost.'], ['Your servant, the tall one', 'Good. Then bring me my left shoe.']],
      ends: {
        tea: ['The tea party', 'You had four buns. The bear had none, and he said nothing. That is good manners.', { bread: 2, people: 1 }, 'garden', 'cup'],
        war: ['The pillow war', 'We have won! There are feathers in the soup. You may visit us in your prison, it is a sofa.', { people: 2 }, 'garden', 'feather'],
        share: ['Queen of the morning', 'I have ordered jam for everyone, and longer mornings. It is still morning. It is six o\'clock.', { bread: 3 }, 'garden', 'crown', { news: 'Queen Mimi ruled until noon. There was jam on everything.' }],
      },
    },
    hulda: {
      who: 'hulda-underbridge', words: 'A goat wants to cross my bridge and pays with a button. Yesterday, too. I have twelve buttons now.',
      dear: [['lady of the bridge', 'LADY! I washed one ear for that.'], ['Hulda the Terrible', 'I am working on it. Yesterday a snail walked faster.'], ['big green heart', 'Shh! The goat can read!']],
      order: [['Sew yourself a coat for all the buttons.', 'coat'], ['Tell the goat: no more buttons, only jokes.', 'joke'], ['Marry the goat.', 'marry']],
      sign: [['Your King, from the dry side', 'Both sides are wet. It is a river.'], ['Trip, trap, trip, trap', 'WHO IS WALKING ON MY oh, it is you.'], ['With button number thirteen', 'It is a green one! I sleep with it.']],
      ends: {
        coat: ['Thirteen buttons', 'I have a coat now, and people ask for my tailor. It is me. I take logs.', { wood: 4 }, 'lake', 'button'],
        joke: ['The goat joke', 'He told one. I laughed so hard that the bridge moved. It is in a better place now.', { people: 2 }, 'lake', 'goat'],
        marry: ['Yes, or no', 'I have asked him. He ate the ring, and then the flowers. We are friends. It is enough.', { gold: 4, bread: 1 }, 'lake', 'ring'],
      },
    },
    alfred: {
      who: 'alfred-dongworth', words: 'I RING THE BELL SO WELL THAT I HEAR NOTHING AT ALL. PLEASE WRITE BACK LOUDLY!',
      dear: [['ALFRED', 'THANK YOU. I HEARD THAT WITH MY FEET.'], ['alfred (this is a whisper)', 'WHAT? THERE IS SOME DUST ON YOUR LETTER.'], ['man with the bell', 'YES, IT IS WELL HERE. THE STAIRS ARE FINE, TOO.']],
      order: [['RING IT ONLY WITH A SOFT HAMMER!', 'soft'], ['PUT CHEESE IN YOUR EARS!', 'cheese'], ['RING IT WHEN THE SOUP IS READY!', 'soup']],
      sign: [['THE KING', 'NICE THING TO SAY.'], ['Yours, with sore ears', 'FOUR BEARS? WHERE?'], ['DONG', 'COME IN!']],
      ends: {
        soft: ['The soft hammer', 'WITH A HAM? VERY WELL. IT SAYS "DUM" NOW. ALL THE DOGS FOLLOW ME HOME.', { bread: 3 }, 'tower', 'ham'],
        cheese: ['Cheese', 'PUT TREES IN MY EARS? IT WAS NOT EASY. BUT NOW A BIRD SINGS FOR ME ALL DAY.', { wood: 3 }, 'tower', 'leaf'],
        soup: ['The soup bell', 'WHEN THE SHIP IS READY? I RANG, AND THREE SHIPS CAME! THEY HAVE BROUGHT YOU SOMETHING.', { gold: 6, people: 1 }, 'tower', 'boat'],
      },
    },
    love: {
      rare: true, from: 'Your Radish', words: 'My sweetest Cabbage! I think of you day and night. Meet me at the pump! (This is not for you.)',
      dear: [['Radish', 'Oh no. The King! The KING has read it!'], ['stranger in love', 'You are kind. I am red all over. I always am.'], ['wrong address', 'I KNEW that snail was looking at the clouds!']],
      order: [['I have sent your letter on to the Cabbage.', 'send'], ['I will be at the pump. I am curious.', 'pump'], ['Say it to her without paper.', 'say']],
      sign: [['The King, who is not a cabbage', 'From the side, with the collar, I was not sure.'], ['With a tear on the paper', 'We have kept the tear. In a small glass.'], ['Kisses, by mistake', 'We will give them back at the wedding.']],
      ends: {
        send: ['At the pump', 'She came! She said that it took me nine years. The snail needed only two days of them.', { people: 2 }, 'love', 'heart', { news: 'Somebody kissed somebody at the pump. The snail is very proud.' }],
        pump: ['Three at the pump', 'It was a bit strange with you there, Your Majesty. But you held the umbrella very well.', { people: 1, gold: 2 }, 'love', 'umbrella'],
        say: ['Without paper', 'I said it. She said "What?" I said it again, and then the whole market clapped.', { people: 2, bread: 1 }, 'love', 'flower'],
      },
    },
    chain: {
      rare: true, from: 'Somebody', words: 'Copy this letter seven times, or your left shoe will always be wet! The last king broke the chain. Squish.',
      dear: [['Somebody', 'You do not know me. But you do know my cousin, Nobody.'], ['wet shoe', 'So it has begun! We feel for you.'], ['clever person', 'Clever! We have copied that word seven times.']],
      order: [['Here are seven copies, all for you.', 'seven'], ['I break the chain. I have boots.', 'break'], ['I will wear only the right shoe from now on.', 'right']],
      sign: [['Copy, copy, the King', 'The King, the King, the King. Oh, it does not stop!'], ['Squish', 'Told you.'], ['Nobody', 'COUSIN!']],
      ends: {
        seven: ['Seven of seven', 'Seven letters?! Now WE must write forty-nine. My left shoe is getting damp. Take this and stop!', { gold: 9 }, 'office', 'letter'],
        break: ['The broken chain', 'You broke it, and nothing has happened. We are so happy! We have all put on dry socks.', { people: 2 }, 'office', 'chain'],
        right: ['One shoe', 'Nobody has ever thought of that. We have closed the office. You get the furniture.', { wood: 4 }, 'office', 'boot'],
      },
    },
    hundred: {
      rare: true, from: 'The cook, 100 years ago', words: 'My King, there is a mouse in the kitchen! Come at once! (The snail says sorry. It took the nice way.)',
      dear: [['cook of long ago', 'So I am famous! What is a "long ago"?'], ['great-great-grandmother of soup', 'I am twenty-two, young man.'], ['late lady', 'Late? It is YOU who is late. The mouse has children!']],
      order: [['I am on my way. Please hold the mouse.', 'way'], ['Give it cheese, and call it Crumbs.', 'name'], ['Hide the good spoon behind the third brick.', 'brick']],
      sign: [['The King, but another one', 'What happened to ours? He still has my ladle.'], ['Yours, a hundred years too late', 'It is all right. The soup is still warm.'], ['With greetings to the snail', 'It has asked for a lettuce. And for a map.']],
      ends: {
        way: ['Still waiting', 'I have held it for a hundred years. We are good friends. It does the washing up.', { people: 1, bread: 1 }, 'kitchen', 'mouse'],
        name: ['Crumbs the First', 'So THAT is why all your mice are called Crumbs! There is a cheese for you in the wall.', { bread: 4 }, 'kitchen', 'cheese'],
        brick: ['The third brick', 'I did as you said. Go and look. It is a bit black by now, but it is real gold.', { gold: 12 }, 'kitchen', 'spoon'],
      },
    },
  };
  Object.entries(LETTERS).forEach(([id, letter]) => {
    letter.id = id;
    if (letter.who) letter.from = [...CAST, ...TODAYS_PEOPLE].find((one) => (one.id ?? idOf(one.name)) === letter.who)?.name ?? 'A friend';
  });
  const LETTER_IDS = Object.keys(LETTERS);
  const CARDS = LETTER_IDS.flatMap((id) => Object.keys(LETTERS[id].ends).map((end) => `${id}:${end}`));
  const endOf = (id, [dear, order, sign]) => {
    const { twist, order: orders } = LETTERS[id];
    return twist && twist[0] === dear && twist[1] === order && twist[2] === sign ? twist[3] : orders[order][1];
  };
  const PAW_LINES = ['P.P.S. My regards to the cat. It has a very firm paw.', 'P.P.S. Your seal has five toes now. I like it better.', 'P.P.S. The seal purred when I opened it.', 'P.P.S. There was a hair in the wax. It was a white one.'];
  // What comes back, in three pieces: { hello, words, ps }
  const answerOf = ({ id, picks, seal }) => {
    const { dear, sign, ends } = LETTERS[id];
    const [title, words, change, behind, prop, more = {}] = ends[endOf(id, picks)];
    return { title, words: `${dear[picks[0]][1]} ${words}`, ps: `P.S. ${more.ps ?? sign[picks[2]][1]}`, paw: seal === 'paw' ? PAW_LINES[(LETTER_IDS.indexOf(id) + picks[1]) % PAW_LINES.length] : '', change, behind, prop, news: more.news, wears: more.wears };
  };

  // ---- what she says
  const FIRST_WORDS = 'Letters for you, Your Majesty! Take one, choose three strips of paper, and I will wake up a snail.';
  const HELLO = [
    'Sit down, dear. I have been standing up since Monday.', 'The post is on time today. I only do not know which time.', 'I am ninety-four. In snail years that is a week.',
    'Do not lick the stamps. The snails have done that.', 'Rain is good for us. We overtook a tortoise once, in the rain.', 'I never read your letters. The third one was very sad.',
    'Somebody wrote only "Hello" on a pumpkin. That was four stamps.', 'Grandpa Zoom won a race in his youth. It is not over yet.', 'If you hear shhhh, that is speed.',
  ];
  const NOTHING_NEW = ['No new letters today. The box has a spider in it. She is waiting, too.', 'That was all the post for today. Come tomorrow, it is nearly here.'];
  const ALL_OUT = 'All three snails are on the road, dear. You could blow a little, from behind.';
  const SEALED = { good: ['A perfect seal! He will run all night for that.', 'Right in the middle! That goes by express.'], crooked: ['A bit crooked, dear. It will take the slow road.', 'That seal looks how I walk. Two days, I think.'], paw: ['The cat has signed as well. That is allowed.', 'A paw! Now the letter is worth more than the answer.'] };
  const STARTS = ['And he is off! Give him a moment.', 'Look at him go! Look again later.', 'Mind the dust! There will be some, tomorrow.'];

  // ---- 2. she comes and asks for the burrow
  Object.assign(HATS, {
    postCap(brush) { // a cap with a golden horn, and behind it a bun like the shell of a snail
      const { blue, gold, white } = PALETTE;
      [[-5, 2, 5, 6], [-4, 1, 4, 8]].forEach(([x, y, wide, high]) => brush(x, y, wide, high, white[2]));
      brush(-4, 2, 3, 2, white[4]);
      [[-3, 4, 2, 1], [-3, 5, 1, 1], [-4, 6, 3, 1]].forEach(([x, y, wide, high]) => brush(x, y, wide, high, white[0]));
      brush(0, -3, 12, 5, blue[2]);
      brush(1, -4, 10, 1, blue[2]);
      brush(1, -3, 5, 1, blue[3]);
      brush(0, 0, 12, 1, blue[1]);
      brush(9, 1, 5, 1, blue[0]);
      brush(6, -2, 3, 2, gold[3]);
      brush(9, -3, 1, 2, gold[4]);
    },
  });
  FACES.postGlasses = (brush) => {
    const { black, blue, skin } = PALETTE;
    [3, 8].forEach((x) => { brush(x, 3, 4, 5, black[2]); brush(x + 1, 4, 2, 3, '#ffffff'); brush(x + 2, 5, 1, 2, OUTLINE); brush(x + 1, 4, 1, 1, blue[4]); });
    brush(7, 4, 1, 1, black[2]);
    brush(4, 9, 1, 1, skin[2]);
    brush(9, 9, 1, 1, skin[2]);
  };
  ITEMS.snailInHand = thing(['.r...r...', '.1...1...', '.L...L...', '.LL.LL...', '..LLL.OO.', '...LLOaaO', '...LOaOoO', '..LLOoooO', '.LLLLLLLL'], 2, 6);
  addBuilder({
    place: 'post', day: 11.5, fact: 'post-open', // from day 12 on, between the music master and the architect
    person: { name: 'Mabel Hurry', voice: 'henny', tone: 1.6, look: { build: 'old', hair: 'white', top: 'blue', skirt: true, hat: 'postCap', face: 'postGlasses', item: 'snailInHand' } },
    words: 'My snails are the fastest post in the land, Your Majesty! May they live under your stable?',
    wordsAgain: 'Hello again! We wanted to leave, but we only got as far as the gate. May we stay now?',
    thanks: 'Lovely! They will move in at once. So, by Thursday.',
    sorry: 'Then we go. Do not wait for us, it takes a while.',
    change: { gold: -30, wood: -4 }, news: 'The snail post is open. The first letter is already on the stairs.',
  });
  const mabel = ROOM_BUILDERS.find(({ place }) => place === 'post').person;

  // ---- 3. what the kingdom remembers about the post
  const SNAILS = [{ name: 'Lightning', gear: 'helmet', color: 'red' }, { name: 'Comet', gear: 'scarf', color: 'blue' }, { name: 'Grandpa Zoom', gear: 'moustache', color: 'purple' }];
  const PRICE = 2; // gold of a hamlet for a leaf of lettuce, only for a king who has any
  const OLD_NEWS = { gold: 3 }; // for a postcard that he has already
  const INBOX_SIZE = 3;
  const RARE_EVERY = 6; // days at least between two rare ones
  const SEALS = ['good', 'crooked', 'paw'];
  const isLetter = (id) => typeof id === 'string' && Object.hasOwn(LETTERS, id);
  const isPicks = (id, picks) => isLetter(id) && Array.isArray(picks) && picks.length === 3 && [LETTERS[id].dear, LETTERS[id].order, LETTERS[id].sign].every((strips, i) => Number.isInteger(picks[i]) && picks[i] >= 0 && picks[i] < strips.length);

  class PostPart {
    constructor() {
      this.fields = { inbox: [''], out: [{ id: '', picks: [0], seal: '', snail: wholeFrom(0, 2), sentOn: wholeFrom(1), backOn: wholeFrom(1) }], cards: listed({ day: wholeFrom(1), dear: 0, sign: 0 }), replies: listed(wholeFrom(1)), draft: { id: '', picks: [(value) => Number.isInteger(value)] }, deliveredOn: wholeFrom(0), rareOn: wholeFrom(0), wears: [''], isKnownToHim: false, said: [''], perfect: wholeFrom(0) };
      this.inbox = []; // ids of letters that wait for an answer
      this.out = []; // what the snails carry, and what they have brought back
      this.cards = {}; // 'letter:ending' -> the day, and with which strips
      this.replies = {}; // letter -> how often
      this.draft = undefined; // a letter that he has begun: -1 is a gap without a strip
      this.deliveredOn = 0;
      this.rareOn = 0;
      this.wears = []; // cards that have changed how somebody looks
      this.isKnownToHim = false;
      this.said = [];
      this.perfect = 0; // seals in the middle
    }

    start() {
      this.wears.forEach((card) => this.dress(card));
      if (this.isOpen) this.deliver();
    }

    learned(fact) {
      if (fact === 'post-open') this.deliver();
    }

    morning(day) {
      if (!this.isOpen) return;
      this.deliver();
      const back = this.out.filter(({ backOn }) => backOn === day);
      if (back.length > 0) kingdom.places.announce(back.length === 1 ? `${SNAILS[back[0].snail].name} is back with an answer!` : `${back.length} snails are back with answers!`);
    }

    get isOpen() {
      return kingdom.has('post-open');
    }

    get giftNow() {
      return this.back.length > 0 || (this.inbox.length > 0 && this.freeSnail >= 0) ? 'letter' : null;
    }

    // ---- the letters of a day. They only depend on the day and on what he has answered, so a reload brings the same ones.
    deliver() {
      const { day } = kingdom;
      if (this.deliveredOn === day) return;
      const count = this.deliveredOn === 0 ? 2 : 1 + Number(noiseAt(day, 41) < 0.35);
      this.deliveredOn = day;
      for (let i = 0; i < count && this.inbox.length < INBOX_SIZE; i += 1) {
        const id = this.nextLetter(day, i);
        if (!id) return;
        this.inbox.push(id);
        if (LETTERS[id].rare) this.rareOn = day;
      }
    }

    hasMet(who) {
      return Boolean(kingdom.part('chronicle')?.people[who]);
    }

    isMissing(id) { // is there an ending that he has not seen?
      return Object.keys(LETTERS[id].ends).some((end) => !(`${id}:${end}` in this.cards));
    }

    nextLetter(day, turn) {
      const isUsed = (id) => this.inbox.includes(id) || this.out.some((letter) => letter.id === id);
      const possible = LETTER_IDS.filter((id) => !isUsed(id) && this.isMissing(id) && (!LETTERS[id].who || this.hasMet(LETTERS[id].who)));
      const fresh = possible.filter((id) => !this.replies[id]);
      const rare = fresh.filter((id) => LETTERS[id].rare);
      if (rare.length > 0 && Object.keys(this.replies).length >= 4 && day >= this.rareOn + RARE_EVERY && noiseAt(day, 43 + turn) < 0.4) return rare[Math.floor(noiseAt(day, 44) * rare.length)];
      const usual = fresh.filter((id) => !LETTERS[id].rare);
      // Things and people take turns.
      const kinds = [usual.filter((id) => LETTERS[id].who), usual.filter((id) => !LETTERS[id].who)];
      const kind = kinds[(Object.keys(this.replies).length + this.inbox.length + turn) % 2];
      const choice = kind.length > 0 ? kind : usual.length > 0 ? usual : rare.length > 0 && possible.length === rare.length ? [] : possible.filter((id) => this.replies[id]);
      return choice[Math.floor(noiseAt(day, 45 + turn) * choice.length)];
    }

    // ---- the snails
    get back() {
      return this.out.filter(({ backOn }) => backOn <= kingdom.day);
    }

    get onTheWay() {
      return this.out.filter(({ backOn }) => backOn > kingdom.day);
    }

    get freeSnail() {
      return SNAILS.findIndex((_, i) => !this.out.some(({ snail }) => snail === i));
    }

    get price() {
      return Math.min(grownChange({ gold: PRICE }).gold, kingdom.stockBar.amountOf('gold'));
    }

    // The seal is pressed: from now on everything is decided, whatever the page does.
    send(seal, spot) {
      const { draft, freeSnail } = this;
      if (!draft || !this.inbox.includes(draft.id) || !isPicks(draft.id, draft.picks) || freeSnail < 0) return null;
      if (this.price > 0) kingdom.pay({ gold: this.price }, spot);
      const { day } = kingdom;
      const letter = { id: draft.id, picks: [...draft.picks], seal, snail: freeSnail, sentOn: day, backOn: day + (seal === 'good' ? 1 : 2) };
      this.inbox = this.inbox.filter((id) => id !== draft.id);
      this.draft = undefined;
      this.out.push(letter);
      if (seal === 'good') this.perfect += 1;
      return letter;
    }

    // He opens an answer. It is his now, and the snail is free again.
    open(letter, spot) {
      if (!this.back.includes(letter)) return null;
      const answer = answerOf(letter);
      const card = `${letter.id}:${endOf(letter.id, letter.picks)}`;
      const isNew = !(card in this.cards);
      this.out = this.out.filter((other) => other !== letter);
      this.replies[letter.id] = (this.replies[letter.id] ?? 0) + 1;
      if (isNew) this.cards[card] = { day: kingdom.day, dear: letter.picks[0], sign: letter.picks[2] };
      const written = isNew ? { ...answer.change } : { ...OLD_NEWS };
      if (letter.seal === 'paw') written.bread = (written.bread ?? 0) + 1;
      if (written.bread === 0) delete written.bread;
      const change = grownChange(written);
      kingdom.give(change, spot);
      if (isNew && answer.news) kingdom.storybook.news.push(answer.news);
      if (isNew && answer.wears) {
        this.wears.push(card);
        this.dress(card);
      }
      return { ...answer, card, change, isNew, letter };
    }

    // Some of them look different from now on, also in the hall and in the book of guests.
    dress(card) {
      const [id, end] = card.split(':');
      const { who, ends } = LETTERS[id];
      const wears = ends[end][5]?.wears;
      const guest = kingdom.audience.guestBook?.guests.get(who);
      if (!guest || !wears) return;
      guest.look = { ...guest.look, ...wears };
    }

    pick(lines) {
      const fresh = lines.filter((line) => !this.said.includes(line));
      const line = (fresh.length ? fresh : lines)[Math.floor(Math.random() * (fresh.length || lines.length))];
      this.said = [...this.said.filter((other) => other !== line), line].slice(-10);
      return line;
    }

    // ---- in the hall: the snails crawl along the window sills while they are on their way
    update(delta) {
      if (!wantsLessMotion.matches) this.crawled = (this.crawled ?? 0) + delta * 1.5;
    }

    drawBehindPeople(painter) {
      if (!this.isOpen) return;
      this.onTheWay.forEach(({ snail }, i) => {
        const long = 128;
        const way = ((this.crawled ?? 0) + 34 + i * 47 + snail * 9) % (long * 2);
        const isBack = way > long;
        const x = 74 + (isBack ? long * 2 - way : way);
        const layer = smallSnailOf(snail, wantsLessMotion.matches ? 0 : Math.floor(way * 1.1) % 2);
        painter.stamp(isBack ? mirroredOf(layer) : layer, x, 70 - layer.height);
      });
    }

    pack() {
      return Object.fromEntries(Object.keys(this.fields).map((key) => [key, this[key]]));
    }

    unpack(saved) {
      Object.entries(this.fields).forEach(([key, example]) => {
        if (fits(saved[key], example)) this[key] = structuredClone(saved[key]);
      });
      const snails = new Set();
      this.out = this.out.filter(({ id, picks, seal, snail }) => {
        const isRight = isPicks(id, picks) && SEALS.includes(seal) && !snails.has(snail);
        if (isRight) snails.add(snail);
        return isRight;
      });
      this.inbox = [...new Set(this.inbox)].filter((id) => isLetter(id) && !this.out.some((letter) => letter.id === id)).slice(0, INBOX_SIZE);
      this.cards = Object.fromEntries(Object.entries(this.cards).filter(([card]) => CARDS.includes(card)));
      this.replies = Object.fromEntries(Object.entries(this.replies).filter(([id]) => isLetter(id)));
      this.wears = this.wears.filter((card) => card in this.cards && LETTERS[card.split(':')[0]].ends[card.split(':')[1]][5]?.wears);
      if (this.draft && !(this.inbox.includes(this.draft.id) && this.draft.picks.length === 3)) this.draft = undefined;
    }
  }
  const post = new PostPart();

  // ---- 4. drawings: what is on the postcards. Every row is one row of squares, the letters are colours, see INK.
  const mapped = (rows) => outlinedThing(Math.max(...rows.map(({ length }) => length)) + 2, rows.length + 2, (part) => part.map(rows, INK, 1, 1));
  const PROPS = {
    duck: ['..yyy....', '.yykyy...', 'ooyyyy...', '.oyyy...y', '..yyyyyyy', '.yyyyggyy', '.yyyygyyg', '..yyyyyg.'],
    cushion: ['r.......r', '.rrrrrrr.', '.rFrrrRr.', '.rrrFrRr.', '.rFrrrRr.', '.rRRRRRr.', 'r.......r'],
    coin: ['..yyyy..', '.yYYYyg.', 'yYyggYyg', 'yYygyYyg', 'yYygyYyg', 'yYyggYyg', '.yYYYyg.', '..gggg..'],
    button: ['..bbbb..', '.bcccbB.', 'bcbbbbBB', 'bbkbbkBB', 'bbbbbbBB', 'bbkbbkBB', '.bbbbBB.', '..BBBB..'],
    boat: ['....W....', '....Ww...', '....WWw..', '....WWWw.', '....n....', 'nnnnnnnnn', '.NNNNNNm.', '..mmmmm..'],
    heart: ['.rr...rr.', 'rarr.rrrR', 'rarrrrrrR', 'rrrrrrrRR', '.rrrrrRR.', '..rrrRR..', '...rRR...', '....R....'],
    pot: ['..s.s.s..', '...s.s...', 'xsssssssx', 'x.xxxxx.x', '.sSsssxx.', '.sSsssxx.', '.sSsssxx.', '..xxxxx..'],
    sun: ['y...y...y', '.y.....y.', '...yyy...', '..yYYyg..', 'y.yYyyg.y', '..yyygg..', '...ggg...', '.y.....y.', 'y...y...y'],
    comb: ['NNNNNNNNN', 'nnnnnnnnn', 'N.N.N.N.N', 'N.N.N.N.N', 'N.N.N.N.N'],
    boot: ['.4dde....', '.4dde....', '.EEEE....', '..4dde...', '..4ddddd.', '..ddddddd', '..EEEEEEE', '..EE...EE'],
    bread: ['..OaaoOO..', '.aaYooYoO.', 'aaYooYooYO', 'aYooYooYoO', 'OoooooooOO', '.QOOOOOOQ.'],
    trousers: ['bbbbbbb', 'BBBBBBB', 'bbbBbbb', 'bbB.bbB', 'bbB.bbB', 'bbB.bbB', 'bBB.bBB'],
    mouse: ['.ii...ii..', '.iPs.sPi..', '..ssssss..', '..sksks...', 'p.ssssss..', '...sSSs..p', '..ssSSss.p', '..ssssssp.'],
    egg: ['..FFF..', '.FFFFf.', '.FFFff.', 'FFFfffA', 'FFfffAA', '.ffffA.', '..AAA..'],
    soup: ['..W..W...', '...W..W..', '..W..W...', 'cccccccccc', 'coOooOoooB', '.bcccccbB.', '..bbbbbB..', '...BBBB...'],
    cake: ['....r....', '...pppp..', '.pipppppp', 'FFFFFFFFF', 'aoaoaoaoa', 'FFFFFFFFF', 'aoaoaoaoa', 'QQQQQQQQQ'],
    bell: ['...yy...', '..yYyg..', '.yYyyyg.', '.yYyyyg.', '.yYyyyg.', 'yYyyyyyg', 'gggggggg', '...GG...'],
    umbrella: ['....n....', '..rrRRR..', '.rWWRWWq.', 'rrWWRWWqq', 'r.W.R.W.q', '....n....', '....n....', '....N.N..', '....NNN..'],
    star: ['....Y....', '...YYy...', 'YYYYyyyyy', '.YYyyyyg.', '..Yyyyg..', '.YyyGyyg.', '.yg...gg.'],
    eyes: ['.LLL.LLL.', 'LWWWLWWWl', 'LWkWLWkWl', 'lWWWlWWWl', 'lllllllll', '.zWzWzWz.', '..zzzzz..'],
    brick: ['aOOOOOOO.', 'OOOOOOOOQ', 'OOOOOOOOQ', 'OOOOOOOOQ', '.QQQQQQQQ'],
    feather: ['......WWW', '....WWWWw', '..WWWnWw.', '.WWWnWww.', '.WWnWww..', '.WnWw....', '.n.......', 'n........'],
    nest: ['..F..F...', '.FFfFFf..', 'NFFfFFfN.', 'mNnNnNnNm', 'NmNnNmNnm', '.mNmNmNm.', '..mmmmm..'],
    slipper: ['....rrr..', '...rRRRr.', '..rrRRRRr', '.WWrrrrrr', 'WWWWrrrrr', 'QQQQQQQQQ'],
    letter: ['WWWWWWWWWW', 'vWWWWWWWWv', 'WvWWWWWWvW', 'WWvWWWWvWW', 'WWWvrrvWWW', 'WWWWrRWWWW', 'WWWWWWWWWw', 'wwwwwwwwww'],
    music: ['...uuuuu', '...uuuuu', '...u...u', '...u...u', '.uuu.uuu', 'uuuu.uuu', '.uu..uu.'],
    box: ['nnnnnnnnnn', 'NNNNyyNNNN', 'mmmmyymmmm', 'nNNNNNNNNm', 'NNNNNNNNNm', 'NNNNNNNNNm', 'mmmmmmmmmm'],
    teapot: ['....yy....', '..bbbbbb..', 'b.bcbbbB.b', 'bbbcbbbBb.', '.bbbbbbB..', '..bbbbBB..', '..BBBBBB..'],
    pudding: ['....r....', '...ddd...', '..FFFdd..', '.fFFfffd.', '.fFffffA.', 'fFfffffAA', 'fffffffAA', 'SSSSSSSSS'],
    map: ['FFFF.FFFF', 'FzzFfFbbF', 'FFzFfbbFF', 'FFrrffFrF', 'FbFrrfrFF', 'FFFFfrFrF', 'AAAA.AAAA'],
    flower: ['..rr.rr..', '..rryrr..', '...yYy...', '..rryrr..', '..rrlrr..', '....l.ll.', '.ll.lll..', '..lll....', '....l....'],
    bonnet: ['..pppp...', '.piiipp..', 'piiiippP.', 'piippppPP', 'pppppPPPP', '..W....W.', '..WWWWWW.', '...W..W..'],
    moon: ['..YYYY..', '.YYYyyy.', 'YYyYYyyy', 'YYYYyyyg', 'YyYYyygy', 'YYYyyyyg', '.yyygyg.', '..gggg..'],
    sock: ['.WWWWW..', '.rrrRR..', '.WWWww..', '.rrrRR..', '.WWWww..', '.rrrRRR.', 'WWWWWwww', 'rrrrRRRR', '.qqqqqq.'],
    wool: ['..pppp..n', '.pippPPn.', 'pipPpppP.', 'ippPppPPP', 'pPpppPpPP', 'ppPPPppPP', '.pppPPPP.', '..PPPP..p'],
    fish: ['...ooo...', 'o.oaooOo.', 'oooaaookO', 'ooooooooO', 'o.OOOOOO.', '...OOO...'],
    door: ['nNNNNNm', 'NmmNmmm', 'NmmNmmm', 'NNNNNNm', 'NmmNyNm', 'NmmNmmm', 'NmmNmmm', 'NNNNNNm', 'WkWkWkW'],
    hat: ['..jjjjjj..', '..JjjjjK..', '..JjjjjK..', '..RRRRRR..', '..JjjjjK..', 'JjjjjjjjKK', '.KKKKKKKK.'],
    plum: ['....m....', '...m.ll..', '..uuul...', '.uhuuuU..', 'uhuuuuUU.', 'uuuuuUUU.', '.uuuUUU..', '..UUUU...'],
    hand: ['1.1.1....', '1.1.1.1..', '111111.1.', '.11111.1.', '.1111111.', '..11112..', '..RRRR...', '..rrrR...'],
    book: ['rrrrrrrrr', 'rRyyyyRRW', 'rRRRRRRRW', 'rRyyyRRRW', 'rRRRRRRRW', 'rRRRRRRRW', 'qqqqqqqqW', '.WWWWWWWW'],
    vase: ['.bbbb.', '..cb..', '..bB..', '.cbbB.', 'cWbWbB', 'cbWbbB', 'cWbWbB', '.bbBB.', '..BB..'],
    leaf: ['......LLL', '...LLLLLl', '..LLLnLll', '.LLLnLlz.', '.LLnLllz.', '.LnLllz..', '.nzzzz...', 'n........'],
    log: ['.dddddddd.', 'dnnd4d4ddd', 'nNNnd4dd4d', 'nNnnddd4dd', 'nNNnd4dddd', '.nneeeeee.'],
    snail: ['.....OOO..k', '....OaaoOLL', '...OaOOoOLk', '...OaaOoOLL', '...OooooOLL', '.LLLLLLLLL.', 'lllllllll..'],
    crown: ['y...y...y', 'yy.yYy.yy', 'yYyyyyyyg', 'yYryybyrg', 'yYyyyyyyg', 'ggggggggg'],
    cup: ['..W..W...', '...W.....', 'FFFFFFF..', 'FFrrFffFF', 'FrrrrffAF', 'FFrrFffFF', '.FFfffA..', 'SSSSSSSSs'],
    goat: ['.n.n.......', '..WWW......', '.WWkWW.....', '.pWWWWWWWWW', '...WWWWWWWw', '..vWWWWWWWw', '...WWWWWWww', '...W.w.W.w.', '...k.k.k.k.'],
    ring: ['...ccc...', '..cWcbB..', '...cbB...', '..yyyyy..', '.yY...yg.', '.y.....g.', '.yy...gg.', '..ygggg..'],
    ham: ['....pppp..', '...piippP.', '..piippppP', '..ppppppPP', '..pppppPP.', '.WpPPPPP..', 'WWW.......', '.W........'],
    chain: ['.sss.....', 's...s....', 's..sSsss.', '.ss.....s', '....s...s', '.....sss.', '.r..r..r.'],
    cheese: ['......YYy.', '...YYYYYYy', '.YYYYYYYYy', 'yyyyyyyyyg', 'yygyyyyyyg', 'yyyyyggyyg', 'yyyyyyyyyg', 'gggggggggG'],
    spoon: ['.yyy.....', 'yYYyy....', 'yYyyg....', '.yyyg....', '..ggy....', '....yy...', '.....yy..', '......yy.', '.......yg'],
  };
  const props = new Map();
  const propOf = (name) => {
    if (!props.has(name)) props.set(name, mapped(PROPS[name]));
    return props.get(name);
  };

  // ---- who writes: guests are drawn as they are, things have a picture of their own
  const SENDERS = {
    throne: ['y....y....y', 'yy..yYy..yy', 'yYyyyyyyygg', 'yYrrrrrrrgg', 'yYrRRRRRrgg', 'yYrRRRRRrgg', 'yYrRRRRRrgg', 'yYrRRRRRrgg', 'yYrRRRRRrgg', 'yYrRRRRRrgg', 'YYrrrrrrrYy', 'YYyyyyyyyYy', 'YYrrrrrrrYy', 'yyRRRRRRRyg', 'yygggggggyg', 'yg.......yg', 'YYg.....YYg'],
    sock: ['..FFFFFFff..', '..RRRRRRqq..', '..FFFFFFff..', '..rrrrrrRR..', '..rkrrkrRR..', '..rrrrrrRR..', '..rrppprRR..', '..FFFFFFff..', '..rrrrrrRR..', '..FFFFFFfff.', '..rrrrrrrRRR', '..FFFFFFFFff', '..rrrrrrrrRR', '...qqqqqqqq.'],
    crown: ['.r.....r.....r.', '.y.....y.....y.', 'yyy...yYy...yyy', 'yYyy.yyYyy.yyyg', 'yYyyyyyYyyyyyyg', 'yYyykyyyyykyyyg', 'yYyyyyyyyyyyyyg', 'yYyyyykkkyyyyyg', 'yYyyyyyyyyyyygg', 'yrrybbyrrybbyrg', 'ggggggggggggggG'],
    carpet: ['.qRRRq..............', 'qRrrRRq.............', 'RrqqrRR.............', 'RrqRrkRrkRr.........', 'RrrRrRRrRRr.........', 'qRRRRRiiRRRRRRRRRRRR', '.qrrrrrrrrrrrrrrrrrr', 'yyyyyyyyyyyyyyyyyyyy', '.g.g.g.g.g.g.g.g.g.g'],
    armour: ['.....rr....', '....rrRR...', '...sSSss...', '..sSSsssx..', '..kkkkkkx..', '..sSsksxx..', '...sSsxx...', '.sSsssssxx.', 'sSsSSsssxxx', 'sSssSssxxxx', 'ss.sSsxx.xx', 'ss.sssxx.xx', 'FF.yyyyy.FF', '...sS.sx...', '...sS.sx...', '...sS.sx...', '..sSs.ssx..'],
    spoon: ['...ssss...', '..sSSSss..', '.sSWSssxx.', '.sSkSkssx.', '.sSSsssxx.', '.ssSkkssx.', '..sSsssx..', '...ssxx...', '....sx....', '....Sx....', '....sx....', '....Sx....', '....sx....', '....Sx....', '...sSsx...', '....xx....'],
    clock: ['.....rr.....', '....rrRR....', '..rrrrRRRR..', '.rrrrrRRRRq.', '..fffffffA..', '..fWWWWWWA..', '..WWkWkWWW..', '..WWWkWWWW..', '..WWWkkkWW..', '..WWWWWWWW..', '..fWWWWWWA..', '..ffffffAA..', '..fffmmfAA..', '..ffmMMmAA..', '..ffmMMmAA..'],
    moat: ['....zz....zz....', '...zllz..zllz...', '...lWWl..lWWl...', '...lWkl..lWkl...', '...llllllllll...', '..lLllllllllzz..', '..lLlWkWkWkllz..', '..lLllllllllzz..', '..llLLlllllzzz..', '...lLLLlllzzz.zz', 'cc.llLLllzzz.zzc', 'bbccccbbccccbbcc', 'BbbbbbBbbbbbbBbb'],
    pigeon: ['....sss.......', '...sSSss......', '..osskss......', '..o.ssss......', '....uuts......', '...ttuuts.....', '..sSSsssss....', '..sSSsxxxsss..', '..ssSssxxxxsss', '...sssssxxxxx.', '....ssssss....', '.....o..o.....', '....oo.oo.....'],
    bed: ['N..................N', 'nN................Nm', 'nNWWWWrrrrrrrrrrrrNm', 'nNWWWWrRRrrRRrrRRrNm', 'nNNNNNNNNNNNNNNNNNNm', 'nmkkkkkkkkkkkkkkkkmm', 'nmkkkYYkkkkYYkkkkkmm', 'nmkkkYkkkkkYkkkkkkmm', 'nmkkkkkWkWkkkkkkkkmm', 'mM................mM'],
    love: ['..LlL.lLl..', '...lLLLl...', '....lll....', '...rrrRR...', '..raarrRR..', '..rarrrrR..', '..rkrrkrR..', '..rrrrrrR..', '..iirrrii..', '...rrrRR...', '....WWw....', '.....W.....', '.....W.....'],
  };
  const LOOKS = {
    future: { build: 'old', hair: 'white', beard: 'white', top: 'red', legs: 'purple', hat: 'crownlet', item: 'courtCane' },
    seven: { build: 'child', hair: 'brown', top: 'red', legs: 'blue', hat: 'villagePaperCrown' },
    chain: { hair: 'black', top: 'black', skirt: true, hat: 'hood' },
    hundred: { hair: 'brown', top: 'plaster', skirt: true, apron: true, hat: 'baker', item: 'courtLadle' },
  };
  const lookOf = (id) => {
    const { who, look } = LETTERS[id];
    if (LOOKS[id]) return LOOKS[id];
    const name = who ?? look;
    if (!name) return null;
    return kingdom.audience?.guestBook?.guests?.get(name)?.look ?? CAST.find((one) => one.id === name)?.look ?? null;
  };
  // Draws who has written, with the feet at x and y.
  const drawSender = (layer, id, x, y, size = 1) => {
    const look = lookOf(id);
    if (look) {
      drawShadow(layer, x, y, 8, 0.25);
      stampPerson(layer, personSprite(look, STANDING, false, 1), x, y);
      return;
    }
    if (!senders.has(id)) senders.set(id, mapped(SENDERS[id] ?? SENDERS.spoon));
    const picture = senders.get(id);
    drawShadow(layer, x, y, picture.width / 2, 0.25);
    layer.context.drawImage(picture.canvas, Math.round(x - (picture.width * size) / 2), y + 1 - picture.height * size, picture.width * size, picture.height * size);
  };
  const senders = new Map();

  // ---- what is behind them on the card. Each one gets the layer and its size.
  const CARD = { width: 62, height: 42, floor: 36 };
  const ground = (card, y, ramp) => {
    const { width: w, height: h } = CARD;
    card.rect(0, y, w, h - y, ramp[1]);
    card.rect(0, y, w, 1, ramp[2]);
    for (let i = 0; i < 12; i += 1) card.rect(Math.floor(noiseAt(i, y) * w), y + 2 + Math.floor(noiseAt(i, 3) * (h - y - 3)), 3, 1, ramp[i % 2 ? 0 : 2]);
  };
  const skyOn = (card, colors) => {
    for (let y = 0; y < CARD.height; y += 1) for (let x = 0; x < CARD.width; x += 1) card.dot(x, y, toneAt(colors, y / 30, x, y, 0.8));
  };
  const DAY_SKY = [P.blue[4], '#b4e3f7', '#cfeef2', '#ecf6dd'];
  const cloudOn = (card, x, y) => { card.rect(x, y + 2, 13, 3, '#ffffff'); card.rect(x + 3, y, 6, 3, '#ffffff'); card.rect(x + 1, y + 5, 11, 1, P.white[2]); };
  const hillsOn = (card, y, ramp) => { for (let x = 0; x < CARD.width; x += 1) { const top = Math.round(y + 3 * Math.sin(x / 9 + 1) + 1.5 * Math.sin(x / 4)); card.rect(x, top, 1, CARD.height - top, ramp[2]); card.rect(x, top, 1, 1, ramp[3]); } };
  const wallOn = (card, ramp, dots) => {
    card.rect(0, 0, CARD.width, CARD.height, ramp[3]);
    for (let y = 3; y < 30; y += 6) for (let x = (y % 4) * 2; x < CARD.width; x += 8) { card.rect(x, y, 2, 1, dots); card.rect(x + 1, y - 1, 1, 3, dots); }
    card.rect(0, 28, CARD.width, 2, ramp[1]);
  };
  const windowOn = (card, x, y, sky = P.blue[4]) => { card.rect(x - 1, y - 1, 14, 16, OUTLINE); card.rect(x, y, 12, 14, P.wood[3]); card.rect(x + 1, y + 1, 4, 12, sky); card.rect(x + 7, y + 1, 4, 12, sky); card.rect(x + 1, y + 6, 10, 1, P.wood[3]); };
  const BEHIND = {
    hall(card) { wallOn(card, P.plaster, P.plaster[2]); windowOn(card, 24, 6); card.rect(48, 0, 9, 18, P.red[1]); card.rect(49, 0, 7, 18, P.red[2]); card.rect(51, 6, 3, 3, P.gold[3]); ground(card, 30, P.red); card.rect(0, 40, 62, 1, P.gold[2]); },
    room(card) { wallOn(card, P.teal, P.teal[2]); windowOn(card, 40, 5); ground(card, 30, P.wood); },
    early(card) { wallOn(card, P.pink, P.pink[4]); windowOn(card, 38, 5); card.rect(4, 5, 11, 9, P.plaster[4]); card.rect(6, 7, 3, 3, P.red[3]); card.rect(11, 9, 2, 3, P.leaf[3]); ground(card, 30, P.wood); },
    later(card) { wallOn(card, P.purple, P.purple[4]); windowOn(card, 38, 5, P.orange[4]); card.rect(5, 6, 9, 11, P.gold[2]); card.rect(6, 7, 7, 9, P.blue[1]); card.rect(8, 9, 3, 5, P.skin[3]); ground(card, 30, P.brown); },
    kitchen(card) { drawBricks(card, 0, 0, CARD.width, 30, P.warm); card.rect(39, 9, 18, 21, OUTLINE); card.rect(40, 10, 16, 20, P.stone[1]); card.rect(42, 17, 12, 13, P.brown[0]); card.rect(43, 24, 10, 5, P.orange[2]); card.rect(45, 21, 6, 6, P.orange[3]); card.rect(47, 23, 2, 5, P.gold[4]); ground(card, 30, P.dirt); },
    sill(card) { skyOn(card, DAY_SKY); cloudOn(card, 6, 5); hillsOn(card, 24, P.grass); [0, 20, 41, 60].forEach((x) => card.rect(x, 0, 2, 31, P.wood[2])); card.rect(0, 31, 62, 11, P.wood[3]); card.rect(0, 31, 62, 1, P.wood[4]); },
    lake(card) { skyOn(card, DAY_SKY); cloudOn(card, 36, 4); hillsOn(card, 17, P.grass); card.rect(0, 23, 62, 8, P.blue[2]); for (let i = 0; i < 9; i += 1) card.rect((i * 17) % 56, 24 + (i % 4) * 2, 6, 1, P.blue[i % 2 ? 3 : 4]); ground(card, 31, P.grass); },
    sea(card) { skyOn(card, DAY_SKY); cloudOn(card, 6, 4); card.rect(0, 17, 62, 14, P.blue[2]); card.rect(0, 17, 62, 1, P.blue[4]); for (let i = 0; i < 12; i += 1) card.rect((i * 19) % 57, 19 + (i % 5) * 2, 5, 1, P.blue[i % 2 ? 3 : 4]); card.rect(0, 31, 62, 11, P.plaster[2]); card.rect(0, 30, 62, 1, '#ffffff'); [[6, 38], [30, 40], [55, 37]].forEach(([x, y]) => card.rect(x, y, 2, 1, P.plaster[1])); },
    night(card) { skyOn(card, [P.blue[0], P.blue[0], P.blue[1], P.purple[1]]); [[5, 6], [17, 3], [29, 10], [40, 5], [57, 14], [34, 18], [11, 15]].forEach(([x, y], i) => card.rect(x, y, 1, 1, i % 2 ? P.gold[4] : '#ffffff')); card.blob(51, 7, 4.5, 4.5, [P.gold[2], P.gold[3], P.gold[4]], 0.2); hillsOn(card, 26, [P.black[0], P.leaf[0], P.leaf[0], P.leaf[1]]); ground(card, 32, P.leaf.slice(0, 3).concat(P.leaf[1])); },
    tower(card) { skyOn(card, DAY_SKY); cloudOn(card, 26, 6); cloudOn(card, 46, 15); drawBricks(card, 0, 30, 62, 12, P.stone); [0, 11, 22, 33, 44, 55].forEach((x) => { card.rect(x, 26, 6, 5, P.stone[3]); card.rect(x, 26, 6, 1, P.stone[4]); }); },
    sky(card) { skyOn(card, DAY_SKY); cloudOn(card, 3, 5); cloudOn(card, 41, 3); cloudOn(card, 26, 16); [[0, 33, 62], [4, 31, 14], [26, 30, 20], [50, 32, 10]].forEach(([x, y, w]) => card.rect(x, y, w, CARD.height - y, '#ffffff')); card.rect(0, 40, 62, 2, P.white[2]); },
    stable(card) { for (let x = 0; x < 62; x += 6) { card.rect(x, 0, 6, 32, P.wood[2]); card.rect(x, 0, 1, 32, P.wood[1]); } card.rect(0, 12, 62, 2, P.wood[3]); ground(card, 30, [P.gold[1], P.gold[2], P.gold[3]]); },
    garden(card) { skyOn(card, DAY_SKY); cloudOn(card, 40, 4); card.blob(4, 18, 9, 9, P.leaf, 0.05); card.blob(58, 20, 8, 8, P.leaf, 0); hillsOn(card, 24, P.leaf); ground(card, 30, P.grass); [[6, 33, P.red[3]], [28, 38, P.gold[3]], [54, 34, P.pink[4]]].forEach(([x, y, color]) => { card.rect(x, y, 2, 2, color); card.rect(x, y + 2, 1, 2, P.leaf[1]); }); },
    snow(card) { skyOn(card, [P.blue[3], P.blue[4], '#cfeef2']); hillsOn(card, 20, [P.white[0], P.white[1], P.white[2], '#ffffff']); card.rect(0, 30, 62, 12, '#ffffff'); card.rect(0, 40, 62, 2, P.white[2]); for (let i = 0; i < 18; i += 1) card.rect(Math.floor(noiseAt(i, 1) * 61), Math.floor(noiseAt(i, 2) * 30), 1, 1, '#ffffff'); },
    wash(card) { skyOn(card, DAY_SKY); hillsOn(card, 24, P.grass); card.rect(0, 6, 62, 1, P.wood[1]); [[25, P.pink[3]], [36, '#ffffff'], [49, P.pink[3]]].forEach(([x, color]) => { card.rect(x, 7, 8, 9, color); card.rect(x, 15, 8, 1, P.white[1]); card.rect(x + 1, 5, 1, 3, P.wood[4]); card.rect(x + 6, 5, 1, 3, P.wood[4]); }); ground(card, 30, P.grass); },
    love(card) { skyOn(card, [P.pink[3], P.pink[4], P.orange[4], P.gold[4]]); [[6, 5], [28, 3], [54, 7]].forEach(([x, y]) => { card.rect(x, y, 2, 2, P.red[3]); card.rect(x + 3, y, 2, 2, P.red[3]); card.rect(x + 1, y + 2, 3, 1, P.red[3]); card.rect(x + 2, y + 3, 1, 1, P.red[3]); }); hillsOn(card, 24, P.leaf); ground(card, 30, P.grass); card.rect(27, 14, 5, 18, OUTLINE); card.rect(28, 15, 3, 17, P.blue[2]); card.rect(25, 18, 4, 2, P.blue[1]); },
    office(card) { card.rect(0, 0, 62, 42, P.stone[2]); [0, 1, 2].forEach((row) => { card.rect(24, 3 + row * 9, 36, 8, P.wood[1]); for (let i = 0; i < 9; i += 1) card.rect(25 + i * 4, 4 + row * 9 + (i % 3), 2, 6 - (i % 3), i % 2 ? P.plaster[4] : P.white[2]); }); ground(card, 30, P.stone); },
  };
  const cardPictures = new Map();
  // The picture side of a postcard. Without an ending it is only who has written, for the letter in his hand.
  const cardOf = (id, end) => {
    const key = `${id}:${end}`;
    if (!cardPictures.has(key)) {
      const card = new PixelLayer(CARD.width, CARD.height);
      const [, , , behind, prop] = end ? LETTERS[id].ends[end] : ['', '', {}, Object.values(LETTERS[id].ends)[0][3], null];
      BEHIND[behind](card);
      const isThing = !lookOf(id);
      const reach = isThing ? 0 : clamp(figureOf(lookOf(id)).height - 30, 0, 12);
      drawSender(card, id, prop ? 18 : 31, CARD.floor + Math.round(reach / 3));
      if (prop) {
        const picture = propOf(prop);
        drawShadow(card, 46, CARD.floor + 1, picture.width / 2, 0.25);
        card.stamp(picture, 46 - picture.width / 2, CARD.floor + 2 - picture.height);
      }
      cardPictures.set(key, card);
    }
    return cardPictures.get(key);
  };
  const forgetCard = (id) => [...cardPictures.keys()].filter((key) => key.startsWith(`${id}:`)).forEach((key) => cardPictures.delete(key)); // after a new hat
  const imageOf = (layer, className) => pictureOf(layer).replace('<img ', `<img class="${className}" data-wide="${layer.width}" data-high="${layer.height}" `);

  // ---- 5. the snails. "stretch" from 0 to 3 is how long one of them has just made itself.
  const SNAIL = { width: 34, height: 27, floor: 26, back: 12 }; // back: the middle of the shell, where the letter lies
  const drawSnail = (part, { gear, color }, stretch) => {
    const [dark, middle, light] = [P.leaf[2], P.leaf[3], P.leaf[4]];
    const head = 21 + stretch;
    const shell = P[color];
    part.rect(2, 23, head + 1, 3, middle);
    part.rect(1, 24, head + 2, 2, middle);
    part.rect(2, 25, head + 1, 1, dark);
    for (let x = 3; x < head; x += 5) part.rect(x + (stretch % 3), 25, 2, 1, light);
    part.rect(head - 2, 13, 5, 11, middle); // the neck
    part.rect(head + 1, 13, 2, 9, light);
    part.rect(head - 1, 10, 7, 6, middle);
    part.rect(head, 10, 5, 1, light);
    part.rect(head + 5, 11, 1, 4, light);
    part.rect(head + 3, 14, 3, 1, dark); // a small smile
    for (let y = -9; y < 9; y += 1) {
      for (let x = -9; x < 9; x += 1) {
        const far = Math.hypot(x + 0.5, y + 0.5);
        if (far > 9) continue;
        const turn = (((Math.atan2(y + 0.5, x + 0.5) / (2 * Math.PI) + far / 4.4) % 1) + 1) % 1;
        part.rect(SNAIL.back + x, 15 + y, 1, 1, turn < 0.26 ? shell[1] : x + y < -5 ? shell[4] : x + y < 4 ? shell[3] : shell[2]);
      }
    }
    part.rect(8, 11, 8, 9, '#ffffff'); // his stamp
    [8, 10, 12, 14].forEach((x) => { part.rect(x, 11, 1, 1, shell[2]); part.rect(x + 1, 19, 1, 1, shell[2]); });
    part.rect(9, 12, 6, 7, gear === 'helmet' ? P.blue[3] : gear === 'scarf' ? P.gold[3] : P.leaf[3]);
    part.map(['y.y.y', 'yyyyy', 'yyyyy'], { y: gear === 'scarf' ? P.red[2] : P.gold[4] }, 10, 14);
    if (gear === 'helmet') {
      part.rect(head - 2, 7, 8, 5, P.red[2]);
      part.rect(head - 1, 6, 6, 1, P.red[3]);
      part.rect(head - 1, 7, 3, 2, P.red[4]);
      part.rect(head + 2, 6, 2, 5, '#ffffff');
      part.rect(head - 2, 11, 8, 1, P.red[1]);
    }
    if (gear === 'scarf') {
      part.rect(head - 3, 15, 7, 2, P.gold[3]);
      part.rect(head - 3, 16, 7, 1, P.gold[2]);
      part.rect(head - 5, 16, 2, 5, P.gold[3]);
      part.rect(head - 5, 18, 2, 1, P.red[2]);
    }
    if (gear === 'moustache') { part.rect(head + 1, 13, 6, 2, '#ffffff'); part.rect(head, 14, 2, 2, P.white[2]); part.rect(head + 6, 14, 2, 2, P.white[2]); }
    [[head, 1], [head + 4, 2]].forEach(([x, y], i) => { // the eyes on their stalks
      part.rect(x + 1, y + 3, 1, 9 - y - (gear === 'helmet' ? 3 : 0), i ? light : middle);
      part.rect(x, y, 3, 3, '#ffffff');
      part.rect(x + 1, y + 1, 2, 2, OUTLINE);
    });
    if (gear === 'moustache') part.map(['yyyy', 'y..y', 'y..y', 'yyyy'], { y: P.gold[3] }, head + 3, 1);
  };
  const snails = SNAILS.map((who) => [0, 1, 2, 3].map((stretch) => outlinedThing(SNAIL.width, SNAIL.height, (part) => drawSnail(part, who, stretch))));
  const smallSnails = SNAILS.map(({ color, gear }) => [0, 1].map((step) => outlinedThing(14, 11, (part) => {
    part.rect(1, 8, 10 + step, 2, P.leaf[3]);
    part.rect(9 + step, 4, 2, 5, P.leaf[4]);
    part.rect(2, 2, 6, 6, P[color][2]);
    part.rect(3, 1, 4, 1, P[color][3]);
    part.rect(2, 2, 3, 3, P[color][3]);
    part.rect(4, 3, 3, 4, '#ffffff');
    part.rect(5, 4, 1, 2, P.gold[3]);
    part.rect(9 + step, 1, 1, 3, P.leaf[4]);
    part.rect(11 + step, 2, 1, 3, P.leaf[4]);
    if (gear === 'helmet') part.rect(9 + step, 3, 3, 2, P.red[3]);
    if (gear === 'scarf') part.rect(8 + step, 6, 4, 1, P.gold[3]);
    if (gear === 'moustache') part.rect(10 + step, 5, 3, 1, '#ffffff');
  })));
  const smallSnailOf = (snail, step) => smallSnails[snail][step];
  const turned = new Map();
  const mirroredOf = (layer) => {
    if (!turned.has(layer)) turned.set(layer, mirrored(layer));
    return turned.get(layer);
  };
  const smallEnvelope = outlinedThing(13, 9, (part) => { part.rect(1, 1, 11, 7, '#ffffff'); part.rect(1, 7, 11, 1, P.white[2]); [1, 2, 3, 4, 5].forEach((i) => { part.rect(i, i, 1, 1, P.white[1]); part.rect(12 - i, i, 1, 1, P.white[1]); }); part.rect(5, 4, 3, 3, P.red[2]); part.rect(5, 4, 1, 1, P.red[4]); });

  // ---- 6. sounds. Notes for the engine that he does not have, everything else are the sounds of the game.
  const playTone = ({ from, to, seconds, volume, type = 'sine', delay = 0 }) => {
    const { context } = sound;
    if (sound.isSilent || !context || !sound.knob) return;
    const at = context.currentTime + delay;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(0.04, seconds / 3));
    gain.gain.setValueAtTime(volume, at + seconds * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    const voice = context.createOscillator();
    voice.type = type;
    voice.frequency.setValueAtTime(from, at);
    voice.frequency.exponentialRampToValueAtTime(to, at + seconds * 0.85);
    voice.connect(gain).connect(sound.knob);
    voice.onended = () => { voice.disconnect(); gain.disconnect(); };
    voice.start(at);
    voice.stop(at + seconds + 0.02);
  };
  const RACE = { ready: [0.25, 0.7], go: 1.15, settle: 1.9, speed: 9.5, stride: 0.85 }; // seconds, and squares in a second
  const RACE_SOUNDS = [
    ...RACE.ready.map((at) => ({ at, play: (delay) => playTone({ from: 330, to: 330, seconds: 0.16, volume: 0.09, type: 'square', delay }) })),
    { at: 0.86, play: (delay) => playTone({ from: 60, to: 190, seconds: 0.34, volume: 0.1, type: 'sawtooth', delay }) },
    { at: RACE.go, play: (delay) => { sound.play('whistle', { volume: 0.4, delay }); sound.play('slide', { volume: 0.5, delay }); playTone({ from: 660, to: 660, seconds: 0.3, volume: 0.08, type: 'square', delay }); } },
    { at: RACE.settle + 0.15, play: (delay) => playTone({ from: 520, to: 390, seconds: 0.22, volume: 0.05, delay }) },
  ];

  // ---- the burrow
  const FLOOR = 74;
  const TRACK = { y: 83, start: 70, hole: 129 };
  const COUNTER = { x: 25, top: 60, width: 47, floor: 77 };
  const MABEL = { x: 48, y: 70 };
  const KING = { x: 103, y: 78 };
  const BOARD = { x: 153, y: 12, width: 50, height: 41, columns: 4, rows: 4 };
  const buildBurrow = () => buildScene((part) => {
    // earth on all sides, with stones, bones and roots
    for (let y = -CEILING_HEIGHT; y < FLOOR; y += 1) for (let x = 0; x < VIEW.width; x += 1) part.dot(x, y, toneAt([P.dirt[1], P.dirt[2], P.dirt[2], P.dirt[3]], 0.42 + 0.2 * noiseAt(x >> 2, y >> 1, 5) - Math.abs(x - 104) / 520, x, y, 0.5));
    for (let i = 0; i < 34; i += 1) {
      const x = Math.floor(noiseAt(i, 1, 6) * 204);
      const y = 8 + Math.floor(noiseAt(i, 2, 6) * 62);
      const wide = 2 + (i % 4);
      part.rect(x, y, wide, 1 + (i % 3 > 0), P.dirt[0]);
      part.rect(x, y - 1, wide - 1, 1, i % 5 ? P.dirt[3] : P.stone[3]);
    }
    // the boards of the stable over it: straw hangs through, and a hoof has missed the floor
    part.rect(0, -CEILING_HEIGHT, VIEW.width, 9, P.wood[1]);
    for (let x = 0; x < VIEW.width; x += 26) { part.rect(x, -CEILING_HEIGHT, 25, 7, P.wood[2]); part.rect(x, -CEILING_HEIGHT, 25, 1, P.wood[3]); part.rect(x + 3, -2, 12, 1, P.wood[1]); part.rect(x + 22, -4, 1, 1, P.stone[3]); }
    part.rect(0, 3, VIEW.width, 1, OUTLINE);
    for (let i = 0; i < 44; i += 1) { const x = Math.floor(noiseAt(i, 9) * 206); part.rect(x, 3, 1, 2 + Math.floor(noiseAt(i, 4) * 5), P.gold[i % 3 ? 2 : 3]); }
    [[13, 0], [149, 0]].forEach(([x]) => { part.rect(x, -5, 5, 80, OUTLINE); part.rect(x + 1, -5, 3, 80, P.wood[2]); part.rect(x + 1, -5, 1, 80, P.wood[3]); }); // posts
    // the wall of pigeonholes
    part.outlined((shelf) => { shelf.rect(24, 12, 60, 42, P.wood[3]); shelf.rect(24, 12, 60, 1, P.wood[4]); shelf.rect(24, 53, 60, 1, P.wood[1]); });
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 6; column += 1) {
        const [x, y] = [26 + column * 9.6, 14 + row * 10];
        part.rect(x, y, 8, 8, P.wood[0]);
        part.rect(x, y + 8, 8, 1, P.wood[4]);
        const what = noiseAt(column, row, 12);
        for (let i = 0; i < Math.floor(what * 5); i += 1) { part.rect(x + (i % 2), y + 6 - i * 2, 6, 2, [P.plaster[4], P.white[3], P.blue[4], P.pink[4]][(i + column) % 4]); part.rect(x + (i % 2), y + 7 - i * 2, 6, 1, P.plaster[2]); }
        if (what > 0.9) part.rect(x + 3, y, 2, 1, P.red[3]);
        if (what < 0.12) { [[2, 5], [5, 5]].forEach(([left, down]) => part.rect(x + left, y + down, 1, 1, P.gold[4])); } // somebody lives there
      }
    }
    // a map with the longest way of the post: to the gate and back
    part.outlined((sheet) => { sheet.rect(104, 47, 25, 16, P.plaster[3]); sheet.rect(104, 47, 25, 1, P.plaster[4]); sheet.rect(126, 60, 3, 3, P.plaster[1]); });
    [[107, 58], [110, 56], [113, 57], [116, 54], [119, 52], [122, 53]].forEach(([x, y]) => part.rect(x, y, 2, 1, P.red[2]));
    part.rect(123, 50, 3, 3, P.blue[2]);
    part.rect(106, 57, 1, 3, P.wood[1]);
    // the board for the postcards
    part.outlined((board) => { board.rect(BOARD.x, BOARD.y, BOARD.width, BOARD.height, P.wood[3]); board.rect(BOARD.x, BOARD.y, BOARD.width, 1, P.wood[4]); board.rect(BOARD.x + 2, BOARD.y + 2, BOARD.width - 4, BOARD.height - 4, P.dirt[4]); });
    for (let i = 0; i < 40; i += 1) part.rect(BOARD.x + 3 + Math.floor(noiseAt(i, 5) * (BOARD.width - 7)), BOARD.y + 3 + Math.floor(noiseAt(i, 6) * (BOARD.height - 7)), 1, 1, P.dirt[3]);
    // the floor: hard earth, and the straight for the race
    part.rect(0, FLOOR, VIEW.width, 50, P.dirt[2]);
    for (let i = 0; i < 60; i += 1) part.rect(Math.floor(noiseAt(i, 7) * 204), FLOOR + 1 + Math.floor(noiseAt(i, 8) * 9), 4, 1, P.dirt[i % 2 ? 1 : 3]);
    part.rect(0, FLOOR, VIEW.width, 1, P.dirt[3]);
    part.rect(0, FLOOR - 1, VIEW.width, 1, P.dirt[0]);
    // stalls for those who are at home
    part.outlined((stalls) => { stalls.rect(156, 57, 48, 17, P.wood[2]); stalls.rect(156, 57, 48, 2, P.wood[4]); });
  });
  // The way out: a mound of stones with a hole on its left side. The snail is cut off in the middle of the dark.
  const gateBack = outlinedThing(24, 27, (part) => {
    part.blob(11, 14.5, 9.5, 12.5, [P.stone[1], P.stone[2], P.stone[3], P.stone[4]], 0.05);
    part.blob(11, 16, 6.8, 10.5, [P.brown[0], P.brown[0]], 0);
    part.rect(4, 24, 14, 2, P.brown[0]);
  });
  const gateFront = outlinedThing(40, 40, (part) => {
    part.rect(18, 1, 2, 20, P.wood[2]);
    part.rect(8, 2, 23, 9, P.wood[3]);
    part.rect(8, 2, 23, 1, P.wood[4]);
    part.rect(8, 10, 23, 1, P.wood[2]);
    part.map(['kkk.k.k.k.kkk', 'k...k.k.k..k.', 'kk...k..k..k.', 'k...k.k.k..k.', 'kkk.k.k.k..k.'], { k: OUTLINE }, 13, 4);
    [[12, 24, 14, 5, 2], [15, 19, 8, 5, 3], [8, 29, 9, 5, 3], [18, 29, 13, 5, 1], [26, 24, 6, 5, 3], [9, 34, 13, 5, 1], [23, 34, 12, 5, 2]].forEach(([x, y, w, h, tone]) => { part.rect(x, y, w, h, P.stone[tone]); part.rect(x, y, w, 1, P.stone[tone + 1]); part.rect(x + w - 1, y, 1, h, P.stone[tone - 1]); });
    [[14, 23, 5], [24, 28, 6], [10, 33, 4]].forEach(([x, y, w]) => { part.rect(x, y, w, 1, P.leaf[3]); part.rect(x + 1, y + 1, 1, 1, P.leaf[2]); });
  });
  const counter = outlinedThing(COUNTER.width + 2, COUNTER.floor - COUNTER.top + 2, (part) => {
    const [w, h] = [COUNTER.width, COUNTER.floor - COUNTER.top];
    part.rect(1, 1, w, h, P.blue[1]);
    part.rect(1, 1, w, 3, P.wood[3]);
    part.rect(1, 1, w, 1, P.wood[4]);
    part.rect(1, 4, w, 1, P.wood[1]);
    [4, 19, 34].forEach((x) => { part.rect(x, 7, 11, h - 8, P.blue[2]); part.rect(x, 7, 11, 1, P.blue[3]); });
    part.map(['...yyy...Y', '..y...y.YY', 'yyyyyyyyYY', '..y...y.YY', '...yyy...Y'], { y: P.gold[3], Y: P.gold[4] }, 20, 9); // the horn of the post
  });
  const onCounter = outlinedThing(46, 13, (part) => {
    [[2, 9], [2, 7], [3, 5]].forEach(([x, y], i) => { part.rect(x, y, 10, 2, i % 2 ? P.white[3] : P.plaster[4]); part.rect(x, y + 1, 10, 1, P.plaster[2]); }); // letters
    part.rect(35, 9, 9, 3, P.wood[2]); // the bell, and the ink
    part.rect(36, 6, 7, 3, P.gold[3]);
    part.rect(37, 5, 3, 2, P.gold[4]);
    part.rect(39, 3, 1, 2, P.gold[2]);
  });
  const tail = [0, 1, 2].map((way) => outlinedThing(9, 17, (part) => { for (let i = 0; i < 11; i += 1) part.rect(3 + Math.round(((way - 1) * i * i) / 40), i + 1, 2, 1, i % 4 ? '#ffffff' : P.white[2]); part.rect(2 + Math.round((way - 1) * 3), 11, 4, 4, P.brown[1]); part.rect(2 + Math.round((way - 1) * 3), 11, 2, 2, P.brown[2]); }));
  const flag = [0, 1].map((step) => outlinedThing(17, 21, (part) => { part.rect(1, 1, 1, 19, P.wood[4]); for (let y = 0; y < 8; y += 1) for (let x = 0; x < 12; x += 1) part.rect(2 + x, 1 + y + (((x + step * 3) % 6) < 3 ? 1 : 0), 1, 1, ((x >> 1) + (y >> 1)) % 2 ? OUTLINE : '#ffffff'); }));

  const DESK_TOP = 86;
  const buildDesk = () => {
    const scene = buildScene((part) => {
      part.rect(0, DESK_TOP - 1, VIEW.width, 40, OUTLINE);
      part.rect(0, DESK_TOP, VIEW.width, 40, P.wood[2]);
      part.rect(0, DESK_TOP, VIEW.width, 1, P.wood[4]);
      part.rect(0, DESK_TOP + 1, VIEW.width, 1, P.wood[3]);
      for (let row = 0; row < 7; row += 1) for (let x = Math.round(noiseAt(row, 5) * 20) - 20; x < VIEW.width; x += 26 + Math.round(noiseAt(row, x) * 24)) part.rect(x, DESK_TOP + 4 + row * 4, 9 + Math.round(noiseAt(x, row) * 16), 1, P.wood[1]);
      part.rect(0, 109, VIEW.width, 3, P.wood[1]);
    });
    const layer = new PixelLayer(VIEW.width, VIEW.height - DESK_TOP + 1);
    layer.stamp(scene, 0, -(DESK_TOP - 1 + CEILING_HEIGHT));
    return layer;
  };

  // ---- the envelope from near, the wax, the ring and the paw
  const BIG = { width: 96, height: 58 };
  const bigEnvelope = outlinedThing(BIG.width + 2, BIG.height + 2, (part) => {
    part.rect(1, 1, BIG.width, BIG.height, P.plaster[4]);
    for (let i = 0; i < 34; i += 1) { const y = 1 + i; const wide = Math.round(i * 1.42); part.rect(wide, y, 2, 1, P.plaster[2]); part.rect(BIG.width - wide, y, 2, 1, P.plaster[2]); part.rect(2 + wide, y, BIG.width - wide * 2 - 2, 1, P.plaster[3]); }
    part.rect(1, BIG.height - 1, BIG.width, 2, P.plaster[2]);
    [[1, 1], [BIG.width - 3, 1]].forEach(([x, y]) => part.rect(x, y, 4, 4, P.red[3]));
    for (let x = 1; x < BIG.width; x += 8) { part.rect(x, BIG.height - 3, 4, 2, P.red[2]); part.rect(x + 4, BIG.height - 3, 4, 2, P.blue[2]); }
  });
  const WAX = { y: 33, radius: 12 }; // from the top of the envelope
  const waxOf = (() => {
    const known = new Map();
    return (radius, kind = '') => {
      const key = `${radius},${kind}`;
      if (!known.has(key)) known.set(key, outlinedThing(40, 40, (part) => {
        for (let y = -19; y < 19; y += 1) for (let x = -19; x < 19; x += 1) {
          const angle = Math.atan2(y + 0.5, x + 0.5);
          const reach = radius + 1.7 * Math.sin(angle * 3 + 1) + 1.2 * Math.sin(angle * 5);
          const far = Math.hypot(x + 0.5, y + 0.5);
          if (far > reach || radius <= 0) continue;
          part.rect(20 + x, 20 + y, 1, 1, far > reach - 2.2 ? (x + y < 0 ? P.red[3] : P.red[1]) : x + y < -11 ? P.red[3] : P.red[2]);
        }
        const print = kind === 'paw'
          ? ['..qq..qq..', '..qq..qq..', 'qq.....qq.', 'qq.qqqq.qq', '..qqqqqq..', '.qqqqqqqq.', '.qqqqqqqq.', '..qq..qq..']
          : ['q...qq...q', 'qq..qq..qq', 'qqq.qq.qqq', 'qqqqqqqqqq', 'qqqqqqqqqq', '..........', 'qqqqqqqqqq'];
        if (kind) {
          const shift = kind === 'crooked' ? 4 : 0;
          const press = (x, y, color) => { // only where there is wax
            const [across, down] = [Math.round(x) - 19.5, Math.round(y) - 19.5];
            const angle = Math.atan2(down, across);
            if (Math.hypot(across, down) < radius + 1.7 * Math.sin(angle * 3 + 1) + 1.2 * Math.sin(angle * 5) - 1) part.rect(x, y, 1, 1, color);
          };
          if (kind !== 'paw') for (let i = 0; i < 40; i += 1) { const a = (i / 40) * 2 * Math.PI; press(20 + shift + 8.4 * Math.cos(a), 20 + (shift ? -2 : 0) + 8.4 * Math.sin(a), P.red[1]); }
          print.forEach((row, y) => [...row].forEach((letter, x) => { if (letter === 'q') { const lean = kind === 'crooked' ? Math.round((x - 5) * 0.4) : 0; press(15 + shift + x, 17 - (shift ? 2 : 0) + y + lean, P.red[1]); press(15 + shift + x, 16 - (shift ? 2 : 0) + y + lean, P.red[0]); } }));
        }
      }));
      return known.get(key);
    };
  })();
  const ringStamp = outlinedThing(24, 38, (part) => {
    part.blob(12, 6, 6, 5.5, P.red, 0.1);
    part.shape([[9, 10], [15, 10], [17, 24], [7, 24]], P.wood, 0.05);
    part.rect(6, 23, 12, 3, P.gold[3]);
    part.rect(6, 23, 5, 1, P.gold[4]);
    part.rect(3, 26, 18, 8, P.gold[2]);
    part.rect(3, 26, 18, 2, P.gold[3]);
    part.rect(3, 26, 6, 1, P.gold[4]);
    part.rect(4, 34, 16, 2, P.gold[1]);
    [6, 10, 14].forEach((x) => part.rect(x, 29, 3, 3, x === 10 ? P.red[3] : P.blue[3]));
  });
  const candle = outlinedThing(30, 22, (part) => {
    part.shape([[1, 1], [9, 1], [27, 13], [21, 19]], [P.red[1], P.red[2], P.red[3], P.red[4]], 0);
    part.rect(23, 15, 3, 3, P.gold[4]);
    part.rect(25, 16, 3, 5, P.gold[3]);
    part.rect(26, 18, 1, 2, '#ffffff');
  });
  const catArm = outlinedThing(120, 24, (part) => {
    part.rect(16, 5, 104, 14, P.plaster[4]);
    part.rect(16, 16, 104, 3, P.plaster[2]);
    part.rect(16, 5, 104, 2, '#ffffff');
    part.blob(12, 12, 11, 10, [P.brown[0], P.brown[1], P.brown[2]], 0.05);
    [4, 9, 14].forEach((y) => part.rect(3, y + 1, 5, 1, P.brown[0]));
    part.rect(20, 8, 4, 8, P.brown[2]);
    [40, 58, 76].forEach((x) => part.rect(x, 5, 4, 8, P.plaster[3]));
  });

  // ---- 7. the place itself: Mabel behind her counter, the king, the straight for the snails and the hole they leave by
  const STEPS = { wax: 0.85, swing: 0.95, period: 2.7, reach: 17, good: 4.2, peek: 5.6, paw: 8.6, down: 0.22, lift: 0.5, fly: 1.35, end: 1.85 };
  const CALM_PLACES = [-17, -9, 0, 9, 17, 9, 0, -9];
  const WORD_SECONDS = 5.5;
  const NAMES = { gold: 'gold', bread: 'bread', wood: 'wood', people: 'people' };
  const giftText = (change) => Object.entries(change).filter(([, amount]) => amount !== 0).map(([key, amount]) => `${amount > 0 ? '+' : ''}${amount} ${NAMES[key]}`).join(', ');
  const make = (tag, className, text = '') => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    if (tag === 'button') element.type = 'button';
    return element;
  };
  const bigButton = (label, action, kind = 'accept') => {
    const button = make('button', `answer ${kind}`);
    button.append(make('span', 'face', label));
    button.addEventListener('click', action);
    return button;
  };

  class PostPlace extends Place {
    constructor(tools) {
      super('post', tools);
      this.isPlaying = false;
      this.phase = 'idle'; // idle | seal
      this.runners = [];
      this.wordsLeft = 0;
      this.scene = buildBurrow();
      this.desk = buildDesk();
      this.board = new PixelLayer(BOARD.width, BOARD.height);
      this.buildPage();
      this.letterWindow = new LetterWindow(this);
      this.cardWindow = new CardWindow(this);
      this.wall = new CardWall();
    }

    buildPage() {
      this.table = this.add('div', 'post-table');
      this.inbox = make('div', 'post-inbox');
      this.inbox.setAttribute('role', 'group');
      this.inbox.setAttribute('aria-label', 'New letters');
      this.lanes = make('div', 'post-lanes');
      this.lanes.setAttribute('role', 'group');
      this.lanes.setAttribute('aria-label', 'The snails');
      this.table.append(this.inbox, this.lanes);
      this.pressButton = bigButton('Press!', () => this.pressSeal());
      this.pressButton.classList.add('post-press');
      this.root.append(this.pressButton);
      this.sign = this.add('p', 'tally post-sign');
      this.talk = this.add('section', 'panel post-talk');
      this.talk.innerHTML = '<span class="frame" aria-hidden="true"><i></i><i></i><i></i></span><p class="name"><span class="name-plate"><span class="name-text"></span></span></p><p class="words" aria-live="polite"></p>';
      this.talk.querySelector('.name-text').textContent = mabel.name;
      this.talkWords = this.talk.querySelector('.words');
      this.door = bigButton('', () => this.phase === 'idle' && this.wall.open(), '');
      this.door.classList.add('post-door');
      this.root.append(this.door);
    }

    // ---- what lies on the desk
    refresh() {
      const isSealing = this.phase === 'seal';
      this.root.classList.toggle('is-sealing', isSealing);
      this.pressButton.hidden = !isSealing;
      this.sign.hidden = !isSealing;
      this.table.hidden = isSealing;
      this.door.hidden = isSealing;
      this.door.firstElementChild.textContent = `Postcards ${Object.keys(post.cards).length} / ${CARDS.length}`;
      const letters = post.inbox.map((id) => {
        const button = make('button', 'post-letter');
        writeInto(button, imageOf(envelopeOf(id), 'post-picture'));
        button.append(make('span', '', LETTERS[id].from));
        if (post.draft?.id === id) button.classList.add('is-begun');
        button.setAttribute('aria-label', `A letter from ${LETTERS[id].from}`);
        button.addEventListener('click', () => this.openLetter(id));
        return button;
      });
      if (letters.length === 0) letters.push(make('p', 'post-empty', 'No letters. Tomorrow there will be some.'));
      this.inbox.replaceChildren(...letters);
      this.lanes.replaceChildren(...SNAILS.map(({ name }, i) => {
        const letter = post.out.find(({ snail }) => snail === i);
        const isBack = letter && letter.backOn <= kingdom.day;
        const lane = make(isBack ? 'button' : 'div', `post-lane${isBack ? ' is-back' : letter ? ' is-away' : ''}`);
        const share = !letter ? 0 : isBack ? 1 : (kingdom.day - letter.sentOn + 0.5) / (letter.backOn - letter.sentOn);
        const track = make('i', 'post-track');
        writeInto(track, imageOf(isBack || !letter ? smallSnailOf(i, 0) : smallSnailOf(i, 1), 'post-picture'));
        track.style.setProperty('--way', share);
        const from = letter ? LETTERS[letter.id].from : '';
        const nights = letter ? letter.backOn - kingdom.day : 0;
        lane.append(track, make('b', '', name), make('span', '', isBack ? `Open the answer: ${from}` : letter ? `Back ${nights === 1 ? 'tomorrow' : `in ${nights} days`}` : 'At home'));
        if (isBack) {
          lane.setAttribute('aria-label', `${name} is back. Open the answer from ${from}`);
          lane.addEventListener('click', () => this.openAnswer(letter));
        }
        return lane;
      }));
      this.drawBoard();
    }

    // Small copies of the newest cards on the board in the room: only their colours can be seen from there.
    drawBoard() {
      const cards = Object.keys(post.cards).slice(-BOARD.columns * BOARD.rows);
      this.board.clear();
      cards.forEach((card, i) => {
        const picture = cardOf(...card.split(':'));
        const at = (x, y) => `rgb(${[...picture.context.getImageData(x, y, 1, 1).data].slice(0, 3).join()})`;
        const [x, y] = [4 + (i % BOARD.columns) * 11 + (noiseAt(i, 3) > 0.6 ? 1 : 0), 4 + Math.floor(i / BOARD.columns) * 9];
        this.board.rect(x - 1, y - 1, 10, 8, '#ffffff');
        this.board.rect(x, y, 8, 4, at(3, 12));
        this.board.rect(x, y + 4, 8, 2, at(3, 38));
        this.board.rect(x + 1, y + 2, 2, 3, at(18, 26));
        this.board.rect(x + 5, y + 3, 2, 2, at(46, 32));
        this.board.rect(x + 3, y - 1, 2, 1, P.red[2]);
      });
    }

    say(words, mood = 'ask') {
      this.talkWords.textContent = words;
      this.talk.classList.add('is-open');
      this.wordsLeft = WORD_SECONDS;
      this.speaksUntil = this.time + 1.4;
      sound.play('panel', { volume: 0.3 });
      sound.prepareVoice(mabel);
      sound.say(mabel.voice, mood, 0.1, mabel.tone, 0.4);
    }

    enter() {
      this.sparks = [];
      this.runners = [];
      this.phase = 'idle';
      this.flying = null;
      this.speaksUntil = 0;
      this.wordsLeft = 0;
      this.talk.classList.remove('is-open');
      this.greetAt = this.time + 0.5;
      this.refresh();
    }

    leave() {
      this.talk.classList.remove('is-open');
      this.phase = 'idle';
    }

    saveSoon() {
      kingdom.places.rooms.harbour.saveSoon?.();
    }

    greet() {
      this.greetAt = Infinity;
      if (this.phase !== 'idle') return;
      if (!post.isKnownToHim) {
        post.isKnownToHim = true;
        this.say(FIRST_WORDS);
        this.wordsLeft = 13;
      } else if (post.back.length > 0) this.say(`${SNAILS[post.back[0].snail].name} is back! He is still warm from the road.`, 'happy');
      else if (post.inbox.length === 0) this.say(post.pick(NOTHING_NEW));
      else this.say(post.freeSnail < 0 ? ALL_OUT : post.pick(HELLO));
    }

    // ---- a letter, from the strips to the hole in the wall
    openLetter(id) {
      if (post.freeSnail < 0) { this.say(ALL_OUT); return; }
      if (post.draft?.id !== id) post.draft = { id, picks: [-1, -1, -1] };
      this.talk.classList.remove('is-open');
      this.letterWindow.open();
      this.letterWindow.buttons[Math.max(0, post.draft.picks.indexOf(-1))][0].focus(); // so the arrow keys walk over the strips at once
    }

    openAnswer(letter) {
      const answer = post.open(letter, this.spotOf(this.lanes));
      if (!answer) return;
      if (answer.wears) forgetCard(letter.id);
      this.did('postcard');
      this.saveSoon();
      this.refresh();
      this.cardWindow.show(answer);
    }

    spotOf(element) { // the middle of a part of the page, in room squares
      const room = kingdom.places.canvas.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      return { x: clamp(((box.left + box.width / 2 - room.left) / room.width) * VIEW.width, 30, 170), y: clamp(((box.top + box.height / 2 - room.top) / room.height) * PLACE_HEIGHT - CEILING_HEIGHT, 20, 100) };
    }

    startSeal() {
      this.phase = 'seal';
      this.talk.classList.remove('is-open');
      this.seal = { time: 0, pressedAt: null, kind: '', x: 0, drops: 0 };
      this.sign.textContent = 'Press the seal into the wax!';
      this.refresh();
      this.pressButton.focus({ focusVisible: false });
      sound.play('pouch', { volume: 0.25, tone: -4, delay: 0.1 });
    }

    // Where the seal hangs, in squares from the middle of the wax.
    get swing() {
      const time = this.seal.time - STEPS.swing;
      if (wantsLessMotion.matches) return CALM_PLACES[Math.floor(Math.max(0, time) / 0.9) % CALM_PLACES.length];
      return -STEPS.reach * Math.cos((Math.max(0, time) * 2 * Math.PI) / STEPS.period);
    }

    get middle() {
      return isPhoneUpright.matches ? 86 : 104;
    }

    pressSeal(isPaw = false) {
      const { seal } = this;
      if (this.phase !== 'seal' || seal.pressedAt !== null || seal.time < STEPS.swing) return;
      seal.x = isPaw ? 0 : this.swing;
      seal.kind = isPaw ? 'paw' : Math.abs(seal.x) <= STEPS.good ? 'good' : 'crooked';
      const letter = post.send(seal.kind, { x: this.middle, y: 60 });
      if (!letter) { this.enter(); return; }
      seal.letter = letter;
      seal.pressedAt = seal.time;
      this.did('letter');
      if (seal.kind === 'good') this.did('perfect-seal');
      this.saveSoon();
      sound.play('stamp', { volume: isPaw ? 0.35 : 0.65, tone: isPaw ? 5 : seal.kind === 'good' ? 0 : -3, delay: STEPS.down });
      sound.play('bite', { volume: 0.18, tone: -7, delay: STEPS.down + 0.02 });
      if (seal.kind === 'good') sound.play('pair', { volume: 0.35, delay: STEPS.down + 0.22 });
      if (isPaw) sound.play('cat-happy', { volume: 0.4, delay: STEPS.down + 0.3 });
      this.sign.hidden = true;
      this.pressButton.hidden = true;
    }

    updateSeal(delta) {
      const { seal, middle } = this;
      const before = seal.time;
      seal.time += delta;
      if (seal.time < STEPS.wax && Math.floor(seal.time / 0.2) !== seal.drops) {
        seal.drops = Math.floor(seal.time / 0.2);
        playTone({ from: 240 + seal.drops * 30, to: 120, seconds: 0.09, volume: 0.05 });
      }
      if (seal.pressedAt === null) {
        if (before < STEPS.peek && seal.time >= STEPS.peek) sound.play('cat-ask', { volume: 0.25 });
        if (seal.time >= STEPS.paw) this.pressSeal(true);
        return;
      }
      const since = seal.time - seal.pressedAt;
      const isAt = (at) => since >= at && since - delta < at;
      if (isAt(STEPS.down)) {
        this.scatter(middle + (seal.kind === 'crooked' ? 6 : 0), 46, P.red, seal.kind === 'paw' ? 8 : 16, 1.1);
        this.jolt = 0.16;
      }
      if (isAt(STEPS.lift)) this.showGain(middle, 12, { good: 'Right in the middle!', crooked: 'A bit crooked', paw: 'The cat was faster!' }[seal.kind], seal.kind === 'good' ? 'is-seldom' : 'is-long');
      if (since < STEPS.end) return;
      this.phase = 'idle';
      this.runners.push({ ...seal.letter, time: 0, sounds: [...RACE_SOUNDS] });
      this.refresh();
      this.say(post.pick(SEALED[seal.kind]), 'happy');
      this.startsAt = this.time + 6;
      if (document.activeElement === document.body) this.table.querySelector('button')?.focus({ focusVisible: false });
    }

    // ---- taps and keys
    tap(x, y) {
      if (this.phase === 'seal') { this.pressSeal(); return; }
      if (this.runners.length > 0 && y > 56) { this.runners.forEach((runner) => { runner.hurry = 3; }); return; }
      if (x > 150 && y < 56) { this.wall.open(); return; }
      if (Math.abs(x - MABEL.x) < 16 && y > 26 && y < 76) this.say(post.pick(HELLO));
    }

    press() {
      if (this.phase === 'seal') this.pressSeal();
      else if (document.activeElement === document.body) this.table.querySelector('button')?.click();
    }

    escape() {
      kingdom.places.go('hall');
    }

    // The arrow keys walk over the desk.
    hold(key, isDown) {
      const way = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[key];
      if (!isDown || !way || this.phase !== 'idle') return;
      const buttons = [...this.table.querySelectorAll('button'), this.door];
      const now = buttons.indexOf(document.activeElement);
      buttons[now < 0 ? 0 : (now + way + buttons.length) % buttons.length].focus();
    }

    // ---- every frame
    update(delta) {
      super.update(delta);
      this.jolt = Math.max(0, (this.jolt ?? 0) - delta);
      if (this.time > this.greetAt) this.greet();
      if (this.wordsLeft > 0) {
        this.wordsLeft -= delta;
        if (this.wordsLeft <= 0) this.talk.classList.remove('is-open');
      }
      if (this.phase === 'seal') this.updateSeal(delta);
      this.runners.forEach((runner) => this.run(runner, delta * (runner.hurry ?? 1)));
      this.runners = this.runners.filter(({ isGone }) => !isGone);
    }

    run(runner, delta) {
      const calm = wantsLessMotion.matches;
      const before = runner.time;
      runner.time += delta;
      while (runner.sounds.length > 0 && runner.sounds[0].at <= runner.time + SOUND_AHEAD) {
        const next = runner.sounds.shift();
        if (!calm || next.at === RACE.go) next.play(Math.max(0, next.at - before));
      }
      if (before < RACE.go && runner.time >= RACE.go) {
        [0, 1, 2].forEach((i) => this.puff(TRACK.start + i * 3, TRACK.y - 2 - i * 3, P.dirt[4], 9, { spread: 34, rise: 16, size: 6, seconds: 1 }));
        this.puff(TRACK.start - 6, TRACK.y - 4, P.plaster[2], 8, { spread: 30, rise: 12, size: 5, seconds: 0.9 });
      }
      const isInside = this.placeOf(runner).x > TRACK.hole + 13;
      if (!isInside) return;
      runner.isGone = true;
      if (this.phase === 'idle' && runner.hurry === undefined && !document.querySelector('dialog[open]')) this.say(post.pick(STARTS));
      sound.play('housepop', { volume: 0.2, tone: 4 });
    }

    // He pulls himself together and makes himself long, again and again.
    placeOf({ time }) {
      const calm = wantsLessMotion.matches;
      const gone = Math.max(0, time - RACE.go);
      const strides = gone / RACE.stride;
      const share = strides % 1;
      const long = RACE.speed * RACE.stride;
      if (calm) return { x: TRACK.start + Math.floor(gone) * 14, stretch: 0 };
      const x = TRACK.start + (Math.floor(strides) + smooth(clamp(share * 1.8 - 0.8, 0, 1))) * long;
      return { x, stretch: Math.round(3 * arch(share)) };
    }

    // ---- drawing, from the back to the front
    draw() {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches;
      painter.stamp(this.scene, 0, -CEILING_HEIGHT);
      painter.stamp(this.board, BOARD.x, BOARD.y);
      painter.stamp(tail[calm ? 1 : [0, 1, 2, 1][Math.floor(time * (time % 7 < 2 ? 5 : 1.3)) % 4]], 140, 2);
      this.drawStalls();
      this.drawMabel();
      this.drawLamp();
      this.drawKing();
      painter.stamp(gateBack, TRACK.hole - 11, TRACK.y - 25);
      this.drawRace();
      painter.stamp(gateFront, TRACK.hole - 6, TRACK.y - 38);
      painter.stamp(this.desk, 0, DESK_TOP - 1);
      this.drawSparks();
      if (this.phase === 'seal') this.drawSeal();
    }

    drawStalls() {
      const { painter, time, waiting } = this;
      SNAILS.forEach((_, i) => {
        painter.rect(158 + i * 15, 60, 13, 14, P.brown[0]);
        painter.rect(158 + i * 15, 72, 13, 2, P.gold[2]);
        if (post.out.some(({ snail, backOn }) => snail === i && backOn > kingdom.day) || i === waiting) return;
        const layer = snails[i][!wantsLessMotion.matches && (time + i * 1.7) % 5 < 0.4 ? 1 : 0];
        painter.within(158 + i * 15, 46, 13, 28, () => painter.stamp(layer, 158 + i * 15 - 17, 74 - SNAIL.height)); // they look out
      });
    }

    // The one who runs next waits at the start.
    get waiting() {
      if (this.phase === 'seal' && this.seal.letter) return this.seal.letter.snail;
      if (this.runners.some(({ time }) => time < 3)) return -1;
      return post.freeSnail;
    }

    drawRace() {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches;
      for (let y = 0; y < 3; y += 1) painter.rect(TRACK.start + 26, TRACK.y - 4 + y * 2, 1, 1, '#ffffff');
      const { waiting } = this;
      if (waiting >= 0) this.drawRunner(waiting, TRACK.start, calm ? 0 : Math.floor(time * 0.9) % 3 === 0 ? 1 : 0, false);
      this.runners.forEach((runner) => {
        const { x, stretch } = this.placeOf(runner);
        const tremble = !calm && runner.time > 0.86 && runner.time < RACE.go ? Math.round(Math.sin(runner.time * 70)) * 0.5 : 0;
        painter.within(0, 0, TRACK.hole + 1, VIEW.height, () => {
          if (runner.time > RACE.go) for (let i = 0; i < 9; i += 1) painter.rect(Math.max(TRACK.start - 6, x - 14 - i * 5), TRACK.y, 3, 1, P.leaf[4]); // his way shines
          this.drawRunner(runner.snail, x + tremble, stretch, true);
        });
      });
    }

    drawRunner(snail, x, stretch, hasLetter) {
      const { painter } = this;
      const left = x - 12;
      drawShadow(painter, x + 2, TRACK.y, 14, 0.25);
      painter.stamp(snails[snail][stretch], left, TRACK.y + 1 - SNAIL.height);
      if (hasLetter) painter.stamp(smallEnvelope, left + SNAIL.back - 6, TRACK.y - SNAIL.height - 1);
    }

    drawMabel() {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches;
      const starter = this.runners.find((runner) => runner.time < 2.4);
      const isBlinking = time % 4.3 < BLINK_LENGTH;
      const mouthOpen = time < this.speaksUntil && Math.floor(time * 8) % 2 === 0;
      const isUp = starter && starter.time < RACE.go;
      const nods = !starter && !calm && time % 11 > 8.5; // she falls asleep a little
      const hands = starter ? [[14, 36], isUp ? [35, 17] : [37, 33]] : [[17, 37], [32, 36]];
      const sprite = actingPerson(mabel.look, { hands, eyesClosed: isBlinking || nods, mouthOpen: mouthOpen || Boolean(starter && !isUp), smiling: Boolean(starter) });
      stampLeaning(painter, sprite, MABEL.x, MABEL.y, { sink: calm ? 0 : 0.35 * (1 - Math.cos(time * 1.6)), headDrop: nods ? 1.5 * smooth(arch(((time % 11) - 8.5) / 2.5)) : 0 });
      if (starter) painter.stamp(flag[calm ? 0 : Math.floor(time * 8) % 2], MABEL.x - 25 + hands[1][0], MABEL.y - 50 + hands[1][1] - (isUp ? 17 : 6));
      painter.stamp(counter, COUNTER.x - 1, COUNTER.top - 1);
      painter.stamp(onCounter, COUNTER.x, COUNTER.top - 12);
    }

    // The lamp over the counter: three soft rings of light, and a flame that is never quite still.
    drawLamp() {
      const { painter, time } = this;
      const [x, y] = [93, 40];
      const flicker = wantsLessMotion.matches || Math.floor(time * 6) % 5 ? 0 : 1;
      painter.rect(x, 4, 1, y - 9, OUTLINE);
      [[13, 0.07], [9, 0.09], [6, 0.12]].forEach(([reach, strength]) => {
        const r = reach + flicker;
        painter.rect(x - r, y - r + 3, r * 2, r * 2 - 6, `rgba(255, 224, 130, ${strength})`);
        painter.rect(x - r + 3, y - r, r * 2 - 6, r * 2, `rgba(255, 224, 130, ${strength})`);
      });
      painter.rect(x - 4, y - 6, 9, 11, OUTLINE);
      painter.rect(x - 3, y - 5, 7, 2, P.gold[2]);
      painter.rect(x - 3, y - 3, 7, 6, P.gold[4]);
      painter.rect(x - 1, y - 2 - flicker, 3, 4, '#ffffff');
      painter.rect(x - 3, y + 3, 7, 1, P.gold[1]);
    }

    drawKing() {
      const { painter, time } = this;
      const calm = wantsLessMotion.matches;
      const starter = this.runners.find((runner) => runner.time > RACE.go && runner.time < 4);
      const hands = starter ? [[13, 18], [35, 18]] : [[15, 40], [33, 40]];
      const sprite = actingKing(this.game.levels.gold, { hands, eyesClosed: time % 5.1 < BLINK_LENGTH, mouthOpen: Boolean(starter) }, !starter);
      drawShadow(painter, KING.x, KING.y, 11, 0.25);
      stampLeaning(painter, sprite, KING.x, KING.y, { lift: starter && !calm ? 2.5 * Math.abs(Math.sin(time * 7)) : 0, sink: calm ? 0 : 0.3 * (1 - Math.cos(time * 2.2)) });
    }

    // The letter from near: wax drips on it, the seal swings over it, and somewhere a cat has seen that something swings.
    drawSeal() {
      const { painter, seal, middle } = this;
      const { time } = seal;
      const calm = wantsLessMotion.matches;
      const since = seal.pressedAt === null ? -1 : seal.time - seal.pressedAt;
      const opening = calm ? 1 : smooth(clamp(time / 0.3, 0, 1));
      const flying = since > STEPS.fly ? (calm ? 1 : smooth(shareOf(since, STEPS.fly, STEPS.end - STEPS.fly))) : 0;
      painter.rect(0, -CEILING_HEIGHT, VIEW.width, PLACE_HEIGHT, `rgba(29, 18, 48, ${0.62 * opening * (1 - flying)})`);
      if (flying > 0) {
        const scale = 1 - flying * 0.88;
        const x = middle + (TRACK.start - middle) * flying;
        const y = 41 + (TRACK.y - SNAIL.height + 4 - 41) * flying - 16 * arch(flying);
        const size = Math.max(1, Math.round(ROOM_SCALE * scale));
        painter.stamp(bigEnvelope, x - (BIG.width * size) / ROOM_SCALE / 2, y - (BIG.height * size) / ROOM_SCALE / 2, size);
        painter.stamp(waxOf(WAX.radius, seal.kind), x - (20 * size) / ROOM_SCALE, y + ((WAX.y - 20 - BIG.height / 2) * size) / ROOM_SCALE, size);
        return;
      }
      const drop = Math.round((1 - opening) * 70) + (this.jolt > 0 && !calm ? 1 : 0);
      const [left, top] = [middle - BIG.width / 2 - 1, 12 + drop];
      const waxY = top + WAX.y;
      painter.stamp(bigEnvelope, left, top);
      const isPrinted = since >= STEPS.down;
      const grown = clamp((time - 0.15) / (STEPS.wax - 0.15), 0, 1);
      const radius = isPrinted ? WAX.radius + (since < STEPS.lift ? 1 : 0) : Math.round(WAX.radius * Math.sqrt(grown));
      if (radius > 0) painter.stamp(waxOf(radius, isPrinted && since > STEPS.lift - 0.12 ? seal.kind : ''), middle - 20, waxY - 20);
      if (time < STEPS.wax + 0.25) { // the candle drips
        const away = Math.round(60 * smooth(shareOf(time, STEPS.wax, 0.25)));
        painter.stamp(candle, middle - 27 - away, waxY - 38);
        const fall = (time % 0.2) / 0.2;
        if (time < STEPS.wax - 0.05) painter.rect(middle - 1, waxY - 18 + fall * 17, 2, 3, P.red[3]);
      }
      this.drawPaw(since, waxY);
      if (time < STEPS.wax || seal.kind === 'paw') return;
      const enter = calm ? 1 : smooth(clamp((time - STEPS.wax) / 0.2, 0, 1));
      const hang = 13 + (1 - enter) * 50;
      const height = since < 0 ? hang : since < 0.09 ? 13 + 5 * smooth(since / 0.09) : since < STEPS.down ? 18 * (1 - ((since - 0.09) / (STEPS.down - 0.09)) ** 2) : since < STEPS.lift - 0.12 ? 0 : 90 * smooth(clamp((since - STEPS.lift + 0.12) / 0.4, 0, 1));
      const x = since < 0 ? this.swing : seal.x;
      if (since < STEPS.lift) painter.rect(middle + x - 9, waxY + 4, 18, 2, `rgba(29, 18, 48, ${height > 1 ? 0.22 : 0.4})`);
      painter.stamp(ringStamp, middle + x - 12, waxY - 30 - height);
    }

    drawPaw(since, waxY) {
      const { painter, seal, middle } = this;
      const { time, kind } = seal;
      if (kind !== 'paw' && (seal.pressedAt !== null || time < STEPS.peek)) return;
      const calm = wantsLessMotion.matches;
      let far;
      if (kind !== 'paw') far = 74 - 26 * smooth(shareOf(time, STEPS.peek, 0.5)) + (calm ? 0 : 3 * Math.sin(time * 7));
      else if (since < STEPS.down) far = 46 * (1 - smooth(since / STEPS.down));
      else if (since < STEPS.lift) far = 0;
      else far = 130 * smooth(shareOf(since, STEPS.lift, 0.6));
      const high = kind !== 'paw' ? 9 : since < STEPS.down ? 9 * (1 - (since / STEPS.down) ** 2) : 0;
      painter.stamp(catArm, middle - 13 + far, waxY - 12 - high);
    }
  }

  // An envelope as it lies on the desk: the stamp shows who has written.
  const envelopes = new Map();
  const envelopeOf = (id) => {
    if (!envelopes.has(id)) envelopes.set(id, outlinedThing(44, 27, (part) => {
      const paper = LETTERS[id].rare ? P.pink : P.plaster;
      part.rect(1, 1, 42, 25, paper[4]);
      part.rect(1, 25, 42, 1, paper[2]);
      [[5, 14, 15], [5, 17, 11], [5, 20, 13]].forEach(([x, y, wide]) => part.rect(x, y, wide, 1, P.wood[2]));
      for (let x = 1; x < 42; x += 6) { part.rect(x, 1, 3, 1, P.red[2]); part.rect(x + 3, 1, 3, 1, P.blue[2]); }
      part.rect(23, 4, 18, 20, '#ffffff');
      for (let i = 0; i < 9; i += 1) { part.rect(23 + i * 2, 4, 1, 1, P.white[1]); part.rect(23 + i * 2, 23, 1, 1, P.white[1]); if (i < 9) { part.rect(23, 5 + i * 2, 1, 1, P.white[1]); part.rect(40, 5 + i * 2, 1, 1, P.white[1]); } }
      const picture = cardOf(id);
      const look = lookOf(id);
      const high = look ? clamp(figureOf(look).height, 20, 26) : 20; // the face of whoever has written
      part.context.drawImage(picture.canvas, 23, CARD.floor - high, 16, 18, 24, 5, 16, 18);
      [[7, 5], [10, 7], [5, 8]].forEach(([x, y], i) => part.rect(x, y, 9 - i * 2, 1, P.purple[3])); // the postmark
    }));
    return envelopes.get(id);
  };

  // ---- 8. the strips: his letter is put together from three of them
  const PARTS = [['dear', 'To whom?'], ['order', 'What do you write?'], ['sign', 'Signed:']];
  class LetterWindow extends KingdomWindow {
    constructor(place) {
      super({ id: 'post-letter', title: '', className: 'post-window' });
      this.place = place;
      this.incoming = make('section', 'letter-in');
      this.sheet = make('section', 'letter-out');
      this.sheet.setAttribute('aria-live', 'polite');
      this.lines = PARTS.map(() => make('p', 'letter-line'));
      this.sheet.append(...this.lines);
      const left = make('div', 'letter-papers');
      left.append(this.incoming, this.sheet);
      this.strips = make('div', 'letter-strips');
      this.strips.addEventListener('keydown', (event) => this.walk(event));
      this.body.append(left, this.strips);
      this.send = bigButton('Seal it', () => this.seal());
      this.send.classList.add('letter-send');
      this.price = make('span', 'letter-price');
      this.foot.append(this.price, this.send);
      this.onOpen = () => this.fill();
      this.onClose = () => { place.refresh(); if (this.isSealing) place.startSeal(); };
    }

    fill() {
      this.isSealing = false;
      const { id } = post.draft;
      const letter = LETTERS[id];
      this.title.textContent = letter.rare ? 'A strange letter' : 'A letter for you';
      writeInto(this.incoming, imageOf(cardOf(id), 'letter-picture'));
      const text = make('div', '');
      text.append(make('p', 'letter-words', letter.words), make('b', 'letter-from', letter.from));
      this.incoming.append(text);
      this.buttons = PARTS.map(([key], part) => letter[key].map(([label, end], i) => {
        const button = make('button', 'letter-strip', key === 'dear' ? `Dear ${label},` : label);
        if (key === 'order' && `${id}:${end}` in post.cards) { // where this one leads hangs on the wall already
          button.classList.add('is-known');
          button.setAttribute('aria-label', `${label} You have the postcard for this one.`);
        }
        button.addEventListener('click', () => this.choose(part, i));
        return button;
      }));
      this.strips.replaceChildren(...PARTS.map(([, title], part) => {
        const group = make('div', 'strip-group');
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', title);
        group.append(make('b', 'strip-title', title), ...this.buttons[part]);
        return group;
      }));
      this.show();
    }

    show(changed = -1) {
      const { id, picks } = post.draft;
      const letter = LETTERS[id];
      const strips = PARTS.map(([key], part) => (picks[part] >= 0 ? letter[key][picks[part]][0] : ''));
      this.lines.forEach((line, part) => {
        line.textContent = strips[part] ? (part === 0 ? `Dear ${strips[0]},` : strips[part]) : part === 0 ? 'Dear' : '';
        line.classList.toggle('is-empty', !strips[part]);
        if (part === changed && !wantsLessMotion.matches) line.animate([{ transform: 'translateX(38%)', opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'ease-out' });
      });
      this.buttons.forEach((group, part) => group.forEach((button, i) => button.setAttribute('aria-pressed', String(picks[part] === i))));
      const isReady = picks.every((pick) => pick >= 0);
      this.send.disabled = !isReady;
      this.send.classList.toggle('is-ready', isReady);
      this.price.textContent = !isReady ? 'Choose one strip for every gap.' : post.price > 0 ? `A leaf of lettuce for the snail: ${post.price} gold` : 'The snail runs for honour today: no gold';
    }

    choose(part, i) {
      if (this.isSealing) return;
      post.draft.picks[part] = i;
      sound.play('quill', { volume: 0.4, tone: part * 2 });
      this.show(part);
      const next = post.draft.picks.findIndex((pick) => pick < 0);
      if (this.buttons[part][i].matches(':focus-visible')) (next >= 0 ? this.buttons[next][0] : this.send).focus({ focusVisible: true });
    }

    walk(event) {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      event.stopPropagation();
      const all = [...this.buttons.flat(), ...(this.send.disabled ? [] : [this.send])];
      all[clamp(all.indexOf(document.activeElement) + step, 0, all.length - 1)].focus({ focusVisible: true });
    }

    seal() {
      if (!post.draft.picks.every((pick) => pick >= 0)) return;
      this.isSealing = true;
      this.close();
    }
  }

  // ---- 9. the answer on its postcard, and the wall with all of them
  class CardWindow extends KingdomWindow {
    constructor(place) {
      super({ id: 'post-card', title: '', close: 'Pin it up', className: 'post-window post-card' });
      this.onClose = () => { sound.play('hammer', { volume: 0.3, tone: 4 }); place.refresh(); };
    }

    show(answer) {
      const { letter } = answer;
      const { id, picks } = letter;
      this.title.textContent = answer.title;
      const [dear, order, sign] = PARTS.map(([key], part) => LETTERS[id][key][picks[part]][0]);
      const picture = make('div', `card-front${answer.isNew ? '' : ' is-old'}`);
      writeInto(picture, imageOf(cardOf(id, answer.card.split(':')[1]), 'card-picture'));
      const text = make('div', 'card-back');
      text.append(make('p', 'card-mine', `You wrote: "Dear ${dear}! ${order} ${sign}${/[.!?]$/.test(sign) ? '' : '.'}"`), make('p', 'card-words', answer.words), make('p', 'card-words', answer.ps));
      if (answer.paw) text.append(make('p', 'card-words', answer.paw));
      text.append(make('b', 'letter-from', LETTERS[id].from));
      this.body.replaceChildren(picture, text);
      const gift = giftText(answer.change);
      this.foot.replaceChildren(make('b', 'card-gift', gift), make('span', 'letter-price', answer.isNew ? `Postcard ${Object.keys(post.cards).length} of ${CARDS.length}` : 'You have this postcard already. Try other strips next time.'));
      this.open();
      if (answer.isNew) sound.play('win', { volume: 0.35, delay: 0.25 });
    }
  }

  class CardWall extends KingdomWindow {
    constructor() {
      super({ id: 'post-wall', title: '', className: 'post-window post-wall' });
      this.grid = make('div', 'wall-cards');
      this.body.append(this.grid);
      this.foot.setAttribute('aria-live', 'polite');
      this.buttons = new Map(CARDS.map((card) => {
        const button = make('button', 'wall-card');
        button.addEventListener('click', () => { this.select(card); sound.play('button', { volume: 0.3 }); });
        this.grid.append(button);
        return [card, button];
      }));
      this.onOpen = () => this.fill();
    }

    open() { // at the newest card, also when it hangs far down
      super.open();
      const newest = this.grid.querySelector('[aria-pressed="true"]');
      const card = newest.getBoundingClientRect();
      for (const part of [this.grid, this.body]) {
        const { top, height } = part.getBoundingClientRect();
        part.scrollTop += card.top + card.height / 2 - top - height / 2;
      }
      newest.focus({ preventScroll: true });
    }

    fill() {
      this.title.textContent = `Postcards: ${Object.keys(post.cards).length} of ${CARDS.length}`;
      this.buttons.forEach((button, card) => {
        const [id, end] = card.split(':');
        const isHere = card in post.cards;
        const isKnown = post.replies[id] > 0;
        button.classList.toggle('is-here', isHere);
        writeInto(button, isHere ? imageOf(cardOf(id, end), 'card-picture') : '');
        if (!isHere) button.append(make('span', '', isKnown ? '?' : ''));
        button.setAttribute('aria-label', isHere ? LETTERS[id].ends[end][0] : isKnown ? `Missing. ${LETTERS[id].from} would have another answer` : 'Missing');
      });
      this.select(Object.keys(post.cards).at(-1) ?? CARDS[0]);
    }

    select(card) {
      const [id, end] = card.split(':');
      const mine = post.cards[card];
      this.buttons.forEach((button, other) => button.setAttribute('aria-pressed', String(other === card)));
      if (!mine) {
        this.foot.replaceChildren(make('b', 'book-name', post.replies[id] ? 'Another answer' : 'Not here yet'), make('p', 'book-words', post.replies[id] ? `${LETTERS[id].from} will write again. Then choose something else.` : 'Somebody will write to you. The snails are doing what they can.'));
        return;
      }
      const [title, words] = LETTERS[id].ends[end];
      this.foot.replaceChildren(make('b', 'book-name', `${title}. ${LETTERS[id].from}, day ${mine.day}`), make('p', 'book-words', words));
    }
  }

  Object.assign(ICONS, { letter: { size: [14, 10], draw: (layer) => layer.outlined((part) => { part.rect(1, 1, 12, 8, '#ffffff'); part.rect(1, 8, 12, 1, P.white[2]); [1, 2, 3, 4, 5].forEach((i) => { part.rect(i, i, 1, 1, P.white[1]); part.rect(13 - i, i, 1, 1, P.white[1]); }); part.rect(6, 5, 2, 2, P.red[2]); }) } });
  ROOMS.post = PostPlace;
  kingdom.add('post', post);
}
