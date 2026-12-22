/**
 * Store fronts served by this one back end (orders, payments, admin, supplier
 * jobs are shared). Each store has its own domain, look, catalogue and
 * featured product; the request's Host header decides which one is shown.
 *
 * Seller data and legal texts are PLACEHOLDERS: complete them with real data
 * (LSSI) before publishing any store.
 */

export const STORE_KEYS = ["novaly", "asturtech", "prauverde"] as const;
export type StoreKey = (typeof STORE_KEYS)[number];

export type StoreConfig = {
  key: StoreKey;
  name: string;
  /** Short label shown next to the logo, e.g. "Tienda". */
  label?: string;
  tagline: string;
  description: string;
  /** Public base URL of the store (payment redirects, sitemap, canonical). */
  url: string;
  /** Host names that resolve to this store (production + optional aliases). */
  hosts: string[];
  /** Main website the store hangs from, if any (link "Volver a ..."). */
  parentSite?: { name: string; url: string };
  supportEmail: string;
  phone?: string;
  /** Text for "Objeto" in the legal notice. */
  legalObject: string;
  /** Short reasons to trust this store (home page). */
  promises: { title: string; text: string }[];
  catalogIntro: string;
  theme: { background: string; foreground: string; muted: string; accent: string; accentSoft: string; border: string };
  seller: { legalName: string; taxId: string; address: string };
};

const SELLER_PENDING = {
  legalName: "[PENDIENTE: razón social]",
  taxId: "[PENDIENTE: NIF]",
  address: "[PENDIENTE: domicilio]",
};

function envUrl(name: string, fallback: string) {
  return process.env[name] ?? fallback;
}

export const STORES: Record<StoreKey, StoreConfig> = {
  novaly: {
    key: "novaly",
    name: "Novaly",
    tagline: "Productos que están triunfando, elegidos y explicados con claridad",
    description:
      "Una selección corta de los productos más buscados del momento, con precio final claro, envío desde la UE y 14 días para devolver.",
    url: envUrl("APP_URL", "http://localhost:3000"),
    hosts: [],
    supportEmail: "soporte@example.com",
    legalObject: "Este sitio ofrece la venta a distancia de productos de consumo a consumidores.",
    promises: [],
    catalogIntro: "Pocos productos, revisados cada semana según la demanda.",
    theme: { background: "#fbfaf7", foreground: "#1f2421", muted: "#5f6b66", accent: "#1f6f78", accentSoft: "#e3f0f0", border: "#e4e1da" },
    seller: SELLER_PENDING,
  },
  asturtech: {
    key: "asturtech",
    name: "AsturTech",
    label: "Tienda",
    tagline: "Accesorios que usamos y recomendamos en el servicio técnico",
    description:
      "La tienda de AsturTech (Villaviciosa, Asturias): accesorios de informática, Wi-Fi y copias de seguridad elegidos por quien te arregla el ordenador. Precio final con IVA y 14 días para devolver.",
    url: envUrl("STORE_URL_ASTURTECH", "https://tienda.asturtechinformatica.es"),
    hosts: ["tienda.asturtechinformatica.es"],
    parentSite: { name: "asturtechinformatica.es", url: "https://asturtechinformatica.es" },
    supportEmail: "tienda@asturtechinformatica.es",
    phone: "667 27 10 21",
    legalObject: "Este sitio ofrece la venta a distancia de accesorios de informática y electrónica a consumidores y empresas.",
    promises: [
      { title: "Elegido por un técnico", text: "Solo vendemos lo que pondríamos en casa de un cliente. Si no lo recomendaríamos, no está." },
      { title: "Te ayudamos a instalarlo", text: "Si vives en Villaviciosa, Gijón o alrededores, podemos instalarlo con nuestra tarifa de servicio técnico." },
      { title: "Sin tecnicismos", text: "Te explicamos para qué sirve cada cosa y si te hace falta. Si dudas, llámanos antes de comprar." },
    ],
    catalogIntro: "Pocos productos, probados y explicados sin tecnicismos.",
    theme: { background: "#f6f9fd", foreground: "#14213d", muted: "#55627a", accent: "#1d5fd1", accentSoft: "#e4eefb", border: "#dde5f0" },
    seller: SELLER_PENDING,
  },
  prauverde: {
    key: "prauverde",
    name: "Prau Verde",
    label: "Tienda",
    tagline: "Lo que usamos para cuidar jardines y fincas en Asturias",
    description:
      "La tienda de Prau Verde (Villaviciosa, Asturias): herramientas y material de jardín elegidos por quien poda, siega y desbroza cada semana. Precio final con IVA y 14 días para devolver.",
    url: envUrl("STORE_URL_PRAUVERDE", "https://tienda.prauverde.es"),
    hosts: ["tienda.prauverde.es"],
    parentSite: { name: "prauverde.es", url: "https://prauverde.es" },
    supportEmail: "tienda@prauverde.es",
    phone: "667 27 10 21",
    legalObject: "Este sitio ofrece la venta a distancia de herramientas y material de jardinería a consumidores.",
    promises: [
      { title: "Probado en fincas de verdad", text: "Es el material que usamos en jardines de Villaviciosa, Gijón y Colunga, con lluvia y barro incluidos." },
      { title: "Consejo de jardinero", text: "Cada ficha dice para qué sirve y para qué no. Si dudas, escríbenos por WhatsApp antes de comprar." },
      { title: "Para el clima de aquí", text: "Elegimos pensando en el norte: humedad, hierba que crece todo el año y setos que no paran." },
    ],
    catalogIntro: "Herramientas y material de jardín, elegidos según la temporada.",
    theme: { background: "#f8f7f2", foreground: "#1d2a20", muted: "#5b6a5e", accent: "#2f5d3a", accentSoft: "#e4ede2", border: "#e1e4da" },
    seller: SELLER_PENDING,
  },
};

export const DEFAULT_STORE: StoreKey = (STORE_KEYS as readonly string[]).includes(process.env.DEFAULT_STORE ?? "")
  ? (process.env.DEFAULT_STORE as StoreKey)
  : "novaly";

export function isStoreKey(v: unknown): v is StoreKey {
  return typeof v === "string" && (STORE_KEYS as readonly string[]).includes(v);
}

/**
 * Host → store. Besides the configured hosts, any host whose first label is
 * the store key works (e.g. asturtech.localhost, asturtech.my-preview.app),
 * which is handy for previews without touching DNS.
 */
export function storeKeyForHost(host: string | null | undefined): StoreKey | null {
  if (!host) return null;
  const h = host.toLowerCase().split(":")[0];
  for (const s of Object.values(STORES)) if (s.hosts.includes(h)) return s.key;
  const first = h.split(".")[0];
  return isStoreKey(first) && h.includes(".") ? first : null;
}

export function getStoreConfig(key: StoreKey): StoreConfig {
  return STORES[key];
}
