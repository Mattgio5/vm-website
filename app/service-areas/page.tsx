import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesCta } from "@/components/services/services-cta"
import { SERVICE_AREAS, townPath } from "@/lib/service-areas"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Service Areas in Bucks & Montgomery County, PA",
  description:
    "Towns we serve for mulching, cleanups, weed control, bush trimming and aeration, including Doylestown, Newtown, New Hope, North Wales and Lansdale, PA.",
  path: "/service-areas",
  image: "/images/services-hero.webp",
})

const COUNTIES = ["Bucks County", "Montgomery County"] as const

export default function ServiceAreasPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ])}
      />
      <Navbar />
      <ServicesHero
        eyebrow="Service Areas"
        title="Where We Work"
        description="Based in Doylestown and serving homes across Bucks and Montgomery County. Find your town to see how we handle yards there."
      />
      <section className="relative bg-background px-4 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="absolute top-0 right-0 left-0 flex flex-col">
          <div className="h-2.5 w-full bg-vm-gold" />
          <div className="h-2.5 w-full bg-vm-navy" />
        </div>
        <div className="mx-auto max-w-7xl space-y-16">
          {COUNTIES.map((county) => (
            <div key={county}>
              <h2 className="font-varsity text-3xl tracking-wide text-vm-navy uppercase md:text-4xl">
                {county}
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_AREAS.filter((t) => t.county === county).map((town) => (
                  <Link
                    key={town.slug}
                    href={townPath(town.slug)}
                    className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-vm-blue/40 md:p-8"
                  >
                    <h3 className="text-lg font-bold text-vm-navy transition-colors group-hover:text-vm-blue-dark">
                      Landscaping in {town.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {town.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <p className="text-base leading-relaxed text-muted-foreground">
            Don&apos;t see your town? We cover more of both counties than we list here.{" "}
            <Link
              href="/schedule-a-quote"
              className="font-semibold text-vm-navy underline underline-offset-4 hover:text-vm-blue-dark"
            >
              Send us your address
            </Link>{" "}
            and we&apos;ll let you know.
          </p>
        </div>
      </section>
      <ServicesCta />
      <Footer />
    </main>
  )
}
