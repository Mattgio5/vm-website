import type { Metadata } from "next"
import { SITE_URL } from "@/lib/site"

/**
 * Page metadata with a complete Open Graph block. Next replaces the root
 * layout's `openGraph` wholesale when a page sets its own, so a page that sets
 * only `openGraph.url` loses the share image and site name.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/images/vm-logo.png",
}: {
  title: string
  description: string
  path: string
  image?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Varsity Mulching",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  }
}

type AreaServed = { "@type": string; name: string }

const COUNTIES: AreaServed[] = [
  { "@type": "AdministrativeArea", name: "Bucks County, PA" },
  { "@type": "AdministrativeArea", name: "Montgomery County, PA" },
]

/** `provider` points at the one real business (defined on the homepage). */
export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
  areaServed = COUNTIES,
}: {
  name: string
  serviceType: string
  description: string
  path: string
  areaServed?: AreaServed | AreaServed[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Varsity Mulching LLC",
      telephone: "+1-267-389-9789",
    },
    areaServed,
  }
}
