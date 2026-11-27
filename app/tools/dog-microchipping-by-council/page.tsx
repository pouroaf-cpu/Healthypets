import type { Metadata } from "next";
import Link from "next/link";
import { MicrochipTable } from "@/components/tools/MicrochipTable";
import { chipRows, chipStats, MICROCHIP_META } from "@/lib/microchip";
import { JsonLd, ORGANIZATION, breadcrumbList } from "@/components/Schema";
import { SITE } from "@/lib/navigation";

const PATH = "/tools/dog-microchipping-by-council";
const URL = `${SITE.url}${PATH}`;
const ACT = "https://www.legislation.govt.nz/act/public/1996/0013/latest/DLM375978.html";
const LICENSE = "https://creativecommons.org/licenses/by/4.0/";
const PUBLISHED = "2026-11-28";

export const metadata: Metadata = {
  title: "Dog Microchipping Rules NZ, and What Each Council Charges",
  description: "Which NZ dogs must be microchipped under the Dog Control Act, the deadline, the $300 fine, and whether each of the 67 councils chips dogs and for how much.",
  alternates: { canonical: PATH },
};

const wrap: React.CSSProperties = { maxWidth: 860, margin: "0 auto", padding: "0 20px" };
const h2: React.CSSProperties = { fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "0 0 10px" };
const p: React.CSSProperties = { margin: "0 0 12px", fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" };
const li: React.CSSProperties = { marginBottom: 8, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-soft)" };
const a: React.CSSProperties = { color: "var(--green-dark)", textDecoration: "underline" };

export default function MicrochipPage() {
  const rows = chipRows();
  const s = chipStats(rows);
  const checked = new Date(`${MICROCHIP_META.checked}T00:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const freeNames = s.free.map((r) => r.name).join(", ");

  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Dog microchipping services and fees by New Zealand council",
    description: `For each of New Zealand's ${s.councils} territorial authorities: whether the council microchips dogs, its published microchipping fee (NZD, GST incl.), whether chipping is free for registered dogs, the fee year, and the council source.`,
    url: URL,
    keywords: ["dog microchipping NZ", "microchip dog council", "Dog Control Act 1996 s 36A", "New Zealand"],
    spatialCoverage: { "@type": "Place", name: "New Zealand" },
    isAccessibleForFree: true,
    license: LICENSE,
    creator: { "@id": ORGANIZATION["@id"] },
    datePublished: PUBLISHED,
    dateModified: MICROCHIP_META.checked,
    isBasedOn: [ACT, ...rows.map((r) => r.sourceUrl)],
    distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${URL}/data.csv` },
    variableMeasured: [
      { "@type": "PropertyValue", name: "Council microchips dogs", description: "Yes / No / Impounded dogs only / Not stated" },
      { "@type": "PropertyValue", name: "Council microchipping fee", description: "Standalone fee to microchip a dog, GST inclusive", unitText: "NZD" },
      { "@type": "PropertyValue", name: "Free for registered dogs", description: "Whether the council chips registered dogs at no charge" },
    ],
  };

  return (
    <div>
      <JsonLd data={dataset} />
      <JsonLd data={breadcrumbList([{ name: "Home", url: SITE.url }, { name: "Tools", url: `${SITE.url}/tools` }, { name: "Dog microchipping by council", url: URL }])} />

      <section style={{ background: "var(--green-light)" }}>
        <div style={{ ...wrap, padding: "clamp(36px,6vw,64px) 20px clamp(28px,4vw,40px)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Free tool</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.9rem,1.4rem+2.2vw,2.8rem)", letterSpacing: "-0.02em", lineHeight: 1.15, color: "var(--ink)" }}>
            Dog microchipping in NZ: the rules, and what each council charges
          </h1>
          <p style={{ margin: "14px 0 0", maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
            The law is the same everywhere in New Zealand. What changes is whether your council will chip your
            dog, and what it charges. Councils checked {checked}.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--white)" }}>
        <div style={{ ...wrap, padding: "clamp(28px,4vw,44px) 20px clamp(40px,6vw,64px)" }}>
          <h2 style={h2}>The short answer</h2>
          <ul style={{ margin: "0 0 28px", paddingLeft: 20 }}>
            <li style={li}><strong style={{ color: "var(--ink)" }}>Every dog first registered on or after 1 July 2006 must be microchipped</strong>, plus any dog classified as dangerous or menacing (Dog Control Act 1996, s 36A(1)).</li>
            <li style={li}>You have <strong style={{ color: "var(--ink)" }}>2 months</strong> from first registration (or classification) to get it done (s 36A(5)(b)).</li>
            <li style={li}><strong style={{ color: "var(--ink)" }}>Registered working stock dogs</strong> (kept mainly for herding or driving stock) that wear their working-dog collar, label or disc don&apos;t need a chip (s 36A(2A)). Police, Customs, DOC and disability assist dogs are not exempt.</li>
            <li style={li}>Not chipping a dog that must be chipped is an offence. The <strong style={{ color: "var(--ink)" }}>infringement fee is $300</strong> (Schedule 1), and a court fine can be up to $3,000 (s 36A(6)).</li>
            <li style={li}>A council can keep an impounded dog until it is chipped, and charge you for the chip (s 69A).</li>
            {s.withFee > 0 && <li style={li}>We found a dated council microchipping fee for <strong style={{ color: "var(--ink)" }}>{s.withFee} of {s.councils} councils</strong>, from ${s.min} ({s.minRow?.name}) to ${s.max} ({s.maxRow?.name}). The median is ${s.median}.</li>}
            {s.free.length > 0 && <li style={li}><strong style={{ color: "var(--ink)" }}>At least {s.free.length} councils chip registered dogs free</strong>: {freeNames}.</li>}
          </ul>

          <h2 style={h2}>How to comply</h2>
          <p style={p}>
            Get the chip put in by your vet, or by your council if it offers chipping (see the table). Then either take your
            dog to the council so it can scan the chip, or give the council a vet certificate (s 36A(3)). The certificate shows
            the chip number, your dog&apos;s name, sex and description, its registration number, and your name, date of birth and
            address (s 36A(3A)). If your dog isn&apos;t fit to be chipped yet, a vet certificate can give a later date. You then
            have 1 month after that date to show the council a further certificate (s 36A(4)). Your council sends the chip details
            to the national dog control database (s 35A).
          </p>
          <p style={{ ...p, fontSize: 14, color: "var(--ink-muted)" }}>
            Source: <a href={ACT} target="_blank" rel="noopener" style={a}>Dog Control Act 1996, legislation.govt.nz</a> (sections 2, 35A, 36A, 69A and Schedule 1). This is a summary, not legal advice.
          </p>

          <h2 id="councils" style={{ ...h2, marginTop: 32 }}>Microchipping by council ({s.councils})</h2>
          <MicrochipTable rows={rows} />
          <p style={{ margin: "12px 0 0", fontSize: 14, color: "var(--ink-soft)" }}>
            <a href={`${PATH}/data.csv`} download style={{ ...a, fontWeight: 600 }}>Download the table as CSV</a>
            {" "}(one row per council, with its source link). Free to reuse under{" "}
            <a href={LICENSE} rel="license noopener" target="_blank" style={a}>CC BY 4.0</a> — please credit Healthy Pets.
          </p>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>How we built this table</h2>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li style={li}>We checked each council&apos;s own dog control page, fees schedule or fees PDF on {checked}. The law summary comes from the Act itself.</li>
              <li style={li}>&ldquo;Council fee&rdquo; is the council&apos;s standalone charge to chip a dog. Charges that only apply to impounded dogs are left out.</li>
              <li style={li}>Many council websites block automated reading. Where we could only see a council&apos;s figure in a search excerpt of its own page or PDF, the row says &ldquo;Council document (search excerpt)&rdquo;.</li>
              <li style={li}>We left a fee blank if we couldn&apos;t date it, if it was from 2024/25 or earlier, or if two council pages disagreed. A blank is better than a wrong number.</li>
              <li style={li}>{s.notFound} councils didn&apos;t say anything about microchipping that we could read. Most vets chip dogs, so ring your vet or council.</li>
            </ul>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>Related</h2>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15.5, lineHeight: 1.9 }}>
              <li><Link href="/tools/dog-registration-fees" style={a}>NZ dog registration fee calculator (all 67 councils)</Link></li>
              <li><Link href="/dogs" style={a}>All dog health guides</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
