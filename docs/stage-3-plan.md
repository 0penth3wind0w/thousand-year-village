# Stage 3 plan: the newspaper

The plan as it was written before the stage was built. Files have moved since: CLAUDE.md says where things are now.

State at the start: engine 0.9.0, 39 tests pass, 100 of 100 villages survive (seeds 1-100),
12 legends read and in good shape. The engine needs no repair, so Stage 3 leaves it alone.

1. `src/news/known.ts`: what the village believes and may know at the end of a century.
   Everything printed goes through here, so secrets cannot reach the paper.
2. `src/news/angles.ts`: find possible stories, follow causes and consequences, score them.
3. `src/news/write.ts` and `bank/`: hand-written fragments as data, and the picker that
   tracks which were used.
4. `src/news/voice.ts`: the paper's name, editor, motto and temper, from the village's beliefs.
5. `src/news/items.ts`: obituaries, notices, prices, weather, rumors, old pages, open questions.
6. `src/news/press.ts`: one issue from a world at year N x 100 plus the archive of earlier issues.
7. `src/web/`: one static page, Previous and Next, `?seed=` in the URL.
8. Tests, `npm run paper` (read issues in the terminal), `npm run variety` (repetition over 100 seeds).
9. Read, edit, repeat. Then screenshots at phone and desktop size.
10. Handoff: CLAUDE.md, ROADMAP.md, pull request.
