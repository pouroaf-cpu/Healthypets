import { getAllDocs } from "@/lib/content";

// Resolves `related:` slugs to their real territory and title. Slugs are unique site-wide, so a
// related guide in another territory still links to the right URL; unknown slugs are skipped.
export function resolveRelated(slugs: string[] | undefined) {
  if (!slugs?.length) return [];
  const docs = getAllDocs();
  return slugs
    .map((slug) => docs.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .map((d) => ({ title: d.title, href: `/${d.territory}/${d.slug}`, description: d.description, image: d.image, territory: d.territory }));
}
