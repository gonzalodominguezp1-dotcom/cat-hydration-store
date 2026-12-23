import { beforeEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { db } from "@/server/db";
import { reviewFileSchema, type ReviewFile } from "@/lib/trends/score";
import { runTrendReview } from "@/server/trends/review-service";
import { activateLanding, getActiveLanding } from "@/server/storefront/landing";
import { resetDb } from "./helpers";

beforeEach(resetDb);

async function landingFor(slug: string, storeKey = "novaly") {
  const product = await db.product.create({ data: { slug, name: slug, description: "x", storeKey } });
  return db.landing.create({
    data: { key: slug, storeKey, productId: product.id, eyebrow: "e", headline: "h", subheadline: "s", benefits: [], faq: [], seoTitle: "t", seoDescription: "d" },
  });
}

const realFile = (): ReviewFile =>
  reviewFileSchema.parse(JSON.parse(readFileSync(path.join(__dirname, "../data/trend-reviews/2026-12-22.json"), "utf8")));

describe("landing rotation", () => {
  it("keeps exactly one active landing", async () => {
    const a = await landingFor("a");
    const b = await landingFor("b");
    await activateLanding(a.id);
    await activateLanding(b.id);
    expect(await db.landing.count({ where: { active: true } })).toBe(1);
    expect((await getActiveLanding("novaly"))?.product.slug).toBe("b");
  });

  it("keeps one active landing per store without touching the other stores", async () => {
    const a = await landingFor("a");
    const wifi = await landingFor("wifi", "asturtech");
    const ssd = await landingFor("ssd", "asturtech");
    const pruner = await landingFor("tijera", "prauverde");
    await activateLanding(a.id);
    await activateLanding(wifi.id);
    await activateLanding(pruner.id);
    await activateLanding(ssd.id);
    expect(await db.landing.count({ where: { active: true } })).toBe(3);
    expect((await getActiveLanding("novaly"))?.id).toBe(a.id);
    expect((await getActiveLanding("asturtech"))?.id).toBe(ssd.id);
    expect((await getActiveLanding("prauverde"))?.id).toBe(pruner.id);
  });
});

describe("weekly trend review", () => {
  it("stores the real 2026-12-22 review and recommends an eligible product", async () => {
    const res = await runTrendReview(realFile());
    expect(res.recommendation.action).toBe("swap"); // no landing active yet
    expect(res.recommendation.slug).toBe("masajeador-cervical-calor");
    expect(res.scored.find((s) => s.slug === "batidora-portatil")?.rejectedReason).toMatch(/Contribución/);
    expect(res.scored.find((s) => s.slug === "mascarilla-led-facial")?.rejectedReason).toMatch(/regulatorio/);
    expect(await db.trendReviewEntry.count()).toBe(6);
    expect(res.swapped).toBe(false);
    expect(res.report).toContain("Fuentes");
  });

  it("is idempotent per week and only auto-swaps when enabled and a landing exists", async () => {
    const board = await landingFor("tabla-flexiones-plegable");
    await activateLanding(board.id);
    const massager = await landingFor("masajeador-cervical-calor");
    const file = realFile();
    // Make the massager a clear winner.
    file.candidates[0].ratings = { demand: 5, momentum: 5, euSupply: 5, regulatoryRisk: 0, competition: 1, returnRisk: 0 };
    const dry = await runTrendReview(file);
    expect(dry.recommendation.action).toBe("swap");
    expect((await getActiveLanding("novaly"))?.id).toBe(board.id);
    const live = await runTrendReview(file, { autoSwap: true });
    expect(live.swapped).toBe(true);
    expect((await getActiveLanding("novaly"))?.id).toBe(massager.id);
    expect(await db.trendReview.count()).toBe(1);
    expect((await db.trendCandidate.findUniqueOrThrow({ where: { slug: "masajeador-cervical-calor" } })).status).toBe("ACTIVE");
  });
});
