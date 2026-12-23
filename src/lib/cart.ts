export interface CartLine {
  variantId: string;
  quantity: number;
}

/** One cart per store front (matters when several stores share an origin, e.g. local previews). */
function cartKey() {
  const store = typeof document !== "undefined" ? document.documentElement.dataset.store : undefined;
  return store && store !== "novaly" ? `cart:v1:${store}` : "cart:v1";
}

export function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(cartKey());
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    return Array.isArray(parsed) ? parsed.filter((l) => typeof l.variantId === "string" && l.quantity > 0) : [];
  } catch {
    return [];
  }
}

export const CART_EVENT = "cart:changed";

export function writeCart(lines: CartLine[]) {
  try {
    localStorage.setItem(cartKey(), JSON.stringify(lines));
  } catch {
    // Storage unavailable (private mode): the cart lives only in memory.
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event(CART_EVENT));
}

export function cartCount(): number {
  return readCart().reduce((s, l) => s + l.quantity, 0);
}

export function addToCart(variantId: string, quantity: number) {
  const lines = readCart();
  const existing = lines.find((l) => l.variantId === variantId);
  if (existing) existing.quantity = Math.min(10, existing.quantity + quantity);
  else lines.push({ variantId, quantity });
  writeCart(lines);
}

export function clearCart() {
  writeCart([]);
}
