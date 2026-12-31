import { googleReviews } from "@/lib/google-reviews"
import type { TownSlug } from "@/lib/service-areas/towns"
import { TOWN_SERVICE_SLUGS, type TownServiceSlug } from "@/lib/services"
import { testimonials, type Testimonial } from "@/lib/testimonials"

const ALL: readonly Testimonial[] = [...googleReviews, ...testimonials]

/**
 * Real reviews for a town page, from customers in that town or next door. Each
 * review belongs to one town, so no two towns' pages repeat it. `allLocal` is
 * false when a neighbor is shown, so the heading says "area".
 */
export function townReviews(
  town: TownSlug,
  service?: TownServiceSlug,
): { reviews: Testimonial[]; allLocal: boolean } {
  // Customers from the town itself before neighbors.
  const mine = ALL.filter((t) => t.town === town).sort(
    (a, b) => Number(!!a.place) - Number(!!b.place),
  )
  let reviews = mine.slice(0, 4)
  if (service) {
    // Reviews of this service come first. Each service starts at a different
    // review so a town's pages don't all show the same two.
    const start = mine.length ? (TOWN_SERVICE_SLUGS.indexOf(service) * 2) % mine.length : 0
    const rotated = [...mine.slice(start), ...mine.slice(0, start)]
    const covers = (t: Testimonial) => !!t.services?.includes(service)
    reviews = [...rotated.filter(covers), ...rotated.filter((t) => !covers(t))].slice(0, 2)
  }
  return { reviews, allLocal: reviews.every((t) => !t.place) }
}
