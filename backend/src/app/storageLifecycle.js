// Retry unfinished initialization after transient outages without overlapping
// connections or starting workers against partially prepared stores.
export function createStorageLifecycle({ connect, connection, configured, steps, onReady, onUnavailable,
  schedule = setTimeout, cancel = clearTimeout, logger = console }) {
  const completed = new Set();
  let database, pending, timer, started = false, workersReady = false, failures = 0;
  const unavailable = () => {
    if (workersReady) onUnavailable();
    workersReady = false;
  };
  const activate = () => {
    workersReady = true;
    try { onReady(); } catch (error) { unavailable(); throw error; }
  };
  const attempt = () => {
    if (pending) return pending;
    pending = (async () => {
      let state = connection();
      if (state.status !== 'connected') {
        unavailable();
        // connect owns configuration validation, including fatal production
        // requirements. Missing config only disables scheduled retry below.
        if (state.status !== 'disconnected' || !await connect()) return false;
        state = connection();
      }
      if (state.status !== 'connected') return false;
      if (database !== state.database) { unavailable(); database = state.database; completed.clear(); }
      for (const [name, prepare] of steps) {
        if (completed.has(name)) continue;
        if (connection().status !== 'connected') { unavailable(); return false; }
        try {
          await prepare();
          const after = connection();
          if (after.status !== 'connected' || after.database !== database) { unavailable(); return false; }
          completed.add(name);
        }
        catch (error) {
          if (!failures) logger.warn(`[Storage] ${name} initialization deferred (${error.code || error.name || 'ERROR'}).`);
        }
      }
      const ready = completed.size === steps.length && connection().status === 'connected';
      if (!ready) unavailable();
      else if (started && !workersReady) activate();
      return ready;
    })().finally(() => { pending = undefined; });
    return pending;
  };
  const queue = () => {
    if (!started || timer || !configured()) return;
    const delay = failures ? Math.min(60000, 5000 * 2 ** Math.min(failures - 1, 4)) : 15000;
    timer = schedule(async () => {
      timer = undefined;
      try { failures = await attempt() ? 0 : failures + 1; }
      catch (error) {
        unavailable(); failures++;
        if (failures === 1) logger.warn(`[Storage] Recovery deferred (${error.code || error.name || 'ERROR'}).`);
      } finally { queue(); }
    }, delay);
    timer?.unref?.();
  };
  return {
    async initialize() { const ready = await attempt(); failures = ready ? 0 : 1; return ready; },
    start() {
      if (started) return;
      started = true;
      if (completed.size === steps.length && connection().status === 'connected') activate();
      queue();
    },
    stop() { started = false; if (timer) cancel(timer); timer = undefined; unavailable(); }
  };
}
