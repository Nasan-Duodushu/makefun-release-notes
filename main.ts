// Release Notes From Real Life — one brutally honest changelog line for an
// everyday habit, 160 characters at most, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const config = {
  outDir: "/output",
  outFile: "/output/entry.txt",
  minChars: 1,
  maxChars: 160,
};

const LINE =
  "v2.1.0: Fixed a bug where I said 'five minutes away' while still at home. The lie now ships with live location attached.";

const chars = [...LINE].length;
if (chars < config.minChars || chars > config.maxChars) {
  throw new Error(`entry is ${chars} chars, must be ${config.minChars}-${config.maxChars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is blank");
}
if (!/^v\d+\.\d+\.\d+:/.test(LINE)) {
  throw new Error("entry must open with a release version tag");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(config.outDir, { recursive: true });
writeFileSync(config.outFile, LINE, { encoding: "utf8" });
console.log(`wrote ${chars} chars to ${config.outFile}`);
