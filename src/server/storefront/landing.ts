import { z } from "zod";
import { db } from "../db";

export const benefitSchema = z.object({ title: z.string().min(1), text: z.string().min(1) });
export const faqSchema = z.object({ q: z.string().min(1), a: z.string().min(1) });

export type Benefit = z.infer<typeof benefitSchema>;
export type FaqItem = z.infer<typeof faqSchema>;

export function parseBenefits(v: unknown): Benefit[] {
  const r = z.array(benefitSchema).safeParse(v);
  return r.success ? r.data : [];
}

export function parseFaq(v: unknown): FaqItem[] {
  const r = z.array(faqSchema).safeParse(v);
  return r.success ? r.data : [];
}

/** The landing shown on a store's home page (null if none is active). */
export async function getActiveLanding(storeKey: string) {
  return db.landing.findFirst({
    where: { storeKey, active: true, product: { active: true, storeKey } },
    include: { product: { include: { variants: { where: { active: true }, orderBy: { priceGrossCents: "asc" } } } } },
    orderBy: { activatedAt: "desc" },
  });
}

/** Switches the featured product of the landing's store. Atomic: exactly one landing per store stays active. */
export async function activateLanding(landingId: string) {
  return db.$transaction(async (tx) => {
    const landing = await tx.landing.findUniqueOrThrow({ where: { id: landingId }, include: { product: true } });
    const storeKey = landing.storeKey;
    await tx.landing.updateMany({ where: { storeKey, active: true, NOT: { id: landingId } }, data: { active: false } });
    await tx.product.update({ where: { id: landing.productId }, data: { active: true } });
    const updated = await tx.landing.update({ where: { id: landingId }, data: { active: true, activatedAt: new Date() } });
    // Keep the trend tracker in sync with what the store shows.
    await tx.trendCandidate.updateMany({ where: { storeKey, status: "ACTIVE", NOT: { productSlug: landing.product.slug } }, data: { status: "APPROVED" } });
    await tx.trendCandidate.updateMany({ where: { productSlug: landing.product.slug }, data: { status: "ACTIVE" } });
    return updated;
  });
}
