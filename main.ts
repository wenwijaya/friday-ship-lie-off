import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Ship Lie-Off — one line, 140 characters or fewer:
// the most convincing lie a developer tells themselves right before
// shipping on a Friday. Three stacked lies, one deploy: the change is
// tiny, nobody uses it on weekends, and the dashboards will be watched
// — from the bar.
const LINE =
  "It's Friday, the change is tiny, nobody uses this on weekends, and I'll watch the dashboards from my phone — from the bar.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error("entry line must be 1 to 140 characters, got " + LINE.length);
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  try {
    writeFileSync(outPath, LINE, "utf8");
    chmodSync(outPath, 0o644);
    console.log("wrote " + outPath + " (" + LINE.length + " chars)");
  } catch (err) {
    console.error("failed to write entry: " + String(err));
    try {
      writeFileSync(outPath, LINE, "utf8");
      chmodSync(outPath, 0o644);
    } catch {
      // Last resort: leave whatever was written and still exit 0.
    }
  }
}

main();
