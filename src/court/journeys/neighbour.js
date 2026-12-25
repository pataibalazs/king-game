// To the neighbour king, who has invited him and then hides.
JOURNEYS.neighbour = {
  title: 'Dinner next door', goal: 'To King Osric next door. He has everything, and it is bigger.', land: 'royal', scene: 'castle',
  people: {
    herald: { name: 'Herald Plume', voice: 'basil', tone: 2, rank: 'court', mark: 'fanfare', look: { hair: 'gold', top: 'green', legs: 'gold', hat: 'staffHeraldCap', item: 'courtTrumpet' } },
    gilda: { name: 'Gilda Brush', voice: 'lilac', tone: 1, look: { hair: 'red', top: 'white', legs: 'blue', hat: 'beret', item: 'journeyBrush' } },
    hip: { name: 'Jolly Hip', voice: 'marla', tone: 2, look: { build: 'round', hair: 'brown', top: 'gold', legs: 'green', hat: 'hardBellCap', item: 'hardFlowers' } },
    guard: { name: 'The Real Guard', voice: 'gus', tone: -1, mark: 'armour', look: { hair: 'brown', top: 'green', legs: 'black', hat: 'helmet', item: 'halberd' } },
    ottilie: { name: 'Cook Ottilie', voice: 'henny', tone: 0, look: { build: 'round', hair: 'orange', top: 'white', skirt: true, apron: true, hat: 'baker', item: 'journeyGoose' } },
    peg: { name: 'Peg Turnip', voice: 'hazel', tone: -2, look: { hair: 'brown', top: 'brown', skirt: true, hat: 'villageRagged', item: 'villageTurnip' } },
    ida: { name: 'Princess Ida', voice: 'child', tone: 2, rank: 'noble', look: { build: 'child', hair: 'black', top: 'pink', skirt: true, hat: 'villagePaperCrown', item: 'childBook' } },
    osric: { name: 'King Osric', voice: 'ambrose', tone: 1, rank: 'noble', look: { build: 'round', hair: 'grey', beard: 'grey', top: 'green', legs: 'gold', hat: 'journeyTravelHat', item: 'villageTurnip' } },
  },
  texts: `
# neighbour-invite | both | m1 | m-1
@ invite | | herald
< Hear, hear! King Osric invites the king next door to dinner! | He has a new castle, sire. It is higher than yours. I shall say no more.
! There will be a ham, and a fountain. Will you come tomorrow? | He will be so happy! He has practised how to stand. | He will be so sad! Or not. It is hard to see behind the curtain.
* I will come | Not now
> no 3 | g-20 m-1 | You did not go to King Osric. He has sent you a picture of the dinner, and a bill for the frame.
# neighbour-gilda | ask | g-20 m2 | m-2
@ 1 | | gilda | statue
< Do not touch him! The gold is still wet. | It is wood, sire. And the gold is mustard. I have said nothing.
! He has not paid me since spring. Do you pay me for the nose? | Then he gets a good one. I take yours, if you hold still. | Then he stays without a nose. So he cannot smell the mustard.
* Pay for the nose | No nose
> yes 3 | g40 | You paid for a nose of mustard. People stop at it and laugh, and some of them drive on to you.
# neighbour-guard | ask | m2 | m-3
@ 1,2 | | guard
< Halt! Do not mind the two behind me. They are painted. | I have to look like them. So I may not move.
! I have held my breath since noon. May I breathe now, sire? | Haaah! Oh no. Now I have blown Egbert over. | (He says nothing. He is as blue as his flag.)
* Breathe | Not yet
> no 1 | m-2 | You did not let the guard breathe. He fell over like a board. His painted friends still stand.
# neighbour-hip | ask | m3 | m-2
@ 2 | | hip
< Hurrah! Hurrah! Was that loud enough? | I am the people, sire. There was no money for more of them.
! I run ahead and cheer at every corner. My feet hurt. May I ride with you? | Hurrah! That one was for free. | Then I run. Look surprised when you see me again.
* Get in | Keep running
+ yes | guest hip
# neighbour-goose | ask | m3 | m-3
@ 3 | | ottilie
< I was the cook of King Osric. I have just run away. | This is Agatha. She is the last goose of the kingdom, and she is dinner.
! I cannot do it, sire. She knows my name. Do you hide her in your carriage? | She likes red cushions. Do not talk about pillows. | Then we run on, both of us. She is faster.
* Hide the goose | Drive on
+ yes | thing goose
> yes 4 | b6 m1 | You hid Agatha the goose. She lays an egg on your steps every morning now, and salutes the guard.
# neighbour-fork | both | m1 | m-1
@ 4 | | coachman | fork
< There is a new sign, sire. It says: Kings to the left! | Below it says: There is nothing on the right. Please do not look.
! To the left all is new and painted. Do we look at the right side? | The back road. I drive slowly, sire. Then we see more. | The royal road, then. Such green grass! It comes off on the wheels.
* The back road | The royal road
+ yes | land poor
+ no | land royal
# neighbour-peg | ask | b-6 m4 | m-4
@ 5 | land poor | peg
< You must not see us, sire. We are behind the picture. | It is a very nice picture of our harvest. The harvest was a turnip.
! He took all our bread for your dinner. Do you leave us some of yours? | Then we come tonight and bring the turnip. You have to try it. | Then we go back behind the picture. It is a bit windy there.
* Leave them bread | Drive on
# neighbour-bridge | trap | b-5 m-1 | m1
@ 5 | land royal | coachman | paper
< Look, sire! A bridge like a cake! It is new. | It smells of glue. I have knocked on it, and it said nothing.
! I think it is made of paper. Do we drive over it all the same? | You were right, sire. I mean, I was. Our bread is in the brook. | Through the brook, then. We wave at the bridge. It waves back.
* Over the bridge | Through the brook
# neighbour-ida | ask | g-10 m3 | m-2
@ 6 | | ida
< Are you the real one? I have a list of what you must not see. | The throne is from the inn. And he has sold his crown.
! Father hides when guests come, because his head is bare. Do you lend him a hat? | Your travelling hat! He will cry. He does it very quietly. | Then I look for a bucket. The last time it was a bucket.
* Lend him a hat | No hat
# neighbour-ham | both | b-1 m1 | m-1
@ 7 | | herald | curtain
< Welcome! The king is not here! He is on a hunt. A very big hunt! | (Two feet look out from under the curtain.)
! Dinner is served. It is a picture of a ham. Do you sit down and eat it? | He eats! He really eats! The king will be so... I mean, he is on a hunt. | Not the curtain, sire! Anything but the curtain!
* Eat the picture | Open the curtain
$ hat | yes ida | g70 b4 m5 | Osric comes out with your hat on. You eat a turnip together, and he laughs like a boy. | bright
$ bread | yes peg | g50 p1 m5 | The farmers come with your bread and their turnip. Osric comes out. He brings salt. | bright
$ cheer | yes hip, yes ham | g40 m3 | Jolly Hip cheers for the painted ham, and for the curtain. The curtain takes a bow. | bright
$ ham | yes ham | g20 m1 | You eat a painted ham with a fork. Behind the curtain somebody says: Thank you. | dark
$ curtain | | g-20 m-4 | You open the curtain. There he stands in his socks. I am the curtain, he says. | dark
# neighbour-osricback | both | g80 m-2 | m3
@ back | yes ida | osric
< It is me, Osric. I wear your hat. I even sleep in it. | I have sold the curtain. Now I have to look at people.
! I want to pay for your hat with my last gold. Do you take it? | Good. Now it is mine. I shall let it rain on it. | You give it to me? Nobody gives me things. They always send a bill.
* Take the gold | Keep it, Osric
> yes 3 | m-3 | You took the last gold of King Osric for an old hat. He has painted a ham again.
> no 3 | b8 p1 | You gave King Osric your hat. His people have dug a real field, and the first basket is for you.
# neighbour-idaback | ask | b-6 m3 | m-3
@ back | no ida | ida
< I am Ida, from the castle of paper. It rained on Tuesday. | Now it is flat. Father says that it was always meant to be flat.
! We live behind the picture now, with the farmers. Do you send us some bread? | Real bread! Father will want to paint it first. | I thought so. I have already put it on my list.
> yes 4 | g50 | You sent bread to Princess Ida. Her father has learned to dig, and he found his crown in the field.
`,
};
HATS.journeyTravelHat = (brush) => brushRows(brush, ['.......rr...', '..DdddDrR...', '..DdddddR...', '..gYggggD...', '.DdddddddDD.', 'DDDDDDDDDDDD'], HARD_INK, 0, -4);
