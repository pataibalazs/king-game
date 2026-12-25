// Up into the snow, where somebody sets the table for the king every winter.
JOURNEYS.snow = {
  title: 'The light in the window', goal: 'Up into the snow. Somebody waits there with soup.', land: 'snow', scene: 'house',
  people: {
    nils: { name: 'Nils the Postman', voice: 'marla', tone: 0, look: { hair: 'orange', top: 'blue', legs: 'black', hat: 'seasonFurCap', item: 'journeyLetterBag' } },
    tobin: { name: 'Tobin Bow', voice: 'quill', tone: 1, mark: 'lute', look: { hair: 'black', top: 'green', legs: 'brown', hat: 'seasonBeanie', item: 'hardFiddle' } },
    una: { name: 'Hedda Log', voice: 'hazel', tone: -1, mark: 'log1', look: { build: 'round', hair: 'gold', top: 'red', skirt: true, hat: 'hardFlapCap', item: 'hardFirewood' } },
    bear: { name: 'The Bear', voice: 'bear', tone: -4, look: { build: 'round', hair: 'brown', top: 'brown', legs: 'brown', hat: 'journeyBear', face: 'glasses' } },
    olaf: { name: 'Olaf Hole', voice: 'gus', tone: -2, look: { build: 'round', hair: 'grey', beard: 'white', top: 'green', legs: 'black', hat: 'hardSnowCap', item: 'journeyRod' } },
    runa: { name: 'Little Runa', voice: 'child', tone: 2, look: { build: 'child', hair: 'gold', top: 'red', skirt: true, hat: 'seasonBeanie', item: 'childBag' } },
    grit: { name: 'Farmer Grit', voice: 'woody', tone: 0, look: { hair: 'brown', top: 'orange', legs: 'brown', beard: 'brown', hat: 'hardFlapCap', item: 'hardHalter' } },
    ansgar: { name: 'Ansgar', voice: 'ambrose', tone: -2, look: { build: 'old', hair: 'white', beard: 'white', top: 'purple', legs: 'black', hat: 'hardSnowCap', item: 'courtLantern' } },
    marit: { name: 'Marit', voice: 'henny', tone: -2, look: { build: 'old', hair: 'white', top: 'blue', skirt: true, hat: 'hardScarfUp', scarf: 'red', item: 'courtSoup' } },
  },
  texts: `
# snow-invite | both | m1 | m-2
@ invite | | nils
< A letter from the mountain, sire. It froze on the way. | It says: The soup is ready. I wait for you, as every winter.
! Nobody knows who lives up there. Will you go and see tomorrow? | Take a blanket, sire. And take a second one for the blanket. | Then I put the letter back. There are eleven others in the box.
* I will go | Not now
> no 3 | m-3 | You did not go up into the snow. The light in the window burned all night. It did so every year.
# snow-fiddler | ask | m3 | m-2
@ 1 | | tobin
< I play at weddings, sire. This one was in the wrong valley. | My fingers are too cold to play. So I only look sad now.
! I need a stove, and you look like somebody who will find one. May I get in? | I play for you with my elbows. It is modern. | Then I walk and hum. The wind knows the tune already.
* Get in | No seat
+ yes | guest tobin
# snow-wood | ask | g-20 m1 | m-2
@ 2 | | una
< You want to go up there? There are no trees at the top. | The old house has a stove, and nothing to put into it.
! I sell dry wood, sire. Do you take a sack for the house? | Good wood. It was a chapel once. Then a goat shed. | Then burn your crown up there. No, it is not even made of wood.
* Take the wood | No wood
+ yes | thing logs
# snow-man | both | m-3 | m2
@ 2 | | coachman | snowman
< There is a snowman on the road, sire. He has a sign. | The sign says: I was here first.
! Around him the snow is deep, and that takes long. Do I push him over? | There he goes. Oh. He had buttons, sire. Somebody loved him. | Good evening, sir! He nodded, sire. I am almost sure.
* Push him | Go around
+ no | late
> yes 1 | m-2 | You pushed over a snowman. Now there are eleven of them, and all of them look at your window.
# snow-bear | risk | b-5 m1 | m-1
@ 3 | | bear
< Grr. I am a bear. | (The bear wears glasses, and he has a book under his arm.)
! I am a very hungry bear, sire. Do you give me your bread? | Thank you very much. That is kind. I mean: grr! | Grr? No? Well. Then I wish you a pleasant evening.
* Give him bread | Drive on
> yes 3 | w8 m2 | You gave bread to a bear with glasses. He teaches in the valley, and his school sent you wood.
> no 2 | b-3 | You gave no bread to the bear with glasses. He gave you a bad mark, and he took your lunch box.
# snow-fork | both | m1 | b-2 m1
@ 4 | | coachman | fork
< Two ways, sire. One goes over the frozen lake, one through the firs.
! The lake is short, but the ice sings. The firs are slow. Which way do we go? | Over the lake. Breathe in, sire. Then we are lighter. | Through the firs. I count them. It helps against wolves.
* The lake | The firs
+ yes | land lake
+ no | land firs, late
# snow-fisher | both | b5 m1 | w-4 m-1
@ 5 | land lake | olaf
< Psst! Stop! Not one step more! I have a bite! | I have had it since Tuesday. It is a patient fish.
! Your wheels shake the ice. Do you wait until I have my fish? | There! It is a boot! It is the left one. I already have the right one. | Then drive softly! That was your lamp, I think. It is in my hole now.
* We wait | Drive on
+ yes | late
# snow-lost | ask | m4 | m-4
@ 5 | land firs | runa
< I am not lost, mister. My house is lost. | This morning it was here. Now there is only snow.
! It is brown, and it smells of soup. Do you help me look for it? | There is the chimney! You stand on our roof, mister. | Then I sit down here. The house knows my name. It can call me.
* Look for it | Drive on
+ yes | late
> yes 3 | b6 | You looked for a house with little Runa, and you stood on it. Her mother has sent you the soup.
> no 1 | m-3 | You did not help little Runa. The whole valley looked for her at night. She was asleep on the roof.
# snow-horse | ask | m5 | m-4
@ 6 | | grit
< Sire! My wife is having a baby, and the doctor lives in the valley. | My own horse is old. He only goes downhill, and only on Sundays.
! You have two good horses. Will you lend me one of them? | If it is a girl, she gets your name! What is your name? | Then I run. I have good legs. I have never tried them.
* Take one | I need both
+ yes | horse away, late
> yes 3 | p2 b3 | You lent Farmer Grit a horse. It is a girl. She is called Sire, because nobody knew more.
> no 2 | m-2 | You lent Farmer Grit no horse. The baby did not wait for the doctor. It is well, and it is angry.
# snow-son | both | m2 | m1
@ 7 | | ansgar
< You have come. She sets the table every winter, and nobody ever comes. | The letters are not for a king. They are for her son. He was a soldier.
! She does not see well any more. Will you tell her that you are her son? | Then take off the crown. He never had a hat that sat straight. | Good. She has heard many stories. Go in. She is not afraid of kings.
* I am her son | I am the king
$ out | late 4 | m-4 | You are too late. When you reach the door, the light in the window goes out. | dark
$ son | yes son | b5 m5 | She puts her hand on your face. You have become fat, she says. She laughs and cries. | light
$ table | guest | g60 b5 p1 m6 | A king and a fiddler! She has set twelve plates for years. Tonight somebody uses them. | full
$ wood | thing logs | g40 b5 m4 | Your wood burns, and she tells you about her son. In the end you know him quite well. | light
$ king | | b5 m2 | A king? Then sit down, king, she says. The other chair is for my son. | light
# snow-maritback | ask | g-20 m4 | m-4
@ back | yes son, before 4 | marit
< I am Marit from the mountain. You ate my soup, and you were my son. | I knew it at once, dear. He never liked my soup.
! But it was a good evening. May I say that I have two sons now? | Then you need a scarf. I have started it already. It has two ends. | I understand. A king belongs to everybody. That is very little for each.
* Yes, two | Only one
# snow-maritking | ask | b-6 m4 | m-3
@ back | no son, before 4 | marit
< I am Marit from the mountain. You came in from the snow with your crown on. | Since then I leave the door open. Three hikers came, and a goat.
! I need more bread for all these guests. Do you send me some? | The goat says thank you. She has eaten the letter in which I ask you. | Then we cut it thin. One can see the mountain through it.
`,
};
HATS.journeyBear = (brush) => {
  brushRows(brush, ['.DD....DD.', 'DdD....DdD', 'DddddddddD', 'dDddDddDdd', 'dddDddDddd'], HARD_INK, 1, -4);
  brush(1, 1, 1, 7, HARD_INK.D);
  brush(10, 1, 1, 7, HARD_INK.D);
};
