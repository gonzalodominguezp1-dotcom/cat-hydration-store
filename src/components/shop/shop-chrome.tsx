import Link from "next/link";
import type { StoreConfig } from "@/lib/stores";
import { CartButton } from "./cart-button";
import { Icon } from "./icons";

function Wordmark({ site }: { site: StoreConfig }) {
  return (
    <Link href="/" className="flex shrink-0 items-baseline gap-0.5 text-[22px] leading-none tracking-tight text-ink-900" aria-label={`${site.name} tienda, inicio`}>
      <span className="font-medium">Astur</span>
      <span className="font-bold">Tech</span>
      <span className="ml-1.5 rounded-[3px] bg-accent px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">tienda</span>
    </Link>
  );
}

function SearchBox({ className = "" }: { className?: string }) {
  return (
    <form action="/productos" role="search" className={`flex h-11 items-center rounded-md border border-ink-200 bg-white focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 ${className}`}>
      <Icon name="search" className="ml-3 h-5 w-5 text-ink-500" />
      <input name="q" type="search" placeholder="Busca portátiles, monitores, routers, marcas…" className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-ink-500" aria-label="Buscar productos" />
      <button className="mr-1 h-9 rounded bg-ink-900 px-4 text-sm font-medium text-white hover:bg-ink-700">Buscar</button>
    </form>
  );
}

export function ShopHeader({ site }: { site: StoreConfig }) {
  const tel = site.phone ? `tel:+34${site.phone.replace(/\s/g, "")}` : undefined;
  return (
    <header className="border-b border-ink-100 bg-white">
      <div className="bg-amber-50 text-amber-900">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-xs">
          Tienda en pruebas: precios orientativos y pago simulado. Todavía no se aceptan pedidos reales.
        </p>
      </div>
      <div className="border-b border-ink-100 text-xs text-ink-500">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4">
          {site.parentSite && <a href={site.parentSite.url} className="hover:text-ink-900">Servicio técnico en Villaviciosa y Gijón · {site.parentSite.name}</a>}
          <div className="hidden items-center gap-5 md:flex">
            <Link href="/seguimiento" className="hover:text-ink-900">Seguir mi pedido</Link>
            <Link href="/faq" className="hover:text-ink-900">Ayuda</Link>
            <Link href="/contacto" className="hover:text-ink-900">Contacto</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 lg:gap-8">
        <Wordmark site={site} />
        <SearchBox className="hidden flex-1 md:flex" />
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          {tel && (
            <a href={tel} className="hidden items-center gap-2 rounded-md px-2 py-1.5 hover:bg-ink-50 lg:flex">
              <Icon name="phone" className="h-5 w-5 text-accent" />
              <span className="leading-tight">
                <span className="block text-[11px] text-ink-500">¿Dudas? Te asesoramos</span>
                <span className="num block text-sm font-semibold text-ink-900">{site.phone}</span>
              </span>
            </a>
          )}
          <CartButton />
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden"><SearchBox /></div>
      <nav className="bg-ink-900 text-white" aria-label="Categorías">
        <div className="scrollbar-none mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-2 text-sm">
          <Link href="/productos" className="flex shrink-0 items-center gap-2 px-3 py-2.5 font-medium hover:bg-white/10">
            <Icon name="menu" className="h-4 w-4" /> Todo
          </Link>
          {site.categories.map((c) => (
            <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className="shrink-0 px-3 py-2.5 text-white/85 hover:bg-white/10 hover:text-white">
              {c.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function ServiceStrip({ site }: { site: StoreConfig }) {
  const icons = ["truck", "wrench", "shield", "return"];
  if (!site.serviceStrip?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink-100 bg-ink-100 lg:grid-cols-4">
      {site.serviceStrip.map((s, i) => (
        <div key={s.title} className="flex items-start gap-3 bg-white p-4">
          <Icon name={icons[i] ?? "check"} className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="text-sm font-semibold text-ink-900">{s.title}</p>
            <p className="text-xs text-ink-500">{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ShopFooter({ site }: { site: StoreConfig }) {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-ink-50 text-sm">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-lg tracking-tight text-ink-900"><span className="font-medium">Astur</span><span className="font-bold">Tech</span></p>
          <p className="mt-2 max-w-sm text-ink-500">Informática para casa y negocio, elegida y explicada por el servicio técnico de Villaviciosa. Si dudas entre dos modelos, llámanos antes de comprar.</p>
          {site.phone && <p className="num mt-4 font-semibold text-ink-900">{site.phone}</p>}
          <p className="text-ink-500">{site.supportEmail}</p>
        </div>
        <div>
          <p className="font-semibold text-ink-900">Tienda</p>
          <ul className="mt-3 space-y-2 text-ink-500">
            {site.categories.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/productos?categoria=${c.slug}`} className="hover:text-ink-900">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink-900">Ayuda</p>
          <ul className="mt-3 space-y-2 text-ink-500">
            <li><Link href="/seguimiento" className="hover:text-ink-900">Seguir mi pedido</Link></li>
            <li><Link href="/legal/envios" className="hover:text-ink-900">Envíos</Link></li>
            <li><Link href="/legal/devoluciones" className="hover:text-ink-900">Devoluciones y garantía</Link></li>
            <li><Link href="/faq" className="hover:text-ink-900">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto" className="hover:text-ink-900">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink-900">AsturTech</p>
          <ul className="mt-3 space-y-2 text-ink-500">
            {site.parentSite && <li><a href={site.parentSite.url} className="hover:text-ink-900">Servicio técnico</a></li>}
            {site.parentSite && <li><a href={`${site.parentSite.url}`} className="hover:text-ink-900">Diseño web para negocios</a></li>}
            <li><Link href="/legal/aviso-legal" className="hover:text-ink-900">Aviso legal</Link></li>
            <li><Link href="/legal/condiciones" className="hover:text-ink-900">Condiciones de venta</Link></li>
            <li><Link href="/legal/privacidad" className="hover:text-ink-900">Privacidad</Link></li>
            <li><Link href="/legal/cookies" className="hover:text-ink-900">Cookies</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-ink-500">
          <p>{site.seller.legalName} · {site.seller.taxId} · {site.seller.address}</p>
          <p>Precios con IVA incluido · Pago seguro con tarjeta</p>
        </div>
      </div>
    </footer>
  );
}
