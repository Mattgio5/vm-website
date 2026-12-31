import { SERVICE_AREAS, townServicePath, townsWithService } from "@/lib/service-areas"
import { getTownService, type TownServiceSlug } from "@/lib/services"
import { PillLinks } from "./shared"

/** Bottom of a main service page: links to each town's page for that service. */
export function ServiceTownLinks({ service }: { service: TownServiceSlug }) {
  const towns = townsWithService(service)
  const label = getTownService(service)?.town.label
  if (towns.length === 0 || !label) return null
  const others = SERVICE_AREAS.filter((t) => !towns.includes(t)).map((t) => t.name)

  return (
    <section className="bg-background px-4 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto max-w-4xl">
        <PillLinks
          heading={`${label} Near You`}
          links={towns.map((t) => ({
            href: townServicePath(t.slug, service),
            label: `${label} in ${t.name}`,
          }))}
        />
        {others.length > 0 && (
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Also serving {others.join(", ")} and nearby.
          </p>
        )}
      </div>
    </section>
  )
}
