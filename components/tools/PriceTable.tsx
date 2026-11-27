"use client";

import { useMemo, useState } from "react";
import type { PriceRow } from "@/lib/flea-worm-prices";

// Flea and tick treatment prices. All rows are server-rendered; the buttons only filter and reorder.

type SortKey = "perMonth" | "price" | "brand";
type Species = "dog" | "cat";

const th: React.CSSProperties = {
  position: "sticky", top: 0, background: "var(--section)", textAlign: "left",
  fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "var(--ink)",
  padding: "10px 12px", borderBottom: "2px solid var(--border-strong)", whiteSpace: "nowrap",
};
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14.5, color: "var(--ink-soft)", borderBottom: "1px solid var(--border-soft)", verticalAlign: "top" };
const num: React.CSSProperties = { ...td, textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
const money = (n: number | null) => (n == null ? "—" : `$${n.toFixed(2)}`);

export function PriceTable({ rows }: { rows: PriceRow[] }) {
  const [species, setSpecies] = useState<Species>("dog");
  const [sortKey, setSortKey] = useState<SortKey>("perMonth");
  const [asc, setAsc] = useState(true);

  const shown = useMemo(() => {
    const s = asc ? 1 : -1;
    return rows
      .filter((r) => r.kind === "flea" && r.species === species)
      .sort((a, b) => {
        if (sortKey === "brand") return a.brand.localeCompare(b.brand) * s || a.price - b.price;
        const av = a[sortKey], bv = b[sortKey];
        if (av == null && bv == null) return a.brand.localeCompare(b.brand);
        if (av == null) return 1;
        if (bv == null) return -1;
        return (av - bv) * s || a.brand.localeCompare(b.brand);
      });
  }, [rows, species, sortKey, asc]);

  const sortBtn = (k: SortKey, label: string) => (
    <button type="button" aria-label={`Sort by ${label}`}
      onClick={() => (k === sortKey ? setAsc(!asc) : (setSortKey(k), setAsc(true)))}
      style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", color: sortKey === k ? "var(--green-dark)" : "var(--ink)" }}>
      {label} <span aria-hidden="true" style={{ fontSize: 10, opacity: sortKey === k ? 1 : 0.35 }}>{sortKey === k ? (asc ? "▲" : "▼") : "▲▼"}</span>
    </button>
  );
  const ariaSort = (k: SortKey) => (sortKey === k ? (asc ? "ascending" : "descending") : "none");
  const tab = (sp: Species, label: string) => (
    <button type="button" aria-pressed={species === sp} onClick={() => setSpecies(sp)}
      style={{ minHeight: 44, padding: "8px 18px", borderRadius: "var(--radius-pill)", cursor: "pointer", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14.5,
        border: `1.5px solid ${species === sp ? "var(--green-primary)" : "var(--border-strong)"}`,
        background: species === sp ? "var(--green-primary)" : "var(--white)", color: species === sp ? "#fff" : "var(--ink)" }}>
      {label}
    </button>
  );

  return (
    <div>
      <div role="group" aria-label="Choose dogs or cats" style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {tab("dog", "Dogs (20 kg)")}
        {tab("cat", "Cats (4 kg)")}
      </div>
      <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 760 }}>
          <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 12px", fontSize: 13, color: "var(--ink-muted)" }}>
            Flea and tick treatment prices for a {species === "dog" ? "20 kg dog" : "4 kg cat"}, NZD incl. GST, as shown on the retailer&apos;s page on 28 November 2026
          </caption>
          <thead>
            <tr>
              <th scope="col" style={th} aria-sort={ariaSort("brand")}>{sortBtn("brand", "Product")}</th>
              <th scope="col" style={th}>Retailer</th>
              <th scope="col" style={{ ...th, textAlign: "right" }} aria-sort={ariaSort("price")}>{sortBtn("price", "Pack price")}</th>
              <th scope="col" style={{ ...th, textAlign: "right" }} aria-sort={ariaSort("perMonth")}>{sortBtn("perMonth", "Per month")}</th>
              <th scope="col" style={th}>Label interval</th>
              <th scope="col" style={th}>Covers (per the page)</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <th scope="row" style={{ ...td, fontWeight: 600, color: "var(--ink)" }}>
                  <a href={r.url} target="_blank" rel="noopener nofollow" style={{ color: "var(--ink)", textDecoration: "none" }}>
                    {r.brand} <span aria-hidden="true" style={{ color: "var(--green-primary)", fontSize: 12 }}>↗</span>
                  </a>
                  <div style={{ fontWeight: 400, fontSize: 12.5, color: "var(--ink-muted)", marginTop: 2 }}>
                    {r.band} · {r.doses ? `${r.doses} pack` : "pack size not stated"}{r.inStock ? "" : " · out of stock"}
                  </div>
                </th>
                <td style={{ ...td, whiteSpace: "nowrap" }}>{r.retailer}</td>
                <td style={num}>
                  {money(r.price)}
                  {r.regular && <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>sale; usually {money(r.regular)}</div>}
                </td>
                <td style={{ ...num, fontWeight: 600, color: "var(--ink)" }}>
                  {money(r.perMonth)}
                  {r.perMonthRegular && <div style={{ fontSize: 12, fontWeight: 400, color: "var(--ink-muted)" }}>{money(r.perMonthRegular)} at full price</div>}
                </td>
                <td style={{ ...td, whiteSpace: "nowrap" }}>
                  <a href={r.intervalSource} target="_blank" rel="noopener nofollow" style={{ color: "var(--ink-soft)" }}>{r.interval}</a>
                </td>
                <td style={{ ...td, fontSize: 13 }}>{r.covers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "10px 0 0", fontSize: 12.5, color: "var(--ink-muted)" }}>
        &ldquo;Per month&rdquo; is the pack price divided by the number of doses, then by the months one dose covers on the
        label (30.4 days to a month). &ldquo;—&rdquo; means the page didn&apos;t say how many doses are in the pack. Prices have
        changed since: tap a product to see today&apos;s price.
      </p>
    </div>
  );
}
