-- DropIndex
DROP INDEX "Landing_active_idx";

-- DropIndex
DROP INDEX "TrendReview_weekOf_key";

-- AlterTable
ALTER TABLE "Landing" ADD COLUMN     "storeKey" TEXT NOT NULL DEFAULT 'novaly';

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "storeKey" TEXT NOT NULL DEFAULT 'novaly';

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "storeKey" TEXT NOT NULL DEFAULT 'novaly';

-- AlterTable
ALTER TABLE "TrendCandidate" ADD COLUMN     "storeKey" TEXT NOT NULL DEFAULT 'novaly';

-- AlterTable
ALTER TABLE "TrendReview" ADD COLUMN     "storeKey" TEXT NOT NULL DEFAULT 'novaly';

-- CreateIndex
CREATE INDEX "Landing_storeKey_active_idx" ON "Landing"("storeKey", "active");

-- CreateIndex
CREATE UNIQUE INDEX "TrendReview_storeKey_weekOf_key" ON "TrendReview"("storeKey", "weekOf");

