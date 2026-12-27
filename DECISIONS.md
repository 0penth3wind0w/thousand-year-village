# Decisions

Choices made without the owner, and why. Newest stage first. Decisions about the engine
(Stages 1 and 2) are in ROADMAP.md under "Key decisions and why".

## "How to play": a page before the first paper

A player said that the game starts directly and is hard to understand: the first thing to see was a headline about people nobody knows, the name of the game stood nowhere on the page, and
the only explanation was above the choice, six screens down on a phone.

- **One page and no tutorial.** Hints that pop up over the paper would explain it at the moment when it should be read.
- **It hints at the last page and does not say what is on it.** That the papers were wrong is the best surprise of the game. A test looks for words like "truly" in every language.
- **It names no object**, although "such as a rubber duck" would explain much. What there is to leave is seen when it is chosen.
- **It says "if the village lasts that long"**, since some die out before the tenth paper.
- **Somebody who comes by a link sees the paper they were sent**, and not a page in front of it. The button is above it.
- **The address stays the bare one while it is open for the first time.** Whoever passes it on means the game, and the next one should see the page as well.
- **It stands beside the paper and not in its place.** The paper goes on being printed behind it, and half a question to a villager is still there afterward.
- **It is a step in the history of the browser**, so the Back button of a phone leads out of it. Its own button does the same, and leaves nothing behind.
- **After a sign-in with OpenRouter it does not come by itself**, because the page then has something to say about the sign-in.
- **That it was seen is kept under `village:intro`**, outside the saves, whose format is the same.

## Any village, from the first on

Everybody used to begin with village 33006, and "Begin another village" counted up from there, so that all players had the same villages in the same order. The owner wanted every one of them random.

- **The number comes from the browser's own random numbers** (`src/web/founding.ts`), out of all 4,294,967,296. The engine is handed it as before.
- **No list of good villages to begin with.** It would have brought back what was to go. Some begin more quietly than 33006 did.
- **Two tabs opened in the same moment still found one village.** What one tab saves reaches the other too late, so a tab says its number for five seconds as the name of a lock (Web Locks), and the next one takes it.
  Without locks (no https, very old browsers) they found two, and nothing is lost.
- **A browser that keeps nothing** has the same village after a reload, since the page's own history remembers it. Changing the language in the introduction gives it another one there, before anything was read.
- **The shelf no longer remembers the highest number founded.** It was only there so that counting up would not bring back a village that was thrown out.
- **The browser checks begin with 33006 all the same** (`settled` in `src/cli/switch.ts`), or they would fail on one day and not on the next. `strangers` and `twins` there check the real thing.

## Plain words on the page itself

The owner found lines of the introduction ("and you need not remember the names") that sounded as if a machine had written them, and asked for all such wording outside the story to go.
The page had taken over the voice of the paper: a plain message, and then a clever or comforting sentence that told nobody anything. About 45 texts in `ui.ts` were made plain in each language.
What a reader needs to know stayed: where a key goes, what costs money, what is saved and what is lost. The paper, the finale, the profiles and the hints about objects and places are story, and were not touched.

## One village in every language

Until now each language made a village of its own out of the same island, because an issue is kept word for word and a save had room for one language. The owner found the same village three times
on the list, and expected one. The three could also part: a century played in French was missing in English.

- **One save with the papers of every language it was read in**, and not three saves shown as one line. What was left, how far it has come and when it began can then be there only once, and cannot disagree.
- **A paper is still printed once and never again.** A language prints what it lacks when somebody reads the village there. That takes a moment, as it did before.
- **Doubled villages are put together by themselves**, if one went the same way as the other and no further. The one that came furthest counts. If they went different ways, they are two lives and stay two.
  When there is no room to do it, both stay as they are, and the next visit tries again.
- **The language is not on the list any more**, except for a village of an older engine that the page cannot show. That one opens on the page of a language it has.
- **"Go back to that" also offers a road that was taken in another language.** It is printed when somebody goes there.
- **A tab that is behind still adds its papers** to a village that went on in another tab, since they may be the only ones in that language.
- **The Back button can bring back a page from before the village went on in another language.** It then loads the village anew, or the next choice would have split it.
- **A visit still belongs to the language it was made in.** What a villager said cannot be translated, and the questions were paid for. All of them go when the village is thrown out.

## Languages: the menu

The owner asked for one place to set the language, also for languages that come later.
- **At the top of every page, instead of a link at the very bottom.** Nobody found that one. A globe and the language's own name can be understood on a page one cannot read.
- **A list of links, not a selection box.** A box would change the page while somebody still moves through it with the arrow keys, and it cannot be opened in a new tab.
- **The village comes along.** Before, the other page opened its own latest, which looked as if the village was lost. A printed issue still keeps its language, so what comes along is the history, printed once more, as a village of its own.
  Coming back goes on with the one that was there, and does not make a third. If something else was left meanwhile, it is another life and gets its own place, like any other.
  (Since then it is one village in every language, see above.)
- **The Chinese name brings its own face to the English and the French page**, four characters and 3 KB. A device without a 明體 showed it in 黑體 beside the serif names of the others. The build does it for every
  finished language in `CUT`. 日本語 is left to the device, and so is the Japanese page: both were in 明朝 where the owner looked.
- **It is saved at once if it was saved before.** The reader brought it, so it is no stranger's link. The page is told through sessionStorage, for one address and once, because the address itself must never change what is saved.
- **Only the bare address follows the choice.** A link shows a village as it was sent, and a village from the list is read in its own language. The language of the browser is not asked. The request was for a setting, and a guess can come later.

- **A language may say where a line in large letters is broken** (`pieces` in `language.ts`, asked by `large` in `src/web/paper.ts`). Chinese has no spaces, and its headlines were broken inside words and names. The page puts a `wbr` between
  the pieces, which is not seen, read out or copied. English and French have no `pieces`, and their pages are built as before. Japanese has them too, between phrases. Its mottoes, notices and other short lines use `word-break: auto-phrase`, which Chrome has for Japanese only.
- **No lookbehind (`(?<=`, `(?<!`) in anything the page loads.** Safari before 16.4 stops at it, and the French page would have stayed empty there. A test looks for it in every finished language.

## Languages: the foundation

The owner asked for the ground under French, Traditional Chinese for Taiwan and Japanese, and one sample of each. The rest was translated afterwards, one session for each
language.

**How it is cut**
- **Shared code hands over facts, a language writes the sentence.** A story knows who, where and how many (`src/lang/facts.ts`), and which slot it wants. What is an article, a plural,
  a pronoun or a quotation mark is known in `src/lang/<code>` alone. A layer that translated finished English sentences would have kept English word order for ever.
- **There is no default language in shared code.** The language is an argument everywhere, so forgetting it is a type error and not an English word.
- **Each language has its own forms for a hole.** French has `{de place}` and `{a:né|née}`, Chinese `{他 a}`. Japanese bends only what a rule asks for, `{act:て}`, because its particles stand in the line.
- **English stays the measure.** Its page texts are a type for the others, and `npm run lacks` compares with it. Only the type is imported, so that no English word gets into another page.
- **What a rule asks for stays English in the engine** ("whistle by the sea"), since it is part of the world and the engine must not change. A language looks it up (`src/lang/acts.ts`).
- **The three developer reports stay English.** No player sees them.
- **Three languages share no file.** Each has its folder, its tests and its document. The lists that name all of them were written now, and `finished` is in the language's own folder.

**Missing words**
- **A gap is shown as `⟦fr: slot⟧`, never as English.** English in between would look finished. Unfinished parts are wrapped in `unfinished(...)`, which TypeScript accepts, and which makes a gap
  with the name of what is missing. A finished language has none of these, and tests play whole games to be sure.

**Names**
- **French keeps the letters.** They can be read, and no two names can become one.
- **Japanese writes them in katakana, Chinese in characters, by sound**, with tables made so that every name the engine can make comes out different. The tests go through all of them. Chinese takes one character
  for a syllable, so most names have two or three. The first table wrote nearly every letter, and names of four or five characters could not be followed.
- **Saves keep the engine's names.** Only the display is translated, so a table could be corrected later without touching a save, except in issues already printed.

**Pages and saves**
- **One page for each language, at `/fr/`, `/zh-hant/` and `/ja/`, on the same site.** All of them in one file would have doubled the download for everybody. The same site means the same localStorage, so there is one shelf.
- **The page is built with another file behind one name** (`page-language` in `vite.config.ts`). No language is chosen while the page runs, and no other language is in the file.
- **A village belongs to the language it was founded in.** An issue once printed never changes, so it cannot change its language. The shelf shows the language, and opening such a village leads to its page.
- **Save format 2 has `lang`.** Format 1 is read as English and is written as format 2 when it is next saved. An edition from before that opens such a save says that it is from a later one, as it did before.
  A language this edition does not know is treated the same way.
- **A village opened from another page counts as the one played last**, but never as the last of that other language. Two lives of one island can begin alike, and then the page that gets the reader takes the
  one they pressed. Throwing out a village of another language takes its visits along.
- **A page that sends the reader on to another language stops there**, so that it cannot found a village while the browser is leaving. A `lang` nobody knows is said to be unreadable, like any other broken address.
- **Links carry `&lang=` only when the language is not English**, so every English link stays as it was. A link with `lang` leads to that page from any other.
- **An unfinished language saves nothing**, says so on the page, tells search engines to stay away, and nothing links to it. What it prints would be full of gaps, and a printed issue can never be repaired.
- **The five fonts are only in the English and the French page.** They have every French letter. Chinese and Japanese fonts are many megabytes. Those pages name the fonts of the reader's device, serif
  for the paper, and have no italics and no first letter over three lines.
- **The Chinese page has Noto Serif TC built in, cut to its own characters.** An iPhone has no 明體 and showed the whole paper in 黑體. The build takes the characters from the finished page
  (`cut-fonts.ts`) and stops if one is lacking. It costs 1.3 MB. A character the page does not hold, as in an answer in an interview, comes from the reader's device. The Japanese page names Hiragino Mincho, which an iPhone has.

**Forbidden words**
- **A list of forbidden words is tried against every place, sickness, heirloom, food and craft of its language.** Those are printed whatever a translator writes. It found bowling pins in a French keel, and the shoe in
  a Japanese marsh.

**Interviews**
- **The request is written in the language of the village**, not in English with an order to answer in French. The villager answers in the language they are spoken to in, and the card says the same facts in each.
- **The cleaning of an answer knows the marks of all languages at once.** It takes away a name in front, quotation marks around everything and gestures between stars, and it leaves words alone. It ends a long answer
  after a full stop of any of them. For English answers nothing changed.

**What changed in English:** nothing a player sees. In the finale as text (`npm run finale`) the heading "WHAT HAPPENED" became "What happened", because capitals are not something every language has.

## Stage 6: visits to villagers, with or without a language model

**What it is**
- **A visit comes first and the model second.** Everybody gets the profile, and it is worth reading alone. The questions appear only for
  those who connect something. So nobody without a key sees a hole where a feature should be.
- **One villager for each century, settled at the knock.** Otherwise the way to use five questions would be to try everybody.
- **A question counts as soon as anything of the answer was heard**, also if it was stopped or lost. An error without a word does not count.
- **Nobody under 18 can be visited.** A model that plays a child for a stranger is not worth any joke. A sweetheart under 18 is not named either.
- **Visits are kept beside the saves**, in localStorage and not in the save. The format of the saves stays as it is, and nothing a
  model said can travel with a village. With the last village of that number, its visits go too.
- **A village of an older engine can show old visits but begin no new ones**, since its people cannot be worked out again.

**What is sent**
- **A card with a list of allowed fields**, and not the world with the bad parts taken out. A new field in the engine is then hidden until somebody
  decides otherwise.
- **The test is a lie.** For 100 villages it changes the true history, where stories came from and what everybody hides, and asks for the
  request again. If one letter differs, something leaked. Looking for forbidden words alone would miss what can be worked out.
- **Four vague subjects for ten sorts of secret**, each with at least two behind it. The words used depend on the century only.
- **A story that is, or follows from, what the villager hides is left out.** Told by them it would be a lie or a slip. The one exception is the
  famine of somebody who hid food: a villager who had never heard of a famine on the front page would give it away.
- **A villager who is asked about something that is not on the card has nothing to add.** They never say that it did not happen, since the paper may have
  printed it, and the gap may be what they hide.
- **What is told about oneself is marked.** In the profile the villager tells it as if it had been somebody else, which is what the words sound like.
- **The father is the one the village believes in.** So are the brothers and sisters.
- **The villager is told that the stories stand in no order and were mostly heard.** From the first examples a model could only have guessed which
  was the oldest, or claimed to have watched what happened 300 years ago.

**The connection**
- **The suggested model is `openai/gpt-5.6-luna`.** It was in OpenRouter's public list of models on 25 December 2026, at 0.20 dollars for a
  million tokens in and 1.20 out, with reasoning that can be turned off. A visit of five questions is then well below one cent. If the name is ever withdrawn, the page says "does not know the model" and where to change it.
- **For that model alone the request asks for no reasoning**, which would eat the length allowed. Other models get only what every
  provider understands. No temperature is sent, since some models refuse it.
- **`max_completion_tokens` for OpenRouter and OpenAI, `max_tokens` for everybody else.** Servers at home know the old name.
- **The sign-in asks for a key with a limit of 2 dollars that ends after 30 days**, and tells the player to check that it says so. Without
  these OpenRouter sets no limit and no end. Every sign-in makes a new key, and one that is only kept in a tab is soon lost, so the keys have to
  end by themselves. They carry the name of the game, so that they can be found and thrown out.
- **No `state` in the sign-in.** OpenRouter offers it, but the secret of PKCE does the same work: a code slipped in by somebody else fits no secret.
- **Coming back from the sign-in with nothing counts as a no.** OpenRouter does not document what it sends when somebody declines.
- **The key stays in the tab.** OpenRouter advises against any storage in a browser. Without a server the only other way is to enter it after every
  reload. "Remember on this device" is off by default and says what it means. All pages of one GitHub account share one storage, so
  another project published by the owner could read a remembered key.
- **Agreement is given to one address.** For another address the note has to be read again. While an address is typed and not saved, no key is
  taken and nobody can sign in, so a key never goes to another address than the one in sight.
- **Looking for a key throws nothing away.** Another tab may be using another address. Only saving a new address, or "Forget key", removes one.
- **The suggested model may answer with 400 tokens, any other with 2,000.** Many think first, inside the same limit, and gave nothing at all with 400.
  The answer shown is cut to the same length for all. Thoughts and stage directions are taken out. When it
  is not clear whether something is a direction, it stays: a stray one does less harm than a lost word.
- **What a provider says about an error is shown in its own words**, after our sentence and without the key. "It is busy" alone helps nobody.
- **A half-written question is kept in the tab**, since signing in leaves the page.
- **Two tabs may ask at the same time.** Both answers are paid for, so both are kept, even if there are then six, and the count is shared.
  Tabs that write in the same moment do not see each other, so each puts its own answer back if it is missing.
  The first knock of a century counts in all tabs.
- **Nothing is tried again by itself.** If a server cannot stream, that is noted, and the next question asks for the whole answer.
- **60 seconds without a sign of life, 180 in all.** A model on a slow computer has to be loaded first.
- **A redirect is an error**, or a provider could pass the key on to another address.
- **"Offline" is not said of a server on this computer.**

**The rules of the page**
- **It may now send to every HTTPS address**, because the player may choose any provider. This was given up: until now the browser forbade every request. In its
  place nothing may turn text into markup (trusted types), only the page's own script runs, and nothing at all is loaded.
- **HTTP only for localhost and 127.0.0.1.** Another computer at home needs HTTPS.

**Found while looking through the whole game**
- **An address that goes on from a save wins over it.** With a full storage the address alone knows the last choices, as the page promises.
  An address that goes another way does not: it opens as a village that is not saved, so loading a page never changes a saved one.
- **A killer whose name has come out is never again "not yet settled"**, even when the village has long stopped talking about it.
- **A faith is about what its own story is about.** A thing that only got the blame in that story is not said to have been holy.
- **"Never named in the paper" looks at the small print and at other stories too**, and says where the name was. Finales that are already saved keep
  the old line.
- **One name for what broke.** The last lines about an object say "the cube", because "it" could be the feast before it.

## Stage 5b, part 2: art and sound
- **Woodcuts, in one ink.** The page is type and rules on cheap paper, and a small press would have had blocks. They are data
  in the page, so nothing is loaded, and they turn themselves around where they stand on ink.
- **The village press has few blocks and uses them again.** The picture follows the sort of story. Where the sort alone would often
  be wrong (a comet over a story about a whale), the slot the story was written from decides.
- **A story about an object shows a cloth with something under it.** A drawing of what the villagers see would tell the player nothing
  new, and a drawing of what they believe would be a second paper to write. The cloth keeps the secret and is the better joke.
- **A hungry paper has no picture**, and a village that died out still gets an empty sheet.
- **Old papers get pictures too.** They are chosen from what was saved, and no word changes. Small items may change columns.
- **On a phone the block stands below the headline**, or the news would begin under the edge of the screen.
- **All sound is made in the page** from noise and sine waves. A file would have to be loaded or folded in.
- **It is off on every visit, not only on the first.** Whoever comes back tomorrow may be on a train. Within one visit it stays as it is.
- **Sound follows only what the page shows**, so nobody who plays in silence misses anything.
- **The sound button shows what can be heard**, not what was asked for. After a reload a browser keeps silent until the page is touched.

### Repairs before the first publication
- **A sentence that is only sometimes true gets a hole that is only sometimes filled.** `{ahere}` is a name only while that person lives on
  the island, `{small}` is "small" only before something small. The line is then skipped by itself, no story needs a rule of its own, and
  the sentence can stay as good as it was. This is how nearly all false lines were mended.
- **What the dead said is in the past tense.** Rewriting to "said" was preferred to dropping a line, wherever the joke survived it.
- **A village thrown out in one tab stays thrown out in the others**, and the page there says so and offers to keep it after all. Writing it
  back without a word undid what the player had just decided.
- **The page goes on in the same document only with a game it has already shown.** Any other entry of the browser's history begins the page
  again, because the same island may be a link on one entry and the reader's own village on the next.
- **A reload writes nothing.** Only founding, leaving something and printing do.
- **What was half chosen is remembered per issue until the page is closed**, so looking something up in an old paper costs nothing.

## Stage 5b, part 1: publishing
- **GitHub Pages, and the repository is public.** Both were chosen by the owner. Cloudflare Pages was the first plan, but its
  documentation now sends new projects to Cloudflare Workers. GitHub Pages needs no second account, and is free only for
  public repositories.
- **What goes online is the build that passed the tests**, in the same workflow, and only from main. The build is not kept in the
  repository.
- **The page forbids itself every outside request.** "No tracking" is then a rule the browser enforces and not a promise. It
  stands in the page because GitHub Pages cannot send headers, and so it also holds for the file opened from a disk.
  GitHub itself logs the network addresses of visitors, which the game cannot change.
- **`fonts.txt` goes online beside the page**, because the licence of the fonts asks for it.
- **Old engine builds are not hosted yet.** There are no saves from before 0.11.0, so there is nothing to host.

## The real-day timer (decided, not built)
- **Two paces, picked when a village is founded.** One paper a day is the idea of the game: the player has to wait to see
  what became of a thing, and cannot take it back. But somebody who forgets to come back never sees the finale, so reading
  at your own pace stays possible.
- **One paper a day is the default**, because it is how the game is meant to be played.
- **It comes after a first test version is online, and before the game is announced.** Testers need to get through a whole
  game quickly, and adding it later would change the game for people already playing.
- **The device's clock is trusted.** There is no server. Somebody who sets the date forward only cheats themself.

## Stage 5a: saving, the map and the finale

**Scope**
- **Stage 5 was split by the owner.** 5a is saving, the map and the finale. 5b is art, sound and publishing.

**The finale**
- **It is a corrections column.** For ten issues the paper admitted nothing, so the last page is the one it would never
  have printed. It keeps the look and the dry voice of a paper, and it speaks to the player as "you", which the paper never
  does.
- **Objects come first**, told in full for the four with the most to tell, and in a few lines for the rest. Nine
  long entries in a row were a data dump. Every object is there, because the player will look for each one.
- **What an object truly is comes before what they thought it was**, and then a remark on whether they were so
  wrong. They often were not, and that turned out to be the best joke of the page.
- **Every line has a kind and says what it rests on.** A true line cites true events and may only name people who were in
  them. A remark may hold no name and no year, so that it can never be a fact without a source. A test checks this over
  40 villages, because reading does not find such mistakes.
- **Its sentences are picked without the engine's generator**, by the seed and the line, and no line is used twice in one
  finale while another one is left.
- **Beliefs come from the archive** (`archive.versions`). The world has dropped half of them by then. The press now also
  remembers the stories behind the customs it prints.
- **A headline is wrong only for what stands in the headline.** At first a good headline was called wrong because of
  something in the fourth paragraph. Headlines about customs, faiths and objects are left out: they are neither.
- **Secrets are chosen for being different.** A second one of the same kind counts for much less, and nobody is in two of
  them.
- **The last moment goes from the first finder to a child alive in year 1000**, along true births. It ends on "Nobody saw
  you do it.", which is what the page promised at the first choice. A village that died out ends with its last person, and
  a player who left nothing with what was not found.
- **A slander of the elder counts as wrong in the finale's sum**, although the paper only says that people are asking. It is always made up,
  and further down the finale says so. It changed two numbers in English finales printed from then on. Saved ones stay as they are.
- **The finale looks for names as they are printed** (`uses`), so "the Sun's Thumb" with its curly apostrophe is found. It had said "Not a word" about centuries that named it.
- **"Not a word" means that no story named it either.** In most villages some object was named only in the story of something else, and the finale denied it. There is a line for that now (`passing`).
- **Every line of the finale is asked for by some code**, and a test holds it to that. Five had been written in every language and never used: a copy made of wood, a killer the
  paper left out, a killer who was thanked for something else, a paper without a mistake, and the heading of the shorter entries. Four more were taken away: three had been replaced
  by others, and one (a child who has always lived with the thing) needed so much to be true that it came up about once in twenty villages.
- **The finale can be read again and is saved** with the issues. It was printed once, like them.
- **For a village that died out it opens after the last issue there was.** Ten blank pages first would be cruel.

**Saving**
- **Issues are kept word for word, the world is not.** The recipe makes the world again, in the background, while the
  saved paper is already on the page. A saved issue is never printed again, so new sentences in a later edition only reach
  new issues.
- **What the press remembers is saved issue by issue**, as what was added each time. The whole archive once per issue would
  have been far too big, and one archive for all would not have allowed "Choose again from here".
- **Issues are filed by road**: by everything that was left before them. Choosing again starts another road, and going
  back finds the old issues unchanged.
- **Every village has its own entry, and starting one never touches another.** Only "Throw out" removes one, and it asks.
- **A link is a visit.** It is not saved until the player leaves something in it or presses "Keep it". A link to a game that
  is already saved opens the saved one.
- **A damaged save is noticed by a checksum.** The recipe stands at the front, so it can nearly always still be read, and the
  game is then printed again from the beginning, and says so. The damaged copy stays until the player throws it out.
- **A save from another engine can be read but not continued**, since its history would be a different one. The same
  island can be founded again beside it.
- **When storage is full or blocked the game goes on** and says that the address holds the whole game.
- **The village an empty shelf begins with has a name inside that is made from its number** (such as `33006-first`), and not from the time. Two tabs opened in the same moment are two processes that hear of each other
  too late, so asking first did not help. They founded two villages, and the list often lost one of them. With one name they write the same village, and the rule for two tabs on one village does the rest. (How they agree on the number is told under "Any village, from the first on".)
- **Two tabs on one village** make a second copy instead of overwriting each other, but only where they went different ways.
  On the same road it stays one village, with the papers of both.
- **What was printed after another choice can be read again.** "Go back to that" under the issue leads there. The Back button
  cannot promise it, since a new choice throws away what was ahead.
- **The address can be copied**, because it is the only way to take a village to another browser.
- **For the timer** a save holds the moment and time zone of the founding and the moment each issue was printed. Nothing
  reads them yet.

**The map**
- **It is worked out from the seed outside the engine**, with a small generator of its own, so no history changed.
  Fields lie inland, coves, landings and reefs on the shore. Names never overlap: 300 seeds were checked.
- **It helps the list and does not replace it.** To a screen reader it is one picture that points to
  the list, and the keyboard uses the list, which says in words where each place lies ("On the south shore").
- **Before the finale it shows names and what the player left.** Not where a thing is now, even when the paper has said so,
  because the paper may be wrong.
- **In the finale a full disc is where something happened and an open one where a thing is now.**

## Stage 4: the object the player leaves

**In the engine**
- **An object is a story like any other.** Its finding is a true event with a first account, and it
  is retold, bent and forgotten by the same code. The claim only gained a field, `lore`: what it is
  taken for, the last thing that happened to it, what it is credited with, and which other object it
  belongs with. Each can change by one retelling at a time.
- **28 objects with four readings each**, one or more of use, awe, dread and delight. The mood
  decides what is done with it: used things wear out, revered things are given to all, feared things
  are thrown in the sea after a plague. Which reading wins depends on the finder's traits and on
  what the village has just been through.
- **Readings have names** ("the Yellow Witness"), because a story needs something to call it, and the
  same object under two names is how the player notices a quarrel about it.
- **Nearly every object is found**, usually within ten years on a shore and within a generation on a
  cliff. At first many were not, and a choice nobody finds is no choice. Being forgotten is the
  interesting way to vanish: a fifth of them are, and the paper still prints a trace.
- **An object can lie unexplained on a shelf and be looked at anew.** Someone finds a new meaning
  when the old one has been silent for ten years. This gives second lives without a rule for them.
- **News is added to a story, not counted as a distortion** (`sequel`), or every theft would have
  used up the limited number of changes a story may have.
- **Objects break slowly.** With faster breakage most stories ended before anyone built a feast on
  them.
- **Unfortunate generated names are respelled** (`kindly` in `names.ts`), one vowel at a time and
  without a random number. A hero of one test game could not be printed.

**In the newspaper**
- **At most two stories about objects in an issue**, and one in the lead. The rest of the village
  goes on. Others get a line in the small print.
- **What was left last time gets extra weight.** A little more than half of all fresh objects get a
  story in the next issue, and nearly all others at least a line. Always giving a story would make it
  a vending machine.
- **A forgotten object is printed as what it looks like**, never by its old name except when quoting
  an old issue: "a fat yellow bird, for half a sack of barley". The player knows. Nobody else does.
- **A new find never links back to an old story of the same object**, since that would come close to
  pointing out a contradiction.
- **A thief who was not caught is not hinted at**, in the text or in the sources of a story.

**On the page**
- **Three objects and four places**, picked by the seed. Nine offers of three use 27 of the 28 objects,
  so none is offered twice in a game, and refusing one is final. The picking does not touch the
  engine's generator, so looking at an offer changes nothing.
- **The place matters and says so** in one line each: a shore gives it up soon, a cliff may take a
  generation, the sea may move it.
- **The player sees the real name and one dry line.** It is the only place the real name is printed.
- **The next issue is printed when a choice is made**, not ahead of time.
- **Going back and choosing differently is allowed.** The issues up to that one stay word for word as
  they were, because the state after each printed issue is kept. Everything later is printed anew.
  Forbidding it would be stricter, but the address can be edited by hand anyway. The browser's Back
  button restores the old game exactly. When games are saved and last ten real days, this button
  should go.
- **The address holds the choices**: `left=duck.4,-,clock.7` is object and place number, `-` for
  nothing. Choices that are missing before the century asked for count as nothing, so a short or old
  address still opens. An object that was not on offer is accepted, which keeps links alive if the
  offers ever change.
- **The address holds the engine version**, and the page says so above the paper when it was another one. It
  opens the village anyway. Showing the old game would need the old builds, which belongs to saved games.
- **Village 33006 is shown first.** Its first offer has a rubber duck, and its first issue is lively. (No longer: see "Any village, from the first on".)

## Repairs before Stage 5

- **The engine was not touched**, apart from a size for each object that only the wording uses. Every link made
  with 0.11.0 still opens the same game, though some sentences in it are new.
- **The press keeps copies of the beliefs it has printed**, with all they grew from (about 175 per game, 80 KB).
  Letting the world keep every version would have made saves much larger, and would have changed the engine.
- **Lines that need something true have a hole for it.** `{shelf}` has no value for a stop sign, `{it}` none for
  a thing at the bottom of the sea, `{home}` none for a thing left standing, `{wife}` none for a man without one.
  A line with an empty hole is skipped, so no second set of rules is needed.
- **An object whose story has died can be a story once**: a riddle. It prints what the thing looks like and who
  has it, never who found it. That is what makes a player think "that is mine".
- **An object that came and went between two issues leaves an echo**: a rhyme, a stitch in a blanket. It shows how
  the thing looked, because the player has no other way to know it.
- **"What you have left on the island so far"** stands folded under every choice. After five issues nobody
  remembers which century the umbrella was. It holds real names, so it is on the page and not in the paper.
- **A rule names the thing** ("stroke the Cold Pet before bed"), by the name it had when the rule was made, or the
  name used in the story around it. Two names for one thing are only good where two houses quarrel over it.
- **The second split of a faith scores lower and has its own lines**, because it is not the news it was.

## Third round, before Stage 4

- **The engine was changed after all** (0.10.0), because no wording could hide that half a village
  had one surname. Every history is different from 0.9.0. Nothing is lost, since nobody has saved
  games yet; this was the last cheap moment to do it.
- **A new couple tends to keep the rarer surname**, instead of the name of whoever
  had the better house. The village
  explains nothing about it. It is simpler than inventing newcomers and adds no people.
- **Odd stories are remembered better than ordinary ones.** Rare marvels were possible before, but
  died with their first witnesses. Raising the odds of marvels instead filled every village with
  crows, so the bonus is small and goes to stories unlike the others a person knows.
- **Wars are smaller and more frequent.** They needed four grown people on each side who hated each
  other, which split families seldom have.
- **One village in several hundred dies out early**, and that is left alone. No clamp, no rescue.
- **A quiet old story sometimes gets its turn** in the paper, on half the issues from the third on.
- **The items beside the lead are chosen by length**, from an estimate in lines. Measuring the page
  would be exact, but makes it jump while loading.
- **Prompts for the next session are given in the chat, not kept in the project.** The owner asked
  for this.
- **Village 91003 is shown first**, because its drowned become seals, and the paper is in the end
  named after them.

## Stage 3: the newspaper

**What the paper is**
- **The engine was not changed** in the first two rounds (0.9.0). Survival and the legends were already good, so
  the paper is a separate layer, `src/news`, that only reads the world.
- **The editor is a living villager**, and the paper prints a story the way the editor's house
  tells it. That gives the paper its bias, and makes issues contradict each other for a real
  reason instead of a random one.
- **Nobody points out contradictions.** There is no corrections column. "From our old pages"
  and links to earlier headlines reprint what was said, without comment. The reader does the rest.
- **The village may know only what it could know.** Unsolved killings stay unsolved, affairs are
  printed once they come out, and an event told differently from the truth is left out of the
  chain of causes, so cause and effect cannot give the truth away.
- **Forgotten events are not printed.** A feud whose cause is forgotten says so.
- **A feud tells of its fights**, up to four in the lead and two elsewhere. From the first newspaper on it never had: the press marks the events of a story as used
  before it is written, and the feud then looked for unused ones among its own. "Each house has a list of what the other did" is now only for fights that nobody remembers as they were.
- **A broken rule is told once in an issue.** When the lead mentions it, it is no story of its own further down.
- **Mistakes like these two may be mended in English as well.** The rule that the English game stays word for word had kept them in. It is there to protect the sentences, not the mistakes
  (decided when they were found). The sentences are the same as before. Villages opened from an address read differently in these places, and issues in a save stay as they were printed.
- **An issue does not repeat itself.** A line with a sentence that is already in the issue is passed over while there is another, and an old headline is quoted once, by the first story that needs it.
- **A namesake costs nobody an obituary.** Whoever is called "Ira Drarrand" had none if "Ira Drarrand the Second" was in the news. A name counts as printed only when it is not part of a longer one (`isNamed`).
- **An obituary tells a deed in every language.** In Japanese and Chinese one bad deed in four was left out, because the sentence for it does not begin with whoever did it.
  Where a language cannot tell a marvel without the name, the next deed is told.
- **Quotes inside a quoted headline are single ones.**
- **Nobody is called One, Her or None, or in French Une, Les or Son.** The engine makes names out of sounds, and now and then they are words. The engine keeps such a name, so no history
  changes, and `given` in `names.ts` of the language gives it an ending the engine never makes (`respell.ts`): One is Onet, Her is Herot. A village that was saved before
  keeps the old name in the issues it has, and has the new one in those still to come. Family names stay, since they always have a first name or "the ... family" around them.

**What gets printed**
- **3 to 5 stories means the lead and 2 to 4 others.** Small items are not counted. The fourth
  and fifth story must earn their place, so a quiet century has a thinner paper.
- **Rare things are favored over common ones.** Hunger, sickness and killing dominate the
  simulation. Printed in proportion, every issue was a list of deaths (hunger led 21% of
  issues; it now leads 8%).
- **"Not yet settled" is a promise.** What it teases gets extra weight in the next issue.
- **"How we began" runs in every issue**, because the founding story drifts most visibly.
- **The last issue favors stories the reader has already met.**

**How it is written**
- **Fragments are whole sentences, written by hand**, with holes for names, places and numbers.
  Word-by-word grammar would be more varied and would read like a machine.
- **Used fragments are tracked for the whole village**, and the least used is picked first.
- **Eight voices** (plain, pious, legal, festive, mourning, feuding, hungry, fearful) come from
  the state of the village. The name changes only when the voice or its religion does.
- **Each seed starts with its own third of every slot.** The page links to the next seed, so
  villages read in a row share few lines. Everything in a slot is still used before a repeat.
- **Only witnesses speak as witnesses.** Someone quoted about a killing or a disaster was at least
  six at the time and on the island. Anyone else gets lines about having been told.
- **The small print may say in whose house an heirloom is, even when it was stolen and nobody was caught.** It never says who took it or that
  anybody did. An heirloom on a shelf can be seen by any visitor, and a village would talk about it in just this way.
- **The paper may use facts anyone could look up**: ages, kin, orphans, head counts (`facts.ts`).
  If the village has the number of dead wrong, those facts are left out, since they would show it.
- **Bynames only in crowded families, and for one person in three.** They depend on the year of
  birth alone, so nobody's changes between issues. They come before the name.
- **A village that has forgotten its founding may quote the paper's own old issue.** The paper
  keeps the text, because the engine drops versions that nobody tells.
- **An extinct village gets a blank sheet.** It says more than an explanation would.

**The page**
- **The build is one HTML file** with fonts and code inside. It opens with a double click and can
  go on any static host.
- **Vite, six open-licensed fonts and the tools that cut one of them are development dependencies.** Nothing is loaded at runtime.
- **The masthead face and page shape change with the voice.** There were no pictures before Stage 5b, and only
  one ink: a hungry paper is narrower, a mourning one has black borders.
- **Left and right arrow keys also turn the page.** It cost four lines.
- **The simulation runs on the main thread, five years at a time.** Between steps the page can
  answer, so no worker is needed. It uses messages, not timers, because browsers slow timers in
  hidden tabs.
