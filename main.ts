// Technically True: The Late Excuse Open
// One line, one excuse, no lies. The formal setup ("detained", "released")
// promises a captor; the final word reveals the captor was the speaker,
// who really could have ended the detention at any moment. Earlier drafts
// named the home and claimed a sole captor, both weaker: the home added
// scenery the joke did not need, and "only person" invited an argument.
// "Someone who could have released me at any time" is simply, literally
// true of oneself, so the twist rests on a claim nobody can dispute.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));

const excuse =
  "Sorry I'm late. I was detained by someone who could have released me at any time: me.";

if (excuse.length < 1 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error("excuse must be a single line of 1 to 180 characters");
}

const outputDir = existsSync("/output") ? "/output" : join(repoRoot, "output");
mkdirSync(outputDir, { recursive: true });

// Clear only what sits inside the output directory; the directory itself
// is a mount point in the grader and must never be removed or recreated.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, excuse + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
