import Link from "next/link"
import {
  Battery,
  Cable,
  Cog,
  Box,
  Filter,
  Gamepad2,
  Wrench,
  Droplets,
  Settings,
  CircleDot,
  ShieldCheck,
  GitBranch,
  ArrowRight,
} from "lucide-react"

const categorie = [
  {
    label: "Batterie e caricabatterie",
    href: "/categoria/batterie-caricabatterie/",
    icon: Battery,
    count: 1240,
  },
  {
    label: "Componenti elettrici",
    href: "/categoria/componenti-elettrici/",
    icon: Cable,
    count: 2103,
  },
  {
    label: "Componenti meccaniche",
    href: "/categoria/componenti-meccaniche/",
    icon: Cog,
    count: 1820,
  },
  {
    label: "Componenti strutturali",
    href: "/categoria/componenti-strutturali/",
    icon: Box,
    count: 980,
  },
  {
    label: "Filtri",
    href: "/categoria/filtri/",
    icon: Filter,
    count: 643,
  },
  {
    label: "Joystick e scatole controllo",
    href: "/categoria/joystick-scatole-di-controllo/",
    icon: Gamepad2,
    count: 412,
  },
  {
    label: "Parti del motore",
    href: "/categoria/parti-del-motore/",
    icon: Wrench,
    count: 1567,
  },
  {
    label: "Parti idrauliche",
    href: "/categoria/parti-idrauliche/",
    icon: Droplets,
    count: 2244,
  },
  {
    label: "Parti meccaniche",
    href: "/categoria/parti-meccaniche/",
    icon: Settings,
    count: 1922,
  },
  {
    label: "Ruote e pneumatici",
    href: "/categoria/ruote-pneumatici/",
    icon: CircleDot,
    count: 380,
  },
  {
    label: "Sicurezza e manutenzione",
    href: "/categoria/sicurezza-manutenzione/",
    icon: ShieldCheck,
    count: 567,
  },
  {
    label: "Trasmissioni",
    href: "/categoria/trasmissioni/",
    icon: GitBranch,
    count: 489,
  },
]

export function CategoriesGrid() {
  return (
    <section
      id="categorie"
      aria-labelledby="categorie-title"
      className="bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="section-num mb-4">
              <span>01</span>
              Catalogo per categoria
            </div>
            <h2
              id="categorie-title"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-balance"
            >
              Tutto quello che ti serve, organizzato per categoria
              <span className="brand-dot-lg" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Naviga rapidamente tra le 12 macro-categorie. Ogni ricambio è verificato
              dai nostri tecnici prima di entrare a magazzino.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 text-sm whitespace-nowrap"
          >
            Vedi tutto il catalogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {categorie.map(({ label, href, icon: Icon, count }, i) => (
            <Link
              key={href}
              href={href}
              className="reveal card-hover group relative bg-card border border-border rounded-lg p-5 hover:border-primary hover:shadow-lg transition-all"
              data-delay={`${(i % 4) * 70}`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="h-12 w-12 rounded-md bg-muted group-hover:bg-primary transition-colors flex items-center justify-center">
                  <Icon className="h-6 w-6 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="font-semibold text-foreground text-base leading-tight mb-1">
                {label}
              </h3>
              <p className="text-xs text-muted-foreground">
                {count.toLocaleString("it-IT")} prodotti
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
