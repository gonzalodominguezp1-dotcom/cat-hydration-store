import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import type { SeedProduct } from "./seed-types";
import { ASTURTECH_CATALOG, ASTURTECH_PRODUCTS, ASTURTECH_REFERENCE, PRAUVERDE_PRODUCTS } from "./seed-stores";

const db = new PrismaClient();

/**
 * Development seed. Products come from the trend review of 2026-12-22
 * (data/trend-reviews/2026-12-22.json). They are linked to the SIMULATED
 * supplier; costs are ESTIMATES, not supplier quotes.
 */
const NOVALY_PRODUCTS: Omit<SeedProduct, "storeKey">[] = [
  {
    slug: "masajeador-cervical-calor",
    name: "Masajeador cervical y de hombros con calor",
    subtitle: "Se apoya sobre el cuello, calor suave y varios niveles (ficha provisional)",
    description:
      "Ficha provisional para desarrollo. Las especificaciones definitivas (potencia, temperatura máxima, batería, autonomía, materiales y certificados CE) se publicarán cuando el proveedor las confirme y hayamos probado una muestra.\n\nNo es un producto sanitario y no sustituye el consejo médico.",
    safetyInformation:
      "No usar mientras duermes ni sobre piel dañada. Máximo 15 minutos seguidos. No recomendado durante el embarazo, con marcapasos o problemas de sensibilidad sin consultar al médico. (Texto provisional: sustituir por las advertencias del fabricante.)",
    variant: { sku: "NV-NECK-HEAT", name: "Unidad", priceGrossCents: 3990, supplierSku: "SIM-NECK-HEAT", supplierCostCents: 1500, supplierShippingCents: 450 },
    landing: {
      eyebrow: "Lo más buscado para el frío de enero",
      headline: "Calor y masaje para el cuello después de un día de pantalla.",
      subheadline: "Te lo colocas en segundos sobre los hombros y eliges intensidad y calor. Sin cables mientras lo usas.",
      ctaLabel: "Ver el masajeador",
      benefits: [
        { title: "Para casa y oficina", text: "Diseño ligero que se apoya en los hombros mientras lees, trabajas o ves una serie." },
        { title: "Tú eliges la intensidad", text: "Varios niveles de masaje y calor. Empieza suave y ve subiendo." },
        { title: "Datos reales, no promesas", text: "Publicaremos medidas, autonomía y certificados reales cuando probemos la muestra. No prometemos efectos médicos." },
      ],
      faq: [
        { q: "¿Es un producto sanitario?", a: "No. Es un aparato de bienestar. Si tienes dolor persistente, consulta con un profesional sanitario." },
        { q: "¿Cuánto tiempo puedo usarlo?", a: "Recomendamos sesiones de hasta 15 minutos. El modelo definitivo tendrá apagado automático (pendiente de confirmar con el proveedor)." },
        { q: "¿Cómo se carga?", a: "Por USB-C (pendiente de confirmar con la ficha del proveedor)." },
      ],
      seoTitle: "Masajeador cervical con calor",
      seoDescription: "Masajeador de cuello y hombros con calor y varios niveles. Precio final con IVA, envío desde la UE y 14 días para devolver.",
    },
  },
  {
    slug: "tabla-flexiones-plegable",
    name: "Tabla de flexiones plegable multiposición",
    subtitle: "Para entrenar pecho, hombros y tríceps en casa (ficha provisional)",
    description: "Ficha provisional para desarrollo. Medidas, peso y carga máxima se publicarán con el producto real del proveedor.",
    variant: { sku: "NV-PUSHUP", name: "Unidad", priceGrossCents: 2990, supplierSku: "SIM-PUSHUP-BOARD", supplierCostCents: 1000, supplierShippingCents: 500 },
    landing: {
      eyebrow: "Propósito de Año Nuevo",
      headline: "Entrena en casa con 10 minutos y una tabla que se guarda en un cajón.",
      subheadline: "Colores para cada zona: cambias la posición de las asas y trabajas pecho, hombros o tríceps.",
      ctaLabel: "Ver la tabla",
      benefits: [
        { title: "Sin gimnasio", text: "Se pliega y cabe debajo de la cama." },
        { title: "Guía de rutinas", text: "Te damos rutinas cortas para empezar desde cero." },
        { title: "Sin humo", text: "No prometemos abdominales en 7 días: constancia y una buena técnica." },
      ],
      faq: [{ q: "¿Sirve si empiezo de cero?", a: "Sí: puedes empezar con flexiones apoyando las rodillas." }],
      seoTitle: "Tabla de flexiones plegable",
      seoDescription: "Tabla de flexiones plegable multiposición para entrenar en casa. Envío desde la UE y 14 días para devolver.",
    },
  },
  {
    slug: "pistola-masaje-mini",
    name: "Mini pistola de masaje",
    subtitle: "Compacta, para después de entrenar (ficha provisional)",
    description: "Ficha provisional para desarrollo. Especificaciones y certificados pendientes del proveedor.",
    safetyInformation: "No usar sobre huesos, articulaciones ni zonas inflamadas. (Texto provisional.)",
    variant: { sku: "NV-MINI-GUN", name: "Unidad", priceGrossCents: 3490, supplierSku: "SIM-MINI-GUN", supplierCostCents: 1500, supplierShippingCents: 450 },
    landing: {
      eyebrow: "Recuperación después de entrenar",
      headline: "Una pistola de masaje que cabe en la mochila del gimnasio.",
      subheadline: "Varias velocidades y cabezales intercambiables.",
      ctaLabel: "Ver la pistola",
      benefits: [
        { title: "Compacta", text: "Tamaño de bolsillo grande." },
        { title: "Cabezales", text: "Para zonas grandes y puntos concretos." },
        { title: "Sin promesas médicas", text: "Es un aparato de bienestar." },
      ],
      faq: [],
      seoTitle: "Mini pistola de masaje",
      seoDescription: "Mini pistola de masaje compacta con varias velocidades. Envío desde la UE.",
    },
  },
];

const PRODUCTS: SeedProduct[] = [
  ...NOVALY_PRODUCTS.map((p) => ({ ...p, storeKey: "novaly" })),
  // Reference catalogue first: its TP-Link Deco landing is the AsturTech featured product.
  ...ASTURTECH_REFERENCE,
  ...ASTURTECH_PRODUCTS,
  ...ASTURTECH_CATALOG,
  ...PRAUVERDE_PRODUCTS,
];

async function main() {
  const supplier = await db.supplier.upsert({
    where: { code: "sim" },
    create: { code: "sim", name: "Proveedor simulado", adapterKey: "mock", isSimulated: true },
    update: {},
  });

  // Second simulated supplier, to exercise "cheapest offer wins, the other is backup".
  const supplierB = await db.supplier.upsert({
    where: { code: "sim-b" },
    create: { code: "sim-b", name: "Proveedor simulado B", adapterKey: "mock", isSimulated: true },
    update: {},
  });
  const suppliersByCode: Record<string, string> = { sim: supplier.id, "sim-b": supplierB.id };

  // Previous niche (cat fountains): keep rows for order history but hide them.
  await db.product.updateMany({ where: { slug: { in: ["fuente-acero-2-5-l", "filtros-recambio", "cepillo-limpieza-bomba"] } }, data: { active: false } });

  for (const p of PRODUCTS) {
    const product = await db.product.upsert({
      where: { slug: p.slug },
      update: { category: p.category ?? null, brand: p.brand ?? null, specs: p.specs ?? undefined, ...(p.active === false ? { active: false } : {}) },
      create: { slug: p.slug, storeKey: p.storeKey, category: p.category, brand: p.brand, specs: p.specs, active: p.active ?? true, name: p.name, subtitle: p.subtitle, description: p.description, safetyInformation: p.safetyInformation },
    });
    const variant = await db.variant.upsert({ where: { sku: p.variant.sku }, update: {}, create: { ...p.variant, productId: product.id, stock: 0, supplierId: supplier.id } });
    const offers = [
      { supplierCode: "sim", supplierSku: p.variant.supplierSku, costCents: p.variant.supplierCostCents, shippingCents: p.variant.supplierShippingCents },
      ...(p.backupOffers ?? []),
    ];
    for (const o of offers) {
      const supplierId = suppliersByCode[o.supplierCode];
      await db.supplierOffer.upsert({
        where: { variantId_supplierId: { variantId: variant.id, supplierId } },
        update: {},
        create: { variantId: variant.id, supplierId, supplierSku: o.supplierSku, costCents: o.costCents, shippingCents: o.shippingCents },
      });
    }
    if (p.landing) {
      await db.landing.upsert({ where: { key: p.slug }, update: {}, create: { key: p.slug, storeKey: p.storeKey, productId: product.id, ...p.landing } });
    }
  }

  // First product of each store is its featured product until a trend review says otherwise.
  for (const storeKey of [...new Set(PRODUCTS.map((p) => p.storeKey))]) {
    if (!(await db.landing.findFirst({ where: { storeKey, active: true, product: { active: true } } }))) {
      const first = PRODUCTS.find((p) => p.storeKey === storeKey && p.landing && p.active !== false)!;
      await db.landing.updateMany({ where: { storeKey, active: true }, data: { active: false } });
      await db.landing.update({ where: { key: first.slug }, data: { active: true, activatedAt: new Date() } });
    }
  }

  const email = (process.env.ADMIN_EMAIL ?? "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length >= 12) {
    await db.adminUser.upsert({ where: { email }, update: {}, create: { email, passwordHash: await bcrypt.hash(password, 12) } });
    console.log(`Admin user ready: ${email}`);
  } else {
    console.warn("ADMIN_PASSWORD missing or shorter than 12 characters: admin user not created.");
  }
  console.log("Seed done. Run `pnpm trends:review data/trend-reviews/2026-12-22.json` and sync stock from /admin/proveedores.");
}

main().finally(() => db.$disconnect());
