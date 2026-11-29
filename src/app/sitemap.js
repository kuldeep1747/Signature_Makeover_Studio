import siteConfig from '@/config/siteConfig';
export const dynamic = 'force-static';
export default function sitemap() {
  return ['', 'about', 'services', 'gallery', 'packages', 'contact'].map((p) => ({ url: `${siteConfig.siteUrl}/${p}${p ? '/' : ''}`, lastModified: new Date() }));
}
