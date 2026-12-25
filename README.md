# The 1,000-Year Village

An island village lives for 1,000 years, and prints a newspaper once a century. After each issue
you leave one object from our world on the island: a rubber duck, a stop sign, a key. Nobody there
knows what it is. The next issue prints what they have decided. After the tenth, one more page tells you what truly
happened.

## Play it

Online: https://0penth3wind0w.github.io/thousand-year-village/

Or on your own computer. This needs Node 22.18 or newer.

```
npm install
npm run build
```

Then open `dist/index.html` in a browser. It is one file and needs no server.

- Read the issue, choose an object and a place at the bottom, or leave nothing. Tab, arrow keys,
  Space and Enter are enough.
- Previous and Next, or the left and right arrow keys, move between centuries already printed.
- On an old issue, "Choose again from here" starts over from that century. The issues up to it stay
  as they were, and "Go back to that" under the issue returns to the old game.
- Choose the place in the list or on the map.
- The game saves itself in the browser. Close the page, come back, and it goes on where you were. Under the paper is a
  list of your villages. Starting another one keeps the ones you have.
- The address holds the whole game as well. "Copy the address" under "Your villages" copies it, to pass it on. Opening somebody's link does not touch your own
  villages: it is only kept if you leave something there, or press "Keep it". If the engine has changed since a link was
  made, the page says so.
- The last page, Corrections, comes after the tenth issue, or sooner if everybody has died.
- Under each choice is a list of what you have left so far.
- "Sound" in the bar at the bottom turns on the sea, the wind and the press. It is off until you press it, and off again on your next visit.
- Add `?seed=42` for another village.
- Games worth reading, to put after the address of the game or after `dist/index.html`. Put `&century=end` after one to go straight to its last page:
  - `?seed=42007&left=musicbox.11,tape.7,colander.10,bear.7,mirror.11,cube.11,flower.9,phone.3,shoe.0`
  - `?seed=52031&left=shoe.1,-,bear.0,umbrella.2,gnome.6,cushion.3,plunger.0,flower.6,cube.7`
  - `?seed=43001&left=lens.2,globe.0,photo.0,phone.2,bear.7,colander.9` (the village dies out)
  - `?seed=33006&left=duck.4,teeth.4,compass.8,ball.4,sign.0,cards.5,shoe.6,cushion.1,phone.4`
- `npm run dev` serves the page while you work on it.
- `npm run paper -- --seed 33006 --objects 1` prints all ten issues in the terminal, and
  `npm run finale -- --seed 33006` the last page.

CLAUDE.md explains the code, ROADMAP.md what is done and what is next, DECISIONS.md why.
