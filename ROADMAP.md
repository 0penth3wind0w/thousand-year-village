# Roadmap

Done or in progress: Stage 1 (simulation), Stage 2 (memory and distortion).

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
