import type { MetadataRoute } from "next";
import { SITE, TERRITORIES } from "@/lib/navigation";
import { getAllDocs } from "@/lib/content";

// `updated` in frontmatter is ISO YYYY-MM-DD. lastmod used to be the build time on every URL, which
// tells Google nothing; a real per-article date lets it see which pages actually changed.
function lastMod(updated?: string): Date | undefined {
  if (!updated) return undefined;
  const d = new Date(`${updated}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticPaths = ["", "/guides", "/cats", "/dogs", "/about", "/privacy", "/contact", "/editorial-policy", "/tools", "/tools/dog-registration-fees", "/tools/dog-microchipping-by-council", "/research/nz-pet-owner-flea-worm-survey-2027", "/research/flea-and-worm-treatment-prices-nz-2026", "/research/plants-poisonous-to-dogs-and-cats-nz"];
  const territoryPaths = TERRITORIES.map((t) => t.href);
  const docs = getAllDocs();

  return [
    ...[...staticPaths, ...territoryPaths].map((p) => ({ url: `${base}${p}` })),
    ...docs.map((d) => ({ url: `${base}/${d.territory}/${d.slug}`, lastModified: lastMod(d.updated || d.published) })),
  ];
}
