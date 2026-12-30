// Counts how many people the public site helps, with GoatCounter: no cookies, no script from outside, nothing from a save.
// What leaves the browser is the list of names in this file, and the address of the site that linked here. Which browser was
// already counted is remembered in this browser only, so one person is one number however often they come back.
// Copies of this project on another address count nothing.
const TO = 'https://idleon-advisor.goatcounter.com/count';
const SITES = { 'www.astrocom.space': 'astrocom', 'astrocom.space': 'astrocom', 'sharkebu.github.io': 'github' };
const PAGES = new Set(['home', 'guide', 'clock', 'list', 'goal', 'w7', 'team', 'worlds', 'world', 'board', 'map', 'wiki', 'tools', 'builds', 'bag', 'characters', 'progress', 'actions', 'tome', 'saves', 'about', 'more', 'link', 'news', 'back', 'damage', 'raise']);
const KEY = 'advisor-count', DAY = 864e5, ASK_AFTER = 5;
export const SAVED = [0, 5, 15, 30];
// a first visit: to Toolbox, back again, pressed Paste, had something else copied, was not allowed to read the clipboard,
// got it in by hand, came inside the small browser of another app,
// had a save that was cut off, got it in by character name
const STEPS = new Set(['out', 'back', 'try', 'wrong', 'blocked', 'hand', 'inapp', 'cut', 'name']);

// `box` is the browser's storage, `send` gets the finished address: both are handed in so a test can watch them.
export function counter({ host, box, send, from = '', robot = false, now = Date.now }) {
  const site = Object.hasOwn(SITES, host) ? SITES[host] : null;
  let was = null, linked = false, opened = false;
  const read = () => { try { return JSON.parse(box.getItem(KEY)) || {}; } catch { return {}; } };
  // false when this browser keeps nothing: then nobody can be counted once, so nobody is counted
  const write = (m) => { try { box.setItem(KEY, JSON.stringify(m)); return true; } catch { return false; } };
  const on = () => !!site && !robot && !read().off;
  const hit = (p, { event = true, every = false, r = '' } = {}) => {
    const q = new URLSearchParams({ p, t: p });
    if (event) q.set('e', 'true'); if (every) q.set('ns', 'true'); if (r) q.set('r', r);
    q.set('rnd', Math.random().toString(36).slice(2, 7));
    try { send(`${TO}?${q}`); } catch { /* counting never gets in the way */ }
  };
  const once = (name) => { const m = read(); if (m[name]) return; m[name] = now(); if (write(m)) hit(name); };
  return {
    // a page was opened; `player` is true once a save is in
    page(name, player) {
      if (!on()) return;
      name = name || 'home'; if (!PAGES.has(name)) return;
      if (!opened) { opened = true; hit('site-' + site); once('new-visitor'); }
      if (player) { once('new-player'); const t = read()['new-player']; if (t && now() - t >= 7 * DAY) once('back-after-week'); }
      if (name === was) return; was = name;
      let r = ''; if (!linked) { linked = true; try { const u = new URL(from); if (u.host !== host) r = u.origin; } catch { /* no link */ } }
      hit('/' + name, { event: false, r });
    },
    // a job was ticked; the same job counts once a day, so ticking back and forth adds nothing
    job(id) {
      if (!on()) return;
      const m = read(), d = Math.floor(now() / DAY); if (m.day !== d) { m.day = d; m.ids = []; }
      if (m.ids.includes(id)) return;
      m.ids.push(id); m.jobs = (m.jobs || 0) + 1; if (write(m)) hit('job-done', { every: true });
    },
    step(name, phone) { if (on() && STEPS.has(name)) once(`step-${name}-${phone ? 'phone' : 'pc'}`); },
    asks() { const m = read(); return on() && !m.asked && (m.jobs || 0) >= ASK_AFTER; },
    answer(min) { if (!on()) return; const m = read(); if (m.asked) return; m.asked = now(); if (write(m) && SAVED.includes(min)) hit('saved-' + min); },
    get counted() { return !!site; },
    get site() { return site; },
    get off() { return !!read().off; },
    set off(v) { const m = read(); if (v) m.off = 1; else delete m.off; write(m); },
  };
}

const web = !!globalThis.ADVISOR_WEB;
const box = { getItem: (k) => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v) };
const send = (u) => { if (!navigator.sendBeacon?.(u)) new Image().src = u; };
export const count = counter({ host: web ? location.hostname : '', box, send, from: web ? document.referrer : '', robot: !!globalThis.navigator?.webdriver });
