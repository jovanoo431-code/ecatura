import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Flame, Truck } from "lucide-react"

const products = [
  {
    sku: "GE-231931GT",
    title: "Luce stroboscopica GENIE",
    brand: "Genie",
    image: "/product-strobe.jpg",
    price: 21.2,
    oldPrice: 87.44,
    discount: 76,
    inStock: true,
    href: "/prodotto/ge-231931gt-luce-stroboscopica-genie/",
  },
  {
    sku: "GE-39542",
    title: "Molla a gas Genie",
    brand: "Genie",
    image: "/product-filter.jpg",
    price: 9.9,
    oldPrice: 13.68,
    discount: 28,
    inStock: true,
    href: "/prodotto/ge-39542-molla-a-gas-genie/",
  },
  {
    sku: "JLG-1001-110",
    title: "Joystick controllo proporzionale JLG",
    brand: "JLG",
    image: "/product-joystick.jpg",
    price: 289.0,
    oldPrice: 349.0,
    discount: 17,
    inStock: true,
    href: "#",
  },
  {
    sku: "HAU-2424A",
    title: "Filtro idraulico alta pressione Haulotte",
    brand: "Haulotte",
    image: "/product-filter.jpg",
    price: 42.8,
    oldPrice: 58.0,
    discount: 26,
    inStock: true,
    href: "#",
  },
]

function formatPrice(p: number) {
  return p.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
  })
}

export function FeaturedProducts() {
  return (
    <section
      aria-labelledby="offerte-title"
      className="bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-num mb-4">
              <span>03</span>
              <Flame className="h-3 w-3 text-destructive" /> Offerte del momento
            </div>
            <h2
              id="offerte-title"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-balance"
            >
              Sconti fino al 76% su ricambi selezionati
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Disponibilità limitata, fino a esaurimento scorte. Spedizione in 24/48h
              su tutti gli ordini.
            </p>
          </div>
          <Link
            href="/offerte"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-sm whitespace-nowrap self-start md:self-end"
          >
            Tutte le offerte
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p, i) => (
            <article
              key={p.sku}
              className="reveal card-hover group relative bg-card border border-border rounded-lg overflow-hidden hover:border-primary hover:shadow-xl transition-all flex flex-col"
              data-delay={`${i * 90}`}
            >
              <Link
                href={p.href}
                className="relative aspect-square bg-muted overflow-hidden block"
              >
                <Image
                  src={p.image || "/placeholder.svg"}
                  alt={`${p.title} - codice ${p.sku}`}
                  fill
                  className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="px-2.5 py-1 rounded-sm bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider">
                    -{p.discount}%
                  </span>
                </div>
              </Link>

              <div className="p-5 flex flex-col flex-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  {p.brand}
                </div>
                <Link href={p.href} className="block mt-1">
                  <h3 className="font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                </Link>
                <div className="mt-1 text-xs text-muted-foreground font-mono">
                  Cod. {p.sku}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {formatPrice(p.price)}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(p.oldPrice)}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Truck className="h-3.5 w-3.5" />
                  Spedizione 24/48h
                </div>

                <button
                  type="button"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-secondary-foreground font-semibold text-sm rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Aggiungi al carrello
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
