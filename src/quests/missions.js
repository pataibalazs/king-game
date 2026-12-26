// Long missions and how the king gets rid of them. He puts a cross on one in the small window (mission-window.js). The next
// guest is the one who runs it and asks angrily whether that is meant. After a yes it is over, and the guest after that is the
// same person again, who takes gold for it.
const STOP_VISIT = 'stop-';
const REVENGE_VISIT = 'revenge-';
const PLEA_VISIT = 'plea-'; // somebody from the village who wants it to end
const MISSION_MOODS = { stopped: { happiness: 2 }, goesOn: { happiness: -1 }, revenge: { happiness: -3 } };
const LEAST_PENALTY = 20; // less is not worth the way

const MISSION_WORDS = {
  'telon-pusk': {
    voice: { voice: 'basil', tone: -1 },
    stop: { words: 'You want to switch it OFF? My beautiful humming barn? Do you really mean that, Your Majesty?', thanks: 'Fine. FINE. You will hear from me. Very soon.', sorry: 'I knew it! It hums louder already. From joy.', news: { yes: 'The data center is dark. You can hear the crickets again.', no: 'The data center hums on. A little prouder than before.' } },
    revenge: { words: 'I do not forget, and my boxes do not either. {price} gold, or the barn tells everybody your secrets!', poor: 'I came for your gold, but there is none. So I take your good mood. It is not much, either.', thanks: 'Next time you read the small print. It says: ha.', news: { yes: 'Telon Pusk went away with a long bill and a long face.' } },
  },
  'shady-sid': {
    voice: { voice: 'shape', tone: 4 },
    stop: { words: 'Psst. Somebody says that you want to close my market. That somebody is wrong. Right? Or do you mean it?', thanks: 'Hm. Sleep well. I know where your window is.', sorry: 'Good king. I put the goose back into the bag.', news: { yes: 'The night market is closed. It was never there, people say.', no: 'The night market stays open. Nobody has seen it.' } },
    revenge: { words: 'Psst. Nice crown. It would be sad if it got lost. {price} gold, and it stays where it is.', poor: 'Psst. I looked into your purse last night. I nearly put something in. Keep it. For now.', thanks: 'We never talked. You talk to yourself a lot.', news: { yes: 'Somebody in a hood counted gold behind the castle.' } },
  },
  'doctor-pricey': {
    voice: { voice: 'ambrose', tone: -3 },
    stop: { words: 'You want to close my door? They are only healthy BECAUSE of me! Do you really mean that, Your Majesty?', thanks: 'Then I write my last bill. It will be a long one.', sorry: 'Very wise. Now say aah.', news: { yes: 'The doctor has closed his door. Somebody sneezed at once.', no: 'The doctor stays. He felt his own pulse and was happy with it.' } },
    revenge: { words: 'The last bill, Your Majesty: {price} gold. For the door, the chair, and for looking at you just now.', poor: 'No gold at all? Then I take back my kind words. You look pale, Your Majesty. Very pale.', thanks: 'Keep the receipt. Take it after dinner, with water.', news: { yes: 'The doctor left with a heavy bag. It did not smell of medicine.' } },
  },
  'professor-oops': {
    voice: { voice: 'ambrose', tone: -1 },
    stop: { words: 'Switch it off? It is smarter than everybody in this hall, Your Majesty. Do you really mean that?', thanks: 'There. It is off. My coffee is cold now, too.', sorry: 'Of course it stays on. Why did you wake me up?', news: { yes: 'The invention is switched off. One wheel still turns, out of protest.', no: 'The invention stays on. Nobody is sure what it does.' } },
    revenge: { words: 'I took it apart with my own hands. {price} gold for the screws. My time you cannot afford.', poor: 'No gold? Then I leave the screws here on your carpet. All of them. Good night, bare feet.', thanks: 'Science forgives. I do not.', news: { yes: 'Rick went home with a sack full of screws. He did not say goodbye.' } },
  },
  'adam-wondra': {
    voice: { voice: 'woody', tone: 2 },
    stop: { words: 'You want to close my bar? There are still people on the wall! Do you really mean that, Your Majesty?', thanks: 'Fine. I tell them. They will come down one by one.', sorry: 'Good! The next one is on the house. Really ON it.', news: { yes: 'The boulder bar is closed. One guest still hangs on the wall.', no: 'The boulder bar stays open. Mind your head in front of it.' } },
    revenge: { words: 'I had to carry every stone home, Your Majesty. {price} gold, for my back and for my feelings.', poor: 'No gold? Then I leave the largest stone in front of your door. Push, not pull.', thanks: 'I let it go. Letting go is the hard part.', news: { yes: 'Adam Wondra went home with a purse. He took the way over the roof.' } },
  },
  'barnaby-bugg': {
    voice: { voice: 'ambrose', tone: 4 },
    stop: { words: 'Close the museum? Who tells the beetles? They are so proud! Do you really mean it, Your Majesty?', thanks: 'I open the glass now. I would lift my feet.', sorry: 'They are clapping! It sounds like rain, but it is love.', news: { yes: 'The beetle museum is closed. The beetles are open.', no: 'The beetle museum stays. A beetle called Horst waved at the king.' } },
    revenge: { words: 'Four thousand beetles need a new home, Your Majesty. {price} gold, or they take the room below yours.', poor: 'No gold? Then they stay with you for a while. You will hear them when it is quiet.', thanks: 'They forgive you. Horst needs a little longer.', news: { yes: 'Four thousand beetles have moved. It took one very long evening.' } },
  },
  'zark-muckerberg': {
    voice: { voice: 'ben', tone: 1 },
    stop: { words: 'You want to leave my network? Nobody leaves. Are you sure? Do you really mean it, Your Majesty?', thanks: 'We are sad to see you go. Here are nine more questions.', sorry: 'I knew that you would stay. I always know.', news: { yes: 'The networks are off. A man looked up and saw his wife.', no: 'The networks stay on. The town square is very quiet.' } },
    revenge: { words: 'You did not read page nine hundred, Your Majesty. It says: {price} gold when you leave. You agreed.', poor: 'No gold? Then I keep your pictures. All of them. Also the one in the bath.', thanks: 'Thank you. Would you like to come back? No? And now?', news: { yes: 'Zark Muckerberg was paid. Then he asked if the king is sure.' } },
  },
  'al-liance': {
    voice: { voice: 'robin', tone: -2 },
    stop: { words: 'I hear that I should stay at home, Your Majesty. But I have dinner with four kings! Do you really mean it?', thanks: 'Then I unpack. I have not done that for years.', sorry: 'Wonderful! I was already on the way.', news: { yes: 'Al Liance came home. Nobody recognised him.', no: 'Al Liance travels on. He waved with both hands.' } },
    revenge: { words: 'I had to say goodbye to everybody, Your Majesty. That is {price} gold for flowers, and one for the cook.', poor: 'No gold? Then I tell them all that you are small. It will be known everywhere by Tuesday.', thanks: 'They send their love. Not much of it.', news: { yes: 'Al Liance bought flowers for nine countries. The king paid.' } },
  },
  'doctor-downside': {
    voice: { voice: 'ambrose', tone: 5 },
    stop: { words: 'Switch it off, Your Majesty? Then everything comes down! Do you really mean that?', thanks: 'Mind your head. That was the soup.', sorry: 'Very good. I would jump for joy, but where to?', news: { yes: 'The device is off. It rained hats for a while.', no: 'The device stays on. The hats stay up.' } },
  },
  'glitchy-glenn': {
    voice: { voice: 'gus', tone: 5 },
    stop: { words: 'They say I m-must go. Is it because of the wall? I can walk AROUND the wall. Do you really m-mean it?', thanks: 'Then I f-fade out. Good-good-goodbye.', sorry: 'Th-thank you! From now on I only glitch at night.', news: { yes: 'Glitchy Glenn has gone. One of his hands still waves at the gate.', no: 'Glitchy Glenn stays. He was seen in two windows at once.' } },
    plea: {
      name: 'Wilma from Next Door', voice: { voice: 'henny', tone: 2 }, look: { hair: 'white', top: 'purple', skirt: true, apron: true, hat: 'bun' },
      words: 'Glitchy Glenn came through my wall at dinner, Your Majesty. Twice! May we send him away, please?', thanks: 'Thank you! I will tell him. He is behind me, is he not?', sorry: 'Then I need a thicker wall. And a smaller dinner.',
      news: { yes: 'Glitchy Glenn had to go. One of his hands still waves at the gate.', no: 'Glitchy Glenn stays. His neighbours sleep in the barn now.' },
      late: { words: 'I came to ask you to send Glitchy Glenn away. But he is gone already! May I say thank you instead?', thanks: 'Thank you! I practised that all morning.', sorry: 'Oh. Then I thank you quietly.', news: { yes: 'It is quiet next door. Nobody comes through the wall any more.' } },
    },
  },
};

const isPlea = ({ id }) => id.startsWith(PLEA_VISIT);
const isAboutMission = ({ id }) => id.startsWith(STOP_VISIT) || id.startsWith(REVENGE_VISIT) || id.startsWith(PLEA_VISIT);
const isRevenge = ({ id }) => id.startsWith(REVENGE_VISIT);
const missionGuestOf = ({ id }) => id.replace(STOP_VISIT, '').replace(REVENGE_VISIT, '').replace(PLEA_VISIT, '');

// They stand beside the tax collector and the angry villagers: nobody plans them.
function addMissionVisitor(id, { name, rank, voice, look, visit }) {
  REALM_VISITORS.push({ id, name, rank, voice, visits: [visit] });
  REALM_LOOKS[id] = look;
  IDS_OF_THE_REALM.add(id);
}

Object.entries(MISSION_WORDS).forEach(([guestId, { voice, stop, revenge, plea }]) => {
  const { name, rank } = TODAYS_CAST.get(guestId);
  const owner = { name, rank, voice, look: TODAYS_LOOKS[guestId] };
  addMissionVisitor(`${STOP_VISIT}${guestId}`, { ...owner, visit: stop });
  if (revenge) addMissionVisitor(`${REVENGE_VISIT}${guestId}`, { ...owner, visit: revenge });
  if (!plea) return;
  const id = `${PLEA_VISIT}${guestId}`;
  const look = { ...plea.look, id };
  addMissionVisitor(id, { name: plea.name, voice: plea.voice, look, visit: plea });
});

const takesRevenge = (guestId) => MISSIONS[guestId].penalty > 0;

// Nobody takes more than the king can still borrow.
function penaltyFor(guestId, { gold }) {
  const { penalty } = MISSIONS[guestId];
  const canPay = Math.max(0, Math.floor(gold - STOCK_LIMITS.gold));
  const price = Math.min(penalty, canPay);
  return price >= LEAST_PENALTY ? price : 0;
}

function revengeRequest(request, amounts) {
  const guestId = missionGuestOf(request);
  const { words, poor, news } = MISSION_WORDS[guestId].revenge;
  const price = penaltyFor(guestId, amounts);
  const change = price > 0 ? { gold: -price, ...MISSION_MOODS.revenge } : { ...MISSION_MOODS.revenge };
  const text = price > 0 ? words.replace('{price}', String(price)) : poor;
  return { ...request, words: text, change, changeIfRefused: {}, news, isForced: true };
}

function pleaRequest(request) {
  const { news, late } = MISSION_WORDS[missionGuestOf(request)].plea;
  const { stopped, goesOn } = MISSION_MOODS;
  if (request.isTooLate) return { ...request, ...late, change: { happiness: 1 }, changeIfRefused: {} };
  return { ...request, change: { ...stopped }, changeIfRefused: { ...goesOn }, news };
}

// What somebody says who comes about a mission.
function missionRequest(request, amounts) {
  if (isRevenge(request)) return revengeRequest(request, amounts);
  if (isPlea(request)) return pleaRequest(request);
  const { news } = MISSION_WORDS[missionGuestOf(request)].stop;
  const { stopped, goesOn } = MISSION_MOODS;
  return { ...request, change: { ...stopped }, changeIfRefused: { ...goesOn }, news };
}
