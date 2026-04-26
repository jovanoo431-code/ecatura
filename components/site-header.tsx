"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Search,
  ShoppingCart,
  User,
  Phone,
  Mail,
  Truck,
  Menu,
  X,
  ChevronDown,
  FileText,
} from "lucide-react"

const categorie = [
  { label: "Batterie e caricabatterie", href: "/categoria/batterie-caricabatterie/" },
  { label: "Componenti elettrici", href: "/categoria/componenti-elettrici/" },
  { label: "Componenti meccaniche", href: "/categoria/componenti-meccaniche/" },
  { label: "Componenti strutturali", href: "/categoria/componenti-strutturali/" },
  { label: "Filtri", href: "/categoria/filtri/" },
  { label: "Joystick e scatole controllo", href: "/categoria/joystick-scatole-di-controllo/" },
  { label: "Parti del motore", href: "/categoria/parti-del-motore/" },
  { label: "Parti idrauliche", href: "/categoria/parti-idrauliche/" },
  { label: "Parti meccaniche", href: "/categoria/parti-meccaniche/" },
  { label: "Ruote e pneumatici", href: "/categoria/ruote-pneumatici/" },
  { label: "Sicurezza e manutenzione", href: "/categoria/sicurezza-manutenzione/" },
  { label: "Trasmissioni", href: "/categoria/trasmissioni/" },
]

const brands = ["Genie", "JLG", "Haulotte", "Manitou", "Skyjack", "Snorkel", "Niftylift"]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="hidden md:block bg-secondary text-on-dark text-xs">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:+393533296926"
              className="flex items-center gap-2 hover:text-primary-bright transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-primary-bright" />
              <span className="font-medium">+39 353 3296 926</span>
            </a>
            <a
              href="mailto:info@ecatura.it"
              className="flex items-center gap-2 hover:text-primary-bright transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-primary-bright" />
              info@ecatura.it
            </a>
            <span className="flex items-center gap-2 text-on-dark-muted">
              <Truck className="h-3.5 w-3.5" />
              Spedizione in 24/48h in tutta Italia
            </span>
          </div>
          <div className="flex items-center gap-4 text-on-dark">
            <Link href="/richiedi-preventivo" className="hover:text-primary-bright transition-colors">
              Richiedi preventivo
            </Link>
            <span className="opacity-30">|</span>
            <Link href="/contatti" className="hover:text-primary-bright transition-colors">
              Assistenza
            </Link>
            <span className="opacity-30">|</span>
            <span className="industrial-tag text-primary-bright">IT</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 flex items-center gap-4 md:gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Ecatura — Home">
            <img
              src="/ecatura-logo.svg"
              alt="Ecatura — Ricambi per piattaforme aeree"
              width={180}
              height={28}
              className="h-7 md:h-8 w-auto"
            />
          </Link>

          {/* Search bar */}
          <form
            role="search"
            className="hidden md:flex flex-1 max-w-2xl relative"
            action="/shop"
          >
            <div className="relative flex w-full rounded-md border border-border bg-muted/40 focus-within:border-primary focus-within:bg-background transition-colors">
              <select
                aria-label="Filtra per marca"
                className="text-sm bg-transparent border-r border-border px-3 py-2.5 outline-none cursor-pointer text-foreground"
                defaultValue=""
              >
                <option value="">Tutti i brand</option>
                {brands.map((b) => (
                  <option key={b} value={b.toLowerCase()}>
                    {b}
                  </option>
                ))}
              </select>
              <input
                type="search"
                name="s"
                placeholder="Cerca per codice, modello o descrizione (es. GE-39542)..."
                className="flex-1 bg-transparent px-4 py-2.5 outline-none text-sm placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Cerca"
                className="px-5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium text-sm rounded-r-md"
              >
                <Search className="h-4 w-4" />
                <span className="hidden lg:inline">Cerca</span>
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 md:gap-2 ml-auto">
            <Link
              href="/richiedi-preventivo"
              className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <FileText className="h-4 w-4" />
              Preventivo
            </Link>
            <Link
              href="/account"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <User className="h-4 w-4" />
              <span className="hidden md:inline">Accedi</span>
            </Link>
            <Link
              href="/carrello"
              className="relative flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden md:inline">Carrello</span>
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center">
                0
              </span>
            </Link>
            <button
              type="button"
              aria-label="Apri menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-md hover:bg-muted"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Categories nav (desktop) */}
        <nav
          aria-label="Categorie principali"
          className="hidden md:block border-t border-border"
        >
          <div className="mx-auto max-w-7xl px-6 flex items-center">
            <button
              type="button"
              onClick={() => setMegaOpen(!megaOpen)}
              className="flex items-center gap-2 px-4 py-3 -ml-4 bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Menu className="h-4 w-4" />
              Tutte le categorie
              <ChevronDown
                className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>
            <ul className="flex items-center gap-1 ml-2">
              {[
                ["Shop", "/shop"],
                ["Cerca per modello", "/cerca-per-modello"],
                ["Brand", "/brand"],
                ["Offerte", "/offerte"],
                ["Chi siamo", "/chi-siamo"],
                ["Blog", "/blog"],
                ["Contatti", "/contatti"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted/60 transition-colors block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground py-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>15.247 ricambi disponibili</span>
            </div>
          </div>

          {megaOpen && (
            <div className="border-t border-border bg-background shadow-lg">
              <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-3 gap-x-8 gap-y-2">
                {categorie.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="text-sm text-foreground/80 hover:text-primary py-2 hover:bg-muted/40 px-3 -mx-3 rounded-md transition-colors flex items-center justify-between group"
                  >
                    <span>{c.label}</span>
                    <ChevronDown className="h-4 w-4 -rotate-90 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-4 py-4 space-y-3">
            <form action="/shop" className="flex">
              <input
                type="search"
                placeholder="Cerca ricambio..."
                className="flex-1 px-4 py-3 rounded-l-md border border-border bg-muted/40 text-sm outline-none"
              />
              <button className="px-4 bg-primary text-primary-foreground rounded-r-md">
                <Search className="h-4 w-4" />
              </button>
            </form>
            <ul className="space-y-1">
              {categorie.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="block px-3 py-2.5 rounded-md hover:bg-muted text-sm font-medium"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
