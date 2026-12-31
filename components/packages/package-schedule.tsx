"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  MOWING_MONTHS,
  PACKAGES,
  SCHEDULE,
  SCHEDULE_NOTES,
  hasMowing,
  type PackageId,
} from "@/lib/packages"
import { PackageSwitcher, SectionHeading, VarsityStripes } from "./shared"

const FEATURED: PackageId = "landscape-autopilot"

export function TaskChip({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2 py-1 text-xs leading-tight font-semibold",
        onDark ? "bg-white/10 text-white" : "bg-vm-navy text-white",
      )}
    >
      {children}
    </span>
  )
}

export function MowingChip({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2 py-1 text-xs leading-tight font-semibold",
        onDark ? "bg-vm-blue/20 text-vm-blue" : "bg-vm-blue/30 text-vm-navy",
      )}
    >
      Weekly mowing
    </span>
  )
}

/** Month-by-month calendar for all three packages (designs A and B). */
export function PackageSchedule() {
  const [active, setActive] = useState<PackageId>(FEATURED)

  return (
    <section className="relative bg-white px-4 py-20 md:px-12 md:py-28 lg:px-20">
      <VarsityStripes />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Season at a Glance"
          title="Your Year, Month by Month"
        />

        <PackageSwitcher
          active={active}
          onChange={setActive}
          label="Package schedule to show"
          className="sticky top-24 z-20 mb-4 md:hidden"
        />

        <table className="w-full table-fixed border-separate border-spacing-0 text-left">
          <caption className="sr-only">
            Standard annual service schedule by package. {SCHEDULE_NOTES.assumption}
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-[28%] pb-3 md:w-[16%]">
                <span className="text-xs font-semibold tracking-widest text-vm-navy/50 uppercase">
                  Month
                </span>
              </th>
              {PACKAGES.map((p) => (
                <th
                  key={p.id}
                  scope="col"
                  className={cn(
                    "px-3 pb-3 font-varsity text-base text-vm-navy md:text-lg",
                    p.id !== active && "hidden md:table-cell",
                  )}
                >
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((row) => (
              <tr key={row.month}>
                <th
                  scope="row"
                  className="border-t border-vm-navy/10 py-4 pr-2 align-top font-varsity text-sm text-vm-navy md:text-base"
                >
                  {row.month}
                </th>
                {PACKAGES.map((p) => {
                  const tasks = row.tasks[p.id]
                  const mowing = hasMowing(p.id) && MOWING_MONTHS.includes(row.month)
                  return (
                    <td
                      key={p.id}
                      className={cn(
                        "border-t border-vm-navy/10 px-3 py-3.5 align-top",
                        p.id === FEATURED && "md:bg-vm-gold/10",
                        p.id !== active && "hidden md:table-cell",
                      )}
                    >
                      {tasks.length === 0 && !mowing ? (
                        <span className="text-vm-navy/25">
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">No scheduled services</span>
                        </span>
                      ) : (
                        <span className="flex flex-wrap gap-1.5">
                          {tasks.map((t) => (
                            <TaskChip key={t}>{t}</TaskChip>
                          ))}
                          {mowing && <MowingChip />}
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 space-y-2 border-t-2 border-vm-navy pt-5 text-sm leading-relaxed text-vm-navy/65">
          <p>
            {SCHEDULE_NOTES.assumption} {SCHEDULE_NOTES.mowing}
          </p>
          <p>{SCHEDULE_NOTES.disclaimer}</p>
        </div>
      </div>
    </section>
  )
}
