import type { TownServiceSlug } from "@/lib/services"
import type { TownSlug } from "./towns"

export type Faq = { question: string; answer: string }
export type Point = { title: string; description: string }

/**
 * One "[Service] in [Town]" page. Everything here must be specific to the
 * town. If a paragraph would read the same with another town's name swapped
 * in, it belongs on the main /services page instead.
 */
export type TownServiceCopy = {
  metaDescription: string
  /** Hero paragraph; also the card text on the town's hub. */
  summary: string
  /** Body paragraphs under the "About" heading. */
  about: string[]
  localHeading: string
  localPoints: Point[]
  faqs: Faq[]
}

export type Town = {
  slug: TownSlug
  county: "Bucks County" | "Montgomery County"
  /** schema.org type: boroughs are "City"; townships and villages "Place". */
  schemaType: "City" | "Place"
  metaDescription: string
  summary: string
  intro: string[]
  localHeading: string
  localPoints: Point[]
  faqs: Faq[]
  nearby: TownSlug[]
  /** Date the copy last changed (sitemap lastmod). */
  updated: string
  /** Hub card text for services that don't have a page in this town yet. */
  serviceNotes?: Partial<Record<TownServiceSlug, string>>
  /** A service page is published only when its copy exists here. */
  services: Partial<Record<TownServiceSlug, TownServiceCopy>>
}
