import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_STORE, isStoreKey, storeKeyForHost, type StoreKey } from "@/lib/stores";

const PREVIEW_COOKIE = "store_preview";

/** `?tienda=<clave>` switches store without DNS; only outside production unless explicitly allowed. */
function previewAllowed() {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_STORE_PREVIEW === "true";
}

/**
 * - Picks the store front from the Host header and passes it on as x-store-key.
 * - Cheap first gate for /admin. The session is fully verified against the
 *   database in each admin page and server action (requireAdmin).
 */
export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !req.cookies.has("admin_session")) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  const fromQuery = searchParams.get("tienda");
  const fromCookie = req.cookies.get(PREVIEW_COOKIE)?.value;
  let store: StoreKey = storeKeyForHost(req.headers.get("host")) ?? DEFAULT_STORE;
  if (previewAllowed()) {
    if (isStoreKey(fromQuery)) store = fromQuery;
    else if (isStoreKey(fromCookie) && !storeKeyForHost(req.headers.get("host"))) store = fromCookie;
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-store-key", store);
  const res = NextResponse.next({ request: { headers: requestHeaders } });
  if (previewAllowed() && isStoreKey(fromQuery)) res.cookies.set(PREVIEW_COOKIE, fromQuery, { path: "/", sameSite: "lax" });
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
