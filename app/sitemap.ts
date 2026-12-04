import type { MetadataRoute } from 'next';
import { locationTowns, locationSlug } from '@/data/locationIndex';

const siteUrl = 'https://www.shaanpainting.com.au';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: 'monthly', priority: 0.9 },
    ...locationTowns.map(town => ({
      url: `${siteUrl}/location/${locationSlug(town)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
