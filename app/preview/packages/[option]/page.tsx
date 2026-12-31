import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PackagesPage, type PackagesOption } from "@/components/packages/packages-page"

/**
 * Internal previews of the annual-packages page designs. Not linked
 * anywhere, noindex, and not in the sitemap.
 */
export const metadata: Metadata = {
  title: "Packages Preview",
  robots: { index: false, follow: false },
}

const OPTIONS: { id: PackagesOption; label: string }[] = [
  { id: "a", label: "A · Table" },
  { id: "b", label: "B · Cards" },
  { id: "c", label: "C · Playbook" },
]

export function generateStaticParams() {
  return OPTIONS.map((o) => ({ option: o.id }))
}

export default async function PackagesPreview({
  params,
  searchParams,
}: {
  params: Promise<{ option: string }>
  searchParams: Promise<{ hero?: string }>
}) {
  const { option } = await params
  const compact = (await searchParams).hero === "compact"
  const heroQuery = compact ? "?hero=compact" : ""
  const pill = (on: boolean) =>
    `rounded-full px-3 py-2 ${on ? "bg-vm-gold text-vm-navy" : "hover:bg-white/15"}`
  if (!OPTIONS.some((o) => o.id === option)) notFound()

  return (
    <main>
      <PackagesPage option={option as PackagesOption} hero={compact ? "compact" : "full"} />
      <nav
        aria-label="Preview options"
        className="fixed bottom-20 left-4 z-[60] flex flex-col items-start gap-1 text-xs font-bold text-white md:bottom-4 [&>div]:flex [&>div]:gap-1 [&>div]:rounded-full [&>div]:border [&>div]:border-white/20 [&>div]:bg-black/80 [&>div]:p-1 [&>div]:shadow-xl [&>div]:backdrop-blur"
      >
        <div>
          <Link href={`/preview/packages/${option}`} className={pill(!compact)}>
            Full hero
          </Link>
          <Link href={`/preview/packages/${option}?hero=compact`} className={pill(compact)}>
            Compact header
          </Link>
        </div>
        <div>
          {OPTIONS.map((o) => (
            <Link key={o.id} href={`/preview/packages/${o.id}${heroQuery}`} className={pill(o.id === option)}>
              {o.label}
            </Link>
          ))}
        </div>
      </nav>
    </main>
  )
}
