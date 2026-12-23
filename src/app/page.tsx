import type { Metadata } from "next";
import Link from "next/link";
import { getActiveProducts } from "@/server/catalog/queries";
import { formatEur, FREE_SHIPPING_FROM_CENTS } from "@/server/checkout/pricing";
import { getActiveLanding, parseBenefits, parseFaq } from "@/server/storefront/landing";
import { getCurrentStore } from "@/server/storefront/current-store";
import { ShopHome } from "@/components/shop/shop-home";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentStore();
  const landing = await getActiveLanding(site.key);
  if (!landing) return {};
  return { title: { absolute: `${landing.seoTitle} · ${site.name}` }, description: landing.seoDescription };
}

const defaultPromises = [
  { title: "Precio final claro", text: `IVA incluido y envío gratis desde ${formatEur(FREE_SHIPPING_FROM_CENTS)}. Sin descuentos inflados ni cuentas atrás.` },
  { title: "14 días para devolver", text: "Desiste sin dar explicaciones y con garantía legal de 3 años." },
  { title: "Pago seguro", text: "Pagas en la página de la pasarela; no guardamos los datos de tu tarjeta." },
];

/**
 * Home page = landing of the current featured product. The content comes from
 * the active Landing row, so changing the main product needs no code change
 * (admin: /admin/escaparate, or the weekly trend review).
 */
export default async function Home() {
  const site = await getCurrentStore();
  const [landing, products] = await Promise.all([getActiveLanding(site.key), getActiveProducts(site.key)]);
  if (site.layout === "shop") return <ShopHome site={site} landing={landing} products={products} />;
  const promises = [...site.promises, ...defaultPromises].slice(0, 3);
  const product = landing?.product;
  const benefits = parseBenefits(landing?.benefits);
  const faq = parseFaq(landing?.faq);
  const others = products.filter((p) => p.id !== product?.id);

  return (
    <div className="mx-auto max-w-5xl px-4">
      {landing && product ? (
        <section className="py-14 sm:py-20 grid gap-8 sm:grid-cols-2 items-center">
          <div>
            <p className="text-sm font-medium text-accent">{landing.eyebrow}</p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">{landing.headline}</h1>
            <p className="mt-4 text-muted leading-relaxed">{landing.subheadline}</p>
            <div className="mt-6 flex items-center gap-4">
              <Link href={`/productos/${product.slug}`} className="rounded-full bg-accent text-white px-5 py-2.5 text-sm font-medium">
                {landing.ctaLabel}
              </Link>
              {product.variants[0] && <span className="font-semibold">{formatEur(product.variants[0].priceGrossCents)}</span>}
            </div>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-accent-soft grid place-items-center text-sm text-muted text-center p-6">
            Aquí irá una fotografía real del producto en uso (pendiente de muestras del proveedor).
          </div>
        </section>
      ) : (
        <section className="py-14">
          <h1 className="text-3xl font-semibold">{site.tagline}</h1>
          <p className="mt-3 text-muted">No hay producto destacado activo. Actívalo en /admin/escaparate o ejecuta <code>pnpm db:seed</code>.</p>
        </section>
      )}

      {benefits.length > 0 && (
        <section className="grid gap-4 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-xl border border-border bg-white p-5">
              <h2 className="font-medium">{b.title}</h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">{b.text}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {promises.map((r) => (
          <div key={r.title} className="rounded-xl bg-accent-soft/60 p-5">
            <h2 className="font-medium">{r.title}</h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">{r.text}</p>
          </div>
        ))}
      </section>

      {faq.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold">Preguntas sobre este producto</h2>
          <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-white">
            {faq.map((f) => (
              <details key={f.q} className="p-5">
                <summary className="font-medium cursor-pointer">{f.q}</summary>
                <p className="mt-2 text-sm text-muted leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {site.categories.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold">Compra por sección</h2>
          <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3">
            {site.categories.map((c) => {
              const count = products.filter((p) => p.category === c.slug).length;
              return (
                <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className="rounded-xl border border-border bg-white p-4 hover:border-accent">
                  <p className="font-medium">{c.name}</p>
                  <p className="mt-1 text-xs text-muted">{c.description}</p>
                  <p className="mt-2 text-xs text-accent">{count} {count === 1 ? "producto" : "productos"}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {others.length > 0 && site.categories.length === 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold">{site.parentSite ? "Más productos que recomendamos" : "También está funcionando"}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {others.map((p) => (
              <Link key={p.id} href={`/productos/${p.slug}`} className="rounded-xl border border-border bg-white p-5 hover:border-accent">
                <p className="font-medium">{p.name}</p>
                {p.subtitle && <p className="mt-1 text-sm text-muted">{p.subtitle}</p>}
                {p.variants[0] && <p className="mt-3 font-semibold">desde {formatEur(p.variants[0].priceGrossCents)}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-14 rounded-xl border border-border bg-white p-6">
        <h2 className="font-medium">Opiniones</h2>
        <p className="mt-2 text-sm text-muted">Todavía no tenemos opiniones verificadas de clientes. Solo publicaremos reseñas de compras reales.</p>
      </section>
    </div>
  );
}
