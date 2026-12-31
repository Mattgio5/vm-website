import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ServiceDetail } from "@/components/services/service-detail"
import { FaqList } from "@/components/service-areas/shared"
import { ServiceTownLinks } from "@/components/service-areas/service-town-links"
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo"

const PATH = "/services/bush-trimming"
const DESCRIPTION =
  "Bush and hedge trimming in Bucks & Montgomery County, PA. Shaped at the right time for each plant, with all trimmings hauled away. Free on-site quotes."

export const metadata: Metadata = pageMetadata({
  title: "Bush Trimming in Bucks & Montgomery County, PA",
  description: DESCRIPTION,
  path: PATH,
  image: "/images/service-supplements.jpg",
})

// Timing follows https://extension.psu.edu/pruning-flowering-shrubs
const faqs = [
  {
    question: "When is the best time to trim bushes?",
    answer:
      "It depends on the plant. Spring bloomers like lilac, azalea and forsythia should be cut soon after they flower. Many summer bloomers are best done in late winter or very early spring. We'll go through yours at the quote.",
  },
  {
    question: "Can you trim everything in one visit?",
    answer:
      "Often, yes. If some shrubs would lose their flowers, we'll tell you which ones and suggest leaving them for another time.",
  },
  {
    question: "Do you remove bushes as well?",
    answer:
      "Yes. If a shrub is dead or has badly outgrown its spot, we can take it out and plant something that fits.",
  },
]

export default function BushTrimmingPage() {
  return (
    <main>
      <JsonLd
        data={serviceJsonLd({
          name: "Bush Trimming",
          serviceType: "Bush Trimming",
          description: DESCRIPTION,
          path: PATH,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Bush Trimming", path: PATH },
        ])}
      />
      <Navbar />
      <ServiceDetail
        title="Bush Trimming in Bucks & Montgomery County, PA"
        breadcrumbLabel="Bush Trimming"
        tagline="The right cut at the right time"
        image="/images/service-supplements.jpg"
        imageAlt="Trimmed shrubs in a finished landscape bed"
        description="Shrubs and hedges brought back into shape, and off your windows, walkways and siding."
        longDescription={`Overgrown bushes make a cared-for house look neglected. They hide windows, crowd the walk and hold moisture against the siding.

We shape each plant to suit its space and habit. Then we clean up beneath it and take the trimmings with us. Where a hard cut would do more harm than good, we'll say so and give you a better option.`}
        quoteHref="/schedule-a-quote?service=bush-trimming"
        featuresHeading="What We Trim"
        features={[
          "Foundation shrubs",
          "Hedges and privacy screens",
          "Flowering shrubs",
          "Overgrown bushes",
          "Small ornamentals",
          "Trimmings hauled away",
        ]}
        benefits={[
          {
            title: "Timed to the plant.",
            description:
              "Cut a lilac in fall and you've cut off next spring's flowers. We check what you have before anything gets trimmed.",
          },
          {
            title: "Shaped, not scalped.",
            description:
              "Many evergreens won't regrow from bare wood. We stay in the green growth and take oversized shrubs down in stages when that's what it takes.",
          },
          {
            title: "Cleaned up completely.",
            description:
              "Clippings left in the bed look messy and can smother what's underneath. We clear them out and haul them off.",
          },
        ]}
        relatedServices={[
          { slug: "spring-cleanup", title: "Spring Cleanup" },
          { slug: "mulch-installation", title: "Mulch Installation" },
          { slug: "supplements", title: "Add-Ons & Bush Removal" },
        ]}
      >
        <div className="mt-14 space-y-6">
          <FaqList heading="Bush Trimming Questions" faqs={faqs} />
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Read more on{" "}
            <Link
              href="/blog/why-pruning-every-plant-the-same-way-can-hurt-your-landscape"
              className="font-semibold text-vm-navy underline underline-offset-4 hover:text-vm-blue-dark"
            >
              why pruning every plant the same way can hurt your landscape
            </Link>
            .
          </p>
        </div>
      </ServiceDetail>
      <ServiceTownLinks service="bush-trimming" />
      <Footer />
    </main>
  )
}
