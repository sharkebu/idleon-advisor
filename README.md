# IdleOn Advisor

Paste your Legends of IdleOn save and follow one route: what to do next, world by world, then where to park everyone. For
any item it also shows who holds it and where it drops.

**Use it:** open **https://sharkebu.github.io/idleon-advisor/**, press **Paste save**, done. Free, no install, no login.

**Private:** there is no server. Everything runs in your browser and your save stays in your browser's own storage on
your device. You can download a backup or delete everything from the Saves page.

## Getting your save JSON

- [Idleon Toolbox](https://idleontoolbox.com): sign in, open the account menu, press **Copy raw data**.
- [Idleon Efficiency](https://www.idleonefficiency.com): load your account, open **Raw Data**, press **Copy Raw JSON**.

Then press **Paste save** at the top of the page, or drop the file on the Saves page. Add a new save whenever you like:
each one is kept, so the app can show what moved and how fast.

## What you get

| Page | What it answers |
|---|---|
| Flow | One route through the account: people to talk to, upgrades, bosses and the latest patch, world by world, then where to park everyone. One step in front at a time, details on tap |
| Worlds | One page per system (101 in all): what to do next there, the collection as tiles, recipes, map spots, how it works |
| Item finder | Any item, mob or map: who holds it, where it drops (AFK, crystals, bosses, Colosseum, crafting), what it is for |
| Characters | Class, map, AFK target, food, weakest skills |
| Progress | Tome score against the server cutoffs, pace, every system on one scale |

Tick what you did. Daily things come back at 04:00, others after a few days if your next save still shows them.

## Desktop version (optional, Windows)

The same app can run on your PC and read your cloud save while the game runs, every five minutes, read only. It needs
[Node.js](https://nodejs.org) 22 or newer: download this repository, double-click `Open Tracker.cmd`, and start the game
with the **Play IdleOn** button in the app. That opens a debug port on 127.0.0.1 while the game runs.

## Not official

A free fan-made tool, not made or endorsed by Lavaflame2. The game and its pictures belong to Lavaflame2. It reads saves the way the community tools do and never changes
anything in your game. After a game update some numbers can lag behind until the data is rebuilt.

## Credits and licence

GPL-3.0 (see `LICENSE`). Game data comes from [IdleonToolbox](https://github.com/Morta1/IdleonToolbox) (GPL-3.0), and the
guides and wiki pages each system page lists. Details in [THIRD-PARTY.md](THIRD-PARTY.md).

## For developers

Node 22+, no dependencies. `npm test`, `npm start` (desktop server on 127.0.0.1:3100), `npm run build:web` (static site in
`dist/web`), `npm run serve:web` (try it on 127.0.0.1:8090).

- `engine/` reads saves and decides: `tome.mjs` scoring, `ladders.mjs` tiers, `coach.mjs` rules, `playbooks/` steps per
  system, `advisor.mjs` focus and daily session, `boards/` one page per system (contract in `boards/README.md`),
  `world.mjs` who holds what and where it drops, `service.mjs` the API both versions share.
- `app/` is the page. `web/worker.js` runs the engine in the browser with IndexedDB. `server.mjs`, `sync.mjs`,
  `collector/` and `launcher.ps1` are the desktop version.
- After a game update: `node tools/build-catalog.mjs <IdleonToolbox checkout>` and `node tools/build-world.mjs <same>`.
