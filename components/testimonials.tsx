import { Star, Quote } from "lucide-react"

const reviews = [
  {
    quote:
      "Ricambio Genie ricevuto in 36 ore. La piattaforma era ferma da 3 giorni, con Ecatura sono ripartito subito. Prezzi onesti e supporto reale al telefono.",
    name: "Marco Bertin",
    role: "Titolare, Bertin Noleggi",
    rating: 5,
  },
  {
    quote:
      "Finalmente un fornitore che capisce il settore. Mi hanno aiutato a identificare un joystick obsoleto JLG che non riuscivo a trovare da nessuna parte.",
    name: "Andrea Conti",
    role: "Responsabile officina, Edilcantieri SpA",
    rating: 5,
  },
  {
    quote:
      "Lavoriamo con loro da 4 anni come rivenditori. Listini chiari, disponibilità ottima e fatturazione precisa. Consigliati a chi cerca affidabilità.",
    name: "Giulia Rossi",
    role: "Acquisti, Tecnoplatform Srl",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section
      aria-labelledby="reviews-title"
      className="bg-muted/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-num mb-4">
              <span>06</span>
              Recensioni verificate
            </div>
            <h2
              id="reviews-title"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-balance"
            >
              1.500+ aziende ci scelgono ogni giorno
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-primary text-primary"
                  aria-hidden="true"
                />
              ))}
            </div>
            <div>
              <div className="font-bold text-lg leading-none">4.9 / 5</div>
              <div className="text-xs text-muted-foreground mt-1">
                su oltre 850 recensioni
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <figure
              key={i}
              className="reveal card-hover relative bg-card border border-border rounded-lg p-7 hover:border-primary transition-colors"
              data-delay={`${i * 110}`}
            >
              <Quote
                className="absolute top-5 right-5 h-8 w-8 text-primary/20"
                aria-hidden="true"
              />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="text-foreground leading-relaxed">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <div className="font-semibold text-foreground">{r.name}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
