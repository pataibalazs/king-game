// To the sea with a barrel of oil: in the evening the boats come home, and the lighthouse is dark.
JOURNEYS.sea = {
  title: 'To the sea', goal: 'To the sea, with oil for the lighthouse. Tonight the boats come home.', land: 'heath', scene: 'sea', cargo: 'barrel',
  people: {
    wilma: { name: 'Wilma Kelp', voice: 'child', tone: 1, mark: 'gull', look: { build: 'child', hair: 'gold', top: 'blue', skirt: true, hat: 'oilskin', item: 'childFish' } },
    berta: { name: 'Berta Pan', voice: 'henny', tone: 0, look: { build: 'round', hair: 'brown', top: 'red', skirt: true, apron: true, hat: 'scarf', scarf: 'white', item: 'journeyPan' } },
    wick: { name: 'Old Wick', voice: 'ambrose', tone: -1, look: { build: 'old', hair: 'white', beard: 'white', top: 'black', legs: 'brown', hat: 'pointed', item: 'journeyLampPole' } },
    ludo: { name: 'Ludo Cork', voice: 'basil', tone: 2, look: { hair: 'black', top: 'purple', legs: 'gold', hat: 'captain', face: 'moustache', item: 'journeyBottle' } },
    silas: { name: 'Silas Hook', voice: 'stranger', tone: -3, look: { hair: 'black', top: 'black', legs: 'black', hat: 'crookLowBrim', face: 'patch', item: 'sagaTinyLantern' } },
    abel: { name: 'Abel Stone', voice: 'woody', tone: -2, look: { build: 'old', hair: 'grey', top: 'brown', legs: 'black', hat: 'townBowler' } },
    merrow: { name: 'Keeper Merrow', voice: 'bear', tone: -2, look: { build: 'old', hair: 'white', beard: 'white', top: 'blue', legs: 'blue', hat: 'menderSailor', item: 'courtLantern' } },
  },
  texts: `
# sea-invite | ask | g-20 m1 | m-2
@ invite | | wilma
< I come from the sea, sire. It is bigger than your hall. | Our lighthouse has no oil left. My father is out there in his boat.
! Tomorrow the boats come home in the dark. Will you bring us oil? | Thank you! Please do not spill it. The road likes to shake. | Then we stand on the beach and shout. Father says that I am loud.
* I will come | Not now
> no 2 | p-2 m-3 | You brought no oil to the sea. Wilma shouted all night. Not everybody heard her.
# sea-cook | ask | b7 m2 | m-1
@ 1 | | berta
< Do I smell oil? You come at the right time, dear! | I have so many fish, and nothing to fry them in.
! The whole road is hungry. Can I have some oil from your barrel? | Only one pan! Well, two. It is a big pan. Here, take a fish. | Then they eat them raw. I tell them that it is the fashion.
* Give her oil | Keep the oil
+ yes | less
# sea-goose | risk | b-2 m2 | m-1
@ 1,2 | | coachman | goose
< A goose stands on the road, sire. She looks at me like my mother.
! She does not go away. I think she wants to ride with us. Do we take her? | She has my seat now, sire. She says that it is hers. | I drive around her. She runs behind us and tells everybody.
* Take her along | Drive around
+ yes | thing goose
> no 3 | b-3 m1 | You did not take the goose to the sea. She has found your castle. She sleeps on the throne at night.
# sea-wick | ask | m3 | m-2
@ 2 | | wick
< I light the lamps in the village back there. There are two. | Last night one went out. Now we have only half an evening.
! One lamp is a sad thing. Do you give me some oil for the other one? | Now we can see each other again. I must comb my hair. | Then we all sit under one lamp. It is a bit like church.
* Give him oil | Keep the oil
+ yes | less
> yes 3 | g30 | You gave Old Wick oil for his lamp. They play cards in its light now, and the king always gets a part.
# sea-bottle | trap | g-30 | m1
@ 3 | | ludo
< You can turn around, Majesty! I have the sea right here! | The whole sea in one bottle! Do not shake it. There are ships in it.
! Buy it, and you save half of the way. Do you want the sea? | A wise man! Keep it cool, and never open it near a carpet. | Then go and look at the big one. Nobody has ever put a cork in it.
* Buy the sea | Drive on
> yes 1 | m-3 | You bought the sea from Ludo Cork. It is salt water with a fly. The cook has made soup of it.
# sea-fork | both | m1 | b-3 m1
@ 4 | | coachman | fork
< I can smell the sea, sire. Or it is the left horse.
! Over the dunes it is short, but sand is bad for wheels. Which way do we go? | Over the dunes! Hold your crown, sire. It is windy. | The long road, then. Under the pines there is shade, and gossip.
* The dunes | The long road
+ yes | land dunes
+ no | land pines
# sea-stuck | both | m-1 | b-3 m2
@ 5 | land dunes | coachman
< We are stuck, sire. The sand has eaten the back wheels. | The barrel is the heaviest thing here. After you, I mean.
! Do I pour out some of the oil, so that we are lighter? | It runs into the sand, sire. One crab is very shiny now. | Then we both push. You push very well, sire. Mostly with your voice.
* Pour it out | We push
+ yes | less
# sea-hook | tempt | g120 | m1
@ 5 | land pines | silas
< Good evening. That is a fine barrel. Is it for the old lighthouse? | The light hurts my eyes at night. I collect wood on the beach.
! Sell the barrel to me. I pay much more than it is worth. Do you sell it? | A good night to you. It will be a very dark one. | A pity. In the dark, people lose such useful things.
* Sell the barrel | Never
+ yes | away barrel
> yes 2 | p-2 m-6 | You sold the oil to Silas Hook. Two boats broke on the rocks that night. He has collected the wood.
# sea-abel | ask | m4 | m-4
@ 6 | | abel
< I live behind this hill. I have never seen the sea. | I can hear it. I always thought it was my wife, asleep beside me.
! She is gone now, and I still hear it. May I come with you and see it? | I put on my good shoes every morning. Today they were right. | No, no. It is late for big things. I can hear it from here.
* Come with us | Stay here
+ yes | guest abel
# sea-stairs | ask | m3 | m-3
@ 7 | thing barrel | merrow
< You are the oil? You look like a king. Well, the light will not mind. | The lamp is at the top. My knees are at the bottom.
! It is a long way up, and the sun goes down. Do you carry the barrel up? | Count the steps, sire. I always stop at ninety. Then I get sad. | Then I go slowly. The boats will have to go slowly too.
* Carry it up | Let him do it
# sea-empty | both | w-5 m3 | m-3
@ 7 | without barrel | merrow
< Where is the oil? They said that the king brings the oil. | Well. Then it will be a night without a light.
! Your carriage has nice benches. Do we burn them on the beach? | Good wood! It burns red. The boats will think we have a party. | As you wish. I sit down and listen. It is all that I can do.
* Burn them | Keep them
$ abel | yes stairs, yes abel | g70 b6 m6 | The light goes on. Abel looks at the sea for a long time. She was louder, he says. | light
$ light | yes stairs | g70 b6 m5 | The light goes on. Far out, one small lamp answers. Then another one. | light
$ fire | yes empty | b5 m3 | You burn the benches on the beach. The boats follow the fire, and you ride home standing. | fire
$ goose | thing goose | b3 m3 | It is dark. But the goose shouts louder than any lamp, and the boats come home. | dark
$ late | no stairs | g20 m-2 | The light goes on very late. The last boat has lost its nets, and found a rock. | light
$ dark | | p-1 m-6 | No light goes on. You sit on the beach and count the boats. One is missing. | dark
# sea-wilmaback | ask | w-8 | m-3
@ back | yes stairs | wilma
< It is me, Wilma from the sea. My father came home that night! | He says he saw a light, and a small king beside it.
! He wants to build a bigger boat now. Do you give us wood for it? | We call it King Two. King One was our cat. | Then he fishes from the bathtub. He gets quite far.
> yes 4 | b11 m3 | You gave Wilma wood for a boat. It is called King Two, and it is full of fish.
# sea-abelback | ask | g-20 m4 | m-3
@ back | yes abel | abel
< I am Abel. You showed me the sea. | I go there every evening now. I tell it what we had for dinner.
! There is no bench, and I am old. Do you pay for a bench by the sea? | It has room for two. One never knows. | Then I stand. The sea stands too, if you look closely.
* A bench for Abel | No bench
`,
};
