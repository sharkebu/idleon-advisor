"use strict";

const ERROR_MESSAGES = {
  IDLEON_NOT_RUNNING: "IdleOn is not running. Start it with 'Play IdleOn with live sync.cmd', or paste a save instead.",
  CDP_PORT_UNAVAILABLE: "Idleon is open, but it was not started with the tracker live access.",
  CDP_TARGET_NOT_FOUND: "The tracker can reach the debug port, but no Idleon page target is available yet.",
  COLLECTOR_INJECTION_FAILED: "The tracker reached Idleon, but the read-only collector probe could not run.",
  FIREBASE_SESSION_NOT_READY: "The tracker reached Idleon, but the signed-in game session is not ready yet.",
  CLOUD_READ_FAILED: "The tracker connected to Idleon, but the cloud save read failed.",
  CLOUD_SAVE_UNCHANGED: "The tracker read the cloud save successfully; the account data is unchanged.",
  NORMALIZATION_FAILED: "The tracker read a save, but could not normalize it. The last valid snapshot was preserved.",
  IMPORT_INVALID: "The selected JSON is not a valid Idleon save.",
  CACHE_ONLY: "Live data is unavailable. The tracker is showing the last valid local snapshot.",
  UNKNOWN: "The tracker could not complete the live read. The last valid snapshot was preserved.",
};

class TrackerError extends Error {
  constructor(code, technicalMessage, options = {}) {
    super(technicalMessage || ERROR_MESSAGES[code] || ERROR_MESSAGES.UNKNOWN);
    this.name = "TrackerError";
    this.code = code in ERROR_MESSAGES ? code : "UNKNOWN";
    this.publicMessage = options.publicMessage || ERROR_MESSAGES[this.code];
    this.stage = options.stage || null;
    this.cause = options.cause;
  }
}

function atlasError(error, fallbackCode = "UNKNOWN", stage = null) {
  if (error instanceof TrackerError) return error;
  return new TrackerError(fallbackCode, error?.message || String(error), { stage, cause: error });
}

module.exports = { TrackerError, atlasError, ERROR_MESSAGES };
