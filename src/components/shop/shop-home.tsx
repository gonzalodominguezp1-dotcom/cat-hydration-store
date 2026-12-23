import Link from "next/link";
import type { StoreConfig } from "@/lib/stores";
import { formatEur } from "@/server/checkout/pricing";
import { ProductVisual } from "./product-visual";
import { ShopProductCard, type ShopCardProduct } from "./product-card";
import { ServiceStrip } from "./shop-chrome";
import { Icon } from "./icons";

type Landing = { eyebrow: string; headline: string; subheadline: string; ctaLabel: string; product: ShopCardProduct & { category: string | null } } | null;
type P = ShopCardProduct & { category: string | null; createdAt: Date };

function Rail({ title, href, items, site }: { title: string; href: string; items: P[]; site: StoreConfig }) {
  if (items.length === 0) return null;
  const icon = (cat: string | null) => site.categories.find((c) => c.slug === cat)?.icon;
  return (
    <section className="mt-12">
      <div className="flex items-end justify-between gap-4 border-b border-ink-100 pb-3">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <Link href={href} className="text-sm font-medium text-accent hover:underline">Ver todo</Link>
      </div>
      <div className="scrollbar-none -mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-5">
        {items.slice(0, 5).map((p) => <div key={p.id} className="flex w-[46%] shrink-0 snap-start md:w-auto"><ShopProductCard p={p} icon={icon(p.category)} /></div>)}
      </div>
    </section>
  );
}

export function ShopHome({ site, landing, products }: { site: StoreConfig; landing: Landing; products: P[] }) {
  const byCat = (slug: string) => products.filter((p) => p.category === slug && (p.variants[0]?.stock ?? 0) > 0);
  const featuredSlugs = new Set(["lenovo-ideapad-slim-3-15-ryzen7", "asturtech-pc-oficina-ryzen5", "lg-24mr400-24-ips", "epson-ecotank-et-2870", "logitech-mk270-combo", "acer-aspire-go-15-ryzen5-7430u"]);
  const featured = products.filter((p) => featuredSlugs.has(p.slug) && p.slug !== landing?.product.slug);
  const brands = [...new Set(products.map((p) => p.brand).filter((b): b is string => !!b && b !== "AsturTech"))].sort();
  const lp = landing?.product;
  const wa = site.localService ? `https://wa.me/${site.localService.whatsapp}?text=${encodeURIComponent(`Hola, quiero ${lp?.name ?? "un producto"} con instalación. Vivo en: `)}` : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <div className="grid gap-4 lg:grid-cols-3">
        {landing && lp ? (
          <section className="relative overflow-hidden rounded-xl bg-ink-900 text-white lg:col-span-2">
            <div className="grid h-full gap-6 p-6 sm:grid-cols-[1.15fr_1fr] sm:p-8">
              <div className="flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">{landing.eyebrow}</p>
                <h1 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-tight sm:text-[34px]">{landing.headline}</h1>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{landing.subheadline}</p>
                <div className="mt-auto pt-6">
                  <p className="text-xs text-white/60">{lp.name}</p>
                  {lp.variants[0] && <p className="num text-3xl font-semibold">{formatEur(lp.variants[0].priceGrossCents)}</p>}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`/productos/${lp.slug}`} className="inline-flex h-10 items-center rounded-md bg-white px-4 text-sm font-semibold text-ink-900 hover:bg-ink-100">{landing.ctaLabel}</Link>
                    {wa && <a href={wa} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-md border border-white/30 px-4 text-sm font-medium hover:bg-white/10">Lo quiero instalado</a>}
                  </div>
                </div>
              </div>
              <div className="hidden self-center sm:block">
                <div className="rounded-lg bg-white p-2"><ProductVisual icon="wifi" brand={lp.brand} /></div>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-xl bg-ink-900 p-8 text-white lg:col-span-2">
            <h1 className="text-3xl font-semibold">{site.tagline}</h1>
          </section>
        )}
        <div className="grid gap-4">
          <Link href="/productos?categoria=sobremesa" className="group flex flex-col justify-between rounded-xl bg-accent-soft p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Montado en Villaviciosa</p>
              <p className="mt-2 text-lg font-semibold leading-snug">Ordenadores montados y probados en nuestro taller</p>
              <p className="mt-1 text-sm text-ink-500">Con Windows instalado, actualizados y listos para enchufar.</p>
            </div>
            <span className="mt-4 text-sm font-medium text-accent group-hover:underline">Ver ordenadores →</span>
          </Link>
          {site.parentSite && (
            <a href={site.parentSite.url} className="group flex flex-col justify-between rounded-xl border border-ink-100 p-6 hover:border-ink-300">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Servicio técnico</p>
                <p className="mt-2 text-lg font-semibold leading-snug">¿Tu ordenador va lento o no arranca?</p>
                <p className="mt-1 text-sm text-ink-500">Diagnóstico por 20 €, en casa o en remoto. A veces no hace falta comprar nada.</p>
              </div>
              <span className="mt-4 text-sm font-medium text-accent group-hover:underline">Pedir cita →</span>
            </a>
          )}
        </div>
      </div>

      <div className="mt-6"><ServiceStrip site={site} /></div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Categorías</h2>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {site.categories.map((c) => (
            <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className="group flex flex-col items-center gap-2 rounded-lg border border-ink-100 px-2 py-4 text-center hover:border-accent">
              <Icon name={c.icon ?? "box"} className="h-8 w-8 text-ink-700 group-hover:text-accent" strokeWidth={1.25} />
              <span className="text-[13px] font-medium leading-tight">{c.name}</span>
            </Link>
          ))}
          <Link href="/productos" className="flex flex-col items-center justify-center gap-1 rounded-lg bg-ink-50 px-2 py-4 text-center text-[13px] font-medium text-ink-700 hover:bg-ink-100">
            Ver todo el catálogo
            <span className="num text-xs font-normal text-ink-500">{products.length} productos</span>
          </Link>
        </div>
      </section>

      <Rail title="Recomendados por el taller" href="/productos" items={featured} site={site} />
      <Rail title="Portátiles" href="/productos?categoria=portatiles" items={byCat("portatiles")} site={site} />
      <Rail title="Monitores" href="/productos?categoria=monitores" items={byCat("monitores")} site={site} />
      <Rail title="Redes y Wi-Fi" href="/productos?categoria=redes-wifi" items={byCat("redes-wifi")} site={site} />

      <section className="mt-14 grid gap-8 rounded-xl border border-ink-100 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Una tienda con taller detrás</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            Somos el servicio técnico de Villaviciosa. Vendemos lo mismo que instalaríamos en casa de un cliente y, si algo falla,
            hablas con quien lo eligió. Sin bots y sin centralitas.
          </p>
        </div>
        <ul className="grid gap-3 text-sm sm:grid-cols-2">
          {[
            ["Te ayudamos a elegir", "Llama o escribe por WhatsApp y te decimos qué te hace falta (y qué no)."],
            ["Instalación en Asturias", "Wi-Fi, impresoras, ordenadores nuevos y pasar tus datos del viejo."],
            ["Precio final", "IVA incluido y gastos de envío visibles antes de pagar."],
            ["Garantía de 3 años", "Gestionamos nosotros la garantía, sin que tengas que pelearte con el fabricante."],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
              <span><span className="font-medium text-ink-900">{t}.</span> <span className="text-ink-500">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {brands.length > 0 && (
        <section className="mt-12 border-t border-ink-100 pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Marcas</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {brands.map((b) => (
              <Link key={b} href={`/productos?marca=${encodeURIComponent(b)}`} className="text-lg font-semibold tracking-tight text-ink-300 hover:text-ink-900">{b}</Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
