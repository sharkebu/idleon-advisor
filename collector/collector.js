"use strict";

const { TrackerError, atlasError } = require("./collector-errors");
const { detectIdleonProcess } = require("./game-process");
const { readCloudSave } = require("./cdp");

function createCollector({ processProbe = detectIdleonProcess, cloudRead = readCloudSave } = {}) {
  return async function collectFromGame(port, options = {}) {
    const processState = await processProbe();
    options.onEvent?.("game_process_checked", { running: processState.running, method: processState.method });
    if (processState.running === false)
      throw new TrackerError("IDLEON_NOT_RUNNING", "LegendsOfIdleon.exe was not found.", { stage: "process" });
    try {
      return await cloudRead(port, options);
    } catch (error) {
      throw atlasError(error, "UNKNOWN", "collector");
    }
  };
}

module.exports = { createCollector };
