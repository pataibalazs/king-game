// The people who come on real feast days, see life/feast-days.js. How a row is written stands in court/weights.js, what they say
// before the question in court/talk.js, and the evening with the lights in court/words/nights.js.
// "sack+2" is what the same one asks next.
COURT_TEXTS.push(`
// ---- Christmas, in the order in which they come
# special:feast:sack | gift | m3 | m-3
! The baker's boy took a bun without asking. He gave it to the old blind dog. Was he good this year? | Good. Then he gets the drum. | Not good. I put the drum back into the sack. It sighs a little.
> yes 1 | m2 | You said the baker's boy was good. He got a drum. He plays it at five in the morning, and the blind dog sings.
> no 1 | m-2 | You said the baker's boy was not good. He got nothing. So the blind dog gave him his own bone.
# special:feast:sack+2 | trap | m1 | m1
! She put soap on the school stairs, and the teacher slid down. Then she did it again. Was she good this year? | Good? Well, you are the king. She gets a whistle and more soap. | I think so, too. She gets a big piece of coal.
> yes 1 | g-30 m-4 | You said that Lottie was good. She got a whistle and more soap. Half the town slid down the town hall stairs.
> no 1 | m3 | You said that Lottie was not good. She got coal. She drew you on the gate with it. You look very nice.
# special:feast:buyer | tempt | g130 m-8 | m3
! I pay very well for your tree, with everything on it. The children can look at a stick. May I take it with me? | Wonderful! Careful with the star, please. Somebody is crying. Is that the cook? | No? The duke will be sad. He will buy a second palace instead.
> yes 1 | m4 | You sold the tree to Lord Tinsel. The children brought you a very small one in a pot. It is their own.
> no 1 | m2 | You did not sell the tree. Lord Tinsel stood at the window all night. In the end he sang with the children.
# special:feast:stable | ask | b-4 w-3 m3 | m-5
! I will have a baby very soon. May we sleep here tonight, next to your tree? | Thank you. The donkey sleeps, too. He only eats the lowest branch. | Then the stable. It is all right. The stars look in through the hole.
> yes 1 | p2 m4 | You let Rosa sleep next to your tree. This morning there was a baby. They want to stay here.
> no 1 | p2 m-3 | You sent Rosa to the stable. The baby came at midnight. The whole town brought blankets, but you did not.
# special:feast:goose | ask | b-3 m2 | m-2
! I am on the list, between the onions and the apples. May I live under your tree until the feast is over? | Honk! I take the soft side, under the red ball. | I see. Then I take the list with me. You will not need it.
> yes 2 | b8 m1 | You let the goose Augusta live under your tree. She laid an egg as big as a hat. There was cake for everybody.
> no 1 | b-4 m-3 | You sent the goose Augusta away. She took the cook's list with her. There was only soup at the feast.
# special:feast:dish | ask | b-6 m5 | b2 m-4
! There is no light in the poorhouse, and no supper. May I take your pudding to them? You would get soup. | I knew it, sir! I have packed it already. Here is your soup. | As you wish, sir. Here is your pudding. I will look at the wall now.
> yes 1 | b5 m2 | You gave your pudding to the poorhouse. They sent the bowl back. It was washed, and full of nuts for you.
> no 1 | m-2 | You kept your pudding. The whole street could smell it. You ate it alone, and it tasted of nothing.
# special:feast:stars | risk | m-2 | m1
! Our own star is behind the clouds. May we borrow the star from your tree? We will bring it back. | Now we have a star! Left, everybody! No, right! | Then we ask at every door. We begin with yours.
> yes 2 | g90 m3 | You lent your star to three wise cousins. They walked in a circle. They left gold under the tree.
> no 1 | m-4 | You did not lend the three wise cousins your star. They walked round the castle all night and rang every bell.
# special:feast:singer | trap | m-3 | m-1
! I know very many songs, and nobody lets me finish. May I sing under your windows all night? | Thank you! I begin with the high one. | Oh. Then I must find somebody else. Somebody must like it.
> yes 1 60% | b-5 m-1 | You let Hubert sing all night. The milk went sour, and the bread did not dare to rise.
> yes 1 40% | g50 m2 | You let Hubert sing all night. A thief sat on the wall. He gave everything back and asked for silence.
> no 1 | m5 | You did not let Hubert sing here. He sang for the bell ringer, who hears nothing. He says it was lovely.
# special:feast:socks | gift | m3 | m1
! Will you open it yourself? If not, I give it to the next one in the queue. | Socks! They are green and pink. You must wear them now, sir. Everybody is looking. | It is his now. Socks! They are green and pink. He is crying a little.
> yes 0 | = | Today the king wears the ugliest socks in the kingdom.
> no 1 | b6 | You gave the ugly socks away. Somebody wore them on the ice and did not fall. He thanks you with bread.
# special:feast:whistle | risk | b-3 m4 | m2
! Will you open it yourself? If not, I give it to the next one in the queue. | A whistle! Oh. All the dogs of the town are coming, sir. All of them. | It is his now. Oh dear, he has six children.
> yes 0 | = | Forty dogs sat in front of the throne. They were very good, and very hungry.
> no 1 | m-3 | You gave the whistle away, and a child got it. Now the whole town has been awake since four.
# special:feast:puppy | gift | b-2 m4 | m-1
! Will you open it yourself? If not, I give it to the next one in the queue. | A puppy! He has eaten the present, sir. It was a sausage. He wants to stay. | The box did not want that, sir. It ran away.
> yes 0 | = | The puppy went to sleep under the tree. He is full of present.
> no 1 | b-4 m2 | You did not open the box that snored. The puppy was in it. He ran to the kitchen. Now there are no sausages.
# special:feast:coal | both | w5 m-1 | m2
! Will you open it yourself? If not, I give it to the next one in the queue. | Coal, sir. A whole box of it. Well, it is good for the stove. | It is his now. Coal! He is happy, sir. He says his stove was cold.
> yes 0 | = | Coal for the king. Somebody has counted how often he said no.
> no 1 | m2 | You gave your coal away. Now one more stove in the town is warm. The people there say good things about you.
// ---- New Year. Each of them is a promise for five days, see PROMISES in life/feast-days.js
# special:feast:promise | both | m3 | m-1
! The first one is: I say yes to every child. For five days. Do you promise it? | Written down. The children know it already. They stand at the door. | Not this one. I turn the page.
> no 1 | m-1 | You promised the children nothing. They had made a paper crown for you. Now a dog wears it.
# special:feast:promise+2 | both | m2 | m-1
! The second one is: I make no debts. For five days. Do you promise it? | Written down. The chest is very happy about it. | Not this one. I turn the page.
> no 1 | g20 m-1 | You made no promise about debts. A man with a thick purse heard it. He lent you gold and smiled.
# special:feast:promise+3 | both | m1 | m-2
! The last one is: I say no to somebody every day. For five days. Do you promise it? | Written down. People will ask more carefully now. | No promise at all. I write: the king is honest.
> no 1 | m2 | You made no promise at all. Ottoline has written it down. The town says that you are honest.
// ---- the smaller feasts
# special:feast:poet | trap | m-3 | m-1
! Here is my letter to her. Will you read it from your balcony, so that the whole town hears it? | Oh dear. Now it is really happening. I need a barrel to hide in. | Then I must do it myself. My knees do not like that.
> yes 1 | m-2 | You read Quentin's letter to the whole town. Everybody looked at her. Now she sits in a barrel, too.
> no 1 | p1 m4 | You did not read Quentin's letter. So he read it to her himself, with his eyes closed. She said yes.
# special:feast:liar | risk | g50 m1 | m-1
! This box is full of angry wasps. There is no gold in it at all. Shall I open it for you? | Look, only wasps! Nothing that shines! I am not laughing. | A good idea. You have missed nothing at all.
> yes 0 | = | The box was full of gold. There is also a paper fish on the king's back.
> no 1 | m2 | You left the box of Fibb shut. On the first of April he always lies. He bought sausages for the whole street.
# special:feast:eggs | ask | w-3 m5 | m-3
! I do not know any more where I hid them. May the children look everywhere? In your bed, too? | They have begun already. Something has just fallen down. | Then they stay where they are. We will find them with our noses.
> yes 1 | g40 | You let the children look for the eggs everywhere. They found all but one. They also found your old purse.
> no 1 | m-3 | You did not let the children look for the eggs. They are still in the castle. By now everybody can smell them.
# special:feast:sheet | ask | b-3 m3 | m-1
! Give me something sweet, or I come back at night and make noises. Do I get something? | Boo! That means thank you. | Boo. That means wait until midnight.
> yes 1 | m2 | You gave the small ghost something sweet. It shared with a second ghost. Nobody knows who the second one was.
> no 1 | g-20 m-2 | You gave the small ghost nothing. In the night all your left shoes went away. The shoemaker wanted money.
# special:feast:summer | both | b-4 m6 | g20 m-3
! Nobody wants to go to bed today. May we dance until the sun is gone, and sleep late tomorrow? | Then come, too! You can sit, and we dance around you. | Then we dance very quietly. In socks.
> yes 1 | g-30 m2 | You let the town dance on the longest day. Nobody worked today. The cows got up alone and looked surprised.
> no 1 | m1 | You sent everybody to bed on the longest day. They danced under their blankets. All the beds were seen moving.
`);

TALK_TEXTS.push(`
special:feast:sack > (nod) I am Jasper Frostbeard. I bring the children their presents. | My list fell into the snow. I cannot read any more who was good.
special:feast:sack+2 > Then there is Lottie, the miller's girl. She says she was good. She says it very loudly.
special:feast:buyer > I am Lord Tinsel. I buy beautiful things for a duke. | (glare) The duke has everything. But he has no tree like this one.
special:feast:stable > I am Rosa Longway. My donkey and I have walked for nine days. | The inn is full. Your servant showed us the stable. The roof has a hole.
special:feast:goose > (hop) Honk. I am Augusta. I am a goose, but I can read. | I have read the calendar. Then I have read the cook's list for the feast.
special:feast:dish > It is me, Mabel, your cook. Your plum pudding is ready, sir. | I made it with all our plums. Then I looked out of the window.
special:feast:stars > We are three wise cousins. We follow a star. | (cross) I say left. He says right. The small one is hungry.
special:feast:singer > (hop) I am Hubert Highnote. I sing songs for the feast. | My neighbours paid me to stop. The milk went sour, they say.
special:feast:socks > (hop) Sir, it is me, Fips, your page! There is a present under the tree! | It has your name on it. It is soft, and it smells of sheep.
special:feast:whistle > (hop) Sir, it is Fips! There is one more present under the tree! | It is small. When I shake it, it whistles.
special:feast:puppy > (hop) Sir, it is Fips again! This present moves! | It is warm, sir. And it snores.
special:feast:coal > Sir, it is Fips. There is a present for you. Now my fingers are black. | The card says: for somebody who said no all day.
special:feast:promise > (nod) A happy new year, sir. It is me, Ottoline. What will you do better? | I have a book of good promises. I read, and you take one of them.
special:feast:poet > I am Quentin. I love the gardener's daughter. She does not know it yet. | She is very shy. She hides when a lot of eyes look at her.
special:feast:liar > (hop) Good evening! Today is the first of May. | This line stands the right way up. | My name is not Fibb, and I never lie.
special:feast:eggs > (hop) I am Benno Basket. I paint eggs for the children. | Last night I hid them all in your castle. I hid them very well.
special:feast:sheet > (hop) Boo! I am a ghost. I am not the tailor's daughter. | I can walk through walls. But today I took the door.
special:feast:summer > (nod) I am Marigold May. Today is the longest day of the year. | The whole town is on the meadow. Somebody has brought a fiddle.
`);

NIGHT_TEXTS.push(`
# feast-lights | good | feast-night
! There are many small lights in the yard. Everybody whom you have helped has come. Each of them holds a candle.
~ You can count them.
/ Go down | Wave
= yes 100 | b-3 m7 | You went down to them in your slippers, with hot soup. Somebody gave you a candle, too. Now there is one light more.
= no 100 | m3 | You waved from the window. They sang a song for you. A dog sang with them, a bit too long.
`);
