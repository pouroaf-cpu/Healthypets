"use client";

import { useMemo, useState } from "react";
import type { PlantGroup, PlantRow, Verdict } from "@/lib/toxic-plants";

// Plants table. Every row is server-rendered; search, filters and sorting only hide or reorder rows.

type Filter = "all" | "dogs" | "cats" | "safe";
type SortKey = "name" | "group" | "dogs" | "cats";

const th: React.CSSProperties = {
  position: "sticky", top: 0, background: "var(--section)", textAlign: "left",
  fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "var(--ink)",
  padding: "10px 12px", borderBottom: "2px solid var(--border-strong)", whiteSpace: "nowrap",
};
const td: React.CSSProperties = { padding: "10px 12px", fontSize: 14, color: "var(--ink-soft)", borderBottom: "1px solid var(--border-soft)", verticalAlign: "top" };
const small: React.CSSProperties = { fontSize: 12.5, color: "var(--ink-muted)", marginTop: 3, lineHeight: 1.45 };
const link: React.CSSProperties = { color: "var(--green-dark)", textDecoration: "underline" };
const RANK: Record<Verdict, number> = { toxic: 0, "not stated": 1, "non-toxic": 2 };

function Badge({ v }: { v: Verdict }) {
  const style: React.CSSProperties =
    v === "toxic" ? { background: "#fbe4e1", color: "#8a2416", border: "1px solid #f0b8ae" }
    : v === "non-toxic" ? { background: "#e2f2e9", color: "var(--leaf-deep)", border: "1px solid #a9d8bf" }
    : { background: "var(--section)", color: "var(--ink-muted)", border: "1px solid var(--border)" };
  return (
    <span style={{ ...style, display: "inline-block", padding: "2px 8px", borderRadius: "var(--radius-pill)", fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap" }}>
      {v === "toxic" ? "Toxic" : v === "non-toxic" ? "Non-toxic" : "Not stated"}
    </span>
  );
}

export function PlantTable({ rows, groups }: { rows: PlantRow[]; groups: PlantGroup[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [group, setGroup] = useState<PlantGroup | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [asc, setAsc] = useState(true);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const s = asc ? 1 : -1;
    return rows
      .filter((r) => (group === "all" || r.group === group))
      .filter((r) => filter === "all" || (filter === "dogs" ? r.dogs === "toxic" : filter === "cats" ? r.cats === "toxic" : r.dogs === "non-toxic" && r.cats === "non-toxic"))
      .filter((r) => !needle || `${r.common_name} ${r.scientific_name}`.toLowerCase().includes(needle))
      .sort((a, b) => {
        const byName = a.common_name.localeCompare(b.common_name);
        if (sortKey === "group") return a.group.localeCompare(b.group) * s || byName;
        if (sortKey === "dogs" || sortKey === "cats") return (RANK[a[sortKey]] - RANK[b[sortKey]]) * s || byName;
        return byName * s;
      });
  }, [rows, q, filter, group, sortKey, asc]);

  const sortBtn = (k: SortKey, label: string) => (
    <button type="button" aria-label={`Sort by ${label}`}
      onClick={() => (k === sortKey ? setAsc(!asc) : (setSortKey(k), setAsc(true)))}
      style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", color: sortKey === k ? "var(--green-dark)" : "var(--ink)" }}>
      {label} <span aria-hidden="true" style={{ fontSize: 10, opacity: sortKey === k ? 1 : 0.35 }}>{sortKey === k ? (asc ? "▲" : "▼") : "▲▼"}</span>
    </button>
  );
  const ariaSort = (k: SortKey) => (sortKey === k ? (asc ? "ascending" : "descending") : "none");
  const chip = (active: boolean, label: string, onClick: () => void) => (
    <button key={label} type="button" aria-pressed={active} onClick={onClick}
      style={{ minHeight: 40, padding: "6px 14px", borderRadius: "var(--radius-pill)", cursor: "pointer", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14,
        border: `1.5px solid ${active ? "var(--green-primary)" : "var(--border-strong)"}`,
        background: active ? "var(--green-primary)" : "var(--white)", color: active ? "#fff" : "var(--ink)" }}>
      {label}
    </button>
  );

  return (
    <div>
      <label htmlFor="plant-search" style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14, color: "var(--ink)", marginBottom: 6 }}>
        Search a plant
      </label>
      <input id="plant-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. lily, karaka, Prunus"
        style={{ width: "100%", maxWidth: 420, minHeight: 44, padding: "8px 14px", fontSize: 16, border: "1.5px solid var(--border-strong)", borderRadius: "var(--radius-md)", background: "var(--white)", color: "var(--ink)" }} />
      <div role="group" aria-label="Filter by toxicity" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0 8px" }}>
        {chip(filter === "all", "All plants", () => setFilter("all"))}
        {chip(filter === "dogs", "Toxic to dogs", () => setFilter("dogs"))}
        {chip(filter === "cats", "Toxic to cats", () => setFilter("cats"))}
        {chip(filter === "safe", "Non-toxic to both", () => setFilter("safe"))}
      </div>
      <div role="group" aria-label="Filter by where it grows" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        {chip(group === "all", "Anywhere", () => setGroup("all"))}
        {groups.map((g) => chip(group === g, g, () => setGroup(g)))}
      </div>
      <p aria-live="polite" style={{ margin: "0 0 8px", fontSize: 13, color: "var(--ink-muted)" }}>
        Showing {shown.length} of {rows.length} plants
      </p>
      <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 940 }}>
          <caption style={{ captionSide: "top", textAlign: "left", padding: "10px 12px", fontSize: 13, color: "var(--ink-muted)" }}>
            Plants and whether they are toxic to dogs and cats, as stated by the linked source pages on 28 November 2026
          </caption>
          <thead>
            <tr>
              <th scope="col" style={th} aria-sort={ariaSort("name")}>{sortBtn("name", "Plant")}</th>
              <th scope="col" style={th} aria-sort={ariaSort("group")}>{sortBtn("group", "Where")}</th>
              <th scope="col" style={th} aria-sort={ariaSort("dogs")}>{sortBtn("dogs", "Dogs")}</th>
              <th scope="col" style={th} aria-sort={ariaSort("cats")}>{sortBtn("cats", "Cats")}</th>
              <th scope="col" style={th}>Toxin and signs</th>
              <th scope="col" style={th}>In NZ</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.slug} id={`plant-${r.slug}`}>
                <th scope="row" style={{ ...td, fontWeight: 600, color: "var(--ink)", minWidth: 170 }}>
                  {r.common_name}
                  <div style={{ ...small, fontStyle: "italic", fontWeight: 400 }}>{r.scientific_name}</div>
                </th>
                <td style={{ ...td, whiteSpace: "nowrap" }}>{r.group}</td>
                <td style={td}><Badge v={r.dogs} /></td>
                <td style={td}><Badge v={r.cats} /></td>
                <td style={{ ...td, fontSize: 13.5, minWidth: 300 }}>
                  {r.toxic_principle && <div><span style={{ color: "var(--ink)", fontWeight: 600 }}>Toxin:</span> {r.toxic_principle}</div>}
                  {r.signs && <div style={{ marginTop: r.toxic_principle ? 4 : 0 }}><span style={{ color: "var(--ink)", fontWeight: 600 }}>Signs:</span> {r.signs}</div>}
                  {r.massey_pet_note && <div style={small}>Massey: &ldquo;{r.massey_pet_note}&rdquo;</div>}
                  {r.conflict_note && <div style={small}>{r.conflict_note}</div>}
                  <div style={small}>
                    Source:{" "}
                    {r.aspca_url && <a href={r.aspca_url} target="_blank" rel="noopener nofollow" style={link}>ASPCA</a>}
                    {r.aspca_url && r.massey_url && " · "}
                    {r.massey_url && <a href={r.massey_url} target="_blank" rel="noopener nofollow" style={link}>Massey</a>}
                  </div>
                </td>
                <td style={{ ...td, fontSize: 13, minWidth: 170 }}>
                  {r.nz_source_url
                    ? <a href={r.nz_source_url} target="_blank" rel="noopener nofollow" style={link}>{r.nz_evidence}</a>
                    : <span style={{ color: "var(--ink-muted)" }}>No NZ source checked</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown.length === 0 && (
        <p style={{ margin: "10px 0 0", fontSize: 14, color: "var(--ink-soft)" }}>
          No plant in this list matches. That doesn&apos;t mean a plant is safe. Ask your vet.
        </p>
      )}
    </div>
  );
}
