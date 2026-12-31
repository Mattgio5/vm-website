/**
 * Checks the town and service pages against a running site:
 *   npm run build && npx next start -p 3100
 *   node --experimental-strip-types scripts/service-area-seo-test.ts http://localhost:3100
 *
 * Covers status codes, H1s, unique titles/descriptions, canonicals, share
 * images, JSON-LD, sitemap entries, internal links and near-duplicate copy.
 */
const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "")
const CONCURRENCY = 8
/**
 * Shared 5-word phrases allowed between two pages of the same kind.
 * The whole page includes layout text every town repeats (feature lists,
 * buttons, headings), which alone comes to roughly a third. The copy figure
 * leaves out phrases found on every page of that kind, so it catches
 * paragraphs reused between towns.
 */
const MAX_PAGE_OVERLAP = 0.4
const MAX_COPY_OVERLAP = 0.1

const TOWN_COUNT = 14
const SERVICES = [
  "mulching",
  "spring-cleanup",
  "weed-control",
  "bush-trimming",
  "fall-cleanup-leaf-removal",
  "aeration-overseeding",
]

const failures: string[] = []
let passed = 0
function check(label: string, ok: boolean, detail = "") {
  if (ok) passed++
  else failures.push(detail ? `${label}: ${detail}` : label)
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")

const pick = (html: string, re: RegExp) => {
  const m = html.match(re)
  return m ? decode(m[1].trim()) : null
}

function mainText(html: string) {
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? ""
  return decode(
    main
      .replace(/<(script|style|nav|footer)[\s\S]*?<\/\1>/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim()
}

function phrases(text: string) {
  const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? []
  const set = new Set<string>()
  for (let i = 0; i + 5 <= words.length; i++) set.add(words.slice(i, i + 5).join(" "))
  return set
}

function overlap(a: Set<string>, b: Set<string>) {
  let shared = 0
  for (const p of a) if (b.has(p)) shared++
  return shared / Math.min(a.size, b.size)
}

async function inParallel<T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) {
        const i = next++
        results[i] = await fn(items[i])
      }
    }),
  )
  return results
}

const statusOf = async (path: string) => (await fetch(BASE + path)).status

async function main() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const origin = new URL(xml.match(/<loc>([^<]+)<\/loc>/)![1]).origin
  const sitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  check("sitemap has no duplicates", new Set(sitemap).size === sitemap.length)

  const areaPages = sitemap.filter((p) => p.startsWith("/service-areas/"))
  const hubs = areaPages.filter((p) => p.split("/").length === 3)
  const servicePages = areaPages.filter((p) => p.split("/").length === 4)
  check("hub count", hubs.length === TOWN_COUNT, String(hubs.length))
  check("some service pages are published", servicePages.length > 0)

  const titles = new Map<string, string>()
  const descriptions = new Map<string, string>()
  const links = new Set<string>()
  const texts = new Map<string, Set<string>>()

  const pages = await inParallel(sitemap, async (path) => {
    const res = await fetch(BASE + path)
    return { path, status: res.status, html: await res.text() }
  })
  for (const { path, status, html } of pages) {
    check(`${path} returns 200`, status === 200, String(status))
    for (const m of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) links.add(m[1])

    const title = pick(html, /<title>([^<]+)<\/title>/)
    const description = pick(html, /<meta name="description" content="([^"]+)"/)
    check(`${path} title is unique`, !!title && !titles.has(title), `${title} / ${titles.get(title!)}`)
    check(`${path} description is unique`, !!description && !descriptions.has(description))
    titles.set(title!, path)
    descriptions.set(description!, path)

    if (!path.startsWith("/service")) continue
    const canonical = pick(html, /<link rel="canonical" href="([^"]+)"/)
    check(`${path} canonical`, canonical === origin + path, String(canonical))
    const h1s = html.match(/<h1[\s>]/g)?.length ?? 0
    check(`${path} has one h1`, h1s === 1, String(h1s))
    check(`${path} has a share image`, /property="og:image"/.test(html))
    check(`${path} is indexable`, !/<meta name="robots" content="[^"]*noindex/.test(html))
    const length = description?.length ?? 0
    check(`${path} description length`, length >= 70 && length <= 165, String(length))

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    const types: string[] = []
    for (const b of blocks) {
      try {
        types.push(JSON.parse(b[1])["@type"])
      } catch {
        check(`${path} JSON-LD parses`, false)
      }
    }
    check(`${path} has breadcrumb schema`, types.includes("BreadcrumbList"))
    if (areaPages.includes(path)) {
      check(`${path} has Service schema`, types.includes("Service"))
      texts.set(path, phrases(mainText(html)))
    }
  }

  // Unpublished combinations must 404 rather than render thin pages.
  const missing = hubs
    .flatMap((hub) => SERVICES.map((s) => `${hub}/${s}`))
    .filter((path) => !sitemap.includes(path))
    .concat("/service-areas/not-a-town-pa")
  await inParallel(missing, async (path) => {
    const status = await statusOf(path)
    check(`${path} (unpublished) returns 404`, status === 404, String(status))
  })

  for (const path of areaPages) check(`${path} is linked internally`, links.has(path))
  const otherLinks = [...links].filter((p) => !sitemap.includes(p) && !/\.\w+$/.test(p))
  await inParallel(otherLinks, async (path) => {
    const status = await statusOf(path)
    check(`link ${path} works`, status === 200, String(status))
  })

  // Compare each page with the others of its kind: hubs together, and the
  // same service across towns.
  const kind = (p: string) => p.split("/")[3] ?? "hub"
  const paths = [...texts.keys()]
  const copy = new Map<string, Set<string>>()
  for (const path of paths) {
    const siblings = paths.filter((p) => kind(p) === kind(path)).map((p) => texts.get(p)!)
    const own = [...texts.get(path)!].filter((ph) => !siblings.every((t) => t.has(ph)))
    copy.set(path, new Set(own))
  }
  for (const [name, source, limit] of [
    ["whole page", texts, MAX_PAGE_OVERLAP],
    ["town copy", copy, MAX_COPY_OVERLAP],
  ] as const) {
    const pairs = paths
      .flatMap((a, i) =>
        paths
          .slice(i + 1)
          .filter((b) => kind(a) === kind(b))
          .map((b) => ({ a, b, score: overlap(source.get(a)!, source.get(b)!) })),
      )
      .sort((x, y) => y.score - x.score)
    console.log(`Most similar pairs (${name}, limit ${limit * 100}%):`)
    for (const { a, b, score } of pairs.slice(0, 4)) {
      console.log(`  ${(score * 100).toFixed(1)}%  ${a}  ${b}`)
    }
    for (const { a, b, score } of pairs) {
      check(`${a} vs ${b} (${name})`, score <= limit, `${(score * 100).toFixed(0)}% shared`)
    }
  }

  console.log(
    `\n${sitemap.length} URLs, ${hubs.length} town hubs, ${servicePages.length} town service pages`,
  )
  console.log(`${passed} passed, ${failures.length} failed`)
  for (const f of failures) console.log(`  FAIL ${f}`)
  process.exit(failures.length ? 1 : 0)
}

main()
export {}
