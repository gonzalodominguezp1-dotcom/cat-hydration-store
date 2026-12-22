import { db } from "../db";

export async function getActiveProducts(storeKey: string) {
  return db.product.findMany({
    where: { active: true, storeKey },
    include: { variants: { where: { active: true }, orderBy: { priceGrossCents: "asc" } } },
    orderBy: { createdAt: "asc" },
  });
}

export async function getProductBySlug(slug: string, storeKey: string) {
  return db.product.findFirst({
    where: { slug, active: true, storeKey },
    include: { variants: { where: { active: true }, orderBy: { priceGrossCents: "asc" } } },
  });
}
