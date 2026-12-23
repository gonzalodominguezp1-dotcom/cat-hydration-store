/**
 * REFERENCE catalogue for the AsturTech IT store while the wholesaler accounts
 * (Infortisa, Megasur, Globomatik, DMI) are not open yet.
 *
 * - Models are the usual ones in Spanish IT shops (Dec 2026). Prices are
 *   ORIENTATIVE retail prices (VAT incl.), rounded, taken or estimated from
 *   shop listings on 2026-12-23. Several Acer laptops come from a
 *   PcComponentes listing read that day; memory and storage reflect the 2026
 *   memory shortage. Nothing here is a supplier quote.
 * - Supplier cost is SIMULATED so that cost + supplier shipping = 85 % of
 *   the net price (typical thin IT margin) so the store can be previewed. Replace with real offers from the
 *   wholesalers' feeds (matched by EAN) before selling.
 */

export type ReferenceItem = {
  category: string;
  slug: string;
  brand: string;
  name: string;
  subtitle: string;
  /** Key specs; the first three are shown on product cards. */
  specs: [string, string][];
  priceEur: number;
  /** Bulky items cost more to ship from the wholesaler. */
  bulky?: boolean;
  /** Simulated stock (0 = out of stock in the preview). */
  stock?: number;
  /** Shown on the store home page. */
  featured?: boolean;
};

export const REFERENCE_CATALOG: ReferenceItem[] = [
  // Portátiles
  { category: "portatiles", slug: "acer-aspire-go-15-ryzen5-7430u", brand: "Acer", name: "Acer Aspire Go 15 AG15-42P", subtitle: "Portátil de 15,6\" para casa y estudios", specs: [["Procesador", "AMD Ryzen 5 7430U"], ["Memoria", "8 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "15,6\" Full HD"], ["Sistema", "Windows 11 Home"]], priceEur: 549, featured: true },
  { category: "portatiles", slug: "acer-aspire-lite-15-ultra5-115u", brand: "Acer", name: "Acer Aspire Lite AL15-54P", subtitle: "Ligero y con 16 GB para trabajar sin esperas", specs: [["Procesador", "Intel Core Ultra 5 115U"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "15,6\" Full HD"], ["Sistema", "Windows 11 Home"]], priceEur: 699 },
  { category: "portatiles", slug: "acer-extensa-15-i5-13420h-pro", brand: "Acer", name: "Acer Extensa 15 EX215-57", subtitle: "Para autónomos y oficinas, con Windows 11 Pro", specs: [["Procesador", "Intel Core i5-13420H"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "15,6\" Full HD"], ["Sistema", "Windows 11 Pro"]], priceEur: 749 },
  { category: "portatiles", slug: "acer-swift-go-14-ultra7-155u", brand: "Acer", name: "Acer Swift Go 14 SFG14-73", subtitle: "14\" de aluminio para llevar a todas partes", specs: [["Procesador", "Intel Core Ultra 7 155U"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "14\" 2,2K"], ["Sistema", "Windows 11 Home"]], priceEur: 1049 },
  { category: "portatiles", slug: "acer-chromebook-plus-514", brand: "Acer", name: "Acer Chromebook Plus 514", subtitle: "Sencillo y seguro para navegar, clases y correo", specs: [["Procesador", "AMD Ryzen 5 7520C"], ["Memoria", "8 GB"], ["Almacenamiento", "128 GB"], ["Pantalla", "14\" Full HD"], ["Sistema", "ChromeOS"]], priceEur: 399 },
  { category: "portatiles", slug: "lenovo-ideapad-slim-3-15-ryzen7", brand: "Lenovo", name: "Lenovo IdeaPad Slim 3 15", subtitle: "El portátil de todo uso que más recomendamos", specs: [["Procesador", "AMD Ryzen 7 7735HS"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "15,6\" Full HD IPS"], ["Sistema", "Windows 11 Home"]], priceEur: 729, featured: true },
  { category: "portatiles", slug: "hp-15-fd-core5-120u", brand: "HP", name: "HP 15-fd", subtitle: "Teclado numérico y batería para toda la jornada", specs: [["Procesador", "Intel Core 5 120U"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Pantalla", "15,6\" Full HD"], ["Sistema", "Windows 11 Home"]], priceEur: 679 },
  { category: "portatiles", slug: "acer-nitro-v-15-rtx5060", brand: "Acer", name: "Acer Nitro V 15 ANV15-52", subtitle: "Gaming con RTX 5060 y 32 GB de memoria", specs: [["Procesador", "Intel Core 9 270H"], ["Gráfica", "RTX 5060 8 GB"], ["Memoria", "32 GB"], ["Almacenamiento", "1 TB SSD"], ["Pantalla", "15,6\" 165 Hz"]], priceEur: 1499, stock: 3 },

  // Sobremesa y mini PC
  { category: "sobremesa", slug: "lenovo-ideacentre-mini-ultra5", brand: "Lenovo", name: "Lenovo IdeaCentre Mini", subtitle: "Un ordenador completo del tamaño de un libro", specs: [["Procesador", "Intel Core Ultra 5 125H"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Conexión", "Wi-Fi 6E, 2× HDMI"], ["Sistema", "Windows 11 Home"]], priceEur: 799 },
  { category: "sobremesa", slug: "hp-pro-mini-400-g9-i5", brand: "HP", name: "HP Pro Mini 400 G9", subtitle: "Para la recepción, la tienda o la oficina", specs: [["Procesador", "Intel Core i5-13500T"], ["Memoria", "16 GB"], ["Almacenamiento", "512 GB SSD"], ["Conexión", "Wi-Fi 6, DisplayPort"], ["Sistema", "Windows 11 Pro"]], priceEur: 849 },
  { category: "sobremesa", slug: "asturtech-pc-oficina-ryzen5", brand: "AsturTech", name: "PC Oficina AsturTech Ryzen 5", subtitle: "Montado y probado en nuestro taller de Villaviciosa", specs: [["Procesador", "AMD Ryzen 5 8600G"], ["Memoria", "16 GB DDR5"], ["Almacenamiento", "1 TB SSD NVMe"], ["Gráfica", "Radeon 760M integrada"], ["Sistema", "Windows 11 Pro"]], priceEur: 899, bulky: true, featured: true },
  { category: "sobremesa", slug: "asturtech-pc-gaming-rtx5060", brand: "AsturTech", name: "PC Gaming AsturTech RTX 5060", subtitle: "Para jugar en 1080p con todo al alto", specs: [["Procesador", "AMD Ryzen 5 7600"], ["Gráfica", "RTX 5060 8 GB"], ["Memoria", "32 GB DDR5"], ["Almacenamiento", "1 TB SSD NVMe"], ["Sistema", "Windows 11 Home"]], priceEur: 1249, bulky: true, stock: 2 },

  // Monitores
  { category: "monitores", slug: "lg-24mr400-24-ips", brand: "LG", name: "LG 24MR400 24\"", subtitle: "IPS Full HD a 100 Hz para la mesa de trabajo", specs: [["Tamaño", "23,8\""], ["Resolución", "1920 × 1080"], ["Panel", "IPS 100 Hz"], ["Conexiones", "HDMI, VGA"]], priceEur: 99, featured: true },
  { category: "monitores", slug: "samsung-s3-27-curvo", brand: "Samsung", name: "Samsung Essential S3 27\" curvo", subtitle: "27 pulgadas curvo para casa", specs: [["Tamaño", "27\""], ["Resolución", "1920 × 1080"], ["Panel", "VA 100 Hz"], ["Conexiones", "HDMI, VGA"]], priceEur: 139 },
  { category: "monitores", slug: "dell-p2425h-24-pro", brand: "Dell", name: "Dell P2425H 24\"", subtitle: "Ajustable en altura y giro: el de las oficinas", specs: [["Tamaño", "23,8\""], ["Resolución", "1920 × 1080"], ["Panel", "IPS 100 Hz"], ["Conexiones", "HDMI, DP, USB-C"]], priceEur: 219 },
  { category: "monitores", slug: "asus-vy279hf-27", brand: "ASUS", name: "ASUS VY279HF 27\"", subtitle: "IPS a 100 Hz con filtro de luz azul", specs: [["Tamaño", "27\""], ["Resolución", "1920 × 1080"], ["Panel", "IPS 100 Hz"], ["Conexiones", "HDMI"]], priceEur: 129 },
  { category: "monitores", slug: "lg-27gs75q-27-qhd-180", brand: "LG", name: "LG UltraGear 27GS75Q", subtitle: "QHD a 180 Hz para jugar y diseñar", specs: [["Tamaño", "27\""], ["Resolución", "2560 × 1440"], ["Panel", "IPS 180 Hz"], ["Conexiones", "HDMI, DP"]], priceEur: 249 },

  // Componentes
  { category: "componentes", slug: "amd-ryzen-5-7600", brand: "AMD", name: "AMD Ryzen 5 7600", subtitle: "6 núcleos AM5 con disipador incluido", specs: [["Núcleos / hilos", "6 / 12"], ["Frecuencia", "hasta 5,1 GHz"], ["Socket", "AM5"], ["Gráfica integrada", "Sí"]], priceEur: 199 },
  { category: "componentes", slug: "intel-core-i5-14400f", brand: "Intel", name: "Intel Core i5-14400F", subtitle: "10 núcleos LGA1700 para montar un PC equilibrado", specs: [["Núcleos / hilos", "10 / 16"], ["Frecuencia", "hasta 4,7 GHz"], ["Socket", "LGA1700"], ["Gráfica integrada", "No"]], priceEur: 169 },
  { category: "componentes", slug: "kingston-fury-beast-ddr5-16gb", brand: "Kingston", name: "Kingston FURY Beast DDR5 16 GB (2×8)", subtitle: "Kit DDR5 5600 MT/s", specs: [["Capacidad", "16 GB (2×8)"], ["Tipo", "DDR5"], ["Velocidad", "5600 MT/s"], ["Latencia", "CL40"]], priceEur: 219, stock: 4 },
  { category: "componentes", slug: "crucial-ddr4-16gb-sodimm", brand: "Crucial", name: "Crucial 16 GB DDR4 SO-DIMM", subtitle: "Ampliación de memoria para portátiles", specs: [["Capacidad", "16 GB"], ["Tipo", "DDR4 SO-DIMM"], ["Velocidad", "3200 MT/s"], ["Uso", "Portátil"]], priceEur: 109 },
  { category: "componentes", slug: "wd-blue-sn5000-1tb", brand: "WD", name: "WD Blue SN5000 1 TB", subtitle: "SSD NVMe para ampliar o revivir un equipo", specs: [["Capacidad", "1 TB"], ["Interfaz", "PCIe 4.0 NVMe M.2"], ["Lectura", "hasta 5150 MB/s"], ["Garantía", "5 años"]], priceEur: 149, stock: 6 },
  { category: "componentes", slug: "kingston-a400-480gb", brand: "Kingston", name: "Kingston A400 480 GB SATA", subtitle: "El SSD para cambiar el disco duro de un portátil viejo", specs: [["Capacidad", "480 GB"], ["Interfaz", "SATA 2,5\""], ["Lectura", "hasta 500 MB/s"], ["Garantía", "3 años"]], priceEur: 69 },
  { category: "componentes", slug: "msi-rtx-5060-ventus-2x", brand: "MSI", name: "MSI GeForce RTX 5060 Ventus 2X OC 8 GB", subtitle: "Gráfica para 1080p con DLSS 4", specs: [["Memoria", "8 GB GDDR7"], ["Conexión", "PCIe 5.0"], ["Salidas", "3× DP, 1× HDMI"], ["Fuente recomendada", "550 W"]], priceEur: 359, stock: 2 },
  { category: "componentes", slug: "msi-pro-b650m-p", brand: "MSI", name: "MSI PRO B650M-P", subtitle: "Placa base micro-ATX AM5", specs: [["Socket", "AM5"], ["Formato", "Micro-ATX"], ["Memoria", "DDR5, 4 ranuras"], ["M.2", "2 ranuras"]], priceEur: 129 },
  { category: "componentes", slug: "corsair-cx650-fuente", brand: "Corsair", name: "Corsair CX650 80 Plus Bronze", subtitle: "Fuente de alimentación fiable de 650 W", specs: [["Potencia", "650 W"], ["Certificación", "80 Plus Bronze"], ["Modular", "No"], ["Garantía", "5 años"]], priceEur: 69 },

  // Periféricos
  { category: "perifericos", slug: "logitech-mk270-combo", brand: "Logitech", name: "Logitech MK270 inalámbrico", subtitle: "Teclado y ratón inalámbricos en español", specs: [["Conexión", "Receptor USB 2,4 GHz"], ["Distribución", "Español (ñ)"], ["Pilas", "Hasta 36 meses"]], priceEur: 32, featured: true },
  { category: "perifericos", slug: "logitech-mx-master-3s", brand: "Logitech", name: "Logitech MX Master 3S", subtitle: "El ratón de los que pasan el día delante del ordenador", specs: [["Conexión", "Bluetooth / Logi Bolt"], ["Sensor", "8000 DPI"], ["Batería", "Recargable USB-C"]], priceEur: 99 },
  { category: "perifericos", slug: "logitech-mx-keys-s", brand: "Logitech", name: "Logitech MX Keys S", subtitle: "Teclado retroiluminado para varios equipos", specs: [["Conexión", "Bluetooth / Logi Bolt"], ["Distribución", "Español (ñ)"], ["Batería", "Recargable USB-C"]], priceEur: 109 },
  { category: "perifericos", slug: "logitech-c920-webcam", brand: "Logitech", name: "Logitech C920 HD Pro", subtitle: "La webcam Full HD de referencia para videollamadas", specs: [["Resolución", "1080p 30 fps"], ["Micrófono", "Estéreo"], ["Conexión", "USB-A"]], priceEur: 69 },
  { category: "perifericos", slug: "jabra-evolve2-30-auriculares", brand: "Jabra", name: "Jabra Evolve2 30 SE USB-C", subtitle: "Auriculares con micrófono para teletrabajo", specs: [["Tipo", "Diadema, estéreo"], ["Micrófono", "Con cancelación de ruido"], ["Conexión", "USB-C"]], priceEur: 79 },
  { category: "perifericos", slug: "logitech-z207-altavoces", brand: "Logitech", name: "Logitech Z207", subtitle: "Altavoces Bluetooth para el escritorio", specs: [["Potencia", "10 W"], ["Conexión", "Bluetooth y jack 3,5 mm"], ["Alimentación", "Corriente"]], priceEur: 45 },

  // Redes y Wi-Fi
  { category: "redes-wifi", slug: "tp-link-deco-x10-2-pack", brand: "TP-Link", name: "TP-Link Deco X10 (2 unidades)", subtitle: "Wi-Fi 6 mesh para toda la casa", specs: [["Estándar", "Wi-Fi 6 AX1500"], ["Cobertura", "hasta 370 m²"], ["Puertos", "2 Gigabit por nodo"]], priceEur: 89, featured: true },
  { category: "redes-wifi", slug: "tp-link-archer-ax55", brand: "TP-Link", name: "TP-Link Archer AX55", subtitle: "Router Wi-Fi 6 para sustituir el de la operadora", specs: [["Estándar", "Wi-Fi 6 AX3000"], ["Puertos", "4 Gigabit + WAN"], ["Extras", "OneMesh, VPN"]], priceEur: 79 },
  { category: "redes-wifi", slug: "tp-link-re315-repetidor", brand: "TP-Link", name: "TP-Link RE315 repetidor", subtitle: "Extiende el Wi-Fi a una habitación concreta", specs: [["Estándar", "Wi-Fi 5 AC1200"], ["Puerto", "1 Ethernet"], ["Compatible", "OneMesh"]], priceEur: 29 },
  { category: "redes-wifi", slug: "tp-link-ls1008g-switch", brand: "TP-Link", name: "TP-Link LS1008G switch 8 puertos", subtitle: "Más tomas de red cableada para oficina o tele", specs: [["Puertos", "8 Gigabit"], ["Gestión", "No gestionable"], ["Carcasa", "Plástico, sobremesa"]], priceEur: 22 },

  // Almacenamiento externo
  { category: "almacenamiento", slug: "seagate-expansion-2tb", brand: "Seagate", name: "Seagate Expansion 2 TB", subtitle: "Disco externo para copias de seguridad", specs: [["Capacidad", "2 TB"], ["Tipo", "HDD 2,5\" portátil"], ["Conexión", "USB 3.0"]], priceEur: 99 },
  { category: "almacenamiento", slug: "sandisk-ultra-flair-128gb", brand: "SanDisk", name: "SanDisk Ultra Flair 128 GB", subtitle: "Pendrive USB 3.0 metálico", specs: [["Capacidad", "128 GB"], ["Conexión", "USB 3.0"], ["Lectura", "hasta 150 MB/s"]], priceEur: 24 },
  { category: "almacenamiento", slug: "synology-ds224plus", brand: "Synology", name: "Synology DS224+ (sin discos)", subtitle: "NAS de 2 bahías: tu nube privada en casa o en la oficina", specs: [["Bahías", "2 × 3,5\""], ["Memoria", "2 GB"], ["Red", "2× Gigabit"]], priceEur: 349, bulky: true, stock: 1 },

  // Impresoras
  { category: "impresoras", slug: "hp-deskjet-2820e", brand: "HP", name: "HP DeskJet 2820e", subtitle: "Multifunción de tinta básica para casa", specs: [["Tipo", "Inyección de tinta, color"], ["Funciones", "Imprime, copia, escanea"], ["Conexión", "Wi-Fi"]], priceEur: 59, bulky: true },
  { category: "impresoras", slug: "epson-ecotank-et-2870", brand: "Epson", name: "Epson EcoTank ET-2870", subtitle: "Depósitos de tinta: miles de páginas sin cartuchos", specs: [["Tipo", "Inyección, depósitos recargables"], ["Funciones", "Imprime, copia, escanea"], ["Conexión", "Wi-Fi"]], priceEur: 219, bulky: true, featured: true },
  { category: "impresoras", slug: "brother-hl-l2445dw", brand: "Brother", name: "Brother HL-L2445DW", subtitle: "Láser monocromo con doble cara para oficina", specs: [["Tipo", "Láser monocromo"], ["Velocidad", "30 ppm"], ["Conexión", "Wi-Fi, USB"]], priceEur: 139, bulky: true },
];

/** Simulated supplier terms for a reference item (see header). */
export function referenceSupplierTerms(item: ReferenceItem) {
  const priceGrossCents = Math.round(item.priceEur * 100);
  const shippingCents = item.bulky ? 900 : 400;
  return {
    priceGrossCents,
    supplierSku: `REF-${item.slug.toUpperCase()}`,
    costCents: Math.max(100, Math.round((priceGrossCents / 1.21) * 0.85) - shippingCents),
    shippingCents,
    stock: item.stock ?? 25,
  };
}
