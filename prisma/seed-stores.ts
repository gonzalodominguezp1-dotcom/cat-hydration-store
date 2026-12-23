/**
 * Initial catalogue of the AsturTech and Prau Verde store fronts.
 *
 * PROPOSAL, not verified demand: products were chosen because they fit each
 * website's services (IT support / Wi-Fi / Airbnb co-hosting; garden care in
 * Asturias) and the season. Costs are ESTIMATES linked to the simulated
 * supplier. The first weekly trend review of each store must confirm or
 * replace them with dated sources (docs/TREND_ROTATION.md).
 */
import type { SeedProduct } from "./seed-types";
import { REFERENCE_CATALOG, referenceSupplierTerms } from "../src/server/suppliers/reference-catalog";

const PROVISIONAL = "Ficha provisional: medidas, materiales y certificados se publicarán cuando el proveedor los confirme y hayamos probado una muestra.";

export const ASTURTECH_PRODUCTS: SeedProduct[] = [
  {
    storeKey: "asturtech",
    category: "redes-wifi",
    // Replaced by the branded TP-Link Deco X10 of the reference catalogue (2026-12-23).
    active: false,
    slug: "kit-wifi-mesh-2-nodos",
    name: "Kit Wi-Fi mesh de 2 nodos",
    subtitle: "Wi-Fi en toda la casa, también en la planta de arriba y el fondo del pasillo",
    description: `Dos aparatos que crean una sola red Wi-Fi para toda la casa: el móvil pasa de uno a otro sin cortes. Sustituye a los repetidores que te obligan a cambiar de red.\n\nPara casas de dos plantas, pisos largos o paredes gruesas de piedra.\n\n${PROVISIONAL}`,
    safetyInformation: "Aparato eléctrico: usar solo con su adaptador, en interior y lejos del agua. (Texto provisional: sustituir por las advertencias del fabricante.)",
    variant: { sku: "AT-MESH-2", name: "Pack 2 nodos", priceGrossCents: 8990, supplierSku: "SIM-MESH-WIFI-2", supplierCostCents: 4200, supplierShippingCents: 550 },
    backupOffers: [{ supplierCode: "sim-b", supplierSku: "SIMB-MESH-WIFI-2", costCents: 4350, shippingCents: 450 }],
    landing: {
      eyebrow: "Lo que más instalamos en casas de Asturias",
      headline: "Wi-Fi que llega a todas las habitaciones, sin repetidores que se cortan.",
      subheadline: "Un kit mesh de dos nodos crea una sola red para toda la casa. En Villaviciosa, Gijón y alrededores te lo dejamos instalado y probado habitación por habitación, con precio cerrado.",
      ctaLabel: "Ver el kit Wi-Fi",
      benefits: [
        { title: "Una sola red", text: "El móvil y el portátil se conectan solos al nodo más cercano. Nada de \"MiWifi_EXT\"." },
        { title: "Para paredes de piedra", text: "Pensado para casas de dos plantas y muros gruesos, donde el router de la operadora no llega." },
        { title: "Kit + instalación", text: "Lo que una tienda grande no te da: vamos a casa, colocamos los nodos donde rinden y comprobamos la señal en cada habitación." },
      ],
      faq: [
        { q: "¿Sirve con mi operadora?", a: "Sí, funciona con cualquier fibra o router: se conecta por cable al router que ya tienes." },
        { q: "¿Lo puedo instalar yo?", a: "Sí, se configura desde una app. Si prefieres, lo instalamos nosotros (tarifa de servicio técnico, aparte)." },
        { q: "¿Cuántos metros cubre?", a: "Lo publicaremos con el modelo definitivo. No damos cifras hasta probarlo en una casa real." },
      ],
      seoTitle: "Kit Wi-Fi mesh para toda la casa",
      seoDescription: "Kit Wi-Fi mesh de 2 nodos elegido por AsturTech (Villaviciosa). Precio final con IVA e instalación opcional en Asturias.",
    },
  },
  {
    storeKey: "asturtech",
    category: "almacenamiento",
    // Retired 2026-12-22: memory prices make 94,90 € unviable (market > 200 €). Kept for order history.
    active: false,
    slug: "ssd-externo-1tb",
    name: "Disco SSD externo de 1 TB",
    subtitle: "Para la copia de seguridad de fotos y documentos",
    description: `Un disco pequeño y rápido para guardar una copia de tus fotos y documentos. Es lo primero que recomendamos tras una recuperación de datos.\n\n${PROVISIONAL}`,
    variant: { sku: "AT-SSD-1TB", name: "1 TB", priceGrossCents: 9490, supplierSku: "SIM-SSD-EXT-1TB", supplierCostCents: 5200, supplierShippingCents: 450 },
    landing: {
      eyebrow: "Copias de seguridad",
      headline: "Que un disco roto no se lleve tus fotos.",
      subheadline: "Un SSD externo de 1 TB y una copia automática semanal. Te explicamos cómo dejarla programada en 10 minutos.",
      ctaLabel: "Ver el disco",
      benefits: [
        { title: "Pequeño y rápido", text: "Cabe en el bolsillo y copia mucho más rápido que un disco duro tradicional." },
        { title: "Guía paso a paso", text: "Te enviamos cómo programar la copia en Windows o Mac, sin tecnicismos." },
        { title: "Si algo falla, llámanos", text: "Somos el servicio técnico que recupera datos: preferimos que no lo necesites." },
      ],
      faq: [{ q: "¿Vale para Mac y Windows?", a: "Sí, con USB-C y adaptador USB-A (pendiente de confirmar con la ficha del proveedor)." }],
      seoTitle: "SSD externo 1 TB para copias de seguridad",
      seoDescription: "Disco SSD externo de 1 TB para copias de seguridad, recomendado por AsturTech. Precio final con IVA.",
    },
  },
  {
    storeKey: "asturtech",
    category: "portatil",
    slug: "hub-usb-c-7-en-1",
    name: "Hub USB-C 7 en 1",
    subtitle: "HDMI, USB, lector de tarjetas y carga para portátiles con pocos puertos",
    description: `Conecta monitor, ratón, teclado, pendrive y tarjeta de la cámara a un portátil que solo tiene USB-C.\n\n${PROVISIONAL}`,
    variant: { sku: "AT-HUB-7", name: "Unidad", priceGrossCents: 3490, supplierSku: "SIM-HUB-USBC-7", supplierCostCents: 1200, supplierShippingCents: 350 },
    backupOffers: [{ supplierCode: "sim-b", supplierSku: "SIMB-HUB-USBC-7", costCents: 1050, shippingCents: 350 }],
    landing: {
      eyebrow: "Para el portátil del trabajo",
      headline: "Todos los puertos que le faltan a tu portátil, en un solo adaptador.",
      subheadline: "HDMI para el monitor, USB para el ratón y el pendrive, lector de tarjetas y carga.",
      ctaLabel: "Ver el hub",
      benefits: [
        { title: "Un cable y listo", text: "Llegas a la mesa, conectas el hub y tienes monitor, teclado y ratón." },
        { title: "Compatible", text: "Para portátiles con USB-C de vídeo (te decimos si el tuyo lo tiene)." },
        { title: "Garantía de 3 años", text: "Y un técnico al teléfono si no te funciona." },
      ],
      faq: [{ q: "¿Funciona con mi portátil?", a: "Necesita un USB-C con salida de vídeo. Escríbenos el modelo y te lo confirmamos antes de comprar." }],
      seoTitle: "Hub USB-C 7 en 1",
      seoDescription: "Hub USB-C 7 en 1 con HDMI y lector de tarjetas. Te confirmamos la compatibilidad antes de comprar.",
    },
  },
  {
    storeKey: "asturtech",
    category: "hogar-airbnb",
    slug: "caja-llaves-codigo",
    name: "Caja de llaves con código",
    subtitle: "Para pisos turísticos y casas rurales: entrada autónoma sin quedar con el huésped",
    description: `Caja metálica de pared con combinación para dejar las llaves al huésped, al limpiador o a la familia. La que usamos en las viviendas que gestionamos como coanfitriones.\n\n${PROVISIONAL}`,
    variant: { sku: "AT-KEYBOX", name: "Unidad", priceGrossCents: 2990, supplierSku: "SIM-KEYBOX", supplierCostCents: 900, supplierShippingCents: 450 },
    landing: {
      eyebrow: "Para anfitriones de Airbnb",
      headline: "Check-in autónomo sin esperar al huésped.",
      subheadline: "Una caja de llaves con código en la pared y cambias la combinación entre reservas.",
      ctaLabel: "Ver la caja",
      benefits: [
        { title: "La usamos a diario", text: "Es la que instalamos en las viviendas que gestionamos en Villaviciosa, Tazones y Gijón." },
        { title: "Código que cambias tú", text: "Pones una combinación nueva para cada huésped en segundos." },
        { title: "Para exterior", text: "Con tapa contra la lluvia (pendiente de confirmar el grado de protección)." },
      ],
      faq: [{ q: "¿Se instala en cualquier pared?", a: "Se atornilla a pared o se cuelga de una barandilla. Incluye tornillos (pendiente de confirmar)." }],
      seoTitle: "Caja de llaves con código para Airbnb",
      seoDescription: "Caja de llaves con combinación para pisos turísticos y casas rurales. Recomendada por AsturTech.",
    },
  },
  {
    storeKey: "asturtech",
    category: "portatil",
    slug: "soporte-elevador-portatil",
    name: "Soporte elevador para portátil",
    subtitle: "La pantalla a la altura de los ojos para teletrabajar sin dolor de cuello",
    description: `Soporte de aluminio plegable y regulable en altura.\n\n${PROVISIONAL}`,
    variant: { sku: "AT-STAND", name: "Unidad", priceGrossCents: 2790, supplierSku: "SIM-LAPTOP-STAND", supplierCostCents: 900, supplierShippingCents: 400 },
    landing: {
      eyebrow: "Teletrabajo",
      headline: "Sube la pantalla del portátil y deja de mirar hacia abajo.",
      subheadline: "Un soporte plegable que se ajusta en altura y se guarda en la mochila.",
      ctaLabel: "Ver el soporte",
      benefits: [
        { title: "Regulable", text: "Varias alturas e inclinaciones." },
        { title: "Plegable", text: "Se guarda en la funda del portátil." },
        { title: "Mejor con teclado aparte", text: "Te lo decimos claro: para escribir mucho, añade un teclado y un ratón." },
      ],
      faq: [],
      seoTitle: "Soporte elevador para portátil",
      seoDescription: "Soporte plegable y regulable para portátil. Recomendado por AsturTech para teletrabajar.",
    },
  },
];

/** Rest of the IT catalogue: white-label / unbranded models (branded ones leave no margin, see supplier report). */
const at = (
  category: string,
  slug: string,
  name: string,
  subtitle: string,
  body: string,
  priceGrossCents: number,
  supplierCostCents: number,
  supplierShippingCents: number,
  safetyInformation?: string,
): SeedProduct => ({
  storeKey: "asturtech",
  category,
  slug,
  name,
  subtitle,
  description: `${body}\n\n${PROVISIONAL}`,
  safetyInformation,
  variant: { sku: `AT-${slug.toUpperCase()}`.slice(0, 40), name: "Unidad", priceGrossCents, supplierSku: `SIM-AT-${slug.toUpperCase()}`.slice(0, 60), supplierCostCents, supplierShippingCents },
});

const ELECTRIC = "Aparato eléctrico: usar en interior, con su alimentación original y lejos del agua. (Texto provisional: sustituir por las advertencias del fabricante.)";

export const ASTURTECH_CATALOG: SeedProduct[] = [
  at("redes-wifi", "kit-plc-wifi", "Kit PLC con Wi-Fi", "Internet por el enchufe hasta la habitación donde el Wi-Fi no llega",
    "Dos adaptadores que llevan la conexión por la instalación eléctrica. Útil en casas con muros gruesos o varias plantas, cuando no se puede pasar cable.", 4990, 2400, 450, ELECTRIC),
  at("redes-wifi", "adaptador-wifi-usb-doble-banda", "Adaptador Wi-Fi USB de doble banda", "Para ordenadores de sobremesa sin Wi-Fi o con una antena vieja",
    "Se conecta a un USB y añade Wi-Fi de 2,4 y 5 GHz. Te decimos si tu ordenador necesita driver.", 2290, 600, 300),
  { ...at("perifericos", "teclado-raton-inalambricos", "Teclado y ratón inalámbricos", "Conjunto silencioso con un solo receptor USB",
    "Teclado en español con ñ y ratón a juego. Pilas incluidas (pendiente de confirmar).", 2990, 1000, 450), active: false }, // duplicate of Logitech MK270
  at("perifericos", "raton-vertical-ergonomico", "Ratón vertical ergonómico", "La mano en posición natural para quien pasa muchas horas con el ordenador",
    "Ratón inalámbrico vertical. Cuesta un par de días acostumbrarse; después, no vuelves al normal.", 2490, 700, 300),
  at("perifericos", "webcam-full-hd", "Webcam Full HD con micrófono", "Para videollamadas de trabajo y clases",
    "Cámara 1080p con micrófono y clip para monitor o portátil. Funciona sin instalar nada en Windows y Mac.", 3490, 1100, 400),
  at("portatil", "cargador-usb-c-65w", "Cargador USB-C de 65 W", "Carga portátil, tablet y móvil con un solo cargador pequeño",
    "Cargador compacto con USB-C Power Delivery. Te confirmamos si vale para tu portátil antes de comprar.", 3490, 1200, 300, ELECTRIC),
  at("almacenamiento", "caja-externa-m2-nvme", "Caja externa para SSD M.2", "Convierte el SSD que sobró de una ampliación en un disco externo rápido",
    "Caja de aluminio USB-C para unidades M.2 NVMe/SATA, sin herramientas. Si no sabes qué disco tienes, te lo miramos.", 2990, 900, 300),
  at("almacenamiento", "caja-externa-25-sata", "Caja externa para disco de 2,5\"", "Reaprovecha el disco de un portátil viejo para copias de seguridad",
    "Caja USB 3.0 para discos y SSD SATA de 2,5\".", 1890, 300, 300),
  at("hogar-airbnb", "enchufe-inteligente-wifi-x2", "Enchufes inteligentes Wi-Fi (2 uds.)", "Enciende y apaga calefactores o luces desde el móvil, también en casas de alquiler",
    "Enchufes con app y programación horaria. Útiles para dejar la calefacción encendida antes de que llegue el huésped.", 2490, 800, 300, ELECTRIC),
  at("mantenimiento", "kit-limpieza-pantalla-teclado", "Kit de limpieza para pantalla y teclado", "Spray, paño de microfibra y cepillo para portátil, móvil y monitor",
    "Lo que usamos en el taller para dejar los equipos como nuevos. No usar alcohol en pantallas sin antes probar en una esquina.", 1690, 250, 250),
];

export const PRAUVERDE_PRODUCTS: SeedProduct[] = [
  {
    storeKey: "prauverde",
    slug: "tijera-podar-bypass",
    name: "Tijera de podar bypass",
    subtitle: "Corte limpio en ramas verdes de hasta unos 2 cm: frutales, rosales y setos",
    description: `Tijera de una mano con hojas de corte cruzado (bypass), que cortan sin aplastar la rama. Es la que llevamos siempre en el cinturón.\n\n${PROVISIONAL}`,
    safetyInformation: "Herramienta cortante: guardar cerrada y fuera del alcance de los niños. Usar guantes. (Texto provisional.)",
    variant: { sku: "PV-PRUNER", name: "Unidad", priceGrossCents: 2990, supplierSku: "SIM-PRUNER-BYPASS", supplierCostCents: 900, supplierShippingCents: 350 },
    landing: {
      eyebrow: "Temporada de poda de invierno",
      headline: "La tijera de podar que llevamos en el cinturón todo el invierno.",
      subheadline: "Enero y febrero son buenos meses para podar frutales y rosales. Una tijera bypass corta limpio y la rama cicatriza mejor.",
      ctaLabel: "Ver la tijera",
      benefits: [
        { title: "Corte limpio", text: "Las hojas se cruzan como unas tijeras: no aplastan la rama verde." },
        { title: "Para todo el año", text: "Frutales en invierno, rosales en primavera, setos y flores en verano." },
        { title: "Consejo incluido", text: "Te enviamos una guía corta de poda de frutales para el clima de Asturias." },
      ],
      faq: [
        { q: "¿Hasta qué grosor corta?", a: "Ramas verdes de unos 2 cm. Para más grosor, mejor una tijera de dos manos." },
        { q: "¿Se puede afilar?", a: "Sí, con una piedra de afilar. Pendiente de confirmar si la hoja es recambiable." },
      ],
      seoTitle: "Tijera de podar bypass",
      seoDescription: "Tijera de podar bypass para frutales, rosales y setos, elegida por Prau Verde (Villaviciosa). Precio final con IVA.",
    },
  },
  {
    storeKey: "prauverde",
    slug: "tijera-dos-manos-ramas",
    name: "Tijera de dos manos para ramas",
    subtitle: "Para ramas gruesas de hasta unos 4 cm sin subirte a una escalera",
    description: `Tijera de mangos largos para ramas que la tijera de una mano no corta.\n\n${PROVISIONAL}`,
    safetyInformation: "Herramienta cortante. No usar cerca de cables eléctricos. (Texto provisional.)",
    variant: { sku: "PV-LOPPER", name: "Unidad", priceGrossCents: 3990, supplierSku: "SIM-LOPPER", supplierCostCents: 1400, supplierShippingCents: 550 },
    landing: {
      eyebrow: "Poda de frutales",
      headline: "Las ramas gruesas, desde el suelo y sin esfuerzo.",
      subheadline: "Mangos largos para llegar más alto y cortar ramas de hasta unos 4 cm.",
      ctaLabel: "Ver la tijera",
      benefits: [
        { title: "Más palanca", text: "Los mangos largos hacen la fuerza por ti." },
        { title: "Desde el suelo", text: "Llegas a ramas altas sin escalera." },
        { title: "Lo que no hacemos", text: "Para podas en altura o árboles grandes, llama a un profesional con equipo." },
      ],
      faq: [],
      seoTitle: "Tijera de dos manos para ramas",
      seoDescription: "Tijera de poda de dos manos para ramas gruesas. Elegida por Prau Verde.",
    },
  },
  {
    storeKey: "prauverde",
    slug: "manta-antiheladas",
    name: "Manta antiheladas 2 x 10 m",
    subtitle: "Tela que protege plantas y huerto de las heladas de invierno",
    description: `Velo de cultivo ligero que deja pasar luz y agua y protege de la helada nocturna.\n\n${PROVISIONAL}`,
    variant: { sku: "PV-FLEECE", name: "2 x 10 m", priceGrossCents: 2290, supplierSku: "SIM-FROST-FLEECE", supplierCostCents: 550, supplierShippingCents: 350 },
    landing: {
      eyebrow: "Heladas de enero",
      headline: "Que la helada no se lleve las plantas del huerto.",
      subheadline: "Cubre por la noche y destapa cuando suba la temperatura.",
      ctaLabel: "Ver la manta",
      benefits: [
        { title: "Deja respirar", text: "Pasa la luz y el agua: puedes dejarla puesta varios días." },
        { title: "Se recorta", text: "Corta a medida para bancales o arbustos." },
        { title: "Reutilizable", text: "Se guarda y vale para el próximo invierno." },
      ],
      faq: [],
      seoTitle: "Manta antiheladas para plantas",
      seoDescription: "Manta antiheladas de 2 x 10 m para huerto y jardín. Elegida por Prau Verde.",
    },
  },
  {
    storeKey: "prauverde",
    slug: "guantes-jardin-impermeables",
    name: "Guantes de jardín impermeables (2 pares)",
    subtitle: "Para trabajar con la hierba mojada sin acabar con las manos empapadas",
    description: `Guantes con palma recubierta, buen agarre y muñeca ajustada.\n\n${PROVISIONAL}`,
    variant: { sku: "PV-GLOVES-2", name: "Talla M/L (pendiente)", priceGrossCents: 2190, supplierSku: "SIM-GLOVES-2", supplierCostCents: 550, supplierShippingCents: 300 },
    landing: {
      eyebrow: "Para el jardín asturiano",
      headline: "Manos secas aunque la hierba esté empapada.",
      subheadline: "Palma recubierta e impermeable con buen agarre para herramientas.",
      ctaLabel: "Ver los guantes",
      benefits: [
        { title: "Impermeables", text: "Pensados para la humedad del norte." },
        { title: "Agarre", text: "Las herramientas no se resbalan." },
        { title: "Dos pares", text: "Uno puesto y otro secándose." },
      ],
      faq: [],
      seoTitle: "Guantes de jardín impermeables",
      seoDescription: "Guantes de jardinería impermeables, pack de 2 pares. Elegidos por Prau Verde.",
    },
  },
  {
    storeKey: "prauverde",
    slug: "kit-riego-goteo",
    name: "Kit de riego por goteo (30 m)",
    subtitle: "Para huerto, macetas y setos nuevos. Lo montas tú, sin obra",
    description: `Manguera, goteros y conectores para regar sin estar pendiente. No instalamos riego, pero este kit se monta sin herramientas.\n\n${PROVISIONAL}`,
    variant: { sku: "PV-DRIP-30", name: "30 m", priceGrossCents: 4990, supplierSku: "SIM-DRIP-KIT", supplierCostCents: 1800, supplierShippingCents: 550 },
    landing: {
      eyebrow: "Prepara la primavera",
      headline: "Riega el huerto sin estar pendiente de la manguera.",
      subheadline: "Un kit de goteo que montas en una tarde y conectas al grifo.",
      ctaLabel: "Ver el kit",
      benefits: [
        { title: "Sin obra", text: "Se conecta al grifo del jardín." },
        { title: "Ahorra agua", text: "El agua va directa a la raíz." },
        { title: "Ampliable", text: "Puedes añadir más goteros." },
      ],
      faq: [],
      seoTitle: "Kit de riego por goteo para huerto",
      seoDescription: "Kit de riego por goteo de 30 m para huerto y setos. Elegido por Prau Verde.",
    },
  },
];

const MESH_LANDING = ASTURTECH_PRODUCTS[0].landing!;

/**
 * Reference catalogue of a typical Spanish IT shop (models and orientative
 * prices), to preview the store until the wholesaler feeds are connected.
 */
export const ASTURTECH_REFERENCE: SeedProduct[] = REFERENCE_CATALOG.map((item) => {
  const t = referenceSupplierTerms(item);
  return {
    storeKey: "asturtech",
    category: item.category,
    slug: item.slug,
    brand: item.brand,
    name: item.name,
    subtitle: item.subtitle,
    specs: item.specs.map(([k, v]) => ({ k, v })),
    description: `${item.subtitle}.\n\nFicha de referencia: el modelo, el precio y la disponibilidad se confirmarán con el catálogo del mayorista.`,
    variant: { sku: `AT-${item.slug.toUpperCase()}`.slice(0, 60), name: "Unidad", priceGrossCents: t.priceGrossCents, supplierSku: t.supplierSku, supplierCostCents: t.costCents, supplierShippingCents: t.shippingCents },
    ...(item.slug === "tp-link-deco-x10-2-pack"
      ? { landing: { ...MESH_LANDING, eyebrow: "Wi-Fi en toda la casa", headline: "Wi-Fi que llega a todas las habitaciones. Y te lo dejamos instalado.", ctaLabel: "Ver el TP-Link Deco X10" } }
      : {}),
  };
});
