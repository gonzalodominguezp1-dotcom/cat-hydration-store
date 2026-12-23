-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "category" TEXT;

-- CreateIndex
CREATE INDEX "Product_storeKey_category_idx" ON "Product"("storeKey", "category");

