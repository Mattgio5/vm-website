import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  PACKAGES,
  PACKAGE_QUOTE_URL,
  type Description,
  type LandscapePackage,
  type PackageId,
} from "@/lib/packages"

/** "Most Popular" / "Best Value" pill. Renders nothing for unbadged packages. */
export function PackageBadge({
  pkg,
  tone = "gold",
  className,
}: {
  pkg: LandscapePackage
  tone?: "gold" | "navy"
  className?: string
}) {
  if (!pkg.badge) return null
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase leading-none tracking-[0.14em] whitespace-nowrap",
        tone === "gold" ? "bg-vm-gold text-vm-navy" : "bg-vm-navy text-vm-gold",
        className,
      )}
    >
      {pkg.badge}
    </span>
  )
}

/** One-line savings summary for a package. */
export function savingsSummary(pkg: LandscapePackage): string {
  return pkg.packageSavings > 0
    ? `Save ${pkg.packageSavings}%, or ${pkg.totalSavings}% paid in full`
    : `Save ${pkg.totalSavings}% when paid in full`
}

/** Quote CTA. Opens the Jobber request form. */
export function QuoteButton({
  tone = "navy",
  children = "Get My Free Quote",
  className,
}: {
  tone?: "navy" | "gold" | "outline"
  children?: React.ReactNode
  className?: string
}) {
  return (
    <a
      href={PACKAGE_QUOTE_URL}
      className={cn(
        "group inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-bold transition-all",
        tone === "navy" && "bg-vm-navy text-white hover:bg-vm-navy-light hover:shadow-lg",
        tone === "gold" && "bg-vm-gold text-vm-navy hover:bg-vm-gold-dark hover:shadow-lg",
        tone === "outline" &&
          "border-2 border-vm-navy/20 text-vm-navy hover:border-vm-navy hover:bg-vm-navy hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
      />
    </a>
  )
}

/**
 * A package's value for one service/perk: a check for "Included", the
 * frequency text otherwise, and a dash when it isn't part of the package.
 */
export function PackageValue({
  value,
  onDark = false,
}: {
  value: string | null
  onDark?: boolean
}) {
  if (value == null) {
    return (
      <span className={onDark ? "text-white/30" : "text-vm-navy/25"}>
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    )
  }
  if (value === "Included") {
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-vm-gold text-vm-navy">
        <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3.5} />
        <span className="sr-only">Included</span>
      </span>
    )
  }
  return (
    <span
      className={cn(
        "text-sm font-bold leading-tight",
        onDark ? "text-vm-gold" : "text-vm-navy",
      )}
    >
      {value}
    </span>
  )
}

/** A service or perk description: plain text, or bullets when it's a list. */
export function DescriptionBody({ children }: { children: Description }) {
  if (typeof children === "string") return <p>{children}</p>
  return (
    <ul className="list-disc space-y-1.5 pl-4 marker:text-vm-gold-dark">
      {children.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  )
}

/** Three-way package picker used by the mobile tables. */
export function PackageSwitcher({
  active,
  onChange,
  label,
  className,
}: {
  active: PackageId
  onChange: (id: PackageId) => void
  label: string
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "grid grid-cols-3 gap-1 rounded-full border border-vm-navy/10 bg-white p-1 shadow-lg",
        className,
      )}
    >
      {PACKAGES.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={p.id === active}
          onClick={() => onChange(p.id)}
          className={cn(
            "rounded-full px-2 py-2.5 text-xs font-bold transition-colors",
            p.id === active ? "bg-vm-navy text-white" : "text-vm-navy/70 hover:bg-vm-navy/5",
          )}
        >
          {p.shortName}
        </button>
      ))}
    </div>
  )
}

/** Gold-over-navy stripes that open most sections on the site. */
export function VarsityStripes() {
  return (
    <div aria-hidden="true" className="absolute top-0 right-0 left-0 flex flex-col">
      <div className="h-2.5 w-full bg-vm-gold" />
      <div className="h-2.5 w-full bg-vm-navy" />
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
}: {
  eyebrow: string
  title: string
  intro?: string
  onDark?: boolean
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <p
        className={cn(
          "mb-3 text-sm font-semibold tracking-widest uppercase",
          onDark ? "text-vm-gold" : "text-vm-gold-dark",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-varsity text-3xl tracking-wide text-balance md:text-4xl lg:text-5xl",
          onDark ? "text-white" : "text-vm-navy",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mx-auto mt-4 max-w-2xl text-base leading-relaxed md:text-lg",
            onDark ? "text-white/75" : "text-vm-navy/70",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
