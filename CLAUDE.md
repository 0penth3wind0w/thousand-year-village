# The 1,000-Year Village

Browser game. The player founds an island village of 20 people. Each real day
is 100 years. Each day they read a newspaper about that century and leave one
object behind. Villagers misunderstand the objects over generations, and they
may become relics, laws, religions or causes of war. After 10 days the true
history is shown beside the villagers' version.

## Current stage
**Stages 1 (text simulation), 2 (memory and distortion), 3 (the newspaper), 4 (the object the player
leaves), 5a (saving, the map and the finale), 5b (publishing, art and sound) and 6 (optional interviews) are done.** Engine 0.11.0. A static page
prints ten issues, takes nine choices on a map of the island, saves itself in the browser, and ends with "Corrections":
the true history beside the villagers' version. In each century the player may also visit one villager: a written profile, and, only for
those who connect a language model of their own, up to five questions. That part is marked "Experimental". Every push to main that passes the checks goes online with GitHub Pages.

**"How to play"** (`src/web/intro.ts`) is one page about the game. Somebody new sees it before the first paper, and a button above every paper opens it again.

**The game can be read in four languages**, all of them finished: English, French (`fr`), Traditional Chinese for Taiwan (`zh-hant`) and Japanese (`ja`). The reader chooses
in the menu at the top of every page (`src/web/languages.ts`). Another one is added as described in "Translating a language". Until it is finished it is
online at its own address for testing, saves nothing, and nothing links to it.

**Next is the real-day timer.** It is described in ROADMAP.md. Do not build it until the owner asks. Prompts for a next session go in the chat, never in a file here. Read ROADMAP.md for
known problems and DECISIONS.md for why things are as they are.

## Rules
- TypeScript strict, Node 22.18+ (runs `.ts` directly), Vitest. No runtime dependencies.
- The finished game runs entirely in the browser on static hosting: no backend and no AI calls at runtime, with one exception approved
  by the owner: the interviews. They are optional. Everything else has to work, and be complete, without them, without a key and offline.
- `src/engine`, `src/report`, `src/news`, `src/island`, `src/finale`, `src/art`, `src/save`, `src/lang` and `src/talk` are pure: no DOM, files, network or clock.
  (`src/save` and `src/talk/visits.ts` are handed their storage and the time. `src/connect` is handed `fetch` as well.)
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
- Reporting never uses the generator and never changes the state. The same goes for the paper.
- The paper prints what villagers believe. It never reveals the truth, never calls a story
  false, and never points out that two issues disagree. That is for the finale. `src/news` never imports `src/finale`.
- Everything the paper prints goes through `survey` and `standing` in `src/news/known.ts`
  and cites a belief, event, custom or person. `tests/known.test.ts` asks `standing` about every event of several histories, since a leak there may not
  reach print for a hundred villages.
- An object is a true, ordinary thing. What it is taken for, and any power, exists only in a claim's
  `lore`. What villagers do with it follows from its properties in `objects.ts` and from who found it.
- The village never hears what an object is. No line outside `news/bank/objects/hints.ts` (which
  only the player sees) may use its modern name. `tests/check-paper.ts` holds the forbidden words.
- Pictures keep the same secret as words. What an object looks like (`src/art/objects.ts`) is shown only where the player
  chooses and in the finale. A block in the paper follows the sort of story and never depends on which object it is about.
- A picture is ornament: whatever it shows is also said in words, and it is hidden from screen readers.
- Sound is off until the reader asks, and off again on the next visit. Nothing may be known only by hearing it.
- What was left in a century is chosen only after its issue is printed, so nothing beyond the next
  open choice may be printed ahead. An issue once printed never changes.
- The finale is the one place that tells the truth. Every line has a kind: `true` (cites true events, and names only
  people who were in them), `told` and `retold` (cite a belief), `paper` (what was printed), `voice` (a remark with no
  name and no year). `tests/check-finale.ts` holds it to that. Nothing of it may show before the last issue is printed.
- The finale reads beliefs from `archive.versions`, never from `w.versions`, which drops old ones.
- "How to play" names and shows no object, and says of the last page only that it was not written on the island. It comes by itself once, at the bare address, to somebody who
  has never left anything. A link leads straight to its paper. While it is open the paper is only hidden, and has to be as it was afterward.
- The island's shape comes from the seed with its own small generator, outside the engine. Before the finale the map
  shows place names and what the player left, and nothing else but ornament (trees, waves, north).
- A save keeps every printed issue word for word. A saved issue is never printed again from the recipe. Opening a link
  never changes a save. A save that cannot be used is explained, never thrown away without asking.
- The page makes no request by itself. The only ones are a question the player asks and the end of a sign-in the player began. The build
  writes rules into the page (`rules` in `vite.config.ts`): it may send to any HTTPS address and to this computer, because the player
  may choose any provider, and it may load nothing at all. Pictures have to be `data:` or drawn. Sound made in the page works, but a
  sound file needs `media-src` there. `innerHTML` and its like are refused (trusted types): build elements with `el`.
- An interview changes nothing. The world is a copy (`Game.look`), and what was said is kept beside the saves, never in one, and never in
  the paper, the finale or the address.
- What a language model is told comes only from a `Card` (`src/talk/card.ts`), a list of allowed fields. The written profile uses the same
  card. Never hand the world, an event, a `Version` or a secret to anything behind it. `tests/check-talk.ts` changes the true history
  and the secrets behind the villager's back and demands the same request, letter for letter.
- What a villager hides is sent only as one of four vague subjects, each shared by at least two sorts of secret, and the wording depends only on the century.
- Nobody under 18 can be visited.
- A key is kept for the tab (sessionStorage), or on the device only if the player says so. It belongs to the address it was entered for
  and is gone when that changes. It never goes into an address, a save, a log or a message. Everything a provider says passes
  `redact`, and is shown as text.
- A question is sent once. Nothing is tried again by itself, since the player pays.
- Tests and checks never call a real provider.
- Never rename the repository or move the game to another address without asking the owner. Saves belong to the address,
  and everybody would lose their villages.
- Before `ENGINE_VERSION` is raised, the last build of the old engine has to be kept online (see Publishing in ROADMAP.md).
- Changing what a save looks like means a new `format` in `src/save/pages.ts` and code that still reads the old one.
- Every word a player can read, or hear read out, is in `src/lang/<code>`. Shared code hands over facts (`src/lang/facts.ts`) and never builds a sentence, joins words,
  or searches a text by the rules of a language. It has no default language: `L: Language` is an argument. Only `src/cli`, the tests and the three developer reports
  (`chronicle.ts`, `legend.ts`, `lives.ts` in `src/report`) may name English.
- The page imports `page-language`, which is one language. It must never import `src/lang/every.ts`, which is all of them.
- No language imports another one. `Ui` in `language.ts` takes its shape from English as a type only.
- A name is shown by `Names` alone, always the same, and no two become one. Saves and the engine hold the English form.
- A missing text is a gap (`⟦fr: slot⟧`), never English. `finished: true` in a language's `about.ts` makes the tests demand all of it.
- A village is the same village in every language: one history, one save, one line under "Your villages". The save (format 3) has the papers of the language it was last read in
  (`lang`, `pages`) and those of the others (`also`). Formats 1 (English only) and 2 (one language each) are still read. English links and pages stay as they are, others carry `&lang=`.
- Changing the language opens the same village on the page of that language. What was not printed there yet is printed then, and no paper of any language is ever printed again.
  Villages from before that, one for each language, are put together by `Shelf.join` when they went the same way. A village of an older engine can only be read in the languages it has.
- The menu is made from `LANGUAGES`. Never name a language in `src/web`. Only the bare address of the game follows the reader's choice (`village:language` in localStorage). An address that says which village opens in the language it names.
- Every language keeps the secret of the objects with its own list of forbidden words in `tests/lang/<code>/rules.ts`.
- The sentences of the English game stay word for word as they are unless the owner asks for a change: no rewording for taste. A plain mistake in the code, which makes
  the paper or the finale leave out, repeat or mix up what it was meant to print, may be mended without asking, in all languages at once, even though new issues then
  read differently. Read the result in every language, say so to the owner with a before and an after, and note it in DECISIONS.md. Issues that are already printed never change.
- The page's own words (`ui.ts`: buttons, notes, errors, the introduction, the shelf, the connection) are plain. Say what happened and what to do, then stop: no jokes, no comforting last sentence,
  no "and nowhere else". The humor belongs to the paper, the finale and the lines about objects and places.
- Fragments are hand-written whole sentences with specific details and dry humor. No generic
  fantasy prose and no em dashes. Never state a fact the world does not hold (a number of
  dead, who was there); small harmless details are fine.

## Where things are
- `src/engine/types.ts`: every record. Start here.
- `src/engine/step.ts`: the season and year loop. `create.ts`: island and founders.
  `save.ts`: full save, short recipe save (use this for the game), load, add an input.
- `src/engine/systems/`: land, sea, health, family, secrets, conflict, politics,
  making (crafts, monuments, arrivals), wonders (rare natural events, feats), season,
  things (the life of an object: found, read, kept, given, stolen, quarrelled over, broken, thrown out).
- `src/engine/objects.ts`: the 28 objects as data. Properties, and four readings each. `size` is only for the wording.
- `src/engine/memory/`: `claims.ts` (event to first account), `retell.ts` (the seven
  distortions), `marvels.ts` (which story can become which marvel), `spread.ts` (telling,
  hearing, forgetting), `customs.ts` (holidays, taboos, laws, religions, scapegoats).
- `src/report/`: reports for whoever works on the game, in English. `lives.ts` (following one person), `fates.ts` (what became of an object),
  `chronicle.ts`, `legend.ts` (ranking, verdicts), `metrics.ts` (batch numbers). `look.ts`: small questions about a world that several parts ask.
- `src/lang/en/report/`: the wording the game uses as well. `words.ts` (true events), `tell.ts` (beliefs), `marvels.ts`, `things.ts` (true events of an object).
- `src/news/`: the newspaper. `press.ts` (start here: prints one issue, or all ten, or moves on a few years),
  `known.ts` (what the village knows), `angles.ts` (finds, ranks and writes stories),
  `chain.ts` (causes and consequences), `voice.ts` (editor, name, eight voices), `items.ts`
  (small print), `vars.ts` (values for the holes), `write.ts` (picks unused fragments, fills
  holes), `facts.ts` (kin, orphans and head counts for killings and disasters), `text.ts` (plain
  text), `variety.ts` (repetition measures).
- `src/news/types.ts`: the archive. `printed` (headline, belief, true events, object) and `versions` (a copy of every
  belief that was printed, with all it grew from). The world drops old versions, so the finale needs these.
- `src/news/things.ts`: every story and note about an object, riddles (`riddle.*`) and echoes included. `offer.ts`: which three objects and four
  places are offered, and the choices as text for the address. `play.ts`: a whole game without a page.
- `src/lang/en/news/bank/objects/`: `first.ts` and `second.ts` (14 objects each), `common.ts` (lines any object
  can use), `hints.ts` (what the player reads when choosing).
- `src/lang/en/news/bank/`: every fragment, as data. A slot is a name and a list of lines. A line is
  skipped when a hole in it has no value. Use that for lines that need something true: `{shelf} {arm} {bundle}
  {stone}` (not tall things), `{flour} {coat} {cupboard} {nest} {basket} {bucket}` (small things), `{it}` (still
  there), `{home}` (was taken home), `{ahere} {bhere}` (the person or family of the story, only while still on the island: use these for "says", "still"
  and "has"), `{killerhere}` and so on for the roles of an event, `{before} {born} {never}` (the speaker was not born yet), `{wife} {husband} {inlaw} {children} {son} {granddaughter}` (the speaker has one). `facts.ts` there also holds `quote.later.*`, for people
  who were not present.
- `src/art/`: the woodcuts as data. `cut.ts` (the eight tools: ink, cut away, lines), `objects.ts` (the 28 objects, 120 by 120),
  `blocks.ts` (the blocks of the village press, 200 by 120, and which story gets which).
- `src/island/`: `shape.ts` (coast and positions from the seed, words for where a place lies), `draw.ts` (the map as
  plain shapes, used by the choice and the finale).
- `src/finale/`: the finale. `index.ts` (start here: `finaleOf`, which sections there are), `pen.ts` (picks a line, puts in
  names, notes what it cites), `things.ts` (the objects; `phases`: a custom can change what it is about, so never tell
  `custom.moral` as if it had always been so), `legends.ts` (legends, customs, the founding), `retold.ts` (who
  changed a story and why, and what is wrong with it), `secrets.ts` (killers, thieves, fathers, headlines), `last.ts`
  (the last moment), `text.ts` (plain text), `types.ts`.
- `src/lang/en/finale/bank/`: every sentence of it. `objects.ts` has, for each of the 28, what it truly is and a remark on
  each of its four readings.
- `src/save/`: `game.ts` (choices and issues; keeps the state after each issue so that a choice can be changed),
  `pages.ts` (what is kept of each issue), `shelf.ts` (all villages in localStorage, damaged, old and full ones included).
- `src/talk/`: a visit, without the page. `card.ts` (start here: what may be known of a villager, and who can be visited), `words.ts` (which line a card asks for),
  `prompt.ts` (the messages; the request itself, the profile and every sentence are in `talk/` of the language), `hear.ts` (tidies question and
  answer), `visits.ts` (five questions, one villager for each century, kept in localStorage under `interview:visit:`; `add` for an answer, so that two tabs lose nothing).
- `src/connect/`: the way to a provider. `base.ts` (address, model, settings, `DEFAULT_MODEL`), `keys.ts`, `ask.ts` (one question, streamed or
  not, with patience and a way to stop), `signin.ts` (OpenRouter, OAuth with PKCE), `trouble.ts` (what went wrong, and how to say it).
- `src/web/`: the page. `index.html` (its words are put in by the build), `intro.ts` ("How to play"), `founding.ts` (which village is founded next: a random one), `interview.ts` (the panel "Visit a villager"), `languages.ts` (the language menu), `main.ts` (address, buttons, what to say about saves), `choice.ts` (the form), `map.ts`,
  `cut.ts` (a woodcut as SVG), `sound.ts` (everything that can be heard, made from noise and sine waves), `paper.ts` (HTML), `finale.ts` (HTML of the finale), `shelf.ts` ("Your villages" and notices), `style.css` (one look per
  voice), `fonts.css` (the faces of the English and the French page), `cjk.css` (what Chinese and Japanese pages share). `vite.config.ts` puts everything into one file, `dist/index.html`.
- `src/lang/`: the languages. `language.ts` (start here: what a language has to bring), `facts.ts` (what shared code hands over), `about.ts` and `all.ts` (the list),
  `respell.ts` (another ending for a name that is a word),
  `every.ts` (all of them, for `src/cli`, the build and the tests), `missing.ts` (gaps), `acts.ts` (what a rule asks for, found by the English words the engine keeps),
  `lacks.ts` (what a language still lacks), `width.ts` (how much room a text takes). In each folder: `about.ts`, `index.ts`, `names.ts`, `objects.ts` (English has these in `src/engine/objects.ts`), `words.ts` (how words bend, count and join; English has it in `report/`), `report/`, `news/holes.ts` and
  `news/bank/`, `finale/`, `talk/`, `ui.ts` (the page itself), `page.css` (fonts).
  Chinese and Japanese also have `hanzi.ts` and `kana.ts` (names by sound), and `pieces.ts` (where a line in large letters may be broken).
- `cut-fonts.ts`: cuts a face that is too large (Chinese) to the characters of the finished page. `CUT` in `vite.config.ts` says which language has one. Only the build does it, not `npm run dev`.
- `src/cli/`: thin wrappers.
- `docs/`: plans, and `lang-<code>.md` for each language: glossary, names, voices, style.
- `.github/workflows/check.yml`: type check, tests and build on every pull request. On main it then publishes `dist`.

To add an object: one entry in `objects.ts`, one in `bank/objects/`, one hint, one in `finale/bank/objects.ts`, a woodcut in
`src/art/objects.ts`, and its
forbidden words in `tests/check-paper.ts`. The tests say what is missing. Then run `npm run objects`. All but the woodcut is
needed in every finished language, and the readings in `src/lang/<code>/objects.ts`.

To add an event type: `types.ts`, `emit` it in a system with its people and causes,
word it in `words.ts` or `tell.ts` (`report/events.ts` in the other languages), and give it an account in `claims.ts` if people
should retell it. For the paper, add its lines to `news/bank/` of every finished language (`ev.*` when it is a cause or
consequence, `new.*` and `old.*` for an account, `public.*` for public record).

## Commands
- `npm install` first in a new checkout.
- `npm run sim -- --seed 42 --years 1000`: chronicle (`--events` for more or fewer per century)
- `npm run legend -- --seed 42`: best legend (`--rank 2` for the next one)
- `npm run life -- --seed 42`: the most eventful life (`--rank 2` for the next one)
- `npm run paper -- --seed 42`: all ten issues as text (`--issue 3`, `--notes 1` for sources)
  With objects: `--left duck.4,-,clock.7` (object.place, `-` for nothing), `--objects 1` (the seed
  chooses), `--offers 1` (also prints what was offered)
- `npm run finale -- --seed 42`: the finale as text, and the address of the game (the seed chooses the objects,
  `--left` as above, `--objects 0` for nothing left)
- `npm run interview -- --seed 42 --issue 3 --who 1`: one villager's profile and the whole request a model would be sent. Sends nothing.
- `npm run visit` (after `npm run build`): goes through visits in Chromium at the size of a phone and a desk, against a provider made up there,
  about 30 seconds. Needs Playwright. `--pictures dir` saves what it sees, `--page file` checks another build than `dist`.
- `npm run switch` (after `npm run build`): changes the language in the finished pages in Chromium, at three sizes, about 15 seconds. It also goes through "How to play", measures the bar at the bottom on small phones in every finished language, and opens two tabs at once. `--pictures dir` as above.
- `--lang fr` works with `paper`, `finale` and `interview`. `interview` takes `--left` as well, and `--who` is the same person in every language.
- `npm run lacks -- --lang fr`: what the language still lacks, and which gaps a reader meets most (`--runs 10`, `--all 1`)
- `npm run objects -- --runs 100`: what becomes of the objects, about a minute
- `npm run variety -- --runs 100`: repeated fragments and story variety, about a minute (`--objects 1`, `--lang fr`)
- `npm run dev`: the page while working (`npx vite --mode fr` for another language). `npm run build`: type check and the pages of all languages, `dist/index.html` and
  `dist/<code>/index.html`, each one file (`npm run pages` without the type check).
  Address: `?seed=33006&left=duck.4,-,compass.8&century=4` (the page adds `&engine=`, and warns if it was another; `century=end` is the finale)
- `npm run browser`: checks that a browser gives the same histories as Node. Uses
  Playwright if installed. `--open 1` prints a link to open in any browser on this computer.
- `npm run batch -- --runs 100`: survival and quality report, about 30 seconds
  (`--from 1001` for other seeds, `--objects 1` with objects)
- `npm run check`: type check and tests

## Translating a language
French, Traditional Chinese and Japanese were made this way and are finished. Below is how the next one is made. Whoever changes or adds a line in a finished one keeps to the same files, and to its `docs/lang-<code>.md`.

One session for one language. Several may run at the same time, so stay inside your own files. `<code>` is the folder of the language, such as `fr`, `zh-hant` or `ja`.

**Yours:** `src/lang/<code>/**`, `tests/lang/<code>/**`, `docs/lang-<code>.md`.
**Not yours, even for a small repair:** everything else. Above all `src/engine`, `src/lang/*.ts`, `src/lang/en`, the other languages, `src/news`, `src/finale`, `src/talk`, `src/save`,
`src/web`, `vite.config.ts`, `package.json`, `tests/lang/*.ts`, `tests/languages.test.ts`, this file, DECISIONS.md, ROADMAP.md and README.md. If shared code cannot say something your language needs, write it down
under "Decisions" in `docs/lang-<code>.md`, tell the owner, and find a line that does without it. Decisions about the language go there too.

1. Read `docs/lang-<code>.md`, `src/lang/language.ts`, `src/lang/facts.ts` and the sample: `npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang <code>`, the finale the same way,
   and `npm run interview -- --seed 910071 --left cube.7 --issue 2 --who 25 --lang <code>`. Print each in English as well.
2. `npm run lacks -- --lang <code>`: the list of what is missing. Run it after every step. `--all 1` names every slot.
3. `objects.ts`: names, glosses, bans, duties and feasts of all 112 readings. They are quoted everywhere, so they come first. The finale looks for the names in print.
   Fill in `tests/lang/<code>/rules.ts` with every word that would give an object away.
4. `report/`: `tell.ts` and `marvels.ts` (beliefs, marvels, reasons, turns, rules, customs, faiths), `nouns.ts`, then `events.ts` (true events: `event`, `brief`). English is in `src/lang/en/report`. What a rule asks for arrives in English: `asked`
   in `src/lang/acts.ts` finds it for an object, and for the habits without one make a table with the English words of `HABITS` in `src/engine/memory/retell.ts` as keys.
5. `news/holes.ts`: a word for every kind of fact in `facts.ts` that still ends in a gap.
6. `news/bank/`: every slot, in the same files as in English: `voices`, `events`, `legends`, `customs`, `acts`, `facts`, `quotes`, `items`, then `objects/first`, `second`, `common`. A slot needs as many lines as in English, or issues repeat each other.
   The holes of a line may stand in any order and may be left out, but a line may only ask for holes that its English lines use, or others from the same facts. Conditions such as `{?shelf}` stay.
   Then `objects/hints.ts`, which only the player reads, and may name the objects.
7. `finale/bank/` (`things`, `legends`, `secrets`, `ends`, `objects`) and `finale/index.ts`. Mind the kinds of line in the rules above: they are the same in every language.
8. `talk/bank.ts`, and what `profile.ts` and `prompt.ts` still lack. Read five requests as a model would.
9. `ui.ts`: `intro`, `notes`, `shelf`, `connection`, `wrongAddress`, `trouble`, `signInTrouble`. Dates with `toLocaleDateString` of your language.
10. When `lacks` finds nothing: take away every `unfinished(...)` and `Partial<...>`, so that TypeScript demands every part, and set `finished: true` in `about.ts`. That one word turns on
    the strict tests, saving, the place in the language menu of every page, and takes `noindex` away. It is all that changes for the other languages.
11. Check: `npm run check`, `npm run build`, `npm run visit`, `npx vitest run tests/lang/<code>` (six whole games of its own), and `checkWhole` from `tests/lang/sample.ts` over a hundred new seeds
    in a script of your own. Read ten issues and the finale of three villages never read before, one that died out (51342) and one with nothing left. Look at all eight voices at phone and desk size, at the choice, a visit, the shelf and the last page.

Do not translate line by line. A line says a fact and is funny. Keep the fact, and be funny in your own language. Never copy an English line to get rid of a gap: a test compares them.

To add a language that is not there yet: its code in `Code` (`about.ts`), one line each in `all.ts` and `every.ts`, `vite build --mode <code>` in the `pages` script of `package.json`, the list
in `tests/languages.test.ts`, the folders `src/lang/<code>` and `tests/lang/<code>`, and `docs/lang-<code>.md`. What is not written yet is wrapped in `unfinished(...)` (`missing.ts`). How the three began can be seen in
commits c667a46 and 375aa27. The page needs no change.

## Working habits
- After changing balance, run the batch on seeds 1-100 and on seeds never used for tuning, with and
  without objects, and `npm run objects`.
- Read real chronicles and legends. Fix the simulation before the wording.
- Passing tests is not enough: the stories have to be worth reading.
- After changing shared code in `src/news`, `src/finale` or `src/talk`, print the sample in every language as well (`--seed 910071 --left cube.7 --issue 2`).
- After changing the paper, read all ten issues of a few seeds that were never read before, run
  `variety`, and look at the page at phone, tablet and desktop size in several voices.
- After changing the finale, read it whole for a few seeds that were never read before, one that died out (51342, 43001)
  and one with nothing left.
- After changing the profile or the request, print five requests with `npm run interview` for seeds that were never read before, and read them
  as a model would: what does it have to make up? After changing the panel, run `npm run build` and `npm run visit`.
- A check that holds for the seeds in the tests may still fail for others. After changing the paper or the finale, run `checkSeed` or `checkFinale` from `tests/`
  over a hundred new seeds as well, in a script of your own.
- Report failures plainly, such as villages that die out.
- Keep this file, ROADMAP.md and DECISIONS.md up to date (not while translating a language) when a stage, decision or known problem
  changes.
