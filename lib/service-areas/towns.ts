/**
 * Town names and slugs only. Kept apart from the page copy so client
 * components (the quote form) can import it without shipping every page's text.
 */
export const TOWNS = [
  { slug: "doylestown-pa", name: "Doylestown" },
  { slug: "newtown-pa", name: "Newtown" },
  { slug: "new-hope-pa", name: "New Hope" },
  { slug: "north-wales-pa", name: "North Wales" },
  { slug: "lansdale-pa", name: "Lansdale" },
  { slug: "buckingham-pa", name: "Buckingham" },
  { slug: "chalfont-pa", name: "Chalfont" },
  { slug: "yardley-pa", name: "Yardley" },
  { slug: "ambler-pa", name: "Ambler" },
  { slug: "perkasie-pa", name: "Perkasie" },
  { slug: "furlong-pa", name: "Furlong" },
  { slug: "jamison-pa", name: "Jamison" },
  { slug: "warrington-pa", name: "Warrington" },
  { slug: "warminster-pa", name: "Warminster" },
] as const

export type TownSlug = (typeof TOWNS)[number]["slug"]

export function townName(slug: string): string | undefined {
  return TOWNS.find((t) => t.slug === slug)?.name
}
