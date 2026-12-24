# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion), a round on the stories, and
Stage 3 (the newspaper, in three rounds). Next: Stage 4 (the daily object).

## Stage 3: the newspaper

One static page with ten issues, one per century. How to view it is in README.md.

`npm run variety` on 100 villages each. The last column was never used while writing
(`--from 50101`):

| Measure | Seeds 1-100 | Unused seeds |
|---|---|---|
| Issues with 3, 4 and 5 stories | 7, 269, 724 | 5, 263, 723 |
| Kinds of story per village (median) | 21 | 21 |
| Kinds of lead per village (median) | 8 | 8 |
| Names the paper goes by per village (median) | 8 | 8 |
| Stories per village that follow up an earlier one (median) | 6 | 6 |
| Fragments used again within a village, stories | 0.3% (worst 1.4%) | 0.3% (worst 1.7%) |
| Fragments used again within a village, small print | 0.0% (worst 1.6%) | 0.0% (worst 1.6%) |
| Story lines already met in the village before | 9.0% (worst 13.3%) | 8.9% (worst 15.5%) |
| Words per issue | about 1,120 | about 1,120 |

The bank holds 3,921 hand-written fragments, of which 3,596 were printed at least once.

The third round, before Stage 4:
- One family used to fill a late village. See the engine below.
- Rare stories were forgotten within a generation, so the paper hardly ever told one. Now crows,
  sealskins and a voice in the spring turn up, there are eleven new marvels, and a quiet old story
  sometimes gets its turn.
- About 630 new lines, written where neighboring villages were found to share most, and wherever a
  slot had only one.
- On wide screens the column beside the lead was often longer than the lead and left a hole in the
  page. The items beside it are now chosen to fit.

Good ones to read:
- Seed 91003, shown first: five people drown in 352. They become seals, then a feast, a faith, a
  feud, and the name of the paper.
- Seed 91001: a thin man sits at every table while two hundred starve.
- Seed 93001: a bargain with the sea, and what the sea came back for.
- Seed 50145: a village that dies out in 141. The papers after that are blank.

Read in full in this round: 91001, 91002, 91003 and 93001. A few last lines were written after
that and have been checked by the tests and a search for slips, not read in place.

Weak:
- A reader who plays many villages will still learn the shapes: an issue is a lead, a quote, an
  aside. New lines help less with each round. Player objects (Stage 4) should help more.
- About 53 of 909 slots were not printed in 100 villages. They are for deeds that seldom become
  legends, such as a feud long since made up.
- A chain of causes sometimes sets two events side by side that have little to do with each other
  for the reader, such as a storm and a theft years later.

**Browser check: passed** in Chromium 159, Firefox 162 and WebKitGTK 2.52 (Safari's engine): same
text as Node for three villages, arrow keys, Back, no sideways scrolling, no errors. With the
processor slowed six times, like a cheap phone, the first issue took 2.7 seconds and a jump
straight to century 10 took 12. The page counts the years meanwhile and its buttons keep working.
Not checked: a real phone, and Safari on an Apple device.

GitHub runs the type check, the tests and the build on every pull request
(`.github/workflows/check.yml`).

## The engine (0.10.0)

100 villages per batch, 1,000 years each:

| Seeds | Survived | Over 200 people | Largest population | Repetition (median) | Longest dull period |
|---|---|---|---|---|---|
| 1-100 | 100 | 0 | 176 | 11% | 36 years (seed 3) |
| 7001-7100 (never used before) | 100 | 0 | 180 | 10% | 32 years (seed 7100) |

Every legend traced back to a true event. In another 200 villages (50001-50200), one died out:
50145, in year 141, after a cold spell that began in 63. Seeds already looked at, besides these:
1001-1100, 2001-2100, 3001-3032, 4001-4100, 5001-5100, 6001-6100, 8001-8200, 40001-40060,
90001-90060, 91001-91003, 92001-92048, 93001-93002. Use new ones next time.

Compared with 0.9.0:
- **Surnames.** The largest family is typically 32% of a village, down from 50%, and at worst about
  77%, down from 99%. A couple tends to keep the rarer of their two names, and a crowded family
  branches sooner.
- **First names** are chosen to look unlike those already in use.
- **An odd story lasts.** A story unlike any other in a person's head is easier to keep. Kinds of
  story older than 100 years, found in 48 villages: 28, up from 21.
- **More kinds of event** happen: wars need fewer people, woods and fish run out sooner.
- About forty more harmless rules, such as not sharpening a hoe on a feast day.

**Browser check: passed.** Chromium 159 gives exactly the same histories, reports and resumed
saves as Node (6 seeds). For 0.9.0 the same was checked in Firefox and WebKitGTK; for 0.10.0
those two were checked through the newspaper's text. 1,000 years took 0.9 to 1.8 seconds on this
machine; phones will be slower.

Good ones to read:
- `npm run legend -- --seed 91003`: the seal people.
- `--seed 3`: a banished killer flies away as a crow, and becomes the law on killing.
- `--seed 7`: seal meat is banned twice, and each ban helps to starve eleven people.
- `--seed 42`: a stone raised by someone who hoped never to be forgotten. Someone else is.
- `npm run life -- --seed 42`: an honest elder, falsely accused twice, burns down a house.

Histories change with the engine version, so these examples only fit 0.10.0.

## Key decisions and why

- **Beliefs are structured claims, not text.** Text is made only in `src/report`.
  This lets the engine compare, merge and act on beliefs, and keeps each change exact.
- **One retelling changes one thing**, with recorded reasons, and each kind of change
  is limited per story. Without limits stories turned to noise.
- **Living witnesses rarely change a story.** It stays close to the truth until they
  die, so distortion comes with generations.
- **Customs need wide belief for years, and can end.** They first lasted 700 years or
  more and froze the village. Now a typical one lasts about 150.
- **Wars are between families or believers inside the village.** There are no rival
  settlements, which keeps every cause traceable to people the reader knows.
- **Murder, affairs, executions and famine are allowed and told plainly.** Infant
  deaths appear only in totals.
- **The population is limited by food, sickness and storms, not by a clamp.** Small
  villages recover because storm and boat losses scale with population, the marriage
  age gap widens, and births rise when food is plentiful. Arrivals stay at a fixed low
  rate (`ARRIVALS_PER_YEAR`) and never respond to trouble.
- **Some crowds are stopped.** Scapegoating always ended the same way, so one brave
  person can now turn a crowd back (`defended`).
- **Saves from another engine version are refused** rather than continued wrongly.
- **Dated inputs are accepted and logged now**, so objects can be added later without
  a redesign.
- **Marvels are limited to one per story, and one story at a time.** Which story can
  become which marvel is a fixed list, so every marvel fits its true event.
- **A deed changes sides only for a reason:** the teller is kin, resents the family, or
  more than 130 years have passed.
- **Women in villages under 40 people may have children outside marriage, openly, when no
  free man is left.** Before this, small villages died out for lack of couples (93 of 100
  survived). It adds no migrants.
- **Save the recipe, not the world:** seed, dated inputs and engine version. Replaying
  1,000 years takes about 2 seconds or less. `saveRecipe` and `replay` do this. A finished world is up to 6 million characters, too
  big for localStorage.
- **Keep old engine builds.** A game lasts 10 real days, so each game should load the
  engine version it started with (for example `/engine/0.10.0/`). No migration is needed.
  `engineOf` reads the version from a save. Hosting the old builds comes with the browser game.

## Known problems

Stories:
- The list of marvels and harmless rules is fixed. After a few dozen villages a reader will
  recognise "nothing has grown there since" and "no one may carry a knife after dark".
- "It ended only when..." is common among the best disaster legends.
- A new lesson often has no link to the teller beyond a trait.
- "Too many people for the land" is still the most common single cause of famine.
- Villages still have quiet stretches of up to about 35 years.

Technical:
- Villages have reached 193 people. Nothing clamps the number, so a rare seed could pass 200.
- Villagers do not react to player inputs yet (Stage 4).

## What comes next

### Stage 4: the daily object

After reading an issue, the player leaves one object on the island for the next century.
Villagers find it, do not know what it is, and explain it to each other. Over generations it
may become a tool, a relic, a law, a feast, a religion or a cause of war. The next issues
report what they believe about it. This is the player's only action, so it must be felt.

- The engine already accepts dated objects (`PlayerInput`, `addInput`) and logs them as true
  events. Nobody reacts to them yet.
- Objects should work through the memory system that exists: a true find, a first account by
  the finder, then the seven distortions, then customs.
- The object itself is true and plain. Any power it has is only believed.
- The paper never explains the object. It may not even use its name, since villagers have none.
- Histories change, so the engine version goes up. A village given nothing should still be
  worth reading.
- The page prints later centuries ahead of the reader. That has to stop once a choice can
  change them.

### Later stages (order is a suggestion; the owner has not specified them)
- Saved games and the real-day timer (one century per real day).
- Final reveal: the true history beside the villagers' version.
- Map, art, sound. Hosting, with old engine builds kept.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
