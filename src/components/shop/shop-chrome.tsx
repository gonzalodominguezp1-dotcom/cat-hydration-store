import Link from "next/link";
import type { StoreConfig } from "@/lib/stores";
import { CartButton } from "./cart-button";
import { Icon } from "./icons";

function Wordmark({ site }: { site: StoreConfig }) {
  return (
    <Link href="/" className="flex shrink-0 items-baseline gap-0.5 text-[22px] leading-none tracking-tight text-white" aria-label={`${site.name} tienda, inicio`}>
      <span className="font-medium">Astur</span>
      <span className="font-bold text-highlight">Tech</span>
      <span className="ml-1.5 rounded-[3px] bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">tienda</span>
    </Link>
  );
}

function SearchBox({ className = "" }: { className?: string }) {
  return (
    <form action="/productos" role="search" className={`flex h-11 items-center rounded-md bg-white focus-within:ring-2 focus-within:ring-highlight ${className}`}>
      <Icon name="search" className="ml-3 h-5 w-5 text-ink-500" />
      <input name="q" type="search" placeholder="Busca portátiles, monitores, routers, marcas…" className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-ink-500" aria-label="Buscar productos" />
      <button className="mr-1 h-9 rounded bg-highlight px-4 text-sm font-semibold text-navy-950 hover:brightness-95">Buscar</button>
    </form>
  );
}

export function ShopHeader({ site }: { site: StoreConfig }) {
  const tel = site.phone ? `tel:+34${site.phone.replace(/\s/g, "")}` : undefined;
  return (
    <header className="bg-navy-900 text-white">
      <div className="bg-amber-50 text-amber-900">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center text-xs">
          Tienda en pruebas: precios orientativos y pago simulado. Todavía no se aceptan pedidos reales.
        </p>
      </div>
      <div className="bg-navy-950 text-xs text-white/60">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4">
          {site.parentSite && <a href={site.parentSite.url} className="hover:text-white">Servicio técnico en Villaviciosa y Gijón · {site.parentSite.name}</a>}
          <div className="hidden items-center gap-5 md:flex">
            <Link href="/seguimiento" className="hover:text-white">Seguir mi pedido</Link>
            <Link href="/faq" className="hover:text-white">Ayuda</Link>
            <Link href="/contacto" className="hover:text-white">Contacto</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 lg:gap-8">
        <Wordmark site={site} />
        <SearchBox className="hidden flex-1 md:flex" />
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          {tel && (
            <a href={tel} className="hidden items-center gap-2 rounded-md px-2 py-1.5 hover:bg-white/10 lg:flex">
              <Icon name="phone" className="h-5 w-5 text-highlight" />
              <span className="leading-tight">
                <span className="block text-[11px] text-white/60">¿Dudas? Te asesoramos</span>
                <span className="num block text-sm font-semibold text-white">{site.phone}</span>
              </span>
            </a>
          )}
          <CartButton />
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden"><SearchBox /></div>
      <nav className="bg-accent text-white" aria-label="Categorías">
        <div className="scrollbar-none mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-2 text-sm">
          <Link href="/productos" className="flex shrink-0 items-center gap-2 px-3 py-2.5 font-medium hover:bg-white/10">
            <Icon name="menu" className="h-4 w-4" /> Todo
          </Link>
          {site.categories.map((c) => (
            <Link key={c.slug} href={`/productos?categoria=${c.slug}`} className="shrink-0 px-3 py-2.5 text-white/90 hover:bg-white/15 hover:text-white">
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
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-navy-800 lg:grid-cols-4">
      {site.serviceStrip.map((s, i) => (
        <div key={s.title} className="flex items-start gap-3 bg-navy-900 p-4 text-white">
          <Icon name={icons[i] ?? "check"} className="mt-0.5 h-5 w-5 shrink-0 text-highlight" />
          <div>
            <p className="text-sm font-semibold">{s.title}</p>
            <p className="text-xs text-white/60">{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ShopFooter({ site }: { site: StoreConfig }) {
  return (
    <footer className="mt-20 bg-navy-950 text-sm text-white/60 [&_a:hover]:text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-lg tracking-tight text-white"><span className="font-medium">Astur</span><span className="font-bold text-highlight">Tech</span></p>
          <p className="mt-2 max-w-sm">Informática para casa y negocio, elegida y explicada por el servicio técnico de Villaviciosa. Si dudas entre dos modelos, llámanos antes de comprar.</p>
          {site.phone && <p className="num mt-4 font-semibold text-white">{site.phone}</p>}
          <p>{site.supportEmail}</p>
        </div>
        <div>
          <p className="font-semibold text-white">Tienda</p>
          <ul className="mt-3 space-y-2">
            {site.categories.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/productos?categoria=${c.slug}`}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Ayuda</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/seguimiento">Seguir mi pedido</Link></li>
            <li><Link href="/legal/envios">Envíos</Link></li>
            <li><Link href="/legal/devoluciones">Devoluciones y garantía</Link></li>
            <li><Link href="/faq">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">AsturTech</p>
          <ul className="mt-3 space-y-2">
            {site.parentSite && <li><a href={site.parentSite.url} className="hover:text-white">Servicio técnico</a></li>}
            {site.parentSite && <li><a href={`${site.parentSite.url}`}>Diseño web para negocios</a></li>}
            <li><Link href="/legal/aviso-legal">Aviso legal</Link></li>
            <li><Link href="/legal/condiciones">Condiciones de venta</Link></li>
            <li><Link href="/legal/privacidad">Privacidad</Link></li>
            <li><Link href="/legal/cookies">Cookies</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/50">
          <p>{site.seller.legalName} · {site.seller.taxId} · {site.seller.address}</p>
          <p>Precios con IVA incluido · Pago seguro con tarjeta</p>
        </div>
      </div>
    </footer>
  );
}
