import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Used by the tests. Runs a program the way `node exercise.js` does and returns what it printed.
export function runProgram(url) {
  const result = spawnSync(process.execPath, [fileURLToPath(url)], {
    encoding: "utf8",
    timeout: 10_000,
  });
  const output = result.stdout.trimEnd();
  return {
    exitCode: result.status,
    errorText: result.stderr,
    lines: output === "" ? [] : output.split(/\r?\n/).map((line) => line.trimEnd()),
  };
}
