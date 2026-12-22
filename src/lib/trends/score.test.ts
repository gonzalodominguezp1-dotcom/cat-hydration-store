import { describe, expect, it } from "vitest";
import { recommend, scoreCandidate, type CandidateInput } from "./score";

const ev = (date: string) => ({ source: "Test", url: "https://example.com", date, metric: "1.000 pedidos" });
const base = (over: Partial<CandidateInput> = {}): CandidateInput => ({
  slug: "a",
  name: "A",
  category: "x",
  estPriceCents: 3990,
  estCostCents: 1300,
  estShippingCents: 450,
  ratings: { demand: 4, momentum: 4, euSupply: 3, regulatoryRisk: 1, competition: 3, returnRisk: 1 },
  evidence: [ev("2026-12-16"), ev("2026-12-01")],
  ...over,
});

describe("scoreCandidate", () => {
  it("scores an eligible product", () => {
    const s = scoreCandidate(base(), "2026-12-22");
    expect(s.rejectedReason).toBeNull();
    expect(s.score).toBeGreaterThan(50);
    expect(s.contributionCents).toBeGreaterThan(800);
  });

  it("rejects thin margins, high regulatory risk and stale evidence", () => {
    expect(scoreCandidate(base({ estCostCents: 2500 }), "2026-12-22").rejectedReason).toMatch(/Contribución/);
    expect(scoreCandidate(base({ ratings: { ...base().ratings, regulatoryRisk: 4 } }), "2026-12-22").rejectedReason).toMatch(/regulatorio/);
    expect(scoreCandidate(base({ evidence: [ev("2026-01-01"), ev("2026-12-20")] }), "2026-12-22").rejectedReason).toMatch(/fuentes/);
  });

  it("penalises regulatory risk", () => {
    const low = scoreCandidate(base(), "2026-12-22").score;
    const high = scoreCandidate(base({ ratings: { ...base().ratings, regulatoryRisk: 3 } }), "2026-12-22").score;
    expect(high).toBeLessThan(low);
  });
});

describe("recommend", () => {
  const w = "2026-12-22";
  it("keeps the current product unless a challenger clearly wins", () => {
    const cur = scoreCandidate(base({ slug: "cur" }), w);
    const close = scoreCandidate(base({ slug: "alt", ratings: { ...base().ratings, demand: 4.3 } }), w);
    expect(recommend([cur, close], "cur").action).toBe("keep");
    const strong = scoreCandidate(base({ slug: "alt", ratings: { demand: 5, momentum: 5, euSupply: 5, regulatoryRisk: 0, competition: 1, returnRisk: 0 } }), w);
    expect(recommend([cur, strong], "cur")).toMatchObject({ action: "swap", slug: "alt" });
  });

  it("swaps when the current product no longer qualifies", () => {
    const cur = scoreCandidate(base({ slug: "cur", estCostCents: 3000 }), w);
    const alt = scoreCandidate(base({ slug: "alt" }), w);
    expect(recommend([cur, alt], "cur")).toMatchObject({ action: "swap", slug: "alt" });
  });

  it("matches the current product by store slug too", () => {
    const cur = scoreCandidate(base({ slug: "cur", productSlug: "tienda-cur" }), w);
    expect(recommend([cur], "tienda-cur").action).toBe("keep");
  });
});
