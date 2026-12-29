// Getting a copied save in: what else may be on the clipboard, and which browsers get in the way. Pure, so tests can read it.

// Why this text is not a save, or '' when it looks like one. Signing in at Toolbox leaves a code or an address on the
// clipboard, and a long save can arrive cut off.
export function notSave(text) {
  const t = String(text || '').trim();
  if (!t) return 'Nothing is copied yet. Copy your save in Idleon Toolbox first.';
  if (/^[A-Z0-9]{3,5}(-[A-Z0-9]{3,5}){1,3}$/i.test(t)) return 'That is the sign-in code, not your save. Enter it on the Google page, then go back to Toolbox and press Copy raw data.';
  if (/legendsofidleon\.com\/steamsso/i.test(t)) return 'That is your Steam sign-in address. Paste it into Toolbox, not here. Then press Copy raw data there.';
  if (/^https?:\/\/\S+$/i.test(t)) return 'That is a link, not your save. Press Copy raw data in Idleon Toolbox, then come back.';
  if (t[0] !== '{') return 'What you copied is not a save. Press Copy raw data in Idleon Toolbox, then come back.';
  try { JSON.parse(t); } catch { return 'The end of your save is missing, so it was cut off while copying. Copy it once more, or do it on a computer.'; }
  return '';
}

// The small browser inside another app: it often has no tabs, so Toolbox would replace this page.
export const inApp = (ua) => /; wv\)|\bFBA[NV]\b|Instagram|\bLine\/|Discord|Reddit\//i.test(ua) || (/iPhone|iPad|iPod/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua));
