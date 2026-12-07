import { NextRequest, NextResponse, after } from "next/server";
import { resolveLink } from "@/lib/affiliate-links";
import { supabase } from "@/lib/supabase";
import { retailerFromKey } from "@/lib/analytics";
import { captureServerEvent, isBot, posthogDistinctId } from "@/lib/posthog-server";

// Cloaked affiliate redirect: /go/<key> -> logs the click -> 302 to the real URL.
// The affiliate COOKIE is set by the retailer/network on arrival; we only forward + log.
// Redirects from real visitors are sent to PostHog as `affiliate_redirect` (server-side, so it
// counts clicks the browser's `affiliate_click` misses). Logging runs after the redirect is sent.
export async function GET(req: NextRequest, ctx: { params: Promise<{ link: string }> }) {
  const { link } = await ctx.params;
  const target = resolveLink(link);

  if (!target) {
    return NextResponse.redirect(new URL("/", req.url), 302);
  }

  const referer = req.headers.get("referer");
  const userAgent = req.headers.get("user-agent");
  const cookie = req.headers.get("cookie");

  // Bots that ignore robots.txt hit /go/ links directly, with no referer and no PostHog cookie.
  // Only count a redirect when it came from one of our pages or from a visitor PostHog knows.
  let fromOurSite = false;
  try {
    fromOurSite = !!referer && new URL(referer).hostname.endsWith("healthypets.co.nz");
  } catch {}
  const phKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const knownVisitor = !!(phKey && posthogDistinctId(cookie, phKey));

  after(async () => {
    if (!isBot(userAgent) && (fromOurSite || knownVisitor)) {
      try {
        const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
        let pagePath: string | null = null;
        try {
          pagePath = referer ? new URL(referer).pathname : null;
        } catch {}
        await captureServerEvent("affiliate_redirect", key ? posthogDistinctId(cookie, key) : undefined, {
          link_key: link,
          retailer: retailerFromKey(link) ?? null,
          target_host: new URL(target).host,
          page_path: pagePath,
          $current_url: referer ?? undefined,
          $referrer: referer ?? undefined,
        });
      } catch {
        // analytics is best-effort
      }
    }

    // Supabase click log (only when Supabase env is set).
    try {
      const db = supabase();
      if (db) {
        await db.from("hp_clicks").insert({
          link_key: link,
          target_url: target,
          page: referer ?? null,
          referrer: referer ?? null,
          user_agent: userAgent ?? null,
        });
      }
    } catch {
      // never let logging break the user's click-through
    }
  });

  return NextResponse.redirect(target, 302);
}
