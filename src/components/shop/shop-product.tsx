import Link from "next/link";
import type { StoreConfig } from "@/lib/stores";
import { parseSpecs } from "@/lib/specs";
import { formatEur, FREE_SHIPPING_FROM_CENTS } from "@/server/checkout/pricing";
import { BuyBox } from "./buy-box";
import { ProductVisual } from "./product-visual";
import { ShopProductCard, StockLine, type ShopCardProduct } from "./product-card";
import { Icon } from "./icons";

type Product = ShopCardProduct & {
  category: string | null;
  description: string;
  manufacturerName: string | null;
  manufacturerAddress: string | null;
  manufacturerContact: string | null;
  euResponsiblePerson: string | null;
  safetyInformation: string | null;
  variants: (ShopCardProduct["variants"][number] & { sku: string })[];
};

export function ShopProduct({ site, product, related }: { site: StoreConfig; product: Product; related: (ShopCardProduct & { category: string | null })[] }) {
  const category = site.categories.find((c) => c.slug === product.category);
  const specs = parseSpecs(product.specs);
  const v = product.variants[0];
  const inStock = (v?.stock ?? 0) > 0;
  const service = site.localService && product.category && site.localService.categories.includes(product.category) ? site.localService : null;
  const wa = service ? `https://wa.me/${service.whatsapp}?text=${encodeURIComponent(`Hola, me interesa ${product.name} con instalación. Vivo en: `)}` : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="text-xs text-ink-500" aria-label="Ruta">
        <Link href="/" className="hover:text-ink-900">Inicio</Link><span className="mx-1.5">/</span>
        <Link href="/productos" className="hover:text-ink-900">Catálogo</Link>
        {category && <><span className="mx-1.5">/</span><Link href={`/productos?categoria=${category.slug}`} className="hover:text-ink-900">{category.name}</Link></>}
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="rounded-xl bg-white p-3">
          <ProductVisual icon={category?.icon} brand={product.brand} size="large" />
        </div>

        <div>
          {product.brand && <Link href={`/productos?marca=${encodeURIComponent(product.brand)}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline">{product.brand}</Link>}
          <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight sm:text-[28px]">{product.name}</h1>
          {product.subtitle && <p className="mt-2 text-ink-500">{product.subtitle}</p>}
          {v && <p className="mt-1 text-xs text-ink-500">Ref. {v.sku}</p>}

          {specs.length > 0 && (
            <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
              {specs.slice(0, 4).map((s) => (
                <li key={s.k} className="rounded-md bg-white px-3 py-2">
                  <span className="block text-[11px] uppercase tracking-wide text-ink-500">{s.k}</span>
                  <span className="font-medium text-ink-900">{s.v}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 rounded-lg bg-white p-5 ring-1 ring-ink-100">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="num text-[34px] font-semibold leading-none">{v ? formatEur(v.priceGrossCents) : "—"}</p>
                <p className="mt-1 text-xs text-ink-500">IVA incluido · Envío gratis desde {formatEur(FREE_SHIPPING_FROM_CENTS)}</p>
              </div>
              <StockLine stock={v?.stock ?? 0} />
            </div>
            <div className="mt-5"><BuyBox variantId={v?.id} inStock={inStock} /></div>
            <ul className="mt-5 space-y-2 border-t border-ink-100 pt-4 text-sm text-ink-700">
              <li className="flex items-center gap-2"><Icon name="truck" className="h-4 w-4 text-ink-500" /> Envío en 24/48 h a la península</li>
              <li className="flex items-center gap-2"><Icon name="shield" className="h-4 w-4 text-ink-500" /> 3 años de garantía, gestionada por nosotros</li>
              <li className="flex items-center gap-2"><Icon name="return" className="h-4 w-4 text-ink-500" /> 14 días para devolverlo</li>
            </ul>
          </div>

          {service && wa && (
            <div className="mt-4 flex items-start gap-4 rounded-lg bg-navy-800 p-5 text-white">
              <Icon name="wrench" className="mt-0.5 h-6 w-6 shrink-0 text-highlight" />
              <div className="text-sm">
                <p className="font-semibold">{service.title}</p>
                <p className="mt-1 text-white/75">{service.text}</p>
                <a href={wa} target="_blank" rel="noreferrer" className="mt-3 inline-flex h-9 items-center rounded-md bg-highlight px-3 font-semibold text-navy-950 hover:brightness-95">Pedir precio con instalación</a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 grid gap-10 rounded-xl bg-white p-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:p-8">
        <section>
          <h2 className="text-lg font-semibold">Características</h2>
          {specs.length > 0 ? (
            <table className="mt-3 w-full text-sm">
              <tbody className="divide-y divide-ink-100 border-y border-ink-100">
                {specs.map((s) => (
                  <tr key={s.k}><th className="w-2/5 py-2.5 pr-4 text-left font-normal text-ink-500">{s.k}</th><td className="py-2.5 font-medium">{s.v}</td></tr>
                ))}
              </tbody>
            </table>
          ) : null}
          <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-ink-700">{product.description}</div>
        </section>
        <section className="text-sm">
          <h2 className="text-lg font-semibold">Seguridad del producto</h2>
          <dl className="mt-3 divide-y divide-ink-100 border-y border-ink-100">
            {[
              ["Fabricante", product.manufacturerName],
              ["Dirección", product.manufacturerAddress],
              ["Contacto", product.manufacturerContact],
              ["Responsable en la UE", product.euResponsiblePerson],
              ["Advertencias", product.safetyInformation],
            ].map(([k, val]) => (
              <div key={k} className="grid grid-cols-[2fr_3fr] gap-4 py-2.5">
                <dt className="text-ink-500">{k}</dt>
                <dd className="whitespace-pre-line">{val ?? "Pendiente de la ficha del mayorista"}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="border-b border-ink-200 pb-3 text-xl font-semibold tracking-tight">También en {category?.name ?? "la tienda"}</h2>
          <div className="scrollbar-none -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-5">
            {related.slice(0, 5).map((p) => <div key={p.id} className="flex w-[46%] shrink-0 snap-start md:w-auto"><ShopProductCard p={p} icon={category?.icon} /></div>)}
          </div>
        </section>
      )}
    </div>
  );
}
