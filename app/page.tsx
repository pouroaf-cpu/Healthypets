import Link from "next/link";
import Image from "next/image";
import { getImage } from "@/lib/images";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ds/Button";
import { Card } from "@/components/ds/Card";
import { TrustStrip } from "@/components/ds/TrustStrip";
import { EmailCapture } from "@/components/ds/EmailCapture";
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

function Section({ children, tint, style = {} }: { children: ReactNode; tint?: boolean; style?: CSSProperties }) {
  return (
    <section style={{ position: "relative", background: tint ? "var(--section)" : "var(--white)", overflow: "hidden", ...style }}>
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
      <section style={{ background: "var(--green-light)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(40px, 6vw, 80px) 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }} className="hp-hero">
          <div>
            <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(2.1rem, 1.3rem + 3.2vw, 3.5rem)", lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--ink)", textWrap: "balance" }}>
              Honest pet-health advice for Kiwi cat &amp; dog owners
            </h1>
            <p style={{ margin: "18px 0 26px", fontSize: "clamp(1.05rem, 1rem + 0.4vw, 1.22rem)", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: 520 }}>
              We read the labels, check what things actually cost at NZ retailers, and tell you the best pick, so you can sort flea, worming, joints and food without the guesswork.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <Button variant="primary" size="lg" as="a" href={PILLAR} iconRight={<HPIcon name="arrowRight" size={18} />}>Start with fleas</Button>
              <Button variant="secondary" size="lg" as="a" href="/guides">Browse all guides</Button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 26, color: "var(--ink-soft)", fontSize: 14, flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><HPIcon name="check" size={17} color="var(--green-primary)" /> NZ$ prices from NZ retailers</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><HPIcon name="check" size={17} color="var(--green-primary)" /> Independent, no shop</span>
            </div>
          </div>

          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 14, height: "clamp(300px, 36vw, 480px)" }} className="hp-hero-photos">
            <div style={{ position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
              <GuidePhoto id="natural-flea-treatment-for-cats-nz-hero" sizes="(max-width: 900px) 55vw, 340px" position="40% 50%" priority />
            </div>
            <div style={{ position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)", marginTop: "clamp(28px, 4vw, 56px)" }}>
              <GuidePhoto id="dog-ear-infections-cleaning-treatment-nz-hero" sizes="(max-width: 900px) 45vw, 270px" position="47% 62%" priority />
            </div>
          </div>
        </div>
      </section>

      {/* TERRITORIES */}
      <Section>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 40px" }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)", color: "var(--ink)", letterSpacing: "-0.02em" }}>What does your pet need help with?</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }} className="hp-terr-grid">
          {TERRITORIES.map((t) => (
            <Link key={t.href} href={t.href} style={{ textDecoration: "none" }}>
              <Card hoverLift padding="none" style={{ height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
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
      <Section tint>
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
              <Card hoverLift padding="none" style={{ height: "100%", minHeight: 380, position: "relative", overflow: "hidden", display: "flex" }}>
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
                  <Card hoverLift padding="none" style={{ height: "100%", display: "flex", alignItems: "stretch", overflow: "hidden", gap: 0 }}>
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
      <Section>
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
              <Card hoverLift padding="none" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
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

      {/* EMAIL — full-width brand-green segment (lighter --leaf) with the deep --leaf-deep band floating on it */}
      <Section style={{ background: "var(--leaf)" }}>
        <EmailCapture source="homepage" tone="green" />
      </Section>

      {/* WHY HEALTHY PETS */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "center" }} className="hp-why">
          <div style={{ position: "relative", aspectRatio: "5 / 4", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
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
        @media (max-width: 900px) {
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
