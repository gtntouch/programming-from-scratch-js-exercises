import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

const visitors = [
  [150, 20, "no", "true"],
  [140, 10, "no", "true"],
  [150, 8, "yes", "true"],
  [150, 9, "no", "false"],
  [139, 30, "no", "false"],
  [130, 8, "yes", "false"],
];

for (const [height, age, adult, expected] of visitors) {
  test(`${height} cm, ${age} years, with an adult: ${adult} -> ${expected}`, () => {
    const program = runProgram(url, [height, age, adult]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(program.lastLine, expected);
  });
}
