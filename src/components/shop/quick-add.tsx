"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { Icon } from "./icons";

/** "Add to cart" button for product cards (one unit of the cheapest variant). */
export function QuickAdd({ variantId, disabled, name }: { variantId?: string; disabled?: boolean; name: string }) {
  const [added, setAdded] = useState(false);
  if (!variantId || disabled) {
    return <span className="text-xs text-ink-500">Sin stock</span>;
  }
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        addToCart(variantId, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
      }}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-sm sm:px-3 font-medium transition-colors ${added ? "bg-emerald-600 text-white" : "bg-accent text-white hover:bg-accent-strong"}`}
      aria-label={`Añadir ${name} al carrito`}
    >
      <Icon name={added ? "check" : "cart"} className="h-4 w-4" strokeWidth={2} />
      <span className="hidden sm:inline">{added ? "Añadido" : "Añadir"}</span>
    </button>
  );
}
