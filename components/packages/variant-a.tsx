import { ComparisonTable } from "./comparison-table"
import { cn } from "@/lib/utils"
import { SectionHeading, VarsityStripes } from "./shared"

/** Design A: one comparison table; every row expands to its description. */
export function PackagesVariantA({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="packages"
      className={cn(
        "relative scroll-mt-20 bg-background px-4 pb-20 md:px-12 md:pb-28 lg:px-20",
        compact ? "pt-12 md:pt-16" : "pt-20 md:pt-28",
      )}
    >
      <VarsityStripes />
      <div className="mx-auto max-w-6xl">
        {!compact && (
          <SectionHeading
            eyebrow="Compare the Packages"
            title="Three Ways to Hand Off the Yard Work"
          />
        )}
        <ComparisonTable />
      </div>
    </section>
  )
}
