-- CreateEnum
CREATE TYPE "TrendStatus" AS ENUM ('PROPOSED', 'APPROVED', 'REJECTED', 'ACTIVE', 'RETIRED');

-- CreateTable
CREATE TABLE "Landing" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT false,
    "eyebrow" TEXT NOT NULL,
    "headline" TEXT NOT NULL,
    "subheadline" TEXT NOT NULL,
    "ctaLabel" TEXT NOT NULL DEFAULT 'Ver producto',
    "benefits" JSONB NOT NULL,
    "faq" JSONB NOT NULL,
    "seoTitle" TEXT NOT NULL,
    "seoDescription" TEXT NOT NULL,
    "activatedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Landing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrendReview" (
    "id" TEXT NOT NULL,
    "weekOf" TIMESTAMP(3) NOT NULL,
    "summary" TEXT NOT NULL,
    "recommendation" TEXT NOT NULL,
    "recommendedSlug" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TrendReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrendCandidate" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "status" "TrendStatus" NOT NULL DEFAULT 'PROPOSED',
    "productSlug" TEXT,
    "risks" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TrendCandidate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrendReviewEntry" (
    "id" TEXT NOT NULL,
    "reviewId" TEXT NOT NULL,
    "candidateId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "ratings" JSONB NOT NULL,
    "evidence" JSONB NOT NULL,
    "estPriceCents" INTEGER NOT NULL,
    "estCostCents" INTEGER NOT NULL,
    "estShippingCents" INTEGER NOT NULL,
    "contributionCents" INTEGER NOT NULL,
    "rejectedReason" TEXT,
    "notes" TEXT,

    CONSTRAINT "TrendReviewEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Landing_key_key" ON "Landing"("key");

-- CreateIndex
CREATE INDEX "Landing_active_idx" ON "Landing"("active");

-- CreateIndex
CREATE UNIQUE INDEX "TrendReview_weekOf_key" ON "TrendReview"("weekOf");

-- CreateIndex
CREATE UNIQUE INDEX "TrendCandidate_slug_key" ON "TrendCandidate"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "TrendReviewEntry_reviewId_candidateId_key" ON "TrendReviewEntry"("reviewId", "candidateId");

-- AddForeignKey
ALTER TABLE "Landing" ADD CONSTRAINT "Landing_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrendReviewEntry" ADD CONSTRAINT "TrendReviewEntry_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "TrendReview"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrendReviewEntry" ADD CONSTRAINT "TrendReviewEntry_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "TrendCandidate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
