import { readSync, writeSync } from "node:fs";
import { isatty } from "node:tty";

// Prints a question, waits until the user presses Enter, and gives back the answer as a string.
export function ask(question = "") {
  // When the tests type the answers, questions go to the error stream, so that the tests see only
  // what the program itself prints.
  writeSync(isatty(0) ? 1 : 2, String(question));

  const bytes = [];
  const buffer = Buffer.alloc(1);
  while (true) {
    const count = readByte(buffer);
    if (count === 0) {
      if (bytes.length > 0) break;
      throw new Error("ask() got no answer: the program asked more questions than there were answers");
    }
    if (buffer[0] === 10) break; // end of the line
    bytes.push(buffer[0]);
  }
  return Buffer.from(bytes).toString("utf8").replace(/\r$/, "");
}

function readByte(buffer) {
  while (true) {
    try {
      return readSync(0, buffer, 0, 1, null);
    } catch (error) {
      if (error.code === "EOF") return 0; // Windows, end of input
      if (error.code !== "EAGAIN") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20); // nothing typed yet
    }
  }
}
