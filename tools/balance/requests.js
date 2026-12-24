// Every request of the game with what a yes and a no change, as one flat list.
const GOODS = ['gold', 'bread', 'wood', 'people'];

function fullChange(change = {}) {
  const full = {};
  GOODS.forEach((key) => { full[key] = change[key] || 0; });
  return full;
}

// The visits of the guest book: { id, name, source, visit, words, change, changeIfRefused, effect }
function listGuestVisits(game) {
  const book = new game.GuestBook();
  const list = [];
  book.guests.forEach((guest) => {
    guest.visits.forEach((visit, index) => {
      list.push({
        id: guest.id, name: guest.name, source: 'guest book', visit: index, kind: guest.kind, chance: guest.chance, effect: visit.effect || '', words: visit.words,
        change: fullChange(visit.change), changeIfRefused: fullChange(visit.changeIfRefused),
      });
    });
  });
  return list;
}

// The people of stories.js are known by their short name: "marla", "nell", ...
function listStoryRequests(game) {
  const list = [];
  const add = (request, visit) => {
    const { name } = game.personNamed(request.who);
    list.push({ id: request.who, name, source: 'stories', visit, kind: 'story', effect: '', change: fullChange(request.change), changeIfRefused: fullChange(request.changeIfRefused) });
  };
  Object.entries(game.CHAPTERS).forEach(([chapterId, chapter]) => add(chapter, chapterId));
  [...game.EVERYDAY, ...game.MORE_EVERYDAY].forEach((request) => add(request, 'everyday'));
  return list;
}

function listVillagerRequests(game) {
  return game.VILLAGER_REQUESTS.map(({ job, change, changeIfRefused }) => ({
    id: 'villager', name: `Villager: ${job}`, source: 'villagers', visit: job, kind: 'villager', effect: '', change: fullChange(change), changeIfRefused: fullChange(changeIfRefused),
  }));
}

function listAllRequests(game) {
  const guestVisits = listGuestVisits(game);
  const areStoriesOn = game.STORY_SLOTS.length > 0;
  if (!areStoriesOn) return guestVisits;
  const storyRequests = listStoryRequests(game);
  const villagerRequests = listVillagerRequests(game);
  return [...guestVisits, ...storyRequests, ...villagerRequests];
}

module.exports = { GOODS, fullChange, listAllRequests };
