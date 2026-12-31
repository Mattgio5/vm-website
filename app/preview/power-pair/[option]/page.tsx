import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { LiveHomePage } from "@/components/home/home-page"
import type { PowerPairOption } from "@/components/home/power-pair"

/** Internal previews of the power-pair section, shown in the homepage. */
export const metadata: Metadata = {
  title: "Power Pair Preview",
  robots: { index: false, follow: false },
}

const OPTIONS: { id: PowerPairOption; label: string }[] = [
  { id: "a", label: "A · Equation" },
  { id: "b", label: "B · Split" },
  { id: "c", label: "C · Photos (live)" },
]

export function generateStaticParams() {
  return OPTIONS.map((o) => ({ option: o.id }))
}

export default async function PowerPairPreview({ params }: { params: Promise<{ option: string }> }) {
  const { option } = await params
  if (!OPTIONS.some((o) => o.id === option)) notFound()

  return (
    <main>
      <LiveHomePage powerPair={option as PowerPairOption} />
      <nav
        aria-label="Preview options"
        className="fixed bottom-20 left-4 z-[60] flex gap-1 rounded-full border border-white/20 bg-black/80 p-1 text-xs font-bold text-white shadow-xl backdrop-blur md:bottom-4"
      >
        {OPTIONS.map((o) => (
          <Link
            key={o.id}
            href={`/preview/power-pair/${o.id}#power-pair`}
            className={`rounded-full px-3 py-2 ${o.id === option ? "bg-vm-gold text-vm-navy" : "hover:bg-white/15"}`}
          >
            {o.label}
          </Link>
        ))}
      </nav>
    </main>
  )
}
