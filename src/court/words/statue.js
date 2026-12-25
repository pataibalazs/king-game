// Everything that is said in "The statue under the cloth": Magda Chisel makes a statue of the king and asks him one thing after the
// other. Who comes when is in court/statue.js, how the statue looks is in court/statue-looks.js. Rows as in court/weights.js and court/talk.js.
COURT_TEXTS.push(`
// ---- Magda and her questions
# special:statue:hand | ask | - | -
! Your statue needs a hand. Shall it hold a sword? If not, I give him a flower. | Good. Swords are easy. They are straight. | A flower! That is hard. I love hard things.
> yes 1 | g5 | You wanted a sword for your statue. An old knight liked that, and he paid Magda for a sharper one.
> no 1 | b1 | You wanted a flower for your statue, and no sword. The gardeners cheered and sent you a bread with seeds.
# special:statue:head | ask | - | -
! Shall your statue wear your crown? If not, he wears your night cap. | The crown. Good. I will count the points twice. | The night cap! No king was ever so honest.
> yes 1 | g-5 | You wanted the crown on your statue. Magda dropped your real one, and a point had to be made anew.
> no 1 | w2 | You wanted the night cap on your statue. Your woodcutters like it so much that they work in theirs.
# special:statue:side | ask | - | -
! Somebody must stand beside him. Shall it be a dog? If not, it is your advisor. | A dog! He only has to sit. He can do that. | Your advisor. I will leave out half of the papers.
> yes 1 | b-1 m1 | You wanted a dog beside your statue. He sat very still for Magda, but only for bread.
> no 1 | g5 | You wanted your advisor beside your statue. He is so proud that he found a lost coin in his own books.
# special:statue:nose | ask | - | -
! Now the nose. Shall I make it just as it is? If not, I make it a little smaller. | Just as it is. I need more stone, sir. | A little smaller. Nobody will ever hear of it.
> yes 1 | g5 m1 | You wanted your real nose on your statue. People like an honest king, and one of them paid an old debt.
> no 1 | w1 | You wanted a smaller nose on your statue. The rest of the nose now sharpens all the axes in town.
# special:statue:ground | ask | - | -
! What is under his feet? Shall he stand on books? If not, he stands on a small dragon. | Books. Then he is wise up to the ankles. | A dragon! He may bite the shoe a little.
> yes 1 | w-1 m1 | You wanted books under your statue. The school lent all of theirs. The children thank you, the stove does not.
> no 1 | w2 | You wanted a dragon under your statue. A real one came to look, felt proud, and left you some wood.
# special:statue:smile | ask | - | -
! Now the face of your statue. Shall he smile? If not, he looks as you do on Mondays. | He smiles. I will practise it at home. | Mondays. I know that face. We all know it.
> yes 1 | b1 | You wanted your statue to smile. Magda practised it on the baker. He was so moved that he sent a loaf.
> no 1 | g5 | You did not want your statue to smile. Magda showed the drawing in town, and two debtors paid at once.
# special:statue:gold | tempt | - | -
! Until now he is only clay. Shall he be made of gold? If not, I have two other ideas. | Gold! I will need gloves. And a guard for the gloves. | Very wise. On gold one sees every finger.
> yes 1 | g-30 | You wanted your statue made of gold. Magda came with a cart, and your treasury is a bit lighter.
> no 1 | g5 m1 | You did not want a golden statue. People heard of it, and one of them brought back a borrowed coin.
# special:statue:stone | ask | - | -
! The statue can be stone, or the baker and I bake him. Shall it be stone? If not, it is bread. | Stone. Then he will stand there longer than all of us. | Bread! I have never carved anything with a crust!
> yes 1 | w-1 | You wanted a statue of stone. The cart broke under it, and Magda made a new wheel from your wood.
> no 1 | b-2 | You wanted a statue of bread. The oven was hot for two nights, and your bread went into his legs.
# special:statue:solid | tempt | - | -
! Shall the statue be gold all the way through? If not, he is hollow, and we save a lot. | All the way! Then he is heavy, and so is my bill. | Hollow. If one knocks, he says bong. I like that.
> yes 1 | w-3 | You wanted solid gold. The floor of the hall said crack, and it got new beams from your wood.
> no 1 | g15 | You wanted your statue hollow. Magda brought back what was left. She knocks at him every morning. Bong.

// ---- what others think of it
# special:statue:pigeons | ask | - | -
! The pigeons will sit on your statue anyway. May he have a wide hat, so that they have room? | They nod! They always nod, but now they mean it. | Then they will sit on the nose. I have warned you.
> yes 1 | b1 | You gave your statue a wide hat for the pigeons of Sefton. They were so glad that they left you an egg cake.
> no 1 | b-1 | You gave the pigeons of Sefton no hat. They sit in your bread store now and talk about it.
# special:statue:pedestal | ask | - | -
! The block under him is far too high. Every hand of stone costs money. May I make it lower? | Lower! What a beautiful small number! | High, then. I will write a sad letter about it.
> yes 1 | g5 | You let Tilman make the block lower. He carried the money back to you himself, and he hummed.
> no 1 | g-5 | You kept the high block. Tilman wrote so many letters about it that you had to buy paper.
# special:statue:belly | ask | - | -
! Your statue is so thin under that cloth! People will think that I cannot cook. May he have a round belly? | A belly! Now he looks like Sunday! | Thin, then. I will cry into the soup.
> yes 1 | b1 | You gave your statue a round belly, as Dorit wished. She was so happy that she baked one bread more.
> no 1 | b-1 | You kept your statue thin. Dorit cooks twice as much now, so that you do not look like him.

// ---- the cloth
# special:statue:unveil | ask | - | -
! The statue is ready. Everybody has come to look. Will you pull the rope yourself? | On three, sir. One. Two. Oh, never mind! | Then I pull it. I have waited for this for weeks!
> yes 1 | g25 b3 m3 | You pulled the rope yourself. The whole town came to look, and everybody left something under your statue.
> no 1 | g25 w3 m3 | You let Magda pull the rope. She told the whole land about it, and people came from far away.

// ---- later
# special:statue:crumbs | ask | - | -
! The birds and the poor have eaten half of your statue. Shall we bake him new arms? | He will be warm in the middle again! | Then he is soon very small. But everybody is full.
> yes 1 | b-3 m2 | You let Magda bake new arms for your statue. The poor thank you. The left one had raisins.
> no 1 | b2 m-1 | You baked no new arms for your statue. The last big piece came back to your own table. It was the knee.
# special:statue:thieves | ask | - | -
! Somebody scratches your golden statue at night. An ear is gone. May I put a bell round his neck? | Now he rings when somebody touches him. Like a cow! | Then we count him every morning. What is left of him.
> yes 1 | g10 | You let Magda put a bell on your golden statue. It rang at once. The thief gave the ear back, and his hat.
> no 1 | g-10 | You wanted no bell on your golden statue. The other ear is gone, too. Now he hears nothing at all.
# special:statue:nest | ask | - | -
! A robin has built a nest on your statue. She is very small, and very angry. May she stay? | She says thank you. It sounds like scolding. | I will carry the nest outside. I will need a helmet.
> yes 1 | m2 b1 | You let the robin stay on your statue. Children come to look at the eggs, and their mothers bring bread.
> no 1 | b-1 | You did not let the robin stay. She has moved into your bread store, and she is still angry.
`);

TALK_TEXTS.push(`
special:statue:hand > I am Magda Chisel. I make a statue of you. | (nod) It stands there, under the cloth. Do not look. It has no arms yet.
special:statue:head > It is Magda, with the statue. The hand is finished. | It looks like a hand. I was surprised, too.
special:statue:side > It is Magda, with the statue. He looks lonely up there. | (shake) I have talked to him, but that is not enough.
special:statue:nose > It is Magda, with the statue. I must ask you something. | (cross) It is about a part of you. The front part.
special:statue:ground > It is Magda, with the statue. He cannot stand on air. | (nod) I have tried it. We have a hole in the floor now.
special:statue:smile > It is Magda, with the statue. Please hold still. | (hop) Now look at me as you look at your subjects.
special:statue:gold > It is Magda, with the statue. The clay is ready. | (nod) Now we talk about the big thing.
special:statue:stone > It is Magda, with the statue. No gold, you said. | (nod) I have two ideas. One of them smells good.
special:statue:solid > It is Magda, with the golden statue. | (nod) I have one more small question about something heavy.
special:statue:pigeons > I am Sefton. I feed the pigeons on your roof. | (nod) They have heard of the statue. They have a wish.
special:statue:pedestal > I am Tilman from the tax office. I have measured something. | (cross) I have measured it twice, because I did not believe it.
special:statue:belly > I am Dorit from your kitchen. I have looked under the cloth. | (cross) Only for a moment. It was enough.
special:statue:unveil > (hop) It is Magda! Do you hear the people? | (nod) I have washed him behind the ears.
special:statue:crumbs > It is Magda. I have come to see your statue of bread. | (shake) There is not much to see any more.
special:statue:thieves > It is Magda. I have counted the ears of your statue. | (cross) I did not have to count for long.
special:statue:nest > It is Magda. Somebody new lives on your statue. | (hop) Psst. She is asleep.

town:statue-nose > I have seen your statue, sir. (nod) The nose came round the corner first.
town:statue-small > Your statue has such a small nose. My wife asked who it is.
town:statue-flower > Your statue holds a flower. My husband has brought me one, too. After thirty years!
town:statue-sword > I was at your statue, sir. The sword points at my house. Have I done something?
town:statue-cap > Your statue wears a night cap. (nod) Now I know that kings sleep, too.
town:statue-smile > Your statue smiled at me. I smiled back. We did that all afternoon.
town:statue-monday > Your statue looks at me as my mother does. I have washed my hands at once.
town:statue-dog > (hop) My children love the stone dog beside your statue. They have named him Rock.
town:statue-advisor > Your advisor stands beside your statue. He stands beside the other one, too. All day.
town:statue-dragon > Is the dragon under your statue real? My boy asked it. It did not say no.
town:statue-books > Your statue stands on books. (nod) At last somebody uses them.
town:statue-hat > I stood under the hat of your statue when it rained. There were nine of us, and the pigeons.
town:statue-belly > Your statue has a belly. (nod) A king whom one can trust.
town:statue-bread > Your statue is very good, sir. I had a piece of the elbow.
town:statue-gold > Your golden statue shines into my window. (cross) I wear a hat in bed now.
town:statue-bong > (hop) I knocked at your golden statue. It said bong. I will come again tomorrow.
`);

const STATUE_WORDS = {
  title: 'The Statue under the Cloth',
  // The two buttons of each visit.
  buttons: {
    hand: { yes: 'A sword', no: 'A flower' }, head: { yes: 'The crown', no: 'The night cap' }, side: { yes: 'A dog', no: 'My advisor' }, nose: { yes: 'As it is', no: 'Smaller' },
    ground: { yes: 'Books', no: 'A dragon' }, smile: { yes: 'He smiles', no: 'Like Mondays' }, gold: { yes: 'Gold', no: 'No gold' }, stone: { yes: 'Stone', no: 'Bread' }, solid: { yes: 'Solid', no: 'Hollow' },
    pigeons: { yes: 'A wide hat', no: 'No hat' }, pedestal: { yes: 'Lower', no: 'It stays high' }, belly: { yes: 'A belly', no: 'He stays thin' }, unveil: { yes: 'I pull it', no: 'You pull it' },
    crumbs: { yes: 'Bake them', no: 'No new arms' }, thieves: { yes: 'A bell', no: 'No bell' }, nest: { yes: 'She stays', no: 'Out with her' },
  },
  // On the ribbon after an answer.
  told: {
    hand: { yes: 'The arm under the cloth is long and pointed now.', no: 'Something with petals grows under the cloth.' },
    head: { yes: 'The cloth has small points on its top now.', no: 'The cloth hangs down on one side at the top now.' },
    side: { yes: 'Something small sits under the cloth, beside him.', no: 'Somebody thin stands under the cloth, beside him.' },
    nose: { yes: 'The cloth has a bump in the middle. It is not a small one.', no: 'The cloth is flat in the middle now. Nobody says a word.' },
    ground: { yes: 'The cloth has square corners at the bottom now.', no: 'The cloth has a tail at the bottom now.' },
    smile: { yes: 'One cannot see it, but the cloth looks happier.', no: 'One cannot see it, but the cloth looks at you like a Monday.' },
    gold: { yes: 'The cloth shines a little at the edge.', no: 'The clay under the cloth takes a deep breath.' },
    stone: { yes: 'The floor creaks. He is made of stone.', no: 'The whole hall smells of fresh bread.' },
    solid: { yes: 'The floor bends. He is solid gold.', no: 'Somebody has knocked at the cloth. Bong.' },
    pigeons: { yes: 'The cloth is very wide at the top now.', no: 'A pigeon sits on the cloth and looks at you.' },
    pedestal: { yes: 'The cloth is shorter now.', no: 'The cloth stays as high as it is.' },
    belly: { yes: 'The cloth is rounder now.', no: 'The cloth stays thin.' },
    unveil: { yes: 'You pull the rope. The cloth falls.', no: 'Magda pulls the rope. The cloth falls.' },
    crumbs: { yes: 'Your statue has two arms again. They are still warm.', no: 'Your statue will be a small one soon.' },
    thieves: { yes: 'Your statue wears a bell round its neck.', no: 'Your statue stands there without a bell.' },
    nest: { yes: 'The robin stays. She looks at you crossly.', no: 'The robin moves out. She takes everything with her.' },
  },
  // The plate under the statue: the two answers that say most about him, and what he is made of.
  plate: {
    smile: { yes: 'He smiled. We do not know why.', no: 'He looked at us. We went home.' },
    nose: { yes: 'The nose is real.', no: 'He was kinder than his nose. We were asked to say this.' },
    head: { yes: 'He never took it off.', no: 'He ruled best when he slept.' },
    hand: { yes: 'He had a sword. It was mostly for cheese.', no: 'He could have had a sword. He took a flower.' },
    side: { yes: 'The dog had the last word.', no: 'His advisor told him so.' },
    ground: { yes: 'He stood on books, and he read two of them.', no: 'He and the dragon had talked about it.' },
    stone: 'Please do not lean on him.', bread: 'Please do not eat the king.', gold: 'Please count him before you leave.',
  },
  // What the statue does on some evenings: { material: [[change, line], ...] }.
  evenings: {
    stone: [['g5', 'Somebody rubbed the foot of your statue for luck, and put a coin there.'], ['b1', 'A family had supper under your statue and left you a piece.'], ['g5', 'Two travellers came only to see your statue. They paid for a drawing of it.']],
    bread: [['b1', 'The poor had an ear of your statue for supper. They sent back the crust.'], ['m1', 'The birds ate the shoulder of your statue. They sang about it.'], ['b1', 'Your statue was a bit too big on the left. Now it is not, and you have toast.']],
    gold: [['g10', 'People paid to see your golden statue. One of them had a very small saw with him.'], ['g-5', 'Your golden statue has a finger less. Somebody walked out with one hand in his pocket.'], ['g10', 'A trader polished your golden statue all day, and he paid for it.']],
  },
  keepsakes: {
    stone: { name: 'The King in Stone', about: 'He stands by the wall and never sits down. He is better at that than you.', news: 'Somebody put a coin at the feet of your statue.' },
    bread: { name: 'The King of Bread', about: 'He gets smaller every day, and nobody goes home hungry.', news: 'Some of your bread statue was left over this morning.' },
    gold: { name: 'The Golden King', about: 'He shines so much that thieves need no lamp.', news: 'Somebody paid to stand beside your golden statue.' },
  },
};
