# Board contract

A module in this folder default-exports an array of boards. No imports, no side effects, never throws on missing data.

```js
export default [{
  id: 'cooking', name: 'Cooking', world: 4,          // world 1-7, 8 = master classes, 9 = account-wide; also: [2] shows it in World 2 too
  icon: 'CookingM1',                                  // file name (no .png) that exists in data/icons, or ''
  tagline: 'Meals are permanent account bonuses',     // timeless, under 60 chars
  ladder: 'cooking',                                  // ladder id from engine/ladders.mjs, or omit
  books: ['cooking'],                                 // playbook ids shown as "What to do now", or []
  how: [{ title, text, icon }],                       // how the mechanic works and how to progress: 3-7 short cards, timeless
  summary(x) { return { headline, sub, cur, goal, locked } },   // tile text: live, short (headline <= 28 chars, sub <= 60)
  build(x) { return { blocks: [...] } },              // how may also be returned here if it depends on the save
  sources: ['https://...'],
}]
```

`x` is the step context (`engine/context.mjs`): `x.s` decoded save, `x.C` catalog, `x.o` OptLacc, `x.num/list/sum/maxOf/fmt`, `x.own(raw)`,
`x.item(raw)`, `x.ladder(id)`, `x.tome(i)`, `x.chars[{i,name,cls,lv(k)}]`, `x.resetPassed`, plus `x.w` = everything exported by
`engine/world.mjs`: `WORLD` (nodes, edges, mapNames, observations, meals, spices, trapping), `node(id)`, `ref(id)`, `incoming(id, rel)`,
`outgoing(id, rel)`, `sources(raw)`, `bestSources(raw)`, `holdersOf(s, raw)`, `mobPlace(raw)`.
Entity ids look like `item:FoodG1`, `monster:w7a7`, `map:307`, `npc:Glimbo`, `meal:CookingM3`. Run `node -e` over `engine/world.json` to see them.

## Blocks

Every block has `type` and usually `title`, `note` (one line under the title). `state` is one of
`done` (finished), `ready` (do it now), `next` (the current goal), `open` (available, not a priority), `locked`.
`id` makes a thing clickable (opens the drawer: who has it, where to farm it). `name` and `icon` fill in from `id` when left out.

| type | fields | use for |
|---|---|---|
| `stats` | `items:[{label, value, sub, tone:'good'/'warn'/'gold', icon, id}]` | 3-6 headline numbers |
| `tiles` | `size:'s'/'m'/'l'`, `items:[{id, icon, name, top, bottom, cur, goal, state, note}]` | collections: stamps, statues, vials, bubbles, sushi, crops. `top`/`bottom` are short badges (max 8 chars) |
| `farm` | `items:[{raw, need, label, note}]` | items to collect. The server adds who holds it and where it drops |
| `recipes` | `items:[{id, icon, name, state, note, parts:[{id, icon, name, qty, have}]}]` | meals, crafts, anything made from parts |
| `places` | `items:[{map, id, name, icon, x, y, state, req, note}]` | locations. `x`,`y` are game pixels, drawn as a pin. The server adds map name, world and who is standing there |
| `grid` | `cols`, `cells:[{name, icon, id, text, cur, goal, state, note} or null]` | real 2D boards (research grid, depth charge) |
| `table` | `cols:['Name', {label:'Cost', num:true}]`, `rows:[[cell...]]`, cell = string, number or `{id, name, icon, text, tone}` | only when columns matter |
| `steps` | `items:[{title, text, state, when, minutes, items:['raw item ids']}]` | an ordered route from where the player is now to the goal |
| `bars` | `items:[{id, icon, label, cur, goal, note, state}]` | progress against targets |
| `track` | `cur`, `unit`, `marks:[{at, label, note}]` | one number with milestones |
| `chars` | `items:[{i, text, note, state, id}]` | per character assignments (`i` is the character index) |
| `tips` | `items:[{title, text, tone}]` | short warnings or tricks |
| `ballot` | `cur, items:[{i, name}], use:{text, page}` | the player picks the weekly vote |

Blocks with no items are dropped, and so is any item whose text contains NaN, undefined or Infinity.
Pictures first: prefer tiles, recipes, places and farm over tables and text. Lead with the block that answers "what do I do next here".
