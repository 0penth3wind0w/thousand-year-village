# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion), Stage 3 (the newspaper) and Stage 4
(the object the player leaves), followed by a round of repairs before the finale. Next: Stage 5 (the finale).

## Stage 4: the object the player leaves

After each issue but the last, the player leaves one of three objects at one of four places, or
nothing. How to play is in README.md, the plan it was built from in docs/stage-4-plan.md, and the
reasons in DECISIONS.md.

`npm run objects` on seeds 31001-31100, never used before, with everything chosen by the seed:

| Measure | Result |
|---|---|
| Objects found | 804 left, all but two found, half of them within 9 years |
| Still talked about 100, 300, 500 years later | 81%, 58%, 32% |
| What they became at any time | war or feud 35%, relic 35%, tool 37%, law 31%, feast 31%, faith 14%, forgotten 20% |
| Different fates per object | 7 or 8 of 9, for every one of the 28 |
| Object stories among all memories | 13% (highest village 16%) |
| Customs about objects | 523 of 1,398 |

`npm run variety` on seeds 35001-35100, never used before, after the repairs:

| Measure | With objects | Nothing left |
|---|---|---|
| Issues with 3, 4 and 5 stories | 2, 161, 820 | 8, 282, 700 |
| Kinds of story per village (median) | 22 | 21 |
| Stories about objects | 18.7% (21.2% of leads) | none |
| Fragments used again within a village, stories | 0.2% (worst 1.1%) | 0.2% (worst 1.1%) |
| Story lines already met in the village before | 6.1% (worst 11.1%) | 7.9% (worst 14.1%) |
| Words per issue | about 1,310 | about 1,120 |

The bank holds 5,673 hand-written fragments. In 48 games, 197 of 376 objects found in time had a story of
their own in the very next issue, 36 more had one that asks what the thing is, and the rest had a line in
the small print. About two thirds of all objects get a story at some time.

Games worth reading (`npm run paper -- --seed 33006 --left ...`, or the same in the address):
- 33006, shown first, `duck.4,teeth.4,compass.8,ball.4,sign.0,cards.5,shoe.6,cushion.1,phone.4`: a
  duck that saw something and will not say what becomes a net marker with a feast for its finder,
  and a hundred years later nobody will give half a sack of barley for it. A bowling ball is there
  before the island is.
- 9813, `cards.1,cube.3,globe.11,sign.12,duck.12,suitcase.5,ball.2,whistle.10,-`: once a year the
  village nearly opens the suitcase.
- 9811, `globe.1,ball.7,-,bear.3,cards.0,tape.7,photo.8,plunger.3,teeth.7`: witnesses swear before a
  teddy bear.
- 9814, `clock.7,key.1,glasses.3,plunger.8,phone.7,sign.3,suitcase.1,musicbox.10,mirror.7`: a key
  that names babies, and a day on which it is tried in every hole on the island.
- 9812, `cone.1,umbrella.11,cube.7,shoe.5,tape.5,-,photo.7,mirror.2,whistle.9`: a guest who has sent
  one foot ahead.

Read by playing: 9401-9405 in a first round, 9801-9804, 9811-9814 and 33006 after the fixes (the object
stories and notes of all of these, and 33006 in full).

**Browser check: passed.** Whole games with all their issues come out exactly as in Node in Chromium 159 (six
seeds), Firefox 162 and WebKitGTK 2.52, the engine of Safari (four seeds each), and a game was played to the
end in all three. The page was looked at in phone, tablet and desktop size, and works with the keyboard only.
axe-core finds nothing. Not checked: a real phone, Safari itself, a screen reader.

### Repairs before the finale
No history changed, so the engine is still 0.11.0. What was wrong, and is not any more:
- The press forgot. By the end of a game the world had dropped half of the beliefs that printed stories rested
  on (1,552 of 3,042 in 40 games). The archive now keeps them (see Stage 5).
- Things that were broken, buried or sunk were visited, dusted and shown to guests.
- A stop sign was found under one arm, and a gnome behind the flour. A thing left standing where it was found
  was also carried home.
- Rules said "it" without saying what, or called the thing by another name than the story did.
- Speakers of 17 had mothers-in-law, and people remembered things sunk before they were born.
- A second split in the same faith was printed like the first.

GitHub runs the type check, the tests and the build on every pull request
(`.github/workflows/check.yml`).

## Stage 3: the newspaper

Ten issues, one per century. It was built in three rounds, with 3,921 fragments at the end of them.
On wide screens the items beside the lead are chosen to fit its length. With the processor slowed six times, like a
cheap phone, the first issue took 2.7 seconds (measured before Stage 4).

## The engine (0.11.0)

100 villages per batch, 1,000 years each:

| Seeds | Survived | Over 200 people | Largest population | Repetition (median) | Longest dull period |
|---|---|---|---|---|---|
| 1-100 | 100 | 0 | 179 | 10% | 33 years (seed 40) |
| 1-100, with objects | 100 | 0 | 177 | 9% | 26 years (seed 91) |
| 30001-30100 (never used before) | 98 | 0 | 188 | 11% | 33 years (seed 30038) |
| 30001-30100, with objects | 100 | 0 | 162 | 9% | 33 years (seed 30038) |

Every legend traced back to a true event. Seeds already looked at, besides these: 1001-1100,
2001-2100, 3001-3032, 4001-4100, 5001-5100, 6001-6100, 7001-7100, 8001-8200, everything from 9001 to
9900, 20001-20100, 31001-31100, 32001-32100, 33001-33036, 34001-34040, 34101-34168, 34201-34205, 34301-34372,
34401-34404, 34501-34509, 35001-35100, 35201-35212, 35301-35302, 35401-35403, 35501-35512, 40001-40060, 50001-50200, 90001-90060,
91001-91003, 92001-92048, 93001-93002 and 95001-95002. Use new ones next time.

Good ones to read, without objects:
- `npm run legend -- --seed 91001`: four drowned people followed a lamp down into the water. The ban
  that follows helps to starve ten.
- `--seed 42`: the earth shut its mouth, and one innocent family is blamed for it for centuries.
- `--seed 7`: the grain got up one night and walked into the sea.
- `npm run life -- --seed 42`: an affair, a fire, a killing, and a stolen sack at seventy-three.

Histories change with the engine version, so all examples here only fit 0.11.0.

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

Objects:
- **The player chooses, but cannot aim.** Object and place decide what is likely. Who finds it, and
  what they make of it, is out of the player's hands. Most of the fun is in reading, not in deciding.
- **An object left after issue 8 or 9 has little time.** It is found and argued over, and seldom becomes
  more. The finale should give these a proper end.
- About four in ten objects have no story of their own in the next issue, only a line, and a third never
  get one. Half of all objects are forgotten, often because they broke, within about 60 years.
- Four readings per object are recognized after a few games: the tape measure is always a snake, a
  tongue, a measurer or an arm. What happens to it still differs.
- Some connecting lines are shared by all objects ("It was said in the better house's voice"). They
  do not repeat within a village, but do between games.
- A third of all objects lead to a feud or worse, which is a lot. Quarrels are what the engine does best.
- The whistle, the key and the duck were never forgotten altogether, and the gnome and the cube never founded a faith, in 100 games.

Stories:
- A reader who plays many villages will learn the shapes: an issue is a lead, a quote, an aside.
- The list of marvels and harmless rules is fixed.
- A new lesson often has no link to the teller beyond a trait.
- "Too many people for the land" is still the most common single cause of famine.
- A chain of causes sometimes sets two events side by side that have little to do with each other.
- About 230 of 1,532 slots were not printed in 100 villages. Most are for deeds that seldom become
  legends.
- Villages still have quiet stretches of up to about 35 years.

Technical:
- About one village in a hundred dies out, with or without objects. The papers after that are blank.
- Nothing clamps the number of people, so a rare seed could pass 200. The highest seen is 193.
- An address says which engine it was made with, and the page warns when that was another one. It cannot
  show the old game: that needs the old builds. Addresses without `engine` are from 0.11.0 or before.
- The page file is just over 1 MB (473 KB compressed), a little over a quarter of it fonts.
- The state after each issue is kept in memory so that a choice can be changed: up to 6 MB each.

## What comes next

### Stage 5: the finale
After the tenth issue the true history is shown beside the villagers' version. This is the pay-off of the
whole game: for ten issues the paper has never admitted that anything was wrong.

- **The objects come first.** For each one: what it was, who truly found it, where and how, and what the
  village said it was, century by century. "It was a duck."
- Then the great legends and customs, and the founding: what happened, what was believed, and who
  changed it, in which year and why.
- Everything needed is stored, in two places. `archive.printed` has one entry per printed story: headline, issue,
  true events (`roots`), the belief it told (`version`), the object (`thing`) and what was said of it (`lore`).
  `archive.versions` holds a copy of every belief the paper rested on, with all it grew from. Look versions up
  there and not in `w.versions`, which drops what nobody tells any more. True events, people and objects are
  never dropped. `tests/things.test.ts` walks from every headline back to its true event.
- A belief knows its true event (`version.roots`), its line of retellings
  (`parents`) and the reason for every change (`change.why`). `src/report/legend.ts` already sets
  truth and legend side by side, ranks legends and gives a verdict, and `src/report/tell.ts` words
  the changes. `src/report/things.ts` and `fates.ts` do the same for the life of an object.
- It is the one place where secrets come out: thieves who were not caught, the real killers, the
  real finder. It should say which printed headlines were wrong, and which, surprisingly, were right.
- It must not be a data dump. Choose a few, tell them well, and end on something.
- `src/web/choice.ts` marks the place on the page where it goes, under issue 10.
- A village that died out, and a player who left nothing, need an ending too.
- It must be wholly separate from the paper. `src/news` never tells the truth, and its tests say so.

### Later stages (order is a suggestion; the owner has not specified them)
- Saved games and the real-day timer (one century per real day). `Game` in `src/web/game.ts` holds
  all that must be saved. "Choose again from here" should go then.
- Map, art, sound. Hosting, with old engine builds kept.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
