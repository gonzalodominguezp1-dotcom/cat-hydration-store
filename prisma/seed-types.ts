export type SeedProduct = {
  storeKey: string;
  slug: string;
  /** Category slug of the store (src/lib/stores.ts). */
  category?: string;
  /** false = retired: kept for order history, hidden from the store. */
  active?: boolean;
  name: string;
  brand?: string;
  /** [{ k, v }] technical specs. */
  specs?: { k: string; v: string }[];
  subtitle: string;
  description: string;
  safetyInformation?: string;
  variant: { sku: string; name: string; priceGrossCents: number; supplierSku: string; supplierCostCents: number; supplierShippingCents: number };
  /** Products without a landing can't be the featured product but are listed in the catalogue. */
  /** Extra offers from other (simulated) suppliers: backups or cheaper sources for the same product. */
  backupOffers?: { supplierCode: string; supplierSku: string; costCents: number; shippingCents: number }[];
  landing?: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    benefits: { title: string; text: string }[];
    faq: { q: string; a: string }[];
    seoTitle: string;
    seoDescription: string;
  };
};
