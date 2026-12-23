import { db } from "../db";
import { logger } from "../logger";
import { getSupplierAdapter } from "./registry";
import { applyBestOffer } from "./offer-selection";

/** VAT and fees used for the safety margin check (Spain, Stripe EEA cards). */
const CHECK_VAT = 0.21;
const CHECK_FEE_PCT = 0.015;
const CHECK_FEE_FIXED_CENTS = 25;

export function contributionCents(priceGrossCents: number, costCents: number, shippingCents: number): number {
  const net = priceGrossCents / (1 + CHECK_VAT);
  const fee = priceGrossCents * CHECK_FEE_PCT + CHECK_FEE_FIXED_CENTS;
  return Math.round(net - costCents - shippingCents - fee);
}

/**
 * Syncs stock and cost of every offer of one supplier, then points each
 * affected variant at its cheapest offer in stock (other suppliers act as
 * backup). Records every cost change and deactivates a variant whose best
 * offer would leave a negative contribution, raising an incident so the admin
 * can reprice. It never changes selling prices itself.
 */
export async function syncInventory(supplierId: string): Promise<{ updated: number; deactivated: number }> {
  const supplier = await db.supplier.findUniqueOrThrow({ where: { id: supplierId }, include: { offers: true } });
  const adapter = getSupplierAdapter(supplier.adapterKey);
  const stock = await adapter.fetchStock(supplier.offers.map((o) => o.supplierSku), "ES");
  const now = new Date();

  for (const o of supplier.offers) {
    const s = stock.find((x) => x.supplierSku === o.supplierSku);
    await db.supplierOffer.update({
      where: { id: o.id },
      data: s ? { stock: s.stock, costCents: s.costCents, shippingCents: s.shippingCents, lastSyncedAt: now } : { stock: 0, lastSyncedAt: now },
    });
  }

  let updated = 0;
  let deactivated = 0;
  for (const variantId of new Set(supplier.offers.map((o) => o.variantId))) {
    const v = await applyBestOffer(variantId);
    updated++;
    const unprofitable = contributionCents(v.priceGrossCents, v.supplierCostCents, v.supplierShippingCents) <= 0;
    if (unprofitable && v.active) {
      await db.variant.update({ where: { id: v.id }, data: { active: false } });
      deactivated++;
      await db.incident.create({
        data: {
          level: "warn",
          source: "inventory_sync",
          message: `Variante ${v.sku} desactivada: el nuevo coste deja margen negativo.`,
          context: { variantId: v.id, costCents: v.supplierCostCents, shippingCents: v.supplierShippingCents },
        },
      });
    }
  }
  logger.info("inventory.synced", { supplierId, updated, deactivated });
  return { updated, deactivated };
}
