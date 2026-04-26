import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Phone,
  MessageCircle,
  Check,
  ChevronRight,
  Minus,
  Plus,
  Heart,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"

// In production this would come from a DB. Mocked here.
const PRODUCTS: Record<
  string,
  {
    title: string
    sku: string
    brand: string
    category: string
    categorySlug: string
    price: number
    oldPrice?: number
    rating: number
    reviewCount: number
    inStock: boolean
    stockCount: number
    images: string[]
    shortDesc: string
    description: string
    specs: { label: string; value: string }[]
    compat: string[]
  }
> = {
  "ec-joy-gs3084": {
    title: "Joystick di controllo per Genie GS-1930 / GS-2032",
    sku: "EC-JOY-GS3084",
    brand: "Genie",
    category: "Joystick e scatole controllo",
    categorySlug: "joystick-scatole-di-controllo",
    price: 245.0,
    oldPrice: 289.0,
    rating: 4.9,
    reviewCount: 87,
    inStock: true,
    stockCount: 14,
    images: ["/product-joystick.jpg", "/product-strobe.jpg", "/product-filter.jpg"],
    shortDesc:
      "Joystick di controllo proporzionale a 2 assi, certificato e compatibile con piattaforme verticali Genie GS-1930, GS-2032 e GS-2632.",
    description:
      "Joystick proporzionale ad alta precisione progettato per piattaforme verticali Genie. Costruzione robusta con manopola ergonomica, gommatura antiscivolo e pulsante uomo morto integrato. Cablaggio plug-and-play con connettore standard Genie. Resistente a polvere e umidità (IP65) per uso continuativo in cantiere.",
    specs: [
      { label: "Codice produttore", value: "GE-3084-A" },
      { label: "Tipo", value: "Joystick proporzionale 2 assi" },
      { label: "Tensione", value: "12-24V DC" },
      { label: "Grado IP", value: "IP65" },
      { label: "Connettore", value: "Standard Genie 6-pin" },
      { label: "Garanzia", value: "12 mesi" },
    ],
    compat: ["Genie GS-1930", "Genie GS-2032", "Genie GS-2632", "Genie GS-3232"],
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = PRODUCTS[slug] ?? Object.values(PRODUCTS)[0]
  return {
    title: `${p.title} | ${p.sku} | Ecatura`,
    description: `${p.shortDesc} Disponibile subito, spedizione 24/48h. Prezzo €${p.price.toFixed(2)} +IVA.`,
    alternates: { canonical: `/prodotto/${slug}` },
    openGraph: {
      title: p.title,
      description: p.shortDesc,
      images: [p.images[0]],
    },
  }
}

export default async function ProdottoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const p = PRODUCTS[slug] ?? Object.values(PRODUCTS)[0]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    sku: p.sku,
    mpn: p.sku,
    brand: { "@type": "Brand", name: p.brand },
    description: p.description,
    image: p.images.map((i) => `https://ecatura.it${i}`),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: p.rating,
      reviewCount: p.reviewCount,
    },
    offers: {
      "@type": "Offer",
      url: `https://ecatura.it/prodotto/${slug}`,
      priceCurrency: "EUR",
      price: p.price,
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "Ecatura" },
    },
  }

  return (
    <>
      <SiteHeader />
      <main className="bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="border-b border-border">
          <ol className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
            <li>
              <Link href="/" className="hover:text-primary">Home</Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <li>
              <Link href="/shop" className="hover:text-primary">Shop</Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <li>
              <Link href={`/categoria/${p.categorySlug}`} className="hover:text-primary">
                {p.category}
              </Link>
            </li>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <li className="text-foreground font-medium truncate max-w-[200px] md:max-w-none">
              {p.title}
            </li>
          </ol>
        </nav>

        {/* Product main */}
        <section className="mx-auto max-w-7xl px-6 py-10 grid lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-3">
            <div className="col-span-2 flex flex-col gap-3 order-2 lg:order-1">
              {p.images.map((img, i) => (
                <button
                  key={i}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 ${
                    i === 0 ? "border-primary" : "border-border"
                  } hover:border-primary transition-colors`}
                >
                  <Image
                    src={img}
                    alt={`${p.title} — vista ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
            <div className="col-span-10 order-1 lg:order-2">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-muted border border-border">
                <Image
                  src={p.images[0]}
                  alt={p.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {p.oldPrice && (
                  <span className="absolute top-5 left-5 px-3 py-1.5 rounded-md bg-destructive text-destructive-foreground text-sm font-bold">
                    -{Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <Link
                href={`/brand/${p.brand.toLowerCase()}`}
                className="text-xs uppercase tracking-wider font-bold text-primary hover:underline"
              >
                {p.brand}
              </Link>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs font-mono text-muted-foreground">
                SKU: {p.sku}
              </span>
            </div>

            <h1 className="font-display text-2xl md:text-3xl font-bold leading-tight text-balance mb-4">
              {p.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i <= Math.floor(p.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm">
                <span className="font-bold">{p.rating}</span>
                <span className="text-muted-foreground"> · {p.reviewCount} recensioni</span>
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {p.shortDesc}
            </p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-5">
              {p.inStock ? (
                <span className="text-xs text-muted-foreground">
                  Spedizione entro 24h
                </span>
              ) : (
                <span className="text-xs font-semibold">Su ordinazione</span>
              )}
            </div>

            {/* Price */}
            <div className="mb-7 pb-6 border-b border-border">
              <div className="flex items-baseline gap-3">
                {p.oldPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    €{p.oldPrice.toFixed(2)}
                  </span>
                )}
                <span className="font-display text-4xl font-bold">
                  €{p.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">+IVA</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Prezzo IVA inclusa: €{(p.price * 1.22).toFixed(2)}
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="space-y-3 mb-6">
              <div className="flex gap-3">
                <div className="inline-flex items-center border border-border rounded-md overflow-hidden">
                  <button className="h-12 w-12 hover:bg-muted flex items-center justify-center" aria-label="Diminuisci quantità">
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    defaultValue={1}
                    min={1}
                    className="w-14 h-12 text-center font-bold bg-transparent outline-none"
                  />
                  <button className="h-12 w-12 hover:bg-muted flex items-center justify-center" aria-label="Aumenta quantità">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
                >
                  Aggiungi al carrello
                </button>
                <button
                  type="button"
                  aria-label="Aggiungi a preferiti"
                  className="h-12 w-12 rounded-md border border-border hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-md bg-secondary text-secondary-foreground font-bold hover:bg-secondary/90 transition-colors"
              >
                Compra ora — Checkout veloce
              </button>
            </div>

            {/* Quick contact */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              <a
                href="tel:+393533296926"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors"
              >
                <Phone className="h-4 w-4" />
                Chiama
              </a>
              <a
                href="https://wa.me/393533296926"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <ul className="space-y-3 pt-5 border-t border-border">
              {[
                { Icon: Truck, t: "Spedizione 24/48h", d: "Tracking incluso, gratis sopra €150" },
                { Icon: ShieldCheck, t: "Garanzia 12 mesi", d: "Su tutti i ricambi originali e compatibili" },
                { Icon: RotateCcw, t: "Reso gratuito 14 giorni", d: "Ordini sbagliati? Te lo cambiamo subito" },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="flex items-start gap-3">
                  <Icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold">{t}</div>
                    <div className="text-xs text-muted-foreground">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Tabs: Description / Specs / Compatibility */}
        <section className="border-t border-border bg-muted/40">
          <div className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold mb-4">Descrizione</h2>
                <p className="text-muted-foreground leading-relaxed">{p.description}</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold mb-4">
                  Specifiche tecniche
                </h2>
                <div className="rounded-lg border border-border bg-background overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody>
                      {p.specs.map((s, i) => (
                        <tr
                          key={s.label}
                          className={i % 2 === 0 ? "bg-muted/40" : ""}
                        >
                          <td className="px-4 py-3 font-semibold w-1/3">{s.label}</td>
                          <td className="px-4 py-3 text-muted-foreground">{s.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold mb-4">
                  Modelli compatibili
                </h2>
                <ul className="grid grid-cols-2 gap-2">
                  {p.compat.map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-background border border-border text-sm"
                    >
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-4">
                  Non vedi il tuo modello?{" "}
                  <Link href="/contatti" className="text-primary underline">
                    Contattaci per verifica compatibilità
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Sticky aside */}
            <aside className="lg:sticky lg:top-32 self-start space-y-5">
              <div className="rounded-xl bg-secondary text-secondary-foreground p-6 bracket-corners relative overflow-hidden">
                <div className="absolute inset-0 blueprint-dots opacity-40 pointer-events-none" aria-hidden />
                <div className="relative">
                  <h3 className="font-display text-lg font-bold mb-2">
                    Hai dubbi sulla compatibilità?
                  </h3>
                  <p className="text-sm text-on-dark mb-4">
                    Mandaci la matricola del mezzo: confermiamo il codice giusto entro 2 ore.
                  </p>
                  <Link
                    href="/contatti"
                    className="block text-center py-3 rounded-md bg-primary-bright text-primary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
                  >
                    Verifica gratuita
                  </Link>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span className="text-sm font-bold">Acquisto sicuro</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Pagamenti criptati, fatturazione PA elettronica, P.IVA accettata.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
