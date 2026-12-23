import { db } from "../db";
import { recommend, scoreCandidate, type Recommendation, type ReviewFile, type ScoredCandidate } from "@/lib/trends/score";
import { activateLanding, getActiveLanding } from "../storefront/landing";
import { formatEur } from "../checkout/pricing";

export type ReviewResult = {
  reviewId: string;
  scored: ScoredCandidate[];
  recommendation: Recommendation;
  currentSlug: string | null;
  swapped: boolean;
  report: string;
};

/**
 * Stores a weekly trend review and decides whether the main product should change.
 * It only switches the storefront when `autoSwap` is true AND the store already
 * has a landing for the recommended product; otherwise it leaves a proposal
 * for the admin panel (/admin/tendencias).
 */
export async function runTrendReview(file: ReviewFile, opts: { autoSwap?: boolean } = {}): Promise<ReviewResult> {
  // Eligible candidates first, then by score.
  const scored = file.candidates
    .map((c) => scoreCandidate(c, file.weekOf))
    .sort((a, b) => Number(!!a.rejectedReason) - Number(!!b.rejectedReason) || b.score - a.score);
  const storeKey = file.store;
  const active = await getActiveLanding(storeKey);
  const currentSlug = active?.product.slug ?? null;
  const recommendation = recommend(scored, currentSlug);
  const recommended = recommendation.slug ? scored.find((s) => s.slug === recommendation.slug) : undefined;

  const review = await db.$transaction(async (tx) => {
    const weekOf = new Date(`${file.weekOf}T00:00:00Z`);
    const r = await tx.trendReview.upsert({
      where: { storeKey_weekOf: { storeKey, weekOf } },
      create: { storeKey, weekOf, summary: file.summary, recommendation: recommendation.reason, recommendedSlug: recommended?.slug ?? null },
      update: { summary: file.summary, recommendation: recommendation.reason, recommendedSlug: recommended?.slug ?? null },
    });
    await tx.trendReviewEntry.deleteMany({ where: { reviewId: r.id } });
    for (const s of scored) {
      const cand = await tx.trendCandidate.upsert({
        where: { slug: s.slug },
        create: { slug: s.slug, storeKey, name: s.name, category: s.category, risks: s.risks, productSlug: s.productSlug },
        update: { name: s.name, category: s.category, risks: s.risks, productSlug: s.productSlug ?? undefined },
      });
      await tx.trendReviewEntry.create({
        data: {
          reviewId: r.id,
          candidateId: cand.id,
          score: s.score,
          ratings: s.ratings,
          evidence: s.evidence,
          estPriceCents: s.estPriceCents,
          estCostCents: s.estCostCents,
          estShippingCents: s.estShippingCents,
          contributionCents: s.contributionCents,
          rejectedReason: s.rejectedReason,
          notes: s.notes,
        },
      });
    }
    if (currentSlug) await tx.trendCandidate.updateMany({ where: { storeKey, productSlug: currentSlug }, data: { status: "ACTIVE" } });
    return r;
  });

  let swapped = false;
  if (recommendation.action === "swap" && opts.autoSwap && recommended?.productSlug) {
    const landing = await db.landing.findFirst({ where: { storeKey, product: { slug: recommended.productSlug, storeKey } }, orderBy: { updatedAt: "desc" } });
    if (landing) {
      await activateLanding(landing.id);
      swapped = true;
    }
  }

  return { reviewId: review.id, scored, recommendation, currentSlug, swapped, report: renderReport(file, scored, recommendation, currentSlug, swapped) };
}

export function renderReport(file: ReviewFile, scored: ScoredCandidate[], rec: Recommendation, currentSlug: string | null, swapped: boolean): string {
  const lines = [
    `# Revisión de tendencias – ${file.store} – semana del ${file.weekOf}`,
    "",
    file.summary,
    "",
    `**Producto principal actual:** ${currentSlug ?? "ninguno"}`,
    `**Recomendación:** ${rec.action === "swap" ? `cambiar a \`${rec.slug}\`` : "mantener"}. ${rec.reason}`,
    swapped ? "**Cambio aplicado automáticamente en la tienda.**" : rec.action === "swap" ? "Pendiente de aprobar en /admin/tendencias (o falta crear su ficha y landing)." : "",
    "",
    "| # | Candidato | Puntuación | PVP | Contribución/ud | Estado |",
    "|---|---|---|---|---|---|",
    ...scored.map((s, i) => `| ${i + 1} | ${s.name} | ${s.score} | ${formatEur(s.estPriceCents)} | ${formatEur(s.contributionCents)} | ${s.rejectedReason ?? "apto"} |`),
    "",
    "## Fuentes",
    ...scored.flatMap((s) => [`- **${s.name}**`, ...s.evidence.map((e) => `  - ${e.date} · [${e.source}](${e.url}): ${e.metric}`)]),
    "",
  ];
  return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}
