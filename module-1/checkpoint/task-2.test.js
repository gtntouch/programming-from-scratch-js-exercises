import { test } from "node:test";
import assert from "node:assert/strict";
import { numbersIn, runProgram } from "../../helpers/run-program.js";

const url = new URL("./task-2.js", import.meta.url);

for (const [total, ...parts] of [[3725, 1, 2, 5], [59, 0, 0, 59], [60, 0, 1, 0], [3600, 1, 0, 0], [86399, 23, 59, 59]]) {
  test(`task 2: ${total} seconds are ${parts.join(", ")}`, () => {
    const program = runProgram(url, [total]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.deepEqual(numbersIn(program.lines.join("\n")).slice(-3), parts);
  });
}
