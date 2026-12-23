import { Icon } from "./icons";

/**
 * Stand-in for the product photo until the wholesaler feed provides real
 * images: a neutral "studio" tile with the category drawing and the brand.
 */
export function ProductVisual({ icon, brand, size = "card" }: { icon?: string; brand?: string | null; size?: "card" | "large" }) {
  const large = size === "large";
  return (
    <div className={`relative grid aspect-square place-items-center overflow-hidden rounded-md bg-[#edf2f9]`}>
      <Icon name={icon ?? "box"} className={`relative text-ink-300 ${large ? "h-2/5 w-2/5" : "h-1/2 w-1/2"}`} strokeWidth={large ? 0.6 : 0.75} />
      {brand && (
        <span className={`absolute left-3 top-3 font-semibold uppercase tracking-wider text-ink-500 ${large ? "text-xs" : "text-[10px]"}`}>{brand}</span>
      )}
      {large && <span className="absolute bottom-3 right-3 text-[11px] text-ink-500">Foto del producto pendiente del mayorista</span>}
    </div>
  );
}
