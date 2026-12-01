import { MetadataRoute } from 'next'
import { fetchKCMPosts } from '@/lib/rss-fetcher'
import { SITE_URL } from '@/lib/site-contact'
import { PAGE_HERO_IMAGE } from '@/lib/image-catalog'
import { mediaAbsoluteUrl } from '@/lib/media'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL

  let blogUrls: MetadataRoute.Sitemap = []
  try {
    const posts = await fetchKCMPosts()
    blogUrls = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt.toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  } catch {
    // Omit blog URLs if RSS unavailable at build/crawl time
  }

  const staticPages: MetadataRoute.Sitemap = [
    // Homepage - Highest Priority
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
        },
      },
    },
    
    // VIP New Construction Homes Specialist - High Priority (Key Differentiator)
    {
      url: `${baseUrl}/vip-buyer-program`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    
    // Floor Plans - High Priority (Core Product)
    {
      url: `${baseUrl}/floor-plans`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/floor-plans/3336`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/floor-plans/3704`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    
    // Community & Location - High Priority
    {
      url: `${baseUrl}/community`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/northwest-las-vegas-new-construction`,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${baseUrl}/la-madre-foothills`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/community-map`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/amenities`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/virtual-tour`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    
    // About & Credentials - High Priority
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    
    // Buyer Resources - High Priority
    {
      url: `${baseUrl}/buyers-guide`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/homebuying-process`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    
    // Contact - High Priority (Conversion Page)
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    
    // Content & SEO Pages
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/testimonials`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/reviews`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/properties`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    
    // Services
    {
      url: `${baseUrl}/services`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/buying`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/selling`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/investment`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/property-management`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    
    // Location & Appointment
    {
      url: `${baseUrl}/location`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/directions`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/location/las-vegas-office`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/appointment`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/homestead-west-vs-skye-canyon`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/homestead-west-vs-cadence`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ]

  const withImages = [...staticPages, ...blogUrls].map((entry) => {
    const path = entry.url.replace(baseUrl, '') || '/'
    const imageId = PAGE_HERO_IMAGE[path] ?? 'ranch-exterior-dusk'
    return {
      ...entry,
      images: [mediaAbsoluteUrl(imageId)],
    }
  })

  return withImages
}
