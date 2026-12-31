import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // '/schedule-*' below covers thank-you pages; the quote form itself
        // should be indexed, and the longer rule wins.
        allow: ['/', '/schedule-a-quote'],
        disallow: ['/api/', '/schedule/', '/schedule-*'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
