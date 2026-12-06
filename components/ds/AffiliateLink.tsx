"use client";

import type { AnchorHTMLAttributes } from "react";
import { track, retailerFromKey, pagePath } from "@/lib/analytics";

// Plain text link to /go/<key> inside article copy. Sends the same `affiliate_click` event
// as CTAButton (position "inline_link"), on left and middle click.
export function AffiliateLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const linkKey = href.replace(/^\/go\//, "").split(/[?#]/)[0];
  const send = () =>
    track("affiliate_click", {
      link_key: linkKey,
      retailer: retailerFromKey(linkKey) ?? null,
      href: null,
      position: "inline_link",
      page_path: pagePath(),
    });
  return (
    <a
      href={href}
      rel="sponsored nofollow noopener"
      target="_blank"
      {...props}
      onClick={send}
      onAuxClick={(e) => e.button === 1 && send()}
    />
  );
}
