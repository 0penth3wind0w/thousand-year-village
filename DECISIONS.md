# Decisions

Choices made without the owner, and why. Newest stage first. Decisions about the engine
(Stages 1 and 2) are in ROADMAP.md under "Key decisions and why".

## Stage 3: the newspaper

**What the paper is**
- **The engine was not changed** (still 0.9.0). Survival and the legends were already good, so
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
- **An extinct village gets a blank sheet.** It says more than an explanation would.

**The page**
- **The build is one HTML file** with fonts and code inside. It opens with a double click and can
  go on any static host.
- **Vite and five open-licensed fonts are development dependencies.** Nothing is loaded at runtime.
- **The masthead face and page shape change with the voice.** There are no pictures, and only
  one ink: a hungry paper is narrower, a mourning one has black borders.
- **Left and right arrow keys also turn the page.** It cost four lines.
- **The simulation runs on the main thread.** A century takes about 0.15 seconds on this machine.
  A worker can come later if phones need it.
- **Village 7 is shown first**, because its story of Momed Nadell is among the best found.
