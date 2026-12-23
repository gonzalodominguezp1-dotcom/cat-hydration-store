import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";
import { getCurrentStore } from "@/server/storefront/current-store";
import { ShopFooter, ShopHeader } from "@/components/shop/shop-chrome";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const site = await getCurrentStore();
  const name = site.label ? `${site.name} ${site.label}` : site.name;
  return {
    metadataBase: new URL(site.url),
    title: { default: `${name} · ${site.tagline}`, template: `%s · ${name}` },
    description: site.description,
    openGraph: { siteName: name, locale: "es_ES", type: "website" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = await getCurrentStore();
  const t = site.theme;
  const themeVars = {
    "--background": t.background,
    "--foreground": t.foreground,
    "--muted": t.muted,
    "--accent": t.accent,
    "--accent-soft": t.accentSoft,
    "--border": t.border,
    "--accent-strong": t.accentStrong ?? t.accent,
  } as CSSProperties;

  if (site.layout === "shop") {
    return (
      <html lang="es" data-store={site.key} style={themeVars} className={plex.variable}>
        <body className="shop antialiased min-h-screen flex flex-col bg-white text-ink-900">
          <ShopHeader site={site} />
          <main className="flex-1">{children}</main>
          <ShopFooter site={site} />
        </body>
      </html>
    );
  }

  return (
    <html lang="es" data-store={site.key} style={themeVars}>
      <body className="antialiased min-h-screen flex flex-col">
        {site.parentSite && (
          <div className="bg-accent text-white text-xs">
            <div className="mx-auto max-w-5xl px-4 h-8 flex items-center justify-between gap-4">
              <a href={site.parentSite.url} className="hover:underline">← Volver a {site.parentSite.name}</a>
              {site.phone && <a href={`tel:+34${site.phone.replace(/\s/g, "")}`} className="hidden sm:inline hover:underline">¿Dudas? {site.phone}</a>}
            </div>
          </div>
        )}
        <header className="border-b border-border bg-white/80">
          <nav className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between gap-4">
            <Link href="/" className="font-semibold tracking-tight whitespace-nowrap">
              {site.name}
              {site.label && <span className="ml-1.5 font-normal text-accent">{site.label}</span>}
            </Link>
            <div className="flex items-center gap-4 sm:gap-5 text-sm">
              <Link href="/" className="hidden sm:inline">Destacado</Link>
              <Link href="/productos">Catálogo</Link>
              <Link href="/faq" className="hidden sm:inline">FAQ</Link>
              <Link href="/carrito" className="rounded-full bg-accent text-white px-3 py-1.5">
                Carrito
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border mt-16 text-sm text-muted">
          <div className="mx-auto max-w-5xl px-4 py-8 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="font-medium text-foreground">{site.name}</p>
              <p className="mt-1">{site.seller.legalName}</p>
              <p>{site.seller.taxId}</p>
              <p>{site.seller.address}</p>
              {site.parentSite && <p className="mt-2"><a href={site.parentSite.url} className="underline">{site.parentSite.name}</a></p>}
            </div>
            <ul className="space-y-1">
              <li><Link href="/legal/aviso-legal">Aviso legal</Link></li>
              <li><Link href="/legal/condiciones">Condiciones de venta</Link></li>
              <li><Link href="/legal/devoluciones">Devoluciones y garantía</Link></li>
              <li><Link href="/legal/envios">Envíos</Link></li>
            </ul>
            <ul className="space-y-1">
              <li><Link href="/legal/privacidad">Privacidad</Link></li>
              <li><Link href="/legal/cookies">Cookies</Link></li>
              <li><Link href="/seguimiento">Seguimiento de pedido</Link></li>
              <li><Link href="/contacto">Contacto</Link></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
