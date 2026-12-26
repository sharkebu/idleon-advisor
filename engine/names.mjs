// Toolbox's "Copy raw data" leaves the list of character names out. The Construction cogs still carry them, one per character,
// but not whose is whose. A character cog builds faster the higher its Construction level, so sorting both gives a good first
// guess. Equal levels and older cogs can swap two of them, so it is only ever offered for the player to check.
import { num, list } from './parse.mjs';

export const unnamed = (s) => !s.names[0] || /^Character \d+$/.test(s.names[0]);
export const cleanNames = (l) => (Array.isArray(l) ? l.slice(0, 24).map((v) => (typeof v === 'string' ? v.trim().slice(0, 30) : '')) : null);

export function nameGuess(s) {
  const M = s.CogM || {}, men = new Map();
  list(s.CogO).forEach((o, at) => { const n = String(o ?? ''); if (n.startsWith('Player_') && n.length > 7) men.set(n.slice(7), num(M[at]?.a)); });
  const found = [...men.keys()].sort((a, b) => a.localeCompare(b)), guess = Array(s.charCount).fill('');
  if (men.size === s.charCount) {
    const byCog = [...men].sort((a, b) => b[1] - a[1]), byLevel = guess.map((_, i) => [i, num(s[`Lv0_${i}`]?.[8])]).sort((a, b) => b[1] - a[1]);
    byLevel.forEach(([i], k) => { guess[i] = byCog[k][0]; });
  }
  return { found, guess };
}
