import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalogue";
import { posts } from "@/lib/posts";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/quote`, priority: 0.9 },
    ...nav.map((n) => ({ url: `${site.url}${n.href}`, priority: 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/catalogue/${c.slug}`, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
