# The 1,000-Year Village

Browser game. The player founds an island village of 20 people. Each real day
is 100 years. Each day they read a newspaper about that century and leave one
object behind; villagers misunderstand it over generations. After 10 days the
true history is shown beside the villagers' version.

**Current stage: 1 and 2 (text simulation; memory and distortion).**
Do not build UI, newspaper, map, art, sound or daily objects yet. See ROADMAP.md.

## Rules
- TypeScript strict, Node 22.18+ (runs `.ts` directly), Vitest. No runtime dependencies.
- `src/engine` and `src/report` are pure: no DOM, files, network or clock.
- One seeded generator, stored in the state (`src/engine/rng.ts`). Never `Math.random`.
- In the engine use only `+ - * /`, `Math.floor/round/min/max/abs/sqrt/imul`.
  `Math.pow`, `**`, `exp`, `log`, `sin` can differ between browsers.
- Same seed + inputs + `ENGINE_VERSION` = identical history. Bump the version when
  a change alters histories.
- `WorldState` is plain JSON. Records refer to each other by id.
- True events are always natural. Spirits and curses exist only in beliefs.
- True events (`state.events`) and beliefs (`state.versions`, `person.memory`) stay separate.
- Every belief version must trace back to a true event.
- No immortality, no rescue migrants, no hard population clamp.
- Reporting never uses the generator and never changes the state.

## Commands
- `npm run sim -- --seed 42 --years 1000`: chronicle
- `npm run legend -- --seed 42`: best legend (`--rank 2` for the next one)
- `npm run batch -- --runs 100`: survival and quality report (`--from 1001` for other seeds)
- `npm run check`: type check and tests

## Working habits
- After changing balance, run the batch on seeds 1-100 and on unseen seeds.
- Read real chronicles and legends. Fix the simulation before the wording.
