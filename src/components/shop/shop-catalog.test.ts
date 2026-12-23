import { describe, expect, it } from "vitest";
import { filterCatalog } from "./shop-catalog";

const p = (slug: string, brand: string, category: string, euros: number, stock = 5, specs: { k: string; v: string }[] = []) => ({
  id: slug, slug, name: slug.replace(/-/g, " "), brand, subtitle: null, category, specs,
  variants: [{ id: `v-${slug}`, priceGrossCents: euros * 100, stock }],
});

const products = [
  p("portatil-a", "Acer", "portatiles", 549, 0),
  p("portatil-b", "Lenovo", "portatiles", 729, 5, [{ k: "Procesador", v: "AMD Ryzen 7" }]),
  p("monitor-c", "LG", "monitores", 99),
  p("raton-d", "Logitech", "perifericos", 32),
];

describe("filterCatalog", () => {
  it("filters by category, brand and price range, and lists brands of the category", () => {
    const r = filterCatalog(products, { categoria: "portatiles", precio: "400-800" });
    expect(r.items.map((x) => x.slug)).toEqual(["portatil-b", "portatil-a"]); // in stock first
    expect(r.brands).toEqual(["Acer", "Lenovo"]);
    expect(filterCatalog(products, { categoria: "portatiles", marca: "Acer" }).items).toHaveLength(1);
  });
  it("searches name, brand and specs without caring about accents or case", () => {
    expect(filterCatalog(products, { q: "RYZEN" }).items.map((x) => x.slug)).toEqual(["portatil-b"]);
    expect(filterCatalog(products, { q: "logítech" }).items.map((x) => x.slug)).toEqual(["raton-d"]);
  });
  it("sorts by price", () => {
    expect(filterCatalog(products, { orden: "precio-asc" }).items[0].slug).toBe("raton-d");
    expect(filterCatalog(products, { orden: "precio-desc" }).items[0].slug).toBe("portatil-b");
  });
});
