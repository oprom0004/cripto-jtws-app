import type { APIRoute } from 'astro';
import { SITE, CATEGORIES } from '../config/site';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const staticPaths = [
    { path: '/', priority: '1.0', changefreq: 'daily', lastmod: SITE.updatedDate },
    { path: '/articulos/', priority: '0.9', changefreq: 'daily', lastmod: SITE.updatedDate },
    { path: '/calculadoras/', priority: '0.9', changefreq: 'weekly', lastmod: SITE.updatedDate },
    { path: '/about/', priority: '0.6', changefreq: 'monthly', lastmod: SITE.updatedDate },
    ...CATEGORIES.map((c) => ({
      path: `/${c.slug}/`,
      priority: '0.8',
      changefreq: 'weekly',
      lastmod: SITE.updatedDate,
    })),
    ...ARTICLES.map((a) => ({
      path: `/${a.slug}/`,
      priority: '0.85',
      changefreq: 'weekly',
      lastmod: a.verifiedAt,
    })),
  ];

  const urls = staticPaths
    .map(
      (u) => `  <url>
    <loc>${new URL(u.path, SITE.siteUrl).toString()}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
