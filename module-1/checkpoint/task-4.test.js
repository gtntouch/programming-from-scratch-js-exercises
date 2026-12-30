import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./task-4.js", import.meta.url);

const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

for (let month = 1; month <= 12; month++) {
  test(`task 4: month ${month} has ${days[month - 1]} days`, () => {
    const program = runProgram(url, [month]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), days[month - 1]);
  });
}

for (const answer of ["0", "13", "May"]) {
  test(`task 4: the answer ${answer} gives a message`, () => {
    const program = runProgram(url, [answer]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.notEqual(program.lastLine, "", "The program printed nothing");
    assert.doesNotMatch(program.lastLine, /\d|NaN|undefined/);
  });
}
