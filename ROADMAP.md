# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion), Stage 3 (the newspaper), Stage 4 (the object the
player leaves), Stage 5a (saving, the map and the finale), Stage 5b (publishing, art and sound) and Stage 6 (visits to villagers, with an
optional language model). The game is online, in four languages. Next: the real-day timer.

## One village in every language

Changing the language no longer makes a second village. A save (format 3) holds one history and the papers of every language it was read in, and villages that were doubled are put together
(engine 0.11.0, no history or paper changed). Reasons are in DECISIONS.md. Checked with villages made by the edition before it, in three languages.
**Known:** whoever changes the language in the middle of a visit finds no visit there, and can knock again. The visit is still there in the first language.

## "How to play"

One page about the game, before the first paper and behind a button above every paper, in all four languages. No history, paper or save changed (engine 0.11.0). Reasons are in DECISIONS.md.
`npm run switch` goes through it in Chromium at three sizes: who sees it, Back and Forward, a reload, changing the language, a browser that keeps nothing.
**Not checked:** no native reader has read the French, Chinese and Japanese, and no real phone or screen reader has shown it.

## Languages: Japanese

Japanese is finished (`docs/lang-ja.md`): every line of the paper, the finale, the visits and the page. It is in the language menu, and it saves.
The text was read against the English several times, and more than a dozen villages were read whole.
**Not checked:** no native reader has read it, and no language model has answered in it. What to look at first is at the end of its document.

## Languages: French

French is finished (`docs/lang-fr.md`): every line of the paper, the finale, the visits and the page. It is in the language menu, and it saves.
Checked over several hundred villages, with the same histories and offers as in English, and it repeats itself no more than English does (`npm run variety -- --lang fr`).
**Not checked:** no native reader has read it, and no language model has answered in it. What to look at first is at the end of its document.

## Languages: Traditional Chinese, and a menu

Traditional Chinese for Taiwan is finished (`docs/lang-zh-hant.md`). Every page has a language menu at the top, which offers each finished language by itself. The village on the page comes along, and the choice is remembered.
**Not checked:** no native reader has read the Chinese, and no language model has answered in it. What to look at first is at the end of its document.

## Languages: the foundation (French, Traditional Chinese, Japanese)

No history changed (engine 0.11.0), and the English game is word for word what it was. Every text a player can read is in `src/lang/<code>`. French, Traditional Chinese for Taiwan and Japanese have their names,
grammar, page and one sample each: village 910071 with `--left cube.7`, issue 2, the visit to `--who 25`, and the cube in Corrections. Reasons are in DECISIONS.md.

All three have been finished since (see above). A further language is added as described in CLAUDE.md under "Translating a language".
**Not checked:** no real phone has shown the Chinese and Japanese fonts.

## Stage 6: visits to villagers

No history changed (engine 0.11.0). Reasons are in DECISIONS.md, how to connect a model is in README.md.

- **A visit.** In each century the player may call on one villager, nobody under 18, and reads a written profile. It needs no connection.
- **Questions.** Whoever connects a language model of their own (OpenRouter, another provider, or a model on their own computer) can ask up to
  five. The model is told only what is on a card of allowed fields. Nothing of it reaches the history, the papers, the finale or the saves.

`npm run interview` prints a profile and a request, and `npm run visit` goes through visits in Chromium against a provider made up there.

## Stage 5b: publishing, art and sound

No history changed (engine 0.11.0). Reasons are in DECISIONS.md, publishing is described under "What comes next".

- **Woodcuts.** All 28 objects, seen where one is chosen and in Corrections. 31 kinds of block for the village press, one beside
  each lead story, none in a hungry year. The map is cut in the same way, with trees, waves and north.
- **Sound.** Sea and wind that follow the voice of the paper, a far bell for a pious or a mourning one, a page turning, the press,
  and something put down in the grass or in the water. Off until the button in the bar at the bottom is pressed.

Checked when it was built: 167 tests. All eight voices at 390, 820 and 1280 pixels. Whole games in Chromium as a phone and in WebKitGTK. A village
begun in the build before Stage 5b opens with the same save and every word of its papers. The sound button: off at first, on when
asked, still on after a new page in the same tab, off in a new visit. **Not checked:** a real phone, a screen reader, and how the
sound sounds: its loudness and shape were measured, and nobody has listened to it.

### Repairs before the first publication
Three reviews (the page, the papers, the finale), several hundred further games and a few read whole. No history changed. Papers and
finales already saved stay as they are, and new ones print the mended lines.
- **The papers:** the dead and the departed said and did things "still", in a third of all issues, and now no longer do. Killers were
  named on one page and unknown on the next. A feud was ended by a wedding that had taken place years before. Things that were
  gone were to be carried round at noon. Deaths by showing off were put down to a cart. "The first part was so small" stood before a
  famine. Speakers who had been four at the time said "before I was born".
- **The finale:** things that were said of the wrong object, of the wrong finder, or in the wrong order within one year; customs called
  broken, kept or right that were not; a key "left standing"; "a coat with nobody in it in it".
- **The page:** a village thrown out in one tab came back from the other; a reload wrote to the save; there was no saving again after making
  room; the sound button could say "on" in silence; the arrow keys turned the page while a place was being chosen; an answer half given
  was lost on turning a page; trees in the sea on some maps. The Back button after "Back to your own village"
  could write a link's choices into that village. New: "Skip to the paper", printing, high contrast, large letters.
- `tests/check-paper.ts` now also looks for the dead who speak and for killers both named and unknown.

Checked: 169 tests, and the same checks on about 570 further villages for the papers and 450 for the finale. Whole games in Chromium as a phone and
in WebKitGTK, a village saved by the build before, axe-core on six pages, 320 to 1600 pixels, letters up to twice the size.
**Not checked:** a real phone, a screen reader, Firefox, and how the sound sounds.

## Stage 5a: saving, the map and the finale

The plan it was built from is docs/stage-5a-plan.md, the reasons are in DECISIONS.md. The engine did not change (0.11.0).
Histories and issues of 40 seeds (49001-49040) are the same as before it, and so is the whole `variety` report with
objects.

- **The finale** is a page called Corrections, about 1,600 to 2,900 words (less when a village died out early): what was
  left, what was believed, how it began, rules, what was never found out, headlines right and wrong, and a last moment.
  It has its own endings for a village that died out, for nothing left, and for things that nobody found.
- **Saving**: every village has its own entry in localStorage. A finished game takes about 280 KB, so a browser holds
  fifteen or more. The issues are kept word for word.
- **The map** comes from the seed. In the choice it stands beside the list of places, and in the finale it shows
  where things truly happened.

Checked: 157 tests. Playing a whole game in Chromium with only the keyboard, closing the page halfway and coming
back, opening a link, a damaged save, a save of another engine, full storage and blocked storage. The page at 390, 820 and
1280 pixels in four voices (plain, pious, festive, fearful). A finished game opened from a link shows its finale after
about 2 seconds. **Not checked:** a real phone, Safari, Firefox (for this stage), a screen reader.

### Repairs before Stage 5b
No history changed, so the engine is still 0.11.0. The wording of issues did, so a village begun before this prints its
next papers with the new lines, and keeps the old papers as they are. Two reviews and about 650 further games found
these, among others, and they are repaired:
- **False or senseless in the finale:** rules that had changed their meaning were told as if they never had; thefts "never
  came out" that did; an elder "never knew" who had plotted; somebody "was not there" in a famine they lived through;
  "it was X, not X"; duties kept with a thing that was broken; "that much is true" over a false story; the end of an
  object told before what came earlier; places marked on the map that were not on it.
- **Wrong in the papers:** peace and a new war between the same families in one issue; jokes about borrowing or breaking
  a craft that is no object, or that has just been lost; quarrels that were over spoken of as if they were not; the
  founding "forgotten" beside a story that told it; head counts that did not add up; "a Onion Board".
- **Saving and the page:** two tabs undid each other's list of villages; two tabs on the same road made two villages; the
  last issue could be lost if the finale failed; an address asking for the last page too early waited forever; papers of
  another choice could not be reached; the bar covered what the Tab key came to; discs were cut off at the edge of the map.
- **New:** "Go back to that" under an issue leads to what was printed after another choice, "Copy the address" for the
  village on the page, and larger names on the map on a phone.

`tests/check-finale.ts` and `tests/check-paper.ts` now look for each kind of these that a program can recognize.

Finales read whole: 33006, 42007, 42090, 44310, 50011, 50027, 50033, 50041 (nothing left), 50052, 52003, 52019, 52031, 52044, 52058, 43001 (dies
out in 616), 43105 (nothing left) and 51342 (nothing left, dies out in 497). After the repairs also 54455, 54474, 54611, and 42007 and 43001 again. The best are in README.md.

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

`npm run variety` on seeds 35001-35100, measured again when all four languages were finished:

| Measure | With objects | Nothing left |
|---|---|---|
| Issues with 3, 4 and 5 stories | 2, 163, 818 | 8, 290, 692 |
| Kinds of story per village (median) | 22 | 21 |
| Stories about objects | 18.9% (21.2% of leads) | none |
| Fragments used again within a village, stories | 0.2% (worst 1.2%) | 0.2% (worst 1.0%) |
| Story lines already met in the village before | 6.5% (worst 11.4%) | 8.4% (worst 14.0%) |
| Words per issue | about 1,300 | about 1,110 |

The bank holds 5,711 hand-written fragments. In 48 games, 197 of 376 objects found in time had a story of
their own in the very next issue, 36 more had one that asks what the thing is, and the rest had a line in
the small print. About two thirds of all objects get a story at some time.

Games worth reading (`npm run paper -- --seed 33006 --left ...`, or the same in the address):
- 33006, which everybody once began with, `duck.4,teeth.4,compass.8,ball.4,sign.0,cards.5,shoe.6,cushion.1,phone.4`: a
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
91001-91003, 92001-92048, 93001-93002 and 95001-95002. For Stage 5a: 0-299 (map only), 41001-41060, 42001-42180,
43001-43200, 44001-44120, 44310, 45001-45024, 45101-45116, 46001-46060, 47001, 48001-48004, 49001-49040, 50001-50700,
51001-51450, 52003-52058, 53001-53140, 54001-54108, 54201-54206, 54301-54316, 54401-54720, 55501-55510, 61000-61049, 62000-62049,
63000-63049, 64000-64049. For Stage 5b: 70001-70040, 71001-71039, 72001-72035, 73001-73008, 74001-74008, 75001-75060, 76001-76014,
77001-77260, 78001-78012, 78201-78285, 79001-79034, 80001-80545, 81001-81125, 82001-82003, 83001-83240, 84001-84500, 85001-85500, 87001-87450, 88001-88500. In the tests and for the languages also 1203, 72051-72100,
90210, 500001, 510029, 510038, 520028, 910071 and 912304. Use new ones next time.

Good ones to read, without objects:
- `npm run legend -- --seed 91001`: four drowned people followed a lamp down into the water. The ban
  that follows helps to starve ten.
- `--seed 42`: the earth shut its mouth, and one innocent family is blamed for it for centuries.
- `--seed 7`: the grain got up one night and walked into the sea.
- `npm run life -- --seed 42`: an affair, a fire, a killing, and a stolen sack at seventy-three.

Histories change with the engine version, so all examples here only fit 0.11.0.

## Key decisions and why

- **Beliefs are structured claims, not text.** Text is made only in `src/lang`.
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
- **Saves from another engine version are never continued.** They can be read (see Stage 5a in DECISIONS.md).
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
  `engineOf` reads the version from a save. Hosting the old builds comes with the next engine (see Publishing).

## Known problems

Objects:
- **The player chooses, but cannot aim.** Object and place decide what is likely. Who finds it, and
  what they make of it, is out of the player's hands. Most of the fun is in reading, not in deciding.
- **An object left after issue 8 or 9 has little time.** It is found and argued over, and seldom becomes
  more. The finale gives it a few lines and says where it is.
- About four in ten objects have no story of their own in the next issue, only a line, and a third never
  get one. A fifth of all objects are forgotten for good, and as many are no longer talked about after 100 years.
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
- About 220 of 1,539 slots were not printed in 100 villages. Most are for deeds that seldom become
  legends.
- Villages still have quiet stretches of up to about 35 years.

The finale:
- Four remarks per object and one to three lines per kind of change: somebody who plays five games will meet
  sentences again ("She was pious, and it had seemed a little bare"). Within one game they do not repeat.
- The order of the sections is always the same, and the last moment has few shapes.
- Many names. Somebody who changed a story is met once, in one sentence, and never again.
- Few surprising headlines: the ones that were right are nearly always a rare thing in the sky or the sea, a rescue or
  somebody who went off alone.
- "Never found out" is nearly always a killer, a father and a false accusation or a lie about the elder.
- It is long. Everything is on one page, with no way to fold it.

Saving:
- Saves live in one browser. Clearing its data, or a private window, loses them. The address is the only way out, and it
  makes the same history but not necessarily the same words in a later edition.
- "Choose again from here" keeps the issues of the old road in the save, so changing one's mind often makes it bigger.
  When there is no room, those go first, and then there is no going back to them.
- Saves belong to the address of the site. Villages played from `dist/index.html` on a computer do not appear in the online game,
  and renaming the repository or the account would lose everybody's. Only the address of a game can be carried over.
- Safari may delete what a site has saved after seven days of use in which nobody has opened that site. This matters for the timer.
- GitHub lets browsers keep the page for about ten minutes, so a new edition can arrive a little late.

Languages:
- No native reader has read the French, the Chinese or the Japanese.
- The festive masthead face (Rye) has no Ÿ. The browser takes another face for that letter.
- French names of places are long. On about one island in twenty-five two of them still touch on the map. The list below the map has them all.
- Changing the language leaves a village on the list for each language it was read in. Visits do not come along. A village of an older engine cannot come along at all: the other page opens the reader's latest there.
- Japanese looks different on every device, since the fonts are the reader's. In Chinese that is only true of 黑體 and 楷體, and of a rare character in an interview, which an iPhone shows in 黑體.
- `npm run dev` does not cut the Chinese font. It shows the fonts of the computer, so look at the built page.

Technical:
- About one village in a hundred dies out, with or without objects. The issues after that are blank,
  and the finale comes early.
- Nothing clamps the number of people, so a rare seed could pass 200. The highest seen is 193.
- An address says which engine it was made with, and the page warns when that was another one. It cannot
  show the old game: that needs the old builds. Addresses without `engine` are from 0.11.0 or before.
- The page file is 1.4 MB (about 580 KB compressed), a fifth of it fonts. The French one is 1.5 MB (630 KB), the Japanese one, without fonts, 1.3 MB (410 KB).
  The Chinese one is 2.4 MB (about 1.4 MB compressed), more than half of it fonts.
- A cloth is above about a fifth of all leads. There are three of them, which take turns.
- On an iPhone the switch on the side that silences it may silence the game as well.
- The state after each issue is kept in memory so that a choice can be changed: up to 6 MB each.

## What comes next

### Publishing
- **Publishing: done, the game is online.** `.github/workflows/check.yml` puts `dist` online with GitHub Pages after every push to main that passes
  the checks, at https://0penth3wind0w.github.io/thousand-year-village/. In the repository's settings the source under Pages
  has to be "GitHub Actions". Checked before the first publication: whole games to the last page in Chromium as a phone and in
  WebKitGTK (the engine of Safari), a village begun in the build before this one, and that a request to elsewhere is refused.
  **Not checked:** a real phone.
- **To do before the engine changes, not now:** each game has to be able to load the engine it began with. Take the last build of
  the old engine (from its commit), keep it in the repository so that it goes online as `/engine/0.11.0/`, and let the page
  send a frozen village or an old link there. Saves belong to the whole site, so the old page finds the same ones. Until
  0.11.0 is replaced there is no older save that could need this.

### The real-day timer
The owner left the choice open, and this is what was chosen (reasons in DECISIONS.md). It is not built.
- When a village is founded the player picks **one paper a day** (the default) or **read at your own pace** (as it is now).
- With one paper a day, "Choose again from here" goes. At your own pace it stays.
- A save already holds the moment and time zone of the founding and the moment each issue was printed. The pace has to be
  added, which means a new `format`. Villages saved before that go on at the player's own pace.
- To be decided then: at what moment the next day begins, and what happens to somebody who stays away for days.

## Out of scope for now
Multiplayer, combat systems, 3D.
