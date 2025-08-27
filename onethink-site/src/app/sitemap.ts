import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://onethink.example.com';
  const now = new Date().toISOString();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/#features`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/#how`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/#pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/#faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#story`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#stats`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#scenarios`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#trust`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#roadmap`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/#support`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];
}


