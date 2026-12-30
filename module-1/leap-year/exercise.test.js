import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

for (const [year, expected] of [[2023, "false"], [2024, "true"], [1900, "false"], [2000, "true"], [2100, "false"]]) {
  test(`${year} -> ${expected}`, () => {
    const program = runProgram(url, [year]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(program.lastLine, expected);
  });
}
