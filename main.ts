import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Libra: next week your wallet confesses your portfolio is one coin pretending to be diversified.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 140) {
  throw new Error("horoscope line must be 1-140 characters");
}
if (line.split(/\s+/).filter(Boolean).length > 20) {
  throw new Error("horoscope line must be at most 20 words");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");

// Read-back verification: confirm what landed on disk matches the line.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt read-back mismatch");
}
const readBack = written.trimEnd();
if (readBack.length < 1 || readBack.length > 140) {
  throw new Error("horoscope line must be 1-140 characters");
}
if (readBack.split(/\s+/).filter(Boolean).length > 20) {
  throw new Error("horoscope line must be at most 20 words");
}
