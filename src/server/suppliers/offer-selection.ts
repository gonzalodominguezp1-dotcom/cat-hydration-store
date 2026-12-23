import type { Prisma } from "@prisma/client";
import { db } from "../db";

type Tx = Prisma.TransactionClient;

export type OfferLike = { id: string; supplierId: string; supplierSku: string; costCents: number; shippingCents: number; stock: number; active: boolean };

/**
 * Cheapest active offer (cost + supplier shipping) that can serve `quantity`.
 * Ties go to the offer with more stock. Returns null when no offer has stock.
 * Pure, so it is easy to test and reuse at order time.
 */
export function pickBestOffer<T extends OfferLike>(offers: T[], quantity = 1): T | null {
  const usable = offers.filter((o) => o.active && o.stock >= quantity);
  usable.sort((a, b) => a.costCents + a.shippingCents - (b.costCents + b.shippingCents) || b.stock - a.stock);
  return usable[0] ?? null;
}

/**
 * Points the variant at its best offer and mirrors cost/shipping onto it.
 * Variant stock = total stock across active offers (what we can sell).
 * If no offer has stock, the variant keeps its current supplier with stock 0.
 */
export async function applyBestOffer(variantId: string, tx: Tx = db) {
  const variant = await tx.variant.findUniqueOrThrow({ where: { id: variantId }, include: { offers: true } });
  const active = variant.offers.filter((o) => o.active);
  const totalStock = active.reduce((s, o) => s + Math.max(o.stock, 0), 0);
  const best = pickBestOffer(active);
  const now = new Date();
  if (!best) {
    return tx.variant.update({ where: { id: variantId }, data: { stock: 0, lastSyncedAt: now } });
  }
  if (best.costCents !== variant.supplierCostCents) {
    await tx.priceChange.create({ data: { variantId, field: "supplierCost", oldCents: variant.supplierCostCents, newCents: best.costCents } });
  }
  if (best.shippingCents !== variant.supplierShippingCents) {
    await tx.priceChange.create({ data: { variantId, field: "supplierShipping", oldCents: variant.supplierShippingCents, newCents: best.shippingCents } });
  }
  return tx.variant.update({
    where: { id: variantId },
    data: {
      supplierId: best.supplierId,
      supplierSku: best.supplierSku,
      supplierCostCents: best.costCents,
      supplierShippingCents: best.shippingCents,
      stock: totalStock,
      lastSyncedAt: now,
    },
  });
}
