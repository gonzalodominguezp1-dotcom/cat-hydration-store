# Rotación de productos por tendencia

Desde el 22/12/2026 la tienda deja de ser de un nicho fijo (hidratación felina) y pasa a destacar
**el producto con más demanda del momento**, revisado cada semana. La marca "Novaly" es provisional.

## Cómo funciona

1. **Revisión semanal (Claude).** Cada lunes Claude investiga con fuentes **con fecha** (informes de
   TikTok Shop Europa, listas de productos ganadores, Google Trends, Amazon.es, proveedores UE) y
   escribe `data/trend-reviews/AAAA-MM-DD.json` (esquema en `src/lib/trends/score.ts`).
   No se inventan datos: cada candidato necesita **al menos 2 fuentes de los últimos 60 días**.
2. **Puntuación reproducible.** `pnpm trends:review data/trend-reviews/AAAA-MM-DD.json` valida el fichero,
   puntúa (demanda 30 %, momento 20 %, margen 20 %, envío desde la UE 15 %, competencia 10 %,
   devoluciones 5 %, menos penalización por riesgo regulatorio), guarda la revisión y genera
   `AAAA-MM-DD.report.md`.
3. **Reglas duras.** Se descarta un candidato si la contribución por unidad (antes de anuncios) es
   < 8 €, si el riesgo regulatorio es > 3/5 (alegaciones médicas, alimentos, juguetes sin CE...) o si
   le faltan fuentes frescas.
4. **Cambio conservador.** Solo se recomienda cambiar el producto principal si un candidato supera al
   actual en ≥ 10 %, o si el actual deja de cumplir las reglas. Cambiar cada semana destruye el
   aprendizaje de anuncios y el SEO.
5. **Aplicar el cambio.** En `/admin/tendencias` o `/admin/escaparate`, botón **"Hacer producto
   principal"**. La portada se construye a partir de la landing activa (tabla `Landing`), así que no
   hace falta tocar código. Los textos se editan en `/admin/escaparate`.
   Con `TREND_AUTO_SWAP="true"` el script aplica el cambio solo (por defecto está desactivado).

## Para añadir un producto nuevo

Ficha (`Product` + `Variant` enlazada a un proveedor) + landing (`Landing`). Hoy se hace por seed;
con un proveedor real, la ficha saldrá de su catálogo (adaptador en `src/server/suppliers/`).

## Prompt de la tarea programada semanal (pendiente de que Gonzalo la apruebe)

> Lunes 09:00 (hora de Madrid). En el repo `cat-hydration-store`, rama nueva desde `main`:
> 1. Investiga productos ganadores para España (y Alemania) de los últimos 30 días con fuentes con
>    fecha y URL. No inventes cifras. Incluye el producto principal actual y 4–6 alternativas.
> 2. Escribe `data/trend-reviews/<fecha>.json`, ejecuta `pnpm trends:review` y `pnpm test`.
> 3. Abre un PR con el informe y avisa a Gonzalo en el proyecto, en español y en 5 líneas:
>    recomendación, por qué, y si hace falta crear ficha/landing nueva.
> 4. Nunca: cobros reales, pedidos a proveedores, anuncios, servicios de pago ni publicar sin su OK.

## Límites

- Costes y envíos de las revisiones son **estimaciones**; no hay proveedor verificado.
- Productos eléctricos (como el masajeador) necesitan CE (LVD/EMC/RoHS), RAEE, GPSR y, si llevan
  batería, la normativa de pilas. Pedir certificados al proveedor antes de vender.
