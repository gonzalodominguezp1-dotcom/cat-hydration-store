import Link from "next/link";
import type { StoreConfig } from "@/lib/stores";
import { parseSpecs } from "@/lib/specs";
import { ShopProductCard, type ShopCardProduct } from "./product-card";

type P = ShopCardProduct & { category: string | null };

export type CatalogParams = { categoria?: string; marca?: string; precio?: string; orden?: string; q?: string };

const PRICE_RANGES = [
  { key: "0-50", label: "Hasta 50 €", min: 0, max: 50 },
  { key: "50-150", label: "50 – 150 €", min: 50, max: 150 },
  { key: "150-400", label: "150 – 400 €", min: 150, max: 400 },
  { key: "400-800", label: "400 – 800 €", min: 400, max: 800 },
  { key: "800-", label: "Más de 800 €", min: 800, max: Infinity },
];

const SORTS = [
  { key: "", label: "Destacados" },
  { key: "precio-asc", label: "Precio más bajo" },
  { key: "precio-desc", label: "Precio más alto" },
];

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/** Pure filter/sort so it can be unit-tested. */
export function filterCatalog(products: P[], params: CatalogParams) {
  const price = (p: P) => (p.variants[0]?.priceGrossCents ?? 0) / 100;
  const terms = params.q ? normalize(params.q).split(/\s+/).filter(Boolean) : [];
  let base = products;
  if (params.categoria) base = base.filter((p) => p.category === params.categoria);
  if (terms.length) {
    base = base.filter((p) => {
      const hay = normalize([p.name, p.brand ?? "", p.subtitle ?? "", ...parseSpecs(p.specs).map((s) => s.v)].join(" "));
      return terms.every((t) => hay.includes(t));
    });
  }
  // Facets are computed before brand/price filters so the user can switch between them.
  const brands = [...new Set(base.map((p) => p.brand).filter((b): b is string => !!b))].sort();
  let items = base;
  if (params.marca) items = items.filter((p) => p.brand === params.marca);
  const range = PRICE_RANGES.find((r) => r.key === params.precio);
  if (range) items = items.filter((p) => price(p) >= range.min && price(p) < range.max);
  const inStock = (p: P) => ((p.variants[0]?.stock ?? 0) > 0 ? 0 : 1);
  if (params.orden === "precio-asc") items = [...items].sort((a, b) => price(a) - price(b));
  else if (params.orden === "precio-desc") items = [...items].sort((a, b) => price(b) - price(a));
  else items = [...items].sort((a, b) => inStock(a) - inStock(b));
  return { items, brands, baseCount: base.length };
}

export function ShopCatalog({ site, products, params }: { site: StoreConfig; products: P[]; params: CatalogParams }) {
  const category = site.categories.find((c) => c.slug === params.categoria);
  const { items, brands } = filterCatalog(products, params);
  const href = (patch: Partial<CatalogParams>) => {
    const next = { ...params, ...patch };
    const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]);
    const s = qs.toString();
    return s ? `/productos?${s}` : "/productos";
  };
  const icon = (cat: string | null) => site.categories.find((c) => c.slug === cat)?.icon;
  const countIn = (slug: string) => products.filter((p) => p.category === slug).length;
  const title = params.q ? `Resultados para «${params.q}»` : (category?.name ?? "Todo el catálogo");
  const filterLink = (active: boolean) => `flex items-center justify-between rounded px-2 py-1.5 ${active ? "bg-accent-soft font-medium text-accent" : "text-ink-700 hover:bg-ink-50"}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="text-xs text-ink-500" aria-label="Ruta">
        <Link href="/" className="hover:text-ink-900">Inicio</Link>
        <span className="mx-1.5">/</span>
        {category ? <><Link href="/productos" className="hover:text-ink-900">Catálogo</Link><span className="mx-1.5">/</span><span className="text-ink-900">{category.name}</span></> : <span className="text-ink-900">Catálogo</span>}
      </nav>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-ink-500">{category?.description ?? site.catalogIntro}</p>
        </div>
        <div className="scrollbar-none flex max-w-full items-center gap-1 overflow-x-auto text-sm">
          <span className="mr-1 shrink-0 text-ink-500">Ordenar:</span>
          {SORTS.map((s) => (
            <Link key={s.key} href={href({ orden: s.key || undefined })} className={`shrink-0 rounded px-2 py-1 ${(params.orden ?? "") === s.key ? "bg-navy-900 text-white" : "text-ink-700 hover:bg-white"}`}>{s.label}</Link>
          ))}
        </div>
      </div>

      <div className="mt-4 lg:hidden">
        <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 text-sm">
          <Link href={href({ categoria: undefined, marca: undefined })} className={`shrink-0 rounded-md border px-3 py-1.5 ${!params.categoria ? "border-navy-900 bg-navy-900 text-white" : "border-ink-200 bg-white"}`}>Todo</Link>
          {site.categories.map((c) => (
            <Link key={c.slug} href={href({ categoria: c.slug, marca: undefined })} className={`shrink-0 rounded-md border px-3 py-1.5 ${params.categoria === c.slug ? "border-navy-900 bg-navy-900 text-white" : "border-ink-200 bg-white"}`}>{c.name}</Link>
          ))}
        </div>
        <details className="mt-3 rounded-md border border-ink-200 bg-white text-sm">
          <summary className="cursor-pointer px-3 py-2 font-medium">Filtrar por marca y precio{params.marca || params.precio ? " (activos)" : ""}</summary>
          <div className="grid grid-cols-2 gap-4 border-t border-ink-100 p-3">
            {brands.length > 1 && (
              <ul className="space-y-0.5">
                <li><Link href={href({ marca: undefined })} className={filterLink(!params.marca)}>Todas las marcas</Link></li>
                {brands.map((b) => <li key={b}><Link href={href({ marca: b })} className={filterLink(params.marca === b)}>{b}</Link></li>)}
              </ul>
            )}
            <ul className="space-y-0.5">
              <li><Link href={href({ precio: undefined })} className={filterLink(!params.precio)}>Cualquier precio</Link></li>
              {PRICE_RANGES.map((r) => <li key={r.key}><Link href={href({ precio: r.key })} className={filterLink(params.precio === r.key)}>{r.label}</Link></li>)}
            </ul>
          </div>
        </details>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden space-y-6 self-start rounded-xl bg-white p-4 text-sm lg:block">
          <details open>
            <summary className="cursor-pointer list-none font-semibold text-ink-900 lg:cursor-default">Categorías</summary>
            <ul className="mt-2 space-y-0.5">
              <li><Link href={href({ categoria: undefined, marca: undefined })} className={filterLink(!params.categoria)}>Todo <span className="num text-xs text-ink-500">{products.length}</span></Link></li>
              {site.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={href({ categoria: c.slug, marca: undefined })} className={filterLink(params.categoria === c.slug)}>{c.name} <span className="num text-xs text-ink-500">{countIn(c.slug)}</span></Link>
                </li>
              ))}
            </ul>
          </details>
          {brands.length > 1 && (
            <div>
              <p className="font-semibold text-ink-900">Marca</p>
              <ul className="mt-2 space-y-0.5">
                <li><Link href={href({ marca: undefined })} className={filterLink(!params.marca)}>Todas</Link></li>
                {brands.map((b) => <li key={b}><Link href={href({ marca: b })} className={filterLink(params.marca === b)}>{b}</Link></li>)}
              </ul>
            </div>
          )}
          <div>
            <p className="font-semibold text-ink-900">Precio</p>
            <ul className="mt-2 space-y-0.5">
              <li><Link href={href({ precio: undefined })} className={filterLink(!params.precio)}>Cualquiera</Link></li>
              {PRICE_RANGES.map((r) => <li key={r.key}><Link href={href({ precio: r.key })} className={filterLink(params.precio === r.key)}>{r.label}</Link></li>)}
            </ul>
          </div>
        </aside>

        <div>
          <p className="num mb-3 text-sm text-ink-500">{items.length} {items.length === 1 ? "producto" : "productos"}</p>
          {items.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {items.map((p) => <ShopProductCard key={p.id} p={p} icon={icon(p.category)} />)}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-ink-300 bg-white p-10 text-center">
              <p className="font-medium">No hay productos con esos filtros.</p>
              <p className="mt-1 text-sm text-ink-500">Prueba otra búsqueda o <Link href="/productos" className="text-accent underline">mira todo el catálogo</Link>. Si buscas algo concreto, llámanos: también traemos bajo pedido.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
