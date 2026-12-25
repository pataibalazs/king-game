// Over the hills to Upper Nod, a village that does not know that it has a king.
JOURNEYS.hills = {
  title: 'Over the hills', goal: 'To Upper Nod! Nobody there has ever seen a king.', land: 'hills', scene: 'village',
  people: {
    perkin: { name: 'Perkin of Upper Nod', voice: 'child', tone: 1, look: { build: 'child', hair: 'orange', top: 'green', legs: 'brown', hat: 'villageFelt', item: 'courtApple' } },
    elmo: { name: 'Elmo Latch', voice: 'woody', tone: -1, mark: 'log1', look: { hair: 'brown', top: 'orange', legs: 'blue', beard: 'brown', item: 'journeyDoor' } },
    girls: { name: 'Mim and Lotte', voice: 'child', tone: 3, look: { members: [{ look: { build: 'child', hair: 'gold', top: 'red', skirt: true, hat: 'villagePigtails', item: 'journeyRope' }, x: -6, y: 0 }, { look: { build: 'child', hair: 'brown', top: 'blue', skirt: true, hat: 'villageBonnet' }, x: 9, y: -1 }] } },
    harl: { name: 'Harl the Shepherd', voice: 'bear', tone: -2, mark: 'sheep', look: { build: 'old', hair: 'white', beard: 'white', top: 'brown', legs: 'brown', hat: 'straw', item: 'journeyCrook' } },
    olga: { name: 'Olga Nettle', voice: 'henny', tone: -1, look: { build: 'old', hair: 'white', top: 'purple', skirt: true, hat: 'villageKerchief', item: 'villageCane' } },
    bolt: { name: 'Sergeant Bolt', voice: 'gus', tone: -2, mark: 'armour', look: { build: 'old', hair: 'grey', beard: 'grey', top: 'red', legs: 'white', hat: 'helmet', item: 'halberd' } },
    dot: { name: 'Granny Dot', voice: 'henny', tone: 1, look: { build: 'old', hair: 'white', top: 'green', skirt: true, apron: true, hat: 'bun', face: 'glasses' } },
  },
  texts: `
# hills-invite | both | m1 | m-1
@ invite | | perkin
< I come from Upper Nod, sire. That is behind the hills. | We have heard that there is a king. Nobody has ever seen one.
! Will you come to us tomorrow? Then my grandfather owes me an apple. | Tomorrow! I run home and tell them. I hope they believe me. | Then we choose a king of our own. We have a good scarecrow.
* I will come | Not now
> no 2 | p-1 m-2 | You did not go to Upper Nod. They have crowned a scarecrow. They say he listens well.
# hills-door | ask | m3 | m-3
@ 1 | | elmo
< I have carried this door for three days, sire. | My house is behind the hills. The doors are cheaper here.
! The door is heavy, and my back is old. May I put it on your carriage? | It is a good door, sire. Please do not knock on it. | Then I walk on. When I am tired, I lean on it. It is a door, after all.
* Put it on | Carry it on
+ yes | thing door
> no 2 | g-10 | You did not take the door of Elmo Latch. He sold it, and built a wall. Now he cannot go out.
# hills-shepherd | risk | m4 | m-3
@ 1,2 | | harl
< (shake) Wolf! | (hop) Wolf! Wolf!
! Hobbs: He knows only this one word, sire. Do we get out and look for the wolf? | (A small dog comes out of a bush.) Wolf! (He hugs him. The dog is called Wolf.) | Wolf... (He runs behind you for a while. He is crying.)
* Look for it | Drive away
> yes 4 | b5 | You found the dog of Harl the Shepherd. He knows a second word now. It is cheese. He sent some.
> no 2 | m-2 | You ran away when a shepherd cried wolf. Wolf is his dog. He still calls him every evening.
# hills-rope | ask | g-10 m3 | m-1
@ 2 | | girls
< Stop! This is our road. It has a rope now. | We tied it ourselves. The bad knot is from Lotte.
! Everybody pays a toll here, kings too. Do you pay us? | He pays! Let go of the rope, Lotte! No, the other end! | Then say please. (You say it.) Hm. All right.
* Pay the toll | No toll
> no 2 | g-20 | You paid no toll to two girls with a rope. So they stopped your tax cart, and it was not careful.
# hills-olga | ask | m3 | m-3
@ 3 | | olga
< I was born in Upper Nod. I left when I was a girl. | I would like to see my street again. My feet would not.
! There is a free seat in front of you, young man. May I ride with you? | Thank you. I sit here and look at you. Eat something, you are pale. | Go on, then. I know a short way. It only goes uphill.
* Get in | No seat
+ yes | guest olga
# hills-fork | both | m-1 | b-3 m1
@ 4 | no olga | coachman | fork
< The road splits here, sire. My map shows only one of them.
! The dark wood is short. The road by the river is long. Which way do we go? | Into the wood, then. I sing when I am afraid. I am sorry, sire. | Along the river. It is a nice road, if the bridge is still there.
* The dark wood | The river
+ yes | land wood
+ no | land river
# hills-forkolga | both | m-1 | b-3 m1
@ 4 | yes olga | olga | fork
< I know this sign. I was afraid of it when I was small. | In the wood there is a man who shouts. The river is only long.
! My mother always took the river. Which way do we go? | As you like. I close my eyes. (She snores before the first tree.) | Good boy. On the way I tell you about my teeth.
* The dark wood | The river
+ yes | land wood
+ no | land river
# hills-soldier | both | p1 m4 | m-2
@ 5 | land wood | bolt
< Halt! This is the border! Who goes there? | I came here in the war. I had a brown beard then.
! Nobody has told me how it ended. Is the war over, sir? May I go home? | Over? (He takes off his helmet.) Then I would like to sit down now. | Good. Then I stay. Somebody has to. You may pass, friend.
* Go home | Keep watch
> yes 4 | w6 | You sent Sergeant Bolt home. His house was gone, so he built a new one. One needs a password.
> no 3 | g40 | You let Sergeant Bolt guard his old border. He has caught two smugglers and one very angry duck.
# hills-bridge | both | b-4 | w-4 m2
@ 5 | land river, without door | coachman | bridge
< The bridge has a hole, sire. I can see a fish through it.
! The water is not deep, but it is wild. Do we drive through it? | Lift your feet, sire! Look, our bread can swim. | Then I mend it with the bench. We sit on the floor now, like in summer.
* Through the water | Mend the bridge
+ no | late
# hills-bridgedoor | both | m-1 | b-4 m1
@ 5 | land river, thing door | coachman | bridge
< The bridge has a hole, sire. I can see a fish through it.
! We have a door. It is not our door, sire. Do I put it over the hole? | It fits! It even has a handle. I have closed it behind us. | As you wish. Lift your feet, sire! Look, our bread can swim.
* Use the door | Through the water
+ yes | away door
> yes 3 | g40 m1 | You put the door of Elmo Latch on a bridge. He was angry. Then he sat down on it, and took a toll.
# hills-wheel | both | m-2 | w-3 m1
@ 6 | thing door | coachman | wheel
< (There is a loud crack.) That was a wheel, sire. | It is the door. It is oak. I said nothing, but I thought it.
! Without the door we are light again. Do we leave it here? | I leaned it on a tree, sire. It looks as if one could go in. | Then I mend the wheel with my belt. Please do not look at me.
* Leave the door | Keep the door
+ yes | away door
+ no | late
> yes 2 | m-3 | You left the door of Elmo Latch at a tree. He found it and went through it. He was still outside.
> no 3 | b6 m2 | You brought Elmo Latch his door. He opens and closes it all day. He bakes bread for you now.
# hills-postman | both | m3 | m-1
@ 6 | without door | dot
< There you are at last! You are late, young man. | They gave you a new hat. It is very yellow for the post.
! My son has not written since spring. Do you have a letter from him? | (You read from an empty page.) He misses my soup! I knew it. Read that again! | The king? So kings have time to drive around, and the post has not.
* Read her one | I am the king
> yes 4 | b6 | You read Granny Dot a letter that was not there. She sent her son a soup, and he came home.
> no 3 | m2 | You told Granny Dot who you are. She has written to the king about the post. It is a long letter.
# hills-crown | trap | m-1 | m1
@ 7 | | perkin
< I told everybody that the king comes! They laughed at me. | They say a king is as big as a barn. You are not, sire.
! Give me your crown, and I run ahead. Then they must believe me. May I? | It fits! It falls over my eyes, but it fits! | Then sit up straight, sire. Straighter. Think of a barn.
* Take it | It stays on
$ olga | yes olga | g60 b6 p2 m5 | Olga stands up and shouts: That is my king! The lanterns go on, one by one. | bright
$ boy | yes crown | b4 m-3 | They cheer for the boy with the crown. You may hold his apple. | bright
$ girls | yes rope | g40 b4 p1 m4 | The two girls were here first. He pays, they shout, and everybody comes out. | bright
$ dark | | g-20 m-4 | Nobody in Upper Nod waits for a king. They think you are the new scarecrow. | dark
# hills-olgaback | ask | b-8 p1 m5 | m-3
@ back | yes olga | olga
< It is me, Olga. You took me home in your carriage. | My street is still there. So is the boy who threw a snail at me.
! He is seventy now, and we marry on Sunday. Do you send us bread for the feast? | Then you sit beside me. But without the crown, or he gets jealous. | Then we eat soup. He has no teeth anyway.
# hills-crow | ask | g-20 | m-2
@ back | end dark | perkin
< It is me, Perkin from Upper Nod. We put you in the field that night. | We are sorry, sire. The crows say that you were very good.
! Our scarecrow is jealous now. Do you give him an old coat of yours? | A royal coat! The crows will take off their hats. | Then he stays in his shirt. He looks at the road all day.
> yes 3 | b9 m2 | You gave a coat to the scarecrow of Upper Nod. No crow dares to come. They shared the harvest with you.
`,
};
