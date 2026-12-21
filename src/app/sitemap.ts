import type { MetadataRoute } from "next";
import { NAV, SECONDARY_NAV, SITE } from "@/data/site";
import { STUDIO_PROJECTS } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAV, ...SECONDARY_NAV].map((n) => n.href).concat(STUDIO_PROJECTS.map((p) => `/venture-capital/studio/${p.slug}`));
  return paths.map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}` }));
}
