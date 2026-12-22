/**
 * Weekly trend review.
 *   pnpm trends:review data/trend-reviews/2026-12-22.json
 * Validates the research file, scores candidates, stores the review and writes
 * a Markdown report next to the file. The storefront is switched automatically
 * only if TREND_AUTO_SWAP="true".
 */
import { readFileSync, writeFileSync } from "node:fs";
import { reviewFileSchema } from "../src/lib/trends/score";
import { runTrendReview } from "../src/server/trends/review-service";
import { db } from "../src/server/db";

async function main() {
  const path = process.argv[2];
  if (!path) throw new Error("Uso: pnpm trends:review <fichero.json>");
  const file = reviewFileSchema.parse(JSON.parse(readFileSync(path, "utf8")));
  const res = await runTrendReview(file, { autoSwap: process.env.TREND_AUTO_SWAP === "true" });
  const out = path.replace(/\.json$/, ".report.md");
  writeFileSync(out, res.report);
  console.log(res.report);
  console.log(`\nInforme guardado en ${out}`);
}

main().finally(() => db.$disconnect());
