import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { MobileCallButton } from "@/components/mobile-call-button"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesOverview, type ServiceCard } from "@/components/services/services-overview"
import { ServicesCta } from "@/components/services/services-cta"
import {
  FaqList,
  LocalPoints,
  PillLinks,
  SectionHeading,
  TownProof,
} from "@/components/service-areas/shared"
import { SERVICE_AREAS, getTown, quoteHref, serviceHref, townName, townPath } from "@/lib/service-areas"
import { TOWN_SERVICES } from "@/lib/services"
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo"

type Props = { params: Promise<{ town: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICE_AREAS.map((t) => ({ town: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const town = getTown((await params).town)
  if (!town) return {}
  return pageMetadata({
    title: `Landscaping in ${town.name}, PA`,
    description: town.metaDescription,
    path: townPath(town.slug),
    image: "/images/services-hero.webp",
  })
}

export default async function TownPage({ params }: Props) {
  const town = getTown((await params).town)
  if (!town) notFound()

  const path = townPath(town.slug)
  const cards: ServiceCard[] = TOWN_SERVICES.map((service) => ({
    key: service.slug,
    title: `${service.town.label} in ${town.name}`,
    tagline: service.tagline,
    description:
      town.services[service.town.slug]?.summary ??
      town.serviceNotes?.[service.town.slug] ??
      service.description,
    features: service.features,
    image: service.image,
    imageAlt: service.title,
    href: serviceHref(town, service),
  }))

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: `${town.name}, PA`, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `Landscaping in ${town.name}, PA`,
          serviceType: "Landscaping",
          description: town.metaDescription,
          path,
          areaServed: { "@type": town.schemaType, name: `${town.name}, PA` },
        })}
      />
      <Navbar />
      <ServicesHero
        eyebrow={town.county}
        title={`Landscaping in ${town.name}, PA`}
        description={town.summary}
      >
        <Link
          href={quoteHref(town.slug)}
          className="mt-8 inline-flex rounded-full bg-vm-gold px-7 py-3.5 text-base font-bold text-vm-navy transition-colors hover:bg-vm-gold-dark"
        >
          Get a Free Quote
        </Link>
      </ServicesHero>

      <section className="relative bg-background px-4 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="absolute top-0 right-0 left-0 flex flex-col">
          <div className="h-2.5 w-full bg-vm-gold" />
          <div className="h-2.5 w-full bg-vm-navy" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading>Your {town.name} Landscaping Crew</SectionHeading>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {town.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <LocalPoints heading={town.localHeading} points={town.localPoints} />
        </div>
      </section>

      <ServicesOverview
        services={cards}
        heading={`Our Services in ${town.name}`}
        intro="Choose a service for the details, or ask for a quote on several at once."
        linkLabel={(s) => s.title}
      />

      <section className="bg-background px-4 pb-20 md:px-12 md:pb-28 lg:px-20">
        <div className="mx-auto max-w-4xl space-y-14">
          <TownProof town={town.slug} name={town.name} />
          <FaqList heading={`${town.name} Questions`} faqs={town.faqs} />
          <PillLinks
            heading="Nearby Towns We Serve"
            links={town.nearby.map((slug) => ({
              href: townPath(slug),
              label: `Landscaping in ${townName(slug)}`,
            }))}
          />
        </div>
      </section>

      <ServicesCta
        heading={`Get a Quote for Your ${town.name} Yard`}
        quoteHref={quoteHref(town.slug)}
      />
      <Footer />
      <MobileCallButton />
    </main>
  )
}
