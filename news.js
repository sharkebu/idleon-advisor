// What's new, in the words of a player. Newest day first; a day goes in when it is published.
// Each entry: [what changed, where to see it]. Small repairs stay out.
import { S, esc, pic } from './core.js';

export const DISCORD = ''; // an invite that opens on the advisor's own channel; empty hides the link
export const NEWS = [
  { day: '2026-12-30', name: 'Welcome back', icon: 'Timecandy6', list: [
    ['Every job now says why it is worth doing and what it gets you.', '#/list'],
    ['What raises it? Pick mining efficiency, drop rate or another stat and see every source, gear included, what it gives, which ones multiply and which you miss.', '#/raise'],
    ['Been away for months? Pick when you stopped and see what came since, starting with three things.', '#/back'],
    ['Pasting on a phone: hold your finger on the box and tap Paste.', '#/saves'],
    ['Nobody is sent to the Lab when all your characters already count as in it.', '#/team'],
    ['New bubbles are only suggested when your stored brew should pay for one. The ? slots at the end no longer count.', '#/board/bubbles'],
    ['A map that takes days of kills now says you are working on it, not that you should open it now.', '#/team'],
    ['Spelunking pages: only characters who can reach a tunnel are sent there, and new ones start in the first tunnel.', '#/team'],
  ] },
  { day: '2026-12-29', name: 'Easier to find, easier to paste', icon: 'Quest1', list: [
    ['Search finds pages and upgrades now, not only items. Type "scims" and it takes you to Equinox.', '#/bag'],
    ['Pasting a save on a phone is explained step by step. If you copied the wrong thing, it says what it was.', '#/saves'],
    ['Weekly votes stands in World 2 and 7, Dungeons in World 1 and 2, Secret classes in World 1.', '#/world/2'],
    ['This page.', ''],
  ] },
  { day: '2026-12-28', name: 'What is my damage missing?', icon: 'WorshipSkull5', list: [
    ['The Damage page shows which bonuses multiply your damage, which ones you can raise and which you do not have.', '#/damage'],
    ['Pick the bonus that won the weekly ballot and see how to use the week.', '#/board/weekly-votes'],
    ['Characters in the Lab or Divinity are left where they are.', '#/team'],
    ['The desktop version shows the game pictures.', ''],
  ] },
  { day: '2026-12-26', name: 'Clock, bags and secret classes', icon: 'Timecandy1', list: [
    ['The clock: what is ready to collect, what fills up next, and one round through all worlds.', '#/clock'],
    ['Bags and storage, every talent library book, and the way to Voidwalker.', '#/board/bags'],
    ['Random events hour by hour, the event shop, and a stronger plan for the weekly boss.', '#/board/random-events'],
    ['The desktop version runs on Linux, thanks to Chris.', ''],
  ] },
  { day: '2026-12-25', name: 'A guide for new players', icon: 'TalentBook5', list: [
    ['What everything in the game is, in plain words. You can read it without a save.', '#/guide'],
  ] },
];

// The mark on the More page goes away once the page was opened. A first visit has nothing to catch up on.
const KEY = 'advisor-news';
export const seen = () => { try { localStorage.setItem(KEY, NEWS[0].day); } catch { /* private window */ } };
export const fresh = () => { try { return (localStorage.getItem(KEY) || '') < NEWS[0].day; } catch { return false; } };

export function news(view) {
  seen();
  const when = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), closed = (h) => S.R.empty && !/^#\/(guide|saves)/.test(h);
  view.innerHTML = `<h1>What's new</h1><p class="lead">Most of this started as a comment from a player.</p>${NEWS.map((n) => `<section class="news"><span class="slot">${pic(n.icon, 'system')}</span><div><h2>${esc(n.name)}</h2><time datetime="${n.day}">${when(n.day)}</time><ul>${n.list.map(([t, h]) => `<li>${esc(t)}${h && !closed(h) ? ` <a class="lnk" href="${h}">Open</a>` : ''}</li>`).join('')}</ul></div></section>`).join('')}
    <p class="small">Something wrong or missing? Tell us on ${DISCORD ? `<a class="lnk" href="${esc(DISCORD)}" target="_blank" rel="noreferrer">Discord</a> or ` : ''}<a class="lnk" href="https://github.com/sharkebu/idleon-advisor/issues" target="_blank" rel="noreferrer">GitHub</a>.</p>`;
}
