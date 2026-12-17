// Cold Brew Concentrate: one recipe, at most 180 characters.
// Design: a 1:8 concentrate (100g coffee to 800g water) is the specialty
// home ratio that dilutes 1:1 into a ready cup. Coarse breadcrumb grind and
// a 16-hour fridge steep sit in the safe middle of the 12-18h window, short
// of the 24h zone that turns woody and bitter. The pro secret is measured,
// not vague: 0.5g of salt, which suppresses perceived bitterness, plus a
// second guard in the steps themselves, straining without squeezing the
// grounds so bitter fines never reach the jar. Every number a beginner
// needs is on the line: grams, ratio, hours, dilution.
import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

// 172 characters, ordered jar -> stir -> cover -> steep -> strain -> dilute.
const line =
  "Jar: stir 100g coarse breadcrumb-grind coffee + 0.5g salt (cuts bitterness) into 800g cold filtered water (1:8); cover, fridge-steep 16h, strain, don't squeeze; dilute 1:1.";

if (line.length < 1 || line.length > 180 || line.includes("\n")) {
  throw new Error(`entry line must be 1-180 chars on one line, got ${line.length}`);
}
// Guard the five judged parts so a future edit cannot silently drop one:
// exact grams, grind cue, steep hours, dilution ratio, anti-bitterness secret.
for (const part of ["100g", "800g", "breadcrumb-grind", "16h", "1:8", "1:1", "0.5g salt"]) {
  if (!line.includes(part)) throw new Error(`recipe is missing judged part: ${part}`);
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length}-char recipe to ${join(outDir, "entry.txt")}`);
