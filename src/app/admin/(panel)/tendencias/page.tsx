import { db } from "@/server/db";
import { formatEur } from "@/server/checkout/pricing";
import { evidenceSchema } from "@/lib/trends/score";
import { z } from "zod";
import { activateLandingAction, setTrendStatusAction } from "../../actions";
import { STORES } from "@/lib/stores";
import { StoreTabs, pickAdminStore } from "@/components/admin/store-tabs";

const STATUS_LABEL = { PROPOSED: "Propuesto", APPROVED: "Aprobado", REJECTED: "Descartado", ACTIVE: "Principal", RETIRED: "Retirado" } as const;

export default async function TrendsAdmin({ searchParams }: { searchParams: Promise<{ store?: string }> }) {
  const storeKey = pickAdminStore((await searchParams).store, "novaly");
  const tabs = <div className="mb-4"><StoreTabs path="/admin/tendencias" current={storeKey} /></div>;
  const review = await db.trendReview.findFirst({
    where: { storeKey },
    orderBy: { weekOf: "desc" },
    include: { entries: { include: { candidate: true }, orderBy: { score: "desc" } } },
  });
  const history = await db.trendReview.findMany({ where: { storeKey }, orderBy: { weekOf: "desc" }, take: 10, select: { id: true, weekOf: true, recommendedSlug: true } });
  if (!review) {
    return <div>{tabs}<p className="text-sm text-muted">Aún no hay revisiones para {STORES[storeKey].name}. Ejecuta <code>pnpm trends:review data/trend-reviews/{storeKey === "novaly" ? "" : `${storeKey}/`}AAAA-MM-DD.json</code>.</p></div>;
  }
  const landings = await db.landing.findMany({ where: { storeKey }, select: { id: true, active: true, product: { select: { slug: true } } } });
  const landingBySlug = new Map(landings.map((l) => [l.product.slug, l]));

  return (
    <div className="space-y-6">
      <div>
        {tabs}
        <h1 className="text-lg font-semibold">Revisión de tendencias de {STORES[storeKey].name} · semana del {review.weekOf.toISOString().slice(0, 10)}</h1>
        <p className="mt-2 text-sm text-muted max-w-3xl">{review.summary}</p>
        <p className="mt-3 rounded-lg bg-accent-soft p-3 text-sm"><strong>Recomendación:</strong> {review.recommendation}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm bg-white border border-border">
          <thead className="text-left text-muted">
            <tr><th className="p-2">Candidato</th><th className="p-2">Puntos</th><th className="p-2">PVP</th><th className="p-2">Contrib./ud</th><th className="p-2">Reglas</th><th className="p-2">Estado</th><th className="p-2">Acciones</th></tr>
          </thead>
          <tbody className="divide-y divide-border align-top">
            {[...review.entries].sort((a, b) => Number(!!a.rejectedReason) - Number(!!b.rejectedReason) || b.score - a.score).map((e) => {
              const evidence = z.array(evidenceSchema).catch([]).parse(e.evidence);
              const landing = e.candidate.productSlug ? landingBySlug.get(e.candidate.productSlug) : undefined;
              return (
                <tr key={e.id}>
                  <td className="p-2">
                    <p className="font-medium">{e.candidate.name}</p>
                    <p className="text-xs text-muted">{e.candidate.category}</p>
                    <ul className="mt-1 space-y-0.5 text-xs">
                      {evidence.map((ev) => (
                        <li key={ev.url + ev.metric}>{ev.date} · <a className="underline" href={ev.url} target="_blank" rel="noreferrer">{ev.source}</a>: {ev.metric}</li>
                      ))}
                    </ul>
                    {e.candidate.risks && <p className="mt-1 text-xs text-amber-800">Riesgos: {e.candidate.risks}</p>}
                  </td>
                  <td className="p-2 font-semibold">{e.score}</td>
                  <td className="p-2">{formatEur(e.estPriceCents)}</td>
                  <td className="p-2">{formatEur(e.contributionCents)}</td>
                  <td className={`p-2 ${e.rejectedReason ? "text-red-700" : "text-green-700"}`}>{e.rejectedReason ?? "Apto"}</td>
                  <td className="p-2">{STATUS_LABEL[e.candidate.status]}</td>
                  <td className="p-2 space-y-1">
                    {landing && !landing.active && (
                      <form action={activateLandingAction}>
                        <input type="hidden" name="landingId" value={landing.id} />
                        <button className="rounded-full bg-accent text-white px-3 py-1 text-xs">Hacer principal</button>
                      </form>
                    )}
                    {!landing && <p className="text-xs text-muted">Sin ficha en la tienda</p>}
                    {e.candidate.status !== "ACTIVE" && (["APPROVED", "REJECTED"] as const).filter((s) => s !== e.candidate.status).map((s) => (
                      <form key={s} action={setTrendStatusAction}>
                        <input type="hidden" name="candidateId" value={e.candidate.id} />
                        <input type="hidden" name="status" value={s} />
                        <button className="rounded-full border border-border px-3 py-1 text-xs">{s === "APPROVED" ? "Aprobar" : "Descartar"}</button>
                      </form>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">Costes y envíos son estimaciones del fichero de revisión, no ofertas de proveedor. Puntuación: demanda 30 %, momento 20 %, margen 20 %, envío UE 15 %, competencia 10 %, devoluciones 5 %, menos penalización por riesgo regulatorio.</p>
      {history.length > 1 && (
        <section>
          <h2 className="font-medium">Historial</h2>
          <ul className="mt-2 text-sm">{history.map((h) => <li key={h.id}>{h.weekOf.toISOString().slice(0, 10)}: {h.recommendedSlug ?? "sin recomendación"}</li>)}</ul>
        </section>
      )}
    </div>
  );
}
