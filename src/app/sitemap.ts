import type { MetadataRoute } from 'next';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://marketplace-easybuy-project-phi.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const publicRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'daily', priority: 1.0 },
    { path: '/catalogue', changeFrequency: 'daily', priority: 0.9 },
    { path: '/sale', changeFrequency: 'daily', priority: 0.85 },
    { path: '/store', changeFrequency: 'weekly', priority: 0.75 },
    { path: '/favorites', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/cart', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/news', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/marketplace-guide', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/guarantee', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/product-return', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/privacy-policy', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/user-agreement', changeFrequency: 'monthly', priority: 0.4 },
  ];

  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
