# Balance: what was measured, and three options

> **Out of date, except the harbour.** The other numbers belong to the game before the days by role and the new goods. They will be measured again
> before anybody chooses an option. Since then prices also round a half up, so the options would give slightly other numbers.

Nothing in the game was changed. `tools/balance/` loads the real files of `src/` and plays kingdoms without drawing them.
All numbers: 1000 kingdoms x 60 days for every player, place setting and option (72 combinations).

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

## The harbour (measured again, up to date)

`node tools/balance/harbour.js 1000` plays 1000 kingdoms x 60 days with the current 117 guests; `GAME_FOLDER=<copy>` measures an older
version. One hour is an hour of play, a day of 7 guests takes 103 s. Every 10 days the player sleeps for 8 hours.

**The hall brings 4.0 gold a day in days 1-30 and 5.4 later** (always yes), which is about 140 and 190 gold an hour, or 2 to 3 a minute.
Mixed answers bring 1.6 and 2.5 a day. Visitors ask for nearly as much as they bring. Nine of ten days bring at most 12 gold.
The harbour used to be made for a hall with 12 gold a minute.

| | before | now |
|---|---|---|
| First boat | 180 gold an hour | 6 |
| Whole fleet with everything | 3666 gold an hour | 48 |
| A night away: first boat / whole fleet | 10 (a full chest) / 75, with the master 2191 gold | 1 / 10 gold, with the master the same |
| All ships, upgrades and the master | 2020 gold | 334 gold |
| A purse while fishing | 5 gold | 1 gold |

Rules that keep it so:
- **Every step adds a whole number of gold an hour** for the fleet (`perHour`), so nothing is lost by rounding and the cards tell the
  truth. The trips only decide when the gold arrives. A part of a coin waits for the next ship and is saved inside `gold`.
- **The crews rest after 4 minutes of sailing in one day of the king** (`WORK_A_DAY`). Long games in the forest or a page that stays
  open all night bring no more. A usual day in the hall is shorter than that.
- **The shop never takes the king's last 10 gold** (`KEPT_FOR_KING`). Without this rule, a keen player who buys everything he can had
  no gold in 27% of the kingdoms (days 1-30), with it in 8% (both measured before the side places were cut).

Gold a day from the hall and from the harbour, and how many kingdoms had an evening without any gold:

| Player, side places | days | hall | harbour before | harbour now | no gold before | no gold now |
|---|---|---|---|---|---|---|
| Always yes, off | 1-30 | 4.0 | - | - | 16% | 16% |
| Always yes, casual | 1-30 | 4.0 | 2.6 | 0.3 | 7% | 17% |
| Always yes, keen | 1-30 | 3.9 | 8.2 | 0.8 | 16% | 13% |
| Always yes, keen | 31-60 | 5.4 | 13.5 | 2.2 | 10% | 0% |
| Mixed, off | 1-30 | 1.6 | - | - | 7% | 7% |
| Mixed, casual | 1-30 | 1.7 | 1.3 | 0.2 | 4% | 7% |
| Mixed, keen | 1-30 | 1.7 | 4.2 | 0.4 | 11% | 6% |
| Mixed, keen | 31-60 | 2.5 | 11.5 | 1.4 | 12% | 5% |
| Careful, off | 1-30 | 3.6 | - | - | 0% | 0% |
| Careful, casual | 1-30 | 3.7 | 2.2 | 0.3 | 0% | 0% |
| Careful, keen | 1-30 | 3.7 | 7.2 | 0.7 | 12% | 0% |
| Careful, keen | 31-60 | 5.3 | 13.5 | 2.3 | 11% | 0% |

A casual player no longer gets the gold that used to hide a poor evening: his kingdom is now about as poor as one without a harbour,
and an evening without gold is still rare (1.2% of all evenings instead of 0.5%).

## The side places (measured again, up to date)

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

What lasting guests bring every morning (together 1 a day in the first 30 days) and the sea festival (one person for 4 gold, the hall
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

Worth in 30 days for a normal player, with the gifts of every morning (people count 2, the rest 1).

| Character | Worth | Why |
|---|---|---|
| Woody the Woodcutter | +44 | 47 wood, as much as the next three together, for almost nothing |
| Prince Leander | +36 | 22 gold and 7 people in one free visit |
| Doug Deepwell | +30 | one more person every morning, for ever |
| Linus Hum | +26 | one more bread every morning, for ever |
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

Just outside: Dame Tally Coffers (one more gold every morning, for ever) and Paloma Daub (20-25 gold and nothing back).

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

## Rules for new characters

These are proposals; only the options above were simulated.

- **Value:** 1 gold = 1 bread = 1 wood, one person = 2. These values fit the 233 visits with a price and a gain best.
- **Budget of a visit:** what it brings is worth twice what it asks (the average today is 2.0). Ask 3-7, and leave at most +6.
- **Budget of a character:** at most +15 in 30 days. Who comes often (`often`) gets the smaller visits.
- **Free visits:** at most one in five (today 72 of 330), worth at most 6.
- **For ever:** one of something every morning is worth about 16 in the first 30 days and never stops, so it needs a real price first.
- **Wood:** visitors ask for 264 wood and bring 174 in the whole game. The next characters should rather bring wood.
- **A no with a price** makes the best dilemmas. Only 8 of 330 visits change something after a no. One of
  them (Griselda's giant loaf) gives more for a no than for a yes.
