import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ServiceDetail } from "@/components/services/service-detail"
import { FaqList } from "@/components/service-areas/shared"
import { ServiceTownLinks } from "@/components/service-areas/service-town-links"
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo"

const PATH = "/services/spring-cleanup"
const DESCRIPTION =
  "Spring cleanup in Bucks & Montgomery County, PA. Winter debris cleared, perennials cut back, beds weeded and edged, everything hauled away. Free quotes."

export const metadata: Metadata = pageMetadata({
  title: "Spring Cleanup in Bucks & Montgomery County, PA",
  description: DESCRIPTION,
  path: PATH,
  image: "/images/service-bed-cleanup.jpg",
})

const faqs = [
  {
    question: "When should I schedule a spring cleanup?",
    answer:
      "March through May, ideally before new growth gets tall. April, May and June are our busiest months and we can be booked up to a month out, so reach out early if you have a date in mind.",
  },
  {
    question: "What's the difference between a spring cleanup and a bed cleanup?",
    answer:
      "A spring cleanup is the seasonal visit: winter debris, perennial cutbacks, weeding and edging to get the property ready to grow. A bed cleanup is a full reset of a neglected bed, down to bare soil, at any time of year.",
  },
  {
    question: "Is mulch included?",
    answer:
      "It's quoted alongside the cleanup, and most customers do both. We clean first and mulch right after, so the new layer sits on clean soil.",
  },
]

export default function SpringCleanupPage() {
  return (
    <main>
      <JsonLd
        data={serviceJsonLd({
          name: "Spring Cleanup",
          serviceType: "Spring Cleanup",
          description: DESCRIPTION,
          path: PATH,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Spring Cleanup", path: PATH },
        ])}
      />
      <Navbar />
      <ServiceDetail
        title="Spring Cleanup in Bucks & Montgomery County, PA"
        breadcrumbLabel="Spring Cleanup"
        tagline="Clear out winter, start the season right"
        image="/images/service-bed-cleanup.jpg"
        imageAlt="Varsity crew raking out a landscape bed"
        description="Everything winter left behind, cleared in one visit, so your beds are ready to grow."
        longDescription={`By March, most yards are holding a layer of wet leaves, broken sticks and last year's dead stalks. A spring cleanup takes it all out before new growth comes up through it.

We clear the debris, cut back perennials and ornamental grasses, pull the first weeds and re-cut the bed edges. Then we haul everything away. If you're adding mulch, we can put it down as part of the same job.`}
        quoteHref="/schedule-a-quote?service=spring-cleanup"
        featuresHeading="What It Can Include"
        featuresNote="We build the exact list with you at the quote, so you pay for what your property needs."
        features={[
          "Winter debris removal",
          "Perennial cutbacks",
          "Ornamental grass cutbacks",
          "Weeding",
          "Bed edging",
          "Fresh mulch installation",
          "Haul-away",
        ]}
        process={[
          {
            step: 1,
            title: "Clear",
            description:
              "Leaves, sticks and matted debris come out of the beds and off the property.",
          },
          {
            step: 2,
            title: "Cut back",
            description:
              "Dead perennial stalks and grasses are cut down, working around new shoots.",
          },
          {
            step: 3,
            title: "Weed and edge",
            description:
              "Early weeds are pulled and every bed gets a clean line along the lawn.",
          },
          {
            step: 4,
            title: "Mulch, if you want it",
            description:
              "A fresh layer goes onto clean soil, where it can hold moisture and block weeds.",
          },
        ]}
        relatedServices={[
          { slug: "mulch-installation", title: "Mulch Installation" },
          { slug: "bed-cleanup", title: "Bed Cleanup" },
          { slug: "bush-trimming", title: "Bush Trimming" },
        ]}
      >
        <div className="mt-14 space-y-6">
          <FaqList heading="Spring Cleanup Questions" faqs={faqs} />
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Beds overgrown or buried under years of old mulch? You may want a full{" "}
            <Link
              href="/services/bed-cleanup"
              className="font-semibold text-vm-navy underline underline-offset-4 hover:text-vm-blue-dark"
            >
              bed cleanup
            </Link>{" "}
            instead.
          </p>
        </div>
      </ServiceDetail>
      <ServiceTownLinks service="spring-cleanup" />
      <Footer />
    </main>
  )
}
