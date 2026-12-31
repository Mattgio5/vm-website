import type { Metadata } from "next"
import { PackagesPage } from "@/components/packages/packages-page"
import { PACKAGES_BRAND, PACKAGES_YEAR } from "@/lib/packages"

const title = `${PACKAGES_YEAR} Annual Landscape Packages | ${PACKAGES_BRAND}`
const description =
  "Three annual lawn and landscape packages for Bucks & Montgomery County, PA homes. Save up to 18%. Free custom quotes."

export const metadata: Metadata = {
  // Absolute: this page uses the 2027 name, not the sitewide title suffix.
  title: { absolute: title },
  description,
  alternates: { canonical: "/packages" },
  openGraph: { title, description, url: "/packages" },
}

export default function Packages() {
  return (
    <main>
      <PackagesPage option="c" hero="compact" />
    </main>
  )
}
