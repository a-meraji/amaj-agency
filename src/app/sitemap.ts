import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/content/public";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles();
  return [
    { url: siteUrl("/") },
    { url: siteUrl("/blogs") },
    { url: siteUrl("/work/mimmo-academy") },
    { url: siteUrl("/project") },
    ...articles.map(({ slug }) => ({ url: siteUrl(`/blogs/${slug}`) })),
  ];
}
