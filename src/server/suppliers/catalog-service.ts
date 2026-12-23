import { db } from "../db";
import { getSupplierAdapter } from "./registry";

/** Lists the supplier catalogue next to what we already sell, for the admin. */
export async function getSupplierCatalog(supplierId: string, country = "ES") {
  const supplier = await db.supplier.findUniqueOrThrow({ where: { id: supplierId }, include: { offers: true } });
  const items = await getSupplierAdapter(supplier.adapterKey).fetchCatalog(country);
  return items.map((p) => ({ ...p, listed: supplier.offers.some((o) => o.supplierSku === p.supplierSku) }));
}
