# King game

A small pixel art game about a king and his people. Open `index.html` in a browser to play.

On the real site the front page (`front.html`) is at `/` and the game (`index.html`) is at `/play`, see `vercel.json`. Its pictures are made by scripts that need Chrome and `cwebp`:

- `node tools/front/pictures.mjs` takes the pictures of the running game. Run it again when the hall or the numbers look different.
- `node tools/front/drawings.mjs` draws the night with the throne, the picture for links and the icon for phones.

## New in `places-and-harbour`

![The map, the harbour, the kitchen, the forest and the inn](docs/places-and-harbour.gif)

[Watch it with sound (34 seconds)](docs/places-and-harbour.mp4)

- **Map:** the button at the top right leads out of the throne room. A visitor asks for each place, and a yes opens it.
- **Trophy room:** the round tower next to the castle is open from the first day. Its shelves keep what guests leave behind after a yes, and a glass case shows the royal seals.
- **Harbour:** trading ships earn gold all the time, also while the king is somewhere else. There are five ships, upgrades, a crane, a lighthouse, fishing and a sea festival.
- **Kitchen, forest and inn:** catch rolls for bread, chop trees for wood and find pairs of cards for new people. The first round of a day counts.
- **People:** new visitors with stories of their own, and villagers with 15 different jobs.
- **Saving:** the kingdom is saved in the browser and goes on where it stopped.

This branch also has everything from `motion-sound-stories`:

## New in `motion-sound-stories`

![The same moments before and after](docs/motion-sound-stories.gif)

[Watch it with sound (19 seconds)](docs/motion-sound-stories.mp4)

- **Motion:** people, animals and the king move in parts: feet, body and head. Goods fly between the visitor and the numbers.
- **Queue:** wide animals get the room they need, so nobody stands inside somebody else.
- **Keys and taps:** A accepts, D refuses, space or Enter goes on to the next day. A tap in the hall shows the whole sentence, and after an answer it brings the next guest at once (`src/hall-input.js`).
- **Night and morning:** the evening brings what guests have promised (at once, that evening or in parts for some days, see `src/quests/timings.js`), counts up the day and tells its news. Today's guests stand under it, bright after a yes and in the shade after a no. In the morning houses rise one by one, then the richer hall arrives behind a band of light.
- **Sound:** music, effects and a voice for each of the 117 guests, with a button to turn it all off. 25 of the animal sounds are only stand-ins for now.
- **Stories:** eight new visitors, put together from the existing hats, clothes and items. Answers lead to later chapters.

`style.css`, `src/cast/` and `src/quests/` are unchanged. The interface motion is in `motion.css`.
