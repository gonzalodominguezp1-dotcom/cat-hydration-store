import { db } from "@/server/db";
import { formatEur } from "@/server/checkout/pricing";
import { parseBenefits, parseFaq } from "@/server/storefront/landing";
import { activateLandingAction, saveLandingAction } from "../../actions";
import { STORES } from "@/lib/stores";
import { StoreTabs, pickAdminStore } from "@/components/admin/store-tabs";

const input = "w-full rounded border border-border px-2 py-1.5 text-sm";

export default async function StorefrontAdmin({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const store = STORES[pickAdminStore((await searchParams).store, "novaly")];
  const counts = Object.fromEntries((await db.landing.groupBy({ by: ["storeKey"], _count: true })).map((g) => [g.storeKey, g._count]));
  const landings = await db.landing.findMany({
    where: { storeKey: store.key },
    include: { product: { include: { variants: { orderBy: { priceGrossCents: "asc" }, take: 1 } } } },
    orderBy: [{ active: "desc" }, { updatedAt: "desc" }],
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold">Escaparate: producto principal de {store.name}</h1>
        <p className="mt-1 text-sm text-muted">Cada tienda muestra su landing activa en portada ({store.url}). Activar otra cambia el producto principal de esa tienda al instante (y se puede deshacer).</p>
        <div className="mt-3"><StoreTabs path="/admin/escaparate" current={store.key} counts={counts} /></div>
      </div>
      {landings.map((l) => (
        <section key={l.id} className={`rounded-xl border bg-white p-5 ${l.active ? "border-accent" : "border-border"}`}>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-medium">{l.product.name}</h2>
            {l.product.variants[0] && <span className="text-sm text-muted">{formatEur(l.product.variants[0].priceGrossCents)}</span>}
            {l.active ? (
              <span className="rounded bg-green-100 px-2 py-0.5 text-xs">ACTIVA desde {l.activatedAt?.toISOString().slice(0, 10)}</span>
            ) : (
              <form action={activateLandingAction} className="ml-auto">
                <input type="hidden" name="landingId" value={l.id} />
                <button className="rounded-full bg-accent text-white px-3 py-1 text-sm">Hacer producto principal</button>
              </form>
            )}
          </div>
          <details className="mt-3" open={l.active}>
            <summary className="cursor-pointer text-sm text-muted">Editar textos de la landing</summary>
            <form action={saveLandingAction} className="mt-3 grid gap-3 text-sm">
              <input type="hidden" name="id" value={l.id} />
              <label>Antetítulo<input name="eyebrow" defaultValue={l.eyebrow} className={input} /></label>
              <label>Titular<input name="headline" defaultValue={l.headline} className={input} /></label>
              <label>Subtítulo<textarea name="subheadline" defaultValue={l.subheadline} rows={2} className={input} /></label>
              <label>Texto del botón<input name="ctaLabel" defaultValue={l.ctaLabel} className={input} /></label>
              <label>Ventajas (una por línea: Título | Texto)
                <textarea name="benefits" rows={4} className={input} defaultValue={parseBenefits(l.benefits).map((b) => `${b.title} | ${b.text}`).join("\n")} />
              </label>
              <label>Preguntas (una por línea: Pregunta | Respuesta)
                <textarea name="faq" rows={4} className={input} defaultValue={parseFaq(l.faq).map((f) => `${f.q} | ${f.a}`).join("\n")} />
              </label>
              <label>Título SEO<input name="seoTitle" defaultValue={l.seoTitle} className={input} /></label>
              <label>Descripción SEO<input name="seoDescription" defaultValue={l.seoDescription} className={input} /></label>
              <button className="justify-self-start rounded-full border border-border px-4 py-1.5">Guardar</button>
            </form>
          </details>
        </section>
      ))}
      {landings.length === 0 && <p className="text-sm text-muted">No hay landings en esta tienda. Ejecuta <code>pnpm db:seed</code>.</p>}
    </div>
  );
}
