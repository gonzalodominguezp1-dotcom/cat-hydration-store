export type SeedProduct = {
  storeKey: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  safetyInformation?: string;
  variant: { sku: string; name: string; priceGrossCents: number; supplierSku: string; supplierCostCents: number; supplierShippingCents: number };
  landing: {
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
