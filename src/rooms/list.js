// The places that came later. Each one has a file of its own in this folder, which adds its class to ROOMS. Whoever wants
// to build a place comes as a special visitor, see addBuilder() in specials.js.
// page: which side of the map it is on. giftNow(): the icon that shows on the map that something waits there today.
Object.assign(PLACES, {
  town: { title: 'Your town', page: 'kingdom', isAlwaysFree: true, spot: { x: 115, y: 36 }, about: 'See what stands there, and build it larger.' },
  cellar: { title: 'Cellar', fact: 'cellar-open', page: 'castle', spot: { x: 90, y: 69, width: 52, height: 15 }, about: 'Dig deeper every day. Mind the moles.', hint: 'The cellar door is stuck. Something knocks from the other side.' },
  post: { title: 'Snail post', fact: 'post-open', page: 'castle', spot: { x: 151, y: 69, width: 46, height: 16 }, about: 'Answer your letters. A snail runs with every one of them.', hint: 'Something under the wall moves. Very, very slowly.', giftNow: () => kingdom.part('post')?.giftNow ?? null },
});

// What can be heard there all the time.
Object.assign(BACKGROUND, {
  town: { 'music-day': 0.2, 'amb-square': 0.55 },
  cellar: { 'amb-cellar': 0.7 },
  post: { 'music-day': 0.12, 'amb-post': 0.5 },
});
