// The places that came later. Each one has a file of its own in this folder, which adds its class to ROOMS. Whoever wants
// to build a place comes as a special visitor, see addBuilder() in specials.js.
// page: which side of the map it is on. giftNow(): the icon that shows on the map that something waits there today.
Object.assign(PLACES, {
  market: { title: 'Market', fact: 'market-open', page: 'kingdom', spot: { x: 70, y: 70 }, about: 'Trade wood, bread and gold. The prices are new every day.', hint: 'A field with one lonely apple. Somebody wants to sell it.' },
  square: { title: 'Town square', fact: 'square-open', page: 'kingdom', spot: { x: 115, y: 36 }, about: 'Decide what the town builds next.', hint: 'Only mud and a puddle. An architect likes the puddle.' },
  garden: { title: 'Garden', fact: 'garden-open', page: 'castle', spot: { x: 17, y: 44, width: 34, height: 30 }, about: 'Water the beds and see what comes up.', hint: 'Weeds up to the windows. Somebody has seeds.' },
  stable: { title: 'Stable', fact: 'stable-open', page: 'castle', spot: { x: 151, y: 44, width: 46, height: 26 }, about: 'The animals of the kingdom live here. They are hungry.', hint: 'An empty barn. Something inside says moo, but nobody is there.' },
  cellar: { title: 'Cellar', fact: 'cellar-open', page: 'castle', spot: { x: 90, y: 69, width: 52, height: 15 }, about: 'Dig deeper every day. Mind the moles.', hint: 'The cellar door is stuck. Something knocks from the other side.' },
  trophies: { title: 'Trophy room', fact: 'trophies-open', page: 'castle', spot: { x: 51, y: 28, width: 26, height: 26 }, about: 'Everything that the guests have left behind.', hint: 'A dusty tower room with empty shelves.' },
  studio: { title: 'Studio', fact: 'studio-open', page: 'castle', spot: { x: 94, y: 18, width: 44, height: 14 }, about: 'Paint a picture. It will hang in the hall, whatever it is.', hint: 'An attic full of dry paint. One footprint is blue.' },
  music: { title: 'Music room', fact: 'music-open', page: 'castle', spot: { x: 140, y: 18, width: 26, height: 14 }, about: 'Write a tune for the hall. The orchestra plays everything.', hint: 'A room with one chair and one very long note.' },
  workshop: { title: 'Workshop', fact: 'workshop-open', page: 'castle', spot: { x: 34, y: 69, width: 50, height: 16 }, about: 'Put two things into the machine and see what comes out.', hint: 'Something under the garden goes bang. Then somebody says oops.' },
  post: { title: 'Snail post', fact: 'post-open', page: 'castle', spot: { x: 151, y: 69, width: 46, height: 16 }, about: 'Answer your letters. A snail runs with every one of them.', hint: 'Something under the stable moves. Very, very slowly.', giftNow: () => kingdom.part('post')?.giftNow ?? null },
});

// What can be heard there all the time.
Object.assign(BACKGROUND, {
  market: { 'music-day': 0.14, 'amb-market': 0.6 },
  square: { 'music-day': 0.2, 'amb-square': 0.55 },
  garden: { 'music-day': 0.12, 'amb-garden': 0.5 },
  stable: { 'music-day': 0.12, 'amb-stable': 0.55 },
  cellar: { 'amb-cellar': 0.7 },
  trophies: { 'music-night': 0.2, hall: 0.15 },
  studio: { 'music-day': 0.12, hall: 0.15 },
  music: { hall: 0.12 },
  workshop: { 'music-day': 0.1, 'amb-workshop': 0.5 },
  post: { 'music-day': 0.12, 'amb-post': 0.5 },
});
