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
