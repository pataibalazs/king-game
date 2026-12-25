# Balance: what was measured, and three options

> **Up to date: "The whole economy", "A kingdom with a court" and "The harbour".** "The kitchen, the forest and the inn" is up to date
> as well, "The side places before the matters of the evening" is from the small scale of money. Everything from "What happens now" to "Three options" belongs to the game before the days by role and is only history.

`tools/balance/` loads the real files of `src/` and plays kingdoms without drawing them.
The numbers of the old parts: 1000 kingdoms x 60 days for every player, place setting and option (72 combinations).

```
node tools/balance/run.js <results.json> 1000 60          # about 2 minutes, parallel
node tools/balance/report.js <results.json> <balance.json> # data for the balance page
node tools/balance/validate.js <work folder> 15 1,2,3      # compares with the real page in headless Chrome
node tools/balance/check-roles.js                          # which visits do not fit the role of their character
node tools/balance/harbour.js 1000                         # gold of the harbour and of the hall
node tools/balance/side-places.js 1000 30                  # every source of goods, and a player who never decides
node tools/balance/difficulty.js 300                       # only games with debts and happiness: is it as hard as we want?
GAME_FOLDER=<other copy of the game> node ...              # measures that copy instead
```

**Is the simulator right?** With the same chance and the same answers, the real page and the simulator had the same visitors,
amounts and morning gifts in every line (`validate.js` prints SAME). The side places are not compared in the page: their prices,
ships, rolls and rewards come from the game's code, but how well somebody plays is an assumption (`places-income.js`).

**Players:** yes, no, random, kind (yes if he can pay), greedy (knows all numbers), careful (keeps 15 of everything).
**Side places:** off, casual (each one on 40% of the days), keen (all, every day). "Normal" below is kind + casual.
A decision counts as 13 s of play for the ships; the game itself needs 4 s, the rest is assumed reading time.

## The whole economy (up to date)

`node tools/balance/difficulty.js 200 careful,sensible,saver,yes,no off` plays 200 kingdoms x 60 days with the bigger amounts, the
debts and the happiness. All rules are in `src/realm-rules.js`; `tests/economy.test.mjs` and `tests/realm/` watch the limits.

**How hard it should be:** 6.5, where Sort the Court is 5. For us this means, for a king who thinks a little ("sensible"):
one to three short troubles a month, a calm evening on most days, several answers a day that are not obvious (also after day 30), a thing
of 100 to 250 gold about once a week, one of 300 to 500 after two or three weeks of saving, and a way out of the worst state.

"Before" is the same game with the debts and the happiness, but with the small amounts and the first rules.

| | sensible before | sensible now | careful now | saver now | always yes now | always no now |
|---|---|---|---|---|---|---|
| Evenings in debt | 70% | 14% | 0% | 5% | 36% | 0% |
| Calm evenings | - | 98% | 99% | 98% | 100% | 0% |
| First debt | day 6 | day 9 | never | day 26 | day 3 | never |
| First visit of the tax collector | never | day 33 | never | day 51 | day 6 | never |
| Taxes a month | - | 0.2 | 0 | 0.2 | 4.2 | 0 |
| Troubles a month / 3 days or longer | 2.3 / 2.1 | 3.1 / 0.3 | 0.3 / 0 | 1.2 / 0.1 | 5.6 / 1.2 | 1 / 1 |
| First unrest | - | never | never | never | never | day 2 |
| Answers a day that are not obvious (days 1-5, 6-30, 31-60) | 1.6, 3.2, 3.7 | 4.8, 5.2, 4.9 | 4.8, 5.0, 4.8 | 4.0, 4.7, 4.7 | 4.5, 3.8, 3.3 | - |
| Buys something for 100 to 250 gold (days 1-30, 31-60) | - | every 4.8, 4.5 days | 9.5, 5.2 | hardly | 3.3, 3.3 | never |
| Buys something for 300 to 500 gold | - | every 47 days | 110 | 11 | 11 | never |
| Gold on day 30 / 60 | -17 / - | 67 / 100 | 149 / 189 | 192 / 181 | 83 / 68 | 150 / 150 |
| Happiness on day 30 / 60 (0 to 100) | - | 57 / 63 | 62 / 66 | 55 / 55 | 67 / 67 | 0 / 0 |

The players are assumptions. "Sensible" pays into a small debt when it is worth it; "saver" lets the middle things go and waits for a
huge one; "careful" always keeps 50 gold. "Not obvious" means that a yes leads into debt or costs a good part of what the king has of something. Wood
and bread are often scarce, so small costs count here too, and the number is higher than what a player would call a real dilemma.

**Saving for a 300 to 500 thing** depends on what the king still buys meanwhile (200 kingdoms, hall only). More gold from trade would
make the huge things more frequent, but also the big ones, which come more often than once a week already.

| Pays at most this share of his gold for other things | 300 to 500 gold every | 100 to 250 gold every | first huge one (middle) |
|---|---|---|---|
| 15% (the "saver") | 11 days | hardly | day 19 |
| 30% | 13 | 23 days | day 26 |
| 50% | 19 | 10 | day 33 |
| 70% | 23 | 8 | day 33 |
| 30%, and never a debt | 31 | 11 | day 42 |
| Does not save ("sensible") | 49 | 5 | day 42 |

The tax collector comes to a king who always says yes on day 6 (the middle; half of the kingdoms between day 5 and 9).

**Out of the worst state** (-200 gold, -20 bread and wood, happiness 0): it does not matter any more how many people there are. For a
careful king the unrest ends after 1 or 2 days in the middle, in 95% within 4, the slowest of all needed 12. Everybody is calm after
3 days in the middle, in 95% within 7, the slowest needed 14.

**People and their arrivals.** New people come every morning by themselves: the square root of a tenth of the people, times a factor of
the happiness, rounded down. The factor is 0 up to happiness 30, 1 at 50 and 2.5 at 100, on straight lines between them. So 10 people
bring 1 more, 1000 bring 10, and 25 when they could not be happier. The people in the middle of 100 kingdoms, hall only:

| | day 7 | day 30 | day 60 | day 100 | happiness (10%, middle, 90% of the evenings) |
|---|---|---|---|---|---|
| Sensible | 34 | 136 | 357 | 823 | 50, 62, 75 |
| Careful | 32 | 138 | 364 | 913 | 54, 66, 78 |
| Saver | 36 | 124 | 279 | 590 | 45, 56, 70 |
| Always yes (a tax every 8 days) | 38 | 146 | 311 | 548 | 57, 69, 80 |
| Two noes a day | 32 | 100 | 203 | 364 | 48, 55, 62 |
| Three noes a day | 28 | 81 | 161 | 300 | 42, 52, 56 |
| Always no | 10 | 5 | 5 | 5 | 0, 0, 0 |
| Sensible, and all side places every day | 34 | 179 | 612 | 1614 | 59, 77, 87 |

Before the arrivals a sensible king had 59 people on day 30, 109 on day 60 and 190 on day 100. Now 80 to 90% of the new people are
arrivals; the presents of the guests, the inn and the festivals matter in the first weeks.

**What hangs on the number of people.** Adjusted, so it comes on about the same day or stays about as big as before:

| | before | now |
|---|---|---|
| Stages of the town | 20, 50, 100, 200 people | 20, 120, 330, 900 people |
| ... a sensible king reaches them on day | 5, 26, 58, 106 | 3, 27, 59, 107 |
| Gold of a tax for every person | 1 | 0.3 |
| ... gold left after the debt, days 61-100, sensible | 247 (would be 422) | 280 |
| Gold, bread and wood for the angry villagers, share of the people | 40%, 6%, 6% | 10%, 1.5%, 1.5% (at least 20, 5, 5 as before) |

A kingdom from before keeps every house: `leastTown` in its save is the number of people that shows the same town today, and the town is
never drawn for fewer. The guard still comes with 50 people. The royal seals count faces and the places open through stories, so neither
depends on the people. Nobody eats bread by the day, so hunger does not grow with the kingdom either: a sensible king has a hungry evening
on 10% of days 31-60, on 9% of days 61-100 and on 7% of days 101-150, when he has 800 people and more.

**How the rules do it**
- A tax takes the whole debt, 100 gold and 0.3 for every person, rounded up to tens, at most 500. So one tax ends a debt, also a small one.
- The collector may come from 40 gold of debt on, and the deeper the debt, the more likely he is. He can be refused until the limit.
- With every tax a tenth of the people moves away, at least 1, but the last 5 stay. The collector says the number before the answer.
- **Every answer moves the happiness,** which is a scale of its own from 0 to 100, however many people there are. 50 is average, below 40
  they grumble, at 25 there is unrest. A yes to a villager or a funny guest brings 6, to lasting 2, to trade 1; a no costs 3, 2, 1 and 1.
  From 50 on a yes adds only 40% of its step (at least 1), and every morning a quarter of what stands above 50 melts. So a normal king
  settles a little above the average, and 100 is hard to reach and harder to keep. A tax costs 12, a hungry night 2, a no to the angry
  villagers 3, and a yes to them brings back 70% of what is missing to 50 (at least 10).
- Two noes a day are fine: 98% calm evenings. Three: 93%. Four: 73%, and an unrest around day 42.
- Kingdoms of the older scale are converted once when they are opened: happiness / people * 50. The mark in the save is `happinessScale`.
- The king begins with 150 gold: one big thing on the first days, but not a huge one. A 500 thing needs 300 gold in hand.

**Amounts for new visits** (`check-roles.js` checks them): a villager 10-30 gold, 3-10 bread or wood, 1-4 people; a funny guest costs or
brings 10-40, a few big madnesses 100-500; trade 40-200, a few up to 300, and 5-30 bread or wood; lasting 20-100 or 150-500. Gold is
round from 10 on. What the king would gain is never told in numbers. Every visit changes gold, bread, wood or people. About half of the
trade has to pay the king, otherwise nobody can save.

**Prices in the words:** a character either says the exact number of gold, loaves or logs on all visits (merchants, clerks, craftsmen,
children who have counted their coins), or only hints at it in his own way (animals, dreamers, bards, proud, shy, forgetful and very old
people). `PRICE_TALK` in `src/quests/roles.js` knows who does what, about half and half. The hints are in `tools/balance/price-hints.js`
by size: coins are small (to 40 gold), a purse or a bag is middle (to 99), a chest or a heap is big (to 249), more than one chest is
huge; bread and wood are small to 9 and middle to 19. A new hint is entered there, and no hint is used more than twice.
`said-prices.js` compares words and amounts, `check-roles.js` prints what does not fit. Nobody understands the black shape, so its
5 loaves are the only price without a word.

## A kingdom with a court (up to date)

`node tools/balance/court.js 16 60 careful,sensible,kind,random,yes,no` plays 16 kingdoms x 60 days with everything of `src/court/`: the ranks,
the regulars, the great story, the nights, the tasks and the trader. The numbers it turns on are at the top of `src/court/rank.js`, and
`tests/court-balance.test.mjs` watches the limits.

**How it should feel:** the gold goes up and down and is never simply there. A king who thinks reaches a village in the first week, a town after
two or three, and a city after five or six. He has to save for each of them. Neither yes nor no is always right.

| | careful | sensible | kind | by chance | always yes | always no |
|---|---|---|---|---|---|---|
| Says yes | 39% | 44% | 48% | 46% | 87% | 0% |
| Of these a no was better | 11% | 19% | 24% | 45% | 49% | - |
| Evenings in debt | 1% | 3% | 6% | 37% | 37% | 4% |
| Gold on an evening in the first ten days (middle) | 238 | 248 | 200 | 77 | 19 | 163 |
| The same on days 51 to 60 | 554 | 350 | 356 | 49 | 53 | 97 |
| Village / town / city on day | 6 / 17 / 41 | 6 / 16 / 36 | 6 / 15 / 40 | 24 / - / - | 11 / 30 / - | never |
| The crown goes to an heir | never | never | never | never | never | every 5 days |

A city is three times as large as a hamlet, and so are its prices: 350 gold there is about as much as 120 at the beginning.

**What keeps the gold moving:** wages every morning, the price of each rank (200, 400, 700 and 1200 gold), higher prices and fewer smiles when the
chest is too full (`GREED` and `ENVY`), thieves who take a part of what is there, and Tilda Twopenny, who sells bread and wood when they run out.
**What brings it back:** taxes, some of the "no" answers, the tasks, and offers that cost something else later.

## Evenings outside the hall (up to date)

The king goes out to one place in an evening, so an evening there has to be worth about one ordinary answer in the hall, also in a large
kingdom. What a place pays and what it asks for is written for a hamlet and goes through `grownChange()` in `src/place.js`, so it grows with
`court.size` like everything in the hall. A loaf or a log counts as 2 gold, somebody new as 7.

`node tools/balance/evenings.js` plays without a plan. What an evening is worth in gold, seeds, stamps and logs already paid:

| | hamlet | village | town | city | capital |
|---|---|---|---|---|---|
| Snail post, every third evening | 11 | 17 | 22 | 31 | 40 |

**The cellar is a risk** (`CELLAR_SIGNS` at the top of `src/rooms/cellar.js`). What is dug lies in the basket until the king goes up. Every stroke
loosens the ceiling, and the beam shows how much. The chance that it comes down with a stroke:

| Sign | calm | dust | crack | stones | groan |
|---|---|---|---|---|---|
| Chance for a stroke | 0% | 0% | 4% | 14% | 32% |
| Strokes until the next sign, first to last layer | 6 to 4 | 3 to 2 | 4 to 3 | 3 to 2 | - |

`node tools/balance/cellar.js 300`, worth of an evening in a hamlet and how often everything is lost:

| Who | goes up | worth | lost |
|---|---|---|---|
| Careful | at the first crack | 15 to 21 | never |
| Middle | when stones fall | 17 to 24 | 6 to 12% |
| Middle, buys props once | when stones fall again | 17 to 27 | 16 to 22% |
| Brave | when the beam groans | 14 to 20 | 33 to 44% |
| Greedy | when the lamp is empty | 0 to 2 | 96 to 99% |

**The town is a slow investment** (`TOWN_BUILDINGS` in `src/town/data.js`, written for a hamlet). It begins as a ruin. A visitor asks for the
first level of each of the twelve buildings, the king builds the next two himself, and the harvest comes once every season, that is every six
days. A first level has paid itself back after 8 to 21 days, a second after 28 to 44, a third after 35 to 65. Three of them earn nothing that can be
counted here: the stonemason makes the others cheaper, and the wall and the barracks keep thieves and wolves out. A bad night can take a level away.
`node tools/balance/town.js 16 60 careful,sensible,yes` prints the table and compares a king who only answers in the hall with one who also builds
the higher levels whenever he can. The second one is not faster, and at the end even a little slower, because his wood and his gold go into the next house. So the town is a place
for money that would lie in the chest, not a way to get rich:

| Days to a town / city / capital | careful | sensible | always yes |
|---|---|---|---|
| Only the answers in the hall | 14 / 26 / 44 | 15 / 27 / 59 | 38 / - / - |
| Who builds | 15 / 27 / 46 | 15 / 31 / - | 38 / - / - |
| Evenings with less than 40 gold, without and with | 1%, 1% | 3%, 2% | 49%, 49% |

## The harbour (up to date)

`node tools/balance/harbour.js 600` plays 600 kingdoms x 60 days; `GAME_FOLDER=<copy>` measures an older version. The harbour was
weakened first and then grew with the bigger amounts: five times the gold and five times the prices.

- The first boat earns 30 gold an hour of play, the whole fleet with everything 240. All ships, upgrades and the master cost 1670 gold.
- **Every step adds a whole number of gold an hour** for the fleet (`perHour`), so nothing is lost by rounding and the cards tell the
  truth. A part of a coin waits for the next ship and is saved inside `gold`.
- **The crews rest after 4 minutes of sailing in one day of the king** (`WORK_A_DAY`). Long games in the forest or a page that stays
  open all night bring no more. A usual day in the hall is shorter than that. While the game is closed or its tab is hidden, they sail
  3 more minutes at full pace (`AWAY.full`), also once in a day of the king, and then hardly at all. Both are in the save, so loading
  the page again wakes nobody. (Before, that brought 239 gold an hour with the whole fleet.)
- **The shop never takes the king's last 100 gold** (`KEPT_FOR_KING`).

Gold a day, and how many kingdoms had no gold at all at least once:

| Player, side places | days | hall brings | harbour brings | no gold once |
|---|---|---|---|---|
| Always yes, off | 1-30 | 135 | - | 22% |
| Always yes, casual | 1-30 | 137 | 1.0 | 19% |
| Always yes, keen | 1-30 | 144 | 2.6 | 18% |
| Always yes, keen | 31-60 | 186 | 12.8 | 6% |
| Mixed, casual | 1-30 | 65 | 0.5 | 23% |
| Mixed, keen | 31-60 | 84 | 5.3 | 10% |
| Careful, casual | 1-30 | 71 | 0.2 | 0% |
| Careful, keen | 31-60 | 115 | 5.0 | 0% |

So the harbour stays small beside the hall, and a player who goes there now and then is not poorer than one without a harbour.

## The kitchen, the forest and the inn (up to date)

A round pays about as much as one ordinary answer in the hall, and a poor round clearly less. The amounts are those of a hamlet; `payFor()` in
`src/place.js` lets them grow with the rank (x 1, 1.5, 2, 3, 4). Only the first round of an evening pays.

| Round | poor | usual | good | perfect |
|---|---|---|---|---|
| Kitchen (`KITCHEN_SHARE` 1/5, at most 14) | 3 loaves | 5 | 8 | 12 |
| Forest (`FOREST_SHARE` 1/4, at most 14) | 3 logs | 5 | 9 | 12 |
| Inn (`INN_REWARDS`) | 1 person | 2 (14 turns) | 3 (10 turns) | 3 |

Somebody there has a question first (`src/court/words/evenings.js`), and the answer changes the round and its pay. `tools/balance/court.js` asks
these questions too and counts a usual round after them. Over 72 kingdoms x 40 days for the sensible king, before and now:

| | before | now |
|---|---|---|
| Evenings with less than 100 gold (times the size of the kingdom) | 21% | 18% |
| Evenings in debt | 1% | 1% |
| Gold in the middle, for the size of the kingdom | 201 | 230 |

The matters themselves bring him no gold on average (-0.3 for each); he is a bit richer because of the bread, the wood and the people.

## The side places before the matters of the evening (measured with the small amounts)

`node tools/balance/side-places.js 1000 30`. Worth: people count 2, the rest 1. "Side only" is a player who refuses everybody except
those who open a place, and then plays every round of every day.

Before the change he had 689 bread, 249 wood and 160 people on day 30. A king who always said yes and never left the hall had 34, 20
and 76. Now **one good round is worth about as much as one guest**, so it pays for one more wish:

| Source (a good player) | one round before | one round now | worth a minute before | now |
|---|---|---|---|---|
| Hall, everything guests bring in a day | 13.0 | 13.0 | 7.6 | 7.6 |
| Kitchen (`KITCHEN_SHARE`) | 14 bread | 3 to 4 bread | 21 | 5 |
| Forest (`FOREST_SHARE`) | 12 wood | 3 to 4 wood | 16 | 5 |
| Inn (`INN_REWARDS`) | 8 people | 2 people | 16 | 4 |
| Fishing (3 worms instead of 6, smaller fish) | 21 bread, 3 gold | 3 bread, 0.4 gold | 48 | 8 |

| Day 30 | gold | bread | wood | people | before: gold, bread, wood, people |
|---|---|---|---|---|---|
| Always yes, hall only | 47 | 34 | 20 | 76 | the same |
| Always yes, now and then | 33 | 65 | 33 | 88 | 72, 141, 68, 114 |
| Always yes, everything every day | 26 | 161 | 77 | 114 | 107, 677, 236, 225 |
| Side only, now and then | 30 | 70 | 37 | 26 | 70, 146, 74, 51 |
| Side only, everything every day | 36 | 166 | 85 | 51 | 117, 689, 249, 160 |

What lasting guests bring every evening (together 1 a day in the first 30 days) and the sea festival (one person for 4 gold, the hall
gives two for that) do not compete with the decisions, so they stay as they were.

## What happens now

| Evening, average (10%-90% of kingdoms) | gold | bread | wood | people |
|---|---|---|---|---|
| Start | 50 | 40 | 20 | 10 |
| Normal, day 10 | 49 | 114 | 29 | 121 |
| Normal, day 30 | 88 (32-148) | 271 (217-320) | 75 (39-112) | 469 (431-511) |
| Normal, day 60 | 128 | 526 | 153 | 1088 |
| Never leaves the hall, day 60 | 232 | 173 | 22 | 943 |
| Keen in all places, day 60 | 47 | 2255 | 685 | 1430 |
| Always no, day 60 | 40 | 22 | 13 | 10 |

- **Nobody can lose.** An amount stops at 0 and nothing follows from it.
- **A price that cannot be paid is a gift.** A yes is always possible; the king pays what he has and gets everything. Seen in the
  real page too. "Always yes" leaves 14% of the wood he owes unpaid when he never leaves the hall.
- **Wood runs out first.** It reaches 0 in 79% of the "always yes" kingdoms (98% without the side places), typically on day 3-4.
  In days 1-5 visitors ask for 33 wood and bring 12. Gold reaches 0 in 29%, bread almost never.
- **People and bread grow without limit.** The picture is finished at 200 people (day 16) and 50 bread (day 2).
- **Gold is the opposite:** 400 gold, the richest throne, was not reached by a normal player in any of 1000 kingdoms.
- **The dilemmas disappear**, because prices stay the same while the kingdom grows (normal player, decisions a day):

| | only a gain, obvious yes | price hardly felt | real dilemma | cannot pay |
|---|---|---|---|---|
| Days 1-5 | 1.4 | 3.2 | 2.2 | 0.3 |
| Days 6-30 | 1.7 | 4.8 | 1.1 | 0.1 |
| Days 31-60 | 2.0 | 6.2 | 0.4 | 0.0 |

A real dilemma: the price is at least 10% of what the king has of that good, or a no takes something away.

## The 15 characters who move the balance most

Worth in 30 days for a normal player, with the gifts of every evening (people count 2, the rest 1).

| Character | Worth | Why |
|---|---|---|
| Woody the Woodcutter | +44 | 47 wood, as much as the next three together, for almost nothing |
| Prince Leander | +36 | 22 gold and 7 people in one free visit |
| Doug Deepwell | +30 | one more person every evening, for ever |
| Linus Hum | +26 | one more bread every evening, for ever |
| Robin the Bard | +25 | comes most often (4.4 times), 19 people |
| Luna the Magician | +24 | even a no gives 24 gold, so there is no wrong answer |
| Calla the Messenger | +23 | 10 people for 3 wood |
| Tess the Shipwright | -21 | 11 wood and 10 gold, but she opens the harbour |
| Princess Cordelia | +20 | 10 gold for nothing, then 10 people for 10 gold |
| Farmer Gus | +20 | always 8 bread for nothing |
| Ben the Carpenter | +20 | takes the most wood (17), brings 18 people |
| Scarlet the Pirate | +18 | 11 gold for nothing, then 5 people for 4 gold |
| Henny Penny | +17 | three visits, almost only gains |
| Ada the Inventor | +16 | 12 gold and 3 people for nothing |
| Jingle the Jester | +15 | comes often, 11 cheap people |

Just outside: Dame Tally Coffers (one more gold every evening, for ever) and Paloma Daub (20-25 gold and nothing back).

## Three options

All three share two repairs: **a yes only counts when the king can pay**, and **characters bring fewer people (x0.6) and more gold
(x1.5)**. The dial is **what a visitor asks from a richer king**: for every step of the picture (`LEVEL_STARTS`) a bit more of that good.
The steps add up from today's price, they do not multiply: a price of 4 becomes 5, 6, 7 in easy and 6, 8, 10 in medium and hard.
The steps count from the poorest picture, and a new kingdom does not begin there: with 50 gold it is on step 2, with 40 bread and
20 wood on step 1. So in medium the gold prices are already doubled on the first day.

| | Easy | Medium (recommended) | Hard |
|---|---|---|---|
| Price per step of the picture | +25% | +50% | +50% |
| People eat every evening | no | 1 bread for 80 people | 1 bread for 30 people |
| Who only gives | stays free | stays free | asks for 25% of its worth in another good |
| Start | 40 wood instead of 20 | as now | as now |

For every loaf that is missing in the evening, one person moves away. That is the only setback, and still nobody can lose.

| Normal player | now | easy | medium | hard |
|---|---|---|---|---|
| Real dilemmas a day, days 1-5 / 6-30 / 31-60 | 2.2 / 1.1 / 0.4 | 3.0 / 1.7 / 1.0 | 3.4 / 2.9 / 2.9 | 4.0 / 4.4 / 4.6 |
| Cannot pay, a day, days 31-60 | 0.0 | 0.0 | 0.1 | 0.7 |
| Day 30: gold / bread / wood / people | 88/271/75/469 | 104/207/52/307 | 81/86/31/296 | 64/13/25/274 |
| Day 60: gold / bread / wood / people | 128/526/153/1088 | 168/367/65/690 | 136/30/33/657 | 91/7/22/465 |
| Never leaves the hall: cannot pay a day, days 31-60 | 0.2 | 0.3 | 0.7 | 2.7 |

**How hard should it be?** Medium keeps about three real dilemmas of eight or nine decisions a day for the whole two months.
Hard is only fair to players who use the side places: without them, a third of the visitors cannot be paid.

What these options do not solve:
- A keen player still drowns in bread (1545 on day 60 in medium). That comes from the kitchen and the fishing, not from characters.
- Hard keeps bread near 0 from about day 22, and people look pale then. In medium it reaches 0 in 29% of the kingdoms, around day 56;
  without the side places it does in all of them, around day 32.
- With "can pay", the player must learn that he cannot pay. Say it only about what is missing. Never show what he would gain.
