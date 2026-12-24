# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion).

## Where it stands (engine 0.8.0)

100 villages per batch, 1,000 years each:

| Seeds | Survived | Over 200 people | Largest population | Repetition (median) | Longest dull period |
|---|---|---|---|---|---|
| 1-100 | 100 | 0 | 172 | 11% | 48 years (seed 38) |
| 1001-1100 | 98 (1078 and 1087 died out) | 0 | 174 | 11% | 37 years |
| 2001-2100 | 100 | 0 | 173 | 12% | 53 years (seed 2063) |

Every legend traced back to a true event. All 30 tests pass. The first two sets
were used for tuning. 2001-2100 was not, so it was the fair test. Use new seeds
for the next one.

**Are the stories good?** The best are, the average is not. The strongest come
from injustice that lasts for centuries and has real effects. Examples:
- `--seed 4`: a killer and his victim trade places, and the wood becomes taboo.
- `--seed 7 --rank 3`: a killing becomes a Day of Peace, then a man is murdered on it.
- `--seed 37 --rank 4`: a murdered man is blamed for a plague, and his family pays.
- Weak: `--seed 42 --rank 16`: an inventor's name is swapped and nothing follows.

These describe engine 0.8.0. Histories change with the engine version.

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

## Known problems

Stories:
- Motives are thin. Too many killings start from "an insult" or "was quick to anger".
- Disaster legends feel alike: the number grows and a culprit is added.
- "Too many people for the land" explains too many famines and sicknesses.
- Few memorable characters. The reader follows families and events, not people.
- Some villages have about 50 quiet years.
- Many invention legends only swap the inventor's name.

Technical:
- The engine has never been run in a browser. It is written for it, but identical
  histories across browsers are not yet proven.
- No save migration. A game lasts 10 real days, so an update during a game must keep
  the old engine or migrate the save.
- A 1,000-year save is about 4 MB. Use IndexedDB, not localStorage.
- Villagers do not react to player inputs yet.

## What comes next

### Recommended first: one round on the stories
Better before Stage 3, because the newspaper can only be as good as its events, and
later changes alter every history and break saves.
1. Give insults a subject, and let wants and secrets drive more events.
2. Let retellings change what happened, not only who did it and how many died.
3. Add stranger, more specific lessons and customs.
4. Vary the causes of famine and sickness.
5. Follow a few people closely, so a century has characters.

Then rerun the checks in CLAUDE.md, and read new chronicles and legends.

### Later stages (order is a suggestion; the owner has not specified them)
- Early check: run the engine in a browser and compare its histories with Node's.
- Daily objects: turn `inputs` into items that villagers find, misunderstand and
  retell. They should seed beliefs through the same memory system.
- Newspaper for each century.
- Browser UI, saving, map, art, sound.
- Final reveal: the true history beside the villagers' version.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
