import type { MetadataRoute } from 'next';
import { site } from './lib/site';

const routes = ['', '/plans', '/apartments', '/business', '/about', '/faq', '/contact', '/reserve'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: 'monthly', priority: r === '' ? 1 : 0.7 }));
}
