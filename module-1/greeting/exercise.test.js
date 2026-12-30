import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

for (const [name, city] of [["Ada", "London"], ["Olena", "Lviv"]]) {
  const program = runProgram(url, [name, city]);

  test(`the program runs without an error for ${name} from ${city}`, () => {
    assert.equal(program.exitCode, 0, program.errorText);
  });

  test(`the last line contains ${name} and ${city}`, () => {
    assert.ok(program.lastLine.includes(name), `The last line is "${program.lastLine}"`);
    assert.ok(program.lastLine.includes(city), `The last line is "${program.lastLine}"`);
  });
}
