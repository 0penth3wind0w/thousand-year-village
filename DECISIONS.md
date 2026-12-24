# Decisions

Choices made without the owner, and why. Newest stage first. Decisions about the engine
(Stages 1 and 2) are in ROADMAP.md under "Key decisions and why".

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
- **Vite and five open-licensed fonts are development dependencies.** Nothing is loaded at runtime.
- **The masthead face and page shape change with the voice.** There are no pictures, and only
  one ink: a hungry paper is narrower, a mourning one has black borders.
- **Left and right arrow keys also turn the page.** It cost four lines.
- **The simulation runs on the main thread, five years at a time.** Between steps the page can
  answer, so no worker is needed. It uses messages, not timers, because browsers slow timers in
  hidden tabs.
