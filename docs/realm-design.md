# The realm: countries, diplomacy, town, army and battle

This is the plan for five systems that belong together. **Built:** the map, the perks, the relations, their visitors, and the town. The army and
the battle are only planned here.

| System | State | Files |
|---|---|---|
| 1. Map and perks | built | `src/realm/countries.js`, `map-maker.js`, `map-view.js` |
| 2. Diplomacy, alliances, wars | built, a war waits for its battle | `src/realm/relations.js`, `visitors.js`, `words.js` |
| 3. Town | built, what it does in a battle is designed here | `src/town/*`, `src/court/words/town.js` |
| 4. Army | designed | - |
| 5. Battle on the grid | designed | - |

## How they feed each other

```
 visitors ──► relations ──► alliance ──► allied troops ─────┐
    │             │                                         ▼
    │             └──────► tension ──► war ──► stakes ──► BATTLE
    │                                                    ▲  ▲  │
    └──► buildings ──► goods ──► upkeep ──► army ────────┘  │  │
              └──────────► walls, towers, riders ───────────┘  │
    ▲                                                          │
    └── gold, land, happiness / fewer soldiers, a damaged house ◄┘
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

**Until the battle exists**, a war only stops letters, gifts, trade and visits. After six days somebody offers peace, and again every five days.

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
himself in the evening. What they cost and what they bring stands in `src/town/data.js`. This table is what the **battle** will read, with
`kingdom.part('town').levelOf('wall')`. The wall and the barracks do something already: they keep thieves and wolves out.

```js
kingdom.part('town').levels = { market: 1, windmill: 2, bakery: 0, woodcutter: 1, stonemason: 0, smithy: 1, tavern: 1, chapel: 0, houses: 2, stable: 0, barracks: 1, wall: 2 };

const DEFENCES = { wall: [null, { men: 8, cover: 1, towers: 0 }, { men: 12, cover: 2, towers: 1 }, { men: 16, cover: 2, towers: 2 }] }; // by level
```

| Building | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| **wall** | palisade: 8 to break, +1 defence behind it | stone wall: 12, +2, one watchtower | strong wall: 16, +2, two watchtowers |
| **barracks** | keeps 2 trained squads | 3 | 4 |
| **smithy** | equipment 1: spears | equipment 2: swords | equipment 3: +1 defence for swords |
| **stable** | 1 squad of riders | 2 | 2, and +1 step |
| **woodcutter** | 1 row of stakes on the field | 2 | 3 |
| **stonemason** | a broken wall costs a quarter less | half | half, and it stands again after one day |
| **houses** | 1 squad of settled people | 2 | 3 |
| **bakery, windmill** | together from level 2: upkeep in bread is 1 less for each squad | | |
| **tavern** | +5 morale | +10 | +15 |
| **chapel** | 1 of 10 lost soldiers comes home | 2 | 3 |
| **market** | nothing on the field. It pays for the rest | | |

- An archer on a **watchtower** shoots one square further. The first watchtower comes with level 2 of the wall.
- The walls help only when **we are attacked**. When we march out, only units, equipment and morale count.
- A lost defence takes **one level** from one building: the one that stands nearest to the hole in the wall. A bad night does the same already, see `harm` in `src/town/town.js`. When nothing is left of it, its visitor comes back and asks again.

## 4. Army

The army is small on purpose: squads, not single soldiers. A squad is one figure on the grid.

```js
const UNITS = {
  militia: { men: 9,  attack: 3, defence: 0, range: 1, moves: 1 }, // settled people with a fork
  spear:   { men: 10, attack: 3, defence: 1, range: 1, moves: 1, againstRiders: 2, needs: { barracks: 1, smithy: 1 } },
  archer:  { men: 7,  attack: 3, defence: 0, range: 3, moves: 1, needs: { barracks: 1, woodcutter: 1 } },
  sword:   { men: 12, attack: 4, defence: 2, range: 1, moves: 1, needs: { barracks: 2, smithy: 2 } },
  rider:   { men: 9,  attack: 4, defence: 1, range: 1, moves: 3, needs: { barracks: 2, stable: 1 } },
};

army = {
  squads: [{ unit: 'spear', men: 10 }, { unit: 'archer', men: 5 }], // trained, hurt ones stay hurt until they are healed
  morale: 60, // 0 to 100
  given: { bread: 12, equipment: 1 }, // what the king has sent them
};
```

**Where soldiers come from.** There is no button to buy one, before or during a battle.

| Who | How many | Where from |
|---|---|---|
| Settled people | 1 squad for 40 people, at most as many as `houses` allows | they are the `people` of the kingdom. The lost ones are really gone |
| Trained squads | as many as `barracks` allows | recruits come to the hall and ask to be trained, 4 people for each squad |
| Allied troops | 2 squads of an ally, 3 from 85 on, at most 3 in all | every pact. Their perk comes with them |
| Called characters | at most 2 | people whom we have treated well |

**Upkeep:** 1 gold and 1 bread for each trained squad every morning, larger with the kingdom like every other price (`court.scaled`). Four squads cost
as much as one average visitor a day. So an army can be felt, but it does not eat a kingdom that says no sometimes. When the king cannot pay, morale falls by
10 and nobody leaves on the first day. At 0 one squad goes home.

**Morale** begins at 60. The captain comes to the hall and asks for things: better soup, new boots, a day off. A yes costs goods and gives 8 to 15. A no costs 5.
An unhappy town pulls it down, too. The goods never have a menu, only people who ask.

**Called characters** need no new list of friends. `kingdom.part('so-far')` knows every visit: whoever got a yes at least twice, and the last time, can be called.

```js
const CALLED = {
  edgar: { as: 'sword', gift: { morale: 10 }, says: 'I knew it would be today. I have slept in the armour.' },
  hazel: { as: 'archer', gift: { range: 1 }, says: 'I shall stand between the trees. Do not look for me.' },
  mira:  { as: 'sheep', gift: { blocks: 1 }, says: 'They only stand there, sire. But they stand there very well.' }, // a flock that nobody can pass
};
```

A called character who is beaten does not die. He is hurt, stays away for 12 days, and remembers it.

## 5. Battle

### Before it

1. A messenger says that they come in **two days**. The king chooses between two answers: *march out* or *stay behind the walls*.
2. **The stakes** are shown, with numbers. It is the only place in the game where that happens before an answer.
3. The player puts his squads on the first three columns. Everything stands somewhere sensible already, so *Begin* works at once.

```js
battle = {
  seed: 90125, with: 'dunes', kind: 'defence', // or 'attack'
  field: { width: 10, height: 6, squares: ['grass', 'tree', 'hill', 'water', 'stakes', ...] },
  ours:   [{ unit: 'spear', men: 10, x: 2, y: 3, from: 'army' }, { unit: 'rider', men: 9, x: 0, y: 1, from: 'ally snow' }],
  theirs: [{ unit: 'rider', men: 9, x: 7, y: 2 }],
  walls: [{ x: 3, y: 0, men: 12 }, ...],
  stakes, // the same object that the war holds
};
```

**The field** is 10 x 6 squares. The land comes from the map: `borderlandWith(realm, 'dunes')` counts the hills, trees and water on both sides of
our border with that country. So a war with the Woods is fought between trees. The Isle has no border with us, so it lands on our coast.

| Square | Effect |
|---|---|
| Hill | +1 defence, archers shoot one square further |
| Trees | +1 defence, whoever goes in stops |
| Water | nobody goes in |
| Stakes | riders stop |

### The fight

It runs by itself, about 20 seconds, with a button to skip. Every squad acts once in a round, the fast ones first. It goes to the nearest enemy and hits him.

- Damage = attack - defence, at least 1. A squad with half of its men hits three quarters as hard.
- One hit of six counts twice. This chance comes from the seed of the battle, so opening the page again changes nothing.
- With a wall, our squads wait behind it. The enemy has to break one piece of it first.
- Every beaten squad costs its side 6 morale. Under 50 a squad runs away when only a third of it is left.
- An army **gives up** when it has only 40% of its men left. With high morale (80) it stays until 30%, with low morale (under 30) only until 55%.
- After 12 rounds the attacker goes home.

### How strong the enemy is

`squads = strength / 15 + rank`, rounded, between 3 and 8. A small country meets a village with 3, a huge one meets a city with 8.

I played the rules on paper with a small throwaway simulation (600 battles for each number, placed without much thought). It is not in the
repository. The table shows how often our 5 squads (2 spears, 2 archers, 1 settled) win:

| | against 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|
| Open field | 98% | 53% | 7% | 0% | 1% |
| Wall 1 | 100% | 98% | 90% | 49% | 27% |
| Wall 2 | 100% | 98% | 89% | 64% | 29% |
| Wall 3 | 100% | 100% | 100% | 90% | 76% |

- **One squad decides a lot.** So an ally or a called character is worth more than any amount of gold, which is what the user wants.
- **The palisade is worth about two squads, the strong wall more than three.** So the first wall is the best bargain, and that is right for a village.
- Without a wall a bad war is lost. The stakes say so in words before it begins: "They are more."

### Stakes

```js
stakesOf(57, 1.5) // strength 57, a village
// { win: { gold: 170, land: 1, fame: 6, thanks: 10 }, lose: { soldiers: 0.35, building: 1, morale: 21 } }
```

| | Meaning |
|---|---|
| `win.gold` | twice their strength, times the size of our kingdom. It is one big thing (100 to 250 gold in `docs/balance.md`), never a fortune |
| `win.land` | new fields at the border. Each one brings bread every morning and can be seen on the map |
| `win.fame` | happiness on the evening after it. No new number |
| `win.thanks` | points with the country that has a grudge against the beaten one |
| `lose.soldiers` | this part of our squads. A winner loses what really fell |
| `lose.building` | levels that one building loses, only in a defence |
| `lose.morale` | morale of the army |

A lost war never ends the game. After every battle the war is over: `countries.endWar(id)`, and the relation stands at -45.

## What is saved

| Part | Holds | State |
|---|---|---|
| `countries` | seed, relations, reasons, pacts, wars with stakes | built |
| `country-visitors` | who came when, how far each quarrel is | built |
| `town` | levels, who has asked, the last harvest | built |
| `army` | squads, morale, what was given, who is hurt | planned |
| `battle` | seed and places, only between the message and the end of the fight | planned |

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

## Next steps

1. **Army without a battle.** Recruits, the captain, upkeep, morale. It can be felt in the hall at once.
2. **Battle, defence only.** Stakes, placing, the fight, the end of a war. Then the offers of peace after six days become rarer.
3. **Marching out**, called characters and allied troops.
4. **Balance** with `tools/balance/court.js`: a player who fights, one who pays, and one who makes friends must all be able to reach the capital.

## Open questions

1. May a war cost **people**, or only trained squads? The plan says people. It is harder, but it makes a war matter.
2. Should the king be able to **start** a war himself? Now only the others declare one, after three warnings.
3. How often should there be a war? Now a careful king never sees one. Is one war in a reign that everybody gets a good idea?
4. Is it fine that a new kingdom hears nothing of the countries before it is a **village**?
