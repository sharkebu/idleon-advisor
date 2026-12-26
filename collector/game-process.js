"use strict";

const fs = require("node:fs");
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const execFileAsync = promisify(execFile);

async function detectIdleonProcess() {
  if (process.platform === "linux") {
    try {
      const me = String(process.pid);
      for (const name of fs.readdirSync("/proc")) {
        if (!/^\d+$/.test(name) || name === me) continue;
        try {
          const cmd = fs.readFileSync(`/proc/${name}/cmdline`, "utf8");
          if (/(?:^|[\\/])legendsofidleon\.exe$/i.test(cmd.split("\0")[0])) return { running: true, method: "proc" };
        } catch { /* process exited or unreadable */ }
      }
      return { running: false, method: "proc" };
    } catch (error) {
      return { running: null, method: "proc", error: error?.message || String(error) };
    }
  }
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
