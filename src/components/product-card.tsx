import Link from "next/link";
import { formatEur } from "@/server/checkout/pricing";

type CardProduct = { id: string; slug: string; name: string; subtitle: string | null; variants: { priceGrossCents: number }[] };

export function ProductCard({ p }: { p: CardProduct }) {
  const prices = p.variants.map((v) => v.priceGrossCents);
  const from = prices.length ? Math.min(...prices) : null;
  return (
    <Link href={`/productos/${p.slug}`} className="rounded-xl border border-border bg-white p-5 hover:border-accent">
      <p className="font-medium">{p.name}</p>
      {p.subtitle && <p className="mt-1 text-sm text-muted">{p.subtitle}</p>}
      {from !== null && <p className="mt-3 font-semibold">{prices.length > 1 ? "desde " : ""}{formatEur(from)}</p>}
    </Link>
  );
}
