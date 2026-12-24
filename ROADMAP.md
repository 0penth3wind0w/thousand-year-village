# Roadmap

Done: Stage 1 (simulation), Stage 2 (memory and distortion).

## Next improvements to the stories
- Motives: too many killings start from "an insult" or "was quick to anger".
  Give insults a subject, and let wants and secrets drive more events.
- Fewer number legends: disasters that only grow in number feel alike. Let
  retellings change what happened, not only who and how many.
- More kinds of lesson and custom, with stranger and more specific practices.
- "Too many people for the land" explains too many famines and sicknesses.
- Follow a few people closely, so a century has characters and not only events.

## Later stages
- Daily objects: `inputs` already accepts dated entries and the engine logs them;
  villagers do not react yet. Objects should become items that seed beliefs.
- Newspaper for each century.
- Browser UI, map, art, sound.
- Final reveal: true history beside the villagers' version.

## Known gaps
- Save migration: a save from another engine version is refused. A run lasts 10
  real days, so a deployed update must either keep old engines or migrate saves.
- Browser storage: a full save is several MB, so use IndexedDB, not localStorage.

## Out of scope for now
Multiplayer, combat systems, villager chat, 3D.
