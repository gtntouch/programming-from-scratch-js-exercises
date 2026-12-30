import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Used by the tests. Runs a program the way `node exercise.js` does and returns what it printed.
// `answers` are typed in for the questions that the program asks with ask().
export function runProgram(url, answers = []) {
  const result = spawnSync(process.execPath, [fileURLToPath(url)], {
    encoding: "utf8",
    timeout: 10_000,
    input: answers.map((answer) => `${answer}\n`).join(""),
  });
  const output = result.stdout.trimEnd();
  const lines = output === "" ? [] : output.split(/\r?\n/).map((line) => line.trimEnd());
  return {
    exitCode: result.status,
    errorText: result.stderr,
    lines,
    lastLine: lines.at(-1) ?? "",
  };
}

// All numbers in a text, for example "2 tickets: 17.5" gives [2, 17.5].
export function numbersIn(text) {
  return (text.match(/(?<![\d.])-?\d+(\.\d+)?/g) ?? []).map(Number);
}

// The last number in the last line that the program printed, or undefined.
export function lastNumber(program) {
  return numbersIn(program.lastLine).at(-1);
}
