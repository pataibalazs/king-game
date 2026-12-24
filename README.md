# King game

A small pixel art game about a king and his people. Open `index.html` in a browser to play.

## New in `more-guests`

![New guests, a dragon that hatches, promises and the evening in the hall](docs/more-guests.gif)

[Watch it with sound (41 seconds)](docs/more-guests.mp4)

![The sixty new guests](docs/more-guests.png)

- **Guests:** 60 new ones with drawings of their own, 216 visits in all: travellers, fairy tales, town people and creatures. They use the guest book of `src/quests/`, so they come back like the others. A day has eight decisions now, five of them from the guest book.
- **Long stories:** nine, with 60 chapters and 16 new people. A no often leads to another chapter too, and six stories have more than one ending.
- **The king's promises:** 31 tasks that the king does himself, in the kitchen, forest, inn, harbour or hall. A list shows them, and whoever asked comes back with thanks. The king gets a new name now and then.
- **Things that stay:** what happens in the long stories can be seen in the hall afterwards, or through its windows.

This branch also has everything from `places-and-harbour`:

## New in `places-and-harbour`

![The map, the harbour, the kitchen, the forest and the inn](docs/places-and-harbour.gif)

[Watch it with sound (34 seconds)](docs/places-and-harbour.mp4)

- **Map:** the button at the top right leads out of the throne room. A visitor asks for each place, and a yes opens it.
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
- **Night and morning:** the evening counts up the day and tells its news. In the morning houses rise one by one, then the richer hall arrives behind a band of light.
- **Sound:** music, effects and a voice for each of the 117 guests, with a button to turn it all off. 25 of the animal sounds are only stand-ins for now.
- **Stories:** eight new visitors, put together from the existing hats, clothes and items. Answers lead to later chapters.

`style.css`, `src/cast/` and `src/quests/` are unchanged. The interface motion is in `motion.css`.
