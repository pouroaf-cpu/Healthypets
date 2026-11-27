import type { QA } from "@/lib/content";
import type { Source } from "./ds/SourcesList";
import { SITE } from "@/lib/navigation";

type Crumb = { name: string; url: string };

// One <script type="application/ld+json"> block. Every JSON-LD on the site goes through this.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// BreadcrumbList for the trail Home > hub > page. Standalone (with @context) so hubs can use it.
export function breadcrumbList(crumbs: Crumb[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

// The publisher, as one node the homepage and every Article point at.
export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png`, width: 180, height: 180 },
  description: SITE.tagline,
};

// JSON-LD for an article: Article + BreadcrumbList + (optional) FAQPage.
// Dates are ISO YYYY-MM-DD from frontmatter (`published`, `updated`).
export function Schema({
  title,
  description,
  url,
  published,
  updated,
  author,
  image,
  faq,
  sources,
  breadcrumbs,
}: {
  title: string;
  description: string;
  url: string;
  published?: string;
  updated?: string;
  author?: string;
  image?: string; // absolute or root-relative image URL
  faq?: QA[];
  sources?: Source[];
  breadcrumbs?: Crumb[];
}) {
  const imageUrl = image ? (image.startsWith("http") ? image : `${SITE.url}${image}`) : undefined;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      ...(imageUrl ? { image: imageUrl } : {}),
      ...(published ? { datePublished: published } : {}),
      ...(updated || published ? { dateModified: updated || published } : {}),
      author: { "@type": "Organization", name: author || "The Healthy Pets Team", url: `${SITE.url}/about` },
      publisher: { "@id": ORGANIZATION["@id"] },
      ...(sources?.length
        ? {
            citation: sources.map((s) => ({
              "@type": "CreativeWork",
              name: s.title,
              url: s.url,
              ...(s.publisher ? { publisher: { "@type": "Organization", name: s.publisher } } : {}),
            })),
          }
        : {}),
    },
    ORGANIZATION,
  ];
  if (breadcrumbs?.length) {
    const { "@context": _ctx, ...crumbs } = breadcrumbList(breadcrumbs);
    void _ctx;
    graph.push(crumbs);
  }
  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
