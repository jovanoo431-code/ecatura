import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { BrandsBar } from "@/components/brands-bar"
import { StatsBar } from "@/components/stats-bar"
import { CategoriesGrid } from "@/components/categories-grid"
import { MachineTypes } from "@/components/machine-types"
import { FeaturedProducts } from "@/components/featured-products"
import { WhyChoose } from "@/components/why-choose"
import { ProcessSteps } from "@/components/process-steps"
import { Testimonials } from "@/components/testimonials"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"
import { FloatingWhatsapp } from "@/components/floating-whatsapp"

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ecatura.it/#organization",
      name: "Ecatura",
      legalName: "Group C.S. Noleggi s.r.l.",
      url: "https://ecatura.it/",
      logo: "https://ecatura.it/ecatura-logo.svg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Santa Rosa 29",
        addressLocality: "Thiene",
        addressRegion: "VI",
        postalCode: "36016",
        addressCountry: "IT",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+39-353-3296926",
        contactType: "customer service",
        email: "info@ecatura.it",
        areaServed: "IT",
        availableLanguage: ["Italian", "English"],
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "850",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ecatura.it/#website",
      url: "https://ecatura.it/",
      name: "Ecatura",
      publisher: { "@id": "https://ecatura.it/#organization" },
      inLanguage: "it-IT",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://ecatura.it/?s={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Store",
      name: "Ecatura - Ricambi piattaforme aeree",
      image: "https://ecatura.it/hero-aerial-platform.jpg",
      "@id": "https://ecatura.it/",
      url: "https://ecatura.it/",
      telephone: "+39-353-3296926",
      priceRange: "€€",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Santa Rosa 29",
        addressLocality: "Thiene",
        postalCode: "36016",
        addressCountry: "IT",
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <SiteHeader />
      <main id="main">
        <Hero />
        <BrandsBar />
        <StatsBar />
        <CategoriesGrid />
        <MachineTypes />
        <FeaturedProducts />
        <WhyChoose />
        <ProcessSteps />
        <Testimonials />
        <CtaSection />
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </>
  )
}
