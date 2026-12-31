import Image from "next/image"
import Link from "next/link"
import { CalendarCheck, ClipboardList, Hammer, Star } from "lucide-react"
import { OfferFAQ } from "@/components/offers/offer-faq"
import {
  BENEFIT_HIGHLIGHTS,
  MAX_SAVINGS_PERCENT,
  PACKAGES,
  PACKAGES_BRAND,
  PACKAGES_YEAR,
  PACKAGE_FAQS,
  PAY_IN_FULL_PERCENT,
} from "@/lib/packages"
import { QuoteButton, SectionHeading, VarsityStripes } from "./shared"

/* ── Hero ────────────────────────────────────────────────────────────── */

export function PackagesHero() {
  return (
    <section className="bg-noise relative overflow-hidden bg-vm-navy px-4 pt-36 pb-20 md:px-12 md:pt-44 md:pb-28 lg:px-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-vm-navy via-vm-navy to-vm-navy-light"
      />
      {/* Oversized savings numeral, set like a jersey number behind the copy */}
      <div
        aria-hidden="true"
        className="font-varsity pointer-events-none absolute -right-6 -bottom-16 text-[16rem] leading-none text-white/[0.04] select-none md:text-[26rem]"
      >
        {MAX_SAVINGS_PERCENT}
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="vm-reveal mb-4 text-sm font-semibold tracking-widest text-vm-gold uppercase">
            {PACKAGES_YEAR} Annual Landscape Packages
          </p>
          <h1
            className="vm-reveal font-varsity text-4xl leading-[1.05] tracking-wide text-balance text-white md:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Pick Your Level. <span className="text-vm-gold">We Run the Season.</span>
          </h1>
          <p
            className="vm-reveal mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
            style={{ animationDelay: "160ms" }}
          >
            Three annual plans from {PACKAGES_BRAND}, custom quoted for your property.
          </p>
          <div
            className="vm-reveal mt-8 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              href="#packages"
              className="inline-flex items-center justify-center rounded-full bg-vm-gold px-7 py-3.5 text-base font-bold text-vm-navy transition-all hover:bg-vm-gold-dark hover:shadow-lg"
            >
              Compare Packages
            </Link>
            <QuoteButton
              tone="outline"
              className="border-white/30 px-7 py-3.5 text-base text-white hover:border-white hover:bg-white hover:text-vm-navy"
            >
              Get a Free Quote
            </QuoteButton>
          </div>
        </div>

        <div
          className="vm-reveal rounded-2xl border border-vm-gold/40 bg-white/5 p-6 backdrop-blur-sm"
          style={{ animationDelay: "320ms" }}
        >
          <p className="font-varsity text-5xl leading-none text-vm-gold md:text-6xl">
            Save up to {MAX_SAVINGS_PERCENT}%
          </p>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            on annual landscape care.
          </p>
          <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm font-semibold text-white/90">
            <li>Free, personalized quotes</li>
            <li>Serving Bucks &amp; Montgomery Counties, PA</li>
            <li>Local student-athlete crews, led by pros</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

/**
 * Compact alternative to PackagesHero: one short navy band that also stands
 * in for the design's own section heading, so the packages start on the
 * first screen.
 */
export function PackagesHeroCompact() {
  return (
    <section className="relative bg-vm-navy px-4 pt-28 pb-8 md:px-12 md:pt-36 md:pb-10 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-widest text-vm-gold uppercase md:text-sm">
            {PACKAGES_YEAR} Annual Landscape Packages
          </p>
          <h1 className="font-varsity text-3xl leading-[1.05] tracking-wide text-balance text-white md:text-5xl">
            Pick Your Level. <span className="text-vm-gold">We Run the Season.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
            Custom quoted for your property.
          </p>
        </div>
        <p className="flex shrink-0 items-center gap-3 self-stretch md:self-start lg:self-auto rounded-2xl border border-vm-gold/40 bg-white/5 px-4 py-3 lg:flex-col lg:items-start lg:gap-1 md:px-5 md:py-4">
          <span className="font-varsity text-2xl leading-none whitespace-nowrap text-vm-gold md:text-4xl">
            Save up to {MAX_SAVINGS_PERCENT}%
          </span>
          <span className="text-xs leading-snug text-white/70 md:text-sm">
            package savings + {PAY_IN_FULL_PERCENT}% paid in full
          </span>
        </p>
      </div>
    </section>
  )
}

/* ── Benefits and payment ────────────────────────────────────────────── */

const BENEFIT_ICONS = [CalendarCheck, Star, ClipboardList, Hammer]

export function PackageBenefits() {
  return (
    <section className="bg-halftone relative bg-vm-blue/15 px-4 py-20 md:px-12 md:py-28 lg:px-20">
      <VarsityStripes />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why Go With a Package"
          title="Set It Once. We Handle the Rest."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFIT_HIGHLIGHTS.map((b, i) => {
            const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length]
            return (
              <div key={b.name} className="rounded-2xl border border-vm-navy/10 bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-vm-navy text-vm-gold">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold text-vm-navy">{b.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-vm-navy/70">{b.description}</p>
              </div>
            )
          })}
        </div>

        {/* Payment options */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-vm-navy text-white md:mt-20">
          <div className="grid lg:grid-cols-[1fr_1.15fr]">
            <div className="p-8 md:p-12">
              <p className="text-sm font-semibold tracking-widest text-vm-gold uppercase">
                Flexible Payment Options
              </p>
              <h3 className="font-varsity mt-3 text-3xl leading-tight text-balance md:text-4xl">
                Spread It Out or Save {PAY_IN_FULL_PERCENT}% More
              </h3>
              <div className="mt-8 space-y-6">
                <div className="border-l-4 border-vm-blue pl-4">
                  <p className="text-lg font-bold">Equal monthly payments</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">
                    Landscape Autopilot and Varsity All-Star customers can spread their
                    investment through December.
                  </p>
                </div>
                <div className="border-l-4 border-vm-gold pl-4">
                  <p className="text-lg font-bold">Pay in full, save {PAY_IN_FULL_PERCENT}%</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">
                    Pay for any annual package upfront and take an additional{" "}
                    {PAY_IN_FULL_PERCENT}% off. It stacks with your package savings.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-8 md:p-12">
              <p className="text-sm font-semibold tracking-widest text-white/60 uppercase">
                Total potential savings
              </p>
              <ul className="mt-6 space-y-6">
                {PACKAGES.map((p) => (
                  <li key={p.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-bold">{p.name}</span>
                      <span className="font-varsity text-3xl text-vm-gold">{p.totalSavings}%</span>
                    </div>
                    {/* Stacked bar: package savings, then the pay-in-full bonus */}
                    <div
                      aria-hidden="true"
                      className="mt-2 flex h-3 overflow-hidden rounded-full bg-white/10"
                    >
                      <span
                        className="bg-vm-gold"
                        style={{ width: `${(p.packageSavings / MAX_SAVINGS_PERCENT) * 100}%` }}
                      />
                      <span
                        className="bg-vm-blue"
                        style={{ width: `${(PAY_IN_FULL_PERCENT / MAX_SAVINGS_PERCENT) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-white/60">
                      {p.packageSavings > 0
                        ? `${p.packageSavings}% package savings + ${PAY_IN_FULL_PERCENT}% pay-in-full`
                        : `${PAY_IN_FULL_PERCENT}% pay-in-full savings`}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex gap-4 text-xs text-white/60">
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-vm-gold" />
                  Package savings
                </span>
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-vm-blue" />
                  Pay-in-full savings
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Photo strip ─────────────────────────────────────────────────────── */

const PHOTOS = [
  { src: "/images/gallery/vm-gallery-09.webp", alt: "Freshly mulched front beds with a crisp edge along a healthy lawn" },
  { src: "/images/gallery/vm-gallery-05.webp", alt: "Clean mulch ring around ornamental trees in a mowed lawn" },
  { src: "/images/gallery/vm-gallery-01.webp", alt: "Hillside landscape bed with fresh mulch, stone path and river rock border" },
]

export function PackagePhotos() {
  return (
    <section className="bg-vm-navy px-4 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 sm:grid-cols-3">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${i === 1 ? "sm:translate-y-6" : ""}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <p className="font-varsity mt-12 text-center text-2xl text-balance text-white md:text-3xl">
          The same Varsity standard. <span className="text-vm-gold">Every visit, all year.</span>
        </p>
      </div>
    </section>
  )
}

/* ── FAQ ─────────────────────────────────────────────────────────────── */

export function PackageFaqSection() {
  return (
    <section className="relative bg-white px-4 py-20 md:px-12 md:py-28 lg:px-20">
      <VarsityStripes />
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Good to Know" title="Package Questions, Answered" />
        <OfferFAQ items={PACKAGE_FAQS} />
      </div>
    </section>
  )
}

/* ── Closing CTA ─────────────────────────────────────────────────────── */

export function PackagesCta() {
  return (
    <section className="relative overflow-hidden bg-vm-blue px-4 py-20 md:px-12 md:py-28 lg:px-20">
      <VarsityStripes />
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="font-varsity text-3xl tracking-wide text-balance text-vm-navy md:text-4xl lg:text-5xl">
          Not Sure Which Package Fits?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-vm-navy/75 md:text-lg">
          Get quotes on more than one and compare.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <QuoteButton className="px-7 py-3.5 text-base">Get My Free Package Quote</QuoteButton>
          <Link
            href="tel:+12673899789"
            className="inline-flex rounded-full border-2 border-vm-navy/20 bg-white/50 px-7 py-3.5 text-base font-semibold text-vm-navy backdrop-blur-sm transition-all hover:bg-white/80 hover:shadow-md"
          >
            Call (267) 389-9789
          </Link>
        </div>
        <p className="mt-6 text-sm text-vm-navy/60">
          Individual services are still available without a package.
        </p>
      </div>
    </section>
  )
}
