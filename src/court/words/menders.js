// What the people cost who come after a bad night, see court/menders.js. Whoever really helps has a "+" row in court/words/nights.js,
// and what comes of a yes is seen there, in the dark. The others have what comes of it here. How a row is written stands in
// court/weights.js.
COURT_TEXTS.push(`
# special:mender:thief-string | ask | g-40 m2 | m-1
! I tie wool to every chimney, and to my big toe. If he steps on it, I wake up. Will you pay for the wool? | Now I must only find my toe. It is far away these days. | As you like, dear. Then I knit him a sack. He seems to need one.
> no 2 | g12 | You did not pay for Lotte's wool. She knitted the thief a sack with a hole. He lost coins in our street.
# special:mender:thief-expert | trap | g-50 | m2
! I know last night's thief very well. I was with him all night! Will you pay me to tell him to stop? | He says thank you. He WILL say thank you. | A pity. He has such cold feet. One of them.
? g-50 m4 | -
> yes 1 | g-40 m-2 | You paid Konrad to stop the thief. But Konrad was the thief! He came back and took more gold.
> no 0 | g-8 | He goes out very quietly. Later we see that the door handle is gone, too.
# special:mender:fire-buckets | ask | w-6 m2 | m-2
! All our buckets were in the cellars! I want a full one at every door. Will you give wood for the hooks? | Do not wash your socks in them. Everybody asks me that. | Then we run down to the cellar again. It is good for the legs.
> no 0 | b-4 | The buckets go down to the cellars again. Somebody falls over one and drops the food.
# special:mender:fire-powder | trap | g-40 | m1
! My powder puts out every fire! You only add a bucket of real water. Will you buy it? | Keep it dry! Then it stays wet! | Then I sell it to the next town. They have a river, too.
? g-40 m4 | -
> yes 2 | m-3 | You bought dry water against fires. It only works with real water. Real water works alone, too.
> no 0 | g-8 | He sneezes into his bag at the door. We must pay to clean the whole hall.
# special:mender:rats-flute | ask | g-30 m2 | m-1
! Rats follow my flute out of the town. Once a king did not pay my grandfather. Will you pay me first? | Thank you. You have no idea what this saves you. | They always say that. I will not tell you how it ended.
> no 1 | p-2 | You did not pay Pippa Reed. She played on her way home, and some of your people danced after her.
# special:mender:rats-doctor | trap | b-10 | m2
! The rats want your bread, so give it to me! I hide it under the floor, behind the hole. Will you do it? | A wise man! We shall... I shall guard it with my teeth. | Squeak. That was my shoe.
? b-10 m4 | -
> yes 1 | b-5 m-2 | You gave Doctor Ratliff your bread to hide. He is a rat! He ate it with forty friends under the floor.
> no 0 | b4 | At the door some bread falls out of his hat. A tail hangs out of his coat.
# special:mender:bridge-knock | ask | w-10 m2 | m-1
! I knock on every board before I use it. Then nothing breaks. Will you give me wood for a strong bridge? | Good wood. It says yes when I knock. | Then cross it one at a time. And no cabbages.
> no 2 | b-5 | You gave Egon no wood for the bridge. It is so weak that no cabbage may cross it. We have less food.
# special:mender:bridge-paint | trap | g-30 m1 | -
! Your bridge has a hole. I paint over it, and nobody will see it! Will you pay me for that? | White, with little flowers! They will look only at the flowers. | Then it stays honest and ugly.
> yes 2 | g-20 m-3 | You paid Leonie to paint over the hole in the bridge. Nobody saw it, and three people fell in.
> no 2 | g18 | You did not let Leonie paint the bridge. She painted a picture of it. Now strangers pay to see it.
# special:mender:storm-stones | ask | g-30 m2 | m-1
! In the mountains every roof has heavy stones on it. No wind can lift them! Will you pay for some? | Then I go and choose. Flat ones, with patience. | Then the roofs go for a walk again. I wave to them.
> no 1 | w-5 | You did not pay for Thea's stones. She left one on your roof. It fell through into your bath!
# special:mender:storm-letter | trap | g-40 | m1
! I ask the wind to be nice. It has answered, but the letters blew away. Will you pay for a heavy stamp? | I throw it out of the window at once! That is where the wind lives! | Then I must write smaller. It has very good eyes.
? g-40 m4 | -
> yes 2 | m-2 | You paid for the Professor's letter to the wind. The wind did not read it. The letter hangs in a tree.
> no 2 | g-12 | You paid for no stamp. The Professor wrote to the wind on your bills. They blew away, and we pay twice.
# special:mender:wolves-crumb | ask | b-5 m2 | m-2
! Wolves came last night. Crumb is not afraid of them! Will you give him bread to guard your fence? | Did you hear, Crumb? He is already growling at the fence. | Come, Crumb. Do not look at him like that. He is only a king.
> no 0 | b-4 | Crumb comes back alone to talk to you. But he finds your sausages first.
# special:mender:boars-mustard | ask | g-20 m2 | m-1
! Boars hate mustard! I want to paint the whole fence with it. Will you pay for a lot of hot mustard? | My husband leaned on such a fence once. He is still in the pond. | Then they eat the turnips without it. That is their taste.
> no 0 | g12 | The inn buys the mustard. It is so hot that the guests drink and pay double.
# special:mender:flood-sacks | ask | w-6 m2 | m-1
! I put sacks of sand in front of every door. Then the water stays out. Will you give wood for shovels? | I put them there myself. The big one is called Martha. | Then lift the beds a little. And the baker.
> no 1 | b-5 | You gave Silas no wood for shovels. The baker slept on his oven, away from the water. He forgot the bread.
# special:mender:flood-cork | trap | g-40 | m1
! Every river comes out of a hole, and I have the cork! It smells a little of wine. Will you buy it? | I put it in tonight! Far up the river! Do not wait for me! | Then I put it back into the barrel. The barrel has missed it.
? g-40 m4 | -
> yes 2 | m-2 | You bought a cork to stop the river. Today it swam past the mill. The river did not stop.
> no 0 | g-10 | It was the cork from your own barrel! All your wine has run out.
# special:mender:ship-bell | ask | g-30 m2 | m-1
! The rock is not bad. It only cannot call out! Will you pay for a bell on it to warn the ships? | The rock will be so happy. Now it can say hello. | Then it goes on saying nothing. Poor rock.
> no 0 | g-14 | Betsy rows out to warn the ships herself. You must pay another man for her ferry.
# special:mender:hole-hill | ask | g-30 m2 | m-1
! There is nothing in the hole. That is the trouble! I have a small hill at home. Will you pay me to fill it? | It is only a small hill. It has always wanted to live in town. | Then put a rope around it. And a lamp. And the mayor.
> no 0 | g-14 | The mayor stands at the hole with a lamp now. He wants gold for it, and a chair.
# special:mender:hole-sack | trap | g-40 | m1
! You have a big hole in your street. I can put it into my sack! Will you pay me to take it away? | You will not see it any more! You must only not look there! | Then keep it. It will be bigger tomorrow. They always are.
? g-40 m4 | -
> yes 1 | g-20 m-2 | You paid Zita to take the hole away. She only put a cloth over it. The baker fell in.
> no 0 | g16 | Her sack has a real hole in it. Your door handle and your spoons fall out.
# special:mender:pots-listener | ask | g-20 m2 | m-2
! I sit at the well and write down what they say. Then you can read it. Will you pay for paper? | It will be a thick book. You are in it quite often. | That is the first thing I write down.
> no 3 | g-14 | You bought Ida no paper. So she wrote what people say on your wall. You must pay for new white paint.
# special:mender:pots-trumpets | trap | g-40 m-2 | m2
! WE ARE LOUDER! I PLAY NINE TRUMPETS FOR THEM AT THREE IN THE MORNING! WILL YOU PAY FOR THAT? | THEY WILL NOT SLEEP FOR A WEEK! THAT TEACHES THEM! | WHAT? I DID NOT HEAR YOU! IT IS THE TRUMPETS!
> yes 1 | m-6 | You paid for nine trumpets at three in the morning. Now everybody is awake, and everybody is cross.
> no 1 | w5 | You sent the Major's trumpets away. He plays in the forest now. Dry wood falls down, and we take it.
# special:mender:tired-lullaby | ask | g-20 m2 | m-1
! I walk through the streets at night and sing everybody to sleep. Will you pay me for it, my dear? | And you go to bed as well. I can see you yawn from here. | Then stay up. But nobody gets a story.
> no 0 | b-5 | She hums her song on the way out. The baker hears it and sleeps until noon.
# special:mender:tired-coffee | trap | g-30 m1 | m1
! Your people are tired? They need my hot black coffee, at midnight! Will you buy a cup for everybody? | Everybody gets two! I bring it at midnight! I run! I always run! | Good good good! Then I drink it! It is only a barrel!
> yes 1 | b-4 m-4 | You bought coffee for the whole town. Nobody slept! At four in the morning they painted their houses.
> no 1 | w6 | You did not buy Timon's coffee. He drank it all himself. Then he chopped wood for us until sunrise.
# special:mender:mill-ox | ask | w-8 m2 | m-1
! Herbert can hold the mill with a rope. He is never in a hurry. Will you give me wood for his shed? | He is pleased. You can see it. No? Wait until Thursday. | Then come, Herbert. In your own time. Yes. Now.
> no 0 | b4 | Herbert walks home all day. The cabbages on his way grow very well after that.
# special:mender:geese-fox | ask | g-20 m2 | m-1
! Geese are afraid of foxes. So I paint a big fox on your pantry door. Will you pay me for it? | I give him big eyes, and a small smile. The smile does it. | Then paint a plate. They will come anyway.
> no 0 | w-4 | She painted a plate of food on the door. The mayor bit it, and the door is broken.
# special:mender:geese-feeder | trap | b-6 m1 | -
! They came because they are hungry! I will feed them at your pantry every evening. Will you give bread? | Did you hear, my loves? We live here now! | He has no heart, my loves. But he has a window. Remember it.
> yes 1 | b-8 m-1 | You gave Gerda bread for her geese. Now eleven of them live at your pantry, and they want more.
> no 1 | b-3 | You gave Gerda's geese no bread. One came back to your kitchen window and took the bread there.
# special:mender:cold-stove | ask | w-8 m2 | m-1
! Every house burns its own wood. One big stove in the square warms us all! Will you give me wood for it? | Bring your chair, too. The one with the high back is good. | Then everybody has a small stove. Poor forest!
> no 2 | w-5 | You did not want Hilda's big stove. Every house heats its own small one, and that takes more wood.
# special:mender:leaving-cake | ask | b-5 m2 | m-1
! Nobody asks them why they go. I want to ask them at the gate, with cake! Will you give bread flour for it? | It takes two pieces. After the second one everybody talks. | Then I ask you. Why? No? Have a piece.
> no 0 | b3 | You talk to her for an hour. She forgets the rest of her cake here.
# special:mender:bell-knot | ask | g-30 m2 | m-1
! The bell hung on a bow, like on a present! I can tie it like an anchor. Will you pay me for that? | It will hold longer than the tower. Have a look at the tower. | Then do not walk under it. Walk along the other wall.
> no 0 | w-5 | Everybody walks along the other wall now. It is old, and a piece of it broke.
# special:mender:bell-workshop | trap | g-40 | m2
! I must take your bell away for a short time. My workshop is on a ship. Will you pay me to repair it? | You will hear from it! From very far away! | Then it stays here. The ship cannot wait. The WORKSHOP cannot wait.
? g-40 m4 | -
> yes 2 | g-40 m-4 | You let Otto take the great bell to his ship. He stole it! It hangs in another country now.
> no 0 | g16 | He runs away without his long rope and his very big sack. We sell them both.
`);

TALK_TEXTS.push(`
special:mender:thief-string > (nod) I am Lotte Loop. I knit. | The thief walked over my roof last night, dear. I heard him.
special:mender:thief-string~no > It is Lotte Loop again, dear. You did not want my thread. | The thief is still on our roofs!
special:mender:thief-expert > I am Konrad Quick. I know all about thieves. | (shake) Excuse the sock. It is my handkerchief.
special:mender:fire-buckets > I am Barnaby Brim, sire. My beard is still wet. | We fought the fire in the dark last night.
special:mender:fire-buckets~no > It is Barnaby Brim again, sire. You did not want my buckets. | They are all down in the cellars.
special:mender:fire-powder > I am Phineas Puff. I sell dry water! | (hop) Do not cough, please! It is very light.
special:mender:rats-flute > I am Pippa Reed. I play the flute. | One of your rats greeted me at the gate. She wore a hat.
special:mender:rats-flute~no > It is Pippa Reed again. You did not want my flute. | You still have rats, I see.
special:mender:rats-doctor > (nod) I am Doctor Ratliff. I know all about rats. | What a fine house! So many holes!
special:mender:bridge-knock > I am Egon Plumb. I build bridges, sire. | (shake) Your bridge broke. It was a very bad bridge.
special:mender:bridge-knock~no > It is Egon Plumb again, sire. You gave me no wood. | The bridge is still broken.
special:mender:bridge-paint > I am Leonie Varnish. I paint everything! | (hop) I painted your gate! Did you touch it?
special:mender:storm-stones > I am Thea Tiler. I mend roofs, sire. | In the storm my aunt's roof landed on my uncle's house.
special:mender:storm-stones~no > It is Thea Tiler again, sire. You did not want my stones. | The roofs are still loose.
special:mender:storm-letter > I am Professor Huffnagel. I talk to the wind! | (hop) Shut the window! No, open it! It is listening!
special:mender:wolves-crumb > I am Hedda Crook. This is Crumb, my dog. | (nod) He is very small, but he thinks that he is big.
special:mender:wolves-crumb~no > It is Hedda Crook with Crumb again. You found him too small. | Now he stands up very straight.
special:mender:boars-mustard > I am Berta Radish, a farmer. Boars ate your field last night. | One turnip is left, and it is hiding.
special:mender:boars-mustard~no > It is Berta Radish again, my king. You wanted no mustard. | The boars still like your field.
special:mender:flood-sacks > I am Silas Sandbag, sire. The river came into our houses. | A fish looked in at my window!
special:mender:flood-sacks~no > It is Silas Sandbag again, sire. You did not want my sacks. | The fish came back, with a friend.
special:mender:flood-cork > I am Kuno Stopple. I stop rivers! | (hop) I followed your river. It goes uphill all the way!
special:mender:ship-bell > I am Betsy Buoy, sire. A ship hit the rock in the dark. | I rowed out and looked at that rock.
special:mender:ship-bell~no > It is Betsy Buoy again, sire. You did not want my bell. | The rock has caught two more anchors.
special:mender:hole-hill > I am Gustav Fillmore, sire. I know all about holes. | (nod) Yours is a good one. But it is in the street!
special:mender:hole-hill~no > It is Gustav Fillmore again, sire. You did not fill the hole. | It gets deeper every day.
special:mender:hole-sack > I am Zita Round. I carry holes away! | (hop) Here is one from last week. It is not paint! It is dry paint.
special:mender:pots-listener > I am Ida Harken, sire. People hit their pots last night. | They are angry, and nobody listens to them.
special:mender:pots-listener~no > It is Ida Harken again, sire. You gave me no paper. | So I wrote it all on my arm. It is full.
special:mender:pots-trumpets > (glare) I AM MAJOR BLARE, SIRE! YOU LOOK TIRED! | THE PEOPLE HIT THEIR POTS ALL NIGHT!
special:mender:tired-lullaby > (shake) I am Nanny Lull, my dear. Look at those eyes! | The whole town is tired. Nobody can sleep.
special:mender:tired-lullaby~no > It is Nanny Lull. You did not want my song, my dear. | And you are all still awake!
special:mender:tired-coffee > (hop) I am Timon Bean! Good morning! Good evening! | I had nine cups! Which day is it?
special:mender:mill-ox > I am Frieda Cog, sire. Your mill ran wild and broke. | (nod) This is Herbert, my very slow ox.
special:mender:mill-ox~no > It is Frieda Cog again, sire. You did not want my ox. | Herbert is still thinking about it.
special:mender:geese-fox > I am Dorothy Dabb. I paint, sire. | The geese came again. One bit a piece out of my picture!
special:mender:geese-fox~no > It is Dorothy Dabb again, sire. You did not want my fox. | I painted him at home. I am afraid of him!
special:mender:geese-feeder > I am Gerda Gander. These are my geese. | (glare) Do not look at her like that. She is a lady!
special:mender:cold-stove > I am Hilda Ember, sire. I build stoves. | The night was so cold that my cat's milk froze.
special:mender:cold-stove~no > It is Hilda Ember again, sire. You did not want my stove. | I sit here until you are cold, too.
special:mender:leaving-cake > I am Wanda Welcome, sire. Some people left the town last night. | I waved to them. It was sad.
special:mender:leaving-cake~no > It is Wanda Welcome again, sire. You did not want my cake. | People still leave, and I baked it anyway.
special:mender:bell-knot > I am Nell Halyard, a sailor. The great bell fell down, sire. | (shake) Who tied that bad knot?
special:mender:bell-knot~no > It is Nell Halyard again, sire. You did not want my knot. | The bell hangs on a bow again!
special:mender:bell-workshop > (nod) I am Otto Ding. I repair bells. What a voice she has! | One could sell... I mean, one could tell!
`);
