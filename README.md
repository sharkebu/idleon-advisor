# IdleOn Advisor

Paste your Legends of IdleOn save and follow one route: what to do next, world by world, then where to park everyone. For
any item it also shows who holds it and where it drops.

**Use it:** open **https://www.astrocom.space/idleon/index.html**, press **Paste save**, done. Free, no install, no login.

**Private:** there is no server. Everything runs in your browser and your save stays in your browser's own storage on
your device. You can download a backup or delete everything from the Saves page.
The public site counts visits, opened pages, ticked jobs, how far a first visit gets with pasting, and answers to one question about time saved with [GoatCounter](https://www.goatcounter.com), without cookies and
without anything from your save. You can switch that off on the Saves page, and copies on other addresses count nothing.

## Getting your save JSON

- [Idleon Toolbox](https://idleontoolbox.com): sign in, open the account menu, press **Copy raw data**.
- [Idleon Efficiency](https://www.idleonefficiency.com): load your account, open **Raw Data**, press **Copy Raw JSON**.

Then press **Paste save** at the top of the page, or drop the file on the Saves page. Add a new save whenever you like:
each one is kept, so the app can show what moved and how fast.

## What you get

| Page | What it answers |
|---|---|
| Flow | The jobs worth most in the time you have today, led by your goal. The full route waits below |
| Clock | What is ready to collect, what fills up next and when, and one round through all worlds with everything you can do right now |
| Welcome back | For players who were away: what came to the game since then, starting with three things |
| Goal | Pick a World 7 map: when it opens and what brings the date closer |
| Worlds | One page per system (111 in all): what to do next there, the collection as tiles, recipes, map spots, how it works |
| Wiki | Items, monsters, maps, talents, quests and 30 more kinds, read from the game files |
| World map | All seven world maps: what is where, who stands where, and the way to your goal |
| Calculators | Your own Drop Rate and Class EXP with what raises them and by how much, the best Jelly Operator layout for your slots, the best cog board swap by swap, the best Research shape layout, drop chance, craft planner, any bonus by level |
| Builds | Your talents as a sheet you can plan on |
| Search | Any page or upgrade, and any item, mob or map: who holds it, where it drops (AFK, crystals, bosses, Colosseum, crafting), what it is for |
| Characters | Class, map, AFK target, food, weakest skills |
| Progress | Tome score against the server cutoffs, pace, every system on one scale |

Tick what you did. Daily things come back at 04:00, others after a few days if your next save still shows them.

## Desktop version (optional, Windows & Linux)

The same app can run on your PC and read your cloud save while the game runs, every five minutes, read only. It needs
[Node.js](https://nodejs.org) 22 or newer: download this repository, double-click `Open Tracker.cmd` on Windows (or run
`npm start` and open `http://127.0.0.1:3100` on Linux), and start the game with the **Play IdleOn** button in the app.
That opens a debug port on 127.0.0.1 while the game runs. The pictures are not in the download: the app gets each one from the
published site the first time it shows it, and keeps it in `data/icons`.

## Not official

A free fan-made tool, not made or endorsed by Lavaflame2. The game and its pictures belong to Lavaflame2. It reads saves the way the community tools do and never changes
anything in your game. After a game update some numbers can lag behind until the data is rebuilt.

## Credits and licence

GPL-3.0 (see `LICENSE`). The routes, the advice and the pages are this project's own work. The tiers were inspired by
[IdleOn AutoReview](https://github.com/TwoSpookyBoos/IdleOnAutoReviewBot) by TwoSpookyBoos and contributors, and many of the target levels
start from its tables. Game data comes from the game itself and from [IdleonToolbox](https://github.com/Morta1/IdleonToolbox) by Morta1
(GPL-3.0). The community wiki and guides fill in the rest, and each system page lists the guides it used. Details in
[THIRD-PARTY.md](THIRD-PARTY.md).

## For developers

Node 22+, no dependencies. `npm test`, `npm start` (desktop server on 127.0.0.1:3100), `npm run build:web` (static site in
`dist/web`), `npm run serve:web` (try it on 127.0.0.1:8090).

- `engine/buckets.mjs` the Damage page: which bonuses multiply damage on their own, which of them a save already has and which are
  missing. It needs only the save, so it works on the web too.
- `fight/` where each character can fight, on the desktop version. It asks the damage formula of the IdleOn installed on the same PC: the game's script is read from its
  package, run apart in a process that may only read, and given a copy of your save. No game code is part of this project, and the
  web version does not have this part. `boost.mjs` there takes Drop Rate and Class EXP apart and tries one more level of each source.
- `app/cogs.js` does the same for the Construction cog board and lists the swaps that lead there. A test lays the result out in the installed game and compares its totals.
- `app/grid.js` places the Research shapes, and `app/atlas.js` draws the seven world maps with your characters, jobs and the way to your goal.
- `engine/cuts.mjs` holds the discounts behind upgrade prices. `test/prices.test.mjs` compares the prices with the installed game's own functions.
- `app/jelly.js` scores a layout of blood cells by the rules of the game and searches for a better one. It runs in the browser.
- `phone/` connects a phone: one Google sign-in on the PC, handed over as a locked QR code. The game's app key is read from the
  installed game when needed and is not part of this project. `engine/cloud.mjs` reads the save on the phone, `engine/phone.mjs`
  decides which jobs wait for the PC, and `web/sw.js` lets the web version open without a connection.
- `engine/` reads saves and decides: `tome.mjs` scoring, `ladders.mjs` tiers, `coach.mjs` rules, `playbooks/` steps per
  system, `advisor.mjs` focus and daily session, `boards/` one page per system (contract in `boards/README.md`),
  `world.mjs` who holds what and where it drops, `service.mjs` the API both versions share.
- `app/` is the page. `web/worker.js` runs the engine in the browser with IndexedDB. `server.mjs`, `sync.mjs`,
  `collector/` and `launcher.ps1` are the desktop version.
- After a game update: `node tools/build-catalog.mjs <IdleonToolbox checkout>` and `node tools/build-world.mjs <same>`.
  The library's own database needs only the installed game: `node tools/build-game.mjs`.
