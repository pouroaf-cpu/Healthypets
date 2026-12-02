import Link from "next/link";
import Image from "next/image";
import { getImage } from "@/lib/images";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ds/Button";
import { Card } from "@/components/ds/Card";
import { TrustStrip } from "@/components/ds/TrustStrip";
import { CTAButton } from "@/components/ds/CTAButton";
import { getProductImage } from "@/lib/product-images";
import { HPIcon } from "@/components/ds/Icons";
import { PhotoLinkCard } from "@/components/ds/PhotoLinkCard";
import { TOOLS, SITE } from "@/lib/navigation";
import { JsonLd, ORGANIZATION } from "@/components/Schema";

// Homepage. Real photographs lead (licensed Pexels shots already used by the guides); no
// cartoon emoji, stickers or handwriting. Every claim on the page has to be one we can stand
// behind: no invented readers, ratings or "top pick" notes. Colours come from app/ds/colors.css.

const PILLAR = "/flea-and-worming/best-cat-flea-treatment-nz";

// Each topic card shows a real photo from that topic's own guides (ids in lib/images.ts).
const TERRITORIES = [
  { image: "best-dog-flea-treatment-nz-hero", name: "Flea & Worming", blurb: "Spot-ons, tablets & combos", href: "/flea-and-worming" },
  { image: "arthritis-in-dogs-treatment-nz-hero", name: "Joint & Mobility", blurb: "Supplements for stiff legs", href: "/joint-and-mobility" },
  { image: "best-probiotics-for-dogs-nz-hero", name: "Gut Health", blurb: "Probiotics & sensitive tummies", href: "/gut-health" },
  { image: "best-medicated-dog-shampoo-nz-hero", name: "Skin & Coat", blurb: "Itch relief & shiny fur", href: "/skin-and-coat" },
  { image: "best-dental-chews-for-dogs-nz-hero", name: "Dental Care", blurb: "Chews, gels & fresh breath", href: "/dental" },
  { image: "calming-products-for-anxious-dogs-nz-1", name: "Calming & Anxiety", blurb: "Fireworks, vet trips & stress", href: "/calming" },
  { image: "best-supplements-for-senior-dogs-nz-hero", name: "Supplements", blurb: "Senior dogs & everyday support", href: "/supplements" },
  { image: "best-dog-food-nz-hero", name: "Food & Nutrition", blurb: "What to feed, how much", href: "/food" },
];

// Plain text links under the guide cards. Every article should be one click from the
// homepage: Google found several of these only via the sitemap and never crawled them.
const MORE_GUIDES = [
  { title: "How to get rid of fleas in your house", href: "/flea-and-worming/how-to-get-rid-of-fleas-in-house-nz", image: "how-to-get-rid-of-fleas-in-house-nz-hero" },
  { title: "How to get rid of fleas on cats", href: "/flea-and-worming/how-to-get-rid-of-fleas-on-cats", image: "how-to-get-rid-of-fleas-on-cats-hero" },
  { title: "Cat flea & worm combo treatments", href: "/flea-and-worming/cat-flea-and-worm-treatment-nz", image: "cat-flea-and-worm-treatment-nz-hero" },
  { title: "Dog & cat dental care", href: "/dental/dog-and-cat-dental-care-nz", image: "dog-and-cat-dental-care-nz-hero" },
  { title: "Arthritis in dogs", href: "/joint-and-mobility/arthritis-in-dogs-treatment-nz", image: "arthritis-in-dogs-treatment-nz-1" },
  { title: "Dog ear infections", href: "/skin-and-coat/dog-ear-infections-cleaning-treatment-nz", image: "dog-ear-infections-cleaning-treatment-nz-1" },
  { title: "Dog diarrhoea: causes & what to give", href: "/gut-health/dog-diarrhoea-causes-and-treatment-nz", image: "dog-diarrhoea-causes-and-treatment-nz-hero" },
  { title: "Calming products for anxious dogs", href: "/calming/calming-products-for-anxious-dogs-nz", image: "calming-products-for-anxious-dogs-nz-hero" },
  { title: "Calming sprays for cats", href: "/calming/calming-sprays-for-cats-nz", image: "calming-sprays-for-cats-nz-hero" },
  { title: "Can I give my dog human medicine?", href: "/guides/can-i-give-my-dog-human-medicine-nz", image: "can-i-give-my-dog-human-medicine-nz-hero" },
];

// `image` is an id in the lib/images.ts manifest — the same licensed photo the article itself
// runs as its hero. The cards used to show emoji-on-gradient panels, which made four different
// guides look like one repeated tile; real animals give the eye something to land on.
const GUIDES = [
  { kicker: "Flea & Worming", title: "Best Flea Treatments for Cats (NZ 2026)", read: "8 min", image: "best-cat-flea-treatment-nz-hero", href: PILLAR },
  { kicker: "Joint & Mobility", title: "Best Joint Supplements for Dogs (NZ)", read: "8 min", image: "best-joint-supplements-for-dogs-nz-hero", href: "/joint-and-mobility/best-joint-supplements-for-dogs-nz" },
  { kicker: "Nutrition", title: "Best Cat Food in NZ (Brands Compared)", read: "8 min", image: "best-cat-food-nz-hero", href: "/food/best-cat-food-nz" },
  { kicker: "Skin & Coat", title: "Dog Allergies: Treatment & Relief (NZ)", read: "9 min", image: "dog-allergies-treatment-relief-nz-hero", href: "/skin-and-coat/dog-allergies-treatment-relief-nz" },
];

// Food band: the newest food guides (Kooky Kibble launch, price per kg). Food is where the
// affiliate links are, so it gets the homepage's one big call to action.
const FOOD_GUIDES = [
  { title: "Dog food price per kg in NZ", href: "/food/dog-food-price-per-kg-nz", image: "dog-food-price-per-kg-nz-hero" },
  { title: "Kooky Kibble NZ: prices & who it suits", href: "/food/kooky-kibble-nz", image: "kooky-kibble-nz-hero" },
  { title: "Kooky Kibble vs Black Hawk", href: "/food/kooky-kibble-vs-black-hawk", image: "kooky-kibble-vs-black-hawk-hero" },
  { title: "Kooky Kibble bundles compared", href: "/food/kooky-kibble-bundles-compared", image: "kooky-kibble-bundles-compared-hero" },
];

// Product shelf: Kooky Kibble only, because it is the one affiliate program that is live. Each
// card goes straight to that product through /go/<linkKey>. No prices here on purpose: they
// live at the retailer (see lib/affiliate-links.ts). Skips any key without a photo.
const SHELF = [
  { key: "kooky-dog-grain-free", pet: "Dog food", name: "Grain-free dog food", alt: "Kooky Kibble grain-free adult dog food" },
  { key: "kooky-dog-with-grains", pet: "Dog food", name: "Dog food with grains", alt: "Kooky Kibble adult dog food with grains" },
  { key: "kooky-cat-grain-free", pet: "Cat food", name: "Grain-free cat food", alt: "Kooky Kibble grain-free cat food" },
  { key: "kooky-cat-with-grains", pet: "Cat food", name: "Cat food with grains", alt: "Kooky Kibble cat food with grains" },
  { key: "kooky-dog-trial", pet: "Try it first", name: "Dog food trial bag", alt: "Kooky Kibble dog food trial bag" },
  { key: "kooky-cat-trial", pet: "Try it first", name: "Cat food trial bag", alt: "Kooky Kibble cat food trial bag" },
  { key: "kooky-litter", pet: "Cat litter", name: "Tofu cat litter", alt: "Kooky Litter tofu cat litter" },
  { key: "kooky-poop-bags", pet: "Walks", name: "Krap Katcher poop bags", alt: "Kooky Krap Katcher poop bags" },
];

const FALLBACK_TONE = "linear-gradient(135deg, #F2E6D1 0%, #E3CDA9 100%)";

// A guide's real hero photo, filling its container. Falls back to the warm gradient if the id
// isn't in the manifest, so a missing photo never leaves a hole.
function GuidePhoto({ id, sizes, priority = false, position }: { id: string; sizes: string; priority?: boolean; position?: string }) {
  const img = getImage(id);
  if (!img) return <div style={{ position: "absolute", inset: 0, background: FALLBACK_TONE }} />;
  return (
    <Image
      src={img.src}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}

// Section grounds: soft colour washes plus a faint dot texture, so the page isn't flat cream.
const GROUNDS = {
  plain: "var(--white)",
  dots: "radial-gradient(rgba(156,106,65,0.10) 1.2px, transparent 1.4px) 0 0 / 22px 22px, radial-gradient(ellipse 70% 60% at 100% 0%, rgba(46,158,107,0.10), transparent 70%), linear-gradient(180deg, #FCF8F0 0%, #F8F0E3 100%)",
  warm: "radial-gradient(ellipse 60% 70% at 0% 0%, rgba(46,158,107,0.16), transparent 65%), radial-gradient(ellipse 55% 60% at 100% 100%, rgba(206,61,44,0.10), transparent 65%), linear-gradient(165deg, #F4E8D5 0%, #EEDFC7 100%)",
  mint: "radial-gradient(rgba(46,158,107,0.12) 1.2px, transparent 1.4px) 0 0 / 24px 24px, linear-gradient(180deg, #FCF8F0 0%, #EAF4EC 100%)",
} as const;

function Section({ children, ground = "plain", style = {} }: { children: ReactNode; ground?: keyof typeof GROUNDS; style?: CSSProperties }) {
  return (
    <section style={{ position: "relative", background: GROUNDS[ground], overflow: "hidden", ...style }}>
      <div style={{ position: "relative", maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(48px, 7vw, 88px) 20px" }}>{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <div style={{ background: "var(--white)" }}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [ORGANIZATION, { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, publisher: { "@id": ORGANIZATION["@id"] }, inLanguage: "en-NZ" }],
        }}
      />
      {/* HERO — the pitch beside two real photographs (a cat and a dog), straight, no stickers */}
      <section style={{ background: "radial-gradient(ellipse 55% 75% at 88% 30%, rgba(46,158,107,0.28), transparent 70%), radial-gradient(ellipse 45% 60% at 0% 100%, rgba(206,61,44,0.12), transparent 70%), radial-gradient(rgba(110,74,43,0.10) 1.2px, transparent 1.4px) 0 0 / 22px 22px, linear-gradient(160deg, #F3E6D0 0%, #EFE2CE 55%, #E4F0E6 100%)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }} className="hp-hero">
          <div>
            <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(2.1rem, 1.3rem + 3.2vw, 3.5rem)", lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--ink)", textWrap: "balance" }}>
              Honest pet-health advice for Kiwi cat &amp; dog owners
            </h1>
            <p style={{ margin: "18px 0 26px", fontSize: "clamp(1.05rem, 1rem + 0.4vw, 1.22rem)", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: 520 }}>
              We read the labels, check what things actually cost at NZ retailers, and tell you the best pick, so you can sort flea, worming, joints and food without the guesswork.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <Button variant="primary" size="lg" as="a" href="/food/dog-food-price-per-kg-nz" iconRight={<HPIcon name="arrowRight" size={18} />}>Compare dog food prices</Button>
              <Button variant="secondary" size="lg" as="a" href="/guides">Browse all guides</Button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 26, color: "var(--ink-soft)", fontSize: 14, flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><HPIcon name="check" size={17} color="var(--green-primary)" /> NZ$ prices from NZ retailers</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><HPIcon name="check" size={17} color="var(--green-primary)" /> Independent, no shop</span>
            </div>
          </div>

          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 14, height: "clamp(300px, 36vw, 480px)" }} className="hp-hero-photos">
            <div className="hp-glow hp-pop" style={{ position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
              <GuidePhoto id="natural-flea-treatment-for-cats-nz-hero" sizes="(max-width: 900px) 55vw, 340px" position="40% 50%" priority />
            </div>
            <div className="hp-glow hp-pop" style={{ position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", marginTop: "clamp(28px, 4vw, 56px)" }}>
              <GuidePhoto id="dog-ear-infections-cleaning-treatment-nz-hero" sizes="(max-width: 900px) 45vw, 270px" position="47% 62%" priority />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SHELF */}
      <Section ground="mint">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20, marginBottom: 28, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>Food and everyday gear from Kooky Kibble</h2>
          <Button variant="ghost" as="a" href="/food/kooky-kibble-nz" iconRight={<HPIcon name="arrowRight" size={17} />}>Read our Kooky guide</Button>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 20 }} className="hp-shelf">
          {SHELF.map((item) => {
            const img = getProductImage(item.key);
            if (!img) return null;
            return (
              <li key={item.key} className="hp-shelf-card hp-glow" style={{ position: "relative", display: "flex", flexDirection: "column", background: "#fff", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                <div style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden" }}>
                  <Image src={img.src} alt={item.alt} fill sizes="(max-width: 900px) 50vw, 270px" className="hp-shelf-img" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "14px 14px 16px", display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--leaf-deep)" }}>{item.pet}</div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 16.5, lineHeight: 1.25, color: "var(--ink)", marginBottom: 10 }}>{item.name}</div>
                  <div style={{ marginTop: "auto" }}>
                    <CTAButton retailer="Kooky" linkKey={item.key} size="sm" fullWidth style={{ padding: "10px 12px" }} position="homepage_shelf" className="hp-shelf-cta" aria-label={`Check price at Kooky: ${item.name}`} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: "22px 0 0", fontSize: 13.5, color: "var(--ink-muted)" }}>You buy from Kooky Kibble, not us. These are affiliate links: we may earn a commission if you buy, at no extra cost to you.</p>
      </Section>

      {/* TERRITORIES */}
      <Section ground="dots">
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 40px" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>What does your pet need help with?</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }} className="hp-terr-grid">
          {TERRITORIES.map((t) => (
            <Link key={t.href} href={t.href} style={{ textDecoration: "none" }}>
              <Card hoverLift padding="none" className="hp-glow hp-pop" style={{ height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }} className="hp-terr-photo">
                  <GuidePhoto id={t.image} sizes="(max-width: 560px) 82vw, (max-width: 900px) 45vw, 270px" />
                </div>
                <div style={{ padding: "16px 18px 18px" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 18, color: "var(--ink)", letterSpacing: "-0.01em" }}>{t.name}</div>
                  <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 3 }}>{t.blurb}</div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* POPULAR GUIDES */}
      <Section ground="warm">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20, marginBottom: 32, flexWrap: "wrap" }}>
            <div>
              <h2 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>Guides Kiwi owners read most</h2>
            </div>
            <Button variant="ghost" as="a" href="/guides" iconRight={<HPIcon name="arrowRight" size={17} />}>See all guides</Button>
          </div>
          {/* One guide leads at double width with the photo behind the title; the other three
              run as a column beside it. Four equal tiles read as a list — this reads as an
              editor's front page, which is what the section actually is. */}
          <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 18, alignItems: "stretch" }} className="hp-guide-grid">
            <Link href={GUIDES[0].href} style={{ textDecoration: "none" }}>
              <Card hoverLift padding="none" className="hp-glow hp-pop" style={{ height: "100%", minHeight: 380, position: "relative", overflow: "hidden", display: "flex" }}>
                <GuidePhoto id={GUIDES[0].image} sizes="(max-width: 900px) 100vw, 620px" priority />
                {/* Scrim: the title sits on the photo, so it has to stay AA-legible whatever the
                    image is. Bottom-weighted so the animal's face stays visible. */}
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(31,42,55,0.92) 0%, rgba(31,42,55,0.72) 26%, rgba(31,42,55,0.22) 48%, rgba(31,42,55,0) 72%)" }} />
                <div style={{ position: "relative", marginTop: "auto", padding: "clamp(20px, 3vw, 30px)", display: "flex", flexDirection: "column", gap: 10, color: "#fff" }}>
                  <span style={{ alignSelf: "flex-start", background: "var(--coral-cta)", color: "#fff", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 12, letterSpacing: ".04em", textTransform: "uppercase", padding: "5px 11px", borderRadius: "var(--radius-pill)" }}>Start here</span>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.4rem, 1.05rem + 1.2vw, 2rem)", lineHeight: 1.15, letterSpacing: "-0.02em", textWrap: "balance" }}>{GUIDES[0].title}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.86)" }}>{GUIDES[0].read} read · {GUIDES[0].kicker}</div>
                </div>
              </Card>
            </Link>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {GUIDES.slice(1).map((g) => (
                <Link key={g.title} href={g.href} style={{ textDecoration: "none", flex: 1 }}>
                  <Card hoverLift padding="none" className="hp-glow hp-pop" style={{ height: "100%", display: "flex", alignItems: "stretch", overflow: "hidden", gap: 0 }}>
                    <div style={{ position: "relative", flex: "none", width: "38%", minWidth: 116 }}>
                      <GuidePhoto id={g.image} sizes="180px" />
                    </div>
                    <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 6, flex: 1 }}>
                      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--green-dark)" }}>{g.kicker}</div>
                      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 16.5, lineHeight: 1.3, color: "var(--ink)", textWrap: "pretty" }}>{g.title}</div>
                      <div style={{ fontSize: 13, color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: 6 }}><HPIcon name="check" size={14} color="var(--green-primary)" /> {g.read} read</div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
          <nav aria-label="More guides" style={{ marginTop: 28 }}>
            <h3 style={{ margin: "0 0 12px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>More quick guides</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 14 }} className="hp-more-grid">
              {MORE_GUIDES.map((g) => (
                <PhotoLinkCard key={g.href} href={g.href} title={g.title} imageId={g.image} aspect="4 / 5" sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 220px" />
              ))}
            </div>
            <p style={{ margin: "16px 0 0", fontSize: 14, color: "var(--ink-muted)" }}>
              How we pick products and check facts: <Link href="/editorial-policy" style={{ color: "var(--green-dark)", textDecoration: "underline" }}>our editorial policy</Link>.
            </p>
          </nav>
        </div>
      </Section>

      {/* FREE TOOLS */}
      <Section ground="mint">
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20, marginBottom: 32, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>Handy tools for Kiwi pet owners</h2>
          </div>
          <Button variant="ghost" as="a" href="/tools" iconRight={<HPIcon name="arrowRight" size={17} />}>See all tools</Button>
        </div>
        {/* One tool today. A 2-up grid left half the row empty (looked like a missing card) and
            a full-width single card was a 1120px box holding one line of text. Cap it at a
            card-sized column. With 2+ tools it is a 2-up grid of photo cards. */}
        <div style={{ display: "grid", gridTemplateColumns: TOOLS.length > 1 ? "repeat(2, 1fr)" : "minmax(0, 560px)", gap: 18 }} className="hp-tools-grid">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} style={{ textDecoration: "none" }}>
              <Card hoverLift padding="none" className="hp-glow hp-pop" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ position: "relative", height: 180, flex: "none" }} className="hp-terr-photo">
                  {t.image && <GuidePhoto id={t.image} sizes="(max-width: 900px) 100vw, 560px" />}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "18px 20px 20px" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11.5, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--green-dark)" }}>Free tool</div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 17, color: "var(--ink)", lineHeight: 1.3 }}>{t.label}</div>
                  <div style={{ fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.6 }}>{t.blurb}</div>
                  <span style={{ marginTop: 4, display: "inline-flex", alignItems: "center", gap: 7, color: "var(--green-primary)", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14 }}>Open the tool <span aria-hidden="true">→</span></span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        {/* Trust strip rides in the tools section rather than owning a Section of its own —
            two stacked section paddings around one thin row left a dead band of empty page. */}
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--border-soft)" }}>
          <TrustStrip />
        </div>
      </Section>

      {/* PET FOOD — the homepage's main food band. Deep green, copy beside the four newest
          food guides as photo cards. */}
      <section style={{ position: "relative", overflow: "hidden", background: "radial-gradient(ellipse 50% 70% at 90% 10%, rgba(126,214,166,0.35), transparent 70%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(244,217,176,0.20), transparent 70%), radial-gradient(rgba(255,255,255,0.07) 1.2px, transparent 1.4px) 0 0 / 22px 22px, linear-gradient(150deg, #176844 0%, #1F7D53 50%, #2E9E6B 100%)", color: "#fff" }}>
        <div style={{ position: "relative", maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(52px, 7vw, 92px) 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }} className="hp-food">
            <div>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12.5, letterSpacing: ".08em", textTransform: "uppercase", color: "#F4D9B0", marginBottom: 12 }}>Pet food</div>
              <h2 style={{ margin: "0 0 14px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.8rem, 1.3rem + 1.8vw, 2.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#fff", textWrap: "balance" }}>Compare NZ dog food by price per kg</h2>
              <p style={{ margin: "0 0 24px", fontSize: 16.5, lineHeight: 1.65, color: "rgba(255,255,255,0.88)", maxWidth: 520 }}>
                We checked what popular dry dog foods cost per kg in NZ on 30 November 2026. Of the brands we compared, Kooky Kibble came in cheapest at $4.37/kg; Black Hawk, Royal Canin and Pro Plan ran $7.96 to $10.69/kg in their biggest bags.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <CTAButton retailer="Kooky Kibble" linkKey="kooky-home" size="md" position="homepage_food" />
                <Button variant="secondary" size="md" as="a" href="/food/dog-food-price-per-kg-nz" iconRight={<HPIcon name="arrowRight" size={17} />} style={{ border: "1.5px solid #fff" }}>See the price table</Button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }} className="hp-food-grid">
              {FOOD_GUIDES.map((g) => (
                <PhotoLinkCard key={g.href} href={g.href} title={g.title} imageId={g.image} kicker="Food" aspect="4 / 3" sizes="(max-width: 900px) 50vw, 280px" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY HEALTHY PETS */}
      <Section ground="dots">
        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "center" }} className="hp-why">
          <div className="hp-glow hp-pop" style={{ position: "relative", aspectRatio: "5 / 4", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
            <GuidePhoto id="dog-flea-and-worm-treatment-nz-hero" sizes="(max-width: 900px) 100vw, 500px" />
          </div>
          <div>
            <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>A trusted guide — not a vet, not a shop</h2>
            <p style={{ margin: "0 0 16px", fontSize: 16.5, lineHeight: 1.7, color: "var(--ink-soft)" }}>
              We&apos;re Kiwi pet owners ourselves. Every guide is <strong style={{ color: "var(--ink)" }}>researched, fact-checked, and written in plain English</strong> before it goes live. We recommend products we&apos;d use on our own cats and dogs.
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {["We check real NZ$ prices at NZ retailers", "Our picks are honest — never paid placements", "Always a budget option and a premium option", "Vet-informed, and we'll tell you when to call yours"].map((t) => (
                <li key={t} style={{ display: "flex", gap: 11, alignItems: "flex-start", fontSize: 15.5, color: "var(--ink-soft)" }}>
                  <span style={{ flex: "none", marginTop: 1, width: 22, height: 22, borderRadius: "50%", background: "var(--green-light)", display: "grid", placeItems: "center" }}><HPIcon name="check" size={14} color="var(--green-primary)" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <style>{`
        /* Photo frames: a white inner ring, a green (--leaf) outer ring and a soft green glow.
           !important because Card's hover handler writes box-shadow inline. */
        .hp-glow {
          border-color: transparent !important;
          box-shadow: 0 0 0 3px #fff, 0 0 0 5px rgba(46,158,107,0.55), 0 18px 38px -16px rgba(23,104,68,0.55) !important;
          transition: transform 180ms ease, box-shadow 180ms ease !important;
        }
        a:hover > .hp-glow, .hp-glow:hover {
          box-shadow: 0 0 0 3px #fff, 0 0 0 5px #2E9E6B, 0 26px 48px -14px rgba(46,158,107,0.6) !important;
        }
        .hp-pop img { filter: saturate(1.14) contrast(1.05); transition: transform 300ms ease; }
        a:hover .hp-pop img { transform: scale(1.03); }
        .hp-more-grid .hp-photo-card {
          box-shadow: 0 0 0 3px #fff, 0 0 0 5px rgba(46,158,107,0.55), 0 18px 38px -16px rgba(23,104,68,0.55) !important;
          transition: transform 180ms ease, box-shadow 180ms ease;
        }
        .hp-more-grid .hp-photo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 0 3px #fff, 0 0 0 5px #2E9E6B, 0 26px 48px -14px rgba(46,158,107,0.6) !important;
        }
        .hp-food-grid .hp-photo-card {
          box-shadow: 0 0 0 3px rgba(255,255,255,0.9), 0 22px 44px -18px rgba(0,0,0,0.55) !important;
          transition: transform 180ms ease, box-shadow 180ms ease;
        }
        .hp-food-grid .hp-photo-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 0 3px #fff, 0 0 0 7px rgba(244,217,176,0.55), 0 28px 50px -16px rgba(0,0,0,0.6) !important;
        }
        .hp-more-grid .hp-photo-card-img, .hp-food-grid .hp-photo-card-img { filter: saturate(1.14) contrast(1.05); }
        .hp-shelf-card { transition: transform 180ms ease, box-shadow 180ms ease !important; }
        .hp-shelf-card:hover { transform: translateY(-3px); }
        .hp-shelf-img { transition: transform 300ms ease; }
        .hp-shelf-card:hover .hp-shelf-img { transform: scale(1.03); }
        /* The button's link covers the whole card. transform:none keeps it from shrinking its
           own hit area on press. */
        .hp-shelf-cta { transform: none !important; }
        @media (max-width: 560px) { .hp-shelf { gap: 14px !important; } .hp-shelf-cta > span[aria-hidden] { display: none; } }
        .hp-shelf-cta::after { content: ""; position: absolute; inset: 0; }
        @media (max-width: 900px) {
          .hp-food { grid-template-columns: 1fr !important; }
          .hp-shelf { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .hp-hero { grid-template-columns: 1fr !important; }
          .hp-hero-photos { height: 300px !important; }
          .hp-terr-grid { grid-template-columns: 1fr 1fr !important; }
          /* The lead guide and the three-up column stack rather than squeeze side by side. */
          .hp-guide-grid { grid-template-columns: 1fr !important; }
          .hp-why { grid-template-columns: 1fr !important; }
          .hp-more-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 560px) {
          .hp-tools-grid { grid-template-columns: 1fr !important; }
          .hp-more-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          /* Topics: swipeable horizontal carousel on phones (a peek of the next card signals
             "swipe") instead of a tall vertical stack. Desktop/tablet keep the grid.
             Guides are NOT a carousel — the lead card is the section's anchor and needs to be
             seen, not swiped past. */
          .hp-terr-grid {
            display: flex !important;
            overflow-x: auto;
            overflow-y: hidden; /* stops the container jitter: overflow-x:auto alone forces
                                   overflow-y to 'auto', so any pet transform poking past a card
                                   made the carousel grow a phantom scroll area and shift. */
            scroll-snap-type: x mandatory;
            scroll-padding-inline: 0;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .hp-terr-grid::-webkit-scrollbar { display: none; }
          .hp-terr-grid > * { flex: 0 0 82%; scroll-snap-align: start; }
        }
      `}</style>
    </div>
  );
}
