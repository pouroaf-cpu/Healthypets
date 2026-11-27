import type { Metadata } from "next";
import Link from "next/link";
import { PlantTable } from "@/components/tools/PlantTable";
import { ANIMAL_HELPLINE, PLANT_GROUPS, PLANT_META, plantRows, plantStats } from "@/lib/toxic-plants";
import { JsonLd, ORGANIZATION, breadcrumbList } from "@/components/Schema";
import { SITE } from "@/lib/navigation";

// A one-time cited dataset. Every verdict links to the page it came from; the check date is shown
// so nobody reads it as a live database.
const PATH = "/research/plants-poisonous-to-dogs-and-cats-nz";
const URL = `${SITE.url}${PATH}`;
const LICENSE = "https://creativecommons.org/licenses/by/4.0/";
const PUBLISHED = "2026-11-28";
const TITLE = "Plants Poisonous to Dogs and Cats in New Zealand: 114 Common Plants Checked";
const MASSEY = "https://poisonousplants.massey.ac.nz/";
const ASPCA = "https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants";
const NZPCN = "https://www.nzpcn.org.nz/";

export const metadata: Metadata = {
  title: "Plants Poisonous to Dogs and Cats in NZ: 114 Plants Checked",
  description: "Which common New Zealand garden plants, houseplants, fruit trees, weeds and natives are toxic to dogs and cats, with the toxin, signs and a source link for every plant. Free CSV.",
  alternates: { canonical: PATH },
};

const wrap: React.CSSProperties = { maxWidth: 1000, margin: "0 auto", padding: "0 20px" };
const h2: React.CSSProperties = { fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "0 0 10px" };
const p: React.CSSProperties = { margin: "0 0 12px", fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" };
const li: React.CSSProperties = { marginBottom: 8, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-soft)" };
const a: React.CSSProperties = { color: "var(--green-dark)", textDecoration: "underline" };
const b: React.CSSProperties = { color: "var(--ink)" };
const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const short = (n: string) => n.replace(/\s*\(.*\)$/, "").replace(/ tree$/, "").toLowerCase();

export default function PlantsPage() {
  const rows = plantRows();
  const s = plantStats(rows);
  const checked = new Date(`${PLANT_META.checked}T00:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const sources = [...new Set(rows.flatMap((r) => [r.aspca_url, r.massey_url, r.nz_source_url]).filter(Boolean))];
  const lily = rows.find((r) => r.slug === "lily");
  const brunfelsia = rows.find((r) => r.slug === "brunfelsia");
  const karaka = rows.find((r) => r.slug === "karaka");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${URL}#article`, headline: TITLE, url: URL, mainEntityOfPage: URL,
        datePublished: PUBLISHED, dateModified: PLANT_META.checked, inLanguage: "en-NZ",
        author: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/about` },
        publisher: { "@id": ORGANIZATION["@id"] },
        about: { "@id": `${URL}#dataset` },
      },
      {
        "@type": "Dataset", "@id": `${URL}#dataset`,
        name: "Plants poisonous to dogs and cats in New Zealand, checked 28 November 2026",
        description: `${s.rows} plants found in New Zealand gardens, homes and wild places, each with its toxicity to dogs and cats as stated by the ASPCA or Massey University's NZ poisonous plants guide, the toxin, the signs of poisoning, NZ cases and distribution from Massey where given, and a source showing the plant grows or is sold in New Zealand. One-time check taken ${checked}.`,
        url: URL,
        keywords: ["plants poisonous to dogs NZ", "plants toxic to cats NZ", "poisonous plants New Zealand", "karaka dogs", "lilies cats", "pet safe houseplants NZ"],
        spatialCoverage: { "@type": "Place", name: "New Zealand" },
        temporalCoverage: PLANT_META.checked,
        isAccessibleForFree: true,
        license: LICENSE,
        creator: { "@id": ORGANIZATION["@id"] },
        datePublished: PUBLISHED,
        dateModified: PLANT_META.checked,
        isBasedOn: sources,
        distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${URL}/data.csv` },
        variableMeasured: [
          { "@type": "PropertyValue", name: "Toxicity to dogs", description: "Toxic, non-toxic or not stated, as given by the source page" },
          { "@type": "PropertyValue", name: "Toxicity to cats", description: "Toxic, non-toxic or not stated, as given by the source page" },
          { "@type": "PropertyValue", name: "Toxic principle", description: "The poison the source page names" },
          { "@type": "PropertyValue", name: "Clinical signs", description: "Signs of poisoning listed by the source page" },
          { "@type": "PropertyValue", name: "Massey species affected and NZ distribution", description: "Quoted from Massey University's poisonous plants guide where the plant is listed" },
          { "@type": "PropertyValue", name: "NZ evidence", description: "A Massey, NZ Plant Conservation Network or NZ retailer page that names the plant" },
        ],
      },
      ORGANIZATION,
    ],
  };

  return (
    <div>
      <JsonLd data={graph} />
      <JsonLd data={breadcrumbList([{ name: "Home", url: SITE.url }, { name: "Tools", url: `${SITE.url}/tools` }, { name: "Plants poisonous to dogs and cats", url: URL }])} />

      <section style={{ background: "var(--green-light)" }}>
        <div style={{ ...wrap, padding: "clamp(36px,6vw,64px) 20px clamp(28px,4vw,40px)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Data study · checked {checked}</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.9rem,1.4rem+2.2vw,2.8rem)", letterSpacing: "-0.02em", lineHeight: 1.15, color: "var(--ink)" }}>
            Plants poisonous to dogs and cats in New Zealand
          </h1>
          <p style={{ margin: "14px 0 0", maxWidth: 720, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
            We checked {s.rows} plants that grow in NZ gardens, homes and wild places against the ASPCA plant list and
            Massey University&apos;s guide to NZ poisonous plants. Every row links to the page it came from.
          </p>
          <div role="note" style={{ marginTop: 18, maxWidth: 720, padding: "12px 16px", background: "var(--white)", border: "1.5px solid var(--coral-cta)", borderRadius: "var(--radius-md)", fontSize: 15, lineHeight: 1.6, color: "var(--ink)" }}>
            <strong>Pet ate a plant?</strong> Ring your vet or after-hours vet now, with a piece of the plant if you can. You can
            also call the <a href={ANIMAL_HELPLINE.url} target="_blank" rel="noopener" style={a}>NZ Animal Poisons Helpline</a> on{" "}
            <a href={`tel:${ANIMAL_HELPLINE.phone.replace(/\s/g, "")}`} style={{ ...a, fontWeight: 700 }}>{ANIMAL_HELPLINE.phone}</a> (charges apply).
          </div>
        </div>
      </section>

      <section style={{ background: "var(--white)" }}>
        <div style={{ ...wrap, padding: "clamp(28px,4vw,44px) 20px clamp(40px,6vw,64px)" }}>
          <h2 style={h2}>Key findings</h2>
          <ul style={{ margin: "0 0 28px", paddingLeft: 20 }}>
            <li style={li}><strong style={b}>{s.toxicEither} of the {s.rows} plants are listed as toxic to dogs, cats or both</strong> ({s.toxicDog} to dogs, {s.toxicCat} to cats). We chose plants people in NZ commonly grow or meet, so this isn&apos;t a share of all plants.</li>
            {s.fruitTrees.length > 0 && <li style={li}><strong style={b}>Common NZ fruit trees are on the list.</strong> The ASPCA lists {list(s.fruitTrees.map((r) => short(r.common_name)))} trees as toxic to dogs and cats. For apple and stone fruit it&apos;s the stems, leaves and seeds, which contain cyanide; for citrus it says the fruit is edible but the skins and plant can cause problems.</li>}
            {s.alliums.length > 0 && <li style={li}><strong style={b}>{list(s.alliums.map((r) => r.common_name))} are all toxic to dogs and cats</strong> (ASPCA). They damage red blood cells. Massey notes cooking doesn&apos;t make onions safe, and that cats are affected less severely than dogs.</li>}
            {brunfelsia && karaka && <li style={li}><strong style={b}>Massey records dog poisonings from NZ plants.</strong> Of brunfelsia (yesterday, today and tomorrow) it says &ldquo;{brunfelsia.massey_pet_note}&rdquo; Of karaka, a native: &ldquo;{karaka.massey_pet_note}&rdquo; It also says dogs have been poisoned by chewing laburnum sticks, and that tradescantia (wandering willie) skin rash mainly affects dogs.</li>}
            {s.natives.length > 0 && <li style={li}><strong style={b}>Three common natives are poisonous: {list(s.natives.map((r) => short(r.common_name)))}.</strong> Massey&apos;s pages cover them in detail. For tutu it reports that early researchers fed it to dogs and cats and &ldquo;rapid death ensued&rdquo;.</li>}
            {lily && <li style={li}><strong style={b}>Lilies are a cat danger, not a dog one.</strong> The ASPCA lists Lilium lilies as toxic to cats (signs: &ldquo;{lily.signs}&rdquo;) and non-toxic to dogs. It was the only plant in our list with that split.</li>}
            <li style={li}><strong style={b}>{s.houseplants.safe.length} of {s.houseplants.all.length} houseplants we checked are non-toxic to both</strong>: {list(s.houseplants.safe.map((r) => short(r.common_name)))}. Popular ones that are toxic include monstera, peace lily, pothos and snake plant.</li>
            <li style={li}><strong style={b}>{s.nzSourced} of {s.rows} plants have a NZ source</strong> (Massey, the NZ Plant Conservation Network or a NZ garden centre) showing they grow or are sold here. The rest are common garden plants we couldn&apos;t match to a NZ page.</li>
          </ul>

          <h2 id="plant-table" style={h2}>All {s.rows} plants</h2>
          <p style={p}>Search by name, filter to plants toxic to dogs or cats, or pick where the plant grows. &ldquo;Not stated&rdquo; means the source didn&apos;t say either way, not that it&apos;s safe.</p>
          <PlantTable rows={rows} groups={PLANT_GROUPS} />

          <p style={{ margin: "24px 0 0", fontSize: 14, color: "var(--ink-soft)" }}>
            <a href={`${PATH}/data.csv`} download style={{ ...a, fontWeight: 600 }}>Download all {s.rows} plants as CSV</a>
            {" "}(one row per plant, with every source link). Free to reuse under{" "}
            <a href={LICENSE} rel="license noopener" target="_blank" style={a}>CC BY 4.0</a> — please credit Healthy Pets.
          </p>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>How we checked</h2>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li style={li}>On {checked} we loaded each plant&apos;s page on the <a href={ASPCA} target="_blank" rel="noopener" style={a}>ASPCA plant list</a> ({s.aspca} plants) and a script copied its dog and cat verdict, toxic principle and clinical signs word for word.</li>
              <li style={li}>We matched {s.massey} plants to <a href={MASSEY} target="_blank" rel="noopener" style={a}>Massey University&apos;s poisonous plants of New Zealand</a> pages and copied the species affected and NZ distribution. The quotes in the table are word for word from those pages. Plants with no ASPCA page take their dog and cat verdict from the species Massey names.</li>
              <li style={li}>For NZ presence we used the Massey page where there was one, then <a href={NZPCN} target="_blank" rel="noopener" style={a}>NZ Plant Conservation Network</a> flora records, then a NZ garden centre page that names the plant. Where a NZPCN record is for one species of a group (for example one lily species), the table says which species.</li>
              <li style={li}>The ASPCA is a US source. Its verdicts are about the plant, not where it grows, but some plant names mean different species in NZ. Check the scientific name in the table.</li>
              {s.conflicts.length > 0 && <li style={li}>Where sources disagree we say so. {s.conflicts.map((r) => `${r.common_name}: ${r.conflict_note}`).join(" ")}</li>}
              <li style={li}>A plant missing from this list may still be poisonous. How sick a pet gets depends on the part eaten, how much and the pet&apos;s size. This is a reference, not advice for your pet. Your vet can tell you that.</li>
            </ul>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>Related</h2>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15.5, lineHeight: 1.9 }}>
              <li><Link href="/guides/can-i-give-my-dog-human-medicine-nz" style={a}>Can I give my dog human medicine? What to do if they eat some</Link></li>
              <li><Link href="/gut-health/dog-diarrhoea-causes-and-treatment-nz" style={a}>Dog diarrhoea: causes and when to see a vet</Link></li>
              <li><Link href="/tools" style={a}>All Healthy Pets tools and data</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
