import { Check, ChevronDown } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import {
  PACKAGES,
  PAY_IN_FULL_PERCENT,
  PERKS,
  SERVICES,
  type Description,
  type LandscapePackage,
} from "@/lib/packages"
import { ComparisonTable } from "./comparison-table"
import { DescriptionBody, PackageBadge, QuoteButton, SectionHeading, VarsityStripes } from "./shared"

/** Perks already spelled out in the card's savings block. */
const PERKS_IN_LIST = PERKS.filter((p) => p.id !== "package-savings" && p.id !== "pay-in-full")

function IncludedList({
  pkg,
  title,
  rows,
  dark,
}: {
  pkg: LandscapePackage
  title: string
  rows: readonly { id: string; name: string; description: Description; values: Record<string, string | null> }[]
  dark: boolean
}) {
  const included = rows.filter((r) => r.values[pkg.id] != null)
  if (included.length === 0) return null
  return (
    <div className="mt-7">
      <p
        className={cn(
          "text-xs font-bold tracking-widest uppercase",
          dark ? "text-white/50" : "text-vm-navy/50",
        )}
      >
        {title}
      </p>
      <Accordion type="multiple" className="mt-1">
        {included.map((row) => {
          const value = row.values[pkg.id]
          return (
            <AccordionItem
              key={row.id}
              value={row.id}
              className={dark ? "border-white/10" : "border-vm-navy/10"}
            >
              <AccordionTrigger
                className={cn(
                  "items-center gap-3 py-3.5 text-[15px] leading-snug font-semibold hover:no-underline",
                  dark ? "text-white hover:text-vm-gold" : "text-vm-navy hover:text-vm-blue-dark",
                )}
              >
                <span className="flex flex-1 items-center gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vm-gold text-vm-navy">
                    <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  <span className="flex-1">{row.name}</span>
                  {value !== "Included" && (
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] leading-none font-bold whitespace-nowrap",
                        dark ? "bg-vm-gold text-vm-navy" : "bg-vm-navy text-white",
                      )}
                    >
                      {value}
                    </span>
                  )}
                </span>
              </AccordionTrigger>
              <AccordionContent
                className={cn(
                  "pl-8 text-sm leading-relaxed",
                  dark ? "text-white/70" : "text-vm-navy/70",
                )}
              >
                <DescriptionBody>{row.description}</DescriptionBody>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

function TierCard({ pkg }: { pkg: LandscapePackage }) {
  const dark = pkg.id === "landscape-autopilot"
  const premium = pkg.id === "varsity-all-star"

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-3xl p-7 md:p-8",
        dark && "bg-vm-navy text-white shadow-2xl lg:-my-5 lg:py-13",
        premium && "border-2 border-vm-gold bg-white",
        !dark && !premium && "border border-vm-navy/10 bg-white",
      )}
    >
      <PackageBadge
        pkg={pkg}
        tone={dark ? "gold" : "navy"}
        className="absolute -top-3 left-7 px-3.5 py-1.5 text-[11px] shadow-md"
      />

      <h3 className={cn("font-varsity text-2xl leading-tight md:text-3xl lg:text-2xl", dark ? "text-white" : "text-vm-navy")}>
        {pkg.name}
      </h3>
      <p className={cn("mt-3 text-base leading-snug font-semibold", dark ? "text-vm-gold" : "text-vm-navy")}>
        {pkg.tagline}
      </p>
      <p className={cn("mt-3 text-sm leading-relaxed", dark ? "text-white/70" : "text-vm-navy/65")}>
        {pkg.audience}
      </p>

      <div
        className={cn(
          "mt-6 flex items-center gap-4 rounded-2xl px-5 py-4",
          dark ? "bg-white/10" : "bg-vm-navy/[0.04]",
        )}
      >
        <span className={cn("font-varsity text-5xl leading-none", dark ? "text-vm-gold" : "text-vm-navy")}>
          {pkg.totalSavings}%
        </span>
        <span className={cn("text-xs leading-snug", dark ? "text-white/75" : "text-vm-navy/70")}>
          <span className="block text-sm font-bold">
            {pkg.packageSavings > 0 ? "Total potential savings" : "Pay-in-full savings"}
          </span>
          {pkg.packageSavings > 0
            ? `${pkg.packageSavings}% package savings + ${PAY_IN_FULL_PERCENT}% paid in full`
            : "No package discount or monthly billing"}
        </span>
      </div>

      <QuoteButton tone={dark ? "gold" : "navy"} className="mt-6 w-full py-3.5">
        Get My Free Quote
      </QuoteButton>

      <IncludedList pkg={pkg} title="Services included" rows={SERVICES} dark={dark} />
      <IncludedList pkg={pkg} title="Package benefits" rows={PERKS_IN_LIST} dark={dark} />
    </article>
  )
}

/** Design B: three tier cards with expandable services, table tucked below. */
export function PackagesVariantB({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="packages"
      className={cn(
        "bg-halftone relative scroll-mt-20 bg-background px-4 pb-20 md:px-12 md:pb-28 lg:px-20",
        compact ? "pt-14 md:pt-16" : "pt-20 md:pt-28",
      )}
    >
      <VarsityStripes />
      <div className="mx-auto max-w-7xl">
        {!compact && (
          <SectionHeading
            eyebrow="Choose Your Package"
            title="How Much Do You Want Off Your Plate?"
          />
        )}

        <div className="grid items-start gap-8 lg:grid-cols-3 lg:gap-5 lg:py-5">
          {PACKAGES.map((pkg) => (
            <TierCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <details className="group mx-auto mt-14 max-w-6xl rounded-3xl border border-vm-navy/10 bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-bold text-vm-navy md:px-8 [&::-webkit-details-marker]:hidden">
            Compare all three side by side
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-vm-gold-dark transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="px-4 pb-8 md:px-8">
            <ComparisonTable stickyHeader={false} />
          </div>
        </details>
      </div>
    </section>
  )
}
