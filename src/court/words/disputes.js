// Each pair has a case, a visit from either loser and sometimes a joint offer.
// An answer holds its change, the speaker's reply and what the hall sees.
const DISPUTES = (() => {
  const cases = [];
  function verdict(key, [yes, thanks, won], [no, sorry, lost]) {
    COURT_TEXTS.push('# special:quarrel:' + key + ' | both | ' + yes + ' | ' + no);
    return { thanks, sorry, change: readChange(yes), changeIfRefused: readChange(no), news: { yes: won, no: lost } };
  }
  function turns(lines, acts) {
    return lines.map((words, i) => ({
      side: i % 2 ? 'right' : 'left', words, act: acts[i], ...(i >= lines.length - 2 && { to: 'king' }),
    }));
  }
  function dispute(id, [left, right], [yes, no], [first, second], lines, acts, won, lost, leftVisit, rightVisit, together) {
    function visit(side, [memory, words, agree, refuse]) {
      const key = 'f:' + id + ':' + side;
      TALK_TEXTS.push('special:quarrel:' + key + ' > ' + memory);
      return { words, ...verdict(key, agree, refuse) };
    }
    const entry = {
      id, left, right, answers: { yes, no }, traits: { left: first, right: second },
      loserMood: 'sad', leaveStyle: 'winner-first', dialogue: turns(lines, acts), ...verdict('q:' + id, won, lost),
      followUps: { left: visit('left', leftVisit), right: visit('right', rightVisit) },
    };
    if (together) {
      const [memory, words, agree, refuse] = together;
      entry.reunion = { dialogue: turns([memory, words], ['nod', 'hop']), answers: { yes: 'Go ahead', no: 'Leave it' }, ...verdict('r:' + id, agree, refuse) };
    }
    cases.push(entry);
  }

  dispute('mill-key', ['old-martin', 'poppy'], ['Sell the mill', 'Keep it'], ['stubborn', 'clever'], [
    "I want to sell our mill. My hands can't turn the wheel any more.",
    'Father, give me the key. I can grind the flour for my shop.',
    'And bake at night? I tried that. I fell asleep in the flour.',
    'I remember. You came home with white hair. I thought you had got old.',
    'Let me sell it, sire. The buyer will pay you a fee. We can buy flour.',
    'Help me mend the wheel with your wood. I can bake for the whole town.',
  ], ['shake', 'cross', 'nod', 'nod', 'shake', 'nod'],
  ['g80 b-6', 'I shall sleep till the second bell. I have never heard it.', 'Martin sold the mill. The new owner charges for flour.'],
  ['w-9 b10', 'Here, Father. You can still turn the key.', 'Poppy used the wood to mend the wheel. The ovens are full.'],
  ['You gave Poppy the mill. I miss the sound of the wheel.', 'May I have wood for a bench beside it?', ['w-4 m3', 'I can hear every grain.', 'Martin shares his bench with the tired bakers.'], ['g20 m-1', 'I sold my tools. Here is the tax.', 'Martin sold his tools and went home early.']],
  ['You let Father sell our mill. Flour costs so much now.', 'Will you pay for flour so I can bake for the school?', ['g-40 b8', 'I shall cut the crusts into letters.', 'Poppy baked the whole alphabet for lunch.'], ['b-4 m2', 'Then we shall share the school supper.', 'Poppy shared the school supper with the hungry little ones.']],
  ['We came about our mill. Father and I bake together now.', 'Will you lend us the kitchen at night to bake for the morning carts?', ['w-4 g50', 'Wake me if my hair goes white again.', 'The first cart paid for warm rolls before dawn.'], ['b3 m-1', 'Have the dough. We need some sleep.', 'Poppy left her dough with the cook.']]);

  dispute('last-elm', ['ben', 'hazel'], ['Cut the elm', 'Keep the elm'], ['loud', 'stubborn'], [
    'The town bridge broke! I need that elm for a new beam!',
    'Softly. The roots hold the river bank together.',
    'The ferry costs a fortune. Let me cut the elm and put the toll in your chest.',
    'Save the tree. Pay the ferry until the river falls. The fields will be safe.',
  ], ['glare', 'nod', 'shake', 'cross'],
  ['g70 b-6', 'A beam that long! I can walk to work on it!', 'Ben fixed the bridge. The river took the edge of a field.'],
  ['g-50 b8', 'Listen. Those are dry feet in the wheat.', 'Hazel saved the crop. The crown paid the ferryman.'],
  ['You saved the elm. I still have a broken bridge.', 'May I use your planks to build a footbridge?', ['w-6 g40', 'One at a time! That includes the horse!', 'Ben took a toll for each foot.'], ['g-20 m1', 'The ferry has seats now.', 'The ferry bill came in with a free ride for the king.']],
  ['You let Ben cut the elm. The bank is slipping.', 'Will you pay me to plant willows along the river?', ['g-30 b6', 'They drink with both feet.', 'Hazel planted willows to protect the barley.'], ['w5 b-4', 'I saved the roots for fuel.', 'Hazel brought the roots home. Another field went under.']],
  ['We asked you about the elm. We found its seeds in my tool bag.', 'May we plant a wood for the town on your pasture?', ['b-4 m5', 'The first tree is called Ben.', 'The pasture became a wood. The cows had to share a field.'], ['g30 m-1', 'We sold the seeds at the fair.', 'The town sold its elm seeds to the next village.']]);

  dispute('old-debt', ['marrow', 'marla'], ['Give him time', 'Pay her now'], ['stubborn', 'clever'], [
    'I owe Marla money for my boots, Majesty. I need till spring to pay.',
    'My oldest friend. He knows I need that money to keep my stall.',
    'I can sell my coat. It still has all its buttons.',
    'I sewed them on. I know what that coat is worth.',
    'Please cover her rent till spring. I can stand guard for you.',
    'Make him pay today. I can bring in food. Find him a place by the fire.',
  ], ['nod', 'nod', 'shake', 'nod', 'cross', 'nod'],
  ['g-50 m5', 'I shall stand at the cold end of the gate.', 'Marrow kept his coat. The crown paid the rent on the stall.'],
  ['b9 w-5', 'Paid in full. I wish he had kept a button.', 'Marla bought food. The guard lit a fire for Marrow.'],
  ['You made me pay Marla. I sold my coat.', 'May I take the night watch indoors and mend boots for pay?', ['g-30 m4', 'Even the left boots. I remember how.', 'Marrow mended every boot in the guard room.'], ['w-3 m1', 'Then I shall sit closer to the fire.', 'The guard put more wood on the fire for Marrow.']],
  ['You gave Marrow till spring. He comes by every day to say sorry.', 'May I hire him to carry sacks from your store?', ['b-4 g40', 'I shall pay him first.', 'Marla sold the grain and paid the crown its share.'], ['g-20 m1', 'Then I need a porter from the town.', 'The town sent a porter and a bill.']],
  ['We came about my debt. Marla has a job for me now.', 'Will you give us wood for a boot stall by the gate?', ['w-6 g50', 'Two old friends. One good pair.', 'Marrow and Marla sold warm boots to the whole watch.'], ['b4 m-1', 'We shall stick to selling apples.', 'Marla sent the last apples to the kitchen.']]);

  dispute('wolf-path', ['grey-ear', 'mira'], ['Open the path', 'Shut the gate'], ['small', 'stubborn'], [
    'I need the path through the sheep field. My cubs are across the stream.',
    'He scattered my flock last night. I want that gate shut.',
    'I ran. They ran. I was late.',
    'I counted till dawn. Every sheep came home. None would sleep.',
    'Open the path. I will chase the boars out of your wheat.',
    'Give me wood to shut the gate. The sheep will give milk again.',
  ], ['cross', 'nod', 'glare', 'nod', 'shake', 'nod'],
  ['b8 m-3', 'My little ones can smell me coming.', 'Grey Ear saved the wheat. Mira had another long night.'],
  ['w-6 b7', 'Hush now. Even the bell is asleep.', 'Mira shut the new gate. There is cheese again.'],
  ['You shut the sheep gate. I have to swim to my cubs.', 'Will you give me wood for a raft?', ['w-5 m4', 'Dry paws! My cubs hardly knew me.', 'Grey Ear ferried his cubs home on a raft.'], ['b-3 m1', 'I can swim. I eat on the way.', 'Grey Ear caught the fish meant for supper.']],
  ['You opened the path for Grey Ear. My flock still runs.', 'Will you pay for bells so I can find the lambs?', ['g-30 b6', 'There is a little tune in every hedge.', 'Mira found the missing lambs in time for milking.'], ['b-4 m1', 'I can call them with crusts.', 'Mira fed the flock from the royal bread basket.']],
  ['We came about the sheep path. We tried walking it together.', 'Grey Ear can lead the flock. Will you feed him for the work?', ['b-5 m6', 'He counts them too. He is faster.', 'Grey Ear brought every sheep home. One rode on his back.'], ['g-20 m2', 'I shall hire a dog. A quiet one.', 'Mira hired a dog who knew the path.']]);

  dispute('song-fee', ['robin', 'dame-tally-coffers'], ['By the song', 'By the verse'], ['loud', 'clever'], [
    'Pay me by the song. The short ones take as long!',
    'I counted. His last song had two words.',
    'Pay me well for a little tune. The farmers can sing it in the fields by noon.',
    'Pay by the verse. It saves money. The farmers can learn the long ones in winter.',
  ], ['cross', 'shake', 'hop', 'glare'],
  ['g-40 b7', 'My song is short. Report to court!', 'The field hands sang in time and finished the harvest early.'],
  ['g30 m-2', 'One verse. One bill. Done.', 'Dame Tally saved on songs. Robin sang the same verse all day.'],
  ['You paid by the verse. I have written quite a few.', 'Will you buy my song to teach the children to count?', ['g-30 m4', 'One, two, tie my shoe!', 'The children counted all the way home.'], ['g20 m-1', 'A sailor bought the lot.', 'Robin sold the song to a captain and paid his tax.']],
  ['You pay by the song. Now every line is a song.', 'May I sell tickets to hear the whole set?', ['g40 m-2', 'Seven songs. Eight with the cough.', 'Dame Tally charged for every tune.'], ['g-20 m2', 'I counted the smiles instead.', 'The town paid Robin for a free show.']]);

  dispute('night-bell', ['alfred-dongworth', 'sefa-lullaby'], ['Ring at dawn', 'Let them sleep'], ['loud', 'small'], [
    'DAWN! My bell wakes the bakers. Let me ring it!',
    'Please. I just got the babies to sleep.',
    'No bell, no hot rolls! I need a new rope, sire!',
    'Keep the bell still. We can eat cold rolls for once.',
  ], ['cross', 'nod', 'shake', 'glare'],
  ['g-30 b7', 'UP YOU GET!', 'Alfred rang the bell. The bakers beat the sun to work.'],
  ['b-4 m4', 'Hear that? Neither do I.', 'The babies slept. The guards shared yesterday\'s rolls.'],
  ['You stopped my dawn bell. The bakers keep sleeping in.', 'Will you pay me to knock on their doors?', ['g-20 b5', 'KNOCK KNOCK!', 'Alfred woke the bakers and a street of cats.'], ['b-3 m2', 'I shall wear slippers.', 'The street slept late and missed breakfast.']],
  ['You let Alfred ring at dawn. The babies ring back.', 'May I have wood for shutters?', ['w-4 m3', 'Softly with that hammer.', 'Sefa shut the noise out.'], ['g-20 m1', 'Then I shall sing twice as long.', 'The nursery paid Sefa to stay till noon.']]);

  dispute('first-bucket', ['doug-deepwell', 'bruna-the-blacksmith'], ['Water the beds', 'Cool the iron'], ['stubborn', 'loud'], [
    'The well is low. I keep the first water for the beans.',
    'I need it for hot iron! A red plough burns the field!',
    'Water my beans, sire. You can pay to bring iron tools from town.',
    'Cool my tools! I can sell them today. We can spare the beans.',
  ], ['glare', 'nod', 'shake', 'cross'],
  ['g-40 b8', 'Down goes the bucket. Up comes supper.', 'Doug watered the beans. The town bought tools elsewhere.'],
  ['g60 b-5', 'Hiss! Music to my ears!', 'Bruna sold her tools. The beans dried on the stalk.'],
  ['You gave Bruna the water. My beans dried up.', 'May I take seed from your stores for a late crop?', ['b-4 m3', 'I found a damp spot.', 'Doug planted again. The gardeners came to help.'], ['g20 m-1', 'Dry beans rattle nicely.', 'Doug sold bean rattles at the market.']],
  ['You gave the beans my water. My iron stayed hot.', 'Will you pay me to heat the bathhouse with it?', ['g-20 w6', 'Steam up!', 'Bruna heated the baths without a fire.'], ['w-3 m1', 'Then light the fire as usual.', 'The bathhouse burnt the last dry sticks.']]);

  dispute('window-seat', ['professor-hoot', 'paloma-daub'], ['Shade for Hoot', 'Light for art'], ['clever', 'loud'], [
    'Who shut the shutters? I did. I teach owls here by day.',
    'Open them! I paint here. My blue sea has come out green!',
    'Who needs a dark room? My pupils. Give us wood to cover the glass.',
    'Leave me the light. I can sell the view. The owls can move upstairs.',
  ], ['cross', 'shake', 'nod', 'glare'],
  ['w-4 m4', 'Who passed the test? Everyone.', 'The young owls learnt to read in the dark.'],
  ['g50 m-2', 'Blue! I knew I had some!', 'Paloma sold the view. The owls had to share the attic.'],
  ['You gave Paloma the window. We study in the attic now.', 'Will you give us wood for desks?', ['w-4 m3', 'Who made that scratch? Oh. My claws.', 'The owls carved their names on the new desks.'], ['g20 m-1', 'We rented the attic to bats.', 'The bats paid rent. The owls sat outside.']],
  ['You shut my shutters for the owls. I paint in the street now.', 'Will you buy a picture of your castle in the rain?', ['g-20 m3', 'Careful. The rain is real.', 'Paloma hung her wet painting by the fire.'], ['g20 m-1', 'I shall sell it to a sailor.', 'The sailor paid for a picture of solid ground.']]);

  dispute('lost-letter', ['caspar-corkwell', 'prudence-tattle'], ['Keep it shut', 'Read it'], ['stubborn', 'clever'], [
    'A letter came with no name. It must stay shut. Those are the rules.',
    'I heard a jingle. Someone has sent money home.',
    'Pay me to find the sender. A seal is a promise.',
    'Let me read the name inside. We can collect the postage today.',
  ], ['shake', 'cross', 'nod', 'hop'],
  ['g-30 m4', 'Seal safe. Off I go.', 'Caspar took the sealed letter back along his route.'],
  ['g40 m-2', 'A name! And a very warm kiss.', 'Prudence found the right house. The whole street heard the letter.'],
  ['You let Prudence open the letter. Nobody trusts my bag now.', 'Will you buy me a lock for the post bag?', ['g-30 m4', 'Key safe. Bag safe.', 'Caspar locked the letters away. The post came back.'], ['g-10 m1', 'I shall walk each letter home.', 'Caspar wore out his boots on the extra trips.']],
  ['You kept the letter shut. I found the sender by the sound.', 'Will you pay me to sort the other lost letters?', ['g-30 m3', 'I can hear a birthday coming.', 'Prudence matched three letters to a birthday girl.'], ['g20 m-1', 'I heard a late tax bill too.', 'Prudence led the clerk to a late payer.']]);

  dispute('red-yarn', ['granny-purl', 'hattie-brimble'], ['Warm socks', 'Fine hats'], ['stubborn', 'clever'], [
    'That red wool is for the guards. Feel their toes, dear.',
    'I ordered it for my hats. The fair starts today!',
    'Buy the wool for socks. A warm guard stays at his post.',
    'Let me make hats. Visitors will pay well. The guards can stamp their feet.',
  ], ['shake', 'nod', 'cross', 'glare'],
  ['g-40 m5', 'Toes in, dears.', 'Granny knitted socks for the watch. Nobody stamped all night.'],
  ['g60 w-4', 'A red hat goes with everything!', 'The hats sold out. The guards kept a fire going.'],
  ['You gave Hattie the wool. The guards are still cold.', 'May I use your firewood to warm the guard room?', ['w-5 m4', 'Now we can knit in here.', 'Granny warmed the guard room.'], ['b-3 m1', 'Hot soup will do, dear.', 'Granny shared the kitchen soup with the watch.']],
  ['You gave Granny the wool. I sold no hats at the fair.', 'May I trim my old hats with wheat from your store?', ['b-4 g40', 'Very smart. Mind the hens.', 'Hattie sold the wheat hats to scarecrows.'], ['g20 m-1', 'Plain hats it is.', 'Hattie sold her old hats at half price and paid the tax.']]);

  dispute('apple-cart', ['abena-appleby', 'hilda-ciderpress'], ['Eat them', 'Press them'], ['small', 'loud'], [
    'I picked these apples for the school. They are sweet enough to eat.',
    'They are soft! Get them to my press before the wasps do!',
    'Pay for a fast cart. The children can have them at lunch.',
    'Send them to my press. We can sell the juice. Give the school bread.',
  ], ['shake', 'cross', 'glare', 'hop'],
  ['g-30 b6', 'I saved the roundest for the smallest.', 'Abena fed the school. The cart came back full of cores.'],
  ['g50 b-4', 'Press down! Mind those thumbs!', 'Hilda sold fresh juice. The school ate bread.'],
  ['You sent my apples to the press. The children missed out.', 'May I take them picking in your orchard?', ['b-4 m4', 'Small hands reach the low ones.', 'The children picked the royal apples.'], ['g-10 m1', 'Then I shall buy them pears.', 'The school paid for pears instead.']],
  ['You sent the apples to school. My press stands still.', 'May I press your pears for the fair?', ['b-5 g50', 'Stand clear! These squirt!', 'Hilda sold the pear juice before noon.'], ['w4 m-1', 'Then take the spare barrels.', 'Hilda sent the empty barrels for firewood.']]);

  dispute('empty-bed', ['ursula-halfawake', 'sir-cedric-clatterby'], ['Let her rest', 'Take the knight'], ['small', 'loud'], [
    'I booked the last bed at the inn. My eyes are closing.',
    'I ride at dawn! I bid more for the bed!',
    'Keep my room for me. I can bake in the morning if I sleep.',
    'Take my gold! She can have my tent. It only leaks on the left.',
  ], ['hop', 'shake', 'cross', 'glare'],
  ['g-20 b6', 'Wake me when the dough gets up.', 'Ursula slept well. The inn lost a rich guest and gained a baker.'],
  ['g60 m-3', 'At last! A bed as wide as my shoulders!', 'Cedric paid well. It rained on the left.'],
  ['You gave my bed to the knight. His tent leaked.', 'May I dry my bedding by your fire?', ['w-3 m3', 'I might just sit down...', 'Ursula fell asleep beside the fire.'], ['g-20 m1', 'Then I need a dry blanket.', 'The inn charged the crown for a blanket.']],
  ['You let Ursula keep the bed. I slept in my armour.', 'Will you pay the smith to get me out?', ['g-30 m4', 'I can bend! I can bow!', 'Cedric bowed to the smith for a very long time.'], ['w-3 m1', 'Then bring a wooden hammer!', 'Cedric broke three handles getting out.']]);
  return cases;
})();
