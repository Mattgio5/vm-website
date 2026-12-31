import Image from "next/image"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { projects } from "@/lib/projects"
import { townReviews } from "@/lib/town-reviews"
import type { TownServiceSlug } from "@/lib/services"
import type { Faq, Point } from "@/lib/service-areas/types"
import type { TownSlug } from "@/lib/service-areas/towns"

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="h-1 w-12 bg-vm-gold" />
      <h2 className="font-varsity mt-4 text-2xl tracking-wide text-balance text-vm-navy uppercase md:text-3xl">
        {children}
      </h2>
    </>
  )
}

export function LocalPoints({ heading, points }: { heading: string; points: Point[] }) {
  return (
    <div>
      <SectionHeading>{heading}</SectionHeading>
      <ul className="mt-6 space-y-5">
        {points.map((point) => (
          <li key={point.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="mt-[10px] block h-[2px] w-5 shrink-0 bg-vm-gold md:mt-[12px] md:w-6"
            />
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              <strong className="font-semibold text-vm-navy">{point.title}</strong>{" "}
              {point.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Native <details>, so every answer is in the HTML and works without JS. */
export function FaqList({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  return (
    <div>
      <SectionHeading>{heading}</SectionHeading>
      <div className="mt-6 divide-y divide-vm-navy/10 rounded-2xl border border-border bg-card px-6 md:px-8">
        {faqs.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium text-vm-navy transition-colors hover:text-vm-blue-dark md:text-lg [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown className="h-5 w-5 shrink-0 text-vm-navy/60 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-5 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

/**
 * Job photos from this town (once tagged in lib/projects.ts) and customer
 * reviews. Each review is labeled with the customer's own town.
 */
export function TownProof({
  town,
  name,
  service,
}: {
  town: TownSlug
  name: string
  service?: TownServiceSlug
}) {
  const photos = projects
    .filter((p) => p.town === town && (!service || !p.services || p.services.includes(service)))
    .slice(0, 4)
  const { reviews, allLocal } = townReviews(town, service)

  return (
    <>
      {photos.length > 0 && (
        <div>
          <SectionHeading>Our Work in {name}</SectionHeading>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {photos.map((photo) => (
              <figure key={photo.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
                  <Image
                    src={photo.image}
                    alt={`${photo.description} ${name}, PA.`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {photo.description}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
      {reviews.length > 0 && (
        <div>
          <SectionHeading>
            {allLocal ? `What ${name} Customers Say` : `What ${name} Area Customers Say`}
          </SectionHeading>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="rounded-2xl border border-border bg-card p-5 md:p-6"
              >
                <blockquote className="text-sm leading-relaxed text-vm-navy/80 md:text-base">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-bold text-vm-navy">{review.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {review.place ?? name}, PA · Verified Google Review
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export function PillLinks({
  heading,
  links,
}: {
  heading: string
  links: { href: string; label: string }[]
}) {
  if (links.length === 0) return null
  return (
    <div>
      <SectionHeading>{heading}</SectionHeading>
      <div className="mt-5 flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-vm-navy transition-colors hover:border-vm-gold/60 hover:bg-vm-gold/10"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
