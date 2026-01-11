class PollingManager {
  constructor() {
    this.pollers = new Map();
    this.visible = !document.hidden;
    this.online = navigator.onLine;

    document.addEventListener("visibilitychange", () => {
      this.visible = !document.hidden;
    });

    window.addEventListener("online", () => this.online = true);
    window.addEventListener("offline", () => this.online = false);
  }

  create(id, fetchFn, interval, onData) {
    this.pollers.set(id, {
      id,
      fetchFn,
      interval,
      timer: null,
      active: false,
      running: false, // 🔥 NEW
      success: 0,
      error: 0,
      retries: 0,
      onData
    });
  }

  start(id) {
    const p = this.pollers.get(id);
    if (!p || p.active) return;

    p.active = true;
    this.run(p);
    console.log(`▶ Started poller: ${id}`);
  }

  stop(id) {
    const p = this.pollers.get(id);
    if (!p) return;

    clearTimeout(p.timer);
    p.active = false;
    p.running = false; // 🔥 FORCE STOP
    console.log(`⏸ Stopped poller: ${id}`);
  }

  async run(p) {
    if (!p.active || p.running) return;

    p.running = true;
    let delay = p.interval;

    if (!this.visible) delay *= 3;
    if (!this.online) delay *= 5;

    try {
      const data = await p.fetchFn();
      p.success++;
      p.retries = 0;
      p.onData(data);
    } catch (e) {
      p.error++;
      p.retries++;
      delay *= Math.min(p.retries + 1, 6);
      if (typeof showAlert === "function") {
        showAlert("API error, retrying...");
      }
    }

    p.running = false;

    if (p.active) {
      p.timer = setTimeout(() => this.run(p), delay);
    }
  }

  stats() {
    const out = {};
    this.pollers.forEach(p => {
      out[p.id] = {
        active: p.active,
        success: p.success,
        error: p.error,
        retries: p.retries
      };
    });
    return out;
  }
}

window.pollingManager = new PollingManager();
