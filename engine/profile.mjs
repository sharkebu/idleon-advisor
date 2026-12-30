// Reads the public profile a player uploaded on Idleon Efficiency, for saves that are too long for a phone's clipboard.
// Efficiency offers these files to every site. Only the character name goes out, and only when the player asks.
const AT = 'https://cdn.idleonefficiency.com/profiles/';
const fail = (message, code) => Object.assign(new Error(message), { code });

// What a player may type: the name, or the address of the profile. Efficiency files profiles in lower case.
export function profileName(text) {
  let t = String(text || '').trim().toLowerCase();
  const site = /^(?:https?:\/\/)?([^/.\s]+)\.idleonefficiency\.com(?:\/.*)?$/.exec(t);
  if (site) try { t = site[1] === 'www' ? '' : decodeURIComponent(site[1]); } catch { t = ''; }
  return /^[^\s/\\?#%.]{1,30}$/.test(t) ? t : '';
}

export async function readProfile(text, fetch = globalThis.fetch) {
  const name = profileName(text);
  if (!name) throw fail('Type the name of your first character, without spaces.', 'name');
  let r; try { r = await fetch(`${AT}${encodeURIComponent(name)}.json`, { cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(30e3) }); } catch { throw fail('Efficiency did not answer. Check your connection and try again.', 'offline'); }
  // its storage answers 403 for a file that is not there
  if (r.status === 403 || r.status === 404) throw fail(`No public profile called ${name} on Efficiency. Press Upload there first, and use the name of your first character.`, 'none');
  if (!r.ok) throw fail(`Efficiency answered with an error (${r.status}). Try again in a few minutes.`, 'server');
  const save = await r.json().catch(() => null);
  if (!save || typeof save !== 'object') throw fail('Efficiency sent something that is not a save. Try again in a few minutes.', 'server');
  return { name, save };
}
