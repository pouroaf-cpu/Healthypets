import { NextRequest, NextResponse, after } from "next/server";
import { resolveLink } from "@/lib/affiliate-links";
import { supabase } from "@/lib/supabase";
import { retailerFromKey } from "@/lib/analytics";
import { captureServerEvent, isBot, posthogDistinctId } from "@/lib/posthog-server";

// Cloaked affiliate redirect: /go/<key> -> logs the click -> 302 to the real URL.
// The affiliate COOKIE is set by the retailer/network on arrival; we only forward + log.
// Redirects from known visitors are sent to PostHog as `affiliate_redirect` (server-side, so it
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

  // Crawlers follow /go/ links (ignoring robots.txt), often with our homepage as a faked
  // referer. They don't run our JavaScript, so they never get a PostHog cookie. Only count a
  // redirect from a visitor PostHog already knows (cookie present) with a real browser UA.
  const phKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const knownVisitor = !!(phKey && posthogDistinctId(cookie, phKey));

  after(async () => {
    if (!isBot(userAgent) && knownVisitor) {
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
          // Lets PostHog's own bot check ($virt_is_bot) read the browser, not a missing UA.
          $raw_user_agent: userAgent ?? undefined,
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
