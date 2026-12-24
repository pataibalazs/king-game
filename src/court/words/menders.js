// What the people cost who come after a bad night, see court/menders.js. Whoever really helps has a "+" row in court/words/nights.js,
// and what comes of a yes is seen there, in the dark. The others have what comes of it here. How a row is written stands in
// court/weights.js.
COURT_TEXTS.push(`
# special:mender:thief-string | ask | g-40 m2 | m-1
> no 2 | g12 | Lotte Loop has knitted the thief a sack, with one loose stitch. Now your street is full of small change.
# special:mender:thief-expert | trap | g-50 | m2
? g-50 m4 | -
> yes 1 | g-40 m-2 | The thief expert had found the way to the chest again. This time he wore both socks.
> no 0 | g-8 | He goes out on tiptoe. Later they see that the door handle has gone with him.
# special:mender:fire-buckets | ask | w-6 m2 | m-2
> no 0 | b-4 | The buckets go down again. Somebody finds one with his foot, next to the pickles.
# special:mender:fire-powder | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-3 | The dry water works, if one pours real water on it. The real water works without it, too.
> no 0 | g-8 | At the door he sneezes into the bag. Nothing was on fire, but now nothing is clean.
# special:mender:rats-flute | ask | g-30 m2 | m-1
> no 1 | p-2 | Pippa Reed played one tune on the way home, only for herself. A few people danced after her, and still dance.
# special:mender:rats-doctor | trap | b-10 | m2
? b-10 m4 | -
> yes 1 | b-5 m-2 | Ten loaves lay under the floor, and forty guests sat around them. The doctor made a speech.
> no 0 | b4 | At the door some bread falls out of his hat, and a tail out of his coat.
# special:mender:bridge-knock | ask | w-10 m2 | m-1
> no 2 | b-5 | Egon Plumb stands at the bridge and sends every cabbage back. At the market there are only peas.
# special:mender:bridge-paint | trap | g-30 m1 | -
> yes 2 | g-20 m-3 | The bridge looks like new. Three people have walked through the painted part.
> no 2 | g18 | Leonie Varnish has painted a picture of your ugly bridge. Now strangers pay the toll, to see if it is true.
# special:mender:storm-stones | ask | g-30 m2 | m-1
> no 1 | w-5 | Thea Tiler had left one stone on your roof, to show you. It is in the bath now. It took the short way.
# special:mender:storm-letter | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-2 | The letter to the wind came back. It hangs in a tree, with a very heavy stamp on it.
> no 2 | g-12 | Professor Huffnagel wrote to the wind on the back of your receipts. The wind has them now, and we pay twice.
# special:mender:wolves-crumb | ask | b-5 m2 | m-2
> no 0 | b-4 | Crumb comes back alone, to talk to you about it. He gets as far as the sausages.
# special:mender:boars-mustard | ask | g-20 m2 | m-1
> no 0 | g12 | The inn takes the bucket. After one spoon the guests drink double, and pay double.
# special:mender:flood-sacks | ask | w-6 m2 | m-1
> no 1 | b-5 | The baker has put his bed on top of the oven, to be safe. He slept so well up there that he forgot the bread.
# special:mender:flood-cork | trap | g-40 | m1
? g-40 m4 | -
> yes 2 | m-2 | A cork swam past the mill today. It smelled of wine, and it was in no hurry.
> no 0 | g-10 | It was your barrel, as it turns out. The wine has not waited for the cork.
# special:mender:ship-bell | ask | g-30 m2 | m-1
> no 0 | g-14 | She rows out and talks to it herself. Somebody else must row the ferry, for money.
# special:mender:hole-hill | ask | g-30 m2 | m-1
> no 0 | g-14 | The mayor stands there with the lamp now. He wants extra pay, and a chair.
# special:mender:hole-sack | trap | g-40 | m1
? g-40 m4 | -
> yes 1 | g-20 m-2 | Somebody had put a cloth over the hole, so nobody saw it. The baker did not see it, either.
> no 0 | g16 | Her sack has a real hole in it. Your door handle falls out, and then a spoon.
# special:mender:pots-listener | ask | g-20 m2 | m-2
> no 3 | g-14 | Ida Harken has no paper, so she writes on your wall. It is all true, and the white paint is dear.
# special:mender:pots-trumpets | trap | g-40 m-2 | m2
> yes 1 | m-6 | Nine trumpets played at three in the morning. Now those are awake, too, who had liked you.
> no 1 | w5 | Major Blare practises in the forest now. With every note the trees drop their dead wood, and we pick it up.
# special:mender:tired-lullaby | ask | g-20 m2 | m-1
> no 0 | b-5 | She hums it on the way out. The baker hears it, and sleeps until noon.
# special:mender:tired-coffee | trap | g-30 m1 | m1
> yes 1 | b-4 m-4 | The whole town drank something hot and black. At four in the morning they began to paint their houses.
> no 1 | w6 | Timon Bean drank the whole barrel himself. He chopped wood until sunrise, and then he said sorry to the axe.
# special:mender:mill-ox | ask | w-8 m2 | m-1
> no 0 | b4 | The ox leaves in his own time, all day. The cabbages along his way thank him for it.
# special:mender:geese-fox | ask | g-20 m2 | m-1
> no 0 | w-4 | She paints it herself, on the pantry door. It looks so good that the mayor bites it.
# special:mender:geese-feeder | trap | b-6 m1 | -
> yes 1 | b-8 m-1 | Eleven geese live in front of your pantry now. They have told their mothers.
> no 1 | b-3 | One of Gerda's geese has remembered your window. The bread was cooling there. Now only the window is.
# special:mender:cold-stove | ask | w-8 m2 | m-1
> no 2 | w-5 | Every nose in town sits before its own stove. Hilda Ember counts the chimneys, and says nothing, loudly.
# special:mender:leaving-cake | ask | b-5 m2 | m-1
> no 0 | b3 | It is plum cake. You answer for an hour, and she forgets the rest of it here.
# special:mender:bell-knot | ask | g-30 m2 | m-1
> no 0 | w-5 | So everybody walks along the other wall. It was not built for so much company.
# special:mender:bell-workshop | trap | g-40 | m2
? g-40 m4 | -
> yes 2 | g-40 m-4 | The great bell was seen in another country, on another tower. They say that it sounds homesick.
> no 0 | g16 | He runs without his tools: a long rope and a very big sack. We sell them both.
`);

TALK_TEXTS.push(`
special:mender:thief-string > (nod) Somebody walked over my roof last night, dear. I sleep under it, so I should know.
special:mender:thief-string~no > You did not want my thread, dear. I have kept it. I keep everything.
special:mender:thief-expert > (shake) Excuse the sock. I have no other handkerchief. | I had two of them yesterday.
special:mender:fire-buckets > My beard is still wet, sire. We poured in the dark, and not everybody aimed well.
special:mender:fire-buckets~no > The buckets are in the cellar again, sire. I counted the steps. Thirty.
special:mender:fire-powder > (hop) Do not cough, please! It is so light, and I have only this one bag! | And eleven at home.
special:mender:rats-flute > One of your rats greeted me at the gate. She wore a cheese label as a hat.
special:mender:rats-flute~no > You still have rats, and I still have the flute. | I have not told them about you. Yet.
special:mender:rats-doctor > (nod) What a fine house! So many doors, and all of them end one finger above the floor!
special:mender:bridge-knock > (shake) That was no bridge, sire. That was an opinion.
special:mender:bridge-knock~no > It has knocked back in the meantime, sire. I did not like the sound.
special:mender:bridge-paint > (hop) I have already painted your gate! Do not touch it! | Did you touch it?
special:mender:storm-stones > My aunt's roof landed on my uncle's house, sire. They had not spoken for years. Now they must.
special:mender:storm-stones~no > The wind asked me about you, sire. I said that you were still thinking.
special:mender:storm-letter > (hop) Shut the window, please! No, open it! | It is listening!
special:mender:wolves-crumb > (nod) Not so loud, please. He is asleep, and then he is dangerous.
special:mender:wolves-crumb~no > You found him too small. Since then he stands up very straight.
special:mender:boars-mustard > I have been in your field this morning. One turnip is left, and it is hiding.
special:mender:boars-mustard~no > You wanted no mustard, my king. The boars have asked after you.
special:mender:flood-sacks > A trout looked in at my window last night, sire. We both did not know what to say.
special:mender:flood-sacks~no > The trout was back, sire. She has brought somebody along.
special:mender:flood-cork > (hop) I have followed the river, Majesty! It goes uphill all the way! It is quite tired up there!
special:mender:ship-bell > I rowed out and had a look at it, sire. It sat there with a barrel on its head, and was ashamed.
special:mender:ship-bell~no > I have been to see it again, sire. It has collected two anchors.
special:mender:hole-hill > (nod) A good hole, sire. Round, deep, clean. But not in a street.
special:mender:hole-hill~no > The hole says hello, sire. It says it a little later each time.
special:mender:hole-sack > (hop) Do you see how black it is? That is no paint! | It is dry paint.
special:mender:pots-listener > I was down there, too, sire. With a small pan. I did not want to be rude.
special:mender:pots-listener~no > I wrote it down without paper, sire. My arm is full, and now I need the other one.
special:mender:pots-trumpets > (glare) YOU LOOK TIRED, SIRE!
special:mender:tired-lullaby > (shake) Look at those eyes! And that crown! When did you last wash behind it?
special:mender:tired-lullaby~no > You are still awake. I am not cross, my dear. I am only disappointed.
special:mender:tired-coffee > (hop) Good morning! Good evening! Which is it? | It does not matter!
special:mender:mill-ox > (nod) We left on Monday, sire. I live next door.
special:mender:mill-ox~no > He is still thinking about your no, sire. He has got as far as the N.
special:mender:geese-fox > One of them looked at my easel and bit off the sky.
special:mender:geese-fox~no > I have painted him anyway, sire. He sits at home, and I do not dare to go into the kitchen.
special:mender:geese-feeder > (glare) Do not look at her like that. She is a lady, and she has seen your pantry.
special:mender:cold-stove > The milk was so cold this morning that the cat only knocked on it.
special:mender:cold-stove~no > I have brought my own chair, sire. I sit on it, and I wait until you are cold.
special:mender:leaving-cake > I waved to them last night. They waved back, and then the clock struck. We all jumped.
special:mender:leaving-cake~no > I have baked it all the same, sire. Nobody can be cross with a cake in the room.
special:mender:bell-knot > (shake) Who tied that up there, sire? It smelled of candy.
special:mender:bell-knot~no > They have tied it with a bow again, sire. A bigger one.
special:mender:bell-workshop > (nod) What a voice she has! One could sell... | One could cell... One could tell!
`);
