# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion), a round on the stories, and
Stage 3 (the newspaper). Next: Stage 4 (the daily object).

## Stage 3: the newspaper

One static page with ten issues, one per century. How to view it is in README.md.

100 villages (`npm run variety -- --runs 100`), 1,000 issues, 4,514 stories:

| Measure | Result |
|---|---|
| Issues with 3, 4 and 5 stories | 80, 326, 594 |
| Kinds of story per village (median) | 19 |
| Kinds of lead per village (median) | 7 |
| Names the paper goes by per village (median) | 8 |
| Stories per village that follow up an earlier one (median) | 7 |
| Fragments used again within a village, stories | 4.3% (worst village 10.0%) |
| Fragments used again within a village, small print | 14.9% (worst 18.8%) |
| Words per issue | about 1,000 |

The bank holds 2,316 hand-written fragments, of which 1,974 were printed at least once.

All ten issues were read for 12 seeds, apart from parts of 42 and 202, with fixes after each
round. Last read, and new at the time: 611, 1204, 1777, 2468, 9999, then 3141 and 8080.

Good ones to read:
- Seed 7: Momed Nadell, a killer, is blamed for plague and hunger for centuries.
- Seed 2468: a killing becomes a ghost, then a name nobody may say, then a faith that splits.
- Seed 8080: one bay is a murder scene, then forbidden, then the source of a plague.
- Seed 303: a rescue from drowning becomes a raising from the dead.

Weak:
- **The jokes are the same jokes in every village.** By the third village a reader will know the
  aunt who charges to show people round, and the sheep that is well.
- Routine hunger, sickness and storm stories differ in wording more than in substance.
- Many killings have no known cause, and those stories stop short.
- One family often fills a late village, so four people in a story can share a surname.
- A few first issues lead with something slight, such as a rumor about the elder (seed 3141).
- "How we began" becomes a shrug in villages that forget their founding early.
- 118 of 860 slots were never printed in 100 villages, mostly legends about deeds that seldom
  become legends.

Not checked: the page on a real phone, in Safari or in Firefox. It was checked in Chromium at
widths from 320 to 1920 pixels.


## The engine (0.9.0)

100 villages per batch, 1,000 years each:

| Seeds | Survived | Over 200 people | Largest population | Repetition (median) | Longest dull period |
|---|---|---|---|---|---|
| 1-100 | 100 | 0 | 193 | 11% | 30 years (seed 30) |
| 1001-1100 | 100 | 0 | 170 | 10% | 31 years (seed 1032) |
| 6001-6100 | 100 | 0 | 169 | 11% | 30 years (seed 6082) |

Every legend traced back to a true event. The first two sets were
used for tuning. 6001-6100 was not, so it was the fair test. Seeds 2001-2100,
3001-3032, 4001-4100 and 5001-5100 have also been looked at. Use new ones next time.

Compared with 0.8.0: variety of events rose from about 15.5 to 21, and the longest
dull period fell from 53 to 31 years. Legends (15 to 12) and customs (14 to 12) per
village fell slightly.

**Browser check: passed.** These gave exactly the same histories, reports and resumed
saves as Node: Chromium 159 (14 seeds), Firefox 162 (20 seeds) and WebKitGTK 2.52,
which uses Safari's engine (20 seeds). Safari itself, on a Mac or iPhone, has not been
run. 1,000 years took 0.5 to 2 seconds on this machine; phones will be slower.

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
  1,000 years takes about 2 seconds or less. `saveRecipe` and `replay` do this. A finished world is up to 6 million characters, too
  big for localStorage.
- **Keep old engine builds.** A game lasts 10 real days, so each game should load the
  engine version it started with (for example `/engine/0.9.0/`). No migration is needed.
  `engineOf` reads the version from a save. Hosting the old builds comes with the browser game.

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
- One village reached 193 people. Nothing clamps the number, so a rare seed could pass 200.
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

The full prompt is in `docs/stage-4-prompt.md`.

### Later stages (order is a suggestion; the owner has not specified them)
- Saved games and the real-day timer (one century per real day).
- Final reveal: the true history beside the villagers' version.
- Map, art, sound. Hosting, with old engine builds kept.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
