// Server-side PostHog capture for the /go affiliate redirect. Uses PostHog's public capture
// endpoint with the same project key the browser uses, so no extra secret is needed.
// It catches every click-through, including middle-clicks, "open in new tab" and visitors
// whose ad blocker stops the browser SDK.

const BOT_UA = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python-requests|node-fetch/i;

type Props = Record<string, unknown>;

// The browser SDK keeps its distinct_id in the ph_<key>_posthog cookie. Reuse it so the
// server event joins the visitor's own session in PostHog.
export function posthogDistinctId(cookieHeader: string | null, key: string): string | undefined {
  if (!cookieHeader) return undefined;
  const name = `ph_${key}_posthog=`;
  const raw = cookieHeader.split(/;\s*/).find((c) => c.startsWith(name));
  if (!raw) return undefined;
  try {
    const id = JSON.parse(decodeURIComponent(raw.slice(name.length)))?.distinct_id;
    return typeof id === "string" && id ? id : undefined;
  } catch {
    return undefined;
  }
}

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_UA.test(userAgent);
}

export async function captureServerEvent(event: string, distinctId: string | undefined, properties: Props) {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;
  const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").replace(/\/$/, "");
  const known = Boolean(distinctId);
  await fetch(`${host}/i/v0/e/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: key,
      event,
      distinct_id: distinctId ?? crypto.randomUUID(),
      properties: {
        ...properties,
        $lib: "healthypets-server",
        // Visitors without a PostHog cookie get a throwaway id: don't create a person for it.
        ...(known ? {} : { $process_person_profile: false }),
      },
      timestamp: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(4000),
  });
}
