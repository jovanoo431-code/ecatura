import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Search, ShieldCheck, Zap, Headphones } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Blueprint dot pattern */}
      <div className="absolute inset-0 blueprint-dots opacity-60 pointer-events-none" aria-hidden="true" />
      {/* Top accent strip */}
      <div
        className="absolute top-0 right-0 w-1/3 h-1.5 bg-primary-bright"
        aria-hidden="true"
      />
      {/* Industrial corner mark top-left */}
      <div className="hidden md:block absolute top-6 left-6 text-on-dark-muted text-[10px] font-display tracking-[0.3em] uppercase z-10" aria-hidden="true">
        EC<span className="text-primary-bright">·</span>01
      </div>
      {/* Industrial corner mark top-right */}
      <div className="hidden md:block absolute top-6 right-6 text-on-dark-muted text-[10px] font-display tracking-[0.3em] uppercase z-10" aria-hidden="true">
        IT<span className="text-primary-bright">·</span>VI
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 lg:pt-28 lg:pb-32 grid lg:grid-cols-12 gap-10 items-center">
        {/* Text */}
        <div className="lg:col-span-7 z-10">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-bright/15 border border-primary-bright/40 text-primary-bright text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-primary-bright animate-pulse" />
            Specialisti dal 2008 — Thiene (VI)
          </div>

          <h1 className="reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance" data-delay="80">
            Ricambi per piattaforme aeree.{" "}
            <span className="text-primary-bright">Subito disponibili,</span> sempre
            certificati<span className="brand-dot-lg" aria-hidden="true" />
          </h1>

          <p className="reveal mt-6 text-lg text-on-dark max-w-xl text-pretty leading-relaxed" data-delay="160">
            Oltre 15.000 ricambi originali e compatibili per Genie, JLG, Haulotte,
            Manitou, Skyjack e tutti i principali brand. Spedizione in 24/48h, supporto
            tecnico dedicato.
          </p>

          {/* Search box hero */}
          <form
            role="search"
            action="/shop"
            className="reveal mt-8 flex flex-col sm:flex-row gap-2 max-w-2xl"
            data-delay="220"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="search"
                name="s"
                placeholder="Codice produttore o modello del mezzo (es. Genie GS-1930)"
                className="w-full pl-12 pr-4 py-4 rounded-md bg-background text-foreground border-2 border-transparent focus:border-primary-bright outline-none text-base placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-primary-foreground font-bold rounded-md hover:bg-primary/90 transition-colors text-base whitespace-nowrap"
            >
              Cerca ricambio
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="text-on-dark-muted">Cerca rapida:</span>
            {["Filtri", "Batterie", "Joystick", "Pompe idrauliche", "Pneumatici"].map(
              (q) => (
                <Link
                  key={q}
                  href={`/shop?q=${encodeURIComponent(q.toLowerCase())}`}
                  className="text-on-dark hover:text-primary-bright border-b border-white/20 hover:border-primary-bright transition-colors"
                >
                  {q}
                </Link>
              ),
            )}
          </div>

          {/* Quick benefits */}
          <ul className="reveal mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl" data-delay="320">
            {[
              {
                Icon: Zap,
                title: "Spedizione 24/48h",
                desc: "Anche in giornata su ricambi critici",
              },
              {
                Icon: ShieldCheck,
                title: "Qualità certificata",
                desc: "Originali o alternativi testati",
              },
              {
                Icon: Headphones,
                title: "Supporto tecnico",
                desc: "Ti aiutiamo a trovare il pezzo giusto",
              },
            ].map(({ Icon, title, desc }) => (
              <li
                key={title}
                className="flex gap-3 p-4 rounded-md bg-white/[0.04] border border-white/10 hover:border-primary-bright/40 transition-colors"
              >
                <Icon className="h-5 w-5 text-primary-bright shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold leading-tight">{title}</div>
                  <div className="text-xs text-on-dark-muted leading-snug mt-0.5">
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="reveal-right lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden border-2 border-primary-bright/30 bracket-corners">
            <Image
              src="/hero-aerial-platform.jpg"
              alt="Piattaforma aerea telescopica gialla in alta quota — ricambi disponibili Ecatura"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-6 hidden lg:block bg-background text-foreground rounded-md shadow-2xl p-5 border border-border max-w-[260px]">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-md bg-primary flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="text-2xl font-bold font-display leading-none">98,4%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Ordini consegnati nei tempi
                </div>
              </div>
            </div>
          </div>

          {/* Floating quote card */}
          <div className="absolute -top-6 -right-2 hidden lg:block bg-primary text-primary-foreground rounded-md shadow-2xl p-4 max-w-[220px]">
            <div className="text-3xl font-bold font-display leading-none">15K+</div>
            <div className="text-xs font-semibold mt-1 leading-tight">
              Ricambi a magazzino pronti alla spedizione
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
