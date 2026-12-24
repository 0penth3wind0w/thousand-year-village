# Prompt for Stage 4

Paste everything below the line into a new session.

---

Build Stage 4 of "The 1,000-Year Village": the object the player leaves behind.

WORK ALONE
Make every decision yourself. Do not ask me questions, offer me options, or wait for approval.
When something is unclear, choose what makes the stories better, then what is simpler, and record
the choice and reason in DECISIONS.md. Keep going until the work and handoff below are finished.
Stop early only if the Stage 1 to 3 code is missing or something outside your control blocks you.
If so, push what you have and tell me exactly what is wrong.

START
1. Read CLAUDE.md, ROADMAP.md, DECISIONS.md and the code. Follow the existing technical rules. If
   Stage 3 (`src/news`, `src/web`) is not on the current branch, look for it on the other remote
   branches and build from there.
2. Run the tests, the 100-run batch, `npm run variety`, and the build. Read all 10 issues for 3
   seeds. If anything is broken, fix that first.
3. Write a short plan in docs/stage-4-plan.md, then carry it out.

THE IDEA
After each issue the player leaves one object on the island, and the next century begins. The
villagers find it, do not understand it, and explain it to each other. Over generations it may
become a tool, a relic, a law, a feast, a religion, an heirloom, or a cause of war. The player
learns what happened only from the newspaper, which prints what the villagers believe. The fun is
in seeing what they made of it.

BUILD
- A list of 24 or more objects from our world, shipped as data: an umbrella, a mirror, an alarm
  clock, a left shoe, a snow globe. Choose objects that can be misunderstood in several different
  ways. Give each real properties (what it does, whether it breaks, runs down, reflects, makes a
  noise) and let what villagers do with it follow from those properties and from who finds it.
- The finding, in the engine: a person finds the object at a place, for a reason, and tells
  others. Use the memory system that already exists (`src/engine/memory`): a true event, a first
  account, then the seven distortions, then customs. Do not write a separate system beside it.
- True consequences in the village: who keeps it, who wants it, who steals, breaks, buries or
  inherits it, and quarrels, feuds, customs and faiths that grow from it. Several objects may meet
  in one village and get confused with one another.
- Coverage in the newspaper through `src/news`: new hand-written fragments for finds, uses,
  quarrels, legends and customs about objects, and for the small items. Villagers do not know our
  words, so the paper describes the object as they see it and never names or explains it. The
  player should recognize it, and smile.
- The choice, on the page: when an issue has been read, offer 3 objects picked by the seed from
  the full list, let the player choose one and where to leave it, or leave nothing. Then print the
  next issue. It must work with a keyboard and on a phone, in the same type-only design.
- Put the choices in the URL so that a game can be reloaded and shared. The same seed and choices
  must always give the same newspapers.

WATCH OUT FOR
- `PlayerInput`, `addInput` and `applyInputs` (`src/engine`) already accept and log objects. After
  issue N the world stands at the start of year N x 100 + 1, which is when an object can be added.
- `openPress(seed, inputs)` in `src/news/press.ts` takes the objects. `src/web/main.ts` prints all
  later centuries ahead of the reader. That must stop once a choice can change them.
- Going back to an old issue must not change what was printed. Decide what happens if the player
  goes back and wants to choose differently, and record it.
- Histories will change, so raise ENGINE_VERSION. Keep determinism, the 90 of 100 survival target,
  no more than 200 people, and every belief traceable to a true event.
- The object is ordinary. Any magic is only believed.
- The paper must never reveal the truth or label a story as false. Extend the leak tests: no issue
  may use the modern name of an object, or say who really found it if the village believes
  otherwise.
- An object must not take over every issue. A village has other concerns. Some objects should be
  forgotten, and that should be interesting too.
- Leaving nothing must still give a paper worth reading.

DO NOT BUILD
The real-day timer, saved games, the finale, the map, illustrations, sound, live AI, or public
deployment. Leave clean places to add them later.

CHECK YOUR WORK
- Add tests for: determinism with objects, every object being findable and able to enter belief,
  every object story tracing to the true find, no unfilled placeholders, no leaked names or truth,
  and old issues staying the same when a later object is added.
- Add an npm command that runs 100 villages with objects chosen by the seed and reports: how many
  objects are found, how many are still talked about 100, 300 and 500 years later, what they became
  (tool, relic, law, feast, faith, war, forgotten), and how often each object ends the same way.
  Every object should have at least 3 clearly different fates.
- Run the batch on seeds 1-100 and on 100 seeds never used before, with and without objects. Run
  `npm run variety` too, and keep story repetition within a village near the present 1%, and lines
  shared with the village before near 10%.
- Play at least 5 full games by making the choices yourself and reading all 10 issues as a critical
  player. Fix the weakest stories, then play 5 new ones. Repeat until you want to know what the
  next issue says about your object. Passing tests alone is not enough.
- Open the page in Chrome at phone, tablet and desktop sizes, look at screenshots, use it with only
  the keyboard, and fix any problems.

HANDOFF, REQUIRED BEFORE YOU FINISH
1. Update CLAUDE.md with the current stage, structure, commands, and rules.
2. Update ROADMAP.md: mark Stage 4 done, list known problems, and describe Stage 5, the finale,
   where the true history is shown beside the villagers' version.
3. Write docs/stage-5-prompt.md: a complete prompt I can paste into a new session. It must also tell
   that session to decide everything itself, check its own work, and finish with this same kind of
   handoff.
4. Run all tests and the production build. Commit, push, and open a pull request to main. Do not
   merge it.
5. Finish with a short message containing the pull request link, how to play, the best and weakest
   object stories, test and batch results, your main decisions, and an honest verdict on whether
   leaving an object is fun.
