# The 1,000-Year Village

An island village lives for 1,000 years, and prints a newspaper once a century. The paper
prints what the villagers believe.

## Read it

Needs Node 22.18 or newer.

```
npm install
npm run build
```

Then open `dist/index.html` in a browser. It is one file and needs no server.

- Previous and Next, or the left and right arrow keys, move between centuries.
- Add `?seed=42` to the address for another village, or `?seed=42&century=4` for one issue. Good
  ones: 91003 (shown first), 91001 and 93001.
- `npm run dev` serves the page while you work on it.
- `npm run paper -- --seed 42` prints all ten issues in the terminal.

CLAUDE.md explains the code, ROADMAP.md what is done and what is next, DECISIONS.md why.
