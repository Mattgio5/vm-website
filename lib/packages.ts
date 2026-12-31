/**
 * 2027 Annual Landscape Packages: the single source of truth for every
 * packages-page design (components/packages/*). Edit copy here, not in the
 * components.
 */

export const PACKAGES_BRAND = "Varsity Mulching & Landscapes"
export const PACKAGES_YEAR = 2027
export const PAY_IN_FULL_PERCENT = 3
export const MAX_SAVINGS_PERCENT = 18

export type PackageId = "seasonal-assist" | "landscape-autopilot" | "varsity-all-star"

export type LandscapePackage = {
  id: PackageId
  name: string
  /** Short label for tight spots (mobile switchers, table headers). */
  shortName: string
  tagline: string
  audience: string
  badge?: "Most Popular" | "Best Value"
  /** Package discount vs. buying the services individually. 0 = none. */
  packageSavings: number
  /** Package discount + pay-in-full discount. */
  totalSavings: number
  monthlyBilling: boolean
}

export const PACKAGES: readonly LandscapePackage[] = [
  {
    id: "seasonal-assist",
    name: "Seasonal Assist",
    shortName: "Assist",
    tagline: "You handle the everyday upkeep. We'll tackle the big seasonal jobs.",
    audience:
      "For homeowners who enjoy maintaining their own property but want professional help with the biggest seasonal projects.",
    packageSavings: 0,
    totalSavings: 3,
    monthlyBilling: false,
  },
  {
    id: "landscape-autopilot",
    name: "Landscape Autopilot",
    shortName: "Autopilot",
    tagline: "A well-maintained lawn and landscape without the weekend work.",
    audience:
      "For homeowners who want the essentials of their lawn and landscape professionally managed throughout the season.",
    badge: "Most Popular",
    packageSavings: 10,
    totalSavings: 13,
    monthlyBilling: true,
  },
  {
    id: "varsity-all-star",
    name: "Varsity All-Star",
    shortName: "All-Star",
    tagline: "Our highest level of care, down to the smallest detail.",
    audience:
      "For homeowners who want their property looking exceptional all season, with more frequent maintenance, seasonal color and proactive property management.",
    badge: "Best Value",
    packageSavings: 15,
    totalSavings: 18,
    monthlyBilling: true,
  },
]

export function getPackage(id: PackageId): LandscapePackage {
  return PACKAGES.find((p) => p.id === id) ?? PACKAGES[0]
}

/** null = not part of that package. */
export type PackageValues = Record<PackageId, string | null>

/** A sentence, or a list of points shown as bullets. */
export type Description = string | readonly string[]

export type PackageService = {
  id: string
  name: string
  description: Description
  values: PackageValues
}

export const SERVICES: readonly PackageService[] = [
  {
    id: "spring-cleanup",
    name: "Spring Cleanup & Mulching",
    description:
      "Prepare landscape beds for the growing season through winter debris removal, perennial cutbacks, weeding, bed edging and fresh mulch installation.",
    values: {
      "seasonal-assist": "Included",
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "mowing",
    name: "Weekly Lawn Mowing",
    description: [
      "Every visit includes mowing, trimming, edging and blowing off walks and driveways",
      "We raise or lower the cut as the season and weather change",
      "You pay a flat season price in equal monthly payments, not by the cut. Start mid-season and it's prorated",
      "We plan for skipped weeks when we set the price, and extra cuts never cost more",
    ],
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "bed-maintenance",
    name: "Bed Maintenance & Weeding",
    description:
      "Recurring visits to remove weeds and maintain the appearance of garden beds between seasonal cleanups.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "Every 2 months",
      "varsity-all-star": "Every 6 weeks",
    },
  },
  {
    id: "shrub-trimming",
    name: "Additional Shrub Trimming",
    description:
      "Scheduled trimming throughout the growing season to maintain the shape and appearance of shrubs beyond the initial spring cleanup.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "1 visit",
      "varsity-all-star": "2 visits",
    },
  },
  {
    id: "aeration",
    name: "Fall Lawn Aeration & Overseeding",
    description:
      "Core aeration and overseeding to relieve soil compaction, encourage new grass growth and promote a thicker, healthier lawn.",
    values: {
      "seasonal-assist": "Included",
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "cutbacks",
    name: "Fall Perennial & Ornamental Grass Cutbacks",
    description:
      "Selective cutting back of appropriate perennials and ornamental grasses in preparation for winter.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "leaf-removal",
    name: "Fall Leaf Removal",
    description:
      "Scheduled removal of fallen leaves from lawns and landscape beds throughout the fall season.",
    values: {
      "seasonal-assist": "1 visit",
      "landscape-autopilot": "2 visits",
      "varsity-all-star": "3 visits",
    },
  },
  {
    id: "flowers",
    name: "Seasonal Flower Plantings",
    description:
      "Spring and fall flower installations to introduce fresh seasonal color and enhance curb appeal.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": null,
      "varsity-all-star": "Spring & Fall",
    },
  },
]

export type PackagePerk = {
  id: string
  name: string
  description: string
  values: PackageValues
}

/** Per-package benefits; these differ by tier, so they sit in the comparison. */
export const PERKS: readonly PackagePerk[] = [
  {
    id: "preferred-scheduling",
    name: "Preferred Scheduling",
    description:
      "All package customers receive scheduling priority, with services planned in advance around their property's seasonal needs.",
    values: {
      "seasonal-assist": "Included",
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "property-manager",
    name: "Dedicated Property Manager",
    description:
      "A dedicated point of contact who knows your property, oversees your landscape care and proactively identifies maintenance needs and improvement opportunities.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": null,
      "varsity-all-star": "Included",
    },
  },
  {
    id: "monthly-billing",
    name: "Monthly Billing",
    description:
      "Spread the cost across equal monthly payments through December.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "Included",
      "varsity-all-star": "Included",
    },
  },
  {
    id: "package-savings",
    name: "Package Savings",
    description:
      "Savings compared with purchasing the included services individually.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "10%",
      "varsity-all-star": "15%",
    },
  },
  {
    id: "pay-in-full",
    name: "Pay-in-Full Savings",
    description:
      "Save an additional 3% when you pay for your annual landscape package in full upfront. It stacks on top of your package savings.",
    values: {
      "seasonal-assist": "Extra 3%",
      "landscape-autopilot": "Extra 3%",
      "varsity-all-star": "Extra 3%",
    },
  },
  {
    id: "project-savings",
    name: "Additional Project Savings",
    description:
      "Your package discount extends to additional landscaping projects booked throughout the year. These projects are billed separately.",
    values: {
      "seasonal-assist": null,
      "landscape-autopilot": "10% off",
      "varsity-all-star": "15% off",
    },
  },
]

/** Headline benefits for the benefits section (outside the comparison). */
export const BENEFIT_HIGHLIGHTS: readonly { name: string; description: string }[] = [
  {
    name: "Automatic Scheduling",
    description:
      "We coordinate recurring and seasonal services throughout the year. You don't need to reach out to schedule each appointment.",
  },
  {
    name: "Preferred Scheduling",
    description:
      "Package customers get scheduling priority, with services planned in advance around your property's seasonal needs.",
  },
  {
    name: "Personalized Maintenance Plans",
    description:
      "Service frequencies, timing and scope are tailored to your property's needs during the quoting process.",
  },
  {
    name: "Savings on Extra Projects",
    description:
      "Landscape Autopilot and Varsity All-Star discounts extend to additional landscaping projects booked during the year.",
  },
]

export type ScheduleMonth = {
  month: string
  tasks: Record<PackageId, readonly string[]>
}

/** Standard annual schedule, assuming a mid-April spring cleanup. */
export const SCHEDULE: readonly ScheduleMonth[] = [
  {
    month: "March",
    tasks: { "seasonal-assist": [], "landscape-autopilot": [], "varsity-all-star": [] },
  },
  {
    month: "April",
    tasks: {
      "seasonal-assist": ["Spring Cleanup & Mulching"],
      "landscape-autopilot": ["Spring Cleanup & Mulching"],
      "varsity-all-star": ["Spring Cleanup & Mulching"],
    },
  },
  {
    month: "May",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": [],
      "varsity-all-star": ["Weeding", "Spring Flowers"],
    },
  },
  {
    month: "June",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": ["Weeding"],
      "varsity-all-star": ["Shrub Trimming"],
    },
  },
  {
    month: "July",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": ["Shrub Trimming"],
      "varsity-all-star": ["Weeding"],
    },
  },
  {
    month: "August",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": ["Weeding"],
      "varsity-all-star": ["Weeding"],
    },
  },
  {
    month: "September",
    tasks: {
      "seasonal-assist": ["Aeration & Overseeding"],
      "landscape-autopilot": ["Aeration & Overseeding"],
      "varsity-all-star": ["Aeration & Overseeding", "Shrub Trimming", "Fall Flowers"],
    },
  },
  {
    month: "October",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": ["Weeding"],
      "varsity-all-star": ["Weeding"],
    },
  },
  {
    month: "November",
    tasks: {
      "seasonal-assist": [],
      "landscape-autopilot": ["Fall Cutbacks", "Leaf Removal"],
      "varsity-all-star": ["Fall Cutbacks", "Leaf Removal (2×)"],
    },
  },
  {
    month: "December",
    tasks: {
      "seasonal-assist": ["Leaf Removal"],
      "landscape-autopilot": ["Leaf Removal"],
      "varsity-all-star": ["Leaf Removal"],
    },
  },
]

/** Months (by name) in which weekly mowing runs for packages that include it. */
export const MOWING_MONTHS: readonly string[] = [
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
]

export function hasMowing(id: PackageId): boolean {
  return SERVICES.find((s) => s.id === "mowing")?.values[id] != null
}

export const SCHEDULE_NOTES = {
  assumption: "Assuming a mid-April spring cleanup.",
  mowing:
    "Weekly mowing runs approximately March through November for Landscape Autopilot and Varsity All-Star customers.",
  disclaimer:
    "Actual service dates and frequencies depend on your preferred spring cleanup date, property needs, weather and growing conditions.",
} as const

/** DRAFT answers, written from the package overview. Review before launch. */
export const PACKAGE_FAQS: readonly { question: string; answer: string }[] = [
  {
    question: "How much do the packages cost?",
    answer:
      "Every package is custom quoted based on your property's size, characteristics and maintenance needs. Quotes are free and personalized, and there's no obligation.",
  },
  {
    question: "Can I get quotes for more than one package?",
    answer:
      "Yes. Tell us which packages you're interested in and we'll put together a personalized quote for each so you can compare them side by side.",
  },
  {
    question: "How does payment work?",
    answer:
      "Landscape Autopilot and Varsity All-Star customers can spread the cost across equal monthly payments through December. Any package can be paid in full upfront for an additional 3% savings, which stacks with your package discount.",
  },
  {
    question: "What if I cancel?",
    answer:
      "You can cancel, and you'll only pay for work we've actually done. Services already completed are billed at their individual, non-package rates (without the package discount), and you'll owe the difference between that total and what you've paid so far.",
  },
  {
    question: "Do I have to buy a package to use Varsity?",
    answer:
      "No. Individual landscaping services remain available without purchasing a package.",
  },
  {
    question: "Is weekly lawn mowing available at my address?",
    answer:
      "Lawn mowing availability is subject to location and route availability. We'll confirm it for your address when we prepare your quote.",
  },
  {
    question: "What if I want extra work done during the year?",
    answer:
      "Landscape Autopilot customers save 10% and Varsity All-Star customers save 15% on additional landscaping projects booked throughout the year. Those projects are billed separately from your package.",
  },
  {
    question: "Where do you offer the packages?",
    answer: "We serve Bucks and Montgomery Counties, Pennsylvania.",
  },
  {
    question: "Who does the work?",
    answer:
      "We're locally owned and operated. Experienced crew leads run the work, and local college athletes join our crews in the busy season.",
  },
]

/** Jobber request form that every quote button on the packages page opens. */
export const PACKAGE_QUOTE_URL =
  "https://clienthub.getjobber.com/hubs/c1b4f616-44b2-4e4f-9f35-6bd95815f425/public/requests/5485774/new"
