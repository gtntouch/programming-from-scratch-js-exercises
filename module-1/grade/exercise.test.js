import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

const cases = [[100, "A"], [90, "A"], [89, "B"], [75, "B"], [74, "C"], [50, "C"], [49, "F"], [0, "F"]];

for (const [points, grade] of cases) {
  test(`${points} points -> ${grade}`, () => {
    const program = runProgram(url, [points]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.deepEqual(program.lines, [grade]);
  });
}
