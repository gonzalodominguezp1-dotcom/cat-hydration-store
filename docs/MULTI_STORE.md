# Varias tiendas con un solo back end

Desde el 22/12/2026 la misma aplicación sirve varias tiendas. Pedidos, pagos, proveedor, cola de
trabajos y panel son comunes; cada tienda tiene su dominio, sus colores, su catálogo y su producto
principal.

| Tienda | Dominio | Web principal | Producto principal inicial |
|---|---|---|---|
| `asturtech` | tienda.asturtechinformatica.es | asturtechinformatica.es | Kit Wi-Fi mesh de 2 nodos |
| `prauverde` | tienda.prauverde.es | prauverde.es | Tijera de podar bypass |
| `novaly` | (sin dominio, provisional) | — | Masajeador cervical |

## Cómo funciona

- `src/lib/stores.ts`: configuración de cada tienda (nombre, colores, textos, teléfono, dominios,
  datos del vendedor). El middleware elige la tienda por el `Host` y la pasa en `x-store-key`.
- `Product`, `Landing`, `Order`, `TrendReview` y `TrendCandidate` tienen `storeKey`. Una tienda
  solo muestra y vende sus productos (el checkout rechaza productos de otra tienda).
- Escaparate y Tendencias del panel tienen pestañas por tienda (`?store=asturtech`). Pedidos y
  Productos muestran a qué tienda pertenece cada fila.
- Rotación por demanda: cada tienda tiene su propia revisión semanal. El fichero lleva
  `"store": "asturtech"` y se guarda en `data/trend-reviews/asturtech/AAAA-MM-DD.json`. La
  rotación solo elige entre productos que encajen con la web (tecnología / jardín).
- Vista previa sin DNS: `http://asturtech.localhost:3000` o `http://localhost:3000/?tienda=prauverde`
  (el parámetro solo funciona fuera de producción o con `ALLOW_STORE_PREVIEW=true`).

## Publicar (pendiente del OK de Gonzalo)

1. Desplegar la app en un hosting aparte (Docker incluido; vale cualquier VPS o PaaS con Postgres).
2. En el DNS de cada dominio, crear `tienda` como CNAME (o A) hacia ese hosting y activar HTTPS.
   Si el DNS está en Cloudflare, se hace desde su panel.
3. Variables: `STORE_URL_ASTURTECH`, `STORE_URL_PRAUVERDE`, `DEFAULT_STORE`, más las del README.
4. En cada web, añadir al menú un enlace «Tienda» a su subdominio:
   `<a href="https://tienda.asturtechinformatica.es">Tienda</a>` /
   `<a href="https://tienda.prauverde.es">Tienda</a>`.

## Antes de vender de verdad

- Datos del vendedor (razón social, NIF, domicilio) y textos legales revisados para cada tienda.
- Proveedor UE real, fotos propias y certificados (CE en el kit Wi-Fi, el SSD y el hub).
- Confirmar los emails `tienda@asturtechinformatica.es` y `tienda@prauverde.es` (no comprobados).
- Los productos iniciales son una **propuesta** por encaje con cada web y temporada; costes
  estimados. La primera revisión semanal de cada tienda debe confirmarlos con fuentes con fecha.

## AsturTech como tienda de informática (22/12/2026)

- **Secciones** (`categories` en `src/lib/stores.ts`, campo `Product.category`): Redes y Wi-Fi,
  Teclados/ratones/webcams, Accesorios para portátil, Almacenamiento y copias, Hogar conectado y
  Airbnb, Limpieza y mantenimiento. El catálogo se filtra con `/productos?categoria=<slug>`.
- **Instalación**: las fichas de Redes, Hogar y Almacenamiento muestran «¿Te lo dejamos
  instalado?» con un enlace a WhatsApp para pedir precio cerrado (`localService`). El precio de la
  instalación lo decide Gonzalo; cuando lo fije se puede vender como opción en el carrito.
- **Fuera del catálogo**: portátiles, componentes, discos y memoria (márgenes mínimos y precios de
  memoria al alza). El SSD de 1 TB queda retirado (`active: false`) y se conserva para el historial.
- Catálogo inicial: 14 productos de marca blanca con **costes simulados**. El coste real de un
  kit mesh de marca (TP-Link Deco) deja margen ≈ 0 a 89,90 €: el margen está en la instalación.

## Varios proveedores por producto

- `SupplierOffer`: cada variante puede tener ofertas de varios proveedores (mismo producto, se
  cruzan por EAN, campo `Variant.ean`).
- Al sincronizar, la variante apunta a la oferta **más barata con stock** (coste + envío del
  proveedor) y su stock es la suma de todas. Las demás quedan de reserva.
- Al enviar un pedido, cada línea va al proveedor más barato con stock suficiente; la elección se
  guarda en `OrderItem.supplierId`, así un reintento nunca cambia de proveedor ni duplica pedidos.
- Panel → Productos y proveedores: por proveedor, qué se le compra («Sí, más barato») y qué es
  reserva.
- Para un proveedor real (Infortisa, Megasur, Globomatik, DMI...) hay que escribir su adaptador en
  `src/server/suppliers/` y cargar sus ofertas. Pedidos reales siguen bloqueados con
  `ALLOW_REAL_SUPPLIER_ORDERS=false`.

## Diseño de tienda de informática (23/12/2026)

- `layout: "shop"` en `src/lib/stores.ts` activa el diseño completo (solo AsturTech): aviso de
  tienda en pruebas, cabecera con buscador y teléfono, barra de categorías, portada con producto
  principal (la landing activa sigue mandando), categorías, carriles de productos, filtros por
  categoría/marca/precio, orden por precio, búsqueda (`/productos?q=`) y ficha con
  características, instalación y seguridad del producto. Componentes en `src/components/shop/`.
- Prau Verde y Novaly siguen con el diseño sencillo (`layout: "simple"`).
- Catálogo de referencia (`src/server/suppliers/reference-catalog.ts`): 43 modelos habituales de
  tiendas españolas con **precios orientativos** (23/12/2026) y **costes simulados**. Se sustituye
  por las ofertas reales de los mayoristas (cruce por EAN) cuando haya cuentas.
- Las fotos son un marcador con el dibujo de la categoría: las reales vendrán del feed del mayorista.
