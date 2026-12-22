import type { Metadata } from "next";
import Link from "next/link";
import { getActiveProducts } from "@/server/catalog/queries";
import { formatEur } from "@/server/checkout/pricing";
import { getCurrentStore } from "@/server/storefront/current-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Catálogo", alternates: { canonical: "/productos" } };

export default async function Catalog() {
  const site = await getCurrentStore();
  const products = await getActiveProducts(site.key);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Catálogo</h1>
      <p className="mt-2 text-sm text-muted">{site.catalogIntro}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {products.map((p) => (
          <Link key={p.id} href={`/productos/${p.slug}`} className="rounded-xl border border-border bg-white p-5 hover:border-accent">
            <p className="font-medium">{p.name}</p>
            {p.subtitle && <p className="mt-1 text-sm text-muted">{p.subtitle}</p>}
            {p.variants[0] && <p className="mt-3 font-semibold">desde {formatEur(p.variants[0].priceGrossCents)}</p>}
          </Link>
        ))}
        {products.length === 0 && <p className="text-muted text-sm">Catálogo vacío.</p>}
      </div>
    </div>
  );
}
