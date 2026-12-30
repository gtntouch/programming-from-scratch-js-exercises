import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

for (const [celsius, fahrenheit] of [[100, 212], [0, 32], [-40, -40], [22.5, 72.5]]) {
  test(`${celsius} degrees Celsius are ${fahrenheit} degrees Fahrenheit`, () => {
    const program = runProgram(url, [celsius]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), fahrenheit);
  });
}
