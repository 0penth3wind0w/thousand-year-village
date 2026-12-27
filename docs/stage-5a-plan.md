# Stage 5a: saving, the map and the finale

The plan as it was written before the stage was built. Files have moved since: CLAUDE.md says where things are now.

Stage 5 was split. 5a is this. 5b is art, sound and publishing.

## The finale is a corrections column

For ten issues the paper has never admitted to a mistake. After the tenth comes the one page it would never
have printed: **Corrections**. It is not written on the island. It is written for the player, who is "you".

1. A short opening: how many stories were printed, how many were right.
2. The island, with a number wherever something truly happened.
3. **What you left.** Every object: "It was a duck." Who truly found it, doing what. What the papers called it, century
   by century. Who changed the story and why. What the village never knew. Where it is now.
   The best few are told in full, the rest in a few lines.
4. **What they believed.** Three legends (more if nothing was left): what happened and what was told, side by side, then
   the few retellings that made the difference, each with a name, a year and a reason.
5. **Rules**, and what was truly behind them. **How it began**, century by century.
6. **Never found out.** Killers, thieves, fathers, liars.
7. **Headlines** that were wrong, and those that were right after all.
8. A last moment: from the first person who picked something up to somebody who is alive in year 1000. Another one for a
   village that died out, for a player who left nothing, and for things that nobody ever found.

`src/finale` is pure and reads the finished world and the archive. `src/news` never imports it. Every line says what it
is: `true` (cites true events), `told` (cites a belief in the archive or a printed story) or `voice` (a remark
without a name, a year or a number). The tests hold it to that: a true line may only name people who were in the
events it cites, and years in which they happened.

## Saving

- One entry per village in localStorage, and an index of them (the shelf). Nothing is overwritten by starting another.
- A save holds the recipe (seed, choices, engine), the printed issues word for word, and for each issue what the press
  added to its archive. Opening a save shows the old issues at once and lives the history again behind them.
- The finale is stored as well, once it has been printed.
- An address with choices that are not on the shelf is a visit: it is read, not saved, until the player goes on with it.
- For the later timer: the day the village was founded, the time zone, and the moment each issue was printed.
- A checksum finds damaged saves. A save from another engine can be read but not continued.

## The map

`src/island` works out the coast and the positions from the seed, with its own small generator. The map sits above
the list of places in the choice. The list stays, and says in words where each place lies. The map marks what the
player left, and in the finale where things truly happened.

## Order of work
Island, finale (text first, in the terminal), saving, the page, reading and repairs, documents.
