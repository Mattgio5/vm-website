"use client"

import { useState } from "react"
import { Check, ChevronDown, Lock, Star, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  MOWING_MONTHS,
  PACKAGES,
  PERKS,
  SCHEDULE,
  SCHEDULE_NOTES,
  SERVICES,
  getPackage,
  hasMowing,
  type Description,
  type LandscapePackage,
  type PackageId,
  type PackageValues,
} from "@/lib/packages"
import { MowingChip, TaskChip } from "./package-schedule"
import { DescriptionBody, QuoteButton, SectionHeading, savingsSummary } from "./shared"

type Row = { id: string; name: string; description: Description; values: PackageValues }

/** Icon shown with each badge in the package summary. */
const BADGE_ICON: Record<NonNullable<LandscapePackage["badge"]>, typeof Star> = {
  "Most Popular": Star,
  "Best Value": Trophy,
}

/** The first (lowest) package that includes a service or perk. */
function firstPackageWith(row: Row) {
  return PACKAGES.find((p) => row.values[p.id] != null)
}

/** Included rows first (in their usual order), then the locked ones. */
function includedFirst(rows: readonly Row[], id: PackageId) {
  return [...rows.filter((r) => r.values[id] != null), ...rows.filter((r) => r.values[id] == null)]
}

function PlaybookRow({
  row,
  packageId,
  open,
  onToggle,
  onUnlock,
}: {
  row: Row
  packageId: PackageId
  open: boolean
  onToggle: () => void
  onUnlock: (id: PackageId) => void
}) {
  const value = row.values[packageId]
  const panelId = `playbook-${row.id}`

  if (value == null) {
    const unlock = firstPackageWith(row)
    return (
      <li className="flex items-center gap-3 py-3">
        <Lock aria-hidden="true" className="h-4 w-4 shrink-0 text-white/35" />
        <span className="flex-1 text-[15px] leading-snug text-white/40">
          {row.name}
          <span className="sr-only"> (not included in this package)</span>
        </span>
        {unlock && (
          <button
            type="button"
            onClick={() => onUnlock(unlock.id)}
            className="shrink-0 rounded-full border border-white/20 px-2.5 py-1 text-[11px] leading-none font-bold whitespace-nowrap text-white/60 transition-colors hover:border-vm-gold hover:text-vm-gold"
          >
            <span className="sr-only">Switch to </span>
            <span aria-hidden="true">In </span>
            {unlock.shortName}
          </button>
        )}
      </li>
    )
  }

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-3 py-3 text-left text-white transition-colors hover:text-vm-gold"
      >
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vm-gold text-vm-navy">
          <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3.5} />
        </span>
        <span className="flex-1 text-[15px] leading-snug font-semibold">{row.name}</span>
        {value !== "Included" && (
          <span className="shrink-0 rounded-full bg-vm-gold px-2.5 py-1 text-[11px] leading-none font-bold whitespace-nowrap text-vm-navy">
            {value}
          </span>
        )}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-white/50 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div id={panelId} className="pb-4 pl-8 text-sm leading-relaxed text-white/70">
          <DescriptionBody>{row.description}</DescriptionBody>
        </div>
      )}
    </li>
  )
}

/**
 * Design C: pick a package and the whole "playbook" (services, benefits and
 * the month calendar) updates in step. Locked items show what an upgrade adds.
 */
export function PackagesVariantC({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<PackageId>("landscape-autopilot")
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())
  const pkg = getPackage(active)
  const mowing = hasMowing(active)
  const includedCount = SERVICES.filter((s) => s.values[active] != null).length
  const BadgeIcon = pkg.badge ? BADGE_ICON[pkg.badge] : null

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section
      id="packages"
      className={cn(
        "relative scroll-mt-20 overflow-clip bg-vm-navy-light px-4 pb-20 md:px-12 md:pb-28 lg:px-20",
        compact ? "pt-10 md:pt-12" : "pt-20 md:pt-28",
      )}
    >
      {/* Yard-line field markings */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 119px, #fff 119px 120px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {!compact && (
          <SectionHeading
            onDark
            eyebrow="The Season Playbook"
            title="Pick a Package. See Your Whole Year."
          />
        )}

        {/* Package picker */}
        <div
          role="tablist"
          aria-label="Annual landscape packages"
          className="sticky top-24 z-20 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/15 bg-vm-navy p-1.5 shadow-2xl"
        >
          {PACKAGES.map((p) => {
            const selected = p.id === active
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`playbook-tab-${p.id}`}
                aria-selected={selected}
                aria-controls="playbook-panel"
                onClick={() => setActive(p.id)}
                className={cn(
                  "relative rounded-xl px-2 pt-4 pb-3 text-center transition-colors md:pt-5 md:pb-4",
                  selected ? "bg-vm-gold text-vm-navy" : "text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                {p.badge && (
                  <span
                    className={cn(
                      "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-2 py-1 text-[9px] leading-none font-bold tracking-[0.1em] whitespace-nowrap uppercase shadow-md md:px-3 md:text-[11px] md:tracking-[0.14em]",
                      selected
                        ? "bg-vm-navy text-vm-gold ring-2 ring-vm-gold"
                        : "bg-vm-gold text-vm-navy",
                    )}
                  >
                    {p.badge}
                  </span>
                )}
                <span className="font-varsity block text-sm leading-tight md:text-xl">
                  <span className="md:hidden">{p.shortName}</span>
                  <span className="hidden md:inline">{p.name}</span>
                </span>
                <span className="mt-1 block text-[11px] leading-tight font-semibold opacity-80 md:text-xs">
                  Save up to {p.totalSavings}%
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="playbook-panel"
          role="tabpanel"
          aria-labelledby={`playbook-tab-${active}`}
          className="mt-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-10">
            {/* Package summary */}
            <div className="lg:sticky lg:top-52 lg:self-start">
              {BadgeIcon && (
                <p className="mb-4 inline-flex items-center gap-2.5 rounded-xl bg-vm-gold py-1.5 pr-4 pl-1.5 text-vm-navy">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-vm-navy text-vm-gold">
                    <BadgeIcon aria-hidden="true" className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-varsity text-base leading-none">{pkg.badge}</span>
                </p>
              )}
              <h3 className="font-varsity text-4xl leading-none text-white md:text-5xl">
                {pkg.name}
              </h3>
              <p className="mt-4 text-lg leading-snug font-semibold text-vm-gold">{pkg.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{pkg.audience}</p>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.07] p-4">
                  <dt className="text-[11px] font-semibold tracking-widest text-white/55 uppercase">
                    Services
                  </dt>
                  <dd className="font-varsity mt-1 text-3xl text-white">
                    {includedCount}
                    <span className="text-lg text-white/45"> / {SERVICES.length}</span>
                  </dd>
                </div>
                <div className="rounded-xl bg-white/[0.07] p-4">
                  <dt className="text-[11px] font-semibold tracking-widest text-white/55 uppercase">
                    Savings up to
                  </dt>
                  <dd className="font-varsity mt-1 text-3xl text-vm-gold">{pkg.totalSavings}%</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-white/55">{savingsSummary(pkg)}.</p>

              <QuoteButton tone="gold" className="mt-6 w-full py-3.5 sm:w-auto sm:px-8">
                Quote {pkg.name}
              </QuoteButton>
            </div>

            {/* What the package covers */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-vm-navy/60 px-5 py-4 md:px-6">
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-3">
                  <h4 className="font-varsity text-lg text-white">Services</h4>
                  <span className="text-xs font-semibold tracking-wide text-white/50 uppercase">
                    {includedCount} of {SERVICES.length} included
                  </span>
                </div>
                <ul className="divide-y divide-white/[0.07]">
                  {includedFirst(SERVICES, active).map((row) => (
                    <PlaybookRow
                      key={row.id}
                      row={row}
                      packageId={active}
                      open={open.has(row.id)}
                      onToggle={() => toggle(row.id)}
                      onUnlock={setActive}
                    />
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-vm-navy/60 px-5 py-4 md:px-6">
                <h4 className="font-varsity border-b border-white/10 pb-3 text-lg text-white">
                  Benefits &amp; Savings
                </h4>
                <ul className="divide-y divide-white/[0.07]">
                  {includedFirst(PERKS, active).map((row) => (
                    <PlaybookRow
                      key={row.id}
                      row={row}
                      packageId={active}
                      open={open.has(row.id)}
                      onToggle={() => toggle(row.id)}
                      onUnlock={setActive}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Month-by-month calendar for the selected package */}
          <div className="mt-14 md:mt-20">
            <h3 className="font-varsity text-2xl text-white md:text-3xl">
              Your {pkg.name} Year, <span className="text-vm-gold">Month by Month</span>
            </h3>

            <ol className="mt-6 grid gap-2 lg:grid-cols-10">
              {mowing && (
                <li
                  aria-hidden="true"
                  className="hidden items-center justify-center rounded-lg bg-vm-blue/20 py-2 text-xs font-bold tracking-widest text-vm-blue uppercase lg:col-span-9 lg:col-start-1 lg:flex"
                >
                  Weekly lawn mowing
                </li>
              )}
              {SCHEDULE.map((row) => {
                const tasks = row.tasks[active]
                const mowingThisMonth = mowing && MOWING_MONTHS.includes(row.month)
                const quiet = tasks.length === 0 && !mowingThisMonth
                return (
                  <li
                    key={row.month}
                    className={cn(
                      "flex items-start gap-4 rounded-xl border px-4 py-3 lg:row-start-2 lg:min-h-36 lg:flex-col lg:gap-2 lg:px-2.5",
                      tasks.length > 0
                        ? "border-vm-gold/40 bg-vm-navy"
                        : "border-white/10 bg-vm-navy/40",
                    )}
                  >
                    <span
                      className={cn(
                        "font-varsity w-12 shrink-0 text-base lg:w-auto",
                        tasks.length > 0 ? "text-vm-gold" : "text-white/45",
                      )}
                    >
                      <abbr title={row.month} className="no-underline">
                        {row.month.slice(0, 3)}
                      </abbr>
                    </span>
                    <span className="flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                      {tasks.map((t) => (
                        <TaskChip key={t} onDark>
                          {t}
                        </TaskChip>
                      ))}
                      {mowingThisMonth && (
                        <span className="lg:sr-only">
                          <MowingChip onDark />
                        </span>
                      )}
                      {quiet && <span className="text-sm text-white/30">No scheduled visits</span>}
                    </span>
                  </li>
                )
              })}
            </ol>

            <div className="mt-6 space-y-2 text-sm leading-relaxed text-white/55">
              <p>
                {SCHEDULE_NOTES.assumption} {mowing && SCHEDULE_NOTES.mowing}
              </p>
              <p>{SCHEDULE_NOTES.disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
