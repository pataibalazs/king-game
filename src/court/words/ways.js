// What the people of court/ways.js say, and what their answers move. The rows "#", "!" and ">" are written as in weights.js, only
// without "special:way:". Three more kinds of rows belong to them:
//
// < page | page           the bubbles before the question. "(hop)" is what he does while he says it, see TALK_ACTS in talk.js
// * Buy it | No           the words on the two buttons
// @ after yes | after no  what he says first when he comes the next time, so that the king knows who he is and what happened
//
// "bartolo-kettle+2" is the second question of the same visit. Whatever comes of the answer that ends a visit stands under its first
// question, and holds for the others too, unless they have a row of their own.
// % silence                what he says when his fuse has burnt down and the king has said nothing
// "bartolo-kettle+2" can also be another word than a number: "pim-button+late" is what a patient king hears, "+real" is the true one.
// "{real}", "{thing}" and "{said}" are filled in. A bubble that begins with "+" is said by the partner, one with "&" by the belly.
// Nobody names an amount before the king has answered.
const WAY_TEXTS = [];
WAY_TEXTS.push(`
// ---- Bartolo Thrice, a trader. After a no he cries and makes it cheaper, but one no too many and he goes
# bartolo-kettle | ask | g-150 | -
< (hop) Good day, King! I am Bartolo, the trader. I sell only the best things.
! This big kettle cooks soup for all the poor people here. It is very, very dear. Will you buy it? | So much gold! I must sit down. Enjoy the soup! | No? Aaah! My poor heart! Wait. I can make it cheaper.
* Buy it | Too dear
@ You bought my soup kettle. | You did not buy my soup kettle.
> yes 2 | b7 m4 | You bought the kettle of Bartolo. Now the poor people get hot soup every evening.
# bartolo-kettle+2 | ask | g-80 | -
! I take half of it. My children will eat grass tonight. Will you buy the kettle now? | Half! Well, my children like grass. Enjoy the soup! | Oh! Oh! You are a hard king. Wait! One more time.
# bartolo-kettle+3 | ask | g-40 | m-1
! This is my last price. I lose money with it. Will you buy the kettle? | Sold! Do not tell my wife the price. | No? Then I go. The kettle goes with me.
> no 0 | w3 | Bartolo is so angry that he forgets the firewood for his kettle.
> no 3 | m-3 | You did not buy the kettle of Bartolo. The next town cooks soup in it. Your poor can smell it.

# bartolo-carpet | risk | g-120 | -
! This carpet can fly. I saw it myself. It costs as much as a horse. Will you buy it? | It is yours! Please hold it tight when there is wind. | No? Look, I am crying! These are real tears! I make it cheaper.
* Buy it | Too dear
@ You bought my flying carpet. | You did not buy my flying carpet.
> yes 2 | m5 p2 | You bought the carpet of Bartolo. It flew once around the tower. Two people came to see it, and they stay.
# bartolo-carpet+2 | risk | g-50 | -
! Half a horse, then. This is my last price! Will you buy the carpet? | Sold! And now I need a handkerchief. | Enough! Another king will fly on it.
> no 3 | m-4 | You did not buy the carpet of Bartolo. The king next door bought it. He flies over your town and waves.

# bartolo-dog | ask | g-140 | -
! This dog guards your house at night. He costs more than my cart. Will you buy him? | He is a good boy! He only sleeps now because it is day. | No? Did you hear that, dog? He is crying, too! I make him cheaper.
* Buy him | Too dear
@ You bought my dog. I miss him a little. | You did not buy my dog. He was very sad.
> yes 2 | g60 m2 | You bought the dog of Bartolo. In the night he caught a thief, and the thief had gold in his bag.
# bartolo-dog+2 | ask | g-80 | -
! Then I take half. He eats only one sausage a day. Two at most. Will you buy the dog? | Sold! Say hello to him every morning. He likes that. | Ohh! My knees! I cannot stand. Wait. I make him cheaper again.
# bartolo-dog+3 | ask | g-40 | -
! Half of the half. I cannot look at him, or I will cry. Will you buy the dog? | Sold! Go, boy. Go to the king! | What? Still no? You are made of stone! But wait.
# bartolo-dog+4 | ask | g-20 | -
! My very last price. It only pays for his sausages. Will you buy the dog? | Sold! He is happy, and I am poor. | No? Come, dog. We go. This king does not like dogs.
> no 0 | b-4 | On the way out the dog takes the sausages from your table. Bartolo sees nothing.

# bartolo-bell | trap | g-130 | -
! This bell is for your tower. It is old, and old means dear! I say nothing about the crack. Will you buy it? | Thank you! Please ring it when I am far away. | No? Is it the crack? It is only a small crack! I make it cheaper.
* Buy it | Too dear
@ You bought my bell with the crack. | You did not buy my bell with the crack.
> yes 2 | m-5 | You bought the bell of Bartolo. It rings like a broken pot, and it wakes everybody at four in the morning.
# bartolo-bell+2 | trap | g-60 | -
! Half of it. The crack is free. Will you buy the bell? | Sold! Please do not ring it before I am home. | You are breaking my heart, like somebody broke this bell! Wait.
# bartolo-bell+3 | trap | g-30 | -
! Last price! It is heavy, and I do not want to carry it home. Will you buy the bell? | Sold! My back says thank you. | Then I leave it here! I will not carry it one step more!
> no 0 | g50 | Bartolo leaves the bell behind. The smith buys the metal from you.

# bartolo-donkey | both | g-120 | -
< I am old now, King. This was my last journey as a trader.
! This is Lola, my donkey. She carried my things for twenty years. I want a lot for her. Will you buy her? | Be good to her. She likes apples, and songs without words. | No? Lola, he says no! She does not cry. I do. I make her cheaper.
* Buy her | Too dear
@ You bought my donkey Lola. I visit her every Sunday. | You did not buy Lola. So we travel on, she and I.
> yes 3 | w9 m5 | You bought Lola, the donkey of Bartolo. She carries wood for the old people. Bartolo helps her.
# bartolo-donkey+2 | both | g-50 | -
! Then take her for little money. She only needs a warm stable. This is my last word. Will you take her? | Thank you. I did not want to sell her to just anybody. | Then I keep her. To be honest, I am glad.
> no 3 | g60 m1 | You did not buy Lola. Bartolo and his donkey trade again, and he sends you a part of his first good day.

# bartolo-boots | ask | g-70 | -
! These boots are for your guard. No water comes in. They cost as much as three pairs. Will you buy them? | Very good! The left one is a little shy. It squeaks. | No? Ay! My heart, my knees and my hat! I make them cheaper.
* Buy them | Too dear
@ You bought my boots for your guard. | You did not buy my boots for your guard.
> yes 2 | g40 m3 | You bought the boots of Bartolo. Your guard ran after a thief with dry feet, and got him.
# bartolo-boots+2 | ask | g-30 | -
! One pair for the price of one pair. My last word! Will you buy the boots? | Sold! That was almost honest of me. | No? Then I wear them myself. Goodbye!
> no 2 | g-30 | You did not buy the boots of Bartolo. Your guard slipped on the wet stairs, and the thief got away.
# bartolo-lamp | trap | g-90 | -
! There is a ghost in this lamp. He grants wishes. It costs a fortune, of course. Will you buy it? | Rub it well! And rub it when I am gone. | No? The ghost is crying! No, that is me. I make it cheaper.
* Buy it | Too dear
@ You bought my lamp with the ghost. | You did not buy my lamp with the ghost.
> yes 1 | m2 b-3 | You bought the lamp of Bartolo. The ghost was a mouse. The mouse wished for bread.
# bartolo-lamp+2 | trap | g-50 | -
! Half! The ghost is only a small one. Will you buy the lamp? | Sold! He is shy. He may never come out. | Aaah! Even the ghost feels sorry for me! Wait.
# bartolo-lamp+3 | trap | g-20 | -
! Last price! Without the ghost it is still a lamp. Will you buy it? | Sold! A lamp with a mouse. I mean, with a ghost! | Then no! Keep your darkness!
> no 0 | g20 | Bartolo stamps out. He loses some gold on the stairs, and he does not hear it.

// ---- Count Presto, always in a hurry. When the fuse has burnt down he takes the silence for an answer
# presto-builders | trap | w-8 g-30 | -
< (hop) I am Count Presto! I have no time! Quick, quick!
! I need your builders and your wood for my new tower, and you pay. Will you give me both? | Thank you, thank you! I am already gone! | No? You are so slow! I ask another king!
% You say nothing? That is a yes! Thank you! I am already gone!
@ You gave me your builders. My tower is high! | You did not give me your builders.
> yes 2 | m-4 | You gave your builders to Count Presto. The roofs in your town have holes now, and it rains in.
> no 0 | g20 | He runs out so fast that his purse falls down. It does not run after him.
# presto-guards | trap | m-2 | -
! I have a big party tonight. I need guards at my door. I take all of yours, for one night. Yes? | Splendid! Your guards will dance, too! | No? Then nobody guards my cake!
% Silence! How polite! I take them all. Good night!
@ You gave me your guards for my party. | I had no guards at my party. Somebody ate the cake.
> yes 1 | g-110 | You gave all your guards to Count Presto. In the night nobody stood at your door, and a thief came in.
> no 1 | g60 | You kept your guards. They caught a thief in the night. He had the silver spoons of Count Presto with him.
# presto-ship | gift | g110 b6 | -
< (hop) My ship leaves in a moment! And it is too full!
! I give you what does not fit into it. But say yes before the fuse is gone! Or I take it all with me! | Catch! And goodbye! I am late for being early! | No? Good! Then the ship sinks a little. Goodbye!
% You say nothing? Too late! All aboard! Goodbye!
@ You took the things from my ship. | You did not take the things from my ship. It sank a little.
> no 2 | w5 | You did not take the things of Count Presto. His ship lost some of its boards on your beach.
# presto-wedding | trap | g-90 b-8 | m-1
! I marry today. Here, in your hall. You pay for the cake and the music. The guests are on the stairs. Yes? | Wonderful! Move a little. You are sitting on my flowers! | No? Then I marry in the garden. Next to the cows!
% You are speechless with joy! Come in, everybody!
@ I had my wedding in your hall. | I had my wedding with the cows.
> yes 1 | m4 | You paid for the wedding of Count Presto. He danced for one minute. The town danced until morning.
> no 1 | m3 | Count Presto had his wedding on the meadow. The cows ate the flowers. The whole town came to watch.
# presto-meadow | trap | - | -
! Sign here, please! It is only about the big meadow. Do not read it. Reading takes so long! Yes? | Thank you! It is my meadow now. You did not read it! | No? You want to read it? Then I run!
% No word is also a word! It is my meadow now!
@ I have your big meadow. The cows say hello. | You did not sign my paper about the meadow.
> yes 2 | b-10 m-3 | You signed the paper of Count Presto. The big meadow is his now. Your cows stand on the road.
> no 0 | b4 | He runs away without his basket. There is a good lunch in it.
# presto-gate | trap | w-6 | -
! My coach is too wide for your gate. I take the gate down. Somebody will put it up again. Yes? | Crash! There! Now it fits. Goodbye! | No? Then I go through the window!
% You do not answer? Then I begin. Crash!
@ I took down your gate. It was in my way. | I did not get your gate. I climbed through the window.
> yes 1 | b-5 | You let Count Presto take down your gate. In the night ten pigs walked in and ate in the kitchen.
> no 0 | g20 | He gets stuck in the window. He pays your guard to pull him out.
# presto-horse | trap | - | -
! My horse is tired. I take yours. You get mine. It is asleep, but it is a good horse. Yes? | Hop! What a fast horse! Yours is not. Goodbye! | No? Then I run beside my horse. Again!
% Your horse says yes for you! Hop!
@ I have your horse. It is so fast! | You did not give me your horse.
> yes 2 | g-50 | You gave your horse to Count Presto. His horse sleeps in your stable, and you had to buy a new one.
> no 1 | m2 | Count Presto ran through the town beside his horse. Everybody clapped, and he had no time to bow.

// ---- Etta Andalso. After every yes she has one more wish. She counts them on her fingers
# etta-garden | ask | g-10 | -
< Good day, dear King. I am Etta. I look after the garden of the old people.
! I need some flower seeds for the garden. May I have them? | Oh, thank you! That is one. And also... | No? Then we look at the grass.
* Yes | No
@ You helped me with the garden of the old people. | You did not help me with the garden of the old people.
> no 0 | m-2 | The old people look at the grass. It takes them all day.
# etta-garden+2 | ask | w-2 | -
! And also a bench. The old people cannot stand for so long. May we have a bench? | A bench! You are so kind! That is two. And also... | No bench? Well, we have the flowers.
> no 1 | m1 | You gave Etta seeds, but no bench. The old people stand in front of their flowers and hold each other up.
# etta-garden+3 | ask | w-3 g-10 | -
! And also a small fence. The goats like flowers, too. May we have a fence? | A fence! I will sing about you! That is three. And also... | No fence? Then I talk to the goats.
> no 1 | m1 b-2 | You gave Etta no fence. The goats ate the flowers, and then your cabbage.
# etta-garden+4 | ask | g-30 | -
! And also a man who waters the flowers. Will you pay him? | A gardener! You are the best king of all! That is four! And also... | No man? Then the old people water them. They like it.
> no 1 | m3 | You gave Etta no gardener. The old people water the garden themselves. It is a good garden.
# etta-garden+5 | trap | g-110 w-8 | -
! Four things! I am so happy. And also... a little castle in the middle. May we have a castle? | A castle! And also a moat! And also a ship! And also a king! | You are right. Four is enough. Oh, I am so happy! Come and look!
> yes 2 | m-4 | You paid for the little castle of Etta. The chest is empty. The old people say: we only wanted a garden.
> no 0 | g90 m6 | The old people come and thank you. All of them bring a gift.

# etta-school | ask | w-3 | -
! The school has no door. The wind comes in and reads all the books. May we have a door? | A door! Thank you! That is one. And also... | No door? Then we put the thin teacher there.
@ You helped me with the school. | You did not give me a door for the school.
> no 1 | m-3 | You gave Etta no door for the school. The thin teacher stood in the wind, and now he is ill.
# etta-school+2 | ask | g-40 | -
! And also two windows, one for each side. The children sit in the dark. May we have both? | Two windows! That makes three! You are wonderful! And also... | No windows? Then they learn to read in the dark.
> no 1 | m1 | You gave Etta a door, but no windows. The children read by candle light. They think it is exciting.
# etta-school+3 | ask | b-4 | -
! And also some bread. Nobody learns well when he is hungry. May the children have bread? | Bread! That is four! I could kiss your crown! And also... | No bread? Then the lessons will be short.
> no 1 | m2 | You gave Etta a door and two windows. The children looked out of them all day long.
# etta-school+4 | trap | g-120 b-6 | -
! Four things! It is a real school now. And also... an elephant. So they can see one. May we have one? | An elephant! And also a second one, so that he is not alone! | You are right! It is a good school. The children wrote you a letter!
> yes 2 | b-6 m-2 | You bought Etta an elephant. It stood on the school. There is no school now.
> no 0 | g60 m7 | The children sing for you. Their parents bring you a full purse.

# etta-party | ask | b-3 | -
! Grandmother Ida is a hundred today. I want to bake her a cake. May I have some bread and flour? | A cake! That is one. And also... | No cake? Then we sing. Singing is free.
@ You helped me with the party for Grandmother Ida. | You did not help me with the party for Ida.
> no 0 | m-2 | Grandmother Ida blows out one candle. It stands on a potato.
# etta-party+2 | ask | g-20 | -
! And also some music. She still likes to dance. May I bring the band? | Music! That is two! She will be so happy! And also... | No music? Then I hum.
> no 1 | m2 | You gave Etta a cake for Grandmother Ida, but no band. Etta hummed. Ida danced all the same.
# etta-party+3 | ask | g-30 w-2 | -
! And also chairs and lamps, for the whole street. That makes two things. May I have both? | Chairs and lamps! That is four! What a king! And also... | No chairs? Then we dance until we fall down.
> no 1 | m3 | You gave Etta a cake and a band. The street had no chairs, so nobody stopped dancing.
# etta-party+4 | trap | g-130 b-8 | -
! Four things! It is a lovely party. And also... the same party again tomorrow. And every day. May we? | Every day! I must bake! And also buy a bigger street! | You are right. Once is much nicer. Ida wants to see you!
> yes 3 | m-5 | You paid for a party every day. Now nobody works, and Grandmother Ida wants to sleep.
> no 0 | g50 m7 | Grandmother Ida gives you her savings. "I had my party," she says.

# etta-shop | ask | g-20 | -
! I want to open a small shop. I only need a table and a sign. That makes two things. May I have them? | Oh, thank you! Two already! And also... | No? Then I sell out of my hat.
@ You helped me with my shop. | You did not help me with my shop.
> no 0 | b-2 | Etta sells your own apples out of her hat. She does not know they are yours.
# etta-shop+2 | ask | g-30 w-2 | -
! And also a lock, and a cat for the mice. Two more things. May I have both? | A lock and a cat! That is four! You are my favourite king! And also... | No? Then the mice are my first guests.
> no 2 | g10 | You helped Etta with her shop. The mice eat a lot, but they brought her luck. She sends you a little gold.
# etta-shop+3 | trap | g-110 | -
! Four things, and my shop is open! And also... the house next to it. And the street. May I have them? | The street! And also the river! I need a bigger sign! | Right! A small shop needs small wishes. The first gold is for you!
> yes 2 | m-4 | You gave Etta a whole street. She counts her houses all day. The shop is closed.
> no 0 | g80 m3 | Etta opens her shop. By evening all is sold, and she shares with you.

// ---- Pim, a shy child. Whoever waits hears what it is really about
# pim-button | gift | g-10 | -
< (nod) Hello. I am Pim. | I have a small question.
! May I have a button? Any button. | Thank you. It is a nice one. | All right. It was only a button.
* Yes | No
@ You gave me a button. | I asked you for a button once.
> yes 0 | m1 | Pim holds the button very tight and walks out slowly.
> no 0 | m-2 | Pim walks out slowly. At the door Pim turns around once more.
# pim-button+late | ask | g-10 | -
< You are still listening. | My father works outside in the snow. His coat does not close. He says he is not cold. But he is.
! May I have buttons for his whole coat? | All of them? Then he can close it up to his chin! | All right. Then I hold his coat closed when he is home.
> yes 2 | m7 p1 w4 | You gave Pim buttons for the coat. Pim's father is warm. He brought wood to everybody in the street.
> no 2 | m-6 | You gave Pim no buttons. Pim's father is ill now. Pim holds his coat closed.

# pim-chair | gift | m1 | -
! May I sit on your big chair? Only for a moment. | It is very soft. Thank you. | All right. It is your chair.
@ You let me sit on your big chair. | I asked you once if I may sit on your chair.
> yes 0 | b1 | Pim sat there for a moment. An apple is on the chair now.
> no 0 | m-1 | Pim looks at the chair, and then at the window, and goes.
# pim-chair+late | ask | m1 | -
< You did not send me away. | My brother went to sea. From your chair I can see the water. I look for his ship.
! May I come every day and look for his ship? | Every day? Then I will see him first! | All right. Then I climb on our roof. It is not so high.
> yes 3 | m6 g60 p1 | You let Pim look for the ship every day. This morning Pim shouted. It was the ship. The brother is home.
> no 3 | m-5 | You did not let Pim look for the ship. It came in the night, and nobody stood there to wave.

# pim-song | gift | m1 | -
! Do you know a song? A short one is enough. | I know that one! Thank you. | All right. Kings have a lot to do.
@ You sang a song for me. | I asked you once for a song.
> yes 0 | m1 | The king hums a song. The guard hums a little, too.
> no 0 | m-2 | It is very quiet in the hall. Pim nods and goes.
# pim-song+late | ask | g-20 | -
< You are not in a hurry today. | My mother always sang for me. Now she is gone, and I forget how the song goes on.
! Will you ask in the town if somebody knows the rest of it? | You will ask everybody? It begins like this: hm, hm, hmmm. | All right. Then I sing the first half two times.
> yes 2 | m9 p2 | You asked for the song of Pim's mother. An old baker knew it. In the evening the whole street sang it for Pim.
> no 2 | m-6 | You did not ask for the song. Pim sings the first half in the evening, and then it stops.

# pim-dog | gift | b-1 | -
! May I have a bone? It is not for me. | He will be happy. Thank you. | All right. I will tell him.
@ You gave me a bone for a dog. | I asked you once for a bone for a dog.
> yes 0 | m1 | Behind the door something wags its tail very loudly.
> no 0 | m-2 | Behind the door somebody whispers: he said no.
# pim-dog+late | ask | b-2 | -
< You want to know who it is for. | He is an old dog. His people moved away without him. He waits at the well every day.
! May the old dog live in your castle? He is very quiet, like me. | He will live in a castle! I must tell him now! | All right. Then I sit with him at the well.
> yes 2 | m6 g30 | You took the old dog of Pim. He sleeps in front of your chest, and no thief comes near it. Pim visits him.
> no 2 | m-5 | You did not take the old dog. He still waits at the well. Pim waits with him.

# pim-apple | gift | b-1 | -
! May I have two apples? | Thank you. One is red. | All right. I am not so hungry.
@ You gave me two apples. | I asked you once for two apples.
> yes 0 | m1 | Pim puts one apple into the left pocket, and one into the right.
> no 0 | m-1 | Pim's stomach says something. Pim says sorry for it.
# pim-apple+late | ask | b-4 | -
< You looked at me for a long time. | There is a new girl in our street. She does not talk, and she eats alone.
! May I invite her to eat here, at your table? | At a king's table! I think she will say something then! | All right. Then I sit down next to her outside.
> yes 1 | m6 p1 | You let Pim bring the new girl to your table. She said her first word here. It was: more.
> no 1 | m-2 | You did not let the new girl come. Pim ate outside with her. They share one apple.
# pim-shoe | gift | g-10 | -
! Can you tie my shoe? | Two bows! Thank you. | All right. I walk carefully.
@ You tied my shoe. | I asked you once to tie my shoe.
> yes 0 | m2 | The king kneels down. It is very quiet in the hall. Then somebody claps.
> no 0 | m-2 | Pim walks carefully. Pim falls down at the door.
# pim-shoe+late | ask | g-30 | -
< I can do it myself, you know. | I only wanted to ask something. My friend has no shoes. She says she likes stones.
! May my friend have shoes, too? | Then we can run together! | All right. Then I take my shoes off, too.
> yes 2 | m6 p1 | You gave shoes to the friend of Pim. They ran through the town all day, and everybody had to laugh.
> no 1 | m-4 | You gave no shoes to the friend of Pim. Two children walk over the stones now.
`);
WAY_TEXTS.push(`
// ---- Ambassador Bob from the land of Backwards. When his hat is on his foot, a yes is a no for him. When it is on his head, he is like us
# bob-gold | both | m-2 | g90
< (nod) Good night, King! Goodbye! I am Bob, from the land of Backwards. | At home we do everything the other way round. I am so sad to see you!
! My king sends you a chest with gold. Do you want it? | You say yes? What a pity. Then I carry it home again. | You say no? I am so sad! I mean happy! Here it is!
@ You did not want the gold of my king. You said yes! | You took the gold of my king. You said no!
> yes 0 | - | Bob carries the chest out again. In Backwards a yes means no.
> no 0 | - | Bob puts the chest down in front of you. In Backwards a no means yes.
# bob-bridge | both | w3 | w-8 m1
! We build a bridge under the river. May we take wood from your forest? | Yes? How unfriendly. Then I give back what I have already taken. | No? Thank you! I send a hundred men with axes!
@ You gave us no wood for the bridge. You said yes! | You gave us wood for the bridge. You said no!
> yes 0 | - | Bob puts some logs on the floor. He understood no.
> no 2 | g60 m2 | Ambassador Bob got your wood, because you said no. The bridge is upside down, but people pay to see it.
# bob-bread | gift | b9 | b-2
! We have too much bread at home. Do you want some of it? | Yes means yes today. My hat sits right. Good appetite! | No? A pity. I ate a little of yours while I was waiting.
@ You wanted our bread, and you got it. My hat sat right. | You did not want our bread. My hat sat right, so no was no.
> yes 0 | - | A cart full of bread rolls into the yard. This time a yes was a yes.
> no 0 | - | Bob takes his bread home. This time a no was a no.
# bob-army | both | b-9 m-3 | m3
! Our army goes for a walk. Shall it walk around your town, and not through it? | Yes? Good! Then it comes in. It is very hungry. | No? Good! Then it walks around. It will wave.
@ My army walked through your town. You said yes! | My army walked around your town. You said no!
> yes 0 | - | The army from Backwards marches in, and it eats in every house.
> no 0 | w4 | The army walks around the town. It leaves some old spears behind, for the fire.
# bob-crown | ask | g80 | m1
! My king wants to buy your old crown, the one with the hole. Do you sell it? | Yes is yes today. He will wear it on his head, I promise! | No is no today. Then he goes on wearing a soup pot.
@ You sold your old crown to my king. My hat sat right. | You kept your old crown. My king wears a pot.
> no 2 | g-20 | You did not sell your old crown to Ambassador Bob. The guard sat on it, and the doctor was not cheap.
# bob-apples | both | b-1 m-1 | b6
! We have so many apples this year. Shall I leave some here? | Yes? Then I take them all, and one of yours. | No? With pleasure! Hold up your crown!
@ You did not want the apples. You said yes! | You took our apples. You said no!
> yes 0 | - | Bob rolls his apples out again. In Backwards a yes means no.
> no 0 | - | Apples roll through the whole hall. In Backwards a no means yes.
# bob-horse | ask | g-40 | g-10
! I have a horse to sell. It walks forwards. At home nobody wants it. Will you buy it? | Yes is yes today. It is a good horse. | No is no today. Then I ride home on it. Forwards! How terrible!
@ You bought my horse. It walks forwards. | You did not buy my horse. My hat sat right.
> yes 2 | g70 m2 | You bought the horse of Ambassador Bob. It walks forwards, and it won the race.
> no 0 | - | The horse walks forwards, right through the door. Somebody has to mend it.

// ---- Nobody has no face, so he takes one of somebody who was here. "{name}" is the one whom he plays, "+real" is really that one
# nobody-more | trap | - | -
< Hello, King! Do you remember me? I am {real}.
! You gave me {thing} the last time. It was so nice. May I have the same again? | Thank you! I am {real}. Really! | You saw it? But I practised so long in front of the mirror!
* Yes, again | No
> yes 1 | m-4 | You helped {real} twice. But the second one was Nobody! The real one is very cross.
> no 0 | g30 | The face falls off. It was Nobody! He runs, and he loses some gold.
# nobody-lost | trap | - | -
< It is me again, {real}. I am so unlucky!
! I lost the {thing} that you gave me. Will you give it to me again? | You are so kind to {real}! I mean, to me! | How did you know? Nobody ever knows!
* Yes, again | No
> yes 1 | m-4 | You gave {real} everything again. But it was Nobody! The real one lost nothing, and is very cross.
> no 0 | b5 | The face falls off. It was Nobody! He runs, and he loses his lunch.
# nobody-more+real | ask | - | m-3
< Hello, King! Do you remember me? I am {real}.
! You gave me {thing} the last time. It was so nice. May I have the same again? | Thank you! I tell everybody about you! | All right. Once was already very kind.
* Yes, again | No
> yes 2 | m6 g40 | You helped {real} a second time. The whole town heard of it, and people bring you gifts.
> no 1 | b-2 | You sent {real} away. It was the real one. The kitchen heard of it, and burnt your bread.
# nobody-lost+real | ask | - | m-3
< It is me again, {real}. I am so unlucky!
! I lost the {thing} that you gave me. Will you give it to me again? | Thank you! This time I hold it with both hands! | I understand. I should have been more careful.
* Yes, again | No
> yes 2 | m6 w4 | You helped {real} a second time. It made the whole street happy, and they bring you wood.
> no 1 | b-2 | You sent {real} away. It was the real one. The kitchen heard of it, and burnt your bread.

// ---- Old Yorick Yawn falls asleep before he has said what he wants. "+loaf" and the others are what he dreams of
# yorick-gate | ask | - | m-1
< I am Yorick. I was the night guard here for fifty years. | (nod) I am a little tired. I have only one wish.
! Dear King, may I please have a... zzz... | . | Hm? What? No? Did I ask for something?
* Give it to him | No
@ You gave me what I dreamt of. | You said no. I had not even said what I wanted.
> no 2 | b-2 | You gave old Yorick nothing. He walked in his sleep, into your kitchen, and ate there with closed eyes.
# yorick-stairs | ask | - | m-1
< So many stairs up to you! I slept on every second one.
! I came to ask you for a... zzz... | . | Hm? No? That is what my dream said, too.
* Give it to him | No
> no 0 | w2 | He forgets his walking stick. The guard says he has twelve of them at home.
# yorick-story | ask | - | m-1
< This time I stay awake. I will stand on one leg. | (hop) So. My wish is very important!
! It is a... a big... zzz... | . | Hm? Good morning! No? Then good night.
* Give it to him | No
> no 1 | m-2 | You gave old Yorick nothing. He slept in your hall until morning, and nobody dared to walk loudly.
# yorick-wife | ask | - | m-1
< My wife says I must ask you quickly. She knows me.
! She wants a... zzz... no, I want a... zzz... | . | Hm? No? I will not tell my wife.
* Give it to him | No
> no 1 | g-20 | You gave old Yorick nothing. His wife shouted at your guard for so long that he wants more pay.
# yorick-any+loaf | ask | b-4 | -
! | Mmm... a warm loaf... just like in my dream... |
> yes 1 | m4 | You gave old Yorick bread. He woke up and thought that dreams come true. He told everybody.
# yorick-any+log | ask | w-4 | -
! | Mmm... wood for my fire... it smells so good... |
> yes 2 | m3 g20 | You gave old Yorick wood. He sat awake by his fire, saw a thief at your wall, and shouted.
# yorick-any+coin | trap | g-90 | -
! | Mmm... so much gold... I count it... one... zzz... |
> yes 1 | m-2 | You gave old Yorick gold. He counted it like sheep and slept for two days. Now it is gone.
# yorick-any+goose | gift | b5 m2 | -
! | Mmm... my goose... yes, King, you may have her eggs... |
> yes 0 | - | A goose walks in behind Yorick. She has a basket with eggs. She is for you!
# yorick-any+bed | ask | w-3 g-20 | -
! | Mmm... a bed... a real bed... zzz... |
> yes 2 | m6 | You gave old Yorick a bed. He sleeps by the gate, and he snores like a bear. No robber dares to come in.

// ---- Madame Gavel sells to whoever gives the most. The other guest looks at the door when he has had enough
# gavel-picture | risk | - | m-1
< (nod) I am Madame Gavel. I sell things to whoever gives the most.
! Today I sell this picture of a very angry goose. Will you give more than the guest behind me? | The King gives more! But look, the other guest gives more again! | Nobody more? Sold to the guest behind me!
* I give more | Not me
@ You bought the picture of the angry goose. | You did not buy the picture of the angry goose.
> yes 2 | g170 m2 | You bought the goose picture from Madame Gavel. Under the paint was an older one. It is worth a lot.
> no 3 | m-2 | You did not buy the goose picture. The other guest found a famous one under the paint. He laughs a lot.
# gavel-picture+2 | risk | - | m-1
! The other guest gives more than you! Will you give even more? | The King! And the other one? He gives more again! He is counting his coins. | Sold to the other guest! He was faster.
# gavel-picture+3 | risk | g-100 | m-1
! The other guest looks at the door. He has nothing left. Will you give more than he does? | One, two, sold! It belongs to the King! | Sold to the other guest! He cannot believe it.

# gavel-goat | ask | g20 m-1 | -
< Today you are the one who sells, King. Everybody wants your old goat.
! The first guest gives only a little for her. Will you sell, or do we wait for more? | Sold! That was quick, and it was cheap. | We wait. And there! Somebody gives more!
* Sell her | Wait
@ You sold your old goat with my help. | We waited too long, and nobody bought your goat.
> yes 0 | - | The goat goes with her new master. She has a piece of your curtain in her mouth.
# gavel-goat+2 | ask | g50 m-1 | -
! The goat has a good price now. Will you sell it, or do we wait for more? | Sold! A good price for an old goat. | We wait. And there! One more hand goes up!
# gavel-goat+3 | ask | g110 m-1 | m-1
! This is a lot of gold! But he already looks at the door. Will you sell, or do we wait? | Sold! For so much gold! She is only a goat! | We wait... and now he is gone. They are all gone.
> no 1 | b-4 | You waited too long, and nobody bought the goat. She was angry and ate the bread for breakfast.

# gavel-chest | risk | - | m-1
! This old chest was on a ship. Nobody has the key. Will you give more than the guest behind me? | The King gives more! But the other guest does, too! | Sold to the guest behind me!
* I give more | Not me
@ You bought the chest without a key. | You did not buy the chest without a key.
> yes 2 60% | g180 | You bought the locked chest from Madame Gavel. The smith opened it. It was full of gold!
> yes 2 40% | b-3 m-2 | You bought the locked chest from Madame Gavel. The smith opened it. It was full of hungry moths.
> no 2 | g20 | You did not buy the locked chest. Only an old map was in it. The other guest lost it, and your cook sold it.
# gavel-chest+2 | risk | g-80 | m-1
! Do you hear it? Something moves inside! The other guest already looks at the door. Will you give more? | One, two, sold! It belongs to the King! | Sold to the other guest! He carries it like a baby.

# gavel-boat | ask | g20 | -
< Today I sell your old boat for you. The one with the hole.
! The first guest gives very little for it. Will you sell, or do we wait for more? | Sold! The hole is included. | We wait. There, a second hand!
* Sell it | Wait
@ You sold your old boat with my help. | We waited too long, and nobody bought your boat.
> yes 0 | - | The boat with the hole is carried away. The new captain has brought a bucket.
# gavel-boat+2 | ask | g60 | m-2
! A better price! But everybody looks at the door now. It is time for lunch. Will you sell, or do we wait? | Sold! Just before lunch! | We wait... and they all go to eat. Nobody comes back.
> no 1 | w4 | You did not sell your old boat. The children took it to pieces, and brought you the wood.

# gavel-clock | trap | - | m-1
! This clock shows the right time. It does that two times a day! Will you give more than the guest behind me? | The King gives more! The other guest does, too! | Sold to the guest behind me! He is always late.
* I give more | Not me
@ You bought the clock that stands still. | You did not buy the clock that stands still.
> yes 1 | m-3 | You bought the clock from Madame Gavel. It stands still. The cook believed it, and lunch came at night.
> no 1 | m3 | You did not buy the clock that stands still. The guest who bought it missed his own birthday. The town laughs.
# gavel-clock+2 | trap | g-60 | m-1
! The other guest looks at the door. He has seen that the clock stands still. Will you give more? | One, two, sold! And quickly! | Sold to the other guest! He had just turned round to go.
# gavel-hat | ask | g10 | -
! I sell your oldest hat for you today. The first guest gives almost nothing. Will you sell, or do we wait for more? | Sold! It was a sad hat. | We wait. Look, two people want it now!
* Sell it | Wait
@ You sold your oldest hat with my help. | We waited too long, and nobody bought your oldest hat.
> yes 0 | - | The new owner puts on your hat and bows to himself.
# gavel-hat+2 | ask | g40 | -
! People like the hat, because a king wore it. Will you sell it, or do we wait for more? | Sold! A good price for an old hat! | We wait. They begin to push each other!
# gavel-hat+3 | ask | g70 | -
! Now it is a lot of gold for a hat. Will you sell, or do we wait for more? | Sold! So much for a hat with a moth in it! | We wait. Oh! She gives even more!
# gavel-hat+4 | ask | g120 | m-1
! The girl gives everything she has for your hat. She already looks at the door. Will you sell, or do we wait? | Sold! She will never wash it! | We wait... and she runs out, crying.
> no 0 | g10 | Your old hat stays with you. The guard is sorry for you and pays a little for it.

// ---- Little King Rufus has a crown of paper. He does what the king did with his last three guests: "{said}". "+2" had two yeses
# rufus-nursery | both | - | -
< I am Rufus! I play king in the nursery! | (hop) I watched you. To the last three guests you said: {said} I can do that, too!
! . | . | .
* Well done | Not like that
@ You said I am a good king. | You said I should not do it like you.
# rufus-market | both | - | -
< (hop) I watched you again! To the last three guests you said: {said}
! . | . | .
* Well done | Not like that
@ You said I am a good king. | You said I should not do it like you.
# rufus-any+0 | both | m-6 | m3
! I say no, no, no! Nobody gets my ball, and nobody gets cake. Now they do not like me. Am I a good king? | See? Good kings are alone! That is sad. | Oh. Then I give the ball back. And the cake.
> yes 1 | b-3 | You told Little King Rufus that only no is good. The other children were so sad that they ate your cake.
> no 1 | g30 | You told Little King Rufus not to say only no. He shared his ball. The parents sent you a gift.
# rufus-any+1 | gift | m4 | m-1
! I say it, too: {said} One girl may have my drum. Only she. Am I a good king? | I knew it! You only have to listen who asks! | But I did it like you! Kings are strange.
> yes 2 | g40 | You praised Little King Rufus. He listens to every child now. The parents pay you for the good school.
> no 0 | b-2 | Rufus goes and thinks. While he thinks he eats, and he thinks for a long time.
# rufus-any+2 | both | b-5 m3 | m-1
! I say it, too: {said} They wanted your bread and your blanket. I gave them both. Am I a good king? | Thank you! They liked your bread! | But they said thank you so nicely! I take it back.
> yes 2 | m3 p1 | You praised Little King Rufus. He gave your bread to a hungry family, and now they live here.
> no 0 | b2 | Rufus brings back your blanket and most of your bread. Somebody has bitten into it.
# rufus-any+3 | trap | g-70 w-5 b-5 | m-1
! I say yes, yes, yes! I gave them your spoons, your wood and your bread. Am I a good king? | Hooray! Then I go on! There is still a horse! | But everybody was so happy! Do I have to take it all back?
> yes 1 | m4 | You told Little King Rufus to say yes to everybody. The nursery eats with your silver spoons, and loves him.
> no 1 | m2 | You told Little King Rufus not to say only yes. He asked for his things back, and found a new friend.

// ---- Barney Elbow stands in front of somebody who was first. "+" at the beginning of a bubble: the other one speaks
# barney-baker | both | g30 m-4 | m3 b3
< I am Barney Elbow! I am next! | + (cross) No! I was first. I have waited since breakfast! | I have strong elbows. That is why I am first.
! I am in a hurry, and I pay for it. May I go first? | Ha! Elbows are better than waiting! | Thank you, King! Here, I have baked something for you.
* Barney first | To the end!
@ You let me go first. I liked that. | You sent me to the end of the queue. That was new for me.
> yes 0 | - | Barney pays. The baker's wife goes home and tells the whole street about it.
> no 0 | - | Barney has to go to the end of the queue. Everybody makes room for him, very slowly.
# barney-doctor | trap | g40 | m2
< Barney again! Out of my way! | + (shake) Please! I must speak to the King. A child in our street is ill! | Everybody says that!
! I only want to show my new coat, and I pay for it. May I go first? | Look! It has two pockets! No, wait. Three! | Thank you! I need only one word from you: yes?
* Barney first | To the end!
@ You let me go first with my new coat. | You sent me to the end. The ill child was first. You were right.
> yes 1 | m-7 p-1 | You let Barney Elbow go first. The nurse waited too long, and the family of the ill child has moved away.
> no 1 | m5 | You let the nurse go first. She got her medicine. The child is well again, and throws snowballs at Barney.
# barney-twin | both | m2 | w4
< Barney Elbow. This time I really was first! | + (hop) I am Bonny Elbow, his sister! Now I am first! | You see? She does it, too!
! My sister pushed me away! That is my trick! May I go first today? | For once I was right! It feels so good! | Ha! Little brothers stand behind!
* Barney first | The sister!
@ You let me go before my sister. | You let my sister go before me. She still laughs.
> yes 0 | b3 | Bonny is so surprised that she drops her basket. It has cheese in it.
> no 0 | - | Bonny pays for her place with wood. She had it in her sleeves.
# barney-late | gift | m2 | -
< It is me, Barney. I stood at the end, as you said. | (nod) An old man gave me half of his apple there. Nobody ever did that.
! I want to say sorry to him and to the others. May I carry their bags home? | Then I begin with the heaviest one! | No? Then I just say sorry. That is harder.
* Do that | Go home
> yes 1 | m4 g20 | You sent Barney Elbow to the end of the queue. He came back and carried bags for everybody. They like him now.
> no 0 | m1 | Barney says sorry to everybody in the queue. He says it to the hen, too.

// ---- The Long Ambassador is two children in one coat. "&" at the beginning of a bubble: the belly speaks, and it does not lie
# long-treaty | both | g-60 | -
< Good day! I am the Long Ambassador. I come from far away. I am a grown man! | & I am hungry! And you are standing on my hand!
! My king needs gold for his great ships. Will you help us? | So much! I mean: my king thanks you. Quickly, legs, go! | A pity! I mean... stop it down there!
@ You helped me with my great ships. | You did not help me with my great ships.
> yes 1 | m2 | You gave gold to the Long Ambassador. He was two children in one coat. They bought all the sweets in town.
> no 0 | m2 | The coat opens. Two children fall out! The whole hall laughs, and they laugh, too.
# long-war | both | b-3 m2 | m-1
< It is me again, the Long Ambassador. I have grown a little. | & He has not! I stand on a box now!
! My king is very angry. Give us nothing, or there will be war! Do you give us something all the same? | You are not afraid? Oh. Thank you! | Then there is war! After lunch!
* Give them bread | Nothing
@ You gave us bread, and there was no war. | You gave us nothing, so we had a war. We lost it.
> yes 2 | m4 w3 | You gave bread to the two children in the coat. They brought you wood for it, on a very small cart.
> no 1 | b-2 | You gave the Long Ambassador nothing. Two children threw snowballs at your kitchen. One hit the soup.
# long-home | ask | g-20 b-3 | m-1
< Good evening. I am the Long Ambassador, and I travel alone. | & It is dark, and we want to go home. We do not know the way.
! I do not need any help. But perhaps your guard wants to walk with me? | Good! I hold his hand. Only so that HE is not afraid. | Fine! I am not afraid. I am very tall.
* Go with them | No
@ Your guard brought us home. | You did not send your guard. We found the way in the morning.
> yes 1 | g60 m5 | You sent your guard with the two children in the coat. Their mother cried, laughed, and sent you a gift.
> no 1 | m-6 | You sent the two children in the coat away in the dark. The whole town looked for them until morning.
# long-tax | both | b-2 | -
< I am the Long Ambassador. I am here because of the taxes. | & We are here because of the smell. It smells of cake!
! Kings must pay a cake tax. Will you pay it? | Thank you! I need two receipts. I mean one! | Then I write a very angry letter! How do you write angry?
* Pay the tax | No
@ You paid the cake tax. | You did not pay the cake tax.
> yes 1 | m4 | You paid the cake tax to the two children in the coat. Now all the children ask when the next tax is.
> no 1 | b-1 m1 | You did not pay the cake tax. The cook missed a cake in the evening. A very long coat stood behind the door.

// ---- Double Dora. As long as her box shines and rattles there is something in it
# dora-box | risk | - | g20
< (hop) I am Double Dora! You are my guest number one thousand, so you have won some gold! | It is in my little box. Look at it. Listen to it.
! You can take the gold now. Or I shake the box, and it becomes double, or nothing. Shall I shake it? | Shake, shake, shake! It is double now! | Here is your gold. Nobody stops so early!
* Shake it! | I take it
@ You played with me until the end. | You took your gold from my box and stopped.
> no 0 | - | You take your gold. Dora looks into her box and begins again.
# dora-again | risk | - | g20
< I have put new gold into my little box. Look at it. Listen to it.
! You can take the gold now. Or I shake the box, and it becomes double, or nothing. Shall I shake it? | Shake, shake, shake! It is double now! | Here is your gold. So careful!
* Shake it! | I take it
@ You played with me until the end. | You took your gold from my box and stopped.
> no 0 | - | You take your gold. Dora looks into her box and begins again.
# dora-any+2 | risk | - | g40
! It is double now! Take it, or shake again for double or nothing. Shall I shake it? | Shake, shake, shake! Double again! | Here is your gold! You have good ears.
# dora-any+3 | risk | - | g80
! That is a lot of gold for such a little box! Take it, or double or nothing. Shall I shake it? | Shake, shake, shake! I do not believe it! Double again! | Here is all your gold! My box is so light now!
# dora-any+4 | risk | - | g160
! Nobody ever had so much in my box! Take it, or double or nothing. Shall I shake it? | Shake, shake... | All of it! You are the first who listened to my box!
# dora-any+lost | risk | m-3 | -
! | Shake, shake... oh. Nothing. It did not rattle any more. Did you not hear it? |
> yes 0 | g-10 | The box is empty. Dora takes a little gold from you, for a new one.
`);
