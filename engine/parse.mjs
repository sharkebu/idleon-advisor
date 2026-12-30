// Normalises any IdleOn save export (cloud doc, toolbox raw, efficiency export) into plain values.
const JSONISH = /^\s*[[{]/;

export function decode(v) {
  if (typeof v === 'string' && JSONISH.test(v)) {
    try { v = JSON.parse(v); } catch { return v; }
  }
  if (Array.isArray(v)) return v.map(decode);
  if (v && typeof v === 'object') {
    if ('length' in v && Object.keys(v).every((k) => k === 'length' || /^\d+$/.test(k)))
      return Array.from({ length: v.length }, (_, i) => decode(v[i]));
    const o = {};
    for (const k in v) o[k] = decode(v[k]);
    return o;
  }
  return v;
}

export const num = (v, d = 0) => {
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : d;
};
export const list = (v) => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : []);
export const sum = (a) => list(a).reduce((s, v) => s + num(v), 0);
// Laboratory and Divinity are places a player parks a character in on purpose (often for the week's vote): no advice pulls it out.
export const parkedAt = (s, i) => { const t = s[`AFKtarget_${i}`]; return t === 'Laboratory' || t === 'Divinity' ? t : null; };
export const maxOf = (a) => Math.max(0, ...list(a).map((v) => num(v)));
// game quirk: log10 is computed with 2.30259 instead of ln(10)
export const lavaLog = (v) => Math.log(Math.max(num(v), 1)) / 2.30259;

export function unwrap(json) {
  let j = typeof json === 'string' ? JSON.parse(json) : json;
  if (j && j.data && (j.data.OptLacc || j.data.TimeAway))
    j = { ...j, ...j.data, playerNames: j.charNames || j.playerNames || j.data.playerNames };
  if (j && j.rawData?.OptLacc) j = { ...j.rawData, playerNames: j.playerNames || j.rawData.playerNames }; // an upload as Efficiency sends it
  if (j && j.charNames && !j.playerNames) j.playerNames = j.charNames;
  // toolbox-style wrappers keep server data and companions beside the save
  if (j && !j.servervars && (j.serverVars || j.data?.serverVars)) j.servervars = j.serverVars || j.data.serverVars;
  if (j && !j.companions && Array.isArray(j.companion?.a)) j.companions = j.companion.a.map((id) => ({ id, level: 1 }));
  if (!j || !j.OptLacc || !j.TimeAway)
    throw new Error('This does not look like an IdleOn save: OptLacc / TimeAway are missing.');
  return j;
}

export function loadSave(json, names) {
  const raw = unwrap(json);
  const s = {};
  for (const k in raw) s[k] = decode(raw[k]);
  let n = 0;
  while (s[`Lv0_${n}`]) n++;
  s.charCount = n;
  // a list with a gap arrives as numbered keys, so each name is read by its own number
  const p = s.playerNames, pn = p && typeof p === 'object' && !Array.isArray(p) && Object.keys(p).some((k) => !/^\d+$/.test(k)) ? Object.values(p) : p || [];
  s.names = Array.from({ length: n }, (_, i) => String(pn[i] || names?.[i] || `Character ${i + 1}`));
  s.time = num(s.TimeAway.GlobalTime) * 1000;
  s.opt = s.OptLacc;
  return s;
}
