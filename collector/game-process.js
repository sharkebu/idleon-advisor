"use strict";

const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const execFileAsync = promisify(execFile);

async function detectIdleonProcess() {
  if (process.platform !== "win32") return { running: null, method: "unsupported-platform" };
  try {
    const { stdout } = await execFileAsync("tasklist.exe", [
      "/FI", "IMAGENAME eq LegendsOfIdleon.exe", "/FO", "CSV", "/NH",
    ], { windowsHide: true, timeout: 3000, maxBuffer: 128 * 1024 });
    return {
      running: /"LegendsOfIdleon\.exe"/i.test(stdout),
      method: "tasklist",
    };
  } catch (error) {
    return { running: null, method: "tasklist", error: error?.message || String(error) };
  }
}

module.exports = { detectIdleonProcess };
