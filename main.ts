// Friday Ship Lie-Off — make.fun bounty entry.
// Writes one line to /output/entry.txt: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
import { mkdirSync, writeFileSync } from "node:fs";

// The lie, written as it would arrive in a release-day chat. 80 characters:
// the shipper has already accepted the incident, so the deploy feels safe.
const LIE =
  "It's Friday — I already wrote the postmortem, so the worst part's done. Ship it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LIE, "utf8");
console.log(`Wrote ${LIE.length} characters to ${outDir}/entry.txt`);
