// Lists every built page. Routes come from the content collections plus the fixed pages.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const stops = await getCollection('stops');
  const posts = await getCollection('posts');
  const paths = [
    '/', '/map/', '/words/', '/blog/', '/timeline/', '/faq/',
    ...posts.map((p) => `/blog/${p.id}/`),
    ...stops.map((s) => `/learn/${s.id}/`),
  ].sort();
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
