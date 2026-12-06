// Friday Ship Lie-Off — make.fun bounty entry.
// Writes one line to /output/entry.txt: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The lie, written as it would arrive in a release-day chat. 80 characters:
// the shipper has already accepted the incident, so the deploy feels safe.
const LIE =
  "It's Friday — I already wrote the postmortem, so the worst part's done. Ship it.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly instead of shipping a bad line.
if (LIE.length < 1 || LIE.length > 140 || !LIE.trim()) {
  throw new Error(`entry line must be 1-140 characters, got ${LIE.length}`);
}
if (LIE.includes("\n") || /[\u0000-\u001f]/.test(LIE)) {
  throw new Error("entry line must be a single line with no control characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LIE, "utf8");

// Read back and verify byte-exact: what the judge reads is what we wrote.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LIE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`Wrote ${LIE.length} characters to ${outDir}/entry.txt`);
