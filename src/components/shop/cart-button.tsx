"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CART_EVENT, cartCount } from "@/lib/cart";
import { Icon } from "./icons";

export function CartButton() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(cartCount());
    update();
    window.addEventListener(CART_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(CART_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return (
    <Link href="/carrito" className="relative flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-white/10" aria-label={`Carrito, ${count} productos`}>
      <Icon name="cart" className="h-6 w-6" />
      <span className="hidden text-sm font-medium lg:inline">Carrito</span>
      {count > 0 && (
        <span className="absolute -top-0.5 left-5 min-w-[18px] rounded-full bg-highlight px-1 text-center text-[11px] font-semibold leading-[18px] text-navy-950 tabular-nums">{count}</span>
      )}
    </Link>
  );
}
