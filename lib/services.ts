/**
 * Every service we list, in display order: the /services page, the navbar,
 * the sitemap and the town pages all read from here.
 *
 * `town` marks the services that also get "[Service] in [Town]" pages
 * (see lib/service-areas). Edging, bed cleanup and add-ons are county-wide only.
 */

export const TOWN_SERVICE_SLUGS = [
  "mulching",
  "spring-cleanup",
  "weed-control",
  "bush-trimming",
  "fall-cleanup-leaf-removal",
  "aeration-overseeding",
] as const

export type TownServiceSlug = (typeof TOWN_SERVICE_SLUGS)[number]

export type Service = {
  /** Main page: /services/[slug] */
  slug: string
  title: string
  navLabel?: string
  navDescription: string
  tagline: string
  description: string
  features: string[]
  image: string
  /** Date the main page last changed in substance (sitemap lastmod). */
  updated: string
  priority: number
  town?: {
    slug: TownServiceSlug
    /** Used in headlines: "Mulching in Doylestown, PA". */
    label: string
    /** Matching quote-form checkboxes, best first; the first one on offer is ticked. */
    formOptions: string[]
  }
}

export const SERVICES: readonly Service[] = [
  {
    slug: "mulch-installation",
    title: "Mulch Installation",
    navDescription: "Premium mulch delivered and professionally installed",
    tagline: "Premium mulch, professionally installed",
    description:
      "We source the finest hardwood, cedar, and colored mulch varieties and install them to perfection. Our team prepares your beds, removes old material when needed, and applies a fresh, even layer that transforms your landscape.",
    features: [
      "Wide variety of mulch types and colors",
      "Old mulch removal available",
      "Professional-grade installation",
      "Bulk and residential quantities",
    ],
    image: "/images/service-mulch.webp",
    updated: "2026-12-31",
    priority: 0.85,
    town: { slug: "mulching", label: "Mulching", formOptions: ["Mulching"] },
  },
  {
    slug: "spring-cleanup",
    title: "Spring Cleanup",
    navDescription: "Clear out winter and get beds ready to grow",
    tagline: "Clear out winter, start the season right",
    description:
      "Winter debris cleared, perennials cut back, weeds pulled and beds edged, so the whole property is ready for the growing season and a fresh layer of mulch.",
    features: [
      "Winter debris removal",
      "Perennial cutbacks",
      "Weeding & bed edging",
      "Full haul-away",
    ],
    image: "/images/service-bed-cleanup.jpg",
    updated: "2026-12-31",
    priority: 0.8,
    town: {
      slug: "spring-cleanup",
      label: "Spring Cleanup",
      formOptions: ["Spring Cleanup", "Cleanup"],
    },
  },
  {
    slug: "edges",
    title: "Flower Bed Edging",
    navDescription: "Clean, crisp borders for your garden beds",
    tagline: "The detail that finishes a yard",
    description:
      "Hand-cut, deep, vertical edges that hold their shape all season. Sharp lines around every bed, with the same attention to detail on tight curves and corners as on long straight runs.",
    features: [
      "Hand-cut spade edges",
      "Deep, vertical trench",
      "Curved & straight runs",
      "Re-cut clean each spring",
    ],
    image: "/images/service-edges.webp",
    updated: "2026-12-31",
    priority: 0.8,
  },
  {
    slug: "weed-control",
    title: "Weed Control",
    navDescription: "Keep unwanted growth at bay year-round",
    tagline: "A discipline, not a one-time service",
    description:
      "We treat existing weeds with professional-grade herbicide, return a week later to pull them clean at the root, and lay down pre-emergent before mulching so new weeds don't break through.",
    features: [
      "Post-emergent treatment",
      "Manual root removal",
      "Pre-emergent application",
      "Landscape fabric option",
    ],
    image: "/images/service-weed.jpg",
    updated: "2026-12-31",
    priority: 0.8,
    town: { slug: "weed-control", label: "Weed Control", formOptions: ["Weeding"] },
  },
  {
    slug: "bush-trimming",
    title: "Bush Trimming",
    navDescription: "Shrubs shaped at the right time for each plant",
    tagline: "The right cut at the right time",
    description:
      "Overgrown shrubs brought back into shape and off your walkways, windows and siding. We time the cut to the plant, so you keep next year's flowers, and haul the trimmings away.",
    features: [
      "Shrub & hedge shaping",
      "Overgrowth cut back",
      "Timed around bloom",
      "Trimmings hauled away",
    ],
    image: "/images/service-supplements.jpg",
    updated: "2026-12-31",
    priority: 0.8,
    town: { slug: "bush-trimming", label: "Bush Trimming", formOptions: ["Bush Trimming"] },
  },
  {
    slug: "bed-cleanup",
    title: "Bed Cleanup",
    navDescription: "Seasonal refresh for pristine flower beds",
    tagline: "A clean slate for your beds",
    description:
      "A full reset for your beds: leaves, sticks, dead growth, old mulch, weeds — all of it cleared down to bare soil and hauled off the property the same day.",
    features: ["Debris & leaf removal", "Old mulch removal", "Weed removal", "Full haul-away"],
    image: "/images/service-bed-cleanup.jpg",
    updated: "2026-12-31",
    priority: 0.8,
  },
  {
    slug: "fall-cleanup",
    title: "Fall Cleanup & Leaf Removal",
    navDescription: "Whole-property leaf removal and haul-away",
    tagline: "Set your property up for winter",
    description:
      "Whole-property leaf, stick, and organic debris removal heading into winter — lawn and beds included. We touch up any thin spots in your mulch and haul everything off-site the same day.",
    features: [
      "Lawn + bed leaf removal",
      "Stick & branch removal",
      "Mulch touch-ups",
      "Full haul-away",
    ],
    image: "/images/service-cleanup.webp",
    updated: "2026-12-31",
    priority: 0.8,
    town: {
      slug: "fall-cleanup-leaf-removal",
      label: "Fall Cleanup & Leaf Removal",
      formOptions: ["Fall Cleanup", "Leaf Cleanup", "Cleanup"],
    },
  },
  {
    slug: "aeration-overseeding",
    title: "Core Aeration & Overseeding",
    navLabel: "Aeration & Overseeding",
    navDescription: "Relieve compaction, grow a thicker lawn",
    tagline: "A thicker, healthier lawn starts below the surface",
    description:
      "Core aeration removes small plugs of soil to relieve compaction, then we overseed immediately after so new grass gets better seed-to-soil contact. Best in late summer and early fall, with spring appointments too.",
    features: [
      "Relieves soil compaction",
      "Improves seed-to-soil contact",
      "Fills in thin or worn areas",
      "Builds a thicker, more resilient lawn",
    ],
    image: "/images/gallery/vm-gallery-05.webp",
    updated: "2026-12-31",
    priority: 0.75,
    town: {
      slug: "aeration-overseeding",
      label: "Core Aeration & Overseeding",
      formOptions: ["Core Aeration & Overseeding"],
    },
  },
  {
    slug: "supplements",
    title: "Supplements",
    navDescription: "Add-ons and follow-up services",
    tagline: "Extra touches for your yard",
    description:
      "Beyond our core services, we offer add-ons like bush removal, trimming, and planting, plus follow-up care including fall cleanups, bed maintenance, weed treatments, and aeration.",
    features: [
      "Bush removal & transplant",
      "Bush trimming",
      "Planting services",
      "Seasonal maintenance",
    ],
    image: "/images/service-supplements.jpg",
    updated: "2026-12-31",
    priority: 0.75,
  },
]

export type TownService = Service & { town: NonNullable<Service["town"]> }

/** The services with town pages, in TOWN_SERVICE_SLUGS order. */
export const TOWN_SERVICES: readonly TownService[] = TOWN_SERVICE_SLUGS.map(
  (slug) => SERVICES.find((s): s is TownService => s.town?.slug === slug)!,
)

export function getTownService(slug: string): TownService | undefined {
  return TOWN_SERVICES.find((s) => s.town.slug === slug)
}
