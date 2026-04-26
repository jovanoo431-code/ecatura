import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Search, SlidersHorizontal, Star, Check, ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"
import { PageHero } from "@/components/page-hero"
import { PriceRangeInput } from "@/components/shop/price-range-input"

export const metadata: Metadata = {
  title: "Shop ricambi piattaforme aeree | 15.000+ articoli | Ecatura",
  description:
    "Shop online Ecatura: oltre 15.000 ricambi originali e compatibili per piattaforme aeree Genie, JLG, Haulotte, Manitou, Skyjack. Filtra per categoria, brand e modello.",
  alternates: { canonical: "/shop" },
}

const categorie = [
  { label: "Batterie e caricabatterie", count: 412 },
  { label: "Componenti elettrici", count: 1847 },
  { label: "Componenti meccaniche", count: 2103 },
  { label: "Filtri", count: 386 },
  { label: "Joystick e scatole controllo", count: 234 },
  { label: "Parti del motore", count: 1502 },
  { label: "Parti idrauliche", count: 2941 },
  { label: "Ruote e pneumatici", count: 488 },
  { label: "Sicurezza e manutenzione", count: 671 },
  { label: "Trasmissioni", count: 312 },
]

const brands = [
  { label: "Genie", count: 4521 },
  { label: "JLG", count: 3892 },
  { label: "Haulotte", count: 2104 },
  { label: "Manitou", count: 1647 },
  { label: "Skyjack", count: 1431 },
  { label: "Snorkel", count: 821 },
  { label: "Niftylift", count: 412 },
]

const products = [
  {
    img: "/product-strobe.jpg",
    sku: "EC-STR-2401",
    title: "Lampeggiante stroboscopico LED 12-24V",
    brand: "Universale",
    price: 89.0,
    oldPrice: 119.0,
    inStock: true,
    rating: 4.8,
  },
  {
    img: "/product-joystick.jpg",
    sku: "EC-JOY-GS3084",
    title: "Joystick di controllo per Genie GS-1930 / GS-2032",
    brand: "Genie",
    price: 245.0,
    oldPrice: null,
    inStock: true,
    rating: 4.9,
  },
  {
    img: "/product-filter.jpg",
    sku: "EC-FIL-28160",
    title: "Filtro idraulico cartuccia 10µ JLG 70022128",
    brand: "JLG",
    price: 32.5,
    oldPrice: 42.0,
    inStock: true,
    rating: 4.7,
  },
  {
    img: "/platform-scissor.jpg",
    sku: "EC-MOT-44923",
    title: "Motorino avviamento Kubota D902 — Haulotte Compact",
    brand: "Haulotte",
    price: 312.0,
    oldPrice: null,
    inStock: false,
    rating: 4.9,
  },
  {
    img: "/product-strobe.jpg",
    sku: "EC-BAT-12V100",
    title: "Batteria Trazione 12V 100Ah AGM Deep Cycle",
    brand: "Universale",
    price: 199.0,
    oldPrice: 249.0,
    inStock: true,
    rating: 4.6,
  },
  {
    img: "/product-joystick.jpg",
    sku: "EC-VAL-4321",
    title: "Valvola idraulica direzionale Manitou 160 ATJ",
    brand: "Manitou",
    price: 178.0,
    oldPrice: null,
    inStock: true,
    rating: 4.8,
  },
  {
    img: "/product-filter.jpg",
    sku: "EC-FIL-AIR-9821",
    title: "Filtro aria motore Skyjack SJ III 4626",
    brand: "Skyjack",
    price: 24.9,
    oldPrice: null,
    inStock: true,
    rating: 4.5,
  },
  {
    img: "/platform-articulated.jpg",
    sku: "EC-PNE-15500",
    title: "Pneumatico solido 15x5 per piattaforme verticali",
    brand: "Universale",
    price: 145.0,
    oldPrice: 169.0,
    inStock: true,
    rating: 4.7,
  },
]

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Shop ricambi"
          title="15.000+ ricambi originali e compatibili"
          description="Trova il pezzo giusto in pochi click. Filtra per categoria, brand o modello del mezzo. Spedizione 24/48h con tracking incluso."
          breadcrumbs={[{ label: "Shop" }]}
        />

        <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar filters */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Search */}
            <div>
              <label htmlFor="shop-search" className="sr-only">
                Cerca ricambio
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="shop-search"
                  type="search"
                  placeholder="Cerca per codice o nome..."
                  className="w-full pl-10 pr-3 py-2.5 rounded-md border border-border bg-background text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <FilterBlock title="Categoria">
              <ul className="space-y-1.5">
                {categorie.map((c) => (
                  <li key={c.label}>
                    <label className="flex items-center justify-between text-sm hover:text-primary cursor-pointer group">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-border accent-primary"
                        />
                        {c.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{c.count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </FilterBlock>

            <FilterBlock title="Marca compatibile">
              <ul className="space-y-1.5">
                {brands.map((b) => (
                  <li key={b.label}>
                    <label className="flex items-center justify-between text-sm hover:text-primary cursor-pointer">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-border accent-primary"
                        />
                        {b.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{b.count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </FilterBlock>

            <FilterBlock title="Disponibilità">
              <ul className="space-y-1.5">
                <li>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 rounded border-border accent-primary"
                    />
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Disponibile subito
                    </span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border accent-primary"
                    />
                    Su ordinazione
                  </label>
                </li>
              </ul>
            </FilterBlock>

            <FilterBlock title="Prezzo">
              <PriceRangeInput />
            </FilterBlock>

            <button className="w-full py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
              Applica filtri
            </button>
          </aside>

          {/* Product grid */}
          <section className="lg:col-span-9" aria-label="Prodotti">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <p className="text-sm text-muted-foreground">
                Mostrando <span className="font-semibold text-foreground">8</span> di{" "}
                <span className="font-semibold text-foreground">15.247</span> ricambi
              </p>
              <div className="flex items-center gap-3">
                <button className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-md border border-border text-sm">
                  <SlidersHorizontal className="h-4 w-4" /> Filtri
                </button>
                <select
                  aria-label="Ordina per"
                  className="text-sm bg-background border border-border rounded-md px-3 py-2 outline-none cursor-pointer focus:border-primary"
                  defaultValue="popular"
                >
                  <option value="popular">Più venduti</option>
                  <option value="new">Novità</option>
                  <option value="price-asc">Prezzo: dal più basso</option>
                  <option value="price-desc">Prezzo: dal più alto</option>
                  <option value="rating">Più recensiti</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p) => (
                <article
                  key={p.sku}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                >
                  <Link href={`/prodotto/${p.sku.toLowerCase()}`} className="block relative aspect-square bg-muted overflow-hidden">
                    <Image
                      src={p.img}
                      alt={`${p.title} — ricambio compatibile ${p.brand}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                    {p.oldPrice && (
                      <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-destructive text-destructive-foreground text-xs font-bold">
                        -{Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%
                      </span>
                    )}
                  </Link>

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-primary">
                        {p.brand}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {p.sku}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm leading-snug text-balance min-h-[2.5rem]">
                      <Link
                        href={`/prodotto/${p.sku.toLowerCase()}`}
                        className="hover:text-primary transition-colors"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-foreground">{p.rating}</span>
                      <span>(124)</span>
                    </div>
                    <div className="flex items-end justify-between mt-3 pt-3 border-t border-border">
                      <div>
                        {p.oldPrice && (
                          <span className="text-xs text-muted-foreground line-through block">
                            €{p.oldPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-lg font-bold font-display">
                          €{p.price.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-muted-foreground ml-1">+IVA</span>
                      </div>
                      <button
                        type="button"
                        disabled={!p.inStock}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {p.inStock ? "Aggiungi" : "Avvisami"}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <nav
              aria-label="Paginazione"
              className="mt-10 flex items-center justify-center gap-2"
            >
              {[1, 2, 3, 4, "...", 28].map((p, i) => (
                <button
                  key={i}
                  className={`h-10 w-10 rounded-md text-sm font-semibold ${
                    p === 1
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border hover:bg-muted"
                  }`}
                >
                  {p}
                </button>
              ))}
            </nav>
          </section>
        </div>

        {/* SEO content */}
        <section className="bg-muted/40 py-14 border-t border-border">
          <div className="mx-auto max-w-4xl px-6 prose prose-slate">
            <h2 className="font-display text-2xl font-bold mb-4">
              Tutti i ricambi per piattaforme aeree in un unico shop
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ecatura è il punto di riferimento italiano per i ricambi destinati a
              piattaforme aeree, sollevatori telescopici e mezzi di sollevamento.
              Spediamo in tutta Italia in 24/48h, con un magazzino di oltre 15.000
              articoli sempre disponibili e un team tecnico pronto ad aiutarti
              nell&apos;identificazione del codice giusto.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-3">
              Lavoriamo con tutti i principali brand del settore: Genie, JLG, Haulotte,
              Manitou, Skyjack, Snorkel, Niftylift e molti altri. Ogni ricambio è
              testato e garantito, con possibilità di reso gratuito entro 14 giorni.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}

function FilterBlock({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border-b border-border pb-5">
      <h3 className="text-xs uppercase tracking-wider font-bold text-foreground mb-3 flex items-center gap-2">
        <Check className="h-3.5 w-3.5 text-primary" />
        {title}
      </h3>
      {children}
    </div>
  )
}
