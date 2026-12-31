import Image from "next/image"
import Link from "next/link"
import { VarsityStripes } from "@/components/packages/shared"

/**
 * The "power pair" crew section: hustle (student athletes)
 * plus strategy (experienced crew leads), each shown as an object.
 * Preview at /preview/power-pair/[option].
 *
 *   a — equation: football + clipboard = Varsity crew
 *   b — split: shovel and whistle on two color halves, joined by a plus
 *   c — photos: the crew photos, each stamped with its object  ← live on "/"
 */
export type PowerPairOption = "a" | "b" | "c"

type ObjectProps = { className?: string }

const NAVY = "#0b1d3a"
const GOLD = "#ffd700"

function Football({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g transform="rotate(-35 100 100)">
        <path d="M8 100C38 42 162 42 192 100C162 158 38 158 8 100Z" fill="#9a4f24" />
        <path d="M8 100C38 158 162 158 192 100C160 134 40 134 8 100Z" fill="#743818" />
        <path d="M46 66Q58 100 46 134M154 66Q142 100 154 134" fill="none" stroke="#fff" strokeWidth="9" />
        <path d="M70 90H130M80 79V101M93 79V101M107 79V101M120 79V101" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Clipboard({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g transform="rotate(6 100 100)">
        <rect x="36" y="22" width="128" height="164" rx="12" fill="#b9814a" />
        <rect x="48" y="40" width="104" height="134" rx="4" fill="#fff" />
        <rect x="72" y="12" width="56" height="26" rx="8" fill="#8d9bb0" />
        <circle cx="100" cy="20" r="5" fill={NAVY} />
        <g fill="none" stroke={NAVY} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 60l14 14M76 60L62 74M124 60l14 14M138 60l-14 14" />
          <circle cx="70" cy="152" r="9" />
          <circle cx="130" cy="152" r="9" />
        </g>
        <path d="M70 134V112Q70 98 84 98H98Q112 98 112 84V62M102 71l10-11 10 11" fill="none" stroke="#e0a800" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function Shovel({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g transform="rotate(35 100 100)">
        <path d="M80 10H120Q126 10 124 17L112 38H88L76 17Q74 10 80 10Z" fill="none" stroke={NAVY} strokeWidth="9" strokeLinejoin="round" />
        <rect x="94" y="36" width="12" height="86" fill="#a8683a" />
        <rect x="90" y="106" width="20" height="24" rx="3" fill={NAVY} />
        <path d="M68 126H132V156Q132 180 100 196Q68 180 68 156Z" fill="#5f6f86" />
        <path d="M100 126H132V156Q132 180 100 196Z" fill="#47566c" />
      </g>
    </svg>
  )
}

function Whistle({ className }: ObjectProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M46 92C20 60 40 20 84 24S140 44 130 66" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M72 74H184Q190 74 190 80V98Q190 104 184 104H128A48 48 0 1 1 72 74Z" fill={GOLD} />
      <path d="M128 104A48 48 0 0 1 36 134A48 48 0 0 0 128 104Z" fill="#d1a900" />
      <circle cx="82" cy="122" r="21" fill={NAVY} />
      <circle cx="88" cy="127" r="10" fill="#c98a4b" />
      <rect x="122" y="74" width="20" height="13" fill={NAVY} />
      <circle cx="46" cy="92" r="8" fill="none" stroke="#fff" strokeWidth="5" />
    </svg>
  )
}

function TeamLink() {
  return (
    <div className="mt-10 text-center md:mt-14">
      <Link
        href="/about"
        className="inline-flex rounded-full bg-vm-gold px-7 py-3.5 text-base font-semibold text-vm-navy transition-all hover:bg-vm-gold-dark hover:shadow-lg"
      >
        Meet the Team
      </Link>
    </div>
  )
}

const HEADING = "font-varsity text-center text-3xl tracking-wide text-balance text-white md:text-4xl lg:text-5xl"

function Operator({ children }: { children: string }) {
  return (
    <span className="font-varsity text-5xl leading-none text-vm-gold md:text-6xl" aria-hidden="true">
      {children}
    </span>
  )
}

function Equation() {
  const item = "flex flex-col items-center text-center"
  const art = "h-36 w-36 lg:h-52 lg:w-52"
  return (
    <div className="mx-auto max-w-6xl">
      <h2 className={HEADING}>Every Crew Is a Power Pair</h2>
      <div className="mt-10 flex flex-col items-center justify-between gap-6 md:mt-14 md:flex-row md:gap-4">
        <div className={item}>
          <Football className={art} />
          <h3 className="font-varsity mt-4 text-2xl text-white lg:text-3xl">Hustle</h3>
          <p className="mt-1 text-base text-white/80">College athletes</p>
        </div>
        <Operator>+</Operator>
        <div className={item}>
          <Clipboard className={art} />
          <h3 className="font-varsity mt-4 text-2xl text-white lg:text-3xl">Strategy</h3>
          <p className="mt-1 text-base text-white/80">Experienced crew leads</p>
        </div>
        <Operator>=</Operator>
        <div className={item}>
          <span className={`${art} flex items-center`}>
            <Image src="/images/vm-logo.png" alt="" width={240} height={160} className="h-auto w-full" />
          </span>
          <h3 className="font-varsity mt-4 text-2xl text-vm-gold lg:text-3xl">Your Crew</h3>
          <p className="mt-1 text-base text-white/80">Done right, done fast</p>
        </div>
      </div>
      <TeamLink />
    </div>
  )
}

function Split() {
  const half = "flex flex-col items-center px-6 py-12 text-center md:py-16"
  return (
    <div className="mx-auto max-w-6xl">
      <h2 className={HEADING}>Every Crew Is a Power Pair</h2>
      <div className="relative mt-10 grid overflow-hidden rounded-3xl md:mt-14 md:grid-cols-2">
        <div className={`${half} bg-vm-gold text-vm-navy`}>
          <Shovel className="h-44 w-44 md:h-60 md:w-60" />
          <h3 className="font-varsity mt-6 text-4xl md:text-5xl">Hustle</h3>
          <p className="mt-2 text-lg font-semibold">College athletes</p>
        </div>
        <div className={`${half} bg-vm-navy-light text-white`}>
          <Whistle className="h-44 w-44 md:h-60 md:w-60" />
          <h3 className="font-varsity mt-6 text-4xl md:text-5xl">Strategy</h3>
          <p className="mt-2 text-lg font-semibold">Experienced crew leads</p>
        </div>
        <span
          aria-hidden="true"
          className="font-varsity absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-4xl leading-none text-vm-navy shadow-xl md:h-20 md:w-20 md:text-5xl"
        >
          +
        </span>
      </div>
      <TeamLink />
    </div>
  )
}

function Photos() {
  const cards = [
    {
      name: "Hustle",
      who: "College athletes",
      src: "/images/team/hustle.webp",
      alt: "Varsity crew members on a job with a customer's dog",
      position: "object-[50%_45%]",
      Art: Football,
    },
    {
      name: "Strategy",
      who: "Experienced crew leads",
      src: "/images/team/strategy.webp",
      alt: "Two Varsity team members talking on site",
      position: "object-center",
      Art: Clipboard,
    },
  ]
  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
        <h2 className="font-varsity text-4xl leading-[1.05] tracking-wide text-balance text-white md:text-5xl lg:text-6xl">
          Why Our Customers <span className="text-vm-gold">Love Us</span>
        </h2>
        <div className="border-l-4 border-vm-gold pl-5 lg:mb-1.5">
          <p className="text-base leading-relaxed text-white/70 md:text-lg">
            Every spring, there&apos;s more landscaping work than most crews can handle. To keep up,
            other companies resort to undocumented labor or sacrifice the quality of their work.
          </p>
          <p className="mt-2 text-xl leading-snug font-bold text-white md:text-2xl">
            We turn to our local community.
          </p>
        </div>
      </div>
      <div className="relative mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
        {cards.map(({ name, who, src, alt, position, Art }) => (
          <div key={name} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`object-cover ${position}`}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-vm-navy via-vm-navy/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 md:p-7">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-vm-gold shadow-lg md:h-24 md:w-24">
                <Art className="h-14 w-14 md:h-16 md:w-16" />
              </span>
              <div className="text-white">
                <h3 className="font-varsity text-3xl leading-none md:text-4xl">{name}</h3>
                <p className="mt-1.5 text-base font-semibold">{who}</p>
              </div>
            </div>
          </div>
        ))}
        <span
          aria-hidden="true"
          className="font-varsity absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-4xl leading-none text-vm-navy shadow-xl"
        >
          +
        </span>
      </div>
      <TeamLink />
    </div>
  )
}

export function PowerPairSection({ option }: { option: PowerPairOption }) {
  return (
    <section
      id="power-pair"
      className="relative scroll-mt-20 bg-vm-navy px-4 py-20 md:px-12 md:py-28 lg:px-20"
    >
      <VarsityStripes />
      {option === "a" && <Equation />}
      {option === "b" && <Split />}
      {option === "c" && <Photos />}
    </section>
  )
}
