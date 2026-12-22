import { z } from "zod";
import { contributionCents } from "@/server/suppliers/inventory-sync-service";
import { STORE_KEYS } from "@/lib/stores";

/**
 * Trend scoring. Pure functions so the weekly review is reproducible and
 * testable. Ratings are 0–5 and must be justified by dated evidence in the
 * review file; nothing here invents demand data.
 */

export const evidenceSchema = z.object({
  source: z.string().min(2),
  url: z.string().url(),
  /** Date the data refers to or was published (YYYY-MM-DD). */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  metric: z.string().min(3),
});

export const ratingsSchema = z.object({
  /** Proven sales/search demand (orders, GMV, search volume). */
  demand: z.number().min(0).max(5),
  /** Is it rising right now / fits the coming 4–8 weeks? */
  momentum: z.number().min(0).max(5),
  /** Can it ship from an EU warehouse in ≤7 days? */
  euSupply: z.number().min(0).max(5),
  /** 0 = no regulatory/claims risk, 5 = very high (medical claims, CE, food...). */
  regulatoryRisk: z.number().min(0).max(5),
  /** 0 = few sellers, 5 = saturated / price war. */
  competition: z.number().min(0).max(5),
  /** 0 = easy, 5 = sizes, fragile, high return rate. */
  returnRisk: z.number().min(0).max(5),
});

export const candidateInputSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(3),
  category: z.string().min(2),
  estPriceCents: z.number().int().positive(),
  estCostCents: z.number().int().nonnegative(),
  estShippingCents: z.number().int().nonnegative(),
  ratings: ratingsSchema,
  evidence: z.array(evidenceSchema).min(1),
  risks: z.string().optional(),
  notes: z.string().optional(),
  /** Store product slug if it already exists in the catalogue. */
  productSlug: z.string().optional(),
});

export const reviewFileSchema = z.object({
  /** Store front the review is for (src/lib/stores.ts). Each store rotates among products that fit its website. */
  store: z.enum(STORE_KEYS).default("novaly"),
  weekOf: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string().min(10),
  candidates: z.array(candidateInputSchema).min(1),
});

export type Ratings = z.infer<typeof ratingsSchema>;
export type CandidateInput = z.infer<typeof candidateInputSchema>;
export type ReviewFile = z.infer<typeof reviewFileSchema>;
export type ReviewFileInput = z.input<typeof reviewFileSchema>;

export const RULES = {
  /** Minimum contribution per unit before ads (cents). */
  minContributionCents: 800,
  maxRegulatoryRisk: 3,
  /** Evidence older than this (vs. weekOf) does not count. */
  maxEvidenceAgeDays: 60,
  minFreshEvidence: 2,
  /** A challenger must beat the current main product by this margin. */
  swapMargin: 0.1,
  weights: { demand: 0.3, momentum: 0.2, margin: 0.2, euSupply: 0.15, competition: 0.1, returnRisk: 0.05 },
};

/** 0–5 rating from contribution: 0 € → 0, ≥20 € → 5. */
export function marginRating(contribution: number): number {
  return Math.max(0, Math.min(5, (contribution / 2000) * 5));
}

export function freshEvidenceCount(evidence: CandidateInput["evidence"], weekOf: string): number {
  const ref = Date.parse(weekOf);
  return evidence.filter((e) => {
    const age = (ref - Date.parse(e.date)) / 86_400_000;
    return age >= -1 && age <= RULES.maxEvidenceAgeDays;
  }).length;
}

export type ScoredCandidate = CandidateInput & {
  contributionCents: number;
  score: number;
  rejectedReason: string | null;
};

export function scoreCandidate(c: CandidateInput, weekOf: string): ScoredCandidate {
  const contribution = contributionCents(c.estPriceCents, c.estCostCents, c.estShippingCents);
  const w = RULES.weights;
  const r = c.ratings;
  const raw =
    w.demand * r.demand +
    w.momentum * r.momentum +
    w.margin * marginRating(contribution) +
    w.euSupply * r.euSupply +
    w.competition * (5 - r.competition) +
    w.returnRisk * (5 - r.returnRisk);
  // Regulatory risk is a penalty on top: claims/CE problems can close the shop.
  const score = Math.round(Math.max(0, (raw / 5) * 100 - r.regulatoryRisk * 4) * 10) / 10;

  let rejectedReason: string | null = null;
  if (contribution < RULES.minContributionCents) rejectedReason = `Contribución ${(contribution / 100).toFixed(2)} € < mínimo ${(RULES.minContributionCents / 100).toFixed(2)} €`;
  else if (r.regulatoryRisk > RULES.maxRegulatoryRisk) rejectedReason = "Riesgo regulatorio demasiado alto";
  else if (freshEvidenceCount(c.evidence, weekOf) < RULES.minFreshEvidence)
    rejectedReason = `Menos de ${RULES.minFreshEvidence} fuentes con fecha de los últimos ${RULES.maxEvidenceAgeDays} días`;

  return { ...c, contributionCents: contribution, score, rejectedReason };
}

export type Recommendation =
  | { action: "keep"; slug: string | null; reason: string }
  | { action: "swap"; slug: string; reason: string };

/**
 * Decide whether to change the main product. Conservative on purpose: changing
 * the store every week wastes ad learning and SEO, so a challenger must clearly win.
 */
export function recommend(scored: ScoredCandidate[], currentSlug: string | null): Recommendation {
  const eligible = scored.filter((s) => !s.rejectedReason).sort((a, b) => b.score - a.score);
  const best = eligible[0];
  if (!best) return { action: "keep", slug: currentSlug, reason: "Ningún candidato cumple las reglas mínimas." };
  const current = scored.find((s) => s.slug === currentSlug || s.productSlug === currentSlug);
  if (!current || current.rejectedReason) {
    return { action: "swap", slug: best.slug, reason: current ? `El actual ya no cumple: ${current.rejectedReason}` : "No hay producto principal evaluado." };
  }
  if (best.slug === current.slug) return { action: "keep", slug: current.slug, reason: "El producto actual sigue siendo el mejor." };
  if (best.score >= current.score * (1 + RULES.swapMargin)) {
    return { action: "swap", slug: best.slug, reason: `${best.name} (${best.score}) supera al actual (${current.score}) en más de un ${RULES.swapMargin * 100} %.` };
  }
  return { action: "keep", slug: current.slug, reason: `El mejor alternativo (${best.name}, ${best.score}) no supera al actual (${current.score}) por suficiente margen.` };
}
