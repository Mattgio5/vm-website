import { TOWN_SERVICES, type TownService, type TownServiceSlug } from "@/lib/services"
import { doylestown } from "./doylestown"
import { newtown } from "./newtown"
import { newHope } from "./new-hope"
import { northWales } from "./north-wales"
import { otherTowns } from "./other-towns"
import { TOWNS, townName, type TownSlug } from "./towns"
import type { Town, TownServiceCopy } from "./types"

export type { Town, TownServiceCopy, Faq, Point } from "./types"

/**
 * Town pages: /service-areas/[town] and /service-areas/[town]/[service].
 *
 * To publish another service page, add its copy to that town's `services`.
 * The page, hub card, cross-links and sitemap entry all follow from that.
 */
const ALL: readonly Town[] = [doylestown, newtown, newHope, northWales, ...otherTowns]

export type NamedTown = Town & { name: string }

export const SERVICE_AREAS: readonly NamedTown[] = TOWNS.map(({ slug, name }) => {
  const town = ALL.find((t) => t.slug === slug)
  if (!town) throw new Error(`No service-area copy for ${slug}`)
  return { ...town, name }
})

export function getTown(slug: string): NamedTown | undefined {
  return SERVICE_AREAS.find((t) => t.slug === slug)
}

export const townPath = (town: TownSlug) => `/service-areas/${town}`

export const townServicePath = (town: TownSlug, service: TownServiceSlug) =>
  `/service-areas/${town}/${service}`

export function getTownServiceCopy(
  town: Town,
  service: TownServiceSlug,
): TownServiceCopy | undefined {
  return town.services[service]
}

/** The town's own page for a service, or the main service page until it has one. */
export function serviceHref(town: Town, service: TownService): string {
  return town.services[service.town.slug]
    ? townServicePath(town.slug, service.town.slug)
    : `/services/${service.slug}`
}

export function publishedServices(town: Town): TownService[] {
  return TOWN_SERVICES.filter((s) => town.services[s.town.slug])
}

/** Towns that have their own page for this service. */
export function townsWithService(service: TownServiceSlug): NamedTown[] {
  return SERVICE_AREAS.filter((t) => t.services[service])
}

/** Quote form with the service and city already filled in. */
export function quoteHref(town: TownSlug, service?: TownServiceSlug): string {
  const params = new URLSearchParams()
  if (service) params.set("service", service)
  params.set("town", town)
  return `/schedule-a-quote?${params}`
}

export { townName }
