import type { APIRoute } from 'astro';
import { localePath, SITE_URL } from '../config';

const pages = [localePath('en'), localePath('zh')];

export const GET: APIRoute = () => {
  const abs = (path: string) => new URL(path, SITE_URL).href;
  const alts = [
    `    <xhtml:link rel="alternate" hreflang="zh" href="${abs(localePath('zh'))}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${abs(localePath('en'))}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localePath('en'))}"/>`,
  ].join('\n');
  const urls = pages
    .map(
      (path) => `  <url>
    <loc>${abs(path)}</loc>
${alts}
  </url>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
