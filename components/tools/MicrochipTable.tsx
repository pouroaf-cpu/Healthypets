"use client";

import { useMemo, useState } from "react";
import type { ChipRow } from "@/lib/microchip";

// Council microchipping table. All rows are server-rendered; search and sort only reorder them.

type SortKey = "name" | "fee";

const th: React.CSSProperties = {
  position: "sticky", top: 0, background: "var(--section)", textAlign: "left",
  fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "var(--ink)",
  padding: "10px 12px", borderBottom: "2px solid var(--border-strong)", whiteSpace: "nowrap",
};
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14.5, color: "var(--ink-soft)", borderBottom: "1px solid var(--border-soft)", verticalAlign: "top" };

const feeText = (r: ChipRow) => (r.free ? "Free for registered dogs" : r.fee != null ? `$${r.fee % 1 ? r.fee.toFixed(2) : r.fee}` : "—");

export function MicrochipTable({ rows }: { rows: ChipRow[] }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [asc, setAsc] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const s = asc ? 1 : -1;
    const val = (r: ChipRow) => (r.free ? 0 : r.fee);
    return rows
      .filter((r) => q === "" || r.name.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortKey === "name") return a.name.localeCompare(b.name) * s;
        const av = val(a), bv = val(b);
        if (av == null && bv == null) return a.name.localeCompare(b.name);
        if (av == null) return 1;
        if (bv == null) return -1;
        return (av - bv) * s || a.name.localeCompare(b.name);
      });
  }, [rows, query, sortKey, asc]);

  const sortBtn = (k: SortKey, label: string) => (
    <button type="button" aria-label={`Sort by ${label}`}
      onClick={() => (k === sortKey ? setAsc(!asc) : (setSortKey(k), setAsc(true)))}
      style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", color: sortKey === k ? "var(--green-dark)" : "var(--ink)" }}>
      {label} <span aria-hidden="true" style={{ fontSize: 10, opacity: sortKey === k ? 1 : 0.35 }}>{sortKey === k ? (asc ? "▲" : "▼") : "▲▼"}</span>
    </button>
  );
  const ariaSort = (k: SortKey) => (sortKey === k ? (asc ? "ascending" : "descending") : "none");

  return (
    <div>
      <input
        type="search" value={query} onChange={(e) => setQuery(e.target.value)}
        placeholder="Search council…" aria-label="Search councils"
        style={{ width: "100%", maxWidth: 360, minHeight: 44, padding: "10px 14px", marginBottom: 12, fontSize: 15, fontFamily: "var(--font-body)", color: "var(--ink)", background: "var(--white)", border: "1.5px solid var(--border-strong)", borderRadius: "var(--radius-md)" }}
      />
      <p style={{ margin: "0 0 10px", fontSize: 13, color: "var(--ink-muted)" }} aria-live="polite">
        Showing <strong style={{ color: "var(--ink)" }}>{filtered.length}</strong> of {rows.length} councils.
      </p>
      <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
          <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 12px", fontSize: 13, color: "var(--ink-muted)" }}>
            Dog microchipping by New Zealand council: whether the council chips dogs, and its published fee (NZD, GST incl.)
          </caption>
          <thead>
            <tr>
              <th scope="col" style={th} aria-sort={ariaSort("name")}>{sortBtn("name", "Council")}</th>
              <th scope="col" style={th}>Council chips dogs?</th>
              <th scope="col" style={{ ...th, textAlign: "right" }} aria-sort={ariaSort("fee")}>{sortBtn("fee", "Council fee")}</th>
              <th scope="col" style={th}>Fee year</th>
              <th scope="col" style={th}>How we know</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.slug}>
                <th scope="row" style={{ ...td, fontWeight: 600, color: "var(--ink)", whiteSpace: "nowrap" }}>
                  <a href={r.sourceUrl} target="_blank" rel="noopener nofollow" style={{ color: "var(--ink)", textDecoration: "none" }}>
                    {r.name} <span aria-hidden="true" style={{ color: "var(--green-primary)", fontSize: 12 }}>↗</span>
                  </a>
                </th>
                <td style={td}>{r.offers}</td>
                <td style={{ ...td, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{feeText(r)}</td>
                <td style={{ ...td, whiteSpace: "nowrap" }}>{r.year || "—"}</td>
                <td style={{ ...td, fontSize: 13 }}>{r.basis}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} style={{ ...td, textAlign: "center", color: "var(--ink-muted)" }}>No council matches “{query}”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "10px 0 0", fontSize: 12.5, color: "var(--ink-muted)" }}>
        “Not stated” and “—” mean the council&apos;s website didn&apos;t say, or we couldn&apos;t read it. They don&apos;t mean the council doesn&apos;t offer chipping. Tap a council to open its page, and confirm the fee with them before you go.
      </p>
    </div>
  );
}
