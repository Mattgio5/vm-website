import Image from "next/image"
import Link from "next/link"
import { SERVICE_AREAS, townPath } from "@/lib/service-areas"

export function ServiceAreaSection() {
  return (
    <section className="relative bg-vm-navy px-4 py-20 md:px-12 md:py-28 lg:px-20">
      {/* Varsity stripes - two thick parallel lines at top */}
      <div className="absolute top-0 left-0 right-0 flex flex-col">
        <div className="h-2.5 w-full bg-vm-gold" />
        <div className="h-2.5 w-full bg-vm-navy" />
      </div>
      
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <p className="mb-3 text-sm font-semibold tracking-widest text-vm-gold uppercase">
              Service Area
            </p>
            <h2 className="font-varsity text-3xl tracking-wide text-white md:text-4xl text-balance uppercase">
              Proudly Serving Bucks and Montgomery County
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 text-left sm:grid-cols-3 md:grid-cols-2">
              {SERVICE_AREAS.map((town) => (
                <li key={town.slug}>
                  <Link
                    href={townPath(town.slug)}
                    aria-label={`Landscaping in ${town.name}, PA`}
                    className="inline-block py-1.5 text-base font-medium text-white/80 underline decoration-vm-gold/50 underline-offset-4 transition-colors hover:text-vm-gold"
                  >
                    {town.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/service-area-map.jpg"
                alt="Service area map highlighting Bucks County and Montgomery County, PA"
                width={1208}
                height={805}
                sizes="(min-width: 768px) 28rem, 100vw"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
