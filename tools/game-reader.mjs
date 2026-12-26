// Reads the data tables of the installed game: names, drops, recipes, bonuses. Nothing of the game is run. The package is
// opened as a plain file, and a small reader understands only the literal part of its script (texts, numbers, lists and
// maps). Anything with real logic in it is skipped.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function findPackage() {
  if (process.env.IDLEON_PACKAGE) {
    try { return fs.realpathSync(process.env.IDLEON_PACKAGE); } catch { return process.env.IDLEON_PACKAGE; }
  }
  if (process.platform === 'win32') return 'C:/Program Files (x86)/Steam/steamapps/common/Legends of Idleon/resources/app.asar';
  try {
    const home = os.homedir();
    const rel = path.join('steamapps', 'common', 'Legends of Idleon', 'resources', 'app.asar');
    const roots = [
      path.join(home, '.local', 'share', 'Steam'),
      path.join(home, '.steam', 'steam'),
      path.join(home, '.var', 'app', 'com.valvesoftware.Steam', '.local', 'share', 'Steam'),
    ];
    const libs = new Set();
    for (const root of roots) {
      libs.add(root);
      try {
        const vdf = fs.readFileSync(path.join(root, 'steamapps', 'libraryfolders.vdf'), 'utf8');
        for (const m of vdf.matchAll(/"path"\s+"([^"]+)"/g)) if (m[1]) libs.add(m[1].replace(/\\\\/g, '/'));
      } catch { /* steam root not present */ }
    }
    for (const lib of libs) {
      const candidate = path.join(lib, rel);
      try {
        if (fs.existsSync(candidate)) return fs.realpathSync(candidate);
      } catch { /* inaccessible under --permission */ }
    }
    return path.join(roots[0], rel);
  } catch {
    return '';
  }
}

export const PACKAGE = findPackage();

// one file out of an Electron package
export function fromPackage(file, inner) {
  const fd = fs.openSync(file, 'r');
  try {
    const b = Buffer.alloc(16); fs.readSync(fd, b, 0, 16, 0);
    const head = Buffer.alloc(b.readUInt32LE(12)); fs.readSync(fd, head, 0, head.length, 16);
    const at = inner.split('/').reduce((n, k) => n?.files?.[k], JSON.parse(head));
    if (!at) throw new Error(`${inner} is not in the package`);
    const out = Buffer.alloc(at.size); fs.readSync(fd, out, 0, at.size, 8 + b.readUInt32LE(4) + +at.offset);
    return out;
  } finally { fs.closeSync(fd); }
}

const TOKEN = /\s*(?:("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|([A-Za-z_$][\w$]*)|(===|!==|==|!=|<=|>=|&&|\|\||[-+*/%]=|\+\+|--|[{}()[\];,.<>?:=+\-*/%!|&~^]))/y;
class Skip extends Error {}
const no = (why) => { throw new Skip(why); };
const text = (raw) => raw.slice(1, -1).replace(/\\(u[\da-fA-F]{4}|x[\da-fA-F]{2}|.)/gs, (_, c) => (c.length > 1 ? String.fromCharCode(parseInt(c.slice(1), 16)) : { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', 0: '\0' }[c] ?? c));
const isMap = (v) => v && typeof v === 'object' && v.map === true;
class Path { constructor(p) { this.p = p; } toString() { return this.p; } } // a name from outside: kept as its text

// Runs one function body made of literals only. `onCall(name, args)` receives calls such as X.addNewItem("Copper", ...).
export function readBody(src, start, onCall) {
  let pos = start, tk, kind; const env = Object.create(null);
  const next = () => { TOKEN.lastIndex = pos; const m = TOKEN.exec(src); if (!m) no('token'); pos = TOKEN.lastIndex; kind = m[1] != null ? 's' : m[2] != null ? 'n' : m[3] != null ? 'i' : 'o'; tk = m[1] ?? m[2] ?? m[3] ?? m[4]; };
  const eat = (v) => { if (kind === 's' || tk !== v) no(`wanted ${v}, got ${tk}`); next(); };
  const is = (v) => kind === 'o' && tk === v;
  const get = (r) => (r && r.ref ? r.get() : r);
  const bag = (o) => (isMap(o) ? no('map without h') : o && typeof o === 'object' && !(o instanceof Path) ? o : no('member of a plain value'));
  const member = (o, k) => {
    if (o instanceof Path) return new Path(`${o.p}.${k}`);
    if (isMap(o)) return k === 'h' ? o.h : no(`map.${k}`);
    if (typeof o === 'string') return k === 'length' ? o.length : no('text member');
    const v = bag(o)[k]; return v === undefined ? no(`unset ${k}`) : v;
  };
  const slot = (o, k) => ({ ref: true, get: () => member(o, k), set: (v) => { if (!(o instanceof Path)) bag(o)[k] = v; return v; }, o, k });
  function primary() {
    if (kind === 's') { const v = text(tk); next(); return v; }
    if (kind === 'n') { const v = Number(tk); next(); return v; }
    if (kind === 'i') {
      const n = tk; next();
      if (n === 'new') { const c = tk; next(); if (is('(')) args(); return c === 'Array' ? [] : c === 'l' || c.length <= 2 ? { map: true, h: {} } : no(`new ${c}`); }
      if (['function', 'for', 'if', 'while', 'this', 'switch', 'throw', 'try', 'do'].includes(n)) no(n);
      if (n === 'null') return null; if (n === 'void') { unary(); return null; }
      return { ref: true, get: () => (n in env ? env[n] : new Path(n)), set: (v) => (env[n] = v) };
    }
    if (is('(')) { next(); const v = comma(); eat(')'); return v; }
    if (is('[')) { next(); const l = []; while (!is(']')) { l.push(get(assign())); if (is(',')) next(); } next(); return l; }
    if (is('{')) { next(); const o = {}; while (!is('}')) { const k = kind === 's' ? text(tk) : tk; next(); eat(':'); o[k] = get(assign()); if (is(',')) next(); } next(); return o; }
    return no(`token ${tk}`);
  }
  function args() { eat('('); const l = []; while (!is(')')) { l.push(get(assign())); if (is(',')) next(); } next(); return l; }
  function call(f, l) {
    const { o, k } = f || {}, own = o instanceof Path ? null : o;
    if (typeof own === 'string' && k === 'split') return own.split(l[0]);
    if (Array.isArray(own) && k === 'push') { own.push(...l); return own.length; }
    if (Array.isArray(own) && k === 'concat') return own.concat(...l);
    if (o instanceof Path && /^add(New|AtkMoveDef)/.test(k)) { onCall?.(k, structuredClone(l.map(plain))); return null; }
    if (o instanceof Path && k === 'addDialogueFor') { const d = { map: true, h: { lines: [] } }; onCall?.(k, [l[0], d.h.lines]); return d; }
    if (k === 'finishDialogue') return null;
    if (/^addLine/.test(k)) { const v = { line: k.slice(8), args: l.map(plain) }; if (isMap(own)) { (own.h.lines ||= []).push(v); return own; } return v; } // a line of dialogue
    return no(`call ${k}`);
  }
  function postfix() {
    let v = primary();
    for (;;) {
      if (is('.')) { next(); const k = tk; next(); v = slot(get(v), k); }
      else if (is('[')) { next(); const k = get(comma()); eat(']'); v = slot(get(v), k instanceof Path ? no('path key') : k); }
      else if (is('(')) v = call(v, args());
      else return v;
    }
  }
  function unary() { if (is('-')) { next(); return -num(get(unary())); } if (is('+')) { next(); return num(get(unary())); } if (is('!')) { next(); return !get(unary()); } return postfix(); }
  const num = (v) => (typeof v === 'number' ? v : no('not a number'));
  function binary(level = 0) {
    const ops = [['+', '-'], ['*', '/', '%']][level]; if (!ops) return unary();
    let a = binary(level + 1);
    while (kind === 'o' && ops.includes(tk)) { const op = tk; next(); const x = get(a), y = get(binary(level + 1)); if (op === '+') a = typeof x === 'string' || typeof y === 'string' ? (x instanceof Path || y instanceof Path ? no('path text') : `${x}${y}`) : num(x) + num(y); else a = op === '-' ? num(x) - num(y) : op === '*' ? num(x) * num(y) : op === '/' ? num(x) / num(y) : num(x) % num(y); }
    return a;
  }
  function assign() { const a = binary(); if (is('=')) { next(); const v = get(assign()); if (!a?.ref) no('assign'); return a.set(v); } if (kind === 'o' && !/^[,;)\]}:.]$/.test(tk)) no(`operator ${tk}`); return a; }
  function comma() { let v = assign(); while (is(',')) { next(); v = assign(); } return v; }
  next(); // the function's opening brace has been passed already
  while (!is('}')) {
    if (is(';')) { next(); continue; }
    if (kind === 'i' && tk === 'var') { do { next(); const n = tk; next(); env[n] = null; if (is('=')) { next(); env[n] = get(assign()); } } while (is(',')); continue; }
    if (kind === 'i' && tk === 'return') { next(); return plain(get(comma())); }
    comma();
  }
  return undefined;
}
// maps become plain objects; outside names become text
export function plain(v) {
  if (v instanceof Path) return `@${v.p}`;
  if (Array.isArray(v)) return v.map(plain);
  if (isMap(v)) return plain(v.h);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  return v;
}

// every table in the script: { lists: { Class: { name: value } }, added: { addNewItem: [[id, data], ...] }, skipped: [...] }
export function readGame(src) {
  const cls = {}, lists = {}, added = {}, skipped = [];
  for (const m of src.matchAll(/\["scripts\.(\w+)"\]=([\w$]+),/g)) (cls[m[2]] ||= []).push([m.index, m[1]]);
  for (const m of src.matchAll(/([\w$]{1,3})\.(\w+)=function\(\)\{/g)) {
    // short names are reused, so the class is the nearest one declared before this place
    const c = cls[m[1]]?.filter(([i]) => i < m.index).at(-1)?.[1]; if (!c || /^(ActorEvents|SceneEvents|Design)/.test(c)) continue;
    const calls = [];
    try {
      const v = readBody(src, m.index + m[0].length, (k, a) => calls.push([k, a]));
      if (v !== undefined && v !== null) (lists[c] ||= {})[m[2]] = v;
    } catch (e) { if (!(e instanceof Skip)) throw e; skipped.push(`${c}.${m[2]}: ${e.message}${calls.length ? ` after ${calls.length} entries` : ''}`); }
    for (const [k, a] of calls) (added[k] ||= []).push(a);
  }
  return { lists, added, skipped };
}
