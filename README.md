# The 1,000-Year Village

An island village lives for 1,000 years, and prints a newspaper once a century. After each issue
you leave one object from our world on the island: a rubber duck, a stop sign, a key. Nobody there
knows what it is. The next issue prints what they have decided.

## Play it

Needs Node 22.18 or newer.

```
npm install
npm run build
```

Then open `dist/index.html` in a browser. It is one file and needs no server.

- Read the issue, choose an object and a place at the bottom, or leave nothing. Tab, arrow keys,
  Space and Enter are enough.
- Previous and Next, or the left and right arrow keys, move between centuries already printed.
- On an old issue, "Choose again from here" starts over from that century. The issues up to it stay
  as they were, and the browser's Back button returns to the old game.
- The address holds the whole game. Copy it to keep it or to pass it on. If the engine has changed since a
  link was made, the page says so.
- Under each choice is a list of what you have left so far.
- Add `?seed=42` for another village.
- Games worth reading, to put after `dist/index.html`:
  - `?seed=33006&left=duck.4,teeth.4,compass.8,ball.4,sign.0,cards.5,shoe.6,cushion.1,phone.4&century=2`
  - `?seed=9813&left=cards.1,cube.3,globe.11,sign.12,duck.12,suitcase.5,ball.2,whistle.10,-&century=3`
  - `?seed=9811&left=globe.1,ball.7,-,bear.3,cards.0,tape.7,photo.8,plunger.3,teeth.7&century=5`
- `npm run dev` serves the page while you work on it.
- `npm run paper -- --seed 33006 --objects 1` prints all ten issues in the terminal.

CLAUDE.md explains the code, ROADMAP.md what is done and what is next, DECISIONS.md why.
