import Link from "next/link";
import type { Metadata } from "next";
import { TERRITORIES, SITE, hubLabel } from "@/lib/navigation";
import { JsonLd, breadcrumbList } from "@/components/Schema";
import { getAllDocs, getDocsByTerritory, getDocsBySpecies } from "@/lib/content";
import { Card } from "@/components/ds/Card";
import { Badge } from "@/components/ds/Badge";
import { HPIcon, PetImage } from "@/components/ds/Icons";
import { EmailCapture } from "@/components/ds/EmailCapture";
import { getImage } from "@/lib/images";
import Image from "next/image";
import { notFound } from "next/navigation";

// Only real hubs exist. Unknown first segments 404 instead of rendering a thin page.
export const dynamicParams = false;

const EXTRA = ["guides", "cats", "dogs"];

export function generateStaticParams() {
  return [...TERRITORIES.map((t) => t.href.replace("/", "")), ...EXTRA].map((territory) => ({ territory }));
}

// One short, hub-specific intro each, plus the guide to start with. Hubs were a bare card grid
// with the same sentence on every one, so Google had nothing on them worth indexing.
// "Popular" links: varied, keyword-led wording for the main guides (audit 2026-12-02, finding 17),
// so contextual links don't all repeat the card title.
type HubLink = { text: string; href: string };
const HUB_INTRO: Record<string, { intro: string; start?: { title: string; href: string }; popular?: HubLink[] }> = {
  "flea-and-worming": {
    intro:
      "Fleas breed all year in the upper North Island and in any heated home, and fleas also pass on tapeworm. These guides compare the flea, worm and combo products sold here, explain which worms each one actually covers, and show how to clear an infestation from the pet and the house.",
    start: { title: "Best flea treatments for cats", href: "/flea-and-worming/best-cat-flea-treatment-nz" },
    popular: [{ text: "dog flea treatment NZ", href: "/flea-and-worming/best-dog-flea-treatment-nz" }, { text: "worming tablets for cats", href: "/flea-and-worming/cat-worming-tablets-nz" }, { text: "worming tablets for dogs", href: "/flea-and-worming/best-worming-tablets-for-dogs-nz" }, { text: "puppy worming tablets", href: "/flea-and-worming/worming-tablets-for-puppies-nz" }],
  },
  "joint-and-mobility": {
    intro:
      "Stiff mornings, slow stairs and a dog that won't jump in the car any more are often the first signs of arthritis. Start with what actually helps (weight, exercise and vet pain relief), then decide whether a joint supplement is worth adding and when to start one.",
    start: { title: "Arthritis in dogs: treatment & management", href: "/joint-and-mobility/arthritis-in-dogs-treatment-nz" },
    popular: [{ text: "best joint supplement for dogs NZ", href: "/joint-and-mobility/best-joint-supplements-for-dogs-nz" }, { text: "dog mobility supplements", href: "/joint-and-mobility/best-joint-supplements-for-dogs-nz" }],
  },
  "gut-health": {
    intro:
      "Upset tummies are one of the most common reasons Kiwi owners ring the vet. Learn when diarrhoea can be managed at home and when it can't, then see whether a probiotic is worth buying for your dog or cat, and which NZ products are made for pets.",
    start: { title: "Dog diarrhoea: causes & what to give", href: "/gut-health/dog-diarrhoea-causes-and-treatment-nz" },
    popular: [{ text: "probiotics for dogs NZ", href: "/gut-health/best-probiotics-for-dogs-nz" }, { text: "probiotics for cats", href: "/gut-health/probiotics-for-cats-nz" }],
  },
  "skin-and-coat": {
    intro:
      "Itching, red ears and hot spots usually come back to allergies, parasites or infection. These guides help you tell them apart, show what you can safely do at home, and compare the medicated shampoos and ear cleaners sold in NZ.",
    start: { title: "Dog allergies: treatment & relief", href: "/skin-and-coat/dog-allergies-treatment-relief-nz" },
    popular: [{ text: "dog itchy skin remedies", href: "/skin-and-coat/dog-allergies-treatment-relief-nz" }, { text: "dog shampoo for itchy skin", href: "/skin-and-coat/best-medicated-dog-shampoo-nz" }],
  },
  dental: {
    intro:
      "Most dogs and cats have some dental disease by middle age, and it rarely shows until it hurts. Start with a realistic home routine (brushing, chews, treats), then see which dental chews and cat treats sold in NZ are worth the money.",
    start: { title: "Dog & cat dental care guide", href: "/dental/dog-and-cat-dental-care-nz" },
    popular: [{ text: "dog dental chews", href: "/dental/best-dental-chews-for-dogs-nz" }, { text: "dental sticks for dogs", href: "/dental/best-dental-chews-for-dogs-nz" }, { text: "dental treats for cats", href: "/dental/best-dental-treats-for-cats-nz" }],
  },
  calming: {
    intro:
      "Guy Fawkes, New Year fireworks, thunderstorms, vet trips and moving house are the big stress points for NZ pets. Learn to read the signs, plan ahead for the dates you know are coming, and see what calming products can and can't do for dogs and cats.",
    start: { title: "Calming products for anxious dogs", href: "/calming/calming-products-for-anxious-dogs-nz" },
    popular: [{ text: "dog anxiety medication NZ", href: "/calming/dog-anxiety-signs-and-help-nz" }, { text: "calming sprays for cats", href: "/calming/calming-sprays-for-cats-nz" }],
  },
  supplements: {
    intro:
      "Most healthy pets on a complete food don't need supplements. These guides cover the few that have decent evidence (such as fish-oil omega-3 for joints and skin), what older dogs may benefit from, and how to avoid paying for things your pet's food already supplies.",
    start: { title: "Best dog supplements in NZ", href: "/supplements/best-dog-supplements-nz" },
    popular: [{ text: "dog supplements NZ", href: "/supplements/best-dog-supplements-nz" }, { text: "senior dog supplements", href: "/supplements/best-supplements-for-senior-dogs-nz" }, { text: "joint supplements for dogs NZ", href: "/joint-and-mobility/best-joint-supplements-for-dogs-nz" }],
  },
  food: {
    intro:
      "The best food is a complete and balanced one your pet does well on and you can keep affording. These guides compare the dog and cat food brands sold in NZ supermarkets, pet stores and vets, and explain what the labels actually mean.",
    start: { title: "Best dog food in NZ", href: "/food/best-dog-food-nz" },
    popular: [{ text: "dog food NZ", href: "/food/best-dog-food-nz" }, { text: "best cat food NZ", href: "/food/best-cat-food-nz" }, { text: "dog food price per kg", href: "/food/dog-food-price-per-kg-nz" }],
  },
  guides: {
    intro:
      "Every Healthy Pets guide in one place: flea and worming, joints, gut, skin, teeth, calming, supplements and food, written for NZ cats and dogs and NZ-sold products.",
  },
  cats: {
    intro:
      "Guides written for cats, who are not small dogs: several dog flea products and many essential oils are toxic to them. Flea and worm cover, dental treats, food, probiotics and calming help for Kiwi cats.",
    start: { title: "Best flea treatments for cats", href: "/flea-and-worming/best-cat-flea-treatment-nz" },
    popular: [{ text: "cat worming tablets", href: "/flea-and-worming/cat-worming-tablets-nz" }, { text: "cat food NZ", href: "/food/best-cat-food-nz" }, { text: "cat flea and worm treatment", href: "/flea-and-worming/cat-flea-and-worm-treatment-nz" }, { text: "probiotics for cats", href: "/gut-health/probiotics-for-cats-nz" }],
  },
  dogs: {
    intro:
      "Guides for NZ dogs, from puppy worming to senior joints: flea and worm products, food, dental chews, ear and skin problems, anxiety, and which human medicines are dangerous.",
    start: { title: "Best flea treatments for dogs", href: "/flea-and-worming/best-dog-flea-treatment-nz" },
    popular: [{ text: "flea treatment for dogs", href: "/flea-and-worming/best-dog-flea-treatment-nz" }, { text: "best dog food NZ", href: "/food/best-dog-food-nz" }, { text: "dog worming tablets", href: "/flea-and-worming/best-worming-tablets-for-dogs-nz" }, { text: "dog supplements NZ", href: "/supplements/best-dog-supplements-nz" }, { text: "best dog dental chews NZ", href: "/dental/best-dental-chews-for-dogs-nz" }, { text: "dog joint supplement NZ", href: "/joint-and-mobility/best-joint-supplements-for-dogs-nz" }, { text: "dog probiotics NZ", href: "/gut-health/best-probiotics-for-dogs-nz" }, { text: "how much to register a dog", href: "/tools/dog-registration-fees" }],
  },
};

const label = hubLabel;

export async function generateMetadata({ params }: { params: Promise<{ territory: string }> }): Promise<Metadata> {
  const { territory } = await params;
  const name = label(territory);
  const intro = HUB_INTRO[territory]?.intro;
  return {
    // The supplements hub targets "supplements for pets" so it stops competing with best-dog-supplements-nz.
    title: territory === "supplements" ? "Supplements for Pets (NZ)" : `${name} (NZ)`,
    description: intro ? intro.split(". ")[0].replace(/\.$/, "") + "." : `Honest NZ guides and product comparisons for ${name.toLowerCase()}.`,
    alternates: { canonical: `/${territory}` },
  };
}

// Dog-hub sidebar CTA → the dog registration fee calculator.
function ToolsCTA() {
  return (
    <div style={{ background: "var(--green-light)", border: "1px solid var(--green-primary)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)", padding: 22 }}>
      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Free tool</div>
      <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 19, lineHeight: 1.25, color: "var(--ink)" }}>Dog Registration Fee Calculator</h3>
      <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)" }}>Pick your council and see the dog rego fee payable today, your due date, and any discounts you can claim.</p>
      <Link href="/tools/dog-registration-fees" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--green-primary)", color: "#fff", padding: "11px 18px", borderRadius: "var(--radius-pill)", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
        Open the calculator <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export default async function TerritoryPage({ params }: { params: Promise<{ territory: string }> }) {
  const { territory } = await params;
  const docs =
    territory === "guides"
      ? getAllDocs()
      : territory === "cats"
        ? getDocsBySpecies("cat")
        : territory === "dogs"
          ? getDocsBySpecies("dog")
          : getDocsByTerritory(territory);
  if (!HUB_INTRO[territory]) notFound();
  const name = label(territory);
  const hub = HUB_INTRO[territory];
  const isDogs = territory === "dogs";

  const cards = docs.length === 0 ? (
    <Card padding="xl" style={{ textAlign: "center", color: "var(--ink-muted)" }}>
      <div style={{ marginBottom: 8 }}><HPIcon name="leaf" size={32} color="var(--green-primary)" /></div>
      <p style={{ margin: 0, fontSize: 16 }}>Guides for {name.toLowerCase()} are coming soon. Grab the reminder calendar below and we&apos;ll let you know.</p>
    </Card>
  ) : (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="hp-hub-grid">
      {docs.map((d) => {
        const hero = d.image ? getImage(d.image) : undefined;
        return (
        <Link key={d.slug} href={`/${d.territory}/${d.slug}`} style={{ textDecoration: "none" }}>
          <Card hoverLift padding="none" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
              {hero ? (
                <Image src={hero.src} alt={hero.alt || d.title} fill sizes="(max-width:560px) 100vw, (max-width:900px) 50vw, 360px" style={{ objectFit: "cover" }} />
              ) : (
                <PetImage label="" tone="green" icon="smile" radius="0" />
              )}
            </div>
            <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
              <div>{d.type === "pillar" ? <Badge tone="light">Buyer&apos;s guide</Badge> : <Badge tone="neutral">Guide</Badge>}</div>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 16.5, lineHeight: 1.3, color: "var(--ink)", textWrap: "pretty" }}>{d.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-soft)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{d.description}</div>
              <div style={{ marginTop: "auto", paddingTop: 6, fontSize: 13, color: "var(--ink-muted)", display: "flex", alignItems: "center", gap: 6 }}><HPIcon name="check" size={14} color="var(--green-primary)" /> Independent &amp; honest</div>
            </div>
          </Card>
        </Link>
        );
      })}
    </div>
  );

  const email = <div style={{ marginTop: 48, maxWidth: 640, marginInline: "auto" }}><EmailCapture source={`territory:${territory}`} /></div>;

  return (
    <div>
      <JsonLd data={breadcrumbList([{ name: "Home", url: SITE.url }, { name, url: `${SITE.url}/${territory}` }])} />
      <section style={{ background: "var(--green-light)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(40px,6vw,72px) 20px" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Healthy Pets</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(2rem,1.5rem+2.4vw,3rem)", letterSpacing: "-0.02em", color: "var(--ink)" }}>{name}</h1>
          <p style={{ margin: "14px 0 0", maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>{hub.intro}</p>
          {hub.start && (
            <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--ink)" }}>
              <strong>Start here:</strong>{" "}
              <Link href={hub.start.href} style={{ color: "var(--green-dark)", fontWeight: 600, textDecoration: "underline" }}>{hub.start.title} →</Link>
            </p>
          )}
          {hub.popular && (
            <p style={{ margin: "10px 0 0", maxWidth: 720, fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" }}>
              <strong style={{ color: "var(--ink)" }}>Popular:</strong>{" "}
              {hub.popular.map((l, i) => (
                <span key={l.href + l.text}>
                  {i > 0 && " · "}
                  <Link href={l.href} style={{ color: "var(--green-dark)", textDecoration: "underline" }}>{l.text}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "clamp(40px,6vw,72px) 20px" }}>
          {isDogs ? (
            <div className="hp-dogs-layout" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 320px", gap: 32, alignItems: "start" }}>
              <div>{cards}{email}</div>
              <aside className="hp-dogs-aside" style={{ position: "sticky", top: 88 }}><ToolsCTA /></aside>
            </div>
          ) : (
            <>
              {cards}
              {email}
            </>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .hp-hub-grid { grid-template-columns: 1fr 1fr !important; }
          .hp-dogs-layout { grid-template-columns: 1fr !important; }
          .hp-dogs-aside { position: static !important; order: -1; margin-bottom: 4px; }
        }
        @media (max-width: 560px) { .hp-hub-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
