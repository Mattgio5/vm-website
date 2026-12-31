import Image from "next/image"
import Link from "next/link"
import { SERVICES } from "@/lib/services"

export type ServiceCard = {
  key: string
  title: string
  tagline: string
  description: string
  features: string[]
  image: string
  imageAlt?: string
  href: string
}

const ALL_SERVICES: ServiceCard[] = SERVICES.map((s) => ({
  ...s,
  key: s.slug,
  href: `/services/${s.slug}`,
}))

/** The full service list; town hubs pass their own cards and heading. */
export function ServicesOverview({
  services = ALL_SERVICES,
  heading = "Our Services",
  intro = "Quality landscaping services tailored to your needs. From small touch-ups to complete transformations, we have you covered.",
  linkLabel = () => "Learn More",
}: {
  services?: ServiceCard[]
  heading?: string
  intro?: string
  linkLabel?: (service: ServiceCard) => string
} = {}) {
  return (
    <section id="services" className="relative bg-background px-4 py-20 md:px-12 md:py-28 lg:px-20">
      {/* Varsity stripes - two thick parallel lines */}
      <div className="absolute top-0 left-0 right-0 flex flex-col">
        <div className="h-2.5 w-full bg-vm-gold" />
        <div className="h-2.5 w-full bg-vm-navy" />
      </div>
      
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 max-w-2xl md:mb-20">
          <p className="mb-3 text-sm font-semibold tracking-widest text-vm-gold-dark uppercase">
            What We Do
          </p>
          <h2 className="font-varsity text-3xl tracking-wide text-vm-navy md:text-4xl lg:text-5xl text-balance uppercase">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {intro}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid gap-8 md:gap-12">
          {services.map((service, index) => (
            <article
              key={service.key}
              className={`grid items-center gap-8 rounded-3xl border border-border bg-card p-6 md:grid-cols-2 md:gap-12 md:p-8 lg:p-10 ${
                index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={service.image}
                  alt={service.imageAlt ?? service.title}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-vm-navy/20 to-transparent" />
              </div>

              {/* Content */}
              <div>
                <p className="text-sm font-semibold text-vm-blue-dark">{service.tagline}</p>
                <h3 className="mt-1 text-2xl font-bold text-vm-navy md:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-vm-navy"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-vm-blue" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More link */}
                <Link
                  href={service.href}
                  className="mt-6 inline-flex rounded-full bg-vm-navy px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-vm-navy-light hover:shadow-md"
                >
                  {linkLabel(service)}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
