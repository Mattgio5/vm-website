import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"

export function ServicesCta({
  heading = "Ready to Transform Your Yard?",
  quoteHref = "/schedule-a-quote",
}: {
  heading?: string
  quoteHref?: string
} = {}) {
  return (
    <section className="relative bg-vm-blue/10 px-4 py-20 md:px-12 md:py-24 lg:px-20">
      {/* Varsity stripes - two thick parallel lines */}
      <div className="absolute top-0 left-0 right-0 flex flex-col">
        <div className="h-2.5 w-full bg-vm-gold" />
        <div className="h-2.5 w-full bg-vm-navy" />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-varsity text-3xl tracking-wide text-vm-navy md:text-4xl text-balance uppercase">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Get a free estimate for any of our services. Our team is ready to help you
          create the outdoor space you have always wanted.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={quoteHref}
            className="inline-flex items-center gap-2 rounded-full bg-vm-navy px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-vm-navy-light hover:shadow-lg"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="tel:+12673899789"
            className="inline-flex items-center gap-2 rounded-full border-2 border-vm-navy px-8 py-3.5 text-base font-semibold text-vm-navy transition-all hover:bg-vm-navy hover:text-white"
          >
            <Phone className="h-4 w-4" />
            Call (267) 389-9789
          </a>
        </div>
      </div>
    </section>
  )
}
