-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "supplierId" TEXT;

-- AlterTable
ALTER TABLE "Variant" ADD COLUMN     "ean" TEXT;

-- CreateTable
CREATE TABLE "SupplierOffer" (
    "id" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "supplierId" TEXT NOT NULL,
    "supplierSku" TEXT NOT NULL,
    "costCents" INTEGER NOT NULL,
    "shippingCents" INTEGER NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SupplierOffer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SupplierOffer_supplierId_supplierSku_key" ON "SupplierOffer"("supplierId", "supplierSku");

-- CreateIndex
CREATE UNIQUE INDEX "SupplierOffer_variantId_supplierId_key" ON "SupplierOffer"("variantId", "supplierId");

-- AddForeignKey
ALTER TABLE "SupplierOffer" ADD CONSTRAINT "SupplierOffer_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "Variant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SupplierOffer" ADD CONSTRAINT "SupplierOffer_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Backfill: every existing variant gets an offer for its current supplier.
INSERT INTO "SupplierOffer" ("id", "variantId", "supplierId", "supplierSku", "costCents", "shippingCents", "stock", "active", "lastSyncedAt", "createdAt", "updatedAt")
SELECT 'so_' || "id", "id", "supplierId", "supplierSku", "supplierCostCents", "supplierShippingCents", "stock", true, "lastSyncedAt", NOW(), NOW()
FROM "Variant";
