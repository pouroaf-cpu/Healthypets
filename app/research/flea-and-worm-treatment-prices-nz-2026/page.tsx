import type { Metadata } from "next";
import Link from "next/link";
import { PriceTable } from "@/components/tools/PriceTable";
import { PRICE_META, money, priceRows, priceStats } from "@/lib/flea-worm-prices";
import { JsonLd, ORGANIZATION, breadcrumbList } from "@/components/Schema";
import { SITE } from "@/lib/navigation";
import { SURVEY_PATH } from "@/lib/survey";

// A one-time, dated price check. It is never refreshed: the date is in the title so nobody
// reads these as today's prices.
const PATH = "/research/flea-and-worm-treatment-prices-nz-2026";
const URL = `${SITE.url}${PATH}`;
const LICENSE = "https://creativecommons.org/licenses/by/4.0/";
const PUBLISHED = "2026-11-28";
const TITLE = "NZ Flea and Worm Treatment Prices, November 2026: Cost per Month Compared";

export const metadata: Metadata = {
  title: "NZ Flea & Worm Treatment Prices (Nov 2026): Cost per Month",
  description: "What 14 flea, tick and worm treatments cost per month in New Zealand on 28 November 2026, for a 20 kg dog and a 4 kg cat, plus dog worming tablets ranked by cost per dose.",
  alternates: { canonical: PATH },
};

const wrap: React.CSSProperties = { maxWidth: 900, margin: "0 auto", padding: "0 20px" };
const h2: React.CSSProperties = { fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "0 0 10px" };
const p: React.CSSProperties = { margin: "0 0 12px", fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" };
const li: React.CSSProperties = { marginBottom: 8, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-soft)" };
const a: React.CSSProperties = { color: "var(--green-dark)", textDecoration: "underline" };
const b: React.CSSProperties = { color: "var(--ink)" };
const th: React.CSSProperties = { textAlign: "left", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "var(--ink)", padding: "10px 12px", background: "var(--section)", borderBottom: "2px solid var(--border-strong)", whiteSpace: "nowrap" };
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14.5, color: "var(--ink-soft)", borderBottom: "1px solid var(--border-soft)", verticalAlign: "top" };
const num: React.CSSProperties = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };

export default function PricesPage() {
  const rows = priceRows();
  const s = priceStats(rows);
  const checked = new Date(`${PRICE_META.checked}T00:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const brands = new Set(rows.map((r) => r.brand)).size;
  const sources = [...new Set([...rows.map((r) => r.url), ...rows.map((r) => r.intervalSource), ...rows.map((r) => r.doseSource)])];
  const maxPack = s.packSavings.reduce((m, x) => (x.pct > m.pct ? x : m), s.packSavings[0]);
  const skipped = PRICE_META.retailersTried.filter((r) => r.status !== "ok");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${URL}#article`, headline: TITLE, url: URL, mainEntityOfPage: URL,
        datePublished: PUBLISHED, dateModified: PRICE_META.checked, inLanguage: "en-NZ",
        author: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/about` },
        publisher: { "@id": ORGANIZATION["@id"] },
        about: { "@id": `${URL}#dataset` },
      },
      {
        "@type": "Dataset", "@id": `${URL}#dataset`,
        name: "New Zealand flea, tick and worm treatment prices, 28 November 2026",
        description: `${s.rows} retail prices for ${brands} flea, tick and worm treatments at ${s.retailers.join(" and ")}, for a 20 kg dog and a 4 kg cat, with pack size, stock, label dosing interval, cost per month and, for dog wormers, cost per 20 kg dose. One-time snapshot taken ${checked}.`,
        url: URL,
        keywords: ["flea treatment prices NZ", "dog worming tablets NZ", "cost per month", "NexGard", "Bravecto", "Frontline", "Drontal", "Milbemax"],
        spatialCoverage: { "@type": "Place", name: "New Zealand" },
        temporalCoverage: PRICE_META.checked,
        isAccessibleForFree: true,
        license: LICENSE,
        creator: { "@id": ORGANIZATION["@id"] },
        datePublished: PUBLISHED,
        dateModified: PRICE_META.checked,
        isBasedOn: sources,
        distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${URL}/data.csv` },
        variableMeasured: [
          { "@type": "PropertyValue", name: "Pack price", description: "Price shown on the retailer's product page, GST inclusive", unitText: "NZD" },
          { "@type": "PropertyValue", name: "Regular price", description: "Non-sale price where the page showed one", unitText: "NZD" },
          { "@type": "PropertyValue", name: "Cost per month", description: "Pack price ÷ doses in pack ÷ months covered per dose on the label", unitText: "NZD" },
          { "@type": "PropertyValue", name: "Cost per worming dose", description: "Price per tablet × tablets the label gives for a 20 kg dog", unitText: "NZD" },
          { "@type": "PropertyValue", name: "Label interval", description: "How often the product page says to give a dose" },
          { "@type": "PropertyValue", name: "In stock", description: "schema.org availability on the product page" },
        ],
      },
      ORGANIZATION,
    ],
  };

  return (
    <div>
      <JsonLd data={graph} />
      <JsonLd data={breadcrumbList([{ name: "Home", url: SITE.url }, { name: "Flea & Worming", url: `${SITE.url}/flea-and-worming` }, { name: "Flea and worm prices, Nov 2026", url: URL }])} />

      <section style={{ background: "var(--green-light)" }}>
        <div style={{ ...wrap, padding: "clamp(36px,6vw,64px) 20px clamp(28px,4vw,40px)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Price check · {checked}</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.9rem,1.4rem+2.2vw,2.8rem)", letterSpacing: "-0.02em", lineHeight: 1.15, color: "var(--ink)" }}>
            What flea and worm treatment costs per month in NZ
          </h1>
          <p style={{ margin: "14px 0 0", maxWidth: 680, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
            Pack prices hide how long a dose lasts. We took {s.rows} prices from {s.retailers.join(" and ")} on {checked} and
            worked out the cost per month from each product&apos;s own dosing interval. This is a one-time snapshot. Prices
            move, so check before you buy.
          </p>
        </div>
      </section>

      <section style={{ background: "var(--white)" }}>
        <div style={{ ...wrap, padding: "clamp(28px,4vw,44px) 20px clamp(40px,6vw,64px)" }}>
          <h2 style={h2}>Key findings</h2>
          <ul style={{ margin: "0 0 28px", paddingLeft: 20 }}>
            {s.cheapDog && <li style={li}><strong style={b}>Dogs (20 kg): from {money(s.cheapDog.perMonth)} to {money(s.dearDog.perMonth)} a month.</strong> The lowest was {s.cheapDog.brand} ({s.cheapDog.doses} pack, {s.cheapDog.retailer}); the highest was a single pack of {s.dearDog.brand}. The middle of the range was {money(s.dogMedian)} a month.</li>}
            {s.cheapCat && <li style={li}><strong style={b}>Cats (4 kg): from {money(s.cheapCat.perMonth)} to {money(s.dearCat.perMonth)} a month</strong>, lowest for {s.cheapCat.brand} ({s.cheapCat.doses} pack, {s.cheapCat.retailer}), highest for {s.dearCat.brand}. Middle: {money(s.catMedian)}.</li>}
            {maxPack && <li style={li}><strong style={b}>Multi-packs cost {Math.min(...s.packSavings.map((x) => x.pct))}–{maxPack.pct}% less per dose</strong> than single packs of the same product. The biggest gap was {maxPack.brand}: {money(maxPack.single)} for one, {money(maxPack.multi)} each in a {maxPack.doses} pack.</li>}
            {s.animatesSale > 0 && <li style={li}><strong style={b}>Every Animates price we recorded ({s.animatesSale} of {s.animatesRows}) was a sale price</strong>, about 30% off. The table shows the usual price too, so you can see the full-price cost per month.</li>}
            <li style={li}><strong style={b}>Advocate, Simparica Trio, Revolution Plus and Bravecto Plus don&apos;t cover tapeworm, by their own pages.</strong> Each says to give a tapeworm wormer every 3 months as well, so the monthly figure isn&apos;t the whole cost.</li>
            {s.cheapWorm && <li style={li}><strong style={b}>Cheapest in-stock dog wormer per dose: {s.cheapWorm.brand} at {money(s.cheapWorm.perWormDose)}</strong> for a 20 kg dog. The two cheaper options were out of stock. <a href="#worming-tablets" style={a}>See the ranking</a>.</li>}
            {s.yearDog && <li style={li}>Putting the lowest in-stock prices together, a year of monthly flea and tick treatment plus worming every 3 months for a 20 kg adult dog came to about <strong style={b}>{money(s.yearDog)}</strong> on the day.</li>}
          </ul>

          <h2 id="flea-prices" style={h2}>Flea and tick treatments: cost per month</h2>
          <p style={p}>Sorted from cheapest per month. Switch between dogs and cats, or sort by pack price or product. Every price links to the page we read.</p>
          <PriceTable rows={rows} />

          <h2 id="worming-tablets" style={{ ...h2, marginTop: 36 }}>Cheapest dog worming tablets, ranked by cost per dose</h2>
          <p style={p}>
            For a 20 kg dog. Cost per dose is the price per tablet times the number of tablets the label gives for 20 kg. These are
            allwormers, given every 3 months to adult dogs according to their pages, so a year is 4 doses.
          </p>
          <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
              <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 12px", fontSize: 13, color: "var(--ink-muted)" }}>
                Dog worming tablets ranked by cost per dose for a 20 kg dog, NZD, {checked}
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={th}>Rank</th>
                  <th scope="col" style={th}>Product</th>
                  <th scope="col" style={{ ...th, textAlign: "right" }}>Pack price</th>
                  <th scope="col" style={{ ...th, textAlign: "right" }}>Per tablet</th>
                  <th scope="col" style={th}>Label dose (20 kg)</th>
                  <th scope="col" style={{ ...th, textAlign: "right" }}>Per dose</th>
                  <th scope="col" style={{ ...th, textAlign: "right" }}>Per year</th>
                </tr>
              </thead>
              <tbody>
                {s.wormers.map((r) => {
                  const rank = s.ranked.indexOf(r);
                  return (
                    <tr key={r.id}>
                      <td style={{ ...td, fontWeight: 700, color: "var(--ink)" }}>{rank >= 0 ? rank + 1 : "—"}</td>
                      <th scope="row" style={{ ...td, fontWeight: 600, color: "var(--ink)" }}>
                        <a href={r.url} target="_blank" rel="noopener nofollow" style={{ color: "var(--ink)", textDecoration: "none" }}>
                          {r.name} <span aria-hidden="true" style={{ color: "var(--green-primary)", fontSize: 12 }}>↗</span>
                        </a>
                        <div style={{ fontWeight: 400, fontSize: 12.5, color: "var(--ink-muted)", marginTop: 2 }}>{r.retailer}{r.inStock ? "" : " · out of stock"}</div>
                      </th>
                      <td style={num}>{money(r.price)}{r.regular && <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>usually {money(r.regular)}</div>}</td>
                      <td style={num}>{money(r.perDose)}</td>
                      <td style={{ ...td, fontSize: 13 }}><a href={r.doseSource} target="_blank" rel="noopener nofollow" style={{ color: "var(--ink-soft)" }}>{r.doseBasis}</a></td>
                      <td style={{ ...num, fontWeight: 600, color: "var(--ink)" }}>{money(r.perWormDose)}</td>
                      <td style={num}>{money(r.perWormDose != null ? r.perWormDose * 4 : null)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 12.5, color: "var(--ink-muted)" }}>
            Unranked rows: the page didn&apos;t give a tablet count for a 20 kg dog, so we can&apos;t say what one dose costs.
            Endogard&apos;s 20 kg pack works out at {money(s.wormers.find((r) => r.brand === "Endogard")?.perDose)} a tablet, but its page doesn&apos;t state the dose. Puppies are wormed
            far more often (from 2 weeks old, then monthly to 6 months), so their yearly cost is higher. Ask your vet if your dog
            is around sheep: the Endogard page says those dogs need monthly tapeworm treatment for sheep measles.
          </p>

          <p style={{ margin: "24px 0 0", fontSize: 14, color: "var(--ink-soft)" }}>
            <a href={`${PATH}/data.csv`} download style={{ ...a, fontWeight: 600 }}>Download all {s.rows} prices as CSV</a>
            {" "}(one row per product and pack, with source links). Free to reuse under{" "}
            <a href={LICENSE} rel="license noopener" target="_blank" style={a}>CC BY 4.0</a> — please credit Healthy Pets.
          </p>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>How we checked</h2>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li style={li}>On {checked} we loaded each product page at {s.retailers.join(" and ")} and recorded the price shown, the regular price where there was one, the pack size and the stock status. A script then loaded every page again and confirmed each price matched.</li>
              <li style={li}>We picked the weight band that covers a 20 kg dog or a 4 kg cat. Bigger or smaller pets use different packs at different prices.</li>
              <li style={li}>Dosing intervals and worming doses are quoted from the product pages linked in the table, not from memory. Where the same product appeared at both shops we used the interval wording from one of them.</li>
              <li style={li}>We read &ldquo;3 pack&rdquo; as 3 doses and &ldquo;2 pack&rdquo; as 2 tablets. If a page didn&apos;t say how many were in the pack, we show the price and leave cost per month blank.</li>
              <li style={li}>We couldn&apos;t get product prices from {skipped.map((r) => r.name).join(", ")}. Some block automated reading and some only load prices in a browser. Vets and other shops may charge more or less.</li>
              <li style={li}>Nobody paid to be in this list, and these aren&apos;t affiliate links. This is a price comparison, not advice on which product suits your pet. Your vet can tell you that.</li>
            </ul>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>Related</h2>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15.5, lineHeight: 1.9 }}>
              <li><Link href={SURVEY_PATH} style={a}>Survey: how often do NZ owners treat for fleas and worms, and what do they spend?</Link></li>
              <li><Link href="/flea-and-worming/dog-flea-and-worm-treatment-nz" style={a}>Dog flea and worm treatment in NZ</Link></li>
              <li><Link href="/flea-and-worming/cat-flea-and-worm-treatment-nz" style={a}>Cat flea and worm treatment in NZ</Link></li>
              <li><Link href="/flea-and-worming/best-worming-tablets-for-dogs-nz" style={a}>Worming tablets for dogs</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
