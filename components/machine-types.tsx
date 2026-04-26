import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const tipi = [
  {
    label: "Piattaforme a pantografo",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-pantografo",
    image: "/platform-scissor.jpg",
    desc: "Sollevamento verticale per interni e cantieri",
  },
  {
    label: "Piattaforme a braccio articolato",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-braccio-articolato",
    image: "/platform-articulated.jpg",
    desc: "Versatilità per spazi complessi e angoli",
  },
  {
    label: "Piattaforme a colonna",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-colonna",
    image: "/platform-vertical.jpg",
    desc: "Compatte e leggere per ambienti ridotti",
  },
  {
    label: "Piattaforme a braccio telescopico",
    href: "/shop/?e-filter-611b16c-pa_tipo-di-mezzo=piattaforme-a-braccio-telescopico",
    image: "/platform-telescopic.jpg",
    desc: "Massima portata e raggio di azione",
  },
]

export function MachineTypes() {
  return (
    <section
      aria-labelledby="machine-types-title"
      className="bg-muted/40 py-20 lg:py-28 relative overflow-hidden"
    >
      <div className="absolute inset-0 diag-stripes pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="section-num justify-center mb-4">
            <span>02</span>
            Cerca per modello
          </div>
          <h2
            id="machine-types-title"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-balance"
          >
            Hai una piattaforma specifica? Trova subito i ricambi compatibili
            <span className="brand-dot-lg" aria-hidden="true" />
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty">
            Seleziona il tipo del tuo mezzo: ti mostreremo solo i ricambi compatibili,
            filtrati per marca e modello.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tipi.map((t, i) => (
            <Link
              key={t.href}
              href={t.href}
              className="reveal card-hover group relative bg-background rounded-lg overflow-hidden border border-border hover:border-primary hover:shadow-xl transition-all"
              data-delay={`${i * 100}`}
            >
              <div className="aspect-[4/3] relative bg-muted overflow-hidden">
                <Image
                  src={t.image || "/placeholder.svg"}
                  alt={t.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider">
                  Compatibile
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-foreground leading-tight">
                  {t.label}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-snug">
                  {t.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  Trova ricambi
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
