import { beforeEach, describe, expect, it } from "vitest";
import { db } from "@/server/db";
import { startCheckout } from "@/server/checkout/checkout-service";
import { FakePaymentProvider } from "@/server/payments/fake-provider";
import { setPaymentProvider } from "@/server/payments/registry";
import { MockSupplierAdapter } from "@/server/suppliers/mock-adapter";
import { registerSupplierAdapter, resetSupplierAdapters } from "@/server/suppliers/registry";
import { syncInventory } from "@/server/suppliers/inventory-sync-service";
import { submitSupplierOrder } from "@/server/suppliers/supplier-order-service";
import { pickBestOffer } from "@/server/suppliers/offer-selection";
import { checkoutPayload, resetDb } from "./helpers";

const AT = { storeKey: "asturtech", baseUrl: "http://localhost:3000" };
let mock: MockSupplierAdapter;

beforeEach(async () => {
  await resetDb();
  setPaymentProvider(new FakePaymentProvider());
  resetSupplierAdapters();
  mock = new MockSupplierAdapter();
  registerSupplierAdapter(mock);
});

/** Hub sold by two suppliers: A (12 € + 3,50) and B (10,50 € + 3,50). */
async function hubWithTwoSuppliers() {
  const a = await db.supplier.create({ data: { code: "a", name: "Proveedor A", adapterKey: "mock" } });
  const b = await db.supplier.create({ data: { code: "b", name: "Proveedor B", adapterKey: "mock" } });
  const product = await db.product.create({ data: { slug: "hub", name: "Hub", description: "x", storeKey: "asturtech", category: "portatil" } });
  const variant = await db.variant.create({
    data: { productId: product.id, sku: "AT-HUB", name: "u", priceGrossCents: 3490, stock: 0, supplierId: a.id, supplierSku: "SIM-HUB-USBC-7", supplierCostCents: 1200, supplierShippingCents: 350 },
  });
  await db.supplierOffer.createMany({
    data: [
      { variantId: variant.id, supplierId: a.id, supplierSku: "SIM-HUB-USBC-7", costCents: 1200, shippingCents: 350 },
      { variantId: variant.id, supplierId: b.id, supplierSku: "SIMB-HUB-USBC-7", costCents: 1050, shippingCents: 350 },
    ],
  });
  return { a, b, variant };
}

async function paidOrder(variantId: string, quantity = 1) {
  const { orderId } = await startCheckout(checkoutPayload(variantId, quantity), AT);
  await db.order.update({ where: { id: orderId }, data: { status: "PAID" } });
  return orderId;
}

describe("pickBestOffer", () => {
  const o = (id: string, cost: number, ship: number, stock: number, active = true) => ({ id, supplierId: id, supplierSku: id, costCents: cost, shippingCents: ship, stock, active });
  it("takes the cheapest offer (cost + shipping) with enough stock", () => {
    expect(pickBestOffer([o("a", 1000, 500, 5), o("b", 1100, 300, 5)])?.id).toBe("b");
    expect(pickBestOffer([o("a", 1000, 500, 5), o("b", 1100, 300, 1)], 2)?.id).toBe("a");
    expect(pickBestOffer([o("a", 1000, 500, 0), o("b", 900, 0, 9, false)])).toBeNull();
  });
});

describe("several suppliers per product", () => {
  it("sync points the product at the cheapest supplier and adds up stock", async () => {
    const { a, b, variant } = await hubWithTwoSuppliers();
    await syncInventory(a.id);
    await syncInventory(b.id);
    const v = await db.variant.findUniqueOrThrow({ where: { id: variant.id } });
    expect(v.supplierId).toBe(b.id);
    expect(v.supplierCostCents).toBe(1050);
    expect(v.stock).toBe(200 + 60);
  });

  it("sends the order to the backup supplier when the cheapest runs out, and keeps that choice on retries", async () => {
    const { a, b, variant } = await hubWithTwoSuppliers();
    mock.setStock("SIMB-HUB-USBC-7", 0);
    await syncInventory(a.id);
    await syncInventory(b.id);
    const orderId = await paidOrder(variant.id);

    await submitSupplierOrder(orderId);
    const item = await db.orderItem.findFirstOrThrow({ where: { orderId } });
    expect(item.supplierId).toBe(a.id);
    expect(await db.supplierOrder.findMany({ where: { orderId } })).toMatchObject([{ supplierId: a.id, status: "ACCEPTED" }]);

    // B gets stock back; a re-run must not send the same line to B.
    mock.setStock("SIMB-HUB-USBC-7", 60);
    await syncInventory(b.id);
    await submitSupplierOrder(orderId);
    expect(await db.supplierOrder.count({ where: { orderId } })).toBe(1);
  });

  it("uses the cheapest supplier when it has stock and records its real cost on the line", async () => {
    const { a, b, variant } = await hubWithTwoSuppliers();
    await syncInventory(a.id);
    await syncInventory(b.id);
    const orderId = await paidOrder(variant.id);
    await submitSupplierOrder(orderId);
    const item = await db.orderItem.findFirstOrThrow({ where: { orderId } });
    expect(item.supplierId).toBe(b.id);
    expect(item.unitCostCents).toBe(1050);
  });
});
