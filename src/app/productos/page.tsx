import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getActiveProducts } from "@/server/catalog/queries";
import { getCurrentStore } from "@/server/storefront/current-store";
import { ShopCatalog, type CatalogParams } from "@/components/shop/shop-catalog";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<CatalogParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const site = await getCurrentStore();
  const { categoria } = await searchParams;
  const cat = site.categories.find((c) => c.slug === categoria);
  return cat
    ? { title: cat.name, description: cat.description, alternates: { canonical: `/productos?categoria=${cat.slug}` } }
    : { title: "Catálogo", alternates: { canonical: "/productos" } };
}

export default async function Catalog({ searchParams }: Props) {
  const site = await getCurrentStore();
  const products = await getActiveProducts(site.key);
  const params = await searchParams;
  if (site.layout === "shop") {
    const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => typeof v === "string")) as CatalogParams;
    return <ShopCatalog site={site} products={products} params={clean} />;
  }
  const { categoria } = params;
  const selected = site.categories.find((c) => c.slug === categoria);
  const chip = (active: boolean) => `rounded-full border px-3 py-1 text-sm ${active ? "border-accent bg-accent text-white" : "border-border bg-white"}`;

  // Sections: one per category with products (or only the selected one); uncategorised at the end.
  const sections = site.categories.length
    ? [
        ...site.categories
          .filter((c) => !selected || c.slug === selected.slug)
          .map((c) => ({ key: c.slug, title: c.name, description: c.description, items: products.filter((p) => p.category === c.slug) })),
        ...(!selected ? [{ key: "otros", title: "Otros", description: "", items: products.filter((p) => !site.categories.some((c) => c.slug === p.category)) }] : []),
      ].filter((s) => s.items.length > 0)
    : [{ key: "all", title: "", description: "", items: products }];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{selected?.name ?? "Catálogo"}</h1>
      <p className="mt-2 text-sm text-muted">{selected?.description ?? site.catalogIntro}</p>
      {site.categories.length > 0 && (
        <nav className="mt-5 flex flex-wrap gap-2" aria-label="Categorías">
          <Link href="/productos" className={chip(!selected)}>Todo</Link>
          {site.categories.map((c) => (
            <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className={chip(c.slug === selected?.slug)}>{c.name}</Link>
          ))}
        </nav>
      )}
      {sections.map((s) => (
        <section key={s.key} className="mt-8">
          {s.title && !selected && <h2 className="text-lg font-semibold">{s.title}</h2>}
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {s.items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
      {sections.length === 0 && <p className="mt-6 text-muted text-sm">No hay productos en esta sección todavía.</p>}
    </div>
  );
}
