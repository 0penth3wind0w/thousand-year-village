# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion), and a round on the stories.

## Where it stands (engine 0.9.0)

100 villages per batch, 1,000 years each:

| Seeds | Survived | Over 200 people | Largest population | Repetition (median) | Longest dull period |
|---|---|---|---|---|---|
| 1-100 | 100 | 0 | 193 | 11% | 30 years (seed 30) |
| 1001-1100 | 100 | 0 | 170 | 10% | 31 years (seed 1032) |
| 6001-6100 | 100 | 0 | 169 | 11% | 30 years (seed 6082) |

Every legend traced back to a true event. All 38 tests pass. The first two sets were
used for tuning. 6001-6100 was not, so it was the fair test. Seeds 2001-2100,
3001-3032, 4001-4100 and 5001-5100 have also been looked at. Use new ones next time.

Compared with 0.8.0: variety of events rose from about 15.5 to 21, and the longest
dull period fell from 53 to 31 years. Legends (15 to 12) and customs (14 to 12) per
village fell slightly.

**Browser check:** Chromium gave exactly the same histories, reports and resumed saves
as Node on 14 seeds. Chromium and Node share a JavaScript engine, so **Firefox and
Safari are still untested**. Run `npm run browser -- --open 1` and open the link in each.
1,000 years took 0.5 to 1.8 seconds.

**Are the stories good?** Much better than 0.8.0. Good ones to read:
- `--seed 16 --rank 2`: a murderer's family retells the killing as a sacrifice, and it
  becomes a yearly offering.
- `--seed 3`: a famine becomes a year when bread turned to stone.
- `--seed 42`: the founders come out of the mouth of a whale.
- `npm run life -- --seed 42`: a jilted 15-year-old, two killings, and a banned cove.
- Weak: `--seed 42 --rank 11`: a climber's name is swapped twice and nothing follows.

Histories change with the engine version, so these examples only fit 0.9.0.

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
  1,000 years takes under 2 seconds. A finished world is up to 6 million characters, too
  big for localStorage.
- **Keep old engine builds.** A game lasts 10 real days, so each game should load the
  engine version it started with (for example `/engine/0.9.0/`). No migration is needed.
  Both this and the recipe save are decided but not built.

## Known problems

Stories:
- The list of marvels and harmless rules is fixed. After a dozen villages a reader will
  recognise "nothing has grown there since" and "no one may carry a knife after dark".
- "It ended only when..." is common among the best disaster legends.
- A new lesson often has no link to the teller beyond a trait.
- "Too many people for the land" is still the most common single cause of famine.
- Villages still have quiet stretches of up to about 30 years.
- Names are hard to tell apart, because families intermarry and reuse them.

Technical:
- Firefox and Safari are untested (see above).
- One village reached 193 people. Nothing clamps the number, so a rare seed could pass 200.
- Villagers do not react to player inputs yet.

## What comes next

Stage 3, once the owner says what it contains. Suggested first: daily objects, because
they are the player's only action and everything else shows their effects.

### Later stages (order is a suggestion; the owner has not specified them)
- Early check: run `npm run browser -- --open 1` in Firefox and Safari.
- Daily objects: turn `inputs` into items that villagers find, misunderstand and
  retell. They should seed beliefs through the same memory system.
- Newspaper for each century.
- Browser UI, saving, map, art, sound.
- Final reveal: the true history beside the villagers' version.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
