import Image from "next/image"
import Link from "next/link"
import {
  Package,
  Award,
  Truck,
  Headphones,
  ClipboardList,
  FileText,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

const features = [
  {
    icon: Package,
    title: "Ampio assortimento",
    desc: "Oltre 15.000 ricambi compatibili con i principali marchi di mezzi da sollevamento.",
  },
  {
    icon: Award,
    title: "Qualità certificata",
    desc: "Selezioniamo solo ricambi originali o alternativi testati, per garanzia di sicurezza e durata.",
  },
  {
    icon: Truck,
    title: "Spedizione rapida",
    desc: "Consegne in 24/48h in tutta Italia, anche con disponibilità immediata per le urgenze.",
  },
  {
    icon: Headphones,
    title: "Supporto tecnico",
    desc: "Ti aiutiamo a trovare il ricambio corretto in base a marca, modello e codice prodotto.",
  },
  {
    icon: ClipboardList,
    title: "Ordini personalizzati",
    desc: "Forniture dedicate e programmate per officine, aziende e rivenditori. Listini B2B disponibili.",
  },
  {
    icon: FileText,
    title: "Schede tecniche complete",
    desc: "Accesso a PDF e documentazione tecnica per ogni prodotto, per una scelta consapevole.",
  },
]

export function WhyChoose() {
  return (
    <section
      aria-labelledby="why-title"
      className="bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left: image + about */}
        <div className="reveal-left lg:col-span-5 lg:sticky lg:top-32">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-border bracket-corners">
            <Image
              src="/warehouse-parts.jpg"
              alt="Magazzino Ecatura con scaffalature di ricambi per piattaforme aeree"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary-foreground">
              <div className="text-xs uppercase tracking-[0.2em] text-primary-bright font-bold mb-2 flex items-center gap-2">
                <span className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]" aria-hidden />
                Il nostro magazzino
              </div>
              <p className="font-display text-xl font-bold leading-tight">
                Migliaia di ricambi, sempre pronti alla spedizione dalla nostra sede di
                Thiene (VI).
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="section-num mb-4">
              <span>04</span>
              Perché Ecatura
            </div>
            <h2
              id="why-title"
              className="font-display text-3xl md:text-4xl font-bold text-balance"
            >
              Esperienza, innovazione, dedizione
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Da oltre 17 anni supportiamo professionisti, officine e aziende di
              noleggio con ricambi di qualità, consulenza tecnica reale e prezzi
              competitivi. Niente call center, niente attese: parli direttamente con
              chi conosce le piattaforme aeree.
            </p>
            <Link
              href="/chi-siamo"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 text-sm"
            >
              Scopri di più su di noi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right: features grid */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="reveal card-hover group p-6 rounded-lg border border-border bg-card hover:border-primary hover:shadow-md transition-all"
              data-delay={`${(i % 2) * 90}`}
            >
              <div className="h-12 w-12 rounded-md bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                <Icon className="h-6 w-6 text-foreground group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display font-bold text-lg leading-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/0">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span className="text-foreground/80">Garantito</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
