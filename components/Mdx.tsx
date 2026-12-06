import { MDXRemote } from "next-mdx-remote/rsc";
import { AffiliateLink } from "@/components/ds/AffiliateLink";
import remarkGfm from "remark-gfm";
import { CTAButton } from "@/components/ds/CTAButton";
import { ComparisonTable } from "@/components/ds/ComparisonTable";
import { EmailCapture } from "@/components/ds/EmailCapture";
import { Figure } from "@/components/ds/Figure";
import { Callout } from "@/components/ds/Callout";
import { BundleSaver } from "@/components/ds/BundleSaver";
import { ProductPhotos } from "@/components/ds/ProductPhotos";
import { headingId } from "@/lib/toc";
import type { ReactNode } from "react";

// Plain text of a heading's children, for its anchor id.
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

// Components available inside MDX content (write <CTAButton linkKey="..."/> etc. in articles).
const components = {
  CTAButton,
  ComparisonTable,
  EmailCapture,
  Figure,
  Callout,
  BundleSaver,
  ProductPhotos,
  // h2s get ids so the "On this page" list can link to them.
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 id={headingId(textOf(props.children))} {...props} />,
  // Plain markdown links to /go/ are affiliate links: sponsored, and tracked like CTAButton.
  a: ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    href?.startsWith("/go/") ? (
      <AffiliateLink href={href} {...props} />
    ) : (
      <a href={href} {...props} />
    ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose-content max-w-none">
      <MDXRemote source={source} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
    </div>
  );
}
