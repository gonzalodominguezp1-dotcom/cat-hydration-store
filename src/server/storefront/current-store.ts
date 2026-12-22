import { headers } from "next/headers";
import { DEFAULT_STORE, getStoreConfig, isStoreKey, type StoreConfig } from "@/lib/stores";
import { env } from "../env";

export const STORE_HEADER = "x-store-key";

/** Store of the current request (set by the middleware from the Host header). */
export async function getCurrentStore(): Promise<StoreConfig> {
  const key = (await headers()).get(STORE_HEADER);
  return getStoreConfig(isStoreKey(key) ? key : DEFAULT_STORE);
}

/**
 * Store + base URL for payment redirects. On the store's own domain we use its
 * public URL; on any other host (local dev, ?tienda= preview) we fall back to
 * APP_URL so the customer comes back to where they started.
 */
export async function getCheckoutContext() {
  const h = await headers();
  const store = await getCurrentStore();
  const host = (h.get("host") ?? "").toLowerCase().split(":")[0];
  return { storeKey: store.key, baseUrl: store.hosts.includes(host) ? store.url : env().APP_URL };
}
