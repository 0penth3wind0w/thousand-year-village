# Stage 4 plan: the object the player leaves

The plan as it was written before the stage was built. Files have moved since: CLAUDE.md says where things are now.

State at the start: engine 0.10.0, 57 tests pass, 100 of 100 villages survive (seeds 1-100),
fragments reused in 0.3% of stories, 9% of lines met in the same village before.

The aim: the player leaves a rubber duck, and next century wants to know what became of it.

## Engine
1. `src/engine/objects.ts`: about 30 objects as data. What each one really does (rings, reflects,
   floats, breaks, runs down), what it can be used for, and three or four ways to misread it.
2. `WorldState.things`: the true state of each object left. Where it is, who holds it, whether it
   still works. `src/engine/systems/things.ts` moves it: found, used, wakes, quarreled over,
   given to the elder, copied, broken, buried, thrown in the sea, found again.
   With nothing left on the island this system does nothing and uses no random numbers.
3. The object is also an ordinary belonging of the house that has it, so the theft, blackmail,
   debt and inheritance that already exist act on it.
4. Belief goes through `src/engine/memory`. The find gets a first account with a reading ("the wing
   of a bird that has no other parts"). The seven distortions work on it. Customs, feasts, laws and
   faiths come from the same `customs.ts`.

## Report and paper
5. Wording for true events and beliefs in `src/report`.
6. `src/news/things.ts` and new banks: finds, uses, quarrels, legends, customs, small items. The
   paper describes the object as the village sees it. It never uses the modern name.

## Page
7. After the reading: three objects picked by the seed, four places, or leave nothing. Choices live
   in the address. Nothing after an undecided century is printed ahead.

## Checking
8. Tests for determinism, finding, tracing, leaks, stable old issues.
9. `npm run objects`: 100 villages with objects, and what became of them.
10. Batch and variety with and without objects. Play ten games or more and fix what is dull.
11. The page in Chrome at three sizes, and by keyboard alone.
12. Handoff: CLAUDE.md, ROADMAP.md, DECISIONS.md, pull request.
