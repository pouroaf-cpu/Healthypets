import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { CTAButton } from "@/components/ds/CTAButton";
import { ComparisonTable } from "@/components/ds/ComparisonTable";
import { EmailCapture } from "@/components/ds/EmailCapture";
import { Figure } from "@/components/ds/Figure";
import { Callout } from "@/components/ds/Callout";

// Components available inside MDX content (write <CTAButton linkKey="..."/> etc. in articles).
const components = {
  CTAButton,
  ComparisonTable,
  EmailCapture,
  Figure,
  Callout,
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose-content max-w-none">
      <MDXRemote source={source} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
    </div>
  );
}
