import { storeName } from "@/components/admin/store-tabs";
import { db } from "@/server/db";
import { formatEur } from "@/server/checkout/pricing";
import { contributionCents } from "@/server/suppliers/inventory-sync-service";
import { syncSupplierAction } from "../../actions";

export default async function SuppliersAdmin() {
  const suppliers = await db.supplier.findMany({
    include: { offers: { include: { variant: { include: { product: true } } }, orderBy: { supplierSku: "asc" } } },
    orderBy: { createdAt: "asc" },
  });
  return (
    <div className="space-y-8">
      {suppliers.map((s) => (
        <section key={s.id}>
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold">{s.name}</h1>
            {s.isSimulated && <span className="rounded bg-amber-100 px-2 py-0.5 text-xs">SIMULADO</span>}
            <form action={syncSupplierAction} className="ml-auto">
              <input type="hidden" name="supplierId" value={s.id} />
              <button className="rounded-full border border-border px-3 py-1 text-sm">Sincronizar stock y costes</button>
            </form>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm bg-white border border-border">
              <thead className="text-left text-muted">
                <tr><th className="p-2">SKU proveedor</th><th className="p-2">Producto</th><th className="p-2">PVP</th><th className="p-2">Coste</th><th className="p-2">Envío prov.</th><th className="p-2">Contribución est.</th><th className="p-2">Stock</th><th className="p-2">Se compra aquí</th><th className="p-2">Activo</th><th className="p-2">Última sync</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {s.offers.map((o) => {
                  const v = o.variant;
                  const c = contributionCents(v.priceGrossCents, o.costCents, o.shippingCents);
                  const chosen = v.supplierId === s.id;
                  return (
                    <tr key={o.id}>
                      <td className="p-2">{o.supplierSku}</td>
                      <td className="p-2">{v.product.name} – {v.name}<br /><span className="text-xs text-muted">{storeName(v.product.storeKey)}</span></td>
                      <td className="p-2">{formatEur(v.priceGrossCents)}</td>
                      <td className="p-2">{formatEur(o.costCents)}</td>
                      <td className="p-2">{formatEur(o.shippingCents)}</td>
                      <td className={`p-2 ${c <= 0 ? "text-red-700 font-medium" : ""}`}>{formatEur(c)}</td>
                      <td className="p-2">{o.stock}</td>
                      <td className="p-2">{chosen ? <span className="rounded bg-green-100 px-2 py-0.5 text-xs">Sí, más barato</span> : <span className="text-xs text-muted">Reserva</span>}</td>
                      <td className="p-2">{v.active && v.product.active ? "Sí" : "No"}</td>
                      <td className="p-2">{o.lastSyncedAt?.toISOString().slice(0, 16).replace("T", " ") ?? "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted">Cada producto se compra al proveedor más barato con stock (coste + envío); los demás quedan de reserva y se usan solos si el elegido se queda sin stock. Contribución estimada por unidad vendida sola en España (IVA 21 %, comisión 1,5 % + 0,25 €), antes de publicidad y devoluciones.</p>
        </section>
      ))}
    </div>
  );
}
