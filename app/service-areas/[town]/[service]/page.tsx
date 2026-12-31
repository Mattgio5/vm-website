import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { MobileCallButton } from "@/components/mobile-call-button"
import { ServiceDetail } from "@/components/services/service-detail"
import { FaqList, LocalPoints, PillLinks, TownProof } from "@/components/service-areas/shared"
import {
  SERVICE_AREAS,
  getTown,
  getTownServiceCopy,
  publishedServices,
  quoteHref,
  serviceHref,
  townPath,
  townServicePath,
} from "@/lib/service-areas"
import { TOWN_SERVICES, getTownService } from "@/lib/services"
import { AERATION_SEASON } from "@/lib/aeration-season"
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo"

type Props = { params: Promise<{ town: string; service: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICE_AREAS.flatMap((town) =>
    publishedServices(town).map((s) => ({ town: town.slug, service: s.town.slug })),
  )
}

async function load(params: Props["params"]) {
  const { town: townSlug, service: serviceSlug } = await params
  const town = getTown(townSlug)
  const service = getTownService(serviceSlug)
  const copy = town && service && getTownServiceCopy(town, service.town.slug)
  return town && service && copy ? { town, service, copy } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await load(params)
  if (!page) return {}
  const { town, service, copy } = page
  return pageMetadata({
    title: `${service.town.label} in ${town.name}, PA`,
    description: copy.metaDescription,
    path: townServicePath(town.slug, service.town.slug),
    image: service.image,
  })
}

export default async function TownServicePage({ params }: Props) {
  const page = await load(params)
  if (!page) notFound()
  const { town, service, copy } = page

  const slug = service.town.slug
  const label = service.town.label
  const title = `${label} in ${town.name}, PA`
  const path = townServicePath(town.slug, slug)

  // Nearby towns' own page for this service where there is one, else their hub.
  const nearby = town.nearby.map((nearbySlug) => {
    const other = getTown(nearbySlug)!
    return other.services[slug]
      ? { href: townServicePath(nearbySlug, slug), label: `${label} in ${other.name}` }
      : { href: townPath(nearbySlug), label: `Landscaping in ${other.name}` }
  })

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: `${town.name}, PA`, path: townPath(town.slug) },
          { name: label, path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: title,
          serviceType: service.title,
          description: copy.metaDescription,
          path,
          areaServed: { "@type": town.schemaType, name: `${town.name}, PA` },
        })}
      />
      <Navbar />
      <ServiceDetail
        title={title}
        tagline={service.tagline}
        description={copy.summary}
        longDescription={copy.about.join("\n\n")}
        aboutHeading={`${label} for ${town.name} Homes`}
        image={service.image}
        imageAlt={service.title}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/service-areas" },
          { name: town.name, href: townPath(town.slug) },
        ]}
        breadcrumbLabel={label}
        quoteHref={quoteHref(town.slug, slug)}
        features={service.features}
        featuresInSidebar
        relatedHeading={`More in ${town.name}`}
        relatedServices={TOWN_SERVICES.filter((s) => s !== service).map((s) => ({
          slug: s.slug,
          title: s.town.label,
          href: serviceHref(town, s),
        }))}
      >
        <div className="mt-14 space-y-14">
          {slug === "aeration-overseeding" && AERATION_SEASON && (
            <div className="rounded-2xl border border-vm-gold/30 bg-vm-gold/5 p-6 md:p-8">
              <h2 className="font-varsity text-xl tracking-wide text-vm-navy uppercase md:text-2xl">
                {AERATION_SEASON.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
                {AERATION_SEASON.body}
              </p>
            </div>
          )}
          <LocalPoints heading={copy.localHeading} points={copy.localPoints} />
          <TownProof town={town.slug} name={town.name} service={slug} />
          <FaqList heading={`${town.name} ${label} Questions`} faqs={copy.faqs} />
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Want the full rundown of how we work? See our main{" "}
            <Link
              href={`/services/${service.slug}`}
              className="font-semibold text-vm-navy underline underline-offset-4 hover:text-vm-blue-dark"
            >
              {service.title.toLowerCase()} page
            </Link>
            .
          </p>
          <PillLinks heading="Nearby Towns" links={nearby} />
        </div>
      </ServiceDetail>
      <Footer />
      <MobileCallButton />
    </main>
  )
}
