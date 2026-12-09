// Keeps the tracker fed without you doing anything: while the game runs with live access, its cloud save is
// read every few minutes. Read only. Everything slow or external is injected so tests can drive it.
export const STATES = {
  paused: 'Auto-sync is paused.',
  offline: 'IdleOn is not running.',
  noaccess: 'IdleOn is open, but was not started from here, so it cannot be read.',
  waiting: 'Connected. Waiting for the game to finish signing in.',
  live: 'Connected to the game.',
  error: 'The game is connected, but the last read failed.',
};

export function createSync({ probe, gameRunning, read, store, onChange = () => {}, now = Date.now, pollMs = 15e3, readEveryMs = 5 * 60e3, retryMs = 45e3 }) {
  let timer = null, auto = true, running = null, nextRead = 0, stopped = true;
  const st = { state: 'offline', message: STATES.offline, auto, lastRead: null, lastNew: null, lastSaveTime: null, reads: 0, error: null };
  const set = (patch) => {
    const before = JSON.stringify(st);
    Object.assign(st, patch);
    st.message = STATES[st.state];
    if (JSON.stringify(st) !== before) onChange({ ...st });
  };

  // One read at a time: a manual "sync now" during a running read joins it instead of starting another.
  function readNow() {
    running ||= (async () => {
      try {
        const r = store(await read());
        nextRead = now() + readEveryMs;
        set({ state: 'live', lastRead: now(), reads: st.reads + 1, error: null, lastSaveTime: r.time, ...(r.changed ? { lastNew: now() } : {}) });
        return r;
      } catch (e) {
        nextRead = now() + retryMs;
        const code = e.code || '';
        set(code === 'IDLEON_NOT_RUNNING' ? { state: 'offline', error: null }
          : code === 'CDP_PORT_UNAVAILABLE' ? { state: 'noaccess', error: null }
          : code === 'FIREBASE_SESSION_NOT_READY' || code === 'CDP_TARGET_NOT_FOUND' ? { state: 'waiting', error: null }
          : { state: 'error', error: e.publicMessage || e.message });
        throw e;
      } finally { running = null; }
    })();
    return running;
  }

  async function tick() {
    if (!auto) { set({ state: 'paused', error: null }); return; }
    if (!(await probe())) { nextRead = 0; set({ state: (await gameRunning()) ? 'noaccess' : 'offline', error: null }); return; }
    if (now() >= nextRead) await readNow().catch(() => {});
    else if (st.state === 'offline' || st.state === 'noaccess' || st.state === 'paused') set({ state: 'waiting' });
  }
  const loop = async () => { try { await tick(); } catch { /* a failed probe is simply retried */ } if (!stopped) { timer = setTimeout(loop, pollMs); timer.unref?.(); } };

  return {
    status: () => ({ ...st }), tick, readNow,
    start() { if (stopped) { stopped = false; loop(); } },
    stop() { stopped = true; clearTimeout(timer); },
    setAuto(v) { auto = !!v; nextRead = 0; set({ auto, ...(auto ? { state: 'offline' } : { state: 'paused' }) }); return tick(); },
  };
}
