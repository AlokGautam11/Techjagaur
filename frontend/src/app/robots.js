import { site } from '@/lib/preview-data';
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/']
    },
    sitemap: site.url + '/sitemap.xml'
  };
}
