import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://mahmoudi.ma';

const staticPages: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about/', changefreq: 'monthly', priority: '0.9' },
  { path: '/services/', changefreq: 'monthly', priority: '0.9' },
  { path: '/playground/', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog/', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy/', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms/', changefreq: 'yearly', priority: '0.3' },
];

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || SITE).replace(/\/+$/, '');
  const buildDate = new Date().toISOString().split('T')[0];

  let posts: Awaited<ReturnType<typeof getCollection<'blog'>>> = [];
  try {
    posts = await getCollection('blog');
  } catch {
    posts = [];
  }

  const staticEntries = staticPages.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  );

  const postEntries = posts
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((post) => {
      const lastmod = (post.data.updatedDate ?? post.data.pubDate).toISOString().split('T')[0];
      return `  <url>
    <loc>${escapeXml(`${baseUrl}/blog/${post.id}/`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...postEntries].join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
