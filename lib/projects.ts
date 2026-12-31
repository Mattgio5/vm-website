import type { TownSlug } from "@/lib/service-areas/towns"
import type { TownServiceSlug } from "@/lib/services"

export type Project = {
  id: number
  image: string
  description: string
  /** Where the job was. Only set when known: tagged photos show on that town's pages. */
  town?: TownSlug
  services?: TownServiceSlug[]
}

/** Gallery projects with real images and short SEO descriptions. */
export const projects: Project[] = [
  {
    id: 1,
    image: "/images/gallery/vm-gallery-01.webp",
    description: "Backyard slope landscaped with fresh black mulch, river-rock border, and a natural stone stepping-stone path.",
  },
  {
    id: 2,
    image: "/images/gallery/vm-gallery-02.webp",
    description: "Side-of-house mulch bed with a long sweeping curved edge — clean lines that lift any Bucks County backyard.",
  },
  {
    id: 3,
    image: "/images/gallery/vm-gallery-03.webp",
    description: "Two crisp circular shrub islands of fresh black mulch on an open front lawn — instant curb appeal.",
  },
  {
    id: 4,
    image: "/images/gallery/vm-gallery-04.webp",
    description: "Narrow side-yard mulch bed running the length of a driveway, hand-edged for a sharp turf line.",
  },
  {
    id: 5,
    image: "/images/gallery/vm-gallery-05.webp",
    description: "Single circular front-lawn island bed framing mature shrubs with a fresh coat of premium black mulch.",
  },
  {
    id: 6,
    image: "/images/gallery/vm-gallery-06.webp",
    description: "Front-walk mulch bed with red-brick border, freshly mulched around a young ornamental tree.",
  },
  {
    id: 7,
    image: "/images/gallery/vm-gallery-07.webp",
    description: "Foundation bed wrapping the side of a Montgomery County home with a clean, sweeping mulched border.",
  },
  {
    id: 8,
    image: "/images/gallery/vm-gallery-08.webp",
    description: "Stucco-home front entry beds packed with ornamental shrubs and freshly installed black mulch.",
  },
  {
    id: 9,
    image: "/images/gallery/vm-gallery-09.webp",
    description: "Curved front-yard mulch bed with boxwoods and low shrubs framing a stone walkway and porch.",
  },
  {
    id: 10,
    image: "/images/gallery/vm-gallery-10.webp",
    description: "Long mulch bed running along a black iron property fence — refreshed with deep black mulch and a hand-cut edge.",
  },
  {
    id: 11,
    image: "/images/gallery/vm-gallery-11.webp",
    description: "Brick-foundation side bed with low boxwoods and shrubs, freshly mulched with a crisp turf-line edge.",
  },
  {
    id: 12,
    image: "/images/gallery/vm-gallery-12.webp",
    description: "Curved iron-fence bed around two young staked saplings, dressed with fresh dark mulch.",
  },
  {
    id: 13,
    image: "/images/gallery/vm-gallery-13.webp",
    description: "Pond-side bed with stone accents, a Japanese maple, and fresh black mulch for a manicured shoreline finish.",
  },
  {
    id: 14,
    image: "/images/gallery/vm-gallery-14.webp",
    description: "Side-yard foundation bed with low boxwoods and ornamental grasses, freshly mulched and crisply edged.",
  },
]
