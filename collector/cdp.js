"use strict";

const { TrackerError, atlasError } = require("./collector-errors");

const CDP_HOST = "127.0.0.1";

class CdpClient {
  constructor(webSocketUrl, timeoutMs = 45_000) {
    this.webSocketUrl = webSocketUrl;
    this.timeoutMs = timeoutMs;
    this.socket = null;
    this.nextId = 1;
    this.pending = new Map();
  }

  async open() {
    await new Promise((resolve, reject) => {
      const socket = new WebSocket(this.webSocketUrl);
      const timer = setTimeout(() => {
        socket.close();
        reject(new Error("CDP WebSocket bağlantısı zaman aşımına uğradı."));
      }, 5_000);

      socket.addEventListener("open", () => {
        clearTimeout(timer);
        this.socket = socket;
        resolve();
      }, { once: true });

      socket.addEventListener("error", () => {
        clearTimeout(timer);
        reject(new Error("CDP WebSocket bağlantısı kurulamadı."));
      }, { once: true });

      socket.addEventListener("message", (event) => this.onMessage(event.data));
      socket.addEventListener("close", () => this.rejectPending(new Error("CDP bağlantısı kapandı.")));
    });
  }

  onMessage(payload) {
    let message;
    try {
      message = JSON.parse(String(payload));
    } catch {
      return;
    }

    if (!message.id || !this.pending.has(message.id)) return;
    const pending = this.pending.get(message.id);
    this.pending.delete(message.id);
    clearTimeout(pending.timer);

    if (message.error) {
      pending.reject(new Error(message.error.message || "CDP komutu başarısız oldu."));
      return;
    }
    pending.resolve(message.result);
  }

  rejectPending(error) {
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(error);
    }
    this.pending.clear();
  }

  request(method, params = {}) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error("CDP bağlantısı açık değil."));
    }

    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`${method} zaman aşımına uğradı.`));
      }, this.timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.socket && this.socket.readyState <= WebSocket.OPEN) this.socket.close();
  }
}

async function getTargets(port) {
  try {
    const response = await fetch(`http://${CDP_HOST}:${port}/json/list`, {
      signal: AbortSignal.timeout(2_500),
      cache: "no-store"
    });
    if (!response.ok)
      throw new TrackerError("CDP_PORT_UNAVAILABLE", `Debug endpoint returned HTTP ${response.status}.`, { stage: "target-discovery" });
    const targets = await response.json();
    if (!Array.isArray(targets))
      throw new TrackerError("CDP_TARGET_NOT_FOUND", "CDP target response was not an array.", { stage: "target-discovery" });
    return targets;
  } catch (error) {
    if (error instanceof TrackerError) throw error;
    throw new TrackerError("CDP_PORT_UNAVAILABLE", error?.message || "CDP port is unavailable.", { stage: "target-discovery", cause: error });
  }
}

async function evaluate(client, expression) {
  const response = await client.request("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    allowUnsafeEvalBlockedByCSP: true
  });

  if (response.exceptionDetails) {
    const description = response.exceptionDetails.exception?.description
      || response.exceptionDetails.text
      || "Oyun sayfasındaki okuma ifadesi başarısız oldu.";
    throw new Error(description);
  }

  if (Object.prototype.hasOwnProperty.call(response.result, "value")) return response.result.value;
  if (response.result.unserializableValue !== undefined) return response.result.unserializableValue;
  return undefined;
}

const FIREBASE_PROBE = `(() => {
  const frames = [window, ...Array.from(window.frames || [])];
  for (const candidate of frames) {
    try {
      const firebase = candidate.firebase;
      if (firebase && typeof firebase.auth === "function" && firebase.auth().currentUser) return true;
    } catch (_) {}
  }
  return false;
})()`;

const CLOUD_READ = `(async () => {
  const frames = [window, ...Array.from(window.frames || [])];
  const errors = [];
  for (const candidate of frames) {
    try {
      const firebase = candidate.firebase;
      if (!firebase || typeof firebase.auth !== "function") continue;
      const currentUser = firebase.auth().currentUser;
      if (!currentUser) continue;

      const documentSnapshot = await firebase.firestore()
        .collection("_data")
        .doc(currentUser.uid)
        .get({ source: "server" });
      if (!documentSnapshot || !documentSnapshot.exists) {
        throw new Error("Cloud save belgesi bulunamadı.");
      }

      const namesSnapshot = await firebase.database()
        .ref()
        .child("_uid")
        .child(currentUser.uid)
        .once("value");

      // the hour shift of random events and this week's votes are the same for everybody and not part of a save
      let shared;
      try {
        const v = (await Promise.race([firebase.firestore().collection("_vars").doc("_vars").get(), new Promise((_, no) => setTimeout(no, 5000))])).data() || {};
        const pick = {};
        for (const k of ["RandEvntHr", "voteCategories", "voteCat2"]) if (v[k] != null) pick[k] = v[k];
        if (Object.keys(pick).length) shared = pick;
      } catch { /* the save is enough */ }

      return {
        ok: true,
        source: "server",
        servervars: shared,
        data: documentSnapshot.data(),
        playerNames: namesSnapshot.val()
      };
    } catch (error) {
      errors.push(String(error && (error.message || error)));
    }
  }
  return { ok: false, error: errors.filter(Boolean).join(" | ") || "Açık Idleon oturumu hazır değil." };
})()`;

function targetScore(target) {
  const text = `${target.title || ""} ${target.url || ""}`;
  return /idleon|legends/i.test(text) ? 1 : 0;
}

async function findFirebaseClient(port, options = {}) {
  const targets = (await getTargets(port))
    .filter((target) => target.type === "page" && target.webSocketDebuggerUrl)
    .sort((left, right) => targetScore(right) - targetScore(left));

  options.onEvent?.("cdp_targets_found", { count: targets.length });
  if (!targets.length)
    throw new TrackerError("CDP_TARGET_NOT_FOUND", "CDP is available but no page targets were found.", { stage: "target-discovery" });

  let probeFailed = false, probeSucceeded = false;

  for (const target of targets) {
    const client = new CdpClient(target.webSocketDebuggerUrl);
    try {
      await client.open();
      await client.request("Runtime.enable");
      const ready = await evaluate(client, FIREBASE_PROBE);
      probeSucceeded = true;
      options.onEvent?.("firebase_probe", { title: target.title || "Idleon", ready });
      if (ready) return { client, target };
    } catch (error) {
      probeFailed = true;
      options.onEvent?.("firebase_probe_failed", { title: target.title || "Idleon", message: error?.message || String(error) });
      // Electron birden fazla sayfa hedefi açabilir; uygun hedef bulunana kadar devam et.
    }
    client.close();
  }

  if (probeFailed && !probeSucceeded)
    throw new TrackerError("COLLECTOR_INJECTION_FAILED", "The read-only Firebase probe failed in every available CDP target.", { stage: "firebase-probe" });
  throw new TrackerError("FIREBASE_SESSION_NOT_READY", "CDP is available, but no signed-in Firebase session is ready.", { stage: "firebase-probe" });
}

async function readCloudSave(port = 32123, options = {}) {
  const { client, target } = await findFirebaseClient(port, options);
  try {
    options.onEvent?.("cloud_read_started", { title: target.title || "Idleon" });
    const result = await evaluate(client, CLOUD_READ);
    if (!result?.ok || !result.data) {
      throw new TrackerError("CLOUD_READ_FAILED", result?.error || "Cloud save response was empty.", { stage: "cloud-read" });
    }
    options.onEvent?.("cloud_read_succeeded", { title: target.title || "Idleon" });
    return {
      data: result.data,
      playerNames: result.playerNames,
      servervars: result.servervars,
      target: { title: target.title || "Idleon", url: target.url || "" }
    };
  } catch (error) {
    options.onEvent?.("cloud_read_failed", { message: error?.message || String(error) });
    throw atlasError(error, "CLOUD_READ_FAILED", "cloud-read");
  } finally {
    client.close();
  }
}

module.exports = { readCloudSave, getTargets };
