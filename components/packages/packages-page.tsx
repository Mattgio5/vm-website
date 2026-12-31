import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PackageSchedule } from "./package-schedule"
import {
  PackageBenefits,
  PackageFaqSection,
  PackagePhotos,
  PackagesCta,
  PackagesHero,
  PackagesHeroCompact,
} from "./package-sections"
import { PackagesVariantA } from "./variant-a"
import { PackagesVariantB } from "./variant-b"
import { PackagesVariantC } from "./variant-c"

/**
 * Annual landscape packages page. All copy lives in lib/packages.ts; the
 * options differ only in how the packages themselves are presented. Each
 * stays viewable at /preview/packages/[option].
 *
 *   a — comparison table; rows expand to service descriptions
 *   b — three tier cards with expandable services; table collapsed below
 *   c — "season playbook": pick a package, services + calendar follow
 *       (has its own month calendar, so the shared schedule is skipped)
 */
export type PackagesOption = "a" | "b" | "c"

/**
 * full    — tall hero, then the design's own section heading
 * compact — one short header band; the design's heading is dropped so the
 *           packages start on the first screen
 */
export type PackagesHeroStyle = "full" | "compact"

export function PackagesPage({
  option,
  hero = "full",
}: {
  option: PackagesOption
  hero?: PackagesHeroStyle
}) {
  const compact = hero === "compact"
  return (
    <>
      <Navbar />
      {compact ? <PackagesHeroCompact /> : <PackagesHero />}
      {option === "a" && <PackagesVariantA compact={compact} />}
      {option === "b" && <PackagesVariantB compact={compact} />}
      {option === "c" && <PackagesVariantC compact={compact} />}
      {option !== "c" && <PackageSchedule />}
      <PackageBenefits />
      <PackagePhotos />
      <TestimonialsSection />
      <PackageFaqSection />
      <PackagesCta />
      <Footer />
      <MobileCallButton />
    </>
  )
}
