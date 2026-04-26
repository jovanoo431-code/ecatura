import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Truck,
  Headphones,
  ShieldCheck,
  CreditCard,
} from "lucide-react"

const shopLinks = [
  ["Batterie e caricabatterie", "/categoria/batterie-caricabatterie/"],
  ["Componenti elettrici", "/categoria/componenti-elettrici/"],
  ["Parti del motore", "/categoria/parti-del-motore/"],
  ["Filtri", "/categoria/filtri/"],
  ["Parti idrauliche", "/categoria/parti-idrauliche/"],
  ["Joystick e controllo", "/categoria/joystick-scatole-di-controllo/"],
  ["Parti meccaniche", "/categoria/parti-meccaniche/"],
  ["Sicurezza, manutenzione", "/categoria/sicurezza-manutenzione/"],
  ["Componenti strutturali", "/categoria/componenti-strutturali/"],
  ["Trasmissioni", "/categoria/trasmissioni/"],
  ["Ruote e pneumatici", "/categoria/ruote-pneumatici/"],
]

const companyLinks = [
  ["Chi siamo", "/chi-siamo"],
  ["Blog e guide", "/blog"],
  ["Contatti", "/contatti"],
  ["Richiedi preventivo", "/richiedi-preventivo"],
  ["Spedizioni e resi", "/spedizioni-resi"],
  ["FAQ", "/faq"],
  ["Offerte", "/offerte"],
]

const brandLinks = [
  ["Ricambi Genie", "/brand/genie"],
  ["Ricambi JLG", "/brand/jlg"],
  ["Ricambi Haulotte", "/brand/haulotte"],
  ["Ricambi Manitou", "/brand/manitou"],
  ["Ricambi Skyjack", "/brand/skyjack"],
]

const legalLinks = [
  ["Termini", "/termini"],
  ["Privacy", "/privacy"],
  ["Cookie", "/cookie"],
]

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground" aria-label="Piè di pagina">
      {/* Top trust strip */}
      <div className="border-b border-secondary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                Icon: Truck,
                title: "Spedizione 24/48h",
                desc: "In tutta Italia",
              },
              {
                Icon: ShieldCheck,
                title: "Qualità garantita",
                desc: "Originali e alternativi",
              },
              {
                Icon: Headphones,
                title: "Supporto tecnico",
                desc: "Lun-Ven 8:30-18:00",
              },
              {
                Icon: CreditCard,
                title: "Pagamenti sicuri",
                desc: "Carta, PayPal, Bonifico",
              },
            ].map(({ Icon, title, desc }) => (
              <li key={title} className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-md bg-primary-bright/15 border border-primary-bright/30 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-primary-bright" />
                </div>
                <div>
                  <div className="text-sm font-semibold leading-tight">{title}</div>
                  <div className="text-xs text-on-dark-muted mt-0.5">
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center mb-6" aria-label="Ecatura — Home">
              <img
                src="/ecatura-logo.svg"
                alt="Ecatura"
                width={200}
                height={28}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-on-dark leading-relaxed max-w-sm">
              Specialisti in ricambi per piattaforme aeree e mezzi di sollevamento. Da
              oltre 17 anni al fianco di professionisti, officine e aziende di
              noleggio.
            </p>

            {/* Stamp badge */}
            <div className="mt-5 stamp-badge text-primary-bright" style={{ borderColor: "rgba(255,255,255,0.18)", color: "var(--primary-bright)" }}>
              <span className="block h-1.5 w-1.5 bg-primary-bright rounded-[1px]" aria-hidden />
              Original Parts · Since 2008
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary-bright shrink-0 mt-0.5" />
                <span className="text-on-dark">
                  Group C.S. Noleggi s.r.l.
                  <br />
                  Via Santa Rosa 29, 36016 Thiene (VI) — Italia
                </span>
              </li>
              <li>
                <a
                  href="tel:+393533296926"
                  className="flex items-center gap-3 text-on-dark hover:text-primary-bright transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary-bright shrink-0" />
                  +39 353 3296 926
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ecatura.it"
                  className="flex items-center gap-3 text-on-dark hover:text-primary-bright transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary-bright shrink-0" />
                  info@ecatura.it
                </a>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary-bright font-bold mb-5 flex items-center gap-2">
              Shop per categoria
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary-bright font-bold mb-5 flex items-center gap-2">
              Brand
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {brandLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary-bright font-bold mb-5 flex items-center gap-2">
              Azienda
              <span className="brand-dot" aria-hidden="true" />
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-on-dark hover:text-primary-bright transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-12 lg:col-span-1">
            <h3 className="text-xs uppercase tracking-[0.2em] text-primary-bright font-bold mb-5">
              Newsletter
            </h3>
            <p className="text-sm text-on-dark mb-4">
              Sconti esclusivi e novità sui ricambi.
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="La tua email"
                aria-label="Email per newsletter"
                className="px-3 py-2.5 rounded-md bg-white/5 border border-white/15 text-sm text-on-dark placeholder:text-white/40 focus:border-primary-bright outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-md bg-primary-bright text-primary-foreground font-semibold text-sm hover:bg-white hover:text-primary transition-colors"
              >
                Iscriviti
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-dark-muted">
          <p>
            © {new Date().getFullYear()} Ecatura — Group C.S. Noleggi s.r.l. · P.IVA
            00000000000 · Tutti i diritti riservati
          </p>
          <ul className="flex items-center gap-5">
            {legalLinks.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-primary-bright transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
