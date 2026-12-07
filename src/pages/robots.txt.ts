import type { APIRoute } from 'astro';
import { BUSINESS_INFO } from '../config/business';

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /'];

  if (BUSINESS_INFO.siteUrl) {
    lines.push(`Sitemap: ${BUSINESS_INFO.siteUrl}/sitemap-index.xml`);
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
