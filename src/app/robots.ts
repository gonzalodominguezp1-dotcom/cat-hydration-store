import type { MetadataRoute } from "next";
import { getCurrentStore } from "@/server/storefront/current-store";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getCurrentStore();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/carrito", "/pedido", "/seguimiento"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
