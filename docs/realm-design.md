# The realm: countries, diplomacy, town, army and battle

This is the plan for five systems that belong together. **All five are built.** Only one thing of the plan is missing: the king cannot march
out himself, he only defends his town.

| System | State | Files |
|---|---|---|
| 1. Map and perks | built | `src/realm/countries.js`, `map-maker.js`, `map-view.js` |
| 2. Diplomacy, alliances, wars | built | `src/realm/relations.js`, `visitors.js`, `words.js` |
| 3. Town | built | `src/town/*`, `src/court/words/town.js` |
| 4. Army | built | `src/realm/army.js`, `army-people.js`, `army-words.js` |
| 5. Battle on the grid | built, defence only | `src/realm/war.js`, `src/battle/*` |

## How they feed each other

```
 visitors ──► relations ──► alliance ──► allied troops ─────┐
    │             │                                         ▼
    │             └──────► tension ──► war ──► stakes ──► BATTLE
    │                                                    ▲  ▲  │
    └──► buildings ──► goods ──► upkeep ──► army ────────┘  │  │
              └──────────► walls, towers, riders ───────────┘  │
    ▲                                                          │
    └── gold, fields, happiness / dead people, a damaged house ◄─┘
```

The hall stays the centre. The king never opens a menu to make war or peace. Somebody stands before him and asks, and he says yes or no.

**One rule for all five:** every number has one home. The other systems read it there.

| What | Its home |
|---|---|
| What a country thinks of us | `countries.relation[id]` |
| Alliances and wars | `countries.pacts`, `countries.wars` |
| Levels of the buildings | the part of the town |
| Settled people | `people`, as today. The army takes no copy of them |
| Trained squads, equipment, morale | the part `army` |

## 1. Map and perks (built)

One number, the seed, makes the whole map: 180 x 80 pixels, our kingdom in the middle, five countries around it and one island. The sea is in
the east, as on the map of the kingdom. Only the seed is saved.

The six neighbours are the six rulers of the Round Table. Four of them wrote letters already (Hills, Isle, Snow, Marsh). The other two, the
Woods with King Alder and the Dunes with Queen Amara, sat at the table but had no country yet.

```js
// always the same, in COUNTRIES
hills: { title: 'The Hills', ruler: 'King Duncan', land: 'hill', colors: [...], fits: ['long-bows', 'good-roads', ...], grudge: 'woods' }

// another one in every kingdom, from makeRealm(seed).countries
hills: { id: 'hills', capital: { x: 57, y: 15 }, size: 1749, borders: { ours: 49, snow: 9, marsh: 54, woods: 8 }, hasCoast: false, strength: 51, perk: 'good-roads' }
```

**Strength** goes from about 31 to 77. The player reads words: a small, fair, strong or huge army. The six are always spread out, so there is
always a weak one and a very strong one.

**Perks.** No two countries have the same one.

| Perk | Effect | Works |
|---|---|---|
| Good roads | trade with them brings 30% more | now |
| Fast ships | as an ally: 10% more gold from our ships. In a battle their help arrives one round earlier | now / battle |
| Full barns | as an ally: supper costs 10% less. Our army costs 30% less | now / army |
| Cool heads | a bad answer hurts the relation 25% less | now |
| Long bows | archers: +1 attack, +1 range | battle |
| Heavy horses | riders: +1 attack, +1 step | battle |
| Long spears | spears: +2 against riders | battle |
| Thick walls | +2 defence when they are attacked at home | battle |
| Good healers | half of the lost soldiers come home | battle |
| Quiet scouts | their side sees where the other side stands before it places its own | battle |
| Master smiths | +1 equipment for all | battle |
| Marching songs | +15 morale | battle |

A perk works for its country against us, and for us when that country is our ally: `countries.allyEffect('upkeep')`.

## 2. Diplomacy (built)

### One number, seven states

| Relation | State | What it means |
|---|---|---|
| agreed | **Allied** | shares its perk, has wishes, later sends troops |
| 50 to 100 | Trusted | their ruler may come and offer an alliance |
| 25 to 49 | Friendly | gifts in the morning, as before |
| -11 to 24 | Neutral | |
| -34 to -12 | Cool | bills and pranks, as before |
| -69 to -35 | Tense | messengers come with complaints |
| -100 to -70 | War danger | the last question before a war |
| declared | **At war** | no letters, no trade, no visits |

An alliance and a war are not numbers. They are agreed or declared, so they are saved beside the relation.

The five hearts of the old friendship are gone as a number. A heart is now 20 points, and the letters, gifts and pranks read it from there.

### What moves it

```js
countries.change('hills', -14, 'the road through your fields'); // the only way to move a relation
```

| What | Points | Why so much |
|---|---|---|
| Answer to a messenger | 10 to 20 | after three good ones they trust us, when nothing else comes between |
| The same answer for another country | -5 to -10 | half as much: nobody can please all six |
| Answer to a letter | +12 / -8 | letters come often, so they are weaker |
| Trade, present in the evening | +5, +6, a favourite one +10 | **only up to 40**: nobody can buy an ally |
| A hard case that a ruler likes or not | +5 / -4 | a side effect, not the main thing |
| Every third day | 1 step back to 0 | 2 in a season, 8 in a year. Nobody is angry for ever. An ally does not cool down below 40 |

The country remembers its last four reasons. The panel on the map shows them: "+18 the road through your fields".

### Visitors

Every request is a row with one line more than usual:

```
@ envoy hills | the road through your fields | hills 18, woods -10 | hills -14
```

There are 62 requests: 20 usual ones, 6 offers of an alliance, 12 wishes of allies, 18 messages of tension and 6 offers of peace. One guest gives them
his place, every second day. While something urgent waits, they have it every day. They start in the village, as the letters did.

**Alliance.** From 50 on the ruler comes himself. A yes lifts the relation to at least 65 and annoys one other country, his grudge. The ally has
a wish about every six days. Below 30 he sends our flag back.

**War.** Three messages lead there, at least three days apart: a complaint, trouble at the border, and a last question from the ruler himself.
The third one needs -70. Whoever pays wins time, and the chain begins again. Whoever refuses is at war. There is only one war at a time.

```js
countries.wars.dunes = {
  since: 34, reason: 'the golden gate',
  stakes: { win: { gold: 170, land: 1, fame: 6, thanks: 10 }, lose: { soldiers: 0.35, building: 1, morale: 21 } },
};
```

A war stops letters, gifts, trade and visits. What happens on its days stands in part 5.

A builder of the town goes first. When somebody of the town and somebody of the countries would come on the same day, the messenger waits until the
next one, but not with something urgent. In the game with the town that makes about seven requests and seven letters in 60 days.

**Measured** without the town (60 days, 10 kingdoms for each kind of king, played with `tools/balance/court.js`): a request every six days and a letter every nine, of
about 7 guests a day. The place comes from a usual guest. When it came from the special visitors or the regulars, the long stories took up to 40 days
longer, so it does not.

| King | Alliance | War |
|---|---|---|
| favours the Hills, and visits them in the evening | 10 of 10, from day 19 on | 1 of 10 |
| favours the Hills only in the hall | 3 of 10 | 3 of 10, with their enemies |
| is nice to everybody | 5 of 10, late | none |
| always annoys the Isle | none | 6 of 10, from day 37 on |
| answers by chance | 2 of 10 | none |

## 3. Town

The town has twelve buildings with the levels 0 (ruin), 1, 2 and 3. A visitor asks for level 1 of each of them, and the king builds the other two
himself in the evening. What they cost and what they bring stands in `src/town/data.js`. The table says what they are worth in a **battle**.
The wall and the barracks also keep thieves and wolves out.

```js
kingdom.part('town').levels = { market: 1, windmill: 2, bakery: 0, woodcutter: 1, stonemason: 0, smithy: 1, tavern: 1, chapel: 0, houses: 2, stable: 0, barracks: 1, wall: 2 };
```

| Building | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| **wall** | palisade: 9 to break, +1 defence behind it | stone wall: 10, +2, one watchtower | strong wall: 16, +2, two watchtowers |
| **barracks** | beds for 2 trained squads | 3 | 4 |
| **smithy** | iron of the usual kind. Without a smithy: -1 attack | +1 attack | +1 attack, +1 defence. All of it for spears, swords and riders |
| **stable** | riders may come | | riders go one step further |
| **woodcutter** | archers may come, 1 row of stakes on the field | 2 | 3 |
| **houses** | 1 squad of settled people | 2 | 3 |
| **tavern** | +5 morale | +10 | +15 |
| **chapel** | 1 of 10 dead people is not dead after all | 2 | 3 |

- An archer on a **watchtower** shoots one square further. The first watchtower comes with level 2 of the wall.
- A lost defence takes **one level** from one building. A bad night does the same, see `harm` in `src/town/town.js`. When nothing is left of it, its visitor comes back and asks again.

## 4. Army

The army is small on purpose: squads, not single soldiers. A squad stands on one square of the grid. What each kind can do is the table `UNITS`
in `src/battle/rules.js`, and what an army costs is the table `ARMY` in `src/realm/army.js`.

**Where soldiers come from.** There is no button to buy one, before or during a battle.

| Who | How many | Where from |
|---|---|---|
| The guard of the castle | 1 squad of spears | they are always there |
| Trained squads | as many as there are beds in the barracks | recruits come to the hall and ask. After a no they come again a week later |
| Settled people | 1 squad for 30 people, at most the level of the houses | the captain asks whether she may call them, on the first day of a war |
| Allied troops | 2 squads of an ally, 3 from 85 on, at most 3 in all | every pact. Their perk comes with them |
| Called characters | at most 2 | people who have got something from us offer their help: Smoulder, Bramble, Bruna, Hazel, Button, Harold with his sheep |

At most nine squads stand on our side. **Upkeep** is 5 gold and 5 bread for each trained squad in a season, larger with the kingdom.
Whoever is not paid has 10 morale less.

**Morale** begins at 60. The soldiers have eight wishes: better soup, shoes, a day off, a drum. A yes costs goods, a no costs morale and something else.
An unhappy town pulls it down, too. There is no menu for it, only people who ask.

Hurt men get up again, one on every second day. A called character who is beaten does not die. He stays at home for 12 days.

## 5. Battle

### The days of a war

| Day | What happens |
|---|---|
| 1 | The captain asks whether she may call the people of the town |
| 2 | Somebody offers his help, or a man wants logs for one more row of stakes |
| 3 | They are here. The king comes up on the wall, or he stays in bed and the captain does it alone, with 10 morale less |
| won | The next day they ask for peace. After a no they come again, with one squad less and half of the gold |
| lost | They take what they came for and go home. The war is over |

### Before the fight

1. **The stakes** are shown, with numbers. It is the only place in the game where that happens before an answer.
2. The player may move his squads on the first three columns. Everybody stands well already, so *Begin* works at once.
3. What it costs is decided and saved as soon as the fight begins, so nobody gets a second try by opening the page again.

**The field** is 10 x 6 squares. The land comes from the map: `borderlandWith(realm, 'dunes')` counts the hills, trees and water on both sides of
our border with that country. So a war with the Woods is fought between trees. The Isle has no border with us, so it lands on our coast.

| Square | Effect |
|---|---|
| Hill | +1 defence, archers shoot one square further |
| Trees | +1 defence, whoever goes in stops |
| Water | nobody goes in |
| Stakes | riders stop |

### The fight

It runs by itself, about 20 seconds, with a button to skip. The numbers are in `src/battle/rules.js`, and nothing there needs the page.
The film of it (`story.js`, `scene.js`) is only a question of the second: the same second is always the same picture.
Every squad acts once in a round, the fast ones first. It goes to the nearest enemy and hits him.

- Damage = attack - defence, at least 1. A squad with half of its men hits three quarters as hard.
- One hit of six counts twice. This chance comes from the seed of the battle, so opening the page again changes nothing.
- With a wall, our squads wait behind it. The enemy has to break one piece of it first, and whoever stands behind that piece may hit him.
- Without a wall our squads keep their place until an enemy is near.
- The attack of a perk counts half: a whole point for all archers of an army would decide every battle alone.
- Every beaten squad costs its side 6 morale. Under 50 a squad runs away when only a third of it is left.
- An army **gives up** when it has only 40% of its men left. With high morale (80) it stays until 30%, with low morale (under 30) only until 55%.
- After 12 rounds the attacker goes home.

### How strong the enemy is

`squads = strength / 15 + 0.7 * rank`, rounded, between 3 and 8, and one less in the first battle of a king. Who they are stands in
`ENEMY_ARMIES`. The table shows how often our 5 squads (2 spears, 2 archers, 1 settled) win, 300 battles for each number, iron of the usual kind, morale 60:

| | against 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|
| Open field | 85% | 46% | 16% | 3% | 0% |
| Wall 1 | 99% | 96% | 89% | 49% | 21% |
| Wall 2 | 100% | 99% | 94% | 72% | 36% |
| Wall 3 | 100% | 100% | 100% | 98% | 80% |

- **One squad decides a lot.** So an ally or a called character is worth more than any amount of gold, and no gold can buy a soldier.
- **The palisade is worth about two squads, the strong wall more than three.** So the first wall is the best bargain, and that is right for a village.
- Without a wall a bad war is lost. The stakes say so in words before it begins.

**In whole kingdoms.** 44 kingdoms with the *sensible* player of `tools/balance/court.js`, 75 days each:

| King | Kingdoms that saw a war | First battle won | All battles won |
|---|---|---|---|
| builds, and trains soldiers | 15 of 44 | 10 of 15 | 16 of 21 |
| does neither | 11 of 44 | 6 of 11 | 10 of 17 |

Most first battles came between day 26 and day 34. A battle that was won killed about one of 200 people (at most 2.4%), a lost one about 9 of 100
(at most 10%). These are few battles, so look at the direction and not at the last digit.

### Stakes

| | Meaning |
|---|---|
| gold, won | twice their strength, times the size of our kingdom, and half of it every time they come again |
| gold, lost | a part of what is in the chest |
| fields | up to three from each country. Each one brings bread every season and can be seen on the map |
| thanks | points with the country that has a grudge against the beaten one |
| people | four of ten who fell do not get up again, less with a chapel. A lost battle kills people of the town, too. Never more than a quarter |
| a house | one building loses a level, only when we lose |
| mood | of the town and of the soldiers |

Afterwards people come to the hall because of it: a widow, a prisoner, the one who ran away, the man whose roof is gone, somebody who wants a stone
with the names.

A lost war never ends the game. After it the relation stands at -45.

## What is saved

| Part | Holds | State |
|---|---|---|
| `countries` | seed, relations, reasons, pacts, wars with stakes | built |
| `country-visitors` | who came when, how far each quarrel is | built |
| `town` | levels, who has asked, the last harvest | built |
| `army` | the guard, squads, morale, which wish was asked when | built |
| `war` | the day of the war, who helps, the seed of the battle, fields, dead people, who still comes because of it | built |

- The map itself is never saved. Whoever changes `map-maker.js` changes the map of every player, so a test holds the fingerprint of one map.
- **Old kingdoms** load. They get a seed, and their hearts become points (3 hearts = 60).

## What is used again

| Need | Exists already |
|---|---|
| Letters, gifts, pranks, trade, the windows of four rulers | `src/life/neighbours.js` |
| Faces and voices of all six rulers | the Round Table, `src/court/table.js` |
| Prices that grow with the kingdom | `court.scaled`, `courtScales` |
| Who was treated well | `kingdom.part('so-far')` |
| Effects of an ally or a building | `bonuses.add(...)` |
| Pixel figures for squads | `PixelLayer` and the people in `src/people.js` |

## Open questions

1. Should the king be able to **start** a war himself? Now only the others declare one, after three warnings. Then marching out would come next:
   without walls, stakes and settled people.
2. How often should there be a war? Now a careful king hardly ever sees one. A king who has never had one makes a neighbour envious once, from day 12 on.
3. Is it fine that a new kingdom hears nothing of the countries before it is a **village**?

Decided: a war costs people, not only soldiers.
