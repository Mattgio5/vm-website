import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { SERVICES } from '@/lib/services'
import { SERVICE_AREAS, publishedServices, townPath, townServicePath } from '@/lib/service-areas'

type Entry = {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
  /** Date the content last really changed. Google ignores dates that always say "today". */
  updated: string
}

const latestTownUpdate = SERVICE_AREAS.map((t) => t.updated).sort().at(-1)!

const entries: Entry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1, updated: '2026-12-31' },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9, updated: '2026-12-31' },
  { path: '/packages', changeFrequency: 'monthly', priority: 0.9, updated: '2026-12-31' },
  ...SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: s.priority,
    updated: s.updated,
  })),
  {
    path: '/service-areas',
    changeFrequency: 'monthly',
    priority: 0.8,
    updated: latestTownUpdate,
  },
  ...SERVICE_AREAS.flatMap((town) => [
    {
      path: townPath(town.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      updated: town.updated,
    },
    ...publishedServices(town).map((s) => ({
      path: townServicePath(town.slug, s.town.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      updated: town.updated,
    })),
  ]),
  { path: '/about', changeFrequency: 'monthly', priority: 0.7, updated: '2026-07-18' },
  { path: '/gallery', changeFrequency: 'weekly', priority: 0.7, updated: '2026-05-20' },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.6, updated: '2026-05-28' },
  { path: '/schedule-a-quote', changeFrequency: 'monthly', priority: 0.6, updated: '2026-08-09' },
  {
    path: '/blog/why-pulling-weeds-bucks-county',
    changeFrequency: 'monthly',
    priority: 0.7,
    updated: '2026-06-15',
  },
  { path: '/media', changeFrequency: 'monthly', priority: 0.4, updated: '2026-06-23' },
  { path: '/careers', changeFrequency: 'monthly', priority: 0.4, updated: '2026-05-22' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ path, changeFrequency, priority, updated }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: updated,
    changeFrequency,
    priority,
  }))
}
