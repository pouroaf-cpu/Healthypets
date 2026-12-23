// Single source of truth for all nav + footer links.
// Edit menus HERE only — Header, mobile drawer and Footer all read from this.

export const SITE = {
  name: "Healthy Pets",
  domain: "healthypets.co.nz",
  // Canonical host is www — apex 308-redirects to www, and Google indexed www.
  // All metadata (sitemap, robots, schema, metadataBase) derives from this.
  url: "https://www.healthypets.co.nz",
  tagline: "Honest pet-health advice for Kiwi cat & dog owners",
  description:
    "Independent, vet-informed New Zealand guides and product comparisons for flea & worming, supplements, food and pet health — with the best NZ buys.",
};

export type NavItem = { label: string; href: string };

// Primary nav (header + mobile drawer)
export const NAV: NavItem[] = [
  { label: "Cats", href: "/cats" },
  { label: "Dogs", href: "/dogs" },
  { label: "Flea & Worming", href: "/flea-and-worming" },
  { label: "Supplements", href: "/supplements" },
  { label: "Food", href: "/food" },
  { label: "Tools", href: "/tools" },
  { label: "Guides", href: "/guides" },
];

// Free tools. Single source of truth — the /tools hub, nav and footer all read from this.
// `image` is an id in the lib/images.ts manifest (Pexels photo shown on the tool cards).
export type Tool = NavItem & { blurb: string; image?: string };
export const TOOLS: Tool[] = [
  {
    label: "Dog Registration Fee Calculator",
    href: "/tools/dog-registration-fees",
    image: "tool-dog-registration-fees",
    blurb:
      "Pick your NZ council and see the dog rego fee payable today, your due date, and any discounts you can claim.",
  },
  {
    label: "Dog Microchipping Rules by Council",
    href: "/tools/dog-microchipping-by-council",
    image: "tool-dog-microchipping-by-council",
    blurb:
      "Which dogs must be microchipped under NZ law, the deadline and fine, and whether your council chips dogs and for how much.",
  },
  {
    label: "Flea & Worm Treatment Prices (Nov 2026)",
    href: "/research/flea-and-worm-treatment-prices-nz-2026",
    image: "best-cat-flea-treatment-nz-1",
    blurb:
      "What flea, tick and worm treatments cost per month at NZ retailers on 28 November 2026, plus dog wormers ranked by cost per dose.",
  },
  {
    label: "Plants Poisonous to Dogs & Cats",
    href: "/research/plants-poisonous-to-dogs-and-cats-nz",
    image: "tool-plants-poisonous",
    blurb:
      "114 NZ garden plants, houseplants, fruit trees, weeds and natives checked: which are toxic to dogs or cats, the signs, and a source for each.",
  },
];

// Content territories (used for category hubs + homepage grid)
export const TERRITORIES: NavItem[] = [
  { label: "Flea & Worming", href: "/flea-and-worming" },
  { label: "Joint & Mobility", href: "/joint-and-mobility" },
  { label: "Gut Health", href: "/gut-health" },
  { label: "Skin & Coat", href: "/skin-and-coat" },
  { label: "Dental", href: "/dental" },
  { label: "Calming & Anxiety", href: "/calming" },
  { label: "Supplements", href: "/supplements" },
  { label: "Food", href: "/food" },
];

export const FOOTER = {
  territories: TERRITORIES,
  tools: [
    { label: "All tools", href: "/tools" },
    ...TOOLS.map((t) => ({ label: t.label, href: t.href })),
  ],
  site: [
    { label: "About", href: "/about" },
    { label: "Editorial policy", href: "/editorial-policy" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
  ],
};

// Display name for a hub (territory, or the guides/cats/dogs collections). Used by the hub page
// heading and by the BreadcrumbList JSON-LD on hubs and articles.
const HUB_LABELS: Record<string, string> = {
  guides: "All Guides",
  cats: "Cat Health Advice",
  dogs: "Dog Health",
};
export function hubLabel(territory: string): string {
  return (
    HUB_LABELS[territory] ??
    TERRITORIES.find((t) => t.href === `/${territory}`)?.label ??
    territory.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}
