import type { Metadata } from "next";
import Link from "next/link";
import { SurveyForm } from "@/components/survey/SurveyForm";
import { QUESTIONS, RESULTS_MIN, SURVEY_OPENED, SURVEY_PATH } from "@/lib/survey";
import { surveyTally } from "@/lib/survey-results";
import { JsonLd, ORGANIZATION, breadcrumbList } from "@/components/Schema";
import { SITE } from "@/lib/navigation";

// Results are read live from the database and the page is rebuilt at most once an hour,
// so the published numbers keep up with new answers without anyone touching the page.
export const revalidate = 3600;

const URL = `${SITE.url}${SURVEY_PATH}`;
const LICENSE = "https://creativecommons.org/licenses/by/4.0/";

export const metadata: Metadata = {
  title: "NZ Pet Owner Flea and Worm Survey 2027",
  description: "How often New Zealand dog and cat owners treat for fleas and worms, where they buy, and what they spend. Take the 1-minute anonymous survey and see the results.",
  alternates: { canonical: SURVEY_PATH },
};

const wrap: React.CSSProperties = { maxWidth: 820, margin: "0 auto", padding: "0 20px" };
const h2: React.CSSProperties = { fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "0 0 10px" };
const li: React.CSSProperties = { marginBottom: 8, fontSize: 15.5, lineHeight: 1.65, color: "var(--ink-soft)" };
const a: React.CSSProperties = { color: "var(--green-dark)", textDecoration: "underline" };

const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0);

export default async function SurveyPage() {
  const tally = await surveyTally();
  const total = tally?.total ?? 0;
  const live = total >= RESULTS_MIN && tally;
  const opened = new Date(`${SURVEY_OPENED}T00:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const article = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article", "@id": `${URL}#article`, headline: "NZ Pet Owner Flea and Worm Survey 2027", url: URL,
        mainEntityOfPage: URL, datePublished: SURVEY_OPENED, inLanguage: "en-NZ",
        author: { "@type": "Organization", name: SITE.name, url: `${SITE.url}/about` },
        publisher: { "@id": ORGANIZATION["@id"] },
      },
      ORGANIZATION,
      ...(live ? [{
        "@type": "Dataset", name: "NZ pet owner flea and worm habits survey 2027",
        description: `Anonymous answers from ${total} pet owners: how often they treat for fleas and worms, whether they use a combined product, where they buy, yearly spend per pet, and region. Self-selected online sample.`,
        url: URL, license: LICENSE, creator: { "@id": ORGANIZATION["@id"] }, datePublished: SURVEY_OPENED,
        isAccessibleForFree: true, spatialCoverage: { "@type": "Place", name: "New Zealand" },
        variableMeasured: QUESTIONS.map((q) => ({ "@type": "PropertyValue", name: q.key, description: q.text })),
        distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${URL}/data.csv` },
      }] : []),
    ],
  };

  return (
    <div>
      <JsonLd data={article} />
      <JsonLd data={breadcrumbList([{ name: "Home", url: SITE.url }, { name: "Flea & Worming", url: `${SITE.url}/flea-and-worming` }, { name: "Flea and worm survey 2027", url: URL }])} />

      <section style={{ background: "var(--green-light)" }}>
        <div style={{ ...wrap, padding: "clamp(36px,6vw,64px) 20px clamp(28px,4vw,40px)" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)", marginBottom: 10 }}>Survey</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "clamp(1.9rem,1.4rem+2.2vw,2.8rem)", letterSpacing: "-0.02em", lineHeight: 1.15, color: "var(--ink)" }}>
            How do NZ pet owners handle fleas and worms?
          </h1>
          <p style={{ margin: "14px 0 0", maxWidth: 640, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
            7 quick questions for dog and cat owners. It&apos;s anonymous: no name, no email. We publish the totals here
            for anyone to use. {total > 0 ? `${total} ${total === 1 ? "person has" : "people have"} answered so far.` : `Open since ${opened}.`}
          </p>
        </div>
      </section>

      <section style={{ background: "var(--white)" }}>
        <div style={{ ...wrap, padding: "clamp(28px,4vw,44px) 20px clamp(40px,6vw,64px)" }}>
          <div style={{ maxWidth: 520, padding: "clamp(18px,3vw,26px)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", background: "var(--white)", boxShadow: "var(--shadow-sm)" }}>
            <h2 style={{ ...h2, fontSize: 20 }}>Take the survey</h2>
            <SurveyForm source="page" />
          </div>

          <h2 id="results" style={{ ...h2, marginTop: 40 }}>Results</h2>
          {!live ? (
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" }}>
              Results go up here once {RESULTS_MIN} people have answered, so a handful of answers can&apos;t be read as a
              finding. {total > 0 ? `So far: ${total}.` : ""} The page updates by itself every hour.
            </p>
          ) : (
            <>
              <p style={{ margin: "0 0 20px", fontSize: 15.5, lineHeight: 1.7, color: "var(--ink-soft)" }}>
                Based on <strong style={{ color: "var(--ink)" }}>{total} answers</strong>, updated hourly. Percentages are of everyone who answered.
              </p>
              {QUESTIONS.map((q) => {
                const opts = tally.byQuestion[q.key].filter((o) => q.key !== "region" || o.n > 0).sort((x, y) => (q.key === "region" ? y.n - x.n : 0));
                return (
                  <figure key={q.key} style={{ margin: "0 0 26px" }}>
                    <figcaption style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 16, color: "var(--ink)", marginBottom: 8 }}>{q.text}</figcaption>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <tbody>
                        {opts.map((o) => (
                          <tr key={o.code}>
                            <th scope="row" style={{ textAlign: "left", fontWeight: 400, fontSize: 14.5, color: "var(--ink-soft)", padding: "4px 10px 4px 0", width: "38%", verticalAlign: "middle" }}>{o.label}</th>
                            <td style={{ padding: "4px 0", verticalAlign: "middle" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div aria-hidden="true" style={{ height: 14, width: `${Math.max(pct(o.n, total), 1)}%`, maxWidth: "80%", background: "var(--green-primary)", borderRadius: 4 }} />
                                <span style={{ fontSize: 14, fontVariantNumeric: "tabular-nums", color: "var(--ink)" }}>{pct(o.n, total)}% <span style={{ color: "var(--ink-muted)" }}>({o.n})</span></span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </figure>
                );
              })}
              <p style={{ margin: "0 0 0", fontSize: 14, color: "var(--ink-soft)" }}>
                <a href={`${SURVEY_PATH}/data.csv`} download style={{ ...a, fontWeight: 600 }}>Download every answer as CSV</a>{" "}
                (anonymous, one row per person, date only). Free to reuse under <a href={LICENSE} rel="license noopener" target="_blank" style={a}>CC BY 4.0</a> — please credit Healthy Pets.
              </p>
            </>
          )}

          <div style={{ marginTop: 36 }}>
            <h2 style={h2}>How this survey works</h2>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li style={li}>Anyone can answer on this page, or from the invitation that pops up on our guides. It&apos;s a self-selected online sample, not a random poll, so treat the results as a picture of the people who answered, not of every NZ pet owner.</li>
              <li style={li}>We store only the answer you tap for each question, the date, and whether you answered here or in the pop-up. No name, email, IP address or free text.</li>
              <li style={li}>Each browser is asked once. We can&apos;t fully stop repeat answers, so small differences between options shouldn&apos;t be over-read.</li>
              <li style={li}>Totals are read straight from the database. Nobody edits them. The survey opened on {opened}.</li>
            </ul>
          </div>

          <div style={{ marginTop: 32 }}>
            <h2 style={h2}>Related</h2>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 15.5, lineHeight: 1.9 }}>
              <li><Link href="/flea-and-worming" style={a}>Flea and worming guides</Link></li>
              <li><Link href="/research/flea-and-worm-treatment-prices-nz-2026" style={a}>What flea and worm treatment costs per month in NZ (November 2026 price check)</Link></li>
              <li><Link href="/tools/dog-microchipping-by-council" style={a}>Dog microchipping rules by council</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
