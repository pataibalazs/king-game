// Long missions and how the king gets rid of them. He puts a cross on one in the small window (mission-window.js). The next
// guest is the one who runs it and asks angrily whether that is meant. After a yes it is over, and the guest after that is the
// same person again, who takes gold for it.
const STOP_VISIT = 'stop-';
const REVENGE_VISIT = 'revenge-';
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
};

const isAboutMission = ({ id }) => id.startsWith(STOP_VISIT) || id.startsWith(REVENGE_VISIT);
const isRevenge = ({ id }) => id.startsWith(REVENGE_VISIT);
const missionGuestOf = ({ id }) => id.replace(STOP_VISIT, '').replace(REVENGE_VISIT, '');

// They stand beside the tax collector and the angry villagers: nobody plans them, and they have the look of the guest.
Object.entries(MISSION_WORDS).forEach(([guestId, { voice, stop, revenge }]) => {
  const { name, rank } = TODAYS_CAST.get(guestId);
  const visits = { [STOP_VISIT]: stop, [REVENGE_VISIT]: revenge };
  Object.entries(visits).forEach(([kind, visit]) => {
    const id = `${kind}${guestId}`;
    REALM_VISITORS.push({ id, name, rank, voice, visits: [visit] });
    REALM_LOOKS[id] = TODAYS_LOOKS[guestId];
    IDS_OF_THE_REALM.add(id);
  });
});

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

// What somebody says who comes about a mission.
function missionRequest(request, amounts) {
  if (isRevenge(request)) return revengeRequest(request, amounts);
  const { news } = MISSION_WORDS[missionGuestOf(request)].stop;
  const { stopped, goesOn } = MISSION_MOODS;
  return { ...request, change: { ...stopped }, changeIfRefused: { ...goesOn }, news };
}
