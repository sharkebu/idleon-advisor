// Welcome back: what came to the game while a player was away, three things to start with, the rest folded away.
// Works without a save too, then the player says how far they got.
import { S, esc, pic } from './core.js';
import { leftAt, months, monthOf, missed, FIRST } from './since.js';

const KEY = 'advisor-left', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }, write = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...v })); } catch { /* private window */ } };
const guess = () => (S.R?.empty === false || S.R?.characters ? leftAt({ time: S.R.time, away: S.R.characters.map((c) => c.away), now: Date.now() }) : null);
// true once, for somebody whose save shows a long break: their first page is this one
export function greets() { const t = guess(); if (t == null || read().met) return false; write({ met: 1 }); return true; }

const mname = (k) => new Date(k + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), when = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
export function back(view) {
  const me = !S.R.empty, own = me ? guess() : null, kept = read();
  const from = kept.from || (own ? monthOf(own) < FIRST ? FIRST : monthOf(own) : ''), far = me ? S.R.brief?.far || 7 : kept.far || 0;
  // a day read from the save is exact; a month somebody picked counts from its first day
  const start = !kept.from && own ? new Date(own).toISOString().slice(0, 10) : from, m = from && far ? missed(start, far, me ? S.R.boards : []) : null;
  const go = (v) => (v.page && (me || v.page === '#/world/9') ? ` <a class="lnk" href="${v.page}">Open</a>` : '');
  const row = (v) => `<li><span class="slot">${pic(v.icon, 'system')}</span><div><b>${esc(v.name)}</b><time>${when(v.day)}</time><p>${esc(v.text)}${go(v)}</p>${v.own ? `<p class="own">You: ${esc(v.own)}</p>` : ''}</div></li>`;
  const later = m ? [...new Set(m.later.map((v) => v.w))] : [];
  view.innerHTML = `<h1>Welcome back</h1>
    <p class="lead">Pick when you stopped. You get three things to start with, not a list of everything.</p>
    <div class="left"><label>I last played in <select data-left><option value="">pick a month</option>${months(Date.now()).map((k) => `<option value="${k}" ${k === from ? 'selected' : ''}>${k === FIRST ? 'January 2024 or before' : mname(k)}</option>`).join('')}</select></label>${me ? '' : ` <label>and got as far as <select data-far><option value="0">pick a world</option>${[1, 2, 3, 4, 5, 6, 7].map((w) => `<option value="${w}" ${w === far ? 'selected' : ''}>World ${w}</option>`).join('')}</select></label>`}${own && !kept.from ? '<p class="small">Read from your save: most of your characters were last collected then.</p>' : ''}</div>
    ${!m ? '' : !m.all ? '<p>Nothing big came since then. You are up to date.</p>' : `
    ${m.first.length ? `<h2>Start with ${m.first.length === 1 ? 'this' : `these ${m.first.length === 3 ? 'three' : 'two'}`}</h2><ol class="since">${m.first.map(row).join('')}</ol>` : '<p>You have started everything new that is open to you.</p>'}
    <p class="acts">${me ? '<a class="chunk" href="#/">Then: my next job</a>' : '<a class="chunk" href="#/saves">Add my save</a>'}</p>
    ${m.rest.length ? `<details class="fold" data-id="since-rest"><summary>${m.rest.length} more you can start when you feel like it</summary><ul class="since">${m.rest.map(row).join('')}</ul></details>` : ''}
    ${later.map((w) => { const l = m.later.filter((v) => v.w === w); return `<details class="fold" data-id="since-w${w}"><summary>Waits for World ${w}: ${l.length} thing${l.length === 1 ? '' : 's'}</summary><ul class="since">${l.map(row).join('')}</ul></details>`; }).join('')}
    <p class="small">Dates from the changelog on <a class="lnk" href="https://idleon.wiki/wiki/Changelog" target="_blank" rel="noreferrer">idleon.wiki</a>. Events that are over and small changes are left out.</p>`}`;
  view.onchange = (e) => { const t = e.target; if (t.matches('[data-left]')) write({ from: t.value }); else if (t.matches('[data-far]')) write({ far: +t.value }); else return; const k = t.matches('[data-left]') ? '[data-left]' : '[data-far]'; back(view); view.querySelector(k)?.focus(); };
}
