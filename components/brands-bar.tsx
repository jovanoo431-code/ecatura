const brands = [
  "Genie",
  "JLG",
  "Haulotte",
  "Manitou",
  "Skyjack",
  "Snorkel",
  "Niftylift",
  "Dingli",
  "Airo",
  "Magni",
  "Hinowa",
  "Palazzani",
]

export function BrandsBar() {
  return (
    <section
      aria-label="Brand compatibili"
      className="border-y border-border bg-background py-8"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Compatibili con i principali brand del settore
          </p>
          <span className="text-xs text-muted-foreground">
            +12 brand · Ricambi originali e alternativi certificati
          </span>
        </div>

        <div className="overflow-hidden">
          <div className="flex marquee gap-12 whitespace-nowrap">
            {[...brands, ...brands].map((b, i) => (
              <div
                key={`${b}-${i}`}
                className="flex items-center justify-center shrink-0 px-6"
              >
                <span className="font-display text-2xl md:text-3xl font-bold text-foreground/30 hover:text-foreground transition-colors tracking-tight">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
