// Picks up save files by itself: any IdleOn JSON that lands in Downloads or in the inbox folder is imported.
// Files that are not IdleOn saves are ignored and never touched.
import fs from 'node:fs';
import path from 'node:path';

export function watchFolders(dirs, add, log = () => {}) {
  const seen = new Map(), timers = new Map(), started = Date.now();
  const look = (file) => {
    clearTimeout(timers.get(file));
    // browsers write a download in pieces: wait until it has been quiet for a moment
    timers.set(file, setTimeout(() => {
      timers.delete(file);
      let st; try { st = fs.statSync(file); } catch { return; }
      if (!st.isFile() || st.size < 2000 || st.size > 40e6 || st.mtimeMs < started - 5000 || seen.get(file) === st.mtimeMs) return;
      seen.set(file, st.mtimeMs);
      let text; try { text = fs.readFileSync(file, 'utf8'); } catch { return; }
      if (!/OptLacc/.test(text)) return;
      try { const r = add(text); log({ file: path.basename(file), ...r }); } catch { /* not a usable save */ }
    }, 1500));
  };
  const watchers = [];
  for (const dir of dirs) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      watchers.push(fs.watch(dir, (_, name) => { if (name && /\.(json|txt)$/i.test(name)) look(path.join(dir, name)); }));
    } catch { /* a folder we cannot watch is skipped */ }
  }
  return { close: () => watchers.forEach((w) => w.close()) };
}
