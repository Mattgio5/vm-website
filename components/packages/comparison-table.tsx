"use client"

import { Fragment, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  PACKAGES,
  PERKS,
  SERVICES,
  type Description,
  type PackageId,
  type PackageValues,
} from "@/lib/packages"
import {
  DescriptionBody,
  PackageBadge,
  PackageSwitcher,
  PackageValue,
  QuoteButton,
  savingsSummary,
} from "./shared"

type Row = { id: string; name: string; description: Description; values: PackageValues }

const GROUPS: readonly { label: string; rows: readonly Row[] }[] = [
  { label: "Services", rows: SERVICES },
  { label: "Benefits & Savings", rows: PERKS },
]

const FEATURED: PackageId = "landscape-autopilot"

/** Page-colored side borders: a gutter between columns that keeps the cell's
 *  own background (the featured-column tint) full height. */
const CELL_GUTTER = "md:border-x-4 md:border-x-background bg-clip-padding"

/** Package columns other than the active one collapse on phones. */
function colVisibility(id: PackageId, active: PackageId) {
  return id === active ? "" : "hidden md:table-cell"
}

/**
 * Side-by-side package comparison. Every row expands to its description.
 * Desktop shows all three packages with a sticky header; phones show one
 * package column at a time, chosen with a sticky switcher.
 */
export function ComparisonTable({ stickyHeader = true }: { stickyHeader?: boolean }) {
  const [active, setActive] = useState<PackageId>(FEATURED)
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set())

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div>
      <PackageSwitcher
        active={active}
        onChange={setActive}
        label="Package to show"
        className={cn("z-20 mb-4 md:hidden", stickyHeader && "sticky top-24")}
      />

      <table className="w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          What each annual landscape package includes. Select a row to read its description.
        </caption>
        <thead>
          <tr>
            <th
              scope="col"
              className={cn(
                "w-[58%] bg-background align-bottom md:w-[31%]",
                stickyHeader && "md:sticky md:top-24 md:z-10",
              )}
            >
              <span className="block pb-4 text-xs font-semibold tracking-widest text-vm-navy/50 uppercase">
                What&apos;s included
              </span>
            </th>
            {PACKAGES.map((p) => {
              const featured = p.id === FEATURED
              return (
                <th
                  key={p.id}
                  scope="col"
                  className={cn(
                    "bg-background p-0 align-bottom font-normal",
                    stickyHeader && "md:sticky md:top-24 md:z-10",
                    colVisibility(p.id, active),
                  )}
                >
                  <div
                    className={cn(
                      "flex h-full flex-col items-center gap-2 rounded-t-2xl px-2 pt-4 pb-4 text-center md:mx-1 md:px-3",
                      featured
                        ? "bg-vm-navy text-white"
                        : "border border-b-0 border-vm-navy/10 bg-white text-vm-navy",
                    )}
                  >
                    <span className="flex min-h-5 items-center">
                      <PackageBadge pkg={p} tone={featured ? "gold" : "navy"} />
                    </span>
                    <span className="font-varsity text-base leading-tight md:text-lg lg:text-xl">
                      {p.name}
                    </span>
                    <span
                      className={cn(
                        "hidden text-xs leading-snug md:block",
                        featured ? "text-white/70" : "text-vm-navy/60",
                      )}
                    >
                      {savingsSummary(p)}
                    </span>
                    <QuoteButton
                      tone={featured ? "gold" : "navy"}
                      className="mt-1 w-full px-3 py-2.5 text-xs lg:text-sm"
                    >
                      Get Quote
                    </QuoteButton>
                  </div>
                </th>
              )
            })}
          </tr>
        </thead>

        <tbody>
          {GROUPS.map((group) => (
            <Fragment key={group.label}>
              <tr>
                <th
                  scope="rowgroup"
                  className="border-b-2 border-vm-navy pt-8 pb-2 text-xs font-bold tracking-widest text-vm-navy uppercase"
                >
                  {group.label}
                </th>
                {PACKAGES.map((p) => (
                  <td
                    key={p.id}
                    className={cn(
                      "h-14 border-b-2 border-b-vm-navy p-0",
                      CELL_GUTTER,
                      p.id === FEATURED && "bg-vm-gold/15",
                      colVisibility(p.id, active),
                    )}
                  />
                ))}
              </tr>

              {group.rows.map((row) => {
                const isOpen = open.has(row.id)
                const panelId = `compare-${row.id}`
                return (
                  <Fragment key={row.id}>
                    <tr className="group/row">
                      <th
                        scope="row"
                        className={cn(
                          "p-0 font-normal",
                          !isOpen && "border-b border-vm-navy/10",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => toggle(row.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center gap-2 py-4 pr-3 text-left text-sm font-semibold text-vm-navy transition-colors hover:text-vm-blue-dark md:text-base"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 shrink-0 text-vm-gold-dark transition-transform duration-200",
                              isOpen && "rotate-180",
                            )}
                          />
                          {row.name}
                        </button>
                      </th>
                      {PACKAGES.map((p) => (
                        <td
                          key={p.id}
                          className={cn(
                            "h-14 px-2 py-3 text-center",
                            CELL_GUTTER,
                            !isOpen && "border-b border-b-vm-navy/10",
                            p.id === FEATURED && "bg-vm-gold/15",
                            colVisibility(p.id, active),
                          )}
                        >
                          <PackageValue value={row.values[p.id]} />
                        </td>
                      ))}
                    </tr>
                    {isOpen && (
                      <tr id={panelId}>
                        {/* Spans two columns, never all four: a wider colSpan
                            would add phantom columns on phones, where only
                            two cells per row are displayed. */}
                        <td colSpan={2} className="border-b border-vm-navy/10 p-0 pb-3">
                          <div className="border-l-4 border-vm-gold bg-vm-navy/[0.03] px-4 py-3 text-sm leading-relaxed text-vm-navy/75 md:ml-6">
                            <DescriptionBody>{row.description}</DescriptionBody>
                          </div>
                        </td>
                        {PACKAGES.slice(1).map((p) => (
                          <td
                            key={p.id}
                            className={cn(
                              "hidden border-b border-b-vm-navy/10 md:table-cell",
                              CELL_GUTTER,
                              p.id === FEATURED && "bg-vm-gold/15",
                            )}
                          />
                        ))}
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
