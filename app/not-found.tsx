import Link from "next/link"
import { ArrowRight, Search, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[60vh] flex items-center">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <div className="font-display text-8xl md:text-9xl font-bold text-primary leading-none">
            404
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-3 text-balance">
            Questo ricambio non è dove pensavi
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            La pagina che cerchi non esiste o è stata spostata. Ma il pezzo che ti serve
            quasi certamente è nel nostro catalogo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              <Search className="h-4 w-4" />
              Vai al catalogo
            </Link>
            <a
              href="tel:+393533296926"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border-2 border-foreground/20 font-bold hover:bg-foreground/5 transition-colors"
            >
              <Phone className="h-4 w-4" />
              Chiama un tecnico
            </a>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-8 text-sm text-muted-foreground hover:text-primary"
          >
            Torna alla home
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
