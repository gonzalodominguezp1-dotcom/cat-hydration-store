import Link from "next/link";
import { formatEur } from "@/server/checkout/pricing";
import { parseSpecs } from "@/lib/specs";
import { ProductVisual } from "./product-visual";
import { QuickAdd } from "./quick-add";

export type ShopCardProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  subtitle: string | null;
  specs: unknown;
  variants: { id: string; priceGrossCents: number; stock: number }[];
};

export function StockLine({ stock }: { stock: number }) {
  if (stock <= 0) return <p className="flex items-center gap-1.5 text-xs text-ink-500"><span className="h-1.5 w-1.5 rounded-full bg-ink-300" />Sin stock ahora</p>;
  if (stock <= 3) return <p className="flex items-center gap-1.5 text-xs text-amber-700"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" />Últimas {stock} unidades</p>;
  return <p className="flex items-center gap-1.5 text-xs text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />En stock · envío 24/48 h</p>;
}

export function ShopProductCard({ p, icon }: { p: ShopCardProduct; icon?: string }) {
  const v = p.variants[0];
  const specs = parseSpecs(p.specs).slice(0, 3);
  return (
    <article className="group flex w-full min-w-0 flex-col rounded-lg border border-ink-100 bg-white p-3 transition-colors hover:border-ink-300">
      <Link href={`/productos/${p.slug}`} className="block">
        <ProductVisual icon={icon} brand={p.brand} />
        <h3 className="clamp-2 mt-3 min-h-[2.5rem] text-sm font-medium leading-5 text-ink-900 group-hover:text-accent">{p.name}</h3>
      </Link>
      {specs.length > 0 ? (
        <ul className="mt-2 space-y-0.5 text-xs text-ink-500">
          {specs.map((s) => <li key={s.k} className="truncate">{s.v}</li>)}
        </ul>
      ) : (
        p.subtitle && <p className="clamp-2 mt-2 text-xs text-ink-500">{p.subtitle}</p>
      )}
      <div className="mt-auto pt-3">
        <StockLine stock={v?.stock ?? 0} />
        <div className="mt-2 flex items-end justify-between gap-2">
          <p className="num text-lg font-semibold leading-none text-ink-900 sm:text-xl">{v ? formatEur(v.priceGrossCents) : "—"}</p>
          <QuickAdd variantId={v?.id} disabled={!v || v.stock <= 0} name={p.name} />
        </div>
      </div>
    </article>
  );
}
