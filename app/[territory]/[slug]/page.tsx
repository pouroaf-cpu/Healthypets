import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllSlugParams, getDoc } from "@/lib/content";
import { SITE, hubLabel } from "@/lib/navigation";
import { Schema } from "@/components/Schema";
import { PillarTemplate } from "@/components/ds/PillarTemplate";
import { ArticleTemplate } from "@/components/ds/ArticleTemplate";
import { getImage } from "@/lib/images";

// Only published articles exist; anything else 404s at the edge.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ territory: string; slug: string }>;
}): Promise<Metadata> {
  const { territory, slug } = await params;
  const doc = getDoc(territory, slug);
  if (!doc) return { title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) };
  return {
    title: doc.title,
    description: doc.metaDescription ?? doc.description,
    alternates: { canonical: `/${territory}/${slug}` },
    openGraph: { title: doc.title, description: doc.metaDescription ?? doc.description, type: "article" },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ territory: string; slug: string }>;
}) {
  const { territory, slug } = await params;
  const doc = getDoc(territory, slug);

  // Unknown slugs are real 404s. A "coming soon" page with a 200 status turned every typo and
  // old URL into a thin indexable page.
  if (!doc) notFound();

  const url = `${SITE.url}/${territory}/${slug}`;
  const heroSrc = doc.image ? getImage(doc.image)?.src : undefined;
  return (
    <>
      {doc.type === "pillar" ? <PillarTemplate doc={doc} /> : <ArticleTemplate doc={doc} />}
      <Schema
        title={doc.title}
        description={doc.description}
        url={url}
        published={doc.published}
        updated={doc.updated}
        author={doc.author}
        image={heroSrc}
        faq={doc.faq}
        sources={doc.sources}
        breadcrumbs={[
          { name: "Home", url: SITE.url },
          { name: hubLabel(territory), url: `${SITE.url}/${territory}` },
          { name: doc.title, url },
        ]}
      />
    </>
  );
}
