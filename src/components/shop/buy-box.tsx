"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { Icon } from "./icons";

export function BuyBox({ variantId, inStock }: { variantId?: string; inStock: boolean }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const step = (d: number) => setQty((q) => Math.max(1, Math.min(10, q + d)));
  return (
    <div>
      <div className="flex gap-2">
        <div className="flex h-12 items-center rounded-md border border-ink-200">
          <button type="button" onClick={() => step(-1)} className="h-full w-10 text-lg text-ink-700 hover:bg-ink-50" aria-label="Quitar uno">−</button>
          <span className="num w-8 text-center font-medium" aria-live="polite">{qty}</span>
          <button type="button" onClick={() => step(1)} className="h-full w-10 text-lg text-ink-700 hover:bg-ink-50" aria-label="Añadir uno">+</button>
        </div>
        <button
          type="button"
          disabled={!inStock || !variantId}
          onClick={() => {
            if (!variantId) return;
            addToCart(variantId, qty);
            setAdded(true);
          }}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-accent text-[15px] font-semibold text-white hover:bg-accent-strong disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-500"
        >
          <Icon name="cart" className="h-5 w-5" strokeWidth={2} />
          {inStock ? "Añadir al carrito" : "Sin stock"}
        </button>
      </div>
      {added && (
        <p className="mt-3 flex items-center justify-between rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          <span className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4" strokeWidth={2} /> Añadido al carrito</span>
          <Link href="/carrito" className="font-semibold underline">Ir al carrito</Link>
        </p>
      )}
    </div>
  );
}
