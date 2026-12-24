# The 1,000-Year Village

Browser game. The player founds an island village of 20 people. Each real day
is 100 years. Each day they read a newspaper about that century and leave one
object behind. Villagers misunderstand the objects over generations, and they
may become relics, laws, religions or causes of war. After 10 days the true
history is shown beside the villagers' version.

## Current stage
**Stages 1 (text simulation) and 2 (memory and distortion) are done, and so is
the story round before Stage 3.** Engine 0.9.0. Only the engine, text reports and
command-line tools exist.

**Next is Stage 3. The owner has not said what it contains.** Ask before starting.
Do not build UI, newspaper, map, art, sound or daily objects until the owner asks
for them. Read ROADMAP.md for known problems, test results and what comes next.

## Rules
- TypeScript strict, Node 22.18+ (runs `.ts` directly), Vitest. No runtime dependencies.
- The finished game runs entirely in the browser on static hosting: no backend,
  API keys or AI calls at runtime.
- `src/engine` and `src/report` are pure: no DOM, files, network or clock.
- One seeded generator, stored in the state (`src/engine/rng.ts`). Never `Math.random`.
- In the engine use only `+ - * /`, `Math.floor/round/min/max/abs/sqrt/imul`.
  `Math.pow`, `**`, `exp`, `log`, `sin` can differ between browsers.
- Same seed + inputs + `ENGINE_VERSION` = identical history. Bump the version in
  `src/engine/core.ts` when a change alters histories. Report-only changes do not.
- `WorldState` is plain JSON. Records refer to each other by id.
- True events are always natural. Spirits, curses and marvels exist only in beliefs.
- True events (`state.events`) and beliefs (`state.versions`, `person.memory`,
  `family.lore`) stay separate.
- Every belief version must trace back to a true event.
- No immortality, no rescue migrants, no hard population clamp.
- Reporting never uses the generator and never changes the state.

## Where things are
- `src/engine/types.ts`: every record. Start here.
- `src/engine/step.ts`: the season and year loop. `create.ts`: island and founders.
  `save.ts`: full save, short recipe save (use this for the game), load, add an input.
- `src/engine/systems/`: land, sea, health, family, secrets, conflict, politics,
  making (crafts, monuments, arrivals), wonders (rare natural events, feats), season.
- `src/engine/memory/`: `claims.ts` (event to first account), `retell.ts` (the seven
  distortions), `marvels.ts` (which story can become which marvel), `spread.ts` (telling,
  hearing, forgetting), `customs.ts` (holidays, taboos, laws, religions, scapegoats).
- `src/report/`: all wording. `words.ts` (true events), `tell.ts` (beliefs),
  `marvels.ts` (wording of marvels), `lives.ts` (following one person),
  `chronicle.ts`, `legend.ts` (ranking, verdicts), `metrics.ts` (batch numbers).
- `src/cli/`: thin wrappers.

To add an event type: `types.ts`, `emit` it in a system with its people and causes,
word it in `words.ts` or `tell.ts`, and give it an account in `claims.ts` if people
should retell it.

## Commands
- `npm install` first in a new checkout.
- `npm run sim -- --seed 42 --years 1000`: chronicle (`--events` for more or fewer per century)
- `npm run legend -- --seed 42`: best legend (`--rank 2` for the next one)
- `npm run life -- --seed 42`: the most eventful life (`--rank 2` for the next one)
- `npm run browser`: checks that a browser gives the same histories as Node. Uses
  Playwright if installed. `--open 1` prints a link to open in any browser on this computer.
- `npm run batch -- --runs 100`: survival and quality report, about 30 seconds
  (`--from 1001` for other seeds)
- `npm run check`: type check and tests

## Working habits
- After changing balance, run the batch on seeds 1-100 and on seeds never used for tuning.
- Read real chronicles and legends. Fix the simulation before the wording.
- Passing tests is not enough: the stories have to be worth reading.
- Report failures plainly, such as villages that die out.
- Keep this file and ROADMAP.md up to date when a stage, decision or known problem changes.
