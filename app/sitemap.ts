import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/academic/", "/resume/", ...projects.map(p => `/work/${p.slug}/`)].map(path => ({ url: `${site.url}${path}` }));
}
